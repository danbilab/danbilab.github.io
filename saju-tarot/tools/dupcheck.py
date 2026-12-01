#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""단비 사주·타로 — 섹션별 문장 중복률 측정기 (Node 없이 quickjs 사용)

사용: python3 tools/dupcheck.py [--verbose] [--json]
서로 다른 생년월일 표본으로 각 섹션 HTML을 렌더링하고,
섹션별 문장 겹침률(문자 shingle Jaccard)과 완전 동일 문장 수를 계산한다.
"""
import json
import os
import re
import sys

import quickjs

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = ['lunar.min.js', 'js/content.js', 'js/ilju.js', 'js/saju-core.js', 'js/diff.js', 'js/deep.js',
         'js/world.js', 'js/insight.js', 'js/six.js']

CASES = [
    ('1979-01-24 여 사시(09-10시)', 1979, 1, 24, 5, 'f'),
    ('1979-08-15 남 미시(13-14시)', 1979, 8, 15, 7, 'm'),
    ('1985-04-03 여 시간모름', 1985, 4, 3, -1, 'f'),
    ('1990-11-22 남 술시(19-20시)', 1990, 11, 22, 10, 'm'),
    ('1995-07-09 여 인시(03-04시)', 1995, 7, 9, 2, 'f'),
    ('2001-02-14 남 시간모름', 2001, 2, 14, -1, 'm'),
    ('1968-06-30 여 오시(11-12시)', 1968, 6, 30, 6, 'f'),
    ('1988-12-05 남 묘시(05-06시)', 1988, 12, 5, 3, 'm'),
]

SEC_FN = [
    ('05 재물·직업·연애', 'IX.secWealth(r).body'),
    ('06 신살', 'IX.secShinsal(r).body'),
    ('07 2027 신년', 'IX.secYear(r).body'),
    ('09 직업운', 'LF.secCareer(r).body'),
    ('10 중년운', 'LF.secMidlife(r).body'),
    ('11 노년운', 'LF.secElder(r).body'),
    ('12 배우자운', 'LF.secSpouse(r).body'),
    ('13 자녀운', 'LF.secChild(r).body'),
    ('14 부모운', 'LF.secParent(r).body'),
    ('15 개운법', 'IX.secGaewoon(r).body'),
    ('16 건강·귀인', 'IX.secHealth(r, IX.shinsal(r)).body'),
    ('21 전생', "'<p>'+r.past.one+'</p><p>'+r.past.gift+'</p><p>'+r.past.habit+'</p><p>'+r.past.match+'</p><p>'+(r.past.title||'')+'</p>'"),
    ('전체(6대+05~16)', 'ALL'),
]


def load():
    ctx = quickjs.Context()
    ctx.eval("var window = this; var document = {createElement:function(){return {style:{},classList:{add:function(){},remove:function(){}},appendChild:function(){},removeChild:function(){},select:function(){}}},body:{appendChild:function(){},removeChild:function(){}},getElementById:function(){return null},addEventListener:function(){}};")
    for f in FILES:
        with open(os.path.join(ROOT, f), encoding='utf-8') as fp:
            ctx.eval(fp.read())
    return ctx


def render(ctx, y, m, d, hour, gender):
    ctx.eval("globalThis.__R = SajuCore.compute({y:%d,m:%d,d:%d,hour:%d,gender:'%s'});" % (y, m, d, hour, gender))
    ok = ctx.eval("!!__R.ok")
    if not ok:
        raise SystemExit('compute failed: %s' % ctx.eval("__R.error"))
    out = {}
    ctx.eval("var IX = Insight, LF = LifeFortunes; var r = __R;")
    pieces = []
    for name, expr in SEC_FN:
        if expr == 'ALL':
            continue
        out[name] = str(ctx.eval(expr))
        pieces.append(out[name])
    out['전체(6대+05~16)'] = ''.join(pieces)
    ctx.eval("globalThis.__R = null;")
    return out


def strip_html(html):
    s = re.sub(r'<br\s*/?>', ' ', html)
    s = re.sub(r'</(p|div|li|h3|h4|article|tr)>', '\n', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = s.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"')
    return s


def sentences(html):
    """문장 단위로 자른다. 카드 제목·표 라벨처럼 문장이 아닌 줄은 제외한다."""
    out = []
    for line in strip_html(html).split('\n'):
        for s in re.split(r'(?<=[.!?])\s+', line):
            s = re.sub(r'\s+', ' ', s).strip()
            if len(s) < 12:
                continue
            if not re.search(r'(\.|\?|!|다|요|죠|까|네요)$', s):
                continue
            out.append(s)
    return out


def shingles(text, n=14):
    t = re.sub(r'[^0-9A-Za-z\uac00-\ud7a3]+', '', text)
    return set(t[i:i + n] for i in range(max(0, len(t) - n + 1)))


def jac(a, b):
    if not a and not b:
        return 1.0
    inter = len(a & b)
    uni = len(a | b)
    return inter / uni if uni else 1.0



def summary(rendered, names):
    """전체(06~16 + 6대) 기준 문장 공유율 요약"""
    all_s, per_chart = {}, {}
    for label, sec in rendered:
        seen = set()
        for n in names:
            for s in sentences(sec[n]):
                seen.add(s)
        per_chart[label] = len(seen)
        for s in seen:
            all_s[s] = all_s.get(s, 0) + 1
    total = sum(all_s.values())
    shared = sum(v for v in all_s.values() if v >= 2)
    uni = sum(1 for v in all_s.values() if v == len(rendered))
    return {'sentences': total, 'distinct': len(all_s), 'shared': shared,
            'shared_pct': 100.0 * shared / total if total else 0,
            'universal': uni, 'per_chart': per_chart}

def main():
    ctx = load()
    rendered = []
    for label, y, m, d, hour, gender in CASES:
        rendered.append((label, render(ctx, y, m, d, hour, gender)))

    names = [n for n, _ in SEC_FN]
    rows = []
    for name in names:
        sets = [sentences(sec[name]) for _, sec in rendered]
        sh = [shingles(' '.join(s)) for s in sets]
        jsum, jn, same_pairs = 0.0, 0, 0
        for i in range(len(sets)):
            for j in range(i + 1, len(sets)):
                jsum += jac(sh[i], sh[j])
                jn += 1
                A = set(sets[i])
                same_pairs += sum(1 for s in sets[j] if s in A)
        freq = {}
        for lst in sets:
            for s in set(lst):
                freq[s] = freq.get(s, 0) + 1
        universal = [s for s, c in freq.items() if c == len(sets)]
        rows.append({'section': name, 'jac': jsum / jn, 'same': same_pairs,
                     'universal': len(universal), 'sample': universal[:5],
                     'sent_avg': sum(len(x) for x in sets) / len(sets)})

    if '--json' in sys.argv:
        print(json.dumps(rows, ensure_ascii=False, indent=1))
        return
    print('%-20s %8s %10s %8s %8s' % ('섹션', 'Jaccard', '동일문장', '전원공통', '문장수'))
    for r in rows:
        print('%-18s %8.3f %10d %8d %8.0f' % (r['section'], r['jac'], r['same'], r['universal'], r['sent_avg']))
    body = [r for r in rows if r['section'] != '전체(6대+05~16)']
    print('평균 Jaccard %.3f · 쌍누적 동일문장 %d · 전원공통 문장 %d' % (
        sum(r['jac'] for r in body) / len(body), sum(r['same'] for r in body),
        sum(r['universal'] for r in body)))
    sm = summary(rendered, names[:-1])
    print('사주 8개 전체 문장 %d개(사주당 평균 %.0f) · 서로 다른 문장 %d개 · 이웃 사주와 겹치는 문장 %d개(%.1f%%) · 전원 공통 %d개' % (
        sm['sentences'], sm['sentences'] / len(rendered), sm['distinct'], sm['shared'], sm['shared_pct'], sm['universal']))
    if '--verbose' in sys.argv:
        for r in rows:
            if r['sample']:
                print('\n[%s] 전원 공통 문장 %d개' % (r['section'], r['universal']))
                for s in r['sample']:
                    print('  - ' + s)


if __name__ == '__main__':
    main()
