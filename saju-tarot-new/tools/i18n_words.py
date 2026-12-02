#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""남은 한글 조각(낱말) 사전 — 감사 리포트에서 한글 run 을 모아 번역한다.

템플릿이 덮지 못한 자리에 남는 낱말(조사 붙은 형태·동사 어미)을 마지막 그물로
사전에 넣는다. 조사 하나짜리·어미 파편은 넣지 않는다(문장 어디에나 붙어 오역이 커짐).
"""
import json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n_glossary as G
from i18n_build import mark, unmark, translate, LANG_IDX, needs

OUT = os.environ.get('I18N_OUT', '/workspace/i18n-work')
STOP = set('''이 가 은 는 을 를 의 에 도 만 와 과 로 으 나 고 며 서 도 만 부터 까지 처럼 보다
한 그 저 것 수 등 때 듯 채 뿐 밖 안 못 잘 더 덜 좀 다 또 및 그런 이런 저런
있다 없다 하다 되다 이다 아니다 그리고 그러나 하지만 그래서 그러면'''.split())


def words_from_report(path, min_h=2, max_h=8):
    rep = json.load(open(path, encoding='utf-8'))
    seen = {}
    for k, v in rep.items():
        if k.endswith('errors'):
            continue
        for it in v.get('items', []):
            for w in re.findall(r'[\uac00-\ud7a3]+', it['text']):
                if len(w) < min_h or len(w) > max_h:
                    continue
                if w in STOP:
                    continue
                seen[w] = seen.get(w, 0) + 1
    return seen


def main():
    rep = sys.argv[1] if len(sys.argv) > 1 else os.path.join(OUT, 'audit-report.json')
    words = words_from_report(rep)
    if not words:
        print('no words')
        return
    todo = {w: n for w, n in words.items()}
    print('candidate words', len(todo))
    for lang in ['en', 'ja', 'zh']:
        path = os.path.join(OUT, 'words-%s.json' % lang)
        table = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}
        need = [w for w in todo if w not in table]
        li = LANG_IDX[lang]
        for i in range(0, len(need), 50):
            batch = need[i:i + 50]
            marks = [mark(w) for w in batch]
            try:
                res = translate([m[0] for m in marks], lang)
            except Exception as e:
                sys.stderr.write('fail %s\n' % e)
                continue
            for w, m, t in zip(batch, marks, res):
                if t and not needs(t):
                    table[w] = unmark(t, m[1], li).strip()
            json.dump(table, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
            sys.stderr.write('%s %d/%d\n' % (lang, min(i + 50, len(need)), len(need)))
    print('done')


if __name__ == '__main__':
    main()
