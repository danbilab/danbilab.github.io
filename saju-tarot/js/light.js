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
  function firstSent(t) {
    var s = plain(t);
    var m = s.match(/^[^.!?]*[.!?]/);
    return (m ? m[0] : s).trim();
  }
  function clip(t, n) {
    var s = plain(t);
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

  function qMoney(r) {
    var m = monthInfo(r), g = MONEY[m.god] || MONEY['비겁'];
    var s = mScore(g.base, m);
    return {
      kicker: monthKicker(), h1: g.h, score: s, scoreLabel: '이번 달 재물 지수', stars: starsOf(s),
      chips: ['#재물운', '#' + (GOD_TAG[m.god] || '이번 달'), '#' + (r.topGroup === '재성' ? '모으는 사람' : r.topGroup === '식상' ? '만들어내는 사람' : r.topGroup === '관성' ? '책임지는 사람' : r.topGroup === '인성' ? '배우는 사람' : '사람 모으는 힘')],
      blocks: [
        { i: '💰', t: '돈이 들어오는 길', p: g.b },
        { i: '🚧', t: '이번 달 새는 곳', p: (REL_CARE[m.rel.type] || REL_CARE.plain) + ' ' + (m.god === '비겁' ? '특히 빌려주는 돈은 잊고 보내는 마음으로만 하세요.' : '커피·배달처럼 작은 지출을 한 번만 줄여도 남아요.') },
        { i: '🌱', t: '이번 달 한 가지', p: MONEY_HABIT[r.topGroup] || MONEY_HABIT['비겁'] }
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
    return {
      kicker: monthKicker(), h1: g.h, score: s, scoreLabel: '이번 달 애정 지수', stars: starsOf(s),
      chips: ['#애정운', '#' + r.sign.name, '#' + (r.strength.label === '신강' ? '끌면 다가오는 사람' : '천천히 깊어지는 사람')],
      blocks: [
        { i: '💗', t: '이번 달 마음의 흐름', p: g.b },
        { i: '🌬️', t: '조심할 한 가지', p: LOVE_BY_REL[m.rel.type] || LOVE_BY_REL.plain },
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
      kicker: monthKicker(), h1: '이번 달은 ' + h.part.split('·').slice(0, 2).join('·') + ' 쪽을 먼저 챙기면 좋아요',
      score: s, scoreLabel: '이번 달 컨디션 지수', stars: starsOf(s),
      chips: ['#건강운', '#' + h.food.split('·')[0], '#' + ELW[r.minEl.key] + ' 보충'],
      blocks: [
        { i: '🫀', t: '먼저 신호를 보내는 곳', p: h.part + ' — ' + clip(h.tip, 92) },
        { i: '🌦️', t: '이번 달 컨디션', p: relTip[m.rel.type] || relTip.plain },
        { i: '🍽️', t: '몸에 좋은 것', p: h.food + ' 같은 음식이 도움이 돼요. 물 한 잔을 자주, 잠은 평소보다 30분 더.' }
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
    return {
      kicker: monthKicker(), h1: g.h, score: s, scoreLabel: '이번 달 일 지수', stars: starsOf(s),
      chips: ['#직업운', '#' + (GOD_TAG[m.god] || '이번 달'), '#' + (r.ilju ? r.ilju.k.replace(/\s/g, '') : '내 일')],
      blocks: [
        { i: '💼', t: '이번 달 일의 흐름', p: g.b },
        { i: '🧭', t: '잘 맞는 일', p: (w.jobs || []).slice(0, 4).join(' · ') + ' 같은 결이 잘 맞아요. ' + clip(w.jobLines[1], 70) },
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
    return {
      kicker: '내 사주 총평 · ' + r.yearAnimal + '띠 · ' + r.season.ko + ' 태생',
      h1: head,
      score: balance, scoreLabel: '기운 균형', stars: starsOf(balance),
      chips: r.tags.map(function (t) { return String(t).replace(/^#/, '#'); }).slice(0, 4),
      blocks: [
        { i: '🌳', t: '타고난 성향', p: clip(il ? il.trait : dm.nature, 110) },
        { i: '💼', t: '일할 때', p: clip(il ? il.work : dm.work || dm.strength, 105) },
        { i: '💬', t: '사람 사이에서', p: clip(il ? il.love : dm.love || dm.weak, 105) }
      ],
      warm: '좋은 점도 아쉬운 점도 다 내 결이에요. <b>' + tail + '</b>이 가장 큰 무기예요.'
    };
  }

  function qYear(r) {
    var mon = IX.monthly(r);
    var best = mon.best.map(function (x) { return x.m; });
    var care = mon.care.map(function (x) { return x.m; });
    var good = best.length;
    var s = clamp(72 + good * 6, 72, 94);
    return {
      kicker: '2027년 흐름', h1: good >= 3 ? '새 일을 펼치기 좋은 해예요' : good === 2 ? '한 해를 정리하며 가는 해예요' : '쉬엄쉬엄 채워 가는 해예요',
      score: s, scoreLabel: '2027년 흐름 지수', stars: starsOf(s),
      chips: ['#2027', '#좋은 달 ' + best.slice(0, 2).join('·'), '#쉬어갈 달 ' + care.slice(0, 2).join('·')],
      blocks: [
        { i: '🍀', t: '흐름이 열리는 달', p: (best.length ? best.map(function (x) { return x + '월'; }).join(' · ') : '뚜렷하게 열리는 달은 적어요') + ' — 이 달에 미뤄 둔 일을 시작하면 잘 풀려요.' },
        { i: '🌿', t: '한 번 쉬어 갈 달', p: (care.length ? care.map(function (x) { return x + '월'; }).join(' · ') : '크게 흔들리는 달은 없어요') + ' — 큰돈이 나가는 일과 무리한 약속은 이 달을 피하세요.' },
        { i: '🧭', t: '한 해를 쓰는 법', p: '좋은 달에 벌이고 쉬는 달에 정리하세요. 그 리듬만 지켜도 한 해가 가볍게 지나갑니다.' }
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
      case 'money': return qMoney(r);
      case 'love': return qLove(r);
      case 'health': return qHealth(r);
      case 'work': return qWork(r);
      case 'overview': return qOverview(r);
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
    num: '<path d="M46 34h28a6 6 0 0 1 6 6v48a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z" fill="#fff"' + sw() + '/><path d="M49 52h14M49 64h22M49 76h10"' + sw() + '/><text x="76" y="46" font-size="14" font-weight="800" fill="' + INK + '" font-family="sans-serif">7</text>'
  };

  function thumb(key) {
    var artKey = key, pal = 'peach';
    var map = {
      coin: 'peach', heart: 'rose', leaf: 'mint', brief: 'sky', star: 'lemon', cal: 'peach', compass: 'sky',
      spark: 'lav', tag: 'lemon', tarot: 'lav', moon: 'sky', zodiac: 'sky', hand: 'peach', handHeart: 'rose',
      camera: 'mint', face: 'peach', ball: 'lav', rune: 'lav', coin3: 'lemon', aura: 'mint', brain: 'sky',
      ring: 'rose', friends: 'mint', num: 'lemon'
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
    saju: { label: '사주', title: '오늘의 운세', sub: '보고 싶은 카드를 누르면 바로 보여드려요.', chips: ['전체', '재물운', '애정운', '건강운', '직업운', '성향'] },
    tarot: { label: '타로', title: '타로', sub: '마음속 질문을 정하고 카드를 뽑아 보세요.', chips: ['전체', '오늘', '연애', '고민'] },
    daily: { label: '별자리', title: '별자리·띠 운세', sub: '오늘 하루의 기운을 확인해 보세요.', chips: ['전체', '오늘', '내 별자리'] },
    compat: { label: '궁합', title: '궁합', sub: '두 사람의 생년월일만 넣으면 돼요.', chips: ['전체', '연인', '친구'] },
    physio: { label: '손금·관상', title: '손금·관상', sub: '사진 한 장, 또는 그림으로 골라서 봐요.', chips: ['전체', '손금', '관상'] },
    world: { label: '세계 점술', title: '세계 점술', sub: '룬·수정구·주역, 다른 결의 지혜.', chips: ['전체', '룬', '수정구', '주역', '오라'] },
    aime: { label: 'AI 성향', title: 'AI 성향', sub: '몇 가지 질문으로 내 성향을 찾아요.', chips: ['전체'] }
  };

  var CARDS = {
    saju: [
      { id: 'money', title: function () { return curMonth() + '월 재물운'; }, tags: ['재물운', '이번 달'], thumb: 'coin', desc: '이번 달 돈이 들어오는 길과 새는 곳' },
      { id: 'love', title: function () { return curMonth() + '월 애정운'; }, tags: ['애정운', '이번 달'], thumb: 'heart', desc: '이번 달 마음의 흐름과 잘 맞는 사람' },
      { id: 'health', title: function () { return curMonth() + '월 건강운'; }, tags: ['건강운', '이번 달'], thumb: 'leaf', desc: '먼저 챙겨야 할 몸의 신호' },
      { id: 'work', title: function () { return curMonth() + '월 직업·일운'; }, tags: ['직업운', '이번 달'], thumb: 'brief', desc: '이번 달 일이 풀리는 방식' },
      { id: 'overview', title: '내 사주 총평', tags: ['성향', '총평'], thumb: 'star', desc: '타고난 성향·일·관계를 한 번에' },
      { id: 'year', title: '2027년 흐름', tags: ['신년운', '월별'], thumb: 'compass', desc: '좋은 달과 쉬어 갈 달' },
      { id: 'shinsal', title: '숨은 재능 찾기', tags: ['성향', '재능'], thumb: 'spark', desc: '내 안에 이미 있는 무기' },
      { id: 'naming', title: '내 이름·별명 추천', tags: ['성향', '작명'], thumb: 'tag', desc: '부르기 좋은 이름 제안' }
    ],
    tarot: [
      { id: 'today1', title: '오늘의 한 장', tags: ['오늘', '타로'], thumb: 'tarot', desc: '카드 한 장으로 보는 오늘', engine: 'tarot', preset: function () { presetTarot('daily', 1); } },
      { id: 'love3', title: '연애·재회 3장', tags: ['연애', '타로'], thumb: 'heart', desc: '첫 만남 · 지금 · 앞으로', engine: 'tarot', preset: function () { presetTarot('love', 3); } },
      { id: 'decide3', title: '선택의 기로 3장', tags: ['고민', '타로'], thumb: 'compass', desc: '지금 상황 · 조언 · 결과', engine: 'tarot', preset: function () { presetTarot('decide', 3); } }
    ],
    daily: [
      { id: 'zodiac', title: '오늘의 띠 운세', tags: ['오늘', '12띠'], thumb: 'zodiac', desc: '내 띠로 보는 오늘 하루', engine: 'daily', preset: function () { presetZodiac(); } },
      { id: 'signDaily', title: '오늘의 별자리 운세', tags: ['오늘', '별자리'], thumb: 'moon', desc: '12별자리 오늘의 흐름', engine: 'daily', preset: function () { presetSign(); } },
      { id: 'sign', title: '내 별자리 이야기', tags: ['내 별자리', '성향'], thumb: 'zodiac', desc: '타고난 별자리 성향' },
      { id: 'num', title: '내 숫자로 보는 성향', tags: ['내 별자리', '숫자'], thumb: 'num', desc: '생년월일로 보는 내 숫자', engine: 'world', scrollTo: '#worldNum', preset: function () { presetNumero(); } }
    ],
    compat: [
      { id: 'couple', title: '연인·부부 궁합', tags: ['연인', '궁합'], thumb: 'ring', desc: '두 사람, 몇 점일까요?', engine: 'compat', preset: function () { presetCompat(); } },
      { id: 'friend', title: '친구·동료 케미', tags: ['친구', '궁합'], thumb: 'friends', desc: '같이 일할 때 잘 맞는지', engine: 'compat', preset: function () { presetCompat(); } }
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
      { id: 'aime', title: '여섯 가지로 보는 내 성향', tags: ['성향', 'AI'], thumb: 'brain', desc: '몇 가지 질문이면 충분해요', engine: 'aime' }
    ]
  };

  function titleOf(card) { return typeof card.title === 'function' ? card.title() : card.title; }

  function renderList() {
    var tab = TABS[state.cat];
    var list = (CARDS[state.cat] || []).filter(function (c) {
      return state.chip === '전체' || (c.tags || []).indexOf(state.chip) >= 0;
    });
    var box = $('#cardList');
    box.className = state.cat === 'physio' ? 'grid2' : 'list';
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
    $('#homeSub').textContent = tab.sub;
    var bl = $('#birthLine');
    if (bl) bl.hidden = !state.birth || ['saju', 'daily', 'compat'].indexOf(state.cat) < 0;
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
    main.insertAdjacentHTML('beforeend',
      '<div class="detail-head" data-no-i18n><span class="detail-thumb">' + thumb(card.thumb) + '</span>' +
      '<div><h2 class="detail-title">' + esc(titleOf(card)) + '</h2>' +
      '<div class="detail-tags">' + (card.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div></div>');

    if (card.engine) { mountEngine(card, main); return; }
    var box = document.createElement('div');
    box.setAttribute('data-no-i18n', '');
    main.appendChild(box);
    if (card.kind === 'info') renderInfo(card, box); else renderQuick(card, box);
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
      elBarHtml(r) +
      (q.chips && q.chips.length ? '<div class="res-chips">' + q.chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' : '') +
      '</div>';
    html += blocksHtml(q.blocks);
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
    try {
      switch (card.id) {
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

    document.addEventListener('danbi:lang', function (e) {
      state.lang = (e.detail && e.detail.lang) || 'ko';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
