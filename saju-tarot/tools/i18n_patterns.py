#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""단비 사주·타로 — 조합 문장(템플릿) 사전.

리포트 문장의 상당수는 데이터 값을 사이사이에 끼워 만듭니다.
  '... ' + r.strength.label + ' 사주라 ' + ys.dir + ' 기운이 지금 필요합니다. ' + tip + ' ...'
이런 문장은 조각만 번역하면 말이 되지 않으므로, 문자열 연결식에서
'값 사이에 낀 글' 구간을 {0} 자리표시자가 있는 템플릿으로 뽑아 통째로 번역합니다.
화면에서는 완성된 문장에서 템플릿과 맞는 구간을 찾아 번역문으로 바꿔 넣습니다.
"""
import esprima, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('I18N_OUT', '/workspace/i18n-work')
HANGUL = re.compile(r'[\uac00-\ud7a3\u3131-\u318e]')
TAG = re.compile(r'<[^>]*>')
JS_FILES = ['content.js', 'ilju.js', 'saju-core.js', 'tarot.js', 'deep.js',
            'world.js', 'physio.js', 'insight.js', 'six.js', 'aime.js', 'app.js', 'diff.js',
            'light.js', 'manseok.js', 'fun.js', 'fun-data.js', 'psyche.js']
MAX_GAPS = 8
CLAUSE_GAPS = 8
END_PUNCT = re.compile(r'(다\.|\.|!|\?|—|\.\s)\s*$')


def flatten(node):
    parts = []

    def walk(n):
        if hasattr(n, 'toDict'):
            n = n.toDict()
        if not isinstance(n, dict):
            parts.append(('expr', None))
            return
        if n.get('type') == 'BinaryExpression' and n.get('operator') == '+':
            walk(n.get('left'))
            walk(n.get('right'))
            return
        if n.get('type') == 'Literal' and isinstance(n.get('value'), str):
            parts.append(('lit', n['value']))
            return
        parts.append(('expr', None))

    walk(node)
    return parts


def atoms(parts):
    """리터럴을 HTML 태그 경계에서 잘라 '값 사이 글' 후보 조각으로 만든다."""
    seq = []   # ('lit', text) / ('gap', None)
    for kind, val in parts:
        if kind == 'expr':
            if seq and seq[-1][0] == 'gap':
                continue
            seq.append(('gap', None))
            continue
        # 태그 경계로 분리
        pieces = TAG.split(val)
        for i, piece in enumerate(pieces):
            if i:
                if seq and seq[-1][0] == 'gap':
                    continue
                seq.append(('gap', None))
            piece = piece.replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"')
            if not piece:
                continue
            if seq and seq[-1][0] == 'lit':
                seq[-1] = ('lit', seq[-1][1] + piece)
            else:
                seq.append(('lit', piece))
    return seq


def windows(seq):
    out = set()
    n = len(seq)
    for i in range(n):
        if seq[i][0] != 'lit':
            continue
        lits, gaps, gaps_used = [seq[i][1]], [], 0
        j = i + 1
        ok = True
        while j < n and gaps_used < MAX_GAPS:
            if seq[j][0] == 'gap':
                gaps_used += 1
                gaps.append(len(lits))
                lits.append('')
                j += 1
                if j >= n or seq[j][0] != 'lit':
                    ok = False
                    break
            else:
                lits[-1] += seq[j][1]
                j += 1
        if not gaps_used:
            continue
        # 값으로 끝나는 템플릿도 쓸 수 있다(마지막 조각이 비면 자리표시자로 끝난다)
        if not lits or (len(lits) < 2 and not (gaps and gaps_used)):
            continue
        text = ''.join(lits)
        if len(HANGUL.findall(text)) < 4:
            continue
        if len(text) > 400:
            continue
        pat = ''
        for k, lit in enumerate(lits):
            pat += lit
            if k < len(lits) - 1:
                pat += '{%d}' % k
        pat = re.sub(r'\s+', ' ', pat).strip()
        if len(HANGUL.findall(pat)) < 4:
            continue
        # HTML 조각이 섞인 템플릿은 화면 텍스트와 맞지 않으므로 버린다
        if re.search(r'[<>]|=\s*"|\bclass=|\brole=|\bstyle=|data-', pat):
            continue
        # 값 자리가 문장 맨 앞/뒤에 붙은 것은 조각 번역과 다를 바 없다
        if pat.startswith('{0}'):
            continue
        if re.match(r'^[가-힣]{0,2}(라|로|서|면|고|며|나|도)\s', pat):
            continue
        out.add(pat)
        # 앞에 값이 붙는 자리에서 시작하는 절은 그 값까지 {0}으로 묶어야 문장 처음부터 덮인다
        if i > 0 and seq[i - 1][0] == 'gap':
            lead = '{0}' + re.sub(r'\{(\d+)\}', lambda m: '{%d}' % (int(m.group(1)) + 1), pat)
            if len(HANGUL.findall(re.sub(r'\{\d+\}', '', lead))) >= 8 and len(lead) <= 420:
                if not lead.startswith('{0}{0}'):
                    out.add(lead)
    return out


def clauses(seq, start):
    """값(gap)에서 시작해 문장부호에서 끊는 절 단위 창.

    값이 문장 맨 앞에 오는 사주 문장("수가 목을 키워 …")은 값 사이 글만 번역하면
    말이 되지 않으므로, 값 하나를 {0}으로 두고 뒷부분을 통째로 템플릿으로 삼는다.
    """
    if start >= len(seq) or seq[start][0] != 'gap':
        return set()
    lits, gaps_used, j = [''], 0, start + 1
    n = len(seq)
    while j < n:
        kind, val = seq[j]
        if kind == 'lit':
            lits[-1] += val
            j += 1
            if len(HANGUL.findall(''.join(lits))) >= 24 and END_PUNCT.search(lits[-1]):
                break
            continue
        if gaps_used >= CLAUSE_GAPS:
            break
        gaps_used += 1
        lits.append('')
        j += 1
        if j >= n:
            break
    pat = ''
    for k, lit in enumerate(lits):
        pat += lit
        if k < len(lits) - 1:
            pat += '{%d}' % k
    pat = re.sub(r'\s+', ' ', pat).strip()
    if not pat or pat.startswith(' {') or pat == '{0}':
        return set()
    if len(HANGUL.findall(re.sub(r'\{\d+\}', '', pat))) < 6:
        return set()
    if len(pat) > 420:
        return set()
    if re.search(r'[<>]|=\s*"|\bclass=|\brole=|\bstyle=|data-', pat):
        return set()
    return {pat}


def scan():
    pats = {}

    def visit(n):
        if hasattr(n, 'toDict'):
            n = n.toDict()
        if isinstance(n, list):
            for x in n:
                visit(x)
            return
        if not isinstance(n, dict):
            return
        if n.get('type') == 'BinaryExpression' and n.get('operator') == '+':
            parts = flatten(n)
            if any(k == 'lit' and HANGUL.search(v or '') for k, v in parts):
                for p in windows(atoms(parts)):
                    pats[p] = pats.get(p, 0) + 1
                seq = atoms(parts)
                for i in range(len(seq)):
                    for p in clauses(seq, i):
                        pats[p] = pats.get(p, 0) + 1
        for k, v in n.items():
            if k in ('type', 'raw'):
                continue
            visit(v)

    for f in JS_FILES:
        path = os.path.join(ROOT, 'js', f)
        if not os.path.exists(path):
            continue
        tree = esprima.parseScript(open(path, encoding='utf-8').read()).toDict()
        visit(tree)
    return pats


def main():
    pats = scan()
    keys = sorted(pats, key=lambda s: -len(re.sub(r'\{\d+\}', '', s)))
    json.dump({'meta': {'count': len(keys)}, 'patterns': keys},
              open(os.path.join(OUT, 'patterns.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=0)
    print('patterns:', len(keys))
    for k in keys[:10]:
        print('  ', k[:150])


if __name__ == '__main__':
    main()
