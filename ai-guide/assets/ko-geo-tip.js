/* ==========================================================================
   단비랩 AI 가이드 — 🇰🇷 한국어 GEO 실측 팁 (한국어 AI 인용 연구)
   --------------------------------------------------------------------------
   · app.js 의 첫 화면에서 window.DanbiKoGeo.teaser(lang) 로 들어갑니다.
     (AI 검색에 인용되는 구조 5단계 · GEO 무료 1년 계획표 바로 다음)
   · 2026-12-27 아이디어 창고 카드 b20261227-05 에서 나온 내용입니다.
     광고학연구 제37권 4호(오세정, 2026) 「생성형 AI는 무엇을 인용하는가:
     소비자 정보탐색의 대행 관점에서 본 한국어 질의 기반 GEO 실측 연구」
     초록의 수치를 원문 페이지에서 확인해 정리했습니다.
   · KR·EN·JP·CN 네 언어를 이 파일 안에 두어, 다른 모듈을 고치지 않고 읽힙니다.
   · 공식 로고·심볼은 쓰지 않고, 개인정보·실명·키 값은 넣지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var PAPER_URL = 'https://kja.koads.or.kr/article.asp?code=490615&issue=0&mode=past&page=1&searchType=&searchValue=&year=0';

  var TX = {
    ko: {
      kick: '🇰🇷 한국어 GEO 실측 · 광고학연구 2026',
      title: '한국어 AI 인용, 자사 사이트는 13.3%뿐',
      lead: '광고학연구 제37권 4호(오세정, 2026)가 7개 산업의 한국어 질의 41개를 ChatGPT·Gemini·Claude·Perplexity에 넣어 응답 984개와 인용 도메인 6,964건을 실측했습니다. 회차 인용 3,422건을 채널로 나누니 자사(owned) 미디어는 13.3%에 그쳤고, 빈자리는 제3자 미디어가 채웠습니다.',
      chip1: '한국어 질의 41개 · 응답 984개',
      chip2: '인용 도메인 6,964건',
      chip3: 'KR · EN · JP · CN',
      shareT: '인용 3,422건을 채널로 나누면',
      shares: [
        { v: '13.3%', n: '자사(owned) 미디어', d: '내 사이트 · 공식 페이지' },
        { v: '44.6%', n: '공유(shared) 미디어', d: '블로그 · 커뮤니티 · 영상 플랫폼' },
        { v: '24.2%', n: '획득(earned) 미디어', d: '기사 · 리뷰 · 제3자 소개' }
      ],
      qT: '질문 유형별 자사 미디어 등장률 (응답 단위)',
      qs: [
        { v: 77.4, label: '브랜드명 질문' },
        { v: 62.5, label: '구매 검증' },
        { v: 53.6, label: '대안 평가' },
        { v: 20.8, label: '카테고리 탐색' }
      ],
      qNote: '브랜드 이름을 넣은 질문에서는 자사 미디어가 77.4% 불렸지만, 이름 없이 “추천해 줘”라고 묻는 카테고리 탐색에서는 20.8%로 떨어졌습니다.',
      tipsT: '그래서 무엇부터 할까요?',
      tips: [
        {
          t: '자사 사이트는 브랜드명 · 가격 · 비교표 · 자주 묻는 질문에 강하게',
          d: '브랜드명 질문 77.4%, 구매 검증 62.5%, 대안 평가 53.6% — 이름이 나오거나 비교·구매 단계의 질문에서는 자사 사이트가 잘 불립니다. 사이트 이름과 한 줄 소개를 모든 페이지에 똑같이 두고, 가격·비교표·이용 방법·자주 묻는 질문을 글자로 적어 두세요.',
          tip: '점검: 사이트 이름 · 가격 · 비교표 · 자주 묻는 질문'
        },
        {
          t: '카테고리 질문은 제3자 글로 채우기 — 질문 → 세 줄 답 → 표 → 출처',
          d: '브랜드 이름 없는 카테고리 탐색 질문에서 자사 미디어는 20.8%뿐이었고, 공유 44.6% · 획득 24.2%의 제3자 미디어가 빈자리를 채웠습니다. 블로그·커뮤니티·영상 설명란에 손님이 물을 법한 질문을 제목으로 걸고, 질문 → 세 줄 답 → 표 → 출처 순서로 남기세요.',
          tip: '예: “가을에 가기 좋은 국내 여행지” · “무료 AI 프롬프트 모음” — 브랜드 이름 없이'
        },
        {
          t: '한 엔진만 보지 말고, 같은 질문을 한 달에 한 번 세 엔진에',
          d: '네 엔진이 서로 겹치는 인용 도메인 비율(Jaccard)은 여섯 쌍 모두 0.21 미만이었습니다. 엔진마다 인용하는 곳이 다르니 ChatGPT·Gemini·Perplexity에 같은 질문을 한 달에 한 번 던져 내 이름이 나오는지 확인하고 기록하세요.',
          tip: '월 1회: 같은 질문 → ChatGPT · Gemini · Perplexity → 인용 여부 기록'
        }
      ],
      noteT: '읽을 때 알아 두세요',
      notes: [
        '한국어 질의 41개, 7개 산업을 대상으로 한 실측 연구입니다. 질의마다 문형 2종씩 3회를 넣어 응답 984개를 모았습니다.',
        '채널 비율(13.3% · 44.6% · 24.2%)은 원문 회차 인용 3,422건을 나눈 값이고, 질문 유형별 숫자(77.4%~20.8%)는 응답 단위 등장률입니다. 서로 다른 단위입니다.',
        '업종마다 숫자는 달라질 수 있으니 경향으로 읽으세요. “이렇게 하면 반드시 인용된다”는 보장이 아닙니다.',
        'AI 검색 답변은 사람마다, 날마다 달라집니다. 한 번 나왔다고 계속 나오는 것은 아닙니다.'
      ],
      srcLabel: '출처: 광고학연구 제37권 4호 · 생성형 AI는 무엇을 인용하는가 — 한국어 질의 기반 GEO 실측 연구 (오세정, 2026)',
      srcLink: '논문 초록 보기'
    },
    en: {
      kick: '🇰🇷 Korean-language GEO study · The Korean Journal of Advertising, 2026',
      title: 'Korean AI cites the brand’s own site only 13.3% of the time',
      lead: 'The Korean Journal of Advertising (Vol. 37, No. 4; Sejeong Oh, 2026) put 41 Korean-language consumer queries from seven industries to ChatGPT, Gemini, Claude and Perplexity — two phrasings, three runs each — collecting 984 responses and 6,964 cited domains. Split the 3,422 in-response citations by channel and owned media takes just 13.3%; third-party media fill the gap.',
      chip1: '41 Korean queries · 984 responses',
      chip2: '6,964 cited domains',
      chip3: 'KR · EN · JP · CN',
      shareT: 'The 3,422 citations by channel',
      shares: [
        { v: '13.3%', n: 'Owned media', d: 'your own site · official pages' },
        { v: '44.6%', n: 'Shared media', d: 'blogs · communities · video platforms' },
        { v: '24.2%', n: 'Earned media', d: 'articles · reviews · third-party write-ups' }
      ],
      qT: 'Owned-media appearance rate by question type (per response)',
      qs: [
        { v: 77.4, label: 'Brand-name question' },
        { v: 62.5, label: 'Purchase verification' },
        { v: 53.6, label: 'Alternative evaluation' },
        { v: 20.8, label: 'Category search' }
      ],
      qNote: 'With the brand name in the question, owned media appeared in 77.4% of responses — but in unbranded “what do you recommend?” category searches it fell to 20.8%.',
      tipsT: 'So what do you do first?',
      tips: [
        {
          t: 'Keep your own site strong on brand name, price, comparison tables and FAQ',
          d: 'Owned media showed up for 77.4% of brand-name questions, 62.5% of purchase verification and 53.6% of alternative evaluation — when your name is in the question or the shopper is comparing and buying, your site gets called. Use the same site name and one-line description on every page, and put prices, comparison tables, how-to and FAQ in text.',
          tip: 'Check: site name · price · comparison table · FAQ'
        },
        {
          t: 'Fill category questions with third-party posts — question → three-line answer → table → source',
          d: 'On category searches without a brand name, owned media was just 20.8%; shared (44.6%) and earned (24.2%) media filled the gap. On blogs, communities and video descriptions, use the question a customer would ask as the title, then answer in the order: question → three-line answer → table → source.',
          tip: 'e.g. “best autumn getaways in Korea” · “free AI prompt library” — no brand name'
        },
        {
          t: 'Don’t watch one engine — put the same questions to three engines once a month',
          d: 'Across all six engine pairs, the overlap of cited domains (Jaccard) was under 0.21. Each engine cites different places, so once a month ask ChatGPT, Gemini and Perplexity the same questions, and log whether your name appears.',
          tip: 'Once a month: same questions → ChatGPT · Gemini · Perplexity → log whether you are cited'
        }
      ],
      noteT: 'Before you use these numbers',
      notes: [
        'A measurement study of 41 Korean-language queries across seven industries: each query was submitted in two phrasings, three times, for 984 responses.',
        'The channel shares (13.3% · 44.6% · 24.2%) are of the 3,422 in-response citations; the question-type figures (77.4% to 20.8%) are response-level appearance rates. They use different units.',
        'Numbers will differ by industry — read this as a direction, not a guarantee that a change will get you cited.',
        'AI search answers differ from person to person and day to day. Being cited once does not mean you will stay cited.'
      ],
      srcLabel: 'Source: The Korean Journal of Advertising, Vol. 37, No. 4 — What Does Generative AI Cite? A Korean-Language Measurement Study of GEO (Sejeong Oh, 2026)',
      srcLink: 'Read the abstract'
    },
    jp: {
      kick: '🇰🇷 韓国語GEO実測 · 広告学研究 2026年',
      title: '韓国語のAIが引用した先、自社サイトは13.3%だけ',
      lead: '韓国の学術誌『広告学研究』第37巻4号（オ・セジョン、2026）は、7業種の韓国語の消費者質問41個を、2種類の文型で3回ずつChatGPT・Gemini・Claude・Perplexityに入れ、回答984件・引用ドメイン6,964件を実測しました。回答内の引用3,422件をチャネル別に分けると、自社(owned)メディアは13.3%にとどまり、空いた席は第三者のメディアが埋めていました。',
      chip1: '韓国語の質問 41個 · 回答 984件',
      chip2: '引用ドメイン 6,964件',
      chip3: 'KR · EN · JP · CN',
      shareT: '引用3,422件をチャネル別に分けると',
      shares: [
        { v: '13.3%', n: '自社(owned)メディア', d: '自社サイト · 公式ページ' },
        { v: '44.6%', n: '共有(shared)メディア', d: 'ブログ · コミュニティ · 動画サイト' },
        { v: '24.2%', n: '獲得(earned)メディア', d: '記事 · レビュー · 第三者による紹介' }
      ],
      qT: '質問タイプ別の自社メディア出現率（回答単位）',
      qs: [
        { v: 77.4, label: 'ブランド名の質問' },
        { v: 62.5, label: '購入検証' },
        { v: 53.6, label: '代替案の評価' },
        { v: 20.8, label: 'カテゴリ探索' }
      ],
      qNote: 'ブランド名を含む質問では自社メディアが77.4%登場しましたが、名前なしで「おすすめは？」と聞くカテゴリ探索では20.8%に下がりました。',
      tipsT: 'では、何から手をつける？',
      tips: [
        {
          t: '自社サイトは「ブランド名・価格・比較表・よくある質問」を強く',
          d: 'ブランド名の質問77.4%、購入検証62.5%、代替案の評価53.6% — 名前が出る質問や比較・購入の段階では自社サイトが呼ばれます。サイト名と一行紹介を全ページで同じ文面にし、価格・比較表・使い方・よくある質問を文字で書いておきましょう。',
          tip: 'チェック：サイト名 · 価格 · 比較表 · よくある質問'
        },
        {
          t: 'カテゴリの質問は第三者記事で埋める — 質問 → 3行の答え → 表 → 出典',
          d: 'ブランド名なしのカテゴリ探索では自社メディアは20.8%だけで、共有44.6%・獲得24.2%の第三者メディアが空いた席を埋めていました。ブログ・コミュニティ・動画の説明欄に、お客さんが聞きそうな質問をタイトルとして載せ、「質問 → 3行の答え → 表 → 出典」の順に残しましょう。',
          tip: '例：「秋に行きたい国内旅行先」 · 「無料AIプロンプト集」 — ブランド名なしで'
        },
        {
          t: '1つのエンジンだけを見ず、同じ質問を月1回・3つのエンジンへ',
          d: '4つのエンジンの引用ドメインの重なり（Jaccard）は、6組すべてで0.21未満でした。エンジンごとに引用する先が違うので、ChatGPT・Gemini・Perplexityに同じ質問を月に1回投げ、自分の名前が出るか確認して記録しましょう。',
          tip: '月1回：同じ質問 → ChatGPT · Gemini · Perplexity → 引用の有無を記録'
        }
      ],
      noteT: '読むときの注意',
      notes: [
        '韓国語の質問41個・7業種を対象にした実測研究です。質問ごとに文型2種・3回ずつ入れ、回答984件を集めました。',
        'チャネル比率（13.3% · 44.6% · 24.2%）は回答内の引用3,422件を分けた値、質問タイプ別の数字（77.4%〜20.8%）は回答単位の出現率です。単位が異なります。',
        '業種によって数字は変わります。傾向として読み、「こうすれば必ず引用される」という保証ではありません。',
        'AI検索の回答は人によって、日によって変わります。一度載ったからといって続くとは限りません。'
      ],
      srcLabel: '出典：韓国『広告学研究』第37巻4号 · 生成型AIは何を引用するか — 韓国語質問に基づくGEO実測研究（オ・セジョン、2026）',
      srcLink: '論文の要旨を見る'
    },
    cn: {
      kick: '🇰🇷 韩语 GEO 实测 · 《广告学研究》2026',
      title: '韩语 AI 引用里，品牌自有网站只占 13.3%',
      lead: '韩国《广告学研究》第37卷第4号（오세정 / Sejeong Oh，2026）把 7 个行业的 41 个韩语消费者提问，各用 2 种句式、重复 3 次，分别交给 ChatGPT、Gemini、Claude 和 Perplexity，实测得到 984 条回答、6,964 个引用域名。把回答轮次中的 3,422 条引用按渠道分类，自有（owned）媒体只有 13.3%，空缺由第三方媒体填上。',
      chip1: '韩语提问 41 个 · 回答 984 条',
      chip2: '引用域名 6,964 个',
      chip3: 'KR · EN · JP · CN',
      shareT: '3,422 条引用按渠道分类',
      shares: [
        { v: '13.3%', n: '自有（owned）媒体', d: '自己的网站 · 官方页面' },
        { v: '44.6%', n: '共享（shared）媒体', d: '博客 · 社区 · 视频平台' },
        { v: '24.2%', n: '赢得（earned）媒体', d: '报道 · 评测 · 第三方介绍' }
      ],
      qT: '不同提问类型的自有媒体出现率（按回答计）',
      qs: [
        { v: 77.4, label: '品牌名提问' },
        { v: 62.5, label: '购买验证' },
        { v: 53.6, label: '备选比较' },
        { v: 20.8, label: '品类探索' }
      ],
      qNote: '提问里带品牌名时，自有媒体出现率为 77.4%；但不带名字、只问“有什么推荐”的品类探索降到 20.8%。',
      tipsT: '那先做什么？',
      tips: [
        {
          t: '自有网站要把品牌名、价格、对比表、常见问题做扎实',
          d: '品牌名提问 77.4%、购买验证 62.5%、备选比较 53.6% —— 在带名字或比价、购买的阶段，AI 会调用你的网站。把网站名称和一句话介绍在所有页面写成一样，并把价格、对比表、使用方法和常见问题写成文字。',
          tip: '检查：网站名称 · 价格 · 对比表 · 常见问题'
        },
        {
          t: '品类问题用第三方文章补上 —— 提问 → 三行答案 → 表格 → 来源',
          d: '不带品牌名的品类探索里，自有媒体只占 20.8%；共享 44.6% 与赢得 24.2% 的第三方媒体填了空缺。在博客、社区、视频说明栏里，把顾客会问的问题当作标题，按“提问 → 三行答案 → 表格 → 来源”的顺序写下来。',
          tip: '例：“秋天适合去的国内旅行地” · “免费 AI 提示词合集” —— 不带品牌名'
        },
        {
          t: '别只看一个引擎，同一个问题每月问三个引擎',
          d: '四个引擎两两之间的引用域名重叠度（Jaccard）六个组合全部低于 0.21。每个引擎引用的地方不同，所以每月一次把同样的提问交给 ChatGPT、Gemini、Perplexity，记下有没有出现你的名字。',
          tip: '每月一次：同样提问 → ChatGPT · Gemini · Perplexity → 记录是否被引用'
        }
      ],
      noteT: '读这些数字前先知道',
      notes: [
        '这是针对 7 个行业、41 个韩语提问的实测研究：每个提问用 2 种句式各重复 3 次，共 984 条回答。',
        '渠道占比（13.3% · 44.6% · 24.2%）是把回答轮次中的 3,422 条引用分类所得；提问类型数字（77.4%~20.8%）是按回答计的出现率，两者单位不同。',
        '各行业的数字会不同，请当作趋势来读，并不是“这样做就一定会被引用”的保证。',
        'AI 搜索的回答因人、因日而异。被引用过一次，不代表会一直出现。'
      ],
      srcLabel: '来源：《广告学研究》第37卷第4号 · 生成式 AI 引用什么——基于韩语提问的 GEO 实测研究（오세정 / Sejeong Oh，2026）',
      srcLink: '查看论文摘要'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }

  var SHARE_CLASS = ['own', 'shared', 'earned'];

  function shareBlock(s, i) {
    return '<li class="kg-share kg-' + SHARE_CLASS[i] + '">' +
      '<b>' + esc(s.v) + '</b>' +
      '<span class="kg-sn">' + esc(s.n) + '</span>' +
      '<em>' + esc(s.d) + '</em>' +
      '</li>';
  }

  function qRow(q) {
    var w = Math.max(0, Math.min(100, Number(q.v) || 0));
    return '<li class="kg-q">' +
      '<span class="kg-ql">' + esc(q.label) + '</span>' +
      '<span class="kg-bar" aria-hidden="true"><i style="width:' + w.toFixed(1) + '%"></i></span>' +
      '<b>' + esc(w.toFixed(1)) + '%</b>' +
      '</li>';
  }

  function tipBlock(t, i) {
    return '<li class="kg-tip-card">' +
      '<span class="kg-num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="kg-tb">' +
        '<h4>' + esc(t.t) + '</h4>' +
        '<p>' + esc(t.d) + '</p>' +
        '<p class="kg-tip"><b aria-hidden="true">📌</b><span>' + esc(t.tip) + '</span></p>' +
      '</div></li>';
  }

  window.DanbiKoGeo = {
    teaser: function (lang) {
      var t = T(lang);
      return '<section class="kgeo" id="ko-geo-tip" aria-labelledby="kgT">' +
        '<div class="kg-head">' +
          '<p class="kg-kick">' + esc(t.kick) + '</p>' +
          '<h2 id="kgT">' + esc(t.title) + '</h2>' +
          '<p class="kg-lead">' + esc(t.lead) + '</p>' +
          '<div class="kg-chips">' +
            '<span>' + esc(t.chip1) + '</span><span>' + esc(t.chip2) + '</span><span>' + esc(t.chip3) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="kg-panels">' +
          '<div class="kg-panel">' +
            '<h3>' + esc(t.shareT) + '</h3>' +
            '<ul class="kg-shares">' + t.shares.map(shareBlock).join('') + '</ul>' +
          '</div>' +
          '<div class="kg-panel">' +
            '<h3>' + esc(t.qT) + '</h3>' +
            '<ul class="kg-qs">' + t.qs.map(qRow).join('') + '</ul>' +
            '<p class="kg-qnote">' + esc(t.qNote) + '</p>' +
          '</div>' +
        '</div>' +
        '<h3 class="kg-sub">' + esc(t.tipsT) + '</h3>' +
        '<ol class="kg-tips">' + t.tips.map(tipBlock).join('') + '</ol>' +
        '<div class="kg-notes">' +
          '<h3>' + esc(t.noteT) + '</h3>' +
          '<ul>' + t.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<p class="kg-src">' +
          '<span>' + esc(t.srcLabel) + '</span>' +
          '<a href="' + PAPER_URL + '" target="_blank" rel="noopener noreferrer">' + esc(t.srcLink) + ' ↗</a>' +
        '</p>' +
      '</section>';
    }
  };
})();
