/* ============================================================
   마음의 새벽 · 어른의 이별과 재회 — 확장 D
   새벽 마음 응급실 (4-4-6 호흡) · 기억의 서랍
   ============================================================ */
(function () {
  'use strict';
  const DW = window.DW = window.DW || {};
  const D = DW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const MEM_KEY = 'danbi.reunion.memories.v1';

  /* ============================================================
     p16 · 새벽 마음 응급실
     ============================================================ */
  const PHASES = [
    { label: '들이마시기', dur: 4, scale: 1.18, hint: '코로 천천히, 배가 부풀어 오르게' },
    { label: '멈추기', dur: 4, scale: 1.18, hint: '숨을 참고, 어깨의 힘을 빼십시오' },
    { label: '내쉬기', dur: 6, scale: .78, hint: '입으로 길게, 오늘의 긴장을 함께 내보내십시오' }
  ];
  const CALM_LINES = [
    '지금 연락하지 않아도 괜찮습니다.',
    '이 마음은 지나갑니다. 지나가게 두어도 괜찮습니다.',
    '숨을 고르는 동안, 당신은 이미 스스로를 돌보고 있습니다.',
    '오늘 밤의 결심은 내일의 당신에게 맡겨도 됩니다.',
    '울고 싶으면 우십시오. 눈물은 마음이 스스로를 씻는 방식입니다.'
  ];
  let calmRun = null;

  function stopCalm() {
    if (calmRun) {
      calmRun.stopped = true;
      clearTimeout(calmRun.phaseT);
      clearInterval(calmRun.secT);
      clearInterval(calmRun.totalT);
      calmRun = null;
    }
  }

  DW.F.calm = {
    build() {
      const p = D.mount('p16', '지금 많이 힘들다면, <b>3분만</b> 함께 숨을 골라 봅시다. 연락하고 싶은 마음도, 눈물도 잠시 옆에 두고.');
      renderIntro();

      function renderIntro() {
        stopCalm();
        D.show(p, `
          <div class="card result-card dw-res">
            <div class="oc-wrap" style="text-align:center">
              <div class="br-ring">
                <div class="br-core" id="brCore" style="transform:scale(.9);transition:none">
                  <span style="font-size:30px">🌙</span>
                  <small>준비되면 시작하십시오</small>
                </div>
              </div>
            </div>
            <p class="dw-under">4초 들이마시고, 4초 멈추고, 6초 내쉬십시오.<br>3분이 지나면 마음의 속도가 조금 달라져 있습니다.</p>
            <p class="block-quote" style="margin-top:14px;text-align:left">“${CALM_LINES[0]}”</p>
            <div class="read-block" style="text-align:left">
              <h3><i>🆘</i>지금 이렇게 해보세요</h3>
              <ul>
                <li>휴대폰을 잠시 뒤집어 두십시오. 화면보다 숨이 먼저입니다.</li>
                <li>발바닥이 바닥에 닿는 느낌을 한 번 확인해 보십시오.</li>
                <li>호흡이 끝나면, 하고 싶은 말은 편지에 적어 두십시오.</li>
              </ul>
            </div>
            <button class="btn" id="brStart" style="margin-top:16px">3분 호흡 시작하기</button>
            <div class="btn-row">
              <button class="btn ghost" id="brToCensor">✍️ 연락 전 마음 점검</button>
              <button class="btn ghost" id="brToLetter">✉️ 편지 쓰기</button>
            </div>
            <p class="disclaimer">이곳은 진료가 아닙니다. 많이 힘드시다면 가까운 사람이나 전문 상담(109)에 먼저 말씀해 주십시오.</p>
          </div>`);
        $('#brStart', p).onclick = () => start();
        $('#brToCensor', p).onclick = () => switchTab(6);
        $('#brToLetter', p).onclick = () => switchTab(9);
      }

      function start() {
        stopCalm();
        let phase = 0, cycles = 1, left = 180;
        const run = { stopped: false };
        calmRun = run;
        D.show(p, `
          <div class="card result-card dw-res">
            <div class="br-ring">
              <div class="br-core" id="brCore" style="transform:scale(.9);transition:transform 4s linear">
                <span id="brSec">4</span>
                <small id="brPhase">들이마시기</small>
              </div>
            </div>
            <p class="br-meta"><span class="br-total" id="brTotal">3:00</span> · <span id="brCycle">1번째 호흡</span></p>
            <p class="dw-under" id="brHint">코로 천천히, 배가 부풀어 오르게</p>
            <p class="block-quote" id="brLine" style="margin-top:12px;text-align:left">“${CALM_LINES[0]}”</p>
            <div class="btn-row" style="margin-top:16px">
              <button class="btn ghost" id="brStop">그만하기</button>
              <button class="btn ghost" id="brLetter2">✉️ 편지에 적기</button>
            </div>
            <p class="disclaimer">화면을 내려놓고, 눈을 감고 하셔도 괜찮습니다.</p>
          </div>`);

        const core = $('#brCore', p), secEl = $('#brSec', p), phaseEl = $('#brPhase', p);
        const totalEl = $('#brTotal', p), cycleEl = $('#brCycle', p), hintEl = $('#brHint', p), lineEl = $('#brLine', p);

        const tickTotal = () => {
          left--;
          if (left < 0) { finish(); return; }
          totalEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
        };
        run.totalT = setInterval(tickTotal, 1000);

        const runPhase = () => {
          if (run.stopped || !p.classList.contains('on')) { stopCalm(); return; }
          const ph = PHASES[phase];
          core.style.transitionDuration = ph.dur + 's';
          // 다음 프레임에 transform을 적용해 전환이 걸리게 함
          requestAnimationFrame(() => { core.style.transform = `scale(${ph.scale})`; });
          phaseEl.textContent = ph.label;
          hintEl.textContent = ph.hint;
          lineEl.textContent = `“${CALM_LINES[(cycles + phase) % CALM_LINES.length]}”`;
          secEl.textContent = ph.dur;
          let s = ph.dur;
          run.secT = setInterval(() => {
            s--;
            if (s > 0) secEl.textContent = s;
          }, 1000);
          run.phaseT = setTimeout(() => {
            clearInterval(run.secT);
            if (run.stopped) return;
            phase++;
            if (phase >= PHASES.length) { phase = 0; cycles++; cycleEl.textContent = `${cycles}번째 호흡`; }
            runPhase();
          }, ph.dur * 1000);
        };
        runPhase();

        $('#brStop', p).onclick = () => { stopCalm(); finish(true); };
        $('#brLetter2', p).onclick = () => { stopCalm(); switchTab(9); };

        function finish(early) {
          stopCalm();
          const n = cycles;
          if (!p.classList.contains('on')) return;
          D.show(p, `
            <div class="card result-card dw-res">
              <div class="occ-wrap"><div class="occ-moon">🌙</div></div>
              <p class="block-quote" style="text-align:left;font-size:13.5px">${early ? '여기까지 해도 충분합니다.' : '3분을 함께 숨 골랐습니다.'}<br>${n > 1 ? `${n}번의 호흡 동안, 당신은 스스로를 돌보았습니다.` : '한 번의 호흡만으로도, 마음은 조금 느려졌습니다.'}</p>
              <p class="dw-under">지금 연락하지 않아도 괜찮습니다.<br>이 마음은 지나갑니다. 지나가게 두어도 괜찮습니다.</p>
              <div class="read-block" style="text-align:left">
                <h3><i>🌿</i>이제 이렇게 해볼까요</h3>
                <ul>
                  <li>하고 싶은 말은 '편지'에 적어 두고, 지금은 보내지 않기</li>
                  <li>따뜻한 물 한 잔, 또는 짧은 샤워</li>
                  <li>내일 아침의 나에게 이 밤을 맡겨 두기</li>
                </ul>
              </div>
              <div class="btn-row" style="margin-top:14px">
                <button class="btn ghost" id="brAgain">🌙 한 번 더 호흡</button>
                <button class="btn ghost" id="brCensor2">✍️ 연락 전 마음 점검</button>
              </div>
              <p class="disclaimer">많이 힘드시다면, 혼자 견디지 않아도 됩니다.<br>자살예방상담 109 · 정신건강상담 1577-0199</p>
            </div>`);
          $('#brAgain', p).onclick = () => start();
          $('#brCensor2', p).onclick = () => switchTab(6);
          Sound.reveal();
        }
      }
    }
  };

  /* ============================================================
     p17 · 기억의 서랍
     ============================================================ */
  function getMems() { return D.store.get(MEM_KEY, []); }
  function setMems(v) { return D.store.set(MEM_KEY, v.slice(0, 50)); }

  function memListHtml(list) {
    if (!list.length) return `<p style="margin:0;font-size:12px;color:var(--txt-dim);line-height:1.8">아직 간직한 기억이 없습니다.<br>떠오르는 장면 하나를 골라 담아 두어도 괜찮습니다.</p>`;
    return list.map((m, i) => `<div class="mem">
      <div class="d"><span>${m.at}</span><button data-mdel="${i}">비우기</button></div>
      <p>${esc(m.text)}</p>
    </div>`).join('');
  }

  function openMemDrawer() {
    openSheet(`
      <h3 style="font-family:var(--serif);margin:0 0 4px;font-size:16px;color:#1e1b26">기억의 서랍</h3>
      <p style="margin:0 0 12px;font-size:12px;color:var(--txt-mute);line-height:1.7">💎 추억으로 간직하기로 고른 기억들입니다. 이 기기 안에만 머뭄니다.</p>
      <div id="memSheetList" class="mem-list" style="max-height:50vh;overflow:auto">${memListHtml(getMems())}</div>
      <div style="display:grid;gap:8px;margin-top:12px">
        <button class="btn ghost" id="memSheetClose">서랍 닫기</button>
        <button class="btn ghost" id="memSheetClear" style="font-size:12.5px;color:#c2245a">모두 비우기</button>
      </div>`);
    const bind = () => {
      $$('#memSheetList [data-mdel]').forEach(b => b.addEventListener('click', () => {
        const list = getMems(); list.splice(Number(b.dataset.mdel), 1); setMems(list);
        $('#memSheetList').innerHTML = memListHtml(getMems()); bind();
        toast('기억을 서랍에서 비웠습니다');
      }));
    };
    bind();
    $('#memSheetClose').onclick = closeSheet;
    let armed = false;
    $('#memSheetClear').onclick = (e) => {
      if (!armed) { armed = true; e.target.textContent = '정말 모두 비울까요? 한 번 더'; return; }
      setMems([]); $('#memSheetList').innerHTML = memListHtml([]);
      e.target.textContent = '모두 비웠습니다'; e.target.disabled = true;
    };
  }

  DW.F.memory = {
    build() {
      const p = D.mount('p17', '기억은 지우는 것이 아니라, 분류하는 것입니다. 떠오르는 장면 하나를 적고 <b>간직</b>하거나 <b>고맙게 떠나보내</b> 보십시오.');
      const slot = $('.dw-form-card', p);
      slot.innerHTML = `<div class="card">
        <div class="q">
          <div class="q-title"><div class="q-num">🗂️</div><p>떠오르는 기억 하나<small>짧아도 괜찮습니다. 장면 하나면 충분합니다</small></p></div>
          <textarea class="let-box" id="memText" placeholder="예: 된바람 부는 날, 둘이 우산 없이 뛰었던 골목&#10;예: 생일날 같이 초를 끄던 식탁" maxlength="400" style="min-height:120px;font-size:13px;font-family:var(--serif)"></textarea>
          <div class="let-count"><span id="memCount">0</span>/400자</div>
        </div>
        <div class="let-actions">
          <button class="btn ghost" id="memKeep">💎 추억으로 간직</button>
          <button class="btn" id="memLetgo" style="background:linear-gradient(140deg,#f6e4c8,#a9763f 45%,#c99b63);color:#241407">🍂 고맙게 떠나보내기</button>
        </div>
        <p class="let-priv"><b>간직</b>은 이 기기 안에만 저장되고, <b>떠나보내기</b>는 어디에도 저장되지 않습니다.</p>
        <button class="btn ghost" id="memOpen" style="margin-top:10px;font-size:12.5px;padding:10px">🗂️ 서랍 열어보기 (<span id="memN">0</span>)</button>
      </div>`;

      const ta = $('#memText', slot), cnt = $('#memCount', slot), nEl = $('#memN', slot);
      const syncN = () => { nEl.textContent = getMems().length; };
      syncN();
      ta.addEventListener('input', () => { cnt.textContent = ta.value.length; });
      $('#memOpen', slot).onclick = () => openMemDrawer();

      $('#memKeep', slot).onclick = () => {
        const text = ta.value.trim();
        if (text.length < 2) { toast('기억 하나를 먼저 적어 주십시오'); ta.focus(); return; }
        const list = getMems();
        list.unshift({ at: D.fmtDate(new Date()), text });
        if (!setMems(list)) { toast('이 브라우저에 저장할 수 없습니다'); return; }
        ta.value = ''; cnt.textContent = '0'; syncN();
        Sound.tap();
        const out = D.show(p, `
          <div class="card result-card dw-res">
            <div class="dw-chip" style="color:#a9763f">💎 기억의 서랍</div>
            <div class="occ-wrap"><div class="occ-moon">🗄️</div><div class="dw-big" style="font-size:40px">${getMems().length}개</div><div class="occ-cap">이 기기에 간직된 기억</div></div>
            <p class="block-quote" style="text-align:left">좋았던 기억은 지우지 않아도 됩니다.<br>서랍 한 칸에 고이 넣어 두고, 필요할 때 꺼내 보십시오.</p>
            <p class="dw-under">이 기억은 오직 이 기기 안에만 있습니다. 다른 곳으로 전송되지 않습니다.</p>
            <div class="btn-row" style="margin-top:14px">
              <button class="btn ghost" data-act="drawer">🗂️ 서랍 열기</button>
              <button class="btn ghost" data-act="again2">✍️ 하나 더 적기</button>
            </div>
            <p class="disclaimer">간직하는 것도, 떠나보내는 것도 모두 당신의 선택입니다.</p>
          </div>`);
        out.querySelector('[data-act="drawer"]').onclick = () => openMemDrawer();
        out.querySelector('[data-act="again2"]').onclick = () => D.resetPanel(p);
      };

      $('#memLetgo', slot).onclick = async () => {
        const text = ta.value.trim();
        if (text.length < 2) { toast('떠나보낼 기억을 먼저 적어 주십시오'); ta.focus(); return; }
        ta.value = ''; cnt.textContent = '0';
        Sound.stamp();
        if (D.playLetGo) await D.playLetGo(text, 'sky');
        D.show(p, `
          <div class="card result-card dw-res">
            <div class="occ-wrap"><div class="occ-moon">🍂</div></div>
            <p class="block-quote" style="text-align:left;font-size:13.5px">그 기억을 고맙게 떠나보냈습니다.<br>잊은 것이 아니라, 추억으로 남겨 둔 것입니다.</p>
            <p class="dw-under">적은 글은 저장되지 않았습니다. 서버로도, 이 기기로도 남지 않았습니다.<br>좋았던 마음은 당신 안에 그대로 남아 있습니다.</p>
            <div class="btn-row" style="margin-top:14px">
              <button class="btn ghost" data-act="again3">🗂️ 하나 더 분류하기</button>
              <button class="btn ghost" data-act="toJourney">🌱 14일의 여정</button>
            </div>
            <p class="disclaimer">서랍을 닫는 것도, 마음을 정리하는 한 방법입니다.</p>
          </div>`);
        const out = $('.dw-out', p);
        out.querySelector('[data-act="again3"]').onclick = () => D.resetPanel(p);
        out.querySelector('[data-act="toJourney"]').onclick = () => switchTab(15);
        Sound.reveal();
      };
    }
  };
})();
