/* ==========================================================================
   단비 운세 — 가벼운 카드 화면
   · 첫 화면: 주제별 짤막한 카드 목록
   · 카드를 누르면: 한 줄 결론 + 눈에 보이는 지표 + 짧은 포인트 3개
   · 복잡한 명식·긴 풀이는 '자세히 보기' 안에만 (기존 엔진 그대로 사용)
   ========================================================================== */
(function () {
  'use strict';

  var SC = window.SajuCore, C = window.SajuContent, IX = window.Insight,
    LF = window.LifeFortunes, W = window.World, PH = window.Physio;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var ELC = { '목': '#4FB98A', '화': '#E4675C', '토': '#E0A63A', '금': '#9AA7B8', '수': '#5B8BD0' };
  var ELW = { '목': '나무', '화': '불', '토': '흙', '금': '쇠', '수': '물' };
  var TG = { '비견': '비겁', '겁재': '비겁', '식신': '식상', '상관': '식상', '편재': '재성', '정재': '재성', '편관': '관성', '정관': '관성', '편인': '인성', '정인': '인성' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function curMonth() { return new Date().getMonth() + 1; }
  function plain(t) { return String(t == null ? '' : t).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }
  function tr_(t) {
    /* 화면에 넣기 전에 번역해 두면, 잘라 쓴 문장도 사전에 있는 온전한 문장으로 찾을 수 있다.
       (한국어를 먼저 자르면 잘린 앞부분이 사전에 없어 그대로 한국어로 남는다.) */
    var s = String(t == null ? '' : t);
    var TR = window.DANBI_I18N_TR;
    if (!TR) return s;
    try { var o = TR(s); return o == null ? s : o; } catch (e) { return s; }
  }
  /* 값이 끼는 문장은 템플릿을 먼저 번역하고({g}·{today} 유지), 값도 번역해 채웁니다. */
  function trFill(tpl, vars) {
    var t = tr_(tpl), o = {};
    for (var k in vars) { if (vars.hasOwnProperty(k)) o[k] = tr_(vars[k]); }
    return fill(t, o);
  }
  /* 받침에 맞춰 '이에요/예요'를 고릅니다. */
  var JOSA_IEYO = ['이에요', '예요'];
  function josaIeyo(w) {
    var s2 = String(w || '').replace(/[)\s]+$/, '');
    var c = s2.charAt(s2.length - 1);
    if (!c) return JOSA_IEYO[0];
    var code = c.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) return JOSA_IEYO[(code - 0xac00) % 28 === 0 ? 1 : 0];
    if (/[a-zA-Z0-9]/.test(c)) return JOSA_IEYO[1];
    return JOSA_IEYO[1];
  }
  function firstSent(t) {
    var s = plain(tr_(t));
    var m = s.match(/^[^.!?。！？]*[.!?。！？]/);
    return (m ? m[0] : s).trim();
  }
  function clip(t, n) {
    var s = plain(tr_(t));
    if (s.length <= n) return s;
    var cut = s.slice(0, n);
    var i = Math.max(cut.lastIndexOf(' '), cut.lastIndexOf(','));
    return cut.slice(0, i > n * 0.6 ? i : n).replace(/[,·]$/, '') + '…';
  }
  function stars(n) {
    var s = '';
    for (var i = 1; i <= 5; i++) s += '<span class="' + (i <= n ? '' : 'off') + '">★</span>';
    return '<span class="stars" aria-label="별점 ' + n + '점">' + s + '</span>';
  }
  function starsOf(v) { return v >= 90 ? 5 : v >= 82 ? 4 : v >= 72 ? 3 : 2; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function track(name, p) { try { if (window.gtag) gtag('event', name, p || {}); } catch (e) { } }

  /* ====================== 생년월일 저장 (브라우저에만) ====================== */
  var KEY = 'danbi.birth.v1';
  function loadBirth() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !(o.y >= 1900)) return null;
      return o;
    } catch (e) { return null; }
  }
  function saveBirth(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function clearBirth() { try { localStorage.removeItem(KEY); } catch (e) { } }

  var state = { cat: 'saju', chip: '전체', birth: loadBirth(), r: null, card: null, mounted: null, lang: 'ko' };

  function getR() {
    if (state.r) return state.r;
    var b = state.birth; if (!b) return null;
    try {
      var r = SC.compute({ cal: b.cal || 'solar', y: b.y, m: b.m, d: b.d, leap: !!b.leap, hour: (b.hour == null ? -1 : b.hour), gender: b.gender || 'f', name: b.name || '' });
      if (!r || !r.ok) return null;
      state.r = r; return r;
    } catch (e) { return null; }
  }

  /* ====================== 이번 달 계산 ====================== */
  function monthGZ(y, m) {
    var mi = ((m - 2) % 12 + 12) % 12;              /* 0 = 寅월 */
    var yg = ((y - 4) % 10 + 10) % 10;              /* 0 = 甲년 */
    var first = { 0: 2, 5: 2, 1: 4, 6: 4, 2: 6, 7: 6, 3: 8, 8: 8, 4: 0, 9: 0 }[yg];
    var gi = (first + mi) % 10, zi = (2 + mi) % 12;
    return { gan: SC.GAN[gi], zhi: SC.ZHI[zi], ganIdx: gi, zhiIdx: zi };
  }
  var RELS = { samhap: 3, yukhap: 2.6, same: 1, plain: .9, hae: -.6, pa: -.6, hyung: -1.1, wonjin: -1.1, chung: -2 };
  function monthInfo(r) {
    var now = new Date(), gz = monthGZ(now.getFullYear(), now.getMonth() + 1);
    var dayZhi = SC.ZHI[r.pillars[2].zhi];
    var rel = SC.branchRelation(dayZhi, gz.zhi);
    var god = TG[SC.tenGod(r.pillars[2].gan, gz.ganIdx)] || '비겁';
    var el = SC.EL[SC.EL_ZHI[gz.zhiIdx]];
    var diff = (SC.EL.indexOf(el) - SC.EL.indexOf(r.dayEl) + 5) % 5;
    var eS = [1, -.5, 1.5, -2, 2];
    var score = Math.round((RELS[rel.type] + eS[diff]) * 10) / 10;
    return { m: now.getMonth() + 1, gz: gz, rel: rel, god: god, el: el, score: score, level: score >= 3 ? 'good' : score >= 0.6 ? 'ok' : 'care' };
  }
  function monthKicker() { var d = new Date(); return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 · 이번 달'; }
  function mScore(base, m) { return clamp(Math.round(base + m.score * 2.1), 72, 96); }

  /* ====================== 오늘의 일진(日辰) · 매일 새로워지는 오늘 운세 ======================
     · 오늘 날짜의 간지(60갑자)를 계산해 사주 원국과 비교합니다.
       → 오늘 들어오는 십성, 오늘 지지와 내 일지의 합·충·형·해·파·원진, 오늘 오행과 나의 상생·상극.
     · 날짜 + 생년월일을 시드로 문구·점수·행운을 매일 다르게 뽑습니다. (같은 날에는 같은 답, 다음 날엔 새 답)
     · 모두 브라우저 안에서만 계산하고, 저장하는 값도 이 기기(localStorage)에만 남습니다. */
  var WEEK_KO = ['일', '월', '화', '수', '목', '금', '토'];
  var EL_COLOR = { '목': '올리브 그린', '화': '코랄 레드', '토': '샌드 베이지', '금': '실버 그레이', '수': '딥 네이비' };
  var EL_SENSE = { '목': '시작과 성장', '화': '표현과 열정', '토': '안정과 중심', '금': '정리와 결단', '수': '생각과 유연함' };
  var DAY_TIMES = ['오전 7–9시', '오전 9–11시', '오전 11시–오후 1시', '오후 1–3시', '오후 3–5시', '오후 5–7시', '저녁 7–9시'];

  function jdnLite(y, m, d) {
    var a = Math.floor((14 - m) / 12), y2 = y + 4800 - a, m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }
  /* 오늘 날짜의 일진 — 사주 엔진과 같은 식(jdn + 49, 60갑자)을 씁니다. */
  function todayGZ() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    var idx = SC.mod(jdnLite(y, m, d) + 49, 60);
    var gi = SC.mod(idx, 10), zi = SC.mod(idx, 12);
    return {
      y: y, m: m, d: d, wd: WEEK_KO[now.getDay()], key: y + '-' + pad(m) + '-' + pad(d),
      idx: idx, ganIdx: gi, zhiIdx: zi,
      ganHan: SC.GAN[gi], ganKo: SC.GAN_KO[gi], zhiHan: SC.ZHI[zi], zhiKo: SC.ZHI_KO[zi],
      ganEl: SC.EL[SC.EL_GAN[gi]], zhiEl: SC.EL[SC.EL_ZHI[zi]], animal: SC.ZHI_ANIMAL[zi]
    };
  }
  function gzLabel(gz) { return gz.ganHan + gz.zhiHan + '(' + gz.ganKo + gz.zhiKo + ')'; }
  function koDate(gz) { return gz.m + '월 ' + gz.d + '일 (' + gz.wd + ')'; }
  function fill(s, o) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? m : o[k]; });
  }
  /* 오늘 하루 동안은 같은 답, 날짜가 바뀌면 새 답 — 날짜 + 생년월일 + 카드 종류를 시드로 씁니다. */
  function dayRng(extra) {
    var b = state.birth, bk = b ? (b.y + '.' + b.m + '.' + b.d) : 'none';
    return rngOf('today|' + todayGZ().key + '|' + bk + '|' + extra);
  }
  function pick1(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  /* 대표 문장은 날짜(60갑자)가 하루씩 넘어가면 반드시 다음 문장으로 돌아가게 뽑습니다 — 며칠 연속 들어가도 같은 첫 문장이 나오지 않도록. */
  function rotPick(gz, salt, arr) {
    if (!arr || !arr.length) return '';
    var b = state.birth, bk = b ? (b.y + '' + b.m + '' + b.d) : 'n';
    return arr[(gz.idx + TR.hash('rot|' + bk + '|' + salt)) % arr.length];
  }
  function elTag(el) {
    var i = SC.EL.indexOf(el);
    return i < 0 ? el : el + '(' + SC.EL_HANJA[i] + ')';
  }
  function dayElTag(gz) {
    return gz.ganEl === gz.zhiEl ? elTag(gz.ganEl) + ' 기운' : elTag(gz.ganEl) + '·' + elTag(gz.zhiEl) + ' 기운';
  }
  /* 첫 화면 부제 — 오늘 일진의 오행에 따라 한 줄이 매일 바뀝니다. */
  var EL_VIBE = {
    '목': '시작하기 좋은 날이에요.',
    '화': '표현이 잘 되는 날이에요.',
    '토': '자리를 다지는 날이에요.',
    '금': '정리와 결단이 잘 되는 날이에요.',
    '수': '생각이 깊어지는 날이에요.'
  };
  function homeTodayLine() {
    var gz = todayGZ();
    return koDate(gz) + ' · ' + '오늘 일진 ' + gzLabel(gz) + ' · ' + dayElTag(gz) + ' — ' + (EL_VIBE[gz.zhiEl] || EL_VIBE['토']);
  }

  /* ---------- 십성·지지·오행이 점수에 미치는 정도 (명리 기준의 가중치) ---------- */
  var GRP_T = { '비겁': 1, '식상': 3, '재성': 4, '관성': 2, '인성': 1 };
  var GOD_M = { '비견': -2, '겁재': -6, '식신': 3, '상관': -2, '편재': 5, '정재': 6, '편관': -3, '정관': 1, '편인': -3, '정인': -1 };
  var GOD_L = { '비견': 0, '겁재': -2, '식신': 4, '상관': 2, '편재': 3, '정재': 5, '편관': -2, '정관': 6, '편인': -1, '정인': 2 };
  var GOD_H = { '비견': 1, '겁재': 0, '식신': 4, '상관': 0, '편재': -1, '정재': 1, '편관': -3, '정관': -1, '편인': 1, '정인': 3 };
  var REL_M = { chung: -5, hyung: -3, wonjin: -4, hae: -3, pa: -3, samhap: 4, yukhap: 3, same: 0, plain: 0 };
  var REL_L = { chung: -6, hyung: -4, wonjin: -3, hae: -5, pa: -3, samhap: 5, yukhap: 6, same: 1, plain: 0 };
  var REL_H = { chung: -4, hyung: -3, wonjin: -2, hae: -3, pa: -2, samhap: 3, yukhap: 2, same: 0, plain: 1 };

  /* 오늘 오행이 내 일간에 하는 일 — 0 같은 결 · 1 내가 살림 · 2 내가 누름 · 3 오늘이 나를 누름 · 4 오늘이 나를 살림 */
  function elDayIdx(dayEl, todayEl) {
    return SC.mod(SC.EL.indexOf(todayEl) - SC.EL.indexOf(dayEl) + 5, 5);
  }

  function todayBase(r) {
    var gz = todayGZ();
    var god = SC.tenGod(r.pillars[2].gan, gz.ganIdx);
    var grp = TG[god] || '비겁';
    var rel = SC.branchRelation(SC.ZHI[r.pillars[2].zhi], SC.ZHI[gz.zhiIdx]);
    var relMonth = SC.branchRelation(SC.ZHI[r.pillars[1].zhi], SC.ZHI[gz.zhiIdx]);
    var dd = elDayIdx(r.dayEl, gz.zhiEl);
    var base = 78 + (GRP_T[grp] || 0) + Math.round((rel.score - 0.55) * 16) + (dd === 4 ? 3 : dd === 3 ? -2 : dd === 1 ? -1 : 1) + (gz.zhiEl === r.minEl.key ? 2 : 0);
    var jit = function (k) {
      var b = state.birth, bk = b ? (b.y + '' + b.m + '' + b.d) : 'n';
      return (TR.hash('ts|' + gz.key + '|' + k + '|' + bk) % 5) - 2;
    };
    return {
      gz: gz, god: god, grp: grp, rel: rel, relMonth: relMonth, dd: dd, base: base, jit: jit,
      tot: clampN(Math.round(base + jit('t')), 64, 96),
      money: clampN(Math.round(base + (GOD_M[god] || 0) + (REL_M[rel.type] || 0) + jit('m')), 60, 97),
      love: clampN(Math.round(base + (GOD_L[god] || 0) + (REL_L[rel.type] || 0) + jit('l')), 58, 97),
      health: clampN(Math.round(base + (GOD_H[god] || 0) + (REL_H[rel.type] || 0) + jit('h')), 60, 96)
    };
  }

  /* ---------- 오늘의 사주 총운 문장 풀 ---------- */
  var TOT_HEAD = {
    '비겁': ['오늘은 내 힘이 겹치는 날 — 내 일부터 밀고 나가면 됩니다',
      '오늘은 사람 사이에서 기운이 오가는 날이에요',
      '오늘은 비교보다 내 페이스로 가는 날',
      '오늘은 혼자보다 둘이 붙을 때 커지는 날이에요'],
    '식상': ['오늘은 만든 것이 밖으로 나가는 날 — 하나만 꺼내 놓으세요',
      '오늘은 말과 글이 유난히 잘 풀리는 날이에요',
      '오늘은 손이 먼저 움직이면 결과가 따라오는 날',
      '오늘은 내 생각을 꺼내 놓기 좋은 날이에요'],
    '재성': ['오늘은 돈과 사람이 함께 움직이는 날이에요',
      '오늘은 정산·계약처럼 손에 잡히는 일이 풀리는 날',
      '오늘은 챙길 것을 챙기면 그대로 남는 날이에요',
      '오늘은 현실 감각이 가장 또렷한 날'],
    '관성': ['오늘은 맡은 자리에서 평가가 남는 날이에요',
      '오늘은 순서대로 하면 손해가 없는 날',
      '오늘은 말보다 태도가 힘이 되는 날이에요',
      '오늘은 정해진 틀 안에서 성과가 나는 날'],
    '인성': ['오늘은 배우고 정리하는 쪽이 이득인 날이에요',
      '오늘은 한 걸음 물러나 보면 답이 보이는 날',
      '오늘은 채우는 날 — 서두르지 않아도 됩니다',
      '오늘은 생각이 깊어지는 만큼 답도 깊어지는 날']
  };
  var TOT_FLOW = {
    '비겁': ['{g}이 들어오는 날이라 내 힘과 같은 기운이 두 배로 올라와요. 추진력은 좋지만 같은 힘이 부딪히면 자존심 싸움이 되기 쉬우니, 오늘은 “내가 맞다”보다 “그렇게 하자”가 이겨요.',
      '{g}의 기운이 내 자리로 들어와요. 혼자 결정하기보다 같이 할 사람을 한 명 두면 일이 두 배로 가벼워지는 날이에요.',
      '{g}이 오늘 하루를 데리고 와서 몸이 먼저 나서게 됩니다. 다만 남의 몫까지 대신 해 버리면 밤이 유난히 피곤하니, 경계선을 한 번만 그어 두세요.'],
    '식상': ['{g}이 들어오면 하고 싶은 말이 자연스럽게 나와요. 오늘 만든 것을 하나라도 밖에 보이면 그게 다음 기회의 씨앗이 됩니다.',
      '{g}의 기운은 만드는 힘이에요. 완성도보다 “일단 꺼내 놓기”가 오늘의 정답이에요.',
      '{g}이 오늘 입과 손을 풀어 줍니다. 대화가 길어지고 아이디어가 잘 나오지만, 말이 앞서면 상대가 지칠 수 있으니 한 번씩 들어 주는 시간을 두세요.'],
    '재성': ['{g}이 들어오는 날은 현실이 또렷해져요. 숫자로 확인되는 일, 정산·견적·청구처럼 손에 잡히는 것부터 하면 오늘 안에 결실이 보입니다.',
      '{g}의 기운은 내가 챙기는 힘이에요. 미뤄 둔 돈 이야기나 서류를 오늘 꺼내면 생각보다 쉽게 풀려요.',
      '{g}이 오면 사람과 돈이 같이 움직여요. 다만 챙기려는 마음이 커지면 인색해 보일 수 있으니, 나눌 것은 시원하게 나누세요.'],
    '관성': ['{g}이 들어오는 날은 틀과 순서가 힘이 돼요. 해야 할 일을 적고 위에서부터 지우면 평가가 남는 하루가 됩니다.',
      '{g}의 기운은 책임과 자리를 뜻해요. 오늘 맡은 일을 끝까지 마무리하면 그게 그대로 신뢰가 돼요.',
      '{g}이 오늘 나를 바르게 세워 줍니다. 긴장이 조금 올라오지만, 그 긴장 덕분에 실수가 줄어드는 날이에요.'],
    '인성': ['{g}이 들어오면 생각이 깊어지고 마음이 차분해져요. 공부·정리·독서처럼 채우는 일에 시간을 쓰면 다음 판이 열립니다.',
      '{g}의 기운은 나를 돌보는 힘이에요. 오늘은 벌리기보다 정리하고 배우는 쪽이 남는 날이에요.',
      '{g}이 오면 마음이 안으로 향해요. 혼자 있는 시간이 약이 되지만, 생각만 길어지면 실행이 늦어지니 작은 일 하나는 꼭 끝내세요.']
  };
  var REL_DAY = {
    chung: ['오늘 지지가 내 일지와 상충(相沖)이에요 — 예정에 없던 변수가 하나쯤 생길 수 있어요. 일정은 하나만 비워 두면 마음이 편합니다.',
      '부딪히는 기운이 오늘 하루 걸려 있어요. 급한 결정은 하루만 미루면 열기가 빠지고, 남는 답이 훨씬 좋아져요.'],
    hyung: ['오늘은 형(刑)의 기운이라 가까운 사이일수록 말투가 세져요. 지적 대신 부탁의 말로 바꾸면 같은 내용이 다르게 들립니다.',
      '서로 시험하는 기운이 걸린 날이에요. 보증·동업·큰 약속은 오늘 정하지 말고 하루 묵혀 보세요.'],
    wonjin: ['원진(怨嗔)의 기운이 오늘 오가요. 좋았다가 서운해지는 일이 생길 수 있으니, 마음에 남는 말은 그날 안에 한 문장으로 꺼내 두세요.',
      '끌리는 마음과 서운한 마음이 같이 올라오는 날이에요. 마음이 흔들릴수록 결정은 미루는 쪽이 안전합니다.'],
    hae: ['해(害)의 기운이 오늘 걸려 있어요. 오해가 생기기 쉬운 날이니 송금·약속·시간을 한 번 더 확인하세요.',
      '말이 다르게 전해지기 쉬운 날이에요. 중요한 이야기는 문자보다 통화로 하는 게 좋아요.'],
    pa: ['파(破)의 기운이 오늘 살짝 걸려요. 큰일은 없지만 작은 약속이 어긋나기 쉬우니, 약속은 작게 잡고 꼭 지키세요.',
      '작은 균형이 흔들리는 날이에요. 무리한 확장보다 지금 하는 일을 마무리하는 쪽이 이득입니다.'],
    samhap: ['오늘은 삼합(三合)의 기운이 들어와요 — 미뤄 둔 일을 밀어붙이기 가장 좋은 날 중 하나예요.',
      '흐름이 크게 열리는 날이라 누군가와 손잡으면 일이 커집니다. 오늘 연락할 사람이 있다면 지금이에요.'],
    yukhap: ['육합(六合)의 기운이 오늘 들어와요. 인연이 붙는 날이니 소개·연락·만남을 피하지 마세요.',
      '눈이 마주치면 통하는 날이에요. 말하지 않아도 마음이 맞는 사람이 오늘 곁에 있습니다.'],
    same: ['같은 기운이 겹치는 날이라 결정이 빨라요. 대신 지출도 빨라지니 통장은 나눠 두세요.',
      '내 일지와 같은 지지가 오늘 와요. 편하고 익숙한 하루지만, 익숙한 답만 고르면 새로운 문은 열리지 않아요.'],
    plain: ['오늘은 일지와 무난하게 지나가는 날이에요. 크게 흔들리는 일 없이 하던 일을 이어 가기 좋아요.',
      '특별한 충돌도 강한 끌림도 없는 잔잔한 날이에요. 그래서 오늘은 내가 정한 루틴이 제일 힘을 발휘합니다.']
  };
  var EL_DAY = {
    0: ['오늘 기운은 나와 같은 {today} 결이에요. 편하고 익숙한 하루지만, 같은 결끼리는 같은 약점도 함께 와요. 오늘은 내가 늘 하던 방식을 한 번만 바꿔 보세요.',
      '나와 같은 오행이 오늘 겹쳐요. 기운이 두 배로 올라 추진은 잘 되지만 고집도 두 배가 되니, “한 번 더 들어 보기”가 오늘의 숙제예요.'],
    1: ['내 {me} 기운이 오늘 {today} 기운을 살려 주는 날이에요. 베풀고 챙겨 주는 일이 잘 되지만 나를 쓰는 날이라, 저녁에 조금 피곤할 수 있어요. 물 한 잔과 30분 일찍 자기, 그거면 충분해요.',
      '내가 오늘의 기운을 먹여 살리는 날이에요. 내가 낸 아이디어와 정성이 다른 사람에게 힘이 됩니다. 다만 다 주고 나면 비어 있으니, 내 몫도 남겨 두세요.'],
    2: ['내가 오늘 기운을 누르는 날이라 주도권이 내게 와요. 밀어붙이면 되는 날이지만, 세게 누르면 상대가 움츠러드니 힘은 7할만 쓰세요.',
      '오늘은 내 손에 힘이 실리는 날이에요. 정리하고 결정하기 좋지만, 내 기준이 강해지기 쉬우니 “이건 어떠세요?” 한마디를 곁들이면 훨씬 부드러워집니다.'],
    3: ['오늘 기운이 내 결을 누르는 날이에요. 마음이 조금 답답해도 내 힘이 약한 게 아니라 판이 그런 거예요. 큰 결정은 하나 미루고 몸을 따뜻하게 하면 금세 풀립니다.',
      '오늘이 나를 조금 조이는 날이라 속도가 안 나요. 그럴 때는 새 일을 벌이지 말고, 이미 하던 일을 10분만 손대 보세요. 손이 움직이면 마음도 따라옵니다.'],
    4: ['오늘 기운이 나를 채워 주는 날이에요. 도움을 청하기 좋고, 미뤄 둔 일에 힘이 붙어요. 누군가의 제안이 오면 흘려보내지 마세요.',
      '나를 살려 주는 기운이 오늘 들어와요. 몸이 가볍고 마음이 넉넉해지는 날이라, 평소 부탁하고 싶던 일을 오늘 꺼내면 잘 됩니다.']
  };
  var DO_DAY = {
    '비겁': ['먼저 연락할 사람 한 명에게 안부를 보내 보세요. 오늘의 기운은 <b>내가 먼저 거는 쪽</b>에 힘을 실어 줍니다.',
      '같이 할 일을 하나 정해 역할을 나눠 보세요. 둘로 나누면 오늘 일이 절반이 됩니다.',
      '내 몫을 먼저 챙기세요. 오늘은 <b>내 자리를 지키는 것</b>이 곧 남을 돕는 일이에요.'],
    '식상': ['만들던 것 하나를 오늘 밖에 꺼내 놓으세요. 완성되지 않아도 괜찮아요. <b>보이는 순간</b> 다음 이야기가 시작됩니다.',
      '하고 싶었던 말 하나를 편지처럼 정리해 보세요. 오늘은 말이 잘 정리되는 날이에요.',
      '10분만 적어 보세요. 오늘 머리에 떠오른 것을 글로 남기면 그게 다음 재료가 됩니다.'],
    '재성': ['미뤄 둔 정산·청구·견적 하나를 오늘 보내세요. 오늘은 <b>숫자가 움직이는 날</b>이에요.',
      '나가는 돈을 한 장에 적어 보세요. 적는 것만으로 새는 곳이 눈에 보입니다.',
      '사려던 것을 장바구니에만 담아 두세요. 하루 뒤에도 필요하면 그때 사도 늦지 않아요.'],
    '관성': ['해야 할 일 세 개를 적고 위에서부터 지우세요. 오늘은 <b>순서</b>가 성과를 만듭니다.',
      '약속 시간 10분 먼저 도착해 보세요. 오늘은 그 10분이 신뢰로 남아요.',
      '마무리하지 못한 일 하나를 끝내세요. 끝낸 일은 오늘의 평가가 되어 돌아옵니다.'],
    '인성': ['배우고 싶던 것 하나를 15분만 들여 보세요. 오늘은 <b>채우는 쪽</b>에 복이 있어요.',
      '서류나 책상 한 칸만 정리하세요. 정리된 자리에서 다음 생각이 시작됩니다.',
      '혼자 있는 시간 10분을 달력에 먼저 넣어 두세요. 오늘은 그 시간이 제일 쓸모 있어요.']
  };
  var AVOID_DAY = {
    '비겁': ['남의 부탁을 다 받아 주는 것. 오늘은 <b>한 번은 “지금은 어려워”</b>라고 말해 보세요. 그 한마디가 나를 지켜 줍니다.',
      '내가 다 맞다는 말. <b>상대 말을 끝까지 듣고 나서</b> 내 생각을 꺼내면 일이 두 배로 쉽게 풀려요.',
      '빌려주는 돈. 오늘은 돈이 오가는 부탁을 한 번만 미루세요. 미루는 사이에 답이 정리됩니다.'],
    '식상': ['말이 앞서서 상대 말을 끊는 것. 오늘은 <b>한 번만 더 들어 주면</b> 대화가 완전히 달라져요.',
      '완벽해질 때까지 안 내놓는 것. 오늘은 80%에서 내놓는 쪽이 이득이에요.',
      '지적부터 하는 말투. “이건 좋았고, 이 부분만” 순서로 말하면 같은 내용이 다르게 들립니다.'],
    '재성': ['기분이 좋아서 바로 결제하는 것. 오늘 벌 만한 돈은 <b>아끼는 돈</b>에서도 나옵니다.',
      '작은 돈 아끼려다 큰 시간을 잃는 것. 오늘은 시간이 돈이에요.',
      '챙긴다는 말이 인색하게 들리게 하는 것. 나눌 것은 시원하게, 지킬 것은 조용히 지키세요.'],
    '관성': ['순서를 건너뛰고 급하게 마무리하는 것. 오늘은 <b>한 단계만 더</b> 거치면 실수가 사라져요.',
      '해야 할 일을 미뤄 두고 다른 일을 벌이는 것. 오늘 벌인 일은 내일 두 배가 됩니다.',
      '규칙을 혼자 바꾸는 것. 오늘은 정해진 대로 하는 쪽이 평가를 지켜 줍니다.'],
    '인성': ['생각만 하다 하루를 다 보내는 것. <b>10분만 손대기</b>가 오늘의 처방이에요.',
      '남의 말을 오래 곱씹는 것. 오늘 들은 말은 한 번만 되새기고 내려놓으세요.',
      '혼자 다 해결하려는 것. 오늘은 누군가에게 물어보는 쪽이 더 빠릅니다.']
  };

  /* ---------- 오늘의 재물·지출운 문장 풀 ---------- */
  var MONEY_HEAD = {
    '재성': ['오늘은 돈이 직접 들어오는 문이 열려 있어요', '오늘은 정산·결제·계약이 잘 풀리는 날', '오늘은 들어온 돈을 지키는 쪽이 이기는 날'],
    '식상': ['오늘은 내가 만든 것이 돈이 되는 날이에요', '오늘은 말·글·콘텐츠가 값이 되는 날', '오늘은 하나만 내놓아도 반응이 오는 날이에요'],
    '관성': ['오늘은 맡은 일이 돈으로 정리되는 날이에요', '오늘은 서류·계약 안에서 이득이 나는 날', '오늘은 정해진 틀을 지키면 손해가 없는 날'],
    '인성': ['오늘은 배운 것이 값이 되는 날이에요', '오늘은 크게 벌기보다 모으는 날', '오늘은 돈보다 정보를 챙기면 남는 날이에요'],
    '비겁': ['오늘은 사람을 통해 돈이 오가는 날이에요', '오늘은 같이 쓰는 돈을 조심해야 하는 날', '오늘은 소개와 연결에서 돈 이야기가 나오는 날']
  };
  var MONEY_FLOW = {
    '재성': ['{g}이 들어오면 돈이 눈에 보이는 자리로 옮겨 다녀요. 들어올 돈과 나갈 돈을 한 장에 나눠 적으면 오늘 안에 답이 보입니다.',
      '오늘은 숫자를 다루는 일이 잘 풀려요. 미뤄 둔 견적·청구·정산 하나를 오늘 처리하면 다음 주가 편해집니다.'],
    '식상': ['{g}의 기운은 내가 만든 것이 값이 되는 흐름이에요. 팔 것·보여 줄 것 하나를 꺼내 놓으면 오늘 반응이 붙습니다.',
      '오늘은 말로 돈이 되는 날이에요. 부탁하거나 제안할 일이 있다면 오늘 꺼내세요. 말이 잘 통해요.'],
    '관성': ['{g}이 오면 정해진 틀 안에서 돈이 정리돼요. 해야 할 서류를 순서대로 처리하면 손해 보는 일이 없습니다.',
      '오늘은 큰돈보다 약속된 돈이 들어오는 날이에요. 계약·급여·정산처럼 정해진 것을 확인하는 쪽에 힘을 쓰세요.'],
    '인성': ['{g}의 기운은 모으는 쪽에 힘이 있어요. 오늘 큰 지출을 한 번만 미루면 그대로 남습니다.',
      '오늘은 돈보다 정보가 남는 날이에요. 새는 구독·자동결제를 한 번 훑어보면 그 자체가 수익이에요.'],
    '비겁': ['{g}이 오면 사람 사이로 돈이 오가요. 소개로 들어오는 이야기는 좋지만, 같이 쓰는 돈은 처음에 몫을 정해 두세요.',
      '오늘은 내 돈과 남의 돈 경계가 흐려지기 쉬워요. 빌려주거나 대신 내는 일은 오늘만큼은 한 번 미루세요.']
  };
  var MONEY_LEAK = {
    '비겁': ['사람 만나는 자리에서 새기 쉬운 날이에요. 오늘은 <b>두 번에 한 번만</b> 내면 충분합니다. 커피 한 잔 값도 모이면 꽤 큽니다.',
      '같이 쓰는 돈에서 새요. 더치페이를 미리 정해 두면 마음도 지출도 편해져요.'],
    '식상': ['기분이 올라서 바로 사는 것이 오늘의 새는 곳이에요. 사고 싶으면 장바구니에 담고 <b>내일 다시</b> 보세요.',
      '멋있게 보이고 싶어서 쓰는 돈이 새기 쉬워요. 오늘은 보여 주는 소비보다 쓰는 소비를 고르세요.'],
    '재성': ['살 물건을 비교하다 시간을 다 쓰는 쪽이 오늘의 손해예요. 세 곳만 보고 정하세요.',
      '챙기려는 마음이 커져 작은 돈을 아끼다 큰 기회를 놓치기 쉬운 날이에요. 시야를 조금 넓게 두세요.'],
    '관성': ['정해진 지출은 새는 게 아니라 쓸 곳이에요. 다만 <b>부가 옵션</b>이 붙는 자리에서 새기 쉬우니 서류를 끝까지 읽으세요.',
      '체면 때문에 쓰는 돈이 새기 쉬워요. 오늘은 필요와 형식을 한 번 나눠 보세요.'],
    '인성': ['배우고 싶어서 결제하는 곳에서 새요. 오늘은 하나만 고르세요. 두 개를 고르면 둘 다 안 하게 됩니다.',
      '작은 구독이 조용히 새고 있어요. 오늘 한 번 목록을 적어 보면 정리할 게 보입니다.']
  };
  var MONEY_DO = {
    '비겁': ['오늘 돈이 오가는 이야기가 나오면 <b>얼마인지 먼저</b> 물어보세요. 좋은 뜻으로 꺼내는 말이에요.',
      '도와주는 것과 빌려주는 것은 달라요. 오늘은 도와주는 쪽을 고르면 마음도 돈도 편합니다.'],
    '식상': ['오늘 만든 것 하나를 가격표와 함께 내놓아 보세요. 값이 붙는 순간 일이 달라집니다.',
      '감사 인사 한 줄을 남기세요. 오늘의 인연이 다음 매출로 이어지는 날이에요.'],
    '재성': ['들어온 돈의 <b>10%를 먼저 떼어 두세요.</b> 오늘 그 한 번이 습관이 되면 1년이 달라집니다.',
      '정산은 오늘 끝내세요. 미룬 돈은 마음에서도 계속 이자를 냅니다.'],
    '관성': ['해야 할 지출 서류를 오늘 마무리하세요. 오늘 끝낸 일은 이번 달 통장을 가볍게 둡니다.',
      '약속된 돈(급여·정산금·보증금)을 한 번 확인하세요. 오늘은 확인하는 쪽이 이득이에요.'],
    '인성': ['새는 돈 목록을 오늘 한 장으로 적어 보세요. 적는 것만으로도 절반이 막힙니다.',
      '배운 것을 한 줄로 정리해 두세요. 그 한 줄이 다음 돈벌이에 그대로 쓰입니다.']
  };
  var MONEY_TIME = {
    morning: ['오전 9시–11시', '오전 11시–오후 1시', '오전 10시–12시'],
    mid: ['오후 1시–3시', '오후 3시–5시', '오후 2시–4시'],
    evening: ['오후 5시–7시', '저녁 7시–9시', '오후 6시–8시']
  };
  var REL_MONEY = {
    chung: '오늘은 돈 문제에 변수가 생기기 쉬워요. 송금 전에 받는 사람 이름과 금액을 한 번 더 확인하세요.',
    hyung: '보증·동업·공동 결제는 오늘 정하지 마세요. 하루만 묵혀도 답이 달라집니다.',
    wonjin: '같이 쓰는 돈에서 서운함이 생길 수 있어요. 누가 얼마를 냈는지 가볍게 기록해 두세요.',
    hae: '작은 오해가 돈 문제로 번질 수 있어요. 구두 약속은 문자로 한 줄 남기세요.',
    pa: '작은 균형이 흔들리는 날이에요. 큰 지출보다 잔돈이 새는 곳을 먼저 보세요.',
    samhap: '오늘은 돈이 크게 도는 날이에요. 미뤄 둔 청구·정산을 오늘 끝내면 그대로 들어옵니다.',
    yukhap: '오늘은 인연을 통해 돈 이야기가 들어와요. 소개받은 일은 가볍게라도 들어 보세요.',
    same: '기운이 겹쳐 결정이 빨라요. 그래서 지출도 빨라집니다. 큰 결제는 하루 묵히세요.',
    plain: '특별히 새는 곳도, 크게 들어오는 곳도 없는 날이에요. 하던 대로 하면 됩니다.'
  };

  /* ---------- 내 사주 기준: 오늘의 시간대(時支) · 귀인 · 지갑 ----------
     · 시간대마다 그 시간의 지지(아침 辰 · 오후 未 · 저녁 戌)를 잡고,
       내 일간과 만나 생기는 십성, 내 일지와의 합·충, 내게 필요한 오행(용신)을 함께 계산합니다.
     · 값은 모두 브라우저 안에서 계산하고, 날짜 + 생년월일로만 정해집니다. */
  var HOUR_BLOCK = [
    { key: 'am', label: '아침 6–12시', zi: 4 },
    { key: 'pm', label: '오후 12–18시', zi: 7 },
    { key: 'ev', label: '저녁·밤 18–24시', zi: 10 }
  ];
  var HOUR_GOD_M = { '비견': 1, '겁재': -2, '식신': 4, '상관': 1, '편재': 3, '정재': 4, '편관': -2, '정관': 2, '편인': -1, '정인': 2 };
  var HOUR_LOVE_M = { '비견': 1, '겁재': -1, '식신': 3, '상관': -2, '편재': 2, '정재': 3, '편관': 1, '정관': 4, '편인': 0, '정인': 2 };
  /* 천을귀인(天乙貴人) — 일간별로 나를 돕는 지지 자리 */
  var NOBLE_ZHI = {
    0: [1, 7], 1: [0, 8], 2: [11, 9], 3: [11, 9], 4: [1, 7],
    5: [0, 8], 6: [1, 7], 7: [2, 6], 8: [3, 5], 9: [3, 5]
  };
  var HOUR_GOD_LINE = {
    '비견': ['내 힘이 먼저 올라오는 시간이에요', '같은 결이 겹쳐 추진력이 세지는 시간이에요', '내 일부터 밀고 나가기 좋은 시간이에요'],
    '겁재': ['사람 사이에서 기운이 부딪히기 쉬운 시간이에요', '경쟁과 비교하는 마음이 올라오는 시간이에요', '내 것을 지키는 쪽에 힘을 두면 편해요'],
    '식신': ['만든 것을 꺼내 놓기 좋은 시간이에요', '말과 손이 부드럽게 풀리는 시간이에요', '먹고 나누는 일이 잘 되는 시간이에요'],
    '상관': ['하고 싶은 말이 먼저 나오는 시간이에요', '아이디어는 터지지만 말이 앞서기 쉬워요', '표현은 좋으니 톤만 한 번 눌러 주세요'],
    '편재': ['돈과 기회가 눈에 띄는 시간이에요', '사람을 통해 일이 들어오는 시간이에요', '크게 움직이되 계산은 두 번 하세요'],
    '정재': ['정산·결제처럼 손에 잡히는 일이 풀려요', '들어올 돈과 나갈 돈이 또렷해지는 시간이에요', '차분히 숫자를 맞추면 답이 보여요'],
    '편관': ['긴장이 올라가는 대신 실수가 줄어요', '해야 할 일이 먼저 눈에 들어오는 시간이에요', '규칙대로 하면 오히려 편안해요'],
    '정관': ['자리와 책임이 또렷해지는 시간이에요', '평가가 남기 쉬운 시간이라 태도를 지키세요', '약속과 순서를 지키면 신뢰가 쌓여요'],
    '편인': ['생각이 깊어지고 속도가 느려지는 시간이에요', '혼자 정리하기 좋은 시간이에요', '결정보다 메모가 잘 되는 시간이에요'],
    '정인': ['배우고 채우기 좋은 시간이에요', '조언을 들으면 답이 보이는 시간이에요', '몸과 마음을 돌보면 편안해져요']
  };
  var HOUR_REL_LINE = {
    chung: '이 시간의 지지가 내 일지와 부딪혀요. 일정은 하나만 두고 이동을 서두르지 마세요.',
    hyung: '이 시간의 지지가 내 일지와 형(刑)이에요. 가까운 사람일수록 말투를 부드럽게 하세요.',
    wonjin: '원진(怨嗔)이 걸린 시간이라 좋았다가 서운해질 수 있어요. 마음에 남는 말은 그때 바로 꺼내세요.',
    hae: '해(害)가 걸려 오해가 생기기 쉬운 시간이에요. 약속 시간과 금액을 한 번 더 확인하세요.',
    pa: '파(破)가 걸린 시간이라 작은 약속이 어긋나기 쉬워요. 중요한 일은 이 시간에 몰지 마세요.',
    samhap: '삼합(三合)이 들어와 사람과 손잡는 일이 잘 풀리는 시간이에요.',
    yukhap: '육합(六合)이 들어와 말이 부드럽게 통하는 시간이에요. 연락과 부탁은 이때 하세요.',
    same: '같은 결이 겹치는 시간이라 편하지만, 익숙한 방식만 고르지는 마세요.',
    plain: '일지와 무난하게 지나가는 시간이에요. 하던 흐름 그대로 가면 됩니다.'
  };
  var HOUR_MONEY = {
    '재성': ['돈이 눈에 보이는 시간이라 정산·결제·협상이 잘 풀려요', '들어올 돈을 확인하고 청구와 정산을 끝내기 좋은 시간이에요', '쓸 돈과 남길 돈을 나누기 좋은 시간이에요'],
    '식상': ['쓸 곳이 보이는 시간이라 필요한 것만 사면 만족이 남아요', '내가 만든 것에 값을 붙이기 좋은 시간이에요', '충동이 올라오기 쉬우니 사기 전에 한 번만 더 생각하세요'],
    '관성': ['서류와 납부처럼 정해진 지출을 처리하기 좋은 시간이에요', '계약서와 조건을 확인하기 좋은 시간이에요', '부가 옵션이 붙는 자리에서는 서류를 끝까지 읽으세요'],
    '인성': ['배움에 쓰는 돈은 남지만 충동 결제는 줄이세요', '구독과 자동결제를 점검하기 좋은 시간이에요', '정보를 사는 돈은 남고 기분으로 사는 돈은 새요'],
    '비겁': ['사람 사이 지출이 새기 쉬운 시간이에요', '더치페이를 먼저 정해 두면 마음도 편해져요', '빌려주는 돈과 대신 내는 돈은 이 시간에는 미루세요']
  };
  var HOUR_LOVE_LINE = {
    '관성': ['진지한 대화가 잘 통하는 시간이에요. 약속을 정해도 좋아요', '마음이 또렷해지는 시간이라 관계 이야기를 꺼내기 좋아요'],
    '재성': ['챙기는 말이 그대로 전해지는 시간이에요. 안부 한마디가 마음을 움직여요', '표현이 자연스럽게 나오는 시간이에요. 고맙다는 말을 한 번 더 하세요'],
    '식상': ['말이 잘 통하고 웃음이 나오는 시간이에요. 먼저 이야기를 꺼내 보세요', '대화가 길어지며 정이 쌓이는 시간이에요. 답장을 미루지 마세요'],
    '인성': ['마음은 큰데 말이 늦어지는 시간이에요. 짧게 한 문장만 보내세요', '조용히 곁에 있어 주는 것만으로 통하는 시간이에요'],
    '비겁': ['편한 사이에서 마음이 움직이는 시간이에요. 선을 넘지 않는 선에서 다가가 보세요', '내가 먼저 손 내미는 쪽이 이기는 시간이에요. 인사를 먼저 건네 보세요']
  };
  var SPEND_AVOID = {
    '비겁': '빌려주는 돈 · 공동 결제 · 모임 2차',
    '식상': '충동 구매 · 과시용 지출 · 새 취미 장비',
    '재성': '비교하다 급하게 산 물건 · 큰 단위 투자',
    '관성': '부가 옵션 · 급한 수리비 · 벌금',
    '인성': '구독 중복 · 강의 중복 결제 · 안 읽을 책'
  };
  /* ---------- 오행 과다·부족을 문장으로 (값이 아니라 온전한 문장이라 번역이 정확합니다) ---------- */
  var EL_MOST_LINE = {
    '목': '나무 기운이 가장 많아요. 시작하는 힘과 추진이 앞서니, 벌인 일의 중간 점검을 꼭 넣으세요.',
    '화': '불 기운이 가장 많아요. 표현과 열정이 넘쳐 말이 앞서기 쉬우니, 한 박자 쉬는 습관이 약이 됩니다.',
    '토': '흙 기운이 가장 많아요. 중심이 단단한 대신 고집이 세지기 쉬우니, 다른 의견을 한 번 더 들어 보세요.',
    '금': '쇠 기운이 가장 많아요. 정리와 결단이 빨라 대신 날카로워 보일 수 있으니, 말의 온도를 낮춰 보세요.',
    '수': '물 기운이 가장 많아요. 생각이 깊은 대신 실행이 늦어지기 쉬우니, 작은 일부터 손을 움직이세요.'
  };
  var EL_LEAST_LINE = {
    '목': '나무 기운이 가장 적어요. 시작하는 힘이 약해 쉽게 지치니, 작은 일을 끝내는 습관이 그 자리를 채워 줍니다.',
    '화': '불 기운이 가장 적어요. 표현이 아껴져 마음이 먼저 식을 수 있으니, 좋은 것을 말로 꺼내는 연습이 필요해요.',
    '토': '흙 기운이 가장 적어요. 중심이 흔들려 남의 속도에 휩쓸리기 쉬우니, 하루 한 번 내 자리로 돌아오세요.',
    '금': '쇠 기운이 가장 적어요. 정리하고 끊는 힘이 약해 미루기 쉬우니, 하나를 끝내는 결단이 약이 됩니다.',
    '수': '물 기운이 가장 적어요. 쉬는 힘이 약해 쉽게 마르니, 잠과 물을 먼저 챙기는 것이 가장 큰 보약입니다.'
  };
  /* ---------- 오늘의 귀인을 온전한 문장으로 ---------- */
  var NOBLE_LINE = {
    cheoneul: '오늘 지지가 내 천을귀인(天乙貴人) 자리에 들어와요. 막혀 있던 일이 사람을 통해 풀리는 날입니다.',
    saeng: '오늘 들어오는 기운이 나를 살려 주는 쪽이에요. 내가 애쓰지 않아도 도와주는 사람이 나타납니다.',
    same: '오늘은 나와 같은 결의 기운이 들어와요. 결이 비슷한 사람과 이야기하면 답이 빨리 정리됩니다.',
    geuk: '오늘 들어오는 기운은 나를 조금 누르는 쪽이에요. 추진력이 센 사람 곁에 있으면 오히려 균형이 잡힙니다.',
    plain: '오늘은 내게 무난한 기운이 들어와요. 먼저 인사를 건네면 하루가 한결 부드러워집니다.'
  };

  var GUARD_LINE = {
    chung: '말이 부딪히기 쉬운 날이에요. 이 띠와의 약속은 시간과 금액을 한 번 더 확인하세요.',
    hyung: '가까울수록 말투가 세져요. 이 띠에게는 지적 대신 부탁의 말로 바꿔 보세요.',
    wonjin: '마음이 흔들리기 쉬운 날이에요. 이 띠에게 남는 말은 그날 안에 한 문장으로 꺼내 두세요.',
    hae: '오해가 생기기 쉬운 날이에요. 이 띠와의 구두 약속은 문자로 한 줄 남기세요.',
    pa: '작은 약속이 어긋나기 쉬워요. 이 띠와는 약속을 작게 잡고 꼭 지키세요.',
    samhap: '오늘 특히 잘 통하는 띠예요. 미뤄 둔 연락이 있다면 이 띠에게 먼저 해 보세요.',
    yukhap: '말이 자연스럽게 이어지는 띠예요. 소개와 인사는 이 띠에게 먼저 건네 보세요.',
    same: '편하게 통하는 띠예요. 다만 익숙함에 확인을 생략하지 마세요.',
    plain: '평소처럼 지내면 되는 띠예요. 특별히 부딪히는 띠는 없어요.'
  };

  function hourBlocks(r) {
    var dayGan = r.pillars[2].gan, dayZhi = SC.ZHI[r.pillars[2].zhi];
    return HOUR_BLOCK.map(function (b) {
      var gi = SC.mod(dayGan * 2 + b.zi, 10);
      var god = SC.tenGod(dayGan, gi);
      var rel = SC.branchRelation(dayZhi, SC.ZHI[b.zi]);
      var el = SC.EL[SC.EL_ZHI[b.zi]];
      var fill = el === r.minEl.key, heavy = el === r.maxEl.key;
      var s = 54 + (HOUR_GOD_M[god] || 0) * 3 + Math.round((rel.score - 0.6) * 16) + (fill ? 8 : 0) - (heavy ? 4 : 0);
      var ls = 54 + (HOUR_LOVE_M[god] || 0) * 4 + Math.round((rel.score - 0.6) * 15) + (fill ? 3 : 0);
      return {
        key: b.key, label: b.label, zi: b.zi, ganKo: SC.GAN_KO[gi], ganHan: SC.GAN[gi],
        zhiHan: SC.ZHI[b.zi], zhiKo: SC.ZHI_KO[b.zi],
        god: god, grp: TG[god] || '비겁', rel: rel, el: el, fill: fill, heavy: heavy,
        score: clampN(s, 45, 96), love: clampN(ls, 45, 96), animal: SC.ZHI_ANIMAL[b.zi]
      };
    });
  }
  function hourLine(r, h) {
    var rng = dayRng('hour' + h.key);
    var tone = pick1(rng, HOUR_GOD_LINE[h.god] || HOUR_GOD_LINE['비견']);
    var tail = h.fill ? ' 내게 모자란 ' + ELW[r.minEl.key] + ' 기운이 이 시간에 채워져요. 마음이 한결 편안해집니다.'
      : h.heavy ? ' 이미 넘치는 ' + ELW[r.maxEl.key] + ' 기운이 더해지는 시간이라 무리하지 마세요.'
        : ' 내 사주에 크게 모자라거나 넘치는 기운은 아니라 하던 흐름대로 가면 됩니다.';
    return h.ganKo + h.zhiKo + '(' + h.ganHan + h.zhiHan + ') 기운 — ' + tone + '. ' + (HOUR_REL_LINE[h.rel.type] || HOUR_REL_LINE.plain) + tail;
  }
  function hourMoneyLine(r, h) {
    var rng = dayRng('hmoney' + h.key);
    var tone = pick1(rng, HOUR_MONEY[h.grp] || HOUR_MONEY['비겁']);
    return h.ganKo + h.zhiKo + '(' + h.ganHan + h.zhiHan + ') 기운 — ' + tone + '. ' + (HOUR_REL_LINE[h.rel.type] || HOUR_REL_LINE.plain);
  }
  function hourLoveLine(r, h) {
    var rng = dayRng('hlove' + h.key);
    var tone = pick1(rng, HOUR_LOVE_LINE[h.grp] || HOUR_LOVE_LINE['비겁']);
    return h.ganKo + h.zhiKo + '(' + h.ganHan + h.zhiHan + ') 기운 — ' + tone + '. ' + (HOUR_REL_LINE[h.rel.type] || HOUR_REL_LINE.plain);
  }
  function nobleLine(r, gz) {
    var list = NOBLE_ZHI[r.pillars[2].gan] || [];
    var best = list[0], i, relBest, relCur;
    for (i = 0; i < list.length; i++) {
      relCur = SC.branchRelation(SC.ZHI[gz.zhiIdx], SC.ZHI[list[i]]);
      relBest = SC.branchRelation(SC.ZHI[gz.zhiIdx], SC.ZHI[best]);
      if (relCur.score > relBest.score) best = list[i];
    }
    var who = SC.ZHI_ANIMAL[best] + '띠';
    if (best === gz.zhiIdx) return NOBLE_LINE.cheoneul + ' 오늘의 귀인 띠는 ' + who + '입니다.';
    return NOBLE_LINE.saeng + ' 오늘의 귀인 띠는 ' + who + '입니다. 이 띠에게 먼저 인사를 건네 보세요.';
  }
  function guardLine(r, gz) {
    var rel = SC.branchRelation(SC.ZHI[r.pillars[2].zhi], SC.ZHI[gz.zhiIdx]);
    return gz.animal + '띠' + ' — ' + (GUARD_LINE[rel.type] || GUARD_LINE.plain);
  }
  function walletDay(r, t) {
    if (t.money >= 85) return '오늘은 지갑을 열어도 좋은 날이에요. 다만 쓸 곳을 먼저 정하고, 남길 돈은 시작 전에 떼어 두세요.';
    if (t.money >= 76) return '오늘은 쓸 곳과 아낄 곳을 나누면 남는 날이에요. 큰 결제는 하나만 하고 나머지는 내일로 미루세요.';
    if (t.money >= 68) return '오늘은 지갑을 반쯤 닫아 두는 게 좋아요. 사고 싶은 것은 장바구니에만 담고 내일 다시 보세요.';
    return '오늘은 지갑을 닫는 날로 정하세요. 꼭 필요한 지출만 하고 투자와 큰 결제는 하루만 묵히면 답이 달라집니다.';
  }

  /* ---------- 오늘의 인연·대인운 문장 풀 ---------- */
  var LOVE_HEAD = {
    '관성': ['오늘은 인연이 관계로 정리되는 날이에요', '오늘은 마음이 또렷해져 관계가 분명해지는 날', '오늘은 진지한 대화가 잘 통하는 날이에요'],
    '재성': ['오늘은 마음이 말과 행동으로 잘 보이는 날', '오늘은 표현이 자연스럽게 나오는 날이에요', '오늘은 챙겨 주는 마음이 그대로 전해지는 날'],
    '식상': ['오늘은 말이 잘 통해 마음이 가까워지는 날', '오늘은 대화가 길어지며 정이 쌓이는 날이에요', '오늘은 웃음이 인연을 데려오는 날'],
    '비겁': ['오늘은 편한 사이에서 마음이 움직이는 날', '오늘은 친구 같은 사람이 더 가까워 보이는 날이에요', '오늘은 내가 먼저 손 내미는 쪽이 이기는 날'],
    '인성': ['오늘은 마음은 큰데 표현이 늦어지는 날이에요', '오늘은 생각이 길어져 말이 줄어드는 날', '오늘은 조용히 곁에 있는 것만으로 통하는 날이에요']
  };
  var LOVE_WHO = {
    '관성': ['오늘은 말에 책임을 지는 사람, 자기 자리가 분명한 사람과 대화가 잘 통해요. 그런 사람에게 먼저 인사해 보세요.',
      '오늘은 나보다 한 발 앞서 걷는 사람이 잘 맞아요. 배울 게 있는 사람과의 대화에서 좋은 일이 생깁니다.'],
    '재성': ['오늘은 챙겨 주는 사람에게 마음이 가요. 그리고 내가 챙겨 주는 모습이 상대에게 잘 보이는 날이에요.',
      '생활이 단단한 사람, 약속을 잘 지키는 사람과의 대화가 편안하게 풀립니다.'],
    '식상': ['오늘은 말이 잘 통하는 사람, 웃음이 맞는 사람이 인연이에요. 오래 이야기해도 지치지 않는 쪽을 보세요.',
      '오늘은 내 이야기를 재미있게 들어 주는 사람에게 마음이 열립니다. 먼저 내 이야기를 꺼내 보세요.'],
    '비겁': ['오늘은 오래 알던 사람, 편한 사람이 갑자기 다르게 보여요. 그 마음이 진짜인지 오늘 한 번 더 만나 보세요.',
      '오늘은 나와 결이 비슷한 사람과 말이 잘 통해요. 닮은 사람일수록 서운함도 크니 말을 아끼지 마세요.'],
    '인성': ['오늘은 조용한 사람, 들어 주는 사람에게 마음이 가요. 말수가 적어도 곁에 있어 주는 사람이 인연입니다.',
      '오늘은 나를 이해해 주는 사람에게 마음이 열려요. 완벽한 말보다 짧은 한마디가 더 잘 통합니다.']
  };
  var LOVE_TONE = {
    '관성': ['오늘은 <b>짧고 분명하게</b> 말하는 톤이 좋아요. “나는 이렇게 생각해” 한 문장이면 충분합니다.',
      '오늘은 약속을 정하는 톤이 잘 맞아요. “이번 주 언제가 편해?”처럼 구체적으로 물어보세요.'],
    '재성': ['오늘은 <b>챙기는 말</b>이 그대로 전해져요. “밥은 챙겨 먹었어?” 같은 한마디가 마음을 움직입니다.',
      '오늘은 고맙다는 말을 아끼지 마세요. 받은 것에 한 번 더 감사를 말하면 관계가 한 칸 올라갑니다.'],
    '식상': ['오늘은 <b>가볍고 밝은 톤</b>이 잘 맞아요. 농담 한 번이 어색함을 다 풀어 줍니다.',
      '오늘은 내 이야기를 먼저 꺼내는 톤이 좋아요. 상대도 자기 이야기를 보태며 대화가 길어집니다.'],
    '비겁': ['오늘은 <b>친구처럼 편한 톤</b>이 좋아요. 선을 넘지 않는 선에서 먼저 다가가 보세요.',
      '오늘은 솔직한 톤이 잘 통해요. 다만 솔직함과 무례함 사이를 한 번만 확인하세요.'],
    '인성': ['오늘은 <b>천천히, 한 문장씩</b> 말하는 톤이 좋아요. 완벽한 말을 고르지 말고 먼저 보내세요.',
      '오늘은 듣는 쪽으로 기울여 보세요. 대신 마지막에 내 마음 한 줄은 꼭 남기세요.']
  };
  var LOVE_SAY = {
    '관성': ['“이번 주에 시간 되면 같이 밥 먹어요.” — 오늘은 이 한마디가 가장 잘 먹혀요.',
      '“그때 이야기, 저는 좋았어요.” — 인정하는 한마디가 오늘 관계를 정리해 줍니다.'],
    '재성': ['“생각나서 연락했어요.” — 이유를 붙이면 부담 없이 다가갈 수 있어요.',
      '“지난번에 고마웠어요. 다음엔 제가 살게요.” — 오늘은 이 말이 다음 만남을 만듭니다.'],
    '식상': ['“요즘 어떻게 지내요?” — 오늘은 이 평범한 한마디가 제일 잘 열려요.',
      '“이거 보면 생각날 것 같아서.” — 사진 한 장에 이 말을 붙이면 대화가 시작됩니다.'],
    '비겁': ['“오늘 좀 힘들었어.” — 편한 사이일수록 약한 말이 마음을 엽니다.',
      '“같이 가면 좋겠다.” — 오늘은 함께하자는 말이 가장 자연스럽게 전해져요.'],
    '인성': ['“말 안 해도 알 것 같아서.” — 오늘은 이 한마디가 오래 남는 말이 됩니다.',
      '“조금만 더 이야기해 줄래?” — 듣고 싶다는 말은 상대를 편안하게 합니다.']
  };
  var REL_LOVE = {
    chung: '오늘은 말이 부딪히기 쉬워요. 같은 말도 문자보다 직접, 짧게 하세요.',
    hyung: '서운한 마음이 말투로 새어 나가요. “서운했어”를 “왜 그래”보다 먼저 꺼내세요.',
    wonjin: '좋았다가 서운해지는 날이에요. 마음이 흔들릴수록 오늘 결정은 미루세요.',
    hae: '오늘은 말이 다르게 전해지기 쉬워요. 중요한 이야기는 통화로 하세요.',
    pa: '작은 오해로 마음이 식을 수 있어요. 먼저 안부를 건네면 대부분 풀립니다.',
    samhap: '오늘은 인연이 크게 붙는 날이에요. 나가는 자리를 피하지 마세요.',
    yukhap: '오늘은 누군가와 자연스럽게 가까워져요. 소개를 받아 보세요.',
    same: '마음이 뜨거워지는 날이라 서두르면 상대가 놀라요. 한 걸음씩 가세요.',
    plain: '잔잔한 날이에요. 새 인연보다 곁에 있는 사람을 챙기면 좋아요.'
  };

  /* ---------- 오늘 카드 3종 ---------- */
  function qTodaySaju(r) {
    var t = todayBase(r), gz = t.gz, rng = dayRng('tot');
    var hrs = hourBlocks(r);
    var luckColor = (gz.zhiEl === r.minEl.key) ? EL_COLOR[r.minEl.key] : pick1(rng, C.LUCKY_COLORS);
    var luckNum = pick1(rng, C.LUCKY_NUMS), luckDir = pick1(rng, C.LUCKY_DIRS);
    var timePool = t.grp === '재성' || t.grp === '관성' ? MONEY_TIME.morning : t.grp === '인성' ? MONEY_TIME.evening : DAY_TIMES;
    var luckTime = pick1(rng, timePool);
    var vars = { g: t.god, me: ELW[r.dayEl], today: ELW[gz.zhiEl], el: gz.zhiEl, min: ELW[r.minEl.key] };
    var flow = trFill(pick1(rng, TOT_FLOW[t.grp] || TOT_FLOW['비겁']), vars) + ' ' + tr_(pick1(rng, REL_DAY[t.rel.type] || REL_DAY.plain));
    var elline = trFill(pick1(rng, EL_DAY[t.dd]), vars);
    var minLine = gz.zhiEl === r.minEl.key
      ? ' 마침 내게 부족한 ' + ELW[r.minEl.key] + ' 기운이 오는 날이라, 평소보다 마음이 편안하게 느껴질 거예요.'
      : ' 내게 부족한 기운은 ' + ELW[r.minEl.key] + '이니, 오늘 그 색이나 그 결의 물건을 곁에 두면 좋아요.';
    var warm = t.tot >= 88 ? '오늘은 흐름이 내 편이에요. 미뤄 둔 일 하나를 <b>오늘 안에</b> 끝내 보세요. 그 하나가 다음 며칠을 바꿔요.'
      : t.tot >= 80 ? '오늘은 반 보 앞서 가는 날이에요. <b>한 가지만 확실히</b> 해 두면 충분합니다.'
        : t.tot >= 70 ? '조금 천천히 가도 괜찮은 날이에요. <b>확인 한 번, 서두르지 않기</b> 이 둘만 지키면 손해가 없어요.'
          : '기운이 잠깐 숙이는 날이에요. 좋지 않은 날이 아니라 <b>충전하는 날</b>이라고 생각하세요. 잘 먹고 일찍 자면 내일이 훨씬 가벼워집니다.';
    return {
      kicker: koDate(gz) + ' · ' + gzLabel(gz) + ' · ' + dayElTag(gz),
      h1: rotPick(gz, 'tot', TOT_HEAD[t.grp] || TOT_HEAD['비겁']),
      score: t.tot, scoreLabel: '오늘의 사주 지수', stars: starsOf(t.tot),
      meters: [{ k: '오늘 흐름', v: t.tot }, { k: '재물', v: t.money }, { k: '인연', v: t.love }, { k: '컨디션', v: t.health }],
      chips: ['#오늘의운세', '#' + t.god, '#' + gz.ganKo + gz.zhiKo, '#' + String(t.rel.label).replace(/\(.*\)/, '')],
      blocks: [
        { i: '🌟', t: '오늘 들어오는 기운', p: flow },
        { i: '🌈', t: '오늘의 오행과 행운', p: elline + minLine + '<br><b>행운의 색</b> ' + luckColor + ' · <b>숫자</b> ' + luckNum + ' · <b>방향</b> ' + luckDir + ' · <b>황금 시간</b> ' + luckTime },
        { i: '🌅', t: hrs[0].label, p: hourLine(r, hrs[0]) },
        { i: '🌞', t: hrs[1].label, p: hourLine(r, hrs[1]) },
        { i: '🌙', t: hrs[2].label, p: hourLine(r, hrs[2]) },
        { i: '🤝', t: '오늘의 귀인과 조심할 기운', p: nobleLine(r, gz) + ' ' + guardLine(r, gz) },
        { i: '👛', t: '오늘의 지갑', p: walletDay(r, t) + ' 피해야 할 지출 항목은 ' + (SPEND_AVOID[t.grp] || SPEND_AVOID['비겁']) + ' — 이 정도만 참아도 하루가 남습니다.' },
        { i: '⏳', t: '오늘 하면 좋은 한 가지', p: pick1(rng, DO_DAY[t.grp] || DO_DAY['비겁']) },
        { i: '🚫', t: '오늘 피하면 좋은 것', p: pick1(rng, AVOID_DAY[t.grp] || AVOID_DAY['비겁']) }
      ],
      warm: warm
    };
  }

  function qTodayMoney(r) {
    var t = todayBase(r), gz = t.gz, rng = dayRng('money');
    var hrs = hourBlocks(r);
    var bestH = hrs.slice().sort(function (a, b) { return b.score - a.score; })[0];
    var worstH = hrs.slice().sort(function (a, b) { return a.score - b.score; })[0];
    var pool = t.grp === '재성' || t.grp === '관성' ? MONEY_TIME.morning : t.grp === '인성' ? MONEY_TIME.evening : MONEY_TIME.mid;
    var time = pick1(rng, pool);
    var vars = { g: t.god, me: ELW[r.dayEl], today: ELW[gz.zhiEl] };
    var deal = clampN(t.money + (t.rel.type === 'samhap' || t.rel.type === 'yukhap' ? 4 : 0) - (t.rel.type === 'chung' ? 5 : 0), 55, 97);
    var keep = clampN(t.money - 4 + (r.topGroup === '재성' ? 4 : 0) + (t.god === '겁재' || t.god === '상관' ? -4 : 0), 52, 96);
    var warm = t.money >= 86 ? '오늘은 돈이 움직이는 날이에요. 들어오는 것만큼 <b>남기는 한 번</b>을 같이 하면 이번 주가 든든해집니다.'
      : t.money >= 76 ? '오늘은 챙기는 쪽에 힘이 있어요. <b>작은 지출 하나</b>만 막아도 하루가 남습니다.'
        : '오늘은 벌기보다 지키는 날이에요. 큰 결제를 하루만 묵히면 그 돈이 그대로 남아요.';
    return {
      kicker: koDate(gz) + ' · ' + gzLabel(gz) + ' · 재물',
      h1: rotPick(gz, 'money', MONEY_HEAD[t.grp] || MONEY_HEAD['비겁']),
      score: t.money, scoreLabel: '오늘의 재물 지수', stars: starsOf(t.money),
      meters: [{ k: '들어오는 돈', v: t.money }, { k: '남는 돈', v: keep }, { k: '계약·협상', v: deal }],
      chips: ['#오늘', '#재물운', '#' + t.god, '#' + gz.ganKo + gz.zhiKo],
      blocks: [
        { i: '💰', t: '오늘 돈이 움직이는 방향', p: trFill(pick1(rng, MONEY_FLOW[t.grp] || MONEY_FLOW['비겁']), vars) + ' ' + tr_(REL_MONEY[t.rel.type] || REL_MONEY.plain) },
        { i: '🏦', t: '오늘 지갑, 열어도 될까요', p: walletDay(r, t) },
        { i: '🟢', t: '돈 쓰기 좋은 시간', p: bestH.label + ' — ' + hourMoneyLine(r, bestH) },
        { i: '🔴', t: '지갑 단속할 시간', p: worstH.label + ' — ' + hourMoneyLine(r, worstH) },
        { i: '⏰', t: '돈 이야기는 이때', p: '오늘의 돈 시간은 <b>' + time + '</b>이에요. 미뤄 둔 청구·정산·부탁은 이때 꺼내면 훨씬 잘 풀립니다.' },
        { i: '🧾', t: '오늘 새기 쉬운 곳', p: pick1(rng, MONEY_LEAK[t.grp] || MONEY_LEAK['비겁']) },
        { i: '🚫', t: '피해야 할 지출 항목', p: (SPEND_AVOID[t.grp] || SPEND_AVOID['비겁']) + ' — 오늘은 이 세 가지만 피해도 지갑이 남습니다.' },
        { i: '📌', t: '오늘의 돈 습관 하나', p: pick1(rng, MONEY_DO[t.grp] || MONEY_DO['비겁']) }
      ],
      warm: warm
    };
  }

  function qTodayLove(r) {
    var t = todayBase(r), gz = t.gz, rng = dayRng('love');
    var hrs = hourBlocks(r);
    var bestH = hrs.slice().sort(function (a, b) { return b.love - a.love; })[0];
    var worstH = hrs.slice().sort(function (a, b) { return a.love - b.love; })[0];
    var meet = clampN(t.love + (t.rel.type === 'yukhap' || t.rel.type === 'samhap' ? 5 : 0) - (t.rel.type === 'hae' ? 3 : 0), 55, 97);
    var keep = clampN(t.love + 4 - (t.rel.type === 'chung' ? 8 : t.rel.type === 'hae' ? 6 : 0), 52, 96);
    var warm = t.love >= 86 ? '오늘은 마음이 잘 통해요. <b>먼저 건네는 한마디</b>가 관계를 한 칸 올려 놓습니다.'
      : t.love >= 76 ? '오늘은 곁에 있는 사람을 챙기면 좋은 날이에요. <b>짧은 안부</b> 하나면 충분합니다.'
        : '오늘은 서두르지 않아도 괜찮아요. 마음을 아껴 두면 더 좋은 때에 자연스럽게 전해집니다.';
    return {
      kicker: koDate(gz) + ' · ' + gzLabel(gz) + ' · 인연',
      h1: rotPick(gz, 'love', LOVE_HEAD[t.grp] || LOVE_HEAD['비겁']),
      score: t.love, scoreLabel: '오늘의 인연 지수', stars: starsOf(t.love),
      meters: [{ k: '대화 온도', v: t.love }, { k: '새 인연', v: meet }, { k: '오래 가기', v: keep }],
      chips: ['#오늘', '#애정운', '#' + t.god, '#' + (r.sign ? r.sign.name : gz.animal + '띠')],
      blocks: [
        { i: '💬', t: '오늘 말 걸면 좋은 사람', p: pick1(rng, LOVE_WHO[t.grp] || LOVE_WHO['비겁']) },
        { i: '🤍', t: '오늘의 대화 톤', p: pick1(rng, LOVE_TONE[t.grp] || LOVE_TONE['비겁']) + ' ' + (REL_LOVE[t.rel.type] || REL_LOVE.plain) },
        { i: '🌸', t: '오늘 건네면 좋은 한마디', p: pick1(rng, LOVE_SAY[t.grp] || LOVE_SAY['비겁']) },
        { i: '💞', t: '대화가 잘 통하는 시간', p: bestH.label + ' — ' + hourLoveLine(r, bestH) },
        { i: '🌙', t: '마음을 아끼는 시간', p: worstH.label + ' — ' + hourLoveLine(r, worstH) + ' 이 시간에는 결정을 미루고 곁에 있는 사람에게 안부만 건네 보세요.' },
        { i: '🤝', t: '오늘의 귀인과 조심할 띠', p: nobleLine(r, gz) + ' ' + guardLine(r, gz) }
      ],
      warm: warm
    };
  }

  var REL_CARE = {
    chung: '부딪히는 달이에요. 큰 결정과 큰 지출은 하루만 미뤄 보세요.',
    hyung: '서로 시험하는 달이에요. 보증·동업·큰 약속은 한 번 더 확인하세요.',
    wonjin: '애증이 오가는 달이에요. 같이 쓰는 돈은 기록을 남기세요.',
    hae: '작은 오해가 생기기 쉬워요. 송금과 약속을 한 번 더 확인하세요.',
    pa: '작은 균형이 흔들리는 달이에요. 무리한 확장은 피하세요.',
    samhap: '흐름이 크게 열리는 달이에요. 미뤄 둔 일을 밀어붙이기 좋아요.',
    yukhap: '인연이 붙는 달이에요. 소개와 연결에서 기회가 와요.',
    same: '기운이 겹치는 달이라 결정이 빨라요. 대신 지출도 빨라질 수 있어요.',
    plain: '무난하게 흐르는 달이에요. 새로 벌이기보다 잘 챙기는 쪽이 이득이에요.'
  };

  /* ====================== 카드별 가벼운 풀이 ====================== */

  var GOD_TAG = { '재성': '돈의 달', '식상': '표현의 달', '관성': '책임의 달', '인성': '배움의 달', '비겁': '사람의 달' };
  var MONEY = {
    '재성': { h: '이번 달, 돈이 직접 들어오는 문이 열려요', base: 88,
      b: '정산·판매·계약처럼 돈이 도는 일에 손대면 실제 수익으로 이어져요. 미뤄 둔 견적이나 청구가 있다면 이번 주에 보내 보세요.' },
    '식상': { h: '이번 달, 내가 만든 것이 돈이 돼요', base: 82,
      b: '말·글·콘텐츠처럼 내 손에서 나온 것이 값이 되는 달이에요. 홍보를 미루지 말고 하나만 내놓아 보세요.' },
    '관성': { h: '이번 달, 맡은 일이 돈으로 정리돼요', base: 75,
      b: '월급·계약·서류처럼 정해진 틀 안에서 성과가 나요. 해야 할 일을 순서대로 처리하면 손해 보는 일이 없어요.' },
    '인성': { h: '이번 달, 배운 것이 값이 돼요', base: 70,
      b: '공부·자격·문서가 돈으로 이어지는 달이에요. 책상과 서류를 정리하는 것만으로도 흐름이 트여요.' },
    '비겁': { h: '이번 달, 사람을 통해 돈이 오가요', base: 64,
      b: '소개·모임·동업 이야기가 돈으로 이어질 수 있어요. 다만 같이 쓰는 돈은 처음에 몫을 정해 두세요.' }
  };
  var MONEY_HABIT = {
    '재성': '통장을 둘로 나누고, 저축은 자동이체로 먼저 빼두세요.',
    '식상': '오늘 만든 결과물 하나를 밖에 내놓아 보세요.',
    '관성': '해야 할 일 세 개를 적고 위에서부터 지우세요.',
    '인성': '배운 것을 한 장으로 정리해 두면 다음 돈벌이에 그대로 쓰여요.',
    '비겁': '사람에게 먼저 연락해 보세요. 이번 달 돈은 인연에서 와요.'
  };

  /* ====================== 명리 심화 — 카드 다섯 장 ======================
     · 일간의 강약 · 십성 구조 · 용신/희신 · 일지(배우자궁) · 대운을 그대로 씁니다. */
  var TOP_WEAPON = {
    '비겁': '사람을 모으고 내 페이스를 지키는 힘이 무기예요. 혼자 잘하는 일보다 같이 굴리는 일에서 더 커집니다',
    '식상': '만들어 내고 말로 풀어내는 힘이 무기예요. 완벽해지기 전에 꺼내 놓는 사람이 결국 이깁니다',
    '재성': '숫자와 현실을 읽는 힘이 무기예요. 기회를 보고 값을 매기는 감각이 남보다 빠릅니다',
    '관성': '책임과 순서를 지키는 힘이 무기예요. 맡은 일을 끝까지 해내는 태도가 결국 자리를 만듭니다',
    '인성': '배우고 정리하는 힘이 무기예요. 한 번 배운 것을 내 말로 바꾸는 순간 값이 됩니다'
  };
  var TOP_PATTERN = {
    '비겁': '편한 사람에게 마음을 먼저 주고, 그 사람이 흔들리면 내가 다 맞추는 쪽으로 물러서요',
    '식상': '말과 행동으로 먼저 표현하고 반응을 보며 분위기를 만들어요. 그래서 시작은 빠르지만 마무리가 급해질 수 있어요',
    '재성': '챙기고 확인하는 마음이 앞서서, 상대가 편해졌는지 자꾸 살피게 돼요',
    '관성': '진지해지는 순간 기준이 세져서, 서운한 말이 지적처럼 나갈 수 있어요',
    '인성': '좋아도 말을 아끼고 마음속에서 오래 곱씹어요. 그래서 타이밍을 놓치기 쉬워요'
  };
  var EL_MONEY = {
    '목': '사람과 시간이 쌓여 값이 오르는 일이에요. 콘텐츠·교육·브랜드처럼 자라는 자산에 돈을 두면 붙습니다',
    '화': '시선을 모으는 일에서 돈이 돌아요. 홍보·판매·방송처럼 회전이 빠른 쪽이 유리합니다',
    '토': '실물과 자리에서 돈이 됩니다. 매장·부동산·설비처럼 흔들리지 않는 것이 재산의 몸통이 돼요',
    '금': '값을 높이고 새는 곳을 자르는 결단이 돈을 만들어요. 단가를 올리고 고정비를 줄이세요',
    '수': '사람과 물건이 오가는 자리에서 돈이 됩니다. 중개·유통·플랫폼·정보에 서 있으면 수수료가 붙어요'
  };
  var EL_SEASON = {
    '목': '봄(3–5월)', '화': '여름(6–8월)', '토': '환절기(4월·10월)', '금': '가을(9–11월)', '수': '겨울(12–2월)'
  };
  var JOB3 = {
    '목': ['교육·강의', '콘텐츠·출판', '브랜드 기획'],
    '화': ['마케팅·홍보', '방송·영상', '판매·서비스'],
    '토': ['부동산·임대', '매장·유통 운영', '농업·식품'],
    '금': ['회계·세무', '법무·관리', '품질·생산 관리'],
    '수': ['중개·컨설팅', '무역·유통', 'IT·데이터']
  };
  var BRIDGE_SPOUSE = {
    '자': '물이 흐르는 자리라, 말보다 분위기로 마음을 읽는 사람이 잘 맞아요',
    '축': '겨울 흙의 자리라, 한번 마음을 주면 오래 곁에 두는 사람이 맞아요',
    '인': '봄이 시작되는 자리라, 나를 앞으로 끌어 주는 사람이 맞아요',
    '묘': '새순의 자리라, 부드럽고 다정하게 표현하는 사람이 잘 맞아요',
    '진': '큰 흙의 자리라, 약속을 지키고 생활이 단단한 사람이 맞아요',
    '사': '한낮의 불 자리라, 말이 잘 통하고 웃음이 많은 사람이 맞아요',
    '오': '가장 뜨거운 자리라, 나를 자랑스러워해 주는 사람이 오래 남아요',
    '미': '여름 흙의 자리라, 챙기고 돌보는 손이 따뜻한 사람이 맞아요',
    '신': '정리하는 쇠의 자리라, 기준이 분명하고 흔들리지 않는 사람이 맞아요',
    '유': '맑은 쇠의 자리라, 예의와 취향이 맞는 사람이 편해요',
    '술': '가을 흙의 자리라, 책임을 다하고 믿음을 주는 사람이 맞아요',
    '해': '겨울 물의 자리라, 마음을 깊이 이해해 주는 사람이 맞아요'
  };
  var EL_ORGAN = {
    '목': '간·담·눈·힘줄', '화': '심장·혈압·수면', '토': '위·소화기·허리', '금': '폐·기관지·피부', '수': '신장·방광·허리'
  };
  var EL_BAD_PLACE = {
    '목': '바람이 세고 먼지 많은 야외에서 오래 지내는 것',
    '화': '뜨겁고 소음이 큰 곳, 늦은 밤까지 이어지는 화면',
    '토': '눅눅하고 습한 지하, 오래 앉아 있는 자리',
    '금': '건조하고 찬 바람이 도는 곳, 에어컨 바람을 정면으로 받는 자리',
    '수': '차고 습한 곳, 잠을 줄이는 밤샘'
  };
  var DW_HEAD = {
    '비겁': '내 힘으로 판을 여는 10년이에요',
    '식상': '만든 것이 밖으로 나가는 10년이에요',
    '재성': '돈과 현실이 또렷해지는 10년이에요',
    '관성': '자리와 책임이 따라오는 10년이에요',
    '인성': '배우고 채우는 10년이에요'
  };
  var DW_THEME = {
    '비겁': '내 이름이 붙는 일이 커지고, 같이 할 사람이 늘어나는 시기예요. 추진력이 좋은 대신 비교와 자존심이 부딪히기 쉬우니, 몫과 역할을 먼저 정해 두면 오히려 든든한 동료가 됩니다',
    '식상': '배운 것과 만든 것이 밖으로 나가 이름과 콘텐츠로 남는 시기예요. 완벽해지기 전에 꺼내 놓는 습관 하나가 이 10년의 값을 정합니다',
    '재성': '버는 구조가 잡히고 자산이 눈에 보이는 시기예요. 큰 돈이 도는 만큼 새는 곳도 커지니, 통장을 나누고 남기는 습관을 먼저 들이세요',
    '관성': '직함·계약·평가처럼 자리가 따라오는 시기예요. 책임이 늘어나는 대신 내 기준이 세워지고, 끝까지 해낸 일이 신뢰로 남습니다',
    '인성': '공부·자격·문서가 다음 판의 재료가 되는 시기예요. 조급해하지 않아도 채운 만큼 돌아오니, 하나를 깊게 파는 쪽이 남습니다'
  };
  var DW_SHORT = {
    '비겁': '내 힘의 10년', '식상': '표현의 10년', '재성': '재물의 10년', '관성': '자리의 10년', '인성': '배움의 10년'
  };
  var DW_PREP = {
    '비겁': '같이 할 사람을 미리 골라 두는 것',
    '식상': '만들어 둔 결과물을 정리해 두는 것',
    '재성': '통장과 장부를 나눠 두는 것',
    '관성': '자격과 서류를 미리 갖춰 두는 것',
    '인성': '배우고 싶던 것을 하나 정해 두는 것'
  };

  function dwGrp(r, d) {
    if (!d) return null;
    return TG[SC.tenGod(r.pillars[2].gan, SC.GAN.indexOf(d.gan))] || '비겁';
  }
  function dwInfo(r, d) {
    var gi = SC.GAN.indexOf(d.gan), zi = SC.ZHI.indexOf(d.zhi);
    var god = SC.tenGod(r.pillars[2].gan, gi);
    var rel = SC.branchRelation(SC.ZHI[r.pillars[2].zhi], d.zhi);
    var el = SC.EL[SC.EL_GAN[gi]];
    var score = clampN(70 + Math.round((rel.score - 0.6) * 18) + (HOUR_GOD_M[god] || 0) * 2 + (el === r.minEl.key ? 6 : 0), 62, 95);
    return { god: god, grp: TG[god] || '비겁', rel: rel, el: el, score: score };
  }
  function daewoonNow(r) {
    var age = new Date().getFullYear() - r.solar.y + 1;
    var list = (r.daewoon && r.daewoon.list) || [];
    var cur = null, next = null;
    list.forEach(function (d) {
      if (!cur && age >= d.ageFrom && age < d.ageFrom + 10) cur = d;
      if (!next && d.ageFrom > age) next = d;
    });
    return { age: age, cur: cur, next: next, list: list };
  }
  function daewunTableHtml(r, dw) {
    var rows = dw.list.map(function (d) {
      var info = dwInfo(r, d);
      var now = dw.cur && dw.cur.order === d.order;
      return '<tr' + (now ? ' class="dw-now"' : '') + '><td>' + d.ageFrom + '–' + (d.ageFrom + 9) + '세</td>' +
        '<td><b>' + d.ganKo + d.zhiKo + '</b> <small>' + d.gan + d.zhi + '</small></td>' +
        '<td>' + info.god + ' · ' + info.rel.label + '</td>' +
        '<td>' + (DW_SHORT[info.grp] || '') + '</td></tr>';
    }).join('');
    return '<div class="dw-wrap"><table class="dw-table"><thead><tr><th>나이</th><th>대운</th><th>십성 · 일지 관계</th><th>10년의 결</th></tr></thead><tbody>' +
      rows + '</tbody></table></div><p class="note" style="margin-top:8px">굵은 줄이 지금 내가 서 있는 대운이에요. 대운은 10년마다 바뀌고, 그 안에서 1년(세운)이 겹쳐 흐릅니다.</p>';
  }

  function qMoney(r) {
    var m = monthInfo(r), g = MONEY[m.god] || MONEY['비겁'];
    var s = mScore(g.base, m);
    var w = IX.wealth(r);
    var ys = IX.yongsin(r);
    var dw = daewoonNow(r);
    var leak = null, i;
    for (i = 0; i < dw.list.length; i++) {
      var di = dwInfo(r, dw.list[i]);
      if (!leak && (di.grp === '비겁' || di.rel.type === 'chung')) leak = dw.list[i];
    }
    return {
      kicker: monthKicker(), h1: g.h, score: s, scoreLabel: '이번 달 재물 지수', stars: starsOf(s),
      chips: ['#재물운', '#' + (GOD_TAG[m.god] || '이번 달'), '#' + (r.topGroup === '재성' ? '모으는 사람' : r.topGroup === '식상' ? '만들어내는 사람' : r.topGroup === '관성' ? '책임지는 사람' : r.topGroup === '인성' ? '배우는 사람' : '사람 모으는 힘')],
      blocks: [
        { i: '💰', t: '돈이 들어오는 길', p: g.b },
        { i: '🏺', t: '평생 재물 그릇', p: w.mode },
        { i: '🌱', t: '돈이 불어나는 방법', p: EL_MONEY[ys.el] || EL_MONEY['토'] },
        { i: '🚧', t: '이번 달 새는 곳', p: (REL_CARE[m.rel.type] || REL_CARE.plain) + ' ' + (m.god === '비겁' ? '특히 빌려주는 돈은 잊고 보내는 마음으로만 하세요.' : '커피·배달처럼 작은 지출을 한 번만 줄여도 남아요.') },
        { i: '🛡️', t: '돈이 새기 쉬운 시기와 방어', p: (leak ? leak.ageFrom + '–' + (leak.ageFrom + 9) + '세 대운이 ' + DW_SHORT[dwGrp(r, leak)] + '이라 지출이 앞서기 쉬워요. ' : '큰 대운의 흔들림은 크지 않아요. ') + '그때는 통장을 나누고 큰 결제는 하루 묵히는 규칙 하나로 충분히 막을 수 있어요.' },
        { i: '📌', t: '이번 달 한 가지', p: MONEY_HABIT[r.topGroup] || MONEY_HABIT['비겁'] }
      ],
      warm: s >= 80 ? '흐름이 좋은 달이에요. 벌리는 힘보다 <b>남기는 습관</b> 하나만 더하면 이번 달이 오래 남아요.'
        : '크게 벌기보다 한 번 더 챙기는 달이에요. 그 한 번이 이번 달의 복이 돼요.'
    };
  }

  var LOVE = {
    '관성': { h: '이번 달, 인연이 관계로 정리돼요', base: 86,
      b: '만나던 사람이 있으면 사이가 또렷해지고, 없으면 소개 자리에서 진지한 사람을 만나요.' },
    '재성': { h: '이번 달, 마음이 표현으로 보여요', base: 82,
      b: '좋아하는 마음이 말과 행동으로 잘 드러나는 달이에요. 다만 속도는 상대에게 맞춰 주세요.' },
    '식상': { h: '이번 달, 말이 잘 통해요', base: 78,
      b: '대화가 술술 풀리는 달이에요. 고백보다 오래 이야기 나누는 쪽이 마음을 엽니다.' },
    '인성': { h: '이번 달, 마음은 큰데 표현이 늦어요', base: 68,
      b: '혼자 생각이 길어지기 쉬운 달이에요. 완벽한 말을 고르지 말고 한 문장만 먼저 보내 보세요.' },
    '비겁': { h: '이번 달, 편한 사이라서 생기는 일이 있어요', base: 64,
      b: '친구처럼 지내던 사이가 가까워질 수 있어요. 선을 넘는 간섭만 조심하면 오래갑니다.' }
  };
  var LOVE_BY_REL = {
    chung: '오해가 생기기 쉬운 달이에요. 문자보다 직접 만나 이야기하세요.',
    hyung: '서운함이 쌓이기 쉬워요. 그때그때 짧게 말해 두는 게 좋아요.',
    wonjin: '끌렸다 밀렸다 하는 달이에요. 마음이 흔들릴수록 결정은 미루세요.',
    hae: '말이 다르게 전해질 수 있어요. 중요한 이야기는 통화로 하세요.',
    pa: '작은 오해로 마음이 식을 수 있어요. 먼저 안부를 건네 보세요.',
    samhap: '인연이 크게 붙는 달이에요. 나가는 자리를 피하지 마세요.',
    yukhap: '누군가와 자연스럽게 가까워지는 달이에요. 소개를 받아 보세요.',
    same: '마음이 뜨거워지는 달이에요. 다만 서두르면 상대가 놀라요.',
    plain: '잔잔한 달이에요. 새로운 인연보다 곁에 있는 사람을 챙기면 좋아요.'
  };

  function qLove(r) {
    var m = monthInfo(r), g = LOVE[m.god] || LOVE['비겁'];
    var s = mScore(g.base, m);
    var w = IX.wealth(r);
    var il = r.ilju;
    var ys = IX.yongsin(r);
    var dayZhiKo = r.pillars[2].zhiKo;
    var sal = IX.shinsal(r);
    var dohwa = (sal.active || []).filter(function (x) { return x.key === 'dohwa' || x.key === 'hongyeom'; })[0];
    return {
      kicker: monthKicker(), h1: g.h, score: s, scoreLabel: '이번 달 애정 지수', stars: starsOf(s),
      chips: ['#애정운', '#' + r.sign.name, '#' + (r.strength.label === '신강' ? '끌면 다가오는 사람' : '천천히 깊어지는 사람')],
      blocks: [
        { i: '💗', t: '이번 달 마음의 흐름', p: g.b },
        { i: '🏡', t: '배우자 자리(일지)로 보는 인연', p: '내 배우자 자리는 일지 ' + r.pillars[2].zhiHan + ' 자리예요. ' + (BRIDGE_SPOUSE[dayZhiKo] || '담백하게 오래 가는 사람이 맞아요') + '. ' + clip(w.partner, 60) },
        { i: '🔁', t: '내가 반복하는 행동 패턴', p: TOP_PATTERN[r.topGroup] || TOP_PATTERN['비겁'] },
        { i: '🧯', t: '갈등을 막는 법', p: (LOVE_BY_REL[m.rel.type] || LOVE_BY_REL.plain) + (dohwa ? ' ' + dohwa.name + ' 기운이 있어 사람이 따르지만, 마음이 앞서면 상대가 부담을 느껴요. 한 걸음씩 가세요.' : '') },
        { i: '🌸', t: '인연이 깊어지는 계절', p: EL_SEASON[ys.el] + '에 만난 사람, 또는 그 계절에 시작한 인연이 오래 갑니다. ' + ELW[ys.el] + ' 기운이 내게 필요한 결이라 그때 마음이 편해져요.' },
        { i: '🤝', t: '나와 잘 맞는 사람', p: '이런 사람에게 마음이 편해요 — ' + clip(w.partner, 60) + '. 서두르지 않아도 오래 곁에 두게 되는 쪽이에요.' }
      ],
      warm: s >= 80 ? '마음이 통하는 달이에요. <b>먼저 다가가는 한 걸음</b>이 관계를 바꿔요.'
        : '서두르지 않아도 괜찮아요. 좋은 인연은 조금 천천히 오는 편이에요.'
    };
  }

  function qHealth(r) {
    var m = monthInfo(r), h = IX.health(r);
    var base = m.level === 'good' ? 88 : m.level === 'ok' ? 80 : 72;
    var s = clamp(base + (r.strength.label === '신강' ? 4 : 0), 72, 95);
    var ys = IX.yongsin(r);
    var relTip = {
      chung: '일정이 몰리기 쉬운 달이에요. 잠을 줄이는 일부터 줄이세요.',
      hyung: '긴장이 오래가는 달이에요. 하루 한 번은 온전히 쉬어 주세요.',
      wonjin: '기복이 있는 달이에요. 무리한 운동보다 가벼운 걷기가 좋아요.',
      hae: '컨디션이 흔들리기 쉬워요. 따뜻한 물과 일찍 자기부터 챙기세요.',
      pa: '체력이 새기 쉬운 달이에요. 일정 사이에 빈 시간을 꼭 두세요.',
      samhap: '몸이 가벼운 달이에요. 미뤄 둔 운동을 시작하기 좋아요.',
      yukhap: '회복이 빠른 달이에요. 잘 먹고 잘 자면 충분해요.',
      same: '에너지가 넘치는 달이에요. 다만 무리하면 바로 다음 날 옵니다.',
      plain: '무난한 달이에요. 규칙적인 식사와 수면이 최고의 보약이에요.'
    };
    return {
      kicker: monthKicker(), h1: '이번 달은 ' + h.part + ' 쪽을 먼저 챙기면 좋아요',
      score: s, scoreLabel: '이번 달 컨디션 지수', stars: starsOf(s),
      chips: ['#건강운', '#' + h.food.split('·')[0], '#' + ELW[r.minEl.key] + ' 보충'],
      blocks: [
        { i: '🫀', t: '먼저 신호를 보내는 곳', p: h.part + ' — ' + clip(h.tip, 92) },
        { i: '⚖️', t: '오행의 편중으로 보는 몸', p: EL_MOST_LINE[r.maxEl.key] + ' ' + EL_LEAST_LINE[r.minEl.key] + ' 몸에서는 넘치는 쪽이 먼저 열이 되고, 모자란 쪽이 먼저 지치니 그 둘만 살펴보세요.' },
        { i: '🍽️', t: '체질에 맞는 음식과 습관', p: h.food + ' 같은 음식이 도움이 돼요. 물 한 잔을 자주, 잠은 평소보다 30분 더. ' + (EL_FILL_LINE[ys.el] || EL_FILL_LINE['토']) },
        { i: '🌫️', t: '피해야 할 환경', p: (EL_BAD_PLACE[r.maxEl.key] || '무리한 일정') + '은 피하세요. 대신 ' + (ELW[r.minEl.key] || '') + ' 기운이 있는 자리 — 창가, 산책길, 조용한 방에서 쉬면 회복이 빨라집니다.' },
        { i: '🌦️', t: '이번 달 컨디션', p: relTip[m.rel.type] || relTip.plain }
      ],
      warm: '큰 걱정은 하지 않으셔도 돼요. <b>잘 먹고 잘 자는 것</b>만으로도 충분한 달이에요.',
      note: '재미로 보는 조언이에요. 몸이 불편하면 병원 진료가 먼저입니다.'
    };
  }

  var WORK = {
    '관성': { h: '이번 달, 맡은 일에서 평가가 남아요', base: 86, b: '회의·보고·서류처럼 틀에 맞춘 일이 빛나요. 정리해서 보여 주면 위에서 바로 알아봐요.' },
    '식상': { h: '이번 달, 내 이름으로 결과물이 나와요', base: 84, b: '기획·발표·콘텐츠처럼 만들어 내는 일이 성과로 이어져요. 완벽하지 않아도 일단 내놓으세요.' },
    '재성': { h: '이번 달, 성과가 숫자로 보여요', base: 80, b: '매출·계약·목표처럼 숫자로 확인되는 일이 잘 풀려요. 작은 목표를 먼저 끝내세요.' },
    '인성': { h: '이번 달, 배우는 일이 힘이 돼요', base: 72, b: '자격·연수·공부가 다음 자리를 만들어요. 지금 배우는 것을 기록으로 남기면 그대로 무기가 됩니다.' },
    '비겁': { h: '이번 달, 같이 하는 일이 커져요', base: 68, b: '혼자보다 둘이 붙었을 때 결과가 커지는 달이에요. 역할만 미리 나누면 편해요.' }
  };

  function qWork(r) {
    var m = monthInfo(r), g = WORK[m.god] || WORK['비겁'];
    var s = mScore(g.base, m);
    var w = IX.wealth(r);
    var ys = IX.yongsin(r);
    var jobs = (JOB3[ys.el] || JOB3['토']).slice(0, 3);
    return {
      kicker: monthKicker(), h1: g.h, score: s, scoreLabel: '이번 달 일 지수', stars: starsOf(s),
      chips: ['#직업운', '#' + (GOD_TAG[m.god] || '이번 달'), '#' + (r.ilju ? r.ilju.k.replace(/\s/g, '') : '내 일')],
      blocks: [
        { i: '💼', t: '이번 달 일의 흐름', p: g.b },
        { i: '🧭', t: '사주로 보는 천직 세 가지', p: jobs.join(' · ') + ' — ' + ELW[ys.el] + ' 기운이 내게 필요한 결이라 이 분야에서 힘이 덜 들어요.' },
        { i: '🏆', t: '성과가 나는 환경', p: (r.strength.label === '신강' ? '혼자 결정할 수 있는 자리, 내 이름이 걸린 일에서 성과가 큽니다. ' : r.strength.label === '신약' ? '좋은 동료와 시스템이 받쳐 주는 자리에서 성과가 큽니다. ' : '균형 잡힌 팀과 명확한 역할이 있을 때 성과가 큽니다. ') + clip(w.jobLines[1], 80) },
        { i: '🔥', t: '번아웃을 막는 법', p: '내게 모자란 ' + ELW[r.minEl.key] + ' 기운이 비면 먼저 지쳐요. ' + (EL_BAD_PLACE[r.maxEl.key] || '무리한 일정') + '을 줄이고, 하루 한 번 ' + ELW[r.minEl.key] + ' 기운이 있는 자리에서 10분 쉬어 주세요.' },
        { i: '⏰', t: '일할 때의 습관', p: clip(r.ilju ? r.ilju.work : '', 92) }
      ],
      warm: '잘하고 있다는 신호가 보이는 달이에요. <b>오늘 끝낼 수 있는 일 하나</b>를 먼저 끝내 보세요.'
    };
  }

  function qOverview(r) {
    var il = r.ilju, dm = r.dayMaster;
    var el = r.elements;
    var spread = Math.max.apply(null, el.map(function (e) { return e.pct; })) - Math.min.apply(null, el.map(function (e) { return e.pct; }));
    var balance = clamp(Math.round(100 - spread * 0.95), 72, 97);
    var head = il && il.img ? il.img + ' 같은 사람' : (dm.image ? dm.image + ' 같은 사람' : (il ? il.k : dm.kw[0] + ' 사람'));
    var tail = r.strength.label === '신강' ? '한 번씩 힘을 덜어내는 연습' : r.strength.label === '신약' ? '내 편을 먼저 챙기는 습관' : '지금의 균형';
    var ys = IX.yongsin(r);
    var dw = daewoonNow(r);
    var curG = dw.cur ? dwGrp(r, dw.cur) : null;
    var nextG = dw.next ? dwGrp(r, dw.next) : null;
    var gs = Math.round((r.groupScore[r.topGroup] || 0) * 10) / 10;
    return {
      kicker: '내 사주 총평 · ' + r.yearAnimal + '띠 · ' + r.season.ko + ' 태생',
      h1: head,
      score: balance, scoreLabel: '기운 균형', stars: starsOf(balance),
      chips: r.tags.map(function (t) { return String(t).replace(/^#/, '#'); }).slice(0, 4),
      blocks: [
        { i: '🌳', t: '타고난 성향', p: clip(il ? il.trait : dm.nature, 110) },
        { i: '🏺', t: '내 본성과 타고난 그릇', p: '일간 ' + r.dayGanHan + '(' + r.dayGanKo + ')에 ' + r.strength.label + '한 사주예요. 기운의 ' + Math.round(r.maxEl.pct) + '%가 ' + ELW[r.maxEl.key] + '로 몰려 있어, 그 결이 강점이자 습관이 됩니다. ' + clip(dm.nature, 80) },
        { i: '🗡️', t: '내 인생의 가장 강한 무기', p: r.topGroup + '이 ' + gs + '로 가장 두터운 사주예요. ' + (TOP_WEAPON[r.topGroup] || TOP_WEAPON['비겁']) + '. 내게 필요한 기운은 ' + ELW[ys.el] + '이니, 그 결을 쓰는 일에서 힘이 적게 듭니다.' },
        { i: '🕳️', t: '보완해야 할 취약점', p: EL_LEAST_LINE[r.minEl.key] + ' ' + clip(dm.weak, 80) + '. ' + '모자란 자리는 사람·자리·색으로 채울 수 있으니, 그 결을 곁에 두면 빈자리가 채워집니다.' },
        { i: '💼', t: '일할 때', p: clip(il ? il.work : dm.work || dm.strength, 105) },
        { i: '💬', t: '사람 사이에서', p: clip(il ? il.love : dm.love || dm.weak, 105) },
        { i: '🕰️', t: '나이대별 인생 테마', p: (dw.cur ? '지금 ' + dw.age + '세, ' + dw.cur.ageFrom + '–' + (dw.cur.ageFrom + 9) + '세 대운은 ' + DW_SHORT[curG] + '이에요. ' + DW_THEME[curG] + '. ' : '아직 첫 대운 전이라 주변 환경의 영향을 크게 받는 시기예요. ') + (dw.next ? '다음 대운은 ' + dw.next.ageFrom + '세(' + (r.solar.y + dw.next.ageFrom - 1) + '년)에 시작하니, 그 전에 ' + DW_PREP[nextG] + '이 도움이 됩니다.' : '') }
      ],
      warm: '좋은 점도 아쉬운 점도 다 내 결이에요. <b>' + tail + '</b>이 가장 큰 무기예요.'
    };
  }

  function qDaewun(r) {
    var dw = daewoonNow(r);
    var cur = dw.cur, next = dw.next;
    var curG = cur ? dwGrp(r, cur) : null;
    var nextG = next ? dwGrp(r, next) : null;
    var info = cur ? dwInfo(r, cur) : null;
    var yong = IX.yongsin(r);
    return {
      kicker: '대운(大運) · 인생 10년 흐름',
      h1: cur ? DW_HEAD[curG] : '첫 대운 전 — 주변의 영향을 크게 받는 시기',
      score: info ? info.score : null, scoreLabel: '이번 10년 흐름 지수', stars: info ? starsOf(info.score) : null,
      chips: ['#대운', '#' + (cur ? cur.ganKo + cur.zhiKo : '동운'), '#' + (curG ? DW_SHORT[curG] : '준비')],
      blocks: [
        { i: '🧭', t: '지금 내가 서 있는 대운', p: cur ? '만 ' + cur.ageFrom + '세부터 ' + (cur.ageFrom + 9) + '세까지 ' + cur.ganKo + cur.zhiKo + '(' + cur.gan + cur.zhi + ') 대운이에요. 천간은 ' + info.god + ', 지지는 내 일지와 ' + info.rel.label + ' 관계로 들어옵니다.' : '아직 첫 대운이 시작되기 전이에요. 주변 환경과 가족의 영향이 큰 시기라, 좋은 사람 곁에 있는 것이 가장 큰 개운입니다.' },
        { i: '✨', t: '이번 10년의 핵심 키워드', p: cur ? DW_THEME[curG] : '기반을 다지는 시기 — 지금 하는 공부와 습관이 다음 10년의 바탕이 됩니다.' },
        { i: '🍀', t: '내게 필요한 기운과 이 대운', p: (info && info.el === yong.el) ? '이번 대운의 오행이 바로 내게 필요한 기운이라, 힘이 덜 들고 일이 자연스럽게 풀립니다.' : '이번 대운은 내게 필요한 기운과는 조금 달라요. 그 결을 쓰는 일에서 배울 것이 많으니, 필요한 기운은 생활 속에서 따로 채워 주세요.' },
        { i: '🚪', t: '다음 대운으로 넘어가는 환절기', p: next ? '다음 대운은 ' + next.ageFrom + '세에 시작해요. ' + next.ganKo + next.zhiKo + ' 대운이라 ' + DW_SHORT[nextG] + '이 이어집니다. 사람·일·사는 곳이 한 번 정리될 수 있는데, 이는 새 판의 준비예요. 그 전에 ' + DW_PREP[nextG] + '이 도움이 됩니다.' : '이번이 마지막으로 표시된 대운이에요. 지금의 기반을 오래 쓰는 쪽으로 준비하면 됩니다.' }
      ],
      warm: '대운은 좋고 나쁨이 아니라 <b>계절</b>이에요. 지금 계절에 맞는 옷을 입으면 됩니다.',
      table: daewunTableHtml(r, dw)
    };
  }

  var YGOD_LINE = {
    '비견': '내 힘이 오르는 해라 내 일을 밀고 나가기 좋아요',
    '겁재': '경쟁이 늘어나는 해라 몫과 역할을 먼저 정하세요',
    '식신': '만든 것이 밖으로 나가는 해라 꺼내 놓으면 반응이 옵니다',
    '상관': '말과 표현이 세지는 해라 톤을 낮추면 오히려 잘 풀려요',
    '편재': '돈이 크게 도는 해라 기회를 보되 새는 곳을 먼저 막으세요',
    '정재': '버는 구조가 잡히는 해라 꾸준히 모으면 그대로 남습니다',
    '편관': '책임이 세지는 해라 무리한 약속만 줄이면 단단해져요',
    '정관': '자리와 평가가 오는 해라 순서를 지키면 신뢰가 쌓입니다',
    '편인': '생각이 깊어지는 해라 배우고 정리하기 좋습니다',
    '정인': '채우는 해라 공부와 자격이 다음 판을 열어 줍니다'
  };

  function qYear(r) {
    var mon = IX.monthly(r);
    var best = mon.best.map(function (x) { return x.m; });
    var care = mon.care.map(function (x) { return x.m; });
    var good = best.length;
    var s = clamp(72 + good * 6, 72, 94);
    var yGod = SC.tenGod(r.pillars[2].gan, 3);
    var yRel = SC.branchRelation(SC.ZHI[r.pillars[2].zhi], '未');
    var avg = function (arr) {
      var sum = 0;
      arr.forEach(function (x) { sum += x.score; });
      return Math.round(sum / arr.length * 10) / 10;
    };
    var up = avg(mon.list.slice(0, 6)), down = avg(mon.list.slice(6));
    var upLine = up >= 1.2 ? '기운이 열리는 쪽이에요. 미뤄 둔 일을 상반기에 시작하면 잘 풀립니다'
      : up >= 0.5 ? '무난하게 흐르는 쪽이에요. 하던 일을 이어 가며 기반을 다지기 좋습니다'
        : '조금 천천히 가는 쪽이에요. 큰 결정보다 정리에 힘을 쓰면 좋습니다';
    var downLine = down >= 1.2 ? '기운이 열리는 쪽이에요. 미뤄 둔 일을 하반기로 모아도 잘 풀립니다'
      : down >= 0.5 ? '무난하게 흐르는 쪽이에요. 하던 일을 이어 가며 기반을 다지기 좋습니다'
        : '잠시 숙이는 쪽이에요. 몸과 돈을 먼저 챙기면 다음 해가 가벼워집니다';
    return {
      kicker: '2027년 정미(丁未)년 · 월별 흐름', h1: good >= 3 ? '새 일을 펼치기 좋은 해예요' : good === 2 ? '한 해를 정리하며 가는 해예요' : '쉬엄쉬엄 채워 가는 해예요',
      score: s, scoreLabel: '2027년 흐름 지수', stars: starsOf(s),
      chips: ['#2027', '#정미년', '#좋은 달 ' + best.slice(0, 2).join('·'), '#쉬어갈 달 ' + care.slice(0, 2).join('·')],
      blocks: [
        { i: '🧧', t: '2027년 정미(丁未)년과 나', p: '2027년은 정미(丁未)년이에요. 천간 정(丁)은 내 일간에게 ' + yGod + '으로 들어오고, 지지 미(未)는 내 일지와 ' + yRel.label + josaIeyo(yRel.label) + '. ' + (YGOD_LINE[yGod] || '') + '.' },
        { i: '🌱', t: '상반기(1–6월)', p: upLine + '. ' + '특히 ' + (mon.list.slice(0, 6).sort(function (a, b) { return b.score - a.score; })[0].m) + '월이 상반기에서 가장 열리는 달이에요.' },
        { i: '🍂', t: '하반기(7–12월)', p: downLine + '. ' + '특히 ' + (mon.list.slice(6).sort(function (a, b) { return b.score - a.score; })[0].m) + '월이 하반기에서 가장 열리는 달이에요.' },
        { i: '🍀', t: '가장 좋은 세 달', p: (mon.best.slice(0, 3).map(function (x) { return x.m + '월'; }).join(' · ') || '뚜렷하게 열리는 달은 적어요') + ' — 이 달에 미뤄 둔 일을 시작하면 잘 풀립니다. 큰 계약과 제안은 이 달로 모아 보세요.' },
        { i: '🌿', t: '조심할 두 달', p: (mon.care.slice(0, 2).map(function (x) { return x.m + '월'; }).join(' · ') || '크게 흔들리는 달은 없어요') + ' — 큰돈이 나가는 일과 무리한 약속은 이 달을 피하세요. 하루만 미뤄도 답이 달라집니다.' },
        { i: '🧭', t: '한 해를 쓰는 법', p: '좋은 달에 벌이고 쉬는 달에 정리하세요. ' + (r.strength.label === '신강' ? '내 힘이 센 사주라, 좋은 달에는 조금 더 밀어붙여도 됩니다' : r.strength.label === '신약' ? '내 힘이 약한 사주라, 좋은 달에도 한 번에 하나씩만 하세요' : '균형이 좋은 사주라, 좋은 달에 벌이고 쉬는 달에 정리하면 됩니다') + '. 그 리듬만 지켜도 한 해가 가볍게 지나갑니다.' }
      ],
      warm: '해마다 오르내리는 게 당연해요. <b>좋은 달에 한 번 더</b>, 그거면 충분해요.'
    };
  }

  function qShinsal(r) {
    var sal = IX.shinsal(r);
    var act = (sal.active || []).slice(0, 2);
    if (!act.length) {
      var q = (sal.quiet || [])[0];
      return {
        kicker: '숨은 재능 찾기', h1: '조용히 쌓아서 이기는 사람이에요', score: 72, scoreLabel: '내 결의 힘', stars: 4,
        chips: ['#성향', '#꾸준함', '#차분함'],
        blocks: [
          { i: '🌱', t: '타고난 방식', p: q ? clip(q.miss, 110) : '크게 튀는 재능보다 오래 쌓는 힘이 강한 사주예요.' },
          { i: '🧱', t: '그래서 강한 것', p: '한 번 맡은 일을 오래 끌고 가는 힘이에요. 화려한 시작보다 단단한 마무리가 강점이에요.' },
          { i: '🔑', t: '한 가지만 더하면', p: '가끔은 내가 한 일을 말로 꺼내 보세요. 쌓기만 하면 남이 몰라요.' }
        ],
        warm: '눈에 띄지 않아도 <b>오래 남는 사람</b>이에요. 그게 가장 큰 재능이에요.'
      };
    }
    var blocks = act.map(function (a) {
      return { i: a.emoji || '✨', t: a.tag || a.name, p: clip(a.read, 78) };
    });
    blocks.push({ i: '🔑', t: '오늘 한 번 써 보기', p: clip(act[0].tip || '이 기운은 억지로 만들 수 없어요. 이미 가진 결이라 한 번씩 꺼내 쓰면 훨씬 커집니다.', 88) });
    return {
      kicker: '숨은 재능 찾기', h1: (act[0].tag || act[0].name) + ' — 타고난 무기예요',
      score: 74 + act.length * 6, scoreLabel: '재능 지수', stars: starsOf(74 + act.length * 6),
      chips: act.map(function (a) { return '#' + String(a.name || '').replace(/살$/, ''); }),
      blocks: blocks,
      warm: '재능은 자랑하는 게 아니라 <b>한 번씩 꺼내 쓰는 것</b>이에요. 오늘 한 번만 써 보세요.'
    };
  }

  function qSign(r) {
    var s = r.sign;
    return {
      kicker: '내 별자리 · ' + s.symbol + ' ' + s.name,
      h1: s.kw[0] + '과 ' + s.kw[1] + '으로 움직이는 사람',
      score: null, stars: null, chips: s.kw.map(function (k) { return '#' + k; }).concat(['#' + s.el]),
      blocks: [
        { i: '✨', t: s.name + '다운 점', p: clip(s.text, 120) },
        { i: '🪐', t: '수호행성 · 탄생석', p: s.planet + '의 기운을 받고, ' + s.stone + '이 행운의 돌이에요.' },
        { i: '🤍', t: '사주와 만나는 지점', p: clip(C.SYNERGY[r.dayEl][s.el], 110) }
      ],
      warm: '별자리는 정답이 아니라 <b>내가 편하게 쓰는 말</b>이에요. 마음에 드는 한 줄만 가져가세요.'
    };
  }

  function qNaming(r) {
    var ns = IX.nameSamples(r);
    var nicks = (ns.nick || []).slice(0, 3);
    var blocks = nicks.map(function (n, i) {
      return { i: ['✨', '🌿', '🌟'][i] || '✨', t: n.t, p: clip(n.s, 60) + (n.extra ? ' · ' + n.extra : '') };
    });
    return {
      kicker: '내 이름·별명 추천', h1: '이런 이름은 어때요?', score: null, stars: null,
      chips: ['#작명', '#별명', '#' + ELW[r.minEl.key] + ' 보충'],
      blocks: blocks.length ? blocks : [{ i: '✨', t: '이름 추천', p: '생년월일을 넣으면 내게 필요한 기운으로 이름을 골라 드려요.' }],
      warm: '이름은 부르는 사람의 마음이 담기는 거예요. <b>입에 붙는 것</b>이 제일 좋은 이름이에요.',
      extra: 'naming'
    };
  }

  function quickFor(card, r) {
    switch (card.id) {
      case 'todaySaju': return qTodaySaju(r);
      case 'todayMoney': return qTodayMoney(r);
      case 'todayLove': return qTodayLove(r);
      case 'money': return qMoney(r);
      case 'love': return qLove(r);
      case 'health': return qHealth(r);
      case 'work': return qWork(r);
      case 'overview': return qOverview(r);
      case 'daewun': return qDaewun(r);
      case 'year': return qYear(r);
      case 'shinsal': return qShinsal(r);
      case 'sign': return qSign(r);
      case 'naming': return qNaming(r);
      default: return qOverview(r);
    }
  }

  /* ====================== 썸네일 (가벼운 SVG) ====================== */
  var PAL = {
    peach: ['#FFE9C6', '#FFD5DB'], mint: ['#D9F3E7', '#CFEAFB'], lav: ['#EAE3FB', '#DEE9FB'],
    sky: ['#DCEBFB', '#E7E3FB'], rose: ['#FDE1E7', '#FFE9D6'], lemon: ['#FCF3CB', '#FFE6C8']
  };
  var INK = '#3A3A46';
  function sw(d) { return ' stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"'; }

  var ART = {
    coin: '<ellipse cx="60" cy="84" rx="27" ry="7" fill="#fff" opacity=".6"' + sw() + '/><ellipse cx="60" cy="75" rx="27" ry="7" fill="#fff"' + sw() + '/><circle cx="60" cy="53" r="20" fill="#fff"' + sw() + '/><path d="M60 43l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6z" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
    heart: '<path d="M60 84C44 74 36 65 36 55a12 12 0 0 1 24-5 12 12 0 0 1 24 5c0 10-8 19-24 29z" fill="#fff"' + sw() + '/>',
    leaf: '<path d="M62 88c0-22 9-36 26-44-2 24-11 36-26 44z" fill="#fff"' + sw() + '/><path d="M58 88c0-17-7-29-22-36 2 19 9 29 22 36z" fill="#fff"' + sw() + '/><path d="M60 92v-8"' + sw() + '/>',
    brief: '<rect x="29" y="47" width="62" height="41" rx="9" fill="#fff"' + sw() + '/><path d="M48 47v-6a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v6"' + sw() + '/><path d="M29 63h62"' + sw() + '/>',
    star: '<path d="M60 28l7.5 21 21 7.5-21 7.5L60 85l-7.5-21L31.5 56.5l21-7.5z" fill="#fff"' + sw() + '/>',
    cal: '<rect x="30" y="35" width="60" height="55" rx="10" fill="#fff"' + sw() + '/><path d="M30 52h60"' + sw() + '/><path d="M45 28v11M75 28v11"' + sw() + '/><path d="M44 66h12M64 66h12M44 78h32"' + sw() + '/>',
    compass: '<circle cx="60" cy="58" r="25" fill="#fff"' + sw() + '/><path d="M69 49l-6 15-15 6 6-15z" fill="' + INK + '" opacity=".75"/>',
    spark: '<path d="M52 32l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fff"' + sw() + '/><path d="M80 62l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="' + INK + '" opacity=".45"/>',
    tag: '<path d="M38 34h28l22 22-26 26-24-24z" fill="#fff"' + sw() + '/><circle cx="52" cy="48" r="4.5" fill="' + INK + '" opacity=".7"/>',
    tarot: '<rect x="40" y="28" width="42" height="58" rx="8" fill="#fff"' + sw() + ' transform="rotate(-7 61 57)"/><path d="M61 42l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>',
    moon: '<path d="M76 33a28 28 0 1 0 0 54 23 23 0 1 1 0-54z" fill="#fff"' + sw() + '/><path d="M86 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="' + INK + '" opacity=".5"/>',
    zodiac: '<circle cx="60" cy="58" r="24" fill="#fff"' + sw() + '/><circle cx="60" cy="34" r="3" fill="' + INK + '"/><circle cx="84" cy="58" r="3" fill="' + INK + '"/><circle cx="60" cy="82" r="3" fill="' + INK + '"/><circle cx="36" cy="58" r="3" fill="' + INK + '"/><circle cx="77" cy="41" r="2.4" fill="' + INK + '" opacity=".6"/><circle cx="77" cy="75" r="2.4" fill="' + INK + '" opacity=".6"/><circle cx="43" cy="75" r="2.4" fill="' + INK + '" opacity=".6"/><circle cx="43" cy="41" r="2.4" fill="' + INK + '" opacity=".6"/>',
    hand: '<g fill="#fff"' + sw() + '><rect x="36" y="58" width="50" height="36" rx="15"/><rect x="41" y="32" width="9.5" height="34" rx="4.8"/><rect x="52" y="27" width="9.5" height="39" rx="4.8"/><rect x="63" y="29" width="9.5" height="37" rx="4.8"/><rect x="74" y="36" width="9.5" height="30" rx="4.8"/><rect x="25" y="58" width="10" height="25" rx="5" transform="rotate(-26 30 70)"/></g><path d="M48 76c7 4 14 4 21 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M52 85h14" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    handHeart: '<g fill="#fff"' + sw() + '><rect x="34" y="62" width="50" height="36" rx="15"/><rect x="39" y="36" width="9.5" height="34" rx="4.8"/><rect x="50" y="31" width="9.5" height="39" rx="4.8"/><rect x="61" y="33" width="9.5" height="37" rx="4.8"/><rect x="72" y="40" width="9.5" height="30" rx="4.8"/><rect x="23" y="62" width="10" height="25" rx="5" transform="rotate(-26 28 74)"/></g><path d="M46 80c7 4 14 4 21 0" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M88 34c-6-4-9-8-9-12a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 4-3 8-9 12z" fill="#E4675C" opacity=".8"/>',
    camera: '<rect x="26" y="42" width="68" height="46" rx="10" fill="#fff"' + sw() + '/><path d="M46 42l5-8h18l5 8"' + sw() + '/><circle cx="60" cy="65" r="13" fill="none" stroke="' + INK + '" stroke-width="3"/><circle cx="60" cy="65" r="5" fill="' + INK + '" opacity=".35"/>',
    face: '<path d="M60 28c14 0 23 11 23 26 0 17-10 30-23 30S37 71 37 54c0-15 9-26 23-26z" fill="#fff"' + sw() + '/><path d="M48 52h8M64 52h8"' + sw() + '/><path d="M60 56v10c0 2 1.6 3 4 3"' + sw() + '/><path d="M52 76c5 3 11 3 16 0"' + sw() + '/>',
    ball: '<circle cx="60" cy="56" r="23" fill="#fff"' + sw() + '/><path d="M44 76h32l-6 10H50z" fill="#fff"' + sw() + '/><circle cx="52" cy="48" r="4" fill="#fff" opacity=".9" stroke="' + INK + '" stroke-width="2"/>',
    rune: '<path d="M60 28l21 13v38L60 92 39 79V41z" fill="#fff"' + sw() + '/><path d="M55 43v34M55 43l12 8M55 65l12 8"' + sw() + '/>',
    coin3: '<circle cx="48" cy="62" r="17" fill="#fff"' + sw() + '/><circle cx="72" cy="62" r="17" fill="#fff"' + sw() + '/><circle cx="60" cy="46" r="17" fill="#fff"' + sw() + '/><circle cx="60" cy="46" r="4" fill="' + INK + '" opacity=".5"/>',
    aura: '<circle cx="60" cy="58" r="12" fill="#fff"' + sw() + '/><circle cx="60" cy="58" r="22" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="5 7" opacity=".55"/><circle cx="60" cy="58" r="32" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="3 9" opacity=".35"/>',
    brain: '<path d="M60 30c-12 0-21 8-21 19 0 4 1 8 4 11-2 3-3 6-3 9 0 8 6 13 14 13h12c8 0 14-5 14-13 0-3-1-6-3-9 3-3 4-7 4-11 0-11-9-19-21-19z" fill="#fff"' + sw() + '/><path d="M60 34v44" stroke="' + INK + '" stroke-width="2.4" opacity=".45"/><circle cx="50" cy="52" r="2.6" fill="' + INK + '"/><circle cx="70" cy="52" r="2.6" fill="' + INK + '"/><circle cx="60" cy="68" r="2.6" fill="' + INK + '"/>',
    ring: '<circle cx="48" cy="60" r="17" fill="#fff"' + sw() + '/><circle cx="72" cy="60" r="17" fill="#fff"' + sw() + '/>',
    friends: '<circle cx="48" cy="54" r="13" fill="#fff"' + sw() + '/><circle cx="74" cy="60" r="13" fill="#fff"' + sw() + '/><path d="M34 88c2-8 7-13 14-13s12 5 14 13" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M62 88c2-7 6-11 12-11s10 4 12 11" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
    num: '<path d="M46 34h28a6 6 0 0 1 6 6v48a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z" fill="#fff"' + sw() + '/><path d="M49 52h14M49 64h22M49 76h10"' + sw() + '/><text x="76" y="46" font-size="14" font-weight="800" fill="' + INK + '" font-family="sans-serif">7</text>',
    paw: '<g fill="#fff"' + sw() + '><ellipse cx="60" cy="73" rx="17" ry="14"/><circle cx="41" cy="51" r="7"/><circle cx="55" cy="43" r="7.5"/><circle cx="70" cy="43" r="7.5"/><circle cx="83" cy="53" r="7"/></g>',
    robot: '<path d="M60 44V31"' + sw() + '/><circle cx="60" cy="27" r="5" fill="#fff"' + sw() + '/><rect x="30" y="44" width="60" height="44" rx="13" fill="#fff"' + sw() + '/><circle cx="47" cy="63" r="4" fill="' + INK + '"/><circle cx="73" cy="63" r="4" fill="' + INK + '"/><path d="M50 76c6 4 14 4 20 0"' + sw() + '/><path d="M30 56h-6M90 56h6"' + sw() + '/>',
    wallet: '<path d="M40 42c0-7 5-11 12-11h14c7 0 12 4 12 11"' + sw() + '/><rect x="26" y="42" width="68" height="46" rx="11" fill="#fff"' + sw() + '/><path d="M26 54h68"' + sw() + '/><rect x="64" y="60" width="32" height="20" rx="7" fill="#fff"' + sw() + '/><circle cx="79" cy="70" r="3.6" fill="' + INK + '"/>',
    chat: '<path d="M26 40c0-7 5-12 12-12h34c7 0 12 5 12 12v20c0 7-5 12-12 12H50l-14 10V72c-6-1-10-6-10-12z" fill="#fff"' + sw() + '/><path d="M44 46h26M44 56h16" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="86" cy="78" r="12" fill="#fff"' + sw() + '/><circle cx="82" cy="78" r="2" fill="' + INK + '"/><circle cx="90" cy="78" r="2" fill="' + INK + '"/>',
    battery: '<rect x="26" y="42" width="58" height="36" rx="10" fill="#fff"' + sw() + '/><path d="M90 54v12"' + sw() + '/><rect x="34" y="50" width="18" height="20" rx="4" fill="#E9A23B"/><path d="M64 49l-8 12h7l-3 10 10-14h-7z" fill="#fff" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>',
    hourglass: '<path d="M38 28h44M38 92h44"' + sw() + '/><path d="M44 31c0 14 12 19 16 25 4-6 16-11 16-25z" fill="#fff"' + sw() + '/><path d="M44 89c0-14 12-19 16-25 4 6 16 11 16 25z" fill="#fff"' + sw() + '/><path d="M53 82c4-4 10-4 14 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>'
  };

  function thumb(key) {
    var artKey = key, pal = 'peach';
    var map = {
      coin: 'peach', heart: 'rose', leaf: 'mint', brief: 'sky', star: 'lemon', cal: 'peach', compass: 'sky',
      spark: 'lav', tag: 'lemon', tarot: 'lav', moon: 'sky', zodiac: 'sky', hand: 'peach', handHeart: 'rose',
      camera: 'mint', face: 'peach', ball: 'lav', rune: 'lav', coin3: 'lemon', aura: 'mint', brain: 'sky',
      ring: 'rose', friends: 'mint', num: 'lemon', paw: 'peach',
      robot: 'sky', wallet: 'mint', chat: 'peach', battery: 'lemon', hourglass: 'lav'
    };
    pal = map[artKey] || 'peach';
    if (!ART[artKey]) artKey = 'star';
    var p = PAL[pal];
    var id = 'dbg-' + pal;
    return '<svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/></linearGradient></defs>' +
      '<rect width="120" height="120" fill="url(#' + id + ')"/>' +
      '<circle cx="22" cy="96" r="26" fill="#fff" opacity=".35"/>' +
      '<circle cx="100" cy="24" r="20" fill="#fff" opacity=".28"/>' +
      ART[artKey] + '</svg>';
  }

  /* ====================== 카드 목록 ====================== */
  var TABS = {
    saju: { label: '사주', title: '오늘의 운세', sub: '보고 싶은 카드를 누르면 바로 보여드려요.', chips: ['전체', '오늘', '재물운', '애정운', '건강운', '직업운', '성향'] },
    ask: { label: '한 줄 질문', title: '매일 한 줄 질문', sub: '하루에 하나, 나에게 던지는 질문. 고르고 적으면 내 마음의 결이 보여요.', chips: [] },
    tarot: { label: '타로', title: '타로', sub: '마음속 질문을 정하고 카드를 뽑아 보세요.', chips: ['전체', '오늘', '연애', '고민'] },
    daily: { label: '별자리', title: '별자리·띠', sub: '오늘·이번 주·이번 달, 별자리로 하루를 정리해요.', chips: ['전체', '오늘', '이번 주', '이번 달', '올해', '궁합', '돈', '띠', '성격'] },
    compat: { label: '궁합', title: '궁합', sub: '보고 싶은 궁합을 누르면 두 사람 케미가 바로 떠요.', chips: ['전체', '연애', '돈', '일', '친구', '가족', '반전'] },
    physio: { label: '손금·관상', title: '손금·관상', sub: '사진 한 장, 또는 그림으로 골라서 봐요.', chips: ['전체', '손금', '관상'] },
    world: { label: '세계 점술', title: '세계 점술', sub: '룬·수정구·주역·수비학, 다른 결의 지혜.', chips: ['전체', '룬', '수정구', '주역', '수비학', '오라'] },
    aime: { label: 'AI 성향', title: 'AI 성향', sub: '카드를 고르면 5문항으로 내 성향을 풀어 드려요.', chips: ['전체', '오늘', '기분', '성향', '돈', '연애', '멘탈', '강점'] },
    fun: { label: '꿈·행운', title: '꿈·행운', sub: '꿈 해몽부터 오늘의 행운 카드까지, 매일 새로 채워집니다.', chips: ['전체', '꿈', '행운'] },
    psyche: { label: '심리 테스트', title: '심리·도파민 테스트', sub: '1분이면 내 본캐가 보여요. 카드를 눌러 바로 시작해 보세요.', chips: [] }
  };

  var CARDS = {
    ask: [
      { id: 'ask-today', ask: 'today', title: '오늘의 한 줄 질문', tags: [], desc: '하루에 하나, 나에게 던지는 질문' },
      { id: 'ask-pattern', ask: 'pattern', title: '내 마음 패턴', tags: [], desc: '최근 고른 결과 메모 키워드 요약' },
      { id: 'ask-history', ask: 'history', title: '지난 질문과 답', tags: [], desc: '날짜별 기록 되돌아보기' },
      { id: 'ask-browse', ask: 'browse', title: '질문 둘러보기', tags: [], desc: '64개 질문을 주제별로' }
    ],
    saju: [
      { id: 'todaySaju', title: '오늘의 사주 총운', tags: ['오늘'], thumb: 'cal', desc: '오늘의 일진 · 내 사주 맞춤 하루 흐름' },
      { id: 'todayMoney', title: '오늘의 재물·지출운', tags: ['오늘', '재물운'], thumb: 'coin3', desc: '오늘 돈이 들어오는 타이밍과 아낄 곳' },
      { id: 'todayLove', title: '오늘의 인연·대인운', tags: ['오늘', '애정운'], thumb: 'ring', desc: '오늘 말 걸면 좋은 사람 · 대화 톤' },
      { id: 'money', title: function () { return curMonth() + '월 재물운'; }, tags: ['재물운', '이번 달'], thumb: 'coin', desc: '이번 달 돈이 들어오는 길과 새는 곳' },
      { id: 'love', title: function () { return curMonth() + '월 애정운'; }, tags: ['애정운', '이번 달'], thumb: 'heart', desc: '이번 달 마음의 흐름과 잘 맞는 사람' },
      { id: 'health', title: function () { return curMonth() + '월 건강운'; }, tags: ['건강운', '이번 달'], thumb: 'leaf', desc: '먼저 챙겨야 할 몸의 신호' },
      { id: 'work', title: function () { return curMonth() + '월 직업·일운'; }, tags: ['직업운', '이번 달'], thumb: 'brief', desc: '이번 달 일이 풀리는 방식' },
      { id: 'overview', title: '내 사주 총평', tags: ['성향', '총평'], thumb: 'star', desc: '타고난 성향·일·관계를 한 번에' },
      { id: 'year', title: '2027년 흐름', tags: ['신년운', '월별'], thumb: 'compass', desc: '정미년 · 상반기·하반기와 좋은 달' },
      { id: 'daewun', title: '대운 — 인생 10년 흐름', tags: ['성향', '대운'], thumb: 'compass', desc: '지금 내가 서 있는 10년과 다음 환절기' },
      { id: 'shinsal', title: '숨은 재능 찾기', tags: ['성향', '재능'], thumb: 'spark', desc: '내 안에 이미 있는 무기' },
      { id: 'naming', title: '내 이름·별명 추천', tags: ['성향', '작명'], thumb: 'tag', desc: '부르기 좋은 이름 제안' }
    ],
    tarot: [
      { id: 'today1', title: '오늘의 한 장', tags: ['오늘', '타로'], thumb: 'tarot', desc: '카드 한 장으로 보는 오늘', engine: 'tarot', preset: function () { presetTarot('daily', 1); } },
      { id: 'love3', title: '연애·재회 3장', tags: ['연애', '타로'], thumb: 'heart', desc: '첫 만남 · 지금 · 앞으로', engine: 'tarot', preset: function () { presetTarot('love', 3); } },
      { id: 'decide3', title: '선택의 기로 3장', tags: ['고민', '타로'], thumb: 'compass', desc: '지금 상황 · 조언 · 결과', engine: 'tarot', preset: function () { presetTarot('decide', 3); } }
    ],
    daily: [
      { id: 'signToday', title: '오늘의 별자리 총운', tags: ['오늘'], thumb: 'star', desc: '지수 · 시간대별 기운 · 행운 포인트', theme: 'daily' },
      { id: 'signTodayLove', title: '오늘의 별자리 애정·인간관계', tags: ['오늘', '궁합'], thumb: 'ring', desc: '오늘 케미 좋은 별자리 · 연락 흐름', theme: 'daily' },
      { id: 'signTodayMoney', title: '오늘의 별자리 재물·일운', tags: ['오늘', '돈'], thumb: 'coin3', desc: '돈이 움직이는 타이밍 · 지갑 단속', theme: 'daily' },
      { id: 'signWeek', title: '이번 주 별자리 운세', tags: ['이번 주'], thumb: 'cal', desc: '베스트 데이 · 요일별 기운', theme: 'daily' },
      { id: 'signMonth', title: '이번 달 별자리 운세', tags: ['이번 달'], thumb: 'moon', desc: '상순·중순·하순 흐름 · 좋은 날', theme: 'daily' },
      { id: 'yearRank', title: '올해 제일 잘 풀리는 별자리 TOP', tags: ['올해'], thumb: 'cal', desc: '내 별자리 순위까지 한눈에', theme: 'daily' },
      { id: 'match', title: '나랑 찰떡 vs 삐걱거리는 별자리', tags: ['궁합'], thumb: 'ring', desc: '잘 맞는 별자리 Top 3 공개', theme: 'daily' },
      { id: 'sMoney', title: '별자리로 보는 내 돈 새는 구멍', tags: ['돈'], thumb: 'coin', desc: '이번 달 소비 주의점까지', theme: 'daily' },
      { id: 'style', title: '별자리 성격·일 스타일', tags: ['성격'], thumb: 'moon', desc: '숨은 매력과 일할 때 빛나는 순간', theme: 'daily' },
      { id: 'zodiacYear', title: '내 띠로 보는 올해 대박 타이밍', tags: ['띠'], thumb: 'paw', desc: '돈이 들어오는 달은 언제?', theme: 'daily' }
    ],
    compat: [
      { id: 'love', title: '눈만 마주쳐도 통하는 설렘 궁합', tags: ['연애'], thumb: 'heart', desc: '우리, 연애하면 몇 점일까?', theme: 'compat' },
      { id: 'money', title: '같이 손잡으면 돈 모이는 부자 궁합', tags: ['돈'], thumb: 'coin', desc: '동업·사업 파트너 재물 케미', theme: 'compat' },
      { id: 'work', title: '일할 때 대박 나는 환상의 파트너', tags: ['일'], thumb: 'brief', desc: '직장 동료·상사와의 일 호흡', theme: 'compat' },
      { id: 'friend', title: '평생 안 끊어지는 찐친 케미', tags: ['친구'], thumb: 'friends', desc: '이 사람과 친구로 오래 갈 수 있을까?', theme: 'compat' },
      { id: 'family', title: '말 한마디로 분위기 바뀌는 가족 궁합', tags: ['가족'], thumb: 'ring', desc: '부모·자식·형제, 대화법까지', theme: 'compat' },
      { id: 'reveal', title: '첫인상과 속마음, 온도차 몇 도?', tags: ['반전'], thumb: 'spark', desc: '겉궁합 vs 속궁합 반전 체크', theme: 'compat' }
    ],
    physio: [
      { id: 'moneyHand', title: '돈 잘 버는 손금', tags: ['손금', '재물'], thumb: 'hand', desc: '재물선 모양별 특징', layout: 'grid', kind: 'info', info: 'money' },
      { id: 'loveHand', title: '도화 있는 손금', tags: ['손금', '연애'], thumb: 'handHeart', desc: '감정선으로 보는 인연', layout: 'grid', kind: 'info', info: 'love' },
      { id: 'myHand', title: '내 손금 사진으로 보기', tags: ['손금', '사진'], thumb: 'camera', desc: '사진 한 장이면 충분해요', layout: 'grid', engine: 'physio', preset: function () { presetPhysio('hand', 'photo'); } },
      { id: 'myFace', title: '관상·귀상·발 모양', tags: ['관상', '사진'], thumb: 'face', desc: '얼굴·귀·발까지 한 번에', layout: 'grid', engine: 'physio', preset: function () { presetPhysio('face', 'photo'); } }
    ],
    world: [
      { id: 'rune', title: '룬 한 알', tags: ['룬', '오늘'], thumb: 'rune', desc: '돌 하나로 보는 오늘의 태도', engine: 'world', scrollTo: '#worldRune' },
      { id: 'crystal', title: '수정구 예·아니오', tags: ['수정구', '질문'], thumb: 'ball', desc: '궁금한 것 하나만 물어보세요', engine: 'world', scrollTo: '#worldCrystal' },
      { id: 'iching', title: '주역 동전점', tags: ['주역', '결정'], thumb: 'coin3', desc: '동전 여섯 번으로 보는 방향', engine: 'world', scrollTo: '#worldIching' },
      { id: 'aura', title: '오늘의 오라 색', tags: ['오라', '오늘'], thumb: 'aura', desc: '오늘 나를 감싸는 기운', engine: 'world', scrollTo: '#worldAura' }
    ],
    aime: [
      { id: 'type', title: '3분 컷! 내 본성 팩폭 테스트', tags: ['성향'], thumb: 'brain', desc: '10문항이면 내 타입 바로 나옴', theme: 'aime' },
      { id: 'aMoney', title: '내가 돈 버는 진짜 스타일은?', tags: ['돈'], thumb: 'coin', desc: '5문항이면 내 돈 타입 나옴', theme: 'aime' },
      { id: 'aLove', title: '연애할 때 자꾸 꼬이는 진짜 이유', tags: ['연애'], thumb: 'heart', desc: '5문항이면 꼬이는 이유가 보여요', theme: 'aime' },
      { id: 'aMental', title: '지금 내 멘탈 배터리 몇 %?', tags: ['멘탈'], thumb: 'leaf', desc: '5문항이면 오늘 배터리 확인', theme: 'aime' },
      { id: 'aPower', title: '남들이 부러워하는 내 숨은 무기 3가지', tags: ['강점'], thumb: 'spark', desc: '5문항이면 내 무기 3가지', theme: 'aime' }
    ],
    psyche: []
  };

  /* 내부 모듈(fun.js · psyche.js)이 함께 쓰는 화면 도우미 */
  var lightAPI = {
    hero: themeHero, blocks: blocksHtml, esc: esc,
    birthFormHtml: birthFormHtml, bindBirthForm: bindBirthForm,
    toast: toast, loadJSON: loadJSON, saveJSON: saveJSON,
    birth: function () { return state.birth; }, signByKey: signByKey,
    openCardById: function (id) { return openCardById(id); },
    closeSheet: closeSheet,
    saju: function () { try { return getR(); } catch (e) { return null; } }
  };

  /* 매일 찾아오는 볼거리 카드(fun.js)를 카드 목록에 합칩니다. */
  if (window.DanbiFun) {
    try {
      window.DanbiFun.setAPI(lightAPI);
      var extraCards = window.DanbiFun.cards();
      Object.keys(extraCards).forEach(function (k) {
        if (!CARDS[k]) CARDS[k] = [];
        CARDS[k] = CARDS[k].concat(extraCards[k]);
      });
    } catch (e) { }
  }

  /* 심리·도파민 테스트 5종(psyche.js)을 '심리 테스트' 탭에 합칩니다. */
  if (window.DanbiPsyche) {
    try {
      window.DanbiPsyche.setAPI(lightAPI);
      var psycheCards = window.DanbiPsyche.cards();
      Object.keys(psycheCards).forEach(function (k) {
        if (!CARDS[k]) CARDS[k] = [];
        CARDS[k] = CARDS[k].concat(psycheCards[k]);
      });
    } catch (e) { }
  }

  function titleOf(card) { return typeof card.title === 'function' ? card.title() : card.title; }

  function renderList() {
    var tab = TABS[state.cat];
    if (state.cat === 'ask' && window.DanbiAsk) {
      var abox = $('#cardList');
      window.DanbiAsk.renderHome(abox);
      var am = window.DanbiAsk.homeMeta();
      $('#homeTitle').textContent = am.title;
      $('#homeSub').textContent = am.sub;
      var abl = $('#birthLine'); if (abl) abl.hidden = true;
      var alf = document.querySelector('.list-foot'); if (alf) alf.hidden = true;
      return;
    }
    var list = (CARDS[state.cat] || []).filter(function (c) {
      return state.chip === '전체' || (c.tags || []).indexOf(state.chip) >= 0;
    });
    var box = $('#cardList');
    box.className = (state.cat === 'physio' || state.cat === 'psyche') ? 'grid2' : 'list';
    box.innerHTML = '';
    list.forEach(function (card) {
      var b = document.createElement('button');
      b.type = 'button';
      if (card.layout === 'grid') {
        b.className = 'grid-card';
        b.innerHTML = '<span class="grid-thumb">' + thumb(card.thumb) + '</span>' +
          '<span class="grid-title">' + esc(titleOf(card)) + '</span>' +
          (card.desc ? '<span class="grid-desc">' + esc(card.desc) + '</span>' : '');
      } else {
        b.className = 'row-card';
        b.innerHTML = '<span class="row-text"><span class="row-title">' + esc(titleOf(card)) + '</span>' +
          (card.desc ? '<span class="row-desc">' + esc(card.desc) + '</span>' : '') +
          '<span class="row-tags">' + (card.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span></span>' +
          '<span class="row-thumb">' + thumb(card.thumb) + '</span>';
      }
      b.addEventListener('click', function () { openCard(card); });
      box.appendChild(b);
    });
    $('#homeTitle').textContent = tab.title;
    $('#homeSub').textContent = state.cat === 'saju' ? homeTodayLine() : tab.sub;
    var bl = $('#birthLine');
    if (bl) bl.hidden = !state.birth || ['saju', 'daily', 'compat'].indexOf(state.cat) < 0;
    var lf = document.querySelector('.list-foot'); if (lf) lf.hidden = false;
  }

  function renderChips() {
    var tab = TABS[state.cat];
    var box = $('#filterChips');
    if (tab.chips.length <= 1) { box.innerHTML = ''; box.style.display = 'none'; return; }
    box.style.display = '';
    box.innerHTML = tab.chips.map(function (c) {
      return '<button class="chip" type="button" data-chip="' + esc(c) + '" aria-pressed="' + (state.chip === c ? 'true' : 'false') + '">' + esc(c) + '</button>';
    }).join('');
    $$('.chip', box).forEach(function (b) {
      b.addEventListener('click', function () {
        state.chip = b.getAttribute('data-chip');
        renderChips(); renderList();
      });
    });
  }

  function selectTab(cat, silent) {
    if (!CARDS[cat]) cat = 'saju';
    state.cat = cat; state.chip = '전체';
    $$('.cat-tab').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-cat') === cat ? 'true' : 'false'); });
    renderChips(); renderList();
    if (!silent && history.replaceState) history.replaceState(null, '', '#' + cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function paintBirthLine() {
    var b = state.birth, el = $('#birthLine');
    if (!b) { el.hidden = true; return; }
    el.hidden = ['saju', 'daily', 'compat'].indexOf(state.cat) < 0;
    $('#birthLineText').innerHTML = '내 생년월일 <b>' + b.y + '.' + b.m + '.' + b.d + '</b> · ' + (b.gender === 'm' ? '남성' : '여성');
  }

  /* ====================== 상세 시트 ====================== */
  function restore() {
    if (state.mounted) {
      $('#engines').appendChild(state.mounted);
      state.mounted = null;
    }
    var res = $('#sajuResult');
    if (res && res.parentNode && res.parentNode.id !== 'panel-saju') {
      $('#panel-saju').appendChild(res);
      res.hidden = true;
    }
    var nam = $('#sheetBody .nameMountBox');
    if (nam) nam.innerHTML = '';
  }

  function closeSheet() {
    var root = $('#sheetRoot');
    root.hidden = true;
    document.body.classList.remove('sheet-lock');
    restore();
    state.card = null;
    if (state.cat === 'ask' && window.DanbiAsk) renderList();
  }

  function openSheetShell(crumb) {
    var root = $('#sheetRoot');
    root.hidden = false;
    document.body.classList.add('sheet-lock');
    $('#sheetTitle').textContent = crumb;
    var body = $('#sheetBody');
    body.innerHTML = '';
    body.scrollTop = 0;
    var main = document.createElement('div');
    main.id = 'detailMain';
    body.appendChild(main);
    return main;
  }

  function openCard(card) {
    restore();
    state.card = card;
    track('card_open', { id: card.id, cat: state.cat });
    var main = openSheetShell(TABS[state.cat].label);
    if (card.ask && window.DanbiAsk) { window.DanbiAsk.renderInto(main, card.ask, { qid: card.qid }); return; }
    main.insertAdjacentHTML('beforeend',
      '<div class="detail-head"><span class="detail-thumb">' + thumb(card.thumb) + '</span>' +
      '<div><h2 class="detail-title">' + esc(titleOf(card)) + '</h2>' +
      '<div class="detail-tags">' + (card.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div></div>');

    if (card.paint) {
      try { card.paint(main); }
      catch (e) {
        main.insertAdjacentHTML('beforeend', '<p class="note" style="margin-top:12px">' + esc('잠시만요, 다시 열어 볼게요. 화면을 새로 고침하고 한 번 더 눌러 주세요.') + '</p>');
      }
      return;
    }
    if (card.theme) { renderThemeCard(card, main); return; }
    if (card.engine) { mountEngine(card, main); return; }
    var box = document.createElement('div');
    main.appendChild(box);
    if (card.kind === 'info') renderInfo(card, box); else renderQuick(card, box);
  }

  /* 카드 id 로 바로 열기 — 다른 테스트 이어하기·사주 메뉴로 건너갈 때 씁니다. */
  function openCardById(id) {
    for (var cat in CARDS) {
      if (!CARDS.hasOwnProperty(cat)) continue;
      var arr = CARDS[cat] || [];
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].id === id) {
          if (state.cat !== cat) {
            state.cat = cat; state.chip = '전체';
            $$('.cat-tab').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-cat') === cat ? 'true' : 'false'); });
            renderChips(); renderList();
          }
          openCard(arr[i]);
          return true;
        }
      }
    }
    return false;
  }

  /* ---------- 생년월일 입력 ---------- */
  function birthFormHtml() {
    var b = state.birth || {};
    var y = '', m = '', d = '', h = '', i;
    for (i = 1935; i <= 2020; i++) y += '<option value="' + i + '"' + (b.y === i ? ' selected' : '') + '>' + i + '년</option>';
    for (i = 1; i <= 12; i++) m += '<option value="' + i + '"' + (b.m === i ? ' selected' : '') + '>' + i + '월</option>';
    for (i = 1; i <= 31; i++) d += '<option value="' + i + '"' + (b.d === i ? ' selected' : '') + '>' + i + '일</option>';
    h = '<option value="-1">시간 모름</option>';
    for (i = 0; i < 12; i++) h += '<option value="' + i + '"' + (b.hour === i ? ' selected' : '') + '>' + SC.ZHI_KO[i] + '시 (' + SC.HOUR_RANGE[i] + ')</option>';
    return '<form class="bform" id="bdForm" autocomplete="off">' +
      '<p class="acc-lead">생년월일만 넣으면 바로 보여드려요. 한 번 넣으면 다음부터는 묻지 않아요.</p>' +
      '<div class="brow"><select name="y" aria-label="태어난 해">' + y + '</select>' +
      '<select name="m" aria-label="태어난 달">' + m + '</select>' +
      '<select name="d" aria-label="태어난 날">' + d + '</select></div>' +
      '<div class="seg wide mt14" id="bdGender">' +
      '<button type="button" data-g="f" aria-pressed="' + (b.gender !== 'm' ? 'true' : 'false') + '">여성</button>' +
      '<button type="button" data-g="m" aria-pressed="' + (b.gender === 'm' ? 'true' : 'false') + '">남성</button></div>' +
      '<div class="form-foot"><button class="btn btn-primary" type="submit">결과 보기</button></div>' +
      '<details class="acc" style="margin-top:16px"><summary>태어난 시간·음력까지 넣을까요?</summary><div class="acc-body">' +
      '<div class="field"><span class="label">태어난 시간</span><select name="hour">' + h + '</select></div>' +
      '<div class="field" style="margin-top:12px"><span class="label">달력</span><div class="seg wide" id="bdCal">' +
      '<button type="button" data-cal="solar" aria-pressed="' + (b.cal !== 'lunar' ? 'true' : 'false') + '">양력</button>' +
      '<button type="button" data-cal="lunar" aria-pressed="' + (b.cal === 'lunar' ? 'true' : 'false') + '">음력</button></div></div>' +
      '</div></details></form>';
  }

  function bindBirthForm(onDone) {
    var f = $('#bdForm'); if (!f) return;
    var g = (state.birth && state.birth.gender === 'm') ? 'm' : 'f';
    var cal = (state.birth && state.birth.cal) || 'solar';
    $$('#bdGender button', f).forEach(function (b) {
      b.addEventListener('click', function () {
        g = b.getAttribute('data-g');
        $$('#bdGender button', f).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    $$('#bdCal button', f).forEach(function (b) {
      b.addEventListener('click', function () {
        cal = b.getAttribute('data-cal');
        $$('#bdCal button', f).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = function (n) { var el = f.querySelector('[name="' + n + '"]'); return el ? el.value : ''; };
      var b = { y: +val('y'), m: +val('m'), d: +val('d'), hour: +val('hour'), gender: g, cal: cal };
      var r;
      try { r = SC.compute({ cal: cal, y: b.y, m: b.m, d: b.d, leap: false, hour: b.hour, gender: b.gender, name: '' }); } catch (err) { r = null; }
      if (!r || !r.ok) { toast((r && r.error) || '날짜를 다시 확인해 주세요.'); return; }
      saveBirth(b);
      state.birth = b; state.r = r;
      paintBirthLine();
      if (onDone) onDone(); else closeSheet();
    });
  }

  /* ---------- 사주 카드 결과 ---------- */
  function clearDetail(main) {
    while (main.firstChild) main.removeChild(main.firstChild);
  }

  function renderQuick(card, main) {
    clearDetail(main);
    var r = getR();
    if (!r) {
      main.insertAdjacentHTML('beforeend', '<div class="acc" style="border:none;padding:0">' + birthFormHtml() + '</div>');
      bindBirthForm(function () { renderQuick(card, main); });
      return;
    }
    var q = quickFor(card, r);
    var html = '<div class="res-hero">' +
      '<div class="res-kicker">' + esc(q.kicker) + '</div>' +
      '<h2 class="res-h1">' + esc(q.h1) + '</h2>' +
      (q.score != null ? '<div class="res-score"><b>' + q.score + '<em>점</em></b><span>' + esc(q.scoreLabel || '') + '</span></div>' : '') +
      (q.stars ? '<div class="res-stars">' + stars(q.stars) + '</div>' : '') +
      (q.meters ? metersHtml(q.meters) : '') +
      elBarHtml(r) +
      (q.chips && q.chips.length ? '<div class="res-chips">' + q.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' : '') +
      '</div>';
    html += blocksHtml(q.blocks);
    if (q.table) html += q.table;
    if (q.warm) html += '<div class="warm">' + q.warm + '</div>';
    if (q.note) html += '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>';
    html += '<details class="acc"><summary>내 생년월일 바꾸기</summary><div class="acc-body" id="bdSlot"></div></details>';
    html += '<details class="acc"><summary>사주 8글자·자세히 보기</summary><div class="acc-body" id="deepSlot"></div></details>';
    html += '<div style="margin-top:16px"><button class="btn btn-ghost btn-sm" type="button" id="fullReportBtn">사주 전체 리포트 펼치기</button></div>';
    main.insertAdjacentHTML('beforeend', html);

    var slot = $('#bdSlot');
    if (slot) { slot.innerHTML = birthFormHtml(); bindBirthForm(function () { renderQuick(card, main); }); }
    var deep = $('#deepSlot');
    if (deep) deep.innerHTML = deepHtml(card, r);
    var fb = $('#fullReportBtn');
    if (fb) {
      var opened = false;
      fb.addEventListener('click', function () {
        if (opened) { hideFullReport(); opened = false; fb.textContent = '사주 전체 리포트 펼치기'; }
        else { showFullReport(main); opened = true; fb.textContent = '사주 전체 리포트 접기'; }
      });
    }
    var nm = $('#nameMountLive');
    if (nm) { try { IX.mountNaming(nm, r); } catch (e) { } }
  }

  function elBarHtml(r) {
    var bar = r.elements.map(function (e) {
      return '<i style="width:' + Math.round(e.pct) + '%;background:' + (ELC[e.key] || '#ccc') + '"></i>';
    }).join('');
    var leg = r.elements.map(function (e) {
      return '<span><i style="background:' + (ELC[e.key] || '#ccc') + '"></i>' + ELW[e.key] + ' <b>' + Math.round(e.pct) + '%</b></span>';
    }).join('');
    return '<div class="el-bar" role="img" aria-label="오행 비율">' + bar + '</div><div class="el-legend">' + leg + '</div>';
  }

  function blocksHtml(blocks) {
    if (!blocks || !blocks.length) return '';
    return '<div class="blocks">' + blocks.map(function (b) {
      return '<div class="blk"><div class="blk-ic">' + (b.i || '·') + '</div><div class="blk-tx">' +
        '<p class="blk-t">' + esc(b.t) + '</p><p class="blk-p">' + b.p + '</p></div></div>';
    }).join('') + '</div>';
  }

  function secHtml(o) {
    if (!o) return '';
    return '<section class="sec"><div class="sec-head"><span class="num">' + (o.num || '') + '</span><h3>' + o.title + '</h3>' +
      (o.tagline ? '<span class="tagline">' + o.tagline + '</span>' : '') + '</div>' + o.body + '</section>';
  }

  function pillarsHtml(r) {
    return '<div class="pillars">' + r.pillars.map(function (p) {
      if (p.gan === null || p.gan === undefined) {
        return '<div class="pillar" data-unknown="1"><div class="p-label">' + p.label + '</div><div class="p-god">—</div>' +
          '<div class="gz" style="opacity:.45">?</div><div class="note" style="font-size:12px;margin-top:6px">시간 모름</div></div>';
      }
      return '<div class="pillar"><div class="p-label">' + p.label + '</div>' +
        '<div class="p-god">' + (p.ganGod || (p.key === 'day' ? '나' : '')) + '</div>' +
        '<div class="gz-pair"><span class="gz el-' + SC.EL[p.ganEl] + '">' + p.ganHan + '<small>' + p.ganKo + '</small></span>' +
        (p.zhi === null || p.zhi === undefined ? '' : '<span class="gz el-' + SC.EL[p.zhiEl] + '">' + p.zhiHan + '<small>' + p.zhiKo + '</small></span>') +
        '</div><div class="note" style="font-size:12px;margin-top:6px">' + (p.zhiGod || '') + '</div></div>';
    }).join('') + '</div>';
  }

  function deepHtml(card, r) {
    var html = '';
    /* 오늘 카드는 아래 '자세히 보기'에서도 같은 원국 풀이(재물·배우자·원국)를 이어 볼 수 있게 연결합니다. */
    var deepId = card.id === 'todaySaju' ? 'overview' : card.id === 'todayMoney' ? 'money' : card.id === 'todayLove' ? 'love' : card.id;
    try {
      switch (deepId) {
        case 'money': html = secHtml(IX.secWealth(r)); break;
        case 'love': html = secHtml(LF.secSpouse(r)); break;
        case 'health': html = secHtml(IX.secHealth(r, IX.shinsal(r))); break;
        case 'work': html = secHtml(LF.secCareer(r)); break;
        case 'overview':
          html = '<section class="sec"><div class="sec-head"><span class="num">원국</span><h3>내 사주 8글자</h3></div>' +
            '<p class="note" style="margin-bottom:10px">' + r.solar.y + '.' + r.solar.m + '.' + r.solar.d + ' · ' + (r.input.hour >= 0 ? SC.ZHI_KO[r.input.hour] + '시' : '시간 모름') + '</p>' +
            pillarsHtml(r) +
            '<div class="badges mt14"><span class="badge">' + r.jieqiLabel + '</span><span class="badge">' + r.strength.label + '</span>' +
            '<span class="badge">일주 ' + r.iljuKey + '</span>' + (r.johu ? '<span class="badge">' + r.season.ko + ' 태생</span>' : '') + '</div>' +
            '<div class="prose mt14"><p>' + r.dayMaster.nature + '</p><p><b>강점</b> ' + r.dayMaster.strength + '</p><p><b>보완</b> ' + r.dayMaster.weak + '</p></div></section>';
          html += secHtml(IX.secShinsal(r));
          break;
        case 'year': html = secHtml(IX.secYear(r)); break;
        case 'shinsal': html = secHtml(IX.secShinsal(r)); break;
        case 'sign':
          html = '<section class="sec"><div class="sec-head"><span class="num">별자리</span><h3>' + r.sign.symbol + ' ' + r.sign.name + '</h3></div>' +
            '<div class="prose"><p>' + r.sign.text + '</p><p class="note">수호행성 ' + r.sign.planet + ' · 탄생석 ' + r.sign.stone + '</p></div></section>';
          break;
        case 'naming':
          html = '<p class="note" style="margin:0 0 12px">내게 필요한 기운으로 지은 이름이에요. 직접 눌러 더 볼 수 있어요.</p><div id="nameMountLive"></div>';
          break;
        default: html = '';
      }
    } catch (e) { html = '<p class="note">자세한 풀이를 불러오지 못했어요.</p>'; }
    return html || '<p class="note">자세한 풀이가 준비되지 않았어요.</p>';
  }

  /* ---------- 사주 전체 리포트 ---------- */
  function showFullReport(main) {
    var b = state.birth; if (!b) { toast('생년월일을 먼저 넣어 주세요.'); return; }
    var form = $('#sajuForm');
    try {
      $('#birthYear').value = b.y;
      $('#birthMonth').value = b.m;
      $('#birthMonth').dispatchEvent(new Event('change'));
      $('#birthDay').value = b.d;
      $('#birthHour').value = (b.hour == null ? -1 : b.hour);
      var lc = $('#leap'); if (lc) lc.checked = false;
      var g = $('#genderSeg button[data-g="' + (b.gender || 'f') + '"]'); if (g) g.click();
      var c = $('#calSeg button[data-cal="' + (b.cal || 'solar') + '"]'); if (c) c.click();
      $('#birthDay').value = b.d;
      if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true }));
    } catch (e) { toast('리포트를 여는 데 문제가 생겼어요.'); }

    var res = $('#sajuResult');
    if (!res) return;
    var slot = document.createElement('div');
    slot.id = 'fullReportSlot';
    slot.style.marginTop = '16px';
    (main.parentNode || main).appendChild(slot);
    slot.appendChild(res);
    res.hidden = false;
    if (res.scrollIntoView) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function hideFullReport() {
    var res = $('#sajuResult');
    var slot = $('#fullReportSlot');
    if (res && res.parentNode === slot) {
      $('#panel-saju').appendChild(res);
      res.hidden = true;
    }
    if (slot) slot.parentNode.removeChild(slot);
  }

  /* ---------- 정보형 카드 (손금 특징) ---------- */
  function renderInfo(card, main) {
    clearDetail(main);
    var part = (PH.PARTS || []).filter(function (p) { return p.key === 'hand'; })[0];
    if (!part) { main.insertAdjacentHTML('beforeend', '<p class="note">손금 자료를 불러오지 못했어요.</p>'); return; }
    var key = card.info === 'love' ? 'heart' : 'money';
    var tr = part.traits.filter(function (t) { return t.key === key; })[0];
    if (!tr) return;
    var blocks = tr.options.slice(0, 3).map(function (o, i) {
      return { i: ['👀', '💰', '🎯'][i] || '·', t: o.label, p: clip(o.read, 96) };
    });
    var html = '<div class="res-hero"><div class="res-kicker">' + esc(tr.name) + ' · 읽는 법</div>' +
      '<h2 class="res-h1">' + (card.info === 'love' ? '사람을 끄는 손금은 따로 있어요' : '돈이 모이는 손금은 따로 있어요') + '</h2>' +
      '<div class="res-chips"><span>#' + (card.info === 'love' ? '연애운' : '재물운') + '</span><span>#손금</span><span>#' + esc(tr.name.split(' ')[0]) + '</span></div></div>';
    html += '<p class="acc-lead" style="margin-top:14px">' + esc(tr.hint) + '</p>';
    html += blocksHtml(blocks);
    html += '<div class="warm">내 손은 어떤지 궁금하면 <b>사진 한 장</b>만 올려 주세요. 서버로 보내지 않고 기기 안에서만 봐요.</div>';
    html += '<div style="margin-top:16px"><button class="btn btn-primary" type="button" id="infoCta">내 손금 보기</button></div>';
    main.insertAdjacentHTML('beforeend', html);
    var cta = $('#infoCta');
    if (cta) cta.addEventListener('click', function () {
      restore();
      var c = { id: 'myHand', title: '내 손금 보기', tags: ['손금'], thumb: 'camera', engine: 'physio', preset: function () { presetPhysio('hand', 'draw'); } };
      state.cat = 'physio'; openCard(c);
    });
  }

  /* ====================== 엔진 화면 열기 ====================== */
  function mountEngine(card, main) {
    var panel = $('#panel-' + card.engine);
    if (!panel) { main.insertAdjacentHTML('beforeend', '<p class="note">화면을 불러오지 못했어요.</p>'); return; }
    state.mounted = panel;
    main.appendChild(panel);
    try { if (card.preset) card.preset(); } catch (e) { }
    if (card.scrollTo) {
      setTimeout(function () {
        var t = $(card.scrollTo);
        if (t && t.scrollIntoView) t.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, 80);
    }
  }

  function presetTarot(theme, spread) {
    var t = $('#tarotTheme .chip[data-theme="' + theme + '"]'); if (t) t.click();
    var s = $('#tarotSpread button[data-spread="' + spread + '"]'); if (s) s.click();
  }
  function presetZodiac() {
    var mb = $('#dailyMode button[data-mode="zodiac"]'); if (mb) mb.click();
    var b = state.birth; if (!b) return;
    var zi = SC.mod(b.y - 4, 60) % 12;
    setTimeout(function () {
      var c = $('#dailyPicker .chip[data-key="' + SC.ZHI[zi] + '"]'); if (c) c.click();
    }, 30);
  }
  function presetSign() {
    var mb = $('#dailyMode button[data-mode="sign"]'); if (mb) mb.click();
    var b = state.birth; if (!b) return;
    var key = SC.sunSign(b.m, b.d);
    setTimeout(function () {
      var c = $('#dailyPicker .chip[data-key="' + key + '"]'); if (c) c.click();
    }, 30);
  }
  function presetCompat() {
    var b = state.birth; if (!b) return;
    var y = $('#c1y'), m = $('#c1m'), d = $('#c1d');
    if (!y) return;
    y.value = b.y; if (m) m.value = b.m; if (d) d.value = b.d;
    var g = $('#c1gender button[data-g="' + (b.gender || 'f') + '"]'); if (g) g.click();
    var n = $('#c1name'); if (n && !n.value) n.value = '나';
  }
  function presetPhysio(partKey, mode) {
    var head = $('#physioParts .part-head[data-part="' + partKey + '"]');
    if (head) {
      var card = head.parentNode;
      if (!card.classList.contains('open')) head.click();
      if (mode) { var b = $('#mode-' + partKey + ' button[data-mode="' + mode + '"]'); if (b) b.click(); }
      setTimeout(function () { if (card.scrollIntoView) card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80);
    }
  }
  function presetNumero() {
    var b = state.birth; if (!b) return;
    var y = $('#nmy'), m = $('#nmm'), d = $('#nmd');
    if (!y) return;
    y.value = b.y; m.value = b.m; d.value = b.d;
    setTimeout(function () { var btn = $('#numBtn'); if (btn) btn.click(); }, 30);
  }

  /* ====================== 주제별 세부 카드 (궁합 · 별자리 · AI 성향) ====================== */
  /* 카드를 누르면 그 주제에 맞는 결론 한 줄 + 점수/별점 + 포인트 3개를 바로 보여 줍니다.
     계산은 모두 브라우저 안에서만 하고, 저장한 값은 이 기기에만 남습니다. */
  var TR = window.Tarot || {};
  var CKEY = 'danbi.compat.v1', DKEY = 'danbi.daily.pick.v1', QKEY = 'danbi.aime.quick.v1';
  var NOW = new Date();
  var YEAR_AHEAD = (NOW.getMonth() + 1) >= 11 ? NOW.getFullYear() + 1 : NOW.getFullYear();

  function loadJSON(k) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function saveJSON(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { } }
  function dateStr() { var d = new Date(); return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function band3(s) { return s >= 86 ? 'high' : s >= 74 ? 'good' : s >= 60 ? 'mid' : 'low'; }
  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pickR(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
  function rngOf(seed) { return TR.rnd(TR.hash(seed)); }
  function monthsKo(list) { return list.map(function (m) { return m + '월'; }).join(' · '); }
  function clipSent(t, n) {
    var parts = String(t || '').split('. ');
    if (parts.length <= n) return parts.join('. ');
    return parts.slice(0, n).join('. ') + '.';
  }
  function dotSent(s) { s = String(s || '').trim(); return /[.!?。]$/.test(s) ? s : s + '.'; }
  function josaGwa(w) { var s = String(w || ''), c = s.charCodeAt(s.length - 1); var has = (c - 0xAC00) % 28 !== 0; return s + (has ? '과' : '와'); }
  function josaRo(w) { var s = String(w || ''), c = s.charCodeAt(s.length - 1), j = (c - 0xAC00) % 28; return s + (j && j !== 8 ? '으로' : '로'); }

  function metersHtml(list) {
    return '<div class="mx-list">' + list.map(function (m) {
      return '<div class="mx"><span class="mx-k">' + esc(m.k) + '</span>' +
        '<span class="mx-track"><i style="width:' + clampN(Math.round(m.v), 2, 100) + '%;background:' + (m.c || '#1F2937') + '"></i></span>' +
        '<b>' + Math.round(m.v) + '<em>점</em></b></div>';
    }).join('') + '</div>';
  }

  function themeHero(q) {
    return '<div class="res-hero"><div class="res-kicker">' + (q.kickerHtml || esc(q.kicker || '')) + '</div>' +
      '<h2 class="res-h1">' + (q.h1Html || esc(q.h1 || '')) + '</h2>' +
      (q.score != null ? '<div class="res-score">' + (q.scoreRaw || ('<b>' + q.score + '<em>점</em></b>')) + '<span>' + esc(q.scoreLabel || '') + '</span></div>' : '') +
      (q.stars ? '<div class="res-stars">' + stars(q.stars) + '</div>' : '') +
      (q.meters ? metersHtml(q.meters) : '') +
      (q.axis ? q.axis : '') +
      (q.chips && q.chips.length ? '<div class="res-chips">' + q.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' : '') +
      '</div>';
  }

  function renderThemeCard(card, main) {
    var box = document.createElement('div');
    main.appendChild(box);
    try {
      if (card.theme === 'compat') paintCompat(card, box);
      else if (card.theme === 'daily') paintDaily(card, box);
      else paintAime(card, box);
    } catch (e) {
      box.innerHTML = '<div class="res-hero"><h2 class="res-h1">잠시만요, 다시 열어 볼게요</h2>' +
        '<p class="note" style="margin-top:8px">화면을 새로 고침하고 한 번 더 눌러 주세요.</p></div>';
    }
  }

  /* ---------------- 궁합: 쉬운 말로 바꾸기 ---------------- */
  var PLAIN_REL = {
    same: { t: '닮아서 편한 사이', s: '생각하는 속도가 비슷해 금방 친해져요. 다만 둘 다 물러서지 않으면 답답해질 수 있어요.' },
    samhap: { t: '서로의 빈자리를 채워 주는 사이', s: '한 사람에게 없는 것을 다른 사람이 갖고 있어요. 같이 있으면 일이 자연스럽게 커져요.' },
    yukhap: { t: '눈만 마주쳐도 통하는 사이', s: '말을 길게 하지 않아도 마음이 먼저 가요. 처음부터 낯설지 않은 인연이에요.' },
    plain: { t: '잔잔하게 오래 가는 사이', s: '크게 부딪히지도, 확 끌리지도 않아요. 대신 오래 곁에 두기 좋은 담백한 사이예요.' },
    chung: { t: '부딪히면서 서로를 움직이는 사이', s: '취향과 속도가 달라 자주 부딪혀요. 그런데 그 다름이 서로를 앞으로 나아가게 해요.' },
    hyung: { t: '가까울수록 약점을 건드리는 사이', s: '편한 만큼 말이 세져요. 말투 하나만 부드러워져도 사이가 확 달라져요.' },
    wonjin: { t: '끌리다가 서운해지는 사이', s: '좋아서 가까워졌는데 자꾸 서운한 순간이 와요. 그 마음을 그날 안에 말하면 오히려 더 깊어져요.' },
    hae: { t: '작은 오해가 끼어드는 사이', s: '설명 없이 넘겨짚으면 오해가 쌓여요. 한 번 더 물어보는 습관이 이 사이를 지켜요.' },
    pa: { t: '작은 금이 가기 쉬운 사이', s: '큰 사건은 없는데 약속이 자꾸 어긋나요. 작은 약속을 지키는 게 이 사이의 접착제예요.' }
  };
  var PLAIN_EL = {
    same: { t: '결이 비슷한 사이', s: '비슷한 기질이라 통하는 게 빨라요. 같은 약점도 함께 갖고 있어서 빈 곳은 서로 의식적으로 메워야 해요.' },
    saeng: { t: '한쪽이 다른 쪽을 살려 주는 사이', s: '한 사람이 곁에 있으면 다른 사람이 편안해져요. 기운이 자연스럽게 흘러서 오래 곁에 두게 돼요.' },
    geuk: { t: '한쪽이 다른 쪽을 누르는 사이', s: '한 사람이 자꾸 주도하려는 힘이 있어요. 역할을 나누면 눌리는 느낌이 훨씬 줄어요.' },
    plain: { t: '서로 간섭하지 않는 사이', s: '담백하게 지내는 사이예요. 각자의 방식을 인정하면 편하고, 챙기는 말을 조금 보태면 더 가까워져요.' }
  };
  function plainRel(rel) { return PLAIN_REL[rel && rel.type] || PLAIN_REL.plain; }
  function plainEl(rel) { return PLAIN_EL[rel && rel.type] || PLAIN_EL.plain; }

  function compatState() {
    var o = loadJSON(CKEY) || {};
    var b = state.birth;
    if (b && !o.a) o.a = { y: b.y, m: b.m, d: b.d, g: b.gender || 'f', n: '나' };
    if (b && o.a && !o.a.n) o.a.n = '나';
    return o;
  }
  function personInput(p) { return { cal: 'solar', y: +p.y, m: +p.m, d: +p.d, hour: -1, gender: p.g || 'f', name: (p.n || '') }; }

  function numOpts(from, to, v, unit) {
    var s = '';
    for (var i = from; i <= to; i++) s += '<option value="' + i + '"' + (+v === i ? ' selected' : '') + '>' + i + unit + '</option>';
    return s;
  }
  function personBlock(pre, label, p) {
    p = p || {};
    return '<div class="cp-p"><div class="cp-ph"><b>' + esc(label) + '</b>' +
      '<input type="text" id="cp-' + pre + '-n" maxlength="10" placeholder="이름·별명 (선택)" value="' + esc(p.n || '') + '"></div>' +
      '<div class="date-row">' +
      '<select id="cp-' + pre + '-y" aria-label="' + esc(label) + ' 태어난 해">' + numOpts(1925, 2026, p.y || 1985, '년') + '</select>' +
      '<select id="cp-' + pre + '-m" aria-label="' + esc(label) + ' 태어난 달">' + numOpts(1, 12, p.m || 1, '월') + '</select>' +
      '<select id="cp-' + pre + '-d" aria-label="' + esc(label) + ' 태어난 날">' + numOpts(1, 31, p.d || 1, '일') + '</select>' +
      '</div>' +
      '<div class="seg wide" id="cp-' + pre + '-g">' +
      '<button type="button" data-g="f" aria-pressed="' + ((p.g || 'f') === 'f' ? 'true' : 'false') + '">여성</button>' +
      '<button type="button" data-g="m" aria-pressed="' + (p.g === 'm' ? 'true' : 'false') + '">남성</button></div></div>';
  }
  function compatFormHtml(st) {
    return '<div class="cp-form">' +
      personBlock('a', '① 나', st.a || {}) +
      personBlock('b', '② 상대', st.b || { y: 1985, m: 1, d: 1, g: 'm' }) +
      '<div class="form-foot"><button class="btn btn-primary" type="button" id="cpGo">💞 궁합 보기</button>' +
      '<span class="note">한 번 넣으면 저장돼서 다른 궁합 카드에서도 그대로 써요.</span></div></div>';
  }
  function readPerson(pre, g) {
    var q = function (x) { var el = $('#cp-' + pre + '-' + x); return el ? el.value : ''; };
    return { y: +q('y'), m: +q('m'), d: +q('d'), g: g, n: (q('n') || '').trim() };
  }
  function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
  function bindCompatForm(card, box) {
    var g = { a: 'f', b: 'm' };
    ['a', 'b'].forEach(function (pre) {
      var seg = $('#cp-' + pre + '-g');
      if (!seg) return;
      $$('button', seg).forEach(function (btn) {
        if (btn.getAttribute('aria-pressed') === 'true') g[pre] = btn.getAttribute('data-g');
        btn.addEventListener('click', function () {
          g[pre] = btn.getAttribute('data-g');
          $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
        });
      });
    });
    var go = $('#cpGo');
    if (!go) return;
    go.addEventListener('click', function () {
      var st = { a: readPerson('a', g.a), b: readPerson('b', g.b) };
      if (st.a.d > daysInMonth(st.a.y, st.a.m) || st.b.d > daysInMonth(st.b.y, st.b.m)) {
        toast('그 달에 없는 날짜예요. 생년월일을 다시 확인해 주세요.');
        return;
      }
      saveJSON(CKEY, st);
      toast('두 사람 정보를 저장했어요. 다른 궁합 카드에서도 그대로 써요.');
      paintCompat(card, box);
    });
  }

  /* ---------- 궁합: 오행 궁합 · 부딪히는 지점 · 공략 세 가지 ---------- */
  var COMPAT_TIPS = {
    chung: '약속 시간과 마감을 미리 정해 두면 부딪힘이 절반으로 줄어요',
    hyung: '지적 대신 “이건 좋았고, 이 부분만” 순서로 말해 보세요',
    wonjin: '서운한 마음은 그날 안에 한 문장으로 꺼내 두세요',
    hae: '구두로 한 약속은 문자로 한 줄 남기세요',
    pa: '작은 약속을 먼저 지키는 쪽이 관계를 지켜요',
    samhap: '같이 할 일을 하나 만들면 관계가 자연스럽게 깊어져요',
    yukhap: '먼저 연락하고 먼저 인사하는 쪽이 늘 유리해요',
    same: '서로 닮은 만큼 확인을 생략하지 마세요',
    plain: '한 달에 한 번은 두 사람만의 시간을 정해 두세요'
  };
  var EL_FILL_LINE = {
    '목': '나무 기운을 채우는 산책과 스트레칭을 하루 10분 더하세요.',
    '화': '불 기운을 채우는 햇빛 산책과 가벼운 유산소를 하루 10분 더하세요.',
    '토': '흙 기운을 채우는 맨발 걷기와 규칙적인 식사를 하루 한 번 더 챙기세요.',
    '금': '쇠 기운을 채우는 정리와 호흡 운동을 하루 10분 더하세요.',
    '수': '물 기운을 채우는 물 마시기와 충분한 잠을 하루 한 번 더 챙기세요.'
  };
  var COMPAT_EL_LINE = {
    saeng: '한쪽이 다른 쪽을 살려 주는 오행이라, 곁에 있으면 서로가 편안해집니다.',
    same: '같은 오행끼리 만나 통하는 게 빠르고 템포도 비슷합니다. 다만 같은 약점도 함께 와요.',
    geuk: '한쪽이 다른 쪽을 누르는 오행이라 주도권이 한쪽으로 쏠리기 쉽습니다. 역할을 나누면 훨씬 편해져요.',
    plain: '서로 간섭하지 않는 담백한 오행이라, 각자의 방식을 인정하면 오래갑니다.'
  };
  var COMPAT_EL_TIPS = {
    saeng: '한쪽이 다른 쪽을 살려 주는 사이예요. 힘들 때 혼자 견디지 말고 먼저 말하세요',
    same: '같은 기운끼리라 통하는 게 빠르지만 같은 약점도 함께 와요. 다른 눈 하나를 곁에 두세요',
    geuk: '한쪽이 다른 쪽을 누르는 구조라 주도권이 쏠리기 쉬워요. 큰 결정은 번갈아 맡아 보세요',
    plain: '서로 간섭하지 않는 담백한 관계예요. 각자의 방식을 인정하면 오래갑니다'
  };
  var COMPAT_TALK = {
    chung: '말의 속도가 정반대예요. 한 사람이 결론을 말하면 다른 사람이 이유를 붙이는 순서로 나누면 편해집니다.',
    hyung: '가까울수록 말투가 세져요. 짧게 말하고 한 박자 쉬는 습관이 관계를 지켜 줍니다.',
    wonjin: '끌리다가 서운해지는 대화가 반복돼요. 마음에 남는 말은 그날 안에 꺼내 두세요.',
    hae: '전하는 방식이 달라 오해가 생기기 쉬워요. 중요한 이야기는 글로 한 줄 남기세요.',
    pa: '작은 약속이 어긋나기 쉬워요. 시간과 금액은 두 번 확인하는 쪽이 좋아요.',
    samhap: '말이 잘 통해 대화가 길어져요. 다만 확인을 생략하지 마세요.',
    yukhap: '눈이 마주치면 통하는 사이예요. 먼저 말을 거는 쪽이 유리합니다.',
    same: '편하게 통하지만 둘 다 놓치는 부분이 같아요. 체크리스트 하나를 같이 쓰세요.',
    plain: '부딪히는 일은 적어요. 그래서 표현을 아끼면 무심해 보일 수 있어요.'
  };
  function compatDeep(card, res) {
    var A = res.A, B = res.B, D = res.detail;
    var n1 = (A.input.name || '나').trim() || '나';
    var n2 = (B.input.name || '상대').trim() || '상대';
    var el = res.el, social = res.social, dz = res.dayZhi;
    var fillA = (D.elements.fillAB || 0), fillB = (D.elements.fillBA || 0);
    return [
      { i: '🌊', t: '두 사람의 오행 궁합', p: (COMPAT_EL_LINE[el.type] || COMPAT_EL_LINE.plain) + ' ' + (fillA + fillB >= 8 ? '서로의 부족한 자리를 실제로 채워 주는 사이예요.' : '서로의 빈자리는 겹치지 않아, 생활 습관으로 메우면 됩니다.') },
      { i: '🗯️', t: '대화에서 부딪히기 쉬운 지점', p: (COMPAT_TALK[social.type] || COMPAT_TALK.plain) + ' 특히 ' + dz.label + (dz.type === 'chung' || dz.type === 'hyung' ? '이라 가까워질수록 말이 세지니, 톤만 한 번 눌러도 관계가 달라집니다.' : '이라 결정을 내릴 때 서로의 속도를 맞추면 좋아요.') },
      { i: '🎯', t: '실전 공략 세 가지', p: '1) ' + (COMPAT_TIPS[dz.type] || COMPAT_TIPS.plain) + '. 2) ' + (COMPAT_TIPS[social.type] || COMPAT_TIPS.plain) + '. 3) ' + (el.type === 'geuk' ? '큰 결정은 한 사람이 정하고 다른 사람이 한 번 더 검토하는 순서로 나누세요.' : '같이 쓰는 돈과 시간은 처음에 몫을 정해 두면 서운함이 쌓이지 않아요.') }
    ];
  }

  function compatQuick(card, res, st) {
    var q = compatQuickBase(card, res, st);
    if (!q || !q.blocks) return q;
    q.blocks = q.blocks.concat(compatDeep(card, res));
    return q;
  }

  function compatQuickBase(card, res, st) {
    var D = res.detail, sc = {};
    (D.scores || []).forEach(function (s) { sc[s.key] = s.score; });
    var outer = Math.round((res.zodiac.score || 0) * 100);
    var inner = Math.round((res.dayZhi.score || 0) * 100);
    var social = Math.round((res.social.score || 0) * 100);
    var elS = Math.round((res.el.score || 0) * 100);
    var n1 = (res.A.input.name || '나').trim() || '나';
    var n2 = (res.B.input.name || '상대').trim() || '상대';
    var tags = { love: '#설렘궁합', money: '#부자궁합', work: '#파트너궁합', friend: '#찐친케미', family: '#가족궁합', reveal: '#반전케미' };
    var chips = [tags[card.id] || '#궁합', n1 + ' ' + res.A.yearAnimal + '띠', n2 + ' ' + res.B.yearAnimal + '띠'];
    var oRel = plainRel(res.zodiac), iRel = plainRel(res.dayZhi), eRel = plainEl(res.el);
    var fix = (D.conflict.fixes && D.conflict.fixes[0]) || '다툰 날에는 결론을 미루고 하루 뒤에 다시 이야기해 보세요.';

    if (card.id === 'love') {
      var s = sc.love || 70, b = band3(s);
      var h = { high: '눈만 마주쳐도 통하는 사이 — 그냥 편해요', good: '천천히 데워지면 오래 가는 사이', mid: '끌리고 서운하고, 그래도 자꾸 생각나는 사이', low: '천천히 알아 가면 더 깊어지는 사이' }[b];
      return {
        kicker: '연애·결혼 궁합 · ' + dateStr(), h1: h, score: s, scoreLabel: '애정 케미 지수', stars: starsOf(s), chips: chips,
        blocks: [
          { i: '💗', t: '첫 만남의 온도', p: oRel.t + ' — ' + oRel.s },
          { i: '🏡', t: '가까워지면 드러나는 것', p: iRel.t + ' — ' + iRel.s + (res.dayZhi.type === 'samhap' || res.dayZhi.type === 'yukhap' ? ' 함께 사는 이야기도 자연스럽게 이어질 수 있어요.' : ' 같이 사는 이야기는 생활 리듬을 먼저 맞춰 보고 정하세요.') },
          { i: '🌬️', t: '다툴 때 푸는 법', p: fix }
        ],
        warm: { high: '좋아하는 마음이 생활로 이어지는 사이예요. <b>표현을 아끼지 않는 것</b>만으로 훨씬 편안해져요.', good: '서로의 속도만 맞추면 오래 갈 사이예요. <b>고마운 것을 말로</b> 한 번씩 꺼내 보세요.', mid: '끌림과 서운함이 번갈아 와도 괜찮아요. <b>그날 안에 한 문장</b>만 풀어 두면 쌓이지 않아요.', low: '지금 점수는 출발점일 뿐이에요. <b>서로를 알아 가는 시간</b>이 점수를 바꿔요.' }[b],
        note: '재미로 보는 궁합이에요. 사람 사이는 결국 서로의 노력으로 가까워집니다.',
        full: '궁합 전체 리포트 펼치기'
      };
    }
    if (card.id === 'money') {
      var s2 = sc.money || 70, b2 = band3(s2);
      chips[0] = (b2 === 'high' || b2 === 'good') ? '#부자궁합' : '#돈궁합';
      var h2 = { high: '같이 손잡으면 돈이 트이는 사이', good: '한 사람이 벌고 한 사람이 지키면 딱 좋은 사이', mid: '쓰는 속도가 달라 — 기준만 맞추면 돈이 모여요', low: '각자 통장에 규칙 하나면 같이 돈 모여요' }[b2];
      var ga = TG[D.tenGod.aToB.name] || '비겁';
      var div = {
        '식상': '한 사람이 만들고 다른 사람이 알리는 구조가 잘 맞아요. 만드는 사람이 영업까지 하면 지치니, 꼭 나누세요.',
        '재성': '숫자와 사람을 나누면 좋아요. 한 사람은 매출·지출을, 다른 사람은 손님·거래처를 맡으세요.',
        '관성': '기준을 세우는 사람과 마무리하는 사람으로 나누면 실수가 줄어요.',
        '인성': '준비하는 사람과 실행하는 사람으로 나누면 완성도가 올라가요. 다만 준비가 길어지지 않게 날짜를 정하세요.',
        '비겁': '둘 다 앞에 나서려는 힘이 있어요. 시작 전에 역할과 몫을 문서로 남기세요.'
      }[ga] || '역할을 먼저 나누면 돈이 새지 않아요.';
      return {
        kicker: '돈·사업 궁합 · ' + dateStr(), h1: h2, score: s2, scoreLabel: '재물 케미 지수', stars: starsOf(s2), chips: chips,
        blocks: [
          { i: '💰', t: '같이 돈 모으는 방식', p: { high: '돈을 보는 눈이 비슷해요. 같이 계획을 세우면 한 사람이 할 때보다 빨리 불어나요.', good: '한 사람은 벌고 한 사람은 지키는 구조가 잘 맞아요. 역할을 정해 두면 새는 돈이 줄어요.', mid: '한 사람은 크게 쓰고 한 사람은 아끼려 해요. 공동 통장과 각자 통장을 나누면 갈등이 사라져요.', low: '돈을 대하는 기준이 달라요. 같이 쓰는 돈은 금액과 한도를 먼저 정해 두세요.' }[b2] },
          { i: '🚧', t: '돈이 새는 구멍', p: res.el.type === 'geuk' ? '한 사람이 결정하고 다른 사람이 따라가면 지출이 새기 쉬워요. 큰 지출은 꼭 같이 보고 정하세요.' : (b2 === 'low' || b2 === 'mid' ? '작은 지출이 쌓여서 새요. 커피·배달·모임비 중 하나만 정해 줄여도 남아요.' : '크게 새는 곳은 적어요. 대신 서로의 취미 지출은 간섭하지 말고 각자 예산으로 두세요.') },
          { i: '🤝', t: '같이 벌면 좋은 일', p: div }
        ],
        warm: { high: '같이 계산할 때 재산이 늘어나는 사이예요. <b>한 통장</b>을 같이 들여다보는 습관 하나면 충분해요.', good: '역할만 나눠도 돈이 모여요. <b>큰 지출은 달력에 날짜를 정해</b> 함께 보세요.', mid: '기준만 맞추면 돼요. <b>공동 통장 하나</b>를 만들고 매달 같은 날 정산해 보세요.', low: '각자 통장을 지키되, <b>공동 지출은 금액을 먼저</b> 정해 두세요. 그 선만 지키면 사이도 돈도 편해요.' }[b2],
        note: '재미로 보는 궁합이에요. 돈 문제는 규칙 하나만 정해도 훨씬 편해집니다.',
        full: '궁합 전체 리포트 펼치기'
      };
    }
    if (card.id === 'work') {
      var s3 = sc.work || 70, b3 = band3(s3);
      var h3 = { high: '일할 때 대박 나는 환상의 파트너', good: '역할만 나누면 오래 같이 일할 수 있어요', mid: '속도가 달라 — 마감만 맞추면 편해요', low: '각자 맡고 결과만 맞추면 오히려 편한 사이' }[b3];
      var gb = TG[D.tenGod.bToA.name] || '비겁';
      var div2 = {
        '식상': '한 사람이 기획하고 다른 사람이 실행하면 결과물이 빨리 나와요. 아이디어만 내는 사람, 만드는 사람을 정하세요.',
        '재성': '한 사람은 목표와 숫자, 다른 사람은 사람과 일정을 맡으면 좋아요.',
        '관성': '한 사람이 기준을 잡고 다른 사람이 속도를 내면 완성도와 속도를 다 잡아요.',
        '인성': '한 사람이 조사하고 다른 사람이 발표하면 설득력이 올라가요.',
        '비겁': '둘 다 추진력이 좋아요. 대신 같은 일을 두 번 하지 않게 담당을 먼저 정하세요.'
      }[gb] || '담당을 먼저 정하면 일이 두 번 돌지 않아요.';
      var stress = {
        chung: '일정을 잡는 방식이 정반대라 답답할 수 있어요. 마감과 확인 시점을 미리 정해 두세요.',
        hyung: '한 사람의 지적이 다른 사람에게 잔소리로 들려요. “이건 좋았고, 이 부분만” 순서로 말하세요.',
        wonjin: '잘하다가도 서운함이 쌓여요. 일 얘기와 감정 얘기를 섞지 마세요.',
        hae: '전달이 어긋나기 쉬워요. 구두로 한 일은 문자로 한 번 남기세요.',
        pa: '작은 약속이 어긋나요. 둘이 같이 보는 체크리스트 하나를 쓰세요.',
        same: '비슷해서 편하지만 둘 다 놓치는 부분이 같아요. 다른 눈 하나를 더 두세요.',
        samhap: '손발이 잘 맞아요. 다만 너무 편해서 확인을 생략하지 마세요.',
        yukhap: '말이 잘 통해요. 대신 결정은 기록으로 남기세요.',
        plain: '부딪힐 일은 적어요. 다만 서로 기대만 하면 일이 굴러가지 않아요.'
      }[res.social.type] || '부딪힐 일은 적어요. 확인만 자주 하세요.';
      return {
        kicker: '직장·동료 궁합 · ' + dateStr(), h1: h3, score: s3, scoreLabel: '일 호흡 지수', stars: starsOf(s3), chips: chips,
        blocks: [
          { i: '⏱️', t: '일할 때의 호흡', p: iRel.t + ' — ' + plainRel(res.social).s },
          { i: '🧩', t: '누가 뭘 맡으면 좋을까', p: div2 },
          { i: '😮‍💨', t: '스트레스 포인트', p: stress }
        ],
        warm: { high: '함께 일하면 시너지가 큰 사이예요. <b>칭찬을 먼저</b> 하는 것만으로 오래 갑니다.', good: '일의 템포가 비슷해요. <b>역할만 나누면</b> 오래 함께 일할 수 있어요.', mid: '속도가 달라요. <b>마감과 확인 시점</b>만 정해 두면 편해져요.', low: '작업 방식이 달라요. 같이 하기보다 <b>각자 맡고 결과만</b> 맞추는 쪽이 서로 편해요.' }[b3],
        note: '재미로 보는 궁합이에요. 일은 규칙과 역할로 풀리는 부분이 큽니다.',
        full: '궁합 전체 리포트 펼치기'
      };
    }
    if (card.id === 'friend') {
      var s4 = Math.round((sc.talk || 70) * 0.6 + outer * 0.4), b4 = band3(s4);
      var h4 = { high: '평생 안 끊어지는 찐친 케미', good: '편하게 오래 가는 단짝 사이', mid: '가끔 연락해도 반가운 사이', low: '거리를 지키면 오래 가는 사이' }[b4];
      var talk = {
        high: '연락 텀이 길어도 서운하지 않아요. 만나면 어제 만난 것처럼 이어져요.',
        good: '대화의 온도가 비슷해요. 한 사람이 말을 독점하지만 않으면 오래가요.',
        mid: '연락하는 방식이 달라요. 답장이 늦어도 마음이 없는 건 아니라고 생각해 주세요.',
        low: '같은 말도 다르게 들려요. 요점을 세 문장으로 줄여 말하면 오해가 줄어요.'
      }[band3(sc.talk || 70)];
      return {
        kicker: '친구·우정 궁합 · ' + dateStr(), h1: h4, score: s4, scoreLabel: '찐친 케미 지수', stars: starsOf(s4), chips: chips,
        blocks: [
          { i: '🫂', t: '왜 편한가 하면', p: oRel.t + ' — ' + oRel.s },
          { i: '⏳', t: '오래 가는 포인트', p: talk },
          { i: '🌧️', t: '이 사이가 흔들릴 때', p: fix }
        ],
        warm: { high: '이런 친구는 흔치 않아요. <b>먼저 연락하는 쪽</b>이 되어 주면 평생 갑니다.', good: '편한 게 가장 큰 재산이에요. <b>생일과 안부</b>만 챙겨도 오래가요.', mid: '자주 못 봐도 괜찮아요. <b>한 번 만나면 오래 이야기하는 것</b>이 이 사이의 방식이에요.', low: '가까이 붙으면 부딪혀요. <b>적당한 거리</b>가 이 우정을 지켜 줍니다.' }[b4],
        note: '재미로 보는 궁합이에요. 오래 가는 우정은 서로의 사정을 이해하는 데서 나옵니다.',
        full: '궁합 전체 리포트 펼치기'
      };
    }
    if (card.id === 'family') {
      var s5 = Math.round(outer * 0.45 + inner * 0.35 + elS * 0.2), b5 = band3(s5);
      var h5 = { high: '집안 분위기를 밝히는 복덩이 궁합', good: '말이 통하면 더 가까워지는 사이', mid: '표현이 서툴러도 정은 깊은 사이', low: '서로의 생활을 존중하면 더 가까워지는 관계' }[b5];
      var talkF = {
        chung: '결론부터 말하면 부딪혀요. “요즘 어때?”로 시작해서 듣는 쪽을 먼저 하세요.',
        hyung: '잔소리처럼 들리기 쉬워요. “밥은 먹었어?” 한마디가 잔소리 열 마디보다 나아요.',
        wonjin: '서운함이 오래 남아요. 그때그때 짧게 말해 두면 쌓이지 않아요.',
        hae: '말이 다르게 전해져요. 중요한 이야기는 얼굴 보고 하세요.',
        pa: '약속을 가볍게 여기면 서운해져요. 작은 약속부터 지키세요.',
        same: '비슷해서 통하지만 둘 다 고집이 세요. 한 번은 상대 말을 그대로 따라 해 보세요.',
        samhap: '말이 잘 통해요. 다만 편하다고 함부로 말하지 않기로 해요.',
        yukhap: '마음이 먼저 통해요. 말보다 함께 밥 먹는 시간이 약이에요.',
        plain: '잔잔해요. 대화를 먼저 꺼내는 쪽이 되어 보세요.'
      }[res.dayZhi.type] || '대화를 먼저 꺼내는 쪽이 되어 보세요.';
      return {
        kicker: '가족 궁합 · ' + dateStr(), h1: h5, score: s5, scoreLabel: '가족 케미 지수', stars: starsOf(s5), chips: chips,
        blocks: [
          { i: '🏠', t: '집안 기운', p: oRel.t + ' — ' + oRel.s },
          { i: '💬', t: '말 통하는 대화법', p: talkF },
          { i: '🤐', t: '서로 조심할 한마디', p: res.el.type === 'geuk' ? '“네가 늘 그렇지” 같은 말은 금지어예요. 한 번 물러서서 “나는 이게 힘들어”로 바꿔 말하세요.' : '고마운 것을 당연하게 여기는 순간 사이가 서운해져요. “고마워”를 하루 한 번 말해 보세요.' }
        ],
        warm: { high: '집안에 이런 사람이 있으면 분위기가 밝아져요. <b>먼저 웃는 사람</b>이 되어 주세요.', good: '말로 표현하면 훨씬 가까워지는 사이예요. <b>전화 한 통</b>이면 충분해요.', mid: '표현이 서툴러도 정은 깊어요. <b>밥 한 끼 같이</b> 먹는 것만으로도 통해요.', low: '가끔은 거리가 약이에요. <b>서로의 생활을 존중</b>하면 오히려 가까워져요.' }[b5],
        note: '재미로 보는 궁합이에요. 가족은 노력으로 더 가까워지는 사이입니다.',
        full: '궁합 전체 리포트 펼치기'
      };
    }
    /* 겉궁합 vs 속궁합 */
    var d = outer - inner;
    var h6 = Math.abs(d) >= 18
      ? (d > 0 ? '첫인상은 좋은데, 가까워지면 온도가 달라지는 반전 케미' : '처음엔 무던한데, 가까워질수록 좋아지는 반전 케미')
      : '겉과 속이 비슷해서 예측 가능한 사이';
    return {
      kicker: '겉궁합 vs 속궁합 · ' + dateStr(), h1: h6,
      score: Math.round((outer + inner) / 2), scoreLabel: '겉+속 평균', stars: null,
      meters: [{ k: '첫인상', v: outer, c: '#E9A23B' }, { k: '가까워진 뒤', v: inner, c: '#8B6BD6' }, { k: '대화 호흡', v: sc.talk || 70, c: '#4A7FC1' }],
      chips: chips,
      blocks: [
        { i: '👀', t: '첫 만남에서 보이는 것', p: oRel.t + ' — ' + oRel.s },
        { i: '🔥', t: '가까워지면 드러나는 것', p: iRel.t + ' — ' + iRel.s },
        { i: '✨', t: '반전을 살리는 법', p: Math.abs(d) >= 18 ? (d > 0 ? '첫인상만 보고 다 알았다고 생각하지 마세요. 같이 있는 시간이 늘수록 다른 면이 나와요. 그 다름을 “원래 이런 사람이구나”로 받아들이면 훨씬 편해져요.' : '처음엔 튀지 않지만 알수록 좋아지는 타입이에요. 상대에게 “알면 알수록 좋다”고 말해 주면 이 사이가 확 깊어져요.') : '겉과 속이 비슷해서 서로 예측이 돼요. 편한 대신 설렘이 줄 수 있으니, 가끔은 새로운 걸 같이 해 보세요.' }
      ],
      warm: Math.abs(d) >= 18 ? '온도차는 약점이 아니라 <b>알아 갈 거리</b>예요. 한 번 더 만나 보면 판이 달라집니다.' : '편안함이 이 관계의 힘이에요. <b>작은 새로움</b> 하나만 더하면 오래갑니다.',
      note: '재미로 보는 궁합이에요. 첫인상보다 함께한 시간이 사람을 더 정확히 보여 줍니다.',
      full: '궁합 전체 리포트 펼치기'
    };
  }

  function paintCompat(card, box) {
    var st = compatState();
    var lead = '<p class="acc-lead" style="margin-bottom:12px">두 사람 생년월일만 넣으면 돼요. ' +
      (state.birth ? '내 정보는 저장된 생일로 채워 뒀어요.' : '한 번 넣으면 다음부터는 묻지 않아요.') + '</p>';
    if (!st.a || !st.b) {
      box.innerHTML = lead + compatFormHtml(st);
      bindCompatForm(card, box);
      return;
    }
    var res = null;
    try { res = SC.compatibility(personInput(st.a), personInput(st.b)); } catch (e) { res = null; }
    if (!res || !res.ok) {
      box.innerHTML = '<p class="note" style="margin-bottom:12px">' + esc((res && res.error) || '생년월일을 다시 확인해 주세요.') + '</p>' + compatFormHtml(st);
      bindCompatForm(card, box);
      return;
    }
    var q = compatQuick(card, res, st);
    box.innerHTML = themeHero(q) + blocksHtml(q.blocks) +
      (q.warm ? '<div class="warm">' + q.warm + '</div>' : '') +
      (q.note ? '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' : '') +
      '<details class="acc"><summary>두 사람 정보 바꾸기</summary><div class="acc-body">' + compatFormHtml(st) + '</div></details>' +
      '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="cpFull">' + esc(q.full || '궁합 전체 리포트 펼치기') + '</button></div>' +
      '<p class="note" style="margin-top:10px">두 사람 정보는 이 브라우저에만 저장되고 서버로 보내지 않아요.</p>';
    bindCompatForm(card, box);
    var full = $('#cpFull');
    if (full) full.addEventListener('click', function () { fullCompatReport(box); });
  }

  function fullCompatReport(box) {
    var st = compatState();
    if (!st.a || !st.b) { toast('두 사람 생년월일을 먼저 넣어 주세요.'); return; }
    mountEngine({
      engine: 'compat',
      preset: function () {
        [['c1', st.a], ['c2', st.b]].forEach(function (pair) {
          var pre = pair[0], p = pair[1];
          var y = $('#' + pre + 'y'), m = $('#' + pre + 'm'), d = $('#' + pre + 'd'), n = $('#' + pre + 'name');
          if (!y) return;
          y.value = p.y; if (m) m.value = p.m; if (d) d.value = p.d;
          if (n) n.value = p.n || '';
          var g = $('#' + pre + 'gender button[data-g="' + (p.g || 'f') + '"]'); if (g) g.click();
        });
        var f = $('#compatForm');
        if (f) { if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit', { cancelable: true })); }
      }
    }, box);
    toast('아래에 자세한 궁합 리포트를 폈어요.');
  }

  /* ---------------- 별자리 · 띠 ---------------- */
  var SIGN_EL5 = { '불': '화', '흙': '토', '공기': '목', '물': '수' };
  var GOOD_EL = { '불': ['불', '공기'], '공기': ['공기', '불'], '흙': ['흙', '물'], '물': ['물', '흙'] };
  var BAD_EL = { '불': '물', '물': '불', '흙': '공기', '공기': '흙' };
  function signByKey(k) { var o = C.SIGN.filter(function (s) { return s.key === k; })[0]; return o || C.SIGN[0]; }
  function pairLine(a, b) {
    if (a === b) return '같은 결이라 말이 통하고 템포도 비슷해요.';
    if ((a === '불' && b === '공기') || (a === '공기' && b === '불')) return '바람이 불을 키워요. 같이 있으면 서로의 아이디어가 살아나요.';
    if ((a === '흙' && b === '물') || (a === '물' && b === '흙')) return '물이 흙을 적셔요. 곁에 있으면 마음이 편안해져요.';
    return '서로 다른 결이라 배울 게 많아요.';
  }
  function yearEl5(y) { var gi = SC.yearGanzhiIndex(y); return SC.EL[SC.EL_GAN[SC.mod(gi, 10)]]; }
  function signYearScore(sign, y) {
    var rel = SC.elRelation(SIGN_EL5[sign.el] || '토', yearEl5(y));
    var base = { saeng: 88, same: 82, plain: 76, geuk: 70 }[rel.type] || 76;
    return clampN(base + (TR.hash('sy' + y + sign.key) % 9) - 4, 62, 96);
  }
  function monthPicks(el5, y, n) {
    var arr = [], m, gz, mel, rel;
    for (m = 1; m <= 12; m++) {
      gz = monthGZ(y, m); mel = SC.EL[SC.EL_ZHI[gz.zhiIdx]];
      rel = SC.elRelation(el5, mel);
      arr.push({ m: m, s: ({ saeng: 30, same: 20, plain: 10, geuk: 0 }[rel.type] || 10) + (TR.hash('mp' + y + m + el5) % 10) });
    }
    arr.sort(function (a, b) { return b.s - a.s; });
    return {
      best: arr.slice(0, n).map(function (x) { return x.m; }).sort(function (a, b) { return a - b; }),
      care: arr.slice(-2).map(function (x) { return x.m; }).sort(function (a, b) { return a - b; })
    };
  }
  function branchMonthPicks(zhi, y, n) {
    var arr = [], m, rel;
    for (m = 1; m <= 12; m++) {
      rel = SC.branchRelation(zhi, monthGZ(y, m).zhi);
      arr.push({ m: m, s: Math.round(rel.score * 100) + (TR.hash('bp' + y + m + zhi) % 7) });
    }
    arr.sort(function (a, b) { return b.s - a.s; });
    return {
      best: arr.slice(0, n).map(function (x) { return x.m; }).sort(function (a, b) { return a - b; }),
      care: arr.slice(-2).map(function (x) { return x.m; }).sort(function (a, b) { return a - b; })
    };
  }
  function signPicker(cur) {
    return '<div class="pk-row">' + C.SIGN.map(function (s) {
      return '<button class="chip" type="button" data-sign="' + s.key + '" aria-pressed="' + (s.key === cur ? 'true' : 'false') + '">' + s.symbol + ' ' + s.name + '</button>';
    }).join('') + '</div>';
  }
  function zhiPicker(cur) {
    return '<div class="pk-row">' + SC.ZHI.map(function (z) {
      var info = C.ZODIAC[z] || { emoji: '', name: z };
      return '<button class="chip" type="button" data-zhi="' + z + '" aria-pressed="' + (z === cur ? 'true' : 'false') + '">' + (info.emoji || '') + ' ' + info.name + '</button>';
    }).join('') + '</div>';
  }

  var SIGN_SPEND = {
    '불': { head: '새는 건 기분 좋은 날의 결제예요', hole: '기분이 오르면 바로 결제해요. 사람 만나는 날 식비·모임비가 확 늘어요.', habit: '큰 지출은 하루 묵히기. 장바구니에 넣고 다음 날 보면 절반은 안 사요.', warn: '이번 달은 모임·식비에서 돈이 새기 쉬워요. 약속은 두 번에 한 번만 잡아 보세요.' },
    '흙': { head: '큰 지출은 집·가전 쪽에서 나와요', hole: '안전하다고 믿는 큰 지출 — 가전·가구·집·보증금에서 새요.', habit: '살 물건은 3일 뒤에도 필요한지 확인하세요. 큰 건은 세 곳을 비교해 보세요.', warn: '이번 달은 집·가전 쪽 지출이 나올 수 있어요. 예산을 미리 정해 두세요.' },
    '공기': { head: '구독료가 조용히 새고 있어요', hole: '구독·강의·정보처럼 작은 결제가 여러 개로 새요.', habit: '구독 목록을 한 장에 적고, 안 쓰는 건 이번 주에 정리하세요.', warn: '이번 달은 “이거 배우면 좋겠다” 결제를 한 번 묵히세요.' },
    '물': { head: '마음 약한 날, 선물로 새요', hole: '감정이 흔들릴 때 선물·위로 소비로 새요.', habit: '기분이 가라앉을 때는 결제 앱을 닫고 10분만 걸으세요.', warn: '이번 달은 마음이 약해지는 날 지출이 몰려요. 그날은 카드 대신 현금을 쓰세요.' }
  };
  var SIGN_WORK = {
    '불': { fit: '무대 앞에서 말하는 일 — 영업·발표·방송·콘텐츠', why: '사람을 향해 말할 때 에너지가 올라가요. 혼자 하는 일보다 누군가 앞에 있을 때 결과가 커져요.', hidden: '먼저 분위기를 밝히는 힘이 있어요. 어색한 자리에서 한마디 던지는 사람이 바로 나예요.' },
    '흙': { fit: '기반을 다지는 일 — 운영·관리·부동산·교육·요리', why: '한 번 잡은 자리를 오래 지켜요. 급하게 바뀌는 일보다 쌓아 올리는 일에서 인정받아요.', hidden: '사람들이 기대어 쉬는 자리가 되어 줘요. 말은 적어도 한마디에 무게가 있어요.' },
    '공기': { fit: '말과 아이디어로 잇는 일 — 기획·강의·글·마케팅', why: '정보를 빨리 흡수하고 재미있게 전달해요. 사람과 사람 사이를 이어 주는 역할이 잘 맞아요.', hidden: '대화가 막힐 때 판을 바꾸는 재치가 있어요. 모르는 사이도 금방 편해져요.' },
    '물': { fit: '마음을 읽는 일 — 상담·돌봄·글쓰기·디자인', why: '상대의 기분을 먼저 알아채요. 사람의 마음이 얽힌 일에서 다른 사람이 못 보는 걸 봐요.', hidden: '말하지 않아도 필요한 걸 알아채요. 그래서 곁에 있는 사람이 편안해져요.' }
  };
  var YEAR_REL = {
    samhap: { h: '올해 기운이 내 편이에요 — 밀어붙이면 됩니다', s: '새로 시작하는 일, 오래 미뤄 둔 일을 올해 안에 꺼내면 잘 풀려요.' },
    yukhap: { h: '올해는 인연이 힘이 되는 해예요', s: '사람을 통해 기회가 와요. 소개와 모임을 피하지 마세요.' },
    same: { h: '올해는 내 페이스대로 가는 해예요', s: '힘이 겹쳐 결정이 빨라져요. 다만 지출도 빨라지니 통장을 나눠 두세요.' },
    plain: { h: '올해는 크게 흔들리지 않는 해예요', s: '새로 벌이기보다 잘 챙기는 쪽이 이득이에요. 하나씩 정리하면 남아요.' },
    chung: { h: '올해는 판이 바뀌는 해 — 서두르면 흔들려요', s: '이사·이직·큰 계약은 하루만 더 생각하세요. 대신 미뤄 둔 정리는 지금 하면 잘 돼요.' },
    hyung: { h: '올해는 사람 사이를 조심하면 좋은 해예요', s: '가까운 사이일수록 말투를 부드럽게. 보증과 동업은 한 번 더 확인하세요.' },
    wonjin: { h: '올해는 마음이 오가는 해예요', s: '좋다가 서운해지는 일이 생겨요. 그날 안에 말해 두면 오히려 깊어져요.' },
    hae: { h: '올해는 확인이 약이 되는 해예요', s: '송금·약속·서류를 한 번 더 확인하세요. 그 습관이 손해를 막아요.' },
    pa: { h: '올해는 작은 약속이 큰 힘이 되는 해예요', s: '큰일보다 작은 약속을 꾸준히 지키면 신뢰가 쌓이고 돈도 따라와요.' }
  };

  function bindPick(card, box) {
    $$('[data-sign]', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pk = loadJSON(DKEY) || {}; pk.sign = btn.getAttribute('data-sign'); saveJSON(DKEY, pk);
        dailyOverride.sign = pk.sign;
        paintDaily(card, box);
      });
    });
    $$('[data-zhi]', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pk = loadJSON(DKEY) || {}; pk.zhi = btn.getAttribute('data-zhi'); saveJSON(DKEY, pk);
        dailyOverride.zhi = pk.zhi;
        paintDaily(card, box);
      });
    });
  }

  var dailyOverride = {};
  function paintDaily(card, box) {
    var b = state.birth;
    var autoSign = b ? SC.sunSign(b.m, b.d) : null;
    var autoZhi = b ? SC.ZHI[SC.mod(b.y - 4, 60) % 12] : null;
    var stored = loadJSON(DKEY) || {};
    var isZhi = card.id === 'zodiacYear';
    var cur = isZhi ? (dailyOverride.zhi || autoZhi || stored.zhi) : (dailyOverride.sign || autoSign || stored.sign);
    if (!cur) {
      box.innerHTML = '<p class="acc-lead">' + (isZhi ? '내 띠' : '내 별자리') + '를 고르면 바로 보여드려요. 생년월일을 넣으면 자동으로 골라 드려요.</p>' +
        (isZhi ? zhiPicker('') : signPicker('')) +
        '<details class="acc"><summary>생년월일로 자동으로 고르기</summary><div class="acc-body" id="dBirth"></div></details>';
      bindPick(card, box);
      var slot = $('#dBirth');
      if (slot) { slot.innerHTML = birthFormHtml(); bindBirthForm(function () { paintDaily(card, box); }); }
      return;
    }
    var q = dailyQuick(card, isZhi, cur);
    box.innerHTML = themeHero(q) + blocksHtml(q.blocks) +
      (q.warm ? '<div class="warm">' + q.warm + '</div>' : '') +
      (q.note ? '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' : '') +
      (q.extra || '') +
      '<details class="acc"' + (b ? '' : ' open') + '><summary>' + (isZhi ? '다른 띠로 보기' : '다른 별자리로 보기') + '</summary><div class="acc-body">' +
      (isZhi ? zhiPicker(cur) : signPicker(cur)) + '</div></details>' +
      ((card.id === 'signToday' || card.id === 'signTodayLove' || card.id === 'signTodayMoney') ? '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="dFull">오늘 운세 전체 보기</button></div>' : '');
    bindPick(card, box);
    var full = $('#dFull');
    if (full) full.addEventListener('click', function () {
      var key = signByKey(cur).key;
      mountEngine({ engine: 'daily', preset: function () { presetDailyEngine('sign', key); } }, box);
      toast('아래에 오늘 운세 전체를 폈어요.');
    });
  }

  function presetDailyEngine(mode, key) {
    var mb = $('#dailyMode button[data-mode="' + mode + '"]'); if (mb) mb.click();
    setTimeout(function () {
      var c = $('#dailyPicker .chip[data-key="' + key + '"]'); if (c) c.click();
    }, 40);
  }

  /* ---------- 별자리 '오늘 한 줄 승부수' 문장 풀 (점수별 8가지 이상) ---------- */
  var DAY_HEAD = {
    5: ['오늘은 밀어붙이면 그대로 되는 날', '오늘은 먼저 나서는 사람이 다 가져가는 날', '오늘은 오래 미뤄 둔 일이 술술 풀리는 날',
      '오늘은 말 한마디가 기회를 데려오는 날', '오늘은 결정이 빨라도 탈이 없는 날', '오늘은 운이 내 편에 서 있는 날',
      '오늘은 문이 열려 있는 날 — 두드리면 답이 와요', '오늘은 웃는 얼굴이 제일 강한 무기인 날'],
    4: ['오늘은 먼저 말 거는 쪽이 이기는 날', '오늘은 반 보 앞서 가는 날', '오늘은 좋은 소식이 하나쯤 오는 날',
      '오늘은 손에 잡히는 결과가 나오는 날', '오늘은 사람을 만나면 이득인 날', '오늘은 조금만 더 밀면 되는 날',
      '오늘은 흐름이 부드럽게 이어지는 날', '오늘은 마음먹은 대로 반은 되는 날'],
    3: ['오늘은 한 가지만 확실히 끝내면 되는 날', '오늘은 평범하지만 단단한 날', '오늘은 작은 기회가 숨어 있는 날',
      '오늘은 하던 일을 이어 가면 좋은 날', '오늘은 속도보다 균형이 중요한 날', '오늘은 나에게 맞는 페이스로 가는 날',
      '오늘은 조용히 쌓이는 날', '오늘은 무리하지 않으면 무난한 날'],
    2: ['오늘은 속도보다 확인이 이기는 날', '오늘은 한 번 더 살펴보면 좋은 날', '오늘은 마음이 조금 예민해지는 날',
      '오늘은 일이 꺾이면 잠깐 멈추면 되는 날', '오늘은 내 이야기보다 남의 이야기가 크게 들리는 날', '오늘은 서두르지 않는 게 답인 날',
      '오늘은 작은 실수를 미리 막으면 되는 날', '오늘은 기운이 얇아 조금 느린 날'],
    1: ['오늘은 쉬어 가도 괜찮은 날', '오늘은 충전이 먼저인 날', '오늘은 큰 결정을 미뤄도 되는 날',
      '오늘은 몸을 먼저 챙기는 날', '오늘은 아무것도 안 해도 괜찮은 날', '오늘은 마음의 소리를 듣는 날',
      '오늘은 잘 먹고 일찍 자면 이기는 날', '오늘은 조용히 지나가면 되는 날']
  };
  var DAY_ACT = {
    5: ['미뤄 둔 제안·연락·결제를 오늘 안에 끝내세요. 타이밍이 좋아요.',
      '오늘 결심한 일은 미루지 말고 바로 시작하세요. 첫걸음이 반입니다.',
      '말로만 하던 일 하나를 오늘 실행에 옮기면 그게 결과가 됩니다.',
      '오늘 만나는 사람에게 부탁할 게 있다면 지금 꺼내세요. 잘 받아 줍니다.',
      '오늘 쓴 돈은 오래 남아요. 정말 필요한 곳에 쓰세요.',
      '큰 결정이 있다면 오늘 오전에 정하세요. 흐름이 밀어 줍니다.',
      '먼저 인사하고 먼저 웃으세요. 오늘은 그게 그대로 돌아옵니다.',
      '오늘의 좋은 기운은 나눌수록 커져요. 한 사람에게 먼저 베풀어 보세요.'],
    4: ['먼저 인사하고 먼저 말 거세요. 오늘은 그 한마디가 기회를 데려와요.',
      '미뤄 둔 연락 한 통만 보내세요. 그 하나가 다음 문을 엽니다.',
      '오늘 할 일 세 개 중 하나만 끝내도 충분해요. 대신 끝까지 하세요.',
      '고맙다는 말을 평소보다 한 번 더 하세요. 오늘은 그게 오래 남습니다.',
      '결정하기 전에 한 사람에게만 물어보세요. 시야가 넓어집니다.',
      '20분만 걸어 보세요. 오후 판단이 달라집니다.',
      '사려던 것은 하루만 묵히세요. 그래도 필요하면 그때 사면 돼요.',
      '오늘 받은 제안은 흘려보내지 말고 한 번 더 생각해 보세요.'],
    3: ['해야 할 일 세 개만 적고 위에서부터 하나를 끝내세요.',
      '오늘은 새로 벌이기보다 하던 일을 마무리하는 쪽이 좋아요.',
      '누군가에게 짧게 안부를 보내세요. 3분이면 충분합니다.',
      '책상이나 가방 한 칸만 정리하세요. 다음 생각이 그 자리에서 시작돼요.',
      '오늘 먹은 것과 쓴 돈을 한 줄씩 적어 보세요. 흐름이 보입니다.',
      '미루고 싶은 일 중 가장 작은 것 하나를 먼저 하세요.',
      '약속 시간 10분 먼저 도착해 보세요. 오늘 하루가 달라집니다.',
      '물 한 잔을 자주, 잠은 30분 더. 오늘은 이게 제일 큰 무기예요.'],
    2: ['확인 없이 넘기지 마세요. 문자·송금·약속을 한 번 더 보세요.',
      '오늘은 말수를 조금 줄이면 일이 풀립니다. 듣는 쪽에 힘을 쓰세요.',
      '급한 결정은 하루만 미루세요. 내일 보면 답이 더 좋아집니다.',
      '약속은 하나만 잡으세요. 두 개를 잡으면 둘 다 어려워져요.',
      '오늘 내가 한 말을 한 번 더 확인하세요. 오해는 거기서 생깁니다.',
      '몸이 먼저 신호를 보냅니다. 피곤하면 일찍 자는 게 최선이에요.',
      '돈이 나가는 일은 오늘 정하지 마세요. 하루 뒤에도 급하면 그때 하세요.',
      '남의 서두름에 끌려가지 마세요. 오늘은 내 속도가 맞습니다.'],
    1: ['큰 결정은 미루세요. 잘 먹고 일찍 자는 게 오늘의 최고 선택이에요.',
      '아무에게도 답하지 않는 10분을 오늘 먼저 만드세요.',
      '미뤄 둔 잠을 먼저 자세요. 오늘은 회복이 곧 일이에요.',
      '오늘은 나에게 잘해 주세요. 따뜻한 물, 따뜻한 밥, 따뜻한 말.',
      '누군가에게 기대도 괜찮아요. 오늘은 혼자 견디지 마세요.',
      '해야 할 일은 내일로 미뤄도 됩니다. 대신 내일 첫 시간에 하세요.',
      '화면을 조금 멀리하세요. 눈과 마음이 같이 쉬어야 해요.',
      '산책 10분이면 충분해요. 그게 오늘의 성과입니다.']
  };
  var DAY_GENERAL = {
    5: ['기운이 크게 열려 있어요. 오늘 결정한 일은 오래 남습니다.',
      '막혀 있던 곳이 시원하게 뚫리는 날이에요. 흐름을 믿고 움직여 보세요.',
      '사람도 일도 나를 향해 웃는 날이에요. 먼저 다가가면 두 배로 돌아옵니다.',
      '좋은 기운은 오래가지 않아요. 그래서 오늘 한 번 더 움직이는 게 좋습니다.',
      '컨디션도 좋고 판단도 맑아요. 오늘은 내가 믿는 쪽으로 가세요.',
      '우연한 만남이 반가운 일로 이어질 수 있어요. 밖으로 나가 보세요.',
      '오늘은 말이 잘 먹히는 날이에요. 미뤄 둔 부탁이 있다면 오늘이에요.',
      '작은 용기가 큰 결과를 만드는 날이에요. 한 발만 앞으로 나가 보세요.'],
    4: ['기분 좋은 흐름이 이어지는 날이에요. 무리하지 않으면 오래갑니다.',
      '사람을 만나는 자리에서 좋은 기운이 생겨요. 먼저 인사하는 쪽이 유리합니다.',
      '일이 반은 저절로 풀려요. 나머지 반만 손으로 채우면 됩니다.',
      '마음이 넉넉한 날이에요. 그 마음으로 한 사람을 챙겨 주세요.',
      '작은 성취가 하나씩 쌓이는 날이에요. 그걸 세어 보면 기분이 좋아집니다.',
      '결정이 빨라지고 실행도 따라요. 오늘 미룰 이유가 없습니다.',
      '몸이 가볍고 생각이 맑아요. 오후에 힘을 쓰면 더 좋아요.',
      '오늘의 행운은 사람에게 있어요. 혼자 다 하지 마세요.'],
    3: ['무난하게 흘러가는 하루예요. 미뤄 둔 연락 한 통이 다음 기회를 열어 줍니다.',
      '평범함 속에 작은 기회가 숨어 있어요. 눈여겨보던 일을 가볍게 시작해 보세요.',
      '크게 오르지도 내리지도 않는 날이에요. 그게 오히려 편안한 날입니다.',
      '오늘은 균형이 잘 맞아요. 무엇을 해도 무리 없이 지나갑니다.',
      '하던 일을 이어 가면 중간까지는 갑니다. 오늘은 그걸로 충분해요.',
      '마음이 잔잔해요. 그 잔잔함 속에서 답이 하나 보일 거예요.',
      '사람 사이에 큰 파도가 없어요. 그래서 오늘은 솔직한 말이 잘 통합니다.',
      '오늘은 내 리듬을 지키는 게 최고의 운이에요. 남과 비교하지 마세요.'],
    2: ['예상보다 손이 많이 가는 하루지만, 마무리하고 나면 뿌듯함이 남습니다.',
      '주변의 말이 크게 들리는 날이에요. 내 페이스를 유지하면 흔들리지 않습니다.',
      '작은 오해가 생길 수 있어요. 확인과 설명을 한 번 더 하면 대부분 풀립니다.',
      '일이 한 번 꺾여도 다시 잡으면 됩니다. 오늘은 조급함이 제일 큰 적이에요.',
      '기운이 얇아 판단이 흐려지기 쉬워요. 큰 결정은 내일로 넘기세요.',
      '몸이 먼저 피곤을 말할 수 있어요. 그 신호를 무시하지 마세요.',
      '마음이 예민한 날이에요. 남의 말을 덜 담아 두는 게 좋습니다.',
      '서두르면 두 번 일하게 됩니다. 한 번에 하나만 하세요.'],
    1: ['일이 뜻대로 풀리지 않아도 조급해할 필요가 없습니다. 한 걸음 물러나 정리하는 하루로 쓰세요.',
      '기운이 잠깐 숙이는 날이에요. 쉬는 것도 오늘의 일입니다.',
      '몸과 마음이 같이 지쳐 보일 수 있어요. 오늘은 나를 돌보는 게 최선이에요.',
      '세상이 조금 무겁게 느껴질 수 있어요. 그건 내 탓이 아니에요.',
      '큰일은 내일로. 오늘은 잘 먹고 잘 자는 것만 해도 잘한 겁니다.',
      '마음이 가라앉으면 짧게 걸어 보세요. 10분이면 조금 올라옵니다.',
      '아무것도 결정하지 않아도 괜찮아요. 내일의 내가 더 잘합니다.',
      '기운이 얇은 날은 오히려 정직해지는 날이에요. 내 마음을 한 번 들여다보세요.']
  };
  var SUB_TIP = {
    '재물': { high: '오늘은 돈이 움직이는 쪽이에요. 들어오는 것만큼 남기는 한 번을 같이 하세요.', mid: '큰 지출 없이 지나가면 충분해요. 작은 결제 하나만 참아 보세요.', low: '오늘은 지갑을 닫는 날이에요. 사려던 것은 장바구니에만 담아 두세요.' },
    '연애': { high: '먼저 건네는 한마디가 잘 통해요. 짧게, 밝게 말해 보세요.', mid: '곁에 있는 사람에게 안부 한 번이면 충분해요.', low: '마음을 아껴도 괜찮아요. 서두르면 오히려 멀어집니다.' },
    '건강': { high: '몸이 가벼운 날이에요. 미뤄 둔 운동을 오늘 시작하기 좋아요.', mid: '잘 먹고 잘 자면 충분해요. 물 한 잔을 자주 드세요.', low: '몸이 신호를 보내는 날이에요. 무리하지 말고 30분 일찍 누우세요.' },
    '일': { high: '일이 잘 풀리는 날이에요. 미뤄 둔 일을 오늘 밀어붙이세요.', mid: '해야 할 일 세 개 중 하나만 확실히 끝내면 좋아요.', low: '속도보다 정확한 날이에요. 확인 한 번이 실수를 막습니다.' }
  };

  /* ====================== 별자리 — 오늘 · 이번 주 · 이번 달 ======================
     · 별자리의 원소(불·흙·공기·물)를 오행(화·토·목·수)으로 옮겨, 오늘 일진(日辰)의 지지 오행과
       만나는 관계(같은 결 · 내가 살림 · 내가 누름 · 오늘이 누름 · 오늘이 살림)로 점수를 냅니다.
     · 날짜 + 별자리를 시드로 쓰기 때문에 같은 날에는 같은 답, 날짜가 바뀌면 새 답이 나옵니다.
     · 주간은 이번 주 월~일의 일진을 모두 계산해 요일별로, 월간은 이번 달 날짜를 모두 계산해
       좋은 날·조심할 날을 뽑습니다. 모두 브라우저 안에서만 계산하고 저장하지 않습니다. */
  var WEEK_FULL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  /* 하루를 세 토막으로 볼 때의 대표 오행 — 오전은 나무(卯), 오후는 불(午), 밤은 물(亥) */
  var SIGN_TIME_BANDS = [
    { key: 'morning', label: '오전 6–12시', el: '목' },
    { key: 'afternoon', label: '오후 12–18시', el: '화' },
    { key: 'night', label: '저녁·밤 18–24시', el: '수' }
  ];

  function gzOfDate(y, m, d) {
    var idx = SC.mod(jdnLite(y, m, d) + 49, 60);
    var gi = SC.mod(idx, 10), zi = SC.mod(idx, 12);
    var dt = new Date(y, m - 1, d);
    return {
      y: y, m: m, d: d, wd: WEEK_FULL[dt.getDay()], wdShort: WEEK_KO[dt.getDay()],
      key: y + '-' + pad(m) + '-' + pad(d), idx: idx, ganIdx: gi, zhiIdx: zi,
      ganHan: SC.GAN[gi], ganKo: SC.GAN_KO[gi], zhiHan: SC.ZHI[zi], zhiKo: SC.ZHI_KO[zi],
      ganEl: SC.EL[SC.EL_GAN[gi]], zhiEl: SC.EL[SC.EL_ZHI[zi]], animal: SC.ZHI_ANIMAL[zi]
    };
  }
  function signEl5(sign) { return SIGN_EL5[sign.el] || '토'; }
  function signDayScore(sign, gz) {
    var dd = elDayIdx(signEl5(sign), gz.zhiEl);
    var base = 78 + (dd === 4 ? 5 : dd === 1 ? 3 : dd === 0 ? 1 : dd === 2 ? -1 : -4);
    return clampN(base + (TR.hash('sg|' + gz.key + '|' + sign.key) % 9) - 4, 60, 97);
  }
  function signBand(v) { return v >= 86 ? 'good' : v >= 73 ? 'mid' : 'care'; }
  function band5(v) { return v >= 90 ? 5 : v >= 82 ? 4 : v >= 72 ? 3 : v >= 64 ? 2 : 1; }
  function nobleSign(sign, gz) {
    var goods = GOOD_EL[sign.el] || ['불'];
    var pool = C.SIGN.filter(function (s) { return s.key !== sign.key && goods.indexOf(s.el) >= 0; });
    var today = pool.filter(function (s) { return SIGN_EL5[s.el] === gz.zhiEl; });
    var use = today.length ? today : pool;
    return use[TR.hash('noble|' + gz.key + '|' + sign.key) % use.length] || C.SIGN[0];
  }
  function guardSign(sign, gz) {
    var bad = BAD_EL[sign.el] || '물';
    var pool = C.SIGN.filter(function (s) { return s.el === bad; });
    return pool[TR.hash('guard|' + gz.key + '|' + sign.key) % pool.length] || pool[0] || C.SIGN[0];
  }
  function signTodayBase(sign) {
    var gz = todayGZ();
    var dd = elDayIdx(signEl5(sign), gz.zhiEl);
    var tot = signDayScore(sign, gz);
    var j = function (k) { return (TR.hash('sz|' + gz.key + '|' + sign.key + '|' + k) % 11) - 5; };
    return {
      gz: gz, dd: dd, tot: tot,
      love: clampN(tot + 2 + j('l'), 58, 97),
      money: clampN(tot - 1 + j('m'), 56, 97),
      health: clampN(tot + j('h'), 58, 96),
      work: clampN(tot + 1 + j('w'), 58, 97)
    };
  }
  function signTimeDd(sign, band) { return elDayIdx(signEl5(sign), band.el); }
  function signTimeTone(dd) { return dd === 4 || dd === 1 ? 'good' : dd === 0 || dd === 2 ? 'mid' : 'care'; }

  /* ---------- 별자리 오늘: 오늘 일진이 내 별자리와 만나는 방식 ---------- */
  var SIGN_DAY_EL = {
    0: ['오늘은 내 별자리와 같은 결의 기운이 들어와요. 편안하고 익숙한 하루지만, 익숙한 답만 고르면 새로움은 없어요.',
      '오늘은 내 기운이 그대로 겹치는 날이에요. 힘이 세지는 만큼 고집도 세지니 한 번씩 물러서 주세요.'],
    1: ['오늘 들어오는 기운이 내 별자리를 살려 줘요. 먼저 말을 걸고 먼저 움직이는 쪽이 반응을 받아요.',
      '내가 기운을 뻗는 날이에요. 만들고 말하고 시작하기에 좋은 하루입니다.'],
    2: ['오늘은 내가 하루를 누르는 쪽이에요. 결정이 빨라지는 대신 말이 세질 수 있으니 톤만 낮춰 보세요.',
      '오늘은 주도권이 내게 있어요. 밀어붙이되 힘은 일곱만 쓰면 끝까지 갑니다.'],
    3: ['오늘 기운이 내 별자리 결을 살짝 눌러요. 큰일은 아니지만 무리하면 하루가 무거워집니다.',
      '오늘은 흐름이 반 박자 비껴가요. 속도를 조금 늦추면 오히려 편해져요.'],
    4: ['오늘 들어오는 기운이 내게 모자란 결을 채워 줘요. 마음이 한결 편안한 하루입니다.',
      '오늘은 하루가 나를 도와주는 쪽이에요. 미뤄 둔 일을 꺼내면 뜻밖에 잘 풀립니다.']
  };

  /* ---------- 별자리 오늘: 오전·오후·밤 세 토막 ---------- */
  var SIGN_TIME_LINE = {
    morning: {
      good: ['오전에는 시작하는 기운이 올라와요. 미뤄 둔 연락 하나를 이 시간에 보내면 답이 잘 옵니다.',
        '오전에는 머리가 맑아요. 오늘 결정할 일은 점심 전에 정해 두면 오후가 가벼워집니다.',
        '오전은 몸이 먼저 움직이는 시간이에요. 미루던 정리 하나를 해 두면 하루가 트입니다.'],
      mid: ['오전은 무난하게 흘러가요. 하던 순서대로 하나씩 처리하면 됩니다.',
        '오전에는 큰 결정보다 준비가 잘 맞아요. 오후에 쓸 재료를 미리 모아 두세요.',
        '오전 기운은 담백해요. 오늘 할 일 세 개만 적어 두면 마음이 정리됩니다.'],
      care: ['오전에는 서두르면 두 번 일하게 돼요. 순서를 적고 위에서부터 하나만 하세요.',
        '오전은 마음이 조금 예민할 수 있어요. 답장은 한 번 더 읽고 쓰면 오해가 줄어요.',
        '오전에는 컨디션이 늦게 올라와요. 따뜻한 물 한 잔으로 몸을 먼저 깨워 주세요.']
    },
    afternoon: {
      good: ['오후에는 사람을 만나기 좋은 기운이 와요. 미뤄 둔 부탁이나 이야기는 이 시간에 꺼내 보세요.',
        '오후에는 일이 손에 잡혀요. 가장 중요한 하나를 이 시간에 끝내면 하루가 남습니다.',
        '오후 기운이 밝아요. 웃는 얼굴로 먼저 인사하면 그게 그대로 돌아옵니다.'],
      mid: ['오후는 잔잔하게 흘러요. 급한 일보다 순서대로 정리하는 쪽이 이득입니다.',
        '오후에는 집중이 길게 가지 않아요. 짧게 일하고 짧게 쉬는 방식이 잘 맞습니다.',
        '오후 기운은 무난해요. 해야 할 일을 반만 끝내도 오늘은 충분합니다.'],
      care: ['오후에는 말이 앞서기 쉬워요. 보내기 전에 한 번만 더 읽어 보세요.',
        '오후 기운이 무거워질 수 있어요. 앉아만 있지 말고 10분 걸으면 판단이 맑아집니다.',
        '오후에는 일이 한 번 꺾일 수 있어요. 조급해하지 말고 다음 순서로 넘어가세요.']
    },
    night: {
      good: ['밤에는 마음이 부드러워져요. 곁에 있는 사람에게 짧은 안부를 보내면 관계가 한 칸 올라갑니다.',
        '밤 기운이 차분해요. 내일 할 일을 세 줄만 적어 두면 아침이 가벼워집니다.',
        '밤에는 생각이 잘 정리돼요. 오늘 고마웠던 일 하나를 적어 두면 마음이 남습니다.'],
      mid: ['밤은 조용히 마무리하기 좋아요. 오늘 쓴 돈과 한 일을 한 줄씩 적어 보세요.',
        '밤에는 결정보다 정리가 잘 맞아요. 내일로 넘길 일은 미련 없이 넘기세요.',
        '밤 기운은 담백해요. 따뜻하게 씻고 조금 일찍 눕는 게 오늘의 좋은 선택입니다.'],
      care: ['밤에는 생각이 깊어져 서운한 마음이 커지기 쉬워요. 그 마음은 내일 아침에 다시 보세요.',
        '밤에는 화면을 조금 멀리하세요. 눈과 마음이 같이 쉬어야 내일이 편해집니다.',
        '밤 기운이 얇아요. 큰 결정은 내일로 미루고 일찍 눕는 쪽이 이깁니다.']
    }
  };

  /* ---------- 별자리 오늘: 피하면 좋은 것 ---------- */
  var SIGN_AVOID = {
    '불': ['기분이 오르는 대로 바로 결제하는 것', '말이 앞서서 결론부터 던지는 것', '약속을 두 개도 세 개도 겹쳐 잡는 것'],
    '흙': ['안전하다는 말만 믿고 큰 지출을 정하는 것', '바뀌는 일을 미루며 끝까지 버티는 것', '괜찮다는 말만 하고 속을 감추는 것'],
    '공기': ['생각만 하다 결정을 하루 미루는 것', '대화 중에 다른 사람 이야기를 옮기는 것', '새로 배우겠다는 결제를 충동으로 하는 것'],
    '물': ['기분이 가라앉을 때 혼자 오래 곱씹는 것', '서운한 마음을 그날 안에 말하지 않는 것', '마음 약한 날 선물로 위로하려는 것']
  };

  /* ---------- 별자리 오늘: 애정·인간관계 ---------- */
  var SIGN_LOVE_HEAD = {
    good: ['오늘은 마음이 잘 통해요 — 먼저 건네는 한마디가 관계를 올려요',
      '오늘은 눈이 마주치면 마음이 먼저 알아요',
      '오늘은 말투가 부드러워지는 날이에요'],
    mid: ['오늘은 잔잔한 날 — 곁에 있는 사람에게 안부 한 번이면 충분해요',
      '오늘은 마음이 조용해요. 익숙한 사이를 챙기면 좋은 날',
      '오늘은 대화가 무난하게 흘러요'],
    care: ['오늘은 마음이 예민해지기 쉬운 날이에요',
      '오늘은 말이 다르게 전해질 수 있어요 — 한 걸음씩 가세요',
      '오늘은 마음을 아껴도 괜찮은 날이에요']
  };
  var SIGN_LOVE_INDEX = {
    good: ['오늘은 마음이 잘 통해요. 먼저 건네는 한마디가 관계를 한 칸 올려 놓습니다.',
      '오늘은 눈이 마주치면 마음이 먼저 알아요. 짧게라도 표현하는 쪽이 이깁니다.',
      '오늘은 말투가 부드러워지는 날이에요. 고맙다는 말을 한 번 더 해 보세요.'],
    mid: ['오늘은 잔잔한 날이에요. 곁에 있는 사람에게 안부 한 번이면 충분합니다.',
      '오늘은 마음이 조용해요. 새로 다가가기보다 익숙한 사이를 챙기면 좋습니다.',
      '오늘은 대화가 무난하게 흘러요. 오래 이야기하는 것만으로 정이 쌓입니다.'],
    care: ['오늘은 마음이 예민해지기 쉬워요. 서두르면 오히려 멀어지니 한 걸음씩 가세요.',
      '오늘은 말이 다르게 전해질 수 있어요. 중요한 이야기는 직접 만나서 하세요.',
      '오늘은 마음을 아껴도 괜찮아요. 좋은 때에 자연스럽게 전해집니다.']
  };
  var SIGN_LOVE_FLOW = {
    '불': ['호감은 빠르게 올라가요. 다만 연락이 잦으면 상대가 숨이 찰 수 있으니 한 번씩 쉬어 주세요.',
      '오늘은 내가 먼저 말 거는 쪽이 잘 풀려요. 답장이 늦어도 서운해하지 마세요.'],
    '흙': ['천천히 쌓이는 쪽이 잘 맞아요. 오늘은 짧은 안부 하나가 오래 남습니다.',
      '연락은 적어도 한 번에 진심이 담겨요. 그게 상대에게는 크게 들립니다.'],
    '공기': ['대화가 잘 이어지는 날이에요. 재미있는 이야기 하나면 대화가 길게 갑니다.',
      '말로 마음을 만드는 날이에요. 다만 가벼운 농담이 지나치면 톤을 낮추세요.'],
    '물': ['마음이 깊게 움직여요. 오늘은 많이 말하지 않아도 통하는 사이가 있습니다.',
      '상대의 기분을 먼저 읽게 되는 날이에요. 그 마음을 말로 한 줄 남겨 보세요.']
  };
  var SIGN_LOVE_SAY = {
    '불': ['“오늘 생각났어. 잘 지내?” — 짧고 밝은 한마디가 오늘 제일 잘 먹혀요.',
      '“이번 주에 시간 되면 같이 밥 먹어요.” — 먼저 정하는 쪽이 이기는 날이에요.'],
    '흙': ['“밥은 챙겨 먹었어?” — 챙기는 한마디가 마음을 움직입니다.',
      '“지난번에 고마웠어. 다음엔 내가 살게.” — 오늘 이 말이 다음 만남을 만듭니다.'],
    '공기': ['“이거 보면 네 생각이 나서.” — 사진 한 장에 이 말을 붙이면 대화가 시작돼요.',
      '“요즘 어떤 게 재미있어?” — 묻는 말로 대화를 여는 게 잘 맞아요.'],
    '물': ['“말 안 해도 알 것 같아서.” — 오늘은 이 한마디가 오래 남습니다.',
      '“조금만 더 이야기해 줄래?” — 듣고 싶다는 말이 상대를 편하게 합니다.']
  };
  /* 오늘 기운이 내 별자리에 하는 일 → 관계 문장(合·生은 편안, 剋·沖은 조심) */
  var SAME_KEY = { 0: 'same', 1: 'yukhap', 2: 'hyung', 3: 'hae', 4: 'samhap' };
  function sameKeyOf(dd) { return SAME_KEY[dd] || 'plain'; }
  var SIGN_REL_DO = ['곁에 있는 사람에게 먼저 안부를 건네 보세요.',
    '고맙다는 말을 한 번 더 하면 관계가 한 칸 올라갑니다.',
    '서운한 마음은 그날 안에 짧게 말해 두세요.'];
  var SIGN_CARE_LINE = {
    '불': '불의 별자리와 만나면 서로 세게 나가다 부딪히기 쉬워요. 오늘은 한 번 양보하는 쪽이 이깁니다.',
    '흙': '흙의 별자리와는 확인하고 또 확인하려는 마음이 부딪혀요. 말을 짧게 하면 편해집니다.',
    '공기': '공기의 별자리와는 말이 자꾸 새는 쪽으로 흘러요. 약속은 문자로 남겨 두세요.',
    '물': '물의 별자리와는 서운한 마음이 안으로 쌓이기 쉬워요. 지금 느낀 감정을 그날 안에 꺼내세요.'
  };

  /* ---------- 별자리 오늘: 재물·일 ---------- */
  var SIGN_MONEY_HEAD = {
    good: ['오늘은 돈이 움직이는 날이에요 — 들어온 만큼 남기는 한 번을 하세요',
      '오늘은 청구·정산·계약을 꺼내기 좋은 날이에요',
      '오늘은 일이 돈으로 이어지는 날이에요'],
    mid: ['오늘은 큰 지출 없이 지나가면 남는 날이에요',
      '오늘은 계획한 지출만 하면 충분한 날',
      '오늘은 챙기는 쪽에 힘이 있는 날이에요'],
    care: ['오늘은 지갑을 반쯤 닫아 두는 게 좋아요',
      '오늘은 돈이 새기 쉬운 날 — 큰 결제는 하루 묵히세요',
      '오늘은 확인이 곧 돈이 되는 날이에요']
  };
  var SIGN_MONEY_INDEX = {
    good: ['오늘은 돈이 움직이는 쪽이에요. 들어오는 만큼 남기는 한 번을 같이 하세요.',
      '오늘은 청구·정산·계약을 꺼내기 좋은 날이에요. 미뤄 둔 돈 이야기가 잘 풀립니다.',
      '오늘은 일이 돈으로 이어져요. 해 둔 일을 정리해 값으로 바꿔 보세요.'],
    mid: ['오늘은 큰 지출 없이 지나가면 남는 날이에요. 작은 결제 하나만 참아 보세요.',
      '오늘은 계획한 지출만 하면 충분해요. 새로 시작하는 돈은 내일 다시 보세요.',
      '오늘은 챙기는 쪽에 힘이 있어요. 구독과 자동결제를 한 번 점검해 보세요.'],
    care: ['오늘은 지갑을 반쯤 닫아 두는 게 좋아요. 사고 싶은 건 장바구니에만 담으세요.',
      '오늘은 돈이 새기 쉬워요. 큰 결제와 투자는 하루만 묵히면 답이 달라집니다.',
      '오늘은 확인이 곧 돈이에요. 송금 전에 금액과 이름을 한 번 더 보세요.']
  };
  var SIGN_MONEY_TIME = {
    '불': ['돈 이야기는 오전에 꺼내면 잘 풀려요. 오후에는 지출이 커지기 쉬워요.',
      '오전에 정산과 결제를 끝내 두면 하루가 남습니다. 저녁 약속은 예산을 먼저 정하세요.'],
    '흙': ['큰 지출은 하루 묵히면 남아요. 오늘은 비교만 하고 결정은 내일로 미루세요.',
      '오후에 큰 지출을 정하지 마세요. 필요한 것만 사고 나머지는 적어 두세요.'],
    '공기': ['온라인 결제는 밤에 커져요. 오늘 밤에는 결제 앱을 닫아 두세요.',
      '오전에 구독과 자동결제를 점검하면 작은 돈이 새는 걸 막습니다.'],
    '물': ['기분이 가라앉는 시간에는 결제하지 마세요. 그 마음은 10분만 걸으면 가라앉습니다.',
      '저녁에는 마음이 약해져 선물 결제가 나오기 쉬워요. 오늘은 미뤄 두세요.']
  };
  var SIGN_MONEY_FOCUS = {
    '불': ['오늘의 키워드는 속도예요. 미루지 않고 하나씩 끝내면 돈이 남습니다.',
      '시작한 일을 끝까지 가져가는 게 오늘의 돈 버는 법이에요.'],
    '흙': ['오늘의 키워드는 정리예요. 서류와 영수증을 한곳에 모으면 새는 돈이 보입니다.',
      '한 번 시작한 관리를 오래 이어가는 게 오늘의 재물운입니다.'],
    '공기': ['오늘의 키워드는 연결이에요. 소개와 대화에서 기회가 옵니다.',
      '배운 것을 바로 써먹어 보세요. 아는 것이 오늘 값이 됩니다.'],
    '물': ['오늘의 키워드는 흐름이에요. 들어온 돈을 어디로 보낼지 먼저 정하세요.',
      '사람의 마음을 읽는 일이 오늘 재물로 이어집니다.']
  };
  var SIGN_MONEY_AVOID = {
    '불': ['오늘은 기분 좋은 날의 결제를 피하세요. 모임 2차와 과시용 지출이 새기 쉽습니다.',
      '새 취미 장비와 큰 단위 결제는 오늘 미뤄 두세요.'],
    '흙': ['가전·가구·집처럼 큰 지출은 세 곳을 비교한 뒤에 정하세요.',
      '안전하다는 말만 믿고 정하는 돈은 오늘 피하는 게 좋아요.'],
    '공기': ['구독과 강의 중복 결제를 피하세요. 안 쓸 것 같으면 오늘 정리하세요.',
      '정보를 사는 돈은 남지만 기분으로 사는 돈은 새요.'],
    '물': ['마음 약한 날의 선물 결제와 대신 내주는 돈을 피하세요.',
      '빌려주는 돈은 오늘 다음으로 미루세요.']
  };

  /* ---------- 별자리 이번 주 ---------- */
  var SIGN_WEEK_HEAD = {
    good: ['이번 주는 흐름이 내 편이에요 — 한 가지를 끝까지 밀어 보세요',
      '이번 주는 사람을 통해 풀리는 주예요'],
    mid: ['이번 주는 반 보 앞서 가는 주예요',
      '이번 주는 정리와 준비가 잘 맞는 주예요'],
    care: ['이번 주는 쉬어 가며 가는 주예요',
      '이번 주는 속도보다 확인이 이기는 주예요']
  };
  var SIGN_WEEK_FLOW = {
    good: ['이번 주는 문이 열려 있어요. 미뤄 둔 연락·신청·결제를 이번 주 안에 끝내면 다음 주가 가벼워집니다.',
      '이번 주는 결정이 빨라도 탈이 없어요. 마음먹은 일 하나를 월요일에 시작하면 금요일엔 모양이 됩니다.'],
    mid: ['이번 주는 무난하게 흘러요. 하던 일을 이어 가면 중간까지는 갑니다.',
      '이번 주는 크게 오르지도 내리지도 않아요. 대신 하나씩 정리하면 남는 주입니다.'],
    care: ['이번 주는 속도보다 확인이 이겨요. 약속과 금액을 한 번 더 보세요.',
      '이번 주는 기운이 얇아요. 무리하지 않고 잘 먹고 잘 자는 것만으로 충분합니다.']
  };
  var SIGN_WEEK_BEST = ['이날은 일이 손에 잡히고 사람도 잘 맞아요. 중요한 약속과 제안은 이날로 잡으세요.',
    '이날은 막혀 있던 일이 풀리는 날이에요. 미뤄 둔 전화 한 통을 이날 하세요.',
    '이날은 말이 잘 먹히는 날이에요. 부탁과 상담은 이날이 제일 좋습니다.'];
  var SIGN_WEEK_REST = ['이날은 기운이 얇아요. 큰 결정을 피하고 일찍 쉬면 다음 날이 편해집니다.',
    '이날은 말이 부딪히기 쉬워요. 중요한 대화는 다음 날로 미루세요.',
    '이날은 손이 많이 가는 날이에요. 해야 할 일을 절반으로 줄여 잡으세요.'];
  var SIGN_WEEK_WORK = {
    '불': ['일은 앞에서 끌고 가는 쪽이 잘 풀려요. 이번 주는 먼저 손드는 사람이 이깁니다.',
      '발표·영업·콘텐츠처럼 사람을 향한 일에 힘을 쓰면 결과가 남아요.'],
    '흙': ['쌓아 올리는 일이 잘 맞아요. 이번 주는 정리와 마무리에 힘을 쓰세요.',
      '한 번 잡은 일을 오래 지키는 게 이번 주의 무기예요.'],
    '공기': ['기획·정리·전달이 잘 풀려요. 이번 주는 아이디어를 문서로 만드세요.',
      '사람과 사람을 잇는 역할이 이번 주 빛을 봅니다.'],
    '물': ['사람 마음을 읽는 일이 잘 맞아요. 이번 주는 돌보고 정리하는 쪽에 힘을 쓰세요.',
      '혼자 깊이 파는 일이 성과로 이어지는 주예요.']
  };
  var SIGN_WEEK_REL = {
    '불': ['관계는 먼저 인사하는 쪽이 이겨요. 이번 주는 한 번 더 웃어 주세요.',
      '가까운 사이일수록 말투를 부드럽게. 이번 주는 그게 제일 큰 힘입니다.'],
    '흙': ['관계는 천천히 쌓이는 쪽이 잘 맞아요. 이번 주는 약속을 작게 잡고 꼭 지키세요.',
      '챙기는 말 한마디가 이번 주 관계를 데웁니다.'],
    '공기': ['대화가 잘 통하는 주예요. 소개와 모임에서 좋은 인연이 붙습니다.',
      '말로 푸는 게 잘 맞아요. 서운한 건 그날 안에 한 문장으로 꺼내세요.'],
    '물': ['마음이 오가는 주예요. 이번 주는 곁에 있는 사람을 먼저 챙기세요.',
      '상대의 기분을 먼저 읽게 돼요. 그 마음을 말로 남겨 두면 관계가 깊어집니다.']
  };
  var SIGN_WEEK_DO = {
    '불': '이번 주에는 미뤄 둔 연락 한 통과 결제 하나를 월요일에 끝내 두세요. 그게 한 주를 바꿉니다.',
    '흙': '이번 주에는 책상과 서류를 한 번 정리하세요. 그 자리에서 다음 할 일이 보입니다.',
    '공기': '이번 주에는 배운 것을 한 장으로 정리해 두세요. 다음 기회에 그대로 쓰입니다.',
    '물': '이번 주에는 잠을 30분 더 자세요. 그게 이번 주 가장 큰 성과입니다.'
  };

  /* ---------- 별자리 이번 달 ---------- */
  var SIGN_MONTH_HEAD = {
    good: ['이번 달은 흐름이 크게 열려요 — 미뤄 둔 일을 꺼낼 달입니다',
      '이번 달은 사람을 통해 풀리는 달이에요'],
    mid: ['이번 달은 반 보 앞서 가는 달이에요',
      '이번 달은 정리와 준비가 잘 맞는 달이에요'],
    care: ['이번 달은 내실을 다지는 달이에요 — 서두르지 마세요',
      '이번 달은 확인이 약이 되는 달이에요']
  };
  var SIGN_MONTH_FLOW = {
    good: ['이번 달은 문이 열려 있어요. 새로 시작하는 일 하나를 정해 밀어붙이면 달 말에 모양이 됩니다.',
      '이번 달은 결정이 빨라도 탈이 없어요. 미뤄 둔 계약·신청·정산을 이번 달에 끝내세요.'],
    mid: ['이번 달은 무난하게 흐르는 달이에요. 하던 일을 이어 가며 하나씩 정리하면 남습니다.',
      '이번 달은 크게 벌이기보다 챙기는 쪽이 이득이에요. 새 일은 하나만 정하세요.'],
    care: ['이번 달은 판이 조금 흔들려요. 이사·이직·큰 계약은 하루만 더 생각하세요.',
      '이번 달은 기운이 얇아요. 무리하지 않고 몸을 먼저 챙기면 달 말이 편해집니다.']
  };
  var SIGN_PHASE = {
    good: ['이 시기에는 일이 손에 잡혀요. 중요한 약속과 제안은 이때 잡으세요.',
      '이 시기는 결정이 빨라도 탈이 없어요. 미뤄 둔 일을 꺼내면 잘 풀립니다.',
      '이 시기에는 사람도 일도 나를 향해 웃어요. 먼저 다가가면 두 배로 돌아옵니다.'],
    mid: ['이 시기는 무난해요. 하던 일을 이어 가면 중간까지는 갑니다.',
      '이 시기는 확인과 정리에 잘 맞아요. 작은 일을 끝내 두면 다음 시기가 편합니다.',
      '이 시기는 크게 오르지도 내리지도 않아요. 그래서 마음이 편한 시기입니다.'],
    care: ['이 시기는 속도를 늦추는 게 좋아요. 큰 결정은 다음 시기로 넘기세요.',
      '이 시기는 말이 부딪히기 쉬워요. 약속과 금액을 한 번 더 확인하세요.',
      '이 시기는 기운이 얇아요. 잘 먹고 일찍 자는 것만으로 충분합니다.']
  };
  var SIGN_PHASE_TIP = {
    1: ['달 초에는 새로 시작하는 일을 꺼내기 좋아요.', '달 초에는 지난달에 정리한 것을 바탕으로 첫걸음을 떼 보세요.'],
    2: ['달 중순에는 사람을 만나고 확인하는 일이 잘 풀려요.', '달 중순에는 미뤄 둔 연락과 약속을 한 번에 정리하세요.'],
    3: ['달 말에는 마무리와 정산이 잘 맞아요.', '달 말에는 벌인 일을 닫고 다음 달 준비를 하세요.']
  };
  var SIGN_MONTH_KEY = {
    '불': ['이번 달 챙길 한 가지는 속도예요. 미루지 않고 하나씩 끝내면 달 말에 남습니다.',
      '이번 달은 시작한 일을 끝까지 가져가는 게 제일 큰 재물입니다.'],
    '흙': ['이번 달 챙길 한 가지는 정리예요. 서류와 돈의 흐름을 한 장에 적어 보세요.',
      '이번 달은 한 번 시작한 관리를 오래 이어가는 게 힘입니다.'],
    '공기': ['이번 달 챙길 한 가지는 기록이에요. 배운 것을 한 장으로 남기면 다음 돈벌이가 됩니다.',
      '이번 달은 말과 글로 남기는 사람이 이깁니다.'],
    '물': ['이번 달 챙길 한 가지는 쉼이에요. 잠과 물을 먼저 챙기면 나머지가 따라옵니다.',
      '이번 달은 마음을 정리하는 시간을 먼저 두세요. 그게 다음 달의 힘이 됩니다.']
  };

  /* ---------- 이번 주 · 이번 달 날짜 계산 ---------- */
  function weekOf(now) {
    var off = (now.getDay() + 6) % 7;
    var out = [], i, d;
    for (i = 0; i < 7; i++) {
      d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - off + i);
      out.push(gzOfDate(d.getFullYear(), d.getMonth() + 1, d.getDate()));
    }
    return out;
  }
  function monthDays(now) {
    var y = now.getFullYear(), m = now.getMonth() + 1;
    var last = new Date(y, m, 0).getDate(), out = [], d;
    for (d = 1; d <= last; d++) out.push(gzOfDate(y, m, d));
    return out;
  }
  function dayScoreSet(sign, gz) {
    var tot = signDayScore(sign, gz);
    var j = function (k) { return (TR.hash('ss|' + gz.key + '|' + sign.key + '|' + k) % 9) - 4; };
    return { tot: tot, work: clampN(tot + 1 + j('w'), 55, 97), money: clampN(tot - 1 + j('m'), 54, 97), rel: clampN(tot + 2 + j('r'), 55, 97) };
  }
  function daysKo(list) {
    return list.map(function (x) { return x.m + '월 ' + x.d + '일'; }).join(' · ');
  }
  function daysSp(list) {
    return list.map(function (x) { return sp(x.m + '월 ' + x.d + '일'); }).join(' · ');
  }

  /* 화면 문장은 한 문장씩 제 칸에 담습니다 — 다국어 번역이 문장 단위로 정확히 되도록. */
  function sp(t) { return '<span>' + t + '</span>'; }
  function gzKickerHtml(gz, sign) {
    var wd = WEEK_FULL[new Date(gz.y, gz.m - 1, gz.d).getDay()];
    return sp(gz.m + '월 ' + gz.d + '일') + ' · ' + sp(wd) + ' · ' + sp(gzLabel(gz)) + ' · ' + sign.symbol + ' ' + sp(sign.name);
  }

  /* ---------- 카드 1: 오늘의 별자리 총운 ---------- */
  function qSignToday(cur) {
    var sign = signByKey(cur), t = signTodayBase(sign), gz = t.gz;
    var rng = rngOf('sg|' + gz.key + '|' + sign.key + '|today');
    var p5 = band5(t.tot);
    var color = pickR(rng, C.LUCKY_COLORS), num = pickR(rng, C.LUCKY_NUMS), dir = pickR(rng, C.LUCKY_DIRS);
    var luckTime = pickR(rng, DAY_TIMES);
    var noble = nobleSign(sign, gz), guard = guardSign(sign, gz);
    var mineEl = signEl5(sign);
    var times = SIGN_TIME_BANDS.map(function (band) {
      var tone = signTimeTone(signTimeDd(sign, band));
      return { label: band.label, line: pickR(rng, SIGN_TIME_LINE[band.key][tone]) };
    });
    var elLine = trFill('오늘 일진 {gz} · {el} 기운이에요.', { gz: gzLabel(gz), el: elTag(gz.zhiEl) })
      + ' ' + sp(pickR(rng, SIGN_DAY_EL[t.dd])) + ' ' + sp(pickR(rng, DAY_GENERAL[p5]));
    var warm = t.tot >= 86 ? '오늘은 별자리 흐름이 내 편이에요. 미뤄 둔 일 하나를 <b>오늘 안에</b> 끝내 보세요.'
      : t.tot >= 76 ? '오늘은 반 보 앞서 가는 날이에요. <b>한 가지만 확실히</b> 해 두면 충분합니다.'
        : '조금 천천히 가도 괜찮은 날이에요. 좋지 않은 날이 아니라 <b>충전하는 날</b>이라고 생각하세요.';
    return {
      kicker: koDate(gz) + ' · ' + gzLabel(gz) + ' · ' + sign.symbol + ' ' + sign.name,
      kickerHtml: gzKickerHtml(gz, sign),
      h1: rotPick(gz, 'sgtot|' + sign.key, DAY_HEAD[p5]),
      score: t.tot, scoreLabel: '오늘의 별자리 지수', stars: starsOf(t.tot),
      meters: [{ k: '총운', v: t.tot }, { k: '애정', v: t.love }, { k: '재물', v: t.money }, { k: '컨디션', v: t.health }],
      chips: ['#' + sign.name, '#오늘의운세', '#' + color, '#' + sign.planet],
      blocks: [
        { i: '🌟', t: '오늘의 별자리 기운', p: elLine },
        { i: '🍀', t: '오늘의 행운 포인트', p: '<b>행운의 색</b> ' + sp(color) + ' · <b>숫자</b> ' + sp(num) + ' · <b>방향</b> ' + sp(dir) + ' · <b>황금 시간</b> ' + sp(luckTime) + '<br><b>별자리 귀인</b> ' + noble.symbol + ' ' + sp(noble.name) + '<br>' + sp(pairLine(sign.el, noble.el)) },
        { i: '🌅', t: times[0].label, p: times[0].line },
        { i: '🌞', t: times[1].label, p: times[1].line },
        { i: '🌙', t: times[2].label, p: times[2].line },
        { i: '🤝', t: '오늘 조심할 별자리', p: guard.symbol + ' ' + sp(guard.name) + ' — ' + sp(SIGN_CARE_LINE[guard.el] || SIGN_CARE_LINE['물']) },
        { i: '🚫', t: '오늘 피하면 좋은 것', p: pickR(rng, SIGN_AVOID[sign.el]) }
      ],
      warm: warm,
      note: '재미와 참고로 보는 운세입니다. 오늘 하루는 내가 만드는 거예요.'
    };
  }

  /* ---------- 카드 2: 오늘의 별자리 애정·인간관계 ---------- */
  function qSignTodayLove(cur) {
    var sign = signByKey(cur), t = signTodayBase(sign), gz = t.gz;
    var rng = rngOf('sgl|' + gz.key + '|' + sign.key);
    var b = signBand(t.love);
    var noble = nobleSign(sign, gz), guard = guardSign(sign, gz);
    var meet = clampN(t.love + 3 - (t.dd === 3 ? 4 : 0), 55, 97);
    var keep = clampN(t.love + 4 - (t.dd === 2 ? 5 : 0), 54, 96);
    var bestTime = pickR(rng, DAY_TIMES);
    return {
      kicker: koDate(gz) + ' · ' + sign.symbol + ' ' + sign.name + ' · ' + '인연',
      kickerHtml: sp(gz.m + '월 ' + gz.d + '일') + ' · ' + sign.symbol + ' ' + sp(sign.name) + ' · ' + sp('인연'),
      h1: pickR(rng, SIGN_LOVE_HEAD[b]),
      score: t.love, scoreLabel: '오늘의 애정·대인 지수', stars: starsOf(t.love),
      meters: [{ k: '대화 온도', v: t.love }, { k: '새 인연', v: meet }, { k: '오래 가기', v: keep }],
      chips: ['#' + sign.name, '#애정운', '#인간관계', '#' + sign.planet],
      blocks: [
        { i: '💬', t: '오늘의 애정·대인 지수', p: pickR(rng, SIGN_LOVE_INDEX[b]) },
        { i: '🤍', t: '호감과 연락의 흐름', p: sp(pickR(rng, SIGN_LOVE_FLOW[sign.el])) + ' ' + sp(REL_LOVE[sameKeyOf(t.dd)]) },
        { i: '💞', t: '오늘 케미 좋은 별자리', p: noble.symbol + ' ' + sp(noble.name) + ' — ' + sp(pairLine(sign.el, noble.el)) },
        { i: '😅', t: '오늘 조심할 별자리', p: guard.symbol + ' ' + sp(guard.name) + ' — ' + sp(SIGN_CARE_LINE[guard.el] || SIGN_CARE_LINE['물']) },
        { i: '🌸', t: '오늘 건네면 좋은 한마디', p: pickR(rng, SIGN_LOVE_SAY[sign.el]) },
        { i: '⏰', t: '연락하기 좋은 시간', p: trFill('오늘 마음을 꺼내기 좋은 시간은 {t}이에요. 길게 쓰지 말고 한두 줄이면 충분합니다.', { t: bestTime }) },
        { i: '🌱', t: '오늘 관계를 위해 한 가지', p: pickR(rng, SIGN_REL_DO) }
      ],
      warm: t.love >= 86 ? '오늘은 마음이 잘 통해요. <b>먼저 건네는 한마디</b>가 관계를 한 칸 올려 놓습니다.'
        : t.love >= 76 ? '오늘은 곁에 있는 사람을 챙기면 좋은 날이에요. <b>짧은 안부</b> 하나면 충분합니다.'
          : '오늘은 서두르지 않아도 괜찮아요. 마음을 아껴 두면 더 좋은 때에 자연스럽게 전해집니다.',
      note: '재미로 보는 운세예요. 나와 다른 사람을 이해하는 데 써 보세요.'
    };
  }

  /* ---------- 카드 3: 오늘의 별자리 재물·일운 ---------- */
  function qSignTodayMoney(cur) {
    var sign = signByKey(cur), t = signTodayBase(sign), gz = t.gz;
    var rng = rngOf('sgm|' + gz.key + '|' + sign.key);
    var b = signBand(Math.min(t.money, t.work));
    var spend = SIGN_SPEND[sign.el] || SIGN_SPEND['흙'];
    var deal = clampN(t.money + (t.dd === 4 || t.dd === 1 ? 4 : 0) - (t.dd === 3 ? 5 : 0), 55, 97);
    var keep = clampN(t.money - 3 + (sign.el === '흙' ? 3 : 0), 52, 96);
    return {
      kicker: koDate(gz) + ' · ' + sign.symbol + ' ' + sign.name + ' · ' + '돈과 일',
      kickerHtml: sp(gz.m + '월 ' + gz.d + '일') + ' · ' + sign.symbol + ' ' + sp(sign.name) + ' · ' + sp('돈과 일'),
      h1: pickR(rng, SIGN_MONEY_HEAD[b]),
      score: t.money, scoreLabel: '오늘의 재물·일 지수', stars: starsOf(t.money),
      meters: [{ k: '들어오는 돈', v: t.money }, { k: '남는 돈', v: keep }, { k: '계약·협상', v: deal }],
      chips: ['#' + sign.name, '#재물운', '#일운', '#' + sign.el + ' 기운'],
      blocks: [
        { i: '💰', t: '오늘의 재물·일 지수', p: pickR(rng, SIGN_MONEY_INDEX[b]) },
        { i: '⏰', t: '돈이 움직이는 타이밍', p: pickR(rng, SIGN_MONEY_TIME[sign.el]) },
        { i: '👛', t: '지갑 단속 포인트', p: spend.hole },
        { i: '🪴', t: '돈이 모이는 습관', p: spend.habit },
        { i: '🎯', t: '오늘의 집중 키워드', p: sign.kw.map(function (k) { return sp(k); }).join(' · ') + '<br>' + sp(pickR(rng, SIGN_MONEY_FOCUS[sign.el])) },
        { i: '🚫', t: '피해야 할 지출', p: pickR(rng, SIGN_MONEY_AVOID[sign.el]) },
        { i: '📌', t: '오늘 일에서 한 가지', p: trFill('{kw} 쪽으로 한 걸음만 더 가 보세요. 오늘은 그 한 걸음이 결과로 남습니다.', { kw: sign.kw[1] }) }
      ],
      warm: t.money >= 86 ? '오늘은 돈이 움직이는 날이에요. 들어오는 것만큼 <b>남기는 한 번</b>을 같이 하면 이번 주가 든든해집니다.'
        : t.money >= 76 ? '오늘은 챙기는 쪽에 힘이 있어요. <b>작은 지출 하나</b>만 막아도 하루가 남습니다.'
          : '오늘은 벌기보다 지키는 날이에요. 큰 결제를 하루만 묵히면 그 돈이 그대로 남아요.',
      note: '재미로 보는 운세예요. 큰 지출은 하루 묵혀 결정하세요.'
    };
  }

  /* ---------- 카드 4: 이번 주 별자리 운세 ---------- */
  function qSignWeek(cur) {
    var sign = signByKey(cur), now = new Date();
    var days = weekOf(now);
    var set = days.map(function (gz) { return { gz: gz, s: dayScoreSet(sign, gz) }; });
    var avg = Math.round(set.reduce(function (a, x) { return a + x.s.tot; }, 0) / set.length);
    var avgWork = Math.round(set.reduce(function (a, x) { return a + x.s.work; }, 0) / set.length);
    var avgMoney = Math.round(set.reduce(function (a, x) { return a + x.s.money; }, 0) / set.length);
    var avgRel = Math.round(set.reduce(function (a, x) { return a + x.s.rel; }, 0) / set.length);
    /* 가장 빛나는 요일 = 이번 주 최고점, 숨 고를 요일 = 최저점.
       점수가 같으면 일·관계 점수로 한 번 더 가립니다(빛나는 쪽은 일이 나은 날, 쉬는 쪽은 관계가 낮은 날). */
    var best = set[0], rest = set[0];
    set.forEach(function (x) {
      if (x.s.tot > best.s.tot || (x.s.tot === best.s.tot && x.s.work > best.s.work)) best = x;
      if (x.s.tot < rest.s.tot || (x.s.tot === rest.s.tot && x.s.rel < rest.s.rel)) rest = x;
    });
    var rng = rngOf('sgw|' + days[0].key + '|' + sign.key);
    var b = signBand(avg);
    var rows = set.map(function (x) {
      var mark = x.gz.key === best.gz.key ? '🥇 ' : x.gz.key === rest.gz.key ? '😮‍💨 ' : '';
      return '<div class="rk' + (x.gz.key === best.gz.key ? ' me' : '') + '"><span class="n">' + x.gz.d + '</span><span class="nm">' + mark + x.gz.wd + '</span><span class="sc">' + x.s.tot + '</span></div>';
    }).join('');
    return {
      kicker: days[0].m + '월 ' + days[0].d + '일 ~ ' + days[6].m + '월 ' + days[6].d + '일 · ' + sign.symbol + ' ' + sign.name,
      kickerHtml: sp(days[0].m + '월 ' + days[0].d + '일') + ' – ' + sp(days[6].m + '월 ' + days[6].d + '일') + ' · ' + sign.symbol + ' ' + sp(sign.name),
      h1: pickR(rng, SIGN_WEEK_HEAD[b]),
      score: avg, scoreLabel: '이번 주 별자리 지수', stars: starsOf(avg),
      meters: [{ k: '주간 총운', v: avg }, { k: '일', v: avgWork }, { k: '재물', v: avgMoney }, { k: '관계', v: avgRel }],
      chips: ['#' + sign.name, '#이번주운세', '#' + sign.el + ' 기운'],
      blocks: [
        { i: '🌈', t: '이번 주 별자리 흐름', p: pickR(rng, SIGN_WEEK_FLOW[b]) },
        { i: '🥇', t: '이번 주 가장 빛나는 요일', p: '<b>' + sp(best.gz.wd) + '</b> ' + sp(best.gz.m + '월 ' + best.gz.d + '일') + ' · ' + sp(best.s.tot + '점') + ' · ' + sp('이번 주 최고점') + '<br>' + sp(pickR(rng, SIGN_WEEK_BEST)) },
        { i: '😮‍💨', t: '이번 주 숨 고를 요일', p: '<b>' + sp(rest.gz.wd) + '</b> ' + sp(rest.gz.m + '월 ' + rest.gz.d + '일') + ' · ' + sp(rest.s.tot + '점') + ' · ' + sp('이번 주 가장 낮은 점수') + '<br>' + sp(pickR(rng, SIGN_WEEK_REST)) },
        { i: '💼', t: '이번 주 일·재물 포인트', p: pickR(rng, SIGN_WEEK_WORK[sign.el]) },
        { i: '💗', t: '이번 주 관계 포인트', p: pickR(rng, SIGN_WEEK_REL[sign.el]) },
        { i: '📌', t: '이번 주에 한 가지', p: SIGN_WEEK_DO[sign.el] }
      ],
      extra: '<div class="acc" style="margin-top:14px"><details open><summary>요일별 기운 보기</summary><div class="acc-body"><div class="rk-list">' + rows + '</div><p class="note" style="margin-top:8px">요일마다 그날의 일진과 내 별자리를 비교한 점수예요. 점수가 낮은 날은 쉬어 가는 날로 쓰면 됩니다.</p></div></details></div>',
      warm: avg >= 86 ? '이번 주는 흐름이 내 편이에요. <b>가장 빛나는 요일</b>에 중요한 일을 몰아 보세요.'
        : avg >= 76 ? '이번 주는 반 보 앞서 가요. <b>베스트 데이 하나</b>만 잘 써도 한 주가 남습니다.'
          : '이번 주는 조금 천천히 가는 게 좋아요. <b>숨 고를 요일</b>에 잘 쉬면 다음 주가 가벼워집니다.',
      note: '재미와 참고로 보는 운세입니다. 요일 점수는 그날 일진과 내 별자리의 관계로 계산해요.'
    };
  }

  /* ---------- 카드 5: 이번 달 별자리 운세 ---------- */
  function qSignMonth(cur) {
    var sign = signByKey(cur), now = new Date();
    var all = monthDays(now), i;
    var scored = all.map(function (gz) { var s = signDayScore(sign, gz); return { gz: gz, s: s }; });
    var avg = Math.round(scored.reduce(function (a, x) { return a + x.s; }, 0) / scored.length);
    var love = clampN(avg + (TR.hash('sml|' + sign.key + '|' + now.getMonth()) % 11) - 5, 56, 96);
    var money = clampN(avg + (TR.hash('smm|' + sign.key + '|' + now.getMonth()) % 11) - 6, 54, 96);
    var health = clampN(avg + (TR.hash('smh|' + sign.key + '|' + now.getMonth()) % 9) - 4, 58, 96);
    var bestDays = scored.slice().sort(function (a, b) { return b.s - a.s; }).slice(0, 3).sort(function (a, b) { return a.gz.d - b.gz.d; });
    var careDays = scored.slice().sort(function (a, b) { return a.s - b.s; }).slice(0, 2).sort(function (a, b) { return a.gz.d - b.gz.d; });
    function phase(start, end) {
      var pick = scored.filter(function (x) { return x.gz.d >= start && x.gz.d <= end; });
      var mid = pick[Math.floor(pick.length / 2)] || pick[0];
      return { avg: Math.round(pick.reduce(function (a, x) { return a + x.s; }, 0) / pick.length), gz: mid.gz };
    }
    var p1 = phase(1, 10), p2 = phase(11, 20), p3 = phase(21, 31);
    var rng = rngOf('sgmon|' + now.getFullYear() + '-' + (now.getMonth() + 1) + '|' + sign.key);
    var b = signBand(avg);
    var ph = function (p, no) {
      var pool = SIGN_PHASE[signBand(p.avg)];
      var tip = SIGN_PHASE_TIP[no];
      var tipNo = (p.avg + no) % tip.length;
      return sp(tip[tipNo]) + ' ' + sp(pool[no - 1])
        + ' ' + sp(trFill('가운데 날의 일진은 {gz}이에요.', { gz: gzLabel(p.gz) }));
    };
    return {
      kicker: now.getFullYear() + '년 ' + (now.getMonth() + 1) + '월 · ' + sign.symbol + ' ' + sign.name,
      kickerHtml: sp(now.getFullYear() + '년 ' + (now.getMonth() + 1) + '월') + ' · ' + sign.symbol + ' ' + sp(sign.name),
      h1: pickR(rng, SIGN_MONTH_HEAD[b]),
      score: avg, scoreLabel: '이번 달 별자리 지수', stars: starsOf(avg),
      meters: [{ k: '월간 총운', v: avg }, { k: '애정', v: love }, { k: '재물', v: money }, { k: '건강', v: health }],
      chips: ['#' + sign.name, '#이번달운세', '#' + (now.getMonth() + 1) + '월', '#' + sign.el + ' 기운'],
      blocks: [
        { i: '🌙', t: '이번 달 별자리 총운', p: pickR(rng, SIGN_MONTH_FLOW[b]) },
        { i: '🌱', t: '상순 · 1일–10일', p: ph(p1, 1) },
        { i: '🌿', t: '중순 · 11일–20일', p: ph(p2, 2) },
        { i: '🍂', t: '하순 · 21일–말일', p: ph(p3, 3) },
        { i: '🌟', t: '이번 달 좋은 날', p: daysSp(bestDays.map(function (x) { return x.gz; })) + '<br>' + sp('이 날에 중요한 약속·계약·부탁을 잡으면 잘 풀려요.') },
        { i: '🍃', t: '이번 달 조심할 날', p: daysSp(careDays.map(function (x) { return x.gz; })) + '<br>' + sp('큰 결정과 큰 지출은 이 날을 피하고, 정리와 휴식으로 쓰면 좋아요.') },
        { i: '📌', t: '이번 달 챙겨야 할 한 가지', p: pickR(rng, SIGN_MONTH_KEY[sign.el]) },
        { i: '🪐', t: '이번 달 나를 살리는 것', p: '<b>수호행성</b> ' + sp(sign.planet) + ' · <b>탄생석</b> ' + sp(sign.stone) + '<br>' + sp('이 둘을 곁에 두면 마음이 정리됩니다.') }
      ],
      warm: avg >= 86 ? '이번 달은 흐름이 크게 열려 있어요. <b>좋은 날</b>에 중요한 일을 몰아 보세요.'
        : avg >= 76 ? '이번 달은 반 보 앞서 가요. <b>상순·중순·하순</b>의 결이 다르니 좋은 시기에 힘을 쓰세요.'
          : '이번 달은 내실을 다지는 달이에요. 서두르지 않으면 달 말에 남는 게 있습니다.',
      note: '재미와 참고로 보는 운세입니다. 날짜 점수는 그날 일진과 내 별자리의 관계로 계산해요.'
    };
  }

  function dailyQuick(card, isZhi, cur) {
    if (card.id === 'signToday') return qSignToday(cur);
    if (card.id === 'signTodayLove') return qSignTodayLove(cur);
    if (card.id === 'signTodayMoney') return qSignTodayMoney(cur);
    if (card.id === 'signWeek') return qSignWeek(cur);
    if (card.id === 'signMonth') return qSignMonth(cur);

    if (card.id === 'yearRank') {
      var sg = signByKey(cur);
      var list = C.SIGN.map(function (s) { return { s: s, v: signYearScore(s, YEAR_AHEAD) }; });
      list.sort(function (a, b) { return b.v - a.v; });
      var me = list.filter(function (x) { return x.s.key === sg.key; })[0];
      var rank = list.indexOf(me) + 1;
      var bd = band3(me.v);
      var head2 = rank <= 3 ? '올해 별자리 운세 ' + rank + '위 — 흐름이 나를 밀어 줘요'
        : me.v >= 86 ? '올해 ' + rank + '위 — 흐름이 좋아요, 한 번 더 밀어붙이면 됩니다'
          : rank <= 8 ? '올해 ' + rank + '위 — 중간에서 확실히 챙기면 좋아요'
            : '올해 ' + rank + '위 — 내실을 다지는 해예요';
      var mm = monthPicks(SIGN_EL5[sg.el] || '토', YEAR_AHEAD, 3);
      var rankRows = list.map(function (x, i) {
        return '<div class="rk' + (x.s.key === sg.key ? ' me' : '') + '"><span class="n">' + (i + 1) + '</span><span class="nm">' + x.s.symbol + ' ' + x.s.name + '</span><span class="sc">' + x.v + '</span></div>';
      }).join('');
      return {
        kicker: YEAR_AHEAD + '년 별자리 총운 · ' + sg.symbol + ' ' + sg.name,
        h1: head2, score: me.v, scoreLabel: '올해 흐름 지수', stars: starsOf(me.v),
        chips: ['#' + YEAR_AHEAD, '#' + rank + '위', '#' + sg.name],
        blocks: [
          { i: '🏅', t: '올해의 별자리 TOP 3', p: list.slice(0, 3).map(function (x) { return x.s.symbol + ' ' + x.s.name + ' ' + x.v + '점'; }).join(' · ') + ' — 좋은 순서대로 흐름이 열려요. ' + (list.slice(0, 3).some(function (x) { return x.s.key === sg.key; }) ? '내 별자리도 그 안에 있어요.' : '내 별자리는 ' + rank + '위, ' + sg.name + '만의 페이스로 가면 됩니다.') },
          { i: '🌈', t: '잘 풀리는 시기', p: monthsKo(mm.best) + ' — 이 달에 미뤄 둔 일을 시작하면 잘 풀려요. ' + (mm.care.length ? monthsKo(mm.care) + '은 쉬어 가는 달이에요.' : '') },
          { i: '🧭', t: '올해 쓰는 법', p: { high: '벌리는 해예요. 새 일을 하나만 정해서 밀어붙이세요. 두 개를 벌이면 둘 다 어려워져요.', good: '좋은 달에 벌이고 쉬는 달에 정리하세요. 그 리듬만 지켜도 한 해가 가볍게 지나가요.', mid: '잘 풀리는 달에 한 번 더 움직이면 돼요. 아닌 달에는 모으는 쪽에 집중하세요.', low: '내실을 다지는 해예요. 새로 벌이기보다 지금 가진 걸 단단히 다듬으면 다음 해가 편해요.' }[bd] }
        ],
        extra: '<div class="acc" style="margin-top:14px"><details><summary>12별자리 올해 순위 전부 보기</summary><div class="acc-body"><div class="rk-list">' + rankRows + '</div><p class="note" style="margin-top:8px">재미로 보는 순위예요. 내 별자리 순위가 낮아도 마음 쓰지 마세요.</p></div></details></div>',
        warm: '순위는 오늘의 출발점일 뿐이에요. <b>잘 풀리는 달에 한 번 더</b>, 그거면 충분해요.',
        note: '재미와 참고로 보는 운세입니다.'
      };
    }

    if (card.id === 'match') {
      var my = signByKey(cur);
      var goods = GOOD_EL[my.el] || [];
      var pool = C.SIGN.filter(function (s) { return s.key !== my.key && goods.indexOf(s.el) >= 0; });
      pool.sort(function (a, b) { return (TR.hash('cm' + my.key + a.key) % 100) - (TR.hash('cm' + my.key + b.key) % 100); });
      var top3 = pool.slice(0, 3);
      var bad = C.SIGN.filter(function (s) { return s.el === BAD_EL[my.el]; }).slice(0, 2);
      var mets = top3.map(function (s, i) { return { k: s.symbol + ' ' + s.name, v: 92 - i * 5, c: ['#DB5C7B', '#E9A23B', '#8B6BD6'][i] }; });
      return {
        kicker: '별자리 궁합 · ' + my.symbol + ' ' + my.name, h1: '나랑 찰떡인 별자리는 ' + top3.map(function (s) { return s.name; }).join(', '),
        score: null, stars: null, meters: mets, chips: ['#찰떡궁합', '#' + my.el + ' 기운', '#' + my.kw[0]],
        blocks: [
          { i: '💞', t: '찰떡 별자리 Top 3', p: top3.map(function (s) { return s.symbol + ' ' + s.name + ' — ' + pairLine(my.el, s.el); }).join(' ') },
          { i: '😅', t: '삐걱거리는 별자리', p: bad.length ? bad.map(function (s) { return s.symbol + ' ' + s.name; }).join(', ') + ' — 결이 반대라 처음엔 서로가 이해되지 않을 수 있어요. 다르다는 것뿐이지 잘못된 건 아니에요. 상대의 방식을 바꾸려 하지 말고 이유를 물어보면 오히려 배울 게 많은 사이가 돼요.' : '특별히 부딪히는 별자리는 드물어요. 대신 익숙해지면 무심해지기 쉬우니 표현을 아끼지 마세요.' },
          { i: '💡', t: '내 연애 습관', p: signByKey(cur).text.split('. ')[0] + '. 이 결을 알면 상대를 고를 때 훨씬 편해져요.' }
        ],
        warm: '별자리 궁합은 <b>시작을 편하게 만드는 지도</b>예요. 결국 사람이 답입니다.',
        note: '재미로 보는 궁합이에요. 나와 다른 사람을 이해하는 데 써 보세요.'
      };
    }

    if (card.id === 'sMoney') {
      var sm = signByKey(cur);
      var rr = rngOf(dayKey() + '|money|' + cur);
      var mStar = 1 + Math.floor(rr() * 5);
      var sp = SIGN_SPEND[sm.el] || SIGN_SPEND['흙'];
      var mBetter = { 5: '오늘은 돈이 들어오는 날이에요. 미뤄 둔 청구·정산을 오늘 처리하세요.', 4: '작은 수입이 생길 수 있어요. 들어온 돈의 10%는 먼저 떼어 두세요.', 3: '무난한 날이에요. 계획한 지출만 하면 남아요.', 2: '충동 결제가 나오기 쉬워요. 장바구니에만 넣고 오늘은 닫으세요.', 1: '지출을 줄이는 게 돈 버는 일이에요. 오늘은 결제 앱을 닫아 두세요.' }[mStar];
      return {
        kicker: '별자리 재물운 · ' + dateStr(), h1: sp.head,
        score: 58 + mStar * 8, scoreLabel: '오늘의 돈 지수', stars: mStar, chips: ['#' + sm.name, '#재물운', '#' + sm.el + ' 기운'],
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: sp.hole },
          { i: '💰', t: '돈이 모이는 습관', p: sp.habit },
          { i: '📅', t: '이번 달 소비 주의', p: sp.warn + ' ' + mBetter }
        ],
        warm: '돈은 <b>한 번 참는 습관</b>에서 모여요. 오늘 한 번만 참아 보세요.',
        note: '재미로 보는 운세예요. 큰 지출은 하루 묵혀 결정하세요.'
      };
    }

    if (card.id === 'style') {
      var st2 = signByKey(cur);
      var wk = SIGN_WORK[st2.el] || SIGN_WORK['흙'];
      var rs = rngOf(dayKey() + '|work|' + cur);
      var wStar = 3 + Math.floor(rs() * 3);
      return {
        kicker: '별자리 성격 · ' + st2.symbol + ' ' + st2.name, h1: josaGwa(st2.kw[0]) + ' ' + josaRo(st2.kw[1]) + ' 움직이는 사람',
        score: null, stars: wStar, chips: st2.kw.map(function (k) { return '#' + k; }).concat(['#' + st2.el + ' 기운']),
        blocks: [
          { i: '✨', t: '숨은 매력', p: wk.hidden + ' ' + st2.text.split('. ')[0] + '.' },
          { i: '💼', t: '일할 때 빛나는 순간', p: wk.fit + ' — ' + wk.why },
          { i: '🪐', t: '나를 살리는 것', p: '수호행성 ' + st2.planet + ', 탄생석 ' + st2.stone + '. 이 둘을 곁에 두면 마음이 정리돼요.' }
        ],
        warm: '내 결을 알면 <b>억지로 바꾸지 않아도</b> 됩니다. 잘하는 걸 더 잘하면 돼요.',
        note: '재미로 보는 이야기예요. 별자리는 나를 설명하는 여러 말 중 하나일 뿐이에요.'
      };
    }

    /* 내 띠 올해 대박 타이밍 */
    var zi = C.ZODIAC[cur] || { emoji: '', name: cur, base: '' };
    var yz = SC.ZHI[SC.mod(SC.yearGanzhiIndex(YEAR_AHEAD), 12)];
    var rel = SC.branchRelation(cur, yz);
    var yr = YEAR_REL[rel.type] || YEAR_REL.plain;
    var score = clampN(Math.round(66 + rel.score * 30), 62, 96);
    var bp = branchMonthPicks(cur, YEAR_AHEAD, 3);
    var yAnimal = C.ZODIAC[yz] ? C.ZODIAC[yz].name : '';
    return {
      kicker: YEAR_AHEAD + '년 띠 운세 · ' + zi.emoji + ' ' + zi.name, h1: yr.h,
      score: score, scoreLabel: '올해 띠 운세 지수', stars: starsOf(score), chips: ['#' + zi.name, '#' + YEAR_AHEAD + ' 띠운세', '#대박타이밍'],
      blocks: [
        { i: '🐉', t: '올해 내 띠의 흐름', p: yr.s + ' ' + clipSent(zi.base, 2) },
        { i: '💸', t: '돈이 들어오는 달', p: monthsKo(bp.best) + ' — 이 달에 계약·정산·판매를 몰아서 하면 결과가 남아요. 미뤄 둔 일도 이 달에 하나씩 꺼내 보세요.' },
        { i: '🛑', t: '한 번 멈출 달', p: monthsKo(bp.care) + ' — 큰 지출과 무리한 약속은 이 달을 피하세요. 대신 정리와 휴식으로 쓰면 다음 달이 편해져요.' }
      ],
      warm: '띠는 <b>올해의 리듬</b>을 알려 주는 지도예요. 좋은 달에 한 번 더 움직이면 충분합니다.',
      note: '재미와 참고로 보는 운세입니다.'
    };
  }

  /* ---------------- AI 성향 ---------------- */
  var QUICK = [
    { id: 'q1', q: '약속이 갑자기 취소됐다. 그 시간, 가장 먼저 드는 생각은?', o: [
      { l: '잘됐다, 혼자만의 시간을 쓴다', w: [-2, 0, 0, -1, 0, 1] },
      { l: '바로 다른 사람에게 연락한다', w: [2, 0, 0, 1, 0, -1] },
      { l: '밀린 일을 정리한다', w: [0, 0, -2, 0, -1, 0] }] },
    { id: 'q2', q: '결정을 내려야 할 때 나는?', o: [
      { l: '자료를 모아 비교한다', w: [0, -2, 0, 0, -1, -1] },
      { l: '느낌이 오는 쪽으로 바로 정한다', w: [0, 2, 0, 0, 2, 0] },
      { l: '일단 해보고 고친다', w: [0, 1, 2, 0, 1, 0] }] },
    { id: 'q3', q: '기분이 상했을 때 나는?', o: [
      { l: '티를 내지 않고 담아둔다', w: [0, 0, 0, -2, 0, 1] },
      { l: '그 자리에서 말한다', w: [0, 0, 0, 2, 1, -1] },
      { l: '혼자 정리하고 나중에 말한다', w: [-1, 1, 0, -1, 0, 1] }] },
    { id: 'q4', q: '새 일을 시작할 때 나는?', o: [
      { l: '계획표부터 만든다', w: [0, -1, -2, 0, -1, 0] },
      { l: '일단 첫 걸음을 뗀다', w: [0, 0, 2, 0, 2, 0] },
      { l: '누구와 할지부터 정한다', w: [2, 0, 0, 0, 0, -2] }] },
    { id: 'q5', q: '사람을 만나고 집에 돌아온 뒤 나는?', o: [
      { l: '충전됐다, 다음 약속도 잡는다', w: [2, 0, 0, 1, 1, -1] },
      { l: '좋았지만 혼자 있어야 한다', w: [-2, 0, 0, -1, 0, 1] }] },
    { id: 'q6', q: '누군가 고민을 털어놓을 때 내 방식은?', o: [
      { l: '해결책을 같이 찾는다', w: [0, -2, 1, 0, 0, 0] },
      { l: '마음을 먼저 읽어 준다', w: [0, 1, 0, 2, 0, -1] },
      { l: '내 경험을 들려준다', w: [0, -1, 0, 0, -1, 0] }] },
    { id: 'q7', q: '마감이 다가올 때 나는?', o: [
      { l: '미리미리 끝내 둔다', w: [0, 0, -2, 0, -1, 0] },
      { l: '마감 직전에 몰입해서 끝낸다', w: [0, 0, 2, 0, 2, 0] }] },
    { id: 'q8', q: '관계에서 편한 쪽은?', o: [
      { l: '자주 연락하고 가까이 지내는 것', w: [0, 0, 0, 1, 0, -2] },
      { l: '각자의 공간을 지키는 것', w: [0, 0, 0, 0, 0, 2] },
      { l: '상대에 따라 달라진다', w: [0, 1, 0, 0, 0, 0] }] },
    { id: 'q9', q: '돈을 쓸 때 나는?', o: [
      { l: '계획한 것만 쓴다', w: [0, 0, -1, 0, -2, 0] },
      { l: '기분 따라 그때그때 쓴다', w: [0, 0, 1, 1, 2, 0] },
      { l: '사람과 경험에는 아깝지 않다', w: [0, 0, 0, 2, 1, -1] }] },
    { id: 'q10', q: '지금 나에게 가장 필요한 것은?', o: [
      { l: '확실한 계획과 정리', w: [0, 0, -2, 0, -1, 0] },
      { l: '새로운 자극과 도전', w: [0, 1, 2, 0, 1, 0] },
      { l: '사람과의 연결, 위로', w: [2, 0, 0, 2, 0, -1] },
      { l: '혼자 쉬는 시간', w: [-2, 0, 0, -1, 0, 1] }] }
  ];
  var QAX = [
    { k: 'energy', l: '에너지', L: '혼자', R: '사람', c: '#8B6BD6' },
    { k: 'think', l: '판단', L: '근거', R: '감', c: '#4A6FBF' },
    { k: 'act', l: '실행', L: '계획', R: '즉흥', c: '#3FA07A' },
    { k: 'emotion', l: '감정', L: '담음', R: '표현', c: '#E4594F' },
    { k: 'decide', l: '결정', L: '신중', R: '속도', c: '#E0A63A' },
    { k: 'relation', l: '관계', L: '밀착', R: '거리', c: '#8B97A8' }
  ];
  var AX_USE = {
    energy: { L: '혼자 조용히 정리해서, 회의가 끝난 뒤 가장 정확한 답을 들고 오는 사람이에요.', R: '모르는 자리에서도 금방 말이 트여, 사람 사이에서 일이 풀리는 사람이에요.' },
    think: { L: '남들이 감으로 넘기는 지점에서 근거를 찾아 사고를 미리 막아요.', R: '설명이 안 되는 걸 먼저 알아채서, 나중에 “그때 그 말이 맞았다”는 소리를 들어요.' },
    act: { L: '일이 커지기 전에 순서를 잡아 두어, 팀이 두 번 일하지 않게 해요.', R: '아무도 손대지 않던 일을 일단 시작해 보는 힘이 있어요. 그 시작이 판을 열어요.' },
    emotion: { L: '흥분한 자리에서도 목소리를 낮출 수 있어, 갈등의 온도를 내려요.', R: '기분이 얼굴에 그대로 나와서, 사람들이 내 마음을 의심하지 않아요.' },
    decide: { L: '크게 잃지 않는 결정을 반복해 왔고, 그 선택이 지금의 안정을 만들었어요.', R: '기회가 열린 순간에 몸이 먼저 움직이는 사람은 흔치 않아요.' },
    relation: { L: '곁에 있는 사람을 실제로 편하게 만드는 힘이 있어요. 말이 아니라 생활로 보여 줘요.', R: '기대지 않고 서로를 세워 주는 관계를 만들 줄 알아요. 오래 가는 관계가 이런 모양이에요.' }
  };
  var AX_WATCH = {
    energy: { L: '혼자만의 시간이 없으면 말수가 확 줄고 마음이 상해요. 약속을 잡을 때 회복 시간을 먼저 넣으세요.', R: '사람을 만나느라 내 일이 밀려요. 주 1회는 아무 약속 없는 날로 비워 두세요.' },
    think: { L: '근거가 없으면 상대의 말을 가볍게 들어요. 그 사람의 경험이 곧 근거일 수 있어요.', R: '감이 틀렸을 때 설명할 말이 없어 답답해요. 결정 뒤에 근거 한 줄을 적어 두세요.' },
    act: { L: '완벽해질 때까지 시작을 미뤄요. 70%면 충분할 때가 많아요.', R: '벌여 놓고 마무리가 약해져요. 시작한 것 중 하나만 끝내도 결과가 달라져요.' },
    emotion: { L: '서운함을 쌓아 두었다가 한 번에 터뜨려요. 그날 안에 한 문장으로 말하세요.', R: '기분이 그대로 나와서 상대가 놀라요. 말하기 전에 숨 한 번 고르세요.' },
    decide: { L: '확인하느라 기회를 놓쳐요. 작은 결정은 3초 안에 정하는 연습을 해 보세요.', R: '빨리 정한 일을 나중에 후회해요. 사람이 얽힌 결정만 하루 묵히세요.' },
    relation: { L: '남의 일을 다 떠안아 지쳐요. “저는 어려워요”라고 말해도 괜찮아요.', R: '거리를 두다 보면 외로워져요. 편한 사람에게 먼저 연락해 보세요.' }
  };
  var AX_ACTION = {
    energy: { L: '10분, 아무에게도 답하지 않고 창밖을 보세요.', R: '10분, 오래 연락 못 한 사람 한 명에게 안부를 보내세요.' },
    think: { L: '10분, 미뤄 둔 서류 하나만 읽고 핵심 세 줄을 적으세요.', R: '10분, 떠오른 생각 하나를 메모장에 적어 두세요.' },
    act: { L: '10분, 내일 할 일을 세 개만 적고 나머지는 지우세요.', R: '10분, 가장 미루고 싶은 일에 손만 대 보세요.' },
    emotion: { L: '10분, 오늘 서운했던 일 한 줄을 적어 보세요.', R: '10분, 고마웠던 사람에게 짧게 인사를 전하세요.' },
    decide: { L: '10분, 미뤄 둔 작은 결정 세 개를 바로 정하세요.', R: '10분, 큰 지출 하나를 장바구니에 묻어 두세요.' },
    relation: { L: '10분, 나를 챙겨 준 사람에게 고맙다고 말하세요.', R: '10분, 혼자만의 시간을 달력에 먼저 넣으세요.' }
  };
  var AI_MONEY = {
    '재성': { h: '버는 손보다 남기는 손이 강한 사람', style: '돈이 들어오는 길과 새는 곳을 빨리 알아채요. 크게 벌기보다 남기는 힘이 좋아서 시간이 지날수록 통장이 두터워지는 타입이에요.', fit: '정산·관리·판매처럼 숫자가 눈에 보이는 일, 또는 작은 가게를 오래 굴리는 일이 잘 맞아요.', gap: '수입이 늘면 지출도 같이 늘어요. 새 수입의 20%는 손대지 않는 통장으로 먼저 옮기세요.' },
    '식상': { h: '만들어서 파는 사람 — 손에서 나온 게 돈이 돼요', style: '말·글·콘텐츠·요리처럼 내 손에서 나온 것이 값이 되는 구조에 강해요. 완벽해질 때까지 기다리면 기회가 지나가니, 80점에 한 번 내놓는 게 이기는 법이에요.', fit: '콘텐츠·강의·온라인 판매·핸드메이드처럼 만든 것을 바로 팔 수 있는 일이 맞아요.', gap: '만드는 데 쓰는 재료비·도구비가 새는 구멍이에요. 만들기 전에 재료 예상을 먼저 정하세요.' },
    '관성': { h: '맡은 자리에서 돈이 되는 사람', style: '정해진 틀 안에서 성과를 내는 힘이 좋아요. 직함·자격·계약처럼 이름이 붙은 자리가 돈을 데려옵니다.', fit: '전문직·관리직·자격 기반 일처럼 책임을 맡는 자리가 맞아요.', gap: '체면과 관계로 쓰는 돈이 새요. 경조사·모임비는 한 달 예상을 정해 두세요.' },
    '인성': { h: '배운 것을 돈으로 바꾸는 사람', style: '공부·자격·문서가 곧 무기가 되는 타입이에요. 급하게 벌기보다 준비한 것이 값이 되는 순간이 와요.', fit: '교육·연구·자문·글쓰기처럼 아는 것이 상품이 되는 일이 맞아요.', gap: '강의·도서·구독처럼 배우는 데 쓰는 돈이 새요. 한 번에 하나만 결제하세요.' },
    '비겁': { h: '사람을 통해 돈이 오가는 사람', style: '소개·모임·동업에서 기회가 와요. 혼자 벌기보다 같이 벌 때 판이 커지는 타입이에요.', fit: '영업·중개·공동사업·서비스처럼 사람이 통로가 되는 일이 맞아요.', gap: '빌려주는 돈과 같이 쓰는 돈에서 새요. 동업은 시작 전에 몫을 문서로 남기세요.' }
  };
  var AI_MONEY_P = {
    'LL': { h: '계획해서 모으는 사람 — 통장이 조용히 불어나요', style: '쓸 돈과 모을 돈을 미리 나누는 편이라 크게 새지 않아요. 다만 기회가 왔을 때 너무 오래 재면 놓칠 수 있어요.', fit: '정해진 수입을 오래 굴리는 일, 관리·정산·저축형 부업이 맞아요.', gap: '준비만 하다 시작을 미루는 게 구멍이에요. 3개월 안에 작게 한 번 시작해 보세요.' },
    'LR': { h: '계획대로 밀어붙여 버는 사람', style: '목표를 정하면 순서대로 해내요. 속도를 내면서도 예상 안에서 움직여서 남는 게 있어요.', fit: '목표가 숫자로 보이는 일, 정해진 기간에 결과를 내는 프로젝트가 맞아요.', gap: '목표에 몰입하다 내 생활비를 뒤로 미뤄요. 고정 지출은 자동이체로 먼저 때어 두세요.' },
    'RL': { h: '일단 해보고 살피는 사람 — 작게 여러 번 버는 타입', style: '일단 시작해 보고 반응을 보며 고쳐요. 크게 잃기보다 작게 여러 번 시도하는 쪽이라 배우는 속도가 빨라요.', fit: '테스트 판매·체험단·소규모 부업처럼 작게 시작해 키우는 일이 맞아요.', gap: '시도가 많아지면 구독·도구 결제가 쌓여요. 새로 시작할 때 하나는 정리하세요.' },
    'RR': { h: '일단 벌이는 승부사 — 크게 벌고 크게 나가요', style: '판이 보이면 크게 움직여요. 성과도 크지만 지출도 같이 커져요.', fit: '사업·투자·신규 런칭처럼 큰 판을 여는 일이 맞아요.', gap: '크게 벌었을 때가 가장 위험해요. 벌자마자 30%를 손대지 않는 통장으로 옮기세요.' }
  };
  var AI_LOVE_P = {
    'LL': { h: '마음은 깊은데 표현이 늦어 늘 아쉬운 사람', why: '좋아하는 마음이 커도 말로 꺼내는 데 시간이 걸려요. 상대는 마음을 모른 채 지나가고, 나는 혼자 서운해져요.', fix: '완벽한 말을 고르지 말고 “나 요즘 네 생각 많이 해” 한 문장만 먼저 보내세요.' },
    'LR': { h: '혼자 정리하다 타이밍을 놓치는 사람', why: '감정이 올라오면 말보다 정리가 먼저라, 그 사이 상대의 마음이 식어요.', fix: '정리되기 전이라도 “지금 좀 생각 중이야”라고 먼저 알려 주세요.' },
    'RL': { h: '좋아하면 먼저 다가가는, 뜨거운 쪽', why: '마음을 숨기지 못해 시작은 빠른데, 상대가 따라오는 속도를 기다리지 못할 때가 있어요.', fix: '한 걸음 다가갔으면 상대가 오는지 반 발자국 기다려 주세요.' },
    'RR': { h: '쿨해 보이지만 한 번 마음 주면 오래 가는 사람', why: '겉은 담담한데 속은 깊어요. 상대는 내 마음의 크기를 잘 몰라요.', fix: '말은 짧아도 되니, 하루 한 번은 마음을 소리 내어 표현하세요.' }
  };
  var AI_LOVE_G = {
    '관성': { h: '사랑을 책임으로 보여 주는 사람', why: '좋다는 말보다 챙기는 일로 마음을 보여요. 상대는 고맙지만 말로 한마디 더 듣고 싶어 해요.', fix: '고마우면 고맙다고, 좋으면 좋다고 말로도 해 주세요.' },
    '재성': { h: '마음이 표현으로 잘 드러나는 사람', why: '좋아하는 마음이 행동으로 보여요. 다만 상대의 속도를 앞지르면 부담이 될 수 있어요.', fix: '한 걸음 다가갔으면 반 발자국은 기다려 주세요.' },
    '식상': { h: '말과 웃음으로 사랑하는 사람', why: '대화가 잘 통해 시작이 빨라요. 다만 가벼운 대화로만 흘러가면 마음이 얕게 보여요.', fix: '가끔은 농담 없이 진지하게 “나 너 좋아해”를 말해 보세요.' },
    '인성': { h: '마음이 큰데 말이 늦는 사람', why: '혼자 생각이 길어져 표현이 늦어요. 상대는 마음을 모른 채 기다리다 지칠 수 있어요.', fix: '완벽한 말을 고르지 말고, 지금 느낌 한 줄만 보내세요.' },
    '비겁': { h: '친구처럼 편해져야 사랑이 되는 사람', why: '편한 사이에서 시작해야 마음이 열려요. 그 전에는 좋아해도 표현이 어색해요.', fix: '편한 사람에게 “너랑 있으면 좋다”고 한 번 말해 보세요. 그게 시작이에요.' }
  };
  var DRAIN = {
    energy: { L: '사람이 많은 자리에 오래 있으면 방전돼요. 약속 사이에 30분 빈 시간을 꼭 넣으세요.', R: '혼자 오래 있으면 오히려 가라앉아요. 하루 한 번은 누군가에게 말을 거세요.' },
    think: { L: '답이 안 나오는데 계속 따지면 지쳐요. 30분만 손에서 놓으세요.', R: '생각이 여러 갈래로 뻗으면 지쳐요. 한 가지에 표시하고 나머지는 내일로 미루세요.' },
    act: { L: '계획이 안 맞으면 시작을 못 해서 조급해져요. 3분만 손대면 풀려요.', R: '일을 벌여 놓고 마무리가 안 되면 지쳐요. 오늘 하나만 끝내세요.' },
    emotion: { L: '서운함을 담아두면 밤에 뒤척여요. 한 줄이라도 적어 두세요.', R: '감정을 다 쏟아내고 나면 허무해요. 말한 뒤에 스스로를 위로해 주세요.' },
    decide: { L: '결정을 미루는 동안 에너지가 새요. 작은 건 3초 안에 정하세요.', R: '빠르게 정하고 나서 후회가 오래가요. 큰 결정만 하루 묵히세요.' },
    relation: { L: '남의 일을 다 떠안으면 지쳐요. 오늘 한 번은 “저는 어려워요”라고 말해도 괜찮아요.', R: '거리를 두다 보면 외로움이 와요. 편한 사람에게 먼저 연락해 보세요.' }
  };
  var WEAPON = {
    energy: { L: '혼자서 깊어지는 힘', R: '사람 사이를 여는 힘' },
    think: { L: '근거로 잡아내는 힘', R: '먼저 알아채는 감각' },
    act: { L: '미리 그려 놓는 힘', R: '일단 시작하는 힘' },
    emotion: { L: '온도를 낮추는 힘', R: '마음이 그대로 보이는 힘' },
    decide: { L: '크게 잃지 않는 힘', R: '순간에 움직이는 힘' },
    relation: { L: '곁을 편하게 만드는 힘', R: '서로를 세워 주는 힘' }
  };
  function topAxes(ax, n) {
    var arr = QAX.map(function (x) {
      return { k: x.k, l: x.l, pole: ax[x.k] >= 55 ? 'R' : 'L', d: Math.abs(ax[x.k] - 50) };
    });
    arr.sort(function (a, b) { return b.d - a.d; });
    return arr.slice(0, n);
  }

  function quickAnswer() { var o = loadJSON(QKEY) || {}; return o.a || {}; }
  function quickDone() {
    var a = quickAnswer();
    for (var i = 0; i < QUICK.length; i++) if (a[QUICK[i].id] == null) return false;
    return true;
  }
  function quickCursor() {
    var a = quickAnswer();
    for (var i = 0; i < QUICK.length; i++) if (a[QUICK[i].id] == null) return i;
    return QUICK.length;
  }
  function quickAxes() {
    var a = quickAnswer(), sum = {}, mx = {};
    QAX.forEach(function (x) { sum[x.k] = 0; mx[x.k] = 0; });
    QUICK.forEach(function (q) {
      var oi = a[q.id]; if (oi == null || !q.o[oi]) return;
      var sel = q.o[oi];
      QAX.forEach(function (x, xi) {
        var best = 0;
        q.o.forEach(function (o) { var v = Math.abs(o.w[xi] || 0); if (v > best) best = v; });
        mx[x.k] += best; sum[x.k] += (sel.w[xi] || 0);
      });
    });
    var out = {};
    QAX.forEach(function (x) { out[x.k] = mx[x.k] ? clampN(Math.round(50 + 50 * sum[x.k] / mx[x.k]), 4, 96) : 50; });
    return out;
  }
  function quickType(ax) {
    var k = (ax.energy >= 55 ? 'R' : 'L') + (ax.act >= 55 ? 'R' : 'L');
    var T = {
      LL: { n: '조용한 설계자', l: '말보다 순서로 이기는 사람' },
      LR: { n: '혼자서 벌리는 승부사', l: '조용히 시작해 조용히 해내는 사람' },
      RL: { n: '판을 짜는 분위기 메이커', l: '사람을 모아 판을 만드는 사람' },
      RR: { n: '일단 부딪히는 돌파형', l: '생각보다 발이 먼저 나가는 사람' }
    }[k] || { n: '균형 잡힌 사람', l: '상황에 따라 양쪽을 다 쓰는 사람' };
    var sub = (ax.think >= 50 ? '감으로 먼저 알아채고' : '근거를 확인하고') + ' ' + (ax.relation >= 50 ? '각자의 거리를 지키는 편' : '가까이 붙어 챙기는 편');
    return { name: T.n, line: T.l, sub: sub, key: k };
  }
  function extAxis(ax) {
    var best = QAX[0], bv = -1;
    QAX.forEach(function (x) { var d = Math.abs(ax[x.k] - 50); if (d > bv) { bv = d; best = x; } });
    return { k: best.k, l: best.l, pole: ax[best.k] >= 50 ? 'R' : 'L', d: bv };
  }
  function axisRowsHtml(ax) {
    return '<div class="ax-rows">' + QAX.map(function (x) {
      var v = ax[x.k], lbl = Math.abs(v - 50) <= 5 ? '중간' : (v > 50 ? x.R : x.L);
      return '<div class="ax-row"><span class="k">' + x.l + '</span><span class="t"><i style="width:' + v + '%;background:' + x.c + '"></i></span><span class="v">' + lbl + ' ' + v + '%</span></div>';
    }).join('') + '</div>';
  }
  function safeR() { try { return getR(); } catch (e) { return null; } }
  function deepAxes() {
    try {
      var A = window.AIMe; if (!A || !A.state || !A.analyze) return null;
      var an = A.analyze(A.state().mods);
      return an && an.count ? an.axes : null;
    } catch (e) { return null; }
  }

  /* ====================== AI 성향: 주제별 5문항 테스트 ====================== */
  var TQKEY = 'danbi.aime.topic.v1';
  var QHEAD = { aMoney: '돈 테스트', aLove: '연애 테스트', aMental: '멘탈 테스트', aPower: '강점 테스트' };
  var TQ = {
    aMoney: [
      { id: 'm1', q: '통장에 돈이 들어왔다. 제일 먼저 하는 건?', o: [
        { l: '고정 지출과 저축부터 자동으로 빼 둔다', w: { act: -2, decide: -2, think: -1 } },
        { l: '이번 달에 쓸 곳을 정리해 둔다', w: { act: -1, decide: 0, think: -1 } },
        { l: '일단 두고 필요할 때 꺼내 쓴다', w: { act: 2, decide: 2, think: 1 } }
      ] },
      { id: 'm2', q: "아는 사람이 '이거 하면 돈 된다'고 한다. 나는?", o: [
        { l: '얼마나 남는지 계산부터 해 본다', w: { act: -1, decide: -1, think: -2 } },
        { l: '작은 금액으로 먼저 해 보고 정한다', w: { act: 2, decide: -1, think: 0 } },
        { l: '재밌어 보이면 바로 시작한다', w: { act: 1, decide: 2, think: 2 } }
      ] },
      { id: 'm3', q: '큰 지출 앞에서 나는?', o: [
        { l: '하루 자고 다시 생각한다', w: { act: -1, decide: -2, think: -1 } },
        { l: '가격을 비교해 제일 나은 걸 고른다', w: { act: -1, decide: 0, think: -2 } },
        { l: '필요하면 그 자리에서 결제한다', w: { act: 1, decide: 2, think: 1 } }
      ] },
      { id: 'm4', q: '돈 버는 방식 중 제일 끌리는 건?', o: [
        { l: '매달 같은 날 들어오는 안정', w: { act: -2, decide: -2, think: -2 } },
        { l: '내 손으로 만들어 파는 것', w: { act: 1, decide: -1, think: 1 } },
        { l: '크게 한 번 잡는 판', w: { act: 2, decide: 2, think: 2 } }
      ] },
      { id: 'm5', q: '통장 잔고를 볼 때 드는 생각은?', o: [
        { l: '숫자가 늘었는지 확인하고 안심한다', w: { act: -1, decide: -1, think: -2 } },
        { l: '어디에 썼는지 훑어본다', w: { act: -1, decide: 0, think: -1 } },
        { l: '다음에 뭘 할지 생각한다', w: { act: 1, decide: 1, think: 1 } }
      ] }
    ],
    aLove: [
      { id: 'l1', q: '좋아하는 사람이 생겼다. 나는?', o: [
        { l: '티 안 내고 혼자 마음을 키운다', w: { emotion: -2, relation: 1 }, s: -3 },
        { l: '가끔 표현하며 반응을 살핀다', w: { emotion: 1, relation: 0 }, s: 1 },
        { l: '먼저 다가가 마음을 말한다', w: { emotion: 2, relation: -1 }, s: 3 }
      ] },
      { id: 'l2', q: '연락이 반나절 없다. 드는 생각은?', o: [
        { l: '각자의 시간이니 괜찮다', w: { emotion: 0, relation: 2 }, s: 2 },
        { l: '괜찮은 척하다가 나중에 서운하다고 말한다', w: { emotion: -1, relation: -1 }, s: -2 },
        { l: '먼저 연락해서 뭐 하는지 물어본다', w: { emotion: 1, relation: -2 }, s: 0 }
      ] },
      { id: 'l3', q: '다툰 다음 날, 나는?', o: [
        { l: '먼저 말을 걸어 풀고 싶다', w: { emotion: 2, relation: -1 }, s: 3 },
        { l: '시간을 두고 정리한 뒤 말한다', w: { emotion: -2, relation: 1 }, s: 1 },
        { l: '상대가 먼저 오길 기다린다', w: { emotion: -1, relation: -1 }, s: -3 }
      ] },
      { id: 'l4', q: '나에게 편한 사랑은?', o: [
        { l: '자주 보고 하루 종일 붙어 있어도 좋다', w: { emotion: 1, relation: -2 }, s: 1 },
        { l: '각자 생활을 지키는 사이', w: { emotion: 0, relation: 2 }, s: 2 },
        { l: '상대에 따라 달라진다', w: { emotion: 0, relation: 0 }, s: 0 }
      ] },
      { id: 'l5', q: '마음이 식는 순간은?', o: [
        { l: '대화가 점점 줄어들 때', w: { emotion: 1, relation: -1 }, s: -1 },
        { l: '내 마음을 몰라 줄 때', w: { emotion: 1, relation: -2 }, s: -2 },
        { l: '구속하려 할 때', w: { emotion: -1, relation: 2 }, s: 1 }
      ] }
    ],
    aMental: [
      { id: 't1', q: '오늘 아침, 눈을 떴을 때 기분은?', o: [
        { l: '개운하게 바로 일어났다', s: 6, w: { energy: 1 } },
        { l: '그럭저럭 일어났다', s: 0, w: { energy: 0 } },
        { l: '몸이 무거워 겨우 일어났다', s: -6, w: { energy: -1 } }
      ] },
      { id: 't2', q: '오늘 하루, 머리에 제일 자주 떠오른 건?', o: [
        { l: '해야 할 일 목록', s: -2, w: { energy: 0, emotion: -1 } },
        { l: '그냥 멍하니 쉬고 싶다', s: -4, w: { energy: -2 } },
        { l: '빨리 끝내고 내 시간 갖고 싶다', s: 2, w: { energy: 1 } }
      ] },
      { id: 't3', q: '속이 상했을 때 나는?', o: [
        { l: '그 자리에서 말하고 턴다', s: 2, w: { emotion: 2 } },
        { l: '혼자 삭이고 잊으려 한다', s: -5, w: { emotion: -2 } },
        { l: '잠깐 멈추고 천천히 정리한다', s: 3, w: { emotion: 0 } }
      ] },
      { id: 't4', q: '갑자기 한 시간이 생겼다.', o: [
        { l: '밀린 일을 조금이라도 한다', s: -1, w: { energy: 0 } },
        { l: '눕거나 산책하며 쉰다', s: 6, w: { energy: -2 } },
        { l: '누군가를 만나 이야기한다', s: 3, w: { energy: 2 } }
      ] },
      { id: 't5', q: '요즘 잠은?', o: [
        { l: '잘 자고 아침이 가볍다', s: 5, w: { energy: 1 } },
        { l: '자다 깨는 날이 많다', s: -5, w: { energy: -1 } },
        { l: '늦게 자지만 푹 잔다', s: 0, w: { energy: 0 } }
      ] }
    ],
    aPower: [
      { id: 'p1', q: '갑자기 문제가 터졌다. 제일 먼저 하는 건?', o: [
        { l: '원인부터 차근차근 정리한다', w: { think: -2, act: -1 } },
        { l: '일단 움직여서 막는다', w: { act: 2, think: 1 } },
        { l: '누구에게 알리고 함께 방법을 찾는다', w: { energy: 2, relation: -1 } }
      ] },
      { id: 'p2', q: '여럿이 모인 자리에서 나는?', o: [
        { l: '자료와 근거로 설명한다', w: { think: -2, energy: -1 } },
        { l: '분위기를 띄우고 말을 잇는다', w: { energy: 2, think: 1 } },
        { l: '아무도 안 꺼낸 아이디어를 던진다', w: { think: 2, act: 2 } }
      ] },
      { id: 'p3', q: '까다로운 사람을 대할 때?', o: [
        { l: '하고 싶은 말을 정면으로 한다', w: { emotion: 2, relation: 1 } },
        { l: '상대 입장을 먼저 들어 본다', w: { relation: -2, emotion: -1 } },
        { l: '거리를 두고 지켜본다', w: { relation: 2, emotion: -1 } }
      ] },
      { id: 'p4', q: '일을 맡으면?', o: [
        { l: '순서를 짜서 하나씩 끝낸다', w: { act: -2, think: -1 } },
        { l: '큰 그림부터 그리고 달린다', w: { act: 2, think: 1 } },
        { l: '같이 할 사람부터 찾는다', w: { energy: 2, relation: -1 } }
      ] },
      { id: 'p5', q: '주변에서 자주 듣는 말은?', o: [
        { l: "'네가 정리해 주면 편해'", w: { think: -1, act: -1 } },
        { l: "'너랑 있으면 재밌어'", w: { energy: 2, emotion: 1 } },
        { l: "'너는 일단 해보는구나'", w: { act: 2, think: 1 } }
      ] }
    ]
  };
  var SMT = {
    energy: { L: '혼자 깊어짐', R: '사람 잇기' },
    think: { L: '근거 찾기', R: '감 알아채기' },
    act: { L: '미리 그리기', R: '일단 시작' },
    emotion: { L: '온도 낮추기', R: '마음 드러냄' },
    decide: { L: '안 잃기', R: '순간에 잡기' },
    relation: { L: '곁 챙기기', R: '거리 지키기' }
  };

  function tqStore() { return loadJSON(TQKEY) || {}; }
  function tqAns(id) { var o = tqStore()[id]; return (o && o.a) || {}; }
  function tqSet(id, a) { var o = tqStore(); o[id] = { a: a }; saveJSON(TQKEY, o); }
  function tqList(id) { return TQ[id] || []; }
  function tqDone(id) {
    var a = tqAns(id), qs = tqList(id);
    if (!qs.length) return false;
    for (var i = 0; i < qs.length; i++) if (a[qs[i].id] == null) return false;
    return true;
  }
  function tqCursor(id) {
    var a = tqAns(id), qs = tqList(id);
    for (var i = 0; i < qs.length; i++) if (a[qs[i].id] == null) return i;
    return qs.length;
  }
  function tqMood(id) {
    var a = tqAns(id), s = 0;
    tqList(id).forEach(function (q) {
      var oi = a[q.id]; if (oi == null || !q.o[oi]) return;
      s += (q.o[oi].s || 0);
    });
    return s;
  }
  function tqAxes(id) {
    var a = tqAns(id), sum = {}, mx = {};
    QAX.forEach(function (x) { sum[x.k] = 0; mx[x.k] = 0; });
    tqList(id).forEach(function (q) {
      var oi = a[q.id]; if (oi == null || !q.o[oi]) return;
      var sel = q.o[oi];
      QAX.forEach(function (x) {
        var best = 0;
        q.o.forEach(function (o) { var v = Math.abs((o.w || {})[x.k] || 0); if (v > best) best = v; });
        mx[x.k] += best;
        sum[x.k] += ((sel.w || {})[x.k] || 0);
      });
    });
    var out = {};
    QAX.forEach(function (x) { out[x.k] = mx[x.k] ? clampN(Math.round(50 + 50 * sum[x.k] / mx[x.k]), 6, 94) : 50; });
    return out;
  }

  function paintAime(card, box) {
    if (card.id === 'type') { paintAimeType(card, box); return; }
    if (!tqDone(card.id)) { renderTopicQuiz(card, box); return; }
    var ax = tqAxes(card.id), mood = tqMood(card.id), r = safeR();
    var q = card.id === 'aMoney' ? aiMoney(ax, r)
      : card.id === 'aLove' ? aiLove(ax, r, mood)
        : card.id === 'aMental' ? aiMental(ax, r, mood)
          : aiPower(ax, r);
    box.innerHTML = themeHero(q) + blocksHtml(q.blocks) +
      (q.saju ? '<div class="saju-note">' + q.saju + '</div>' : '') +
      (q.warm ? '<div class="warm">' + q.warm + '</div>' : '') +
      (q.note ? '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' : '') +
      '<div class="gate-btns" style="margin-top:16px">' +
      '<button class="btn btn-ghost btn-sm" type="button" id="tqAgain">다시 하기</button>' +
      (!quickDone() ? '<button class="btn btn-ghost btn-sm" type="button" id="tqDeep">본성 10문항 테스트</button>' : '') +
      (!r ? '<button class="btn btn-ghost btn-sm" type="button" id="tqBirth">생년월일 넣기</button>' : '') +
      '</div>' +
      '<div id="tqBirthSlot" hidden style="margin-top:14px"></div>' +
      '<p class="note" style="margin-top:10px">답과 생년월일은 이 브라우저에만 저장되고 서버로 보내지 않아요.</p>';
    var again = $('#tqAgain');
    if (again) again.addEventListener('click', function () { tqSet(card.id, {}); paintAime(card, box); });
    var deep = $('#tqDeep');
    if (deep) deep.addEventListener('click', function () { renderQuiz(card, box, function () { paintAimeType(card, box); }); });
    var bs = $('#tqBirth'), slot = $('#tqBirthSlot');
    if (bs && slot) bs.addEventListener('click', function () {
      if (!slot.innerHTML) { slot.innerHTML = birthFormHtml(); bindBirthForm(function () { paintAime(card, box); }); }
      slot.hidden = !slot.hidden;
    });
  }

  /* 주제별 5문항 퀴즈 화면 — 3분 컷 테스트와 같은 카드·큰 글씨·진행도 */
  function renderTopicQuiz(card, box) {
    var id = card.id, qs = tqList(id), a = tqAns(id), i = tqCursor(id);
    if (i >= qs.length) { paintAime(card, box); return; }
    var q = qs[i];
    box.innerHTML = '<div class="qz-top"><span class="qz-step">' + (i + 1) + ' / ' + qs.length + ' · ' + esc(QHEAD[id] || '성향 테스트') + '</span>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="qzClose">그만두기</button></div>' +
      '<div class="qz-prog"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div>' +
      '<h3 class="qz-q">' + esc(q.q) + '</h3><div class="qz-opts">' +
      q.o.map(function (o, oi) {
        return '<button class="qz-opt" type="button" data-oi="' + oi + '"><span class="n">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(o.l) + '</span></button>';
      }).join('') + '</div>' +
      (i > 0 ? '<button class="btn btn-ghost btn-sm qz-back" type="button" id="qzPrev">← 이전 질문</button>' : '') +
      '<p class="note" style="margin-top:14px">' + (i === 0 ? '마음에 드는 답을 누르면 바로 다음으로 넘어가요. ' : '') + '답은 이 브라우저에만 저장돼요.</p>';
    $$('.qz-opt', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var st = tqAns(id); st[q.id] = +btn.getAttribute('data-oi'); tqSet(id, st);
        renderTopicQuiz(card, box);
      });
    });
    var prev = $('#qzPrev');
    if (prev) prev.addEventListener('click', function () {
      var st = tqAns(id), p = qs[Math.max(0, i - 1)];
      delete st[p.id]; tqSet(id, st);
      renderTopicQuiz(card, box);
    });
    var cl = $('#qzClose');
    if (cl) cl.addEventListener('click', function () { closeSheet(); });
  }

  function renderQuiz(card, box, doneFn) {
    var i = quickCursor();
    if (i >= QUICK.length) { (doneFn || function () { paintAimeType(card, box); })(); return; }
    var q = QUICK[i];
    box.innerHTML = '<div class="qz-top"><span class="qz-step">' + (i + 1) + ' / ' + QUICK.length + ' · 3분 컷</span>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="qzClose">그만두기</button></div>' +
      '<div class="qz-prog"><i style="width:' + Math.round(i / QUICK.length * 100) + '%"></i></div>' +
      '<h3 class="qz-q">' + esc(q.q) + '</h3><div class="qz-opts">' +
      q.o.map(function (o, oi) {
        return '<button class="qz-opt" type="button" data-oi="' + oi + '"><span class="n">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(o.l) + '</span></button>';
      }).join('') + '</div>' +
      (i > 0 ? '<button class="btn btn-ghost btn-sm qz-back" type="button" id="qzPrev">← 이전 질문</button>' : '') +
      '<p class="note" style="margin-top:14px">답은 이 브라우저에만 저장돼요. 언제든 다시 할 수 있어요.</p>';
    $$('.qz-opt', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var st = loadJSON(QKEY) || {}; st.a = st.a || {};
        st.a[q.id] = +btn.getAttribute('data-oi');
        saveJSON(QKEY, st);
        renderQuiz(card, box, doneFn);
      });
    });
    var prev = $('#qzPrev');
    if (prev) prev.addEventListener('click', function () {
      var st = loadJSON(QKEY) || {}; st.a = st.a || {};
      var p = QUICK[Math.max(0, i - 1)];
      delete st.a[p.id];
      saveJSON(QKEY, st);
      renderQuiz(card, box, doneFn);
    });
    var cl = $('#qzClose');
    if (cl) cl.addEventListener('click', function () { closeSheet(); });
  }

  function paintAimeType(card, box) {
    var ax = quickDone() ? quickAxes() : null;
    if (!ax) { renderQuiz(card, box, function () { paintAimeType(card, box); }); return; }
    var t = quickType(ax), ext = extAxis(ax), r = safeR();
    var q = {
      kicker: 'AI 성향 · 10문항 진단 · ' + dateStr(),
      h1: t.name + ' — ' + t.line,
      chips: ['#' + t.name.replace(/\s+/g, ''), '#' + (ax.energy >= 55 ? '사람 충전' : '혼자 충전'), '#' + (ax.act >= 55 ? '즉흥' : '계획')],
      axis: axisRowsHtml(ax),
      blocks: [
        { i: '💪', t: '이게 내 무기', p: AX_USE[ext.k][ext.pole] },
        { i: '⚠️', t: '이렇게 하면 지쳐요', p: AX_WATCH[ext.k][ext.pole] },
        { i: '🌱', t: '오늘 10분', p: AX_ACTION[ext.k][ext.pole] }
      ],
      warm: '타입은 나를 가두는 이름이 아니라 <b>내가 편하게 쓰는 말</b>이에요. 잘하는 걸 더 잘하면 됩니다.',
      note: '정식 심리검사가 아닌 자기이해용 참고 리포트입니다. 응답은 이 브라우저에만 저장돼요.'
    };
    box.innerHTML = themeHero(q) + blocksHtml(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      (r ? '<p class="note" style="margin-top:10px">사주로 보면 ' + esc(r.ilju.k) + ' — ' + esc(clip(r.ilju.trait, 70)) + '</p>' : '') +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn btn-ghost btn-sm" type="button" id="qzAgain">다시 검사하기</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="qzDeep">정밀 성향 검사 보기</button></div>';
    var ag = $('#qzAgain');
    if (ag) ag.addEventListener('click', function () { saveJSON(QKEY, { a: {} }); renderQuiz(card, box, function () { paintAimeType(card, box); }); });
    var dp = $('#qzDeep');
    if (dp) dp.addEventListener('click', function () {
      mountEngine({ engine: 'aime' }, box);
      toast('아래에 정밀 성향 검사를 폈어요. 모듈부터 골라 진행하세요.');
    });
  }

  function aiMoney(ax, r) {
    var mKey = (ax.act >= 55 ? 'R' : 'L') + (ax.decide >= 55 ? 'R' : 'L');
    var p = AI_MONEY_P[mKey] || AI_MONEY_P['LL'];
    var m = r ? (AI_MONEY[r.topGroup] || AI_MONEY['재성']) : null;
    var MLAB = { LL: '모으는형', LR: '계획형', RL: '시험형', RR: '승부형' };
    return {
      kicker: 'AI 성향 · 돈 버는 스타일 · 5문항',
      h1: p.h,
      meters: [
        { k: '모으는 힘', v: clampN(Math.round(96 - ax.act * 0.6 - ax.decide * 0.2), 18, 96), c: '#E0A63A' },
        { k: '벌리는 힘', v: clampN(Math.round(ax.act * 0.7 + ax.decide * 0.2), 18, 96), c: '#DB5C7B' },
        { k: '숫자로 보기', v: clampN(Math.round(102 - ax.think * 0.9), 18, 96), c: '#4A6FBF' }
      ],
      chips: ['#' + MLAB[mKey], r ? '#' + r.ilju.k.replace(/\s+/g, '') : '#5문항 진단', r ? '#' + r.yearAnimal + '띠' : '#돈타입'],
      blocks: [
        { i: '💸', t: '돈 버는 방식', p: p.style },
        { i: '🎯', t: '나한테 맞는 일·부업', p: p.fit + (r && r.dayMaster.work ? ' ' + dotSent(r.dayMaster.work.split('. ')[0]) : '') },
        { i: '🚧', t: '돈이 새는 구멍', p: p.gap }
      ],
      saju: m ? '🌿 사주로 보면 <b>' + r.ilju.k + '</b> · ' + m.h + '. ' + clipSent(m.style, 1) : '',
      warm: '돈은 <b>버는 힘보다 남기는 습관</b>이 오래 갑니다. 오늘 한 가지만 정해 보세요.',
      note: '5문항 응답' + (r ? '과 생년월일' : '') + '로 본 참고 결과예요. 투자 판단의 근거는 아닙니다.'
    };
  }

  function aiLove(ax, r, mood) {
    var key = (ax.emotion >= 55 ? 'R' : 'L') + (ax.relation >= 55 ? 'R' : 'L');
    var p = AI_LOVE_P[key] || AI_LOVE_P['LL'];
    var g = r ? (AI_LOVE_G[r.topGroup] || AI_LOVE_G['비겁']) : null;
    var w = r ? IX.wealth(r) : null;
    return {
      kicker: 'AI 성향 · 연애 패턴 · 5문항',
      h1: p.h,
      meters: [
        { k: '표현 온도', v: clampN(ax.emotion, 10, 96), c: '#DB5C7B' },
        { k: '가까이 붙기', v: clampN(100 - ax.relation, 10, 96), c: '#E9A23B' },
        { k: '갈등 회복', v: clampN(Math.round(58 + mood * 3.2), 16, 96), c: '#3FA07A' }
      ],
      chips: ['#연애스타일', r ? '#' + r.ilju.k.replace(/\s+/g, '') : '#5문항 진단'],
      blocks: [
        { i: '💘', t: '끌리는 유형', p: w ? '이런 사람에게 마음이 편해요 — ' + w.partner + '. 서두르지 않아도 오래 곁에 두게 되는 쪽이에요.' : '말보다 행동으로 챙겨 주는 사람에게 마음이 열려요. 화려한 말보다 꾸준한 연락이 오래갑니다.' },
        { i: '💔', t: '자꾸 꼬이는 이유', p: p.why },
        { i: '🌱', t: '오래 가는 법', p: p.fix + (r && r.ilju.love ? ' ' + dotSent(r.ilju.love.split('. ')[0]) : '') }
      ],
      saju: g ? '🌿 사주로 보면 <b>' + r.ilju.k + '</b> · ' + g.h + '. ' + g.fix : '',
      warm: '사랑은 <b>표현 한 번</b>으로 달라집니다. 마음에만 두지 말고 한 문장 꺼내 보세요.',
      note: '5문항 응답' + (r ? '과 생년월일' : '') + '로 본 참고 결과예요. 관계는 결국 서로의 노력으로 깊어집니다.'
    };
  }

  function aiMental(ax, r, mood) {
    var score = 68 + Math.round(mood * 1.1), mi = null;
    if (r) { mi = monthInfo(r); score += mi.score >= 0 ? 8 : -6; score += r.strength.label === '중화' ? 5 : 2; }
    score = clampN(score, 26, 98);
    var bd = score >= 85 ? 'high' : score >= 70 ? 'good' : score >= 55 ? 'mid' : 'low';
    var head = {
      high: '멘탈 배터리 ' + score + '% — 지금이 제일 잘 나가는 때',
      good: '멘탈 배터리 ' + score + '% — 쓸 만해요, 조금만 아껴 쓰면 좋아요',
      mid: '멘탈 배터리 ' + score + '% — 절반쯤 닳았어요',
      low: '멘탈 배터리 ' + score + '% — 오늘은 충전이 먼저예요'
    }[bd];
    var body = {
      high: '에너지가 넘쳐요. 미뤄 둔 연락과 제안을 오늘 처리하면 결과가 남아요. 다만 이럴 때일수록 잠을 줄이지 마세요.',
      good: '쓸 만큼 있어요. 오전에 중요한 일을 끝내고 오후에는 가벼운 일로 바꾸면 하루가 편해져요.',
      mid: '절반쯤 닳았어요. 오늘은 새 일을 벌이기보다 마무리에 쓰면 만족감이 남아요.',
      low: '배터리가 낮아요. 오늘은 나를 위한 시간이 먼저예요. 큰 결정은 내일로 미뤄도 괜찮아요.'
    }[bd];
    var ext = extAxis(ax);
    var drain = DRAIN[ext.k][ext.pole];
    var charge = '';
    if (r) {
      var gw = IX.gaewoon(r);
      charge = '이런 걸로 채워 보세요 — ' + gw.hobby + '. 그리고 ' + gw.space + '에서 10분만 쉬어도 금방 올라와요.';
    } else {
      charge = '10분만 해 보세요 — 물 한 잔 마시고 천천히 걷기, 자기 전 30분 화면 끄기. 이 둘만으로도 절반은 회복돼요.';
    }
    return {
      kicker: 'AI 성향 · 오늘의 멘탈 · 5문항',
      h1: head, score: score, scoreLabel: '멘탈 배터리', stars: starsOf(score),
      chips: ['#' + (bd === 'low' ? '충전 필요' : bd === 'mid' ? '절반 충전' : '충전 양호'), r ? '#' + r.minEl.key + ' 보충' : '#10분 충전'],
      blocks: [
        { i: '🔋', t: '지금 배터리', p: body },
        { i: '🪫', t: '방전되는 순간', p: drain },
        { i: '⚡', t: '10분 충전법', p: charge }
      ],
      saju: (r && mi) ? '🌿 사주로 보면 <b>' + r.ilju.k + '</b> · 이번 달은 ' + mi.el + ' 기운이 들어와요. ' + (mi.level === 'care' ? '일정이 몰리기 쉬우니 빈 시간을 먼저 달력에 넣으세요.' : '몸을 가볍게 움직이는 일이 잘 맞아요.') : '',
      warm: '배터리가 낮은 날은 <b>아무것도 안 한 하루</b>도 잘한 하루예요. 오늘은 나를 먼저 챙기세요.',
      note: '재미로 보는 컨디션 이야기예요. 몸이 불편하면 병원 진료가 먼저입니다.'
    };
  }

  function aiPower(ax, r) {
    var t = quickType(ax);
    var tops = topAxes(ax, 3);
    var blocks = [
      { i: '💪', t: WEAPON[tops[0].k][tops[0].pole], p: AX_USE[tops[0].k][tops[0].pole] },
      { i: '⚡', t: WEAPON[tops[1].k][tops[1].pole], p: AX_USE[tops[1].k][tops[1].pole] }
    ];
    if (r) {
      blocks.push({ i: '🌟', t: '타고난 결 — ' + r.ilju.k, p: clipSent(r.ilju.trait, 2) + ' ' + dotSent(r.ilju.work.split('. ')[0]) });
    } else {
      blocks.push({ i: '🎯', t: WEAPON[tops[2].k][tops[2].pole], p: AX_USE[tops[2].k][tops[2].pole] });
    }
    var MC = ['#DB5C7B', '#E9A23B', '#4A6FBF'];
    return {
      kicker: 'AI 성향 · 숨은 무기 · 5문항',
      h1: t.name + '의 무기 3가지',
      meters: tops.map(function (x, i) {
        return { k: SMT[x.k][x.pole], v: clampN(Math.round(x.pole === 'R' ? ax[x.k] : 100 - ax[x.k]), 16, 96), c: MC[i] };
      }),
      chips: ['#숨은무기', r ? '#' + r.ilju.k.replace(/\s+/g, '') : '#5문항 진단', r ? '#' + r.yearAnimal + '띠' : '#3가지'],
      blocks: blocks,
      saju: '',
      warm: '무기는 자랑하는 게 아니라 <b>한 번씩 꺼내 쓰는 것</b>이에요. 오늘 한 번만 써 보세요.',
      note: '5문항 응답' + (r ? '과 생년월일' : '') + '로 본 참고 결과예요.'
    };
  }

  /* ====================== 공유 ====================== */
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function () { toast('링크를 복사했어요.'); }, function () { toast('주소창의 주소를 복사해 주세요.'); });
    } else { toast('주소창의 주소를 복사해 주세요.'); }
  }
  function shareCurrent() {
    var url = location.origin + location.pathname + (state.cat ? '#' + state.cat : '');
    var name = state.card ? titleOf(state.card) : '단비 운세';
    if (navigator.share) {
      navigator.share({ title: name + ' — 단비 운세', text: name + ' · 무료 운세', url: url }).catch(function () { });
    } else copyText(url);
  }

  /* ====================== 시작 ====================== */
  function init() {
    $$('.cat-tab').forEach(function (b) {
      b.addEventListener('click', function () { selectTab(b.getAttribute('data-cat')); });
    });
    var h = (location.hash || '').replace('#', '');
    if (h && CARDS[h]) selectTab(h, true); else selectTab('saju', true);
    window.addEventListener('hashchange', function () {
      var k = (location.hash || '').replace('#', '');
      if (k && CARDS[k] && k !== state.cat) selectTab(k, true);
    });
    paintBirthLine();

    var edit = $('#birthEdit');
    if (edit) edit.addEventListener('click', function () {
      var main = openSheetShell('내 생년월일');
      main.insertAdjacentHTML('beforeend', '<h2 class="detail-title" style="margin-bottom:6px">내 생년월일</h2>' + birthFormHtml());
      bindBirthForm(function () {
        closeSheet();
        renderList();
        if (state.birth) toast('저장했어요. 이제 카드를 누르면 바로 보여드려요.');
      });
      var del = document.createElement('button');
      del.type = 'button'; del.className = 'btn btn-ghost btn-sm'; del.textContent = '저장한 생년월일 지우기';
      del.style.marginTop = '12px';
      del.addEventListener('click', function () {
        clearBirth(); state.birth = null; state.r = null; paintBirthLine(); closeSheet(); toast('저장한 정보를 지웠어요.');
      });
      main.appendChild(del);
    });

    var ss = $('#sheetShare'); if (ss) ss.addEventListener('click', shareCurrent);
    $$('[data-sheet-close]').forEach(function (b) { b.addEventListener('click', closeSheet); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#sheetRoot').hidden) closeSheet(); });

    window.addEventListener('danbi:lang', function (e) {
      state.lang = (e.detail && e.detail.lang) || 'ko';
      if (state.cat === 'ask' && window.DanbiAsk) renderList();
      /* 첫 화면은 언어팩이 도착하기 전에 그려질 수 있다. 언어가 정해지면 카드 목록을 다시 그린다. */
      if (e.detail && e.detail.initial) renderList();
      /* 잘라 쓴 문장(clip)은 번역된 상태로 그려지므로, 언어를 바꾸면 현재 카드를 다시 그린다.
         엔진 화면(타로·주역 등)은 그린 결과를 유지하기 위해 건드리지 않는다. */
      if (state.card && !state.card.engine && !$('#sheetRoot').hidden) openCard(state.card);
    });

    /* 한 줄 질문 코너: 홈에서 시트를 열 때 쓰는 진입점 */
    window.DanbiAskOpen = function (view, qid) {
      openCard({ id: 'ask-' + (view || 'today'), ask: view || 'today', qid: qid, title: '한 줄 질문', tags: [] });
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
