/* ==========================================================================
   단비랩 AI 가이드 — 🗺️ GEO 무료 1년 계획표 (미니 가이드)
   --------------------------------------------------------------------------
   · app.js 의 첫 화면에서 window.DanbiGeoPlan.teaser(lang) 로 들어갑니다.
   · 2026-12-24 브랜드메리디언(오픈애즈 칼럼)이 공개한 '소상공인·작은 브랜드
     AI 검색 마케팅(GEO) 무료로 하기 — 1주·1개월·3개월·1년 계획표'를 읽고
     기간별 실행표·질문 5개 기록표·하지 않아도 되는 일로 정리했습니다.
   · KR·EN·JP·CN 네 언어를 이 파일 안에 두어, 다른 모듈을 고치지 않고 읽힙니다.
   · 공식 로고·심볼은 쓰지 않고, 개인정보·실명·키 값은 넣지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var OPENADS_URL = 'https://www.openads.co.kr/content/contentDetail?contsId=21885';
  var GOOGLE_URL = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide';

  var TX = {
    ko: {
      kick: '🗺️ GEO 무료 1년 계획 · 2026.12.24',
      title: 'GEO 무료 1년 계획표 — 1주·1개월·3개월·1년',
      lead: 'AI 답변에 우리 가게·사이트가 나오게 하는 일(GEO)은 광고비 없이, 한 달 5~8시간이면 시작할 수 있습니다. 브랜드메리디언이 12월 24일 공개한 ‘소상공인·작은 브랜드 AI 검색 마케팅(GEO) 무료 1년 계획표’를 기간별 실행표, 질문 5개 기록표, 하지 않아도 되는 일로 정리했습니다.',
      chip1: '광고비 0원 · 월 5~8시간',
      chip2: '기록은 매달, 판단은 석 달마다',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '52/63', l: '5주 실측에서 1위가 한 번도 안 바뀐 제품·서비스 수' },
        { v: '1.8계단', l: '7~10위 브랜드가 한 주에 평균 오르내린 계단 수' },
        { v: '64%', l: '네이버 AI 브리핑이 출처로 쓴 블로그 중 석 달 안에 쓴 글' },
        { v: '54%', l: '그 출처 블로그 중 5주 가운데 1주만 보인 비율' }
      ],
      mottoT: '기록은 매달, 판단은 석 달마다',
      mottoD: '순위는 위쪽이 단단하고 아래쪽이 흔들립니다. 매주 순위가 움직였다고 글을 갈아엎지 마세요.',
      phasesT: '기간별 실행표 — 한 달에 5~8시간',
      phases: [
        {
          tag: '1주 · 약 2시간 · 목표: 출발점 기록',
          t: '질문 5개를 기록하고, 봇 차단·색인부터 확인',
          items: [
            '질문 5개 기록표: 브랜드 이름을 뺀 질문을 ChatGPT·구글·네이버·퍼플렉시티에 두세 번씩 묻고 표에 적습니다. (30분)',
            '주소창에 “우리사이트주소/robots.txt”를 넣어 OAI-SearchBot(ChatGPT 검색)·Yeti(네이버)·Googlebot(구글) 아래에 “Disallow: /”가 있는지 봅니다.',
            '네이버 서치어드바이저와 구글 서치콘솔에 등록합니다.',
            '서치콘솔 → 설정 → Google 검색 생성형 AI가 ‘포함’인지 확인합니다.'
          ]
        },
        {
          tag: '1개월 · 약 5시간 · 목표: 정보 바로잡기',
          t: 'AI가 읽을 정보를 맞춘다',
          items: [
            '업체 정보: 매장은 네이버 스마트플레이스·구글 비즈니스 프로필, 온라인만 하면 ChatGPT 비즈니스 허브에 등록합니다.',
            '회사 소개는 “누구에게 무엇을 파는 어디” 한 문장으로 쓰고 홈페이지·업체 정보·SNS에 똑같이 넣습니다.',
            '대표 상품 1개는 가격·맞는 사람·재료나 규격·배송·교환 조건을 이미지 밖에 글자로 적습니다.',
            '자주 묻는 질문 5개: 질문은 소제목으로, 답은 첫 문장으로 씁니다.'
          ]
        },
        {
          tag: '3개월 · 월 약 8시간 · 목표: 좁은 질문에 답 쌓기',
          t: '상황이 들어간 좁은 질문 3개로 노출을 만든다',
          items: [
            '“수제 쿠키 추천”보다 “여름에 녹지 않는 답례품 쿠키”처럼 상황이 들어간 질문 3개를 고릅니다.',
            '글 4편: 2주에 한 편, 직접 겪은 일로 씁니다.',
            '대표 상품에서 한 일을 상품 4개에 되풀이합니다.',
            '출처로 나온 외부 사이트에 틀린 정보 수정을 요청하고, 솔직한 후기를 부탁합니다. 대가를 줬다면 후기에 표시합니다.',
            '서치콘솔 → 실적 → 생성형 AI 보고서에서 우리 링크가 보인 횟수를 매달 적습니다.'
          ]
        },
        {
          tag: '4~12개월 · 월 약 6시간 · 목표: 질문 넓히기',
          t: '분기마다 주제 하나 — 질문을 20개까지 넓힌다',
          items: [
            '4~6개월: 질문 5개 → 10개, 글은 한 달 2편.',
            '7~9개월: 거래처·협회·지역 매체에 소개 자료를 보내고 후기를 꾸준히 받습니다.',
            '10~12개월: 1년 동안의 주문과 문의를 정리한 우리만의 자료를 공개하고, 질문을 20개로 늘립니다.',
            '석 달째에 질문마다 노출·순위 중 하나만 KPI로 다시 고릅니다.'
          ]
        }
      ],
      recordT: '질문 5개 기록표 — 이렇게 적습니다',
      swipe: '↔ 표는 좌우로 밀어 보세요',
      recordCols: ['질문', 'AI', '나왔나', '몇 번째', '설명이 맞나', '대신 나온 곳', '출처 사이트'],
      recordRows: [
        ['선물용 수제 쿠키 추천해 줘', 'ChatGPT', '아니요', '—', '—', 'A·B·C 브랜드', '블로그 2 · 쇼핑몰 1'],
        ['여름에 안 녹는 답례품 쿠키', '퍼플렉시티', '예', '3번째', '가격이 옛날 값', 'D·E 브랜드', '우리 상품 페이지']
      ],
      recordNote: '표는 지어낸 예시입니다. 노출 = 우리가 나온 답변 ÷ 답변 전체, 순위 = 우리가 나온 답변 중 몇 번째. 같은 질문 답변의 절반 이상에 나오고 그 상태가 석 달 이어지면 순위로 넘어갑니다.',
      dontT: '하지 않아도 되는 일 — 구글 공식 안내(2026.12.2 갱신)',
      donts: [
        ['llms.txt 만들기', '구글 검색은 이 파일을 쓰지 않습니다'],
        ['글을 잘게 쪼개기', '그럴 필요가 없습니다'],
        ['AI용으로 문장을 따로 고쳐 쓰기', 'AI는 비슷한 말과 뜻을 이해합니다'],
        ['가짜 후기·언급 늘리기', '도움이 적고 스팸은 걸러냅니다'],
        ['질문마다 비슷한 페이지 찍어 내기', '스팸 정책 위반, 장기적으로도 효과 없음']
      ],
      noteT: '읽을 때 알아 두세요',
      notes: [
        '이 계획은 브랜드메리디언(오픈애즈 칼럼, 2026.12.24)이 제안한 기준입니다. 업종·사이트 상태에 따라 걸리는 시간과 순서는 달라질 수 있습니다.',
        '63종 5주 실측(2026.11.23~12.21)과 네이버 AI 브리핑 출처 분석은 그 회사 자체 집계입니다. 다섯 주 데이터라 추세로만 읽으세요.',
        '네이버는 AI 브리핑의 출처 선정 기준을 공개하지 않았습니다. 노출과 순위를 보장하는 방법은 없습니다.',
        '구글 공식 안내는 구글 검색 기준입니다. 다른 AI의 기준은 다를 수 있습니다.'
      ],
      srcLabel: '출처: 브랜드메리디언, 소상공인·작은 브랜드 AI 검색 마케팅(GEO) 무료로 하기 (오픈애즈, 2026.12.24) · Google 검색 센터, 생성형 AI 검색 안내 (2026.12.2 갱신)',
      srcLink: '오픈애즈 칼럼',
      srcLink2: '구글 공식 안내'
    },
    en: {
      kick: '🗺️ Free 1-year GEO plan · Dec 24, 2026',
      title: 'The free 1-year GEO plan — week 1, month 1, month 3, year 1',
      lead: 'Getting your shop or site named in AI answers (GEO) starts with no ad budget and 5 to 8 hours a month. Brand Meridian published a free one-year GEO plan for small businesses on 24 December; here it is as a schedule, a five-question log and a list of work you can skip.',
      chip1: '₩0 ads · 5–8 h a month',
      chip2: 'Log monthly, judge quarterly',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '52/63', l: 'products and services whose No. 1 spot never changed in a five-week trial' },
        { v: '1.8 steps', l: 'average weekly move up or down for brands ranked 7th–10th' },
        { v: '64%', l: 'of blog posts cited by Naver’s AI Brief were written in the last three months' },
        { v: '54%', l: 'of those cited posts appeared in only one of the five weeks' }
      ],
      mottoT: 'Log every month, judge every three months',
      mottoD: 'Top spots hold firm; lower spots move. Do not rewrite your posts because a weekly rank wobbled.',
      phasesT: 'The schedule — 5 to 8 hours a month',
      phases: [
        {
          tag: 'Week 1 · about 2 hours · Goal: record where you start',
          t: 'Log 5 questions, then check bot blocks and indexing',
          items: [
            'Five-question log: ask questions without your brand name on ChatGPT, Google, Naver and Perplexity two or three times each, and write the answers in the table. (30 minutes)',
            'Open your-site-address/robots.txt in the address bar and check whether OAI-SearchBot (ChatGPT Search), Yeti (Naver) or Googlebot (Google) has “Disallow: /”.',
            'Register with Naver Search Advisor and Google Search Console.',
            'In Search Console, check that Settings → Generative AI in Google Search is set to “included”.'
          ]
        },
        {
          tag: 'Month 1 · about 5 hours · Goal: get your details right',
          t: 'Match the information AI reads',
          items: [
            'Business listing: shops on Naver Smart Place and Google Business Profile; online-only brands on ChatGPT Business Hub.',
            'One-line company description: write “who we sell what to, and where we are” and use the same sentence on your site, listings and social profiles.',
            'One flagship product: put price, who it is for, materials or size, and shipping and return terms in text outside the image.',
            'Five FAQs: make each question a subheading and answer it in the first sentence.'
          ]
        },
        {
          tag: 'Month 3 · about 8 h a month · Goal: answers to narrow questions',
          t: 'Earn mentions through 3 narrow, situational questions',
          items: [
            'Pick three questions with a situation in them — “a gift cookie that does not melt in summer” rather than “best handmade cookies”.',
            'Four posts: one every two weeks, written from something you actually experienced.',
            'Repeat what you did for the flagship product on four more products.',
            'Ask sites cited as sources to correct wrong details, and ask customers for honest reviews. If you paid for a review, say so on the review.',
            'In Search Console → Performance → Generative AI report, log monthly how many times your link appeared in Google AI answers.'
          ]
        },
        {
          tag: 'Months 4–12 · about 6 h a month · Goal: widen the questions',
          t: 'One theme a quarter — up to 20 questions',
          items: [
            'Months 4–6: questions from 5 to 10; two posts a month.',
            'Months 7–9: send introduction materials to partners, associations and local media, and keep collecting reviews.',
            'Months 10–12: publish your own data from a year of orders and questions, and widen to 20 questions.',
            'In month 3, go back to the KPI table and pick one KPI per question — visibility or rank.'
          ]
        }
      ],
      recordT: 'The five-question log — how to fill it in',
      swipe: '↔ Swipe the table sideways',
      recordCols: ['Question', 'AI', 'Shown?', 'Position', 'Details right?', 'Who appeared instead', 'Source sites'],
      recordRows: [
        ['Best handmade cookies for a gift', 'ChatGPT', 'No', '—', '—', 'Brands A, B, C', '2 blogs · 1 shop'],
        ['Gift cookies that do not melt in summer', 'Perplexity', 'Yes', '3rd', 'Old price', 'Brands D, E', 'Our product page']
      ],
      recordNote: 'The rows are made-up examples. Visibility = answers you appeared in ÷ all answers; rank = your position among answers you appeared in. Move to rank when you appear in more than half the answers for a question and that holds for three months.',
      dontT: 'Work you can skip — Google’s official guidance (updated 2 Dec 2026)',
      donts: [
        ['Make an llms.txt file', 'Google Search does not use this file'],
        ['Split posts into tiny pieces', 'No need'],
        ['Rewrite sentences separately for AI', 'AI understands similar words and meaning'],
        ['Buy or invent reviews and mentions', 'Little help, and spam is filtered out'],
        ['Generate near-identical pages for each question', 'Violates the spam policy; no long-term effect']
      ],
      noteT: 'Before you use these numbers',
      notes: [
        'This plan is the one Brand Meridian proposed (OpenAds column, 24 Dec 2026). Time and order will differ by industry and site condition.',
        'The five-week trial of 63 products (23 Nov–21 Dec 2026) and the Naver AI Brief source analysis are Brand Meridian’s own counts. Five weeks is a short window — read them as a trend.',
        'Naver has not published how Naver AI Brief selects its sources. No method guarantees visibility or rank.',
        'Google’s official guidance covers Google Search. Other AI services may apply different criteria.'
      ],
      srcLabel: 'Sources: Brand Meridian, Free GEO for small businesses (OpenAds, 24 Dec 2026) · Google Search Central, AI features guidance (updated 2 Dec 2026)',
      srcLink: 'OpenAds column',
      srcLink2: 'Google guidance'
    },
    jp: {
      kick: '🗺️ GEO無料1年計画 · 2026.12.24',
      title: 'GEO無料1年計画表 — 1週目・1か月・3か月・1年',
      lead: 'AIの回答に自分の店やサイトの名前が出るようにする仕事（GEO）は、広告費なしで、月5〜8時間から始められます。Brand Meridianが12月24日に公開した「小規模事業者・小さなブランドのためのAI検索マーケティング（GEO）無料1年計画」を、期間別の実行表・5つの質問の記録表・やらなくていいことにまとめました。',
      chip1: '広告費0円 · 月5〜8時間',
      chip2: '記録は毎月、判断は3か月ごと',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '52/63', l: '5週間の実測で、1位が一度も変わらなかった製品・サービスの数' },
        { v: '1.8段', l: '7〜10位のブランドが1週間に平均で上下した順位' },
        { v: '64%', l: 'ネイバーAIブリーフィングが引用元にしたブログのうち、3か月以内に書かれた記事' },
        { v: '54%', l: 'その引用元ブログのうち、5週間のうち1週だけ登場した割合' }
      ],
      mottoT: '記録は毎月、判断は3か月ごと',
      mottoD: '上位は固く、下位は揺れます。毎週の順位が動いたくらいで記事を書き直さないでください。',
      phasesT: '期間別の実行表 — 月5〜8時間',
      phases: [
        {
          tag: '1週目 · 約2時間 · 目標：出発点の記録',
          t: '質問5つを記録し、ボット制限とインデックスから確認',
          items: [
            '質問5つの記録表：ブランド名を入れない質問をChatGPT・Google・ネイバー・Perplexityに2〜3回ずつ聞き、表に書きます。（30分）',
            'アドレスバーに「自分のサイトのアドレス/robots.txt」を入れ、OAI-SearchBot（ChatGPT検索）・Yeti（ネイバー）・Googlebot（Google）の下に「Disallow: /」がないか見ます。',
            'ネイバー・サーチアドバイザーとGoogle Search Consoleに登録します。',
            'サーチコンソールの「設定 → Google検索の生成AI」が「含む」になっているか確認します。'
          ]
        },
        {
          tag: '1か月 · 約5時間 · 目標：情報を正しくする',
          t: 'AIが読む情報をそろえる',
          items: [
            '店舗情報：店舗はネイバーのスマートプレイスとGoogleビジネスプロフィール、オンラインだけならChatGPTビジネスハブに登録します。',
            '会社紹介は「だれに何を売る、どこにある会社か」を一文にし、ホームページ・店舗情報・SNSに同じ文で書きます。',
            '代表商品1つは、価格・合う人・材料や規格・配送・交換条件を画像の外に文字で書きます。',
            'よくある質問5つ：質問は小見出し、答えは最初の一文に。'
          ]
        },
        {
          tag: '3か月 · 月約8時間 · 目標：狭い質問で露出を作る',
          t: '状況が入った狭い質問3つで回答を積む',
          items: [
            '「手作りクッキー おすすめ」より「夏に溶けないのしクッキー」のように、状況が入った質問を3つ選びます。',
            '記事4本：2週に1本、自分が実際に経験したことから書きます。',
            '代表商品でやったことを、商品4つでもう一度やります。',
            '引用元として出てきた外部サイトに誤りの修正を依頼し、正直なレビューをお願いします。報酬を渡したならレビューに明記します。',
            'サーチコンソール → パフォーマンス → 生成AIレポートで、自分のリンクが表示された回数を毎月記録します。'
          ]
        },
        {
          tag: '4〜12か月 · 月約6時間 · 目標：質問を広げる',
          t: '四半期ごとにテーマを1つ — 質問を20個まで広げる',
          items: [
            '4〜6か月：質問を5個から10個へ、記事は月2本。',
            '7〜9か月：取引先・協会・地域メディアに紹介資料を送り、レビューを続けて集めます。',
            '10〜12か月：1年間の注文と問い合わせをまとめた自分だけの資料を公開し、質問を20個に増やします。',
            '3か月目に、質問ごとに露出か順位のどちらか1つだけをKPIに選び直します。'
          ]
        }
      ],
      recordT: '質問5つの記録表 — こう書きます',
      swipe: '↔ 表は左右にスワイプできます',
      recordCols: ['質問', 'AI', '出たか', '何番目', '説明は合っているか', '代わりに出たところ', '引用元サイト'],
      recordRows: [
        ['贈り物用の手作りクッキーを教えて', 'ChatGPT', 'いいえ', '—', '—', 'A・B・Cブランド', 'ブログ2 · ショップ1'],
        ['夏に溶けないのしクッキー', 'Perplexity', 'はい', '3番目', '価格が古い', 'D・Eブランド', '自社商品ページ']
      ],
      recordNote: '表は例（架空の内容）です。露出＝出た回答数 ÷ 回答全体、順位＝出た回答の中での順番。同じ質問の回答の半分以上に出て、その状態が3か月続いたら順位へ移ります。',
      dontT: 'やらなくていいこと — Google公式案内（2026.12.2更新）',
      donts: [
        ['llms.txtを作る', 'Google検索はこのファイルを使いません'],
        ['記事を細かく分ける', 'その必要はありません'],
        ['AI向けに文章を書き直す', 'AIは似た言葉と意味を理解します'],
        ['偽のレビューや言及を増やす', '効果は小さく、スパムは除外されます'],
        ['質問ごとに似たページを作りまくる', 'スパムポリシー違反。長期でも効果なし']
      ],
      noteT: '読むときの注意',
      notes: [
        'この計画はBrand Meridian（オープンアッズのコラム、2026.12.24）が提案した基準です。業種やサイトの状態によって時間と順番は変わります。',
        '63製品・5週間の実測（2026.11.23〜12.21）とネイバーAIブリーフィングの引用元分析は同社自身の集計です。5週間のデータなので傾向として読んでください。',
        'ネイバーはAIブリーフィングの引用元の選び方を公開していません。露出と順位を保証する方法はありません。',
        'Googleの公式案内はGoogle検索の基準です。ほかのAIでは基準が違うことがあります。'
      ],
      srcLabel: '出典：Brand Meridian「小規模事業者・小さなブランドのAI検索マーケティング（GEO）を無料で」（オープンアッズ、2026.12.24）· Google検索セントラル「生成AI検索の案内」（2026.12.2更新）',
      srcLink: 'オープンアッズのコラム',
      srcLink2: 'Google公式案内'
    },
    cn: {
      kick: '🗺️ GEO 免费一年计划 · 2026.12.24',
      title: 'GEO 免费一年计划表 —— 第 1 周 · 第 1 个月 · 第 3 个月 · 第 1 年',
      lead: '让自己的店铺或网站在 AI 回答里出现（GEO），不用广告费，每月 5~8 小时就能开始。Brand Meridian 在 12 月 24 日发布了面向小微企业和个人品牌的“AI 搜索营销（GEO）免费一年计划”，这里整理成阶段执行表、五个问题记录表和“可以不做的事”。',
      chip1: '广告费 0 元 · 每月 5~8 小时',
      chip2: '每月记录，每三个月判断',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '52/63', l: '五周实测中，第一位一次都没变的产品与服务数量' },
        { v: '1.8 位', l: '排第 7~10 名的品牌每周平均上下浮动的名次' },
        { v: '64%', l: 'Naver AI 简报引用的博客文章中，三个月内写的比例' },
        { v: '54%', l: '这些被引用文章里，只在五周中的一周出现的比例' }
      ],
      mottoT: '每月记录，每三个月判断',
      mottoD: '前面的稳住不动，后面的容易晃。不要因为每周排名动了就重写文章。',
      phasesT: '阶段执行表 —— 每月 5~8 小时',
      phases: [
        {
          tag: '第 1 周 · 约 2 小时 · 目标：记下起点',
          t: '记下 5 个问题，先查机器人拦截和收录',
          items: [
            '五个问题记录表：用不带品牌名的问题，分别在 ChatGPT、Google、Naver、Perplexity 上问两三次，写进表里。（30 分钟）',
            '在地址栏输入“你的网址/robots.txt”，看 OAI-SearchBot（ChatGPT 搜索）、Yeti（Naver）、Googlebot（Google）下面有没有“Disallow: /”。',
            '注册 Naver 站长工具（Search Advisor）和 Google Search Console。',
            '在 Search Console 的“设置 → Google 搜索生成式 AI”里确认选的是“包含”。'
          ]
        },
        {
          tag: '第 1 个月 · 约 5 小时 · 目标：把信息改对',
          t: '让 AI 读到的信息保持一致',
          items: [
            '商家信息：有门店的登记 Naver 智能店铺和 Google 商家资料；只在线上经营的登记 ChatGPT 商业中心。',
            '公司介绍用一句“卖给谁、卖什么、在哪里”，在官网、商家信息和社交媒体上写同一句。',
            '一个代表商品：把价格、适合谁、材料或规格、配送和退换条件写在图片之外的文字里。',
            '五个常见问题：问题做小标题，答案放在第一句。'
          ]
        },
        {
          tag: '第 3 个月 · 每月约 8 小时 · 目标：在窄问题上积累曝光',
          t: '用 3 个带情境的窄问题积累回答',
          items: [
            '不要选“手工曲奇推荐”，而选“夏天不化的伴手礼曲奇”这类带情境的问题 3 个。',
            '文章 4 篇：两周一篇，写自己亲身经历的事。',
            '把代表商品做过的事，在另外 4 个商品上再做一遍。',
            '请被引用的外部网站改正错误信息，请顾客写真实评价。如果给了报酬，要在评价里注明。',
            '在 Search Console → 效果 → 生成式 AI 报告里，每月记下你的链接出现在 Google AI 回答里的次数。'
          ]
        },
        {
          tag: '第 4~12 个月 · 每月约 6 小时 · 目标：扩大问题',
          t: '每季度一个主题 —— 问题扩到 20 个',
          items: [
            '第 4~6 个月：问题从 5 个扩到 10 个，每月 2 篇文章。',
            '第 7~9 个月：给合作方、协会、地方媒体发介绍资料，持续收集评价。',
            '第 10~12 个月：公开整理了一年订单和咨询的自家资料，问题扩到 20 个。',
            '第 3 个月时回到表里，每个问题只选一个 KPI：曝光或排名。'
          ]
        }
      ],
      recordT: '五个问题记录表 —— 这样填',
      swipe: '↔ 表格可左右滑动',
      recordCols: ['问题', 'AI', '出现吗', '第几位', '说明对吗', '是谁出现', '来源网站'],
      recordRows: [
        ['送人用的手工曲奇推荐', 'ChatGPT', '没有', '—', '—', 'A、B、C 品牌', '博客 2 · 商店 1'],
        ['夏天不化的伴手礼曲奇', 'Perplexity', '有', '第 3 位', '价格是旧的', 'D、E 品牌', '我们的商品页']
      ],
      recordNote: '表里是举例（虚构内容）。曝光 = 出现你的回答数 ÷ 全部回答数；排名 = 在出现你的回答里排第几。同一问题的回答里一半以上出现、并持续三个月，再转为看排名。',
      dontT: '可以不做的事 —— Google 官方指南（2026.12.2 更新）',
      donts: [
        ['做 llms.txt 文件', 'Google 搜索不用这个文件'],
        ['把文章切得很碎', '没有必要'],
        ['专门为 AI 重写句子', 'AI 能理解相近的词和意思'],
        ['刷假评价和提及', '帮助不大，垃圾内容会被过滤'],
        ['为每个问题批量做相似页面', '违反垃圾内容政策，长期也没效果']
      ],
      noteT: '读这些数字前先知道',
      notes: [
        '这份计划是 Brand Meridian（OpenAds 专栏，2026.12.24）提出的标准。所需时间和顺序会因行业和网站状况而不同。',
        '63 个产品、五周实测（2026.11.23~12.21）和 Naver AI 简报来源分析是该公司的自行统计。只有五周数据，请当作趋势来看。',
        'Naver 没有公开 AI 简报的来源挑选标准。没有任何方法能保证曝光和排名。',
        'Google 的官方指南是 Google 搜索的标准，其他 AI 的标准可能不同。'
      ],
      srcLabel: '来源：Brand Meridian《小微企业·小品牌的 AI 搜索营销（GEO）免费做》（OpenAds，2026.12.24）· Google 搜索中心《生成式 AI 搜索指南》（2026.12.2 更新）',
      srcLink: 'OpenAds 专栏',
      srcLink2: 'Google 官方指南'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }

  function statBlock(s) {
    return '<li class="gp-stat"><b>' + esc(s.v) + '</b><span>' + esc(s.l) + '</span></li>';
  }
  function phaseBlock(t, i) {
    var p = t.phases[i];
    return '<li class="gp-phase">' +
      '<p class="gp-tag">' + esc(p.tag) + '</p>' +
      '<h3>' + esc(p.t) + '</h3>' +
      '<ul class="gp-do">' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
      '</li>';
  }
  function logTable(t) {
    return '<div class="gp-tablewrap"><table class="gp-table">' +
      '<thead><tr>' + t.recordCols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead>' +
      '<tbody>' + t.recordRows.map(function (row) {
        return '<tr>' + row.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  window.DanbiGeoPlan = {
    teaser: function (lang) {
      var t = T(lang);
      return '<section class="geoplan" id="geo-plan" aria-labelledby="gpT">' +
        '<div class="gp-head">' +
          '<p class="gp-kick">' + esc(t.kick) + '</p>' +
          '<h2 id="gpT">' + esc(t.title) + '</h2>' +
          '<p class="gp-lead">' + esc(t.lead) + '</p>' +
          '<div class="gp-chips">' +
            '<span>' + esc(t.chip1) + '</span><span>' + esc(t.chip2) + '</span><span>' + esc(t.chip3) + '</span>' +
          '</div>' +
        '</div>' +
        '<ul class="gp-stats" aria-label="' + esc(t.kick) + '">' +
          t.stats.map(statBlock).join('') +
        '</ul>' +
        '<p class="gp-motto"><b>' + esc(t.mottoT) + '</b><span>' + esc(t.mottoD) + '</span></p>' +
        '<h3 class="gp-sub">' + esc(t.phasesT) + '</h3>' +
        '<ol class="gp-phases">' +
          t.phases.map(function (_, i) { return phaseBlock(t, i); }).join('') +
        '</ol>' +
        '<h3 class="gp-sub">' + esc(t.recordT) + '</h3>' +
        logTable(t) +
        '<p class="gp-swipe">' + esc(t.swipe) + '</p>' +
        '<p class="gp-logNote">' + esc(t.recordNote) + '</p>' +
        '<h3 class="gp-sub">' + esc(t.dontT) + '</h3>' +
        '<ul class="gp-donts">' + t.donts.map(function (d) {
          return '<li><b>' + esc(d[0]) + '</b><span aria-hidden="true">→</span><span>' + esc(d[1]) + '</span></li>';
        }).join('') + '</ul>' +
        '<div class="gp-notes">' +
          '<h3>' + esc(t.noteT) + '</h3>' +
          '<ul>' + t.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<p class="gp-src">' +
          '<span>' + esc(t.srcLabel) + '</span>' +
          '<a href="' + OPENADS_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.srcLink) + ' ↗</a>' +
          '<a href="' + GOOGLE_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.srcLink2) + ' ↗</a>' +
        '</p>' +
      '</section>';
    }
  };
})();
