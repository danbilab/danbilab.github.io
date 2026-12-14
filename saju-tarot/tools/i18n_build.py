#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""단비 사주·타로 — 언어팩 빌더.

1) atoms.json 의 한글 문자열에 용어집(INLINE)을 감싼 표식을 심어 기계번역
2) 번역 결과의 표식을 각 언어의 전문용어로 되돌림
3) OVERRIDES·생성 조합(주역 괘·타로 카드·룬)을 덮어쓰고 js/i18n/*.js 로 출력
"""
import hashlib, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n_glossary as G
from i18n_translate import translate

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.environ.get('I18N_OUT', '/workspace/i18n-work')
LANG_IDX = {'en': 0, 'ja': 1, 'zh': 2}
SENT = '\u27e6T%d\u27e7'  # ⟦T0⟧

INLINE = sorted(G.INLINE, key=lambda t: -len(t[0]))


def mark(text):
    """INLINE 용어를 표식으로 바꾼다. 표식→용어 표를 함께 돌려준다."""
    terms = []
    out = text
    for ko, en, ja, zh in INLINE:
        if ko in out:
            idx = len(terms)
            terms.append((ko, en, ja, zh))
            out = out.replace(ko, SENT % idx)
    return out, terms


def unmark(text, terms, li):
    for i, t in enumerate(terms):
        text = text.replace(SENT % i, t[li + 1])
    return text


def load_cache(lang):
    p = os.path.join(OUT, 'mt-%s.json' % lang)
    if os.path.exists(p):
        return json.load(open(p, encoding='utf-8'))
    return {}


def save_cache(lang, cache):
    p = os.path.join(OUT, 'mt-%s.json' % lang)
    json.dump(cache, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)


def needs(text):
    # 한글 음절만 남아 있으면 아직 번역이 필요하다. (한자·가나는 통과)
    return bool(re.search(r'[\uac00-\ud7a3]', text))


def run_mt(langs):
    atoms = json.load(open(os.path.join(OUT, 'atoms.json'), encoding='utf-8'))['atoms']
    marked = {}
    for a in atoms:
        marked[a] = mark(a)[0]
    for lang in langs:
        cache = load_cache(lang)
        todo = [a for a in atoms if marked[a] not in cache]
        sys.stderr.write('%s: %d todo / %d\n' % (lang, len(todo), len(atoms)))
        li = LANG_IDX[lang]
        for i in range(0, len(todo), 50):
            batch = todo[i:i + 50]
            src = [marked[a] for a in batch]
            try:
                res = translate(src, lang)
            except Exception as e:
                sys.stderr.write('batch failed at %d: %s\n' % (i, e))
                continue
            for a, s, t in zip(batch, src, res):
                if t and not needs(t):
                    cache[s] = t
            save_cache(lang, cache)
            sys.stderr.write('  %d/%d\n' % (min(i + 50, len(todo)), len(todo)))
        miss = [a for a in atoms if marked[a] not in cache]
        sys.stderr.write('%s missing %d\n' % (lang, len(miss)))
        if miss:
            json.dump(miss, open(os.path.join(OUT, 'missing-%s.json' % lang), 'w', encoding='utf-8'),
                      ensure_ascii=False, indent=0)


def run_mt_patterns(langs):
    pats = json.load(open(os.path.join(OUT, 'patterns.json'), encoding='utf-8'))['patterns']
    for lang in langs:
        cache = load_cache('pat-' + lang)
        todo = [p for p in pats if p not in cache]
        sys.stderr.write('pat-%s: %d todo / %d\n' % (lang, len(todo), len(pats)))
        for i in range(0, len(todo), 40):
            batch = todo[i:i + 40]
            marks = [mark(p) for p in batch]
            src = [re.sub(r'\{(\d+)\}', '\u27e6\\1\u27e7', m[0]) for m in marks]
            try:
                res = translate(src, lang)
            except Exception as e:
                sys.stderr.write('pat batch failed %d: %s\n' % (i, e))
                continue
            li = LANG_IDX[lang]
            for p, m, t in zip(batch, marks, res):
                if t and not needs(t):
                    t = unmark(t, m[1], li)
                    cache[p] = re.sub(r'\u27e6\s*(\d+)\s*\u27e7', r'{\1}', t)
            save_cache('pat-' + lang, cache)
            sys.stderr.write('  %d/%d\n' % (min(i + 40, len(todo)), len(todo)))
        miss = [p for p in pats if p not in cache]
        sys.stderr.write('pat-%s missing %d\n' % (lang, len(miss)))
        if miss:
            json.dump(miss, open(os.path.join(OUT, 'missing-pat-%s.json' % lang), 'w', encoding='utf-8'),
                      ensure_ascii=False, indent=0)


BAD_START = re.compile(r'^([가-힣]{0,3}(라|으로|기운이|같은|합니다|입니다)\s|기운이|같은 )')


def usable_pattern(pat):
    '''값으로 시작하는 절 템플릿({0}… )도 살린다. 첫 리터럴이 비면 그 다음 리터럴로 판단.'''
    parts = [p for p in re.split(r'\{\d+\}', pat)]
    first = ''
    for p in parts:
        if p.strip():
            first = p
            break
    leading = bool(parts) and not parts[0].strip()
    total_h = len(re.findall(r'[\uac00-\ud7a3]', pat))
    if leading:
        # 값으로 시작하는 절은 첫 리터럴이 조사 한두 글자일 수 있다. 전체 글자량으로 판단.
        if total_h < 10:
            return False
        if BAD_START.match(re.sub(r'^\{0\}', '', pat.lstrip())):
            return False
        return True
    need = 4
    if len(re.findall(r'[\uac00-\ud7a3]', first)) < need:
        # 조사·문장부호로 시작하는 절도 통째로 살린다 (조각 번역이 되지 않는 자리)
        return total_h >= 8
    body = pat.lstrip()
    if BAD_START.match(body):
        return False
    if body.startswith(('기운이', '같은 ', '합니다', '입니다', '이라', '라 ')):
        return False
    return True


def write_pattern_pack(lang):
    pats = [p for p in json.load(open(os.path.join(OUT, 'patterns.json'), encoding='utf-8'))['patterns']
            if usable_pattern(p) or p in getattr(G, 'PAT_OVERRIDES', {})]
    cache = load_cache('pat-' + lang)
    table = {p: cache[p] for p in pats if p in cache}
    for k, v in getattr(G, 'PAT_OVERRIDES', {}).items():
        table[k] = clean_target(v[{'en': 0, 'ja': 1, 'zh': 2}[lang]])
    for k in list(table):
        table[k] = clean_target(table[k])
    dest = os.path.join(ROOT, 'js', 'i18n', 'pat-%s.js' % lang)
    with open(dest, 'w', encoding='utf-8') as fp:
        fp.write('/* 단비 사주·타로 — %s 조합 문장 사전 (생성 파일: tools/i18n_build.py) */\n' % lang)
        fp.write('window.DANBI_I18N_PAT=window.DANBI_I18N_PAT||{};window.DANBI_I18N_PAT["%s"]={%s};\n' % (lang, jsexport(table)))
    sys.stderr.write('pat-%s: %d entries\n' % (lang, len(table)))


