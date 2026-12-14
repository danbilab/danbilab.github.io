/* ==========================================================================
   단비 사주·타로 — 다국어(i18n) 엔진
   · 한국어 원문을 그대로 두고, 화면에 그려진 텍스트 노드·속성만 골라 번역합니다.
   · 언어팩(js/i18n/*.js)은 "한국어 원문 → 번역문" 사전입니다. 원문은 계산·비교에만
     쓰이고 화면에는 번역문이 나가므로 로직은 건드리지 않습니다.
   · 언어를 바꾸면 각 노드에 기억해 둔 한국어 원문에서 다시 번역하므로,
     이미 만들어진 리포트(사주·타로·궁합·손금·세계점술·AI 성향)도 즉시 바뀝니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var LABEL = { ko: 'KR', en: 'EN', ja: 'JP', zh: 'CN' };
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-CN' };
  var NAME = { ko: '한국어', en: 'English', ja: '日本語', zh: '中文' };
  var PACK = { en: './js/i18n/en.js', ja: './js/i18n/ja.js', zh: './js/i18n/zh.js' };
  var VER = '20261215ZODIAC2';
  var HANGUL = /[\uac00-\ud7a3\u3131-\u318e]/;
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];

  var DICT = {};                 // lang -> {원문: 번역}
  var PAT = {};                  // lang -> {템플릿: 번역}
  var PATIDX = {};               // lang -> {'첫3글자': [{re, tpl, lit}]}
  var LEADIDX = {};              // lang -> {'리터럴 첫3글자': [{re, tpl, lit}]} 값으로 시작하는 절
  var SHORTIDX = {};             // lang -> {'(': [{re, tpl}]} 첫 리터럴이 1~2글자인 템플릿 ('(' · '· ' 등)
  var trie = null;               // 원문 사전 트라이(최장 일치 분절용)
  var lang = 'ko';
  var miss = {};                 // 번역하지 못한 조각(검증용: window.__danbiMiss)
  var gap = {};                  // 화면에 한글로 남은 문장(검증용: window.__danbiGap)
  var origText = new WeakMap();  // textNode -> {src, out}
  var origAttr = new WeakMap();  // element -> {attr: {src, out}}
  var metaOrig = {};
  var observer = null;
  var timer = null;
  var busy = false;

  function hasHangul(s) { return HANGUL.test(s || ''); }
  function pad2(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function loadPacks() { return global.DANBI_I18N || {}; }

  /* ---------------- 사전 트라이 ---------------- */
  function buildTrie(d) {
    var root = { $: null, k: Object.create(null) };
    for (var key in d) {
      if (!d.hasOwnProperty(key) || key.length < 2) continue;
      var node = root;
      for (var i = 0; i < key.length; i++) {
        var ch = key.charAt(i);
        var next = node.k[ch] || (node.k[ch] = { $: null, k: Object.create(null) });
        node = next;
      }
      node.$ = d[key];
    }
    return root;
  }

  var UNIT = {
    '년': ['', '年', '年'], '월': ['', '月', '月'], '일': ['', '日', '日'],
    '세': ['', '歳', '岁'], '시': ['', '時', '时'], '분': [' min', '分', '分'],
    '개': ['', '個', '个'], '명': ['', '名', '名'], '점': [' pts', '点', '分'],
    '시간': [' h', '時間', '小时'], '개월': [' months', 'ヶ月', '个月'],
    '주': [' wk', '週', '周'], '번': ['', '回', '次'], '배': ['x', '倍', '倍'],
    '위': ['', '位', '位'], '살': ['', '歳', '岁'], '년생': ['', '年生', '年生'],
    '가지': ['', '種類', '种'], '장': ['', '枚', '张'], '종': ['', '種', '种']
  };
  var UNUM = /^(\d{1,4})\s*(년생|시간|개월|년|월|일|세|시|분|개|명|점|주|번|배|위|살|가지|장|종)$/;
  var URANGE = /^(\d{1,3})\s*[–~-]\s*(\d{1,3})\s*(년생|년|월|일|세|시|분|개월|가지|장|종)$/;
  /* 문장 속에 섞인 수치+단위 (1979년, 46세 …) */
  var UNUM_AT = /^(\d{1,4})\s*(년생|시간|개월|년|월|일|세|시|분|개|명|점|주|번|배|위|살|가지|장|종)(?![가-힣]|(?:대|째|간|동안|만|씩))/;
  var DATE_KO = /^(\d{4})\s*년\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일/;
  var YM_KO = /^(\d{4})\s*년\s*(\d{1,2})\s*월(?!\s*\d{1,2}\s*일)/;
  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ja: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    zh: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
  };

  var TAIL_PART = /^(.+?)(부터는|부터|까지는|까지|에는|에서|으로는|으로|에서는|은|는|이|가|을|를|의|에|로|와|과|도|만|쯤)$/;
  function unitFix(key) {
    /* 46세부터 · 30대까지 처럼 수치 뒤에 조사가 붙은 형태 */
    var tp = TAIL_PART.exec(key);
    if (tp && /\d/.test(tp[1])) {
      var head = unitFix(tp[1]);
      if (head != null) {
        var tailT = { '부터': 'from', '까지': 'to', '은': '', '는': '', '이': '', '가': '', '을': '', '를': '', '의': "'s", '에': 'in', '로': 'to', '와': 'and', '과': 'and', '도': 'too', '만': 'only' };
        var p2 = tp[2].replace(/(부터|까지|에는|에서|으로|에서는|으로는)(는)?$/, '$1');
        var tt = (lang === 'en') ? (tailT[p2] || '') : (PART[lang] && PART[lang][p2.charAt(0)]) || '';
        if (tp[2].indexOf('부터') === 0) tt = lang === 'en' ? 'from' : (lang === 'ja' ? 'から' : '从');
        if (tp[2].indexOf('까지') === 0) tt = lang === 'en' ? 'to' : (lang === 'ja' ? 'まで' : '到');
        if (tp[2].indexOf('에는') === 0 || tp[2].indexOf('에서') === 0) tt = lang === 'en' ? 'in' : (lang === 'ja' ? 'で' : '在');
        return lang === 'en' ? head + ' ' + tt : head + tt;
      }
    }
    var r = URANGE.exec(key);
    if (r) {
      var uu = UNIT[r[3]];
      if (uu && lang !== 'en') return r[1] + '–' + r[2] + uu[lang === 'ja' ? 1 : 2];
      if (uu) return r[1] + '–' + r[2] + (r[3] === '세' ? '' : '');
      return null;
    }
    var m = UNUM.exec(key);
    if (!m) return null;
    var u = UNIT[m[2]];
    if (!u) return null;
    var li = lang === 'en' ? 0 : lang === 'ja' ? 1 : 2;
    if (lang === 'en' && m[2] === '년생') return 'born ' + m[1];
    /* 12월 → December (기간이 아니라 달 이름일 때) */
    if (lang === 'en' && m[2] === '월' && +m[1] >= 1 && +m[1] <= 12) return MONTHS.en[+m[1] - 1];
    var tail = u[li];
    return tail === '' ? m[1] : m[1] + tail;
  }

  function hangulCount(s) {
    if (typeof s !== 'string') return 0;
    var m = s.match(/[\uac00-\ud7a3]/g);
    return m ? m.length : 0;
  }

  var fillDepth = 0;
  function fillTemplate(tpl, caps) {
    return tpl.replace(/\{(\d+)\}/g, function (m, i) {
      var v = caps[+i];
      if (v == null) return '';
      if (fillDepth > 3) return v;
      fillDepth++;
      var t;
      try { t = trCore(v); } catch (e) { t = null; } finally { fillDepth--; }
      if (t == null && v.length <= 3) {
        var d = DICT[lang];
        var exact = d && d[norm(v)];
        if (exact != null) t = exact;
      }
      return t == null ? v : t;
    });
  }

  /* 후보 비교: 번역문에 한글이 덜 남는 쪽, 같으면 더 길게 덮는 쪽 */
  function better(c, o, end, from) {
    if (o == null) return c;
    var len = end - from;
    if (len <= 0) return c;
    var h = hangulCount(o);
    var score = h * 6 - len;
    if (score < c.score) { c.h = h; c.len = len; c.score = score; c.end = end; c.out = o; }
    return c;
  }

  function scanText(text) {
    var idx = PATIDX[lang];
    var lead = LEADIDX[lang];
    var out = '', i = 0, n = text.length, covered = 0;
    while (i < n) {
      var cand = { end: i, out: null, h: 0, len: 0, score: 1e9 };
      /* 1) 조합 문장 템플릿 (값 사이에 낀 글) */
      if (idx) {
        var bucket = idx[text.slice(i, i + 3)];
        if (bucket) {
          for (var b = 0; b < bucket.length; b++) {
            var item = bucket[b];
            item.re.lastIndex = i;
            var m = item.re.exec(text);
            if (!m) continue;
            var end = i + m[0].length;
            if (end - i < 2) continue;
            better(cand, fillTemplate(item.tpl, m.slice(1)), end, i);
          }
        }
      }
      /* 1.5) 첫 리터럴이 1~2글자인 템플릿 ('(' · '·' 등) */
      if (cand.out == null) {
        var sh = SHORTIDX[lang];
        if (sh) {
          for (var L = 2; L >= 1; L--) {
            var pref = text.substr(i, L);
            if (pref.length < L) continue;
            var sl = sh[pref];
            if (!sl) continue;
            for (var sq = 0; sq < sl.length; sq++) {
              var sit = sl[sq];
              sit.re.lastIndex = i;
              var sm = sit.re.exec(text);
              if (!sm) continue;
              var send = i + sm[0].length;
              if (send - i < 3) continue;
              better(cand, fillTemplate(sit.tpl, sm.slice(1)), send, i);
            }
          }
        }
      }
      /* 2) 값으로 시작하는 절 템플릿: 앞쪽 긴 리터럴을 찾아 본다 */
      if (lead && cand.out == null && i < n - 2) {
        var prev = i ? text.charAt(i - 1) : '';
        if (!prev || /[\s\u2014·,.;:!?\n"'“‘(\[]/.test(prev)) {
          var stop = Math.min(n - 2, i + 26);
          for (var j = i; j < stop; j++) {
            var lb = lead[text.slice(j, j + 3)];
            if (!lb) continue;
            for (var q = 0; q < lb.length; q++) {
              var it = lb[q];
              it.re.lastIndex = i;
              var mm = it.re.exec(text);
              if (!mm) continue;
              better(cand, fillTemplate(it.tpl, mm.slice(1)), i + mm[0].length, i);
            }
          }
        }
      }
      /* 3) 문장 속 날짜·수치 */
      if (cand.out == null && lang !== 'ko') {
        var dm = DATE_KO.exec(text.slice(i));
        if (dm) {
          var mi = (+dm[2] || 1) - 1;
          var mo = (MONTHS[lang] || MONTHS.en)[mi] || dm[2];
          better(cand, lang === 'en' ? mo + ' ' + (+dm[3]) + ', ' + dm[1]
            : dm[1] + '-' + pad2(dm[2]) + '-' + pad2(dm[3]), i + dm[0].length, i);
        } else {
          var ym = YM_KO.exec(text.slice(i));
          if (ym) {
            /* 2026년 12월 → December 2026 · 2026年12月 */
            var ymi = (+ym[2] || 1) - 1;
            var ymo = (MONTHS[lang] || MONTHS.en)[ymi] || ym[2];
            better(cand, lang === 'en' ? ymo + ' ' + ym[1]
              : ym[1] + '年' + pad2(ym[2]).replace(/^0/, '') + '月', i + ym[0].length, i);
          } else {
            var um = UNUM_AT.exec(text.slice(i));
            if (um) {
              var uu = UNIT[um[2]];
              var li2 = lang === 'en' ? 0 : lang === 'ja' ? 1 : 2;
              if (uu) {
                if (lang === 'en' && um[2] === '년생') better(cand, 'born ' + um[1], i + um[0].length, i);
                else if (lang === 'en' && um[2] === '월' && +um[1] >= 1 && +um[1] <= 12) better(cand, MONTHS.en[+um[1] - 1], i + um[0].length, i);
                else better(cand, uu[li2] === '' ? um[1] : um[1] + uu[li2], i + um[0].length, i);
              }
            }
          }
        }
      }
      /* 3.5) 한 글자 오행 이름 (목 33.2%, 금 · 중화 …) */
      if (cand.out == null) {
        var ch1 = text.charAt(i);
        var ELI = '목화토금수';
        if (SINGLE1.indexOf(ch1) >= 0 && !/[\uac00-\ud7a3]/.test(text.charAt(i + 1))) {
          var elT;
          if (ELS[ch1]) {
            elT = (DICT[lang] && DICT[lang][ch1] != null) ? DICT[lang][ch1]
              : ELS[ch1][lang === 'en' ? 0 : lang === 'ja' ? 1 : 2];
          } else {
            /* 조사·대명사 한 글자는 사전의 뜻(은=銀 같은) 대신 문법에 맞는 값으로 */
            var pt = (PART[lang] || {})[ch1];
            elT = pt != null ? pt : (DICT[lang] && DICT[lang][ch1] != null ? DICT[lang][ch1] : null);
          }
          better(cand, elT, i + 1, i);
        }
      }
      /* 4) 낱말 사전 (최장 일치) */
      if (trie) {
        var node = trie, j2 = i, atomEnd = -1, atomVal = null;
        while (j2 < n) {
          var nx = node.k[text.charAt(j2)];
          if (!nx) break;
          node = nx; j2++;
          if (node.$) { atomEnd = j2; atomVal = node.$; }
        }
        if (atomEnd > i && atomEnd - i >= 2) better(cand, atomVal, atomEnd, i);
      }
      if (cand.out != null) {
        out += cand.out;
        covered += hangulCount(text.slice(i, cand.end));
        i = cand.end;
      } else {
        out += text.charAt(i);
        i++;
      }
    }
    var total = hangulCount(text);
    if (!total) return out;
    return out;
  }

  var ELS = { '목': ['Wood', '木', '木'], '화': ['Fire', '火', '火'], '토': ['Earth', '土', '土'],
    '금': ['Metal', '金', '金'], '수': ['Water', '水', '水'] };
  var EL_HAN = { '목': '木', '화': '火', '토': '土', '금': '金', '수': '水' };
  var EL_ONLY = /^([목화토금수])\s*(木|火|土|金|水)?$/;
  /* 템플릿이 놓친 자리에 홀로 남은 조사 — 뜻을 살려 옮긴다 */
  var PART = {
    en: { '의': "'s", '을': '', '를': '', '은': '', '는': '', '이': '', '가': '', '와': 'and', '과': 'and', '에': 'in', '로': 'to', '도': 'too' },
    ja: { '의': 'の', '을': '', '를': '', '은': 'は', '는': 'は', '이': '', '가': '', '와': 'と', '과': 'と', '에': 'に', '로': 'へ', '도': 'も' },
    zh: { '의': '的', '을': '', '를': '', '은': '', '는': '', '이': '', '가': '', '와': '和', '과': '和', '에': '在', '로': '到', '도': '也' }
  };
  /* 한 글자여도 문장 안에서 뜻이 서는 말 (오행 이름·나·효·만·띠) */
  var SINGLE1 = '목화토금수나효만띠의을를은는이가와과에로도';
  var EL_PCT = /^([목화토금수])\s*(木|火|土|金|水)?\s*(\d+(?:\.\d+)?)\s*%$/;

  function elFix(key) {
    var li = lang === 'en' ? 0 : lang === 'ja' ? 1 : 2;
    var m = EL_PCT.exec(key);
    if (m) {
      var t = ELS[m[1]][li];
      return (lang === 'en' ? t + ' ' : t + ' ') + m[3] + '%';
    }
    m = EL_ONLY.exec(key);
    if (m) return ELS[m[1]][li];
    return null;
  }

  function trCore(text, depth) {
    var d = DICT[lang];
    if (!d) return null;
    var key = norm(text);
    if (!key) return null;
    if (d[key] != null && !hasHangul(d[key])) return d[key];
    var e = elFix(key);
    if (e != null) return e;
    var u = unitFix(key);
    if (u != null && !hasHangul(u)) return u;
    if ((depth || 0) > 2) return null;
    var res = scanText(key);
    /* 조각번역이 중간에 멈춰 한글이 남으면 "문's 메일 보내기" 같은 값이 나온다.
       문장 전체가 번역된 경우(한글 0개)만 받아들인다. */
    if (typeof res === 'string' && !hasHangul(res)) return res;
    return null;
  }

  /* 문장 다발을 ' — '·'. '에서 끊어 조각마다 번역한다.
     화면 문장은 여러 절을 이어 만든 탓에 통째로는 사전에 없을 때가 많지만,
     절 하나는 그대로 사전에 있는 경우가 많다. */
  var SPLIT_RE = /(\s+—\s+|\.\s+|\?\s+|!\s+)/;
  function pieceTranslate(text, depth) {
    if (lang === 'ko' || !hasHangul(text)) return text;
    var hit = trCore(text, depth);
    if (hit != null) return hit;
    var parts = text.split(SPLIT_RE);
    if (parts.length < 3) return null;
    var out = '', improved = false, left = 0;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (SPLIT_RE.test(p) && !hasHangul(p)) { out += p; continue; }
      if (!hasHangul(p)) { out += p; continue; }
      var t = depth < 2 ? pieceTranslate(p.trim(), (depth || 0) + 1) : trCore(p.trim(), 2);
      if (t != null && !hasHangul(t)) { out += t; improved = true; }
      else { out += p; left += hangulCount(p); }
    }
    /* 한 조각이라도 한글이 남으면 섞인 문장이 되므로 번역을 쓰지 않는다 */
    if (improved && left === 0) return out;
    return null;
  }

  var WEEK = {
    ko: ['일', '월', '화', '수', '목', '금', '토'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    ja: ['日', '月', '火', '水', '木', '金', '土'],
    zh: ['日', '一', '二', '三', '四', '五', '六']
  };

  /* 화면·캔버스·공유 문구에서 직접 부르는 번역 함수 */
  function tr(s) {
    if (lang === 'ko' || !hasHangul(s)) return s;
    var key = norm(s);
    var hit = pieceTranslate(key, 0);
    if (hit != null) return hit;
    if (miss[key] == null) miss[key] = 1;
    gap[key] = 1;
    return s;
  }

  /* ---------------- DOM 번역 ---------------- */
  function keepSpace(origValue, core, translated) {
    var lead = /^\s*/.exec(origValue)[0];
    var trail = /\s*$/.exec(origValue)[0];
    return lead + translated + trail;
  }

  function transTextNode(node) {
    var val = node.nodeValue;
    if (val == null) return;
    var rec = origText.get(node);
    if (!hasHangul(val) && !rec) return;
    if (!rec) {
      if (!hasHangul(val)) return;
      rec = { src: val, out: null };
      origText.set(node, rec);
    } else if (val !== rec.out) {
      rec.src = val; // 외부에서 새 값으로 바뀜
    }
    if (lang === 'ko') {
      if (rec.src !== val) node.nodeValue = rec.src;
      rec.out = rec.src;
      return;
    }
    var core = norm(rec.src);
    var hit = pieceTranslate(core, 0);
    if (hit == null) {
      if (core.length > 12) miss[core] = 1;
      if (core.length > 1) gap[core] = 1;
      rec.out = val; return;
    }
    var out = keepSpace(rec.src, core, hit);
    rec.out = out;
    if (node.nodeValue !== out) node.nodeValue = out;
    if (global.__DANBI_I18N_DBG && out !== rec.src && hasHangul(out)) {
      global.__DANBI_I18N_DBG.push({ src: rec.src, out: out });
    }
  }

  function transAttrs(el) {
    if (!el.getAttribute) return;
    var rec = origAttr.get(el);
    if (!rec) { rec = {}; origAttr.set(el, rec); }
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var val = el.getAttribute(a);
      if (!hasHangul(val) && !rec[a]) continue;
      var r = rec[a];
      if (!r) {
        if (!hasHangul(val)) continue;
        r = rec[a] = { src: val, out: null };
      } else if (val !== r.out) { r.src = val; }
      if (lang === 'ko') {
        if (r.src !== val) el.setAttribute(a, r.src);
        r.out = r.src;
        continue;
      }
      var hit = trCore(norm(r.src));
      if (hit == null) { r.out = val; if (hasHangul(r.src)) gap[norm(r.src)] = 1; continue; }
      r.out = hit;
      if (val !== hit) el.setAttribute(a, hit);
    }
  }

  var origEl = new WeakMap();
  var INLINE_OK = { SPAN: 1, EM: 1, B: 1, I: 1, BR: 1, STRONG: 1, SMALL: 1, SUP: 1, U: 1, WBR: 1 };
  var SKIP_TAG = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, SVG: 1 };

  /* 인라인 태그로 나뉜 한 문장(예: <h1>동양의 사주 × <span>한 장의 리포트</span>로 읽다</h1>)은
     조각만 옮기면 말이 되지 않습니다. 요소 전체 문장이 사전에 있으면 그 문장으로 바꿔 넣습니다. */
  function shellize(el) {
    var d = DICT[lang];
    if (!d) return false;
    if (el.classList && (el.classList.contains('brand') || el.classList.contains('lang-switch') || el.classList.contains('fc-foot'))) return false;
    var kids = el.children;
    if (!kids || !kids.length) return false;
    if (el.getElementsByTagName('*').length > 8) return false;
    if (el.querySelector('a,button,input,select,textarea')) return false;
    for (var i = 0; i < kids.length; i++) {
      if (!INLINE_OK[kids[i].tagName]) return false;
    }
    var full = norm(el.textContent);
    if (!full || !hasHangul(full)) return false;
    var hit = d[full];
    if (hit == null || hit === full) return false;
    var rec = origEl.get(el);
    if (rec) {
      if (el.innerHTML !== rec.out) { origEl.delete(el); rec = null; }
    }
    if (!rec) { rec = { src: el.innerHTML, out: null }; }
    if (/<[a-z][\s\S]*>/i.test(hit)) el.innerHTML = hit;
    else el.textContent = hit;
    rec.out = el.innerHTML;
    origEl.set(el, rec);
    return true;
  }

  function restoreShells() {
    var all = document.querySelectorAll('[data-i18n-el]');
    Array.prototype.forEach.call(all, function (el) {
      var rec = origEl.get(el);
      if (rec && el.innerHTML === rec.out) el.innerHTML = rec.src;
      origEl.delete(el);
      el.removeAttribute('data-i18n-el');
    });
  }

  function walkNode(node) {
    try { walkNodeInner(node); } catch (e) { if (global.console) console.warn('[i18n]', e); }
  }

  function walkNodeInner(node) {
    if (!node) return;
    if (node.nodeType === 3) { transTextNode(node); return; }
    if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;
    if (node.nodeType === 1) {
      if (SKIP_TAG[node.tagName]) return;
      if (node.hasAttribute && node.hasAttribute('data-no-i18n')) return;
      transAttrs(node);
      if (lang !== 'ko' && hasHangul(node.textContent || '') && shellize(node)) {
        node.setAttribute('data-i18n-el', '1');
        return;
      }
    }
    var c = node.firstChild;
    while (c) {
      var nxt = c.nextSibling;
      walkNode(c);
      c = nxt;
    }
  }

  function walk(root) {
    if (!root) return;
    walkNode(root);
  }

  /* ---------------- 문서 정보(제목·설명·OG) ---------------- */
  var META_KEYS = ['title', 'og:title', 'og:description', 'og:site_name', 'twitter:title', 'twitter:description'];
  function initMeta() {
    metaOrig.title = document.title;
    metaOrig.description = (document.querySelector('meta[name="description"]') || {}).content || '';
    metaOrig.og = {};
    META_KEYS.forEach(function (k) {
      var sel = k === 'title' ? null : 'meta[property="' + k + '"],meta[name="' + k + '"]';
      if (!sel) return;
      var el = document.querySelector(sel);
      if (el) metaOrig.og[k] = el.getAttribute('content');
    });
  }
  function applyMeta() {
    var d = DICT[lang];
    function tt(s) {
      if (!s) return s;
      if (lang === 'ko' || !d) return s;
      var hit = d[s.trim()] || d[s] || null;
      return hit || s;
    }
    if (metaOrig.title) document.title = tt(metaOrig.title);
    var md = document.querySelector('meta[name="description"]');
    if (md && metaOrig.description) md.setAttribute('content', tt(metaOrig.description));
    Object.keys(metaOrig.og || {}).forEach(function (k) {
      var el = document.querySelector('meta[property="' + k + '"],meta[name="' + k + '"]');
      if (el) el.setAttribute('content', tt(metaOrig.og[k]));
    });
  }

  /* ---------------- 언어 전환 ---------------- */
  function setLang(next, silent) {
    if (LANGS.indexOf(next) < 0) next = 'ko';
    ensure(next, function () {
      lang = next;
      document.documentElement.lang = HTML_LANG[lang] || lang;
      document.documentElement.setAttribute('data-lang', lang);
      restoreShells();
      walk(document.body);
      applyMeta();
      syncSwitch();
      try { localStorage.setItem('danbi:lang', lang); } catch (e) { }
      if (!silent) {
        try {
          var u = new URL(location.href);
          if (lang === 'ko') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
          history.replaceState(null, '', u.pathname + (u.search || '') + (u.hash || ''));
        } catch (e) { }
        global.dispatchEvent(new CustomEvent('danbi:lang', { detail: { lang: lang } }));
      }
    });
  }

  function current() { return lang; }

  function syncSwitch() {
    var box = document.getElementById('langSwitch');
    if (!box) return;
    Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var live = document.getElementById('langLabel');
    if (live) live.textContent = NAME[lang];
  }

  /* ---------------- 언어팩 로딩 ---------------- */
  var waiting = [];
  var loading = {};

  function ready(l) { return l === 'ko' || (DICT[l] && PAT[l]); }

  function flush(l) {
    if (!ready(l)) return;
    buildTrieFor(l);
    if (l === lang) useTrie(l);
    var q = waiting; waiting = [];
    q.forEach(function (f) { if (typeof f === 'function') f(); });
  }

  function loadPart(l, part) {
    var key = part + l;
    if (loading[key]) return;
    loading[key] = true;
    var sc = document.createElement('script');
    sc.async = true;
    sc.src = part === 'dict'
      ? PACK[l] + '?v=' + VER
      : './js/i18n/pat-' + l + '.js?v=' + VER;
    sc.onload = sc.onerror = function () {
      if (part === 'dict') {
        DICT[l] = (loadPacks())[l] || DICT[l] || {};
      } else {
        PAT[l] = (global.DANBI_I18N_PAT || {})[l] || {};
        if (!PATIDX[l]) PATIDX[l] = buildPatIndex(l);
      }
      flush(l);
    };
    document.head.appendChild(sc);
  }

  function ensure(l, cb) {
    if (ready(l)) { if (cb) cb(); return; }
    if (typeof cb === 'function') waiting.push(cb);
    if (l === 'ko') { flush(l); return; }
    if (!loading['dict' + l]) loadPart(l, 'dict');
    if (!loading['pat' + l]) loadPart(l, 'pat');
  }

  var tries = {};
  function buildTrieFor(l) { if (DICT[l]) tries[l] = buildTrie(DICT[l]); }
  function useTrie(l) {
    trie = tries[l] || (DICT[l] ? (tries[l] = buildTrie(DICT[l])) : null);
    if (!PATIDX[l] && PAT[l]) PATIDX[l] = buildPatIndex(l);
  }

  var pendingLang = null;

  function buildPatIndex(l) {
    var d = PAT[l];
    var idx = {};
    var lead = {};
    PATIDX[l] = idx;
    LEADIDX[l] = lead;
    SHORTIDX[l] = {};
    if (!d) return idx;
    for (var key in d) {
      if (!d.hasOwnProperty(key)) continue;
      var parts = key.split(/\{\d+\}/);
      if (parts.length < 2) continue;
      var src, re;
      var first = parts[0];
      if (first.length >= 3) {
        src = parts.map(function (p) {
          return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }).join('([\\s\\S]{0,90}?)');
        try { re = new RegExp(src, 'y'); } catch (e) { continue; }
        var k3 = first.slice(0, 3);
        (idx[k3] || (idx[k3] = [])).push({ re: re, tpl: d[key], lit: first.length });
        continue;
      }
      /* 첫 리터럴이 '(' · '· ' 처럼 1~2글자인 템플릿: 같은 글자로 시작하는 자리에서 찾는다 */
      if (first.length <= 2) {
        var src3 = parts.map(function (p) {
          return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }).join('([\\s\\S]{0,90}?)');
        var re3;
        try { re3 = new RegExp(src3, 'y'); } catch (e3) { continue; }
        var si = SHORTIDX[l] || (SHORTIDX[l] = {});
        (si[first] || (si[first] = [])).push({ re: re3, tpl: d[key] });
        continue;
      }
      /* 값으로 시작하는 절: 첫 리터럴은 짧고(조사 등) 뒤에 긴 리터럴이 온다 */
      if (!first) {
        var anchor = '';
        for (var pi = 1; pi < parts.length; pi++) {
          if (parts[pi].length >= 3) { anchor = parts[pi].slice(0, 3); break; }
        }
        if (!anchor) continue;
        var body = parts.slice(1).map(function (p) {
          return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }).join('([\\s\\S]{0,90}?)');
        try { re = new RegExp('([^\n.!?\u2026]{1,18}?)' + body, 'y'); } catch (e) { continue; }
        (lead[anchor] || (lead[anchor] = [])).push({ re: re, tpl: d[key] });
      }
    }
    return idx;
  }

  /* ---------------- 관찰자 ---------------- */
  function startObserver() {
    if (!global.MutationObserver) return;
    observer = new MutationObserver(function (records) {
      if (busy) return;
      var has = false;
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') { has = true; break; }
        if (r.type === 'childList' && (r.addedNodes.length || r.removedNodes.length)) { has = true; break; }
        if (r.type === 'attributes') { has = true; break; }
      }
      if (!has) return;
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        if (lang === 'ko') return;
        busy = true;
        try { walk(document.body); } finally { busy = false; }
      }, 40);
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  /* ---------------- 초기화 ---------------- */
  function pickLang() {
    try {
      var q = (new URL(location.href).searchParams.get('lang') || '').toLowerCase();
      /* ?lang=zh-CN · ?lang=zh-Hans · ?lang=en-US 처럼 지역 코드가 붙어 와도 받아 준다 */
      var m = /^(ko|en|ja|zh)(?:[-_]|$)/.exec(q);
      if (m) return m[1];
      if (LANGS.indexOf(q) >= 0) return q;
      var saved = localStorage.getItem('danbi:lang');
      if (saved && LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { }
    /* 첫 방문 기본 언어는 한국어 — 브라우저 언어와 관계없이 KR 로 연다 */
    return 'ko';
  }

  function bindSwitch() {
    var box = document.getElementById('langSwitch');
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-lang]') : null;
      if (!b) return;
      var l = b.getAttribute('data-lang');
      if (l === lang) return;
      pendingLang = l;
      setLang(l);
    });
  }

  function init() {
    try { initInner(); } catch (e) { if (global.console) console.warn('[i18n init]', e); startObserver(); }
  }

  function initInner() {
    initMeta();
    bindSwitch();
    var l = pickLang();
    pendingLang = l;
    if (l === 'ko') { lang = 'ko'; document.documentElement.lang = 'ko'; syncSwitch(); startObserver(); prefetch(); return; }
    ensure(l, function () {
      lang = l; pendingLang = l;
      document.documentElement.lang = HTML_LANG[l] || l;
      document.documentElement.setAttribute('data-lang', l);
      useTrie(l);
      busy = true;
      try { walk(document.body); applyMeta(); } finally { busy = false; }
      syncSwitch();
      startObserver();
      prefetch();
      try { global.dispatchEvent(new CustomEvent('danbi:lang', { detail: { lang: lang, initial: true } })); } catch (e) { }
    });
  }

  function prefetch() {
    try {
      var c = navigator.connection;
      if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
    } catch (e) { }
    setTimeout(function () {
      LANGS.forEach(function (l) { if (l !== 'ko') { ensure(l); } });
    }, 4000);
  }

  /* 언어팩이 늦게 도착해도 trie를 현재 언어로 맞춘다 */
  function refreshTrie() { useTrie(lang); }

  global.DANBI_I18N_TR = tr;
  global.DANBI_I18N = global.DANBI_I18N || {};
  global.DANBI_I18N.t = tr;
  global.DANBI_I18N.setLang = function (l) { pendingLang = l; setLang(l); };
  global.DANBI_I18N.lang = current;
  global.DANBI_I18N.langs = LANGS;
  global.DANBI_I18N.label = function (l) { return LABEL[l || lang]; };
  global.DANBI_I18N.refresh = function () { if (lang !== 'ko') { useTrie(lang); } walk(document.body); };
  global.DANBI_I18N.miss = function () { return Object.keys(miss); };
  global.DANBI_I18N.gaps = function () { return Object.keys(gap); };
  global.__danbiGap = gap;
  global.DANBI_I18N.weekday = function (i) { return (WEEK[lang] || WEEK.ko)[i % 7]; };
  global.__danbiMiss = miss;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* 언어팩이 로드될 때마다 트라이 갱신 */
  var origAppend = null;
  document.addEventListener('danbi:packready', function () { refreshTrie(); });
})(window);
