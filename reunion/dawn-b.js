/* ============================================================
    마음의 새벽 · 어른의 이별과 재회 — 확장 B
    다시 만난다면 · 보내지 못할 편지 · 말과 침묵의 온도 · 오늘 밤의 문장
   ============================================================ */
(function () {
  'use strict';
  const DW = window.DW = window.DW || {};
  const D = DW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const LETTER_KEY = 'danbi.reunion.letters.v1';

  /* ============================================================
     F5 · p8 다시 만난다면
     ============================================================ */
  const CAUSES = [
    { v: 'fight', label: '말이 날카로워진 끝', sub: '서운함이 쌓여 터짐', base: 56 },
    { v: 'silent', label: '말없이 멀어진 끝', sub: '설명 없이 끝남', base: 66 },
    { v: 'bored', label: '서로가 지쳐 버팀', sub: '온기가 식어 감', base: 54 },
    { v: 'trust', label: '믿음이 무너짐', sub: '거짓말·다른 마음', base: 72 },
    { v: 'timing', label: '현실·거리·일', sub: '상황이 버거움', base: 60 },
    { v: 'family', label: '가족·주변의 반대', sub: '두 사람 밖의 문제', base: 74 }
  ];
  const MISSING = [
    { v: 'talk', label: '마주 앉아 하는 대화', adj: -18 },
    { v: 'time', label: '함께 보내는 시간', adj: -12 },
    { v: 'express', label: '고맙고 사랑한다는 말', adj: -10 },
    { v: 'trust', label: '서로를 확인하는 투명함', adj: -14 },
    { v: 'boundary', label: '가족·친구 사이의 경계', adj: -8 }
  ];
  const COMBO = {
    'trust|trust': -6, 'silent|talk': -5, 'bored|time': -8, 'family|boundary': -9, 'timing|time': -6, 'fight|talk': -4
  };
  const SIM = {
    fight: {
      breakPath: ['한 달: 익숙함이 돌아오지만, 같은 말투에 서운함이 다시 쌓입니다.', '석 달: 사과는 늘어도 같은 자리에서 또 멈춥니다.'],
      stablePath: ['한 달: 화가 오를 때 십 분을 멈추는 일이 몸에 붙기 시작합니다.', '석 달: 싸운 횟수보다 화해의 속도가 빨라집니다.'],
      promises: ['서운함은 그날 안에, 비난 없이 말로 꺼내기', '목소리가 올라가면 십 분은 서로 떨어져 있기'],
      flip: '다투는 방식을 바꾸면, 같은 사람과도 다른 관계가 됩니다.'
    },
    silent: {
      breakPath: ['한 달: 또 사라질까 봐 서로 눈치를 봅니다.', '석 달: 연락이 끊길 때마다 불안이 커져, 결국 또 조용해집니다.'],
      stablePath: ['한 달: "힘들면 한 줄이라도 남긴다"는 약속이 안심이 됩니다.', '석 달: 사라지지 않는다는 확신이 생기면, 마음이 훨씬 편해집니다.'],
      promises: ['연락이 어려울 때도 "지금은 힘들다"는 한 줄은 남기기', '사라지기 전에 이유를 먼저 말하는 습관'],
      flip: '말없이 사라지는 것은 사랑이 없어서가 아니라, 말하는 법을 몰라서 생깁니다.'
    },
    bored: {
      breakPath: ['한 달: 다시 만나도 금방 익숙해져 온기가 또 식습니다.', '석 달: "이게 사랑인가" 하는 의문이 다시 고개를 듭니다.'],
      stablePath: ['한 달: 작은 새로운 것들이 관계에 공기를 넣어 줍니다.', '석 달: 온기보다 편안함이 더 오래간다는 걸 알게 됩니다.'],
      promises: ['한 달에 한 번은 둘 다 처음 해보는 일을 함께 하기', '각자의 시간을 서로의 시간만큼 존중하기'],
      flip: '권태는 끝이 아니라, 관계가 다음 단계로 가라는 신호였습니다.'
    },
    trust: {
      breakPath: ['한 달: 확인하고 싶은 마음이 커져, 작은 일에도 불안해집니다.', '석 달: 같은 의심이 다시 둘을 갈라놓습니다.'],
      stablePath: ['한 달: 투명함이 쌓이면 불안이 조금씩 줄어듭니다.', '석 달: 믿음은 감정이 아니라 반복된 행동으로 만들어집니다.'],
      promises: ['휴대폰을 보는 대신, 궁금한 것을 바로 묻기', '약속이 어긋나면 변명보다 사실부터 말하기'],
      flip: '믿음은 한 번에 무너지지만, 한 번에 다시 세울 수도 있습니다.'
    },
    timing: {
      breakPath: ['한 달: 바쁨이 다시 시작되면, 또 서로를 뒤로 미룹니다.', '석 달: "이 시기에 만나면 안 됐나" 하는 말이 다시 나옵니다.'],
      stablePath: ['한 달: 짧아도 확실한 만남이 관계를 지탱합니다.', '석 달: 바쁜 시기를 함께 건너는 법을 배웁니다.'],
      promises: ['바쁜 시기를 서로의 탓으로 돌리지 않기', '다음 만남의 날짜를 미리 정해 두기'],
      flip: '상황은 변해도, 함께 건너는 방식은 지금 정할 수 있습니다.'
    },
    family: {
      breakPath: ['한 달: 주변의 말이 다시 둘 사이에 들어옵니다.', '석 달: 같은 문제로 또 서로가 지칩니다.'],
      stablePath: ['한 달: 두 사람이 한 편이 되면, 밖의 소리가 작아집니다.', '석 달: 주변보다 우리를 먼저 세우는 힘이 생깁니다.'],
      promises: ['주변과의 경계를 두 사람이 함께 정하기', '집안 문제로 다툴 때 편을 가르지 않기'],
      flip: '두 사람이 같은 편이 되는 순간, 문제는 절반이 됩니다.'
    }
  };
  const MISSING_PROMISE = {
    talk: '갈등이 생기면 사흘 안에 얼굴을 보고 이야기하기',
    time: '일주일에 한 번은 휴대폰 없이 함께하는 저녁',
    express: '하루에 한 번, 고마운 것을 말로 표현하기',
    trust: '서로의 하루를 나누는 작은 루틴 만들기',
    boundary: '가족·친구와의 일을 두 사람이 먼저 상의하기'
  };

  function simCompute(a) {
    const c = CAUSES.find(x => x.v === a.cause);
    const m = MISSING.find(x => x.v === a.missing);
    const combo = COMBO[a.cause + '|' + a.missing] || 0;
    const breakP = clamp(c.base + m.adj + combo, 8, 86);
    const stayP = 100 - breakP;
    const s = SIM[a.cause];
    return { c, m, breakP, stayP, s, promise3: MISSING_PROMISE[a.missing] };
  }

  DW.F.sim = {
    build() {
      const p = D.mount('p8', '두 가지만 고르면 석 달 뒤의 두 장면을 그려 드립니다. 이 숫자는 운명이 아니라, 두 사람이 같은 자리를 피할 수 있는지를 계산한 것입니다.');
      const state = { cause: null, missing: null };
      D.form(p, {
        state,
        qs: [
          { id: 'cause', title: '헤어진 가장 큰 이유', sub: '둘 중 더 크게 작용한 쪽', options: CAUSES },
          { id: 'missing', title: '그때 두 사람에게 가장 없었던 것', sub: '지금 돌아본다면', options: MISSING }
        ],
        go: '석 달 뒤의 두 장면 보기',
        hint: '두 가지만 고르면 열립니다',
        hintFn: (n) => n < 2 ? `${n}/2 · ${2 - n}가지만 더` : '준비되었습니다. 이 기기에서만 계산됩니다 🔒',
        onGo: () => {
          const r = simCompute(state);
          const out = D.show(p, `
            <div class="card result-card dw-res">
              <div class="dw-chip" style="color:#a9763f">⚖️ 석 달 뒤의 두 장면</div>
              <p class="dw-under" style="margin-bottom:12px">「${r.c.label}」 그리고 「${r.m.label}」.</p>
              <div class="split">
                <div class="a" style="width:${r.breakP}%"><b>${r.breakP}%</b><span>같은 이유로 다시 무너질 가능성</span></div>
                <div class="b" style="width:${r.stayP}%"><b>${r.stayP}%</b><span>다른 방식으로 갈 가능성</span></div>
              </div>
              <p class="dw-under">${r.breakP >= 60 ? '지금 그대로 다시 만난다면, 같은 자리로 돌아올 가능성이 큽니다. 나쁜 사람이라서가 아니라, <b style="color:#1e1b26">방식이 그대로</b>이기 때문입니다.' : r.breakP >= 40 ? '반반입니다. 어느 쪽으로도 갈 수 있는, 솔직히 가장 현실적인 숫자입니다.' : '가능성은 낮은 편입니다. 다만 숫자가 낮다고 마음이 가벼워지는 것은 아닙니다.'}</p>

              <div class="read-block" style="text-align:left">
                <h3><i>🕯️</i>석 달 뒤의 두 장면</h3>
                <p style="margin:0 0 6px;font-size:12px;letter-spacing:.1em;color:#c2245a;font-weight:700">약속을 지키지 않는다면</p>
                <ul>${r.s.breakPath.map(t => `<li>${t}</li>`).join('')}</ul>
                <p style="margin:14px 0 6px;font-size:12px;letter-spacing:.1em;color:#0f8f6b;font-weight:700">약속을 지킨다면</p>
                <ul>${r.s.stablePath.map(t => `<li>${t}</li>`).join('')}</ul>
              </div>

              <div class="read-block">
                <h3><i>🤝</i>이번엔 반드시 짚고 넘어갈 약속 세 가지</h3>
                <ul>
                  <li>${r.s.promises[0]}</li>
                  <li>${r.s.promises[1]}</li>
                  <li>${r.promise3}</li>
                </ul>
              </div>

              <div class="gold-time" style="text-align:left">
                <div class="ico">🔑</div>
                <div><h4>가능성을 바꾸는 한 가지</h4><p>${r.s.flip}</p></div>
              </div>

              <div class="warn"><span>🌿</span><div><b>숫자는 운명이 아닙니다</b><br>이 값은 두 사람이 같은 자리를 피할 수 있는지, 그 가능성을 계산한 것입니다. 결말은 여전히 두 사람이 만들어 갑니다.</div></div>

              ${D.btns({ again: '↺ 다른 조합으로' })}
              <p class="disclaimer">재미와 참고를 위한 계산입니다.<br>낮은 숫자도, 높은 숫자도 당신의 사랑을 판정하지 않습니다.</p>
            </div>`);
          D.paintMeters(out);
          Sound.stamp();
          D.acts(out, p, {
            share: () => D.shareCard(`⚖️ 석 달 뒤의 두 장면\n\n같은 이유로 다시 무너질 가능성 ${r.breakP}%\n다른 방식으로 갈 가능성 ${r.stayP}%\n\n이번엔 꼭: ${r.s.promises[0]}\n\n— 마음의 새벽 · 단비랩`, '석 달 뒤의 두 장면', simCanvas(r)),
            save: () => D.saveCard(simCanvas(r), 'danbilab_reunion_sim.png')
          });
        }
      });
    }
  };

  function simCanvas(r) {
    return Promise.resolve(D.card({
      title: '석 달 뒤의 두 장면', chip: r.c.label + ' · ' + r.m.label,
      blocks: [
        { type: 'bars', title: '석 달 뒤', items: [{ label: '다시 무너질 가능성', pct: r.breakP, c1: '#c2245a', c2: '#ff5f93' }, { label: '다른 방식으로 갈 가능성', pct: r.stayP, c1: '#2f8f74', c2: '#7fe6c4' }] },
        { type: 'box', title: '약속을 지키지 않는다면', text: r.s.breakPath.join(' '), bg: 'rgba(255,95,147,.08)', border: 'rgba(255,95,147,.24)', maxLines: 4 },
        { type: 'box', title: '약속을 지킨다면', text: r.s.stablePath.join(' '), bg: 'rgba(127,230,196,.08)', border: 'rgba(127,230,196,.24)', maxLines: 4 },
        { type: 'list', title: '이번엔 꼭 짚고 갈 약속', items: [r.s.promises[0], r.s.promises[1], r.promise3] }
      ],
      footer: '숫자는 운명이 아닙니다 · 단비랩'
    }));
  }

  /* ============================================================
     F6 · p9 보내지 못할 편지
     ============================================================ */
  function getLetters() { return D.store.get(LETTER_KEY, []); }
  function setLetters(v) { return D.store.set(LETTER_KEY, v.slice(0, 30)); }

  function drawerHtml() {
    const list = getLetters();
    if (!list.length) return `<p style="margin:0;font-size:12px;color:var(--txt-dim);line-height:1.8">아직 간직한 편지가 없습니다.<br>마음에 남은 문장이 있다면, 조용히 담아 두어도 괜찮습니다.</p>`;
    return list.map((l, i) => `<div style="padding:12px 13px;border-radius:13px;background:#fcfaff;border:1px solid var(--line-soft);margin-bottom:8px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
        <span style="font-size:12px;color:var(--gold);letter-spacing:.08em">${l.at}</span>
        <button data-del="${i}" style="background:none;border:0;color:var(--txt-mute);font-size:12px;cursor:pointer;font-family:var(--sans)">비우기</button>
      </div>
      <p style="margin:0;font-family:var(--serif);font-size:12px;line-height:1.85;color:#3f3648;white-space:pre-wrap">${esc(l.text.length > 220 ? l.text.slice(0, 220) + '…' : l.text)}</p>
    </div>`).join('');
  }

  function openDrawer(panel) {
    openSheet(`
      <h3 style="font-family:var(--serif);margin:0 0 4px;font-size:16px;color:#1e1b26">마음 서랍</h3>
      <p style="margin:0 0 14px;font-size:12px;color:var(--txt-mute);line-height:1.7">이 기기 안에만 간직한 편지입니다. 언제든 비울 수 있습니다.</p>
      <div id="drawerList" style="max-height:52vh;overflow:auto">${drawerHtml()}</div>
      <div style="display:grid;gap:8px;margin-top:12px">
        <button class="btn ghost" id="drawerClose">닫기</button>
        <button class="btn ghost" id="drawerClear" style="font-size:12.5px;color:#c2245a">모두 비우기</button>
      </div>`);
    const bind = () => {
      $$('#drawerList [data-del]').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.del);
        const list = getLetters(); list.splice(i, 1); setLetters(list);
        $('#drawerList').innerHTML = drawerHtml(); bind();
        toast('편지를 비웠습니다');
      }));
    };
    bind();
    $('#drawerClose').onclick = closeSheet;
    let armed = false;
    $('#drawerClear').onclick = (e) => {
      if (!armed) { armed = true; e.target.textContent = '정말 모두 비울까요? 한 번 더'; return; }
      setLetters([]); $('#drawerList').innerHTML = drawerHtml();
      e.target.textContent = '모두 비웠습니다'; e.target.disabled = true;
      toast('마음 서랍을 비웠습니다');
    };
  }

  /* ---- 소각/비행 연출 ---- */
  function playLetGo(text, mode) {
    return new Promise(resolve => {
      const veil = document.createElement('div');
      veil.className = 'let-veil on';
      veil.innerHTML = `<canvas></canvas><div class="let-paper scroll">${esc(text)}</div>`;
      document.body.appendChild(veil);

      const paper = $('.let-paper', veil);
      const cv = $('canvas', veil);
      const x = cv.getContext('2d');
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = window.innerWidth, H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);

      const r = paper.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const parts = [];
      const N = reduceMotion ? 24 : 110;
      for (let i = 0; i < N; i++) {
        if (mode === 'burn') {
          parts.push({
            x: cx + (Math.random() - .5) * r.width * .92,
            y: cy + (Math.random() - .3) * r.height * .9,
            vx: (Math.random() - .5) * .55,
            vy: -.5 - Math.random() * 1.7,
            r: .8 + Math.random() * 2.6,
            life: 1,
            d: .004 + Math.random() * .006,
            col: Math.random() < .45 ? '255,196,120' : Math.random() < .6 ? '255,120,60' : '255,80,110'
          });
        } else {
          parts.push({
            x: cx + (Math.random() - .5) * r.width,
            y: cy + (Math.random() - .5) * r.height,
            vx: (Math.random() - .5) * .35,
            vy: -1.2 - Math.random() * 2.1,
            r: .8 + Math.random() * 2,
            life: 1, d: .004 + Math.random() * .005,
            col: Math.random() < .6 ? '196,150,236' : '236,120,160'
          });
        }
      }
      const smoke = [];
      if (mode === 'burn') {
        for (let i = 0; i < 26; i++) smoke.push({ x: cx + (Math.random() - .5) * r.width * .8, y: cy + (Math.random() - .2) * r.height * .5, r: 18 + Math.random() * 34, vy: -.25 - Math.random() * .5, a: .16 + Math.random() * .12 });
      }

      paper.classList.add(mode === 'burn' ? 'burn' : 'fly');
      const t0 = performance.now();
      const dur = reduceMotion ? 700 : 2600;

      function frame(t) {
        const p = (t - t0) / dur;
        x.clearRect(0, 0, W, H);
        if (mode === 'burn') {
          const glow = x.createRadialGradient(cx, cy + r.height * .3, 0, cx, cy + r.height * .3, r.width * 1.1);
          const ga = Math.max(0, .5 - p * .4);
          glow.addColorStop(0, `rgba(255,150,70,${ga})`);
          glow.addColorStop(1, 'rgba(255,120,60,0)');
          x.fillStyle = glow; x.fillRect(0, 0, W, H);
        } else {
          const sky = x.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .8);
          sky.addColorStop(0, 'rgba(120,110,190,.16)');
          sky.addColorStop(1, 'rgba(120,110,190,0)');
          x.fillStyle = sky; x.fillRect(0, 0, W, H);
        }
        x.globalCompositeOperation = 'source-over';
        parts.forEach(q => {
          q.x += q.vx; q.y += q.vy; q.vy *= .995; q.life -= q.d;
          if (q.life <= 0) return;
          x.globalAlpha = Math.max(0, q.life);
          x.fillStyle = `rgb(${q.col})`;
          x.beginPath(); x.arc(q.x, q.y, q.r, 0, Math.PI * 2); x.fill();
        });
        x.globalCompositeOperation = 'source-over';
        smoke.forEach(s => {
          s.y += s.vy; s.r += .5; s.a *= .995;
          x.globalAlpha = s.a;
          const g = x.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
          g.addColorStop(0, 'rgba(150,140,150,.8)');
          g.addColorStop(1, 'rgba(150,140,150,0)');
          x.fillStyle = g; x.beginPath(); x.arc(s.x, s.y, s.r, 0, Math.PI * 2); x.fill();
        });
        x.globalAlpha = 1;
        if (t - t0 < dur) requestAnimationFrame(frame);
        else {
          veil.style.transition = 'opacity .5s ease';
          veil.style.opacity = '0';
          setTimeout(() => { veil.remove(); resolve(); }, 500);
        }
      }
      requestAnimationFrame(frame);
    });
  }

  DW.F.letter = {
    build() {
      const p = D.mount('p9', '적은 글은 어디에도 전송되지 않습니다. 선택은 언제나 당신의 몫입니다.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <textarea class="let-box" id="letterText" placeholder="그 사람에게 전하고 싶었지만, 보내지 못한 말&#10;&#10;예: 그때 내가 서툴렀어. 네 마음을 몰라줘서 미안했어…" maxlength="3000"></textarea>
        <div class="let-count"><span id="letterCount">0</span>/3000자</div>
        <div class="let-actions">
          <button class="btn ghost" id="letterKeep">🌙 마음 서랍에 간직</button>
          <button class="btn" id="letterBurn" style="background:linear-gradient(140deg,#ffd0a8,#ff8f6b 45%,#e0417a)">🔥 밤하늘에 태워 보내기</button>
        </div>
        <p class="let-priv"><b>태워 보내면 즉시 사라져요.</b> 서버로 전송되지 않고, 이 브라우저의 메모리에서만 사라집니다.<br>간직하기를 고르면 이 기기 안에만 저장돼요.</p>
        <button class="btn ghost" id="letterDrawer" style="margin-top:10px;font-size:12.5px;padding:10px">🗂️ 간직한 편지 보기 (<span id="letterN">0</span>)</button>
      </div>`;

      const ta = $('#letterText', slot);
      const cnt = $('#letterCount', slot);
      const nEl = $('#letterN', slot);
      const syncN = () => { nEl.textContent = getLetters().length; };
      syncN();
      ta.addEventListener('input', () => { cnt.textContent = ta.value.length; });

      $('#letterDrawer', slot).onclick = () => openDrawer(p);

      $('#letterKeep', slot).onclick = () => {
        const text = ta.value.trim();
        if (text.length < 2) { toast('마음에 남은 문장을 먼저 적어 주세요'); ta.focus(); return; }
        const list = getLetters();
        list.unshift({ at: D.fmtDate(new Date()) + ' ' + String(new Date().getHours()).padStart(2, '0') + ':' + String(new Date().getMinutes()).padStart(2, '0'), text });
        const ok = setLetters(list);
        if (!ok) { toast('이 브라우저에 저장할 수 없습니다'); return; }
        ta.value = ''; cnt.textContent = '0'; syncN();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#a9763f">🗂️ 마음 서랍</div>
            <div class="occ-wrap"><div class="occ-moon">🌙</div><div class="dw-big" style="font-size:40px">${getLetters().length}통</div><div class="occ-cap">이 기기에 간직된 편지</div></div>
            <p class="block-quote" style="text-align:left">마음에 남은 문장을 여기 고이 담아 두었습니다.<br>보내지 않아도 이 마음은 사라지지 않습니다. 다만 조금은 가벼워질 수 있습니다.</p>
            <p class="dw-under">이 편지는 오직 이 기기 안에만 있습니다. 다른 곳으로 전송되지 않습니다.</p>
            <div class="btn-row" style="margin-top:14px">
              <button class="btn ghost" data-act="drawer">🗂️ 서랍 열기</button>
              <button class="btn ghost" data-act="burn2">🔥 태워 보내기</button>
            </div>
            ${D.btns({ again: '✍️ 새 편지 쓰기' })}
            <p class="disclaimer">마음을 간직하는 것도, 보내버리는 것도 모두 당신의 선택이에요.</p>
          </div>`);
        out.querySelector('[data-act="drawer"]').onclick = () => openDrawer(p);
        out.querySelector('[data-act="burn2"]').onclick = () => { D.resetPanel(p); $('#letterBurn', slot).click(); };
        D.acts(out, p, { again: () => { ta.value = ''; cnt.textContent = '0'; syncN(); D.resetPanel(p); } });
        Sound.tap();
      };

      $('#letterBurn', slot).onclick = async () => {
        const text = ta.value.trim();
        if (text.length < 2) { toast('태우고 싶은 마음을 먼저 적어 주세요'); ta.focus(); return; }
        ta.value = ''; cnt.textContent = '0';
        Sound.stamp();
        await playLetGo(text, 'burn');
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="occ-wrap"><div class="occ-moon">🌙</div></div>
            <p class="block-quote" style="text-align:left;font-size:14px">당신의 마음은 조금 가벼워졌습니다.<br>그 마음은 밤하늘이 대신 가져갔습니다.</p>
            <p class="dw-under">적은 글은 저장되지 않았습니다. 서버로도, 이 기기로도 남지 않았습니다.<br>괜찮습니다. 오늘 그 마음을 꺼내 놓은 것만으로도 충분히 애쓰셨습니다.</p>
            <div class="btn-row" style="margin-top:16px">
              <button class="btn ghost" data-act="again2">✍️ 한 번 더 쓰기</button>
              <button class="btn ghost" data-act="talis">🕯️ 오늘 밤의 문장</button>
            </div>
            <div class="btn-row">
              <button class="btn ghost" data-act="share2">🌙 이 밤 나누기</button>
              <button class="btn ghost" data-act="home2">🏠 다른 방</button>
            </div>
            <p class="disclaimer">편지의 내용은 어디에도 남지 않습니다.<br>당신의 밤을 응원합니다.</p>
          </div>`);
        out.querySelector('[data-act="again2"]').onclick = () => D.resetPanel(p);
        out.querySelector('[data-act="talis"]').onclick = () => switchTab(11);
        out.querySelector('[data-act="home2"]').onclick = () => (D.goAll ? D.goAll() : switchTab(0));
        out.querySelector('[data-act="share2"]').onclick = () => {
          copyText(`🌙 새벽 두 시, 보내지 못한 마음을 밤하늘에 보내고 왔습니다.\n\n“당신의 마음은 조금 가벼워졌습니다. 그 마음은 밤하늘이 대신 가져갔습니다.”\n\n${siteUrl()}`, '이 밤의 문장을 복사했습니다');
        };
        Sound.reveal();
      };
    }
  };

  /* ============================================================
     F7 · p10 말과 침묵의 온도
     ============================================================ */
  const REPLIES = [
    {
      id: 'busy', emoji: '⏳', quote: '"바쁘네요. 나중에 연락드릴게요."', tag: '예의 + 지친 하루', color: '#8a5c2c',
      mix: { '호기심': 25, '경계': 30, '여운': 30, '예의': 15 },
      read: ['거절이 아닙니다. 다만 지금은 이 대화를 감당할 힘이 없다는 뜻입니다.', '"나중에"는 대개 오지 않습니다. 그래서 이 문장은 희망이 아니라, 정중한 유예로 읽어야 합니다.', '이때 재촉하면 상대는 다음 문장을 더 짧게 씁니다. 기다리는 편이 훨씬 오래 기억됩니다.'],
      main: '네, 천천히 하십시오. 저도 잘 지내고 있습니다.',
      alts: ['알겠습니다. 편하실 때 연락 주십시오.', '바쁘신 것 압니다. 신경 쓰지 마십시오.'],
      dont: '"언제쯤 되십니까"라고 시간을 정해 달라고 하면, 그 문장은 약속이 아니라 족쇄가 됩니다.'
    },
    {
      id: 'fine', emoji: '🌤️', quote: '"잘 지내고 있어요. 그쪽은요?"', tag: '여지 + 안부', color: '#0f8f6b',
      mix: { '호기심': 35, '경계': 10, '여운': 40, '예의': 15 },
      read: ['답장이 왔다는 것 자체가 여지입니다. 완전히 닫힌 사람은 이렇게 묻지 않습니다.', '"그쪽은요"는 대화를 넘겨주는 말입니다. 상대도 이어지길 바라지만, 먼저 티는 내지 않는 것입니다.', '여기서 길게 쓰면 부담, 짧게 쓰면 여운이 남습니다. 지금은 후자가 낫습니다.'],
      main: '저도 잘 지냅니다. 잘 지내신다니 다행입니다.',
      alts: ['그렇다면 다행입니다. 요즘 어떻게 지내십니까.', '잘 지내시는 모습이 좋습니다. 저도 조금씩 나아지고 있습니다.'],
      dont: '"당신 없이 힘들었습니다"를 여기서 꺼내면, 애써 열린 문이 닫힙니다.'
    },
    {
      id: 'whatsup', emoji: '🪞', quote: '"무슨 일이세요?"', tag: '걱정 + 경계', color: '#6b4bb0',
      mix: { '호기심': 20, '경계': 45, '여운': 25, '예의': 10 },
      read: ['놀란 것입니다. 당신의 연락을 나쁘게 본 것이 아니라, 예상하지 못했을 뿐입니다.', '무슨 일인지 먼저 확인하려는 것은, 감정적인 대화를 피하고 싶어서입니다.', '볼일을 분명히 주면 안심하고 대화를 이어 갑니다.'],
      main: '별일은 아닙니다. 그냥 궁금했습니다. 볼일은 없습니다.',
      alts: ['급한 일은 아닙니다. 편하실 때 이야기하십시오.', '여쭐 것이 있어서. 바쁘시면 나중에 답하셔도 됩니다.'],
      dont: '여기서 "우리 이야기를 좀 하자"고 하면, 상대는 바로 경계합니다.'
    },
    {
      id: 'read', emoji: '🌙', quote: '읽음 표시만 남았습니다', tag: '회피 + 정리', color: '#c2245a',
      mix: { '호기심': 10, '경계': 30, '여운': 25, '예의': 35 },
      read: ['읽었다는 것은 알림을 보았다는 뜻입니다. 답을 고민하다 지웠을 가능성이 큽니다.', '답하지 않은 것이 곧 답은 아닙니다. 다만 지금 그 사람에게는 침묵이 가장 안전한 선택이었을 것입니다.', '이 상태에서 재촉하면 상대는 더 깊이 숨습니다. 기다림도 대화의 한 방식입니다.'],
      main: '지금은 보내지 마십시오. 최소 사흘, 가능하면 일주일 뒤에 아무 일 없던 것처럼.',
      alts: ['(일주일 뒤) 요즘 잘 지내십니까.', '(볼일이 있을 때) 전에 빌린 책, 다음 주에 돌려드리겠습니다.'],
      dont: '"읽었으면서 왜 답이 없습니까" — 이 문장만은 보내지 마십시오. 그 문장은 당신을 초라하게 만듭니다.'
    },
    {
      id: 'no', emoji: '🚪', quote: '"연락은 여기까지 하는 게 좋겠습니다."', tag: '분명한 경계', color: '#c2245a',
      mix: { '호기심': 5, '경계': 65, '여운': 10, '예의': 20 },
      read: ['감정의 문장이 아니라 경계의 문장입니다. 상대는 지금 자기 공간을 지키고 있습니다.', '정중하게 말한 것은 당신을 미워해서가 아닙니다. 다만 지금은 거리를 두는 것이 서로에게 낫다고 판단한 것입니다.', '여기서 더 밀면 좋았던 기억까지 방어의 대상이 됩니다.'],
      main: '알겠습니다. 연락하지 않겠습니다. 잘 지내십시오.',
      alts: ['(아무 답도 보내지 않기 — 가장 어른스러운 선택)', '불편하게 하려는 마음은 없었습니다. 조심하겠습니다.'],
      dont: '설득도, 해명도, 재차 연락도 모두 역효과입니다. 지금은 물러나는 것이 가장 강한 대답입니다.'
    },
    {
      id: 'time', emoji: '🕯️', quote: '"지금은 정리할 시간이 필요합니다."', tag: '여운 + 거리', color: '#6b4bb0',
      mix: { '호기심': 20, '경계': 30, '여운': 40, '예의': 10 },
      read: ['끝내자는 말이 아닙니다. 다만 지금은 자기 마음을 정리하지 못한 상태입니다.', '이 문장에는 아직 그리움이 섞여 있습니다. 그래서 더 조심해야 합니다. 그리움을 근거로 다가가면, 그마저도 부담이 됩니다.', '시간을 달라는 말은 시간으로만 답해야 합니다.'],
      main: '알겠습니다. 정리되실 때까지 기다리겠습니다. 서두르지 않으셔도 됩니다.',
      alts: ['그 마음 충분히 이해합니다. 연락은 하지 않겠습니다.', '언제든 편하실 때 말씀 주십시오. 저는 제 하루를 잘 보내고 있겠습니다.'],
      dont: '"얼마나 걸립니까"라고 기한을 묻는 순간, 그 시간은 상대에게 시험이 됩니다.'
    },
    {
      id: 'who', emoji: '📵', quote: '"누구세요?"', tag: '단호한 거리', color: '#837a8e',
      mix: { '호기심': 5, '경계': 70, '여운': 5, '예의': 20 },
      read: ['번호를 지웠다는 뜻입니다. 이것은 꽤 단호한 경계입니다.', '다만 이 말이 나오는 순간에도, 상대는 당신이 누구인지 알고 있을 가능성이 큽니다.', '지금은 어떤 말도 통하지 않습니다. 시간만이 답입니다.'],
      main: '아, 번호가 바뀐 줄 몰랐습니다. 실례했습니다.',
      alts: ['(아무 말도 보내지 않기 — 가장 안전한 선택)', '죄송합니다. 잘못 걸었습니다.'],
      dont: '다른 번호로 다시 연락하는 것은 최악입니다. 상대의 경계를 무시한 사람으로 기억됩니다.'
    }
  ];
  DW.F.reply = {
    build() {
      const p = D.mount('p10', '상대가 실제로 보낸 말에 가장 가까운 것을 골라 주십시오. 같은 말도 그날의 온도에 따라 다르게 읽힙니다.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <div class="rb-grid">
          ${REPLIES.map(r => `<button class="rb" type="button" data-reply="${r.id}"><em>${r.emoji}</em><span>${r.quote}</span></button>`).join('')}
        </div>
        <p class="sig-note">상대가 실제로 보낸 답장에 가장 가까운 것을 골라 주십시오</p>
      </div>`;
      $$('[data-reply]', slot).forEach(b => b.addEventListener('click', () => {
        const r = REPLIES.find(x => x.id === b.dataset.reply);
        $$('[data-reply]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); Sound.tap();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="reply-bubble" style="text-align:left;font-size:14px">${r.quote}<small>상대가 보낸 말</small></div>
            <div class="dw-tagrow" style="margin-top:2px"><span class="dw-tag" style="color:${r.color};border-color:${r.color}44">${r.tag}</span></div>

            <div class="read-block" style="margin-top:14px">
              <h3><i>🪞</i>이 말의 온도</h3>
              <div class="ems">
                ${Object.entries(r.mix).map(([k, v], i) => `<div class="row ${i === 1 ? 'gold' : i === 2 ? 'lilac' : ''}"><span>${k}</span><span class="t"><i data-fill="${v}"></i></span><span class="v">${v}%</span></div>`).join('')}
              </div>
              <ul style="margin-top:12px">${r.read.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>

            <div class="read-block">
              <h3><i>🌿</i>지금 가장 어른스러운 다음 한마디</h3>
              <p class="block-quote" style="margin:0">“${r.main}”</p>
              <p style="margin:10px 0 6px;font-size:12px;letter-spacing:.12em;color:var(--txt-mute);font-weight:700">다른 선택지</p>
              <ul>${r.alts.map(t => `<li>${t}</li>`).join('')}</ul>
              <button class="btn ghost" data-copy-main style="margin-top:10px;font-size:12.5px;padding:10px">📋 이 문장 복사</button>
            </div>

            <div class="warn" style="background:#fdeaf1;border-color:rgba(194,36,90,.22);color:#8c2a52"><span>🚫</span><div><b>이것만은 하지 마십시오</b><br>${r.dont}</div></div>

            <div class="gold-time" style="text-align:left">
              <div class="ico">🌙</div>
              <div><h4>한 가지만 기억하십시오</h4><p>답장의 온도는 상대의 마음이 아니라, 그날의 컨디션일 때도 많습니다. 한 문장으로 모든 것을 판단하지 않아도 됩니다.</p></div>
            </div>

            ${D.btns({ again: '↺ 다른 답장 읽기' })}
            <p class="disclaimer">답장 읽기는 참고를 위한 해석입니다.<br>진짜 마음은 마주 앉아야 알 수 있습니다.</p>
          </div>`);
        D.paintMeters(out);
        Sound.reveal();
        out.querySelector('[data-copy-main]').onclick = () => copyText(r.main, '문장을 복사했습니다');
        D.acts(out, p, {
          share: () => D.shareCard(`💬 말과 침묵의 온도\n\n${r.quote}\n→ ${r.tag}\n\n다음 한마디: "${r.main}"\n\n— 마음의 새벽 · 단비랩`, '말과 침묵의 온도', replyCanvas(r)),
          save: () => D.saveCard(replyCanvas(r), 'danbilab_reply_temperature.png')
        });
      }));
    }
  };

  function replyCanvas(r) {
    return Promise.resolve(D.card({
      title: '말과 침묵의 온도', chip: r.tag, chipColor: r.color,
      blocks: [
        { type: 'quote', title: '상대가 보낸 말', text: r.quote.replace(/"/g, ''), size: 25, bg: 'rgba(183,155,255,.12)', border: 'rgba(183,155,255,.3)', maxLines: 3 },
        { type: 'bars', title: '이 말의 온도', items: Object.entries(r.mix).map(([k, v], i) => ({ label: k, pct: v, c1: i === 1 ? '#b98f5c' : '#6b4fae', c2: i === 1 ? '#a9763f' : '#b79bff' })) },
        { type: 'list', title: '이렇게 읽힙니다', items: r.read.slice(0, 2) },
        { type: 'quote', title: '지금 가장 어른스러운 한마디', text: r.main, size: 25, maxLines: 3 },
        { type: 'box', title: '하지 말 것', text: r.dont, bg: 'rgba(255,95,147,.08)', border: 'rgba(255,95,147,.24)', maxLines: 3 }
      ],
      footer: '답장은 그날의 컨디션일 때도 있습니다 · 단비랩'
    }));
  }

  /* ============================================================
     F8 · p11 오늘 밤의 문장
     ============================================================ */
  const TALIS = [
    {
      id: 'wait', emoji: '🌙', name: '오늘은 보내지 않는 밤', sub: '손이 먼저 움직이려는 밤에',
      phrase: '하루만\n더디게', line: '보내지 않은 말은 사라지지 않습니다. 다만 하루가 지나면, 그 말을 보내고 싶은 마음은 조금 작아져 있습니다. 사랑은 하루를 견디는 일로도 남습니다.',
      effect: ['보내지 않은 말은 사라지지 않습니다', '하루가 지나면 마음의 온도가 달라집니다', '오늘은 그 사람보다 당신의 밤이 먼저입니다'],
      color: '#8a5c2c', c1: '233,198,154', icon: 'moon'
    },
    {
      id: 'quiet', emoji: '📵', name: '그 사람의 소식을 멀리 두는 밤', sub: '화면을 들여다보게 될 때',
      phrase: '오늘은\n나를', line: '그 사람의 소식은 오늘도 그 자리에 있을 것입니다. 흔들리는 것은 그 사람이 아니라 당신의 마음입니다. 오늘 하루만, 그 화면 대신 당신의 창을 보십시오.',
      effect: ['소식은 도망가지 않습니다', '확인할수록 불안만 커집니다', '오늘 하루, 내 쪽을 먼저 봅니다'],
      color: '#c2245a', c1: '255,120,160', icon: 'eye'
    },
    {
      id: 'self', emoji: '🕯️', name: '나를 먼저 편드는 밤', sub: '내가 작게 느껴질 때',
      phrase: '나는\n아까운 사람', line: '당신은 누군가의 선택을 기다리는 사람이 아닙니다. 사랑받을 자격은 누군가의 결정이 아니라, 당신이 태어난 순간부터 있었습니다.',
      effect: ['당신의 값은 누가 정하지 않습니다', '기다린 시간만큼 당신도 아깝습니다', '오늘은 나를 먼저 편들어 주십시오'],
      color: '#6b4bb0', c1: '183,155,255', icon: 'crown'
    },
    {
      id: 'words', emoji: '✉️', name: '한 문장만 남기는 밤', sub: '말을 걸고 싶을 때',
      phrase: '짧게\n한 문장', line: '긴 문장은 마음을 무겁게 합니다. 짧고 담백한 한 문장이 오히려 오래 남습니다. 답이 없어도, 당신이 그 문장을 쓴 사람이라는 사실은 남습니다.',
      effect: ['짧을수록 상대가 편합니다', '볼일 하나면 충분합니다', '답이 없어도 당신의 잘못이 아닙니다'],
      color: '#0f8f6b', c1: '127,230,196', icon: 'letter'
    }
  ];

  function todayTalis() {
    const h = new Date().getHours();
    const i = h < 6 ? 0 : h < 12 ? 2 : h < 18 ? 3 : 1;
    return TALIS[i];
  }

  function talisIcon(x, kind, cx, cy, s, color, paper) {
    x.save();
    x.translate(cx, cy);
    x.strokeStyle = color; x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round';
    x.fillStyle = 'rgba(255,255,255,.04)';
    if (kind === 'moon') {
      x.beginPath(); x.arc(0, 0, s * .55, 0, Math.PI * 2); x.stroke();
      x.fillStyle = paper || '#fdf9f1';
      x.beginPath(); x.arc(s * .22, -s * .12, s * .48, 0, Math.PI * 2); x.fill();
      x.strokeStyle = color; x.globalAlpha = .35;
      x.beginPath(); x.arc(0, 0, s * .78, 0, Math.PI * 2); x.stroke();
    } else if (kind === 'eye') {
      x.beginPath(); x.moveTo(-s * .7, 0); x.quadraticCurveTo(0, -s * .62, s * .7, 0); x.quadraticCurveTo(0, s * .62, -s * .7, 0); x.stroke();
      x.beginPath(); x.arc(0, 0, s * .18, 0, Math.PI * 2); x.fillStyle = color; x.fill();
      x.beginPath(); x.moveTo(-s * .62, s * .5); x.lineTo(s * .62, -s * .5); x.stroke();
    } else if (kind === 'crown') {
      x.beginPath(); x.moveTo(-s * .62, s * .3); x.lineTo(-s * .62, -s * .34); x.lineTo(-s * .22, s * .02); x.lineTo(0, -s * .48); x.lineTo(s * .22, s * .02); x.lineTo(s * .62, -s * .34); x.lineTo(s * .62, s * .3); x.closePath(); x.stroke();
      x.beginPath(); x.moveTo(-s * .62, s * .48); x.lineTo(s * .62, s * .48); x.stroke();
    } else {
      x.beginPath(); x.rect(-s * .66, -s * .42, s * 1.32, s * .9); x.stroke();
      x.beginPath(); x.moveTo(-s * .66, -s * .42); x.lineTo(0, s * .1); x.lineTo(s * .66, -s * .42); x.stroke();
      x.beginPath(); x.moveTo(0, s * .1); x.lineTo(0, s * .48); x.stroke();
    }
    x.restore();
  }

  function talisCanvas(t) {
    const W = 1080, H = 1350, c = newCanvas(W, H), x = c.getContext('2d');
    const g = x.createRadialGradient(W / 2, H * .32, 0, W / 2, H * .5, H * .85);
    g.addColorStop(0, `rgba(${t.c1},.30)`); g.addColorStop(.6, '#fdf9f1'); g.addColorStop(1, '#f5ead8');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(169,118,63,.5)'; x.lineWidth = 2;
    roundRect(x, 58, 58, W - 116, H - 116, 26); x.stroke();
    x.strokeStyle = 'rgba(169,118,63,.24)'; x.lineWidth = 1;
    roundRect(x, 72, 72, W - 144, H - 144, 20); x.stroke();

    x.textAlign = 'center';
    x.fillStyle = 'rgba(140,95,50,.9)'; x.font = `600 22px ${SANS}`;
    x.fillText('마 음 의  새 벽', W / 2, 142);
    x.fillStyle = 'rgba(140,120,95,.7)'; x.font = `400 17px ${SANS}`;
    x.fillText('DANBI LAB · 마음의 새벽', W / 2, 172);

    x.strokeStyle = `rgba(${t.c1},.55)`; x.lineWidth = 3;
    x.beginPath(); x.arc(W / 2, 300, 78, 0, Math.PI * 2); x.stroke();
    talisIcon(x, t.icon, W / 2, 300, 96, 'rgba(110,74,44,.9)', '#fdf9f1');

    // 세로 문구 — 글자 수에 맞춰 430~980 사이에 가운데 정렬
    const lines = t.phrase.split('\n');
    const chars = lines.reduce((n, l) => n + Array.from(l).filter(c => c !== ' ').length, 0);
    const gap = 22;
    const step = Math.min(70, Math.floor((470 - (lines.length - 1) * gap) / Math.max(1, chars)));
    const blockH = chars * step + (lines.length - 1) * gap;
    let yy = 470 + (470 - blockH) / 2 + step * .8;
    x.fillStyle = '#2b2019'; x.font = `700 ${Math.min(58, Math.floor(step * .86))}px ${SERIF}`;
    lines.forEach(line => {
      Array.from(line).forEach(ch => {
        if (ch === ' ') { yy += step * .3; return; }
        x.fillText(ch, W / 2, yy);
        yy += step;
      });
      yy += gap;
    });

    // 붉은 낙관
    x.fillStyle = 'rgba(190,40,70,.92)';
    roundRect(x, W - 205, 470, 78, 78, 12); x.fill();
    x.strokeStyle = 'rgba(255,220,220,.5)'; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = '#ffe9e9'; x.font = `700 30px ${SERIF}`;
    x.fillText('단', W - 166, 510); x.fillText('비', W - 166, 542);

    x.fillStyle = '#3a2a20'; x.font = `700 34px ${SERIF}`;
    x.fillText(t.name, W / 2, 1044);
    x.fillStyle = 'rgba(90,72,55,.78)'; x.font = `400 22px ${SANS}`;
    x.fillText(t.sub, W / 2, 1082);

    x.strokeStyle = 'rgba(169,118,63,.3)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(W / 2 - 120, 1116); x.lineTo(W / 2 + 120, 1116); x.stroke();

    x.fillStyle = 'rgba(74,58,44,.92)'; x.font = `400 22px ${SANS}`;
    const effect = t.effect.join('   ·   ');
    wrapText(x, effect, W / 2, 1168, W - 260, 34, { font: `400 22px ${SANS}`, color: 'rgba(74,58,44,.92)', align: 'center', maxLines: 2 });

    x.fillStyle = 'rgba(140,120,95,.7)'; x.font = `400 18px ${SANS}`;
    x.fillText(D.fmtDate(new Date()) + '  ·  오늘의 처방', W / 2, 1256);
    return c;
  }

  DW.F.talis = {
    build() {
      const p = D.mount('p11', '오늘 밤 마음에 필요한 한 문장을 골라 <b>이미지로 저장</b>해 두십시오. 잠들기 전에 한 번 읽으면 충분합니다.');
      const slot = $('.dw-form-card', p);
      const auto = todayTalis();
      slot.innerHTML = `<div class="card">
        <div style="display:flex;align-items:center;gap:7px;margin:0 0 12px">
          <span class="dw-chip" style="margin:0;color:#a9763f">오늘의 추천</span>
          <span style="font-size:12px;color:var(--txt-mute)">${auto.emoji} ${auto.name}</span>
        </div>
        <div class="talis-grid">
          ${TALIS.map(t => `<button class="talis ${t.id === auto.id ? 'sel' : ''}" type="button" data-talis="${t.id}">
            <span class="te">${t.emoji}</span><b>${t.name}</b><small>${t.sub}</small>
          </button>`).join('')}
        </div>
        <p class="sig-note">문장을 누르면 오늘 밤의 글이 열립니다</p>
      </div>`;

      $$('[data-talis]', slot).forEach(b => b.addEventListener('click', () => {
        const t = TALIS.find(x => x.id === b.dataset.talis);
        $$('[data-talis]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); Sound.flip();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="talis-grid" style="grid-template-columns:1fr;margin:0">
              <div class="talis sel plain" style="cursor:default">
                <span class="te">${t.emoji}</span>
                <b style="font-size:13px">${t.name}</b>
                <small style="font-size:12px">${t.sub}</small>
              </div>
            </div>
            <p class="block-quote" style="text-align:left;margin:14px 0 0">${t.line}</p>
            <div class="read-block">
              <h3><i>🌿</i>이 문장 곁에 두기</h3>
              <ul>${t.effect.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
            <p class="dw-under">한 문장이 마음을 바꾸지는 않습니다.<br>다만 오늘 밤, 이 한 줄을 떠올리는 것만으로도 충분합니다.</p>
            ${D.btns({ share: '📤 문장 공유', save: '🖼️ 이미지 저장', again: '↺ 다른 문장' })}
            <p class="disclaimer">이미지는 저장해 두었다가, 마음이 흔들리는 밤에 꺼내 보십시오.<br>단비랩의 조용한 응원입니다.</p>
          </div>`);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`🕯️ 오늘 밤의 문장: ${t.name}\n\n“${t.line}”\n\n${t.effect[0]}\n\n— 마음의 새벽 · 단비랩`, '오늘 밤의 문장', Promise.resolve(talisCanvas(t))),
          save: () => D.saveCard(Promise.resolve(talisCanvas(t)), `danbilab_night_words_${t.id}.png`)
        });
      }));
    }
  };
})();
