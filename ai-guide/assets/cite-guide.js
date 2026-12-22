/* ==========================================================================
   단비랩 AI 가이드 — 🔎 AI 검색에 인용되는 구조 5단계 (미니 가이드)
   --------------------------------------------------------------------------
   · app.js 의 첫 화면에서 window.DanbiCiteGuide.teaser(lang) 로 들어갑니다.
   · 2026-12-22 아이디어 창고 카드 b20261222-05 에서 나온 내용으로,
     SISTRIX 'AI Search in 2026'(2026.12.14 영어판)을 WebVisiblity가 12.21 정리한 글과
     SISTRIX 원문을 읽고 수치를 확인해 다섯 단계로 정리했습니다.
   · KR·EN·JP·CN 네 언어를 이 파일 안에 두어, 다른 모듈을 고치지 않고 읽힙니다.
   · 공식 로고·심볼은 쓰지 않고, 개인정보·실명·키 값은 넣지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var SRC_URL = 'https://www.webvisiblity.com/news/sistrix-ai-search-2026-brand-mentions-third-party-sources';
  var SISTRIX_URL = 'https://www.sistrix.com/blog/ai-search-2026/';

  var TX = {
    ko: {
      kick: '🔎 AI 검색 인용 연구 · SISTRIX 2026.12',
      title: 'AI 검색에 인용되는 구조 5단계',
      lead: 'AI가 브랜드 이름을 말할 때, 출처가 붙은 언급의 54%에는 그 브랜드의 자사 사이트가 없었습니다. 구매 질문에서는 66%였습니다. 독일 280개 브랜드와 AI 답변 약 71,000개를 분석한 SISTRIX 연말 리포트(2026.12.14 영어판)를 WebVisiblity가 12월 21일 정리한 내용입니다. 내 사이트와 내 가게가 AI 답변에 불리려면 무엇부터 손대야 하는지 다섯 단계로 모았습니다.',
      chip1: '280개 브랜드 · AI 답변 71,000개',
      chip2: '5단계',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '54%', l: '출처가 붙은 브랜드 언급 중 자사 사이트가 빠진 비율' },
        { v: '66%', l: '구매 질문에서 자사 사이트가 빠진 비율' },
        { v: '2~3배', l: '제3자 페이지(리테일·미디어·유튜브·포럼)가 인용된 빈도' },
        { v: '2.1배', l: '구조가 잘 잡힌 페이지가 인용된 빈도 (96,418쪽 분석)' }
      ],
      stepsT: '무엇부터 할까요?',
      steps: [
        {
          t: '공식 소개·FAQ 페이지 한 장 만들기',
          d: '사이트 첫 화면이나 ‘소개·자주 묻는 질문’ 한 장에 ‘누가, 어디서, 무엇을, 어떻게’를 한눈에 적습니다. 실제로 받는 질문 5~10개와 그 답도 같은 장에 두세요. AI가 내 이름을 설명할 때 가장 먼저 찾을 공식 출발점입니다.',
          tip: '예: ○○는 무엇을 하는 곳인가요? · 어디서 시작하나요? · 무료인가요? · 어떤 사람에게 맞나요?'
        },
        {
          t: '목차 + H2 소제목 5개 이상 + Article 구조화 데이터',
          d: '긴 글에는 목차와 H2 소제목을 다섯 개 이상 두고, 글에 Article 구조화 데이터(제목·작성자·날짜)를 넣습니다. SISTRIX가 96,418쪽을 분석한 인용 연구에서 기본 구조가 잡힌 페이지는 그렇지 않은 페이지보다 2.1배 더 인용됐습니다. llms.txt 파일은 효과가 없었습니다.',
          tip: '점검: 목차 · H2 5개 이상 · Article 스키마 · llms.txt는 만들지 않기'
        },
        {
          t: '제3자 페이지부터 손보기 — 남이 쓴 페이지가 2~3배',
          d: '리테일·미디어·유튜브·포럼 같은 제3자 페이지가 브랜드 자체보다 2~3배 더 인용됐습니다. 내 사이트만 고치지 말고, 업체 등록·디렉터리·협업 페이지와 블로그·유튜브 설명란에 이름, 주소, 한 줄 소개를 똑같이 맞추세요. 오래된 정보가 있으면 먼저 고칩니다.',
          tip: '가장 많이 인용된 외부 프로필 3곳을 이번 달에 최신 정보로 갱신'
        },
        {
          t: 'ChatGPT는 ‘기억’으로 답한다 — 기사·블로그에 이름이 쓰이게',
          d: 'ChatGPT는 브랜드 언급의 54~89%에 출처를 아예 달지 않았습니다. 이미 배운 기억으로 답한다는 뜻입니다. 그래서 내 사이트보다 기사·블로그·디렉터리에서 이름이 쓰이게 하는 일이 중요합니다. 플랫폼마다 보는 곳도 다릅니다 — AI 개요는 리테일·유튜브, AI 모드는 자사 사이트·레딧을 많이 봤습니다.',
          tip: 'AI 개요 → 리테일·유튜브 / AI 모드 → 자사 사이트·레딧 / ChatGPT → 보여 주는 출처 없음'
        },
        {
          t: '브랜드 이름 없이 질문 20개로 테스트하고, 4주 뒤 다시 확인',
          d: '내 이름을 빼고 손님이 물을 법한 질문 20개를 만들어 ChatGPT·AI 모드·AI 개요에 넣어 봅니다. 내 이름 옆에 인용된 외부 페이지를 플랫폼별로 적어 두고, 고친 뒤 4주 뒤에 같은 질문으로 다시 확인하세요.',
          tip: '예: ‘동네 필라테스 추천’ · ‘무료 AI 프롬프트 모음’ · ‘한국 전통 컬러링 사이트’ — 내 이름 없이'
        }
      ],
      noteT: '읽을 때 알아 두세요',
      notes: [
        '이 연구는 독일 280개 브랜드, 2026년 10월 기준 데이터입니다. 우리 업종·우리나라 숫자로 그대로 옮기지 말고 경향으로만 읽으세요.',
        '구조가 잡힌 페이지가 2.1배 더 인용된 것은 상관관계입니다. ‘이렇게 하면 반드시 인용된다’는 보장이 아닙니다.',
        'AI 검색 답변은 사람마다, 날마다 달라집니다. 한 번 나왔다고 계속 나오는 것은 아닙니다.',
        'SISTRIX는 AI 가시성 도구를 파는 회사입니다. 이 내용은 그 회사의 연말 리포트를 WebVisiblity가 정리한 기사와 SISTRIX 원문에서 확인했습니다.'
      ],
      srcLabel: '출처: SISTRIX, AI Search in 2026 (2026.12.14) · WebVisiblity 정리 (2026.12.21)',
      srcLink: '원문 보기',
      siLink: 'SISTRIX 원문'
    },
    en: {
      kick: '🔎 AI search citation study · SISTRIX Dec 2026',
      title: 'Five steps to the structure AI search will cite',
      lead: 'When an AI answer names a brand, 54% of the mentions that came with sources did not include the brand’s own website — 66% on purchase questions. That comes from SISTRIX’s year-end AI search report (English edition, Dec 14, 2026), summarised by WebVisiblity on Dec 21: 280 brands and about 71,000 AI answers in Germany. Here are five steps for getting your site or shop into those answers.',
      chip1: '280 brands · 71,000 AI answers',
      chip2: '5 steps',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '54%', l: 'sourced brand mentions without the brand’s own site' },
        { v: '66%', l: 'same share on purchase questions' },
        { v: '2–3×', l: 'how often third-party pages (retail, media, YouTube, forums) were cited' },
        { v: '2.1×', l: 'how often well-structured pages were cited (96,418-page study)' }
      ],
      stepsT: 'Where to start',
      steps: [
        {
          t: 'Put up one official About & FAQ page',
          d: 'On your home page or a single “About / FAQ” page, say who you are, where you are, what you do and how it works — at a glance. Add 5 to 10 real questions you get from customers, with answers on the same page. It is the official starting point an AI looks for first when it describes your name.',
          tip: 'e.g. What does ○○ do? · How do I start? · Is it free? · Who is it for?'
        },
        {
          t: 'Table of contents + at least five H2 headings + Article schema',
          d: 'For long guides, add a table of contents and at least five H2 headings, and mark the page up with Article structured data (headline, author, dates). In SISTRIX’s 96,418-page citation study, pages with solid basic structure were cited 2.1 times as often as barely optimised ones. An llms.txt file showed no measurable effect.',
          tip: 'Check: table of contents · 5+ H2 headings · Article schema · skip llms.txt'
        },
        {
          t: 'Fix third-party pages first — they are cited 2–3× as often',
          d: 'Third-party pages — retailers, media, YouTube, forums — were cited two to three times as often as the brand itself. Don’t only fix your own site: match your name, address and one-line description on listings, directories, partner pages and blog or YouTube descriptions. Correct outdated details first.',
          tip: 'Update your three most-cited third-party profiles this month'
        },
        {
          t: 'ChatGPT answers from “memory” — get your name written in articles and blogs',
          d: 'ChatGPT gave no source at all for 54 to 89% of its brand mentions. That means what it says depends mainly on what the model already learned. So getting your name used in articles, blogs and directories matters more than your own site. Each platform leans on different places — AI Overviews on retailers and YouTube, AI Mode on the brand’s site and Reddit.',
          tip: 'AI Overviews → retail & YouTube / AI Mode → own site & Reddit / ChatGPT → no visible source'
        },
        {
          t: 'Test with 20 unbranded questions, then recheck in 4 weeks',
          d: 'Write 20 questions a customer would ask without naming you, and put them to ChatGPT, AI Mode and AI Overviews. Log every outside page cited beside your name, by platform, and check the same questions again four weeks after you make changes.',
          tip: 'e.g. “pilates studio near me” · “free AI prompt library” · “Korean traditional coloring pages” — no brand name'
        }
      ],
      noteT: 'Before you use these numbers',
      notes: [
        'The study covers 280 brands in Germany, with October 2026 data. Read it as a direction, not as numbers for your industry or country.',
        'Pages being cited 2.1 times as often is a correlation. It is not a guarantee that a change will get you cited.',
        'AI search answers differ from person to person and day to day. Being cited once does not mean you will stay cited.',
        'SISTRIX sells AI visibility tools. We read the year-end report through WebVisiblity’s summary and the SISTRIX original.'
      ],
      srcLabel: 'Source: SISTRIX, AI Search in 2026 (Dec 14, 2026) · WebVisiblity summary (Dec 21, 2026)',
      srcLink: 'Read the summary',
      siLink: 'SISTRIX original'
    },
    jp: {
      kick: '🔎 AI検索の引用研究 · SISTRIX 2026年12月',
      title: 'AI検索に引用される構造 5つのステップ',
      lead: 'AIがブランド名を口にするとき、出典が付いた言及の54%には、そのブランドの公式サイトが含まれていませんでした。購入に関する質問では66%でした。ドイツの280ブランド・約71,000件のAI回答を分析したSISTRIXの年末レポート（英語版 2026.12.14）を、WebVisiblityが12月21日にまとめた内容です。自分のサイトや店をAIの回答に載せるために、まず何から手を付けるかを5つのステップにまとめました。',
      chip1: '280ブランド · AI回答 71,000件',
      chip2: '5ステップ',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '54%', l: '出典付きのブランド言及のうち、公式サイトがなかった割合' },
        { v: '66%', l: '購入に関する質問での同じ割合' },
        { v: '2〜3倍', l: '第三者のページ（小売・メディア・YouTube・フォーラム）の引用頻度' },
        { v: '2.1倍', l: '構造が整ったページの引用頻度（96,418ページの分析）' }
      ],
      stepsT: 'まず何をするか',
      steps: [
        {
          t: '公式の紹介・FAQページを1枚つくる',
          d: 'サイトのトップか「紹介・よくある質問」の1ページに、だれが・どこで・何を・どうやってを一目で書きます。実際に受ける質問5〜10個とその答えも同じページに置きましょう。AIが自分の名前を説明するとき、最初に探す公式の出発点になります。',
          tip: '例：○○は何をしているところ？ · どこから始める？ · 無料？ · だれに向いている？'
        },
        {
          t: '目次 + H2見出し5つ以上 + Article構造化データ',
          d: '長い記事には目次とH2見出しを5つ以上置き、記事にArticle構造化データ（見出し・著者・日付）を入れます。SISTRIXが96,418ページを分析した引用研究では、基本の構造が整ったページはそうでないページの2.1倍引用されていました。llms.txtファイルには効果がありませんでした。',
          tip: 'チェック：目次 · H2を5つ以上 · Articleスキーマ · llms.txtは作らない'
        },
        {
          t: 'まず第三者ページを直す — 他人のページが2〜3倍',
          d: '小売・メディア・YouTube・フォーラムなどの第三者ページは、ブランド自身の2〜3倍引用されていました。自分のサイトだけを直すのではなく、店舗登録・ディレクトリ・提携ページ、ブログやYouTubeの説明欄で、名前・住所・一行紹介を同じ文面にそろえます。古い情報があれば先に直します。',
          tip: '最も引用された外部プロフィール3か所を今月中に最新情報へ更新'
        },
        {
          t: 'ChatGPTは「記憶」で答える — 記事・ブログに名前が書かれるように',
          d: 'ChatGPTはブランド言及の54〜89%で出典をまったく示しませんでした。すでに学習した記憶で答えているという意味です。だから自分のサイトより、記事・ブログ・ディレクトリで名前が使われることが大事です。プラットフォームごとに見る場所も違います — AI概要は小売・YouTube、AIモードは公式サイト・Redditをよく見ていました。',
          tip: 'AI概要 → 小売・YouTube / AIモード → 公式サイト・Reddit / ChatGPT → 表示される出典なし'
        },
        {
          t: 'ブランド名なしの質問20個で試し、4週間後に再確認',
          d: '自分の名前を伏せて、お客さんが聞きそうな質問を20個作り、ChatGPT・AIモード・AI概要に入れてみます。自分の名前の横に引用された外部ページをプラットフォームごとに記録し、直したあと4週間後に同じ質問でもう一度確かめます。',
          tip: '例：「近くのピラティス おすすめ」 · 「無料AIプロンプト集」 · 「韓国伝統のぬりえサイト」 — 名前なしで'
        }
      ],
      noteT: '読むときの注意',
      notes: [
        'この研究はドイツの280ブランド、2026年10月時点のデータです。自社の業種や日本の数字にそのまま当てはめず、傾向として読んでください。',
        '構造が整ったページが2.1倍引用されたのは相関関係です。「こうすれば必ず引用される」という保証ではありません。',
        'AI検索の回答は人によって、日によって変わります。一度載ったからといって続くとは限りません。',
        'SISTRIXはAI可視性ツールを販売する会社です。この内容は同社の年末レポートをWebVisiblityがまとめた記事とSISTRIX原文で確認しました。'
      ],
      srcLabel: '出典：SISTRIX「AI Search in 2026」（2026.12.14）· WebVisiblityまとめ（2026.12.21）',
      srcLink: 'まとめ記事を読む',
      siLink: 'SISTRIX原文'
    },
    cn: {
      kick: '🔎 AI 搜索引用研究 · SISTRIX 2026 年 12 月',
      title: '被 AI 搜索引用的结构 5 个步骤',
      lead: '当 AI 提到一个品牌时，在带有来源的品牌提及中，有 54% 没有出现该品牌自己的网站；购买类问题中这一比例是 66%。这组数字来自 SISTRIX 的年终报告（英文版 2026.12.14，分析了德国 280 个品牌、约 71,000 条 AI 回答），WebVisiblity 于 12 月 21 日做了整理。下面分五个步骤，说明自己的网站或店铺要进入 AI 回答，先从哪一步动手。',
      chip1: '280 个品牌 · 71,000 条 AI 回答',
      chip2: '5 个步骤',
      chip3: 'KR · EN · JP · CN',
      stats: [
        { v: '54%', l: '带来源的品牌提及中，没有品牌自己网站的占比' },
        { v: '66%', l: '购买类问题中的同一占比' },
        { v: '2~3 倍', l: '第三方页面（零售、媒体、YouTube、论坛）被引用的频率' },
        { v: '2.1 倍', l: '结构良好的页面被引用的频率（96,418 个页面分析）' }
      ],
      stepsT: '从哪里开始',
      steps: [
        {
          t: '做一张官方介绍 · FAQ 页面',
          d: '在网站首页或单独一张“介绍 · 常见问题”页面里，一眼写清“谁、在哪里、做什么、怎么做”。把客户真实会问的 5~10 个问题和答案也放在同一页。这是 AI 介绍你的名字时最先寻找的官方出发点。',
          tip: '例：○○ 是做什么的？ · 从哪里开始？ · 免费吗？ · 适合哪些人？'
        },
        {
          t: '目录 + 5 个以上 H2 小标题 + Article 结构化数据',
          d: '长文章要有目录和 5 个以上 H2 小标题，并给文章加上 Article 结构化数据（标题、作者、日期）。在 SISTRIX 对 96,418 个页面的引用研究中，基本结构整理好的页面被引用的次数是几乎没优化页面的 2.1 倍。llms.txt 文件没有可测量的效果。',
          tip: '检查：目录 · 5 个以上 H2 · Article 结构化数据 · 不用做 llms.txt'
        },
        {
          t: '先整理第三方页面 —— 别人写的页面被引用 2~3 倍',
          d: '零售、媒体、YouTube、论坛等第三方页面，被引用的次数是品牌自身的 2~3 倍。不要只改自己的网站：在商家信息、目录、合作页面以及博客和 YouTube 的说明栏里，让名称、地址、一句话介绍保持一致。有旧信息就先改过来。',
          tip: '本月把被引用最多的 3 个外部资料页更新成最新信息'
        },
        {
          t: 'ChatGPT 靠“记忆”回答 —— 让名字出现在文章和博客里',
          d: 'ChatGPT 对 54~89% 的品牌提及完全没有给出处。也就是说，它主要靠已经学到的记忆来回答。所以比起自己的网站，让名称出现在文章、博客和目录里更重要。不同平台看的来源也不同 —— AI 概览多看零售和 YouTube，AI 模式多看品牌官网和 Reddit。',
          tip: 'AI 概览 → 零售 · YouTube / AI 模式 → 品牌官网 · Reddit / ChatGPT → 不显示来源'
        },
        {
          t: '用 20 个不带品牌名的问题测试，4 周后再查一次',
          d: '把品牌名去掉，写 20 个客户可能会问的问题，分别放进 ChatGPT、AI 模式和 AI 概览。按平台记下你的名字旁边被引用的外部页面，修改之后过 4 周再用同样的问题查一遍。',
          tip: '例：“附近普拉提推荐” · “免费 AI 提示词合集” · “韩国传统涂色网站” —— 不提名字'
        }
      ],
      noteT: '读这些数字前先知道',
      notes: [
        '这项研究覆盖德国 280 个品牌，数据为 2026 年 10 月。请把它当作趋势来读，不要直接套用到自己的行业或国家。',
        '结构良好的页面被引用 2.1 倍，这是相关关系，并不保证“这样做就一定会被引用”。',
        'AI 搜索的回答因人、因日而异。被引用过一次，不代表会一直出现。',
        'SISTRIX 是一家销售 AI 可见度工具的公司。本站读的是 WebVisiblity 对 SISTRIX 年终报告的整理文章和 SISTRIX 原文。'
      ],
      srcLabel: '来源：SISTRIX《AI Search in 2026》（2026.12.14）· WebVisiblity 整理（2026.12.21）',
      srcLink: '阅读整理文章',
      siLink: 'SISTRIX 原文'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }

  function statBlock(s) {
    return '<li class="cg-stat"><b>' + esc(s.v) + '</b><span>' + esc(s.l) + '</span></li>';
  }

  function stepBlock(t, i) {
    var st = t.steps[i];
    return '<li class="cg-step">' +
      '<span class="cg-num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="cg-body">' +
        '<h3>' + esc(st.t) + '</h3>' +
        '<p>' + esc(st.d) + '</p>' +
        '<p class="cg-tip"><b aria-hidden="true">📌</b><span>' + esc(st.tip) + '</span></p>' +
      '</div></li>';
  }

  window.DanbiCiteGuide = {
    teaser: function (lang) {
      var t = T(lang);
      return '<section class="citeg" id="cite-guide" aria-labelledby="citegT">' +
        '<div class="cg-head">' +
          '<p class="cg-kick">' + esc(t.kick) + '</p>' +
          '<h2 id="citegT">' + esc(t.title) + '</h2>' +
          '<p class="cg-lead">' + esc(t.lead) + '</p>' +
          '<div class="cg-chips">' +
            '<span>' + esc(t.chip1) + '</span><span>' + esc(t.chip2) + '</span><span>' + esc(t.chip3) + '</span>' +
          '</div>' +
        '</div>' +
        '<ul class="cg-stats" aria-label="' + esc(t.kick) + '">' +
          t.stats.map(statBlock).join('') +
        '</ul>' +
        '<ol class="cg-steps" aria-label="' + esc(t.stepsT) + '">' +
          t.steps.map(function (_, i) { return stepBlock(t, i); }).join('') +
        '</ol>' +
        '<div class="cg-notes">' +
          '<h3>' + esc(t.noteT) + '</h3>' +
          '<ul>' + t.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<p class="cg-src">' +
          '<span>' + esc(t.srcLabel) + '</span>' +
          '<a href="' + SRC_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.srcLink) + ' ↗</a>' +
          '<a href="' + SISTRIX_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.siLink) + ' ↗</a>' +
        '</p>' +
      '</section>';
    }
  };
})();
