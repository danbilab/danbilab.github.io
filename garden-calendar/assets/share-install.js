/* ============================================================
   단비 농촌·텃밭 만능 도우미 — 공유하기 · 홈 화면(바탕화면)에 추가
   ------------------------------------------------------------
   · 공유: navigator.share → 안 되면 클립보드 복사 + 토스트
   · 홈 화면 추가: beforeinstallprompt 가로채기 → 설치 창 →
     안 되면 기기별 방법을 시트로 안내
   데이터를 저장하지 않는 통과형 서비스 워커(sw.js)를 등록합니다.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var TAB_NAME = {
    grow: '파종·물주기',
    keep: '제철 보관법',
    pest: '병해충 진단',
    help: '지원금·경영체',
    qr: '생산자 QR'
  };

  var INSTALL_STEPS = {
    android: { t: '안드로이드 · 크롬', d: '오른쪽 위 ⋮ 메뉴를 눌러 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 골라 주세요.' },
    samsung: { t: '안드로이드 · 삼성 인터넷', d: '아래 ≡ 메뉴 → ‘현재 페이지 추가’ → ‘홈 화면’을 눌러 주세요.' },
    ios: { t: '아이폰 · 사파리', d: '아래 공유 버튼을 누르고 ‘홈 화면에 추가’를 골라 주세요.' },
    desktop: { t: 'PC · 크롬 · 엣지', d: '주소창 오른쪽의 설치 아이콘을 누르거나, 브라우저 메뉴 → ‘앱 설치’를 고르세요.' },
    inapp: { t: '카카오톡·인스타그램 안에서 열렸다면', d: '오른쪽 위 ⋯ → ‘다른 브라우저로 열기’를 누른 뒤 위 방법대로 추가하세요.' }
  };

  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2800);
  }

  function track(name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) { /* 무시 */ }
  }

  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
      if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) return true;
      if (window.matchMedia && window.matchMedia('(display-mode: minimal-ui)').matches) return true;
    } catch (e) { /* 무시 */ }
    return window.navigator.standalone === true;
  }

  function platform() {
    var ua = navigator.userAgent || '';
    if (/KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|Snapchat|DaumApps/i.test(ua)) return 'inapp';
    if (/iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/SamsungBrowser/.test(ua)) return 'samsung';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  }

  /* ---------------- 공유 ---------------- */
  function currentTab() {
    var h = (location.hash || '').replace('#', '');
    return TAB_NAME[h] ? h : 'grow';
  }

  function shareURL() {
    return location.origin + location.pathname + (location.hash && location.hash.length > 1 ? location.hash : '');
  }

  function legacyCopy(url) {
    var ta = document.createElement('textarea');
    ta.value = url;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    toast(ok ? '링크를 복사했어요. 카톡에 붙여넣기 하세요.' : '주소창의 주소를 길게 눌러 복사해 주세요.');
    track('share', { method: ok ? 'copy-legacy' : 'fail' });
  }

  function copyLink(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        toast('링크를 복사했어요. 카톡에 붙여넣기 하세요.');
        track('share', { method: 'copy' });
      }, function () { legacyCopy(url); });
      return;
    }
    legacyCopy(url);
  }

  function sharePage() {
    var key = currentTab();
    var url = shareURL();
    var payload = {
      title: '단비 농촌·텃밭 만능 도우미',
      text: '파종 시기와 물주기, 제철 채소 보관법 20가지, 병해충 진단, 농업 지원금, 생산자 QR까지 한 화면에서. 무료, 회원가입 없음.',
      url: url
    };
    if (navigator.share) {
      navigator.share(payload).then(function () {
        track('share', { method: 'sheet', tab: key });
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;   /* 사용자가 공유 창을 그냥 닫음 */
        copyLink(url);
      });
      return;
    }
    copyLink(url);
  }

  /* ---------------- 홈 화면에 추가 ---------------- */
  var deferred = null;
  var sheet = null;
  var lastFocus = null;

  function paintSteps() {
    var list = $('#appSteps');
    if (!list) return;
    var os = platform();
    var order = os === 'ios' ? ['ios', 'android', 'samsung', 'desktop', 'inapp']
      : os === 'samsung' ? ['samsung', 'android', 'ios', 'desktop', 'inapp']
        : os === 'inapp' ? ['inapp', 'android', 'ios', 'samsung', 'desktop']
          : os === 'desktop' ? ['desktop', 'android', 'ios', 'samsung', 'inapp']
            : ['android', 'samsung', 'ios', 'desktop', 'inapp'];
    list.innerHTML = order.map(function (k) {
      var s = INSTALL_STEPS[k];
      return '<li class="app-step' + (k === os ? ' is-you' : '') + '">' +
        '<span class="app-step-tx">' + (k === os ? '<em>이 기기</em>' : '') +
        '<b>' + s.t + '</b><span>' + s.d + '</span></span></li>';
    }).join('');
    var now = $('#appNow');
    if (now) now.hidden = !deferred;
  }

  function openSheet() {
    if (!sheet) return;
    lastFocus = document.activeElement;
    paintSteps();
    if (typeof sheet.showModal === 'function') {
      if (!sheet.open) sheet.showModal();
    } else {
      sheet.setAttribute('open', '');
    }
    document.body.classList.add('app-lock');
    track('install_help', { platform: platform() });
  }

  function closeSheet() {
    if (!sheet) return;
    if (typeof sheet.close === 'function' && sheet.open) sheet.close();
    else sheet.removeAttribute('open');
    document.body.classList.remove('app-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function runPrompt() {
    var ev = deferred;
    if (!ev || typeof ev.prompt !== 'function') { openSheet(); return; }
    /* beforeinstallprompt 는 한 번만 쓸 수 있으므로 즉시 버린다 */
    deferred = null;
    try {
      ev.prompt();
      var choice = ev.userChoice;
      if (choice && choice.then) {
        choice.then(function (c) {
          if (c && c.outcome === 'accepted') {
            closeSheet();
            toast('홈 화면에 추가했어요! 다음부터 아이콘으로 바로 열립니다.');
          } else {
            openSheet();   /* 설치 창을 닫았다면 직접 추가하는 방법을 보여 준다 */
          }
          track('install_prompt', { result: c ? c.outcome : 'unknown' });
        }, function () { openSheet(); });
      }
    } catch (e) { openSheet(); }
  }

  function requestInstall() {
    if (isStandalone()) { toast('이미 홈 화면 앱으로 열려 있어요.'); return; }
    if (deferred) { runPrompt(); return; }
    openSheet();
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (sheet && sheet.open) paintSteps();
  });

  window.addEventListener('appinstalled', function () {
    deferred = null;
    closeSheet();
    toast('홈 화면에 추가했어요! 다음부터 아이콘으로 바로 열립니다.');
    track('install_done', {});
  });

  /* ---------------- 연결 ---------------- */
  function init() {
    if (isStandalone()) document.documentElement.classList.add('is-app');

    sheet = $('#appSheet');
    if (sheet) {
      sheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-app-close]')) { closeSheet(); return; }
        if (e.target.closest('[data-app-now]')) { runPrompt(); return; }
        /* 시트 바깥(백드롭)을 눌렀을 때 */
        var r = sheet.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeSheet();
      });
      sheet.addEventListener('cancel', function () { document.body.classList.remove('app-lock'); });
      sheet.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
      });
    }

    document.addEventListener('click', function (e) {
      var s = e.target.closest('[data-share]');
      if (s) { e.preventDefault(); sharePage(); return; }
      var i = e.target.closest('[data-install]');
      if (i) { e.preventDefault(); requestInstall(); }
    });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () { /* 무시 */ });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
