/* ==========================================================================
   단비랩 AI 가이드 — 🏷️ AI 라벨·챗봇 고지 체크리스트 (미니 가이드)
   --------------------------------------------------------------------------
   · app.js 의 첫 화면에서 window.DanbiAILabel.teaser(lang) 로 들어갑니다.
   · 2026-12-24 Adformatie·MSI-ACI 조사(네덜란드 소비자 507명, Ecommerce AI Club
     정리)와 EU AI법 제50조, Meta·YouTube 의 AI 라벨 기준을 확인해 정리했습니다.
   · 체크박스 상태는 이 브라우저의 localStorage('dgl-ai-label-check')에만 저장합니다.
   · KR·EN·JP·CN 네 언어를 이 파일 안에 두었습니다. 실명·키·개인정보 없음.
   ========================================================================== */
(function () {
  'use strict';

  var LS_KEY = 'dgl-ai-label-check';
  var SRC_SURVEY = 'https://ecommerceaiclub.nl/nieuws/2026-12-24/2026-12-24-adformatie-consument-wil-in-2027-af-van-nepkortingen-chatbots';
  var SRC_META = 'https://transparency.meta.com/ko-kr/enforcement/taking-action/transparency-for-ai-generated-media/';
  var SRC_YT = 'https://support.google.com/youtube/answer/14328491?hl=ko';
  var SRC_EU = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50';

  var TX = {
    ko: {
      kick: '🏷️ AI 라벨·챗봇 고지 체크리스트 · 2026.12.24 조사',
      title: 'AI 라벨·챗봇 고지 체크리스트 — 정직한 가격·사람 연결·AI 표시',
      lead: 'Adformatie와 MSI-ACI가 12월 24일 네덜란드 소비자 507명에게 “브랜드가 2027년에 그만뒀으면 하는 것”을 물었습니다. 1위는 가짜 할인(37.1%), 이어서 개인정보 수집·재판매(33.6%), 고객센터의 챗봇(32%)이었습니다. 표시 없는 AI 광고를 없애고 싶다는 응답은 26.6%, 18~25세에서는 39%였습니다. 이 조사와 EU·플랫폼의 표시 기준을 우리 가게와 상품에 적용할 세 원칙·체크리스트로 정리했습니다.',
      chip1: '네덜란드 소비자 507명',
      chip2: 'EU 표시 의무 2026.8.2',
      chip3: '체크 10개',
      stats: [
        { v: '37.1%', l: '가짜 할인 — 가장 없애고 싶은 것 1위' },
        { v: '32%', l: '사람 대신 챗봇 (후속 질문에선 19.4%가 가장 큰 짜증으로 꼽음)' },
        { v: '26.6%', l: '표시 없는 AI 광고 (18~25세 39%)' },
        { v: '52%', l: '정직하고 고정된 가격을 택함' }
      ],
      principlesT: '세 원칙',
      principles: [
        {
          emoji: '🏷️',
          name: '정직한 가격',
          d: '원가 대비 세일·“~까지” 같은 문구보다 실제 판매가·기간·구성 물량을 숫자로 적습니다. 소비자 절반 이상(52%)이 ‘정직하고 고정된 가격’을 고르게 한 약속입니다.',
          eg: '예: “정가 12,000원 → 1월 31일까지 9,900원 (2월 1일부터 정가로 돌아갑니다)”'
        },
        {
          emoji: '🤝',
          name: '사람에게 연결',
          d: '챗봇이 답하더라도 ‘AI가 답하는 중’임을 한 줄 밝히고, 어디서든 ‘사장님께 전달’처럼 사람에게 넘기는 길을 남깁니다. 챗봇을 가장 큰 짜증으로 꼽은 응답이 19.4%였습니다.',
          eg: '예: “지금은 AI가 답하고 있어요. 사장님께 전달하기 →” 버튼'
        },
        {
          emoji: '🤖',
          name: 'AI 표시',
          d: 'AI로 만든 부분이 있으면 숨기지 않고 표시합니다. EU는 2026년 8월 2일부터 챗봇과 특정 AI 콘텐츠 표시를 의무화했고, 국내도 AI 기본법 제31조가 시행 중입니다. 미표시 AI 광고를 꺼리는 응답은 18~25세에서 39%로 더 높았습니다.',
          eg: '예: 상품 설명에 “이미지 일부는 AI로 만들었습니다” 한 줄'
        }
      ],
      checkT: '체크리스트 — 하나씩 눌러 보세요',
      checkNote: '누른 표시는 이 브라우저에만 저장됩니다.',
      countUnit: '개 확인',
      groups: [
        {
          name: '가격',
          items: [
            '할인 문구를 점검했다 — 실제 판매가·기간·구성 물량을 숫자로 적고 “원가 대비”, “~까지” 같은 표현은 뺐다.',
            '스터디카페 정액권·무인카페 가격표는 한 장에 고정가로 정리했다.',
            '개인정보를 받는 칸은 꼭 필요한 것만 남기고, 목적·보관 기간을 한 줄로 밝힌다.'
          ]
        },
        {
          name: '챗봇·사람 연결',
          items: [
            '자동 응대(카톡·당근·웹 챗봇)에 “AI가 답하는 중”이라고 한 줄 밝힌다.',
            '대화 어디에서든 “사장님께 전달” 버튼으로 사람에게 넘길 수 있다.',
            '답이 길어지거나 손님이 화내면 사람이 이어받는다는 안내와 연락처·시간을 남긴다.'
          ]
        },
        {
          name: 'AI 라벨·플랫폼·법',
          items: [
            '상품 사진·표지·홍보 이미지 중 AI로 만든 부분은 상품 설명에 적는다.',
            '인스타그램: 사실적인 AI 이미지·영상·오디오를 올릴 때는 ‘AI 라벨’을 켠다 (2026.12.2 기준, 라벨이 없으면 추천에서 빠짐).',
            '유튜브: 사실과 구분이 어려운 AI 장면·음성·음악은 업로드할 때 ‘AI 사용’을 공개한다 (라벨을 붙여도 노출·수익 자격은 달라지지 않음).',
            'EU 고객에게 보내는 챗봇·광고는 2026년 8월 2일부터 표시 의무가 있다는 점을 기억한다.'
          ]
        }
      ],
      platformsT: '플랫폼 AI 라벨 — 무엇을 표시하나',
      platforms: [
        {
          t: '인스타그램 · 페이스북 · 스레드 (메타)',
          d: '사실적인 AI 이미지·영상, 실제처럼 들리는 오디오는 고지해야 합니다. 카툰·디지털 아트·애니메이션, 배경 흐림·색 보정 같은 사소한 수정은 예외입니다. 라벨이 없으면 추천에서 빠지고, 반복하면 계정 전체가 빠질 수 있습니다. (2026.12.2 갱신)'
        },
        {
          t: '유튜브',
          d: '실제 인물의 발언·행동을 조작한 장면, 실제 사건·장소 영상의 변형, 사실적인 장면 생성, 중심이 되는 AI 음악은 ‘AI 사용’을 공개합니다. 롱폼은 플레이어 아래, 쇼츠는 화면 위에 라벨이 붙습니다. 2026년 5월부터 자동 감지 라벨도 붙습니다.'
        }
      ],
      noteT: '읽을 때 알아 두세요',
      notes: [
        '이 조사는 네덜란드 소비자 507명 대상이라 국내 소비자 반응과 똑같다고 단정할 수 없습니다. “정직한 가격·사람 연결·AI 표시” 방향만 참고하세요.',
        'EU AI법 제50조는 2026년 8월 2일부터 적용됩니다. 그 전에 출시된 생성형 AI의 결과물 표시 의무는 2026년 12월 2일부터 적용됩니다.',
        '플랫폼 기준은 자주 바뀝니다. 올리기 전에 각 플랫폼의 고객센터 안내를 확인하세요.',
        '이 내용은 법률 자문이 아닙니다. 과태료·제재가 걸린 사안은 전문가에게 확인하세요.'
      ],
      srcLabel: '출처: Adformatie · MSI-ACI 조사 (Ecommerce AI Club 정리, 2026.12.24) · Meta AI 생성 미디어 투명성 (2026.12.2) · YouTube AI 사용 공개 (2026.5.28) · EU AI법 제50조',
      links: [
        { label: '조사 기사', url: SRC_SURVEY },
        { label: 'Meta 기준', url: SRC_META },
        { label: 'YouTube 안내', url: SRC_YT },
        { label: 'EU AI법 제50조', url: SRC_EU }
      ]
    },
    en: {
      kick: '🏷️ AI labels & chatbot notice · Dec 24, 2026 survey',
      title: 'AI label and chatbot notice checklist — honest prices, a line to a human, and AI disclosure',
      lead: 'Adformatie and MSI-ACI asked 507 Dutch consumers on 24 December what they want brands to stop doing in 2027. Top answers: fake discounts (37.1%), collecting and reselling personal data (33.6%) and chatbots instead of people in customer service (32%). Another 26.6% want unlabelled AI ads gone — 39% among ages 18–25. We turned the survey, the EU rules and platform labels into three principles and a checklist for your own shop and products.',
      chip1: '507 Dutch consumers',
      chip2: 'EU transparency rules from 2 Aug 2026',
      chip3: '10 checkboxes',
      stats: [
        { v: '37.1%', l: 'fake discounts — the No. 1 practice they want gone' },
        { v: '32%', l: 'chatbots in place of people in customer service (19.4% named it their biggest irritation)' },
        { v: '26.6%', l: 'unlabelled AI ads (39% among ages 18–25)' },
        { v: '52%', l: 'chose honest, fixed prices' }
      ],
      principlesT: 'Three principles',
      principles: [
        {
          emoji: '🏷️',
          name: 'Honest prices',
          d: 'Instead of “was” prices or “up to” offers, write the actual price, period and quantity in numbers. More than half of consumers (52%) chose honest, fixed prices.',
          eg: 'E.g. “List 12,000 won → 9,900 won until Jan 31 (back to list price on Feb 1)”'
        },
        {
          emoji: '🤝',
          name: 'A line to a human',
          d: 'When a chatbot answers, say in one line that AI is answering, and leave a way to hand over to a person — “send to the owner” — anywhere in the chat. 19.4% named the chatbot as their single biggest irritation.',
          eg: 'E.g. a “AI is answering right now. Send to the owner →” button'
        },
        {
          emoji: '🤖',
          name: 'AI disclosure',
          d: 'If part of the content is AI-made, say so. The EU has required disclosure of chatbots and certain AI content since 2 August 2026, and Korea’s AI Framework Act Article 31 is also in force. Discomfort with unlabelled AI ads is higher among 18–25s (39%).',
          eg: 'E.g. one line in the product description: “Some images were made with AI.”'
        }
      ],
      checkT: 'Checklist — tap each one',
      checkNote: 'Your ticks are saved in this browser only.',
      countUnit: 'checked',
      groups: [
        {
          name: 'Prices',
          items: [
            'I checked my discount wording: actual price, period and quantity in numbers; “was” and “up to” removed.',
            'The study cafe pass and unmanned cafe price board show fixed prices on one page.',
            'Personal-data fields are kept to the essentials, with purpose and retention stated in one line.'
          ]
        },
        {
          name: 'Chatbot & human',
          items: [
            'Automatic replies (KakaoTalk, Danggeun, web chat) say in one line that AI is answering.',
            'There is a “send to the owner” button anywhere in the chat to reach a person.',
            'When a reply runs long or the customer is upset, say a person will take over, with a phone number and hours.'
          ]
        },
        {
          name: 'AI labels, platforms, law',
          items: [
            'Parts of product photos, covers or promo images made with AI are stated in the product description.',
            'Instagram: turn on the “AI label” for realistic AI images, video or audio (as of 2 Dec 2026, unlabelled posts can be kept out of recommendations).',
            'YouTube: disclose “AI usage” for realistic AI scenes, voices or music when uploading (the label itself does not change reach or monetisation eligibility).',
            'I remember that chatbots and ads sent to EU customers have had a disclosure duty since 2 August 2026.'
          ]
        }
      ],
      platformsT: 'Platform AI labels — what to disclose',
      platforms: [
        {
          t: 'Instagram · Facebook · Threads (Meta)',
          d: 'Realistic AI images and video, or audio that sounds like a real call, must be disclosed. Cartoons, digital art, animation and minor edits like background blur or colour correction are exempt. Without a label a post can be kept out of recommendations; repeat it and the whole account can be. (updated 2 Dec 2026)'
        },
        {
          t: 'YouTube',
          d: 'Disclose “AI usage” for realistic altered speech or actions of real people, altered footage of real events or places, realistic generated scenes, and AI music that is the main focus. Long videos show the label under the player; Shorts on the video itself. Since May 2026, YouTube also adds labels automatically.'
        }
      ],
      noteT: 'Before you use this',
      notes: [
        'The survey covered 507 Dutch consumers, so it cannot be taken as exactly what Korean consumers feel. Take the direction — honest prices, a line to a human, AI disclosure — as the guide.',
        'EU AI Act Article 50 applies from 2 August 2026. For generative AI systems placed on the market before that date, the output-marking duty applied from 2 December 2026.',
        'Platform rules change often. Check each platform’s help centre before you post.',
        'This is not legal advice. For anything with fines or sanctions attached, check with a professional.'
      ],
      srcLabel: 'Sources: Adformatie · MSI-ACI survey (Ecommerce AI Club summary, 24 Dec 2026) · Meta AI-generated media transparency (2 Dec 2026) · YouTube AI disclosure (28 May 2026) · EU AI Act Article 50',
      links: [
        { label: 'Survey report', url: SRC_SURVEY },
        { label: 'Meta rules', url: SRC_META },
        { label: 'YouTube guide', url: SRC_YT },
        { label: 'EU AI Act Art. 50', url: SRC_EU }
      ]
    },
    jp: {
      kick: '🏷️ AIラベル・チャットボット表示チェック · 2026.12.24 調査',
      title: 'AIラベル・チャットボット表示チェックリスト — 正直な価格・人へのつなぎ・AIの表示',
      lead: 'AdformatieとMSI-ACIは12月24日、オランダの消費者507人に「ブランドが2027年にやめてほしいこと」を聞きました。1位は偽の割引（37.1%）、次に個人情報の収集・転売（33.6%）、カスタマーサポートのチャットボット（32%）でした。ラベルのないAI広告をなくしてほしいという回答は26.6%、18〜25歳では39%でした。この調査とEU・プラットフォームの表示基準を、自分の店と商品に当てはめる3つの原則とチェックリストにまとめました。',
      chip1: 'オランダの消費者507人',
      chip2: 'EU表示義務 2026.8.2',
      chip3: 'チェック10個',
      stats: [
        { v: '37.1%', l: '偽の割引 — やめてほしいこと1位' },
        { v: '32%', l: '人ではなくチャットボット（追質問では19.4%が最大のイライラに）' },
        { v: '26.6%', l: 'ラベルのないAI広告（18〜25歳は39%）' },
        { v: '52%', l: '正直で固定された価格を選んだ' }
      ],
      principlesT: '3つの原則',
      principles: [
        {
          emoji: '🏷️',
          name: '正直な価格',
          d: '「元値から◯%オフ」「〜まで」より、実際の販売価格・期間・構成数量を数字で書きます。消費者の半分以上（52%）が「正直で固定された価格」を選んだ約束です。',
          eg: '例：「定価12,000ウォン → 1月31日まで9,900ウォン（2月1日から定価に戻ります）」'
        },
        {
          emoji: '🤝',
          name: '人へのつなぎ',
          d: 'チャットボットが答えても「AIが回答中」と一行で明かし、どこからでも「オーナーに伝える」のように人へ渡せる道を残します。チャットボットを最大のイライラに挙げた回答は19.4%でした。',
          eg: '例：「今はAIがお答えしています。オーナーに伝える →」ボタン'
        },
        {
          emoji: '🤖',
          name: 'AIの表示',
          d: 'AIで作った部分があれば隠さず表示します。EUは2026年8月2日からチャットボットと特定のAIコンテンツの表示を義務化し、韓国でもAI基本法第31条が施行中です。ラベルのないAI広告を嫌う回答は18〜25歳で39%と高めでした。',
          eg: '例：商品説明に「画像の一部はAIで作成しました」と一行'
        }
      ],
      checkT: 'チェックリスト — 一つずつ押してみてください',
      checkNote: '印はこのブラウザにだけ保存されます。',
      countUnit: '個確認',
      groups: [
        {
          name: '価格',
          items: [
            '割引の文言を点検した — 実際の販売価格・期間・構成数量を数字で書き、「元値比」「〜まで」のような表現は外した。',
            'スタディカフェの回数券・無人カフェの価格表は、1枚に固定価格でまとめた。',
            '個人情報を受け取る欄は必要なものだけにし、目的・保管期間を一行で明かす。'
          ]
        },
        {
          name: 'チャットボット・人のつなぎ',
          items: [
            '自動応答（KakaoTalk・Danggeun・Webチャット）に「AIが回答中」と一行で明かす。',
            '会話のどこからでも「オーナーに伝える」ボタンで人に渡せる。',
            '答えが長引いたりお客さんが怒ったりしたら人が引き継ぐ、という案内と連絡先・時間を残す。'
          ]
        },
        {
          name: 'AIラベル・プラットフォーム・法',
          items: [
            '商品写真・表紙・宣伝画像のうちAIで作った部分は商品説明に書く。',
            'Instagram：リアルなAI画像・動画・音声を載せるときは「AIラベル」を付ける（2026.12.2基準、ラベルがないとおすすめから外れる）。',
            'YouTube：本物と区別がつきにくいAIの場面・音声・音楽はアップロード時に「AIの使用」を公開する（ラベルを付けても露出・収益資格は変わらない）。',
            'EUのお客さんに送るチャットボット・広告には2026年8月2日から表示義務があることを覚えておく。'
          ]
        }
      ],
      platformsT: 'プラットフォームのAIラベル — 何を表示するか',
      platforms: [
        {
          t: 'Instagram · Facebook · Threads（Meta）',
          d: 'リアルなAI画像・動画、本物の通話のように聞こえる音声は開示が必要です。カートゥーン・デジタルアート・アニメーション、背景ぼかし・色補正のような軽微な修正は例外です。ラベルがないとおすすめから外れ、繰り返すとアカウント全体が外れることがあります。（2026.12.2更新）'
        },
        {
          t: 'YouTube',
          d: '実在の人物の発言・行動を操作した映像、実際の事件・場所の映像の改変、リアルな場面の生成、中心となるAI音楽は「AIの使用」を公開します。ロングはプレーヤーの下、ショートは画面の上にラベルが付きます。2026年5月から自動検知のラベルも付きます。'
        }
      ],
      noteT: '読むときの注意',
      notes: [
        'この調査はオランダの消費者507人が対象なので、韓国の消費者の反応と同じとは言えません。「正直な価格・人へのつなぎ・AIの表示」という方向だけ参考にしてください。',
        'EU AI法第50条は2026年8月2日から適用されます。それ以前に市場に出た生成AIの出力表示義務は、2026年12月2日から適用されます。',
        'プラットフォームの基準はよく変わります。投稿する前に各プラットフォームのヘルプセンターで確認してください。',
        'この内容は法的助言ではありません。罰金・制裁がかかることは専門家に確認してください。'
      ],
      srcLabel: '出典：Adformatie · MSI-ACI 調査（Ecommerce AI Club まとめ、2026.12.24）· Meta AI生成メディアの透明性（2026.12.2）· YouTube AI使用の公開（2026.5.28）· EU AI法第50条',
      links: [
        { label: '調査記事', url: SRC_SURVEY },
        { label: 'Meta基準', url: SRC_META },
        { label: 'YouTube案内', url: SRC_YT },
        { label: 'EU AI法第50条', url: SRC_EU }
      ]
    },
    cn: {
      kick: '🏷️ AI 标签·聊天机器人告知清单 · 2026.12.24 调查',
      title: 'AI 标签·聊天机器人告知清单 —— 诚实价格、连到真人、AI 标识',
      lead: 'Adformatie 和 MSI-ACI 在 12 月 24 日调查了 507 名荷兰消费者，问他们希望品牌在 2027 年停止什么。第一名是假折扣（37.1%），接着是收集和转卖个人信息（33.6%）、客服里的聊天机器人（32%）。希望去掉未标识 AI 广告的有 26.6%，18~25 岁达到 39%。我们把这份调查和 EU、平台的标识标准整理成适用自己店铺和商品的三个原则与清单。',
      chip1: '507 名荷兰消费者',
      chip2: 'EU 标识义务 2026.8.2',
      chip3: '10 个勾选项',
      stats: [
        { v: '37.1%', l: '假折扣 —— 最希望停掉的第一名' },
        { v: '32%', l: '客服里用聊天机器人代替真人（追问中 19.4% 把它列为最大烦恼）' },
        { v: '26.6%', l: '未标识的 AI 广告（18~25 岁为 39%）' },
        { v: '52%', l: '选择诚实、固定的价格' }
      ],
      principlesT: '三个原则',
      principles: [
        {
          emoji: '🏷️',
          name: '诚实价格',
          d: '少用“原价对比”“低至”这类说法，把实际售价、期间、数量用数字写清。超过一半的消费者（52%）选择了诚实、固定的价格。',
          eg: '例：“原价 12,000 韩元 → 到 1 月 31 日 9,900 韩元（2 月 1 日恢复原价）”'
        },
        {
          emoji: '🤝',
          name: '连到真人',
          d: '聊天机器人回答时，用一行说明“AI 正在回答”，并在对话任何地方留一个“转给店主”的入口。有 19.4% 的人把聊天机器人列为最大烦恼。',
          eg: '例：“现在是 AI 在回答。转给店主 →”按钮'
        },
        {
          emoji: '🤖',
          name: 'AI 标识',
          d: '有 AI 做的部分就不藏，直接标出来。EU 从 2026 年 8 月 2 日起要求标识聊天机器人和特定 AI 内容；韩国的《AI 基本法》第 31 条也已在施行。反感未标识 AI 广告的比例在 18~25 岁达到 39%。',
          eg: '例：商品说明里加一行“部分图片由 AI 生成”'
        }
      ],
      checkT: '清单 —— 一项一项点一下',
      checkNote: '勾选只保存在这个浏览器里。',
      countUnit: '项已确认',
      groups: [
        {
          name: '价格',
          items: [
            '检查了折扣文案 —— 实际售价、期间、数量用数字写清，去掉“原价对比”“低至”这类说法。',
            '自习室的定期券、无人咖啡店价目表整理成一张固定价格表。',
            '收集个人信息的栏目只留必要的，用一行说明目的和保存期限。'
          ]
        },
        {
          name: '聊天机器人与真人',
          items: [
            '自动回复（KakaoTalk、Danggeun、网页聊天）用一行说明“AI 正在回答”。',
            '对话任何位置都有“转给店主”按钮，可以找到真人。',
            '回复变长或客人不满时，说明会由真人接手，并留下电话和时间。'
          ]
        },
        {
          name: 'AI 标签·平台·法律',
          items: [
            '商品图、封面、宣传图里由 AI 做的部分，写在商品说明里。',
            'Instagram：上传逼真的 AI 图片、视频、音频时打开“AI 标签”（2026.12.2 起，没有标签可能被排除在推荐之外）。',
            'YouTube：与真实难以区分的 AI 场景、声音、音乐，上传时公开“AI 使用”（加了标签也不影响曝光和收益资格）。',
            '记住：发给 EU 客户的聊天机器人和广告，从 2026 年 8 月 2 日起有标识义务。'
          ]
        }
      ],
      platformsT: '平台 AI 标签 —— 要标什么',
      platforms: [
        {
          t: 'Instagram · Facebook · Threads（Meta）',
          d: '逼真的 AI 图片和视频、听起来像真实通话的音频必须告知。卡通、数字艺术、动画，以及背景虚化、调色这类轻微修改除外。没有标签的帖子可能被排除在推荐之外，反复如此整个账号都可能被排除。（2026.12.2 更新）'
        },
        {
          t: 'YouTube',
          d: '操控真实人物的言论或行为、改动真实事件或地点的影像、生成逼真场景、作为主要焦点的 AI 音乐，都要公开“AI 使用”。长视频标签在播放器下方，Shorts 标签在画面上。2026 年 5 月起还会自动加上检测到的标签。'
        }
      ],
      noteT: '读之前先知道',
      notes: [
        '这项调查对象是 507 名荷兰消费者，不能直接套用到国内消费者的感受。只参考“诚实价格·连到真人·AI 标识”这个方向即可。',
        'EU AI 法第 50 条从 2026 年 8 月 2 日起适用。那之前上市的生成式 AI，其输出标识义务从 2026 年 12 月 2 日起适用。',
        '平台标准经常变化。上传前先看各平台帮助中心的说明。',
        '这不是法律意见。涉及罚款或处罚的事项，请向专业人士确认。'
      ],
      srcLabel: '来源：Adformatie · MSI-ACI 调查（Ecommerce AI Club 整理，2026.12.24）· Meta AI 生成媒体透明度（2026.12.2）· YouTube AI 使用公开（2026.5.28）· EU AI 法第 50 条',
      links: [
        { label: '调查报道', url: SRC_SURVEY },
        { label: 'Meta 标准', url: SRC_META },
        { label: 'YouTube 指南', url: SRC_YT },
        { label: 'EU AI 法第 50 条', url: SRC_EU }
      ]
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function T(lang) { return TX[lang] || TX.en; }
  function readChecks() {
    try {
      var v = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function totalChecks(t) {
    return t.groups.reduce(function (n, g) { return n + g.items.length; }, 0);
  }
  function countLabel(t, n, total) {
    return n + '/' + total + ' ' + t.countUnit;
  }
  function updateCount(sec) {
    var t = T(sec.getAttribute('data-al-lang') || 'ko');
    var boxes = sec.querySelectorAll('input[data-al-check]');
    var n = 0;
    for (var i = 0; i < boxes.length; i++) if (boxes[i].checked) n++;
    var el = sec.querySelector('.al-count');
    if (el) el.textContent = countLabel(t, n, totalChecks(t));
    return n;
  }

  document.addEventListener('change', function (e) {
    var box = e.target;
    if (!box || !box.matches || !box.matches('input[data-al-check]')) return;
    var list = readChecks();
    var idx = Number(box.getAttribute('data-al-check'));
    var at = list.indexOf(idx);
    if (box.checked && at === -1) list.push(idx);
    if (!box.checked && at !== -1) list.splice(at, 1);
    try { localStorage.setItem(LS_KEY, JSON.stringify(list)); } catch (err) {}
    var sec = box.closest ? box.closest('.ailabel') : null;
    if (sec) updateCount(sec);
  });

  window.DanbiAILabel = {
    teaser: function (lang) {
      var t = T(lang);
      var stored = readChecks();
      var n = 0, idx = 0;
      var groupsHtml = t.groups.map(function (g) {
        var lis = g.items.map(function (item) {
          var id = 'al-' + idx;
          var on = stored.indexOf(idx) !== -1;
          if (on) n++;
          idx++;
          return '<li><label class="al-check" for="' + id + '">' +
            '<input id="' + id + '" type="checkbox" data-al-check="' + (idx - 1) + '"' + (on ? ' checked' : '') + '>' +
            '<span>' + esc(item) + '</span></label></li>';
        }).join('');
        return '<div class="al-group"><h4>' + esc(g.name) + '</h4><ul>' + lis + '</ul></div>';
      }).join('');
      var total = totalChecks(t);

      var prHtml = t.principles.map(function (p) {
        return '<li class="al-pr">' +
          '<span class="al-em" aria-hidden="true">' + esc(p.emoji) + '</span>' +
          '<div class="al-prbody">' +
            '<h3>' + esc(p.name) + '</h3>' +
            '<p>' + esc(p.d) + '</p>' +
            '<p class="al-eg"><b aria-hidden="true">✍️</b><span>' + esc(p.eg) + '</span></p>' +
          '</div></li>';
      }).join('');

      var plHtml = t.platforms.map(function (p) {
        return '<div class="al-plat"><b>' + esc(p.t) + '</b><p>' + esc(p.d) + '</p></div>';
      }).join('');

      var linksHtml = t.links.map(function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ↗</a>';
      }).join('');

      return '<section class="ailabel" id="ai-label" data-al-lang="' + esc(lang) + '" aria-labelledby="alT">' +
        '<div class="al-head">' +
          '<p class="al-kick">' + esc(t.kick) + '</p>' +
          '<h2 id="alT">' + esc(t.title) + '</h2>' +
          '<p class="al-lead">' + esc(t.lead) + '</p>' +
          '<div class="al-chips">' +
            '<span>' + esc(t.chip1) + '</span><span>' + esc(t.chip2) + '</span><span>' + esc(t.chip3) + '</span>' +
          '</div>' +
        '</div>' +
        '<ul class="al-stats" aria-label="' + esc(t.kick) + '">' +
          t.stats.map(function (s) { return '<li class="al-stat"><b>' + esc(s.v) + '</b><span>' + esc(s.l) + '</span></li>'; }).join('') +
        '</ul>' +
        '<h3 class="al-sub">' + esc(t.principlesT) + '</h3>' +
        '<ol class="al-prs">' + prHtml + '</ol>' +
        '<div class="al-checkbox">' +
          '<div class="al-checkhead">' +
            '<h3>' + esc(t.checkT) + '</h3>' +
            '<span class="al-count" aria-live="polite">' + esc(countLabel(t, n, total)) + '</span>' +
          '</div>' +
          '<p class="al-checknote">' + esc(t.checkNote) + '</p>' +
          groupsHtml +
        '</div>' +
        '<h3 class="al-sub">' + esc(t.platformsT) + '</h3>' +
        '<div class="al-plats">' + plHtml + '</div>' +
        '<div class="al-notes">' +
          '<h3>' + esc(t.noteT) + '</h3>' +
          '<ul>' + t.notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<p class="al-src"><span>' + esc(t.srcLabel) + '</span>' + linksHtml + '</p>' +
      '</section>';
    }
  };
})();
