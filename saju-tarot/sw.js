/* 단비 사주·타로 — 통과형 서비스 워커 (캐시 없음)
   "홈 화면에 추가"를 위해 존재하며, 아무것도 저장하지 않습니다.
   scope: ./ 로 좁혀 기존 상위 서비스워커와 간섭하지 않습니다.
   v20261215ZODIAC — 별자리 탭에 오늘 총운·애정·재물·이번 주·이번 달 카드 추가
   v20261215FUN — 세계 점술 심화·오늘 기분 AI 성향·랭킹·꿈 해몽·행운 카드·행운 숫자 추가
   v20261216PSY — 심리·도파민 테스트 5종(심리 테스트 탭) 추가
   · 파일을 캐시하지 않으므로 이 버전을 올리지 않아도 새 파일이 바로 내려갑니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {
  /* 의도적으로 respondWith() 없음 — 브라우저가 평소처럼 네트워크에서 받아옵니다. */
});
