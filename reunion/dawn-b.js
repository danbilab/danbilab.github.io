/* ============================================================
   마음의 새벽 · 새벽 2시 재회 연구소 — 확장 B
   재회 시뮬레이터 · 보내지 못할 편지 · 답장 번역기 · 부적
   ============================================================ */
(function () {
  'use strict';
  const DW = window.DW = window.DW || {};
  const D = DW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const LETTER_KEY = 'danbi.reunion.letters.v1';

  /* ============================================================
     F5 · p8 재회 시뮬레이터
     ============================================================ */
  const CAUSES = [
    { v: 'fight', label: '잦은 싸움', sub: '말투·서운함', base: 58 },
    { v: 'silent', label: '잠수·연락두절', sub: '말없이 끝남', base: 66 },
    { v: 'bored', label: '권태·무기력', sub: '설렘이 식어', base: 54 },
    { v: 'trust', label: '신뢰·거짓말', sub: '믿음이 깨짐', base: 72 },
    { v: 'timing', label: '상황·거리·일', sub: '현실이 버거워', base: 61 },
    { v: 'family', label: '집안·주변 반대', sub: '우리 밖의 문제', base: 74 }
  ];
  const MISSING = [
    { v: 'talk', label: '갈등이 생겼을 때 대화', adj: -18 },
    { v: 'time', label: '함께 보내는 시간', adj: -12 },
    { v: 'express', label: '고맙고 사랑한다는 표현', adj: -10 },
    { v: 'trust', label: '서로 확인하는 투명함', adj: -14 },
    { v: 'boundary', label: '가족·친구 사이의 경계', adj: -8 }
  ];
  const COMBO = {
    'trust|trust': -6, 'silent|talk': -5, 'bored|time': -8, 'family|boundary': -9, 'timing|time': -6, 'fight|talk': -4
  };
  const SIM = {
    fight: {
      breakPath: ['1개월: 익숙함이 돌아오지만, 같은 말투에 또 서운함이 쌓여요.', '3개월: 사과는 늘어도 같은 자리에서 또 멈춰요.'],
      stablePath: ['1개월: "화날 때 10분 멈추기"가 몸에 붙기 시작해요.', '3개월: 싸움의 횟수보다, 화해의 속도가 빨라져요.'],
      promises: ['서운함은 그날 안에, 비난 없이 말로 꺼내기', '목소리가 올라가면 10분은 서로 떨어져 있기'],
      flip: '다투는 방식만 바꾸면, 같은 사람과도 다른 관계가 돼요.'
    },
    silent: {
      breakPath: ['1개월: 사라지는 습관이 또 반복될까 봐 서로 눈치를 봐요.', '3개월: 연락이 끊길 때마다 불안이 커져, 결국 또 조용해져요.'],
      stablePath: ['1개월: "힘들면 한 줄이라도 남긴다"는 약속이 안심을 만들어요.', '3개월: 사라지지 않는다는 확신이 생기면, 마음이 훨씬 편해져요.'],
      promises: ['연락이 어려울 때도 "지금은 힘들다"는 한 줄은 남기기', '사라지기 전에 이유를 먼저 말하는 습관'],
      flip: '잠수는 사랑이 없어서가 아니라, 말하는 법을 몰라서 생겨요.'
    },
    bored: {
      breakPath: ['1개월: 다시 만나도 금방 익숙해져서, 설렘이 또 사라져요.', '3개월: "이게 사랑인가" 하는 의문이 다시 고개를 들어요.'],
      stablePath: ['1개월: 작은 새로운 것들이 관계에 공기를 넣어 줘요.', '3개월: 설렘보다 편안함이 더 오래간다는 걸 알게 돼요.'],
      promises: ['한 달에 한 번은 둘 다 처음 해보는 걸 함께 하기', '각자의 시간을 서로의 시간만큼 존중하기'],
      flip: '권태는 끝이 아니라, 관계가 다음 단계로 가라는 신호였어요.'
    },
    trust: {
      breakPath: ['1개월: 확인하고 싶은 마음이 커져, 작은 일에도 불안해져요.', '3개월: 결국 같은 의심이 다시 둘을 갈라놓아요.'],
      stablePath: ['1개월: 투명함이 쌓이면, 불안이 조금씩 줄어요.', '3개월: 믿음은 감정이 아니라 반복된 행동으로 만들어져요.'],
      promises: ['휴대폰을 보는 대신, 궁금한 것을 바로 묻기', '약속이 어긋나면 변명보다 사실부터 말하기'],
      flip: '신뢰는 한 번에 무너지지만, 한 번에 다시 세울 수도 있어요.'
    },
    timing: {
      breakPath: ['1개월: 바쁨이 다시 시작되면, 또 서로를 뒤로 미뤄요.', '3개월: "이 시기에 만나면 안 됐나" 하는 말이 다시 나와요.'],
      stablePath: ['1개월: 짧아도 확실한 만남이 관계를 지탱해요.', '3개월: 바쁜 시기를 함께 건너는 법을 배워요.'],
      promises: ['바쁜 시기를 서로의 탓으로 돌리지 않기', '다음 만남의 날짜를 미리 정해 두기'],
      flip: '상황은 변해도, 함께 건너는 방식은 지금 정할 수 있어요.'
    },
    family: {
      breakPath: ['1개월: 주변의 말이 다시 둘 사이에 들어와요.', '3개월: 결국 같은 문제로 또 서로가 지쳐요.'],
      stablePath: ['1개월: 두 사람이 한 편이 되면, 밖의 소리가 작아져요.', '3개월: 주변보다 우리를 먼저 세우는 힘이 생겨요.'],
      promises: ['주변과의 경계를 두 사람이 함께 정하기', '집안 문제로 싸울 때 편을 가르지 않기'],
      flip: '두 사람이 같은 편이 되는 순간, 문제는 절반이 돼요.'
    }
  };
  const MISSING_PROMISE = {
    talk: '갈등이 생기면 48시간 안에 얼굴 보고 이야기하기',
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
      const p = D.mount('p8', '두 가지만 고르면 3개월 뒤의 두 장면을 그려드려요. 확률은 운명이 아니에요.');
      const state = { cause: null, missing: null };
      D.form(p, {
        state,
        qs: [
          { id: 'cause', title: '헤어진 가장 큰 원인', sub: '둘 중 더 컸던 쪽', options: CAUSES },
          { id: 'missing', title: '그때 우리에게 가장 없었던 것', sub: '지금 돌아본다면', options: MISSING }
        ],
        go: '3개월 뒤 시뮬레이션',
        hint: '2개만 고르면 시뮬레이션이 시작돼요',
        hintFn: (n) => n < 2 ? `${n}/2 · ${2 - n}개만 더` : '준비됐어요. 이 기기에서만 계산돼요 🔒',
        onGo: () => {
          const r = simCompute(state);
          const out = D.show(p, `
            <div class="card result-card dw-res">
              <div class="dw-chip" style="color:#e9c69a">⚖️ 3개월 뒤 시뮬레이션</div>
              <p class="dw-under" style="margin-bottom:12px">「${r.c.label}」 + 「${r.m.label}」 조합이에요.</p>
              <div class="split">
                <div class="a" style="width:${r.breakP}%"><b>${r.breakP}%</b><span>같은 이유로 또 깨짐</span></div>
                <div class="b" style="width:${r.stayP}%"><b>${r.stayP}%</b><span>안정적인 연애로</span></div>
              </div>
              <p class="dw-under">${r.breakP >= 60 ? '지금 그대로 다시 만나면, 같은 자리로 돌아올 가능성이 커요. 나쁜 사람이라서가 아니라, <b style="color:#fff">방식이 그대로</b>이기 때문이에요.' : r.breakP >= 40 ? '반반이에요. 어느 쪽으로도 갈 수 있는, 솔직히 가장 현실적인 숫자예요.' : '가능성이 낮은 편이에요. 다만 확률이 낮다고 마음이 가벼워지는 건 아니죠.'}</p>

              <div class="read-block" style="text-align:left">
                <h3><i>🎬</i>3개월 뒤의 두 장면</h3>
                <p style="margin:0 0 6px;font-size:10px;letter-spacing:.1em;color:#ff9db2;font-weight:700">약속을 지키지 않으면</p>
                <ul>${r.s.breakPath.map(t => `<li>${t}</li>`).join('')}</ul>
                <p style="margin:14px 0 6px;font-size:10px;letter-spacing:.1em;color:#9df5cf;font-weight:700">약속을 지킨다면</p>
                <ul>${r.s.stablePath.map(t => `<li>${t}</li>`).join('')}</ul>
              </div>

              <div class="read-block">
                <h3><i>🤝</i>이번엔 반드시 짚고 넘어갈 약속 3가지</h3>
                <ul>
                  <li>${r.s.promises[0]}</li>
                  <li>${r.s.promises[1]}</li>
                  <li>${r.promise3}</li>
                </ul>
              </div>

              <div class="gold-time" style="text-align:left">
                <div class="ico">🔑</div>
                <div><h4>확률을 뒤집는 한 가지</h4><p>${r.s.flip}</p></div>
              </div>

              <div class="warn"><span>🌿</span><div><b>확률은 운명이 아니에요</b><br>이 숫자는 두 사람이 같은 자리를 피할 수 있는지, 그 가능성을 계산한 거예요. 결말은 여전히 당신이 만들어요.</div></div>

              ${D.btns({ again: '↺ 다른 조합으로' })}
              <p class="disclaimer">재미로 보는 시뮬레이션이에요.<br>낮은 숫자도, 높은 숫자도 당신의 사랑을 판정하지 않아요.</p>
            </div>`);
          D.paintMeters(out);
          Sound.stamp();
          D.acts(out, p, {
            share: () => D.shareCard(`⚖️ 3개월 뒤 시뮬레이션\n\n같은 이유로 또 깨질 확률 ${r.breakP}%\n안정적인 연애로 갈 확률 ${r.stayP}%\n\n🤝 이번엔 꼭: ${r.s.promises[0]}\n\n— 마음의 새벽 · 단비랩`, '재회 시뮬레이션', simCanvas(r)),
            save: () => D.saveCard(simCanvas(r), 'danbilab_reunion_sim.png')
          });
        }
      });
    }
  };

  function simCanvas(r) {
    return Promise.resolve(D.card({
      title: '재회 시뮬레이션', chip: r.c.label + ' · ' + r.m.label,
      blocks: [
        { type: 'bars', title: '3개월 뒤', items: [{ label: '또 깨질 확률', pct: r.breakP, c1: '#c2245a', c2: '#ff5f93' }, { label: '안정으로 갈 확률', pct: r.stayP, c1: '#2f8f74', c2: '#7fe6c4' }] },
        { type: 'box', title: '약속을 지키지 않으면', text: r.s.breakPath.join(' '), h: 200, bg: 'rgba(255,95,147,.08)', border: 'rgba(255,95,147,.24)', maxLines: 4 },
        { type: 'box', title: '약속을 지킨다면', text: r.s.stablePath.join(' '), h: 200, bg: 'rgba(127,230,196,.08)', border: 'rgba(127,230,196,.24)', maxLines: 4 },
        { type: 'list', title: '이번엔 꼭 짚고 갈 약속', items: [r.s.promises[0], r.s.promises[1], r.promise3] }
      ],
      footer: '확률은 운명이 아니에요 · 단비랩'
    }));
  }

  /* ============================================================
     F6 · p9 보내지 못할 편지
     ============================================================ */
  function getLetters() { return D.store.get(LETTER_KEY, []); }
  function setLetters(v) { return D.store.set(LETTER_KEY, v.slice(0, 30)); }

  function drawerHtml() {
    const list = getLetters();
    if (!list.length) return `<p style="margin:0;font-size:12px;color:var(--txt-dim);line-height:1.8">아직 간직한 편지가 없어요.<br>마음에 남은 문장이 있다면, 조용히 담아두어도 괜찮아요.</p>`;
    return list.map((l, i) => `<div style="padding:12px 13px;border-radius:13px;background:rgba(255,255,255,.04);border:1px solid var(--line-soft);margin-bottom:8px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
        <span style="font-size:9.5px;color:var(--gold);letter-spacing:.08em">${l.at}</span>
        <button data-del="${i}" style="background:none;border:0;color:var(--txt-mute);font-size:10px;cursor:pointer;font-family:var(--sans)">비우기</button>
      </div>
      <p style="margin:0;font-family:var(--serif);font-size:12px;line-height:1.85;color:#eee5ef;white-space:pre-wrap">${esc(l.text.length > 220 ? l.text.slice(0, 220) + '…' : l.text)}</p>
    </div>`).join('');
  }

  function openDrawer(panel) {
    openSheet(`
      <h3 style="font-family:var(--serif);margin:0 0 4px;font-size:16px;color:#fff">마음 서랍</h3>
      <p style="margin:0 0 14px;font-size:10.5px;color:var(--txt-mute);line-height:1.7">이 기기 안에만 간직한 편지예요. 언제든 비울 수 있어요.</p>
      <div id="drawerList" style="max-height:52vh;overflow:auto">${drawerHtml()}</div>
      <div style="display:grid;gap:8px;margin-top:12px">
        <button class="btn ghost" id="drawerClose">닫기</button>
        <button class="btn ghost" id="drawerClear" style="font-size:11px;color:#ffb3c9">모두 비우기</button>
      </div>`);
    const bind = () => {
      $$('#drawerList [data-del]').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.del);
        const list = getLetters(); list.splice(i, 1); setLetters(list);
        $('#drawerList').innerHTML = drawerHtml(); bind();
        toast('편지를 비웠어요');
      }));
    };
    bind();
    $('#drawerClose').onclick = closeSheet;
    let armed = false;
    $('#drawerClear').onclick = (e) => {
      if (!armed) { armed = true; e.target.textContent = '정말 모두 비울까요? 한 번 더'; return; }
      setLetters([]); $('#drawerList').innerHTML = drawerHtml();
      e.target.textContent = '모두 비웠어요'; e.target.disabled = true;
      toast('마음 서랍을 비웠어요');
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
            col: Math.random() < .6 ? '255,235,200' : '220,200,255'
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
        x.globalCompositeOperation = 'lighter';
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
      const p = D.mount('p9', '적은 글은 어디에도 전송되지 않아요. 선택은 언제나 당신의 몫이에요.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <textarea class="let-box" id="letterText" placeholder="그 사람에게 전하고 싶었지만, 보내지 못한 말&#10;&#10;예: 그때 내가 서툴렀어. 네 마음을 몰라줘서 미안했어…" maxlength="3000"></textarea>
        <div class="let-count"><span id="letterCount">0</span>/3000자</div>
        <div class="let-actions">
          <button class="btn ghost" id="letterKeep">🌙 마음 서랍에 간직</button>
          <button class="btn" id="letterBurn" style="background:linear-gradient(140deg,#ffd0a8,#ff8f6b 45%,#e0417a)">🔥 밤하늘에 태워 보내기</button>
        </div>
        <p class="let-priv"><b>태워 보내면 즉시 사라져요.</b> 서버로 전송되지 않고, 이 브라우저의 메모리에서만 사라집니다.<br>간직하기를 고르면 이 기기 안에만 저장돼요.</p>
        <button class="btn ghost" id="letterDrawer" style="margin-top:10px;font-size:11.5px;padding:10px">🗂️ 간직한 편지 보기 (<span id="letterN">0</span>)</button>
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
        if (!ok) { toast('이 브라우저에 저장할 수 없어요'); return; }
        ta.value = ''; cnt.textContent = '0'; syncN();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#e9c69a">🗂️ 마음 서랍</div>
            <div class="occ-wrap"><div class="occ-moon">🌙</div><div class="dw-big" style="font-size:40px">${getLetters().length}통</div><div class="occ-cap">이 기기에 간직된 편지</div></div>
            <p class="block-quote" style="text-align:left">마음에 남은 문장을 여기 잘 담아두었어요.<br>보내지 않아도, 이 마음은 사라지지 않아요. 다만 조금 가벼워질 수는 있어요.</p>
            <p class="dw-under">이 편지는 오직 이 기기 안에만 있어요. 다른 곳으로 전송되지 않아요.</p>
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
            <p class="block-quote" style="text-align:left;font-size:14px">당신의 마음은 조금 가벼워졌어요.<br>그 마음은 밤하늘이 대신 가져갔습니다.</p>
            <p class="dw-under">적은 글은 저장되지 않았어요. 서버로도, 이 기기로도 남지 않았어요.<br>괜찮아요. 오늘 그 마음을 꺼내놓은 것만으로도 충분히 애썼어요.</p>
            <div class="btn-row" style="margin-top:16px">
              <button class="btn ghost" data-act="again2">✍️ 한 번 더 쓰기</button>
              <button class="btn ghost" data-act="talis">🧧 오늘의 부적</button>
            </div>
            <div class="btn-row">
              <button class="btn ghost" data-act="share2">🌙 이 밤 나누기</button>
              <button class="btn ghost" data-act="home2">🏠 다른 방</button>
            </div>
            <p class="disclaimer">편지의 내용은 어디에도 남지 않아요.<br>당신의 밤을 응원해요.</p>
          </div>`);
        out.querySelector('[data-act="again2"]').onclick = () => D.resetPanel(p);
        out.querySelector('[data-act="talis"]').onclick = () => switchTab(11);
        out.querySelector('[data-act="home2"]').onclick = () => switchTab(0);
        out.querySelector('[data-act="share2"]').onclick = () => {
          copyText(`🌙 새벽 두 시, 보내지 못한 마음을 밤하늘에 보내고 왔어요.\n\n“당신의 마음은 조금 가벼워졌어요. 그 마음은 밤하늘이 대신 가져갔습니다.”\n\n${siteUrl()}`, '이 밤의 문장을 복사했어요 🌙');
        };
        Sound.reveal();
      };
    }
  };

  /* ============================================================
     F7 · p10 답장 번역기
     ============================================================ */
  const REPLIES = [
    {
      id: 'why', emoji: '😅', quote: '"갑자기 왜? ㅋㅋ"', tag: '단순 호기심 + 살짝 경계', color: '#ffd479',
      mix: { '호기심': 55, '경계': 25, '미련': 15, '자존심': 5 },
      read: ['"왜"가 먼저 나온 건, 반가움보다 놀람이 앞섰다는 뜻이에요.', 'ㅋㅋ는 분위기를 가볍게 만들려는 방어예요. 진짜 이유를 묻고 싶지만, 들키기 싫은 거죠.', '지금은 호기심이 열린 상태예요. 여기서 길게 쓰면 문이 닫혀요.'],
      main: '그냥 문득 생각나서. 별일 아니야 :)',
      alts: ['요즘 어떻게 지내나 궁금했어. 바쁘면 넘겨도 돼.', '네가 좋아하던 노래가 생각나서. 그것뿐이야.'],
      dont: '놀란 상대에게 "왜냐면 보고 싶어서"라고 바로 답하면, 대화가 무거워져요.'
    },
    {
      id: 'fine', emoji: '🙂', quote: '"응 잘 지내지 넌?"', tag: '여지 + 자존심', color: '#9df5cf',
      mix: { '호기심': 40, '자존심': 30, '미련': 25, '경계': 5 },
      read: ['답장이 왔다는 것 자체가 여지예요. 완전히 닫힌 사람은 이렇게 묻지 않아요.', '"넌?"은 대화를 넘겨주는 말이에요. 상대도 이어지길 바라지만 먼저 티는 안 내는 거죠.', '여기서 길게 쓰면 부담, 짧게 쓰면 여운이 남아요.'],
      main: '나도 잘 지내. 네가 잘 지내다니 다행이다.',
      alts: ['그럼 다행이네. 요즘 뭐 하면서 지내?', '잘 지내는 모습 보니 좋다. 나도 조금씩 나아지고 있어.'],
      dont: '"나 너 없어서 힘들었어"를 여기서 꺼내면, 애써 열린 문이 닫혀요.'
    },
    {
      id: 'whatsup', emoji: '😶', quote: '"어… 무슨 일 있어?"', tag: '걱정 + 경계', color: '#cdbcff',
      mix: { '경계': 45, '걱정': 30, '미련': 20, '자존심': 5 },
      read: ['"어…"에서 멈칫한 게 보여요. 당신의 연락을 나쁘게 본 게 아니라, 예상 못 했을 뿐이에요.', '무슨 일인지 먼저 확인하려는 건, 감정적인 대화를 피하고 싶어서예요.', '용건을 명확히 주면 안심하고 대화를 이어가요.'],
      main: '별일은 아니고, 그냥 궁금해서. 용건은 없어.',
      alts: ['급한 일은 아니야. 네가 편할 때 얘기하자.', '물어볼 게 있어서. 바쁘면 나중에 답해도 돼.'],
      dont: '여기서 "우리 이야기 좀 하자"고 하면, 상대는 바로 경계해요.'
    },
    {
      id: 'read', emoji: '📖', quote: '읽씹 / 안읽씹', tag: '자존심 + 회피', color: '#ffb3c9',
      mix: { '자존심': 45, '회피': 30, '미련': 20, '경계': 5 },
      read: ['읽었다는 건 알림을 봤다는 뜻이에요. 답을 고민하다가 지운 가능성이 커요.', '안 읽었다면 아직 열어보지 않았거나, 열어볼 용기가 안 난 거예요. 어느 쪽이든 당신 잘못은 아니에요.', '이 상태에서 재촉하면 상대는 더 깊이 숨을 거예요.'],
      main: '지금은 보내지 마세요. 최소 3일, 가능하면 일주일 뒤에 아무 일 없던 것처럼.',
      alts: ['(일주일 뒤) 요즘 잘 지내?', '(용건이 있을 때) 전에 빌린 책, 다음 주에 돌려줄게.'],
      dont: '"읽었으면서 왜 답이 없어?" — 이 문장은 절대 보내지 마세요.'
    },
    {
      id: 'no', emoji: '🚪', quote: '"미안한데 연락 안 했으면 좋겠어"', tag: '철벽 · 거리두기', color: '#ff9db2',
      mix: { '경계': 60, '자존심': 25, '미련': 10, '호기심': 5 },
      read: ['이 문장은 감정이 아니라 경계의 문장이에요. 상대는 지금 자기 공간을 지키고 싶어 해요.', '미안하다는 말이 붙은 건, 당신을 미워해서가 아니에요. 다만 지금은 거리를 두는 게 서로에게 낫다고 판단한 거예요.', '여기서 더 밀면 좋은 기억까지 방어 대상이 돼요.'],
      main: '알겠어. 연락하지 않을게. 잘 지내.',
      alts: ['(답장하지 않고 그대로 두기)', '미안하게 만들 생각은 없었어. 조심할게.'],
      dont: '설득·해명·재차 연락은 전부 역효과예요. 지금은 물러나는 것이 가장 강한 대답이에요.'
    },
    {
      id: 'busy', emoji: '⏳', quote: '"바빠서 이따 연락할게"', tag: '여지 · 시간 벌기', color: '#cdbcff',
      mix: { '미련': 35, '경계': 30, '호기심': 25, '자존심': 10 },
      read: ['"이따"는 완전한 거절이 아니에요. 다만 지금은 대화할 마음의 준비가 안 된 거예요.', '정말 바쁠 수도 있고, 정리할 시간을 벌고 싶을 수도 있어요.', '기다려 주는 태도가 오히려 상대의 마음을 움직여요.'],
      main: '응, 천천히 해. 나도 바쁘게 지내고 있을게.',
      alts: ['알겠어. 편할 때 연락 줘.', 'ㅇㅇ 바쁜 거 아니까 신경 쓰지 마.'],
      dont: '"이따가 언제?"라고 시간을 정해 달라고 하면 부담이 돼요.'
    },
    {
      id: 'who', emoji: '❓', quote: '"누구세요?"', tag: '번호 삭제 · 단호한 거리', color: '#b9aebb',
      mix: { '경계': 70, '자존심': 20, '미련': 5, '호기심': 5 },
      read: ['번호를 지웠다는 뜻이에요. 이건 꽤 단호한 경계예요.', '다만 이 말이 나오는 순간에도, 상대는 당신이 누군지 알고 있을 가능성이 커요.', '지금은 어떤 말도 통하지 않아요. 시간만이 답이에요.'],
      main: '아, 번호가 바뀐 줄 몰랐어. 실례했어.',
      alts: ['(아무 말도 보내지 않기 — 가장 안전한 선택)', '미안, 잘못 걸었어.'],
      dont: '다른 번호로 다시 연락하는 건 최악이에요. 상대의 경계를 무시하는 행동으로 기억돼요.'
    }
  ];

  DW.F.reply = {
    build() {
      const p = D.mount('p10', '상대가 실제로 보낸 말에 가장 가까운 걸 골라 주세요. 해석은 참고로만요.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <div class="rb-grid">
          ${REPLIES.map(r => `<button class="rb" type="button" data-reply="${r.id}"><em>${r.emoji}</em><span>${r.quote}</span></button>`).join('')}
        </div>
        <p class="sig-note">상대가 실제로 보낸 답장에 가장 가까운 걸 골라 주세요</p>
      </div>`;
      $$('[data-reply]', slot).forEach(b => b.addEventListener('click', () => {
        const r = REPLIES.find(x => x.id === b.dataset.reply);
        $$('[data-reply]', slot).forEach(x => x.classList.remove('sel'));
        b.classList.add('sel'); Sound.tap();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="reply-bubble" style="text-align:left;font-size:14px">${r.quote}<small>상대가 보낸 답장</small></div>
            <div class="dw-tagrow" style="margin-top:2px"><span class="dw-tag" style="color:${r.color};border-color:${r.color}44">${r.tag}</span></div>

            <div class="read-block" style="margin-top:14px">
              <h3><i>🔍</i>이 답장의 심리</h3>
              <div class="ems">
                ${Object.entries(r.mix).map(([k, v], i) => `<div class="row ${i === 1 ? 'gold' : i === 2 ? 'lilac' : ''}"><span>${k}</span><span class="t"><i data-fill="${v}"></i></span><span class="v">${v}%</span></div>`).join('')}
              </div>
              <ul style="margin-top:12px">${r.read.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>

            <div class="read-block">
              <h3><i>🎯</i>지금 취해야 할 가장 안전한 다음 턴</h3>
              <p class="block-quote" style="margin:0">“${r.main}”</p>
              <p style="margin:10px 0 6px;font-size:9.5px;letter-spacing:.12em;color:var(--txt-mute);font-weight:700">다른 선택지</p>
              <ul>${r.alts.map(t => `<li>${t}</li>`).join('')}</ul>
              <button class="btn ghost" data-copy-main style="margin-top:10px;font-size:11.5px;padding:10px">📋 다음 턴 문장 복사</button>
            </div>

            <div class="warn" style="background:rgba(255,95,147,.07);border-color:rgba(255,95,147,.22);color:#ffd0de"><span>🚫</span><div><b>이건 하지 마세요</b><br>${r.dont}</div></div>

            <div class="gold-time" style="text-align:left">
              <div class="ico">🌙</div>
              <div><h4>한 가지만 기억해요</h4><p>답장의 온도는 상대의 마음이 아니라, 그날의 컨디션일 때도 많아요. 한 문장으로 모든 걸 판단하지 않아도 돼요.</p></div>
            </div>

            ${D.btns({ again: '↺ 다른 답장 번역' })}
            <p class="disclaimer">답장 번역은 재미와 참고를 위한 해석이에요.<br>진짜 마음은 직접 물어봐야 알 수 있어요.</p>
          </div>`);
        D.paintMeters(out);
        Sound.reveal();
        out.querySelector('[data-copy-main]').onclick = (e) => copyText(r.main, '다음 턴 문장을 복사했어요 ✨');
        D.acts(out, p, {
          share: () => D.shareCard(`💬 답장 번역기\n\n${r.quote}\n→ ${r.tag}\n\n🎯 다음 턴: "${r.main}"\n\n— 마음의 새벽 · 단비랩`, '답장 번역', replyCanvas(r)),
          save: () => D.saveCard(replyCanvas(r), 'danbilab_reply_decode.png')
        });
      }));
    }
  };

  function replyCanvas(r) {
    return Promise.resolve(D.card({
      title: '답장 번역기', chip: r.tag, chipColor: r.color,
      blocks: [
        { type: 'quote', title: '상대가 보낸 말', text: r.quote.replace(/"/g, ''), size: 26, h: 140, bg: 'rgba(183,155,255,.12)', border: 'rgba(183,155,255,.3)' },
        { type: 'bars', title: '이 답장의 심리', items: Object.entries(r.mix).map(([k, v], i) => ({ label: k, pct: v, c1: i === 1 ? '#b98f5c' : '#6b4fae', c2: i === 1 ? '#e9c69a' : '#b79bff' })) },
        { type: 'list', title: '이렇게 읽히고 있어요', items: r.read.slice(0, 2) },
        { type: 'quote', title: '지금 취할 가장 안전한 다음 턴', text: r.main, size: 26, h: 160 },
        { type: 'box', title: '하지 말 것', text: r.dont, h: 160, bg: 'rgba(255,95,147,.08)', border: 'rgba(255,95,147,.24)', maxLines: 3 }
      ],
      footer: '답장은 그날의 컨디션일 때도 있어요 · 단비랩'
    }));
  }

  /* ============================================================
     F8 · p11 새벽 처방전 · 부적
     ============================================================ */
  const TALIS = [
    {
      id: 'wait', emoji: '🧘', name: '오늘은 연락 참기 부적', sub: '손이 근질거리는 밤에',
      phrase: '하루만\n더디게', line: '보내지 않은 말은 사라지지 않아요. 다만 하루가 지나면, 그 말을 보내고 싶은 마음은 조금 작아져 있어요.',
      effect: ['보내지 않은 말은 사라지지 않아요', '하루만 지나면 마음의 온도가 달라져요', '그 사람보다 당신의 밤이 먼저예요'],
      color: '#ffd479', c1: '233,198,154', icon: 'moon'
    },
    {
      id: 'nopeek', emoji: '📵', name: '새벽 프사 염탐 금지 부적', sub: '손가락이 프로필로 갈 때',
      phrase: '그 프사는\n그대로', line: '그 사람의 프사는 오늘도 그대로일 거예요. 흔들리는 건 당신의 마음뿐이에요. 오늘 하루는 당신의 화면을 들여다봐 주세요.',
      effect: ['프사는 대개 아무 뜻도 없어요', '확인할수록 불안만 커져요', '오늘 하루, 내 화면을 먼저 봐요'],
      color: '#ff9db2', c1: '255,120,160', icon: 'eye'
    },
    {
      id: 'queen', emoji: '👑', name: '내가 제일 아까워 자존감 부적', sub: '내가 작게 느껴지는 밤에',
      phrase: '나는\n아까운 사람', line: '당신은 누군가의 선택을 기다리는 사람이 아니에요. 사랑받을 자격은 누군가의 결정이 아니라, 당신이 태어난 순간부터 있었어요.',
      effect: ['당신의 값은 누가 정하지 않아요', '기다리는 시간만큼 당신도 아까워요', '오늘은 나를 먼저 편들어 주세요'],
      color: '#cdbcff', c1: '183,155,255', icon: 'crown'
    },
    {
      id: 'ping', emoji: '💌', name: '기적의 선톡 유도 부적', sub: '가볍게 말을 걸고 싶을 때',
      phrase: '가볍게\n한 문장', line: '긴 문장은 마음을 무겁게 해요. 짧고 가벼운 한 문장이 오히려 상대의 하루에 오래 남아요. 답이 없어도, 당신은 괜찮아요.',
      effect: ['짧을수록 상대가 편해요', '용건 하나면 충분해요', '답이 없어도 당신 잘못이 아니에요'],
      color: '#9df5cf', c1: '127,230,196', icon: 'letter'
    }
  ];

  function todayTalis() {
    const h = new Date().getHours();
    const i = h < 6 ? 0 : h < 12 ? 2 : h < 18 ? 3 : 1;
    return TALIS[i];
  }

  function talisIcon(x, kind, cx, cy, s, color) {
    x.save();
    x.translate(cx, cy);
    x.strokeStyle = color; x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round';
    x.fillStyle = 'rgba(255,255,255,.04)';
    if (kind === 'moon') {
      x.beginPath(); x.arc(0, 0, s * .55, 0, Math.PI * 2); x.stroke();
      x.globalCompositeOperation = 'destination-out';
      x.fillStyle = '#000'; x.beginPath(); x.arc(s * .22, -s * .12, s * .48, 0, Math.PI * 2); x.fill();
      x.globalCompositeOperation = 'source-over';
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
    g.addColorStop(0, `rgba(${t.c1},.20)`); g.addColorStop(.55, 'rgba(10,7,16,1)'); g.addColorStop(1, 'rgba(6,4,10,1)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.globalAlpha = .05;
    for (let i = 0; i < 900; i++) { x.fillStyle = Math.random() > .5 ? '#fff' : '#000'; x.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5); }
    x.restore();
    x.strokeStyle = 'rgba(233,198,154,.5)'; x.lineWidth = 2;
    roundRect(x, 58, 58, W - 116, H - 116, 26); x.stroke();
    x.strokeStyle = 'rgba(233,198,154,.22)'; x.lineWidth = 1;
    roundRect(x, 72, 72, W - 144, H - 144, 20); x.stroke();

    x.textAlign = 'center';
    x.fillStyle = 'rgba(233,198,154,.8)'; x.font = `600 22px ${SANS}`;
    x.fillText('마 음 의  새 벽', W / 2, 142);
    x.fillStyle = 'rgba(185,174,187,.65)'; x.font = `400 17px ${SANS}`;
    x.fillText('DANBI LAB · 새벽 2시 재회 연구소', W / 2, 172);

    x.strokeStyle = `rgba(${t.c1},.55)`; x.lineWidth = 3;
    x.beginPath(); x.arc(W / 2, 300, 78, 0, Math.PI * 2); x.stroke();
    talisIcon(x, t.icon, W / 2, 300, 96, `rgba(${t.c1},.95)`);

    // 세로 문구 — 글자 수에 맞춰 430~980 사이에 가운데 정렬
    const lines = t.phrase.split('\n');
    const chars = lines.reduce((n, l) => n + Array.from(l).filter(c => c !== ' ').length, 0);
    const gap = 22;
    const step = Math.min(70, Math.floor((470 - (lines.length - 1) * gap) / Math.max(1, chars)));
    const blockH = chars * step + (lines.length - 1) * gap;
    let yy = 470 + (470 - blockH) / 2 + step * .8;
    x.fillStyle = '#fff7ea'; x.font = `700 ${Math.min(58, Math.floor(step * .86))}px ${SERIF}`;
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

    x.fillStyle = `rgba(${t.c1},.9)`; x.font = `700 34px ${SERIF}`;
    x.fillText(t.name, W / 2, 1044);
    x.fillStyle = 'rgba(238,229,239,.75)'; x.font = `400 22px ${SANS}`;
    x.fillText(t.sub, W / 2, 1082);

    x.strokeStyle = 'rgba(233,198,154,.3)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(W / 2 - 120, 1116); x.lineTo(W / 2 + 120, 1116); x.stroke();

    x.fillStyle = 'rgba(240,233,246,.85)'; x.font = `400 22px ${SANS}`;
    const effect = t.effect.join('   ·   ');
    wrapText(x, effect, W / 2, 1168, W - 260, 34, { font: `400 22px ${SANS}`, color: 'rgba(240,233,246,.85)', align: 'center', maxLines: 2 });

    x.fillStyle = 'rgba(185,174,187,.55)'; x.font = `400 18px ${SANS}`;
    x.fillText(D.fmtDate(new Date()) + '  ·  오늘의 처방', W / 2, 1256);
    return c;
  }

  DW.F.talis = {
    build() {
      const p = D.mount('p11', '오늘 마음에 필요한 한 장을 골라 <b>이미지로 저장</b>해 보세요. 값은 없어도 돼요.');
      const slot = $('.dw-form-card', p);
      const auto = todayTalis();
      slot.innerHTML = `<div class="card">
        <div style="display:flex;align-items:center;gap:7px;margin:0 0 12px">
          <span class="dw-chip" style="margin:0;color:#e9c69a">오늘의 추천</span>
          <span style="font-size:10px;color:var(--txt-mute)">${auto.emoji} ${auto.name}</span>
        </div>
        <div class="talis-grid">
          ${TALIS.map(t => `<button class="talis ${t.id === auto.id ? 'sel' : ''}" type="button" data-talis="${t.id}">
            <span class="te">${t.emoji}</span><b>${t.name}</b><small>${t.sub}</small>
          </button>`).join('')}
        </div>
        <p class="sig-note">부적을 누르면 오늘의 처방이 열려요</p>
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
                <small style="font-size:9.5px">${t.sub}</small>
              </div>
            </div>
            <p class="block-quote" style="text-align:left;margin:14px 0 0">${t.line}</p>
            <div class="read-block">
              <h3><i>🌿</i>이 부적의 효능</h3>
              <ul>${t.effect.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
            <p class="dw-under">부적은 마음을 바꾸는 마법이 아니에요.<br>다만 오늘 하루, 이 한 장을 떠올리는 것만으로도 충분해요.</p>
            ${D.btns({ share: '📤 부적 공유', save: '🖼️ 이미지 저장', again: '↺ 다른 부적' })}
            <p class="disclaimer">부적 이미지는 인스타·스레드·카톡에 그대로 올릴 수 있어요.<br>단비랩의 다정한 응원이에요.</p>
          </div>`);
        Sound.reveal();
        D.acts(out, p, {
          share: () => D.shareCard(`🧧 오늘의 부적: ${t.name}\n\n“${t.line}”\n\n${t.effect[0]}\n\n— 마음의 새벽 · 단비랩`, '새벽 부적', Promise.resolve(talisCanvas(t))),
          save: () => D.saveCard(Promise.resolve(talisCanvas(t)), `danbilab_talis_${t.id}.png`)
        });
      }));
    }
  };
})();
