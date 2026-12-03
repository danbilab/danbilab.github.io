/* ==========================================================================
   단비 운세 — 매일 한 줄 질문 (ask)
   · 날짜로 매일 다른 질문 하나 + 4가지 보기 + 맞춤 해석
   · 한 줄 메모의 키워드를 감지해 공감·해석을 덧붙임
   · 기록은 브라우저 localStorage에만 저장 (서버 전송 없음)
   ========================================================================== */
(function (global) {
  'use strict';

  var LS = 'danbi.ask.v1';
  var D = global.DANBI_ASK_DATA || null;

  function lang() {
    try { return (global.DANBI_I18N && global.DANBI_I18N.lang && global.DANBI_I18N.lang()) || 'ko'; }
    catch (e) { return 'ko'; }
  }
  function T(o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    var l = lang();
    return o[l] != null ? o[l] : (o.ko || '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function tpl(s, map) {
    return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) {
      return map[k] == null ? '' : map[k];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function dayNum(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function has(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k); }

  /* ---------------- 저장 (브라우저에만) ---------------- */
  function read() {
    try {
      var raw = global.localStorage && localStorage.getItem(LS);
      var o = raw ? JSON.parse(raw) : null;
      if (!o || !o.entries || !o.entries.length && !o.off) o = { v: 1, entries: [], off: {} };
      if (!o.off) o.off = {};
      if (!o.entries) o.entries = [];
      return o;
    } catch (e) { return { v: 1, entries: [], off: {} }; }
  }
  function write(o) {
    try { global.localStorage.setItem(LS, JSON.stringify(o)); } catch (e) { }
  }
  function entryOf(st, d, qid) {
    for (var i = st.entries.length - 1; i >= 0; i--) {
      if (st.entries[i].d === d && st.entries[i].q === qid) return st.entries[i];
    }
    return null;
  }
  function upsert(e) {
    var st = read();
    var found = null;
    for (var i = st.entries.length - 1; i >= 0; i--) {
      if (st.entries[i].d === e.d && st.entries[i].q === e.q) { found = st.entries[i]; break; }
    }
    if (found) {
      if (e.o != null) found.o = e.o;
      if (e.memo != null) found.memo = e.memo;
      if (e.kw) found.kw = e.kw;
      found.ts = Date.now();
    } else {
      st.entries.push({ d: e.d, q: e.q, o: e.o == null ? null : e.o, memo: e.memo || '', kw: e.kw || [], ts: Date.now() });
    }
    if (st.entries.length > 500) st.entries = st.entries.slice(-500);
    write(st);
    return found || st.entries[st.entries.length - 1];
  }
  function removeAll() { write({ v: 1, entries: [], off: {} }); }

  /* ---------------- 날짜 ---------------- */
  function fmtDate(dstr) {
    var p = String(dstr || '').split('-');
    if (p.length < 3) return dstr || '';
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var l = lang(), U = (D && D.ui) || {};
    var M = { ko: +p[1] + '월 ' + (+p[2]) + '일', en: ((U.monthsShort || {}).en || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'])[+p[1] - 1] + ' ' + (+p[2]), ja: (+p[1]) + '月' + (+p[2]) + '日', zh: (+p[1]) + '月' + (+p[2]) + '日' };
    var W = (U.weekdays || { ko: ['일', '월', '화', '수', '목', '금', '토'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ja: ['日', '月', '火', '水', '木', '金', '土'], zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'] })[l] || [];
    var w = W[d.getDay()] || '';
    if (l === 'en') return M.en + ' (' + w + ')';
    if (l === 'ja') return M.ja + '（' + w + '）';
    if (l === 'zh') return M.zh + '（' + w + '）';
    return M.ko + ' (' + w + ')';
  }
  function dateKeyOf(dstr) { return { y: +String(dstr).slice(0, 4), m: +String(dstr).slice(5, 7), d: +String(dstr).slice(8, 10) }; }

  /* ---------------- 질문 선택 ---------------- */
  function questions() { return (D && D.questions) || []; }
  function qById(id) {
    var qs = questions();
    for (var i = 0; i < qs.length; i++) if (qs[i].id === id) return qs[i];
    return qs[0] || null;
  }
  function qIndex(id) {
    var qs = questions();
    for (var i = 0; i < qs.length; i++) if (qs[i].id === id) return i;
    return 0;
  }
  function todayQuestion() {
    var qs = questions();
    if (!qs.length) return null;
    return qs[dayNum('danbi-ask-' + todayStr()) % qs.length];
  }
  function anotherQuestion() {
    var qs = questions(); if (qs.length < 2) return todayQuestion();
    var cur = todayQuestion();
    var curIdx = qIndex(cur.id);
    var step = 1 + ((Math.random() * (qs.length - 1)) | 0);
    return qs[(curIdx + step) % qs.length];
  }
  function themeOf(q) {
    var ts = (D && D.themes) || [];
    for (var i = 0; i < ts.length; i++) if (ts[i].id === q.th) return ts[i];
    return ts[0] || { id: 'all', t: { ko: '' } };
  }
  function moodOf(q, i) {
    var ms = (D && D.moods) || [];
    var m = q.o[i] && q.o[i].m;
    for (var k = 0; k < ms.length; k++) if (ms[k].id === m) return ms[k];
    return ms[0] || { id: '', t: { ko: '' }, d: { ko: '' } };
  }

  /* ---------------- 키워드 감지 ---------------- */
  function detect(text) {
    var s = String(text || '').toLowerCase();
    if (!s.trim()) return [];
    var codes = (D && D.kwCodes) || [];
    var out = [];
    for (var i = 0; i < codes.length; i++) {
      var c = codes[i];
      var words = [];
      ['ko', 'en', 'ja', 'zh'].forEach(function (l) {
        var w = c.words && c.words[l];
        if (w) words = words.concat(w);
      });
      var hits = 0, first = -1;
      for (var j = 0; j < words.length; j++) {
        var w = String(words[j]).toLowerCase();
        if (!w) continue;
        if (/^[a-z][a-z' -]*$/.test(w)) {
          /* 영어·라틴 문자는 단어 경계까지 확인해 'sad'가 'saddle'에 걸리지 않게 */
          var pos = s.indexOf(w);
          while (pos >= 0) {
            var before = pos === 0 ? '' : s.charAt(pos - 1);
            var after = s.charAt(pos + w.length);
            if (!/[a-z]/.test(before) && !/[a-z]/.test(after)) {
              hits++;
              if (first < 0 || pos < first) first = pos;
            }
            pos = s.indexOf(w, pos + w.length);
          }
        } else {
          var at = s.indexOf(w);
          if (at >= 0) {
            hits++;
            if (first < 0 || at < first) first = at;
          }
        }
      }
      if (hits) out.push({ id: c.id, hits: hits, at: first });
    }
    out.sort(function (a, b) { return b.hits - a.hits || a.at - b.at; });
    return out;
  }
  function kwCode(id) {
    var cs = (D && D.kwCodes) || [];
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i];
    return null;
  }
  function reactHtml(detected, max) {
    max = max || 3;
    var out = '';
    for (var i = 0; i < detected.length && i < max; i++) {
      var c = kwCode(detected[i].id);
      if (!c) continue;
      var r = c.r && c.r[0];
      var line = r ? T(r) : '';
      if (!line) continue;
      out += '<div class="line ' + (c.tone || '') + '"><b>' + esc(T(c.label)) + '</b><span>' + esc(line) + '</span></div>';
    }
    return out;
  }

  /* ---------------- 사주 연결 ---------------- */
  function sajuLine() {
    try {
      var raw = global.localStorage && localStorage.getItem('danbi.birth.v1');
      if (!raw || !global.SajuCore || !global.SajuCore.compute) return '';
      var b = JSON.parse(raw);
      if (!b || !(b.y >= 1900)) return '';
      var r = global.SajuCore.compute({
        cal: b.cal || 'solar', y: b.y, m: b.m, d: b.d, leap: !!b.leap,
        hour: (b.hour == null ? -1 : b.hour), gender: b.gender || 'f', name: b.name || ''
      });
      if (!r || !r.ok) return '';
      var el = T((D.elements || {})[r.dayEl] || '');
      var gr = T((D.groups || {})[r.topGroup] || '');
      if (!el || !gr) return '';
      return tpl(T(D.ui.sajuLine), { el: el, group: gr });
    } catch (e) { return ''; }
  }

  /* ---------------- 그리기: 홈 ---------------- */
  function homeMeta() {
    return { title: T(D.ui.title), sub: T(D.ui.sub) };
  }

  function renderHome(box) {
    if (!box || !D) return;
    var q = todayQuestion();
    if (!q) { box.innerHTML = ''; return; }
    var d = todayStr();
    var th = themeOf(q);
    var st = read();
    var e = entryOf(st, d, q.id);
    var done = e && e.o != null;
    var total = questions().length;
    var myDays = {};
    for (var i = 0; i < st.entries.length; i++) if (st.entries[i].o != null) myDays[st.entries[i].d] = 1;
    var dayCount = Object.keys(myDays).length;

    box.className = 'ask-home';
    box.innerHTML =      '<div class="ask-hero">' +
        '<div class="ask-hero-top">' +
          '<span class="ask-tag">✦ ' + esc(T(D.ui.badgeToday)) + '</span>' +
          '<span class="ask-date">' + esc(fmtDate(d)) + '</span>' +
        '</div>' +
        '<p class="ask-hero-q">' + esc(T(q.q)) + '</p>' +
        '<div class="ask-hero-foot">' +
          '<span class="ask-mini-note">' + esc(done ? T(D.ui.doneNote) : T(D.ui.todayQNote)) + '</span>' +
          '<button type="button" class="btn-cta" data-ask-open="' + esc(q.id) + '">' + esc(done ? T(D.ui.reviewBtn) : T(D.ui.answerBtn)) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="ask-grid">' +
        '<button type="button" class="ask-tile" data-ask-nav="pattern"><i>🌙</i><b>' + esc(T(D.ui.tilePattern)) + '</b><span>' + esc(plur(tpl(T(D.ui.tilePatternSub), { n: String(dayCount) }), dayCount)) + '</span></button>' +
        '<button type="button" class="ask-tile" data-ask-nav="history"><i>🗂️</i><b>' + esc(T(D.ui.tileHistory)) + '</b><span>' + esc(plur(tpl(T(D.ui.tileHistorySub), { n: String(st.entries.length) }), st.entries.length)) + '</span></button>'
        + '<button type="button" class="ask-tile" data-ask-nav="browse"><i>✧</i><b>' + esc(T(D.ui.tileBrowse)) + '</b><span>' + esc(plur(tpl(T(D.ui.tileBrowseSub), { n: String(total) }), total)) + '</span></button>' +
        '<button type="button" class="ask-tile" data-ask-again="1"><i>🎲</i><b>' + esc(T(D.ui.tileAgain)) + '</b><span>' + esc(T(D.ui.tileAgainSub)) + '</span></button>' +
      '</div>' +
      '<p class="ask-foot-note">' + esc(T(D.ui.homeFoot)) + '</p>';

    if (!box.__askHomeBound) {
      box.addEventListener('click', function (ev) {
        var el = ev.target && ev.target.closest ? ev.target.closest('[data-ask-open],[data-ask-nav],[data-ask-again]') : null;
        if (!el) return;
        if (el.hasAttribute('data-ask-again')) {
          var nq = anotherQuestion();
          openView('today', nq.id);
        } else if (el.hasAttribute('data-ask-open')) {
          openView('today', el.getAttribute('data-ask-open'));
        } else {
          openView(el.getAttribute('data-ask-nav'));
        }
      });
      box.__askHomeBound = 1;
    }
  }

  function openView(view, qid) {
    if (typeof global.DanbiAskOpen === 'function') global.DanbiAskOpen(view, qid);
  }

  /* 영어에서 1건일 때 복수형을 단수로 */
  function plur(s, n) {
    if (lang() !== 'en' || Number(n) !== 1) return s;
    return String(s)
      .replace(/\b(\d+)\s+days\b/g, '$1 day')
      .replace(/\b(\d+)\s+entries\b/g, '$1 entry')
      .replace(/\b(\d+)\s+questions\b/g, '$1 question')
      .replace(/\b(\d+)\s+days recorded\b/g, '$1 day recorded');
  }

  /* ---------------- 그리기: 시트 ---------------- */
  var mount = { root: null, view: 'today', qid: null, period: 7, theme: 'all', memo: '', timer: null, saved: false };

  function ui(k) { return T((D.ui || {})[k]); }
  function fmt(s, map) { return tpl(s == null ? '' : s, map); }

  function paint() {
    if (!mount.root || !D) return;
    var kind = mount.view;
    if (kind === 'today') mount.root.innerHTML = todayHtml();
    else if (kind === 'pattern') mount.root.innerHTML = patternHtml();
    else if (kind === 'history') mount.root.innerHTML = historyHtml();
    else if (kind === 'browse') mount.root.innerHTML = browseHtml();
    try {
      var crumb = document.getElementById('sheetTitle');
      if (crumb) crumb.textContent = ui('crumb');
    } catch (e) { }
    var memo = mount.root.querySelector('#askMemoBox');
    if (memo && mount.memo) { try { memo.value = mount.memo; } catch (e) { } }
  }

  function navHtml(cur) {
    var items = [['today', 'navToday'], ['pattern', 'navPattern'], ['history', 'navHistory'], ['browse', 'navBrowse']];
    return '<div class="ask-nav">' + items.map(function (it) {
      if (it[0] === cur) return '';
      return '<button type="button" data-ask-nav="' + it[0] + '">' + esc(ui(it[1])) + '</button>';
    }).join('') + '</div>';
  }

  function todayHtml() {
    var q = qById(mount.qid) || todayQuestion();
    if (!q) return '';
    var th = themeOf(q);
    var st = read();
    var d = todayStr();
    var e = entryOf(st, d, q.id);
    var picked = e ? e.o : null;
    var idx = qIndex(q.id) + 1;
    var total = questions().length;

    var html = '<div class="ask-sheet">' +
      '<div class="ask-crumbline">' +
        '<span class="ask-pill">' + esc(T(th.t)) + '</span>' +
        '<span class="ask-pill gray">' + esc(fmt(ui('qCount'), { n: String(idx), m: String(total) })) + '</span>' +
        navHtml('today') +
      '</div>' +
      '<div class="ask-qbox">' +
        '<p class="ask-q">' + esc(T(q.q)) + '</p>' +
        (picked == null ? '<p class="ask-qsub">' + esc(ui('optHint')) + '</p>' : '') +
      '</div>' +
      '<div class="ask-opts">' + q.o.map(function (o, i) {
        return '<button type="button" class="ask-opt" data-ask-opt="' + i + '" aria-pressed="' + (picked === i ? 'true' : 'false') + '">' +
          '<span class="num">' + (i + 1) + '</span><span class="tx">' + esc(T(o.l)) + '</span></button>';
      }).join('') + '</div>';

    if (picked != null) html += resultHtml(q, picked, e);

    html += memoHtml(q, e) +
      '<div class="ask-btn-line">' +
		'<button type="button" class="btn btn-ghost btn-sm" data-ask-again="1">🎲 ' + esc(ui('againBtn')) + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-ask-nav="browse">✧ ' + esc(ui('tileBrowse')) + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-ask-share="1">↗ ' + esc(ui('shareBtn')) + '</button>' +
      '</div>' +
      '<p class="ask-tiny">' + esc(ui('storeNote')) + '</p>' +
      '</div>';
    return html;
  }

  function resultHtml(q, idx, e) {
    var o = q.o[idx], m = moodOf(q, idx);
    var nudgePool = (D.nudges && D.nudges[m.id]) || [];
    var nudge = nudgePool.length ? T(nudgePool[qIndex(q.id) % nudgePool.length]) : '';
    var saju = sajuLine();
    return '<div class="ask-result">' +
      '<div class="ask-kicker">' + esc(ui('rk')) + ' · ' + esc(T(m.t)) + '</div>' +
      '<p class="rh">' + esc(T(o.l)) + '</p>' +
      '<p class="rp">' + esc(T(o.p)) + '</p>' +
      (nudge ? '<div class="rwarm"><b>' + esc(ui('oneLine')) + '</b><span>' + esc(nudge) + '</span></div>' : '') +
      '<div class="ask-chips"><span>#' + esc(T(themeOf(q).t)) + '</span><span>#' + esc(T(m.t)) + '</span></div>' +
      (saju ? '<div class="ask-saju">🌿 ' + esc(saju) + '</div>' : '') +
      '</div>';
  }

  function memoHtml(q, e) {
    var memo = mount.memo || ((e && e.memo) || '');
    var detected = detect(memo);
    return '<div class="ask-memo">' +
      '<h4>' + esc(ui('memoTitle')) + '</h4>' +
      '<p class="note">' + esc(ui('memoSub')) + '</p>' +
      '<textarea id="askMemoBox" maxlength="120" placeholder="' + esc(ui('memoPh')) + '">' + esc(memo) + '</textarea>' +
      '<div class="row"><span class="note" id="askMemoState">' + esc(mount.saved ? ui('savedMsg') : '') + '</span>' +
        '<button type="button" class="btn-save" data-ask-save="1">' + esc(ui('saveBtn')) + '</button></div>' +
      '<div class="ask-react" id="askKwLive">' + reactHtml(detected) + '</div>' +
      '</div>';
  }

  function patternHtml() {
    var st = read();
    var days = mount.period;
    var from = '';
    if (days !== 0) {
      var dt = new Date(); dt.setDate(dt.getDate() - (days - 1));
      from = todayStr(dt);
    }
    var list = st.entries.filter(function (x) { return x.o != null && (!from || x.d >= from); });
    var head = '<div class="ask-crumbline"><span class="ask-pill alt">🌙 ' + esc(ui('navPattern')) + '</span>' + navHtml('pattern') + '</div>' +
      '<div class="ask-seg" role="group">' +
        [[7, ui('period7')], [30, ui('period30')], [0, ui('periodAll')]].map(function (p) {
          return '<button type="button" data-ask-period="' + p[0] + '" aria-pressed="' + (mount.period === p[0] ? 'true' : 'false') + '">' + esc(p[1]) + '</button>';
        }).join('') + '</div>';

    if (!list.length) {
      return '<div class="ask-sheet">' + head +
        '<div class="ask-empty">' + esc(ui('patternEmpty')) + '</div>' +
        '<div class="ask-btn-line"><button type="button" class="btn btn-ghost btn-sm" data-ask-nav="today">' + esc(ui('answerBtn')) + ' →</button></div>' +
        '</div>';
    }

    /* 결 분포 */
    var mc = {}, tc = {}, kwc = {};
    list.forEach(function (x) {
      var q = qById(x.q); if (!q) return;
      var i = x.o;
      if (i != null && q.o[i]) {
        var mid = q.o[i].m;
        mc[mid] = (mc[mid] || 0) + 1;
      }
      tc[q.th] = (tc[q.th] || 0) + 1;
      (x.kw || []).forEach(function (k) { kwc[k] = (kwc[k] || 0) + 1; });
    });
    var moods = Object.keys(mc).map(function (k) { return { id: k, n: mc[k] }; }).sort(function (a, b) { return b.n - a.n; });
    var themes = Object.keys(tc).map(function (k) { return { id: k, n: tc[k] }; }).sort(function (a, b) { return b.n - a.n; });
    var kws = Object.keys(kwc).map(function (k) { return { id: k, n: kwc[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
    var maxM = moods.length ? moods[0].n : 1;

    function bar(label, n, max) {
      var w = Math.max(4, Math.round(n / max * 100));
      return '<div class="ask-bar"><span class="lb">' + esc(label) + '</span><span class="tr"><i style="width:' + w + '%"></i></span><span class="vv">' + n + '</span></div>';
    }

    var moodTitle = function (id) {
      var ms = D.moods || [];
      for (var i = 0; i < ms.length; i++) if (ms[i].id === id) return T(ms[i].t);
      return id;
    };
    var themeTitle = function (id) {
      var ts = D.themes || [];
      for (var i = 0; i < ts.length; i++) if (ts[i].id === id) return T(ts[i].t);
      return id;
    };
    var kwTitle = function (id) {
      var c = kwCode(id); return c ? T(c.label) : id;
    };

    var top = moods[0] ? moodTitle(moods[0].id) : '';
    var topMood = moods[0] ? (function () {
      var ms = D.moods || [];
      for (var i = 0; i < ms.length; i++) if (ms[i].id === moods[0].id) return T(ms[i].d);
      return '';
    })() : '';
    var topKw = kws[0] ? kwTitle(kws[0].id) : '';
    var saju = sajuLine();

    return '<div class="ask-sheet">' + head +
      '<div class="ask-qbox">' +
        '<p class="ask-q" style="font-size:19px">' + esc(plur(fmt(ui('patternTitle'), { n: String(list.length) }), list.length)) + '</p>' +
        (top ? '<p class="ask-qsub">' + esc(topKw ? fmt(ui('patternLead'), { mood: top, kw: topKw }) : fmt(ui('patternLeadNoKw'), { mood: top })) + '</p>' : '') +
      '</div>' +
      (moods.length ? '<div class="ask-qbox" style="padding:16px 15px"><div class="ask-kicker" style="font-size:13px;font-weight:800;color:#9A6A16">' + esc(ui('moodTop')) + '</div><div class="ask-stat" style="margin-top:12px">' +
        moods.slice(0, 5).map(function (m) { return bar(moodTitle(m.id), m.n, maxM); }).join('') + '</div></div>' : '') +
      (topMood ? '<div class="warm">' + esc(topMood) + '</div>' : '') +
      (kws.length ? '<div class="ask-qbox" style="padding:16px 15px"><div class="ask-kicker" style="font-size:13px;font-weight:800;color:#2F7A57">' + esc(ui('kwTop')) + '</div><div class="ask-kwcloud">' +
        kws.map(function (k) { return '<b>' + esc(kwTitle(k.id)) + '<small>' + k.n + '</small></b>'; }).join('') + '</div>' +
        '<p class="note" style="margin:10px 0 0">' + esc(ui('kwNote')) + '</p></div>' : '') +
      (themes.length ? '<div class="ask-qbox" style="padding:16px 15px"><div class="ask-kicker" style="font-size:13px;font-weight:800;color:#6B7280">' + esc(ui('themeTop')) + '</div><div class="ask-kwcloud">' +
        themes.slice(0, 5).map(function (t) { return '<b style="color:#4B5563;background:#F2F4F7">' + esc(themeTitle(t.id)) + '<small style="color:#9CA3AF">' + t.n + '</small></b>'; }).join('') + '</div></div>' : '') +
      (saju ? '<div class="ask-saju">🌿 ' + esc(saju) + '</div>' : '') +
      '<p class="ask-tiny">' + esc(ui('patternNote')) + '</p>' +
      '</div>';
  }

  function historyHtml() {
    var st = read();
    var list = st.entries.filter(function (x) { return x.o != null || (x.memo && x.memo.trim()); })
      .sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : (b.ts || 0) - (a.ts || 0); });
    var head = '<div class="ask-crumbline"><span class="ask-pill alt">🗂️ ' + esc(ui('navHistory')) + '</span>' + navHtml('history') + '</div>';
    if (!list.length) {
      return '<div class="ask-sheet">' + head + '<div class="ask-empty">' + esc(ui('historyEmpty')) + '</div>' +
        '<div class="ask-btn-line"><button type="button" class="btn btn-ghost btn-sm" data-ask-nav="today">' + esc(ui('answerBtn')) + ' →</button></div></div>';
    }
    return '<div class="ask-sheet">' + head +
      '<div class="ask-qbox" style="padding:16px 15px"><p class="ask-q" style="font-size:18px">' + esc(plur(fmt(ui('historyTitle'), { n: String(list.length) }), list.length)) + '</p></div>' +
      '<div class="ask-hist">' + list.slice(0, 60).map(function (x) {
        var q = qById(x.q); if (!q) return '';
        var opt = (x.o != null && q.o[x.o]) ? T(q.o[x.o].l) : '';
        return '<div class="row">' +
          '<div class="top"><span class="d">' + esc(fmtDate(x.d)) + '</span><span class="th">' + esc(T(themeOf(q).t)) + '</span></div>' +
          '<p class="q">' + esc(T(q.q)) + '</p>' +
          (opt ? '<p class="a">→ ' + esc(opt) + '</p>' : '') +
          (x.memo ? '<p class="m">' + esc(x.memo) + '</p>' : '') +
          ((x.kw && x.kw.length) ? '<div class="kws">' + x.kw.slice(0, 4).map(function (k) { return '<span>#' + esc(kwTitleOf(k)) + '</span>'; }).join('') + '</div>' : '') +
          '</div>';
      }).join('') + '</div>' +
      '<div class="ask-btn-line"><button type="button" class="btn btn-ghost btn-sm" data-ask-clear="1">' + esc(ui('clearAll')) + '</button></div>' +
      '<p class="ask-tiny">' + esc(ui('storeNote')) + '</p>' +
      '</div>';
  }
  function kwTitleOf(id) { var c = kwCode(id); return c ? T(c.label) : id; }

  function browseHtml() {
    var qs = questions();
    var ts = (D && D.themes) || [];
    var head = '<div class="ask-crumbline"><span class="ask-pill alt">✧ ' + esc(ui('tileBrowse')) + '</span>' + navHtml('browse') + '</div>' +
      '<div class="ask-seg" role="group" style="flex-wrap:wrap">' +
        '<button type="button" data-ask-theme="all" aria-pressed="' + (mount.theme === 'all' ? 'true' : 'false') + '">' + esc(ui('browseAll')) + '</button>' +
        ts.map(function (t) {
          return '<button type="button" data-ask-theme="' + esc(t.id) + '" aria-pressed="' + (mount.theme === t.id ? 'true' : 'false') + '">' + esc(T(t.t)) + '</button>';
        }).join('') + '</div>';
    var list = qs.filter(function (q) { return mount.theme === 'all' || q.th === mount.theme; });
    return '<div class="ask-sheet">' + head +
      '<div class="ask-browse">' + list.map(function (q) {
        return '<button type="button" data-ask-open="' + esc(q.id) + '"><span class="n">' + (qIndex(q.id) + 1) + '</span>' +
          '<span class="t">' + esc(T(q.q)) + '<span class="h">' + esc(T(themeOf(q).t)) + '</span></span></button>';
      }).join('') + '</div>' +
      '<p class="ask-tiny">' + esc(fmt(ui('browseNote'), { n: String(list.length) })) + '</p>' +
      '</div>';
  }

  /* ---------------- 이벤트 ---------------- */
  function bind(root) {
    root.addEventListener('click', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('[data-ask-nav],[data-ask-open],[data-ask-opt],[data-ask-save],[data-ask-period],[data-ask-theme],[data-ask-again],[data-ask-clear],[data-ask-share]') : null;
      if (!el) return;
      if (el.hasAttribute('data-ask-nav')) {
        mount.view = el.getAttribute('data-ask-nav');
        mount.memo = ''; mount.saved = false;
        if (mount.view === 'today') mount.qid = todayQuestion().id;
        paint(); scrollTop();
      } else if (el.hasAttribute('data-ask-open')) {
        mount.view = 'today'; mount.qid = el.getAttribute('data-ask-open');
        mount.memo = ''; mount.saved = false; paint(); scrollTop();
      } else if (el.hasAttribute('data-ask-opt')) {
        var i = +el.getAttribute('data-ask-opt');
        var q = qById(mount.qid);
        if (!q) return;
        var e = entryOf(read(), todayStr(), q.id);
        mount.memo = (e && e.memo) ? e.memo : '';
        upsert({ d: todayStr(), q: q.id, o: i });
        mount.saved = false;
        paint();
        try {
          var res = mount.root.querySelector('.ask-result');
          var body = document.getElementById('sheetBody');
          if (res && body) body.scrollTo({ top: Math.max(0, res.offsetTop - 58), behavior: 'smooth' });
        } catch (e) { }
        track('ask_pick', { q: q.id, o: i });
      } else if (el.hasAttribute('data-ask-save')) {
        saveMemo(true);
      } else if (el.hasAttribute('data-ask-period')) {
        mount.period = +el.getAttribute('data-ask-period'); paint();
      } else if (el.hasAttribute('data-ask-theme')) {
        mount.theme = el.getAttribute('data-ask-theme'); paint();
      } else if (el.hasAttribute('data-ask-again')) {
        var nq = anotherQuestion();
        mount.view = 'today'; mount.qid = nq.id; mount.memo = ''; mount.saved = false;
        paint(); scrollTop();
      } else if (el.hasAttribute('data-ask-clear')) {
        if (global.confirm && global.confirm(ui('clearConfirm'))) {
          removeAll(); mount.memo = ''; mount.saved = false; paint();
        }
      } else if (el.hasAttribute('data-ask-share')) {
        share(ev);
      }
    }, false);

    root.addEventListener('input', function (ev) {
      var t = ev.target;
      if (!t || t.id !== 'askMemoBox') return;
      mount.memo = t.value;
      var live = root.querySelector('#askKwLive');
      if (live) live.innerHTML = reactHtml(detect(t.value));
      var state = root.querySelector('#askMemoState');
      if (state) state.textContent = '';
      clearTimeout(mount.timer);
      mount.timer = setTimeout(function () { saveMemo(false); }, 900);
    }, false);
  }

  function saveMemo(explicit) {
    var q = qById(mount.qid); if (!q) return;
    var box = mount.root && mount.root.querySelector('#askMemoBox');
    var memo = box ? box.value : (mount.memo || '');
    var e = entryOf(read(), todayStr(), q.id);
    var codes = detect(memo).slice(0, 4).map(function (d) { return d.id; });
    if (e || memo.trim()) {
      upsert({ d: todayStr(), q: q.id, o: e ? e.o : null, memo: memo, kw: codes });
    }
    mount.memo = memo; mount.saved = true;
    var state = mount.root && mount.root.querySelector('#askMemoState');
    if (state) state.textContent = explicit ? ui('savedMsg') : ui('autoSaved');
    if (explicit) track('ask_memo', { q: q.id, len: memo.length, kw: codes.join(',') });
  }

  function share(ev) {
    var q = qById(mount.qid) || todayQuestion();
    if (!q) return;
    var text = '✦ ' + ui('badgeToday') + '\n' + T(q.q) + '\n\n' + ui('shareTail');
    var url = location.origin + location.pathname + '#ask';
    try {
      if (global.navigator && navigator.share) {
        navigator.share({ title: ui('title'), text: text, url: url }).catch(function () { });
        return;
      }
    } catch (e) { }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text + '\n' + url);
      }
    } catch (e) { }
    var el = ev && ev.target && ev.target.closest ? ev.target.closest('[data-ask-share]') : null;
    if (el) { var old = el.textContent; el.textContent = '✓ ' + ui('shareCopied'); setTimeout(function () { el.textContent = old; }, 1800); }
  }

  function track(name, p) { try { if (global.gtag) global.gtag('event', name, p || {}); } catch (e) { } }
  function scrollTop(extra) {
    try {
      var body = document.getElementById('sheetBody');
      if (body) body.scrollTo({ top: extra || 0, behavior: 'smooth' });
    } catch (e) { }
  }

  /* ---------------- 바깥에서 쓰는 API ---------------- */
  function renderInto(main, view, opt) {
    if (!main || !D) return;
    main.setAttribute('data-no-i18n', '');
    mount.root = main; mount.view = view || 'today';
    mount.qid = (opt && opt.qid) || (todayQuestion() && todayQuestion().id);
    mount.period = 7; mount.theme = 'all'; mount.memo = ''; mount.saved = false;
    if (!main.__askBound) { bind(main); main.__askBound = 1; }
    var e0 = entryOf(read(), todayStr(), mount.qid);
    mount.memo = e0 ? (e0.memo || '') : '';
    paint();
  }

  function refresh() {
    if (mount.root && document.body.contains(mount.root)) paint();
    var tab = document.querySelector('.cat-tab[data-cat="ask"]');
    var onAsk = tab && tab.getAttribute('aria-selected') === 'true';
    var box = document.getElementById('cardList');
    if (onAsk && box) {
      renderHome(box);
      var m = homeMeta();
      var t = document.getElementById('homeTitle');
      if (t) t.textContent = m.title;
      var s = document.getElementById('homeSub');
      if (s) s.textContent = m.sub;
    }
  }

  global.DanbiAsk = {
    renderHome: renderHome,
    renderInto: renderInto,
    homeMeta: homeMeta,
    refresh: refresh,
    todayQuestion: todayQuestion,
    _detect: detect,
    _read: read
  };

  document.addEventListener('danbi:lang', function () { setTimeout(refresh, 0); });
  global.addEventListener('danbi:lang', function () { setTimeout(refresh, 0); });
})(window);
