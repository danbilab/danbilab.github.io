/* ==========================================================================
   단비 운세 — 매일 찾아오는 볼거리
   ① 오늘의 띠·별자리 랭킹   ② 꿈 해몽 사전   ③ 오늘의 행운 카드   ④ 행운 숫자·출석 스탬프
   ⑤ 오늘 기분으로 보는 AI 성향   ⑥ 하루하루 달라지는 오늘의 나
   ⑦ 세계 점술 심화 (수비학 · 룬 3알 · 주역 변효 · 수정구 · 오라)
   · 계산은 모두 브라우저 안에서만 하고, 날짜 + 생년월일을 시드로 매일 새 답을 만듭니다.
   · 저장하는 값(기분·출석)도 이 기기(localStorage)에만 남습니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var W = global.World, SC = global.SajuCore, C = global.SajuContent, TR = global.Tarot || {}, D = global.DanbiFunData || {};
  var API = null;

  /* ---------------- 작은 도구 ---------------- */
  function hash(s) { return TR.hash ? TR.hash(s) : 1; }
  function rngOf(s) { return TR.rnd(hash(s)); }
  function pick(r, a) { return a[Math.floor(r() * a.length) % a.length]; }
  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12), y2 = y + 4800 - a, m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }
  var WEEK = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  function gzOf(y, m, d) {
    var idx = SC.mod(jdn(y, m, d) + 49, 60), gi = SC.mod(idx, 10), zi = SC.mod(idx, 12);
    var wd = new Date(y, m - 1, d).getDay();
    return {
      y: y, m: m, d: d, wd: WEEK[wd], key: y + '-' + pad2(m) + '-' + pad2(d),
      idx: idx, ganIdx: gi, zhiIdx: zi, zhiEl: SC.EL[SC.EL_ZHI[zi]],
      ganKo: SC.GAN_KO[gi], zhiKo: SC.ZHI_KO[zi], animal: SC.ZHI_ANIMAL[zi]
    };
  }
  function todayGZ() { var n = new Date(); return gzOf(n.getFullYear(), n.getMonth() + 1, n.getDate()); }
  function dayShift(n) { var t = new Date(); var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + n); return gzOf(d.getFullYear(), d.getMonth() + 1, d.getDate()); }
  function dateLine(gz) { return gz.m + '월 ' + gz.d + '일 ' + gz.wd; }
  /* 날짜는 조각을 나눠 넣습니다 — 화면 번역이 조각마다 정확히 되도록. */
  function dk(gz) { return '<span>' + gz.m + '월 ' + gz.d + '일' + '</span> <span>' + gz.wd + '</span>'; }
  function birth() { try { return API && API.birth ? API.birth() : null; } catch (e) { return null; } }
  function birthKey() { var b = birth(); return b ? (b.y + '.' + b.m + '.' + b.d) : 'none'; }
  function mySign() { var b = birth(); if (!b) return null; try { return API.signByKey(SC.sunSign(b.m, b.d)); } catch (e) { return null; } }
  function myZhi() { var b = birth(); return b ? SC.ZHI[SC.mod(b.y - 4, 60) % 12] : null; }
  function esc(s) { return API.esc(s); }

  var SIGN_EL5 = { '불': '화', '흙': '토', '공기': '목', '물': '수' };
  function signDayScore(sign, gz) {
    var dd = SC.mod(SC.EL.indexOf(gz.zhiEl) - SC.EL.indexOf(SIGN_EL5[sign.el] || '토') + 5, 5);
    var base = 78 + (dd === 4 ? 5 : dd === 1 ? 3 : dd === 0 ? 1 : dd === 2 ? -1 : -4);
    return clampN(base + (hash('sg|' + gz.key + '|' + sign.key) % 9) - 4, 60, 97);
  }
  function starsOf(v) { return v >= 90 ? 5 : v >= 82 ? 4 : v >= 72 ? 3 : 2; }

  /* 다시 그리기 도우미 — 카드 안쪽 상자를 비우고 같은 함수로 다시 채웁니다. */
  function resetBox(main, id, fn) {
    var box = (main && main.id === id) ? main : (main ? main.querySelector('#' + id) : null);
    if (!box) {
      box = document.createElement('div');
      box.id = id;
      if (main) main.appendChild(box);
    }
    box.innerHTML = '';
    fn(box);
  }

  /* ==========================================================================
     ① 오늘의 띠·별자리 랭킹
     ========================================================================== */
  var RANK_CACHE = {};
  function rankSet(kind, dt) {
    var dk = dt ? dt.key : todayGZ().key;
    var ck = kind + '|' + dk;
    if (RANK_CACHE[ck]) return RANK_CACHE[ck];
    var items;
    if (kind === 'zodiac') {
      items = SC.ZHI.map(function (z) {
        var info = C.ZODIAC[z] || { name: z, emoji: '' };
        return { key: z, name: info.name, emoji: info.emoji };
      });
    } else {
      items = C.SIGN.map(function (s) { return { key: s.key, name: s.name, emoji: s.symbol }; });
    }
    items.forEach(function (it) {
      it.v = 61 + (hash('rk|' + kind + '|' + dk + '|' + it.key) % 31) + (hash('rk3|' + kind + '|' + dk + '|' + it.key) % 5);
      it.j = hash('rk2|' + kind + '|' + dk + '|' + it.key);
    });
    items.sort(function (a, b) { return (b.v - a.v) || (a.j - b.j); });
    items.forEach(function (it, i) { it.rank = i + 1; });
    RANK_CACHE[ck] = items;
    return items;
  }
  function rankOf(kind, key) {
    var list = rankSet(kind, null);
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }
  function rankRowsHtml(list, myKey) {
    var body = list.map(function (x) {
      var medal = x.rank === 1 ? '🥇 ' : x.rank === 2 ? '🥈 ' : x.rank === 3 ? '🥉 ' : '';
      return '<div class="rk' + (x.key === myKey ? ' me' : '') + '"><span class="n">' + x.rank + '</span>' +
        '<span class="nm">' + medal + x.emoji + ' <span>' + esc(x.name) + '</span></span><span class="sc">' + x.v + '</span></div>';
    }).join('');
    return body;
  }
  var rankState = { mode: 'sign' };
  function paintRank(main) {
    var b = birth(), sg = mySign(), zi = myZhi();
    var kindName = rankState.mode === 'sign' ? '별자리' : '띠';
    var myKey = rankState.mode === 'sign' ? (sg ? sg.key : null) : (zi || null);
    var list = rankSet(rankState.mode, null);
    var top = list[0], second = list[1], third = list[2];
    var me = myKey ? rankOf(rankState.mode, myKey) : null;
    var gz = todayGZ();
    var rng = rngOf('rkhead|' + top.key + '|' + gz.key);
    var q = {
      kicker: dateLine(gz) + ' · 오늘의 ' + kindName + ' 랭킹',
      kickerHtml: dk(gz) + ' · ' + '<span>오늘의</span> <span>' + kindName + '</span> <span>랭킹</span>',
      h1: top.name + ' — 오늘 가장 밝은 자리',
      score: top.v, scoreLabel: '오늘 1위 지수', stars: starsOf(top.v),
      meters: [{ k: top.name, v: top.v }, { k: second.name, v: second.v }, { k: third.name, v: third.v }],
      chips: ['#오늘의랭킹', '#TOP3', '#' + top.name],
      blocks: [
        { i: '🥇', t: '오늘의 1위', p: pick(rng, D.RANK_REASON[1]) },
        { i: '🥈', t: second.name, p: pick(rng, D.RANK_REASON[2]) },
        { i: '🥉', t: third.name, p: pick(rng, D.RANK_REASON[3]) },
        { i: '🎯', t: '오늘 1위가 잘 맞는 일', p: pick(rng, D.RANK_DO) },
        { i: '🙋', t: '내 순위', p: me ? ('내 ' + kindName + ' 순위는 ' + me.rank + '위예요. ' + pick(rng, D.RANK_TAIL)) : '생년월일을 넣으면 내 순위도 함께 보여드려요.' }
      ],
      warm: '순위는 오늘의 출발점일 뿐이에요. <b>내 자리에서 한 가지만</b> 해도 하루는 충분히 좋아집니다.',
      note: '재미로 보는 순위예요. 매일 0시에 새로 계산됩니다.'
    };
    var html = '<div class="seg" id="rkSeg">' +
      '<button type="button" data-rk="sign" aria-pressed="' + (rankState.mode === 'sign' ? 'true' : 'false') + '">12별자리</button>' +
      '<button type="button" data-rk="zodiac" aria-pressed="' + (rankState.mode === 'zodiac' ? 'true' : 'false') + '">12띠</button></div>' +
      API.hero(q) + API.blocks(q.blocks) +
      '<div class="acc" style="margin-top:14px"><details open><summary>전체 순위 보기</summary><div class="acc-body"><div class="rk-list">' +
      rankRowsHtml(list, myKey) + '</div></div></details></div>' +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      (!b ? '<details class="acc"><summary>내 생년월일 넣기</summary><div class="acc-body" id="rkBirth"></div></details>' : '');
    main.innerHTML = html;
    Array.prototype.forEach.call(main.querySelectorAll('#rkSeg button'), function (btn) {
      btn.addEventListener('click', function () {
        rankState.mode = btn.getAttribute('data-rk');
        resetBox(main, 'funRankBox', paintRank);
      });
    });
    var slot = main.querySelector('#rkBirth');
    if (slot) {
      slot.innerHTML = API.birthFormHtml();
      API.bindBirthForm(function () { resetBox(main, 'funRankBox', paintRank); });
    }
  }

  /* ==========================================================================
     ② 꿈 해몽 사전
     ========================================================================== */
  var dreamState = { cat: '전체', q: '', cur: null };
  function paintDream(main) {
    main.innerHTML = '';
    if (dreamState.cur) { paintDreamDetail(main); return; }
    var q = dreamState.q, cat = dreamState.cat;
    var list = (D.DREAMS || []).filter(function (e) {
      if (cat !== '전체' && e.cat !== cat) return false;
      if (!q) return true;
      return (e.k + ' ' + e.cat + ' ' + e.tone + ' ' + e.read).indexOf(q) >= 0;
    });
    var chips = (D.DREAM_CATS || []).map(function (c) {
      return '<button class="chip" type="button" data-dc="' + esc(c) + '" aria-pressed="' + (c === cat ? 'true' : 'false') + '">' + esc(c) + '</button>';
    }).join('');
    var items = list.length ? list.map(function (e) {
      return '<button class="chip" type="button" data-dk="' + esc(e.k) + '">' + e.e + ' <span>' + esc(e.k) + '</span></button>';
    }).join('') : '<p class="note">찾는 꿈이 없어요. 다른 낱말로 한 번 더 찾아보세요.</p>';
    main.innerHTML = '<div class="res-hero"><div class="res-kicker">꿈 해몽 · 오늘의 길몽 사전</div>' +
      '<h2 class="res-h1">자주 꾸는 꿈을 눌러 보세요</h2>' +
      '<p class="note" style="margin-top:8px">꿈은 마음이 남긴 메모예요. 오늘의 재물·인연·주의할 점까지 같이 읽어 드려요.</p></div>' +
      '<div class="mt14"><input type="text" id="dreamQ" placeholder="꿈 키워드로 찾기 — 예: 돼지, 물, 이빨" value="' + esc(q) + '" aria-label="꿈 찾기"></div>' +
      '<div class="chip-grid mt8" id="dreamCats">' + chips + '</div>' +
      '<div class="chip-grid mt14" id="dreamList">' + items + '</div>' +
      '<p class="note" style="margin-top:14px">꿈은 재미와 참고로 보는 거예요. 마음이 힘들 때는 꿈보다 사람과 이야기하는 게 도움이 됩니다.</p>';
    var inp = main.querySelector('#dreamQ');
    if (inp) {
      inp.addEventListener('input', function () {
        dreamState.q = inp.value.trim();
        var pos = inp.selectionStart;
        resetBox(main, 'funDreamBox', paintDream);
        var i2 = main.querySelector('#dreamQ');
        if (i2) { i2.focus(); try { i2.setSelectionRange(pos, pos); } catch (e) { } }
      });
    }
    Array.prototype.forEach.call(main.querySelectorAll('#dreamCats [data-dc]'), function (btn) {
      btn.addEventListener('click', function () { dreamState.cat = btn.getAttribute('data-dc'); resetBox(main, 'funDreamBox', paintDream); });
    });
    Array.prototype.forEach.call(main.querySelectorAll('#dreamList [data-dk]'), function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-dk');
        dreamState.cur = (D.DREAMS || []).filter(function (x) { return x.k === k; })[0] || null;
        resetBox(main, 'funDreamBox', paintDream);
      });
    });
  }
  function paintDreamDetail(main) {
    var e = dreamState.cur, gz = todayGZ();
    var rng = rngOf('dream|' + gz.key + '|' + e.k);
    var money = clampN(62 + (hash('dm|' + gz.key + '|' + e.k) % 32), 60, 96);
    var love = clampN(60 + (hash('dl|' + gz.key + '|' + e.k) % 34), 58, 96);
    var q = {
      kicker: '꿈 해몽 · ' + e.cat + ' · ' + e.tone,
      kickerHtml: '<span>꿈 해몽</span> · <span>' + e.cat + '</span> · <span>' + e.tone + '</span>',
      h1: e.tone === '길몽' ? '좋은 꿈이에요 — 오늘 흐름이 열려요' : e.tone === '주의' ? '마음을 살펴보라는 꿈이에요' : '흐름을 보는 꿈이에요',
      score: money, scoreLabel: '오늘 재물 흐름', stars: starsOf(money),
      meters: [{ k: '재물 흐름', v: money }, { k: '인연 흐름', v: love }, { k: '마음 온도', v: clampN(64 + (hash('dc|' + gz.key + '|' + e.k) % 30), 60, 96) }],
      chips: ['#' + e.k, '#' + e.cat, '#꿈해몽'],
      blocks: [
        { i: '🌙', t: '꿈이 말하는 것', p: e.read },
        { i: '💰', t: '오늘 재물운', p: e.money },
        { i: '💗', t: '오늘 인연운', p: e.love },
        { i: '🧷', t: '오늘 조심할 점', p: e.care },
        { i: '🍀', t: '오늘의 한 줄', p: pick(rng, D.LUCKY_LINES) }
      ],
      warm: '꿈은 미리 알려 주는 답이 아니라 <b>마음이 건네는 말</b>이에요. 오늘 하루를 가볍게 시작해 보세요.',
      note: '재미와 참고로 보는 꿈 풀이입니다. 같은 꿈도 사람과 상황에 따라 다르게 읽힙니다.'
    };
    main.innerHTML = API.hero(q) + API.blocks(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div style="margin-top:16px"><button class="btn btn-ghost btn-sm" type="button" id="dreamBack">← 다른 꿈 보기</button></div>';
    var back = main.querySelector('#dreamBack');
    if (back) back.addEventListener('click', function () { dreamState.cur = null; resetBox(findBox(main, 'funDreamBox'), 'funDreamBox', paintDream); });
  }
  function findBox(el, id) {
    var n = el;
    while (n) { if (n.id === id) return n; n = n.parentNode; }
    return el;
  }

  /* ==========================================================================
     ③ 오늘의 행운 카드
     ========================================================================== */
  function luckyData() {
    var gz = todayGZ(), sg = mySign(), zi = myZhi();
    var rng = rngOf('lucky|' + gz.key + '|' + birthKey());
    var color = pick(rng, (C.LUCKY_COLORS || ['크림 화이트']));
    var num = pick(rng, (C.LUCKY_NUMS || ['7']));
    var dir = pick(rng, (C.LUCKY_DIRS || ['동쪽']));
    var time = pick(rng, ['오전 9–11시', '오전 11시–오후 1시', '오후 1–3시', '오후 3–5시', '오후 5–7시', '저녁 7–9시']);
    var line = pick(rng, (D.LUCKY_LINES || ['오늘도 충분히 잘하고 있어요.']));
    var zinfo = zi ? (C.ZODIAC[zi] || null) : null;
    return {
      gz: gz, date: dateLine(gz), color: color, num: num, dir: dir, time: time, line: line,
      sign: sg ? (sg.symbol + ' ' + sg.name) : '', zhi: zinfo ? (zinfo.emoji + ' ' + zinfo.name) : '',
      dateKo: gz.m + '월 ' + gz.d + '일', wd: gz.wd,
      signName: sg ? sg.name : '', signSym: sg ? sg.symbol : '',
      zhiName: zinfo ? zinfo.name : '', zhiEmoji: zinfo ? zinfo.emoji : '',
      key: gz.key
    };
  }
  function paintLuckyCard(main) {
    var d = luckyData();
    var who = [d.signName, d.zhiName].filter(Boolean).join(' · ');
    main.innerHTML = '<div class="lucky-card" id="luckyPreview">' +
      '<div class="lc-top">단비 운세 · 오늘의 행운 카드</div>' +
      '<div class="lc-date"><span>' + esc(d.dateKo) + '</span> <span>' + esc(d.wd) + '</span></div>' +
      '<div class="lc-me">' + (who ? (esc(who)) : esc('나의 오늘')) + '</div>' +
      '<div class="lc-grid">' +
      '<div class="lc-cell"><span class="lc-k">행운의 색</span><b>' + esc(d.color) + '</b></div>' +
      '<div class="lc-cell"><span class="lc-k">행운의 숫자</span><b>' + esc(d.num) + '</b></div>' +
      '<div class="lc-cell"><span class="lc-k">행운의 방향</span><b>' + esc(d.dir) + '</b></div>' +
      '<div class="lc-cell"><span class="lc-k">황금 시간</span><b>' + esc(d.time) + '</b></div>' +
      '</div>' +
      '<div class="lc-line">' + esc(d.line) + '</div>' +
      '<div class="lc-foot">danbilab.github.io/saju-tarot</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">' +
      '<button class="btn btn-primary btn-sm" type="button" id="luckySave">🖼️ 이미지로 저장</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="luckyShare">📤 공유하기</button>' +
      '</div>' +
      '<p class="note" style="margin-top:10px">저장한 카드는 사진첩에서 카톡·인스타에 그대로 붙여넣을 수 있어요.</p>' +
      '<div class="warm">오늘의 행운은 <b>작은 습관</b>에서 옵니다. 카드를 저장해 두고 하루에 한 번 꺼내 보세요.</div>';
    var save = main.querySelector('#luckySave');
    if (save) save.addEventListener('click', function () { saveLuckyPNG(d); });
    var sh = main.querySelector('#luckyShare');
    if (sh) sh.addEventListener('click', function () {
      var url = location.origin + location.pathname + '#fun';
      var text = d.date + ' · ' + d.line;
      if (navigator.share) navigator.share({ title: '오늘의 행운 카드 — 단비 운세', text: text, url: url }).catch(function () { });
      else if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(function () { API.toast('오늘의 행운 카드를 복사했어요.'); }, function () { API.toast('주소창의 주소를 복사해 주세요.'); });
      else API.toast('주소창의 주소를 복사해 주세요.');
    });
  }
  function wrapCanvas(ctx, text, maxW) {
    /* 띄어쓰기가 있는 글(영어 등)은 낱말 단위로, 없으면 글자 단위로 줄을 바꿉니다. */
    var out = [], cur = '';
    var src = String(text);
    if (src.indexOf(' ') >= 0) {
      var words = src.split(' ');
      for (var i = 0; i < words.length; i++) {
        var t = cur ? cur + ' ' + words[i] : words[i];
        if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = words[i]; }
        else cur = t;
      }
      if (cur) out.push(cur);
      return out;
    }
    var chars = src.split('');
    for (var j = 0; j < chars.length; j++) {
      var c = cur + chars[j];
      if (ctx.measureText(c).width > maxW && cur) { out.push(cur); cur = chars[j]; }
      else cur = c;
    }
    if (cur) out.push(cur);
    return out;
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawLucky(d) {
    var Wd = 1080, Hd = 1350;
    var cv = document.createElement('canvas');
    cv.width = Wd; cv.height = Hd;
    var x = cv.getContext('2d');
    var SANS = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",system-ui,sans-serif';
    /* 화면 언어로 카드를 그립니다 (한국어 화면이면 그대로). */
    var T = function (s) {
      try { return (global.DANBI_I18N_TR && global.DANBI_I18N_TR(s)) || s; } catch (e) { return s; }
    };
    var g = x.createLinearGradient(0, 0, Wd, Hd);
    g.addColorStop(0, '#FFF8EE'); g.addColorStop(0.55, '#FDF1E4'); g.addColorStop(1, '#F7E8F2');
    x.fillStyle = g; x.fillRect(0, 0, Wd, Hd);
    x.globalAlpha = 0.55; x.fillStyle = '#FFFFFF';
    x.beginPath(); x.arc(120, 120, 190, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(980, 1230, 230, 0, Math.PI * 2); x.fill();
    x.globalAlpha = 1;
    x.fillStyle = '#FFFFFF';
    roundRect(x, 72, 88, Wd - 144, Hd - 176, 54); x.fill();
    x.strokeStyle = 'rgba(180,83,9,0.16)'; x.lineWidth = 3; x.stroke();
    x.textAlign = 'center';
    x.fillStyle = '#B45309'; x.font = '600 30px ' + SANS;
    x.fillText(T('단비 운세 · 오늘의 행운 카드'), Wd / 2, 190);
    x.fillStyle = '#1F2937'; x.font = '800 58px ' + SANS;
    x.fillText(T(d.dateKo) + ' ' + T(d.wd), Wd / 2, 276);
    if (d.sign || d.zhi) {
      x.fillStyle = '#6B7280'; x.font = '500 30px ' + SANS;
      x.fillText([d.signName, d.zhiName].filter(Boolean).map(T).join('  ·  '), Wd / 2, 330);
    }
    var cells = [
      { k: '행운의 색', v: d.color, c: '#FDF2D8' },
      { k: '행운의 숫자', v: d.num, c: '#E9F5EC' },
      { k: '행운의 방향', v: d.dir, c: '#EAF0FB' },
      { k: '황금 시간', v: d.time, c: '#FBEAEF' }
    ];
    var cw = (Wd - 240 - 28) / 2, ch = 158, cx0 = 120, cy0 = 386;
    cells.forEach(function (c, i) {
      var cx = cx0 + (i % 2) * (cw + 28), cy = cy0 + Math.floor(i / 2) * (ch + 24);
      x.fillStyle = c.c; roundRect(x, cx, cy, cw, ch, 32); x.fill();
      x.textAlign = 'left';
      x.fillStyle = '#8A6A4F'; x.font = '600 25px ' + SANS;
      x.fillText(T(c.k), cx + 32, cy + 52, cw - 56);
      x.fillStyle = '#1F2937'; x.font = '800 38px ' + SANS;
      x.fillText(T(String(c.v)), cx + 32, cy + 112, cw - 56);
      x.textAlign = 'center';
    });
    x.textAlign = 'center';
    x.fillStyle = '#B45309'; x.font = '600 27px ' + SANS;
    x.fillText(T('오늘의 한 줄'), Wd / 2, 790);
    x.fillStyle = '#374151'; x.font = '600 36px ' + SANS;
    wrapCanvas(x, T(d.line), Wd - 300).slice(0, 3).forEach(function (ln, i) {
      x.fillText(ln, Wd / 2, 848 + i * 50);
    });
    x.fillStyle = 'rgba(120,110,100,0.62)'; x.font = '400 22px ' + SANS;
    wrapCanvas(x, T('재미와 참고로 보는 무료 운세예요. 입력한 정보는 서버로 보내지 않습니다.'), Wd - 260).slice(0, 2).forEach(function (ln, i) {
      x.fillText(ln, Wd / 2, 1042 + i * 30);
    });
    x.fillStyle = '#B45309'; x.font = '700 27px ' + SANS;
    x.fillText('DanbiLab · ' + T('단비 운세'), Wd / 2, 1132);
    return cv;
  }
  function saveLuckyPNG(d) {
    try {
      var cv = drawLucky(d);
      var url = cv.toDataURL('image/png');
      var a = document.createElement('a');
      a.href = url;
      a.download = 'danbi-lucky-' + d.key + '.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      API.toast('행운 카드를 저장했어요. 사진첩에서 확인해 보세요.');
      try { if (global.gtag) gtag('event', 'save_lucky_card', { date: d.key }); } catch (e) { }
    } catch (e) {
      API.toast('이미지를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    }
  }

  /* ==========================================================================
     ④ 행운 숫자 & 출석 스탬프
     ========================================================================== */
  var VISIT_KEY = 'danbi.visit.v1';
  function visitStore() {
    var o = API.loadJSON(VISIT_KEY) || {};
    if (!o.days || !o.days.length) o.days = [];
    return o;
  }
  function touchVisit() {
    var o = visitStore(), today = todayGZ().key;
    if (o.days.indexOf(today) < 0) {
      o.days.push(today);
      o.days = o.days.slice(-120);
      API.saveJSON(VISIT_KEY, o);
    }
    return o;
  }
  function streakOf(days) {
    var set = {}, n = 0;
    (days || []).forEach(function (k) { set[k] = 1; });
    for (var i = 0; i < 200; i++) {
      var d = dayShift(-i);
      if (set[d.key]) n++;
      else if (i === 0) continue;
      else break;
    }
    return n;
  }
  function numbersData() {
    var gz = todayGZ();
    var rng = rngOf('nums|' + gz.key + '|' + birthKey());
    var pool = [], nums = [];
    for (var i = 1; i <= 45; i++) pool.push(i);
    for (var j = 0; j < 6; j++) {
      var k = Math.floor(rng() * pool.length) % pool.length;
      nums.push(pool.splice(k, 1)[0]);
    }
    nums.sort(function (a, b) { return a - b; });
    var bonus = pool[Math.floor(rng() * pool.length) % pool.length];
    var sg = mySign();
    var tScore = sg ? signDayScore(sg, gz) : (60 + (hash('nt|' + gz.key) % 36));
    var mScore = sg ? clampN(tScore - 1 + ((hash('nm|' + gz.key + '|' + sg.key) % 11) - 5), 54, 97) : clampN(tScore - 2, 54, 96);
    var y = dayShift(-1);
    var tY = sg ? signDayScore(sg, y) : (60 + (hash('nt|' + y.key) % 36));
    var mY = sg ? clampN(tY - 1 + ((hash('nm|' + y.key + '|' + sg.key) % 11) - 5), 54, 97) : clampN(tY - 2, 54, 96);
    var store = touchVisit();
    return {
      gz: gz, nums: nums, bonus: bonus, t: tScore, m: mScore,
      dTot: tScore - tY, dMoney: mScore - mY,
      store: store, streak: streakOf(store.days || []),
      say: pick(rng, D.NUMBER_SAY || ['오늘의 숫자는 작은 습관에서 옵니다.'])
    };
  }
  function stampGrid(days, n) {
    var set = {}; (days || []).forEach(function (k) { set[k] = 1; });
    var out = [];
    for (var i = n - 1; i >= 0; i--) {
      var d = dayShift(-i);
      out.push({ key: d.key, d: d.d, on: !!set[d.key], today: i === 0 });
    }
    return out;
  }
  function diffLine(n, label) {
    var s = n > 0 ? '+' + n : (n === 0 ? '±0' : '' + n);
    var tone = n > 0 ? '#2F7A55' : n < 0 ? '#B45309' : '#6B7280';
    return '<div class="ln-diff"><span>' + esc(label) + '</span><b style="color:' + tone + '">' + esc(s + '점') + '</b><span class="note">어제보다</span></div>';
  }
  function paintLuckyNum(main) {
    var v = numbersData();
    var cells = stampGrid(v.store.days, 14).map(function (d) {
      return '<div class="stamp' + (d.on ? ' on' : '') + (d.today ? ' today' : '') + '"><span class="sd">' + d.d + '</span>' + (d.on ? '<span class="sx">✓</span>' : '') + '</div>';
    }).join('');
    var stampMsg = v.streak >= 7 ? D.STAMP_SAY[4] : v.streak >= 5 ? D.STAMP_SAY[3] : v.streak >= 3 ? D.STAMP_SAY[2] : v.streak >= 2 ? D.STAMP_SAY[1] : v.streak >= 1 ? D.STAMP_SAY[0] : D.STAMP_EMPTY;
    main.innerHTML = '<div class="res-hero"><div class="res-kicker"><span>오늘의 행운 숫자</span> · ' + dk(v.gz) + '</div>' +
      '<h2 class="res-h1">오늘의 행운 번호 6개</h2>' +
      '<div class="ln-row">' + v.nums.map(function (n) { return '<span class="ln-ball">' + n + '</span>'; }).join('') +
      '<span class="ln-plus">+</span><span class="ln-ball bonus">' + v.bonus + '</span></div>' +
      '<p class="note" style="margin-top:10px">' + esc(v.say) + '</p>' +
      '<div class="ln-diffs">' + diffLine(v.dTot, '오늘 총운') + diffLine(v.dMoney, '오늘 재물운') + '</div>' +
      '</div>' +
      '<div class="blk"><div class="blk-ic">📅</div><div class="blk-tx"><p class="blk-t">' + esc('출석 스탬프 · ' + v.streak + '일 연속') + '</p>' +
      '<p class="blk-p">' + esc(stampMsg) + '</p><div class="stamp-grid">' + cells + '</div></div></div>' +
      '<div class="warm">숫자는 <b>오늘의 리듬</b>을 알려 주는 표시예요. 로또나 투자에 쓰는 답은 아니에요.</div>' +
      '<p class="note" style="margin-top:10px">행운 번호는 날짜와 생년월일로 매일 새로 계산해요. 출석 기록은 이 브라우저에만 저장됩니다.</p>' +
      '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="lnReset">출석 기록 지우기</button></div>';
    var rst = main.querySelector('#lnReset');
    if (rst) rst.addEventListener('click', function () {
      API.saveJSON(VISIT_KEY, { days: [] });
      API.toast('출석 기록을 지웠어요.');
      resetBox(main, 'funNumBox', paintLuckyNum);
    });
  }

  /* ==========================================================================
     ⑤ 오늘 기분으로 보는 AI 성향
     ========================================================================== */
  var MOOD_KEY = 'danbi.mood.v1';
  function savedMood() {
    var o = API.loadJSON(MOOD_KEY) || {}, gz = todayGZ();
    if (o.date !== gz.key) return null;
    return (D.MOODS || []).filter(function (m) { return m.k === o.k; })[0] || null;
  }
  function saveMood(k) { API.saveJSON(MOOD_KEY, { date: todayGZ().key, k: k }); }
  function moodChips(cur, id) {
    return '<div class="chip-grid" id="' + (id || 'moodChips') + '">' + (D.MOODS || []).map(function (m) {
      return '<button class="chip" type="button" data-mood="' + m.k + '" aria-pressed="' + (cur && cur.k === m.k ? 'true' : 'false') + '">' + m.e + ' ' + esc(m.name) + '</button>';
    }).join('') + '</div>';
  }
  function moodSection(m, gz) {
    var sg = mySign();
    var base = sg ? signDayScore(sg, gz) : 74;
    var en = clampN(base + (m.k === 'high' ? 10 : m.k === 'proud' ? 8 : m.k === 'sweet' ? 6 : m.k === 'calm' ? 2 : m.k === 'tired' ? -6 : m.k === 'sharp' ? -2 : m.k === 'hazy' ? -4 : -8), 32, 98);
    var focus = clampN(base + (m.k === 'sharp' ? 8 : m.k === 'calm' ? 6 : m.k === 'proud' ? 5 : m.k === 'high' ? 3 : m.k === 'hazy' ? -3 : m.k === 'empty' ? -7 : -1), 30, 98);
    var warm = clampN(base + (m.k === 'sweet' ? 10 : m.k === 'proud' ? 7 : m.k === 'calm' ? 4 : m.k === 'sharp' ? -3 : m.k === 'tired' ? -2 : -5), 32, 98);
    var total = Math.round((en + focus + warm) / 3);
    return {
      kicker: 'AI 성향 · 오늘 기분으로 보기 · ' + dateLine(gz),
      kickerHtml: '<span>AI 성향 · 오늘 기분으로 보기</span> · ' + dk(gz),
      h1: m.head,
      score: total, scoreLabel: '오늘의 나 지수', stars: starsOf(total),
      meters: [{ k: '에너지', v: en }, { k: '집중', v: focus }, { k: '사람 온도', v: warm }],
      chips: ['#' + m.name, '#' + m.mode.replace(/\s+/g, ''), '#오늘의기분'],
      blocks: [
        { i: '🌤️', t: '오늘의 성향', p: m.line },
        { i: '💼', t: '일에서는 이렇게', p: m.work },
        { i: '🤝', t: '사람에게는 이렇게', p: m.people },
        { i: '🍃', t: '오늘의 한 줄 처방', p: m.rx },
        { i: '🚫', t: '오늘 피하면 좋은 것', p: m.avoid },
        { i: '🫧', t: '지금 필요한 것', p: m.need }
      ],
      warm: (m.k === 'empty' || m.k === 'tired') ? '오늘은 <b>쉬는 것도 일</b>이에요. 내일의 나에게 오늘을 맡겨도 괜찮습니다.'
        : '기분은 <b>오늘의 날씨</b>일 뿐이에요. 내일 다른 기분을 고르면 다른 답이 나옵니다.',
      note: D.MOOD_NOTE || '기분은 하루에도 몇 번씩 바뀝니다.'
    };
  }
  function renderMoodResult(m, gz) {
    var q = moodSection(m, gz);
    return API.hero(q) + API.blocks(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div style="margin-top:16px"><button class="btn btn-ghost btn-sm" type="button" id="moodReset">기분 다시 고르기</button></div>';
  }
  function paintMood(main) {
    var gz = todayGZ(), cur = savedMood();
    main.innerHTML = '<div class="res-hero"><div class="res-kicker">AI 성향 · 오늘 기분으로 보기</div>' +
      '<h2 class="res-h1">지금 기분은 어때요?</h2>' +
      '<p class="note" style="margin-top:8px">오늘 기분을 고르면 그 기분에 맞춘 성향과 처방을 보여드려요. 같은 날에도 기분이 다르면 답도 달라집니다.</p>' +
      moodChips(cur, 'moodChips') + '</div><div id="moodResult"></div>';
    var resBox = main.querySelector('#moodResult');
    if (cur && resBox) resBox.innerHTML = renderMoodResult(cur, gz);
    bindMoodEvents(main, gz);
  }
  function bindMoodEvents(main, gz) {
    Array.prototype.forEach.call(main.querySelectorAll('#moodChips [data-mood]'), function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-mood');
        var m = (D.MOODS || []).filter(function (x) { return x.k === k; })[0];
        if (!m) return;
        saveMood(k);
        Array.prototype.forEach.call(main.querySelectorAll('#moodChips [data-mood]'), function (x) {
          x.setAttribute('aria-pressed', x === btn ? 'true' : 'false');
        });
        var box = main.querySelector('#moodResult');
        if (box) { box.innerHTML = renderMoodResult(m, gz); bindMoodResult(box, main); }
        API.toast('오늘 기분을 저장했어요. 기분이 바뀌면 다시 골라 주세요.');
      });
    });
    var box0 = main.querySelector('#moodResult');
    if (box0) bindMoodResult(box0, main);
  }
  function bindMoodResult(box, main) {
    var rs = box.querySelector('#moodReset');
    if (rs) rs.addEventListener('click', function () {
      box.innerHTML = '';
      Array.prototype.forEach.call(main.querySelectorAll('#moodChips [data-mood]'), function (x) { x.setAttribute('aria-pressed', 'false'); });
    });
  }

  /* ==========================================================================
     ⑥ 하루하루 달라지는 오늘의 나
     ========================================================================== */
  function paintDayMe(main) {
    var gz = todayGZ(), sg = mySign(), b = birth(), cur = savedMood();
    var y = dayShift(-1);
    var base = sg ? signDayScore(sg, gz) : (62 + (hash('dm2|' + gz.key) % 32));
    var yest = sg ? signDayScore(sg, y) : (62 + (hash('dm2|' + y.key) % 32));
    var rng = rngOf('dayme|' + gz.key + '|' + birthKey() + '|' + (cur ? cur.k : 'x'));
    var dd = sg ? SC.mod(SC.EL.indexOf(gz.zhiEl) - SC.EL.indexOf(SIGN_EL5[sg.el] || '토') + 5, 5) : 0;
    var elLine = {
      0: '오늘은 내 결이 그대로 겹치는 날이에요. 편하지만 익숙한 답만 고르지 마세요.',
      1: '오늘 들어오는 기운이 나를 살려 줘요. 먼저 말을 거는 쪽이 반응을 받습니다.',
      2: '오늘은 내가 하루를 누르는 쪽이에요. 결정이 빨라지는 대신 말이 세질 수 있어요.',
      3: '오늘 기운이 내 결을 살짝 눌러요. 무리하면 하루가 무거워집니다.',
      4: '오늘은 하루가 나를 도와주는 쪽이에요. 미뤄 둔 일을 꺼내면 잘 풀립니다.'
    }[dd];
    var headPool = {
      high: ['오늘의 나는 조금 앞서 가 있어요', '오늘은 밀면 통하는 날이에요', '오늘은 문이 조금 열려 있어요'],
      mid: ['오늘의 나는 반 보 앞서 가요', '오늘은 무난하게 흐르는 날이에요', '오늘은 정리가 잘 맞는 날이에요'],
      low: ['오늘의 나는 천천히 가도 돼요', '오늘은 확인이 약이 되는 날이에요', '오늘은 쉬어 가는 게 답이에요']
    }[base >= 84 ? 'high' : base >= 72 ? 'mid' : 'low'];
    var strength = [
      '오늘의 강점은 확인이에요. 약속과 금액을 한 번 더 보면 손해를 막습니다.',
      '오늘의 강점은 말이에요. 짧게 건네는 한마디가 일을 풀어 줍니다.',
      '오늘의 강점은 정리예요. 버린 만큼 자리가 생깁니다.',
      '오늘의 강점은 끈기예요. 하나를 끝까지 가져가면 결과가 남습니다.',
      '오늘의 강점은 공감이에요. 상대의 마음을 먼저 읽으면 관계가 깊어집니다.'
    ];
    var careful = [
      '오늘은 조급함만 조심하세요. 하루만 묵히면 대부분 작은 일이 됩니다.',
      '오늘은 말투를 조금만 낮춰 보세요. 같은 말도 다르게 들립니다.',
      '오늘은 큰 결제를 미루세요. 내일 다시 보면 답이 달라집니다.',
      '오늘은 남의 속도에 끌려가지 마세요. 내 페이스가 맞습니다.',
      '오늘은 잠을 줄이지 마세요. 회복이 곧 성과입니다.'
    ];
    var diff = base - yest;
    var diffTxt = diff > 0 ? '어제보다 ' + diff + '점 올라왔어요. 어제 미뤄 둔 일을 오늘 꺼내면 잘 풀립니다.'
      : diff < 0 ? '어제보다 ' + Math.abs(diff) + '점 내려왔어요. 나쁜 날이 아니라 쉬어 가라는 신호예요.'
        : '어제와 같은 흐름이에요. 하던 일을 이어 가면 중간까지는 갑니다.';
    var q = {
      kicker: '오늘의 나 · ' + dateLine(gz) + ' · 일진 ' + gz.ganKo + gz.zhiKo,
      kickerHtml: '<span>오늘의 나</span> · ' + dk(gz) + ' · <span>일진</span> <span>' + gz.ganKo + gz.zhiKo + '</span>',
      h1: pick(rng, headPool),
      score: base, scoreLabel: '오늘의 나 지수', stars: starsOf(base),
      meters: [{ k: '오늘 총운', v: base }, { k: '어제와 비교', v: clampN(50 + diff * 3, 10, 96) }, { k: '마음 온도', v: clampN(base + (cur ? 4 : 0), 30, 98) }],
      chips: ['#오늘의나', '#' + gz.ganKo + gz.zhiKo, cur ? '#' + cur.name : '#기분고르기'],
      blocks: [
        { i: '🌅', t: '오늘의 기운', p: elLine },
        { i: '💪', t: '오늘의 강점', p: pick(rng, strength) },
        { i: '🧷', t: '오늘의 주의', p: pick(rng, careful) },
        { i: '📈', t: '어제와 다른 점', p: diffTxt },
        { i: '🍀', t: '오늘의 한 마디', p: pick(rng, D.LUCKY_LINES || ['오늘도 충분히 잘하고 있어요']) }
      ],
      warm: cur ? '오늘 기분은 <b>' + cur.name + '</b>이에요. 기분이 바뀌면 오늘의 나도 달라집니다.'
        : '기분을 고르면 오늘의 나가 조금 더 또렷해져요. 아래에서 한 번 골라 보세요.',
      note: '재미와 참고로 보는 오늘의 기록입니다. 날짜가 바뀌면 새로 계산돼요.'
    };
    main.innerHTML = API.hero(q) + API.blocks(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div class="acc" style="margin-top:14px"><details' + (cur ? '' : ' open') + '><summary>오늘 기분 바꾸기</summary><div class="acc-body">' + moodChips(cur, 'dayChips') + '</div></details></div>' +
      (!b ? '<details class="acc"><summary>내 생년월일 넣기</summary><div class="acc-body" id="dayBirth"></div></details>' : '');
    Array.prototype.forEach.call(main.querySelectorAll('#dayChips [data-mood]'), function (btn) {
      btn.addEventListener('click', function () {
        saveMood(btn.getAttribute('data-mood'));
        API.toast('기분을 저장했어요. 오늘의 나를 다시 계산했어요.');
        resetBox(main, 'funDayBox', paintDayMe);
      });
    });
    var slot = main.querySelector('#dayBirth');
    if (slot) {
      slot.innerHTML = API.birthFormHtml();
      API.bindBirthForm(function () { resetBox(main, 'funDayBox', paintDayMe); });
    }
  }

  /* ==========================================================================
     ⑦ 세계 점술 심화
     ========================================================================== */
  function paintNumero(main) {
    var b = birth();
    if (!b) {
      main.innerHTML = '<div class="res-hero"><div class="res-kicker">생년월일이 필요해요</div>' +
        '<h2 class="res-h1">생년월일만 넣으면 바로 보여드려요</h2>' +
        '<p class="note" style="margin-top:8px">한 번 넣으면 다른 카드에서도 그대로 써요. 이 브라우저에만 저장됩니다.</p></div>' +
        '<div id="funBirthSlot"></div>';
      var slot0 = main.querySelector('#funBirthSlot');
      if (slot0) { slot0.innerHTML = API.birthFormHtml(); API.bindBirthForm(function () { resetBox(main, 'funNumeroBox', paintNumero); }); }
      return;
    }
    var gz = todayGZ(), year = gz.y;
    var nr = W.numeroReading(b.y, b.m, b.d, year);
    var todayNum = 1 + (hash('tn|' + gz.key + '|' + birthKey()) % 9);
    var q = {
      kicker: '서양 수비학 · ' + dateLine(gz),
      kickerHtml: '<span>서양 수비학</span> · ' + dk(gz),
      h1: '내 인생 숫자는 ' + nr.number + ' — ' + nr.title,
      score: clampN(62 + (nr.number % 9) * 2, 62, 92), scoreLabel: '숫자 흐름', stars: starsOf(72 + (nr.number % 9) * 2),
      chips: ['#수비학', '#' + nr.number, '#' + nr.title],
      blocks: [
        { i: '🔢', t: '인생 숫자 — ' + nr.title, p: nr.text },
        { i: '💼', t: '일에서 빛나는 방식', p: nr.work },
        { i: '💰', t: '돈과 재물', p: nr.money },
        { i: '💗', t: '사랑과 관계', p: nr.love },
        { i: '📅', t: '올해의 숫자 — ' + nr.pyTitle, p: nr.pyText + ' ' + nr.pyMoney },
        { i: '🌞', t: '오늘의 숫자', p: '오늘은 ' + todayNum + '의 기운이 들어와요. ' + (W.NUM_TODAY[todayNum] || '차분히 정리하기 좋은 날') + '.' }
      ],
      warm: '숫자는 <b>내가 편하게 쓰는 언어</b>예요. 좋은 숫자만 골라 기억해도 충분합니다.',
      note: '재미로 보는 수비학 풀이입니다. 계산 과정은 위에 그대로 적어 두었어요.'
    };
    var steps = (nr.steps || []).join(' → ');
    main.innerHTML = API.hero(q) + API.blocks(q.blocks) +
      '<details class="acc" style="margin-top:14px"><summary>어떻게 계산했나요</summary><div class="acc-body"><p class="note">' + esc('생년월일 숫자를 모두 더해 한 자리가 될 때까지 줄입니다. ' + steps) + '</p></div></details>' +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>';
  }

  var runeState = { nonce: 0 };
  function paintRune3(main) {
    var gz = todayGZ();
    var rng = rngOf('rune3|' + gz.key + '|' + birthKey() + '|' + runeState.nonce);
    var pool = (W.RUNES || []).slice();
    var picked = [];
    for (var i = 0; i < 3 && pool.length; i++) {
      var k = Math.floor(rng() * pool.length) % pool.length;
      var r = pool.splice(k, 1)[0];
      picked.push({ rune: r, reversed: rng() < 0.32 });
    }
    if (!picked.length) { main.innerHTML = '<p class="note">룬 정보를 불러오지 못했어요.</p>'; return; }
    var roles = ['과거 · 지금까지 온 길', '현재 · 지금 서 있는 자리', '조언 · 오늘의 태도'];
    var blocks = picked.map(function (p, i) {
      var deep = W.runeDeep(p.rune, p.reversed);
      return {
        i: ['🕯️', '🪞', '🧭'][i],
        t: roles[i],
        p: p.rune.s + ' ' + p.rune.name + ' · ' + p.rune.kw.join('·') + '. ' + (p.reversed ? p.rune.rev : p.rune.up) + ' ' + deep.act
      };
    });
    var entries = picked.map(function (p) { return { rune: p.rune, reversed: p.reversed }; });
    var sum = W.runeSpreadSummary(entries);
    var avg = Math.round(picked.reduce(function (a, p) { return a + (p.reversed ? 62 : 84); }, 0) / picked.length);
    var q = {
      kicker: '북유럽 룬 · 3알 스프레드 · ' + dateLine(gz),
      kickerHtml: '<span>북유럽 룬 · 3알 스프레드</span> · ' + dk(gz),
      h1: '룬 세 알이 말하는 오늘',
      score: avg, scoreLabel: '룬 흐름 지수', stars: starsOf(avg),
      meters: picked.map(function (p, i) { return { k: p.rune.kw[0], v: p.reversed ? 62 : 84 }; }),
      chips: ['#룬', '#' + picked[0].rune.ko, '#' + picked[picked.length - 1].rune.ko],
      blocks: blocks.concat([{ i: '🧵', t: '세 알이 이어 주는 이야기', p: sum }]),
      warm: '룬은 답을 정해 주지 않아요. <b>오늘의 태도</b>를 고르는 데 쓰면 충분합니다.',
      note: '재미로 보는 룬 리딩입니다. 같은 룬도 지금의 마음에 따라 다르게 읽힙니다.'
    };
    main.innerHTML = '<div class="rune-row">' + picked.map(function (p) {
      return '<div class="rune-stone' + (p.reversed ? ' rev' : '') + '"><span class="rs-s">' + p.rune.s + '</span><span class="rs-n">' + esc(p.rune.ko) + '</span>' + (p.reversed ? '<span class="rs-r">역방향</span>' : '') + '</div>';
    }).join('') + '</div>' +
      API.hero(q) + API.blocks(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="runeAgain">↻ 룬 다시 뽑기</button></div>';
    var ag = main.querySelector('#runeAgain');
    if (ag) ag.addEventListener('click', function () { runeState.nonce++; resetBox(main, 'funRuneBox', paintRune3); });
  }

  var ichingState = { nonce: 0 };
  function castHex(rng) {
    var lines = [], sums = [], changing = [];
    for (var i = 0; i < 6; i++) {
      var sum = 0;
      for (var c = 0; c < 3; c++) sum += (rng() < 0.5 ? 3 : 2);
      sums.push(sum);
      lines.push(sum % 2 === 1 ? 1 : 0);
      if (sum === 6 || sum === 9) changing.push(i);
    }
    return { lines: lines, sums: sums, changing: changing };
  }
  function hexBarHtml(lines, changing, small) {
    var h = small ? 8 : 12, out = '';
    for (var i = 5; i >= 0; i--) {
      var yang = lines[i] === 1;
      var ch = changing && changing.indexOf(i) >= 0;
      out += '<div class="hx-line' + (yang ? ' yang' : '') + (ch ? ' chg' : '') + '" style="height:' + h + 'px">' +
        (yang ? '<i></i>' : '<i></i><i></i>') + '</div>';
    }
    return '<div class="hx-box' + (small ? ' sm' : '') + '">' + out + '</div>';
  }
  function paintIchingDeep(main) {
    var gz = todayGZ();
    var rng = rngOf('ich|' + gz.key + '|' + birthKey() + '|' + ichingState.nonce);
    var cast = castHex(rng);
    var lower = W.trigramFromBits(cast.lines.slice(0, 3));
    var upper = W.trigramFromBits(cast.lines.slice(3, 6));
    var h = W.hexagram(upper, lower);
    var R = W.hexReading(h);
    var lines2 = cast.lines.slice();
    cast.changing.forEach(function (i) { lines2[i] = lines2[i] ? 0 : 1; });
    var h2 = W.hexagram(W.trigramFromBits(lines2.slice(3, 6)), W.trigramFromBits(lines2.slice(0, 3)));
    var chNames = cast.changing.map(function (i) { return (i + 1) + '효'; }).join('·');
    var score = 62 + (hash('ichs|' + gz.key + '|' + h.no) % 32);
    var q = {
      kicker: '주역 · 3코인 점 심화 · ' + dateLine(gz),
      kickerHtml: '<span>주역 · 3코인 점 심화</span> · ' + dk(gz),
      h1: '오늘 뽑힌 괘 — ' + h.hanja + ' (' + h.no + ')',
      score: score, scoreLabel: '괘의 흐름 지수', stars: starsOf(score),
      chips: ['#주역', '#동전점', cast.changing.length ? '#변효' : '#변효없음'],
      blocks: [
        { i: '☯️', t: '본괘 풀이', p: R.overview },
        { i: '💼', t: '일·사업운', p: R.work },
        { i: '💰', t: '재물운', p: R.money },
        { i: '💗', t: '인연·대인운', p: R.love },
        { i: '🧭', t: '지금 시기의 태도', p: R.attitude },
        { i: '🔁', t: cast.changing.length ? '변효 — 흐름이 바뀌는 자리' : '변효 없음', p: R.change + ' ' + (cast.changing.length ? '변괘는 ' + h2.hanja + '괘로 흐릅니다. ' + h2.verdict : '') },
        { i: '✨', t: '변화 포인트', p: R.pair }
      ],
      warm: '괘는 결말이 아니라 <b>지금의 방향</b>을 비추는 거울이에요. 오늘 태도 하나만 바꾸면 흐름은 충분히 좋아집니다.',
      note: '재미로 보는 주역 풀이입니다. 효 여섯 개는 동전 세 개를 여섯 번 던져 만듭니다.'
    };
    main.innerHTML = '<div class="hx-wrap">' + hexBarHtml(cast.lines, cast.changing) +
      '<div class="hx-meta"><b>' + esc(h.hanja + ' (' + h.no + ')') + '</b><span>' + esc(h.upper.sym + ' · ' + h.lower.sym) + '</span>' +
      '<span class="note">' + esc('동전 합 ' + cast.sums.join(' · ')) + '</span></div></div>' +
      API.hero(q) + API.blocks(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="ichAgain">🪙 다시 던지기</button></div>';
    var ag = main.querySelector('#ichAgain');
    if (ag) ag.addEventListener('click', function () { ichingState.nonce++; resetBox(main, 'funIchBox', paintIchingDeep); });
  }

  var crystalState = { q: null, nonce: 0 };
  function crystalQuestions() {
    var IX = global.Insight;
    if (IX && IX.crystalQuestions) return IX.crystalQuestions;
    return [{ key: 'direction', emoji: '🧭', text: '내가 지금 가는 방향이 맞을까?' }];
  }
  function paintCrystal(main) {
    var qs = crystalQuestions(), gz = todayGZ();
    var cur = crystalState.q || qs[0].key;
    var rng = rngOf('cry|' + gz.key + '|' + cur + '|' + birthKey() + '|' + crystalState.nonce);
    var roll = rng();
    var res = roll < 0.45 ? 'yes' : roll < 0.75 ? 'no' : 'maybe';
    var label = res === 'yes' ? 'YES' : res === 'no' ? 'NO' : 'MAYBE';
    var det = W.crystalReading(cur, res);
    var qsel = qs.filter(function (x) { return x.key === cur; })[0] || qs[0];
    var omen = pick(rng, W.CRYSTAL_OMEN || ['좋은 신호가 가까이 있어요.']);
    var time = pick(rng, W.CRYSTAL_TIME || ['오후 1–3시']);
    var score = res === 'yes' ? 84 : res === 'maybe' ? 70 : 62;
    var out = {
      kicker: '수정구 심층 리딩 · ' + dateLine(gz),
      kickerHtml: '<span>수정구 심층 리딩</span> · ' + dk(gz),
      h1: '수정구의 답은 ' + label,
      score: score, scoreLabel: '수정구의 기운', stars: starsOf(score),
      chips: ['#수정구', '#' + label, '#심층리딩'],
      blocks: [
        { i: '🔮', t: '수정구의 답', p: pick(rng, (W.CRYSTAL_YESNO[res] || ['수정구가 조용히 빛납니다.'])) },
        { i: '❓', t: '왜 이런 흐름인가', p: det.why },
        { i: '⏳', t: '때는 언제인가', p: det.when },
        { i: '🌱', t: '오늘 할 일', p: det.action + ' (행운의 시간 ' + time + ')' },
        { i: '✨', t: '행운의 징조', p: omen + ' ' + det.sign },
        { i: '⚠️', t: '주의할 점', p: det.warning }
      ],
      warm: '수정구는 <b>내 마음이 이미 아는 답</b>을 비춰 주는 거예요. 답을 정하는 건 언제나 나입니다.',
      note: '재미로 보는 리딩입니다. 큰 결정은 하루 묵혀 다시 생각해 보세요.'
    };
    main.innerHTML = '<div class="chip-grid" id="cryQs">' + qs.map(function (x) {
      return '<button class="chip" type="button" data-cq="' + x.key + '" aria-pressed="' + (x.key === cur ? 'true' : 'false') + '">' + x.emoji + ' ' + esc(x.text) + '</button>';
    }).join('') + '</div>' +
      '<p class="note" style="margin:8px 0 0">' + esc('질문을 고르면 그 질문에 맞춰 깊게 읽어 드려요.') + '</p>' +
      API.hero(out) + API.blocks(out.blocks) +
      '<div class="warm">' + out.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(out.note) + '</p>' +
      '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="cryAgain">🔮 다시 물어보기</button></div>';
    Array.prototype.forEach.call(main.querySelectorAll('#cryQs [data-cq]'), function (btn) {
      btn.addEventListener('click', function () {
        crystalState.q = btn.getAttribute('data-cq');
        crystalState.nonce++;
        resetBox(main, 'funCryBox', paintCrystal);
      });
    });
    var ag = main.querySelector('#cryAgain');
    if (ag) ag.addEventListener('click', function () { crystalState.nonce++; resetBox(main, 'funCryBox', paintCrystal); });
  }

  var auraState = { nonce: 0 };
  function paintAuraDeep(main) {
    var gz = todayGZ();
    var list = W.AURA || [];
    if (!list.length) { main.innerHTML = '<p class="note">오라 정보를 불러오지 못했어요.</p>'; return; }
    var rng = rngOf('aura|' + gz.key + '|' + birthKey() + '|' + auraState.nonce);
    var a = list[Math.floor(rng() * list.length) % list.length];
    var deep = W.auraDeep(a);
    var score = 66 + (hash('auras|' + gz.key + '|' + a.color) % 30);
    var q = {
      kicker: '오라 컬러 · ' + dateLine(gz),
      kickerHtml: '<span>오라 컬러</span> · ' + dk(gz),
      h1: '오늘 나를 감싸는 색은 ' + a.color,
      score: score, scoreLabel: '오라 지수', stars: starsOf(score),
      chips: ['#오라', '#' + a.color, '#' + a.kw[0]],
      blocks: [
        { i: '🌈', t: '오늘의 오라', p: deep.energy },
        { i: '💼', t: '일에서는', p: deep.work },
        { i: '💰', t: '돈에서는', p: deep.money },
        { i: '🚫', t: '피하면 좋은 것', p: deep.avoid },
        { i: '🎁', t: '오늘의 행운 아이템', p: deep.item },
        { i: '✨', t: '오늘의 신호', p: a.sign }
      ],
      warm: '오라는 <b>오늘의 기분을 색으로 본 것</b>이에요. 마음에 드는 색을 곁에 두면 하루가 조금 더 편해집니다.',
      note: '재미로 보는 오라 리딩입니다. 색은 사람마다 다르게 느껴지는 게 당연해요.'
    };
    main.innerHTML = '<div class="aura-chip" style="--glow:' + a.hex + '"><span class="ac-orb"></span><b>' + esc(a.color) + '</b><span class="note">' + esc(a.kw.join(' · ')) + '</span></div>' +
      API.hero(q) + API.blocks(q.blocks) +
      '<div class="warm">' + q.warm + '</div>' +
      '<p class="note" style="margin-top:10px">' + esc(q.note) + '</p>' +
      '<div style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="auraAgain">↻ 오라 다시 보기</button></div>';
    var ag = main.querySelector('#auraAgain');
    if (ag) ag.addEventListener('click', function () { auraState.nonce++; resetBox(main, 'funAuraBox', paintAuraDeep); });
  }

  /* ==========================================================================
     카드 정의 — light.js 카드 목록에 합칩니다
     ========================================================================== */
  function cards() {
    return {
      daily: [
        { id: 'rankToday', title: '오늘의 띠·별자리 랭킹 TOP 3', tags: ['오늘', '띠'], thumb: 'cal', desc: '오늘 1~3위와 내 순위까지', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funRankBox"></div>'); paintRank(main.querySelector('#funRankBox')); } }
      ],
      world: [
        { id: 'wNumero', title: '내 인생 숫자 · 올해 숫자', tags: ['수비학'], thumb: 'num', desc: '생년월일로 보는 수비학 심화', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funNumeroBox"></div>'); paintNumero(main.querySelector('#funNumeroBox')); } },
        { id: 'wRune3', title: '룬 3알 — 과거·현재·조언', tags: ['룬'], thumb: 'rune', desc: '룬 세 알로 보는 심층 리딩', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funRuneBox"></div>'); paintRune3(main.querySelector('#funRuneBox')); } },
        { id: 'wIchingDeep', title: '주역 심화 — 본괘와 변효', tags: ['주역'], thumb: 'coin3', desc: '변효·변괘까지 읽는 동전점', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funIchBox"></div>'); paintIchingDeep(main.querySelector('#funIchBox')); } },
        { id: 'wCrystalDeep', title: '수정구 심층 리딩', tags: ['수정구'], thumb: 'ball', desc: '질문별로 깊게 묻는 수정구', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funCryBox"></div>'); paintCrystal(main.querySelector('#funCryBox')); } },
        { id: 'wAuraDeep', title: '오늘의 오라 색 상세', tags: ['오라'], thumb: 'aura', desc: '색별 일·돈·피할 것·아이템', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funAuraBox"></div>'); paintAuraDeep(main.querySelector('#funAuraBox')); } }
      ],
      aime: [
        { id: 'moodNow', title: '오늘 기분으로 보는 AI 성향', tags: ['오늘', '기분'], thumb: 'brain', desc: '기분을 고르면 오늘의 성향과 처방', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funMoodBox"></div>'); paintMood(main.querySelector('#funMoodBox')); } },
        { id: 'dayMe', title: '오늘의 나 — 하루하루 달라지는 나', tags: ['오늘', '기분'], thumb: 'spark', desc: '오늘 일진 + 기분으로 보는 나', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funDayBox"></div>'); paintDayMe(main.querySelector('#funDayBox')); } }
      ],
      fun: [
        { id: 'dream', title: '꿈 해몽 · 오늘의 길몽 사전', tags: ['꿈'], thumb: 'moon', desc: '42가지 꿈 + 재물·인연·주의', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funDreamBox"></div>'); paintDream(main.querySelector('#funDreamBox')); } },
        { id: 'luckyCard', title: '오늘의 행운 카드 저장', tags: ['행운'], thumb: 'star', desc: '날짜·색·숫자·한 문장을 이미지로', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funLuckyBox"></div>'); paintLuckyCard(main.querySelector('#funLuckyBox')); } },
        { id: 'luckyNum', title: '오늘의 행운 숫자 · 출석 스탬프', tags: ['행운'], thumb: 'num', desc: '행운 번호 6개 · 연속 방문 · 어제 비교', paint: function (main) { main.insertAdjacentHTML('beforeend', '<div id="funNumBox"></div>'); paintLuckyNum(main.querySelector('#funNumBox')); } }
      ]
    };
  }

  global.DanbiFun = {
    cards: cards,
    setAPI: function (a) { API = a; },
    drawLucky: drawLucky,
    luckyData: luckyData,
    streakOf: streakOf,
    touchVisit: touchVisit,
    /* 검사용 — 화면 없이 계산만 돌려 볼 때 씁니다. */
    _t: { rankSet: rankSet, rankOf: rankOf, numbersData: numbersData, moodSection: moodSection, castHex: castHex, luckyData: luckyData, gzOf: gzOf, todayGZ: todayGZ, streakOf: streakOf, drawLucky: drawLucky }
  };
})(window);
