/* ============================================================
    마음의 새벽 · 어른의 이별과 재회 — 확장 코어 A
    홈 · 공통 엔진 · 우리 사이의 여운과 거리 · 거리감과 침묵 읽기
    연락 전 마음 점검 · 기다림과 매듭의 시간
   ============================================================ */
(function () {
  'use strict';

  const DW = window.DW = window.DW || {};
  DW.F = DW.F || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const D = DW;

  /* ---------------- 저장소 (기기 안에서만) ---------------- */
  D.store = {
    get(k, fb) {
      try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; }
    },
    set(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
    },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  D.fmtDate = (d) => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  D.todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  D.keyToDate = (k) => {
    const [y, m, d] = k.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  };
  D.dayGap = (a, b) => Math.round((D.keyToDate(b) - D.keyToDate(a)) / 86400000);
  D.korTime = () => {
    const h = new Date().getHours();
    return h >= 0 && h < 6 ? '새벽' : h < 12 ? '아침' : h < 18 ? '오후' : '밤';
  };
  D.hourNote = () => {
    const h = new Date().getHours();
    if (h >= 0 && h < 4) return '하루 중 마음이 가장 크게 들리는 시간입니다';
    if (h < 6) return '새벽의 끝, 마음이 조금씩 가라앉는 시간입니다';
    if (h < 11) return '아침 햇살이 마음을 조금 데워 주는 시간입니다';
    if (h < 17) return '낮에는 마음이 잠깐 쉬어 갑니다';
    if (h < 22) return '저녁이 되면 생각이 조금씩 돌아오는 시간입니다';
    return '잠들기 전, 마음이 가장 말이 많은 시간입니다';
  };

  /* ---------------- 패널 뼈대 ---------------- */
  D.mount = function (id, intro) {
    const p = document.getElementById(id);
    if (!p) return null;
    p.innerHTML = `<div class="dw-form"><p class="dw-intro">${intro || ''}</p><div class="dw-form-card"></div></div><div class="dw-out" hidden></div>`;
    return p;
  };

  D.form = function (panel, cfg) {
    const slot = $('.dw-form-card', panel);
    slot.innerHTML = `<div class="card">
      ${cfg.qs.map((q, i) => `
        <div class="q">
          <div class="q-title"><div class="q-num">${q.num || 'Q' + (i + 1)}</div><p>${q.title}${q.sub ? `<small>${q.sub}</small>` : ''}</p></div>
          <div class="opts ${q.cols === 1 ? '' : (q.options.length === 4 ? 'two' : '')}" role="group" aria-label="${q.title}">
            ${q.options.map(o => `<button class="opt" type="button" data-q="${q.id}" data-v="${o.v}" aria-pressed="false"><span class="dot"></span><span class="ol">${o.label}${o.sub ? `<small>${o.sub}</small>` : ''}</span><span class="tick">✓</span></button>`).join('')}
          </div>
        </div>`).join('')}
      ${cfg.extra || ''}
      <button class="btn" data-go disabled>${cfg.go || '확인하기'}<span aria-hidden="true">→</span></button>
      <p class="btn-hint">${cfg.hint || ''}</p>
    </div>`;

    const sync = () => {
      const done = cfg.qs.filter(q => cfg.state[q.id]).length;
      const goBtn = $('[data-go]', slot);
      goBtn.disabled = done < cfg.qs.length;
      const hintEl = $('.btn-hint', slot);
      if (cfg.hintFn) hintEl.textContent = cfg.hintFn(done);
    };
    $$('.opt', slot).forEach(btn => btn.addEventListener('click', () => {
      const { q, v } = btn.dataset;
      cfg.state[q] = v;
      $$(`.opt[data-q="${q}"]`, slot).forEach(b => {
        const on = b.dataset.v === v;
        b.classList.toggle('sel', on);
        b.setAttribute('aria-pressed', String(on));
      });
      Sound.tap(); sync();
    }));
    $('[data-go]', slot).addEventListener('click', () => {
      if (cfg.qs.some(q => !cfg.state[q.id])) return;
      cfg.onGo();
    });
    sync();
    return slot;
  };

  D.show = function (panel, html) {
    const out = $('.dw-out', panel);
    $('.dw-form', panel).hidden = true;
    out.hidden = false;
    out.innerHTML = html;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    return out;
  };

  D.resetPanel = function (panel) {
    const out = $('.dw-out', panel);
    out.hidden = true; out.innerHTML = '';
    $('.dw-form', panel).hidden = false;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    Sound.undo();
  };

  D.btns = (o) => {
    o = o || {};
    return `<div class="btn-row">
      <button class="btn gold" data-act="share">${o.share || '📤 결과 공유'}</button>
      <button class="btn ghost" data-act="save">${o.save || '🖼️ 카드 저장'}</button>
    </div>
    <div class="btn-row">
      <button class="btn ghost" data-act="again">${o.again || '↺ 다시 하기'}</button>
      <button class="btn ghost" data-act="home">🏠 다른 방 보기</button>
    </div>`;
  };

  D.acts = function (out, panel, o) {
    const pick = (a) => out.querySelector(`[data-act="${a}"]`);
    const bind = (a, fn) => { const b = pick(a); if (!b) return; if (fn) b.onclick = fn; else b.style.display = 'none'; };
    bind('share', o.share);
    bind('save', o.save);
    bind('again', o.again || (() => D.resetPanel(panel)));
    bind('home', () => (D.goAll ? D.goAll() : switchTab(0)));
  };

  D.shareCard = function (text, title, canvasPromise) {
    if (!canvasPromise) { shareResult({ text, title }); return; }
    canvasPromise.then(c => shareResult({ text, title, canvas: c })).catch(() => shareResult({ text, title }));
  };
  D.saveCard = function (canvasPromise, name) {
    canvasPromise.then(c => saveCanvas(c, name)).catch(() => toast('이미지를 만들지 못했습니다'));
  };

  /* ---------------- 결과 카드 공통 연출 ---------------- */
  D.paintMeters = function (out) {
    requestAnimationFrame(() => {
      $$('[data-fill]', out).forEach(el => { el.style.width = el.dataset.fill + '%'; });
    });
  };

  /* ---------------- 캔버스 카드 엔진 ---------------- */
  const C = {
    title(x, text, y, w) {
      x.textAlign = 'left'; x.fillStyle = '#a9763f'; x.font = `700 22px ${SANS}`;
      x.fillText(text, 104, y);
      x.strokeStyle = 'rgba(233,198,154,.2)'; x.lineWidth = 1;
      x.beginPath(); x.moveTo(104, y + 20); x.lineTo(w - 104, y + 20); x.stroke();
      return y + 58;
    },
    lines(x, text, maxW, font) {
      x.font = font;
      let n = 0; let line = '';
      for (const ch of String(text)) {
        if (ch === '\n') { n++; line = ''; continue; }
        const test = line + ch;
        if (x.measureText(test).width > maxW && line) { n++; line = ch; } else line = test;
      }
      return n + (line ? 1 : 0);
    },
    list(x, b, y) {
      y = C.title(x, b.title, y, 1080);
      b.items.forEach(it => {
        x.fillStyle = b.dot || 'rgba(255,95,147,.9)';
        x.beginPath(); x.arc(114, y - 9, 5.5, 0, Math.PI * 2); x.fill();
        y = wrapText(x, it, 136, y, 820, 40, { font: `400 29px ${SANS}`, color: '#f0e7ee', maxLines: 3 });
        y += 24;
      });
      return y + 8;
    },
    box(x, b, y) {
      const font = `400 27px ${SANS}`;
      const maxL = b.maxLines || 4;
      const n = Math.min(maxL, Math.max(1, C.lines(x, b.text, 820, font)));
      const h = 50 + n * 38 + 36;
      x.fillStyle = b.bg || 'rgba(233,198,154,.09)';
      roundRect(x, 90, y, 900, h, 26); x.fill();
      x.strokeStyle = b.border || 'rgba(233,198,154,.28)'; x.lineWidth = 1.5; x.stroke();
      x.textAlign = 'left'; x.fillStyle = b.tc || '#a9763f'; x.font = `700 21px ${SANS}`;
      x.fillText(b.title, 122, y + 44);
      wrapText(x, b.text, 122, y + 86, 820, 38, { font, color: b.color || '#fff', maxLines: maxL });
      return y + h + 20;
    },
    quote(x, b, y) {
      const maxL = b.maxLines || 4;
      const font = `400 ${b.size || 30}px ${SERIF}`;
      const n = Math.min(maxL, Math.max(1, C.lines(x, b.text, 830, font)));
      const h = (b.title ? 46 : 12) + n * 44 + 46;
      x.fillStyle = b.bg || 'rgba(255,95,147,.1)';
      roundRect(x, 90, y, 900, h, 24); x.fill();
      x.strokeStyle = b.border || 'rgba(255,157,190,.28)'; x.lineWidth = 1.4; x.stroke();
      if (b.title) { x.fillStyle = b.tc || '#c2245a'; x.font = `700 20px ${SANS}`; x.fillText(b.title, 120, y + 42); }
      wrapText(x, b.text, 120, y + (b.title ? 88 : 56), 830, 44, { font, color: b.color || '#fff', maxLines: maxL });
      return y + h + 20;
    },
    bars(x, b, y) {
      y = C.title(x, b.title, y, 1080);
      b.items.forEach(it => {
        x.textAlign = 'left'; x.fillStyle = 'rgba(220,210,222,.92)'; x.font = `500 23px ${SANS}`;
        x.fillText(it.label, 104, y);
        x.textAlign = 'right'; x.fillStyle = it.color || '#a9763f'; x.font = `700 24px ${SERIF}`;
        x.fillText(it.pct + '%', 976, y);
        x.fillStyle = 'rgba(255,255,255,.1)'; roundRect(x, 104, y + 12, 872, 10, 5); x.fill();
        const g = x.createLinearGradient(104, 0, 976, 0);
        g.addColorStop(0, it.c1 || '#c2245a'); g.addColorStop(1, it.c2 || '#a9763f');
        x.fillStyle = g; roundRect(x, 104, y + 12, Math.max(6, 872 * (it.pct / 100)), 10, 5); x.fill();
        x.textAlign = 'left'; y += 58;
      });
      return y + 6;
    },
    tags(x, b, y) {
      y = C.title(x, b.title, y, 1080);
      let cx = 104, cy = y;
      x.font = `600 22px ${SANS}`;
      b.items.forEach(t => {
        const w = x.measureText(t).width + 48;
        if (cx + w > 980) { cx = 104; cy += 50; }
        x.fillStyle = 'rgba(255,255,255,.06)'; roundRect(x, cx, cy - 28, w, 44, 22); x.fill();
        x.strokeStyle = 'rgba(233,198,154,.25)'; x.lineWidth = 1; x.stroke();
        x.fillStyle = '#f3e7ef'; x.fillText(t, cx + 24, cy + 3);
        cx += w + 10;
      });
      return cy + 44;
    }
  };
  D.C = C;

  D.card = function (cfg) {
    const W = 1080, H = 1920, c = newCanvas(W, H), x = c.getContext('2d');
    paintBG(x, W, H); goldFrame(x, W, H);
    x.textAlign = 'center';
    x.fillStyle = 'rgba(233,198,154,.85)'; x.font = `600 22px ${SANS}`;
    x.fillText('D A N B I   L A B', W / 2, 118);
    x.fillStyle = '#fff'; x.font = `700 ${cfg.titleSize || 54}px ${SERIF}`;
    x.fillText(cfg.title, W / 2, 196);
    x.fillStyle = 'rgba(185,174,187,.8)'; x.font = `400 21px ${SANS}`;
    x.fillText(cfg.sub || (D.fmtDate(new Date()) + '  ·  새벽의 기록'), W / 2, 234);

    let y = 286;
    if (cfg.chip) {
      x.font = `700 22px ${SANS}`;
      const tw = x.measureText(cfg.chip).width + 56;
      x.strokeStyle = cfg.chipColor || '#a9763f'; x.lineWidth = 2;
      roundRect(x, (W - tw) / 2, y, tw, 46, 23); x.stroke();
      x.fillStyle = cfg.chipColor || '#a9763f';
      x.fillText(cfg.chip, W / 2, y + 31);
      y += 76;
    }
    if (cfg.big) {
      const g = x.createLinearGradient(W / 2 - 260, y, W / 2 + 260, y + 130);
      g.addColorStop(0, '#ffffff'); g.addColorStop(.55, '#ffd0de'); g.addColorStop(1, '#a9763f');
      x.fillStyle = g; x.font = `700 ${cfg.big.size || 118}px ${SERIF}`;
      x.fillText(String(cfg.big.value), W / 2 - (cfg.big.unit ? 22 : 0), y + (cfg.big.size || 118) * 0.8);
      if (cfg.big.unit) {
        x.fillStyle = 'rgba(255,255,255,.7)'; x.font = `500 44px ${SANS}`;
        x.fillText(cfg.big.unit, W / 2 + 74, y + (cfg.big.size || 118) * 0.8);
      }
      y += (cfg.big.size || 118) + 24;
      if (cfg.big.label) {
        x.fillStyle = 'rgba(185,174,187,.85)'; x.font = `600 22px ${SANS}`;
        x.fillText(cfg.big.label, W / 2, y);
        y += 34;
      }
      if (cfg.big.note) {
        x.fillStyle = 'rgba(238,229,239,.85)'; x.font = `400 22px ${SANS}`;
        y = wrapText(x, cfg.big.note, W / 2, y, 820, 32, { font: `400 22px ${SANS}`, color: 'rgba(238,229,239,.85)', align: 'center', maxLines: 2 });
        y += 10;
      }
      y += 24;
    }
    cfg.blocks.forEach(b => {
      if (y > 1640) return;
      if (b.type === 'list') y = C.list(x, b, y);
      else if (b.type === 'box') y = C.box(x, b, y);
      else if (b.type === 'quote') y = C.quote(x, b, y);
      else if (b.type === 'bars') y = C.bars(x, b, y);
      else if (b.type === 'tags') y = C.tags(x, b, y);
      y += 8;
    });
    if (y < 1520) {
      x.save();
      x.strokeStyle = 'rgba(233,198,154,.3)'; x.lineWidth = 1;
      x.beginPath(); x.moveTo(W / 2 - 90, 1642); x.lineTo(W / 2 + 90, 1642); x.stroke();
      x.textAlign = 'center';
      x.fillStyle = 'rgba(233,198,154,.8)'; x.font = `700 27px ${SERIF}`;
      x.fillText('마 음 의  새 벽', W / 2, 1694);
      x.fillStyle = 'rgba(185,174,187,.6)'; x.font = `400 21px ${SANS}`;
      x.fillText('혼자여도 괜찮은, 마음을 내려놓는 공간', W / 2, 1730);
      x.restore();
    }
    brandFooter(x, W, H, cfg.footer || '마음의 새벽 · 단비랩 · 재미로 보는 콘텐츠');
    return c;
  };

  /* ---------------- 탭 / 홈 ---------------- */
  const HOME = [
    {
      cat: '🌙 지금 견디기 어려운 밤', note: '혼자 견디지 않아도 됩니다',
      items: [
        { tab: 16, emoji: '🌙', name: '새벽의 숨 고르기', desc: '말로 다 하지 못한 마음을 3분 동안', nw: 1 },
        { tab: 14, emoji: '⏳', name: '24시간의 유예', desc: '연락 버튼 앞에서, 하루만 미뤄 두기' },
        { tab: 6, emoji: '✍️', name: '연락 전 마음 점검', desc: '그리움인지 외로움인지, 먼저 확인' }
      ]
    },
    {
      cat: '🕯️ 오늘의 마음', note: '괜찮은 척하지 않아도 됩니다',
      items: [
        { tab: 12, emoji: '🔍', name: '내 마음 읽기', desc: '설명되지 않는 감정을 다정하게', nw: 1 },
        { tab: 13, emoji: '💭', name: '묻지 못한 질문', desc: '왜 변했는지, 정말 사랑했는지' },
        { tab: 11, emoji: '🕯️', name: '오늘 밤의 문장', desc: '잠들기 전, 마음에 남길 한 문장' }
      ]
    },
    {
      cat: '🗂️ 마음 정리', note: '지우는 것이 아니라, 고이 보내는 일',
      items: [
        { tab: 9, emoji: '✉️', name: '보내지 못할 편지', desc: '간직하거나, 밤하늘에 보내거나' },
        { tab: 17, emoji: '🗂️', name: '기억의 서랍', desc: '좋았던 장면을 골라 담아 두기', nw: 1 },
        { tab: 15, emoji: '🌱', name: '14일의 여정', desc: '상처 대신 추억으로, 하루씩' }
      ]
    },
    {
      cat: '🧭 그 사람이 궁금한 밤', note: '확률보다 먼저, 두 사람 사이의 온도',
      items: [
        { tab: 4, emoji: '🌙', name: '우리 사이의 여운과 거리', desc: '남은 정과, 멀어진 현실을 함께' },
        { tab: 5, emoji: '🧭', name: '거리감과 침묵 읽기', desc: '끊긴 연락, 예의 바른 거리두기' },
        { tab: 7, emoji: '⏳', name: '기다림과 매듭의 시간', desc: '기다릴 때와 매듭지을 때' },
        { tab: 10, emoji: '💬', name: '말과 침묵의 온도', desc: '짧은 답장, 뜸해진 연락의 뜻' }
      ]
    },
    {
      cat: '✉️ 보낼 것인가, 두고 볼 것인가', note: '결정은 서두르지 않아도 됩니다',
      items: [
        { tab: 3, emoji: '✉️', name: '안부 메시지 점검', desc: '보내기 전에 문장과 마음을 함께' },
        { tab: 2, emoji: '🕯️', name: '세 장의 타로', desc: '지금의 마음, 막고 있는 것, 할 수 있는 일' },
        { tab: 8, emoji: '⚖️', name: '다시 만난다면', desc: '3개월 뒤, 같은 자리로 돌아갈까' },
        { tab: 1, emoji: '📊', name: '우리의 재회 가능성', desc: '다시 만나려면 무엇이 달라져야 하는가' }
      ]
    }
  ];
  D.ROOMS = [{ tab: 0, emoji: '🏠', name: '홈', desc: '오늘의 마음 입구 · 감정 선택' }].concat(HOME.flatMap(g => g.items));

  /* 상단 5탭 — 가로 스크롤 없는 한 줄 고정 탭 */
  D.CATS = [
    { key: 'all', emoji: '🏠', label: '전체', groups: null,
      hero: ['마음의 새벽,<br>겨우 잠이 든 시간', '오늘도 그 사람이 생각났습니까.<br><b>잊지 못하는 마음을 탓하지 마십시오.</b><br>여기서는 천천히, 정직하게 마음을 들여다봅니다.'] },
    { key: 'urgent', emoji: '🌙', label: '견디기', groups: [0],
      hero: ['지금 견디기<br>어려운 밤이라면', '혼자 견디지 않아도 됩니다.<br>먼저 <b>숨</b>을 고르고, 그다음에 이야기해 봅시다.'] },
    { key: 'heart', emoji: '🕯️', label: '마음', groups: [1],
      hero: ['오늘의 마음은<br>어떤 상태입니까', '설명되지 않는 감정도 있습니다.<br>이름을 붙이지 않아도, <b>읽어볼</b> 수는 있습니다.'] },
    { key: 'sort', emoji: '🗂️', label: '정리', groups: [2],
      hero: ['마음 정리,<br>고이 보내는 시간', '지우는 것이 아니라,<br><b>간직하거나 놓아주는</b> 일입니다.'] },
    { key: 'them', emoji: '🧭', label: '상대', groups: [3, 4],
      hero: ['그 사람의 마음이<br>궁금한 밤', '확률보다 먼저, <b>두 사람 사이의 온도</b>를.<br>해석은 천천히, 단정하지 않고.'] }
  ];

  function featBadges(it, badges, pick) {
    let s = '';
    if (it.nw) s += '<span class="nw">NEW</span>';
    else if (badges[it.tab]) s += `<span class="nw">${badges[it.tab]}</span>`;
    if (it.tab === pick) s += '<span class="now-badge">지금</span>';
    return s ? `<span class="fbadges">${s}</span>` : '';
  }

  function featCard(it, badges, pick) {
    return `<button class="feat" type="button" data-tab="${it.tab}">
      <span class="fi" aria-hidden="true">${it.emoji}</span>
      ${featBadges(it, badges, pick)}
      <span class="ftxt"><b>${it.name}</b><small>${it.desc}</small></span>
    </button>`;
  }

  function groupBlock(g, badges, pick, showHead) {
    return `${showHead ? `<div class="cat-head">${g.cat}</div>
      <p class="cat-note">${g.note}</p>` : ''}
      <div class="feat-list">${g.items.map(it => featCard(it, badges, pick)).join('')}</div>`;
  }

  function buildHome() {
    const p = document.getElementById('p0');
    if (!p) return;
    const h = new Date().getHours();
    const pick = h < 6 ? 9 : h < 12 ? 15 : h < 18 ? 12 : 24;
    const ch = D.store.get('danbi.reunion.challenge.v1', null);
    const mems = D.store.get('danbi.reunion.memories.v1', []) || [];
    const badges = {};
    if (ch && ch.days) {
      const n = Object.keys(ch.days).length;
      if (n > 0 && n < 14) badges[15] = n + '일째';
      if (n >= 14) badges[15] = '완주';
    }
    if (mems.length) badges[17] = mems.length + '개';

    const cat = (D.CATS || []).find(c => c.key === (D.activeCat || 'all')) || null;
    const isAll = !cat || cat.key === 'all' || !cat.groups;
    const homeTop = `<p class="dw-home-lead">지금의 마음에 가장 가까운 곳부터, <b>천천히</b> 들러 보십시오.</p>
      <div class="dw-now">🕯️ 지금 <b>${D.korTime()} ${new Date().getHours()}시 ${String(new Date().getMinutes()).padStart(2, '0')}분</b></div>
      <p class="dw-now-note">${D.hourNote()}</p>

      <div class="quick-grid">
        <button class="quick" data-quick="want"><em>🕯️</em><span><b>오늘은 그 사람이 너무 그립습니다</b><small>내 마음이 무엇인지 먼저 읽기</small></span><i>›</i></button>
        <button class="quick" data-quick="impulse"><em>🌙</em><span><b>연락하고 싶은데, 아직은 아닌 것 같습니다</b><small>하루를 두고 마음을 점검하기</small></span><i>›</i></button>
        <button class="quick" data-quick="linger"><em>🗂️</em><span><b>아직 정리가 되지 않았습니다</b><small>기억의 서랍에 고이 담아 두기</small></span><i>›</i></button>
        <button class="quick" data-quick="heal"><em>🌱</em><span><b>좋았던 기억으로 남기고 싶습니다</b><small>14일의 여정 시작하기</small></span><i>›</i></button>
      </div>`;

    const sections = isAll
      ? HOME.map(g => groupBlock(g, badges, pick, true)).join('')
      : cat.groups.map(gi => groupBlock(HOME[gi], badges, pick, cat.groups.length > 1)).join('');

    const books = `<div class="books">
        <h3>새벽에 곁에 두는 책</h3>
        <p>이별의 계절을 지나는 마음 곁에 두는 문장들</p>
        <div class="book-list">
          <a class="book" href="https://smartstore.naver.com/danbilab/products/13892506806" target="_blank" rel="noopener noreferrer">
            <span class="cv">계절</span>
            <span><b>잠시 머물렀어도, 내 계절이었던 사람</b><small>이별 후의 계절을 지나는 사람에게</small></span>
            <span class="pr">12,900원</span>
          </a>
          <a class="book" href="https://smartstore.naver.com/danbilab/products/13892481874" target="_blank" rel="noopener noreferrer">
            <span class="cv b">내 편</span>
            <span><b>결국 내 편은 너 하나더라</b><small>흔들리는 밤, 마음을 다독이는 문장</small></span>
            <span class="pr">12,900원</span>
          </a>
          <a class="book" href="https://smartstore.naver.com/danbilab/products/13892495649" target="_blank" rel="noopener noreferrer">
            <span class="cv c">저녁</span>
            <span><b>사랑은 거창한 게 아니라 너와 먹는 저녁</b><small>일상의 온기로 돌아오는 마음</small></span>
            <span class="pr">12,900원</span>
          </a>
        </div>
        <p style="margin:12px 0 0;font-size:12.5px;color:var(--txt-mute);line-height:1.7">스마트스토어에서 만나요 · 구매는 작가에게 큰 힘이 됩니다 🌙</p>
      </div>`;

    p.innerHTML = (isAll ? homeTop : '') + sections + (isAll ? books : '');

    $$('.quick', p).forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.quick;
      if (k === 'want') { switchTab(12); setTimeout(() => { if (D.presetFeel) D.presetFeel('want'); }, 320); }
      else if (k === 'impulse') switchTab(16);
      else if (k === 'linger') switchTab(17);
      else switchTab(15);
      Sound.tap();
    }));
    $$('.feat', p).forEach(b => b.addEventListener('click', () => switchTab(Number(b.dataset.tab))));
  }
  D.buildHome = buildHome;

  /* ============================================================
     F1 · p4 우리 사이의 여운과 거리
     ============================================================ */
  const FAR = {
    periods: [
      { v: 'w1', label: '한 달 이내', sub: '아직 온기가 남은 때', warm: 86, apart: 24, ready: 22 },
      { v: 'm1', label: '한두 달', sub: '무뎌지고 비어 가는 때', warm: 74, apart: 38, ready: 30 },
      { v: 'm3', label: '서너 달', sub: '계절이 한 번 바뀐 때', warm: 56, apart: 54, ready: 40 },
      { v: 'm6', label: '여섯 달 이상', sub: '각자의 계절이 된 때', warm: 38, apart: 70, ready: 46 }
    ],
    reasons: [
      { v: 'silent', label: '말없이 끝났습니다', sub: '설명 없이 멀어짐', warm: 6, apart: 2, ready: -6 },
      { v: 'fight', label: '말이 날카로워졌습니다', sub: '서운함이 쌓여 터짐', warm: 2, apart: 0, ready: -3 },
      { v: 'bored', label: '서로가 지쳐 있었습니다', sub: '온기가 식어 감', warm: -8, apart: 6, ready: 2 },
      { v: 'timing', label: '현실이 버거웠습니다', sub: '일·거리·집안', warm: 4, apart: 9, ready: 4 },
      { v: 'trust', label: '믿음이 무너졌습니다', sub: '거짓말·다른 마음', warm: -6, apart: 10, ready: -11 }
    ],
    state: {
      silent: {
        e: ['말없이 남은 자리', '말없이 끝난 사랑은 마지막 인사가 없어서 더 오래 남습니다. 그 사람도 그 밤을 기억합니다. 다만 설명하면 더 커질까 봐, 끝내 문을 닫지 못한 채 등을 돌린 것입니다.'],
        l: ['설명하지 못한 시간', '시간이 지나면서 "그때 한마디 했더라면"이 천천히 올라옵니다. 미련이라기보다, 제대로 마무리하지 못한 일에 대한 미안함입니다.']
      },
      fight: {
        e: ['식지 않은 문장', '화는 이미 식었습니다. 남은 것은 화가 아니라, 마지막에 자기 입에서 나온 그 한 문장입니다. 그 문장을 되감느라 잠이 얕아진 밤이 많습니다.'],
        l: ['남아 있는 표정', '싸운 이유는 흐려졌는데, 그날 당신의 표정은 아직 남아 있습니다. 미안함과 억울함이 반씩이라, 먼저 말을 꺼내는 일이 아직 어렵습니다.']
      },
      bored: {
        e: ['지친 온기', '권태는 사랑이 없어서 오지 않습니다. 둘 다 숨 쉴 틈이 없어서, 서로를 보는 대신 각자의 하루를 보느라 온 경우가 많습니다. 지금 그 사람이 떠올리는 것은 사랑이 아니라 편안함입니다.'],
        l: ['늦게 알아차린 편안함', '한참이 지나서야 "그때는 참 편했구나"를 알아차립니다. 그 사람도 압니다. 다만 스스로를 탓했던 시간이 길어서, 마음보다 자존심이 먼저 말을 막습니다.']
      },
      timing: {
        e: ['버거웠던 현실', '마음이 없어서 헤어진 것이 아닙니다. 상황이 버거웠을 뿐입니다. 그래서 그 사람도 지금 "내가 무엇을 어쩔 수 있었을까"를 되묻고 있습니다.'],
        l: ['정리된 현실, 식은 온도', '상황은 조금씩 정리되었습니다. 그런데 그 사이 두 사람의 온기도 식었습니다. 미련은 남아도, 그때로 돌아갈 수는 없다는 것을 둘 다 압니다.']
      },
      trust: {
        e: ['닫힌 문', '애정보다 믿음이 먼저 무너지면 방어가 가장 단단해집니다. 마음이 돌아오는 속도보다, 또 다칠까 봐 겁이 나는 속도가 훨씬 빠릅니다.'],
        l: ['천천히 굳은 자리', '시간이 지나며 조금씩 사정을 붙여 봅니다. 다만 다시 믿는 일은 마음의 문제가 아니라 안전의 문제라서, 아주 천천히 움직입니다.']
      }
    },
    thoughts: {
      silent: [
        ['당신이 마지막으로 보낸 메시지를 아직 지우지 못했습니다. 읽지는 않지만, 지우지도 않았습니다.', '공통된 지인을 통해 당신의 근황을 한 번쯤 들었습니다. 아는 척은 하지 않았지만, 귀는 열려 있었습니다.'],
        ['"먼저 연락하면 내가 지는 것"이라는 생각으로 스스로를 붙잡고 있습니다.', '"지금 연락하면 모든 걸 설명해야 한다"는 부담이 아직 큽니다. 설명할 말이 없어서가 아니라, 다 담을 자신이 없어서입니다.'],
        ['그날 왜 아무 말도 하지 못했는지, 스스로에게 몇 번이고 묻습니다.', '당신이 그 밤을 어떻게 보냈는지, 아직도 가끔 궁금해합니다.']
      ],
      fight: [
        ['마지막에 자기가 뱉은 문장을 계속 되감고 있습니다.', '싸운 이유는 잊었는데, 그날의 표정은 아직 남아 있습니다.'],
        ['당신이 울었을 때의 얼굴이 자꾸 떠오릅니다. 미안하다는 말을 하지 못한 것이 걸립니다.', '"그때 서로 좀 쉬었어야 했는데" — 그 생각이 요즘 자주 옵니다.'],
        ['먼저 사과하면 지는 것 같아서, 문장을 세 번쯤 고쳐 쓰다 지웠습니다.', '이제는 이기고 지는 문제가 아니라는 걸 압니다. 그냥 돌아가고 싶은 쪽에 가깝습니다.']
      ],
      bored: [
        ['"왜 마음이 식었을까"보다 "내가 무엇을 놓쳤을까"를 더 많이 생각합니다.', '함께 다니던 동네 카페 앞을 지나며 "그때가 편했지" 하고 멈칫했습니다.'],
        ['혼자 있는 시간이 길어지면서, 당신이 해 주던 사소한 일들이 자꾸 보입니다.', '당신이 좋아하던 것들을 여전히 기억합니다. 인정은 하지 않지만요.'],
        ['연락하고 싶은 마음과 "이제 와서 무슨 말을" 하는 마음이 계속 줄다리기 중입니다.', '"그 사람은 잘 지내겠지" 하고 스스로를 달래는 중입니다.']
      ],
      timing: [
        ['"상황만 아니었으면" — 그 생각을 지우지 못하고 있습니다.', '그때의 결정을 후회하는지, 지금이 맞는지 아직 답을 내지 못했습니다.'],
        ['당신이 아무 내색 없이 버텨 준 시간이 자꾸 떠오릅니다.', '두 사람 다 지친 걸 알면서도, "조금만 더 버텼으면" 싶어 합니다.'],
        ['연락하고 싶지만 현실이 그대로인 것이 부끄러워 망설입니다.', '마음은 남았지만, 같은 현실이 반복될까 봐 조심스럽습니다.']
      ],
      trust: [
        ['"아닙니다" 하고 해명하고 싶은 것이 아직 남아 있습니다. 다만 믿어 달라고 하기엔 늦었다는 걸 압니다.', '그 일을 떠올리면 아직 얼굴이 굳습니다. 마음보다 몸이 먼저 기억합니다.'],
        ['당신의 좋았던 순간들을 일부러 떠올립니다. 미워하려고요.', '미워하고 싶은데 잘 되지 않아서, 스스로 피곤해합니다.'],
        ['당신이 진심이었는지 스스로에게 되묻습니다.', '다시 만나는 상상을 해도, 그 장면에서 자기가 안심하지 못합니다.']
      ]
    }
  };

  function farCompute(a) {
    const per = FAR.periods.find(p => p.v === a.period);
    const rea = FAR.reasons.find(r => r.v === a.reason);
    const h = new Date().getHours();
    let tb = 0;
    if (h >= 0 && h < 4) tb = 5; else if (h < 6) tb = 2; else if (h >= 6 && h < 18) tb = -2;
    else if (h < 22) tb = 0; else tb = 3;
    const warm = clamp(per.warm + rea.warm + tb, 8, 96);
    const apart = clamp(per.apart + rea.apart - Math.round(tb / 2), 6, 94);
    const ready = clamp(per.ready + rea.ready, 8, 92);
    const early = a.period === 'w1' || a.period === 'm1';
    const st = FAR.state[a.reason][early ? 'e' : 'l'];
    const pts = FAR.thoughts[a.reason].map(t => t[early ? 0 : 1]);
    let summary;
    if (warm >= 70 && apart < 45) {
      summary = '아직 두 사람 사이에 온기가 남아 있습니다. 다만 그 온기는 그리움과 미련 사이에서 흔들리고 있어서, 무엇으로 부르느냐에 따라 다음이 달라집니다.';
    } else if (apart >= 65) {
      summary = '두 사람 사이에는 이미 상당한 거리가 놓여 있습니다. 그 거리를 지우지 않은 채 보내는 연락은, 마음과 달리 부담으로 닿습니다.';
    } else {
      summary = '여운과 거리가 비슷하게 놓여 있습니다. 어느 쪽으로도 기울 수 있는, 가장 조용한 시기입니다. 조용함을 무관심으로 읽지 않아도 됩니다.';
    }
    const readyLine = ready >= 60
      ? '두 사람이 다시 같은 자리에 설 수 있는 조건이 꽤 갖춰져 있습니다. 그래도 서두르지 마십시오. 다시 만나는 일은 결심보다 조건이 먼저입니다.'
      : ready >= 38
        ? '조건은 반쯤 갖춰져 있습니다. 무엇이 아직 남았는지, 두 사람이 같은 말로 짚어 볼 필요가 있습니다.'
        : '아직 조건은 갖춰지지 않았습니다. 마음만으로 다시 만나면, 같은 자리로 돌아갈 가능성이 큽니다.';
    return { warm, apart, ready, state: st[0], stateLine: st[1], pts, summary, readyLine, per, rea, early };
  }

  DW.F.occ = {
    build() {
      const p = D.mount('p4', '헤어진 때와 이유만 고르면 됩니다. 지금 두 사람 사이에 남은 것을 <b>이 기기에서만</b> 읽어 봅니다.');
      const state = { period: null, reason: null };
      D.form(p, {
        state,
        qs: [
          { id: 'period', title: '헤어진 지 얼마나 되었습니까', sub: '오늘을 기준으로', options: FAR.periods },
          { id: 'reason', title: '마지막을 만든 것은 무엇이었습니까', sub: '가장 크게 작용한 하나', options: FAR.reasons }
        ],
        go: '두 사람 사이를 읽어보기',
        hint: '두 가지만 고르면 바로 읽어 드립니다',
        hintFn: (n) => n < 2 ? `${n}/2 · ${2 - n}가지만 더 고르면 열립니다` : '준비되었습니다. 결과는 이 기기에서만 계산됩니다 🔒',
        onGo: () => {
          const r = farCompute(state);
          const t = new Date();
          const out = D.show(p, `
            <div class="card result-card dw-res">
              <div class="dw-chip" style="color:#a9763f">🌙 우리 사이의 여운과 거리</div>
              <p class="block-quote" style="text-align:left;margin:0 0 4px">${r.summary}</p>

              <div class="read-block" style="margin-top:12px">
                <h3><i>🕯️</i>세 갈래로 나누어 보면</h3>
                <div class="ems">
                  <div class="row"><span>남은 여운</span><span class="t"><i data-fill="${r.warm}"></i></span><span class="v">${r.warm}%</span></div>
                  <div class="row gold"><span>지금의 거리</span><span class="t"><i data-fill="${r.apart}"></i></span><span class="v">${r.apart}%</span></div>
                  <div class="row lilac"><span>다시 설 조건</span><span class="t"><i data-fill="${r.ready}"></i></span><span class="v">${r.ready}%</span></div>
                </div>
                <p style="margin:11px 0 0;font-size:12px;color:var(--txt-mute);line-height:1.75">여운은 마음에 남은 온기, 거리는 현실에서 멀어진 정도, 조건은 다시 만나도 같은 자리로 돌아가지 않을 만큼 달라졌는지를 뜻합니다. 세 가지는 함께 움직이지 않습니다.</p>
              </div>

              <div class="gold-time" style="text-align:left">
                <div class="ico">🌙</div>
                <div><h4>그 사람의 지금</h4><p><b>${r.state}</b><br>${r.stateLine}</p></div>
              </div>

              <div class="read-block">
                <h3><i>💭</i>지금 이런 생각을 하고 있을 것입니다</h3>
                <ul>${r.pts.map(x => `<li>${x}</li>`).join('')}</ul>
              </div>

              <div class="read-block">
                <h3><i>🌿</i>다시 만나려면</h3>
                <p style="margin:0;font-size:12.5px;line-height:1.85;color:#3f3648">${r.readyLine}</p>
              </div>

              <p class="dw-under">지금은 <b style="color:#1e1b26">${D.korTime()} ${t.getHours()}시 ${String(t.getMinutes()).padStart(2, '0')}분</b>. ${D.hourNote()}.</p>

              <div class="warn"><span>🌿</span><div><b>여운이 크다고 재회의 신호는 아닙니다</b><br>그 사람이 당신을 떠올리는 시간과, 다시 시작할 용기는 다른 문제입니다. 오늘은 이 숫자보다 당신의 저녁을 먼저 챙겨 주십시오.</div></div>

              ${D.btns({ again: '↺ 다시 보기' })}
              <p class="disclaimer">“${r.rea.label} · ${r.per.label}” — 이 두 답을 기준으로 읽은 글입니다.<br>당신의 마음은 숫자로 재단되지 않습니다.</p>
            </div>`);
          D.paintMeters(out);
          Sound.reveal();
          D.acts(out, p, {
            share: () => D.shareCard(`🌙 우리 사이의 여운과 거리\n\n남은 여운 ${r.warm}% · 지금의 거리 ${r.apart}% · 다시 설 조건 ${r.ready}%\n\n${r.state} — ${r.stateLine}\n\n— 마음의 새벽 · 단비랩`, '우리 사이의 여운과 거리', farCanvas(r)),
            save: () => D.saveCard(farCanvas(r), 'danbilab_dawn_distance.png')
          });
        }
      });
    }
  };

  function farCanvas(r) {
    return Promise.resolve(D.card({
      title: '우리 사이의 여운과 거리', sub: r.per.label + ' · ' + r.rea.label, chip: '🌙 두 사람 사이의 세 가지',
      blocks: [
        { type: 'bars', title: '세 갈래로 나누어 보면', items: [
          { label: '남은 여운', pct: r.warm, c1: '#c2245a', c2: '#ff9dbe' },
          { label: '지금의 거리', pct: r.apart, c1: '#b98f5c', c2: '#a9763f' },
          { label: '다시 설 조건', pct: r.ready, c1: '#6b4fae', c2: '#b79bff' }
        ] },
        { type: 'box', title: '그 사람의 지금', text: r.state + ' — ' + r.stateLine, maxLines: 5 },
        { type: 'list', title: '지금 이런 생각을 하고 있을 것입니다', items: r.pts },
        { type: 'quote', title: '다시 만나려면', text: r.readyLine, size: 25, maxLines: 4 }
      ],
      footer: '여운과 거리는 같은 방향으로 움직이지 않습니다 · 단비랩'
    }));
  }

  /* ============================================================
     F2 · p5 거리감과 침묵 읽기
     ============================================================ */
  const SIGNALS = [
    {
      id: 'cut', emoji: '🕯️', label: '연락이 끊긴 지 오래입니다', mix: { u: 40, m: 48, p: 12 },
      short: '끊긴 것은 연락이지, 마음이 아닐 수 있습니다',
      real: '연락이 끊긴 시간이 길어질수록, 두 사람은 서로를 잊어서가 아니라 서로에게 미안해서 멀어집니다. 그 사람도 첫 문장을 몇 번이고 지웠을 것입니다. 다만 시간이 지나면 그 첫 문장은 점점 더 무거워집니다.',
      points: ['마지막 대화를 아직 기억합니다. 무엇을 잘못 말했는지도 함께 기억합니다.', '연락할 이유를 찾고 있습니다. 찾지 못해서 보내지 못하는 것입니다.', '당신의 안부를 알고 싶지만, 물어볼 자격이 없다고 생각합니다.'],
      dos: ['먼저 보내는 연락은 가벼워야 합니다. 안부 한 줄이면 충분합니다.', '용건을 만들지 않아도 괜찮습니다. 그리움을 길게 설명하지는 마십시오.', '답이 없으면 그것도 답입니다. 하루를 두고 스스로를 돌보십시오.'],
      dont: '오래 끊긴 연락을 한 번에 되돌리려 하지 마십시오. 긴 문장은 상대를 다시 숨게 합니다.'
    },
    {
      id: 'short', emoji: '📎', label: '답장이 짧아졌습니다', mix: { u: 26, m: 50, p: 24 },
      short: '마음이 줄어서가 아니라, 쓸 말을 아끼는 중입니다',
      real: '짧은 답장은 대개 감정이 아니라 피로입니다. 하루를 견디고 나서 받은 문장에, 마음을 얹을 힘이 남아 있지 않은 것입니다. 다만 그 짧음이 반복되면 두 사람 사이에는 예의가 남고 온기가 빠져나갑니다.',
      points: ['답장을 쓰다가 지웠습니다. 짧게 보낸 것이 마음이 없어서는 아닙니다.', '지금은 대화를 이어 갈 힘이 없습니다. 당신이 싫어서가 아닙니다.', '짧게 답해도 미안한 마음이 남아, 다음 문장을 오래 고민합니다.'],
      dos: ['답장의 길이로 마음을 재지 마십시오.', '질문을 줄이면 대화가 편해집니다. 한 번에 하나만 물으십시오.', '상대의 하루가 어떠했을지 한 번쯤 헤아려 주십시오. 지금은 그것만으로 충분합니다.'],
      dont: '"답장이 왜 이렇게 짧습니까"라고 묻는 순간, 상대는 다음 답장을 더 짧게 씁니다.'
    },
    {
      id: 'polite', emoji: '🪞', label: '예의 바른 거리두기', mix: { u: 12, m: 74, p: 14 },
      short: '헤어지자는 말보다 정중한 말이 더 멀게 느껴집니다',
      real: '정중함은 대개 마지막 방어입니다. 화를 내고 싶지 않고, 미움을 남기고 싶지 않아서 예의를 갖추는 것입니다. 그 예의는 존중의 표시이자, 더는 가까이 오지 말라는 조용한 경계입니다.',
      points: ['당신을 나쁜 사람으로 기억하고 싶지 않습니다. 그 마음이 정중함으로 나옵니다.', '지금은 어떤 대화도 감정으로 번질까 봐 조심스럽습니다.', '당신의 좋은 기억은 지키고 싶지만, 다시 가까워지고 싶지는 않습니다.'],
      dos: ['예의를 다정함으로 착각하지 마십시오. 정중함은 경계일 때가 더 많습니다.', '존중을 보여 주되, 거리를 좁히려 애쓰지 마십시오.', '당신도 예의를 지키며 물러나는 편이, 오래 좋은 기억으로 남습니다.'],
      dont: '정중한 답장을 여지로 읽고 다시 다가가면, 그 예의마저 닫힙니다.'
    },
    {
      id: 'greet', emoji: '✉️', label: '가끔 안부만 전해 옵니다', mix: { u: 58, m: 24, p: 18 },
      short: '연락은 아니지만, 잊지도 않은 사람의 인사',
      real: '계절이 바뀔 때 오는 안부는, 그 사람이 당신을 미워하지 않는다는 뜻입니다. 다만 그것이 다시 시작하고 싶다는 뜻은 아닙니다. 그리움과 미안함이 사람을 조심스럽게 만드는 경우가 많습니다.',
      points: ['짧은 인사를 보내기까지 오래 망설였습니다.', '답장이 오면 반갑지만, 그 뒤에 무슨 말을 해야 할지 모릅니다.', '당신이 잘 지내는지 알고 싶은 마음이 아직 있습니다.'],
      dos: ['안부에는 안부로 답하십시오. 그 이상을 얹지 않으면 오래 이어집니다.', '답장이 늦어도 괜찮습니다. 그 속도가 서로에게 편합니다.', '인사를 계기로 모든 것을 되돌리려 하지 마십시오.'],
      dont: '안부 하나에 "그럼 우리 다시"를 붙이면, 다음 안부는 오지 않습니다.'
    },
    {
      id: 'mutual', emoji: '🗣️', label: '지인을 통해 소식이 들립니다', mix: { u: 46, m: 34, p: 20 },
      short: '직접 묻지 못해 돌아서 물어보는 마음',
      real: '공통된 사람을 통한 안부는, 직접 묻기에는 아직 용기가 모자라서 나오는 우회로입니다. 관심이 없으면 굳이 물어보지 않습니다. 다만 그 관심이 재회의 용기인지 미안함인지는 아직 알 수 없습니다.',
      points: ['"그 사람 근황"을 아무렇지 않은 척 물었습니다.', '당신이 힘들다는 이야기에 유난히 오래 반응했습니다.', '지인이 눈치챌까 봐, 금방 다른 이야기로 돌렸습니다.'],
      dos: ['지인에게 그 사람 이야기를 캐묻지 마십시오. 소문은 빠르게 돌고 오래 남습니다.', '안부가 전해져도 아무 일 없던 것처럼 지내십시오.', '궁금함은 참는 연습이 필요합니다. 오늘 하루만. 그 하루가 쌓이면 견딜 만해집니다.'],
      dont: '"그 사람이 뭐라고 하던가"를 반복해서 묻는 일은, 당신의 평판을 조금씩 깎습니다.'
    },
    {
      id: 'meet', emoji: '🌆', label: '길에서 마주쳤습니다', mix: { u: 44, m: 28, p: 28 },
      short: '우연은 마음을 흔들지만, 답을 주지는 않습니다',
      real: '마주친 순간의 표정과 목소리는 오래 남습니다. 그 사람도 그날을 여러 번 떠올렸을 것입니다. 다만 우연은 두 사람을 다시 마주 서게 해 줄 뿐, 무엇을 말해야 하는지는 알려 주지 않습니다.',
      points: ['인사를 하고 나서 한참을 서 있었습니다.', '그날 당신의 표정을 기억합니다. 괜찮아 보여서 조금 서운하기도 했습니다.', '다음에 또 마주치면 무슨 말을 할지, 아직 정하지 못했습니다.'],
      dos: ['우연을 인연으로 만들려 애쓰지 마십시오. 그날의 인사만으로 충분합니다.', '다음에 만나면 짧고 담백하게 인사하십시오. 그게 가장 좋은 인상입니다.', '그날의 기억은 그날로 두십시오. 해석이 길어지면 마음이 지칩니다.'],
      dont: '마주친 날 밤에 긴 메시지를 보내면, 그 사람은 그 우연을 부담으로 기억합니다.'
    },
    {
      id: 'day', emoji: '🎂', label: '생일·기념일이 지나갔습니다', mix: { u: 52, m: 30, p: 18 },
      short: '기억은 남았지만, 말은 아꼈던 날',
      real: '그날 연락을 하지 않은 것은 잊어서가 아닙니다. 어떤 말을 해도 선을 넘을 것 같아서였을 것입니다. 그 사람도 그날 하루, 알림을 몇 번이고 확인했을지 모릅니다.',
      points: ['그날 하루 종일 휴대폰을 뒤집어 두었습니다.', '"축하합니다"는 문장을 썼다가 지웠습니다. 너무 가벼워 보여서요.', '당신이 그날을 어떻게 보냈는지 조용히 궁금해했습니다.'],
      dos: ['늦은 인사는 오히려 부담이 됩니다. 다음 기회를 기다리십시오.', '보낸다면 한 줄이면 충분합니다. 답이 없어도 당신은 괜찮습니다.', '기념일을 명분으로 삼지 않아도 됩니다. 그리우면 그리웠다고, 담백하게.'],
      dont: '기념일 인사를 "아직 기억한다"는 증거로 삼으면, 그 기대가 당신을 더 힘들게 합니다.'
    },
    {
      id: 'read', emoji: '🌙', label: '읽었지만 답이 없습니다', mix: { u: 24, m: 38, p: 38 },
      short: '침묵도 하나의 문장입니다',
      real: '읽었다는 것은 알림을 보았다는 뜻입니다. 답을 고민하다 지웠을 수도 있고, 지금은 답할 힘이 없을 수도 있습니다. 어느 쪽이든 그 침묵은 당신의 잘못이 아닙니다. 다만 그것을 해석하는 일만이 당신을 소모시킵니다.',
      points: ['답장창을 열었다가 닫았습니다. 무슨 말을 해야 할지 몰랐습니다.', '지금 답하면 대화가 길어질 것 같아 미뤘습니다. 미루는 사이에 더 어려워졌습니다.', '당신을 무시하려는 마음은 아닙니다. 다만 지금은 그것이 최선이었습니다.'],
      dos: ['침묵에 의미를 붙이지 마십시오. 그것은 해석이지 사실이 아닙니다.', '다음 연락은 최소 일주일 뒤, 아무 일 없던 것처럼 하십시오.', '지금은 알림을 잠시 꺼 두고 당신의 밤을 지키십시오.'],
      dont: '"읽었으면서 왜 답이 없습니까" — 그 문장은 상대를 구석으로 몰고, 당신을 초라하게 만듭니다.'
    }
  ];

  const SIGNAL_DOS = {
    u: ['그 사람의 마음이 먼저 움직인 것입니다. 의미를 붙이지 말고 흘려보내십시오.', '당신이 먼저 달려가면 그 마음은 다시 숨습니다.', '지금은 상대의 신호를 세는 대신, 당신의 하루를 채워 주십시오.'],
    m: ['남은 정은 확인되었습니다. 다만 정과 재회의 용기는 다른 것입니다.', '연락한다면 한 번만, 짧게. 그 뒤는 상대의 몫으로 남겨두십시오.', '기다리는 동안 당신의 마음이 먼저 편해져야 합니다.'],
    p: ['하고 싶은 말을 삼키고 있습니다. 먼저 움직이면 오히려 마음이 닫힙니다.', '상대가 스스로 문을 열 시간을 주십시오. 최소 일주일은요.', '당신이 조급해질수록 상대는 더 단단해집니다. 오늘은 가만히 계십시오.']
  };

  function sigDecode(ids) {
    const list = SIGNALS.filter(s => ids.includes(s.id));
    const sum = { u: 0, m: 0, p: 0 };
    list.forEach(s => { sum.u += s.mix.u; sum.m += s.mix.m; sum.p += s.mix.p; });
    const n = list.length || 1;
    const mix = { u: Math.round(sum.u / n), m: Math.round(sum.m / n), p: Math.round(sum.p / n) };
    const dom = mix.u >= mix.m && mix.u >= mix.p ? 'u' : mix.m >= mix.p ? 'm' : 'p';
    const domName = { u: '남은 정', m: '정해진 거리', p: '하지 못한 말' }[dom];
    let summary = '';
    if (list.length === 1) summary = list[0].real;
    else summary = `고른 신호들이 한 방향을 가리키고 있습니다. 그 중심에는 <b>${domName}</b>이 있습니다. ` +
      (dom === 'u' ? '스스로도 설명하지 못한 마음이 여러 곳으로 새어 나온 것입니다. 해석하려 들지 말고, 그저 그런가 보다 해 주십시오.' :
        dom === 'm' ? '아직 정리되지 않은 마음이 여러 곳으로 비쳐 나옵니다. 남은 정은 분명하지만, 먼저 움직이는 일은 상대의 몫으로 남겨두십시오.' :
          '하고 싶은 말을 삼킨 채로 여러 흔적만 남기고 있습니다. 상대가 스스로 문을 열 때까지 기다리는 편이 안전합니다.');
    return { list, mix, dom, domName, summary };
  }

  DW.F.signal = {
    build() {
      const p = D.mount('p5', '세 개까지 고를 수 있습니다. 행동은 마음의 그림자일 뿐, 그것으로 사람을 단정하지 않습니다.');
      const slot = $('.dw-form-card', p);
      const picked = [];
      slot.innerHTML = `<div class="card">
        <div class="sig-grid">
          ${SIGNALS.map(s => `<button class="sig" type="button" data-sig="${s.id}"><em>${s.emoji}</em><span>${s.label}</span></button>`).join('')}
        </div>
        <p class="sig-note">두 개 이상 고르면 조합으로 읽어 드립니다 (최대 3개)</p>
        <button class="btn" data-go disabled style="margin-top:14px">거리와 침묵 읽기<span aria-hidden="true">→</span></button>
        <p class="btn-hint">하나만 골라도 충분합니다</p>
      </div>`;

      const go = $('[data-go]', slot);
      $$('.sig', slot).forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.sig;
        const i = picked.indexOf(id);
        if (i >= 0) { picked.splice(i, 1); b.classList.remove('sel'); }
        else {
          if (picked.length >= 3) { toast('세 개까지 고를 수 있습니다'); return; }
          picked.push(id); b.classList.add('sel');
        }
        Sound.tap();
        go.disabled = picked.length === 0;
        $('.btn-hint', slot).textContent = picked.length ? `${picked.length}개 선택됨 · 읽어 드릴 준비가 되었습니다` : '하나만 골라도 충분합니다';
      }));

      go.addEventListener('click', () => {
        if (!picked.length) return;
        const r = sigDecode(picked);
        const one = r.list[0];
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:${r.dom === 'u' ? '#6b4bb0' : r.dom === 'm' ? '#c2245a' : '#a9763f'}">🧭 거리감과 침묵 · ${r.domName}</div>
            <p class="block-quote" style="text-align:left;margin:0 0 4px">${r.summary}</p>
            <div class="dw-tagrow">
              ${r.list.map(s => `<span class="dw-tag">${s.emoji} ${s.label}</span>`).join('')}
            </div>

            <div class="read-block" style="margin-top:14px">
              <h3><i>🪞</i>이 신호의 세 가지 결</h3>
              <div class="ems">
                <div class="row lilac"><span>남은 정</span><span class="t"><i data-fill="${r.mix.u}"></i></span><span class="v">${r.mix.u}%</span></div>
                <div class="row"><span>정해진 거리</span><span class="t"><i data-fill="${r.mix.m}"></i></span><span class="v">${r.mix.m}%</span></div>
                <div class="row gold"><span>하지 못한 말</span><span class="t"><i data-fill="${r.mix.p}"></i></span><span class="v">${r.mix.p}%</span></div>
              </div>
              <p style="margin:11px 0 0;font-size:12px;color:var(--txt-mute);line-height:1.75">세 가지는 한 사람 안에 동시에 있을 수 있습니다. 어느 쪽이 크든, 그 사람의 마음이 아직 정리 중이라는 뜻입니다.</p>
            </div>

            ${r.list.map(s => `
              <div class="read-block">
                <h3><i>${s.emoji}</i>${s.label}</h3>
                <p class="block-quote" style="margin:0 0 10px;font-size:12.5px">${s.real}</p>
                <ul>${s.points.map(t => `<li>${t}</li>`).join('')}</ul>
              </div>`).join('')}

            <div class="read-block">
              <h3><i>🌿</i>지금 당신이 할 수 있는 일</h3>
              <ul>${(r.list.length > 1 ? SIGNAL_DOS[r.dom] : r.list[0].dos).map(t => `<li>${t}</li>`).join('')}</ul>
            </div>

            <div class="warn"><span>⚠️</span><div><b>이것만은 하지 마십시오</b><br>${r.list.length > 1 ? '여러 신호를 한꺼번에 들이대며 "다 알고 있다"고 하면, 상대는 모든 문을 닫습니다.' : r.list[0].dont}</div></div>

            ${D.btns({ again: '↺ 다른 신호 읽기' })}
            <p class="disclaimer">행동 하나로 사람의 마음을 단정할 수는 없습니다.<br>이 글은 당신을 조금 덜 불안하게 하기 위한 참고입니다.</p>
          </div>`);
        D.paintMeters(out);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`🧭 거리감과 침묵: ${r.list.map(s => s.label).join(' + ')}\n\n${r.domName} ${Math.max(r.mix.u, r.mix.m, r.mix.p)}%\n${one.short}\n\n— 마음의 새벽 · 단비랩`, '거리감과 침묵', sigCanvas(r)),
          save: () => D.saveCard(sigCanvas(r), 'danbilab_signal_decode.png'),
          again: () => { picked.length = 0; $$('.sig', slot).forEach(b => b.classList.remove('sel')); go.disabled = true; $('.btn-hint', slot).textContent = '하나만 골라도 충분합니다'; D.resetPanel(p); }
        });
      });
    }
  };

  function sigCanvas(r) {
    return Promise.resolve(D.card({
      title: '거리감과 침묵 읽기', sub: r.list.map(s => s.label).join(' + '), chip: r.domName,
      blocks: [
        { type: 'box', title: '이 조합이 말하는 것', text: r.summary.replace(/<[^>]+>/g, ''), maxLines: 5 },
        { type: 'bars', title: '세 가지 결', items: [
          { label: '남은 정', pct: r.mix.u, c1: '#7a5fd0', c2: '#b79bff' },
          { label: '정해진 거리', pct: r.mix.m },
          { label: '하지 못한 말', pct: r.mix.p, c1: '#b98f5c', c2: '#a9763f' }
        ] },
        { type: 'list', title: '이 신호가 말하는 것', items: r.list[0].points.slice(0, 2) },
        { type: 'box', title: '지금 당신이 할 수 있는 일', text: (r.list.length > 1 ? SIGNAL_DOS[r.dom] : r.list[0].dos).slice(0, 2).join(' '), bg: 'rgba(183,155,255,.1)', border: 'rgba(183,155,255,.28)', maxLines: 4 }
      ],
      footer: '행동 하나로 마음을 단정하지 않습니다 · 단비랩'
    }));
  }

  /* ============================================================
     F3 · p6 연락 전 마음 점검
     ============================================================ */
  const PRESETS = [
    { t: '잘 지내고 계십니까. 문득 생각이 나서 연락드립니다.', l: '안부' },
    { t: '지난번에 두고 온 물건이 있습니다. 급하지는 않습니다.', l: '볼일' },
    { t: '오늘 문득 생각이 났습니다. 별일은 아니고, 그냥.', l: '그리움' },
    { t: '그때 제가 서툴렀습니다. 미안했습니다.', l: '사과' },
    { t: '한 번쯤 마주 앉아 이야기를 나누고 싶습니다. 시간 되실 때.', l: '정리하고 싶은 말' },
    { t: '생일을 기억하고 있었습니다. 좋은 한 해 보내십시오.', l: '기념일' }
  ];

  const MOTIVE = [
    { v: 'miss', label: '그리움', sub: '그 사람이 보고 싶음' },
    { v: 'lonely', label: '외로움', sub: '누군가 있어 주었으면' },
    { v: 'hurt', label: '서운함', sub: '아직 남은 억울함' },
    { v: 'sorry', label: '미안함', sub: '전하지 못한 사과' },
    { v: 'check', label: '확인하고 싶음', sub: '나를 기억하는지' },
    { v: 'habit', label: '습관', sub: '그냥 손이 감' }
  ];
  const CAPACITY = [
    { v: 'ok', label: '답이 없어도 견딜 만합니다', sub: '보내고 나서 하루를 보낼 수 있음' },
    { v: 'day', label: '하루쯤은 흔들릴 것입니다', sub: '그래도 보내고 싶음' },
    { v: 'much', label: '많이 흔들릴 것 같습니다', sub: '답장을 기다리며 무너질까 봐' }
  ];
  const MOTIVE_READ = {
    miss: '지금 이 마음은 그리움입니다. 그리움은 그 사람이 보고 싶은 것이지, 무언가를 돌려받고 싶은 것이 아닙니다. 그 차이가 문장의 온도를 만듭니다.',
    lonely: '지금 이 마음은 외로움에 가깝습니다. 외로움은 그 사람을 향한 것이 아니라, 당신의 빈자리를 향한 것입니다. 그 빈자리를 연락으로 채우면, 답장이 와도 곧 다시 비어 있습니다.',
    hurt: '지금 이 마음은 서운함입니다. 서운함으로 쓴 문장은 대개 상대에게 청구서로 읽힙니다. 아직 다 하지 못한 말이 있다면, 그것은 마주 앉아서 해야 합니다.',
    sorry: '지금 이 마음은 미안함입니다. 미안함은 상대가 이미 정리한 일을 다시 꺼내는 일이 될 수 있습니다. 그래도 전해야 한다면, 변명을 붙이지 않는 한 문장이어야 합니다.',
    check: '지금 이 마음은 확인하고 싶은 마음입니다. 확인은 잠깐 안심시켜 주지만 그 안심은 오래가지 않습니다. 그리고 확인을 받은 뒤 다시 물어야 할 것이 남습니다.',
    habit: '지금 이 마음은 습관입니다. 마음이 아니라 몸이 기억하는 것이라, 보내지 않아도 하루가 지나면 옅어집니다. 오늘 하루만 그 자리를 비워 두면, 남는 것이 무엇인지 알게 됩니다.'
  };
  const CAPACITY_READ = {
    ok: '답이 오지 않아도 견딜 수 있다면, 보내는 일이 당신을 흔들지 않습니다. 상대의 침묵을 당신의 값으로 읽지 마십시오.',
    day: '하루쯤 흔들릴 수 있습니다. 그 하루를 아무도 대신 견뎌 줄 수 없다는 것만 알고 보내십시오. 그리고 그 하루가 지나면, 스스로에게 잘 견뎠다고 말해 주십시오.',
    much: '많이 흔들릴 것 같다면 오늘은 보내지 않는 편이 낫습니다. 그 문장은 내일도 유효합니다. 다만 내일의 당신이 조금 더 가벼우면, 같은 문장이 훨씬 담백하게 닿습니다.'
  };

  const CAT = {
    ping: {
      name: '짧은 안부', tone: '한 줄짜리 인사',
      read: '짧은 안부는 읽는 순간 "결국 연락이 왔구나"가 먼저 떠오릅니다. 반갑기보다, 무슨 뜻인지 모르겠다는 쪽이 큽니다. 짧은 문장은 여지를 남기지만, 여지는 대개 질문으로 끝납니다.',
      emo: { '부담': 46, '궁금': 34, '여운': 20 },
      msgs: [
        ['담백하게', '그냥 문득 생각이 나서. 별일 아닙니다.'],
        ['볼일로', '전에 말씀하신 그 책, 다음 주에 돌려드리면 될까요?'],
        ['진심 한 줄', '잘 지내시는지 궁금했습니다. 답은 안 하셔도 괜찮습니다.']
      ]
    },
    status: {
      name: '근황 안부', tone: '어떻게 지내시는지',
      read: '상대는 "그래서 무슨 말을 하고 싶은지"를 먼저 찾습니다. 안부만 있으면 대개 짧게 답하고 끝납니다. 그 짧은 답이 무관심은 아닙니다. 다만 대화를 이어 갈 재료가 없었을 뿐입니다.',
      emo: { '부담': 38, '안쓰러움': 26, '여운': 36 },
      msgs: [
        ['담백하게', '요즘 어떻게 지내십니까. 저는 그럭저럭 지냅니다.'],
        ['볼일로', '지난번에 말씀하신 일은 잘 풀렸는지 궁금해서.'],
        ['진심 한 줄', '잘 지내시는지 한 번쯤 궁금했습니다. 편하실 때 답 주십시오.']
      ]
    },
    talk: {
      name: '이야기를 청함', tone: '할 말이 있습니다',
      read: '이 문장은 상대를 하루 종일 긴장하게 만듭니다. "무슨 일이지" 하며 마음 졸이다가, 답장이 늦어집니다. 이야기를 청할 때는 그 무게를 미리 덜어 주어야 합니다.',
      emo: { '부담': 68, '긴장': 20, '여운': 12 },
      msgs: [
        ['담백하게', '급한 이야기는 아닙니다. 편하실 때 이야기 나눌 수 있을까요.'],
        ['볼일로', '정리하고 싶은 것이 하나 있어서. 시간 되실 때 십 분만 부탁드립니다.'],
        ['진심 한 줄', '전하고 싶은 말이 있어 연락드립니다. 부담 드리려는 것은 아니고, 시간은 맞추겠습니다.']
      ]
    },
    longing: {
      name: '그리움', tone: '보고 싶었다는 말',
      read: '진심은 전해집니다. 다만 그 한 문장이 상대의 하루를 무겁게 만들고, 답을 고민하게 합니다. 그리움을 전하는 일과, 답을 받는 일은 다른 일입니다.',
      emo: { '부담': 52, '여운': 34, '안쓰러움': 14 },
      msgs: [
        ['담백하게', '보고 싶다는 말은 아니고, 그냥 오늘 생각이 났습니다.'],
        ['볼일로', '자주 가던 집을 지나갔습니다. 아직 그대로였습니다.'],
        ['진심 한 줄', '그리웠습니다. 이 말로 붙잡으려는 것은 아닙니다. 그냥 사실이었습니다.']
      ]
    },
    long: {
      name: '긴 사과', tone: '길게 쓴 마음',
      read: '길수록 상대는 결론부터 찾습니다. 미안함이 반복되면 고마움보다 숨이 막힙니다. 긴 문장은 당신의 마음을 정리하는 데는 도움이 되지만, 상대의 마음을 여는 데는 도움이 되지 않습니다.',
      emo: { '부담': 74, '죄책감': 14, '안쓰러움': 12 },
      msgs: [
        ['담백하게', '길게 쓰고 싶었는데, 한 줄로 줄이면 이렇습니다. 그때 미안했습니다.'],
        ['볼일로', '그때 제가 서툴렀습니다. 변명하지 않겠습니다. 잘 지내시길 바랍니다.'],
        ['진심 한 줄', '정리해서 한 가지만 말씀드리고 싶습니다. 그때 마음을 몰라 드려 미안했습니다.']
      ]
    },
    occasion: {
      name: '기념일 인사', tone: '생일·명절',
      read: '부담이 가장 적은 연락입니다. 다만 축하가 명분처럼 느껴지면 역효과가 납니다. 인사는 인사로 끝내야 오래 남습니다.',
      emo: { '부담': 22, '반가움': 42, '여운': 36 },
      msgs: [
        ['담백하게', '생일 축하드립니다. 올 한 해 좋은 일만 있기를 바랍니다.'],
        ['볼일로', '축하드릴 일이 있어 생각났습니다. 답은 안 하셔도 됩니다.'],
        ['진심 한 줄', '오늘만큼은 웃으며 보내셨으면 합니다. 축하드립니다.']
      ]
    },
    general: {
      name: '일반', tone: '그냥 연락',
      read: '상대는 문장의 목적을 먼저 찾습니다. 목적이 흐리면 "무슨 일이지" 하며 경계하게 됩니다. 목적은 없어도 괜찮지만, 문장은 가벼워야 합니다.',
      emo: { '부담': 44, '궁금': 38, '여운': 18 },
      msgs: [
        ['담백하게', '문득 생각이 나서. 별일 아닙니다.'],
        ['볼일로', '요즘 어떻게 지내시는지 궁금해서 한 번. 바쁘시면 넘기셔도 됩니다.'],
        ['진심 한 줄', '연락하고 싶었습니다. 부담 드릴 생각은 없습니다.']
      ]
    }
  };

  function analyzeText(raw, motive, capacity) {
    const t = (raw || '').trim();
    const len = t.replace(/\s/g, '').length;
    const h = new Date().getHours();
    let cat = 'general';
    if (/생일|축하|새해|연말|명절|기일/.test(t) && len < 50) cat = 'occasion';
    else if (/할\s*말|얘기\s*하|이야기\s*하|중요한\s*얘기|정리하고\s*싶/.test(t)) cat = 'talk';
    else if (len >= 70 || (t.match(/미안|잘못|후회|반성/g) || []).length >= 2) cat = 'long';
    else if (/보고\s*싶|그리워|생각\s*나|떠올/.test(t)) cat = 'longing';
    else if (/잘\s*지내|잘지내|어떻게\s*지내/.test(t)) cat = 'status';
    else if (len <= 6) cat = 'ping';

    let risk = 34;
    const why = [];
    if (h >= 0 && h < 4) { risk += 15; why.push('지금은 새벽입니다. 낮보다 감정이 크게 느껴지는 시간이라, 같은 문장도 무겁게 닿습니다'); }
    else if (h >= 22) { risk += 9; why.push('잠들기 전입니다. 하루 중 마음이 가장 말이 많은 시간입니다'); }
    const catRisk = { ping: 10, status: 5, talk: 18, longing: 13, long: 16, occasion: -8, general: 2 }[cat];
    risk += catRisk;
    if (['ping', 'talk', 'longing', 'long'].includes(cat)) why.push({ ping: '한 줄짜리 안부는 "무슨 뜻이지"라는 질문을 남깁니다', talk: '"할 말이 있다"는 상대를 하루 종일 긴장하게 합니다', longing: '그리움은 진심이지만, 받는 쪽에는 무게로 닿습니다', long: '길이가 길면 상대는 결론부터 찾습니다' }[cat]);

    if (len >= 60) { risk += 6; why.push(`글이 ${len}자입니다. 길수록 부담이 커집니다`); }
    if (len >= 140) risk += 6;
    const plead = (t.match(/미안|잘못|제발|한\s*번만|기다릴|붙잡|매달/g) || []).length;
    if (plead) { risk += Math.min(14, plead * 6); why.push('사과와 간청이 반복되면 고마움보다 숨이 막힙니다'); }
    if (/다시\s*(만나|시작|해)/.test(t)) { risk += 8; why.push('"다시"라는 단어는 상대를 결정의 자리로 밀어냅니다'); }
    if ((t.match(/\?/g) || []).length >= 2) { risk += 5; why.push('물음표가 여러 개면 추궁처럼 읽힙니다'); }
    if (/너는|너가|왜\s*나|너\s*때문|네가\s*그랬/.test(t)) { risk += 9; why.push('상대를 원인으로 지목하는 표현은 방어를 부릅니다'); }
    if (/!!/.test(t)) risk += 3;
    if (/(두고|돌려|책|옷|우산|택배|서류|계좌|정산|돈)/.test(t)) { risk -= 12; why.push('돌려줄 물건이나 정산처럼 분명한 볼일은 부담을 낮춥니다'); }
    if (/답\s*안\s*하|부담\s*(주|없)|괜찮/.test(t)) { risk -= 7; why.push('"답은 안 하셔도 된다"는 문장은 상대에게 숨 쉴 틈을 줍니다'); }
    if (cat === 'occasion') why.push('축하는 부담이 가장 적은 연락입니다');

    const motiveAdj = { miss: 10, lonely: 6, hurt: 9, sorry: 4, check: 6, habit: 2 }[motive] ?? 0;
    const capAdj = { ok: -8, day: 0, much: 14 }[capacity] ?? 0;
    risk += motiveAdj + capAdj;
    if (motive === 'lonely') why.push('외로움으로 쓴 문장은 상대가 읽어 낼 수 있습니다. 그 문장은 그 사람이 아니라 당신의 빈자리를 향하고 있습니다');
    if (motive === 'hurt') why.push('서운함이 남아 있으면 같은 문장이 청구서처럼 읽힙니다');
    if (capacity === 'much') why.push('답이 오지 않았을 때 견디기 어렵다면, 그 문장은 아직 보내기에 이릅니다');

    risk = clamp(Math.round(risk), 6, 96);
    const tier = risk <= 30 ? 'low' : risk <= 60 ? 'mid' : 'high';
    const verdict = {
      low: { label: '지금 보내도 좋습니다', cls: 'green', sub: '짧고 담백하게. 답이 없어도 당신의 잘못이 아닙니다.' },
      mid: { label: '하루만 더 두고 보십시오', cls: 'yellow', sub: '한 문장만 덜어내면, 같은 마음이 훨씬 가볍게 닿습니다.' },
      high: { label: '오늘은 보내지 마십시오', cls: 'red', sub: '이 마음은 진짜입니다. 다만 지금 보내면 상대에게는 부담으로 닿습니다.' }
    }[tier];

    const emo = Object.entries(CAT[cat].emo).map(([k, v]) => {
      let val = v;
      if (tier === 'high' && k === '부담') val = Math.min(92, val + 12);
      if (k === '여운' && tier === 'low') val = Math.min(60, val + 6);
      return { label: k, pct: val };
    });
    const total = emo.reduce((s, e) => s + e.pct, 0) || 1;
    emo.forEach(e => e.pct = Math.round(e.pct / total * 100));

    return {
      cat, risk, tier, verdict, why: why.slice(0, 5), emo, msgs: CAT[cat].msgs, len, text: t,
      motiveRead: MOTIVE_READ[motive] || '', capacityRead: CAPACITY_READ[capacity] || ''
    };
  }

  DW.F.censor = {
    build() {
      const p = D.mount('p6', '보내려는 문장과, 지금의 마음을 함께 적어 보십시오. 연락하기 전에 <b>당신이 감당할 수 있는지</b>부터 확인합니다.');
      const slot = $('.dw-form-card', p);
      let motive = null, capacity = null;
      slot.innerHTML = `<div class="card">
        <div class="q">
          <div class="q-title"><div class="q-num">✍️</div><p>보내려는 문장<small>직접 쓰거나, 아래에서 골라 보십시오</small></p></div>
          <textarea class="let-box" id="censorText" placeholder="예: 잘 지내고 계십니까. 문득 생각이 나서 연락드립니다." maxlength="500" style="min-height:110px;font-family:var(--sans);font-size:13px;line-height:1.8"></textarea>
          <div class="let-count"><span id="censorCount">0</span>/500자</div>
        </div>
        <div class="sig-grid" style="margin-top:6px">
          ${PRESETS.map((m, i) => `<button class="sig" type="button" data-preset="${i}"><em>✉️</em><span>${m.l}</span></button>`).join('')}
        </div>
        <div class="q" style="margin-top:14px">
          <div class="q-title"><div class="q-num">🕯️</div><p>지금 이 마음은 무엇입니까<small>가장 가까운 하나</small></p></div>
          <div class="opts">
            ${MOTIVE.map(o => `<button class="opt" type="button" data-motive="${o.v}" aria-pressed="false"><span class="dot"></span><span class="ol">${o.label}${o.sub ? `<small>${o.sub}</small>` : ''}</span><span class="tick">✓</span></button>`).join('')}
          </div>
        </div>
        <div class="q" style="margin-top:10px">
          <div class="q-title"><div class="q-num">🌙</div><p>답이 오지 않는다면<small>솔직하게</small></p></div>
          <div class="opts">
            ${CAPACITY.map(o => `<button class="opt" type="button" data-cap="${o.v}" aria-pressed="false"><span class="dot"></span><span class="ol">${o.label}${o.sub ? `<small>${o.sub}</small>` : ''}</span><span class="tick">✓</span></button>`).join('')}
          </div>
        </div>
        <button class="btn" data-go disabled style="margin-top:14px">보내기 전 마음 점검<span aria-hidden="true">→</span></button>
        <p class="btn-hint" id="censorHint">문장과 마음을 함께 적으면 점검이 열립니다</p>
      </div>`;

      const ta = $('#censorText', slot), go = $('[data-go]', slot), cnt = $('#censorCount', slot);
      const sync = () => {
        const n = ta.value.trim().length;
        const ok = n >= 2 && motive && capacity;
        cnt.textContent = ta.value.length;
        go.disabled = !ok;
        $('#censorHint', slot).textContent = n < 2 ? '문장을 적으면 점검이 열립니다'
          : !motive ? '지금 이 마음이 무엇인지 골라 주십시오'
            : !capacity ? '답이 오지 않았을 때의 마음도 함께 봅니다'
              : `${n}자 · 점검할 준비가 되었습니다`;
      };
      ta.addEventListener('input', sync);
      $$('[data-preset]', slot).forEach(b => b.addEventListener('click', () => {
        ta.value = PRESETS[Number(b.dataset.preset)].t;
        $$('[data-preset]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel');
        Sound.tap(); sync(); ta.focus();
      }));
      $$('[data-motive]', slot).forEach(b => b.addEventListener('click', () => {
        motive = b.dataset.motive;
        $$('[data-motive]', slot).forEach(x => { const on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', String(on)); });
        Sound.tap(); sync();
      }));
      $$('[data-cap]', slot).forEach(b => b.addEventListener('click', () => {
        capacity = b.dataset.cap;
        $$('[data-cap]', slot).forEach(x => { const on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', String(on)); });
        Sound.tap(); sync();
      }));

      go.addEventListener('click', () => {
        const r = analyzeText(ta.value, motive, capacity);
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#c2245a">✍️ 보내기 전 마음 점검</div>
            <div class="occ-wrap">
              <div class="dw-big" style="font-size:60px">${r.risk}<small>%</small></div>
              <div class="occ-cap">지금 보낼 때의 무게</div>
            </div>
            <div class="meter risk"><i data-fill="${r.risk}"></i></div>
            <div class="meter-scale"><span>가볍게 닿습니다</span><span>무겁게 닿습니다</span></div>

            <div class="stamp-zone" style="margin-top:16px">
              <div class="stamp ${r.verdict.cls}">${r.verdict.label}</div>
              <p class="stamp-sub">${r.verdict.sub}</p>
            </div>

            <div class="combo-strip">${esc(r.text.length > 46 ? r.text.slice(0, 46) + '…' : r.text)} <b>· ${CAT[r.cat].name}</b></div>

            <div class="read-block">
              <h3><i>🕯️</i>지금 이 마음에 대하여</h3>
              <p style="margin:0 0 9px;font-size:12.5px;line-height:1.85;color:#3f3648">${r.motiveRead}</p>
              <p style="margin:0;font-size:12.5px;line-height:1.85;color:var(--txt-dim)">${r.capacityRead}</p>
            </div>

            <div class="read-block">
              <h3><i>💗</i>상대가 읽고 느낄 것</h3>
              <div class="ems">
                ${r.emo.map((e, i) => `<div class="row ${i === 1 ? 'gold' : i === 2 ? 'lilac' : ''}"><span>${e.label}</span><span class="t"><i data-fill="${e.pct}"></i></span><span class="v">${e.pct}%</span></div>`).join('')}
              </div>
              <p style="margin:10px 0 0;font-size:12.5px;color:var(--txt-dim);line-height:1.8">${CAT[r.cat].read}</p>
            </div>

            <div class="read-block">
              <h3><i>🧐</i>왜 이런 판정이 나왔는지</h3>
              <ul>${r.why.map(w => `<li>${w}</li>`).join('')}</ul>
            </div>

            <div class="read-block">
              <h3><i>✍️</i>이렇게 고쳐 보면</h3>
              <div class="msgs">
                ${r.msgs.map((m, i) => `<div class="msg">
                  <div class="mhead"><span class="mtype">${m[0]}</span><span class="mdesc">${['가장 안전한 문장', '볼일로 명분 만들기', '마음은 한 줄만'][i]}</span></div>
                  <div class="mtext">${esc(m[1])}</div>
                  <button class="copy" data-copy="${i}">복사</button>
                </div>`).join('')}
              </div>
              <p style="margin:10px 0 0;font-size:12px;color:var(--txt-mute);line-height:1.75">뼈대만 참고하십시오. 당신의 말투로 한 번만 고쳐 쓰면 훨씬 자연스럽습니다.</p>
            </div>

            <div class="warn"><span>🌙</span><div><b>보내지 않아도 괜찮습니다</b><br>오늘 참은 말은 사라지지 않습니다. '보내지 못할 편지'에 남겨 두면 마음이 조금 가벼워집니다.</div></div>

            ${D.btns({ again: '↺ 다른 문장 점검' })}
            <p class="disclaimer">무게는 문장의 길이·표현·시간대와 당신이 고른 마음을 함께 계산한 값입니다.<br>당신의 진심을 평가하는 점수가 아닙니다.</p>
          </div>`);
        D.paintMeters(out);
        Sound.stamp();
        $$('.copy', out).forEach(b => b.addEventListener('click', () => {
          const i = Number(b.dataset.copy);
          copyText(r.msgs[i][1], '문장을 복사했습니다').then(ok => { if (ok) { b.classList.add('ok'); b.textContent = '✓ 복사됨'; } });
        }));
        D.acts(out, p, {
          share: () => D.shareCard(`✍️ 보내기 전 마음 점검 ${r.risk}% — ${r.verdict.label}\n\n${r.why[0]}\n\n추천: "${r.msgs[0][1]}"\n\n— 마음의 새벽 · 단비랩`, '보내기 전 마음 점검', censorCanvas(r)),
          save: () => D.saveCard(censorCanvas(r), 'danbilab_text_check.png'),
          again: () => {
            ta.value = ''; motive = null; capacity = null;
            $$('[data-motive],[data-cap]', slot).forEach(x => x.classList.remove('sel'));
            $$('[data-preset]', slot).forEach(x => x.classList.remove('sel'));
            sync(); D.resetPanel(p);
          }
        });
      });
    }
  };

  function censorCanvas(r) {
    return Promise.resolve(D.card({
      title: '보내기 전 마음 점검', chip: r.verdict.label, chipColor: r.tier === 'low' ? '#0f8f6b' : r.tier === 'high' ? '#c2245a' : '#ffdf9e',
      big: { value: r.risk, unit: '%', label: '지금 보낼 때의 무게', size: 126 },
      blocks: [
        { type: 'bars', title: '상대가 느낄 것', items: r.emo.map((e, i) => ({ label: e.label, pct: e.pct, c1: i === 1 ? '#b98f5c' : '#7a5fd0', c2: i === 1 ? '#a9763f' : '#b79bff' })) },
        { type: 'box', title: '지금 이 마음에 대하여', text: r.motiveRead, maxLines: 5 },
        { type: 'list', title: '왜 이런 판정인지', items: r.why.slice(0, 3) },
        { type: 'quote', title: '이렇게 고쳐 보면', text: r.msgs[0][1], size: 26, maxLines: 3 },
        { type: 'box', title: '이 문장은 잠시 보류', text: r.text.length > 60 ? r.text.slice(0, 60) + '…' : r.text, bg: 'rgba(255,255,255,.05)', border: 'rgba(255,255,255,.12)', tc: '#837a8e', maxLines: 3 }
      ],
      footer: '무게는 참고일 뿐, 당신의 진심을 재는 값이 아닙니다 · 단비랩'
    }));
  }

  /* ============================================================
     F4 · p7 기다림과 매듭의 시간
     ============================================================ */
  const STAGES = [
    {
      n: 1, name: '정리와 거리', short: '1단계', range: '0–14일', color: '#c2245a',
      desc: '이별 직후의 며칠은 사랑이 아니라 충격에 가깝습니다. 그 사람도 아직 그날을 정리하지 못했습니다. 이 시기의 연락은 위로가 아니라 흔들림으로 닿습니다. 당신도, 그 사람도 아직 아무것도 결정할 수 없는 시간입니다.',
      action: '기다리십시오', why: '지금은 서로에게 시간이 필요합니다. 하루도 채 지나지 않은 마음은, 무엇을 말해도 상처가 됩니다.'
    },
    {
      n: 2, name: '결핍과 재정리', short: '2단계', range: '15–45일', color: '#6b4bb0',
      desc: '주변의 익숙함이 사라진 자리가 천천히 느껴지기 시작합니다. 그 사람도 당신이 하던 사소한 일들을 하나씩 떠올립니다. 다만 먼저 말을 걸면 지는 것 같아 참고 있는 것입니다. 이 시기의 그리움은 아직 자존심과 섞여 있습니다.',
      action: '준비하십시오', why: '연락할 준비는 하되, 먼저 달려가지 마십시오. 상대가 당신의 빈자리를 스스로 느끼는 시간이 필요합니다.'
    },
    {
      n: 3, name: '판단이 서는 때', short: '3단계', range: '46–90일', color: '#a9763f',
      desc: '그리움이 정점에 오르고, 자존심이 조금씩 풀립니다. 그 사람도 "그때 내가 너무했나"를 스스로 떠올립니다. 이 시기의 연락은 미련보다 반가움으로 닿습니다. 다만 오래 미룬 만큼 첫 문장이 무거워지기 쉬운 때이기도 합니다.',
      action: '조심스럽게 안부를', why: '짧고 담백한 한 문장이 가장 좋습니다. 그 한 문장이 대화의 문을 열고, 나머지는 두 사람이 함께 채웁니다.'
    },
    {
      n: 4, name: '매듭', short: '4단계', range: '91일+', color: '#0f8f6b',
      desc: '좋았던 기억만 남고 아픈 기억은 흐려집니다. 그리움은 남아도 "그때로 돌아가고 싶다"는 마음은 줄어듭니다. 이때의 연락은 재회보다 안부에 가깝고, 안부는 대개 오래 이어지지 않습니다.',
      action: '매듭지으십시오', why: '그리움과 재회는 다른 마음입니다. 지금은 그 사람을 추억으로 안고, 당신의 계절을 다시 시작할 때입니다.'
    }
  ];

  function goldenCompute(key) {
    const today = new Date();
    const d = D.keyToDate(key);
    const days = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12) - d) / 86400000);
    const stage = days <= 14 ? STAGES[0] : days <= 45 ? STAGES[1] : days <= 90 ? STAGES[2] : STAGES[3];
    const winStart = new Date(d); winStart.setDate(d.getDate() + 46);
    const winEnd = new Date(d); winEnd.setDate(d.getDate() + 90);
    const pos = clamp(days, 0, 180) / 180 * 100;
    const segW = [14 / 180 * 100, 31 / 180 * 100, 45 / 180 * 100, 90 / 180 * 100];
    let left = '';
    if (days < 46) left = `아직은 기다리는 시간 · ${46 - days}일 남음`;
    else if (days <= 90) left = `이야기를 꺼내도 되는 때 · ${90 - days}일 남음`;
    else left = `언제 매듭지어도 괜찮은 때`;
    return { days, stage, winStart, winEnd, pos, segW, left, date: d };
  }

  function stageActions(stage) {
    return {
      1: ['상대의 소식을 잠시 멀리 두기', '오늘의 나를 위해 따뜻한 것 한 가지 하기', '하고 싶은 말은 편지에 적어 두고 보내지 않기'],
      2: ['그때 내가 잘한 것 세 가지 적어 보기', '상대의 빈자리를 내 일로 채우기', '연락은 미루되, 하고 싶은 말은 한 문장으로 정리해 두기'],
      3: ['짧고 담백한 안부 한 문장 써 두기', '답이 없어도 괜찮다는 마음을 연습하기', '볼일이 있다면 그것으로 자연스럽게 말을 걸기'],
      4: ['그 사람과의 좋은 기억 하나를 고맙게 떠올리기', '내 계절의 다음 장면을 계획해 보기', '연락하지 않아도, 마음속으로 행복을 빌어 주기']
    }[stage.n];
  }

  DW.F.golden = {
    build() {
      const p = D.mount('p7', '날짜를 모르면 아래 빠른 선택을 눌러도 됩니다. 계산은 이 기기에서만 합니다.');
      const slot = $('.dw-form-card', p);
      const todayKey = D.todayKey();
      slot.innerHTML = `<div class="card">
        <div class="q">
          <div class="q-title"><div class="q-num">🕯️</div><p>헤어진 날<small>정확하지 않아도 괜찮습니다</small></p></div>
          <input type="date" id="goldDate" max="${todayKey}" style="width:100%;padding:13px 14px;border-radius:13px;background:#fffdf8;border:1px solid rgba(169,118,63,.28);color:#1e1b26;font-family:var(--sans);font-size:14px;color-scheme:light">
          <div class="sig-grid" style="margin-top:8px">
            ${[['1주 전', 7], ['2주 전', 14], ['한 달 전', 30], ['두 달 전', 60], ['석 달 전', 90], ['반년 전', 180]].map(([l, n]) => `<button class="sig" type="button" data-days="${n}"><em>🗓️</em><span>${l}</span></button>`).join('')}
          </div>
        </div>
        <button class="btn" data-go disabled style="margin-top:14px">이별 이후의 시간 보기<span aria-hidden="true">→</span></button>
        <p class="btn-hint" id="goldHint">날짜를 고르거나, 위에서 골라 주십시오</p>
      </div>`;
      const input = $('#goldDate', slot), go = $('[data-go]', slot);
      const sync = () => { go.disabled = !input.value; $('#goldHint', slot).textContent = input.value ? `${input.value} 기준으로 계산합니다` : '날짜를 고르거나, 위에서 골라 주십시오'; };
      input.addEventListener('change', sync);
      $$('[data-days]', slot).forEach(b => b.addEventListener('click', () => {
        const d = new Date(); d.setDate(d.getDate() - Number(b.dataset.days));
        input.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        $$('[data-days]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); Sound.tap(); sync();
      }));

      go.addEventListener('click', () => {
        if (!input.value) return;
        const r = goldenCompute(input.value);
        if (r.days < 0) { toast('아직 오지 않은 날입니다'); return; }
        const acts = stageActions(r.stage);
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:${r.stage.color}">⏳ 이별 이후의 시간</div>
            <div class="dw-big">D+${r.days}</div>
            <p class="dw-under">${D.fmtDate(r.date)}에 헤어졌다면, 오늘은 <b style="color:#1e1b26">${r.stage.n}단계 · ${r.stage.name}</b>입니다.</p>

            <div class="tl">
              <div class="tl-bar">
                ${STAGES.map((s, i) => `<div class="tl-seg s${s.n} ${r.stage.n === s.n ? 'on' : ''}" style="width:${r.segW[i]}%" title="${s.name} · ${s.range}">${s.short}</div>`).join('')}
                <div class="tl-mark" style="left:calc(${r.pos}% - 1px)"><b>오늘</b></div>
              </div>
              <div class="tl-notes"><span>0일</span><span>14</span><span>45</span><span>90</span><span>180일+</span></div>
            </div>

            <div class="gold-time" style="text-align:left;margin-top:18px">
              <div class="ico">${r.stage.n === 3 ? '🕯️' : r.stage.n === 1 ? '🌧️' : r.stage.n === 2 ? '🌱' : '🌤️'}</div>
              <div><h4>${r.stage.n}단계 · ${r.stage.name}</h4><p>${r.stage.desc}</p></div>
            </div>

            <div class="stamp-zone" style="margin-top:14px">
              <div class="stamp ${r.stage.n === 3 ? 'yellow' : r.stage.n === 1 ? 'red' : r.stage.n === 4 ? 'green' : 'yellow'}">${r.stage.action}</div>
              <p class="stamp-sub">${r.stage.why}</p>
            </div>

            <div class="mini-metrics">
              <div class="mini-metric"><b style="font-size:13px;line-height:1.5;padding-top:4px">${D.fmtDate(r.winStart).slice(5)} – ${D.fmtDate(r.winEnd).slice(5)}</b><span>이야기를 꺼내도 되는 때</span></div>
              <div class="mini-metric"><b style="font-size:13px;line-height:1.5;padding-top:4px">${r.left}</b><span>지금 위치</span></div>
            </div>

            <div class="read-block">
              <h3><i>🌿</i>오늘의 한 걸음</h3>
              <ul>${acts.map(a => `<li>${a}</li>`).join('')}</ul>
            </div>

            <div class="warn"><span>🕯️</span><div><b>시간표는 참고만 하십시오</b><br>사람의 마음은 마흔닷새째에 정확히 열리지 않습니다. 이 계산기는 당신이 조급해하지 않도록 곁에 두는 지도일 뿐입니다.</div></div>

            ${D.btns({ again: '↺ 다른 날짜로' })}
            <p class="disclaimer">단계는 헤어진 날로부터의 경과일을 기준으로 한 안내입니다.<br>늦었다고 늦은 것은 아닙니다. 다만 늦어질수록 첫 문장은 가벼워야 합니다.</p>
          </div>`);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`⏳ 이별 이후 D+${r.days}\n지금은 ${r.stage.n}단계 · ${r.stage.name}\n\n${r.stage.action} — ${r.stage.why}\n\n— 마음의 새벽 · 단비랩`, '기다림과 매듭의 시간', goldCanvas(r)),
          save: () => D.saveCard(goldCanvas(r), 'danbilab_golden_time.png'),
          again: () => { input.value = ''; sync(); D.resetPanel(p); }
        });
      });
    }
  };

  function goldCanvas(r) {
    return Promise.resolve(D.card({
      title: '기다림과 매듭의 시간', chip: r.stage.n + '단계 · ' + r.stage.name, chipColor: r.stage.color,
      big: { value: 'D+' + r.days, label: '헤어진 날로부터', size: 108 },
      blocks: [
        { type: 'box', title: '지금 이 단계는', text: r.stage.desc, maxLines: 5 },
        { type: 'box', title: '지금 해야 할 일', text: r.stage.action + ' — ' + r.stage.why, bg: 'rgba(183,155,255,.1)', border: 'rgba(183,155,255,.28)', maxLines: 4 },
        { type: 'bars', title: '이별 이후의 시간', items: STAGES.map(s => ({ label: s.short + ' ' + s.name, pct: s.n === r.stage.n ? 100 : 30, c1: '#3a2a4a', c2: s.n === r.stage.n ? '#a9763f' : '#4a3a58', color: s.n === r.stage.n ? '#fff' : '#9b8fa6' })) },
        { type: 'box', title: '이야기를 꺼내도 되는 때', text: D.fmtDate(r.winStart) + ' ~ ' + D.fmtDate(r.winEnd), maxLines: 2 }
      ],
      footer: '시간표는 참고만 · 마음은 시간표대로 오지 않습니다 · 단비랩'
    }));
  }

  /* ---------------- 초기화 ---------------- */
  D.init = function () {
    buildHome();
    Object.keys(D.F).forEach(k => { try { D.F[k].build(); } catch (e) { console.warn('build fail', k, e); } });

    if (D.initNav) { try { D.initNav(); } catch (e) { console.warn('nav', e); } }

    /* 탭 가로 스크롤: 끝에 닿으면 오른쪽 화살표 숨김 */
    const tabsEl = $('.tabs'), wrapEl = $('.tabs-wrap');
    if (tabsEl && wrapEl) {
      const upd = () => wrapEl.classList.toggle('at-end', tabsEl.scrollLeft + tabsEl.clientWidth >= tabsEl.scrollWidth - 8);
      tabsEl.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    }
  };
})();