HAN_PAREN = re.compile(r'\s*\(\s*[\uac00-\ud7a3]+\s*\)')


MARK_LEFT = re.compile(r'[\u27e6\u29e7]\s*T?\d*\s*[\u27e7\u29e7]?')
MARK_CHARS = re.compile(r'[\u27e6\u27e7\u29e7]')


def clean_target(t):
    '''번역문에 남은 한글 괄호 읽기(예: "Zi hour (자)")와
    기계번역이 옮겨 버린 용어 표식(⟦T0⟧ → ⟦January⟧)을 지운다.'''
    if not isinstance(t, str):
        return t
    t = MARK_LEFT.sub('', t)
    t = MARK_CHARS.sub('', t)
    t = HAN_PAREN.sub('', t)
    t = re.sub(r'\.\.(?=\s|$)', '.', t)
    return t


def jsexport(pairs):
    body = ','.join(json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v, ensure_ascii=False)
                    for k, v in sorted(pairs.items()))
    return body


def write_pack(lang):
    atoms = json.load(open(os.path.join(OUT, 'atoms.json'), encoding='utf-8'))['atoms']
    cache = load_cache(lang)
    li = LANG_IDX[lang]
    table = {}
    untranslated = []
    # 손으로 다듬은 표제·보정은 원문 목록에 없어도 항상 싣는다
    for src in (G.OVERRIDES, G.SHELL_AND_OVERRIDES, G.SHELL):
        for k, v in src.items():
            table[k] = v[li]
    for a in atoms:
        if a in G.SHELL_AND_OVERRIDES:
            table[a] = G.SHELL_AND_OVERRIDES[a][li]
            continue
        if a in G.OVERRIDES:
            table[a] = G.OVERRIDES[a][li]
            continue
        s, terms = mark(a)
        t = cache.get(s)
        if not t:
            untranslated.append(a)
            continue
        t = unmark(t, terms, li)
        table[a] = t
        # 화면에서는 문장 사이를 ' — '로 잇고 끝 마침표를 지운다(js 의 one()). 같은 번역으로 두 표기를 모두 덮는다.
        dash = re.sub(r'\.\s*$', '', re.sub(r'\.\s+', ' — ', a))
        for v in (dash, re.sub(r'\s+—\s+', '. ', a)):
            if v != a and v not in table and len(v) >= 6:
                table[v] = t
        # 긴 문장 다발은 문장 하나씩으로 나눠서도 넣는다.
        # 엔진이 다른 경계에서 잘라도 조각마다 제 번역을 찾도록 (문장 수가 맞을 때만).
        for sp, tp in split_pairs(a, t):
            if sp not in table and len(re.findall(r'[\uac00-\ud7a3]', sp)) >= 8:
                table[sp] = tp
                sd = re.sub(r'\.\s*$', '', re.sub(r'\.\s+', ' — ', sp))
                if sd != sp and sd not in table:
                    table[sd] = tp


    # HTML 태그가 섞인 원문은 화면에서 태그 없이 한 문장으로 나온다.
    # 태그를 지운 문장으로도 같은 번역을 찾을 수 있게 한 벌 더 넣는다.
    plain = {}
    for k, v in table.items():
        if '<' not in k or not isinstance(v, str):
            continue
        pk = re.sub(r'\s+', ' ', re.sub(r'<[^>]*>', '', k)).strip()
        pv = re.sub(r'\s+', ' ', re.sub(r'<[^>]*>', '', v)).strip()
        if len(re.findall(r'[\uac00-\ud7a3]', pk)) >= 8 and not needs(pv) and pk not in table:
            plain[pk] = pv
    table.update(plain)

    # 용어 + 조사 형태 (수가·목이·재성은 …)
    terms = term_forms(lang)
    for k, v in terms.items():
        if k not in table:
            table[k] = v
    # 감사에서 남은 낱말 보충 (words-<lang>.json) — 용어 사전이 우선
    wp = os.path.join(OUT, 'words-%s.json' % lang)
    if os.path.exists(wp):
        for k, v in json.load(open(wp, encoding='utf-8')).items():
            if k not in table and k not in terms:
                table[k] = v
    # 생성 조합(주역 괘·타로 카드·룬)은 별도 파일에서 병합
    extra = os.path.join(OUT, 'extra-%s.json' % lang)
    if os.path.exists(extra):
        table.update(json.load(open(extra, encoding='utf-8')))
    for k, v in G.SHELL.items():
        table[k] = v[li]
    for k in list(table):
        table[k] = clean_target(table[k])
    dest = os.path.join(ROOT, 'js', 'i18n', '%s.js' % lang)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, 'w', encoding='utf-8') as fp:
        fp.write('/* 단비 사주·타로 — %s 언어팩 (기계 번역 + 용어 보정). 생성 파일: tools/i18n_build.py */\n' % lang)
        fp.write('window.DANBI_I18N=window.DANBI_I18N||{};window.DANBI_I18N["%s"]={%s};\n' % (lang, jsexport(table)))
    sys.stderr.write('%s: %d entries, %d untranslated\n' % (lang, len(table), len(untranslated)))
    if untranslated:
        json.dump(untranslated, open(os.path.join(OUT, 'untranslated-%s.json' % lang), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=0)



def term_forms(lang):
    """전문용어 + 조사 형태(수가·목이·재성은 …)를 용어집에서 만들어 넣는다.

    화면 문장은 josa() 로 조사를 붙여 만든 값을 사이에 끼워 넣기 때문에,
    템플릿의 값 자리에 '수가' 같은 형태가 들어온다. 이걸 그대로 두면
    번역문 한가운데에 한글이 남는다.
    """
    li = LANG_IDX[lang]
    base = {}
    for ko, en, ja, zh in G.INLINE:
        if ' ' in ko or len(ko) > 4:
            continue
        base[ko] = (en, ja, zh)[li]
    extra = {
        '목': ('Wood', '木', '木'), '화': ('Fire', '火', '火'), '토': ('Earth', '土', '土'),
        '금': ('Metal', '金', '金'), '수': ('Water', '水', '水'),
        '갑': ('Gap', '甲', '甲'), '을': ('Eul', '乙', '乙'), '병': ('Byeong', '丙', '丙'),
        '정': ('Jeong', '丁', '丁'), '무': ('Mu', '戊', '戊'), '기': ('Gi', '己', '己'),
        '경': ('Gyeong', '庚', '庚'), '신': ('Sin', '辛', '辛'), '임': ('Im', '壬', '壬'),
        '계': ('Gye', '癸', '癸'),
        '자': ('Ja', '子', '子'), '축': ('Chuk', '丑', '丑'), '인': ('In', '寅', '寅'),
        '묘': ('Myo', '卯', '卯'), '진': ('Jin', '辰', '辰'), '사': ('Sa', '巳', '巳'),
        '오': ('O', '午', '午'), '미': ('Mi', '未', '未'), '유': ('Yu', '酉', '酉'),
        '술': ('Dog', '戌', '戌'), '해': ('Pig', '亥', '亥'),
        '쥐': ('Rat', 'ネズミ', '鼠'), '소': ('Ox', '牛', '牛'), '호랑이': ('Tiger', '虎', '虎'),
        '토끼': ('Rabbit', '兎', '兔'), '용': ('Dragon', '龍', '龙'), '뱀': ('Snake', '蛇', '蛇'),
        '말': ('Horse', '馬', '马'), '양': ('Sheep', '羊', '羊'), '원숭이': ('Monkey', '猿', '猴'),
        '닭': ('Rooster', '鶏', '鸡'), '개': ('Dog', '犬', '狗'), '돼지': ('Pig', '豚', '猪')
    }
    for k, v in extra.items():
        base.setdefault(k, v[li])
    # 60갑자(갑자·을축 …) — 대운·세운 문장에 그대로 끼어든다
    gan = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계']
    gan_h = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
    gan_r = ['Gap', 'Eul', 'Byeong', 'Jeong', 'Mu', 'Gi', 'Gyeong', 'Sin', 'Im', 'Gye']
    ji = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해']
    ji_h = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
    ji_r = ['ja', 'chuk', 'in', 'myo', 'jin', 'sa', 'o', 'mi', 'sin', 'yu', 'sul', 'hae']
    for a in range(10):
        for b in range(12):
            ko = gan[a] + ji[b]
            # 한글 읽기만 있는 자리에는 로마자만 — 한자는 원문 옆에 이미 붙어 있다
            base[ko] = ('%s%s' % (gan_r[a], ji_r[b]), gan_h[a] + ji_h[b], gan_h[a] + ji_h[b])[li]
    parts = ['이', '가', '은', '는', '을', '를', '과', '와', '로', '으로', '의', '에', '도', '만',
             '부터', '까지', '에서']
    out = {}
    for ko, t in base.items():
        if not t:
            continue
        out[ko] = t
        for p in parts:
            out[ko + p] = t
    return out


def split_pairs(src, tgt):
    """원문과 번역문을 같은 문장 수로 나눠 짝짓는다. 수가 다르면 포기."""
    parts = [p.strip() for p in re.split(r'(?:\.\s+|\s+—\s+)', src) if p.strip()]
    if len(parts) < 2:
        return []
    tp = [p.strip() for p in re.split(r'(?<=[.!?。！？])\s+', tgt) if p.strip()]
    if len(tp) != len(parts):
        return []
    return list(zip(parts, tp))


if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'all'
    langs = sys.argv[2:] or ['en', 'ja', 'zh']
    if mode == 'mt':
        run_mt(langs)
    if mode == 'patmt':
        run_mt_patterns(langs)
    if mode in ('pack', 'all'):
        for lang in langs:
            write_pack(lang)
            write_pattern_pack(lang)
    if mode == 'all':
        run_mt(langs)
