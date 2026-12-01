/* ==========================================================================
   단비랩 AI 가이드 — 🆓 오늘 바로 쓰는 무료 AI (소상공인365 AI 도우미 · 사장이지 소마AI)
   --------------------------------------------------------------------------
   · app.js 의 첫 화면에서 window.DanbiFreeAI.teaser(lang) 로 들어갑니다.
   · 2026-12-02 시범 시작한 중기부 '소상공인 AI 도우미'와 KT '사장이지 · 소마AI'를
     초보자가 세 단계로 바로 써 보는 카드입니다.
   · 공식 로고·딥링크는 쓰지 않습니다. 시범 서비스라 메뉴 이름과 위치가 바뀔 수 있어
     "소상공인365에서 '소상공인 AI 도우미' 검색"처럼 안내합니다.
   ========================================================================== */
(function () {
  'use strict';

  var TX = {
    ko: {
      kick: '2026년 12월 2일부터 · 무료 시범',
      title: '🆓 오늘 바로 쓰는 무료 AI',
      lead: '정부가 12월 2일부터 시범 운영을 시작한 ‘소상공인 AI 도우미’와, 매장 홍보를 도와주는 KT ‘사장이지 · 소마AI’. 가입부터 결제까지 헤매지 않고 오늘 세 단계로 써 보는 순서입니다.',
      chip1: '무료', chip2: '3단계', chip3: 'KR · EN · JP · CN',
      step: '단계',
      s1t: '① 소상공인365에서 ‘소상공인 AI 도우미’ 찾기',
      s1d: '소상공인365 누리집에 들어가 검색창이나 별도 메뉴에서 ‘소상공인 AI 도우미’를 찾습니다. 앱을 새로 깔 필요 없이 웹에서 바로 시작합니다. 시범 기간이라 메뉴 이름과 자리가 바뀔 수 있으니, 안 보이면 검색창에 그대로 적어 보세요.',
      s1q: '소상공인365에서 ‘소상공인 AI 도우미’ 검색',
      s2t: '② 평소 말하듯 한 줄 묻기',
      s2d: '공고문을 읽지 않아도 됩니다. 우리 가게 상황을 한 줄로 적으면, 정부가 관리하는 최근 공고를 바탕으로 지원 대상·내용·신청 기간을 정리해 주고 신청 페이지로 이어 줍니다. 상권도 같은 방식으로 물어볼 수 있어요.',
      s2q: '동네에서 작은 카페를 운영하고 있는데, 받을 수 있는 지원이 있을까?',
      s2q2: '○○동 카페 상권은 어때? 점포 수와 유동인구도 알려 줘.',
      s3t: '③ 홍보는 사장이지 · 소마AI로 이어 쓰기',
      s3d: '매장 홍보까지 가려면 KT ‘사장이지’ 앱의 소마AI가 편합니다. 매장 정보와 날씨를 보고 지금 해 볼 만한 홍보를 제안하고, 대화로 홍보 문구와 이미지를 만들어 인스타그램·하이오더에 함께 올립니다. 개편된 매출리포트는 매출을 연동하지 않아도 주변 상권과 같은 업종 매출을 보여 줍니다.',
      s3q: '사장이지 앱 → 소마AI → 매장 정보 등록 → 오늘 날씨에 맞는 홍보 문구 한 줄',
      noteT: '쓰기 전에 알아 두세요',
      notes: [
        '‘소상공인 AI 도우미’는 2027년 1월까지 시범 운영하고 2월 초에 정식 서비스를 시작합니다. 시범 기간에는 답변이 틀릴 수 있으니, 지원 대상·기간·금액은 꼭 공고 원문에서 다시 확인하세요.',
        '소마AI의 요금과 무료 범위는 공식 안내에 아직 없습니다. 사장이지 앱은 무료로 받을 수 있지만, 쓰기 전에 앱 안에서 요금과 이용 조건을 확인하세요.',
        '이 사이트는 어느 서비스와도 제휴 관계가 없고, 공식 로고를 쓰지 않습니다. 서비스 이름과 상표는 각 권리자에게 있습니다.',
        '시범 기간에는 ‘서비스 오류 찾기’ 이벤트도 합니다. 오류를 신고한 이용자 중 매월 100명에게 온누리상품권 1만원을 준다고 하니, 써 보다 이상한 답을 만나면 신고해 보세요.'
      ],
      cta: '소상공인365 열기',
      ctaNote: '누리집 주소는 bigdata.sbiz.or.kr 입니다. 주소가 바뀌면 ‘소상공인365’로 검색하세요.',
      copy: '복사', copied: '복사했어요', copyFail: '길게 눌러 복사해 주세요'
    },
    en: {
      kick: 'From 2 December 2026 · free pilot',
      title: '🆓 Free AI you can use today',
      lead: 'Korea’s small-business ministry opened a free AI assistant on 2 December, and KT’s Sajangiji app now has one for shop promotion. Here is the three-step order to try both today — no new app to learn first.',
      chip1: 'Free', chip2: '3 steps', chip3: 'KR · EN · JP · CN',
      step: 'Step',
      s1t: '① Find “소상공인 AI 도우미” inside 소상공인365',
      s1d: 'Open the 소상공인365 site and look for the AI assistant in the search box or its own menu. Nothing to install — it runs in the browser. It is a pilot, so the menu name and place may move; if you cannot see it, type the name into the search box.',
      s1q: 'Search “소상공인 AI 도우미” on 소상공인365',
      s2t: '② Ask in one line, the way you would talk',
      s2d: 'You do not have to read the notices. Write your shop’s situation in one line and it summarizes who qualifies, what is offered and the application window, based on the government’s own recent notices — then links you to the application page. You can ask about the local market the same way.',
      s2q: 'I run a small cafe in the neighbourhood — is there any support I can get?',
      s2q2: 'How is the cafe market in ○○-dong? Shop counts and foot traffic too, please.',
      s3t: '③ Continue into promotion with 사장이지 · 소마AI',
      s3d: 'For promoting the shop itself, KT’s Sajangiji app has Soma AI. It reads your shop details and the weather, suggests a promotion worth doing now, writes the copy and image in conversation, and posts to Instagram and Hi-Order together. The renewed sales report shows nearby markets and same-industry sales even without linking your own sales.',
      s3q: 'Sajangiji app → Soma AI → register shop details → one line of promotion copy for today’s weather',
      noteT: 'Before you use it',
      notes: [
        'The government assistant runs as a pilot until January 2027, with the full service from early February. During the pilot an answer can be wrong — check eligibility, deadlines and amounts against the original notice.',
        'Pricing and free limits for Soma AI are not published yet. The Sajangiji app itself is free to download, but check the pricing and terms inside the app first.',
        'This site is not affiliated with any service and uses no official logos. Service names and trademarks belong to their owners.',
        'The pilot also runs a “find the error” event: up to 100 reporters a month receive a 10,000-won local gift certificate. If an answer looks wrong, report it.'
      ],
      cta: 'Open 소상공인365',
      ctaNote: 'The site is bigdata.sbiz.or.kr. If the address changes, search for 소상공인365.',
      copy: 'Copy', copied: 'Copied', copyFail: 'Press and hold to copy'
    },
    jp: {
      kick: '2026年12月2日から · 無料パイロット',
      title: '🆓 今日から使える無料AI',
      lead: '韓国の中小ベンチャー企業部が12月2日から試験運用を始めた「소상공인 AI 도우미」と、店の宣伝を助けるKT「사장이지 · 소마AI」。登録から決済まで迷わず、今日三つの段階で試す順番です。',
      chip1: '無料', chip2: '3ステップ', chip3: 'KR · EN · JP · CN',
      step: 'ステップ',
      s1t: '① 소상공인365で「소상공인 AI 도우미」を探す',
      s1d: '소상공인365のサイトに入り、検索窓か専用メニューからAIアシスタントを探します。アプリを新しく入れる必要はなく、ウェブですぐ始まります。試験運用中なのでメニューの名前や位置が変わるかもしれません。見つからないときは検索窓にそのまま入れてみてください。',
      s1q: '소상공인365で「소상공인 AI 도우미」を検索',
      s2t: '② いつもの話し言葉で一行だけ聞く',
      s2d: '公告文を読まなくても大丈夫です。店の状況を一行で書けば、政府が管理する最近の公告をもとに、対象・内容・申請期間を整理し、申請ページへつなげます。商圏も同じように聞けます。',
      s2q: '近所で小さなカフェをやっています。受けられる支援はありますか？',
      s2q2: '○○洞のカフェ商圏はどうですか？店舗数と流動人口も知りたいです。',
      s3t: '③ 宣伝は사장이지 · 소마AIへ続ける',
      s3d: '店の宣伝まで進むなら、KT「사장이지」アプリの소마AIが便利です。店の情報と天気を見て今やるべき宣伝を提案し、会話で宣伝文と画像を作ってInstagramやハイオーダーにまとめて投稿します。新しくなった売上レポートは、売上を連携しなくても周辺の商圏と同じ業種の売上を見せます。',
      s3q: '사장이지アプリ → 소마AI → 店舗情報を登録 → 今日の天気に合う宣伝文を一行',
      noteT: '使う前に知っておくこと',
      notes: [
        '「소상공인 AI 도우미」は2027年1月まで試験運用し、2月初めに正式サービスを始めます。試験中は答えが違うことがあるので、対象・期間・金額は必ず公告の原文で確認してください。',
        '소마AIの料金と無料範囲は公式案内にまだありません。사장이지アプリは無料で入れられますが、使う前にアプリ内で料金と利用条件を確認してください。',
        'このサイトはどのサービスとも提携しておらず、公式ロゴも使いません。サービス名と商標は各権利者にあります。',
        '試験期間には「エラー探し」イベントもあります。報告した人のうち毎月100人に1万ウォンの商品券が贈られるそうです。おかしな答えを見つけたら報告してみてください。'
      ],
      cta: '소상공인365を開く',
      ctaNote: 'サイトは bigdata.sbiz.or.kr です。住所が変わったら「소상공인365」で検索してください。',
      copy: 'コピー', copied: 'コピーしました', copyFail: '長押ししてコピーしてください'
    },
    cn: {
      kick: '2026年12月2日起 · 免费试运行',
      title: '🆓 今天就能用的免费 AI',
      lead: '韩国中小风险企业部从12月2日起试运行的“소상공인 AI 도우미”，以及帮忙做店铺宣传的 KT“사장이지 · 소마AI”。不用在注册和付款上打转，今天照三个步骤试一遍就好。',
      chip1: '免费', chip2: '3 个步骤', chip3: 'KR · EN · JP · CN',
      step: '步骤',
      s1t: '① 在 소상공인365 找到“소상공인 AI 도우미”',
      s1d: '进入 소상공인365 网站，在搜索框或单独的菜单里找到这个 AI 助手。不用新装 App，在网页上就能开始。现在是试运行，菜单名称和位置可能会变；找不到就把名字直接打进搜索框。',
      s1q: '在 소상공인365 搜索“소상공인 AI 도우미”',
      s2t: '② 像平常说话那样问一行',
      s2d: '不用去读公告。把店铺的情况写一行，它会依据政府管理的最新公告，整理出谁能申请、给什么、什么时候截止，并直接连到申请页面。商圈也能用同样的方式问。',
      s2q: '我在附近开一家小咖啡店，有可以申请的支援吗？',
      s2q2: '○○洞的咖啡店商圈怎么样？也想知道店铺数和流动人口。',
      s3t: '③ 宣传接着用 사장이지 · 소마AI',
      s3d: '要继续做店铺宣传，KT“사장이지”App 里的 소마AI 更省事。它看店铺信息和天气，提出现在值得做的宣传，用对话做出文案和图片，一起发到 Instagram 和 Hi-Order。改版后的销售报表不连自己的销售数据，也能看到周边商圈和同行业的销售情况。',
      s3q: '사장이지 App → 소마AI → 登记店铺信息 → 按今天天气写一行宣传文案',
      noteT: '用之前先知道',
      notes: [
        '“소상공인 AI 도우미”试运行到2027年1月，2月初正式上线。试运行期间答案可能出错，申请对象、期限、金额请一定回到公告原文核对。',
        '소마AI 的收费和免费范围还没有官方说明。사장이지 App 可以免费下载，但用之前请在 App 里确认收费和使用条件。',
        '本站与任何服务都没有合作关系，也不使用官方标志。服务名称和商标属于各自权利人。',
        '试运行期间还有“找错误”活动：每月从报告者中选100人送1万韩元商品券。遇到奇怪的回答，可以报上去。'
      ],
      cta: '打开 소상공인365',
      ctaNote: '网址是 bigdata.sbiz.or.kr。如果地址变了，就搜索“소상공인365”。',
      copy: '复制', copied: '已复制', copyFail: '请长按复制'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }

  var STEP_KEYS = [['s1t', 's1d', 's1q'], ['s2t', 's2d', 's2q'], ['s3t', 's3d', 's3q']];

  function stepBlock(t, i) {
    var k = STEP_KEYS[i];
    var q = t[k[2]] ? '<span class="faq-q"><b aria-hidden="true">💬</b><span>' + esc(t[k[2]]) + '</span></span>' : '';
    var q2 = (i === 1 && t.s2q2) ? '<span class="faq-q"><b aria-hidden="true">💬</b><span>' + esc(t.s2q2) + '</span></span>' : '';
    return '<li class="fa-step">' +
      '<span class="fa-num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="fa-body">' +
        '<h4>' + esc(t[k[0]]) + '</h4>' +
        '<p>' + esc(t[k[1]]) + '</p>' +
        q + q2 +
      '</div></li>';
  }

  window.DanbiFreeAI = {
    teaser: function (lang) {
      var t = T(lang);
      return '<section class="freeai" id="free-ai" aria-labelledby="freeaiT">' +
        '<div class="freeai-head">' +
          '<p class="fa-kick">' + esc(t.kick) + '</p>' +
          '<h2 id="freeaiT">' + esc(t.title) + '</h2>' +
          '<p class="fa-lead">' + esc(t.lead) + '</p>' +
          '<div class="fa-chips">' +
            '<span>' + esc(t.chip1) + '</span><span>' + esc(t.chip2) + '</span><span>' + esc(t.chip3) + '</span>' +
          '</div>' +
        '</div>' +
        '<ol class="fa-steps">' + STEP_KEYS.map(function (_, i) { return stepBlock(t, i); }).join('') + '</ol>' +
        '<div class="fa-notes">' +
          '<h3>' + esc(t.noteT) + '</h3>' +
          '<ul>' + t.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="fa-cta">' +
          '<a class="fa-btn" href="https://bigdata.sbiz.or.kr/" target="_blank" rel="noopener noreferrer">' +
            esc(t.cta) + ' <span aria-hidden="true">↗</span></a>' +
          '<p>' + esc(t.ctaNote) + '</p>' +
        '</div>' +
      '</section>';
    }
  };
})();
