/* ============================================================
   단비 농촌·텃밭 만능 도우미 — 화면 조작
   탭 전환 · 제철 보관법 검색/카드 · 병해충 도감 · 경영체 자가진단 ·
   생산자 QR 카드 생성 (guide-data.js 위에서 동작)
   ============================================================ */
(function () {
  'use strict';

  var D = window.GUIDE_DATA || { storage: [], pests: [], storageCats: [] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var TABS = ['grow', 'keep', 'pest', 'help', 'qr'];

  /* ============================================================
     1. 탭
     ============================================================ */
  function setTab(key, opts) {
    opts = opts || {};
    if (TABS.indexOf(key) < 0) key = 'grow';

    TABS.forEach(function (k) {
      var btn = document.getElementById('tab-' + k);
      var panel = document.getElementById('panel-' + k);
      if (!btn || !panel) return;
      var on = k === key;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      panel.classList.toggle('is-on', on);
    });

    if (key === 'keep' && !keepReady) renderKeep();
    if (key === 'pest' && !pestReady) renderPest();
    if (key === 'qr') updateQR(true);

    if (!opts.silent) {
      try { history.replaceState(null, '', '#' + key); } catch (e) { /* 무시 */ }
      window.scrollTo({ top: 0, behavior: opts.smooth ? 'smooth' : 'auto' });
    }
    if (opts.focus) {
      var panel = document.getElementById('panel-' + key);
      if (panel) panel.focus({ preventScroll: true });
    }
  }

  function bindTabs() {
    $$('.tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTab(btn.getAttribute('data-tab'), { focus: false });
      });
      btn.addEventListener('keydown', function (e) {
        var i = TABS.indexOf(btn.getAttribute('data-tab'));
        if (i < 0) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); setTab(TABS[(i + 1) % TABS.length], { focus: true }); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); setTab(TABS[(i - 1 + TABS.length) % TABS.length], { focus: true }); }
        if (e.key === 'Home') { e.preventDefault(); setTab(TABS[0], { focus: true }); }
        if (e.key === 'End') { e.preventDefault(); setTab(TABS[TABS.length - 1], { focus: true }); }
      });
    });
    $$('.quick-card').forEach(function (btn) {
      btn.addEventListener('click', function () { setTab(btn.getAttribute('data-tab')); });
    });
  }

  /* ============================================================
     2. 상세 시트 (dialog)
     ============================================================ */
  var sheetEl = null;
  function ensureSheet() {
    if (sheetEl) return sheetEl;
    var d = document.createElement('dialog');
    d.className = 'sheet';
    d.id = 'sheet';
    d.innerHTML = '<div class="sheet-inner">' +
      '<button type="button" class="sheet-x" aria-label="닫기">×</button>' +
      '<div class="sheet-head"><span class="sheet-emoji" aria-hidden="true"></span>' +
      '<div class="sheet-id"><h3 id="sheetTitle"></h3><p class="sheet-sub"></p></div></div>' +
      '<div class="sheet-badges"></div>' +
      '<div class="sheet-body"></div>' +
      '<div class="sheet-foot"></div>' +
      '</div>';
    document.body.appendChild(d);
    d.querySelector('.sheet-x').addEventListener('click', function () { closeSheet(); });
    d.addEventListener('click', function (e) {
      if (e.target === d) closeSheet();
    });
    sheetEl = d;
    return d;
  }

  function openSheet() {
    var d = ensureSheet();
    if (typeof d.showModal === 'function') {
      if (!d.open) d.showModal();
    } else {
      d.setAttribute('open', '');
      d.classList.add('is-fallback');
    }
    document.body.classList.add('sheet-open');
    var inner = d.querySelector('.sheet-inner');
    if (inner) inner.scrollTop = 0;
  }

  function closeSheet() {
    if (!sheetEl) return;
    if (typeof sheetEl.close === 'function' && sheetEl.open) sheetEl.close();
    sheetEl.removeAttribute('open');
    document.body.classList.remove('sheet-open');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showStorage(item) {
    var d = ensureSheet();
    d.querySelector('.sheet-emoji').textContent = item.emoji || '🥬';
    $('#sheetTitle').textContent = item.name;
    d.querySelector('.sheet-sub').textContent = item.cat + ' · 제철 ' + item.season;
    d.querySelector('.sheet-badges').innerHTML =
      '<span class="s-badge s-badge--main">' + esc(item.best) + ' 보관</span>' +
      '<span class="s-badge">' + esc(item.life) + '</span>' +
      '<span class="s-badge">' + esc(item.temp) + '</span>';
    d.querySelector('.sheet-body').innerHTML =
      '<section class="s-sec">' +
        '<h4><span aria-hidden="true">📦</span> 어디에 두나요</h4>' +
        '<p>' + esc(item.place) + '</p>' +
      '</section>' +
      '<section class="s-sec">' +
        '<h4><span aria-hidden="true">🔪</span> 손질은 이렇게</h4>' +
        '<p>' + esc(item.prep) + '</p>' +
      '</section>' +
      '<section class="s-sec s-sec--warn">' +
        '<h4><span aria-hidden="true">⚠️</span> 상하는 신호</h4>' +
        '<p>' + esc(item.signs) + '</p>' +
      '</section>' +
      '<section class="s-sec">' +
        '<h4><span aria-hidden="true">🍳</span> 남으면 이렇게</h4>' +
        '<p class="s-recipes">' + item.recipe.map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') + '</p>' +
      '</section>' +
      (item.tip ? '<p class="s-tip"><span aria-hidden="true">💡</span> ' + esc(item.tip) + '</p>' : '');
    d.querySelector('.sheet-foot').innerHTML =
      '<button type="button" class="btn btn-primary btn-block" data-sheet-close>확인했어요</button>';
    d.querySelector('[data-sheet-close]').addEventListener('click', closeSheet);
    openSheet();
  }

  function showPest(item) {
    var d = ensureSheet();
    d.querySelector('.sheet-emoji').textContent = item.emoji || '🐛';
    $('#sheetTitle').textContent = item.symptom;
    d.querySelector('.sheet-sub').textContent = '의심 원인 · ' + item.likely;
    d.querySelector('.sheet-badges').innerHTML =
      item.crops.map(function (c) { return '<span class="s-badge">' + esc(c) + '</span>'; }).join('');
    d.querySelector('.sheet-body').innerHTML =
      '<section class="s-sec">' +
        '<h4><span aria-hidden="true">🔍</span> 왜 이럴까요</h4>' +
        '<p>' + esc(item.cause) + '</p>' +
      '</section>' +
      '<section class="s-sec">' +
        '<h4><span aria-hidden="true">🌿</span> 이렇게 해보세요</h4>' +
        '<ol class="s-steps">' + item.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '</section>' +
      '<section class="s-sec s-sec--tip">' +
        '<h4><span aria-hidden="true">🛡️</span> 미리 막으려면</h4>' +
        '<p>' + esc(item.prevent) + '</p>' +
      '</section>';
    d.querySelector('.sheet-foot').innerHTML =
      '<button type="button" class="btn btn-primary btn-block" data-sheet-close>확인했어요</button>';
    d.querySelector('[data-sheet-close]').addEventListener('click', closeSheet);
    openSheet();
  }

  /* ============================================================
     3. 제철 보관법
     ============================================================ */
  var keepReady = false;
  var keepCat = '전체';
  var keepQuery = '';

  function shortLife(life) {
    var s = String(life || '').split('(')[0].trim();
    s = s.replace(/^(실온|냉장|냉동)[\s·]*/, '').replace(/^(실온|냉장|냉동)[\s·]*/, '').trim();
    return s || String(life || '');
  }

  function renderKeep() {
    keepReady = true;
    var chips = $('#keepChips');
    var cats = (D.storageCats && D.storageCats.length) ? D.storageCats : ['전체'];
    chips.innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip' + (c === keepCat ? ' is-on' : '') + '" data-cat="' + esc(c) + '" aria-pressed="' + (c === keepCat) + '">' + esc(c) + '</button>';
    }).join('');

    var grid = $('#keepGrid');
    grid.innerHTML = D.storage.map(function (it) {
      return '<button type="button" class="pick-card" data-keep="' + esc(it.id) + '"' +
        ' data-cat="' + esc(it.cat) + '"' +
        ' data-search="' + esc([it.name, it.cat, it.season, it.best, (it.recipe || []).join(' '), it.tip].join(' ')) + '">' +
        '<span class="pc-emoji" aria-hidden="true">' + (it.emoji || '🥬') + '</span>' +
        '<span class="pick-name">' + esc(it.name) + '</span>' +
        '<span class="pick-badge" data-best="' + esc(it.best) + '">' + esc(it.best) + '</span>' +
        '<span class="pick-meta">' + esc(shortLife(it.life)) + '</span>' +
      '</button>';
    }).join('');

    $$('#keepGrid .pick-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-keep');
        var item = D.storage.filter(function (x) { return x.id === id; })[0];
        if (item) showStorage(item);
      });
    });

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      keepCat = b.getAttribute('data-cat');
      $$('#keepChips .chip').forEach(function (c) {
        var on = c === b;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      filterKeep();
    });

    var input = $('#keepSearch');
    var clear = $('#keepClear');
    input.addEventListener('input', function () {
      keepQuery = input.value.trim();
      clear.hidden = !keepQuery;
      filterKeep();
    });
    input.addEventListener('search', function () {
      keepQuery = input.value.trim();
      clear.hidden = !keepQuery;
      filterKeep();
    });
    clear.addEventListener('click', function () {
      input.value = '';
      keepQuery = '';
      clear.hidden = true;
      filterKeep();
      input.focus();
    });
  }

  function filterKeep() {
    var q = keepQuery.toLowerCase();
    var shown = 0;
    $$('#keepGrid .pick-card').forEach(function (card) {
      var catOk = keepCat === '전체' || card.getAttribute('data-cat') === keepCat;
      var qOk = !q || (card.getAttribute('data-search') || '').toLowerCase().indexOf(q) > -1;
      var show = catOk && qOk;
      card.hidden = !show;
      if (show) shown++;
    });
    var none = $('#keepNone');
    if (none) none.hidden = shown > 0;
  }

  /* ============================================================
     4. 병해충
     ============================================================ */
  var pestReady = false;

  function renderPest() {
    pestReady = true;
    var grid = $('#pestGrid');
    grid.innerHTML = D.pests.map(function (it) {
      return '<button type="button" class="pick-card pest-card" data-pest="' + esc(it.id) + '">' +
        '<span class="pc-emoji" aria-hidden="true">' + (it.emoji || '🐛') + '</span>' +
        '<span class="pick-name">' + esc(it.symptom) + '</span>' +
        '<span class="pick-meta">' + esc(it.likely) + '</span>' +
      '</button>';
    }).join('');
    $$('#pestGrid .pick-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-pest');
        var item = D.pests.filter(function (x) { return x.id === id; })[0];
        if (item) showPest(item);
      });
    });
  }

  /* ============================================================
     5. 경영체 자가진단
     ============================================================ */
  var VERDICTS = [
    { min: 0, title: '아직 선택한 항목이 없어요', body: '해당하는 항목을 하나씩 눌러 보세요. 6개 중 3개 이상이면 등록 가능성이 높아요.' },
    { min: 1, title: '지금은 준비 단계예요', body: '농지와 판매 실적부터 확인해 보세요. 1,000㎡가 안 되면 채소·과실은 660㎡, 비닐하우스·온실은 330㎡ 기준을 보시면 됩니다.' },
    { min: 3, title: '조건이 거의 갖춰졌어요', body: '농지대장 등본과 영농사실확인서를 챙겨 가까운 국립농산물품질관리원 지원·사무소에 상담해 보세요.' },
    { min: 5, title: '지금 신청해 볼 수 있어요', body: '작물이 심겨 있는 시점에 방문하거나 인터넷으로 등록 신청을 하세요. 등록 뒤 3년마다 갱신해야 합니다.' }
  ];

  function bindChecklist() {
    var boxes = $$('#checkList input[type="checkbox"]');
    if (!boxes.length) return;
    var result = $('#checkResult');
    function update() {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      var v = VERDICTS[0];
      VERDICTS.forEach(function (x) { if (n >= x.min) v = x; });
      result.innerHTML = '<b>' + v.title + ' <span class="check-count">' + n + '/6</span></b><p>' + v.body + '</p>' +
        '<div class="check-bar" aria-hidden="true"><span style="width:' + Math.round(n / 6 * 100) + '%"></span></div>';
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    update();
  }

  /* ============================================================
     6. 생산자 QR 카드
     ============================================================ */
  var qrTimer = null;
  var lastQR = null;
  var SAMPLE = {
    farm: '안성 K푸드농장',
    crop: '체리 · 쌍둥이 체리',
    tip: '서늘한 곳에 두고 드시기 전에 씻어 주세요.',
    link: 'https://smartstore.naver.com/danbilab',
    phone: '031-000-0000'
  };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function dateLabel(v) {
    if (!v) return '';
    var p = String(v).split('-');
    if (p.length !== 3) return '';
    return p[0] + '년 ' + (+p[1]) + '월 ' + (+p[2]) + '일 수확';
  }

  function qrFields() {
    return {
      farm: $('#fFarm').value.trim(),
      crop: $('#fCrop').value.trim(),
      date: $('#fDate').value,
      tip: $('#fTip').value.trim(),
      link: $('#fLink').value.trim(),
      phone: $('#fPhone').value.trim()
    };
  }

  function setText(el, value, placeholder) {
    if (!el) return;
    var v = value || placeholder || '';
    el.textContent = v;
    el.classList.toggle('is-empty', !value);
  }

  function qrPayload(f) {
    if (/^https?:\/\//i.test(f.link)) return f.link;
    var lines = [];
    if (f.farm) lines.push(f.farm);
    if (f.crop) lines.push(f.crop);
    if (f.date) lines.push(dateLabel(f.date));
    if (f.tip) lines.push('보관: ' + f.tip);
    if (f.phone) lines.push('문의: ' + f.phone);
    return lines.join('\n');
  }

  function drawQR(text) {
    var box = $('#qrBox');
    if (!box) return null;
    if (!text || !window.qrcode) {
      box.innerHTML = '<span class="qr-empty">내용을 넣으면<br>QR이 생겨요</span>';
      lastQR = null;
      return null;
    }
    var qr;
    try {
      if (qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs['UTF-8']) {
        qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
      }
      qr = qrcode(0, 'M');
      qr.addData(text, 'Byte');
      qr.make();
    } catch (e) {
      box.innerHTML = '<span class="qr-empty">내용이 너무 길어요.<br>조금 줄여 주세요.</span>';
      lastQR = null;
      return null;
    }

    var n = qr.getModuleCount();
    var pad = 2;
    var size = n + pad * 2;
    var out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="농장 QR 코드" shape-rendering="crispEdges">',
      '<rect width="' + size + '" height="' + size + '" fill="#ffffff"/>'];
    for (var r = 0; r < n; r++) {
      var c = 0;
      while (c < n) {
        if (!qr.isDark(r, c)) { c++; continue; }
        var start = c;
        while (c < n && qr.isDark(r, c)) c++;
        out.push('<rect x="' + (start + pad) + '" y="' + (r + pad) + '" width="' + (c - start) + '" height="1" fill="#12200f"/>');
      }
    }
    out.push('</svg>');
    box.innerHTML = out.join('');
    lastQR = qr;
    return qr;
  }

  function updateQR(force) {
    var f = qrFields();
    setText($('#pcFarm'), f.farm, '농장 이름');
    setText($('#pcCrop'), f.crop, '작물 · 품목');
    setText($('#pcTip'), f.tip, '보관 팁을 한 줄로 적어 주세요.');

    var dateEl = $('#pcDate');
    var dl = dateLabel(f.date);
    dateEl.textContent = dl || '수확일';
    dateEl.classList.toggle('is-empty', !dl);
    dateEl.hidden = !dl;

    var phoneEl = $('#pcPhone');
    phoneEl.textContent = f.phone;
    phoneEl.hidden = !f.phone;

    var cap = $('#qrCap');
    if (cap) cap.textContent = /^https?:\/\//i.test(f.link) ? '구매·문의 바로가기' : '농장 정보 보기';

    var note = $('#qrNote');
    if (note) {
      note.textContent = /^https?:\/\//i.test(f.link)
        ? 'QR에는 구매 링크가 담겨 있어요. 찍으면 바로 그 주소로 열립니다.'
        : 'QR에는 카드에 적은 농장 정보가 글자로 담겨요. 구매 링크를 넣으면 그 주소로 연결됩니다.';
    }

    if (force === 'now') { drawQR(qrPayload(f)); return; }
    clearTimeout(qrTimer);
    qrTimer = setTimeout(function () { drawQR(qrPayload(f)); }, 140);
  }

  function downloadQR() {
    if (!lastQR) {
      toast('내용을 먼저 넣어 주세요');
      return;
    }
    var n = lastQR.getModuleCount();
    var pad = 4;
    var scale = Math.max(8, Math.round(720 / (n + pad * 2)));
    var px = (n + pad * 2) * scale;
    var cv = document.createElement('canvas');
    cv.width = px; cv.height = px;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = '#12200f';
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (lastQR.isDark(r, c)) ctx.fillRect((c + pad) * scale, (r + pad) * scale, scale, scale);
      }
    }
    var name = (qrFields().farm || 'danbilab').replace(/[\\/:*?"<>|\s]+/g, '') + '-QR.png';
    if (cv.toBlob) {
      cv.toBlob(function (blob) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
        toast('QR 이미지를 저장했어요');
      }, 'image/png');
    } else {
      var a2 = document.createElement('a');
      a2.href = cv.toDataURL('image/png');
      a2.download = name;
      a2.click();
      toast('QR 이미지를 저장했어요');
    }
  }

  function copyCardText() {
    var f = qrFields();
    var lines = [];
    if (f.farm) lines.push(f.farm);
    if (f.crop) lines.push(f.crop);
    if (f.date) lines.push(dateLabel(f.date));
    if (f.tip) lines.push('보관: ' + f.tip);
    if (f.phone) lines.push('문의: ' + f.phone);
    if (f.link) lines.push(f.link);
    var text = lines.join('\n');
    if (!text) { toast('복사할 내용이 없어요'); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('카드 문구를 복사했어요'); },
        function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('카드 문구를 복사했어요'); }
    catch (e) { toast('복사가 안 됐어요. 직접 선택해 주세요'); }
    document.body.removeChild(ta);
  }

  function printCard() {
    document.documentElement.classList.add('printing-card');
    var done = false;
    function after() {
      if (done) return;
      done = true;
      document.documentElement.classList.remove('printing-card');
    }
    window.addEventListener('afterprint', after);
    setTimeout(function () {
      window.print();
      setTimeout(after, 1200);
    }, 60);
  }

  function bindQR() {
    var form = $('#qrForm');
    if (!form) return;
    if (!$('#fDate').value) $('#fDate').value = todayISO();

    ['fFarm', 'fCrop', 'fDate', 'fTip', 'fLink', 'fPhone'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function () { updateQR(); });
      el.addEventListener('change', function () { updateQR('now'); });
    });

    $('#qrSample').addEventListener('click', function () {
      $('#fFarm').value = SAMPLE.farm;
      $('#fCrop').value = SAMPLE.crop;
      $('#fTip').value = SAMPLE.tip;
      $('#fLink').value = SAMPLE.link;
      $('#fPhone').value = SAMPLE.phone;
      $('#fDate').value = '2026-06-18';
      updateQR('now');
      toast('예시 내용을 채웠어요');
    });

    $('#qrReset').addEventListener('click', function () {
      ['fFarm', 'fCrop', 'fTip', 'fLink', 'fPhone'].forEach(function (id) {
        document.getElementById(id).value = '';
      });
      $('#fDate').value = '';
      updateQR('now');
      $('#fFarm').focus();
    });

    $('#qrSave').addEventListener('click', downloadQR);
    $('#qrCopy').addEventListener('click', copyCardText);
    $('#qrPrint').addEventListener('click', printCard);

    updateQR('now');
  }

  /* ============================================================
     7. 토스트
     ============================================================ */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2400);
  }

  /* ============================================================
     시작
     ============================================================ */
  function init() {
    bindTabs();
    bindChecklist();
    bindQR();

    var hash = (location.hash || '').replace('#', '');
    if (TABS.indexOf(hash) > -1) setTab(hash, { silent: true });
    else if (hash === 'calc' || hash === 'detail' || hash === 'calendar') setTab('grow', { silent: true });

    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (TABS.indexOf(h) > -1) setTab(h, { silent: true });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('sheet-open')) closeSheet();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
