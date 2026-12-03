/* ===================================================================
   단비랩 · 집에서 하는 부위별 스트레칭 — 앱
   - 3D 시범 2컷 크로스페이드 + 호흡 리듬 코칭
   - 음성 안내 · 종소리 · 잔잔한 소리 (모두 켜고 끌 수 있음)
   - 4개국어 (KR · EN · JP · CN)
   =================================================================== */
(function () {
  'use strict';
  const { EX, EX_BY_ID, CATS, ROUTINES } = DATA;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const pad = n => String(n).padStart(2, '0');
  const fmt = s => pad(Math.floor(Math.max(0, s) / 60)) + ':' + pad(Math.max(0, Math.floor(s % 60)));
  const CAT_BY_ID = {}; CATS.forEach(c => CAT_BY_ID[c.id] = c);
  const RT_BY_ID = {}; ROUTINES.forEach(r => RT_BY_ID[r.id] = r);
  const POSE_V = '6';
  const poseURL = (id, n) => 'poses/' + id + '_' + n + '.webp?v=' + POSE_V;

  /* ---------------- 언어 ---------------- */
  const LANGS = ['ko', 'en', 'ja', 'zh'];
  const LANG_LABEL = { ko: 'KR', en: 'EN', ja: 'JP', zh: 'CN' };
  const VOICE_LANG = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' };
  let lang = 'ko';
  function t(k, vars) {
    const pack = (window.L10N && L10N.ui[lang]) || {};
    const ko = (window.L10N && L10N.ui.ko) || {};
    let s = pack[k] !== undefined ? pack[k] : (ko[k] !== undefined ? ko[k] : k);
    if (vars) Object.keys(vars).forEach(v => { s = s.replace(new RegExp('\\{' + v + '\\}', 'g'), vars[v]); });
    return s;
  }
  function tx(ex) {           // 동작 문구
    if (lang === 'ko') return ex;
    const p = (window.L10N && L10N.ex[lang] && L10N.ex[lang][ex.id]) || {};
    return Object.assign({}, ex, p);
  }
  function cx(cat) {
    if (lang === 'ko') return cat;
    const p = (window.L10N && L10N.cat[lang] && L10N.cat[lang][cat.id]) || {};
    return Object.assign({}, cat, p);
  }
  function rx(rt) {
    if (lang === 'ko') return rt;
    const p = (window.L10N && L10N.rt[lang] && L10N.rt[lang][rt.id]) || {};
    return Object.assign({}, rt, p);
  }

  /* ---------------- 날짜 ---------------- */
  const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const todayKey = () => keyOf(new Date());
  const parseKey = k => new Date(k + 'T00:00:00');
  function dowShort(d) {
    if (lang === 'ja') return ['日', '月', '火', '水', '木', '金', '土'][d.getDay()];
    if (lang === 'zh') return ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
  }
  function dateLine(d) {
    if (lang === 'ko') return `${d.getMonth() + 1}월 ${d.getDate()}일 ${['일', '월', '화', '수', '목', '금', '토'][d.getDay()]}요일`;
    if (lang === 'ja') return `${d.getMonth() + 1}月${d.getDate()}日(${dowShort(d)})`;
    if (lang === 'zh') return `${d.getMonth() + 1}月${d.getDate()}日 星期${dowShort(d)}`;
    return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]}, ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ${d.getDate()}`;
  }
  function monthLine(y, m) {
    if (lang === 'ko') return `${y}년 ${m + 1}월`;
    if (lang === 'ja') return `${y}年${m + 1}月`;
    if (lang === 'zh') return `${y}年${m + 1}月`;
    return `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m]} ${y}`;
  }
  const minutes = s => Math.round((s || 0) / 60);
  function rtTime(rt) {
    const m = Math.floor(rt.total / 60), sec = rt.total % 60;
    if (lang === 'en') return sec ? m + ' min ' + sec + ' sec' : m + ' min';
    if (lang === 'ja' || lang === 'zh') return sec ? m + '分' + sec + '秒' : m + '分';
    return sec ? m + '분 ' + sec + '초' : m + '분';
  }
  const dayUnit = n => t(n === 1 ? 'dayUnitOne' : 'dayUnitMany');
  function movesN(n) {
    if (lang === 'en') return n + ' ' + (n === 1 ? 'move' : 'moves');
    if (lang === 'ja') return n + '種目';
    if (lang === 'zh') return n + '个动作';
    return n + '동작';
  }
  function todayDoneText(n, min) {
    if (lang === 'en') return n + ' ' + (n === 1 ? 'move' : 'moves') + ' · ' + min + ' min today';
    if (lang === 'ja') return '今日 ' + n + '個 · ' + min + '分';
    if (lang === 'zh') return '今天 ' + n + ' 个 · ' + min + ' 分钟';
    return '오늘 ' + n + '개 · ' + min + '분 했어요';
  }

  /* ---------------- 저장 ---------------- */
  const LS_KEY = 'danbi_stretch_v3';
  const defSettings = { lang: 'ko', voice: true, bell: true, ambient: false, motion: true };
  let DB = (function () {
    let db = null;
    try { db = JSON.parse(localStorage.getItem(LS_KEY)); } catch (e) { }
    if (!db || !db.days) {
      db = { days: {}, settings: Object.assign({}, defSettings) };
      try {           // v2 기록 이어받기
        const old = JSON.parse(localStorage.getItem('danbi_stretch_v2'));
        if (old && old.days && Object.keys(old.days).length) {
          db.days = old.days;
          db.settings.bell = old.sound !== false;
        }
      } catch (e) { }
    }
    db.settings = Object.assign({}, defSettings, db.settings || {});
    return db;
  })();
  const S = DB.settings;
  const saveDB = () => { try { localStorage.setItem(LS_KEY, JSON.stringify(DB)); } catch (e) { } };
  const hasItems = k => !!(DB.days[k] && DB.days[k].items.length);
  const daySec = k => (DB.days[k] ? DB.days[k].items.reduce((s, i) => s + (i.sec || 0), 0) : 0);

  function recName(it) {
    if (it.type === 'move') {
      const id = String(it.id).replace('move:', '');
      const ex = EX_BY_ID[id];
      return ex ? tx(ex).name : (it.name || id);
    }
    if (it.type === 'routine') {
      const rt = RT_BY_ID[String(it.id).replace('routine:', '')];
      return rt ? rx(rt).name : (it.name || '');
    }
    return it.name || '';
  }
  function addRecord(item) {
    const k = todayKey();
    const d = DB.days[k] || (DB.days[k] = { items: [] });
    const old = d.items.find(i => i.id === item.id);
    if (old) { old.sec = Math.max(old.sec || 0, item.sec || 0); old.ts = Date.now(); }
    else d.items.push(Object.assign({ ts: Date.now() }, item));
    saveDB(); refreshToday();
  }
  function removeRecord(id) {
    const d = DB.days[todayKey()]; if (!d) return;
    d.items = d.items.filter(i => i.id !== id);
    if (!d.items.length) delete DB.days[todayKey()];
    saveDB(); refreshToday();
  }
  const isDone = id => { const d = DB.days[todayKey()]; return !!(d && d.items.some(i => i.id === id)); };
  function streak() {
    let n = 0; const d = new Date();
    if (!hasItems(keyOf(d))) d.setDate(d.getDate() - 1);
    while (hasItems(keyOf(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function monthCount() {
    const now = new Date(); let n = 0;
    Object.keys(DB.days).forEach(k => {
      const [y, m] = k.split('-').map(Number);
      if (y === now.getFullYear() && m === now.getMonth() + 1 && DB.days[k].items.length) n++;
    });
    return n;
  }

  /* ---------------- 화면 ---------------- */
  const state = {
    screen: 'home', cat: 'back', exId: 'catcow', routineId: null,
    viewMonth: { y: new Date().getFullYear(), m: new Date().getMonth() },
    selDay: todayKey(), cardDay: todayKey(), langOpen: false
  };
  const SCREENS = ['home', 'cat', 'move', 'routine', 'player', 'record', 'result'];
  function show(name) {
    if (state.screen === 'player' && name !== 'player') stopPlayer();
    state.screen = name;
    SCREENS.forEach(s => { const el = $('#s-' + s); if (el) el.classList.toggle('on', s === name); });
    $$('.tab').forEach(tb => {
      const tab = tb.dataset.tab;
      const on = (tab === 'home' && name === 'home') || (tab === 'routine' && (name === 'routine' || name === 'player')) || (tab === 'record' && name === 'record');
      tb.classList.toggle('on', on);
    });
    window.scrollTo(0, 0);
    if (name === 'home') renderHome();
    if (name === 'cat') renderCat();
    if (name === 'move') renderMove();
    if (name === 'routine') renderRoutine();
    if (name === 'record') renderRecord();
  }

  /* ---------------- 오디오 ---------------- */
  let AC = null, padNodes = null, chimeTimer = null;
  function audio() {
    if (!AC) {
      try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function tone(freq, start, dur, vol, type) {
    const ac = audio(); if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    const t0 = ac.currentTime + (start || 0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || .05, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 1.2));
    o.connect(g); g.connect(ac.destination);
    o.start(t0); o.stop(t0 + (dur || 1.2) + .05);
  }
  function bell(kind) {
    if (!S.bell) return;
    if (kind === 'start') { tone(523.25, 0, 2.2, .05); tone(784, .09, 2.4, .035); tone(1046.5, .18, 2.6, .022); }
    else if (kind === 'rest') { tone(392, 0, 2.0, .04); tone(523.25, .12, 2.2, .028); }
    else if (kind === 'finish') { [523.25, 659.26, 784, 1046.5].forEach((f, i) => tone(f, i * .13, 2.8, .045)); }
    else if (kind === 'tick') { tone(880, 0, .35, .022); }
    else tone(660, 0, 1.0, .03);
  }
  function ambientOn() {
    if (!S.ambient) return;
    const ac = audio(); if (!ac || padNodes) return;
    const g = ac.createGain(); g.gain.value = 0.0001;
    const filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 700;
    const o1 = ac.createOscillator(), o2 = ac.createOscillator(), o3 = ac.createOscillator();
    o1.type = 'sine'; o1.frequency.value = 130.81;
    o2.type = 'sine'; o2.frequency.value = 196.00;
    o3.type = 'triangle'; o3.frequency.value = 261.63;
    const g2 = ac.createGain(); g2.gain.value = .5;
    const lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 220;
    lfo.connect(lg); lg.connect(filt.frequency);
    o1.connect(filt); o2.connect(g2); g2.connect(filt); o3.connect(filt);
    filt.connect(g); g.connect(ac.destination);
    o1.start(); o2.start(); o3.start(); lfo.start();
    g.gain.exponentialRampToValueAtTime(.05, ac.currentTime + 4);
    padNodes = { g, o1, o2, o3, lfo };
    const loop = () => {
      if (!S.ambient) return;
      chimeTimer = setTimeout(() => { tone(1046.5, 0, 3.5, .012); tone(784, .8, 4, .009); loop(); },
        18000 + Math.random() * 16000);
    };
    loop();
  }
  function ambientOff(fade) {
    clearTimeout(chimeTimer); chimeTimer = null;
    if (!padNodes) return;
    const ac = AC, p = padNodes; padNodes = null;
    try {
      p.g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + (fade || 1.2));
      setTimeout(() => { try { p.o1.stop(); p.o2.stop(); p.o3.stop(); p.lfo.stop(); } catch (e) { } }, (fade || 1.2) * 1000 + 200);
    } catch (e) { }
  }

  /* ---------------- 음성 ---------------- */
  let voiceReady = false;
  function say(text, opts) {
    if (!S.voice || !text) return;
    try {
      if (!('speechSynthesis' in window)) return;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = VOICE_LANG[lang] || 'ko-KR';
      u.rate = (opts && opts.rate) || .95;
      u.pitch = 1.0;
      u.volume = (opts && opts.volume) || 1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      voiceReady = true;
    } catch (e) { }
  }
  function shutVoice() { try { window.speechSynthesis.cancel(); } catch (e) { } }

  /* ---------------- 시범 뷰 ---------------- */
  class PoseView {
    constructor(host, id, anim) {
      this.host = host; host.classList.add('poseview');
      if (anim) host.classList.add('anim');
      host.innerHTML = '';
      this.a = new Image(); this.b = new Image();
      this.a.className = 'pose on'; this.b.className = 'pose';
      this.a.decoding = 'async'; this.b.decoding = 'async';
      this.a.alt = ''; this.b.alt = '';
      const vig = document.createElement('div'); vig.className = 'vig';
      host.appendChild(this.a); host.appendChild(this.b); host.appendChild(vig);
      this.stage = 0; this.exId = null;
      if (id) this.setEx(id);
    }
    setEx(id) {
      const ex = EX_BY_ID[id];
      const nm = ex ? tx(ex).name : '';
      this.a.alt = nm ? nm + ' · ' + t('phase1') : '';
      this.b.alt = nm ? nm + ' · ' + t('phase2') : '';
      if (this.exId === id) return;
      this.exId = id;
      this.a.src = poseURL(id, 1);
      this.b.src = poseURL(id, 2);
      this.stage = 0;
      this.a.classList.add('on'); this.b.classList.remove('on');
      this.a.style.opacity = ''; this.b.style.opacity = '';
    }
    setStage(n, instant) {
      if (this.stage === n && !instant) return;
      this.stage = n;
      if (n === 0) { this.a.classList.add('on'); this.b.classList.remove('on'); }
      else { this.b.classList.add('on'); this.a.classList.remove('on'); }
    }
    destroy() { this.host.innerHTML = ''; }
  }

  /* ---------------- 호흡 코치 ---------------- */
  const IN_SEC = 4, OUT_SEC = 6;
  const coach = {
    view: null, breathEl: null, badgeEl: null, badge2El: null, nextEl: null,
    on: false, stage: 0, phase: 'in', t: 0, cycle: 0, exercise: null, mode: 'player',
    bind(cfg) {
      this.view = cfg.view || this.view;
      this.breathEl = cfg.breathEl || null;
      this.badgeEl = cfg.badgeEl || null;
      this.nextEl = cfg.nextEl || null;
      this.mode = cfg.mode || 'player';
    },
    setExercise(ex) {
      this.exercise = ex;
      if (this.view) this.view.setEx(ex.id);
      this.stage = 0; this.phase = 'in'; this.t = 0; this.cycle = 0;
      if (this.view) this.view.setStage(0, true);
      this.paint();
    },
    start() {
      this.on = true; this.phase = 'in'; this.t = 0;
      if (this.view) this.view.setStage(0, true);
      this.paint(true);
    },
    resume() {
      if (this.on) return;
      this.on = true;
      this.paint(true);
    },
    stop(idle) {
      this.on = false;
      if (this.breathEl) {
        this.breathEl.className = 'breath idle';
        const core = this.breathEl.querySelector('.core');
        if (core) core.textContent = t('breathIdle');
      }
    },
    togglePhase() {
      const next = this.stage === 0 ? 1 : 0;
      this.phase = next === 1 ? 'out' : 'in';
      this.t = 0; this.stage = next;
      if (this.view) this.view.setStage(next);
      this.paint(true);
      bell('tick');
    },
    paint(force) {
      const el = this.breathEl;
      if (el) {
        const ring = el.querySelector('.ring'), ring2 = el.querySelector('.ring2'), core = el.querySelector('.core');
        if (this.on) {
          el.className = 'breath ' + (this.phase === 'in' ? 'in' : 'out');
          if (ring) ring.style.transitionDuration = (this.phase === 'in' ? IN_SEC : OUT_SEC) + 's';
          if (ring2) {
            ring2.style.transitionDuration = (this.phase === 'in' ? IN_SEC : OUT_SEC) + 's';
            ring2.style.opacity = this.phase === 'in' ? '.35' : '0';
            ring2.style.transform = this.phase === 'in' ? 'scale(1.18)' : 'scale(.62)';
          }
          if (core) core.textContent = this.phase === 'in' ? t('inhale') : t('exhale');
        }
      }
      if (this.badgeEl) {
        this.badgeEl.className = 'phase-badge' + (this.stage === 1 ? ' p2' : '');
        this.badgeEl.innerHTML = this.stage === 1
          ? '<b>2</b> ' + t('phase2')
          : '<b>1</b> ' + t('phase1');
      }
      if (this.nextEl) {
        this.nextEl.textContent = this.stage === 1 ? t('toPhase1') : t('toPhase2');
      }
    },
    tick(dt) {
      if (!this.on) return;
      this.t += dt;
      const dur = this.phase === 'in' ? IN_SEC : OUT_SEC;
      if (this.t >= dur) {
        this.t = 0;
        if (this.phase === 'in') {
          this.phase = 'out'; this.stage = 1;
          if (this.view) this.view.setStage(1);
          if (this.cycle === 0) speakPhase('out');
          this.paint(true);
        } else {
          this.phase = 'in'; this.stage = 0; this.cycle++;
          if (this.view) this.view.setStage(0);
          if (this.cycle === 1) speakPhase('in');
          this.paint(true);
        }
      }
    }
  };
  function speakPhase(which) {
    if (!S.voice || !coach.exercise) return;
    if (which === 'out') say(t('voiceExhale'));
    else say(t('voiceInhale'));
  }

  /* ---------------- 메인 루프 ---------------- */
  let last = 0;
  function loop(ts) {
    const dt = Math.min(.08, (ts - last) / 1000 || 0); last = ts;
    tick(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------------- 단일 동작 타이머 ---------------- */
  const mv = { remain: 40, total: 40, running: false, set: 1, lastBeep: -1 };
  function tick(dt) {
    if (state.screen === 'move' && mv.running) {
      mv.remain -= dt;
      const s = Math.ceil(mv.remain);
      if (s <= 3 && s >= 1 && s !== mv.lastBeep) { mv.lastBeep = s; bell('tick'); }
      if (mv.remain <= 0) { mv.remain = 0; mv.running = false; finishSet(); }
      coach.tick(dt);
      setMoveTimerUI();
    } else if (state.screen === 'player' && pl.running) {
      pl.remain -= dt;
      const s = Math.ceil(pl.remain);
      if (s <= 3 && s >= 1 && s !== pl.lastBeep) { pl.lastBeep = s; bell('tick'); }
      if (pl.remain <= 0) nextStep();
      else coach.tick(dt);
      renderPlayerTime();
    }
  }

  /* ---------------- 홈 ---------------- */
  function timeRoutineId() {
    const h = new Date().getHours();
    return h < 11 ? 'morning10' : (h < 17 ? 'lunch10' : 'evening10');
  }
  function greetingKey() {
    const h = new Date().getHours();
    if (h < 5) return 'night';
    if (h < 11) return 'morning';
    if (h < 17) return 'afternoon';
    if (h < 22) return 'evening';
    return 'night';
  }
  const CAT_COVER = { relax: 'wakeup', back: 'catcow', neck: 'neckside', grow: 'reach', legs: 'squat', arms: 'wrist', props: 'towelShoulder' };
  function coverOf(catId) {
    if (CAT_COVER[catId]) return CAT_COVER[catId];
    const first = EX.find(e => e.cat === catId);
    return first ? first.id : 'reach';
  }
  function renderHome() {
    const now = new Date();
    $('#todayLine').textContent = dateLine(now);
    const g = greetingKey();
    $('#greetLine').innerHTML = t('greet_' + g + '_title');
    $('#greetSub').textContent = t('greet_' + g + '_sub');

    const rt = RT_BY_ID[timeRoutineId()];
    const r = rx(rt);
    $('#heroArt').src = poseURL(rt.plan[0][0], 2);
    $('#heroArt').alt = r.name + ' — ' + tx(EX_BY_ID[rt.plan[0][0]]).name;
    $('#heroName').textContent = r.name;
    $('#heroDesc').textContent = r.desc;
    $('#heroMeta1').textContent = movesN(rt.plan.length);
    $('#heroMeta2').textContent = t('totalTime', { time: rtTime(rt) });
    $('#heroStart').dataset.routine = rt.id;

    // 주간 스트립 (최근 7일)
    const days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
    $('#weekDays').innerHTML = days.map(d => {
      const k = keyOf(d), done = hasItems(k), today = k === todayKey();
      return `<div class="wday ${done ? 'done' : ''} ${today ? 'today' : ''}"><small>${dowShort(d)}</small><i>${done ? '✓' : d.getDate()}</i></div>`;
    }).join('');
    $('#weekStreak').innerHTML = streak() + '<small>' + dayUnit(streak()) + '</small>';
    $('#weekStreakLabel').textContent = t('streakLabel');

    // 상황별 코스
    const sitz = ['turtle5', 'backcare', 'desk5', 'bedtime5', 'wakeup5', 'grow5'];
    $('#sitList').innerHTML = sitz.map(id => {
      const c = RX(id);
      return `<button class="sit" data-routine="${c.id}" style="--c:${c.color};--cbg:${c.bg}">
        <span class="ring"></span>
        <span class="ill">${c.emoji}</span>
        <b>${c.name}</b><span>${c.tag}</span>
        <span class="tl">▶ ${rtTime(RT_BY_ID[c.id] || c)}</span></button>`;
    }).join('');

    // 부위
    $('#catSub').textContent = t('catSub', { n: EX.length });
    $('#catGrid').innerHTML = CATS.map((cat, i) => {
      const c = cx(cat);
      const n = EX.filter(e => e.cat === cat.id).length;
      const wide = CATS.length % 2 === 1 && i === CATS.length - 1;
      const img = `<div class="cover"><img src="${poseURL(coverOf(cat.id), 1)}" alt="${c.name} — ${tx(EX_BY_ID[coverOf(cat.id)]).name}" loading="lazy" decoding="async"><span class="em">${cat.emoji}</span></div>`;
      return `<button class="cat ${wide ? 'wide' : ''}" data-cat="${cat.id}">
        ${img}<div class="ci"><b>${c.name}</b><span>${c.desc}</span></div><i>${movesN(n)}</i></button>`;
    }).join('');

    refreshToday();
  }
  function RX(id) { const r = RT_BY_ID[id]; return r ? rx(r) : { id, emoji: '', name: id, tag: '', timeLabel: '' , color: '#FF8A66', bg: '#FFEDE5'}; }

  function refreshToday() {
    const k = todayKey(); const items = DB.days[k] ? DB.days[k].items : [];
    const sec = daySec(k);
    const card = $('#todayCard');
    if (!card) return;
    card.classList.toggle('done', items.length > 0);
    $('#todayStamp').innerHTML = `<b>${items.length}</b><span>${t('countUnit')}</span>`;
    $('#todayHead').textContent = items.length ? todayDoneText(items.length, minutes(sec)) : t('todayEmpty');
    $('#todaySub2').textContent = items.length ? t('todayDoneSub') : t('todayEmptySub');
    $('#todayList').textContent = items.map(recName).join(' · ');
    $('#todayDateSub').textContent = dateLine(new Date());
    if (state.screen === 'cat') renderMoveList();
  }

  /* ---------------- 부위 화면 ---------------- */
  function renderCat() {
    const cat = CAT_BY_ID[state.cat] || CATS[0];
    const c = cx(cat);
    const list = EX.filter(e => e.cat === cat.id);
    $('#catNavTitle').textContent = c.name;
    $('#catCover').src = poseURL(coverOf(cat.id), 1);
    $('#catCover').alt = c.name + ' — ' + tx(EX_BY_ID[coverOf(cat.id)]).name;
    $('#catChip').textContent = cat.emoji + ' ' + c.desc;
    $('#catName').textContent = c.name + ' ' + t('countN', { n: list.length });
    $('#catDesc').textContent = cat.id === 'props' ? t('catPropsDesc') : t('catDesc');
    const rt = RT_BY_ID[timeRoutineId()], r = rx(rt);
    $('#catBanner .em').textContent = rt.emoji;
    $('#catBannerTitle').textContent = r.name;
    $('#catBannerSub').textContent = movesN(rt.plan.length) + ' · ' + r.tag;
    $('#catBannerBtn').dataset.routine = rt.id;
    renderMoveList();
    $('#catGrid2').innerHTML = CATS.filter(x => x.id !== cat.id).map(x => {
      const cc = cx(x);
      return `<button class="cat" data-cat="${x.id}">
        <div class="cover"><img src="${poseURL(coverOf(x.id), 1)}" alt="${cc.name} — ${tx(EX_BY_ID[coverOf(x.id)]).name}" loading="lazy"><span class="em">${x.emoji}</span></div>
        <div class="ci"><b>${cc.name}</b><span>${cc.desc}</span></div></button>`;
    }).join('');
  }
  function renderMoveList() {
    const cat = CAT_BY_ID[state.cat];
    const list = EX.filter(e => e.cat === cat.id);
    $('#moveList').innerHTML = list.map((e0, i) => {
      const e = tx(e0);
      const done = isDone('move:' + e0.id);
      return `<button class="mrow" data-ex="${e0.id}">
        <span class="thumb"><img src="${poseURL(e0.id, 1)}" alt="${e.name} · ${t('phase1')}" width="62" height="62" loading="lazy" decoding="async"></span>
        <span class="txt"><b>${i + 1}. ${e.name}</b><span>${e.target}</span><em>${e.dose}</em>${e0.propShort ? `<em class="pp">🧺 ${e0.propShort}</em>` : ''}</span>
        <span class="state ${done ? 'done' : ''}">${done ? '✓' : '›'}</span></button>`;
    }).join('');
  }

  /* ---------------- 동작 화면 ---------------- */
  let moveView = null;
  function openMove(id) {
    state.exId = id; state.cat = EX_BY_ID[id].cat;
    const ex = EX_BY_ID[id];
    mv.total = ex.time; mv.remain = ex.time; mv.running = false; mv.set = 1; mv.lastBeep = -1;
    show('move');
    bell('tick');
  }
  function renderMove() {
    const ex0 = EX_BY_ID[state.exId]; if (!ex0) return;
    const ex = tx(ex0), cat = cx(CAT_BY_ID[ex0.cat]);
    $('#moveCat').textContent = cat.emoji + ' ' + ex.name;
    $('#moveExName').textContent = ex.name;
    $('#moveSub').textContent = ex.target;
    $('#moveDose').textContent = ex.dose;
    $('#moveSteps').innerHTML = ex.steps.map((s, i) => `<div class="step"><span class="n">${i + 1}</span><p>${s}</p></div>`).join('');
    $('#moveBreathTxt').textContent = ex.breath;
    $('#moveCaution').textContent = ex.caution;
    $('#moveEffect').textContent = ex.effect;
    $('#moveTarget').textContent = ex.target;
    $('#moveTip').textContent = ex.tip;
    const tags = [];
    if (ex0.propTag) tags.push('🧺 ' + ex0.propTag);
    tags.push(t('setsN', { n: ex0.sets }));
    $('#moveTags').innerHTML = tags.map(x => `<span class="tag amber">${x}</span>`).join('');
    $('#moveLivePill').innerHTML = '<i></i>' + t('demo');
    $('#moveSetPill').textContent = t('setN', { n: mv.set });
    $('#movePlay').innerHTML = '▶ ' + t('start');
    $('#movePlay').classList.remove('paused');
    $('#movePhase').className = 'phase-badge';
    $('#movePhase').innerHTML = '<b>1</b> ' + t('phase1');
    $('#movePhaseNext').textContent = t('toPhase2');

    const sib = EX.filter(e => e.cat === ex0.cat);
    const idx = sib.findIndex(e => e.id === ex0.id);
    const next = sib[(idx + 1) % sib.length];
    $('#moveNext').dataset.ex = next.id;
    $('#moveNext').innerHTML = t('nextMoveName', { name: tx(next).name }) + ' →';

    const rt = ROUTINES.find(r => r.plan.some(p => p[0] === ex0.id)) || RT_BY_ID['morning10'];
    const r = rx(rt);
    const inCourse = rt.plan.some(p => p[0] === ex0.id);
    $('#moveBannerTitle').textContent = inCourse ? t('inCourse') : t('joinCourse');
    $('#moveBannerSub').textContent = r.emoji + ' ' + r.name + ' · ' + movesN(rt.plan.length);
    $('#moveCourseBtn').dataset.routine = rt.id;

    if (!moveView || moveView.host !== $('#moveRig')) moveView = new PoseView($('#moveRig'), ex0.id, true);
    else moveView.setEx(ex0.id);
    coach.bind({ view: moveView, breathEl: $('#moveBreath'), badgeEl: $('#movePhase'), nextEl: $('#movePhaseNext'), mode: 'move' });
    coach.setExercise(ex0);
    coach.stop();
    $('#moveTimer').textContent = fmt(mv.total);
    $('#moveBar').style.width = '0%';
    updateMoveDone();
  }
  function setMoveTimerUI() {
    $('#moveTimer').textContent = fmt(mv.remain);
    $('#moveBar').style.width = Math.max(0, Math.min(100, 100 * (1 - mv.remain / mv.total))) + '%';
    $('#moveSetPill').textContent = t('setN', { n: mv.set });
  }
  function updateMoveDone() {
    const done = isDone('move:' + state.exId);
    $('#moveDoneBtn').className = 'sq' + (done ? ' on' : '');
    $('#moveDoneBtn').textContent = done ? '✓' : '✓';
  }
  function toggleMoveDone() {
    const ex = EX_BY_ID[state.exId], id = 'move:' + ex.id;
    if (isDone(id)) { removeRecord(id); toast(t('toastRemoved')); }
    else { addRecord({ id, type: 'move', sec: EX_BY_ID[state.exId].time }); bell('rest'); toast(t('toastSaved')); }
    updateMoveDone();
  }
  let moveFinishShown = false;
  function finishSet() {
    bell('finish');
    coach.stop();
    $('#moveLivePill').innerHTML = '<i></i>' + t('paused');
    $('#movePlay').innerHTML = '▶ ' + t('resume');
    $('#movePlay').classList.remove('paused');
    const ex = EX_BY_ID[state.exId];
    const multi = mv.set < ex.sets;
    moveFinishShown = true;
    openSheet(`
      <div class="big-emoji">🎉</div>
      <h3>${t('setDone', { n: mv.set })}</h3>
      <p>${multi ? t('setDoneMore') : t('setDoneLast')}</p>
      <div class="acts">
        ${multi ? `<button class="btn primary" data-act="nextset">${t('nextSet', { n: mv.set + 1 })}</button>` : ''}
        <button class="btn ${multi ? 'ghost' : 'primary'}" data-act="mark">✓ ${t('addToday')}</button>
        <button class="btn ghost" data-act="close">${t('justClose')}</button>
      </div>`);
  }

  /* ---------------- 코스 ---------------- */
  const pl = { queue: [], idx: 0, remain: 0, running: false, rt: null, lastBeep: -1 };
  let plView = null;
  function buildQueue(rt) {
    const q = [];
    rt.plan.forEach((p, i) => {
      q.push({ type: 'work', id: p[0], sec: p[1] });
      if (i < rt.plan.length - 1) q.push({ type: 'rest', sec: rt.rest });
    });
    return q;
  }
  function openRoutine(id) { state.routineId = id || state.routineId || timeRoutineId(); show('routine'); }
  function renderRoutine() {
    const rt = RT_BY_ID[state.routineId] || RT_BY_ID[timeRoutineId()];
    state.routineId = rt.id;
    const r = rx(rt);
    $('#rtHero').innerHTML = `
      <div class="cat-hero" style="min-height:214px">
        <img src="${poseURL(rt.plan[0][0], 2)}" alt="${r.name} — ${tx(EX_BY_ID[rt.plan[0][0]]).name}">
        <div class="shade"></div>
        <div class="tx"><span class="chip">${rt.emoji} ${r.tag}</span>
          <h2>${r.name}</h2><p>${r.desc}</p></div>
      </div>
      <div class="sit-scroll" style="margin:0 -18px;padding:0 18px 4px">
        ${ROUTINES.map(x => { const xx = rx(x); return `<button class="sit" style="flex:0 0 118px;--c:${x.color};--cbg:${x.bg};${x.id === rt.id ? 'outline:2px solid ' + x.color + ';outline-offset:-2px' : ''}" data-routine="${x.id}">
          <b style="font-size:12.5px">${x.emoji} ${xx.name}</b><span style="font-size:10px">${rtTime(x)}</span></button>`; }).join('')}
      </div>`;
    $('#rtTotal').textContent = t('courseTotal', { n: movesN(rt.plan.length), time: rtTime(rt), rest: rt.rest });
    $('#rtPlan').innerHTML = rt.plan.map((p, i) => {
      const e = tx(EX_BY_ID[p[0]]);
      return `<div class="plan"><span class="idx">${i + 1}</span><span class="nm">${e.name}</span><span class="tm">${p[1]}${t('secUnit')}</span>${i < rt.plan.length - 1 ? `<span class="rest">+${rt.rest}${t('secUnit')}</span>` : ''}</div>`;
    }).join('');
    $('#rtStart').dataset.routine = rt.id;
    $('#rtStart').textContent = '▶ ' + r.name + ' · ' + rtTime(rt);
    $('#rtNote').innerHTML = '<b>✓</b> ' + t('routineTip');
    $('#rtBreath').textContent = t('routineBreath');
  }
  function startRoutine(id) {
    const rt = RT_BY_ID[id]; if (!rt) return;
    pl.rt = rt; pl.queue = buildQueue(rt); pl.idx = 0; pl.lastBeep = -1;
    pl.remain = pl.queue[0].sec; pl.running = true;
    state.routineId = id;
    audio(); if (S.ambient) ambientOn();
    bell('start');
    show('player');
    renderPlayer(true);
    speakIntro();
  }
  function stopPlayer() {
    pl.running = false;
    coach.stop();
    shutVoice();
    ambientOff();
  }
  function speakIntro() {
    if (!S.voice) return;
    const rt = rx(pl.rt); const ex = tx(EX_BY_ID[pl.queue[0].id]);
    say(t('voiceStart', { name: rt.name, move: ex.name }));
  }
  function nextStep() {
    if (pl.idx >= pl.queue.length - 1) { finishRoutine(); return; }
    pl.idx++;
    const st = pl.queue[pl.idx];
    pl.remain = st.sec; pl.lastBeep = -1;
    if (st.type === 'work') {
      bell('rest');
      renderPlayer(true);
      if (S.voice) {
        const ex = tx(EX_BY_ID[st.id]);
        say(t('voiceNext', { name: ex.name, cue: firstClause(ex.breath) }));
      }
    } else {
      bell('rest');
      renderPlayer(true);
      if (S.voice) say(t('voiceRest'));
    }
  }
  function prevStep() {
    let i = pl.idx;
    if (pl.queue[i] && pl.queue[i].type === 'rest') i = Math.max(0, i - 1);
    else i = Math.max(0, i - 2);
    if (pl.queue[i] && pl.queue[i].type === 'rest') i = Math.max(0, i - 1);
    pl.idx = i; pl.remain = pl.queue[i].sec; pl.lastBeep = -1;
    renderPlayer(true);
  }
  function firstClause(s) {
    if (!s) return '';
    const m = String(s).split(/(?<=[.!?。！？])\s*/)[0];
    return m.length > 48 ? m.slice(0, 48) + '…' : m;
  }
  function renderPlayer(newEx) {
    const rt = pl.rt; if (!rt) return;
    const st = pl.queue[pl.idx];
    const exId = st.type === 'work' ? st.id : (pl.queue[pl.idx + 1] ? pl.queue[pl.idx + 1].id : (pl.queue[pl.idx - 1] ? pl.queue[pl.idx - 1].id : rt.plan[0][0]));
    const ex0 = EX_BY_ID[exId], ex = tx(ex0);
    const r = rx(rt);
    $('#plName').textContent = rt.emoji + ' ' + r.name;
    const workTotal = rt.plan.length;
    const doneCount = pl.queue.slice(0, pl.idx + 1).filter(x => x.type === 'work').length;
    $('#plStep').textContent = t('stepOf', { i: Math.min(doneCount, workTotal), n: workTotal });
    $('#plStage').classList.toggle('rest', st.type === 'rest');
    $('#plRestMsg').style.display = st.type === 'rest' ? '' : 'none';
    $('#plExName').textContent = st.type === 'rest' ? t('restTitle') : ex.name;
    $('#plTarget').textContent = st.type === 'rest' ? t('restSub') : ex.target;
    $('#plTotal').textContent = t('courseTotalShort', { time: rtTime(rt), rest: rt.rest });

    if (!plView || plView.host !== $('#plRig')) plView = new PoseView($('#plRig'), exId, true);
    else plView.setEx(exId);
    coach.bind({ view: plView, breathEl: $('#plBreath'), badgeEl: $('#plPhase'), nextEl: $('#plPhaseNext'), mode: 'player' });

    if (st.type === 'rest') {
      coach.stop();
      const i2 = pl.queue[pl.idx + 1];
      const nx = i2 ? tx(EX_BY_ID[i2.id]) : null;
      $('#plExName').textContent = t('restTitle');
      if (nx) $('#plTarget').textContent = t('upNext', { name: nx.name });
    } else {
      coach.setExercise(ex0);
      if (pl.running) coach.start(); else coach.stop();
    }

    $('#plDots').innerHTML = rt.plan.map((p, i) => {
      const q = i * 2;
      const cls = q < pl.idx ? 'done' : (q === pl.idx ? 'now' : (q === pl.idx - 1 ? 'rest' : ''));
      return `<i class="${cls}"></i>`;
    }).join('');

    $('#plPlan').innerHTML = rt.plan.map((p, i) => {
      const e = tx(EX_BY_ID[p[0]]);
      const cur = (i * 2) === pl.idx;
      return `<div class="plan ${cur ? 'now' : ''} ${(i * 2) < pl.idx ? 'done' : ''}">
        <span class="idx">${i + 1}</span><span class="nm">${e.name}</span><span class="tm">${p[1]}${t('secUnit')}</span>
        ${i < rt.plan.length - 1 ? `<span class="rest">+${rt.rest}${t('secUnit')}</span>` : ''}</div>`;
    }).join('');
    renderPlayerTime();
  }
  function renderPlayerTime() {
    $('#plTime').textContent = fmt(pl.remain);
    const st = pl.queue[pl.idx];
    $('#plBar').style.width = st ? Math.max(0, Math.min(100, 100 * (1 - pl.remain / st.sec))) + '%' : '0%';
    const done = pl.queue.slice(0, pl.idx + 1).filter(x => x.type === 'work').length;
    $('#plSetPill').textContent = done + ' / ' + pl.rt.plan.length;
    $('#plPlay').innerHTML = pl.running ? '⏸ ' + t('pause') : '▶ ' + t('resume');
    $('#plPlay').classList.toggle('paused', !pl.running);
  }
  function finishRoutine() {
    pl.running = false; coach.stop();
    bell('finish');
    const rt = pl.rt;
    addRecord({ id: 'routine:' + rt.id, type: 'routine', sec: rt.total });
    state.cardDay = todayKey();
    speakFinish();
    renderResult();
    show('result');
    toast(t('toastCourseDone', { name: rx(rt).name }));
  }
  function speakFinish() { if (S.voice) say(t('voiceFinish')); }

  /* ---------------- 기록 ---------------- */
  function renderRecord() {
    const ym = state.viewMonth;
    const monthDays = Object.keys(DB.days).filter(d => {
      const [y, m] = d.split('-').map(Number);
      return y === ym.y && m === ym.m + 1 && DB.days[d].items.length;
    });
    const sec = monthDays.reduce((s, d) => s + daySec(d), 0);
    $('#recSum').innerHTML = `
      <div class="sumcard"><b>${monthDays.length}<small>${dayUnit(monthDays.length)}</small></b><span>${t('sumDays')}</span></div>
      <div class="sumcard"><b>${streak()}<small>${dayUnit(streak())}</small></b><span>${t('sumStreak')}</span></div>
      <div class="sumcard"><b>${minutes(sec)}<small>${t('minUnit')}</small></b><span>${t('sumMinutes')}</span></div>`;

    // 최근 7일 + 지난 7일 비교
    const days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
    const vals = days.map(d => minutes(daySec(keyOf(d))));
    const weekTotal = vals.reduce((a, b) => a + b, 0);
    let prev = 0;
    for (let i = 13; i >= 7; i--) { const d = new Date(); d.setDate(d.getDate() - i); prev += minutes(daySec(keyOf(d))); }
    const max = Math.max(10, ...vals);
    $('#weekBars').innerHTML = days.map((d, i) => {
      const v = vals[i];
      const h = Math.max(6, Math.round(v / max * 100));
      return `<div class="wbar ${v ? '' : 'empty'} ${keyOf(d) === todayKey() ? 'today' : ''}">
        <div class="track"><div class="col" style="height:${v ? h : 0}%"></div></div><small>${dowShort(d)}</small></div>`;
    }).join('');
    const diff = weekTotal - prev;
    $('#weekReportSub').textContent = weekTotal
      ? t('weekTotal', { min: weekTotal }) + (prev ? ' · ' + (diff >= 0 ? '+' : '−') + Math.abs(diff) + t('minUnit') : '')
      : t('weekEmpty');

    $('#calTitle').textContent = monthLine(ym.y, ym.m);
    $('#calDow').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => `<i>${dowShort(new Date(2026, 0, 4 + i))}</i>`).join('');
    const first = new Date(ym.y, ym.m, 1), startDow = first.getDay();
    const lastDate = new Date(ym.y, ym.m + 1, 0).getDate();
    const prevLast = new Date(ym.y, ym.m, 0).getDate();
    const cells = [];
    for (let i = startDow - 1; i >= 0; i--) cells.push({ d: prevLast - i, out: true });
    for (let d = 1; d <= lastDate; d++) cells.push({ d, key: `${ym.y}-${pad(ym.m + 1)}-${pad(d)}` });
    let extra = 1; while (cells.length % 7) cells.push({ d: extra++, out: true });
    $('#calGrid').innerHTML = cells.map(c => {
      if (!c.key) return `<span class="day out">${c.d}</span>`;
      const has = hasItems(c.key), isToday = c.key === todayKey(), sel = c.key === state.selDay;
      return `<button class="day ${has ? 'has' : ''} ${isToday ? 'today' : ''} ${sel ? 'sel' : ''}" data-day="${c.key}">${c.d}</button>`;
    }).join('');
    renderDayDetail();
  }
  function renderDayDetail() {
    const k = state.selDay, d = DB.days[k], items = d ? d.items : [];
    const dt = parseKey(k);
    $('#dayDetail').innerHTML = `
      <h3><span>${dateLine(dt)}${k === todayKey() ? ' · ' + t('todayTag') : ''}</span>
        ${items.length ? `<button data-clear="${k}">${t('clearDay')}</button>` : ''}</h3>
      ${items.length ? items.map(i => `
        <div class="rec-item"><span class="ck">✓</span>
          <span class="tx"><b>${recName(i)}</b><span>${i.type === 'routine' ? t('typeCourse') : t('typeMove')} · ${minutes(i.sec)}${t('minUnit')}</span></span>
          <button class="del" data-del="${i.id}" data-day="${k}">✕</button></div>`).join('')
        : `<div class="empty"><b>${t('dayEmpty')}</b>${t('dayEmptySub')}</div>`}`;
  }
  function deleteItem(dayKey, id) {
    const d = DB.days[dayKey]; if (!d) return;
    d.items = d.items.filter(i => i.id !== id);
    if (!d.items.length) delete DB.days[dayKey];
    saveDB(); refreshToday(); renderRecord(); toast(t('toastDeleted'));
  }
  function clearDay(dayKey) { delete DB.days[dayKey]; saveDB(); refreshToday(); renderRecord(); toast(t('toastDayCleared')); }

  /* ---------------- 인증 카드 ---------------- */
  function renderResult() {
    const k = state.cardDay;
    const items = DB.days[k] ? DB.days[k].items : [];
    drawCard($('#cardCanvas'), k, items);
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const FONT = '"Pretendard","Noto Sans KR","Hiragino Sans","PingFang SC",system-ui,sans-serif';
  function drawCard(canvas, k, items) {
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1350;
    const d = parseKey(k);
    const sec = items.reduce((s, i) => s + (i.sec || 0), 0);
    const mins = Math.max(1, minutes(sec));
    ctx.clearRect(0, 0, W, H);
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#FFFDF9'); grad.addColorStop(.55, '#FFF6EC'); grad.addColorStop(1, '#FFEBDD');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,122,80,.06)';
    for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(60 + (i * 173) % (W - 60), 80 + (i * 271) % (H - 80), 3 + (i % 3), 0, 7); ctx.fill(); }

    // 브랜드
    ctx.fillStyle = '#FF7A50'; roundRect(ctx, 72, 74, 54, 54, 17); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 27px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('단', 99, 112);
    ctx.textAlign = 'left'; ctx.fillStyle = '#241F2B'; ctx.font = `900 30px ${FONT}`; ctx.fillText('단비랩', 142, 112);
    ctx.fillStyle = '#8A7E77'; ctx.font = `800 17px ${FONT}`; ctx.fillText('DANBI LAB', 240, 111);
    ctx.textAlign = 'right'; ctx.fillStyle = '#8A7E77'; ctx.font = `700 22px ${FONT}`;
    ctx.fillText(`${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}`, W - 72, 108);

    ctx.textAlign = 'left'; ctx.fillStyle = '#E85F36'; ctx.font = `900 26px ${FONT}`;
    ctx.fillText(t('cardKicker'), 72, 200);
    ctx.fillStyle = '#241F2B'; ctx.font = `900 58px ${FONT}`;
    ctx.fillText(items.length ? t('cardTitleDone') : t('cardTitleEmpty'), 72, 266);
    ctx.fillStyle = '#6B5F58'; ctx.font = `600 25px ${FONT}`;
    ctx.fillText(items.length ? t('cardSubDone') : t('cardSubEmpty'), 74, 310);

    // 캐릭터 패널
    const px = 72, py = 348, pw = W - 144, ph = 500;
    ctx.save();
    ctx.fillStyle = '#FFFFFF'; roundRect(ctx, px, py, pw, ph, 44); ctx.fill();
    ctx.strokeStyle = '#F3E3D6'; ctx.lineWidth = 2; ctx.stroke();
    const pg = ctx.createLinearGradient(px, py, px + pw, py + ph);
    pg.addColorStop(0, '#FFF7F0'); pg.addColorStop(1, '#FFEBDD');
    ctx.fillStyle = pg; roundRect(ctx, px + 12, py + 12, pw - 24, ph - 24, 36); ctx.fill();
    ctx.beginPath(); ctx.arc(px + pw / 2, py + 250, 190, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    ctx.restore();

    // 스탬프
    ctx.save(); ctx.translate(W - 196, 252); ctx.rotate(-0.16);
    ctx.beginPath(); ctx.arc(0, 0, 74, 0, 7); ctx.fillStyle = items.length ? '#2E6B5C' : '#DCCBBC'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `900 28px ${FONT}`;
    ctx.fillText(items.length ? t('stampDone') : t('stampStart'), 0, 4);
    ctx.font = `800 15px ${FONT}`; ctx.fillText(items.length ? 'STAMP' : 'START', 0, 30);
    ctx.restore(); ctx.textAlign = 'left';

    const firstEx = items.length ? pickEx(items) : EX_BY_ID['reach'];
    drawCharInto(ctx, firstEx, px + 20, py + 30, pw - 40, ph - 40, () => {
      const sy = 900;
      ctx.fillStyle = '#241F2B'; ctx.font = `900 44px ${FONT}`;
      ctx.fillText(movesN(items.length), 72, sy);
      ctx.fillStyle = '#8A7E77'; ctx.font = `800 24px ${FONT}`;
      ctx.fillText(items.length ? t('cardMinutes', { min: mins, n: items.length }) : t('cardEmptyLine'), 72, sy + 38);
      let ly = sy + 92;
      const shown = items.slice(0, 5);
      shown.forEach(it => {
        ctx.fillStyle = '#E2F1EA'; ctx.beginPath(); ctx.arc(92, ly - 9, 17, 0, 7); ctx.fill();
        ctx.fillStyle = '#2E6B5C'; ctx.font = `900 18px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('✓', 92, ly - 2); ctx.textAlign = 'left';
        ctx.fillStyle = '#3A323B'; ctx.font = `700 27px ${FONT}`;
        let nm = recName(it); if (nm.length > 18) nm = nm.slice(0, 18) + '…';
        ctx.fillText(nm, 122, ly);
        ctx.fillStyle = '#A2948A'; ctx.font = `700 21px ${FONT}`; ctx.textAlign = 'right';
        ctx.fillText(minutes(it.sec) + t('minUnit'), W - 78, ly); ctx.textAlign = 'left';
        ly += 50;
      });
      if (items.length > shown.length) {
        ctx.fillStyle = '#A2948A'; ctx.font = `700 22px ${FONT}`;
        ctx.fillText(t('cardMore', { n: items.length - shown.length }), 122, ly - 4);
      }
      if (!items.length) {
        ctx.fillStyle = '#8A7E77'; ctx.font = `600 25px ${FONT}`;
        ctx.fillText(t('cardEmptyHint'), 72, ly + 6);
      }
      const noteY = 1150;
      ctx.fillStyle = '#FFF3EA'; roundRect(ctx, 72, noteY - 62, W - 144, 84, 22); ctx.fill();
      ctx.fillStyle = '#C4683F'; ctx.font = `700 24px ${FONT}`;
      const note = items.length >= 4 ? t('cardNote4') : (items.length ? t('cardNote1') : t('cardNote0'));
      ctx.fillText(note, 96, noteY - 8);

      ctx.strokeStyle = '#EEDCCD'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(72, H - 150); ctx.lineTo(W - 72, H - 150); ctx.stroke();
      ctx.fillStyle = '#2E6B5C'; ctx.font = `900 25px ${FONT}`;
      ctx.fillText(cardStreakText(streak(), monthCount()), 72, H - 100);
      ctx.fillStyle = '#A2948A'; ctx.font = `700 20px ${FONT}`;
      ctx.fillText(t('brandLine'), 72, H - 62);
      ctx.textAlign = 'right'; ctx.font = `700 19px ${FONT}`;
      ctx.fillText('danbilab.github.io/stretch', W - 72, H - 62);
      ctx.textAlign = 'left'; ctx.fillStyle = '#FF7A50'; ctx.font = `700 21px ${FONT}`;
      ctx.fillText(t('cardTags'), 72, H - 30);
    });
  }
  function cardStreakText(s, m) {
    if (lang === 'en') return s + '-day streak · ' + m + (m === 1 ? ' day' : ' days') + ' this month';
    if (lang === 'ja') return '連続' + s + '日 · 今月' + m + '日';
    if (lang === 'zh') return '连续 ' + s + ' 天 · 本月 ' + m + ' 天';
    return '연속 ' + s + '일 · 이번 달 ' + m + '일';
  }
  function drawCharInto(ctx, ex, x, y, w, h, cb) {
    const img = new Image();
    img.onload = () => {
      const s = Math.max(w / img.width, h / img.height);
      const dw = img.width * s, dh = img.height * s;
      ctx.save(); roundRect(ctx, x, y, w, h, 34); ctx.clip();
      ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      ctx.restore(); cb && cb();
    };
    img.onerror = () => cb && cb();
    img.src = poseURL(ex.id, 1);
  }
  function pickEx(items) {
    for (const it of items) {
      if (it.type === 'move') { const e = EX_BY_ID[String(it.id).replace('move:', '')]; if (e) return e; }
    }
    const rt = items.find(i => i.type === 'routine');
    if (rt) { const r = RT_BY_ID[String(rt.id).replace('routine:', '')]; if (r) return EX_BY_ID[r.plan[0][0]]; }
    return EX_BY_ID['reach'];
  }
  function shareCard() {
    $('#cardCanvas').toBlob(async blob => {
      if (!blob) { toast(t('toastCardFail')); return; }
      const name = 'danbilab_stretch_' + state.cardDay + '.png';
      const file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: t('cardTitle'), text: t('shareText') }); return; } catch (e) { }
      }
      download(blob, name);
      toast(t('toastSavedImage'));
    }, 'image/png', .95);
  }
  function saveCard() {
    $('#cardCanvas').toBlob(blob => {
      if (!blob) { toast(t('toastCardFail')); return; }
      download(blob, 'danbilab_stretch_' + state.cardDay + '.png');
      toast(t('toastSavedImage'));
    }, 'image/png', .95);
  }
  function download(blob, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /* ---------------- 시트 · 토스트 ---------------- */
  function openSheet(html) {
    $('#sheetBody').innerHTML = html;
    $('#sheet').classList.add('on'); $('#sheet').setAttribute('aria-hidden', 'false'); $('#sheetBg').classList.add('on');
  }
  function closeSheet() { $('#sheet').classList.remove('on'); $('#sheet').setAttribute('aria-hidden', 'true'); $('#sheetBg').classList.remove('on'); }
  let toastT = null;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2500);
  }

  /* ---------------- 설정 ---------------- */
  function openLangSheet() {
    openSheet(`<h3>${t('language')}</h3>
      <div class="langgrid" style="grid-template-columns:1fr 1fr">
        ${LANGS.map(l => `<button data-lang="${l}" class="${l === lang ? 'on' : ''}" style="height:54px">${LANG_LABEL[l]} · ${t('langName_' + l)}</button>`).join('')}
      </div>
      <p style="margin-top:12px">${t('languageSub')}</p>
      <div class="acts"><button class="btn ghost" data-act="close">${t('close')}</button></div>`);
  }
  function openSettings() {
    const row = (key, label, sub, on) => `
      <div class="sheet-row" data-set="${key}">
        <div class="tx"><b>${label}</b><span>${sub}</span></div>
        <span class="sw ${on ? 'on' : ''}"></span>
      </div>`;
    openSheet(`
      <h3>${t('settings')}</h3>
      <div class="sheet-row" data-langrow>
        <div class="tx"><b>${t('language')}</b><span>${t('languageSub')}</span></div>
        <span class="langbtn" style="pointer-events:none">${LANG_LABEL[lang]}</span>
      </div>
      <div class="langgrid" id="langGrid">
        ${LANGS.map(l => `<button data-lang="${l}" class="${l === lang ? 'on' : ''}">${LANG_LABEL[l]}</button>`).join('')}
      </div>
      ${row('voice', t('voice'), t('voiceSub'), S.voice)}
      ${row('bell', t('bell'), t('bellSub'), S.bell)}
      ${row('ambient', t('ambient'), t('ambientSub'), S.ambient)}
      ${row('motion', t('motion'), t('motionSub'), S.motion)}
      <div class="legal">${t('legal')}</div>
      <div class="acts"><button class="btn ghost" data-act="close">${t('close')}</button></div>`);
  }

  /* ---------------- 이벤트 ---------------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-go],[data-cat],[data-ex],[data-routine],[data-day],[data-del],[data-clear],[data-act],[data-tab],[data-set],[data-lang],[data-langrow]');
    if (!el) return;
    if (el.dataset.lang) { setLang(el.dataset.lang); return; }
    if (el.dataset.langrow !== undefined) { openLangSheet(); return; }
    if (el.dataset.set) { toggleSetting(el.dataset.set); return; }
    if (el.dataset.go !== undefined) {
      const go = el.dataset.go;
      if (go === 'home') show('home');
      else if (go === 'cat') show('cat');
      else if (go === 'record') { state.selDay = todayKey(); show('record'); }
      return;
    }
    if (el.dataset.tab) {
      const tab = el.dataset.tab;
      if (tab === 'home') show('home');
      else if (tab === 'record') { state.selDay = todayKey(); show('record'); }
      else if (tab === 'routine') openRoutine(state.routineId || timeRoutineId());
      return;
    }
    if (el.dataset.cat) { state.cat = el.dataset.cat; show('cat'); bell('tick'); return; }
    if (el.dataset.ex) { if (el.id === 'moveNext') return; openMove(el.dataset.ex); return; }
    if (el.dataset.routine) { if (el.id === 'rtStart' || el.id === 'heroStart') return; openRoutine(el.dataset.routine); return; }
    if (el.dataset.del) { deleteItem(el.dataset.day, el.dataset.del); return; }
    if (el.dataset.day) { state.selDay = el.dataset.day; renderRecord(); return; }
    if (el.dataset.clear) { clearDay(el.dataset.clear); return; }
    if (el.dataset.act) {
      const a = el.dataset.act;
      if (a === 'close') closeSheet();
      if (a === 'mark') { toggleMoveDone(); renderMove(); closeSheet(); }
      if (a === 'nextset') {
        const ex = EX_BY_ID[state.exId];
        mv.set = Math.min(ex.sets, mv.set + 1); mv.remain = ex.time; mv.total = ex.time;
        mv.running = true; mv.lastBeep = -1;
        setMoveTimerUI(); coach.start(); closeSheet();
        $('#movePlay').innerHTML = '⏸ ' + t('pause');
        $('#moveLivePill').innerHTML = '<i></i>' + t('following');
      }
      return;
    }
  });
  $('#sheetBg').addEventListener('click', closeSheet);

  $('#heroStart').addEventListener('click', () => { audio(); startRoutine($('#heroStart').dataset.routine || timeRoutineId()); });
  $('#rtStart').addEventListener('click', () => { audio(); startRoutine($('#rtStart').dataset.routine || state.routineId); });
  $('#btnSettings').addEventListener('click', () => { bell('tick'); openSettings(); });
  $('#btnLang').addEventListener('click', () => { bell('tick'); openLangSheet(); });

  /* move screen */
  $('#movePlay').addEventListener('click', () => {
    audio();
    const ex = EX_BY_ID[state.exId];
    if (mv.remain <= 0) { mv.remain = ex.time; mv.total = ex.time; mv.set = 1; }
    mv.running = !mv.running;
    if (mv.running) {
      if (coach.exercise && coach.exercise.id === state.exId && mv.remain < mv.total) coach.resume(); else coach.start();
      bell('tick');
      if (S.voice) say(t('voiceMove', { name: tx(ex).name, cue: firstClause(tx(ex).breath) }));
      $('#moveLivePill').innerHTML = '<i></i>' + t('following');
    } else {
      coach.stop(); shutVoice();
      $('#moveLivePill').innerHTML = '<i></i>' + t('paused');
    }
    $('#movePlay').innerHTML = mv.running ? '⏸ ' + t('pause') : '▶ ' + (mv.remain < mv.total ? t('resume') : t('start'));
    $('#movePlay').classList.toggle('paused', !mv.running);
    setMoveTimerUI();
  });
  $('#movePhaseBtn').addEventListener('click', () => { coach.togglePhase(); });
  $('#moveNext').addEventListener('click', e => openMove(e.currentTarget.dataset.ex));
  $('#moveDoneBtn').addEventListener('click', toggleMoveDone);
  $('#moveVoice').addEventListener('click', toggleVoice);
  $('#moveAmbient').addEventListener('click', toggleAmbient);
  $('#rtVoice').addEventListener('click', toggleVoice);

  /* player */
  $('#plPlay').addEventListener('click', () => {
    pl.running = !pl.running;
    if (pl.running) {
      if (pl.remain <= 0) pl.remain = 1;
      if (pl.queue[pl.idx] && pl.queue[pl.idx].type === 'work') {
        if (coach.exercise && coach.exercise.id === pl.queue[pl.idx].id) coach.resume(); else coach.start();
      }
      audio();
      $('#plStage').classList.contains('rest') || coach.tick(0.01);
    } else { coach.stop(); shutVoice(); }
    renderPlayerTime();
  });
  $('#plSkip').addEventListener('click', () => nextStep());
  $('#plPrev').addEventListener('click', prevStep);
  $('#plPhaseBtn').addEventListener('click', () => coach.togglePhase());
  $('#plClose').addEventListener('click', () => { stopPlayer(); show('home'); });
  $('#plSound').addEventListener('click', () => {
    S.bell = !S.bell; if (!S.bell) ambientOff(); saveDB();
    $('#plSound').textContent = S.bell ? '🔔' : '🔕';
    $('#plSound').classList.toggle('on', S.bell);
    ambientOff(0.6);
    toast(S.bell ? t('toastSoundOn') : t('toastSoundOff'));
    if (S.bell) bell('tick');
  });

  /* record */
  $('#calPrev').addEventListener('click', () => { state.viewMonth.m--; if (state.viewMonth.m < 0) { state.viewMonth.m = 11; state.viewMonth.y--; } renderRecord(); });
  $('#calNext').addEventListener('click', () => { state.viewMonth.m++; if (state.viewMonth.m > 11) { state.viewMonth.m = 0; state.viewMonth.y++; } renderRecord(); });
  $('#recCardBtn').addEventListener('click', () => {
    state.cardDay = state.selDay;
    if (!hasItems(state.selDay)) { toast(t('toastNoRecord')); return; }
    renderResult(); show('result');
  });
  $('#cardShare').addEventListener('click', shareCard);
  $('#cardSave').addEventListener('click', saveCard);

  window.addEventListener('scroll', () => { $('#topbar').classList.toggle('scrolled', window.scrollY > 6); }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { shutVoice(); } });

  function toggleVoice() {
    S.voice = !S.voice; saveDB();
    document.querySelectorAll('#moveVoice,#rtVoice').forEach(b => {
      b.textContent = S.voice ? '🔊' : '🔇';
      b.classList.toggle('on', S.voice);
    });
    if (!S.voice) shutVoice();
    toast(S.voice ? t('toastVoiceOn') : t('toastVoiceOff'));
  }
  function toggleAmbient() {
    S.ambient = !S.ambient; saveDB();
    const btn = $('#moveAmbient');
    if (btn) { btn.textContent = S.ambient ? '🎶' : '🎵'; btn.classList.toggle('on', S.ambient); }
    if (S.ambient) { audio(); ambientOn(); } else ambientOff();
    toast(S.ambient ? t('toastAmbientOn') : t('toastAmbientOff'));
  }
  function toggleSetting(key) {
    if (key === 'motion') {
      S.motion = !S.motion;
      document.body.dataset.motion = S.motion ? 'on' : 'off';
    } else {
      S[key] = !S[key];
      if (key === 'ambient') { if (S.ambient) { audio(); ambientOn(); } else ambientOff(); }
      if (key === 'bell' && S.bell) bell('tick');
      if (key === 'voice' && !S.voice) shutVoice();
    }
    saveDB();
    openSettings();
  }
  function setLang(l) {
    if (LANGS.indexOf(l) < 0) return;
    lang = l; S.lang = l; saveDB();
    localStorage.setItem(LS_KEY, JSON.stringify(DB));
    applyLang();
    closeSheet();
    const scr = state.screen;
    show(scr);
    toast(t('toastLang'));
  }
  function applyLang() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : (lang === 'ja' ? 'ja' : (lang === 'en' ? 'en' : 'ko'));
    document.body.dataset.locale = lang;
    $('#langLabel').textContent = LANG_LABEL[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.title = t('docTitle');
    document.querySelectorAll('#moveVoice,#rtVoice').forEach(b => { b.textContent = S.voice ? '🔊' : '🔇'; b.classList.toggle('on', S.voice); });
    if (moveView && moveView.exId) moveView.setEx(moveView.exId);   // 시범 이미지 대체텍스트도 바뀐 언어로
    if (plView && plView.exId) plView.setEx(plView.exId);
  }

  /* ---------------- PWA ---------------- */
  if (location.protocol.startsWith('http')) {
    if (!document.querySelector('link[rel="manifest"]')) {
      const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json';
      document.head.appendChild(l);
    }
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { }));
    }
  }
  document.body.dataset.motion = S.motion ? 'on' : 'off';

  /* ---------------- 시작 ---------------- */
  const qLang = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
  if (LANGS.indexOf(qLang) >= 0) S.lang = qLang;   // ?lang=en 같은 주소로 들어와도 그 언어로 보여 줍니다
  lang = S.lang && LANGS.indexOf(S.lang) >= 0 ? S.lang : 'ko';
  applyLang();
  $('#plSound').textContent = S.bell ? '🔔' : '🔕';
  $('#plSound').classList.toggle('on', S.bell);
  $('#plPhaseNext').textContent = t('toPhase2');
  if ($('#moveAmbient')) { $('#moveAmbient').textContent = S.ambient ? '🎶' : '🎵'; $('#moveAmbient').classList.toggle('on', S.ambient); }
  renderHome();
  show('home');

  window.__app = {
    show, openMove, openRoutine, startRoutine, nextStep, state, DB, EX, ROUTINES,
    addRecord, renderRecord, renderResult, pl, mv, coach, setLang, finishRoutine, setMoveTimerUI, t
  };
})();
