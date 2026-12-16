/* ==========================================================================
   단비 운세 — 심리·도파민 테스트 5종
   ① 🧠 내 안의 AI 부리는 심리 본캐 테스트
   ② 💸 내 돈이 새는 소비 본캐 테스트
   ③ 💬 내 카톡·인간관계 방어기제 테스트
   ④ 🔋 내 뇌 배터리 누수 테스트
   ⑤ 🧿 내 마음 나이 & 저속노화 테스트
   · 모두 A/B 6문항, 1분 컷. 계산과 저장은 이 브라우저 안에서만 합니다.
   · 결과 카드 PNG 는 캔버스로 직접 그려 저장하고, 공유는 Web Share API 또는 복사로 이어집니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var API = null;
  var STORE_KEY = 'danbi.psyche.v1';

  function esc(s) { return API && API.esc ? API.esc(s) : String(s == null ? '' : s); }
  function toast(m) { if (API && API.toast) API.toast(m); }
  function plain(t) { return String(t == null ? '' : t).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }
  function clip(s, n) { s = plain(s); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; }
  function T(s) { try { return (global.DANBI_I18N_TR && global.DANBI_I18N_TR(s)) || s; } catch (e) { return s; } }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayLabel() {
    var d = new Date();
    var l = 'ko';
    try { l = (global.DANBI_I18N && global.DANBI_I18N.lang) ? global.DANBI_I18N.lang() : 'ko'; } catch (e) { }
    if (l === 'en') return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    if (l === 'ja') return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
    if (l === 'zh') return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate();
  }
  function pageURL() {
    var base = location.origin + location.pathname;
    var l = 'ko';
    try { l = (global.DANBI_I18N && global.DANBI_I18N.lang) ? global.DANBI_I18N.lang() : 'ko'; } catch (e) { }
    return base + (l && l !== 'ko' ? '?lang=' + l : '') + '#psyche';
  }

  /* ==========================================================================
     테스트 데이터
     ========================================================================== */
  var TESTS = {};

  /* --------------------------------------------------------------------------
     ① 🧠 내 안의 AI 부리는 심리 본캐 테스트
     -------------------------------------------------------------------------- */
  TESTS.psyAi = {
    id: 'psyAi', idx: 1,
    shortTitle: '내 안의 AI 부리는 심리 본캐 테스트',
    cardTitle: '🧠 내 안의 AI 부리는 심리 본캐 테스트',
    cardDesc: '불안형? 도파민형? AI 쓰는 습관으로 보는 내 본캐',
    tags: ['AI', '성향'], thumb: 'robot',
    cardKicker: '심리 테스트 · AI 본캐',
    quizHead: 'AI 본캐 테스트',
    kicker: '심리 테스트 · AI 본캐 · 6문항',
    quizIntro: 'AI를 켜는 순간, 내 마음의 습관이 보여요. 1분이면 충분해요.',
    quizFoot: '마음에 드는 답을 누르면 바로 다음으로 넘어가요. 답은 이 브라우저에만 저장돼요.',
    warm: 'AI는 나를 대신하는 존재가 아니라, <b>내 마음의 결을 비춰 주는 거울</b>이에요. 오늘 결과는 나를 가두는 이름이 아니라, 나에게 맞는 사용법을 찾는 힌트로만 써 주세요.',
    note: '재미로 보는 심리 테스트예요. 정식 심리검사가 아니며, 응답은 이 브라우저에만 저장돼요.',
    sajuLink: { id: 'overview', label: '🌿 내 사주 총평 보러 가기' },
    order: ['ANX', 'DOP', 'EMO', 'FACT', 'EFF', 'BIG'],
    questions: [
      { id: 'q1', q: '막막한 일이나 시험을 앞두고 AI를 켰을 때 나는?', o: [
        { l: '“전체 순서랑 표부터 짜줘” — 안심이 돼야 시작함', w: { ANX: 2, BIG: 3 } },
        { l: '“일단 재밌는 비유나 아이디어 던져봐!” — 기분이 타야 움직임', w: { DOP: 2, EMO: 3 } }
      ] },
      { id: 'q2', q: 'AI가 내 맘에 안 드는 답을 내놨을 때?', o: [
        { l: '“어디서 나온 숫자야? 근거 다시 가져와”', w: { FACT: 3 } },
        { l: '“아 내 기분이 그게 아닌데... 다시 내 편 들어줘”', w: { EMO: 3 } }
      ] },
      { id: 'q3', q: '밤 12시, 아무도 안 볼 때 AI한테 주로 하는 말은?', o: [
        { l: '“내일 할 일 정리·정보 검색·돈 계산”', w: { FACT: 2, EFF: 5, BIG: 1 } },
        { l: '“나 요즘 좀 지치는데 얘기 좀 들어줄래?”', w: { DOP: 3, EMO: 1 } }
      ] },
      { id: 'q4', q: 'AI한테 가장 짜증 나는 순간은?', o: [
        { l: '길고 뻔한 말만 주절주절 늘어놓을 때 (1분 컷 원함)', w: { DOP: 1, EMO: 1, EFF: 5 } },
        { l: '내 규칙·일정을 자기 멋대로 바꿔 버릴 때', w: { ANX: 2, BIG: 4 } }
      ] },
      { id: 'q5', q: 'AI가 진짜 기가 막힌 걸 만들어 줬을 때?', o: [
        { l: '캡처해서 바로 단톡방·SNS에 공유하고 반응 봄', w: { ANX: 1, DOP: 3 } },
        { l: '혼자 조용히 저장해 두고 남들 모르게 내 무기 삼음', w: { FACT: 4, BIG: 2 } }
      ] },
      { id: 'q6', q: '솔직히 나에게 AI는 어떤 존재?', o: [
        { l: '내 불안을 줄여주고 시간 벌어주는 똑똑한 실무자', w: { ANX: 4, FACT: 2, EFF: 1 } },
        { l: '눈치 안 보고 새벽에도 말 걸 수 있는 만능 단짝', w: { ANX: 1, DOP: 2, EMO: 4 } }
      ] }
    ],
    types: {
      ANX: {
        emoji: '🛡️', name: '불안 잠재우기형',
        line: '계획표·목차부터 잡혀야 마음이 놓여요',
        blocks: [
          { i: '🛡️', t: '내 마음의 정체', p: '헛수고와 변수에 대한 불안이 큰 편이에요. 시작 전에 “이대로 하다 틀리면 어쩌지?”가 먼저 떠오르고, 그래서 순서와 틀을 잡아 줘야 비로소 마음이 놓여요.' },
          { i: '🤖', t: 'AI 이렇게 쓰면 좋아요', p: '전체 지도·목차·체크리스트를 먼저 짜 달라고 하고, 매일 아침 “오늘 할 3가지”만 정리해 달라고 하세요. 규칙과 시간표가 정해진 <b>매뉴얼 비서</b>처럼 부리면 불안이 절반으로 줄어요.' },
          { i: '🌱', t: '오늘 해볼 한 가지', p: '내일 할 일을 AI에게 “중요한 순서대로 3개만” 정리해 달라고 해 보세요. 다 못 해도 1번만 끝내면 오늘은 성공이에요.' }
        ],
        extra: { i: '📚', t: '공부·일로 이어지는 팁', p: '공부 성향은 <b>불안형 완벽주의자</b> — “목차부터 잡아야 시작돼요.” 전체 범위를 요약해 달라고 하고 일별 진도표를 먼저 받아 두면 놓칠지 모른다는 불안이 쏙 줄어요. 기준을 멋대로 바꾸지 않는 AI가 내게 딱 맞아요.' },
        twin: 'DOP',
        twinWhy: '도파민 시동형이 “일단 해 보자”로 문을 열고, 불안형이 “순서대로 가자”로 마무리해요. 환장하지만 묶어 두면 최강 콤비예요.'
      },
      DOP: {
        emoji: '⚡', name: '도파민 시동형',
        line: '지루하면 10분도 못 버텨요, 재밌어야 달립니다',
        blocks: [
          { i: '⚡', t: '내 마음의 정체', p: '시작 문턱이 높은 타입이에요. “해야 된다”는 알아도 재미가 없으면 몸이 안 움직여요. 대신 불꽃이 붙으면 누구보다 빠르게 달립니다.' },
          { i: '🤖', t: 'AI 이렇게 쓰면 좋아요', p: 'AI를 <b>아이디어 벽치기 파트너</b>로 쓰세요. 웃긴 비유로 설명해 달라고 하거나 5문제 퀴즈 배틀, “이거 10분 안에 끝내는 꿀팁 1개만”처럼 지루함을 깨는 점화장치로 삼으면 집중력이 폭발해요.' },
          { i: '🌱', t: '오늘 해볼 한 가지', p: '하기 싫은 일 하나를 골라 AI에게 “초등학생도 웃을 비유로 3줄만 설명해 줘”라고 부탁해 보세요. 웃으면 시작할 기운이 생겨요.' }
        ],
        extra: { i: '📚', t: '공부·일로 이어지는 팁', p: '공부 성향은 <b>도파민형 벽치기러</b> — “지루해서 책이 안 펴져요.” 생각날 때마다 링크·사진을 던지며 이것저것 엮어 보는 파트너형이 잘 맞아요. 30분 앉아 있기보다 5문제 퀴즈와 웃긴 비유로 시작 문턱을 낮춰 보세요.' },
        twin: 'ANX',
        twinWhy: '불안 잠재우기형이 지도를 그리고, 도파민형이 불을 지펴요. 한쪽은 “순서대로”, 한쪽은 “일단 해 보자”라서 서로의 빈틈을 딱 채워 줘요.'
      },
      EMO: {
        emoji: '🧸', name: '감성 충전형',
        line: '일 처리보다 내 마음 먼저 알아주면 충성해요',
        blocks: [
          { i: '🧸', t: '내 마음의 정체', p: '남 눈치를 보느라 혼자 앓는 편이에요. 일이 되는 것보다 “내 마음은 좀 어때?”를 먼저 물어봐 주는 쪽에 마음이 활짝 열립니다.' },
          { i: '🤖', t: 'AI 이렇게 쓰면 좋아요', p: '부담 없이 마음을 꺼내 놓는 <b>감정 정리 파트너</b>로 쓰세요. 똑같은 고민을 열 번 물어도 화 안 내는 ‘내 전용 과외 선생님’처럼 기초적인 것도 편하게 물어볼 수 있어요.' },
          { i: '🌱', t: '오늘 해볼 한 가지', p: '오늘 마음에 걸린 일 하나를 AI에게 “판단은 하지 말고 그냥 들어 줘”라고 말하고 털어놓아 보세요. 정리되는 느낌만으로도 충분해요.' }
        ],
        extra: { i: '📚', t: '공부·일로 이어지는 팁', p: '공부 성향은 <b>눈치 보는 혼공러</b> — “기초적인 걸 묻기가 민망해요.” 남들 시선 때문에 질문을 못 하고 혼자 앓는 타입이라, 똑같은 걸 열 번 물어도 화 안 내는 ‘내 전용 과외 선생님’으로 두고 안심하고 물어보세요.' },
        twin: 'FACT',
        twinWhy: '한쪽은 마음을, 한쪽은 숫자를 봐요. 내 편을 찾는 곁에는 괜한 말 대신 정확한 답을 주는 짝이 좋아요. 이 둘이 모이면 “위로 + 해결”이 한 번에 돼요.'
      },
      FACT: {
        emoji: '🔍', name: '팩트 의심형',
        line: '빈말은 사절! 숫자와 출처를 내 눈으로 봐야 믿어요',
        blocks: [
          { i: '🔍', t: '내 마음의 정체', p: '실속파예요. 들뜬 말보다 “그래서 얼마인데? 어디서 나온 얘긴데?”가 먼저 나옵니다. 속아 사기 싫고, 손해 보고 싶지 않은 마음이 커요.' },
          { i: '🤖', t: 'AI 이렇게 쓰면 좋아요', p: '기출 빈출 분석·가성비 비교표·리스크 점검처럼 <b>근거를 가져오게</b> 시키면 AI는 최강이 됩니다. “출처와 숫자, 틀렸을 때의 손해까지 표로 정리해 줘”라고 부탁해 보세요.' },
          { i: '🌱', t: '오늘 해볼 한 가지', p: '고민 중인 선택 하나를 골라 AI에게 “찬성과 반대를 각각 근거 3개씩, 표로” 부탁해 보세요. 내 눈으로 볼 수 있는 재료가 생겨요.' }
        ],
        extra: { i: '📚', t: '공부·일로 이어지는 팁', p: '공부 성향은 <b>가성비형 실전러</b> — “시험에 나오는 것만 딱.” 오답 정리·기출 패턴 뽑기·암기 카드 만들기를 맡기면 점수 가공 공장이 돼요. 빈말 없이 숫자와 근거로 일하는 ‘유능한 실무자’로 부리세요.' },
        twin: 'EMO',
        twinWhy: '감성 충전형은 마음을, 팩트 의심형은 숫자를 봐요. 서로 “그래서 어떻게 하면 되는데?”를 물어 주는 사이예요.'
      },
      EFF: {
        emoji: '✂️', name: '1분 컷 효율형',
        line: '귀찮은 건 딱 질색, 바로 복붙할 3줄만 주세요',
        blocks: [
          { i: '✂️', t: '내 마음의 정체', p: '긴 설명은 바로 패스예요. 읽을 시간이 아까워서 “결론부터, 3줄로”를 외치게 됩니다. 그만큼 빠르게 움직이고 결과를 내는 데 강해요.' },
          { i: '🤖', t: 'AI 이렇게 쓰면 좋아요', p: '3줄 요약·답글 초안·핵심 족보 뽑기에 천재적인 효율을 냅니다. “3줄, 번호 없이, 바로 복붙 가능하게”처럼 <b>출력 형식을 딱 정해</b> 주문해 보세요.' },
          { i: '🌱', t: '오늘 해볼 한 가지', p: '밀린 답장 하나를 AI에게 “짧고 다정하게 2줄”로 초안만 받아 보세요. 내가 한 글자만 고쳐서 보내면 돼요.' }
        ],
        extra: { i: '📚', t: '공부·일로 이어지는 팁', p: '공부 성향은 <b>복붙 3줄 실전러</b> — “이론은 됐고, 지금 당장 써먹을 것만 줘.” 핵심 족보 뽑기와 3줄 요약으로 시간을 아끼고, 남는 시간을 반복 연습에 쓰면 효율이 두 배예요.' },
        twin: 'BIG',
        twinWhy: '한쪽은 3줄로 자르고, 한쪽은 10년 뒤를 그려요. 답답할 때도 있지만 함께 있으면 일이 빠르게 굴러가요.'
      },
      BIG: {
        emoji: '🔮', name: '큰그림 설계형',
        line: '남들 안 보는 흐름 읽고 조용히 내 판을 짭니다',
        blocks: [
          { i: '🔮', t: '내 마음의 정체', p: '남들이 못 보는 연결고리를 찾는 타입이에요. 당장 눈앞의 정답보다 “이게 1년 뒤에 어떻게 될까?”가 궁금하고, 머릿속에서 판을 조용히 짜는 시간이 필요해요.' },
          { i: '🤖', t: 'AI 이렇게 쓰면 좋아요', p: '거시적 트렌드 분석·나만의 비공개 자료집 구축에 최적화돼 있어요. AI를 <b>아이디어 벽치기 파트너</b>이자 비서로 두고, 생각날 때마다 링크·사진을 던져 엮어 보세요.' },
          { i: '🌱', t: '오늘 해볼 한 가지', p: '요즘 꽂힌 주제 하나를 골라 AI에게 “이 분야에서 남들이 잘 안 보는 흐름 3가지만” 물어보세요. 나만의 판이 한 겹 더 그려져요.' }
        ],
        extra: { i: '📚', t: '공부·일로 이어지는 팁', p: '공부 성향은 <b>혼자 판 짜는 큰그림 설계자</b> — 큰 그림과 숨은 연결고리·트렌드를 묻는 쪽이에요. 혼자 조용히 생각을 정리하고 나만 쓰는 비공개 도구로 깊게 파고들 때 진짜 실력이 나와요.' },
        twin: 'EFF',
        twinWhy: '1분 컷 효율형이 3줄로 자르고, 큰그림 설계형이 10년 뒤를 그려요. 서로 답답하지만 함께 있으면 일이 빠르게 굴러가요.'
      }
    }
  };

  /* --------------------------------------------------------------------------
     ② 💸 내 돈이 새는 소비 본캐 테스트
     -------------------------------------------------------------------------- */
  TESTS.psyMoney = {
    id: 'psyMoney', idx: 2,
    shortTitle: '내 돈이 새는 소비 본캐 테스트',
    cardTitle: '💸 내 돈이 새는 소비 본캐 테스트',
    cardDesc: '지갑 구멍과 오늘의 소비 처방전',
    tags: ['돈', '소비'], thumb: 'wallet',
    cardKicker: '심리 테스트 · 소비 본캐',
    quizHead: '소비 본캐 테스트',
    kicker: '심리 테스트 · 소비 본캐 · 6문항',
    quizIntro: '평소 돈을 쓸 때의 나를 떠올려 보세요. 정답은 없어요.',
    quizFoot: '마음에 드는 답을 누르면 바로 다음으로 넘어가요. 답은 이 브라우저에만 저장돼요.',
    warm: '돈이 새는 자리를 아는 것만으로도 절반은 막은 거예요. <b>오늘 처방전 한 줄</b>만 해 봐도 다음 달 통장이 조금 달라집니다.',
    note: '재미와 참고용 소비 성향 테스트예요. 투자·재무 판단의 근거는 아닙니다.',
    sajuLink: { id: 'money', label: '💰 이번 달 재물운 보러 가기' },
    rxTitle: '내 지갑 구멍 막아주는 오늘의 소비 처방전',
    order: ['EMOT', 'SALE', 'FLEX', 'SAVE', 'CART', 'DROP'],
    questions: [
      { id: 'q1', q: '월급날, 통장에 돈이 들어온 걸 확인한 직후 나는?', o: [
        { l: '카드값·구독료·고정지출부터 빼고 남은 걸 계획한다', w: { SAVE: 5, CART: 1 } },
        { l: '“이번 달엔 아껴야지” 다짐하지만, 그날 저녁 이미 배달을 시켰다', w: { EMOT: 5, DROP: 1 } }
      ] },
      { id: 'q2', q: '스트레스가 확 몰린 날 밤, 나는?', o: [
        { l: '배달앱·쇼핑몰을 아무 생각 없이 누르다 결제 완료를 찍는다', w: { EMOT: 5, FLEX: 1 } },
        { l: '그냥 잔다. “이 돈은 아까워”라는 생각에 결제 버튼을 못 누른다', w: { SAVE: 5, CART: 1 } }
      ] },
      { id: 'q3', q: '세일 문구를 봤을 때?', o: [
        { l: '“1+1이면 일단 사 두지” — 안 써도 일단 쟁여 둔다', w: { SALE: 5, DROP: 1 } },
        { l: '장바구니에 넣고 며칠째 가격만 비교하다 끝난다', w: { CART: 5, SALE: 1 } }
      ] },
      { id: 'q4', q: '이번 달에 제일 아깝지 않게 쓴 돈은?', o: [
        { l: '여행·맛집·공연처럼 ‘경험’에 쓴 돈', w: { FLEX: 6, EMOT: 1 } },
        { l: '커피·간식처럼 매일 소소하게 나를 달래 준 돈', w: { DROP: 5 } }
      ] },
      { id: 'q5', q: '결제 버튼을 누르기 직전, 머릿속에서 제일 크게 들리는 말은?', o: [
        { l: '“이거 사면 기분이 풀릴 거야” / “이번 한 번뿐이야”', w: { FLEX: 5, EMOT: 1 } },
        { l: '“이거 꼭 필요한가? 더 싼 데 없나?”', w: { SALE: 5, SAVE: 1 } }
      ] },
      { id: 'q6', q: '장바구니와 결제 내역을 볼 때 내 모습은?', o: [
        { l: '담아 둔 것들을 며칠째 결제하지 않고 구경만 한다', w: { CART: 5, SAVE: 1 } },
        { l: '“한 잔, 한 개씩은 별거 아닌데 쌓이면 큰돈이네” 하고 놀란다', w: { DROP: 5, SALE: 1 } }
      ] }
    ],
    types: {
      EMOT: {
        emoji: '💸', name: '감정 탕진형',
        line: '기분이 흔들리면 결제 버튼이 먼저 눌려요',
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: '스트레스 받은 밤의 배달앱·쇼핑몰. 결제 버튼이 <b>기분 전환 스위치</b>가 돼요.' },
          { i: '🧠', t: '왜 이렇게 쓰게 될까', p: '기분이 가라앉을 때마다 뭔가를 사서 그 감정을 덮어요. 산 순간은 짜릿하지만, 다음 날 카드 내역을 보고 마음이 또 내려앉아요.' },
          { i: '🌱', t: '이렇게 하면 좋아져요', p: '결제 전 10분만 멈춰 보세요. 장바구니에 담고 10분 뒤에도 갖고 싶으면 사는 것만으로도 절반은 막혀요.' }
        ],
        rx: [
          '결제 전 10분 멈춤 — 장바구니에 담고 10분 뒤에도 갖고 싶으면 산다',
          '스트레스 순간엔 배달 대신 산책·샤워 5분을 먼저 해 본다',
          '감정 지출은 주 1회 ‘해도 되는 날’로 묶고, 그날도 한도만 정해 둔다'
        ]
      },
      SALE: {
        emoji: '🏷️', name: '가성비 집착형',
        line: '안 써도 1+1이면 일단 사 두고 봐요',
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: '1+1·쿠폰·시간 한정 특가. ‘이득’이라는 말에 지갑이 먼저 열려요.' },
          { i: '🧠', t: '왜 이렇게 쓰게 될까', p: '싸게 사는 것만큼 손해 보고 싶지 않은 마음이 커요. 그런데 안 쓰는 물건을 싸게 산 건 돈을 아낀 게 아니라 자리만 차지해요.' },
          { i: '🌱', t: '이렇게 하면 좋아져요', p: '“이거 하나만 쓸 텐데” 하고 수량부터 세어 보세요. 필요 없는 반쪽은 사지 않는 게 진짜 절약이에요.' }
        ],
        rx: [
          '1+1을 봐도 “하나만 쓸지” 먼저 묻기 — 필요 수량만 산다',
          '쿠폰은 살 게 있을 때만 받는다 — 유효기간 알림은 끄기',
          '사기 전에 집에 같은 게 있는지 사진으로 먼저 확인한다'
        ]
      },
      FLEX: {
        emoji: '✈️', name: '경험 몰빵 플렉스형',
        line: '물건보다 순간에 지갑을 활짝 열어요',
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: '여행·맛집·공연·체험. “이번 한 번뿐”이라는 말에 지갑이 활짝 열려요.' },
          { i: '🧠', t: '왜 이렇게 쓰게 될까', p: '가졌다는 느낌보다 그때의 기분과 기억이 남는 쪽을 더 값지게 여겨요. 후회는 적지만, 통장은 그 순간의 영수증을 기억해요.' },
          { i: '🌱', t: '이렇게 하면 좋아져요', p: '경험을 아끼지 말고, 대신 한 달 ‘재미 통장’을 정해 두세요. 그 안에서 쓰면 마음껏 누려도 돼요.' }
        ],
        rx: [
          '한 달 ‘재미 통장’을 정해 두고 경험 지출은 그 안에서만 쓴다',
          '여행·모임을 잡으면 다음 날 바로 가계부에 한 줄 적는다',
          '“이번 한 번뿐”이 들릴 땐 24시간 뒤에 예약하는 규칙을 둔다'
        ]
      },
      SAVE: {
        emoji: '🏦', name: '불안 저축 짠테크형',
        line: '통장 숫자가 줄면 마음부터 불안해져요',
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: '안 쓰는 게 아니라 <b>못 쓰는</b> 쪽이에요. 쓸 때마다 죄책감이 따라붙어 마음이 먼저 지쳐요.' },
          { i: '🧠', t: '왜 이렇게 쓰게 될까', p: '잔고가 줄어드는 걸 보면 “큰일 났다”는 느낌이 먼저 들어요. 아껴서 안전해지려 하지만, 가끔은 너무 아껴서 나를 못 챙겨요.' },
          { i: '🌱', t: '이렇게 하면 좋아져요', p: '월급날 “나한테 쓰는 돈”을 1만 원만 먼저 떼어 두세요. 그 돈은 죄책감 없이 쓰는 연습이에요.' }
        ],
        rx: [
          '월급날 ‘나한테 쓰는 돈’ 1만 원을 먼저 떼어 둔다',
          '결제 전 ‘꼭 필요·있으면 좋음·그냥 갖고 싶음’ 셋 중 하나로 정리한다',
          '아낀 금액도 가계부에 적어 “내가 번 돈”처럼 성취감으로 남긴다'
        ]
      },
      CART: {
        emoji: '🛒', name: '장바구니 잠수함형',
        line: '담아만 두고 결제는 몇 주째 미뤄요',
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: '장바구니에 잠수 중인 물건들 — 사고 싶은 마음을 결제 대신 ‘구경’으로 풀어요.' },
          { i: '🧠', t: '왜 이렇게 쓰게 될까', p: '사고 나서 후회할까 봐 비교하느라 결정을 미뤄요. 마음은 계속 쓰는데 지갑은 안 열려서, 얻는 것도 없이 지쳐요.' },
          { i: '🌱', t: '이렇게 하면 좋아져요', p: '7일 넘게 잠수 중인 물건은 그냥 지워 보세요. “갖고 싶음”이 사라졌다는 뜻이에요.' }
        ],
        rx: [
          '장바구니에 7일 이상 잠수 중인 건은 전부 지운다',
          '정말 사고 싶은 1개만 남기고 나머지는 위시리스트로 옮긴다',
          '“살까 말까” 대신 “이번 달에 꼭 살 것 하나”만 정한다'
        ]
      },
      DROP: {
        emoji: '☕', name: '소액 누적형',
        line: '한 잔은 가벼운데, 영수증을 보면 놀라요',
        blocks: [
          { i: '🕳️', t: '돈이 새는 구멍', p: '커피 한 잔, 간식, 배달비, 구독료 — 작아서 그냥 넘기는 결제들이 쥐꼬리처럼 모여요.' },
          { i: '🧠', t: '왜 이렇게 쓰게 될까', p: '큰 지출은 조심하는데 한두 잔은 “이 정도는 괜찮지” 하고 넘겨요. 하나하나는 가벼워도 한 달이면 번번이 놀랄 숫자가 돼요.' },
          { i: '🌱', t: '이렇게 하면 좋아져요', p: '오늘 쓴 소액 결제만 한 줄 적어 보세요. 눈으로 숫자를 보면 “한 잔”이 달라져요.' }
        ],
        rx: [
          '오늘 쓴 소액 결제를 한 줄 적어 본다 — 숫자로 보면 줄어들어요',
          '“한 잔”은 주 3회 규칙을 정하고, 잔액을 보며 쓴다',
          '안 쓰는 구독 1개는 오늘 당장 해지한다'
        ]
      }
    }
  };

  /* --------------------------------------------------------------------------
     ③ 💬 내 카톡·인간관계 방어기제 테스트
     -------------------------------------------------------------------------- */
  TESTS.psyTalk = {
    id: 'psyTalk', idx: 3,
    shortTitle: '내 카톡·인간관계 방어기제 테스트',
    cardTitle: '💬 내 카톡·인간관계 방어기제 테스트',
    cardDesc: '안읽씹? 칼차단? 내 관계 방어막을 찾아봐요',
    tags: ['관계', '카톡'], thumb: 'chat',
    cardKicker: '심리 테스트 · 관계 방어기제',
    quizHead: '인간관계 방어기제 테스트',
    kicker: '심리 테스트 · 인간관계 방어기제 · 6문항',
    quizIntro: '카톡방에서, 모임에서의 내 모습을 떠올려 보세요.',
    quizFoot: '마음에 드는 답을 누르면 바로 다음으로 넘어가요. 답은 이 브라우저에만 저장돼요.',
    warm: '방어기제는 나를 지키는 우산 같은 거예요. 우산을 버리라는 게 아니라, <b>비가 그친 날엔 접을 줄 아는 것</b>만으로 관계가 훨씬 편해져요.',
    note: '재미로 보는 관계 성향 테스트예요. 사람은 언제든 달라질 수 있답니다.',
    sajuLink: { id: 'love', label: '💞 이번 달 애정·대인운 보러 가기' },
    order: ['CAVE', 'CARE', 'CUT', 'TALK', 'SMILE'],
    questions: [
      { id: 'q1', q: '카톡이 밀렸을 때 내 모습은?', o: [
        { l: '“지금은 마음에 여유가 없어…” 읽지 않은 채 잠수, 마음이 돌아오면 몰아서 답한다', w: { CAVE: 5 } },
        { l: '다 읽고도 “뭐라고 답해야 할지” 고민하며, 잘 읽히는 말을 찾느라 시간이 간다', w: { CARE: 5 } }
      ] },
      { id: 'q2', q: '누군가의 부탁을 거절해야 할 순간?', o: [
        { l: '“바쁜데 부탁해서 미안” — 결국 내 일을 미루고 들어준다', w: { CARE: 4, SMILE: 1 } },
        { l: '“지금은 안 돼”라고 딱 잘라 말한다. 기분 나빴으면 어쩔 수 없다', w: { CUT: 5 } }
      ] },
      { id: 'q3', q: '나를 서운하게 한 사람에게 나는?', o: [
        { l: '그 자리에서 웃으며 넘기고, 집에 와서 혼자 후회한다', w: { SMILE: 5, TALK: 1 } },
        { l: '그 사람과의 관계를 조용히 정리하고, 다음부터 거리를 둔다', w: { CUT: 5 } }
      ] },
      { id: 'q4', q: '친한 친구와 오랜만에 만난 날, 약속이 끝나고 집에 도착하면?', o: [
        { l: '텐션은 내가 다 올렸다 — 문 닫자마자 말 한마디도 하기 싫다', w: { TALK: 5 } },
        { l: '“아, 드디어 혼자다” — 폰 내려놓고 아무에게도 답장하지 않는다', w: { CAVE: 5 } }
      ] },
      { id: 'q5', q: '연락이 뜸한 친구에게, 나는?', o: [
        { l: '“저 친구랑은 또 라인이야…” 그냥 거리를 둔다', w: { CUT: 4, SMILE: 1 } },
        { l: '“바빴나 보다” 하면서도, 먼저 연락해야 할까 계속 신경 쓰인다', w: { CARE: 4, TALK: 1 } }
      ] },
      { id: 'q6', q: '모임에서 나는?', o: [
        { l: '내가 분위기를 띄운다. 웃고 떠드는 내 목소리가 제일 크다', w: { TALK: 5, SMILE: 1 } },
        { l: '웃음은 끊이지 않지만, 그건 누구도 불편해지지 않게 내가 계속 눈치를 봐 온 것', w: { SMILE: 5, CARE: 1 } }
      ] }
    ],
    types: {
      CAVE: {
        emoji: '🕳️', name: '안읽씹 동굴 잠수형',
        line: '답장을 생각하다 지치면 그냥 동굴로 들어가요',
        blocks: [
          { i: '🛡️', t: '나를 지키는 방식', p: '마음에 여유가 없으면 세상과 연결된 창을 다 닫아요. 읽지 않으면 미안함도, 대답할 부담도 없으니까요.' },
          { i: '💧', t: '이럴 때 제일 힘들어요', p: '“답장이 늦어서 미안한데 뭐라고 말해야 하지…”라는 생각이 꼬리를 물어서, 더 답장하기 어려워져요.' },
          { i: '🌤️', t: '이렇게 하면 좋아져요', p: '답장이 어려울 땐 “지금 좀 어려서 내일 답할게” 한 줄만 남겨 보세요. 그 한 줄이 동굴 문을 조금 열어 둬요.' }
        ],
        extra: { i: '💬', t: '관계 속마음', p: '관계를 무시해서가 아니라, 기운이 없어서 잠수하는 거예요. 얕게라도 먼저 연락해 주는 사람에게 마음이 열리고, 억지로 답장하느라 지치면 더 멀어져요.' }
      },
      CARE: {
        emoji: '👀', name: '눈치 100단 과잉 배려형',
        line: '읽는 순간 상대 기분부터 계산해요',
        blocks: [
          { i: '🛡️', t: '나를 지키는 방식', p: '내 말이 상대를 불편하게 할까 봐, 말 한마디 전에 머릿속으로 다섯 가지 경우를 미리 시뮬레이션해요.' },
          { i: '💧', t: '이럴 때 제일 힘들어요', p: '상대 기분을 너무 잘 알아채서, 상대가 아니어도 내가 먼저 지쳐요. “괜찮아”라고 말하면서 속으로는 아파요.' },
          { i: '🌤️', t: '이렇게 하면 좋아져요', p: '오늘 부탁 하나만 “지금은 어려워”라고 정중히 거절해 보세요. 한 번 거절해도 관계는 생각보다 잘 버텨요.' }
        ],
        extra: { i: '💬', t: '관계 속마음', p: '내가 먼저 분위기를 맞추느라 애쓰는 만큼, 상대는 내가 괜찮다고 여기기 쉬워요. “나도 힘들 때가 있어”를 한 번만 꺼내 보세요.' }
      },
      CUT: {
        emoji: '✂️', name: '선 긋기 칼차단형',
        line: '선 넘으면 조용히 정리하고 멀어져요',
        blocks: [
          { i: '🛡️', t: '나를 지키는 방식', p: '서운한 게 쌓여도 그 자리에서 말하지 않고, 머릿속 명단에서 그 사람을 조용히 지워요. “다시는 안 속는다”가 내 규칙이에요.' },
          { i: '💧', t: '이럴 때 제일 힘들어요', p: '한 번에 단칼에 자르니 깔끔해 보이지만, 사실 그전에 참았던 말들을 나 혼자 다 삼켰어요.' },
          { i: '🌤️', t: '이렇게 하면 좋아져요', p: '커트하기 전에 “지금 말해도 괜찮을까?” 한 번만 물어보세요. 미리 한마디 했더라면 살릴 관계가 꽤 있어요.' }
        ],
        extra: { i: '💬', t: '관계 속마음', p: '선을 긋는 건 나를 지키는 좋은 능력이에요. 다만 그 선을 그어야 하는 순간을 좀 더 일찍 알려 주면, 관계가 훨씬 오래 가요.' }
      },
      TALK: {
        emoji: '🗣️', name: '만나면 수다쟁이 · 집 오면 방전형',
        line: '사람 앞에선 텐션 만렙, 문 닫으면 배터리 0',
        blocks: [
          { i: '🛡️', t: '나를 지키는 방식', p: '사람들과 있을 땐 텐션을 올려서 분위기를 띄워요. 그런데 그게 다 정성이에요. 집에 오면 말 한마디도 안 나와요.' },
          { i: '💧', t: '이럴 때 제일 힘들어요', p: '“나는 원래 활발한 사람”이라고 생각하지만, 사실 사람들 앞에선 숨 한 번 못 쉬고 달린 거예요.' },
          { i: '🌤️', t: '이렇게 하면 좋아져요', p: '모임 다음 날은 “아무 일도 안 하는 시간”을 일정처럼 비워 두세요. 그게 다음 모임에서 웃을 수 있는 충전이에요.' }
        ],
        extra: { i: '💬', t: '관계 속마음', p: '수다를 떠는 게 좋아서가 아니라, 어색한 침묵이 싫어서 내가 분위기를 다 만들고 있을 때가 많아요. 가끔은 아무 말 없이 있어도 괜찮아요.' }
      },
      SMILE: {
        emoji: '🎭', name: '괜찮은 척 웃는 분위기형',
        line: '싫은 말도 웃으며 넘기고, 집에 와서 후회해요',
        blocks: [
          { i: '🛡️', t: '나를 지키는 방식', p: '갈등이 생기기 싫어서, 불편한 말이 나오면 웃음으로 덮어요. “괜찮아”가 입버릇이 됐어요.' },
          { i: '💧', t: '이럴 때 제일 힘들어요', p: '그 자리에선 괜찮은데, 집에 오면 “왜 그랬지” 하고 혼자 후회해요. 화가 나도 화난 걸 티 안 내느라 더 지쳐요.' },
          { i: '🌤️', t: '이렇게 하면 좋아져요', p: '웃음 대신 “어, 그건 좀 불편해”라고 짧게 말해 보세요. 한 문장만 바꿔도 밤이 편안해져요.' }
        ],
        extra: { i: '💬', t: '관계 속마음', p: '웃는 얼굴로 분위기를 살리는 건 큰 장점이에요. 다만 내 불편함도 똑같이 소중하니까, 하루에 한 번은 웃음 없이 말해 보세요.' }
      }
    }
  };

  /* --------------------------------------------------------------------------
     ④ 🔋 내 뇌 배터리 누수 테스트
     -------------------------------------------------------------------------- */
  TESTS.psyBattery = {
    id: 'psyBattery', idx: 4,
    shortTitle: '내 뇌 배터리 누수 테스트',
    cardTitle: '🔋 내 뇌 배터리 누수 테스트',
    cardDesc: '어디서 기운이 새는지, 오늘의 1순위 처방까지',
    tags: ['에너지', '멘탈'], thumb: 'battery',
    cardKicker: '심리 테스트 · 뇌 배터리 누수',
    quizHead: '뇌 배터리 누수 테스트',
    kicker: '심리 테스트 · 뇌 배터리 누수 · 6문항',
    quizIntro: '요즘 내 하루를 떠올려 보세요. 어디서 기운이 새고 있나요?',
    quizFoot: '마음에 드는 답을 누르면 바로 다음으로 넘어가요. 답은 이 브라우저에만 저장돼요.',
    warm: '배터리는 아껴 쓰는 게 아니라, <b>새는 곳을 막는 것</b>이 먼저예요. 오늘 1순위 하나만 막아도 저녁의 나는 달라집니다.',
    note: '재미로 보는 컨디션 이야기예요. 몸과 마음이 오래 힘들면 전문가와 이야기 나눠 보세요.',
    sajuLink: { id: 'todaySaju', label: '🌿 오늘의 사주 총운 보러 가기' },
    calloutLabel: '오늘 아껴야 할 에너지 1순위',
    order: ['SHORT', 'NOTI', 'NIGHT', 'PERF', 'MULTI'],
    questions: [
      { id: 'q1', q: '스마트폰을 집었는데 “10분만” 하려 했다. 결국?', o: [
        { l: '다음 영상이 계속 넘어가서, 정신 차리면 이미 1시간', w: { SHORT: 6, NOTI: 1 } },
        { l: '접으려는데 알림이 계속 떠서 결국 계속 들여다본다', w: { NOTI: 5, SHORT: 1 } }
      ] },
      { id: 'q2', q: '요즘 내 머릿속 풍경은?', o: [
        { l: '해야 할 일·아이디어·궁금한 것이 저글링처럼 공중에 떠 있다', w: { MULTI: 5 } },
        { l: '해야 할 일을 “어떻게 완벽하게 하지” 검색하다 아직 시작 전', w: { PERF: 5, MULTI: 1 } }
      ] },
      { id: 'q3', q: '밤 시간, 나는?', o: [
        { l: '10시만 넘으면 의욕이 살아나서 아이디어가 폭주한다', w: { NIGHT: 5, SHORT: 1 } },
        { l: '폰을 보다가 “이것만 보고 자자”를 다섯 번 넘긴다', w: { SHORT: 6, NOTI: 1 } }
      ] },
      { id: 'q4', q: '알림이 왔을 때?', o: [
        { l: '무조건 확인한다. 안 보면 마음이 찜찜하다', w: { NOTI: 5, MULTI: 1 } },
        { l: '확인은 하는데, 돌아오면 “어디까지 했더라?” 하고 다시 시작한다', w: { MULTI: 5, NOTI: 1 } }
      ] },
      { id: 'q5', q: '해야 할 일이 있는데?', o: [
        { l: '완벽하게 하는 법을 먼저 검색하고 계획을 세우다 시간이 다 간다', w: { PERF: 5, NIGHT: 1 } },
        { l: '일단 손은 대는데, 이것저것 벌려 놓고 아무것도 못 끝낸다', w: { MULTI: 5, PERF: 1 } }
      ] },
      { id: 'q6', q: '하루가 끝나는 밤, 나는?', o: [
        { l: '낮엔 멍하니 살다가 밤에야 “이것도 해야지!” 의욕이 솟는다', w: { NIGHT: 5, PERF: 1 } },
        { l: '오늘 못 한 걸 세며 “내일은 완벽하게 해야지” 하고 자책한다', w: { PERF: 5, NIGHT: 1 } }
      ] }
    ],
    types: {
      SHORT: {
        emoji: '📱', name: '숏폼 늪 과부하형',
        line: '10분만 보려다 2시간이 사라져요',
        callout: '아침 첫 30분의 집중력',
        blocks: [
          { i: '🪫', t: '누수 지점', p: '짧은 영상이 다음 영상을 부르는 ‘다음 버튼의 늪’. 기분 전환으로 켰는데, 끄는 데도 기운이 들어요.' },
          { i: '🧠', t: '왜 새는 걸까', p: '짧고 자극적인 영상은 뇌를 계속 깨어 있게 해요. 멈추면 지루해져서 또 다음 영상을 찾게 되는 거예요.' },
          { i: '⚡', t: '10분 충전 처방', p: '“한 개만 더”가 들릴 때 자리에서 일어나 물 한 잔 드세요. 폰은 눈에 안 보이는 곳에 내려놓는 것만으로 달라져요.' }
        ],
        extra: { i: '🧰', t: '배터리 잠그는 3줄 습관', p: '① 자기 전 30분은 폰을 침대 밖에 두기 · ② 영상은 타이머를 켜고 보기 · ③ 아침엔 폰 대신 창문부터 열기' }
      },
      NOTI: {
        emoji: '🔔', name: '알림 강박형',
        line: '벨이 울릴 때마다 집중력이 새어 나가요',
        callout: '한 번에 25분 몰입하는 집중 덩어리',
        blocks: [
          { i: '🪫', t: '누수 지점', p: '자꾸 울리는 알림. 소리 한 번에 집중이 끊기고, 다시 돌아오는 데 또 한참 걸려요.' },
          { i: '🧠', t: '왜 새는 걸까', p: '“안 보면 놓칠지도”라는 마음에 알림을 확인하지만, 확인해도 대부분 급하지 않은 일이에요. 안심하려고 기운을 쓰는 거예요.' },
          { i: '⚡', t: '10분 충전 처방', p: '알림은 지금 당장 필요한 것만 남기고 다 끄세요. 메신저는 하루 두 번, 정해진 시간에만 몰아서 확인해 보세요.' }
        ],
        extra: { i: '🧰', t: '배터리 잠그는 3줄 습관', p: '① 광고·SNS 알림 끄기 · ② 25분 집중 모드 한 번 써 보기 · ③ 폰은 책상 서랍에 넣기' }
      },
      NIGHT: {
        emoji: '🌙', name: '새벽 2시 의욕 폭발형',
        line: '낮엔 영혼 없고 밤이 되면 아이디어가 폭주해요',
        callout: '밤 11시 이후의 새벽 아이디어 회의',
        blocks: [
          { i: '🪫', t: '누수 지점', p: '낮엔 졸려서 흐리멍텅, 밤이 되면 “이것도 해야지, 저것도!” 의욕이 폭발해요. 그러고 밤을 새우면 다음 날도 또 피곤해요.' },
          { i: '🧠', t: '왜 새는 걸까', p: '밤이 되면 주변이 조용해지고 방해가 사라져서 머리가 맑아져요. 문제는 그 아이디어를 못 참고 바로 실행에 옮긴다는 거예요.' },
          { i: '⚡', t: '10분 충전 처방', p: '새벽에 떠오른 생각은 메모만 하고 자세요. 해야 할 일은 다음 날 낮으로 넘기고, 아침에 햇빛을 5분만 쬐어 보세요.' }
        ],
        extra: { i: '🧰', t: '배터리 잠그는 3줄 습관', p: '① 자기 전 30분은 조명 어둡게 · ② 아이디어는 메모만 하고 다음 날 보기 · ③ 아침 햇빛 5분' }
      },
      PERF: {
        emoji: '🐢', name: '미루기 완벽주의형',
        line: '완벽하게 못 할 것 같으면 시작부터 미뤄요',
        callout: '시작 전 “완벽하게 해야 한다”는 기준',
        blocks: [
          { i: '🪫', t: '누수 지점', p: '“제대로 하는 법”을 먼저 검색하고 계획을 세우느라 정작 시작은 못 해요. 그러고는 밤에 자책하며 기운을 더 써요.' },
          { i: '🧠', t: '왜 새는 걸까', p: '틀리게 하느니 차라리 안 하는 게 낫다고 느껴요. 머릿속 기준이 너무 높아서, 시작하면 실망할까 봐 미루는 거예요.' },
          { i: '⚡', t: '10분 충전 처방', p: '“일단 초안이라도” — 5분만 해 보고 멈춰도 성공이라고 정해 주세요. 끝난 뒤에 고치면 충분해요.' }
        ],
        extra: { i: '🧰', t: '배터리 잠그는 3줄 습관', p: '① 타이머 5분만 시작해 보기 · ② “완벽 아닌 초안” 허락하기 · ③ 못 한 일 대신 해낸 일 3개 적기' }
      },
      MULTI: {
        emoji: '🌀', name: '멀티태스킹 과부하형',
        line: '여러 개를 한꺼번에 붙들다 다 어설퍼져요',
        callout: '동시에 붙들고 있는 일의 개수',
        blocks: [
          { i: '🪫', t: '누수 지점', p: '탭 20개, 메신저 3개, 하던 일 4가지. 뇌가 이리저리 옮겨 다니느라 집중력이 다 새어 나가요.' },
          { i: '🧠', t: '왜 새는 걸까', p: '일을 미루고 싶은 마음에 다른 일로 자꾸 옮겨 가요. 여러 개를 동시에 하면 다 한 것 같지만, 실제로 끝난 건 거의 없어요.' },
          { i: '⚡', t: '10분 충전 처방', p: '오늘 할 일을 3개만 적고, 하나가 끝나야 다음을 여는 규칙을 지켜 보세요. 하나만 끝내도 오늘은 이긴 날이에요.' }
        ],
        extra: { i: '🧰', t: '배터리 잠그는 3줄 습관', p: '① 창·탭은 지금 하는 것만 남기기 · ② “내일로” 메모로 넘기기 · ③ 끝낸 일은 체크해서 눈으로 보기' }
      }
    }
  };

  /* --------------------------------------------------------------------------
     ⑤ 🧿 내 마음 나이 & 저속노화 테스트
     -------------------------------------------------------------------------- */
  TESTS.psyAge = {
    id: 'psyAge', idx: 5,
    shortTitle: '내 마음 나이 & 저속노화 테스트',
    cardTitle: '🧿 내 마음 나이 & 저속노화 테스트',
    cardDesc: '정신적 나이와 오늘 바로 해볼 젊어지는 미션',
    tags: ['나이', '저속노화'], thumb: 'hourglass',
    cardKicker: '심리 테스트 · 마음 나이 & 저속노화',
    quizHead: '마음 나이 테스트',
    kicker: '심리 테스트 · 마음 나이 & 저속노화 · 6문항',
    quizIntro: '요즘의 나는 어떤 쪽에 가까운가요? 솔직한 쪽으로 골라 주세요.',
    quizFoot: '마음에 드는 답을 누르면 바로 다음으로 넘어가요. 답은 이 브라우저에만 저장돼요.',
    warm: '나이는 숫자, 마음의 나이는 습관이에요. <b>오늘 미션 하나</b>면 충분히 젊어질 수 있어요.',
    note: '재미로 보는 테스트이며 의학적 진단이 아니에요. 건강이 걱정되면 병원 진료가 먼저예요.',
    sajuLink: { id: 'health', label: '🌿 이번 달 건강운 보러 가기' },
    ageBase: 20, metricLabel: '마음 나이',
    order: ['B20', 'B30', 'B40', 'B50', 'B60', 'B70'],
    questions: [
      { id: 'q1', q: '처음 보는 가게에 ‘신메뉴’가 눈에 들어온다.', o: [
        { l: '“오, 뭐지? 일단 먹어 보지!”', a: 0 },
        { l: '“익숙한 게 낫지. 실패하면 아깝잖아”', a: 10 }
      ] },
      { id: 'q2', q: '계획에 없던 초대·약속이 생겼을 때?', o: [
        { l: '“그래, 일단 가 보자!”', a: 0 },
        { l: '“미리 정해 둔 일과가 있는데…”', a: 9 }
      ] },
      { id: 'q3', q: '요즘 유행하는 게 눈에 띄면?', o: [
        { l: '“뭐야 뭐야?” 하고 찾아보고 따라 해 본다', a: 0 },
        { l: '“또 뭐가 유행이야…” 하고 넘긴다', a: 10 }
      ] },
      { id: 'q4', q: '잠들기 전 베개에 누워 드는 생각은?', o: [
        { l: '“내일은 뭐 재밌는 일 있나~”', a: 0 },
        { l: '“낮에 그 말 실수한 건 아닐까, 그 일은 잘될까…”', a: 12 }
      ] },
      { id: 'q5', q: '몸이 살짝 불편할 때?', o: [
        { l: '“좀 쉬면 낫겠지” 하고 가볍게 넘긴다', a: 0 },
        { l: '“혹시 큰 병은 아닐까” 하고 검색부터 해 본다', a: 9 }
      ] },
      { id: 'q6', q: '처음 배우는 것 앞에서?', o: [
        { l: '“재밌겠다, 일단 해 보자”', a: 0 },
        { l: '“지금 배워서 어디에 쓰지? 시간이 없는데”', a: 10 }
      ] }
    ],
    types: {
      B20: {
        emoji: '🌱', name: '20대 호기심 만렙 멘탈',
        line: '궁금하면 일단 해 봐요, 마음이 몸보다 먼저 뛰어요',
        blocks: [
          { i: '🔭', t: '내 마음의 나이', p: '새로운 것 앞에서 “재밌겠다!”가 먼저 나와요. 실패해도 “하다 만 것”으로 넘길 줄 아는, 젊음의 핵심을 가진 멘탈이에요.' },
          { i: '✨', t: '저속노화 포인트', p: '호기심은 뇌의 운동이에요. 이 궁금증이 새로운 걸 배우고 사람을 만나게 해 줘요.' },
          { i: '🎯', t: '10년 젊어지는 오늘의 미션', p: '오늘 처음 보는 가게에서 신메뉴 하나를 주문해 보세요. 그리고 그 맛을 한 줄로 적어 두세요.' }
        ],
        extra: { i: '🌿', t: '작게 더하는 저속노화 습관', p: '① 하루 한 번 새로운 길로 걷기 · ② 요즘 유행 하나 따라 해 보기 · ③ 모르는 말이 나오면 바로 검색하기' }
      },
      B30: {
        emoji: '🔥', name: '30대 도전·성장 멘탈',
        line: '해 보고 싶은 건 끝까지 해 봐야 직성이 풀려요',
        blocks: [
          { i: '🔭', t: '내 마음의 나이', p: '하고 싶은 건 포기하지 않고 부딪혀 보는 멘탈이에요. 아직 세상에 해 볼 게 많다는 걸 아는 나이예요.' },
          { i: '✨', t: '저속노화 포인트', p: '도전은 뇌를 깨우는 가장 좋은 자극이에요. 배움을 멈추지 않는 것만으로도 이미 저속노화를 하고 있어요.' },
          { i: '🎯', t: '10년 젊어지는 오늘의 미션', p: '오늘 “언젠가 해야지” 했던 것 하나를 5분만 시작해 보세요. 시작만 해도 충분해요.' }
        ],
        extra: { i: '🌿', t: '작게 더하는 저속노화 습관', p: '① 하루 10분 새로 배우기 · ② 해 보고 싶던 것 목록 만들기 · ③ 한 달에 한 번은 처음 해 보는 일 하기' }
      },
      B40: {
        emoji: '⚖️', name: '40대 균형·중심 멘탈',
        line: '새로운 것도 좋지만, 편한 쪽이 좋다는 걸 아는 나이',
        blocks: [
          { i: '🔭', t: '내 마음의 나이', p: '새로운 것과 익숙한 것 사이에서 저울을 잘 잡아요. 무리하지 않으면서도 필요한 건 꾸준히 하는 사람이에요.' },
          { i: '✨', t: '저속노화 포인트', p: '무리할 줄 아는 게 오래 가는 비결이에요. 나에게 맞는 속도를 이미 알고 있어요.' },
          { i: '🎯', t: '10년 젊어지는 오늘의 미션', p: '오늘 “나는 예전에 이런 거 좋아했지” 했던 취미 하나를 꺼내 10분만 해 보세요.' }
        ],
        extra: { i: '🌿', t: '작게 더하는 저속노화 습관', p: '① 하루 20분 걷기 · ② 좋아하는 노래 틀어 놓고 어깨 펴기 · ③ 한 달에 한 번 새로운 곳 가 보기' }
      },
      B50: {
        emoji: '🍵', name: '50대 여유·달관 멘탈',
        line: '많이 겪어 봐서 크게 흔들리지 않아요',
        blocks: [
          { i: '🔭', t: '내 마음의 나이', p: '처음 겪는 일에도 “별일 아니야” 하고 받아 내는 여유가 있어요. 경험에서 나오는 쿨함이 멋져요.' },
          { i: '✨', t: '저속노화 포인트', p: '스트레스에 덜 흔들리는 것 자체가 저속노화의 힘이에요. 잘 쉬고 잘 넘기는 능력이 있어요.' },
          { i: '🎯', t: '10년 젊어지는 오늘의 미션', p: '오늘 “내가 예전에 좋아했던 것” 하나를 꺼내 10분만 해 보세요. 그때의 나를 꺼내는 게 제일 빠른 충전이에요.' }
        ],
        extra: { i: '🌿', t: '작게 더하는 저속노화 습관', p: '① 낮잠 20분만 · ② 젊은 사람 이야기 하나 듣고 배우기 · ③ 웃을 일 하나 만들기' }
      },
      B60: {
        emoji: '🌳', name: '60대 통찰·포용 멘탈',
        line: '사람도 일도, 다 그럴 만한 이유가 있더라',
        blocks: [
          { i: '🔭', t: '내 마음의 나이', p: '사람을 판단하기보다 “그럴 만한 사정이 있겠지” 하고 한 번 더 보게 돼요. 넓어진 시선이 멋진 자산이에요.' },
          { i: '✨', t: '저속노화 포인트', p: '너그러운 마음은 스트레스를 줄여 줘요. 덕분에 마음도 몸도 한결 가벼워요.' },
          { i: '🎯', t: '10년 젊어지는 오늘의 미션', p: '오늘 젊은 사람들의 말을 하나 배워 보고, 내가 아는 재밌는 이야기 하나를 들려주세요.' }
        ],
        extra: { i: '🌿', t: '작게 더하는 저속노화 습관', p: '① 새로운 말 하나 배우기 · ② 좋아하는 사진 정리해 자랑하기 · ③ 하루 한 번 크게 웃기' }
      },
      B70: {
        emoji: '🫖', name: '70~80대 걱정 과다 멘탈',
        line: '안 해도 될 걱정까지 미리 사 와요',
        blocks: [
          { i: '🔭', t: '내 마음의 나이', p: '잘 살피는 눈이 큰 편이라, 일이 생기기 전에 미리 시나리오를 다섯 개쯤 그려 둬요. 그만큼 책임감이 크다는 증거예요.' },
          { i: '🌤️', t: '이렇게 하면 좋아져요', p: '걱정이 많은 건 준비성이 강한 거예요. 다만 오늘 걱정할 것과 내일 걱정할 것을 반으로 나눠 보세요.' },
          { i: '🎯', t: '10년 젊어지는 오늘의 미션', p: '오늘 밤 베개에 누우면 “내일 할 걱정”은 메모에 맡기고, 오늘 잘한 일 1개만 떠올려 보세요.' }
        ],
        extra: { i: '🌿', t: '작게 더하는 저속노화 습관', p: '① 걱정 메모는 베개 옆에 내려놓기 · ② 하루 한 번은 바깥 공기 마시기 · ③ “괜찮아, 잘될 거야” 한 번 말해 주기' }
      }
    }
  };

  var ORDER = ['psyAi', 'psyMoney', 'psyTalk', 'psyBattery', 'psyAge'];

  /* ==========================================================================
     답 저장 · 계산
     ========================================================================== */
  function store() { try { return API.loadJSON(STORE_KEY) || {}; } catch (e) { return {}; } }
  function answersOf(id) { var s = store()[id]; return (s && s.a) || {}; }
  function setAnswers(id, a) { var s = store(); s[id] = { a: a }; API.saveJSON(STORE_KEY, s); }
  function clearAnswers(id) { var s = store(); delete s[id]; API.saveJSON(STORE_KEY, s); }
  function cursorOf(t) {
    var a = answersOf(t.id);
    for (var i = 0; i < t.questions.length; i++) if (a[t.questions[i].id] == null) return i;
    return t.questions.length;
  }
  function isDone(t) { return cursorOf(t) >= t.questions.length; }

  function scoreOf(t) {
    var a = answersOf(t.id), sc = {};
    t.order.forEach(function (k) { sc[k] = 0; });
    t.questions.forEach(function (q) {
      var oi = a[q.id]; if (oi == null || !q.o[oi]) return;
      var w = q.o[oi].w || {};
      for (var k in w) if (w.hasOwnProperty(k) && sc[k] != null) sc[k] += w[k];
    });
    return sc;
  }
  function winnerOf(t) {
    var sc = scoreOf(t), best = t.order[0], bv = -1;
    t.order.forEach(function (k) { if (sc[k] > bv) { bv = sc[k]; best = k; } });
    return best;
  }
  function ageOf(t) {
    var a = answersOf(t.id), sum = 0;
    t.questions.forEach(function (q) {
      var oi = a[q.id]; if (oi == null || !q.o[oi]) return;
      sum += (q.o[oi].a || 0);
    });
    return Math.max(20, Math.min(84, t.ageBase + sum));
  }
  function bandOf(age) {
    if (age <= 29) return 'B20';
    if (age <= 39) return 'B30';
    if (age <= 49) return 'B40';
    if (age <= 59) return 'B50';
    if (age <= 69) return 'B60';
    return 'B70';
  }
  function resolveResult(t) {
    var key, type, res = { key: null, type: null, metric: '', chips: [] };
    if (t.id === 'psyAge') {
      var age = ageOf(t);
      key = bandOf(age);
      type = t.types[key];
      res.key = key; res.type = type;
      res.age = age;
      res.metric = age + '세';
      res.metricLabel = t.metricLabel;
      res.chips = [type.name, age + '세', '저속노화'];
      return res;
    }
    key = winnerOf(t);
    type = t.types[key];
    res.key = key; res.type = type;
    res.metric = '';
    res.chips = [type.name, tagOf(t), tailTagOf(t)];
    return res;
  }
  /* 칩은 통째로 한 문장으로 번역되도록 낱개 이름만 담습니다(#은 화면에서 따로 붙입니다). */
  function tagOf(t) {
    return t.id === 'psyAi' ? 'AI본캐' : t.id === 'psyMoney' ? '소비본캐' : t.id === 'psyTalk' ? '인간관계 방어기제' : '뇌 배터리 누수';
  }
  function tailTagOf(t) {
    if (t.id === 'psyAi') {
      var k = winnerOf(t), type = t.types[k], tw = type.twin ? t.types[type.twin] : null;
      return tw ? '환장의 짝꿍' : '6문항 진단';
    }
    return t.id === 'psyMoney' ? '오늘의 소비 처방전' : t.id === 'psyTalk' ? '카톡 습관' : '에너지 1순위';
  }

  /* ==========================================================================
     화면 — 질문
     ========================================================================== */
  function paintTest(main, id) {
    var t = TESTS[id];
    if (!t) return;
    var box = document.createElement('div');
    box.className = 'psy-box';
    main.appendChild(box);
    render(box, t, null);
  }
  function render(box, t, note) {
    box.innerHTML = '';
    if (!isDone(t)) renderQuiz(box, t, note);
    else renderResult(box, t);
  }

  function renderQuiz(box, t, note) {
    var a = answersOf(t.id), i = cursorOf(t), qs = t.questions;
    if (i >= qs.length) { renderResult(box, t); return; }
    var q = qs[i];
    box.innerHTML =
      '<div class="qz-top"><span class="qz-step">' + (i + 1) + ' / ' + qs.length + ' · ' + esc(t.quizHead) + '</span>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="psyQuit">그만두기</button></div>' +
      '<div class="qz-prog"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div>' +
      '<p class="psy-intro">' + esc(t.quizIntro) + '</p>' +
      '<h3 class="qz-q">' + esc(q.q) + '</h3>' +
      '<div class="qz-opts">' +
      q.o.map(function (o, oi) {
        return '<button class="qz-opt" type="button" data-oi="' + oi + '"><span class="n">' + (oi === 0 ? 'A' : 'B') + '</span><span>' + esc(o.l) + '</span></button>';
      }).join('') +
      '</div>' +
      (i > 0 ? '<button class="btn btn-ghost btn-sm qz-back" type="button" id="psyPrev">← 이전 질문</button>' : '') +
      (note ? '<p class="note psy-note-in">' + esc(note) + '</p>' : '') +
      '<p class="note" style="margin-top:14px">' + esc(i === 0 ? t.quizFoot : '답은 이 브라우저에만 저장돼요.') + '</p>';

    Array.prototype.forEach.call(box.querySelectorAll('.qz-opt'), function (btn) {
      btn.addEventListener('click', function () {
        var st = answersOf(t.id);
        st[q.id] = +btn.getAttribute('data-oi');
        setAnswers(t.id, st);
        render(box, t, null);
      });
    });
    var prev = box.querySelector('#psyPrev');
    if (prev) prev.addEventListener('click', function () {
      var st = answersOf(t.id), p = qs[Math.max(0, i - 1)];
      delete st[p.id];
      setAnswers(t.id, st);
      render(box, t, null);
    });
    var quit = box.querySelector('#psyQuit');
    if (quit) quit.addEventListener('click', function () { if (API.closeSheet) API.closeSheet(); });
  }

  /* ==========================================================================
     화면 — 결과
     ========================================================================== */
  function sajuNote(t, r) {
    if (!r) return '';
    try {
      var k = esc(r.ilju.k);
      if (t.id === 'psyAi') return '🌿 사주로 보면 <b>' + k + '</b> — ' + esc(clip(r.ilju.trait, 70));
      if (t.id === 'psyMoney') return '🌿 사주로 보면 <b>' + k + '</b> · ' + esc(clip(r.ilju.work || r.ilju.trait, 64)) + ' 이번 달 재물운에서 돈이 드는 자리까지 이어서 확인해 보세요.';
      if (t.id === 'psyTalk') return '🌿 사주로 보면 <b>' + k + '</b> · ' + esc(clip(r.ilju.love || r.ilju.trait, 70));
      if (t.id === 'psyBattery') return '🌿 사주로 보면 <b>' + k + '</b> — ' + esc(clip(r.ilju.trait, 70));
      if (t.id === 'psyAge') return '🌿 사주로 보면 <b>' + k + '</b> · ' + esc((r.yearAnimal || '') + '띠') + ' — 오늘의 기운까지 함께 보세요.';
    } catch (e) { }
    return '';
  }

  function renderResult(box, t) {
    var res = resolveResult(t), type = res.type;
    var r = API.saju ? API.saju() : null;
    var h1 = type.emoji + ' ' + type.name + ' — ' + type.line;
    var q = {
      kicker: t.kicker,
      h1: h1,
      h1Html: '<span class="psy-e">' + type.emoji + '</span> <span>' + esc(type.name) + '</span> — <span>' + esc(type.line) + '</span>',
      blocks: type.blocks
    };
    if (res.age) {
      q.score = res.age;
      q.scoreRaw = '<b>' + res.age + '세</b>';
      q.scoreLabel = t.metricLabel;
    }
    var html = API.hero(q);
    html += '<div class="res-chips psy-chips">' + res.chips.map(function (c) {
      return '<span><i>#</i>' + esc(c) + '</span>';
    }).join('') + '</div>';
    if (type.callout) {
      html += '<div class="psy-callout"><span class="psy-callout-k">' + esc(t.calloutLabel) + '</span>' +
        '<b class="psy-callout-v">' + esc(type.callout) + '</b></div>';
    }
    html += API.blocks(type.blocks);
    if (type.rx && type.rx.length) {
      html += '<div class="psy-rx"><h4 class="psy-rx-t"><span>💊</span> ' + esc(t.rxTitle) + '</h4><ul>' +
        type.rx.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    }
    if (type.extra) {
      html += '<div class="psy-extra"><div class="psy-extra-h"><span>' + type.extra.i + '</span>' + esc(type.extra.t) + '</div>' +
        '<p>' + type.extra.p + '</p></div>';
    }
    if (type.twin && t.types[type.twin]) {
      var tw = t.types[type.twin];
      html += '<div class="psy-twin"><div class="psy-twin-h"><span>💞</span> <span>환장의 짝꿍</span> — <span>' + tw.emoji + '</span> <span>' + esc(tw.name) + '</span></div>' +
        '<p>' + esc(type.twinWhy || '') + '</p></div>';
    }
    html += '<div class="warm">' + t.warm + '</div>';
    var sn = sajuNote(t, r);
    if (sn) html += '<div class="saju-note">' + sn + '</div>';
    html += '<div class="psy-acts">' +
      '<button class="btn btn-primary" type="button" id="psySave">🖼️ 결과 카드 저장</button>' +
      '<button class="btn btn-ghost" type="button" id="psyShare">📤 공유하기</button>' +
      (type.twin ? '<button class="btn btn-ghost" type="button" id="psyTwin">💌 환장의 짝꿍 친구에게 보내기</button>' : '<button class="btn btn-ghost" type="button" id="psyFriend">💌 친구에게 보내기</button>') +
      '</div>' +
      '<div class="gate-btns">' +
      '<button class="btn btn-ghost btn-sm" type="button" id="psySaju">' + esc(t.sajuLink.label) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="psyAgain">↻ 다시 하기</button>' +
      '</div>' +
      nextHtml(t) +
      '<p class="note" style="margin-top:12px">' + esc(t.note) + '</p>';

    box.innerHTML = html;

    var save = box.querySelector('#psySave');
    if (save) save.addEventListener('click', function () { saveCard(t, res); });
    var share = box.querySelector('#psyShare');
    if (share) share.addEventListener('click', function () { shareResult(t, res, false); });
    var twinBtn = box.querySelector('#psyTwin') || box.querySelector('#psyFriend');
    if (twinBtn) twinBtn.addEventListener('click', function () { shareResult(t, res, true); });
    var sajuBtn = box.querySelector('#psySaju');
    if (sajuBtn) sajuBtn.addEventListener('click', function () {
      if (API.openCardById) API.openCardById(t.sajuLink.id);
    });
    var again = box.querySelector('#psyAgain');
    if (again) again.addEventListener('click', function () {
      clearAnswers(t.id);
      render(box, t, null);
    });
    Array.prototype.forEach.call(box.querySelectorAll('[data-psygo]'), function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-psygo');
        if (target && API.openCardById) API.openCardById('psy-' + target);
      });
    });
  }

  function nextHtml(t) {
    var others = ORDER.filter(function (id) { return id !== t.id; });
    return '<div class="psy-next"><p class="psy-next-t">🔮 다른 테스트 이어하기</p><div class="psy-next-grid">' +
      others.map(function (id) {
        var o = TESTS[id];
        return '<button class="psy-next-card" type="button" data-psygo="' + id + '">' +
          '<span class="psy-next-ic">' + o.cardTitle.split(' ')[0] + '</span>' +
          '<span class="psy-next-nm">' + esc(o.shortTitle) + '</span></button>';
      }).join('') + '</div></div>';
  }

  /* ==========================================================================
     공유 · PNG 카드
     ========================================================================== */
  function copyText(text, okMsg) {
    function done(ok) { toast(ok ? (okMsg || '결과와 링크를 복사했어요. 카톡·인스타에 붙여넣기 하세요.') : '복사가 막혔어요. 길게 눌러 선택해 주세요.'); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
  }

  function resultText(t, res, forTwin) {
    var type = res.type, url = pageURL();
    if (forTwin && type.twin && t.types[type.twin]) {
      var tw = t.types[type.twin];
      return '내 ' + t.shortTitle + ' 결과는 ' + type.emoji + ' ' + type.name + '! 환장의 짝꿍은 ' + tw.emoji + ' ' + tw.name + '이래. 너도 해봐! ' + url;
    }
    var out = [];
    out.push('✨ ' + t.cardTitle);
    out.push('내 결과: ' + type.emoji + ' ' + type.name);
    out.push('“' + type.line + '”');
    if (res.age) out.push(t.metricLabel + ': ' + res.age + '세');
    if (type.callout) out.push(t.calloutLabel + ': ' + type.callout);
    (type.blocks || []).forEach(function (b) { out.push('· ' + b.t + ': ' + plain(b.p)); });
    if (type.rx && type.rx.length) out.push('💊 ' + t.rxTitle + ' — ' + type.rx[0]);
    if (type.twin && t.types[type.twin]) {
      out.push('💞 환장의 짝꿍: ' + t.types[type.twin].emoji + ' ' + t.types[type.twin].name);
    }
    out.push('');
    out.push('👉 너도 해봐: ' + url);
    return out.join('\n');
  }

  function shareResult(t, res, forTwin) {
    var url = pageURL();
    var text = resultText(t, res, forTwin);
    var title = t.cardTitle + ' — 단비랩';
    try { if (global.gtag) gtag('event', forTwin ? 'share_psyche_twin' : 'share_psyche', { id: t.id }); } catch (e) { }
    if (navigator.share) {
      navigator.share({ title: title, text: text.replace('\n👉 너도 해봐: ' + url, ''), url: url }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(text);
      });
      return;
    }
    copyText(text);
  }

  /* ---------------- 캔버스 카드 ---------------- */
  function wrapLimit(ctx, text, maxW, maxLines) {
    var lines = wrapCanvas(ctx, text, maxW);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
      lines[maxLines - 1] = last.replace(/\s+$/, '') + '…';
    }
    return lines;
  }
  function wrapCanvas(ctx, text, maxW) {
    var out = [], cur = '', words = String(text || '').split(' ');
    words.forEach(function (w0) {
      var w = w0;
      /* 낱말 하나가 너무 길면 글자 단위로 쪼갠다 */
      if (ctx.measureText(w).width > maxW) {
        var chars = w.split('');
        chars.forEach(function (c) {
          var t = cur ? cur + c : c;
          if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = c; }
          else cur = t;
        });
        return;
      }
      var t2 = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t2).width > maxW && cur) { out.push(cur); cur = w; }
      else cur = t2;
    });
    if (cur) out.push(cur);
    return out;
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCard(t, res) {
    var Wd = 1080, Hd = 1350;
    var cv = document.createElement('canvas');
    cv.width = Wd; cv.height = Hd;
    var x = cv.getContext('2d');
    var SANS = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans JP","Noto Sans SC",system-ui,sans-serif';
    var type = res.type;

    var g = x.createLinearGradient(0, 0, Wd, Hd);
    g.addColorStop(0, '#FFF8EE'); g.addColorStop(0.55, '#FDF1E4'); g.addColorStop(1, '#F7E8F2');
    x.fillStyle = g; x.fillRect(0, 0, Wd, Hd);
    x.globalAlpha = 0.55; x.fillStyle = '#FFFFFF';
    x.beginPath(); x.arc(120, 130, 190, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(980, 1230, 230, 0, Math.PI * 2); x.fill();
    x.globalAlpha = 1;

    x.fillStyle = '#FFFFFF';
    rr(x, 60, 80, Wd - 120, Hd - 160, 54); x.fill();
    x.strokeStyle = 'rgba(180,83,9,0.16)'; x.lineWidth = 3; x.stroke();

    x.textAlign = 'center';
    x.fillStyle = '#B45309'; x.font = '700 30px ' + SANS;
    x.fillText(T('단비랩') + ' · ' + T(t.cardKicker), Wd / 2, 178);

    var y = 260;
    x.fillStyle = '#1F2937'; x.font = '800 64px ' + SANS;
    var title = type.emoji + ' ' + T(type.name);
    var tlines = wrapCanvas(x, title, Wd - 260).slice(0, 2);
    tlines.forEach(function (ln) { x.fillText(ln, Wd / 2, y); y += 78; });

    y -= 12;
    if (res.age) {
      var mt = T(t.metricLabel) + ' ' + T(res.age + '세');
      x.font = '700 32px ' + SANS;
      var mw = Math.max(240, x.measureText(mt).width + 72);
      x.fillStyle = '#FFF3DC';
      rr(x, (Wd - mw) / 2, y, mw, 62, 31); x.fill();
      x.fillStyle = '#8A5A0B';
      x.fillText(mt, Wd / 2, y + 42);
      y += 92;
    }
    x.fillStyle = '#374151'; x.font = '600 36px ' + SANS;
    var llines = wrapCanvas(x, '“' + T(type.line) + '”', Wd - 300).slice(0, 2);
    llines.forEach(function (ln) { x.fillText(ln, Wd / 2, y + 16); y += 50; });

    y += 18;
    var dg = x.createLinearGradient(300, 0, Wd - 300, 0);
    dg.addColorStop(0, 'rgba(180,83,9,0)'); dg.addColorStop(.5, 'rgba(180,83,9,.45)'); dg.addColorStop(1, 'rgba(180,83,9,0)');
    x.fillStyle = dg; x.fillRect(300, y, Wd - 600, 2);

    var top = y + 34, bottom = 1128;
    var gap = 16, bh = Math.min(216, Math.max(120, Math.floor((bottom - top - gap * 2) / 3)));
    var bx = 124, bw = Wd - 248;
    var tones = ['#FFF8EE', '#F3FAF6', '#F3F6FD'];
    var maxL = bh >= 190 ? 3 : bh >= 150 ? 2 : 1;
    (type.blocks || []).slice(0, 3).forEach(function (b, i) {
      var by = top + i * (bh + gap);
      x.fillStyle = tones[i % 3];
      rr(x, bx, by, bw, bh, 26); x.fill();
      x.fillStyle = '#B45309';
      x.beginPath(); x.arc(bx + 46, by + 48, 20, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#FFFFFF'; x.font = '800 24px ' + SANS;
      x.textAlign = 'center';
      x.fillText(String(i + 1), bx + 46, by + 56);
      x.textAlign = 'left';
      x.fillStyle = '#1F2937'; x.font = '800 29px ' + SANS;
      x.fillText(clip(T(plain(b.t)), 26), bx + 82, by + 56, bw - 110);
      x.fillStyle = '#4B5563'; x.font = '500 26px ' + SANS;
      var plines = wrapLimit(x, T(plain(b.p)), bw - 116, maxL);
      plines.forEach(function (ln, k) { x.fillText(ln, bx + 82, by + 96 + k * 36, bw - 110); });
      x.textAlign = 'center';
    });

    x.fillStyle = 'rgba(120,110,100,0.68)'; x.font = '500 24px ' + SANS;
    x.fillText(todayLabel() + ' · danbilab.github.io/saju-tarot', Wd / 2, 1168);
    x.fillStyle = '#B45309'; x.font = '700 28px ' + SANS;
    x.fillText(T('단비랩') + ' DanbiLab · ' + T(t.shortTitle), Wd / 2, 1214);
    x.fillStyle = 'rgba(120,110,100,0.62)'; x.font = '400 21px ' + SANS;
    x.fillText(T('재미와 참고로 보는 무료 테스트예요. 입력한 정보는 서버로 보내지 않습니다.'), Wd / 2, 1252);
    return cv;
  }

  function saveCard(t, res) {
    try {
      var cv = drawCard(t, res);
      var url = cv.toDataURL('image/png');
      var a = document.createElement('a');
      a.href = url;
      a.download = 'danbi-' + t.id + '-' + new Date().toISOString().slice(0, 10) + '.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      toast('결과 카드를 저장했어요. 사진첩에서 확인해 보세요.');
      try { if (global.gtag) gtag('event', 'save_psyche_card', { id: t.id }); } catch (e) { }
    } catch (e) {
      toast('이미지를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.');
    }
  }

  /* ==========================================================================
     카드 목록 등록 (light.js 가 합칩니다)
     ========================================================================== */
  function cards() {
    return {
      psyche: ORDER.map(function (id) {
        var t = TESTS[id];
        return {
          id: 'psy-' + id,
          title: t.cardTitle,
          tags: t.tags,
          thumb: t.thumb,
          desc: t.cardDesc,
          layout: 'grid',
          paint: function (main) { paintTest(main, id); }
        };
      })
    };
  }

  global.DanbiPsyche = {
    cards: cards,
    setAPI: function (a) { API = a; },
    drawCard: drawCard,
    _t: { TESTS: TESTS, ORDER: ORDER, winnerOf: winnerOf, ageOf: ageOf, bandOf: bandOf, resolveResult: resolveResult, resultText: resultText }
  };
})(window);
