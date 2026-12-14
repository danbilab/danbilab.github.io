/* ============================================================
   마음의 새벽 — 내비게이션(모든 방) · BGM 미니 플레이어
   ============================================================ */
(function () {
  'use strict';
  const DW = window.DW = window.DW || {};
  const D = DW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- 상단 5탭 · 카테고리 · 방 이동 ---------------- */
  function bar() { return document.getElementById('catBar'); }

  function setTabOn(key) {
    const b = bar();
    if (!b) return;
    $$('.cb', b).forEach(x => {
      const on = x.dataset.cat === key;
      x.classList.toggle('on', on);
      x.setAttribute('aria-selected', String(on));
    });
  }

  D.catOfRoom = function (n) {
    const room = (D.ROOMS || []).find(r => String(r.tab) === String(n));
    if (!room || !D.CATS) return 'all';
    for (const c of D.CATS) {
      if (!c.groups) continue;
      for (const gi of c.groups) {
        if (((D.HOME[gi] || {}).items || []).some(it => it.tab === room.tab)) return c.key;
      }
    }
    return 'all';
  };

  D.applyHero = function () {
    const t = document.getElementById('heroTitle'), s = document.getElementById('heroSub');
    const c = (D.CATS || []).find(x => x.key === (D.activeCat || 'all'));
    if (!t || !s || !c) return;
    t.innerHTML = c.hero[0];
    s.innerHTML = c.hero[1];
  };

  D.goAll = function () {
    D.activeCat = 'all';
    if (D.buildHome) D.buildHome();
    switchTab(0);
    D.applyHero();
  };

  D.showCat = function (key) {
    D.activeCat = key;
    if (D.buildHome) D.buildHome();
    switchTab(0);
    D.applyHero();
  };

  D.initNav = function () {
    const b = bar();
    if (b) {
      $$('.cb', b).forEach(x => x.addEventListener('click', () => {
        const key = x.dataset.cat;
        if (key === 'all') D.goAll(); else D.showCat(key);
        Sound.tap();
      }));
    }
    const rb = document.getElementById('rbBack');
    if (rb) rb.addEventListener('click', () => { Sound.tap(); D.goAll(); });
    const prev = document.getElementById('navPrev'), next = document.getElementById('navNext');
    if (prev) prev.addEventListener('click', () => D.stepRoom(-1));
    if (next) next.addEventListener('click', () => D.stepRoom(1));
    const cur = document.querySelector('.panel.on');
    D.updateNav(cur ? cur.id.replace('p', '') : '0');
    initBgm();
  };

  D.stepRoom = function (dir) {
    const order = (D.ROOMS || []).map(r => String(r.tab));
    const cur = document.querySelector('.panel.on');
    const i = order.indexOf(cur ? cur.id.replace('p', '') : '0');
    const n = order[(i + dir + order.length) % order.length];
    if (n === '0') { D.goAll(); return; }
    switchTab(n);
  };

  D.updateNav = function (n) {
    n = String(n);
    const back = document.getElementById('roomBack');
    if (n === '0') {
      setTabOn(D.activeCat || 'all');
      if (back) back.hidden = true;
      return;
    }
    const room = (D.ROOMS || []).find(r => String(r.tab) === n);
    setTabOn(D.catOfRoom(n));
    if (back) {
      back.hidden = false;
      const nm = document.getElementById('rbName');
      if (nm) nm.textContent = room ? room.name : '';
    }
  };

  /* ---------------- BGM 미니 플레이어 ---------------- */
  const BGM_KEY = 'danbi.reunion.bgm.v1';
  const TRACKS = [
    { id: 'tGBq-0M8n_c', title: '이별은 어디서 시작해요?', who: '한량고고' },
    { id: 'qKg6S7Q7jpA', title: '가장 가까웠던 타인', who: '한량고고' },
    { id: 'SrCClvYdWC0', title: '폰만 바라봐', who: '한량고고' },
    { id: 'ErZlJQZI2f0', title: '우리 서로가 아니면', who: '한량고고' },
    { id: '5dptTPG_Ftg', title: '마음에 묻어두고', who: '한량고고' },
    { id: 'pnOITHnVjbA', title: '사랑은 어떻게 하나요?', who: '한량고고' }
  ];
  let player = null, apiLoading = false, apiFailed = false, playing = false, ready = false, wantPlay = false;
  let st = { track: 0, vol: 55, min: false };

  function saveBgm() { D.store.set(BGM_KEY, st); }
  function curTrack() { return TRACKS[st.track] || TRACKS[0]; }

  function paintBgm() {
    const bar = $('#bgmBar'), fab = $('#bgmFab');
    if (!bar) return;
    const t = curTrack();
    $('#bgmTitle').textContent = (st.track + 1) + '/' + TRACKS.length + ' · ' + t.title;
    $('#bgmSub').textContent = '새벽에 곁에 두는 노래 · ' + t.who;
    $('#bgmPlay').textContent = playing ? '❚❚' : '▶';
    $('#bgmPlay').setAttribute('aria-label', playing ? '음악 멈추기' : '음악 재생');
    $('#bgmLink').href = 'https://www.youtube.com/watch?v=' + t.id;
    const vol = $('#bgmVol');
    if (vol) vol.value = String(st.vol);
    paintList();
    fab.hidden = !st.min;
    bar.hidden = st.min;
    document.body.classList.toggle('bgm-open', !st.min);
  }

  function paintList() {
    const list = $('#bgmList');
    if (!list) return;
    list.innerHTML = TRACKS.map((t, i) => `<button class="bgm-item ${i === st.track ? 'on' : ''}" type="button" data-i="${i}">
      <span class="bi-n">${i + 1}</span>
      <span class="bi-t">${t.title}</span>
      ${i === st.track ? '<span class="bi-on">재생 중</span>' : ''}
    </button>`).join('');
  }

  function pickTrack(i) {
    if (i < 0 || i >= TRACKS.length) return;
    st.track = i;
    saveBgm(); paintBgm();
    wantPlay = true;
    if (player && ready) {
      try {
        player.loadVideoById(curTrack().id);
        player.setVolume(st.vol);
        player.playVideo();
        playing = true;
        paintBgm();
      } catch (e) { play(); }
    } else {
      play();
    }
    toast('재생 · ' + curTrack().title);
  }

  function loadApi(cb) {
    if (apiFailed) return cb(false);
    if (window.YT && window.YT.Player) return cb(true);
    if (!D.__ytq) D.__ytq = [];
    D.__ytq.push(cb);
    if (apiLoading) return;
    apiLoading = true;
    window.onYouTubeIframeAPIReady = function () {
      apiLoading = false;
      (D.__ytq || []).forEach(f => f(true));
      D.__ytq = [];
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = function () { apiLoading = false; apiFailed = true; (D.__ytq || []).forEach(f => f(false)); D.__ytq = []; };
    document.head.appendChild(s);
  }

  function ensurePlayer(cb) {
    if (player && ready) return cb(true);
    loadApi(ok => {
      if (!ok) return cb(false);
      if (player) return cb(true);
      const host = document.createElement('div');
      host.id = 'ytHost';
      document.body.appendChild(host);
      player = new window.YT.Player('ytHost', {
        height: '2', width: '2',
        videoId: curTrack().id,
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: function () {
            ready = true;
            try { player.setVolume(st.vol); } catch (e) {}
            if (wantPlay) { try { player.playVideo(); } catch (e) {} }
            cb(true);
          },
          onStateChange: function (e) {
            const YT = window.YT;
            if (!YT) return;
            if (e.data === YT.PlayerState.PLAYING) { playing = true; paintBgm(); }
            else if (e.data === YT.PlayerState.PAUSED) { playing = false; paintBgm(); }
            else if (e.data === YT.PlayerState.ENDED) { playing = false; paintBgm(); stepTrack(1, true); }
          },
          onError: function (e) {
            apiFailed = true;
            playing = false; paintBgm();
            toast('이 곡은 앱에서 바로 재생할 수 없습니다. ↗ 유튜브에서 들어 주십시오');
          }
        }
      });
    });
  }

  function play() {
    wantPlay = true;
    setTimeout(() => {
      if (wantPlay && !playing) {
        const sub = $('#bgmSub');
        if (sub) sub.textContent = '재생이 안 되면 ↗ 유튜브에서 들어 주세요';
      }
    }, 7000);
    ensurePlayer(ok => {
      if (!ok) { toast('음악을 불러오지 못했습니다. 유튜브에서 들어 주십시오'); return; }
      try {
        const vid = player.getVideoData ? (player.getVideoData() || {}).video_id : null;
        if (vid !== curTrack().id) player.loadVideoById(curTrack().id);
        player.setVolume(st.vol);
        player.playVideo();
      } catch (e) { toast('음악을 재생하지 못했습니다. 유튜브에서 들어 주십시오'); }
    });
  }

  function pause() {
    wantPlay = false;
    if (player && ready) { try { player.pauseVideo(); } catch (e) {} }
    playing = false; paintBgm();
  }

  D.bgmState = function () {
    try { return { ready: ready, playing: playing, wantPlay: wantPlay, state: player && player.getPlayerState ? player.getPlayerState() : null }; }
    catch (e) { return null; }
  };

  function stepTrack(dir, auto) {
    st.track = (st.track + dir + TRACKS.length) % TRACKS.length;
    saveBgm(); paintBgm();
    if (player && ready) {
      try {
        player.loadVideoById(curTrack().id);
        player.setVolume(st.vol);
        if (auto || playing || wantPlay) player.playVideo();
      } catch (e) {}
    }
    if (auto) { wantPlay = true; return; }
    toast((dir > 0 ? '다음 곡 · ' : '이전 곡 · ') + curTrack().title);
  }

  function initBgm() {
    const saved = D.store.get(BGM_KEY, null);
    if (saved && typeof saved.track === 'number') st = { track: saved.track % TRACKS.length, vol: saved.vol ?? 55, min: !!saved.min };
    paintBgm();

    $('#bgmPlay').addEventListener('click', () => {
      Sound.tap();
      if (playing) pause(); else play();
    });
    $('#bgmPrev').addEventListener('click', () => { Sound.tap(); stepTrack(-1, false); });
    $('#bgmNext').addEventListener('click', () => { Sound.tap(); stepTrack(1, false); });
    const list = $('#bgmList'), track = $('#bgmTrack');
    if (track && list) {
      track.addEventListener('click', () => {
        list.hidden = !list.hidden;
        track.setAttribute('aria-expanded', String(!list.hidden));
        Sound.tap();
      });
      list.addEventListener('click', (e) => {
        const it = e.target.closest('.bgm-item');
        if (!it) return;
        pickTrack(Number(it.dataset.i));
        list.hidden = true;
        track.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('click', (e) => {
        if (list.hidden) return;
        if (list.contains(e.target) || track.contains(e.target)) return;
        list.hidden = true;
        track.setAttribute('aria-expanded', 'false');
      });
    }
    $('#bgmVol').addEventListener('input', (e) => {
      st.vol = Number(e.target.value); saveBgm();
      if (player && ready) { try { player.setVolume(st.vol); } catch (e) {} }
    });
    $('#bgmMin').addEventListener('click', () => { st.min = true; saveBgm(); paintBgm(); });
    $('#bgmFab').addEventListener('click', () => { st.min = false; saveBgm(); paintBgm(); });
  }
})();
