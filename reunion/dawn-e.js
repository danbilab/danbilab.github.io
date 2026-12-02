/* ============================================================
   마음의 새벽 — 내비게이션(모든 방) · BGM 미니 플레이어
   ============================================================ */
(function () {
  'use strict';
  const DW = window.DW = window.DW || {};
  const D = DW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- 모든 방 목록 ---------------- */
  D.initNav = function () {
    const all = $('#navAll'), home = $('#navHome'), prev = $('#navPrev'), next = $('#navNext');
    if (all) all.addEventListener('click', () => D.openRooms());
    if (home) home.addEventListener('click', () => { switchTab(0); });
    if (prev) prev.addEventListener('click', () => D.stepRoom(-1));
    if (next) next.addEventListener('click', () => D.stepRoom(1));
    const cur = document.querySelector('.panel.on');
    D.updateNav(cur ? cur.id.replace('p', '') : '0');
    bindRooms();
    initBgm();
  };

  D.stepRoom = function (dir) {
    const order = (D.ROOMS || []).map(r => String(r.tab));
    const cur = document.querySelector('.panel.on');
    const i = order.indexOf(cur ? cur.id.replace('p', '') : '0');
    const n = order[(i + dir + order.length) % order.length];
    switchTab(n);
  };

  D.updateNav = function (n) {
    n = String(n);
    const room = (D.ROOMS || []).find(r => String(r.tab) === n);
    const nowEl = $('#navNow');
    if (nowEl) nowEl.textContent = n === '0' ? (D.ROOMS ? D.ROOMS.length - 1 : 17) + '개의 방 · 천천히 둘러보세요' : (room ? room.name : '마음의 새벽');
    const home = $('#navHome'), steps = $('#navSteps');
    if (home) home.hidden = n === '0';
    if (steps) steps.hidden = n === '0';
    const rows = $$('#roomsList .room-row');
    rows.forEach(r => r.classList.toggle('on', r.dataset.tab === n));
  };

  function roomsHtml() {
    const groups = D.HOME || [];
    const cur = document.querySelector('.panel.on');
    const curTab = cur ? cur.id.replace('p', '') : '0';
    const row = (it) => `<button class="room-row ${String(it.tab) === curTab ? 'on' : ''}" data-tab="${it.tab}">
      <span class="fi">${it.emoji}</span>
      <span class="rr-tx"><b>${it.name}</b><small>${it.desc}</small></span>
      ${it.nw ? '<span class="room-new">NEW</span>' : ''}
      ${String(it.tab) === curTab ? '<span class="room-here">지금 여기</span>' : '<span class="rr-go">›</span>'}
    </button>`;
    return `<button class="room-row home ${curTab === '0' ? 'on' : ''}" data-tab="0">
        <span class="fi">🏠</span>
        <span class="rr-tx"><b>홈</b><small>오늘의 마음 입구 · 감정 선택</small></span>
        ${curTab === '0' ? '<span class="room-here">지금 여기</span>' : '<span class="rr-go">›</span>'}
      </button>` +
      groups.map(g => `<div class="cat-head">${g.cat}</div>${g.items.map(row).join('')}`).join('');
  }

  D.openRooms = function () {
    const veil = $('#roomsVeil');
    if (!veil) return;
    veil.hidden = false;
    $('#roomsList').innerHTML = roomsHtml();
    const cnt = $('#roomsCount');
    if (cnt) cnt.textContent = ((D.ROOMS ? D.ROOMS.length - 1 : 17)) + '개의 방';
    const body = $('#roomsBody');
    if (body) body.scrollTop = 0;
    bindRooms();
    requestAnimationFrame(() => veil.classList.add('on'));
  };

  D.closeRooms = function () {
    const veil = $('#roomsVeil');
    if (!veil) return;
    veil.classList.remove('on');
    setTimeout(() => { veil.hidden = true; }, 220);
  };

  function bindRooms() {
    const veil = $('#roomsVeil');
    if (!veil) return;
    $$('#roomsList .room-row').forEach(b => {
      if (b.dataset.bound) return;
      b.dataset.bound = '1';
      b.addEventListener('click', () => {
        switchTab(Number(b.dataset.tab));
        D.closeRooms();
      });
    });
    const close = $('#roomsClose');
    if (close && !close.dataset.bound) {
      close.dataset.bound = '1';
      close.addEventListener('click', D.closeRooms);
      veil.addEventListener('click', (e) => { if (e.target === veil) D.closeRooms(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !veil.hidden) D.closeRooms(); });
    }
  }

  /* ---------------- BGM 미니 플레이어 ---------------- */
  const BGM_KEY = 'danbi.reunion.bgm.v1';
  const TRACKS = [
    { id: 'tGBq-0M8n_c', title: '이별은 어디서 시작해요?', who: '한량고고' },
    { id: 'qKg6S7Q7jpA', title: '가장 가까웠던 타인', who: '한량고고' }
  ];
  let player = null, apiLoading = false, apiFailed = false, playing = false, ready = false, wantPlay = false;
  let st = { track: 0, vol: 55, min: false };

  function saveBgm() { D.store.set(BGM_KEY, st); }
  function curTrack() { return TRACKS[st.track] || TRACKS[0]; }

  function paintBgm() {
    const bar = $('#bgmBar'), fab = $('#bgmFab');
    if (!bar) return;
    const t = curTrack();
    $('#bgmTitle').textContent = t.title;
    $('#bgmSub').textContent = '밤새 듣는 이별 노래 · ' + t.who;
    $('#bgmPlay').textContent = playing ? '❚❚' : '▶';
    $('#bgmPlay').setAttribute('aria-label', playing ? '음악 멈추기' : '음악 재생');
    $('#bgmLink').href = 'https://www.youtube.com/watch?v=' + t.id;
    const vol = $('#bgmVol');
    if (vol) vol.value = String(st.vol);
    fab.hidden = !st.min;
    bar.hidden = st.min;
    document.body.classList.toggle('bgm-open', !st.min);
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
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, loop: 1, playlist: curTrack().id, playsinline: 1, rel: 0 },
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
            else if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) { playing = false; paintBgm(); }
          },
          onError: function (e) {
            apiFailed = true;
            playing = false; paintBgm();
            toast('이 곡은 앱에서 바로 틀 수 없어요. ↗ 유튜브에서 들어 주세요');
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
      if (!ok) { toast('음악을 불러오지 못했어요. 유튜브에서 들어 주세요'); return; }
      try {
        const vid = player.getVideoData ? (player.getVideoData() || {}).video_id : null;
        if (vid !== curTrack().id) player.loadVideoById(curTrack().id);
        player.setVolume(st.vol);
        player.playVideo();
      } catch (e) { toast('음악을 재생하지 못했어요. 유튜브에서 들어 주세요'); }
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

  function initBgm() {
    const saved = D.store.get(BGM_KEY, null);
    if (saved && typeof saved.track === 'number') st = { track: saved.track % TRACKS.length, vol: saved.vol ?? 55, min: !!saved.min };
    paintBgm();

    $('#bgmPlay').addEventListener('click', () => {
      Sound.tap();
      if (playing) pause(); else play();
    });
    $('#bgmTrack').addEventListener('click', () => {
      st.track = (st.track + 1) % TRACKS.length;
      saveBgm(); paintBgm();
      if (player && ready) {
        try { player.loadVideoById(curTrack().id); player.setVolume(st.vol); if (playing) player.playVideo(); } catch (e) {}
      }
      toast('다음 곡 · ' + curTrack().title);
    });
    $('#bgmVol').addEventListener('input', (e) => {
      st.vol = Number(e.target.value); saveBgm();
      if (player && ready) { try { player.setVolume(st.vol); } catch (e) {} }
    });
    $('#bgmMin').addEventListener('click', () => { st.min = true; saveBgm(); paintBgm(); });
    $('#bgmFab').addEventListener('click', () => { st.min = false; saveBgm(); paintBgm(); });
  }
})();
