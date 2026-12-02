/* ============================================================
   마음의 새벽 · 새벽 2시 재회 연구소 — 확장 코어 A
   홈 · 공통 엔진 · 새벽 점유율 · 신호 해독 · 선톡 검열 · 골든타임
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
    if (h >= 0 && h < 4) return '하루 중 마음이 제일 크게 들리는 시간이에요';
    if (h < 6) return '새벽의 끝, 마음이 조금씩 가라앉는 시간이에요';
    if (h < 11) return '아침 햇살이 마음을 조금 데워 주는 시간이에요';
    if (h < 17) return '낮에는 마음이 잠깐 쉬어 가요';
    if (h < 22) return '저녁이 되면 생각이 조금씩 돌아오는 시간이에요';
    return '잠들기 전, 마음이 가장 말이 많은 시간이에요';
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
    canvasPromise.then(c => saveCanvas(c, name)).catch(() => toast('이미지를 만들지 못했어요'));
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
      cat: '🆘 지금 당장 힘들 때', note: '혼자 견디지 않아도 돼요',
      items: [
        { tab: 16, emoji: '🆘', name: '새벽 마음 응급실', desc: '3분 호흡으로 마음 진정', nw: 1 },
        { tab: 14, emoji: '⏰', name: '24시간 멈춤 타이머', desc: '딱 하루만, 연락 버튼 앞에서' },
        { tab: 6, emoji: '🛑', name: '선톡 검열기', desc: '보내기 전 10초 위험도' }
      ]
    },
    {
      cat: '💗 오늘의 마음', note: '괜찮은 척하지 않아도 돼요',
      items: [
        { tab: 12, emoji: '💬', name: '내 마음 번역기', desc: '모순된 감정을 다정하게', nw: 1 },
        { tab: 13, emoji: '💭', name: '묻지 못한 질문', desc: '왜 변했을까, 정말 사랑했을까' },
        { tab: 11, emoji: '🧧', name: '새벽 처방전·부적', desc: '오늘 내 마음에 맞는 부적 한 장' }
      ]
    },
    {
      cat: '💌 마음 정리', note: '지우는 게 아니라, 고이 보내는 것',
      items: [
        { tab: 9, emoji: '💌', name: '보내지 못할 편지', desc: '간직하거나, 밤하늘에 태워' },
        { tab: 17, emoji: '🗂️', name: '기억의 서랍', desc: '추억을 간직하거나 떠나보내기', nw: 1 },
        { tab: 15, emoji: '🌱', name: '14일의 여정', desc: '상처 대신 추억으로 고이' }
      ]
    },
    {
      cat: '🔮 그 사람이 궁금할 때', note: '확률보다 먼저, 마음의 온도를',
      items: [
        { tab: 4, emoji: '👀', name: '새벽 생각 점유율', desc: '머릿속에 내가 몇 %쯤 있을까' },
        { tab: 5, emoji: '📱', name: '신호 해독기', desc: '프사·차단, 행동의 진짜 속뜻' },
        { tab: 7, emoji: '⏳', name: '골든타임 D-Day', desc: '지금 연락? 기다릴 때?' },
        { tab: 10, emoji: '💬', name: '답장 번역기', desc: '“갑자기 왜? ㅋㅋ”의 진짜 의미' }
      ]
    },
    {
      cat: '📩 보낼까 말까 · 다시 만난다면', note: '후회는 여기서 막고 가요',
      items: [
        { tab: 3, emoji: '📩', name: '선톡 판독', desc: '판정 + 예상 답장 + 멘트' },
        { tab: 2, emoji: '🕯️', name: '속마음 3장 타로', desc: '속마음 · 방해물 · 행동' },
        { tab: 8, emoji: '⚖️', name: '재회 시뮬레이터', desc: '3개월 뒤, 또 깨질까 안정될까' },
        { tab: 1, emoji: '📊', name: '재회 확률', desc: '5개 질문, 3분 진단' }
      ]
    }
  ];

  D.HOME = HOME;
  D.ROOMS = [{ tab: 0, emoji: '🏠', name: '홈', desc: '오늘의 마음 입구 · 감정 선택' }].concat(HOME.flatMap(g => g.items));

  /* 상단 5탭 — 가로 스크롤 없는 한 줄 고정 탭 */
  D.CATS = [
    { key: 'all', emoji: '🏠', label: '전체', groups: null,
      hero: ['마음의 새벽,<br>혼자여도 괜찮은 곳', '오늘도 그 사람이 생각났나요?<br><b>괜찮은 척하지 않아도 돼요.</b><br>오늘만큼은 마음을 꺼내놓아도 괜찮아요.'] },
    { key: 'urgent', emoji: '🆘', label: '응급', groups: [0],
      hero: ['지금 당장<br>힘들 때', '혼자 견디지 않아도 돼요.<br><b>3분</b>이면 마음이 조금 가벼워져요.'] },
    { key: 'heart', emoji: '💬', label: '마음', groups: [1],
      hero: ['오늘의 마음,<br>어떤가요', '괜찮은 척하지 않아도 돼요.<br>마음을 <b>다정하게</b> 읽어볼게요.'] },
    { key: 'sort', emoji: '💌', label: '정리', groups: [2],
      hero: ['마음 정리,<br>고이 보내는 시간', '지우는 게 아니라,<br><b>간직하거나 떠나보내는</b> 일이에요.'] },
    { key: 'them', emoji: '🔮', label: '상대', groups: [3, 4],
      hero: ['그 사람이<br>궁금할 때', '확률보다 먼저, <b>마음의 온도</b>를.<br>천천히 들여다봐요.'] }
  ];
  D.activeCat = 'all';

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
    const homeTop = `<p class="dw-home-lead">지금의 마음에 가장 가까운 방부터, <b>천천히</b> 둘러보세요.</p>
      <div class="dw-now">🕯️ 지금 <b>${D.korTime()} ${new Date().getHours()}시 ${String(new Date().getMinutes()).padStart(2, '0')}분</b></div>
      <p class="dw-now-note">${D.hourNote()}</p>

      <div class="quick-grid">
        <button class="quick" data-quick="want"><em>💗</em><span><b>오늘 너무 보고 싶어요</b><small>그리움을 마음 번역기로</small></span><i>›</i></button>
        <button class="quick" data-quick="impulse"><em>🛑</em><span><b>연락하고 싶은데 참는 중이에요</b><small>3분 호흡으로 충동 멈추기</small></span><i>›</i></button>
        <button class="quick" data-quick="linger"><em>🍂</em><span><b>아직 미련이 남아 있어요</b><small>기억의 서랍에 고이 담기</small></span><i>›</i></button>
        <button class="quick" data-quick="heal"><em>🌱</em><span><b>상처를 추억으로 남기고 싶어요</b><small>14일의 여정 시작하기</small></span><i>›</i></button>
      </div>`;

    const sections = isAll
      ? HOME.map(g => groupBlock(g, badges, pick, true)).join('')
      : cat.groups.map(gi => groupBlock(HOME[gi], badges, pick, cat.groups.length > 1)).join('');

    const books = `<div class="books">
        <h3>새벽에 곁에 두는 책</h3>
        <p>단비랩이 쓴, 이별의 계절을 지나는 마음을 위한 문장들</p>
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
     F1 · p4 새벽 생각 점유율
     ============================================================ */
  const OCC = {
    periods: [
      { v: 'w1', label: '1주 이내', sub: '이별 직후', base: 78 },
      { v: 'm1', label: '1개월', sub: '한 달쯤', base: 66 },
      { v: 'm3', label: '3개월', sub: '계절이 한 번', base: 48 },
      { v: 'm6', label: '6개월 이상', sub: '꽤 오래', base: 32 }
    ],
    reasons: [
      { v: 'silent', label: '잠수·연락두절', sub: '말없이 끝남', adj: 9 },
      { v: 'fight', label: '잦은 싸움', sub: '서운함이 쌓여', adj: 2 },
      { v: 'bored', label: '권태·무기력', sub: '설렘이 식어', adj: -10 },
      { v: 'timing', label: '상황·현실 이별', sub: '일·거리·집안', adj: 4 },
      { v: 'trust', label: '신뢰가 깨짐', sub: '거짓말·다른 마음', adj: -7 }
    ],
    state: {
      silent: {
        e: ['🌫️ 안개 낀 마음', '말없이 사라진 쪽은 대개 "설명하면 더 커질까 봐"입니다. 지금은 후회보다 회피가 앞서 있어요. 다만 잠수는 미련이 없어서가 아니라, 미련을 꺼내는 법을 몰라서인 경우가 많아요.'],
        l: ['🌫️ 흐릿해진 자리', '시간이 지나며 "그때 그냥 말할 걸"이 천천히 올라오고 있어요. 다만 먼저 연락하면 지는 것 같아서, 혼자 그 문 앞을 서성이는 중이에요.']
      },
      fight: {
        e: ['🔥 식지 않은 여운', '화는 식었는데 자책이 남아서 잠이 얕아요. "내가 그 말만 안 했어도"를 몇 번씩 되감는 중이에요.'],
        l: ['🕯️ 무뎌진 앙금', '싸움의 내용보다 그때의 표정이 기억나요. 미안함과 억울함이 반씩이라, 먼저 말을 꺼내는 게 아직 어려운 상태예요.']
      },
      bored: {
        e: ['🌙 조용한 허전함', '지친 상태라 지금은 "편했던 순간"만 떠올라요. 권태는 사랑이 없어서가 아니라, 둘 다 숨 쉴 틈이 없어서 온 경우가 많아요.'],
        l: ['🌱 다시 자라난 그리움', '시간이 지나야 "그때가 편했구나"를 알아차려요. 다만 스스로를 탓했던 시간이 길어서, 마음보다 자존심이 먼저 말을 막고 있어요.']
      },
      timing: {
        e: ['🌧️ 현실의 무게', '마음이 없어서 헤어진 게 아니라, 상황이 버거웠던 거예요. 지금은 그 사람도 "내가 뭘 어쩔 수 있었을까"를 되묻는 중이에요.'],
        l: ['🌤️ 정리된 현실', '상황은 조금씩 정리됐지만, 그 사이 둘의 온도도 식었어요. 미련은 남아도 "그때로 돌아갈 수는 없다"는 걸 둘 다 알고 있어요.']
      },
      trust: {
        e: ['🧊 닫힌 문', '애정보다 신뢰가 깨진 상태라 방어가 제일 단단해요. 마음이 돌아오는 속도보다 "또 다칠까 봐"가 훨씬 빨라요.'],
        l: ['🧊 굳은 자리', '시간이 지나며 조금씩 사정을 붙여 보지만, 다시 믿는 건 마음의 문제가 아니라 안전의 문제라서 천천히 움직여요.']
      }
    },
    thoughts: {
      silent: [
        ['"연락 한 번 하면 끝날 일이었나" — 스스로에게 묻고 있어요.', '"그때 내가 왜 그랬을까" — 변명을 준비하는 중이에요.'],
        ['당신이 보냈던 마지막 메시지를 아직 지우지 못했어요. 읽지는 않지만, 지우지도 않았어요.', '당신 근황을 공통 친구 통해 한 번쯤 들었어요. 아는 척은 안 했지만 귀는 열려 있었어요.'],
        ['"먼저 연락하면 내가 진다"는 생각에 스스로를 붙잡고 있어요.', '"지금 연락하면 다 설명해야 한다"는 부담이 아직 커요.']
      ],
      fight: [
        ['마지막에 자기가 뱉은 한 문장을 계속 되감고 있어요.', '싸운 이유는 잊었는데, 그때의 표정은 아직 남아 있어요.'],
        ['당신이 울었을 때의 얼굴이 자꾸 떠올라요. 미안하다고 말하지 못한 게 걸려요.', '"그때 서로 좀 쉬었어야 했는데" — 그 생각이 요즘 자주 와요.'],
        ['먼저 사과하면 지는 것 같아서, 문장을 세 번쯤 고쳐 쓰다 지웠어요.', '이제는 이기고 지는 게 아니라, 그냥 돌아가고 싶다는 쪽에 가까워요.']
      ],
      bored: [
        ['지금은 "왜 설렘이 사라졌을까"보다 "내가 뭘 잘못했나"를 더 많이 생각해요.', '함께 갔던 동네 카페 앞을 지나며 "그때가 편했지" 하고 멈칫했어요.'],
        ['혼자 있는 시간이 길어지면서, 당신이 해 주던 사소한 것들이 자꾸 보여요.', '당신이 좋아하던 것들을 여전히 기억하고 있어요. 인정은 안 하지만요.'],
        ['연락하고 싶은 마음과 "이제 와서 뭐라고 하지"가 계속 줄다리기 중이에요.', '"그 사람은 잘 지내겠지" 하고 스스로를 달래는 중이에요.']
      ],
      timing: [
        ['"상황만 아니었으면" — 그 생각을 지우지 못하고 있어요.', '그때 결정을 후회하는지, 지금이 맞는지 아직 답을 못 냈어요.'],
        ['당신이 내색하지 않고 버텨 준 시간이 자꾸 떠올라요.', '두 사람 다 지친 걸 알면서도, "조금만 더 버텼으면" 싶어 해요.'],
        ['연락하고 싶지만 현실이 그대로인 게 부끄러워서 망설이고 있어요.', '마음은 남았지만, 같은 현실이 반복될까 봐 조심스러워요.']
      ],
      trust: [
        ['"아닌데" 하고 말하고 싶은 게 아직 남아 있어요. 다만 믿으라고 하기엔 늦었다는 걸 알아요.', '그 사건을 떠올리면 아직 얼굴이 굳어요. 마음보다 몸이 먼저 기억해요.'],
        ['당신의 좋았던 순간들을 일부러 떠올리고 있어요. 미워하려고요.', '미워하고 싶은데 그게 잘 안 돼서, 스스로 피곤해하는 중이에요.'],
        ['당신이 진짜 진심이었는지 스스로에게 되묻고 있어요.', '다시 만나는 상상을 해도, 그 장면에서 자기가 안심하지 못해요.']
      ]
    }
  };

  function occCompute(a) {
    const per = OCC.periods.find(p => p.v === a.period);
    const rea = OCC.reasons.find(r => r.v === a.reason);
    const h = new Date().getHours();
    let tb = 0;
    if (h >= 0 && h < 4) tb = 10; else if (h < 6) tb = 6; else if (h >= 6 && h < 10) tb = -5;
    else if (h < 18) tb = -7; else if (h < 22) tb = 1; else tb = 5;
    const early = a.period === 'w1' || a.period === 'm1';
    const pct = clamp(per.base + rea.adj + tb, 12, 94);
    const mult = (1 + tb / 100);
    const dir = a.period === 'w1' || a.period === 'm1' ? '아직 당신 쪽' : a.period === 'm3' ? '정리와 미련 사이' : '자기 쪽으로';
    const st = OCC.state[a.reason][early ? 'e' : 'l'];
    const pts = OCC.thoughts[a.reason].map(t => t[early ? 0 : 1]);
    return { pct, mult, dir, state: st[0], stateLine: st[1], pts, early, per, rea };
  }

  DW.F.occ = {
    build() {
      const p = D.mount('p4', '기간과 이유만 고르면 돼요. 지금 이 시간의 마음을 <b>이 기기에서만</b> 계산해요.');
      const state = { period: null, reason: null };
      D.form(p, {
        state,
        qs: [
          { id: 'period', title: '헤어진 지 얼마나 됐나요', sub: '오늘 날짜 기준', options: OCC.periods },
          { id: 'reason', title: '헤어진 주된 이유', sub: '가장 가까웠던 갈등 하나', options: OCC.reasons }
        ],
        go: '새벽 생각 점유율 보기',
        hint: '2개만 고르면 바로 읽어드려요',
        hintFn: (n) => n < 2 ? `${n}/2 · ${2 - n}개만 더 고르면 열려요` : '준비됐어요. 결과는 이 기기에서만 계산돼요 🔒',
        onGo: () => {
          const r = occCompute(state);
          const out = D.show(p, `
            <div class="card result-card dw-res">
              <div class="dw-chip" style="color:#a9763f">🌙 새벽 생각 점유율</div>
              <div class="occ-wrap">
                <div class="occ-dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= Math.min(5, Math.ceil(r.pct / 20)) ? 'on' : ''}"></i>`).join('')}</div>
                <div class="dw-big" style="font-size:70px">${r.pct}<small>%</small></div>
                <div class="occ-cap">그 사람 머릿속, 오늘의 나</div>
              </div>
              <div class="meter gold"><i data-fill="${r.pct}"></i></div>
              <div class="meter-scale"><span>스쳐 지나감</span><span>하루 종일</span></div>
              <p class="dw-under">지금은 <b style="color:#1e1b26">${D.korTime()} ${new Date().getHours()}시</b>. ${D.hourNote()}.</p>

              <div class="gold-time" style="text-align:left">
                <div class="ico">🌙</div>
                <div><h4>지금 그 사람의 새벽 감정</h4><p><b>${r.state}</b><br>${r.stateLine}</p></div>
              </div>

              <div class="read-block">
                <h3><i>💭</i>지금 무슨 생각을 하고 있을까</h3>
                <ul>${r.pts.map(t => `<li>${t}</li>`).join('')}</ul>
              </div>

              <div class="mini-metrics">
                <div class="mini-metric"><b>×${r.mult.toFixed(1)}</b><span>${D.korTime()} 시간대 배율</span></div>
                <div class="mini-metric"><b style="font-size:14px;line-height:1.5;padding-top:3px">${r.dir}</b><span>마음이 향한 곳</span></div>
              </div>

              <div class="warn"><span>🌿</span><div><b>점유율이 높다고 재회 신호는 아니에요</b><br>그 사람이 당신을 떠올리는 시간과, 다시 시작할 용기는 다른 문제예요. 숫자는 참고만 하고, 오늘의 나를 더 챙겨 주세요.</div></div>

              ${D.btns({ again: '↺ 다시 보기' })}
              <p class="disclaimer">“${r.rea.label} · ${r.per.label}” 기준의 재미용 판독이에요.<br>당신의 마음은 숫자로 재단되지 않아요.</p>
            </div>`);
          D.paintMeters(out);
          Sound.reveal();
          D.acts(out, p, {
            share: () => D.shareCard(`🌙 새벽 생각 점유율 ${r.pct}% (${r.per.label} · ${r.rea.label})\n\n${r.state}\n${r.pts[0]}\n\n— 마음의 새벽 · 단비랩`, '새벽 생각 점유율', occCanvas(r)),
            save: () => D.saveCard(occCanvas(r), 'danbilab_dawn_occupancy.png')
          });
        }
      });
    }
  };

  function occCanvas(r) {
    return Promise.resolve(D.card({
      title: '새벽 생각 점유율', chip: '🌙 그 사람 머릿속의 나', big: { value: r.pct, unit: '%', label: '오늘 새벽, 나를 떠올린 비율', size: 132 },
      blocks: [
        { type: 'box', title: '지금 그 사람의 새벽 감정', text: r.state + ' — ' + r.stateLine, h: 216, maxLines: 4 },
        { type: 'list', title: '지금 무슨 생각 중일까', items: r.pts },
        { type: 'box', title: '마음이 향한 곳', text: r.dir + ' · ' + D.korTime() + ' 배율 ×' + r.mult.toFixed(1), h: 150, bg: 'rgba(183,155,255,.1)', border: 'rgba(183,155,255,.28)' }
      ],
      footer: '점유율은 재미로 보는 판독이에요 · 단비랩'
    }));
  }

  /* ============================================================
     F2 · p5 프사·차단·염탐 신호 해독기
     ============================================================ */
  const SIGNALS = [
    {
      id: 'default', emoji: '🖼️', label: '프사를 기본 이미지로', mix: { u: 20, m: 30, p: 50 },
      short: '지우고 싶은데 완전히는 못 지운 상태',
      real: '기본 프사는 "아무것도 아닌 척"의 대표 신호예요. 감정이 정리돼서가 아니라, 티를 내고 싶지 않아서 비우는 경우가 많아요. 사진을 내리는 순간에도 한 번은 당신을 떠올렸을 거예요.',
      points: ['바꾸기 전 사진을 한참 들여다봤어요. 지우는 데도 용기가 필요하거든요.', '지금은 꾸미는 것보다 조용히 숨고 싶은 마음이 커요.', '"이걸 보면 그 사람이 뭐라고 할까"를 한 번쯤 생각했어요.'],
      dos: ['프사 변화는 신호일 뿐, 연락의 이유가 되지 않아요. 그냥 흘려보내세요.', '당신도 프사를 바꿀 거라면, 그 사람을 의식한 티가 나지 않게.', '이 신호는 잊고 오늘 하루 당신에게 집중해 보세요.'],
      dont: '프사를 보고 "왜 바꿨어?"라고 묻는 건, 상대에겐 숨을 곳을 뺏는 일이 돼요.'
    },
    {
      id: 'quote', emoji: '📝', label: '프사에 글귀·감성 사진', mix: { u: 15, m: 70, p: 15 },
      short: '말하고 싶은데 직접은 못 하겠는 마음',
      real: '글귀 프사는 "누군가에게 보내는 공개 편지"예요. 당신이 볼 걸 알면서 올린 거라면, 그건 꽤 노골적인 미련이에요. 다만 본인은 "그냥 예뻐서"라고 말할 거예요.',
      points: ['그 문장을 고르는 데 꽤 오래 걸렸어요. 누가 볼지 생각했거든요.', '당신이 좋아하던 분위기의 사진일 가능성이 있어요.', '답을 직접 달라고 하기엔 자존심이 허락하지 않아서, 우회한 거예요.'],
      dos: ['글귀에 의미를 붙여 답장하지 마세요. 해석하는 순간 당신이 을이 돼요.', '정말 궁금하면 일주일 뒤, 아무 일 없던 것처럼 가볍게 인사하세요.', '지금은 그 문장보다 당신의 하루를 먼저 챙기세요.'],
      dont: '그 글귀를 캡처해 "이거 나한테 하는 말이야?"라고 묻는 건 최악의 카드예요.'
    },
    {
      id: 'keep', emoji: '🔗', label: '차단은 안 함, 친구 유지', mix: { u: 25, m: 55, p: 20 },
      short: '문은 닫지 않았지만, 먼저 들어오지도 않는 상태',
      real: '차단하지 않았다는 건 "완전히 끝내지는 않겠다"는 여지예요. 다만 그 여지가 재회의 뜻은 아니에요. 연락이 닿는 상태를 남겨두는 건, 미련과 죄책감이 반반인 경우가 많아요.',
      points: ['차단 버튼을 몇 번 눌렀다가 취소했어요. 완전히 끊는 게 더 무서웠거든요.', '당신이 먼저 연락하면 받을 준비는 되어 있어요. 다만 먼저 하진 않을 거예요.', '친구 목록에 두는 것만으로도 "나쁜 사람은 아니었다"는 확인을 받고 싶어요.'],
      dos: ['차단 안 했다는 사실에 의미를 너무 크게 두지 마세요.', '연락한다면 용건 하나만, 짧게. 감정은 나중에요.', '상대의 여지에 기대는 대신, 당신의 하루를 채워 보세요.'],
      dont: '차단 안 했다고 해서 "아직 나를 놓지 않았다"고 단정하면, 스스로에게 상처가 돼요.'
    },
    {
      id: 'story', emoji: '👀', label: '인스타 스토리 염탐', mix: { u: 45, m: 50, p: 5 },
      short: '보고 싶은 마음을 끊지 못한 무의식',
      real: '스토리를 보는 건 거의 무의식에 가까워요. 손가락이 먼저 움직인 거지, 결심해서 보는 게 아니에요. 다만 매번 맨 앞에 뜬다면, 그 사람의 하루에 당신이 자주 올라온다는 뜻이에요.',
      points: ['알림이 뜨면 다른 것보다 먼저 눌러요. 스스로도 설명이 안 돼요.', '당신이 올린 것 중 사진이 여러 장이면 끝까지 다 봐요.', '보고 나서 아무 반응도 안 하는 건, 반응하면 들킬까 봐서예요.'],
      dos: ['누가 봤는지 확인하고 의미를 찾는 시간을 줄여 보세요.', '스토리는 당신의 일상을 위한 것이지, 그 사람을 위한 미끼가 아니에요.', '궁금하면 한 번만 보고, 앱을 닫으세요. 그게 당신을 지키는 일이에요.'],
      dont: '"봤으면서 왜 연락 안 해?"라고 하는 순간, 그 사람은 다시 숨을 거예요.'
    },
    {
      id: 'birthday', emoji: '🎂', label: '카톡 생일 알림이 떴다', mix: { u: 60, m: 35, p: 5 },
      short: '기억은 지워지지 않았지만, 말은 못 꺼낸 상태',
      real: '생일 알림은 카톡이 대신 알려 주는 거라, 그 사람 의지와는 상관없어요. 하지만 알림을 보고 넘긴 게 아니라, 한참 멈춰 있었다면 이야기가 달라요. 기억은 남아 있고, 표현만 막힌 상태예요.',
      points: ['알림을 보고 화면을 한동안 내려놓지 못했어요.', '"축하한다"는 말을 썼다가 지웠어요. 너무 가벼워 보여서요.', '당신이 어떤 하루를 보낼지 조용히 궁금해했어요.'],
      dos: ['생일은 연락의 좋은 핑계지만, 기대는 금물이에요.', '보낸다면 딱 한 줄. 답이 없어도 당신은 괜찮아요.', '받는 입장이라면, 답장은 하루 뒤에 해도 괜찮아요.'],
      dont: '생일 알림을 "아직 나를 기억한다"는 증거로 삼으면, 그 기대가 당신을 더 힘들게 해요.'
    },
    {
      id: 'music', emoji: '🎧', label: '상태메시지에 노래 제목', mix: { u: 30, m: 65, p: 5 },
      short: '말 대신 노래로 보내는 편지',
      real: '상태메시지 음악은 요즘의 "은근한 표현"이에요. 가사가 당신에게 하는 말처럼 느껴진다면, 아마 틀리지 않았을 거예요. 다만 그건 고백이 아니라, 혼자 하는 연습이에요.',
      points: ['그 노래를 요즘 반복해서 들어요. 가사가 지금 마음과 겹쳐서요.', '당신이 그 노래를 알면 좋겠다고 생각했어요.', '직접 말하면 무거워질까 봐, 음악으로 대신한 거예요.'],
      dos: ['가사를 해석해 반응하지 마세요. 그건 상대의 혼잣말이에요.', '당신도 음악을 올린다면, 그 사람을 겨냥한 곡은 피하세요.', '노래를 듣고 싶으면 그냥 들어요. 의미는 내려놓고요.'],
      dont: '가사 캡처를 보내며 "이거 나한테 하는 거지?"라고 하면, 그 노래는 다시 못 듣게 돼요.'
    },
    {
      id: 'read', emoji: '🌙', label: '새벽에 읽고 답이 없다', mix: { u: 10, m: 35, p: 55 },
      short: '마음은 움직였지만, 자존심이 답을 막은 상태',
      real: '새벽에 읽었다는 건 잠들기 전 당신을 떠올렸다는 뜻이에요. 답이 없는 건 무관심이 아니라, 뭐라고 써야 할지 몰라서일 수 있어요. 특히 새벽엔 감정이 커져서, 한 문장도 위험하게 느껴져요.',
      points: ['읽고 나서 답장창을 열었다가 닫았어요.', '"잘 자"라고 쓰면 너무 다정하고, 아무 말도 안 하면 너무 차가워서요.', '다음 날 아침엔 이미 늦었다고 생각했어요.'],
      dos: ['읽씹에 의미를 붙이지 마세요. 그건 해석이지 사실이 아니에요.', '다음 연락은 최소 일주일 뒤, 아무 일 없던 것처럼.', '지금은 알림을 끄고 당신의 밤을 지켜 주세요.'],
      dont: '"읽었으면서 왜 답이 없어?"는 상대를 구석으로 몰아요. 그 문장은 보내지 마세요.'
    },
    {
      id: 'friend', emoji: '🗣️', label: '공통 친구에게 내 안부', mix: { u: 35, m: 60, p: 5 },
      short: '직접 묻지 못해 돌아서 물어보는 마음',
      real: '공통 친구를 통한 안부는 "직접 물으면 지는 것 같아서" 나오는 우회로예요. 관심이 없으면 굳이 물어보지 않아요. 다만 그 관심이 재회의 용기인지는 아직 알 수 없어요.',
      points: ['"그 사람 요즘 어때"를 아무렇지 않은 척 물었어요.', '당신이 아프거나 힘들다는 이야기엔 유난히 오래 반응했어요.', '친구가 눈치챌까 봐, 금방 다른 이야기로 돌렸어요.'],
      dos: ['친구에게 그 사람 이야기를 캐묻지 마세요. 소문은 빠르게 돌아요.', '안부가 전해져도, 당신은 아무 일 없던 것처럼 지내세요.', '궁금증은 참는 연습이 필요해요. 오늘 하루만요.'],
      dont: '공통 친구에게 "그 사람이 뭐라고 하던?"을 반복해서 묻는 건, 당신의 평판을 깎아요.'
    },
    {
      id: 'like', emoji: '❤️', label: '오래된 내 게시물에 좋아요', mix: { u: 55, m: 40, p: 5 },
      short: '손가락이 먼저 기억한, 오래된 그리움',
      real: '오래된 게시물에 좋아요를 누르는 건 거의 "실수에 가까운 마음"이에요. 최근 것이 아니라 과거를 훑었다는 뜻이니까요. 다만 요즘은 가볍게 누르는 문화도 있어서, 하나만으로 단정하긴 어려워요.',
      points: ['프로필을 위로 한참 올려 보다가, 그 사진에서 멈췄어요.', '좋아요를 누르고 30분 뒤에 취소할까 고민했어요.', '당신의 그때 표정이 좋아서, 그냥 눌렀어요.'],
      dos: ['좋아요 하나에 답장하지 마세요. 먼저 달려가면 당신이 을이 돼요.', '여러 개가 연달아 왔다면, 그건 꽤 분명한 신호예요. 그래도 하루는 기다리세요.', '기다리는 동안 당신의 오늘을 기록해 보세요.'],
      dont: '좋아요를 확인하자마자 "관심 있구나" 하고 연달아 말을 거는 건, 상대를 놀라게 해요.'
    }
  ];

  const SIGNAL_DOS = {
    u: ['그 사람의 무의식이 먼저 움직인 거예요. 의미를 붙이지 말고 흘려보내세요.', '당신이 먼저 달려가면 그 무의식은 다시 숨을 거예요.', '지금은 상대의 신호를 세는 대신, 당신의 하루를 채워 주세요.'],
    m: ['미련은 확인됐어요. 다만 미련과 재회의 용기는 달라요.', '연락한다면 한 번만, 짧게. 그 뒤는 상대의 몫으로 남겨두세요.', '기다리는 동안 당신의 마음이 먼저 편해져야 해요.'],
    p: ['자존심이 답을 막고 있어요. 먼저 움직이면 오히려 마음이 닫혀요.', '상대가 스스로 문을 열 시간을 주세요. 최소 일주일은요.', '당신이 조급해질수록 상대는 더 단단해져요. 오늘은 가만히 있어요.']
  };

  function sigDecode(ids) {
    const list = SIGNALS.filter(s => ids.includes(s.id));
    const sum = { u: 0, m: 0, p: 0 };
    list.forEach(s => { sum.u += s.mix.u; sum.m += s.mix.m; sum.p += s.mix.p; });
    const n = list.length || 1;
    const mix = { u: Math.round(sum.u / n), m: Math.round(sum.m / n), p: Math.round(sum.p / n) };
    const dom = mix.u >= mix.m && mix.u >= mix.p ? 'u' : mix.m >= mix.p ? 'm' : 'p';
    const domName = { u: '무의식', m: '미련', p: '자존심' }[dom];
    let summary = '';
    if (list.length === 1) summary = list[0].real;
    else summary = `고른 신호들이 한 방향을 가리키고 있어요. 중심에는 <b>${domName}</b>이 있어요. ` +
      (dom === 'u' ? '본인도 모르게 새어 나온 마음들이에요. 설명하려 하지 말고, 그저 그런가 보다 해 주세요.' :
        dom === 'm' ? '아직 정리되지 않은 마음이 여러 곳으로 새어 나오고 있어요. 미련은 분명하지만, 먼저 움직이는 건 상대의 몫으로 남겨두세요.' :
          '마음보다 자존심이 앞서 있는 조합이에요. 상대가 스스로 문을 열 때까지 기다리는 편이 안전해요.');
    return { list, mix, dom, domName, summary };
  }

  DW.F.signal = {
    build() {
      const p = D.mount('p5', '최대 3개까지 고를 수 있어요. 행동은 신호일 뿐, <b>단정하지 않아요</b>.');
      const slot = $('.dw-form-card', p);
      const picked = [];
      slot.innerHTML = `<div class="card">
        <div class="sig-grid">
          ${SIGNALS.map(s => `<button class="sig" type="button" data-sig="${s.id}"><em>${s.emoji}</em><span>${s.label}</span></button>`).join('')}
        </div>
        <p class="sig-note">두 개 이상 고르면 조합으로 읽어드려요 (최대 3개)</p>
        <button class="btn" data-go disabled style="margin-top:14px">신호 해독하기<span aria-hidden="true">→</span></button>
        <p class="btn-hint">하나만 골라도 충분해요</p>
      </div>`;

      const go = $('[data-go]', slot);
      $$('.sig', slot).forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.sig;
        const i = picked.indexOf(id);
        if (i >= 0) { picked.splice(i, 1); b.classList.remove('sel'); }
        else {
          if (picked.length >= 3) { toast('3개까지 고를 수 있어요'); return; }
          picked.push(id); b.classList.add('sel');
        }
        Sound.tap();
        go.disabled = picked.length === 0;
        $('.btn-hint', slot).textContent = picked.length ? `${picked.length}개 선택됨 · 해독할 준비가 됐어요` : '하나만 골라도 충분해요';
      }));

      go.addEventListener('click', () => {
        if (!picked.length) return;
        const r = sigDecode(picked);
        const one = r.list[0];
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:${r.dom === 'u' ? '#6b4bb0' : r.dom === 'm' ? '#c2245a' : '#a9763f'}">📱 신호 해독 결과 · ${r.domName}</div>
            <p class="block-quote" style="text-align:left;margin:0 0 4px">${r.summary}</p>
            <div class="dw-tagrow">
              ${r.list.map(s => `<span class="dw-tag">${s.emoji} ${s.label}</span>`).join('')}
            </div>

            <div class="read-block" style="margin-top:14px">
              <h3><i>🔍</i>이 신호의 심리 구성</h3>
              <div class="ems">
                <div class="row lilac"><span>무의식</span><span class="t"><i data-fill="${r.mix.u}"></i></span><span class="v">${r.mix.u}%</span></div>
                <div class="row"><span>미련</span><span class="t"><i data-fill="${r.mix.m}"></i></span><span class="v">${r.mix.m}%</span></div>
                <div class="row gold"><span>자존심</span><span class="t"><i data-fill="${r.mix.p}"></i></span><span class="v">${r.mix.p}%</span></div>
              </div>
              <p style="margin:11px 0 0;font-size:12px;color:var(--txt-mute);line-height:1.7">세 가지는 동시에 존재할 수 있어요. 어느 쪽이 크든, 그 사람의 마음은 아직 정리 중이라는 뜻이에요.</p>
            </div>

            ${r.list.map(s => `
              <div class="read-block">
                <h3><i>${s.emoji}</i>${s.label}</h3>
                <p class="block-quote" style="margin:0 0 10px;font-size:12.5px">${s.real}</p>
                <ul>${s.points.map(t => `<li>${t}</li>`).join('')}</ul>
              </div>`).join('')}

            <div class="read-block">
              <h3><i>🌿</i>지금 당신이 할 일</h3>
              <ul>${(r.list.length > 1 ? SIGNAL_DOS[r.dom] : r.list[0].dos).map(t => `<li>${t}</li>`).join('')}</ul>
            </div>

            <div class="warn"><span>⚠️</span><div><b>이건 하지 마세요</b><br>${r.list.length > 1 ? '여러 신호를 한꺼번에 들이대며 "다 알고 있다"고 하면, 상대는 모든 문을 닫아요.' : r.list[0].dont}</div></div>

            ${D.btns({ again: '↺ 다른 신호 해독' })}
            <p class="disclaimer">행동 하나로 사람의 마음을 단정할 수는 없어요.<br>이 해독은 당신을 덜 불안하게 하기 위한 참고일 뿐이에요.</p>
          </div>`);
        D.paintMeters(out);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`📱 신호 해독: ${r.list.map(s => s.label).join(' + ')}\n\n${r.domName} ${Math.max(r.mix.u, r.mix.m, r.mix.p)}%\n${one.short}\n\n— 마음의 새벽 · 단비랩`, '신호 해독', sigCanvas(r)),
          save: () => D.saveCard(sigCanvas(r), 'danbilab_signal_decode.png'),
          again: () => { picked.length = 0; $$('.sig', slot).forEach(b => b.classList.remove('sel')); go.disabled = true; $('.btn-hint', slot).textContent = '하나만 골라도 충분해요'; D.resetPanel(p); }
        });
      });
    }
  };

  function sigCanvas(r) {
    return Promise.resolve(D.card({
      title: '신호 해독', sub: r.list.map(s => s.label).join(' + '), chip: '진짜 속뜻 · ' + r.domName,
      blocks: [
        { type: 'box', title: '이 조합의 속뜻', text: r.summary.replace(/<[^>]+>/g, ''), h: 250, maxLines: 5 },
        { type: 'bars', title: '심리 구성', items: [{ label: '무의식', pct: r.mix.u, c1: '#7a5fd0', c2: '#b79bff' }, { label: '미련', pct: r.mix.m }, { label: '자존심', pct: r.mix.p, c1: '#b98f5c', c2: '#a9763f' }] },
        { type: 'list', title: '이 신호가 말하는 것', items: r.list[0].points.slice(0, 2) },
        { type: 'box', title: '지금 당신이 할 일', text: (r.list.length > 1 ? SIGNAL_DOS[r.dom] : r.list[0].dos).slice(0, 2).join(' '), h: 200, bg: 'rgba(183,155,255,.1)', border: 'rgba(183,155,255,.28)', maxLines: 4 }
      ],
      footer: '행동 하나로 마음을 단정하지 않아요 · 단비랩'
    }));
  }

  /* ============================================================
     F3 · p6 선톡 검열기
     ============================================================ */
  const PRESETS = [
    { t: '자?', l: '자?' }, { t: '뭐해', l: '뭐해' }, { t: '잘 지내?', l: '잘 지내?' },
    { t: '할 말 있어', l: '할 말 있어' }, { t: '보고싶어', l: '보고싶어' },
    { t: '우리 다시 만나면 안 될까?', l: '다시 만날 수 있을까?' },
    { t: '생일 축하해. 올해는 좋은 일만 있길.', l: '생일 축하해' },
    { t: '자기야 나 아직도 너 생각나. 그때 내가 잘못한 거 다 알아. 미안해. 제발 한 번만 다시 생각해줄 수 있어? 나 기다릴게.', l: '장문 반성문' }
  ];

  const CAT = {
    ping: {
      name: '핑', tone: '가벼운 안부',
      read: '읽는 순간 "결국 연락했네"가 먼저 떠올라요. 반갑기보다, 뭘 원하는지 모르겠다는 쪽이 커요.',
      emo: { '부담': 56, '궁금': 30, '미련': 14 },
      msgs: [
        ['가볍게', '그냥 문득 생각나서. 별일 아니야 :)'],
        ['용건형', '전에 말한 그 책, 아직 있으면 다음 주에 돌려줄 수 있을까?'],
        ['진심 한 줄', '잘 지내는지 궁금했어. 답 안 해도 괜찮아.']
      ]
    },
    status: {
      name: '안부', tone: '잘 지내냐는 말',
      read: '상대는 "그래서 하고 싶은 말이 뭐지"를 먼저 찾아요. 안부만 있으면 대개 짧게 답하고 끝나요.',
      emo: { '부담': 42, '안쓰러움': 28, '미련': 30 },
      msgs: [
        ['가볍게', '요즘 어떻게 지내? 나는 잘 지내.'],
        ['용건형', '지난번에 얘기한 일은 잘 풀렸는지 궁금해서.'],
        ['진심 한 줄', '잘 지내는지 한 번쯤 궁금했어. 편하게 답해 줘.']
      ]
    },
    talk: {
      name: '진지한 대화', tone: '할 말 있어',
      read: '이 문장은 상대를 긴장하게 만들어요. "뭐지" 하고 하루 종일 마음 졸이게 되고, 답장이 늦어져요.',
      emo: { '부담': 74, '긴장': 16, '짜증': 10 },
      msgs: [
        ['가볍게', '급한 건 아니야. 네가 편할 때 얘기할 수 있을까?'],
        ['용건형', '정리하고 싶은 게 하나 있어서. 시간 될 때 10분만.'],
        ['진심 한 줄', '할 말이 있어서 연락했어. 부담 주려는 건 아니고, 네 시간에 맞출게.']
      ]
    },
    longing: {
      name: '그리움', tone: '보고 싶다는 말',
      read: '진심은 전해져요. 다만 그 문장 하나로 상대의 하루가 무거워지고, 답을 고민하게 돼요.',
      emo: { '부담': 60, '미련': 28, '안쓰러움': 12 },
      msgs: [
        ['가볍게', '보고 싶다는 말은 아니고, 그냥 오늘 네가 생각났어.'],
        ['용건형', '우리 자주 가던 데 지나갔어. 거기 아직 있더라.'],
        ['진심 한 줄', '그리웠어. 이 말이 널 붙잡으려는 건 아니야. 그냥 사실이야.']
      ]
    },
    long: {
      name: '장문·반성문', tone: '긴 사과',
      read: '길수록 상대는 결론부터 찾아요. 미안함이 반복되면 고마움보다 숨 막힘이 먼저 와요.',
      emo: { '부담': 82, '죄책감': 9, '짜증': 9 },
      msgs: [
        ['가볍게', '길게 쓰고 싶었는데, 한 줄로 줄이면 이거야: 그때 미안했어.'],
        ['용건형', '그때 내가 서툴렀어. 변명하지 않을게. 잘 지내길 바라.'],
        ['진심 한 줄', '정리해서 한 가지만 말하고 싶어. 그때 네 마음 몰라줘서 미안했어.']
      ]
    },
    occasion: {
      name: '기념일', tone: '생일·축하',
      read: '부담이 가장 적은 연락이에요. 다만 축하가 핑계처럼 느껴지면 역효과가 나요.',
      emo: { '부담': 24, '반가움': 46, '미련': 30 },
      msgs: [
        ['가볍게', '생일 축하해. 올 한 해 네 쪽에 좋은 일만 있길.'],
        ['용건형', '축하할 일이라 생각나서. 답은 안 해도 돼 :)'],
        ['진심 한 줄', '오늘만큼은 웃는 하루였으면. 축하해.']
      ]
    },
    general: {
      name: '일반', tone: '그냥 연락',
      read: '상대는 문장의 목적을 먼저 찾아요. 목적이 흐리면 "뭐지" 하고 경계하게 돼요.',
      emo: { '부담': 50, '궁금': 35, '미련': 15 },
      msgs: [
        ['가볍게', '문득 생각나서. 별일 아니야.'],
        ['용건형', '요즘 어떤지 궁금해서 한 번. 바쁘면 넘겨도 돼.'],
        ['진심 한 줄', '연락하고 싶었어. 부담 줄 생각은 없어.']
      ]
    }
  };

  function analyzeText(raw) {
    const t = (raw || '').trim();
    const len = t.replace(/\s/g, '').length;
    const low = t.replace(/\s/g, '');
    const h = new Date().getHours();
    let cat = 'general';
    if (/생일|축하|새해|연말|기념일/.test(t) && len < 50) cat = 'occasion';
    else if (/할\s*말|얘기\s*하|이야기\s*하|중요한\s*얘기|정리하고\s*싶/.test(t)) cat = 'talk';
    else if (len >= 70 || (t.match(/미안|잘못|후회|반성/g) || []).length >= 2) cat = 'long';
    else if (/보고\s*싶|그리워|생각\s*나|자꾸\s*떠올/.test(t)) cat = 'longing';
    else if (/잘\s*지내|잘지내|어떻게\s*지내/.test(t)) cat = 'status';
    else if (len <= 5) cat = 'ping';

    let risk = 34;
    const why = [];
    if (h >= 0 && h < 4) { risk += 16; why.push('지금은 새벽 — 낮보다 감정이 1.5배쯤 크게 느껴지는 시간이에요'); }
    else if (h >= 22) { risk += 10; why.push('잠들기 전 — 하루 중 마음이 가장 말이 많은 시간이에요'); }
    const catRisk = { ping: 12, status: 6, talk: 20, longing: 14, long: 18, occasion: -8, general: 2 }[cat];
    risk += catRisk;
    if (['ping', 'talk', 'longing', 'long'].includes(cat)) why.push({ ping: '짧은 핑은 "뭘 원하지"라는 질문을 남겨요', talk: '"할 말 있어"는 상대를 하루 종일 긴장하게 해요', longing: '그리움은 진심이지만, 받는 쪽엔 무게로 닿아요', long: '길이가 길면 상대는 결론부터 찾아요' }[cat]);

    if (len >= 60) { risk += 6; why.push(`글이 ${len}자 — 길수록 부담이 커져요`); }
    if (len >= 140) risk += 6;
    const plead = (t.match(/미안|잘못|제발|한\s*번만|기다릴|붙잡|매달/g) || []).length;
    if (plead) { risk += Math.min(14, plead * 6); why.push('사과·간청 표현이 반복되면 고마움보다 숨 막힘이 먼저 와요'); }
    if (/다시\s*(만나|시작|해)/.test(t)) { risk += 8; why.push('"다시"라는 단어는 상대를 결정의 자리로 밀어내요'); }
    if ((t.match(/\?/g) || []).length >= 2) { risk += 5; why.push('물음표가 여러 개면 추궁처럼 읽혀요'); }
    if (/ㅠ|ㅜ/.test(t)) risk += 4;
    if (/너는|너가|왜\s*나|너\s*때문|네가\s*그랬/.test(t)) { risk += 9; why.push('상대를 원인으로 지목하는 표현은 방어를 부릅니다'); }
    if (/!!/.test(t)) risk += 3;
    if (/(두고|돌려|책|옷|우산|택배|서류|계좌|정산|돈)/.test(t)) { risk -= 12; why.push('돌려줄 물건·정산처럼 분명한 용건은 부담을 낮춰요'); }
    if (/답\s*안\s*해도|부담\s*(주|없)|괜찮아/.test(t)) { risk -= 7; why.push('"답 안 해도 돼" 같은 문장은 상대의 숨통을 틔워 줘요'); }
    if (cat === 'occasion') why.push('축하는 부담이 가장 적은 연락이에요');
    risk = clamp(Math.round(risk), 6, 96);

    const tier = risk <= 30 ? 'low' : risk <= 60 ? 'mid' : 'high';
    const verdict = {
      low: { label: '지금 보내도 괜찮아요', cls: 'green', sub: '짧고 가볍게. 답이 없어도 당신 잘못이 아니에요.' },
      mid: { label: '한 번 더 고민해요', cls: 'yellow', sub: '보내기 전에 한 문장만 덜어내면 훨씬 가벼워져요.' },
      high: { label: '지금은 참는 게 이겨요', cls: 'red', sub: '이 마음은 진짜예요. 다만 지금 보내면 상대에게는 부담으로 닿아요.' }
    }[tier];

    const emo = Object.entries(CAT[cat].emo).map(([k, v]) => {
      let val = v;
      if (tier === 'high' && k === '부담') val = Math.min(90, val + 12);
      if (k === '미련' && tier === 'low') val = Math.min(60, val + 6);
      return { label: k, pct: val };
    });
    const total = emo.reduce((s, e) => s + e.pct, 0) || 1;
    emo.forEach(e => e.pct = Math.round(e.pct / total * 100));

    const msgs = CAT[cat].msgs;
    return { cat, risk, tier, verdict, why: why.slice(0, 4), emo, msgs, len, text: t };
  }

  DW.F.censor = {
    build() {
      const p = D.mount('p6', '직접 쓰거나 아래에서 골라 보세요. 500자까지 검사하고, 수정 멘트 3개를 드려요.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <div class="q">
          <div class="q-title"><div class="q-num">✍️</div><p>보내려는 문장<small>직접 쓰거나, 아래에서 골라 보세요</small></p></div>
          <textarea class="let-box" id="censorText" placeholder="예: 자? / 잘 지내? / 보고 싶어..." maxlength="500" style="min-height:120px;font-family:var(--sans);font-size:13px;line-height:1.8"></textarea>
          <div class="let-count"><span id="censorCount">0</span>/500자</div>
        </div>
        <div class="sig-grid" style="margin-top:6px">
          ${PRESETS.map((m, i) => `<button class="sig" type="button" data-preset="${i}"><em>💬</em><span>${m.l}</span></button>`).join('')}
        </div>
        <button class="btn" data-go disabled style="margin-top:14px">10초 검열하기<span aria-hidden="true">→</span></button>
        <p class="btn-hint" id="censorHint">2자 이상이면 검열할 수 있어요</p>
      </div>`;

      const ta = $('#censorText', slot), go = $('[data-go]', slot), cnt = $('#censorCount', slot);
      const sync = () => {
        const n = ta.value.trim().length;
        cnt.textContent = ta.value.length;
        go.disabled = n < 2;
        $('#censorHint', slot).textContent = n < 2 ? '2자 이상이면 검열할 수 있어요' : `${n}자 · 검열할 준비가 됐어요`;
      };
      ta.addEventListener('input', sync);
      $$('[data-preset]', slot).forEach(b => b.addEventListener('click', () => {
        ta.value = PRESETS[Number(b.dataset.preset)].t;
        $$('[data-preset]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel');
        Sound.tap(); sync(); ta.focus();
      }));

      go.addEventListener('click', () => {
        const r = analyzeText(ta.value);
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#c2245a">🛑 선톡 위험도</div>
            <div class="occ-wrap">
              <div class="dw-big" style="font-size:66px">${r.risk}<small>%</small></div>
              <div class="occ-cap">지금 보내면 을이 될 확률</div>
            </div>
            <div class="meter risk"><i data-fill="${r.risk}"></i></div>
            <div class="meter-scale"><span>보내도 괜찮아요</span><span>지금은 참아요</span></div>

            <div class="stamp-zone" style="margin-top:16px">
              <div class="stamp ${r.verdict.cls}">${r.verdict.label}</div>
              <p class="stamp-sub">${r.verdict.sub}</p>
            </div>

            <div class="combo-strip">${esc(r.text.length > 46 ? r.text.slice(0, 46) + '…' : r.text)} <b>· ${CAT[r.cat].name} 유형</b></div>

            <div class="read-block">
              <h3><i>💗</i>상대가 읽고 느낄 감정</h3>
              <div class="ems">
                ${r.emo.map((e, i) => `<div class="row ${i === 1 ? 'gold' : i === 2 ? 'lilac' : ''}"><span>${e.label}</span><span class="t"><i data-fill="${e.pct}"></i></span><span class="v">${e.pct}%</span></div>`).join('')}
              </div>
              <p style="margin:10px 0 0;font-size:12.5px;color:var(--txt-dim);line-height:1.75">${CAT[r.cat].read}</p>
            </div>

            <div class="read-block">
              <h3><i>🧐</i>왜 이런 판정이 나왔나요</h3>
              <ul>${r.why.map(w => `<li>${w}</li>`).join('')}</ul>
            </div>

            <div class="read-block">
              <h3><i>✍️</i>답장 확률 3배 올리는 수정 멘트</h3>
              <div class="msgs">
                ${r.msgs.map((m, i) => `<div class="msg">
                  <div class="mhead"><span class="mtype">${m[0]}</span><span class="mdesc">${['가장 안전한 선택', '용건으로 명분 만들기', '감정은 한 줄만'][i]}</span></div>
                  <div class="mtext">${esc(m[1])}</div>
                  <button class="copy" data-copy="${i}">복사</button>
                </div>`).join('')}
              </div>
              <p style="margin:10px 0 0;font-size:12px;color:var(--txt-mute);line-height:1.7">문장은 뼈대만 참고하세요. 당신의 말투로 한 번만 고쳐 쓰면 훨씬 자연스러워요.</p>
            </div>

            <div class="warn"><span>🌙</span><div><b>보내지 않아도 괜찮아요</b><br>오늘 참은 말은 사라지지 않아요. '보내지 못할 편지'에 남겨두면 마음이 조금 가벼워져요.</div></div>

            ${D.btns({ again: '↺ 다른 문장 검열' })}
            <p class="disclaimer">위험도는 문장의 길이·표현·시간대를 계산한 재미용 지표예요.<br>당신의 진심을 평가하는 점수가 아니에요.</p>
          </div>`);
        D.paintMeters(out);
        Sound.stamp();
        $$('.copy', out).forEach(b => b.addEventListener('click', () => {
          const i = Number(b.dataset.copy);
          copyText(r.msgs[i][1], '멘트를 복사했어요 ✨').then(ok => { if (ok) { b.classList.add('ok'); b.textContent = '✓ 복사됨'; } });
        }));
        D.acts(out, p, {
          share: () => D.shareCard(`🛑 선톡 위험도 ${r.risk}% — ${r.verdict.label}\n\n${r.why[0]}\n\n✍️ 추천: "${r.msgs[0][1]}"\n\n— 마음의 새벽 · 단비랩`, '선톡 검열 결과', censorCanvas(r)),
          save: () => D.saveCard(censorCanvas(r), 'danbilab_text_censor.png'),
          again: () => { ta.value = ''; sync(); D.resetPanel(p); }
        });
      });
    }
  };

  function censorCanvas(r) {
    return Promise.resolve(D.card({
      title: '선톡 검열 결과', chip: r.verdict.label, chipColor: r.tier === 'low' ? '#0f8f6b' : r.tier === 'high' ? '#c2245a' : '#ffdf9e',
      big: { value: r.risk, unit: '%', label: '지금 보내면 을이 될 확률', size: 126 },
      blocks: [
        { type: 'bars', title: '상대가 느낄 감정', items: r.emo.map((e, i) => ({ label: e.label, pct: e.pct, c1: i === 1 ? '#b98f5c' : '#7a5fd0', c2: i === 1 ? '#a9763f' : '#b79bff' })) },
        { type: 'list', title: '왜 이런 판정인가요', items: r.why.slice(0, 3) },
        { type: 'quote', title: '답장 확률을 올리는 한 문장', text: r.msgs[0][1], size: 26, h: 150 },
        { type: 'box', title: '이 문장은 잠시 보류', text: r.text.length > 60 ? r.text.slice(0, 60) + '…' : r.text, h: 140, bg: 'rgba(255,255,255,.05)', border: 'rgba(255,255,255,.12)', tc: '#837a8e' }
      ],
      footer: '위험도는 재미용 지표예요 · 단비랩'
    }));
  }

  /* ============================================================
     F4 · p7 골든타임 D-Day 계산기
     ============================================================ */
  const STAGES = [
    {
      n: 1, name: '해방감 · 분노', short: '1단계', range: '0–14일', color: '#c2245a',
      desc: '지금 그 사람은 "이제 끝났다"는 안도와, 갑자기 비어버린 시간을 동시에 느끼는 중이에요. 이 시기의 연락은 대개 "아직 못 잊었네"로 읽혀요.',
      action: '기다리세요', why: '연락하면 오히려 "역시 나 없인 못 사는구나"가 됩니다. 이 시기엔 상대의 자존심이 가장 단단해요.'
    },
    {
      n: 2, name: '결핍 · 후회', short: '2단계', range: '15–45일', color: '#6b4bb0',
      desc: '주변의 익숙함이 사라진 자리가 천천히 느껴지기 시작해요. 보고 싶다는 마음이 올라오지만, 먼저 말을 걸면 지는 것 같아 참는 중이에요.',
      action: '준비하세요', why: '연락할 준비는 하되, 먼저 달려가지 마세요. 상대가 당신의 빈자리를 스스로 느끼게 하는 시간이에요.'
    },
    {
      n: 3, name: '골든타임', short: '3단계', range: '46–90일', color: '#a9763f',
      desc: '그리움이 정점에 오르고, 자존심이 조금씩 풀리는 시기예요. 상대도 "그때 내가 너무했나"를 스스로 떠올리기 시작해요.',
      action: '가볍게 인사하세요', why: '이 시기의 연락은 "미련"보다 "반가움"으로 닿아요. 짧고 가벼운 한 문장이 가장 좋아요.'
    },
    {
      n: 4, name: '기억 미화 · 정리', short: '4단계', range: '91일+', color: '#0f8f6b',
      desc: '좋았던 기억만 남고 아픈 기억은 흐려지는 시기예요. 그리움은 남아도, "그때로 돌아가고 싶다"는 마음은 조금씩 줄어요.',
      action: '정리하세요', why: '그리움과 재회는 다른 마음이에요. 지금은 그 사람을 추억으로 안고, 당신의 계절을 다시 시작할 때예요.'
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
    if (days < 46) left = `골든타임까지 D-${46 - days}`;
    else if (days <= 90) left = `골든타임 D+${days - 45}일째 · ${90 - days}일 남음`;
    else left = `골든타임은 지나갔지만, 재회는 시간표대로만 오지 않아요`;
    return { days, stage, winStart, winEnd, pos, segW, left, date: d };
  }

  function stageActions(stage) {
    return {
      1: ['상대 SNS 알림을 잠시 조용히 해두기', '오늘의 나를 위해 따뜻한 것 한 가지 하기', '연락하고 싶은 말은 편지에 적어두고 보내지 않기'],
      2: ['내가 그때 잘한 것 3가지 적어보기', '상대의 빈자리를 내 일로 채우기', '연락은 미루되, 하고 싶은 말은 한 문장으로 정리해 두기'],
      3: ['짧고 가벼운 안부 한 문장 써 두기', '답이 없어도 괜찮다는 마음 연습하기', '용건이 있다면 그걸로 자연스럽게 말 걸기'],
      4: ['그 사람과의 좋은 기억 하나를 고맙게 떠올리기', '내 계절의 다음 장면 계획해 보기', '연락은 하지 않아도, 마음속으로 행복을 빌어주기']
    }[stage.n];
  }

  DW.F.golden = {
    build() {
      const p = D.mount('p7', '날짜를 모르면 아래 빠른 선택을 눌러도 돼요. 계산은 이 기기에서만 해요.');
      const slot = $('.dw-form-card', p);
      const todayKey = D.todayKey();
      slot.innerHTML = `<div class="card">
        <div class="q">
          <div class="q-title"><div class="q-num">💔</div><p>헤어진 날<small>정확하지 않아도 괜찮아요</small></p></div>
          <input type="date" id="goldDate" max="${todayKey}" style="width:100%;padding:13px 14px;border-radius:13px;background:#fffdf8;border:1px solid rgba(169,118,63,.28);color:#1e1b26;font-family:var(--sans);font-size:14px;color-scheme:light">
          <div class="sig-grid" style="margin-top:8px">
            ${[['1주 전', 7], ['2주 전', 14], ['1개월 전', 30], ['2개월 전', 60], ['3개월 전', 90], ['6개월 전', 180]].map(([l, n]) => `<button class="sig" type="button" data-days="${n}"><em>🗓️</em><span>${l}</span></button>`).join('')}
          </div>
        </div>
        <button class="btn" data-go disabled style="margin-top:14px">골든타임 계산하기<span aria-hidden="true">→</span></button>
        <p class="btn-hint" id="goldHint">날짜를 고르거나, 위에서 골라 주세요</p>
      </div>`;
      const input = $('#goldDate', slot), go = $('[data-go]', slot);
      const sync = () => { go.disabled = !input.value; $('#goldHint', slot).textContent = input.value ? `${input.value} 기준으로 계산할게요` : '날짜를 고르거나, 위에서 골라 주세요'; };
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
        if (r.days < 0) { toast('아직 오지 않은 날이에요'); return; }
        const acts = stageActions(r.stage);
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:${r.stage.color}">⏳ 이별 타임라인</div>
            <div class="dw-big">D+${r.days}</div>
            <p class="dw-under">${D.fmtDate(r.date)}에 헤어졌다면, 오늘은 <b style="color:#1e1b26">${r.stage.n}단계 · ${r.stage.name}</b>이에요.</p>

            <div class="tl">
              <div class="tl-bar">
                ${STAGES.map((s, i) => `<div class="tl-seg s${s.n} ${r.stage.n === s.n ? 'on' : ''}" style="width:${r.segW[i]}%" title="${s.name} · ${s.range}">${s.short}</div>`).join('')}
                <div class="tl-mark" style="left:calc(${r.pos}% - 1px)"><b>오늘</b></div>
              </div>
              <div class="tl-notes"><span>0일</span><span>14</span><span>45</span><span>90</span><span>180일+</span></div>
            </div>

            <div class="gold-time" style="text-align:left;margin-top:18px">
              <div class="ico">${r.stage.n === 3 ? '🎯' : r.stage.n === 1 ? '🌧️' : r.stage.n === 2 ? '🌱' : '🌤️'}</div>
              <div><h4>${r.stage.n}단계 · ${r.stage.name}</h4><p>${r.stage.desc}</p></div>
            </div>

            <div class="stamp-zone" style="margin-top:14px">
              <div class="stamp ${r.stage.n === 3 ? 'green' : r.stage.n === 1 ? 'red' : 'yellow'}">${r.stage.action}</div>
              <p class="stamp-sub">${r.stage.why}</p>
            </div>

            <div class="mini-metrics">
              <div class="mini-metric"><b style="font-size:13px;line-height:1.5;padding-top:4px">${D.fmtDate(r.winStart).slice(5)} – ${D.fmtDate(r.winEnd).slice(5)}</b><span>골든타임 창</span></div>
              <div class="mini-metric"><b style="font-size:13px;line-height:1.5;padding-top:4px">${r.left}</b><span>지금 위치</span></div>
            </div>

            <div class="read-block">
              <h3><i>🌿</i>오늘의 한 걸음</h3>
              <ul>${acts.map(a => `<li>${a}</li>`).join('')}</ul>
            </div>

            <div class="warn"><span>🕯️</span><div><b>시간표는 참고만 하세요</b><br>사람의 마음은 45일째에 정확히 열리지 않아요. 이 계산기는 당신이 조급해하지 않도록 돕는 지도일 뿐이에요.</div></div>

            ${D.btns({ again: '↺ 다른 날짜로' })}
            <p class="disclaimer">단계는 헤어진 날로부터의 경과일을 기준으로 한 재미용 안내예요.<br>늦었다고 늦은 건 아니에요.</p>
          </div>`);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`⏳ 재회 골든타임 D+${r.days}\n지금은 ${r.stage.n}단계 · ${r.stage.name}\n\n${r.stage.action} — ${r.stage.why}\n\n— 마음의 새벽 · 단비랩`, '골든타임 타임라인', goldCanvas(r)),
          save: () => D.saveCard(goldCanvas(r), 'danbilab_golden_time.png'),
          again: () => { input.value = ''; sync(); D.resetPanel(p); }
        });
      });
    }
  };

  function goldCanvas(r) {
    return Promise.resolve(D.card({
      title: '재회 골든타임', chip: r.stage.n + '단계 · ' + r.stage.name, chipColor: r.stage.color,
      big: { value: 'D+' + r.days, label: '헤어진 날로부터', size: 108 },
      blocks: [
        { type: 'box', title: '지금 이 단계는', text: r.stage.desc, h: 216, maxLines: 4 },
        { type: 'box', title: '지금 해야 할 일', text: r.stage.action + ' — ' + r.stage.why, h: 220, bg: 'rgba(183,155,255,.1)', border: 'rgba(183,155,255,.28)', maxLines: 4 },
        { type: 'bars', title: '이별 타임라인', items: STAGES.map(s => ({ label: s.short + ' ' + s.name, pct: s.n === r.stage.n ? 100 : 30, c1: '#3a2a4a', c2: s.n === r.stage.n ? '#a9763f' : '#4a3a58', color: s.n === r.stage.n ? '#fff' : '#9b8fa6' })) },
        { type: 'box', title: '골든타임 창', text: D.fmtDate(r.winStart) + ' ~ ' + D.fmtDate(r.winEnd), h: 130 }
      ],
      footer: '시간표는 참고만 · 마음은 시간표대로 오지 않아요 · 단비랩'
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
