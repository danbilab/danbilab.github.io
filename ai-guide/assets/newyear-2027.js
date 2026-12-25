/* ==========================================================================
   단비랩 AI 가이드 — 🧨 2027 새해 계획 프롬프트 3종 (미니 가이드)
   --------------------------------------------------------------------------
   · app.js 의 첫 화면에서 window.DanbiNewYear.teaser(lang) 로 들어갑니다.
   · 2026-12-24 매일경제 여행+ 르포(오픈AI '닷생본부' 팝업의 2층 '작심삼일
     반품센터' 2026.12.17~20)에서 나온 발상을 학습·영어·전자책 복붙
     프롬프트 3개로 만들었습니다.
   · 복사 버튼은 app.js 의 data-copy / data-prompt 흐름을 그대로 씁니다.
   · KR·EN·JP·CN 네 언어를 이 파일 안에 두었습니다. 실명·키·개인정보 없음.
   ========================================================================== */
(function () {
  'use strict';

  var SRC_URL = 'https://www.mk.co.kr/news/culture/12241944';

  var TX = {
    ko: {
      kick: '🧨 2027 새해 계획 · 복붙 프롬프트 3종',
      title: '작심삼일 반품센터 — AI에게 2027 계획을 맡기는 프롬프트 3종',
      lead: '오픈AI가 12월 17~20일 서울 성수에서 국내 첫 챗GPT 체험형 팝업 ‘닷생본부’를 열었습니다. 가장 눈에 띈 공간은 못 지킨 지난해 결심을 메모지에 적어 반품하고 AI와 새해 계획을 다시 세우게 한 2층 ‘작심삼일 반품센터’. 그 방식을 우리 AI 비서에게 그대로 써 보도록 학습·영어·전자책 세 가지 복붙 프롬프트로 만들었습니다.',
      chip1: '복붙 프롬프트 3개',
      chip2: '[ ] 안만 바꿔서 사용',
      chip3: '일요일 저녁 10분 점검',
      howT: '이렇게 씁니다',
      how: [
        '① 지난해 못 지킨 결심을 한 줄로 적습니다. 예: “영어는 매번 3일 만에 멈췄다”.',
        '② 아래 프롬프트를 복사해 [ ] 안만 내 상황으로 바꾸고 AI에게 보냅니다.',
        '③ 그 답 맨 아래에 AI가 만들어 준 ‘주간 점검 질문’을 매주 일요일 저녁에 다시 붙여 넣습니다.'
      ],
      copy: '복사',
      promptWord: '프롬프트',
      prompts: [
        {
          id: 'ny-study',
          name: '📚 학습 — 2027년 공부·자격증 계획',
          sub: '시험·자격증이든 일에 쓰는 AI 공부든, 4주 단위로 나눈 1년 계획',
          tip: '계획이 너무 빡빡하면 “80%만 해도 끝낼 수 있게 줄여 줘”라고 한 번 더 말해 보세요.',
          body: [
            '너는 내 2027년 공부 코치야. 나는 [공부하려는 것: 예-공인중개사, 컴활 1급, AI 활용]을 준비하려고 해.',
            '',
            '내 상황',
            '- 하루에 쓸 수 있는 시간: [예-평일 40분, 주말 1시간]',
            '- 지난해 못 지킨 이유: [예-바빠서, 며칠 쉬면 다시 시작을 못 해서]',
            '- 시험일이나 마감일: [있다면 날짜, 없으면 \'없음\']',
            '',
            '이 내용으로 2027년 1월부터 12월까지 현실적인 계획을 세워 줘. 조건은 세 가지야.',
            '1. 80%만 해도 끝낼 수 있는 넉넉한 분량으로 잡아 줘.',
            '2. 바쁜 날을 위한 \'최소 버전\'을 꼭 넣어 줘. 예: 10분만 복습하기, 문제 2개만 풀기.',
            '3. 4주 단위로 나눠서, 달마다 \'이번 달에 끝낼 것\' 딱 하나씩만 적어 줘.',
            '',
            '계획 맨 아래에, 내가 매주 일요일 저녁에 너에게 다시 붙여 넣을 \'주간 점검 질문\'을 만들어 줘.',
            '주간 점검 질문에는 ① 지난주에 해낸 것 ② 못 한 것과 그 이유 ③ 이번 주에 바꿀 것 1가지 ④ 이번 주에 꼭 지킬 할 일 3가지가 들어가야 해.',
            '그리고 내가 붙여 넣을 때 지금 1년 중 몇 주 차인지도 함께 적어 줘.'
          ].join('\n')
        },
        {
          id: 'ny-english',
          name: '🗣️ 영어 — 2027년 말하기 루틴',
          sub: '하루 10분, 좋아하는 것부터 — 일주일을 건너뛰어도 다시 이어지게',
          tip: '습관은 완벽한 연속보다 다시 시작하는 힘으로 갑니다. 이 프롬프트에는 한 주 쉬었을 때의 복귀 방법도 들어 있습니다.',
          body: [
            '너는 내 2027년 영어 말하기 코치야. 내 목표는 [예-여행 가서 간단한 한마디 하기, 해외 손님 응대, 회의에서 한 문장 말하기]야.',
            '',
            '내 상황',
            '- 지금 영어 수준: [예-단어는 읽지만 말은 안 나와요]',
            '- 하루에 쓸 수 있는 시간: [예-10분]',
            '- 좋아하는 것: [예-여행, 커피, 드라마]',
            '',
            '2027년 계획을 세울 때 이렇게 해 줘.',
            '1. 매달 목표는 \'이번 달에 소리 내어 말한 문장 20개\'처럼 눈으로 확인할 수 있게 적어 줘.',
            '2. 매주 월요일, [좋아하는 것]에 관한 짧은 영어 문장 3개와 \'이번 주 한 문장\'(쓸모 있는 표현 1개)을 줘. 소리 내어 따라 말하는 루틴으로 만들어 줘.',
            '3. 하루 10분 안에 끝나는 분량으로 하고, 바쁜 날에는 \'오늘의 표현 1개만 따라 말하기\'까지 낮춰도 멈추지 않게 설계해 줘.',
            '',
            '계획을 다 세우면, 내가 매주 일요일 저녁에 너에게 보낼 \'주간 점검 질문\'을 5개 적어 줘.',
            '그리고 일주일을 건너뛰었을 때 다음 주에 바로 이어서 할 수 있는 \'한 주 쉬었을 때 복귀 방법\'도 한 줄로 알려 줘.'
          ].join('\n')
        },
        {
          id: 'ny-ebook',
          name: '✍️ 전자책 — 2027년 한 권 완성',
          sub: '1~2월 목차와 1장, 3~10월 초안과 수정, 11월 표지, 12월 등록',
          tip: '[ ] 안의 판매처는 실제로 쓰는 곳(예: 유페이퍼, 스마트스토어, Payhip, Gumroad)으로 바꾸세요.',
          body: [
            '너는 나의 전자책 출판 파트너야. 나는 2027년 안에 내 경험을 담은 전자책 [한 권: 예-50대 여성의 작은 가게 운영 노하우]을 완성해서 [판매처: 예-유페이퍼, 스마트스토어, Payhip]에 올리려고 해.',
            '',
            '내 상황',
            '- 일주일에 쓸 수 있는 시간: [예-주말 2시간]',
            '- 내가 잘 아는 것: [예-무인카페 운영 3년]',
            '- 쓰고 싶은 대상: [예-40~50대 예비 창업자]',
            '',
            '2027년을 12개월로 나눠서 현실적인 계획을 잡아 줘. 조건은 이래.',
            '1. 첫 달에 완벽한 목차를 만들려고 하지 말고, 1~2월에 목차 초안과 1장 초고를 끝내게 해 줘.',
            '2. 3~10월에는 한 달에 1~2장씩 \'초안 쓰기 → 고치기\'를 반복하고, 11월에 표지·제목·가격, 12월에 등록·공지까지 끝내는 일정으로 해 줘.',
            '3. 바쁜 주에는 \'500자만 쓰기\' 같은 최소 버전을 미리 정해 두고, 미뤄진 주는 다음 달 첫 주에 흡수해서 전체 일정이 1년을 넘지 않게 해 줘.',
            '',
            '이 계획 아래에 내가 매주 일요일 저녁에 다시 붙여 넣을 \'주간 점검 질문\'을 만들어 줘.',
            '질문에는 지난주에 쓴 분량, 막힌 부분, 이번 주에 쓸 한 챕터의 첫 문장 1개가 들어가야 해.'
          ].join('\n')
        }
      ],
      noteT: '쓰기 전에 알아 두세요',
      notes: [
        '팝업은 12월 17~20일 나흘간 열렸다가 끝났습니다. 이 카드는 그 방식을 가져와 누구나 쓰도록 프롬프트로 만든 것이며, 오픈AI와는 어떤 제휴도 없습니다.',
        'AI가 만든 계획은 초안입니다. 너무 빡빡하면 “80%만 해도 끝낼 수 있게 줄여 줘”라고 다시 말해 보세요.',
        '시험 일정·자격 요건처럼 중요한 날짜는 AI 말만 믿지 말고 공식 안내에서 확인하세요.',
        '이름·전화번호·회사 내부 자료 같은 민감한 내용은 [ ]에 적지 마세요.'
      ],
      srcLabel: '출처: 매일경제 여행+, 챗GPT와 함께하는 새해 준비는 뭐가 달랐을까…‘닷생본부’ 팝업 가보니 [르포] (2026.12.24)',
      srcLink: '르포 보기'
    },
    en: {
      kick: '🧨 New year 2027 · 3 copy-paste prompts',
      title: 'The resolution returns desk — three prompts to hand your 2027 plan to an AI assistant',
      lead: 'From 17 to 20 December OpenAI ran its first ChatGPT pop-up in Korea, “Dots Life HQ”, in Seongsu, Seoul. Its most talked-about room was the Resolution Returns Desk on the second floor: you wrote down a promise you failed to keep, returned it on a slip of paper, and rebuilt a new-year plan with AI. We turned that idea into three copy-paste prompts for your own AI assistant — study, English and an e-book.',
      chip1: '3 prompts to copy',
      chip2: 'Change only what is in [ ]',
      chip3: 'Sunday-evening check-in, 10 minutes',
      howT: 'How to use them',
      how: [
        '① Write last year’s broken promise in one line. E.g. “English stopped on day three, again.”',
        '② Copy a prompt below, replace only what is in [ ] with your own situation, and send it to your AI.',
        '③ At the bottom of its reply, the AI writes a “weekly check-in question”. Paste it back every Sunday evening.'
      ],
      copy: 'Copy',
      promptWord: 'Prompt',
      prompts: [
        {
          id: 'ny-study',
          name: '📚 Study — a 2027 exam or course plan',
          sub: 'A licence, a certificate or learning AI for work, split into four-week blocks',
          tip: 'If the plan looks too heavy, reply: “Cut it to what I can finish at 80%.”',
          body: [
            'You are my study coach for 2027. I am preparing for [what you are studying: e.g. a licensing exam, a computer certificate, using AI at work].',
            '',
            'My situation',
            '- Time I can spend each day: [e.g. 40 minutes on weekdays, 1 hour at weekends]',
            '- Why I did not keep it up last year: [e.g. too busy; once I miss a few days I cannot restart]',
            '- Exam or deadline: [date if there is one, or "none"]',
            '',
            'Use this to make a realistic plan from January to December 2027. Three conditions:',
            '1. Plan an amount I can finish even if I only do 80% of it.',
            '2. Include a "minimum version" for busy days, such as 10 minutes of review or two practice questions.',
            '3. Split the year into four-week blocks, and for each month give only one "finish this month" item.',
            '',
            'At the bottom of the plan, write a "weekly check-in question" that I can paste back to you every Sunday evening.',
            'The check-in must ask: (1) what I got done last week, (2) what I missed and why, (3) one thing I will change this week, (4) three things I will definitely do this week.',
            'Also tell me which week of the year I am in when I paste it back.'
          ].join('\n')
        },
        {
          id: 'ny-english',
          name: '🗣️ English — a 2027 speaking routine',
          sub: '10 minutes a day built around what you like — and a way back after a skipped week',
          tip: 'Habits hold on restarting, not on a perfect streak — the prompt asks for a comeback plan after a week off.',
          body: [
            'You are my English speaking coach for 2027. My goal is [e.g. to say a few sentences on a trip, to help foreign customers, to speak one sentence in a meeting].',
            '',
            'My situation',
            '- My English now: [e.g. I can read words but cannot speak]',
            '- Time I can spend each day: [e.g. 10 minutes]',
            '- What I like: [e.g. travel, coffee, TV dramas]',
            '',
            'When you make the 2027 plan, do it this way.',
            '1. Make each monthly goal something visible, like "say 20 sentences out loud this month".',
            '2. Every Monday, give me three short English sentences about [what I like] to repeat out loud, plus one useful expression as "this week\'s sentence".',
            '3. Keep each day within 10 minutes. On busy days, lower the bar to "just say today\'s expression once" so I do not stop.',
            '',
            'After the plan, write five "weekly check-in questions" for me to send you every Sunday evening.',
            'Also give me one line on how to restart after a week off, so I can pick up again the following week.'
          ].join('\n')
        },
        {
          id: 'ny-ebook',
          name: '✍️ E-book — finish one book in 2027',
          sub: 'January–February for the contents and chapter 1, March–October drafts, November cover, December publish',
          tip: 'In [ ] use the shop you really use — e.g. Payhip, Gumroad, Naver Smart Store.',
          body: [
            'You are my e-book publishing partner. In 2027 I want to finish one e-book about [my experience: e.g. running a small shop as a woman in her 50s] and publish it on [store: e.g. Payhip, Gumroad, Naver Smart Store].',
            '',
            'My situation',
            '- Time I can spend each week: [e.g. 2 hours at the weekend]',
            '- What I know well: [e.g. three years of running an unmanned cafe]',
            '- Who I am writing for: [e.g. people in their 40s and 50s preparing to open a small business]',
            '',
            'Break 2027 into a 12-month plan. Conditions:',
            '1. Do not try to make a perfect table of contents in the first month. In January and February, finish a draft table of contents and the first chapter\'s draft.',
            '2. From March to October, write and revise one or two chapters a month; in November finish the cover, title and price; in December publish and announce it.',
            '3. Set a minimum version in advance for busy weeks, such as "write 500 characters", and move anything missed into the first week of the next month so the whole schedule stays within the year.',
            '',
            'Below the plan, write a "weekly check-in question" for me to paste back every Sunday evening.',
            'It must ask how much I wrote last week, where I am stuck, and for the first sentence of the chapter I will write this week.'
          ].join('\n')
        }
      ],
      noteT: 'Before you use them',
      notes: [
        'The pop-up ran for four days, 17–20 December, and has closed. This card borrows the idea and turns it into prompts anyone can use. It is not affiliated with OpenAI.',
        'An AI plan is a first draft. If it feels too tight, say “cut it to what I can do at 80%”.',
        'For exam dates and eligibility, do not rely on the AI alone — check the official notice.',
        'Do not put names, phone numbers or internal company documents in [ ].'
      ],
      srcLabel: 'Source: Maeil Business Newspaper Travel+, What was different about New Year prep with ChatGPT — a visit to the “Dots Life HQ” pop-up (24 Dec 2026)',
      srcLink: 'Read the report'
    },
    jp: {
      kick: '🧨 2027年の新年計画 · コピペ用プロンプト3種',
      title: '三日坊主返品センター — AIに2027年の計画を任せるプロンプト3種',
      lead: 'OpenAIは12月17〜20日、ソウル・聖水で韓国初の体験型ChatGPTポップアップ「닷생본부（Dots Life HQ）」を開きました。最も注目されたのは2階の「三日坊主返品センター」。昨年守れなかった決心をメモに書いて返品し、AIと一緒に新年の計画を立て直す場所でした。そのやり方を、学習・英語・電子書籍のコピペ用プロンプト3つにしました。',
      chip1: 'コピペ用プロンプト3つ',
      chip2: '[ ] の中だけ変える',
      chip3: '日曜の夜10分で点検',
      howT: '使い方',
      how: [
        '① 昨年守れなかった決心を一文で書きます。例：「英語はまた3日で止まった」。',
        '② 下のプロンプトをコピーし、[ ] の中だけ自分の状況に変えてAIに送ります。',
        '③ 返ってきた答えの下にある「週次点検の質問」を、毎週日曜の夜にもう一度貼り付けます。'
      ],
      copy: 'コピー',
      promptWord: 'プロンプト',
      prompts: [
        {
          id: 'ny-study',
          name: '📚 学習 — 2027年の試験・資格プラン',
          sub: '資格でも仕事で使うAIでも、4週間ごとに分けた1年の計画',
          tip: '計画がきつすぎたら「80%で終わる量に減らして」と返してください。',
          body: [
            'あなたは私の2027年の勉強コーチです。私は [勉強したいこと：例・資格試験、パソコン資格、仕事で使うAI] を準備しようとしています。',
            '',
            '私の状況',
            '- 1日に使える時間：[例・平日40分、週末1時間]',
            '- 去年続かなかった理由：[例・忙しくて、数日休むと再開できない]',
            '- 試験日や締め切り：[あるなら日付、なければ「なし」]',
            '',
            'これをもとに、2027年1月から12月までの現実的な計画を立ててください。条件は3つです。',
            '1. 80%できれば終わる、余裕のある量にしてください。',
            '2. 忙しい日のための「最小バージョン」を必ず入れてください。例：10分だけ復習、問題を2問だけ解く。',
            '3. 4週間ごとに分けて、月ごとに「今月終わらせること」を1つだけ書いてください。',
            '',
            '計画の一番下に、私が毎週日曜の夜にあなたへ貼り付ける「週次点検の質問」を作ってください。',
            '週次点検には ①先週できたこと ②できなかったことと理由 ③今週変えること1つ ④今週必ずやること3つ を入れてください。',
            'そして私が貼り付けたとき、今が1年の何週目かも一緒に書いてください。'
          ].join('\n')
        },
        {
          id: 'ny-english',
          name: '🗣️ 英語 — 2027年の話すルーティン',
          sub: '好きなことを題材に1日10分。1週休んでも戻れる設計',
          tip: '習慣は完璧な連続より立て直しで続きます。1週休んだ後の復帰法もプロンプトに入っています。',
          body: [
            'あなたは私の2027年の英語スピーキングコーチです。目標は [例・旅行先で簡単な一言を言う／海外のお客さんに対応する／会議で一文話す] です。',
            '',
            '私の状況',
            '- 今の英語：[例・単語は読めるが話せない]',
            '- 1日に使える時間：[例・10分]',
            '- 好きなこと：[例・旅行、コーヒー、ドラマ]',
            '',
            '2027年の計画を立てるときは、次のようにしてください。',
            '1. 毎月の目標は「今月、声に出して言った文を20個」のように目で見て分かる形にしてください。',
            '2. 毎週月曜に、[好きなこと] についての短い英語の文を3つと、「今週の一文」（役に立つ表現1つ）を出してください。声に出して繰り返すルーティンにします。',
            '3. 1日10分で終わる量にして、忙しい日は「今日の表現を1つだけ言う」まで下げても止まらないようにしてください。',
            '',
            '計画の下に、私が毎週日曜の夜に送る「週次点検の質問」を5つ書いてください。',
            '1週間休んでしまったときに次の週へすぐ戻る「1週休んだ後の復帰方法」も一行で教えてください。'
          ].join('\n')
        },
        {
          id: 'ny-ebook',
          name: '✍️ 電子書籍 — 2027年に1冊完成させる',
          sub: '1〜2月に目次と1章、3〜10月に下書きと推敲、11月に表紙、12月に登録',
          tip: '[ ] の販売先は実際に使うところ（Payhip・Gumroad・Naverスマートストアなど）に変えてください。',
          body: [
            'あなたは私の電子書籍の出版パートナーです。私は2027年までに、自分の経験をまとめた電子書籍 [1冊：例・50代女性の小さな店の運営ノウハウ] を完成させ、[販売先：例・Payhip、Gumroad、Naverスマートストア] で公開したいです。',
            '',
            '私の状況',
            '- 1週間に使える時間：[例・週末2時間]',
            '- よく知っていること：[例・無人カフェを3年運営したこと]',
            '- 書く相手：[例・40〜50代の開業予定者]',
            '',
            '2027年を12か月に分けて現実的な計画を立ててください。条件はこれです。',
            '1. 最初の月に完璧な目次を作ろうとせず、1〜2月に目次の下書きと1章の初稿を終わらせてください。',
            '2. 3〜10月は月に1〜2章ずつ「下書き→推敲」を繰り返し、11月に表紙・タイトル・価格、12月に登録とお知らせまで終える日程にしてください。',
            '3. 忙しい週は「500字だけ書く」のような最小バージョンを先に決めておき、遅れた分は翌月の第1週に吸収して、全体が1年を超えないようにしてください。',
            '',
            'この計画の下に、私が毎週日曜の夜に貼り付ける「週次点検の質問」を作ってください。',
            '先週書いた量、詰まっているところ、今週書く章の最初の一文を含めてください。'
          ].join('\n')
        }
      ],
      noteT: '使う前に知っておくこと',
      notes: [
        'ポップアップは12月17〜20日の4日間で終わりました。このカードはそのやり方を誰でも使えるプロンプトにしたもので、OpenAIとは提携していません。',
        'AIが作った計画は下書きです。きつすぎたら「80%で終わる量に減らして」と返してください。',
        '試験日や資格の条件など大事な日付は、AIの言葉だけでなく公式案内で確認してください。',
        '名前・電話番号・会社の内部資料など、センシティブな内容は [ ] に書かないでください。'
      ],
      srcLabel: '出典：毎日経済 旅行+「ChatGPTと迎える新年準備は何が違ったか…『닷생본부』ポップアップを見てきた［ルポ］」（2026.12.24）',
      srcLink: 'ルポを読む'
    },
    cn: {
      kick: '🧨 2027 新年计划 · 3 个复制即用提示词',
      title: '三分钟热度退货中心 —— 把 2027 年计划交给 AI 助手的 3 个提示词',
      lead: 'OpenAI 于 12 月 17~20 日在首尔圣水举办了韩国首个 ChatGPT 体验快闪店“닷생본부（Dots Life HQ）”。最受关注的是二楼的“三分钟热度退货中心”：把去年没守住的决心写在便签上退货，再让 AI 一起重新制定新年计划。我们把这个做法做成了学习、英语、电子书三个复制即用的提示词。',
      chip1: '3 个提示词',
      chip2: '只改 [ ] 里的内容',
      chip3: '周日晚上 10 分钟点检',
      howT: '这样用',
      how: [
        '① 用一句话写下去年没守住的决心。例：“英语又是三天就停了。”',
        '② 复制下面的提示词，只把 [ ] 里的内容换成自己的情况，发给 AI。',
        '③ 把它回复末尾的“每周点检问题”在每周日晚上再粘贴回去。'
      ],
      copy: '复制',
      promptWord: '提示词',
      prompts: [
        {
          id: 'ny-study',
          name: '📚 学习 — 2027 年考试·证书计划',
          sub: '证书、工作中的 AI 都好，按 4 周一段排好一整年',
          tip: '如果计划太满，回它一句“减到只做 80% 就能完成的量”。',
          body: [
            '你是我的 2027 年学习教练。我准备考 [要学的内容：例如职业资格、计算机证书、工作中的 AI]。',
            '',
            '我的情况',
            '- 每天能用的时间：[例如工作日 40 分钟、周末 1 小时]',
            '- 去年没坚持下来的原因：[例如太忙；停几天就再也接不上]',
            '- 考试或截止日期：[有就写日期，没有就写“无”]',
            '',
            '请据此制定 2027 年 1 月到 12 月的现实计划。条件有三条。',
            '1. 把量定得宽松一点，完成 80% 就算成功。',
            '2. 一定给忙的日子加一个“最低版本”，例如只复习 10 分钟、只做 2 道题。',
            '3. 每 4 周分成一段，每个月只写一件“这个月要完成的事”。',
            '',
            '在计划最下面，写一个“每周点检问题”，方便我每周日晚上贴回给你。',
            '点检问题要包含：① 上周做到了什么 ② 没做到什么、为什么 ③ 这周要改的 1 件事 ④ 这周一定要做的 3 件事。',
            '另外，我贴回来的时候，告诉我现在是全年的第几周。'
          ].join('\n')
        },
        {
          id: 'ny-english',
          name: '🗣️ 英语 — 2027 年开口练习',
          sub: '从喜欢的题材开始，每天 10 分钟；停一周也能接上',
          tip: '习惯靠的是重新开始，不是完美连续 —— 提示词里已经写了停一周后怎么回来。',
          body: [
            '你是我的 2027 年英语口语教练。我的目标是 [例如旅行时能说几句／接待外国客人／在会上说一句话]。',
            '',
            '我的情况',
            '- 现在的水平：[例如能读单词，但说不出来]',
            '- 每天能用的时间：[例如 10 分钟]',
            '- 喜欢的东西：[例如旅行、咖啡、电视剧]',
            '',
            '制定 2027 年计划时，请这样做。',
            '1. 每月目标要看得见，比如“这个月大声说出 20 个句子”。',
            '2. 每周一给我 3 句关于 [喜欢的东西] 的短英语句子，再加“本周一句”实用表达，做成大声跟读的固定动作。',
            '3. 每天的量控制在 10 分钟内；忙的时候降到“只跟读今天这一句”，也不要中断。',
            '',
            '计划下面，请写 5 个“每周点检问题”，方便我每周日晚上发给你。',
            '再用一行告诉我：停了一周之后，下周怎么马上重新开始。'
          ].join('\n')
        },
        {
          id: 'ny-ebook',
          name: '✍️ 电子书 — 2027 年写完一本',
          sub: '1~2 月目录和第一章，3~10 月初稿和修改，11 月封面，12 月上架',
          tip: '[ ] 里的平台换成你实际在用的（例如 Payhip、Gumroad、Naver 智能商店）。',
          body: [
            '你是我的电子书出版搭档。我想在 2027 年完成一本写自己经验的电子书 [一本：例如 50 多岁女性开小店的经验]，并在 [平台：例如 Payhip、Gumroad、Naver 智能商店] 上架。',
            '',
            '我的情况',
            '- 每周能用的时间：[例如周末 2 小时]',
            '- 我最熟悉的事：[例如经营无人咖啡店 3 年]',
            '- 写给谁看：[例如 40~50 岁准备创业的人]',
            '',
            '请把 2027 年分成 12 个月来安排。条件如下。',
            '1. 第一个月不要追求完美的目录；1~2 月完成目录初稿和第一章初稿。',
            '2. 3~10 月每月写 1~2 章，反复“写初稿→修改”；11 月定封面、书名和价格；12 月上架并发布公告。',
            '3. 忙的周提前定好最低版本，比如“只写 500 字”；落下的进度吸收到下个月第一周，保证整体不超过一年。',
            '',
            '在这份计划下面，写一个“每周点检问题”，方便我每周日晚上贴回给你。',
            '要问到：上周写了多少、卡在哪里、这周要写的章节的第一句。'
          ].join('\n')
        }
      ],
      noteT: '用之前先知道',
      notes: [
        '快闪店在 12 月 17~20 日开了四天就结束了。这张卡片只是借它的做法做成谁都能用的提示词，与 OpenAI 没有任何合作。',
        'AI 给的计划只是初稿。如果太满，就回它“减到只做 80% 就能完成的量”。',
        '考试日期、资格条件等重要信息，别只信 AI，要到官方公告里核对。',
        '名字、电话、公司内部资料等敏感内容不要写进 [ ]。'
      ],
      srcLabel: '来源：每日经济 旅行+《和 ChatGPT 一起准备新年有什么不一样……探访“닷생본부”快闪店［探访］》（2026.12.24）',
      srcLink: '读探访报道'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }

  function promptCard(t, p, i) {
    var id = p.id;
    return '<article class="prompt ny-prompt">' +
      '<div class="prompt-head">' +
        '<b><span class="pnum">' + esc(t.promptWord || 'P' + (i + 1)) + '</span> ' + esc(p.name) + '</b>' +
        '<button class="copy" type="button" data-copy="' + id + '" aria-label="' + esc(t.copy) + '">📋 <span>' + esc(t.copy) + '</span></button>' +
      '</div>' +
      '<p class="ny-sub">' + esc(p.sub) + '</p>' +
      '<pre class="prompt-body" data-prompt="' + id + '">' + esc(p.body) + '</pre>' +
      '<p class="ny-tip"><b aria-hidden="true">📌</b><span>' + esc(p.tip) + '</span></p>' +
      '</article>';
  }

  window.DanbiNewYear = {
    teaser: function (lang) {
      var t = T(lang);
      return '<section class="newyear" id="newyear-2027" aria-labelledby="nyT">' +
        '<div class="ny-head">' +
          '<p class="ny-kick">' + esc(t.kick) + '</p>' +
          '<h2 id="nyT">' + esc(t.title) + '</h2>' +
          '<p class="ny-lead">' + esc(t.lead) + '</p>' +
          '<div class="ny-chips">' +
            '<span>' + esc(t.chip1) + '</span><span>' + esc(t.chip2) + '</span><span>' + esc(t.chip3) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="ny-how">' +
          '<h3>' + esc(t.howT) + '</h3>' +
          '<ol>' + t.how.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ol>' +
        '</div>' +
        '<div class="ny-prompts">' +
          t.prompts.map(function (p, i) { return promptCard(t, p, i); }).join('') +
        '</div>' +
        '<div class="ny-notes">' +
          '<h3>' + esc(t.noteT) + '</h3>' +
          '<ul>' + t.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<p class="ny-src">' +
          '<span>' + esc(t.srcLabel) + '</span>' +
          '<a href="' + SRC_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.srcLink) + ' ↗</a>' +
        '</p>' +
      '</section>';
    }
  };
})();
