/* 매일 한 줄 질문 — 배포용 데이터 (js/ask-src/*.js 를 순서대로 이어 붙인 생성 파일)
   수정은 js/ask-src/ 파일에서 하고, cat 으로 다시 만듭니다. */
/* 단비 운세 — 매일 한 줄 질문 : 기본 데이터(주제·마음결·문구·키워드) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.themes = [
  { id: 'habit', t: { ko: '습관·반복', en: 'Habits', ja: '習慣・くり返し', zh: '习惯与重复' } },
  { id: 'relation', t: { ko: '관계·경계', en: 'Relationships', ja: '人間関係・境界', zh: '关系与边界' } },
  { id: 'work', t: { ko: '일·진로', en: 'Work & path', ja: '仕事・進路', zh: '工作与方向' } },
  { id: 'money', t: { ko: '돈·소비', en: 'Money', ja: 'お金・使い方', zh: '金钱与消费' } },
  { id: 'feeling', t: { ko: '감정·마음', en: 'Feelings', ja: '感情・こころ', zh: '情绪与心情' } },
  { id: 'energy', t: { ko: '몸·회복', en: 'Body & rest', ja: '体・回復', zh: '身体与恢复' } },
  { id: 'change', t: { ko: '전환·선택', en: 'Turning points', ja: '転機・選択', zh: '转折与选择' } },
  { id: 'self', t: { ko: '나다움', en: 'Being me', ja: '自分らしさ', zh: '做自己' } }
];

window.DANBI_ASK_DATA.moods = [
  {
    id: 'leap', t: { ko: '먼저 나서는 결', en: 'the one who moves first', ja: '先に動く結', zh: '先迈一步的底色' },
    d: {
      ko: '먼저 움직이는 힘이 있어요. 시작이 빠른 사람은 기회를 자주 만나요. 다만 서두를 때 한 번만 더 확인하면 훨씬 단단해져요.',
      en: 'You have the power to move first, and people who start early meet chances more often. One extra check before you rush makes that strength solid.',
      ja: '先に動ける力があります。始めるのが早い人は、チャンスとよく出会います。急ぐときにもう一度だけ確かめれば、もっと強くなります。',
      zh: '你有先动的力量。起步早的人，遇见机会的次数也更多。匆忙时多确认一次，这份力量会更稳。'
    }
  },
  {
    id: 'hold', t: { ko: '지키고 버티는 결', en: 'the one who holds steady', ja: '守り続ける結', zh: '守住与坚持的底色' },
    d: {
      ko: '쉽게 흔들리지 않고 끝까지 해내는 힘이 있어요. 조용히 쌓인 시간이 결국 가장 큰 차이를 만들어요.',
      en: 'You do not sway easily and you finish what you start. Quietly stacked days are what end up making the biggest difference.',
      ja: '簡単には揺れず、最後までやり切る力があります。静かに積み重ねた時間が、結局いちばん大きな差になります。',
      zh: '你不容易被摇动，也能把事做到最后。安静积累的时间，最终会变成最大的差别。'
    }
  },
  {
    id: 'watch', t: { ko: '살피고 준비하는 결', en: 'the one who watches first', ja: '見て備える結', zh: '观察与准备的底色' },
    d: {
      ko: '먼저 살피고 준비하는 감각이 좋아요. 그 신중함이 큰 실수를 막아 왔어요. 준비가 끝난 일에는 조금만 더 빨리 손을 대 봐요.',
      en: 'You read a room well and prepare before you act; that care has kept you from big mistakes. With things already prepared, try reaching for them a little sooner.',
      ja: 'まず見て備える感覚が優れています。その慎重さが大きな失敗を防いできました。準備ができたことには、もう少しだけ早く手を伸ばしてみましょう。',
      zh: '你善于先看再动，这份谨慎替你挡下过不少大错。已经准备好的事，可以再早一点伸手。'
    }
  },
  {
    id: 'tell', t: { ko: '말하고 나누는 결', en: 'the one who speaks up', ja: '言葉で分かち合う結', zh: '说出来、分享的底色' },
    d: {
      ko: '말로 풀어내는 힘이 있어요. 표현하는 사람 곁에는 사람이 남아요. 다만 말하기 전에 한 번 숨을 고르면 더 깊게 닿아요.',
      en: 'You have a gift for putting things into words, and people stay close to those who express themselves. One breath before speaking makes it land deeper.',
      ja: '言葉にして伝える力があります。表現する人のそばには人が残ります。話す前にひと呼吸おくと、もっと深く届きます。',
      zh: '你有把心事说清楚的力量，愿意表达的人身边总会留下人。开口前先呼一口气，会更有分量。'
    }
  },
  {
    id: 'care', t: { ko: '돌보고 챙기는 결', en: 'the one who looks after others', ja: '気づかう結', zh: '照顾与体贴的底色' },
    d: {
      ko: '사람을 살피고 챙기는 마음이 따뜻해요. 그 마음이 곳곳에서 나를 지켜 주고 있어요. 오늘은 그 마음의 반만 나에게도 써 보세요.',
      en: 'You notice people and look after them, and that warmth has been quietly protecting you too. Today, spend half of it on yourself.',
      ja: '人を気づかい、世話をする心が温かいですね。その心がいろんな場所であなたを守っています。今日はその半分を自分にも使ってみましょう。',
      zh: '你总会留意别人、照顾别人，那份温暖也一直在各处护着你。今天把其中一半留给自己。'
    }
  },
  {
    id: 'rest', t: { ko: '비우고 쉬어가는 결', en: 'the one who makes room to rest', ja: '空けて休む結', zh: '留白与休息的底色' },
    d: {
      ko: '비우고 쉬어 가는 감각이 있어요. 멈추는 것도 앞으로 가는 방법이라는 걸 아는 사람이에요. 쉰 다음의 한 걸음이 가장 멀리 갑니다.',
      en: 'You know how to empty out and rest, and you understand that pausing is also a way forward. The step you take after resting goes the farthest.',
      ja: '空けて休む感覚があります。止まることも前に進む方法だと知っている人です。休んだあとの一歩がいちばん遠くまで届きます。',
      zh: '你懂得留白和休息，也知道停下来同样是一种前进。休息之后的那一步，往往走得最远。'
    }
  }
];

window.DANBI_ASK_DATA.nudges = {
  leap: [
    { ko: '오늘은 시작한 일 하나만 끝까지 붙잡아 보세요.', en: 'Today, hold on to just one thing you started until the end.', ja: '今日は始めたことをひとつだけ、最後まで手放さずに。', zh: '今天只把一件已经开始的事，握到最后。' },
    { ko: '결정을 내렸다면, 다음 한 걸음만 미리 정해 두세요.', en: 'If you have decided, decide the very next step in advance.', ja: '決めたなら、次の一歩だけ先に決めておきましょう。', zh: '既然决定了，就先把下一步定下来。' }
  ],
  hold: [
    { ko: '오늘은 잘 버틴 나에게 작은 보상을 하나 주세요.', en: 'Give yourself one small reward today for holding on.', ja: '今日はよく耐えた自分に小さなご褒美をひとつ。', zh: '今天给坚持下来的自己一个小奖励。' },
    { ko: '계속해 온 일의 진도가 아니라, 계속해 온 시간을 세어 보세요.', en: 'Count the time you have kept going, not the distance left.', ja: '続けてきた距離ではなく、続けてきた時間を数えてみましょう。', zh: '别数还差多远，数数你已经坚持了多久。' }
  ],
  watch: [
    { ko: '준비한 것을 오늘 한 번만 꺼내 보여 주세요.', en: 'Show one thing you have prepared, just once today.', ja: '準備したものを今日一度だけ出してみましょう。', zh: '今天把你准备的东西，拿出来给别人看一次。' },
    { ko: '확인은 두 번까지. 세 번째는 시작하는 데 쓰세요.', en: 'Check twice at most; use the third round to begin.', ja: '確認は二回まで。三回目は始めるために使いましょう。', zh: '确认两次就够，第三次用来开始。' }
  ],
  tell: [
    { ko: '오늘 고마운 사람에게 짧은 한 줄을 보내 보세요.', en: 'Send one short line today to someone you are grateful for.', ja: '今日はありがとうを伝えたい人に短い一行を送ってみましょう。', zh: '今天给想感谢的人发一句短短的话。' },
    { ko: '말하고 싶었던 것을 한 문장으로 적어 두세요.', en: 'Write the thing you wanted to say as a single sentence.', ja: '言いたかったことを一文だけ書いておきましょう。', zh: '把想说的事，写成一句话。' }
  ],
  care: [
    { ko: '오늘은 내 몫의 물 한 잔부터 챙겨 보세요.', en: 'Today, start by pouring yourself a glass of water.', ja: '今日はまず自分の分の水を一杯。', zh: '今天先给自己倒一杯水。' },
    { ko: '부탁 하나를 정중히 미뤄 보세요. 관계는 그대로 남습니다.', en: 'Politely postpone one request. The relationship stays intact.', ja: '頼まれごとをひとつ、丁寧に先延ばししてみましょう。関係はそのままです。', zh: '把一件请求礼貌地推后，关系不会因此断掉。' }
  ],
  rest: [
    { ko: '오늘은 아무것도 안 한 시간 10분을 일부러 만들어 보세요.', en: 'Deliberately make ten minutes today where you do nothing.', ja: '今日は何もしない十分間を、わざと作ってみましょう。', zh: '今天故意留出十分钟，什么都不做。' },
    { ko: '잘 쉬는 것도 오늘의 할 일입니다.', en: 'Resting well is also on today’s to-do list.', ja: 'ちゃんと休むことも、今日のやることに一つです。', zh: '好好休息，也算今天的待办之一。' }
  ]
};

window.DANBI_ASK_DATA.elements = {
  '목': { ko: '나무(木)', en: 'wood (木)', ja: '木', zh: '木' },
  '화': { ko: '불(火)', en: 'fire (火)', ja: '火', zh: '火' },
  '토': { ko: '흙(土)', en: 'earth (土)', ja: '土', zh: '土' },
  '금': { ko: '쇠(金)', en: 'metal (金)', ja: '金', zh: '金' },
  '수': { ko: '물(水)', en: 'water (水)', ja: '水', zh: '水' }
};
window.DANBI_ASK_DATA.groups = {
  '비겁': { ko: '사람의 결', en: 'the people side', ja: '人との縁', zh: '人际的底色' },
  '식상': { ko: '표현의 결', en: 'the expressive side', ja: '表現の側', zh: '表达的底色' },
  '재성': { ko: '현실의 결', en: 'the practical side', ja: '現実の側', zh: '现实的底色' },
  '관성': { ko: '책임의 결', en: 'the responsible side', ja: '責任の側', zh: '责任的底色' },
  '인성': { ko: '배움의 결', en: 'the learning side', ja: '学びの側', zh: '学习的底色' }
};

window.DANBI_ASK_DATA.ui = {
  crumb: { ko: '한 줄 질문', en: 'Daily question', ja: '今日のひとこと質問', zh: '每日一问' },
  title: { ko: '매일 한 줄 질문', en: 'One question a day', ja: '毎日のひとこと質問', zh: '每日一问' },
  sub: { ko: '하루에 하나, 나에게 던지는 질문. 고르고 적으면 내 마음의 결이 보여요.', en: 'One question a day, asked to yourself. Pick and write, and your heart’s pattern starts to show.', ja: '一日ひとつ、自分に投げる質問。選んで書くと、こころの結び目が見えてきます。', zh: '每天一个问题，问自己。选一选、写一写，心里的纹路就慢慢显出来。' },
  badgeToday: { ko: '오늘의 질문', en: 'Today’s question', ja: '今日の質問', zh: '今日提问' },
  todayQNote: { ko: '4개 보기 · 1분이면 충분해요', en: '4 options · one minute is enough', ja: '4つの選択肢・1分で十分', zh: '4个选项 · 一分钟就够' },
  doneNote: { ko: '오늘 답을 남겼어요. 다시 봐도 좋아요', en: 'You answered today. You can look again anytime.', ja: '今日の答えを残しました。また見てもいいですよ。', zh: '今天的答案已经留下，随时可以再看。' },
  answerBtn: { ko: '답해 보기', en: 'Answer', ja: '答えてみる', zh: '来回答' },
  reviewBtn: { ko: '다시 보기', en: 'Look again', ja: 'もう一度見る', zh: '再看一次' },
  tilePattern: { ko: '내 마음 패턴', en: 'My heart pattern', ja: 'こころのパターン', zh: '我的心情纹路' },
  tilePatternSub: { ko: '기록 {n}일 · 최근 결 요약', en: '{n} days recorded · recent summary', ja: '{n}日分 · 最近のまとめ', zh: '记录了{n}天 · 近期总结' },
  tileHistory: { ko: '지난 질문', en: 'Past questions', ja: 'これまでの質問', zh: '往日提问' },
  tileHistorySub: { ko: '기록 {n}개 · 날짜별로', en: '{n} entries · by date', ja: '{n}件 · 日付ごと', zh: '{n}条 · 按日期' },
  tileBrowse: { ko: '질문 둘러보기', en: 'Browse questions', ja: '質問を見る', zh: '翻看问题' },
  tileBrowseSub: { ko: '질문 {n}개 · 주제별', en: '{n} questions · by theme', ja: '{n}問 · テーマ別', zh: '{n}个问题 · 按主题' },
  tileAgain: { ko: '다른 질문 뽑기', en: 'Draw another', ja: '別の質問を引く', zh: '换一个' },
  tileAgainSub: { ko: '오늘은 하나 더 꺼내 볼까요', en: 'One more for today?', ja: '今日はもう一ついかが', zh: '今天再抽一个？' },
  homeFoot: { ko: '답과 메모는 내 폰·브라우저에만 저장되고 서버로 보내지 않아요. 회원가입도 없어요.', en: 'Your answers and notes stay in this browser only — never sent to a server, no sign-up.', ja: '答えとメモはこの端末のブラウザにだけ保存され、サーバーには送りません。会員登録もありません。', zh: '答案和笔记只存在这台设备的浏览器里，不会发送到服务器，也不用注册。' },
  qCount: { ko: '질문 {n} / {m}', en: 'Question {n} of {m}', ja: '質問 {n} / {m}', zh: '第 {n} 问 / 共 {m}' },
  optHint: { ko: '지금의 나와 가장 가까운 것을 하나 골라 주세요. 정답은 없어요.', en: 'Pick the one closest to how you are right now. There is no right answer.', ja: '今の自分にいちばん近いものをひとつ。正解はありません。', zh: '选一个最接近现在的你的。没有正确答案。' },
  rk: { ko: '오늘 고른 결', en: 'The tone you picked', ja: '今日選んだ結', zh: '你今天选的底色' },
  oneLine: { ko: '오늘의 한 줄', en: 'One line for today', ja: '今日のひとこと', zh: '今天的一句话' },
  memoTitle: { ko: '한 줄 메모', en: 'One-line note', ja: 'ひとことメモ', zh: '一句话笔记' },
  memoSub: { ko: '지금 떠오르는 마음을 한 줄로 적어 보세요. 적은 만큼 더 정확해져요.', en: 'Write one line of whatever comes up. The more you write, the more it fits.', ja: '今浮かんだ気持ちを一行だけ。書くほど、しっくりきます。', zh: '把此刻想到的写一行。写得越多，越贴合。' },
  memoPh: { ko: '예: 오늘은 유난히 지치고 사람들이 멀게 느껴졌어요', en: 'e.g. Today I felt unusually tired and distant from people', ja: '例：今日はひどく疲れて、人が遠く感じた', zh: '例：今天格外累，觉得人离得很远' },
  saveBtn: { ko: '메모 저장', en: 'Save note', ja: 'メモを保存', zh: '保存笔记' },
  savedMsg: { ko: '이 브라우저에 저장했어요', en: 'Saved in this browser', ja: 'このブラウザに保存しました', zh: '已保存在这个浏览器' },
  autoSaved: { ko: '자동으로 저장했어요', en: 'Auto-saved', ja: '自動保存しました', zh: '已自动保存' },
  storeNote: { ko: '저장은 이 브라우저에만. 서버 전송도, 회원가입도 없어요. 브라우저 기록을 지우면 함께 사라져요.', en: 'Saved in this browser only. No server, no sign-up. Clearing browser data removes it.', ja: '保存はこのブラウザだけ。サーバー送信も会員登録もありません。ブラウザのデータを消すと一緒に消えます。', zh: '只保存在这个浏览器。不传服务器、不需注册。清除浏览器数据时会一起消失。' },
  againBtn: { ko: '다른 질문 뽑기', en: 'Draw another question', ja: '別の質問を引く', zh: '换一个问题' },
  shareBtn: { ko: '질문 공유', en: 'Share', ja: '共有', zh: '分享' },
  shareCopied: { ko: '복사했어요', en: 'Copied', ja: 'コピーしました', zh: '已复制' },
  shareTail: { ko: '오늘의 한 줄 질문 — 단비 운세', en: 'One question a day — Danbi Fortune', ja: '毎日のひとこと質問 — ダンビ運勢', zh: '每日一问 — 丹比运势' },
  sajuLine: { ko: '사주로 보면 내 중심 기운은 {el}, 타고난 결은 {group}이에요. 오늘 고른 결도 그 흐름 안에 있어요.', en: 'In your chart, your core element is {el} and your natural bent is {group}. The tone you picked today sits inside that same flow.', ja: '四柱では中心の気が{el}、生まれ持った側は{group}です。今日選んだ結もその流れの中にあります。', zh: '从四柱看，你的中心之气是{el}，天生的底色偏{group}。今天选的那一面，也在这条线里。' },
  navToday: { ko: '오늘', en: 'Today', ja: '今日', zh: '今天' },
  navPattern: { ko: '마음 패턴', en: 'Pattern', ja: 'パターン', zh: '纹路' },
  navHistory: { ko: '기록', en: 'History', ja: '記録', zh: '记录' },
  navBrowse: { ko: '질문', en: 'Questions', ja: '質問', zh: '问题' },
  period7: { ko: '7일', en: '7 days', ja: '7日', zh: '7天' },
  period30: { ko: '30일', en: '30 days', ja: '30日', zh: '30天' },
  periodAll: { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' },
  patternTitle: { ko: '최근 이만큼의 기록에서 보이는 나 · {n}건', en: 'You, as seen in {n} entries', ja: 'この記録から見えるわたし · {n}件', zh: '从这些记录里看到的你 · {n}条' },
  patternLead: { ko: '가장 자주 고른 결은 ‘{mood}’이에요. 메모에서 가장 자주 나온 마음은 바로 ‘{kw}’.', en: 'You most often picked “{mood}.” The feeling that came up most in your notes was “{kw}.”', ja: 'いちばん多く選んだ結は「{mood}」。メモには「{kw}」の気持ちが最も多く現れました。', zh: '你最常选的是「{mood}」。笔记里出现最多的是「{kw}」。' },
  patternLeadNoKw: { ko: '가장 자주 고른 결은 ‘{mood}’이에요. 한 줄 메모를 남기면 마음에 자주 뜨는 키워드도 함께 쌓여요.', en: 'You most often chose “{mood}.” Leave a one-line note and the feelings that keep coming up gather there too.', ja: 'いちばん多く選んだ結は「{mood}」。ひとことメモを残すと、よく浮かぶ気持ちも一緒にたまります。', zh: '你最常选的是「{mood}」。留一行笔记，常冒出来的心情也会一起积累。' },
  patternEmpty: { ko: '아직 쌓인 기록이 없어요. 오늘 질문 하나에 답하면 여기서 내 마음의 결이 보이기 시작해요.', en: 'No entries yet. Answer today’s question once and your pattern starts to appear here.', ja: 'まだ記録がありません。今日の質問に一つ答えると、ここにこころの結び目が現れます。', zh: '还没有记录。回答今天的一个问题，这里就会开始显出你的纹路。' },
  moodTop: { ko: '자주 고른 마음의 결', en: 'The tones you pick most', ja: 'よく選ぶこころの結', zh: '你最常选的底色' },
  kwTop: { ko: '메모에 자주 나온 마음', en: 'Feelings that keep appearing', ja: 'メモによく出る気持ち', zh: '笔记里常出现的心情' },
  kwNote: { ko: '키워드는 내가 적은 메모에서만 읽어요. 메모를 지우면 함께 사라져요.', en: 'Keywords are read only from your own notes. Delete a note and they go with it.', ja: 'キーワードは自分が書いたメモからだけ読み取ります。メモを消すと一緒に消えます。', zh: '关键词只从你自己写的笔记里读取。删掉笔记，它们也会一起消失。' },
  themeTop: { ko: '요즘 자주 열어 본 주제', en: 'Themes you open most', ja: 'よく開くテーマ', zh: '最近常打开的主题' },
  patternNote: { ko: '이 요약은 내가 고른 답과 적은 메모만으로 만든 거예요. 판정이 아니라, 나를 알아 가는 참고로 봐 주세요.', en: 'This summary is built only from the answers you picked and the notes you wrote — not a verdict, just a way to know yourself a little better.', ja: 'このまとめは、自分が選んだ答えと書いたメモだけで作っています。判定ではなく、自分を知るための参考に。', zh: '这份总结只用你选的答案和你写的笔记做成。不是评判，只是更了解自己的参考。' },
  historyTitle: { ko: '남긴 질문과 답 · {n}개', en: 'Questions and answers you kept · {n}', ja: '残した質問と答え · {n}件', zh: '留下的问题与答案 · {n}条' },
  historyEmpty: { ko: '아직 남긴 기록이 없어요. 오늘 질문부터 시작해 보세요.', en: 'Nothing saved yet. Start with today’s question.', ja: 'まだ記録がありません。今日の質問から始めてみましょう。', zh: '还没有记录。从今天的问题开始吧。' },
  clearAll: { ko: '내 기록 모두 지우기', en: 'Delete all my entries', ja: '記録をすべて消す', zh: '删除我的全部记录' },
  clearConfirm: { ko: '이 브라우저에 저장된 질문 기록과 메모를 모두 지울까요? 되돌릴 수 없어요.', en: 'Delete all saved questions and notes in this browser? This cannot be undone.', ja: 'このブラウザに保存された質問の記録とメモをすべて消しますか？元に戻せません。', zh: '要删除这个浏览器里保存的全部问题和笔记吗？无法恢复。' },
  browseAll: { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' },
  browseNote: { ko: '지금 {n}개를 보고 있어요. 마음에 걸리는 질문을 눌러 바로 답해도 좋아요.', en: 'Showing {n} questions. Tap any that catches you and answer right away.', ja: '{n}問を表示中。気になる質問を押せば、その場で答えられます。', zh: '正在显示{n}个问题。点开在意的那一个，就能马上回答。' },
  monthsShort: { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
  weekdays: {
    ko: ['일', '월', '화', '수', '목', '금', '토'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    ja: ['日', '月', '火', '水', '木', '金', '土'],
    zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  }
};

/* ---------------- 키워드 사전 (감정·관계·일·돈·건강·수면·불안·눈치·도전 …) ---------------- */
window.DANBI_ASK_DATA.kwCodes = [
  { id: 'tired', tone: '', label: { ko: '지침', en: 'tiredness', ja: '疲れ', zh: '疲惫' },
    words: {
      ko: ['피곤', '지치', '지쳐', '지침', '힘들', '힘들어', '녹초', '무기력', '기운이 없', '탈진', '방전', '몸이 무거'],
      en: ['tired', 'exhausted', 'drained', 'burnout', 'worn out', 'no energy', 'wiped out'],
      ja: ['疲れ', 'しんど', 'へとへと', '気力が', 'だるい', 'くたくた'],
      zh: ['累', '疲惫', '没力气', '筋疲力尽', '撐不住', '撑不住']
    },
    r: [
      { ko: '지친 마음은 게으름이 아니라, 오래 애쓴 흔적이에요. 오늘은 잘한 일 하나만 떠올려도 충분해요.', en: 'Tiredness is not laziness; it is the mark of trying for a long time. Recalling one thing you did well today is enough.', ja: '疲れは怠けではなく、長く頑張った跡です。今日できたことを一つ思い出せば十分です。', zh: '疲惫不是懒，是努力了很久的痕迹。今天只要想起一件做得不错的事，就够了。' },
      { ko: '몸이 먼저 신호를 보낸 거예요. 물 한 잔, 십 분의 가벼운 걷기부터 시작해 보세요.', en: 'Your body is sending the signal first. Start with a glass of water and ten light minutes of walking.', ja: '体が先に合図を送っています。水一杯と、十分の軽い散歩から始めましょう。', zh: '身体先发了信号。先喝一杯水，轻松走个十分钟。' }
    ]
  },
  { id: 'sleep', tone: '', label: { ko: '잠', en: 'sleep', ja: '睡眠', zh: '睡眠' },
    words: {
      ko: ['잠을 못', '잠이 안', '불면', '새벽', '밤새', '잠을 설', '뒤척', '수면', '졸려', '잠이 부족', '늦게 자', '야근'],
      en: ['can’t sleep', 'cannot sleep', 'insomnia', 'awake at night', 'stayed up', 'sleepless', 'tossing and turning', 'sleepy', 'no sleep'],
      ja: ['眠れない', '不眠', '夜中に', '寝不足', '寝られ', '夜更かし', '眠い'],
      zh: ['睡不着', '失眠', '熬夜', '半夜', '睡眠不足', '好困']
    },
    r: [
      { ko: '잠은 마음이 오늘 하루를 정리하는 시간이에요. 잘 안 오는 날은 다음 날로 넘겨도 괜찮아요.', en: 'Sleep is when the mind files the day away. On nights it will not come, it is okay to let it go to tomorrow.', ja: '眠りは心が一日を片づける時間です。うまく来ない夜は、明日に回しても大丈夫。', zh: '睡眠是心在整理一天的时间。睡不着的夜晚，交给明天也没关系。' },
      { ko: '자기 전 30분만 화면을 끄고, 오늘 잘한 일 하나를 떠올려 보세요.', en: 'Turn off the screen for 30 minutes before bed and name one thing you did well today.', ja: '寝る前の30分だけ画面を消して、今日できたことを一つ思い出しましょう。', zh: '睡前只把屏幕关三十分钟，想一件今天做得好的事。' }
    ]
  },
  { id: 'anxious', tone: 'mind', label: { ko: '불안', en: 'anxiety', ja: '不安', zh: '不安' },
    words: {
      ko: ['불안', '걱정', '조마조마', '초조', '두려', '무서', '겁이', '마음이 조이', '안절부절'],
      en: ['anxious', 'anxiety', 'worried', 'worry', 'nervous', 'scared', 'afraid', 'on edge'],
      ja: ['不安', '心配', '怖い', 'こわい', 'あせ', '焦り', '落ち着かない'],
      zh: ['不安', '担心', '紧张', '害怕', '心慌', '焦虑']
    },
    r: [
      { ko: '불안은 앞을 미리 살피는 마음이 너무 열심히 돈 모습이에요. 지금 손에 닿는 일 하나로 돌려놓으면 조금 가벼워져요.', en: 'Anxiety is your care for the future running too fast. Return to one thing within reach and it gets lighter.', ja: '不安は、先を見ようとする心が頑張りすぎている姿です。今手の届く一つに戻すと、少し軽くなります。', zh: '不安是替未来操心的心跑得太快。回到手边能做的一件小事，就会轻一点。' },
      { ko: '걱정을 한 줄로 적고, 그중 내가 바꿀 수 있는 것에 동그라미를 쳐 보세요.', en: 'Write the worry in one line, then circle the part you can actually change.', ja: '心配を一行に書いて、自分で変えられる部分に丸をつけてみましょう。', zh: '把担心写成一行，再圈出你能改变的那部分。' }
    ]
  },
  { id: 'angry', tone: 'rel', label: { ko: '화', en: 'anger', ja: '怒り', zh: '生气' },
    words: {
      ko: ['화가', '짜증', '열받', '빡치', '분하', '억울', '싸웠', '다퉜', '언성', '소리 질렀', '서운'],
      en: ['angry', 'mad', 'furious', 'annoyed', 'irritated', 'unfair', 'argued', 'fought', 'yelled', 'upset with'],
      ja: ['怒り', '腹が立', 'ムカつ', '腹立たし', '悔し', '言い争', 'けんか', '喧嘩'],
      zh: ['生气', '火大', '愤怒', '烦', '委屈', '吵架', '争执']
    },
    r: [
      { ko: '화는 내가 무엇을 중요하게 여기는지 알려 주는 신호예요. 그 신호를 알아차린 것만으로도 절반은 풀린 거예요.', en: 'Anger is a signal telling you what matters to you. Noticing that signal is already half the release.', ja: '怒りは、自分が何を大切にしているかを教える合図です。気づいただけで半分はほどけています。', zh: '生气是在告诉你什么对你重要。光是察觉这个信号，已经化解了一半。' },
      { ko: '지금은 말하지 말고, 한 시간 뒤에 하고 싶은 말을 한 문장으로 적어 두세요.', en: 'Do not speak now — write the sentence you want to say, and read it an hour later.', ja: '今は話さず、一時間後に言いたいことを一文だけ書いておきましょう。', zh: '现在先不说，把想说的话写一句，一小时后再看。' }
    ]
  },
  { id: 'lonely', tone: 'mind', label: { ko: '외로움', en: 'loneliness', ja: 'さみしさ', zh: '孤单' },
    words: {
      ko: ['외로', '외롭', '혼자라', '쓸쓸', '고독', '아무도', '허전', '빈자리', '연락이 없'],
      en: ['lonely', 'loneliness', 'alone', 'empty inside', 'no one', 'isolated', 'miss someone'],
      ja: ['さみし', '寂し', 'ひとりで', '孤独', '誰も', '虚し'],
      zh: ['孤单', '寂寞', '一个人', '没人', '空虚', '想念']
    },
    r: [
      { ko: '외로움은 누군가를 기다리는 마음이에요. 그 마음이 있다는 것 자체가 당신이 사람을 소중히 여긴다는 뜻이에요.', en: 'Loneliness is a heart waiting for someone. Having that heart means you hold people dear.', ja: 'さみしさは、誰かを待っている心です。その心があること自体が、人を大切にしている証拠です。', zh: '孤单是一颗在等人的心。有这份心，说明你很珍惜人。' },
      { ko: '오늘은 안부를 묻고 싶었던 사람 한 명에게 짧게 연락해 보세요. 길게 쓰지 않아도 돼요.', en: 'Message one person you have wanted to check on. A short line is enough.', ja: '今日は安否を気にしていた人ひとりに、短く連絡してみましょう。長くなくていいです。', zh: '今天给一个你想问候的人发条短消息，不必写很长。' }
    ]
  },
  { id: 'relation', tone: 'rel', label: { ko: '관계', en: 'relationship', ja: '人間関係', zh: '关系' },
    words: {
      ko: ['친구', '사람들', '관계', '연락', '약속', '모임', '동료', '선배', '후배', '사장', '상사', '부탁', '거절', '서운'],
      en: ['friend', 'friends', 'relationship', 'people', 'plans with', 'coworker', 'boss', 'colleague', 'asked me', 'said no', 'boundary', 'invited'],
      ja: ['友達', '人間関係', '連絡', '約束', '集まり', '同僚', '先輩', '上司', '頼まれ', '断れ'],
      zh: ['朋友', '关系', '联系', '约定', '聚会', '同事', '上司', '拜托', '拒绝']
    },
    r: [
      { ko: '사람 사이의 거리는 하루아침에 정해지지 않아요. 오늘 한 번의 대화가 다음 달의 편안함을 만들어요.', en: 'The distance between people is not set overnight. One conversation today shapes how comfortable next month feels.', ja: '人との距離は一日で決まりません。今日の一度の会話が、来月の心地よさを作ります。', zh: '人和人的距离不是一夜定下的。今天的一次对话，会变成下个月的从容。' },
      { ko: '모든 관계를 다 좋게 만들 필요는 없어요. 나를 편하게 하는 사람에게 조금 더 시간을 쓰면 충분해요.', en: 'You do not need every relationship to be good. Spending a little more time on people who put you at ease is enough.', ja: 'すべての関係をよくする必要はありません。自分が楽でいられる人に、少し多く時間を使えば十分です。', zh: '不必让每段关系都圆满。把多一点时间给让你自在的人，就够了。' }
    ]
  },
  { id: 'family', tone: 'rel', label: { ko: '가족', en: 'family', ja: '家族', zh: '家人' },
    words: {
      ko: ['엄마', '아빠', '부모', '가족', '아이', '자식', '남편', '아내', '언니', '오빠', '동생', '형', '누나', '집안'],
      en: ['mom', 'mother', 'dad', 'father', 'parents', 'family', 'my kid', 'husband', 'wife', 'sister', 'brother', 'in-laws'],
      ja: ['母', '父', '両親', '家族', '子ども', '夫', '妻', '姉', '妹', '兄', '弟', '義理'],
      zh: ['妈妈', '爸爸', '父母', '家人', '孩子', '老公', '老婆', '姐姐', '妹妹', '哥哥', '弟弟']
    },
    r: [
      { ko: '가족에게는 말이 짧아지기 쉬워요. 오늘은 설명을 한 문장만 더 붙여 보세요.', en: 'With family, words get short easily. Add just one more sentence of explanation today.', ja: '家族には言葉が短くなりがちです。今日は説明を一文だけ足してみましょう。', zh: '对家人，话容易变短。今天多附上一句解释就好。' },
      { ko: '가까운 사이일수록 경계를 말해도 괜찮아요. 다정하게 말하는 경계는 관계를 지켜 줍니다.', en: 'With the closest people, it is okay to name a boundary. A kindly said boundary protects the relationship.', ja: '近い関係ほど、境界を言葉にしても大丈夫です。やさしく伝えた境界は関係を守ります。', zh: '越亲近，越可以说出边界。好好说出的边界，会保护关系。' }
    ]
  },
  { id: 'love', tone: 'rel', label: { ko: '마음·연애', en: 'love', ja: '恋・好き', zh: '感情·喜欢' },
    words: {
      ko: ['좋아하', '연애', '썸', '고백', '이별', '헤어', '재회', '그 사람', '남자친구', '여자친구', '애인', '설레'],
      en: ['crush', 'in love', 'dating', 'confess', 'breakup', 'broke up', 'ex', 'romance', 'him', 'her', 'butterflies'],
      ja: ['好き', '恋', '片思い', '告白', '別れ', '復縁', '彼', '彼女', 'ときめき'],
      zh: ['喜欢', '恋爱', '心动', '表白', '分手', '复合', '那个人', '男朋友', '女朋友']
    },
    r: [
      { ko: '마음은 서두르지 않아도 늦지 않아요. 상대의 속도보다 내 마음의 속도를 먼저 알아 주세요.', en: 'The heart is never late for not hurrying. Notice your own pace before matching theirs.', ja: '気持ちは急がなくても遅くありません。相手の速さより、自分の心の速さを先に知ってあげましょう。', zh: '心不用赶，也不会晚。先照顾好自己的节奏，再去对上对方的。' },
      { ko: '좋아하는 마음은 숨길수록 커져요. 오늘은 그 마음이 원하는 것을 한 가지 적어 보세요.', en: 'A feeling grows the more you hide it. Today, write down one thing that feeling wants.', ja: '好きな気持ちは隠すほど大きくなります。今日はその気持ちが望むことを一つ書いてみましょう。', zh: '喜欢藏得越深，长得越大。今天写下一件这份心情想要的事。' }
    ]
  },
  { id: 'work', tone: '', label: { ko: '일', en: 'work', ja: '仕事', zh: '工作' },
    words: {
      ko: ['회사', '일이', '업무', '출근', '퇴근', '야근', '프로젝트', '거래처', '손님', '매장', '사업', '장사', '계약', '면접', '이직'],
      en: ['work', 'job', 'office', 'project', 'client', 'customer', 'store', 'business', 'contract', 'interview', 'quit job'],
      ja: ['仕事', '会社', '職場', '残業', 'プロジェクト', '取引先', '店', '事業', '契約', '面接', '転職'],
      zh: ['工作', '公司', '上班', '加班', '项目', '客户', '店', '生意', '合同', '面试', '换工作']
    },
    r: [
      { ko: '일이 뜻대로 안 되는 날은 실력이 아니라 타이밍이 흔들린 날이에요. 오늘은 하나만 정리해도 성과예요.', en: 'On days work will not go your way, it is timing that wobbled, not your ability. Finishing even one thing is a win today.', ja: '仕事が思い通りにならない日は、実力ではなくタイミングが揺れた日です。今日は一つ片づけるだけでも成果です。', zh: '事情不顺的日子，多半是节奏在晃，不是能力不够。今天收拾好一件，也算成绩。' },
      { ko: '해야 할 일을 세 개만 적고, 가장 작은 것부터 지워 보세요. 시작의 부담이 줄어요.', en: 'Write only three tasks and clear the smallest first; the pressure to start drops.', ja: 'やることを三つだけ書いて、いちばん小さいものから消しましょう。始める負担が減ります。', zh: '只写三件要做的事，从最小的那件开始划掉，起步的负担会轻很多。' }
    ]
  },
  { id: 'money', tone: '', label: { ko: '돈', en: 'money', ja: 'お金', zh: '钱' },
    words: {
      ko: ['돈', '월급', '수입', '지출', '카드값', '결제', '저축', '적금', '대출', '빚', '월세', '매출', '비싸', '가격'],
      en: ['money', 'salary', 'income', 'spending', 'card bill', 'savings', 'loan', 'debt', 'rent', 'sales', 'expensive', 'price'],
      ja: ['お金', '給料', '収入', '支出', 'カード', '貯金', 'ローン', '借金', '家賃', '売上', '高い', '値段'],
      zh: ['钱', '工资', '收入', '支出', '信用卡', '存款', '贷款', '欠债', '房租', '营业额', '贵', '价格']
    },
    r: [
      { ko: '돈 걱정은 대개 숫자보다 불확실함에서 와요. 오늘 통장 하나만 열어 숫자를 확인하면 절반은 가벼워져요.', en: 'Money worry usually comes from uncertainty more than numbers. Open one account today and check the number; half the weight lifts.', ja: 'お金の心配は数字より不確かさから来ます。今日は口座をひとつ開いて数字を見るだけで半分軽くなります。', zh: '对钱的担心，多来自不确定，而不是数字。今天打开一个账户看看数字，负担就轻一半。' },
      { ko: '오늘 쓴 돈 중 하나만 다시 떠올려 보세요. 후회보다 발견이 남아요.', en: 'Recall just one thing you spent on today; let discovery stay instead of regret.', ja: '今日使ったお金を一つだけ思い出してみましょう。後悔より発見が残ります。', zh: '回想今天花掉的一笔钱，留下的会是发现，不是后悔。' }
    ]
  },
  { id: 'health', tone: '', label: { ko: '몸', en: 'body', ja: '体', zh: '身体' },
    words: {
      ko: ['아프', '통증', '허리', '무릎', '어깨', '머리', '두통', '병원', '약을', '몸이', '체력', '소화', '속이'],
      en: ['pain', 'ache', 'back', 'knee', 'shoulder', 'headache', 'hospital', 'medicine', 'body', 'stomach'],
      ja: ['痛い', '痛み', '腰', '膝', '肩', '頭痛', '病院', '薬', '体調', 'お腹'],
      zh: ['疼', '痛', '腰', '膝盖', '肩', '头痛', '医院', '吃药', '身体', '胃']
    },
    r: [
      { ko: '몸의 신호는 참았다가 나중에 더 크게 돌아와요. 오늘은 10분 일찍 눕는 것만으로도 충분해요.', en: 'The body’s signals come back louder when ignored. Lying down ten minutes earlier tonight is enough.', ja: '体の合図は我慢すると、あとでもっと大きく返ってきます。今日は十分早く横になるだけで十分です。', zh: '身体的信号忍下去，之后会更响地回来。今天早十分钟躺下，就够了。' },
      { ko: '아픈 곳이 있다면 오늘 안에 예약 하나만 잡아 두세요. 미루는 사이에 좋아지지 않아요.', en: 'If something hurts, book one appointment today. Waiting does not make it better.', ja: '痛いところがあるなら、今日中に予約をひとつ取りましょう。先延ばしでは良くなりません。', zh: '哪里不舒服，今天就约一次。拖着的期间并不会变好。' }
    ]
  },
  { id: 'doubt', tone: 'mind', label: { ko: '자신감', en: 'self-doubt', ja: '自信', zh: '自信' },
    words: {
      ko: ['자신이 없', '자신감', '못난', '잘못한', '실수', '후회', '창피', '부끄', '내가 싫', '한심'],
      en: ['not good enough', 'confidence', 'failed', 'mistake', 'regret', 'embarrassed', 'ashamed', 'stupid', 'hate myself'],
      ja: ['自信がない', '自信', 'ダメな', '足りない', '失敗', '後悔', '恥ずかし', '情けな'],
      zh: ['没自信', '自信', '不够好', '失败', '后悔', '丢脸', '讨厌自己']
    },
    r: [
      { ko: '스스로에게 엄한 사람은 대개 남에게도 다정해요. 오늘은 나에게도 그 다정함을 조금 써 보세요.', en: 'People who are hard on themselves are usually kind to others. Spend a little of that kindness on yourself today.', ja: '自分に厳しい人は、たいてい人にはやさしいです。今日はそのやさしさを自分にも少し。', zh: '对自己严格的人，通常对别人很温柔。今天也把这份温柔分一点给自己。' },
      { ko: '실수 하나는 나라는 사람의 전체가 아니에요. 잘한 일 세 개를 적어 보면 균형이 돌아와요.', en: 'One mistake is not the whole of you. Write three things you did well and the balance returns.', ja: '一つの失敗は、あなた全体ではありません。できたことを三つ書くと、バランスが戻ります。', zh: '一次失误，不代表你的全部。写下三件做得好的事，天平就回来了。' }
    ]
  },
  { id: 'hope', tone: '', label: { ko: '기대', en: 'hope', ja: '期待', zh: '期待' },
    words: {
      ko: ['기대', '설레', '기다려', '좋은 일', '행복', '희망', '꿈', '목표', '도전', '시작하고', '해보고'],
      en: ['hope', 'looking forward', 'excited', 'good news', 'happy', 'dream', 'goal', 'challenge', 'start'],
      ja: ['期待', '楽しみ', 'わくわく', '幸せ', '夢', '目標', '挑戦', '始め'],
      zh: ['期待', '盼望', '开心', '幸福', '梦想', '目标', '挑战', '开始']
    },
    r: [
      { ko: '기대하는 마음이 있으면 이미 반은 시작한 거예요. 오늘 그 기대를 한 줄로 적어 두면 더 선명해져요.', en: 'If you are looking forward to something, you have already half begun. Write that hope in one line today and it grows sharper.', ja: '期待する気持ちがあれば、もう半分は始まっています。今日その期待を一行に書くと、もっと鮮やかになります。', zh: '有期待，就已经开始一半了。今天把这份期待写一行，它会清晰起来。' },
      { ko: '큰 목표보다 이번 주에 할 수 있는 작은 하나를 정해 보세요.', en: 'Rather than the big goal, choose one small thing you can do this week.', ja: '大きな目標より、今週できる小さな一つを決めましょう。', zh: '比起大目标，先定下这周能做的一件小事。' }
    ]
  },
  { id: 'thanks', tone: '', label: { ko: '고마움', en: 'gratitude', ja: 'ありがとう', zh: '感谢' },
    words: {
      ko: ['고마', '감사', '다행', '덕분', '도움을 받', '따뜻했', '좋았', '웃었'],
      en: ['grateful', 'thankful', 'thanks', 'lucky', 'helped me', 'warm', 'good day', 'laughed'],
      ja: ['ありがと', '感謝', '助け', '温か', 'よかった', '笑った'],
      zh: ['感谢', '谢谢', '幸好', '帮忙', '温暖', '开心', '笑了']
    },
    r: [
      { ko: '고마운 마음을 알아차린 날은 마음의 여유가 생긴 날이에요. 그 마음을 한 사람에게 전해도 좋아요.', en: 'Noticing gratitude means your heart had room today. Passing it to one person is a good next step.', ja: 'ありがとうに気づいた日は、心に余白ができた日です。その気持ちを一人に伝えてもいいですね。', zh: '察觉感谢的日子，是心里有余地的日子。把这份心意传给一个人也不错。' },
      { ko: '오늘의 고마움을 한 줄 적어 두면, 힘든 날 꺼내 볼 수 있어요.', en: 'Write today’s gratitude in one line; you can take it out on a hard day.', ja: '今日のありがとうを一行書いておけば、つらい日に取り出せます。', zh: '把今天的感谢写一行，难熬的日子可以拿出来看。' }
    ]
  },
  { id: 'busy', tone: '', label: { ko: '바쁨', en: 'busyness', ja: '忙しさ', zh: '忙' },
    words: {
      ko: ['바빠', '바쁘', '정신없', '시간이 없', '쫓기', '할 일이 많', '밀렸', '숨가'],
      en: ['busy', 'no time', 'rushed', 'overloaded', 'behind on', 'swamped', 'hectic'],
      ja: ['忙し', '時間がな', '追われ', 'やることが多', '余裕がな'],
      zh: ['忙', '没时间', '赶', '事情太多', '来不及']
    },
    r: [
      { ko: '바쁜 날일수록 다 챙기려 하지 마세요. 오늘 꼭 해야 할 하나만 정하면 나머지는 내일도 괜찮아요.', en: 'On busy days, do not try to hold everything. Choose the one that must happen today; the rest can wait for tomorrow.', ja: '忙しい日ほど、全部を抱えなくていいです。今日どうしても必要な一つを決めれば、残りは明日で大丈夫。', zh: '越忙，越不必全都抓住。定下一件今天非做不可的，其余明天也行。' },
      { ko: '숨을 한 번 깊게 쉬고, 지금 하는 일 하나에만 10분을 써 보세요.', en: 'Take one deep breath and give the thing in front of you ten undivided minutes.', ja: '深呼吸を一回して、目の前の一つに十分だけ集中してみましょう。', zh: '深吸一口气，给眼前这一件事十分钟。' }
    ]
  },
  { id: 'study', tone: '', label: { ko: '배움', en: 'learning', ja: '学び', zh: '学习' },
    words: {
      ko: ['공부', '배우', '수업', '강의', '자격증', '시험', '책을', '독서', '연습', '숙제', '과제'],
      en: ['study', 'studying', 'class', 'course', 'certificate', 'exam', 'reading', 'book', 'practice', 'homework'],
      ja: ['勉強', '習い', '授業', '講義', '資格', '試験', '本を', '練習', '課題'],
      zh: ['学习', '上课', '课程', '证书', '考试', '读书', '练习', '作业']
    },
    r: [
      { ko: '배움은 속도보다 계속이 남아요. 오늘 10분도 내일의 나를 위한 투자예요.', en: 'In learning, keeping going outlasts speed. Ten minutes today is an investment in tomorrow’s you.', ja: '学びは速さより続けることが残ります。今日の十分も明日の自分への投資です。', zh: '学习里，坚持比速度留得久。今天的十分钟，也是给明天的自己。' },
      { ko: '오늘 배운 것 중 하나만 내 말로 한 문장 적어 보세요. 그게 진짜 내 것이 돼요.', en: 'Write one thing you learned today in your own words, in one sentence. That is how it becomes yours.', ja: '今日学んだことを一つだけ、自分の言葉で一文に。それが本当に自分のものになります。', zh: '把今天学到的一点，用自己的话写一句，它才真正属于你。' }
    ]
  },
  { id: 'turning', tone: '', label: { ko: '전환', en: 'change', ja: '転機', zh: '转折' },
    words: {
      ko: ['그만두', '그만둘', '퇴사', '이사', '시작할', '새로', '바꾸', '결정', '선택', '고민 중', '망설'],
      en: ['quit', 'leave', 'move', 'start over', 'new', 'change', 'decide', 'decision', 'choice', 'hesitate'],
      ja: ['辞め', '引っ越', '始め', '新しい', '変え', '決め', '選択', '迷'],
      zh: ['辞职', '搬家', '开始', '新的', '改变', '决定', '选择', '犹豫']
    },
    r: [
      { ko: '큰 결정 앞에서 망설이는 건 신중함이에요. 다만 고민이 길어지면 결정을 미루는 것도 하나의 결정이 돼요.', en: 'Hesitating before a big decision is care. But when it drags on, postponing becomes a decision too.', ja: '大きな決断の前の迷いは慎重さです。ただ長引くと、先延ばしも一つの決断になります。', zh: '大事前的犹豫是慎重。只是拖久了，推迟本身也成了一种决定。' },
      { ko: '바꾸고 싶은 것과 지키고 싶은 것을 종이에 나눠 적어 보세요. 답이 보이기 시작해요.', en: 'Write what you want to change and what you want to keep, on separate sides. The answer starts to show.', ja: '変えたいものと守りたいものを紙に分けて書きましょう。答えが見え始めます。', zh: '把想改变的和想守住的，分两边写下来，答案会开始显出来。' }
    ]
  }
];
/* 매일 한 줄 질문 — 01 습관·반복 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'hb1', th: 'habit',
  q: { ko: '오늘 아침 알람이 울렸을 때, 나는 어땠나요?', en: 'When the alarm went off this morning, how did you answer it?', ja: '今朝アラームが鳴ったとき、わたしはどうしていましたか？', zh: '今天早上闹钟响时，你是怎么面对的？' },
  o: [
    { m: 'leap', l: { ko: '바로 일어났어요', en: 'I got up right away', ja: 'すぐ起きた', zh: '立刻就起来了' },
      p: { ko: '몸이 무거워도 먼저 움직이는 사람이에요. 그 시작 덕분에 하루의 앞부분이 늘 조금 더 여유로워요. 오늘도 그 힘으로 작은 일 하나를 일찍 끝내 보세요.', en: 'You move first even when the body is heavy, and that start has always given your mornings a little more room. Use it today to finish one small thing early.', ja: '体が重くても先に動ける人です。その始まりのおかげで、一日の前半はいつも少しゆったりしています。今日もその力で小さなことを一つ早めに終えてみましょう。', zh: '就算身体沉重，你也是先动起来的人。因为这一下起步，一天的前半段总是宽松一点。今天也用这份力气，早点做完一件小事。' } },
    { m: 'rest', l: { ko: '5분만 더 누웠어요', en: 'I lay there five more minutes', ja: 'あと5分だけ横になった', zh: '又多躺了五分钟' },
      p: { ko: '몸이 먼저 쉬고 싶다고 말한 거예요. 그 5분이 하루를 버티게 했다면 잘 고른 거예요. 다만 아침이 늘 허둥대진다면 잠드는 시간을 10분만 앞당겨 보세요.', en: 'Your body asked to rest first. If those five minutes carried you through the day, that was a good choice. If mornings always feel rushed, try going to bed ten minutes earlier.', ja: '体が先に休みたいと言ったのです。その5分が一日を支えたのなら、いい選択でした。ただ朝がいつも慌ただしいなら、寝る時間を10分だけ早めてみましょう。', zh: '是身体先说想休息。那五分钟若撑住了一整天，就是选对了。只是如果早晨总是慌慌张张，试着早十分钟入睡。' } },
    { m: 'hold', l: { ko: '오늘 할 일을 먼저 떠올렸어요', en: 'I ran through today’s list first', ja: '今日のやることを先に思い浮かべた', zh: '先在心里过了一遍今天的待办' },
      p: { ko: '눈을 뜨자마자 할 일을 붙잡는 건 책임감이 강한 사람의 습관이에요. 그 마음이 나를 지켜 왔지만, 아침까지 일이면 하루가 빨리 무거워져요. 일어나서 처음 10분은 아무 계획 없이 보내 보세요.', en: 'Reaching for the to-do list the moment you open your eyes is the habit of someone with a strong sense of duty. It has protected you, but a morning that starts with work makes the day heavy early. Give yourself the first ten minutes without a plan.', ja: '目を開けた瞬間にやることをつかむのは、責任感の強い人の癖です。その心があなたを守ってきましたが、朝まで仕事だと一日が早く重くなります。起きて最初の十分は何も予定せずに過ごしてみましょう。', zh: '睁眼就抓住待办，是责任感很强的人的习惯。这份心一直在护着你，但连早晨都属于工作，一天会很快变沉。起床后的头十分钟，什么都别安排。' } },
    { m: 'watch', l: { ko: '잠깐, 오늘 하루가 두려웠어요', en: 'For a moment, today felt heavy', ja: '少し、今日がこわかった', zh: '有一瞬间，有点怕今天' },
      p: { ko: '아침에 드는 두려움은 게으름이 아니라, 오늘을 잘 보내고 싶은 마음이에요. 그 마음은 조용히 인정해 주면 금방 작아져요. 오늘은 큰 계획 대신 첫 한 가지에만 이름을 붙여 보세요.', en: 'That morning fear is not laziness; it is wanting to spend the day well. Named quietly, it shrinks fast. Today, instead of a big plan, give one first thing a name.', ja: '朝のこわさは怠けではなく、今日をよく過ごしたい気持ちです。静かに認めてあげれば、すぐ小さくなります。今日は大きな計画の代わりに、最初の一つだけに名前をつけましょう。', zh: '早上的怕，不是懒，是想把今天过好的心。安静地承认它，它很快就会变小。今天不列大计划，只给第一件事起个名字。' } }
  ]
},
{
  id: 'hb2', th: 'habit',
  q: { ko: '요즘 자꾸 미루는 일은 무엇인가요?', en: 'What have you been putting off lately?', ja: '最近、つい先延ばしにしていることは？', zh: '最近总在拖的，是什么事？' },
  o: [
    { m: 'tell', l: { ko: '답장·연락이에요', en: 'Replying to messages', ja: '返事・連絡', zh: '回消息、联系人' },
      p: { ko: '답장을 미루는 건 마음이 없어서가 아니라, 제대로 쓰고 싶어서예요. 오늘은 완벽한 문장 말고 세 줄만 보내 보세요. 관계는 길게 쓰는 것보다 빨리 닿는 쪽을 좋아해요.', en: 'You delay replies not because you do not care, but because you want to say it right. Today, skip the perfect sentence and send three lines. Relationships like a quick answer more than a long one.', ja: '返事が遅れるのは気持ちがないからではなく、きちんと伝えたいからです。今日は完璧な文ではなく、三行だけ送ってみましょう。関係は長い文より、早く届くほうが喜びます。', zh: '回得慢，不是不在意，是太想说得妥当。今天别写完美句子，先发三行。关系更喜欢的是一句早到的回应，而不是长篇。' } },
    { m: 'care', l: { ko: '집안일·정리예요', en: 'Housework and tidying', ja: '家事・片づけ', zh: '家务、整理' },
      p: { ko: '정리를 미루는 마음 뒤에는 “제대로 해야 한다”는 부담이 있어요. 오늘은 한 서랍, 한 의자만 치워 보세요. 나머지는 내일의 내가 이어받아도 괜찮아요.', en: 'Behind the tidying you put off is the pressure to do it properly. Today, clear one drawer or one chair. Tomorrow’s you can take the rest.', ja: '片づけを先延ばしにする裏には「ちゃんとやらねば」という負担があります。今日は引き出し一つ、椅子一脚だけ。残りは明日の自分が引き継いでも大丈夫です。', zh: '拖着不整理，背后是“要做就得做好”的压力。今天只清一个抽屉、一把椅子。剩下的交给明天的你也行。' } },
    { m: 'leap', l: { ko: '운동·공부 시작이에요', en: 'Starting exercise or study', ja: '運動・勉強の始め', zh: '开始运动或学习' },
      p: { ko: '시작을 미루는 사람은 대개 시작을 아주 크게 그려요. 오늘은 옷만 갈아입고 10분만 해 보세요. 시작은 작을수록 오래갑니다.', en: 'People who delay starting usually picture the start very large. Today, just change clothes and do ten minutes. The smaller the start, the longer it lasts.', ja: '始めるのを先延ばしにする人は、だいたい始まりを大きく描きすぎています。今日は服を着替えて10分だけ。始まりは小さいほど長続きします。', zh: '总是推迟开始的人，往往把“开始”想得太大。今天只换上衣服，做十分钟。开始越小，越能长久。' } },
    { m: 'rest', l: { ko: '쉬는 일이에요', en: 'Actually resting', ja: 'ちゃんと休むこと', zh: '好好休息' },
      p: { ko: '쉬는 것까지 미루고 있었다면, 몸이 이미 오래 신호를 보낸 거예요. 오늘은 아무것도 안 하는 30분을 일정에 적어 두세요. 그것도 꼭 해야 할 일이에요.', en: 'If even rest has been postponed, your body has been signalling for a while. Put thirty minutes of doing nothing on today’s schedule. That counts as a task too.', ja: '休むことまで先延ばしにしていたなら、体はずっと前から合図を送っています。今日は何もしない30分を予定に書き込みましょう。それも大事なやることです。', zh: '连休息都拖着，说明身体已经发出信号很久了。今天把“什么都不做”的三十分钟写进日程，那也是该做的事。' } }
  ]
},
{
  id: 'hb3', th: 'habit',
  q: { ko: '잠깐 비는 시간에 나도 모르게 하는 일은?', en: 'In a spare moment, what do your hands reach for?', ja: 'ふとした空き時間、思わずしてしまうことは？', zh: '空下来的片刻，你会不自觉去做什么？' },
  o: [
    { m: 'rest', l: { ko: '휴대폰을 들어요', en: 'I pick up my phone', ja: 'スマホを手に取る', zh: '拿起手机' },
      p: { ko: '쉬는 시간에 휴대폰을 드는 건 머리를 쉬게 하려는 나름의 방법이에요. 다만 그 5분이 30분이 되면 쉬었는데도 더 지치게 돼요. 오늘 한 번은 창밖을 1분만 바라봐 주세요.', en: 'Reaching for the phone in a gap is your way of letting the mind rest. But when five minutes become thirty, you end up more tired than rested. Once today, look out the window for a minute instead.', ja: '空き時間にスマホを取るのは、頭を休めようとする自分なりの方法です。ただその5分が30分になると、休んだのに余計に疲れます。今日一度だけ、窓の外を1分眺めてみましょう。', zh: '空下来就拿手机，是你让脑子歇一歇的办法。可五分钟变成三十分钟，休息反而更累。今天试一次，看窗外一分钟。' } },
    { m: 'care', l: { ko: '뭔가를 정리해요', en: 'I tidy something', ja: '何かを片づける', zh: '顺手收拾点什么' },
      p: { ko: '빈 시간에 손이 정리로 가는 사람은 공간의 기운에 민감해요. 그 감각 덕분에 주변이 늘 편안해요. 다만 쉬어야 할 때까지 정리한다면, 오늘은 한 곳만 하고 앉아 보세요.', en: 'If your hands go to tidying in spare moments, you are sensitive to the feel of a space — that is why places around you stay comfortable. If you tidy even when you should rest, stop after one spot today and sit down.', ja: '空き時間に手が片づけに向く人は、空間の気配に敏感です。その感覚のおかげで周りはいつも心地よい。休むべきときにまで片づけるなら、今日は一か所だけにして座りましょう。', zh: '空下来手就往收拾上去，说明你对空间的氛围很敏感，身边也因此总是舒服。如果连该休息时也在收拾，今天做一处就坐下来。' } },
    { m: 'watch', l: { ko: '다음 일을 미리 준비해요', en: 'I get ahead on the next task', ja: '次のことを先に用意する', zh: '提前准备下一件事' },
      p: { ko: '빈틈을 준비로 채우는 습관은 오히려 큰 실수를 막아 왔어요. 다만 머리가 쉬는 시간이 없으면 판단이 무뎌져요. 오늘은 준비 대신 5분 멍때리기를 한 번 넣어 보세요.', en: 'Filling gaps with preparation has saved you from big mistakes. But without idle time, judgement dulls. Today, trade one preparation break for five minutes of staring into space.', ja: 'すき間を準備で埋める癖は、むしろ大きな失敗を防いできました。ただ頭が休む時間がないと判断が鈍ります。今日は準備の代わりに、5分のぼんやりを一度入れてみましょう。', zh: '把空隙都用来准备，反而替你挡过大错。但脑子没有空白，判断会变钝。今天把一次准备换成五分钟发呆。' } },
    { m: 'tell', l: { ko: '누군가에게 연락해요', en: 'I message someone', ja: '誰かに連絡する', zh: '给谁发个消息' },
      p: { ko: '빈 시간이 생기면 사람이 먼저 떠오르는 건 관계가 내 에너지원이라는 뜻이에요. 그 마음은 좋은 자산이에요. 다만 나를 채우는 시간도 똑같이 필요해요. 오늘은 나에게 먼저 안부를 물어봐 주세요.', en: 'When a gap opens and a person comes to mind first, people are your energy source — a real asset. Time that fills you up matters just as much. Ask yourself first how you are today.', ja: '空き時間に人が先に浮かぶのは、関係がエネルギーの源だからです。それはいい財産です。ただ自分を満たす時間も同じだけ必要です。今日は自分に先に「元気？」と聞いてみましょう。', zh: '一有空就想起某个人，说明关系是你的能量来源，这是很好的资产。但填满自己的时间同样重要。今天先问问自己过得怎么样。' } }
  ]
},
{
  id: 'hb4', th: 'habit',
  q: { ko: '잠들기 전, 가장 오래 남는 생각은?', en: 'Before sleep, which thought stays longest?', ja: '眠る前、いちばん長く残る考えは？', zh: '睡前，哪一个念头留得最久？' },
  o: [
    { m: 'hold', l: { ko: '오늘 못한 일이에요', en: 'What I did not finish today', ja: '今日できなかったこと', zh: '今天没做完的事' },
      p: { ko: '밤에 못한 일이 떠오르는 건 성실함의 뒷면이에요. 오늘의 나는 이미 할 만큼 했어요. 자기 전에 “내일 할 일”로 한 줄 옮겨 적고 덮어 두면 마음이 놓여요.', en: 'Unfinished things surfacing at night is the other side of being conscientious. Today’s you has already done enough. Move it to one line under “tomorrow” and close the notebook; the mind settles.', ja: '夜にできなかったことが浮かぶのは、誠実さの裏側です。今日の自分はもう十分やりました。寝る前に「明日やること」として一行書き移して閉じれば、心が落ち着きます。', zh: '夜里冒出没做完的事，是认真的另一面。今天的你已经做得够多了。睡前把它写成“明天做”的一行，然后合上，心就放下了。' } },
    { m: 'watch', l: { ko: '내일 할 일이에요', en: 'What tomorrow holds', ja: '明日やること', zh: '明天要做的事' },
      p: { ko: '내일을 미리 그리는 사람은 준비가 빠른 대신 밤까지 일을 끌고 가요. 오늘 밤은 내일을 세 줄까지만 적고 멈춰 보세요. 나머지는 내일의 내가 더 잘 정해요.', en: 'You plan ahead quickly, but you also carry work into the night. Tonight, write tomorrow in three lines at most and stop. Tomorrow’s you will decide the rest better.', ja: '明日を先に描く人は準備が早い代わりに、夜まで仕事を持ち込みます。今夜は明日を三行まで書いてやめましょう。残りは明日の自分がいちばんよく決めます。', zh: '提前勾勒明天的你，准备得快，也把工作带到深夜。今晚把明天写三行就停，剩下的明天的你会定得更好。' } },
    { m: 'tell', l: { ko: '오늘 나눈 말들이에요', en: 'Things said today', ja: '今日交わした言葉', zh: '今天说过的话' },
      p: { ko: '사람과의 말이 오래 남는 건 그만큼 관계를 소중히 여긴다는 뜻이에요. 다만 밤에 되감는 대화는 대개 실제보다 심해져요. 오늘 잘한 말 하나만 골라 기억하고 나머지는 흘려보내 주세요.', en: 'Words with people linger because relationships matter that much to you. But conversations replayed at night usually feel harsher than they were. Keep one thing you said well and let the rest flow past.', ja: '人との言葉が長く残るのは、それだけ関係を大切にしているからです。ただ夜に巻き戻す会話は、たいてい実際より重くなります。今日うまく言えた一つだけ覚えて、残りは流しましょう。', zh: '与人说过的话久久不散，说明你把关系看得很重。但深夜里回放的对话，通常比实际更重。今天只记住一句说得好的，其余放走。' } },
    { m: 'rest', l: { ko: '아무 생각 없이 보고 있었어요', en: 'I was scrolling with a blank mind', ja: '何も考えずに見ていた', zh: '什么都没想地刷着' },
      p: { ko: '아무 생각 없이 보는 시간도 필요해요. 다만 그 시간이 잠을 밀어내면 다음 날의 기운이 먼저 떨어져요. 오늘은 화면을 내려놓고 1분만 천장을 봐 주세요.', en: 'Time without thought is necessary. But when it pushes sleep away, tomorrow’s energy drops first. Tonight, put the screen down and look at the ceiling for a minute.', ja: '何も考えない時間も必要です。ただそれが睡眠を押しのけると、翌日の気力から先に落ちます。今夜は画面を置いて、1分だけ天井を見てみましょう。', zh: '什么都不想地刷一会儿也必要。可它若挤走睡眠，最先掉的是明天的精气神。今晚放下屏幕，看一分钟天花板。' } }
  ]
},
{
  id: 'hb5', th: 'habit',
  q: { ko: '약속 시간, 나는 보통 어느 쪽인가요?', en: 'For appointments, which one are you?', ja: '待ち合わせの時間、わたしはどちら？', zh: '约好时间，你通常是哪一种？' },
  o: [
    { m: 'watch', l: { ko: '10분 전에 도착해요', en: 'I arrive ten minutes early', ja: '10分前に着く', zh: '提前十分钟到' },
      p: { ko: '일찍 도착하는 사람은 상대의 시간을 아끼는 마음이 커요. 그 배려는 분명 좋은 힘이에요. 다만 기다리는 동안의 초조함까지 가져갈 필요는 없어요. 오늘은 도착해서 숨 한 번 고르고 들어가 보세요.', en: 'Arriving early comes from valuing the other person’s time — a genuinely good strength. You do not have to carry the nervous waiting, though. Arrive, take one breath, then go in.', ja: '早く着く人は、相手の時間を大切にする気持ちが大きいです。その気づかいは確かな力。ただ待つ間の焦りまで抱えなくていいです。着いたらひと呼吸してから入りましょう。', zh: '提早到，是因为珍惜对方的时间，这是很好的力量。不过等待时的紧张不必一起背着。到了先呼一口气再进去。' } },
    { m: 'leap', l: { ko: '딱 맞춰 도착해요', en: 'I arrive right on time', ja: 'ちょうどに着く', zh: '刚好准时到' },
      p: { ko: '시간을 정확히 맞추는 사람은 약속을 가볍게 여기지 않는다는 뜻이에요. 계산이 빠르고 판단이 단단해요. 가끔은 5분 일찍 도착해서 마음을 가다듬는 여유도 나에게 선물해 보세요.', en: 'Hitting the time exactly means you do not take commitments lightly; your timing and judgement are sharp. Now and then, gift yourself five early minutes to settle your mind.', ja: '時間をきっちり合わせる人は、約束を軽く見ていません。計算が早く、判断も確かです。ときには5分早く着いて、心を整える余裕を自分に贈りましょう。', zh: '分秒不差，说明你不把约定当小事，算得快、判断也稳。偶尔早到五分钟，把整理心情的余裕送给自己。' } },
    { m: 'hold', l: { ko: '늦을까 봐 뛰어가요', en: 'I hurry so I will not be late', ja: '遅れまいと走る', zh: '怕迟到一路小跑' },
      p: { ko: '뛰어가는 마음에는 상대를 실망시키고 싶지 않다는 정성이 담겨 있어요. 그 마음이 관계를 오래 지켜 왔어요. 오늘은 10분 일찍 나서서 걷는 시간을 가져 보세요.', en: 'Rushing carries the care of not wanting to disappoint. That care has kept relationships long. Today, leave ten minutes early and give yourself a walk instead.', ja: '走る心には、相手をがっかりさせたくない真心があります。その心が関係を長く守ってきました。今日は10分早く出て、歩く時間を持ちましょう。', zh: '一路小跑，藏着不想让对方失望的用心。这份心让关系长久。今天早十分钟出门，把一段路走得从容些。' } },
    { m: 'tell', l: { ko: '늦으면 바로 미안하다고 말해요', en: 'If I am late, I say sorry right away', ja: '遅れたらすぐ謝る', zh: '迟到就马上说抱歉' },
      p: { ko: '늦었을 때 바로 사과하는 사람은 관계의 회복이 빨라요. 솔직함이 오해를 키우지 않게 막아 줘요. 다만 사과만 반복되면 마음이 작아지니, 다음엔 시간을 조금 넉넉히 잡아 보세요.', en: 'Apologising right away makes you quick to repair a relationship; honesty keeps misunderstandings from growing. But repeated apologies shrink you, so next time leave a little more room in the schedule.', ja: '遅れたときすぐ謝れる人は、関係の修復が早いです。正直さが誤解を大きくさせません。ただ謝ってばかりだと心が小さくなるので、次は時間に少し余裕を持たせましょう。', zh: '迟到就道歉的人，关系修复得快，坦率也让误会不容易长大。但总在道歉会让人变小，下次把时间留宽一点。' } }
  ]
},
{
  id: 'hb6', th: 'habit',
  q: { ko: '3일을 못 넘긴 습관이 있다면, 이유는요?', en: 'If a habit never made it past three days, why?', ja: '3日続かなかった習慣があるなら、理由は？', zh: '有个习惯没撑过三天，原因是什么？' },
  o: [
    { m: 'leap', l: { ko: '재미가 없어서요', en: 'It stopped being fun', ja: '面白くなかった', zh: '觉得没意思' },
      p: { ko: '재미를 중요하게 여기는 사람은 오래 가는 것보다 잘 맞는 것을 빨리 찾아요. 그 감각은 낭비가 아니에요. 이번엔 재미를 붙일 수 있는 방식으로, 아주 작게 다시 시작해 보세요.', en: 'Valuing fun means you find the right fit quickly rather than forcing longevity. That instinct is not waste. Start again, very small, in a way that keeps it interesting.', ja: '楽しさを大事にする人は、長く続けるより合うものを早く見つけます。その感覚は無駄ではありません。今回は楽しめる形で、ごく小さく始め直しましょう。', zh: '看重乐趣的人，会更快找到合适的，而不是硬撑长久。这份直觉不是浪费。这次换个有趣的方式，小小地重新开始。' } },
    { m: 'hold', l: { ko: '완벽하게 못 해서요', en: 'I could not do it perfectly', ja: '完璧にできなかった', zh: '做不到完美' },
      p: { ko: '완벽하지 않으면 접는 건 기준이 높아서예요. 그 기준이 실력을 키웠지만, 습관 앞에서는 조금 불리해요. 이번엔 “70%만 해도 성공”으로 규칙을 바꿔 보세요.', en: 'Quitting when it is not perfect comes from high standards; those standards built your skill but work against habits. This time, change the rule to “70% still counts as success.”', ja: '完璧でないとやめるのは基準が高いからです。その基準が実力を作りましたが、習慣の前では少し不利。今回は「70%でも成功」にルールを変えてみましょう。', zh: '不完美就放下，是因为标准高。那个标准养出了你的实力，但在习惯面前有点吃亏。这次把规则改成“做到七成也算成功”。' } },
    { m: 'rest', l: { ko: '시간이 없어서요', en: 'There was no time', ja: '時間がなかった', zh: '没时间' },
      p: { ko: '시간이 없다는 말은 대개 우선순위에서 밀렸다는 뜻이에요. 나쁜 게 아니라, 지금 내 하루가 꽉 차 있다는 신호예요. 이번엔 3분짜리로 줄여서 하루 중 이미 하는 일 옆에 붙여 보세요.', en: '“No time” usually means it slipped down the list — not a flaw, but a sign your day is full. Shrink it to three minutes and attach it to something you already do.', ja: '時間がないというのは、たいてい優先順位で後ろに回ったという意味です。悪いことではなく、今の一日が詰まっている合図。今回は3分にして、すでにやっていることの隣にくっつけましょう。', zh: '“没时间”多半是排到了后面，不是缺点，是日子太满的信号。这次缩成三分钟，挂在你已经在做的事情旁边。' } },
    { m: 'watch', l: { ko: '혼자라서요', en: 'I was doing it alone', ja: 'ひとりだった', zh: '一个人' },
      p: { ko: '혼자서는 잘 안 되는 사람은 함께할 때 가장 강해요. 그건 의지가 약한 게 아니라 방식이 사람 쪽인 거예요. 이번엔 같이 할 사람 한 명에게 오늘 바로 말을 걸어 보세요.', en: 'People who struggle alone are strongest together — that is not weak will, it is a people-shaped method. This time, ask one person to join you today.', ja: 'ひとりでは続かない人は、一緒ならいちばん強い。意志が弱いのではなく、やり方が人向きなだけです。今回は一緒にやる人ひとりに、今日すぐ声をかけてみましょう。', zh: '一个人做不下去的人，一起做时最强。不是意志弱，是方式偏人。这次今天就跟一个人开口，一起做。' } }
  ]
},
{
  id: 'hb7', th: 'habit',
  q: { ko: '물건을 살 때, 나는 어느 쪽인가요?', en: 'When you buy something, which are you?', ja: '物を買うとき、わたしはどちら？', zh: '买东西时，你是哪一种？' },
  o: [
    { m: 'leap', l: { ko: '마음에 들면 바로 사요', en: 'If I like it, I buy it', ja: '気に入ったらすぐ買う', zh: '喜欢就买' },
      p: { ko: '결정이 빠른 사람은 기회를 놓치지 않아요. 그 결단력이 살림에도 힘이 돼요. 다만 오늘 산 것 중 하나는 하루 뒤에 다시 봐 주세요. 후회를 줄이는 건 결단력이 아니라 한 번의 확인이에요.', en: 'Quick deciders rarely miss a chance, and that decisiveness serves your household too. Still, look again tomorrow at one thing you bought today — a single check, not willpower, cuts regret.', ja: '決断の早い人はチャンスを逃しません。その決断力は暮らしの力にもなります。ただ今日買ったものの一つは、明日もう一度見てみましょう。後悔を減らすのは決断力ではなく、一度の確認です。', zh: '决定得快的人不容易错过机会，这份果断也让日子更有力。不过今天买的东西里挑一件，明天再看一眼。减少后悔靠的不是果断，是一次确认。' } },
    { m: 'watch', l: { ko: '후기를 다 읽어 봐요', en: 'I read every review', ja: 'レビューを全部読む', zh: '把评价都读一遍' },
      p: { ko: '후기를 꼼꼼히 보는 사람은 돈을 함부로 쓰지 않는 신중함이 있어요. 그 신중함이 큰 손해를 막아 왔어요. 다만 비교가 길어지면 사고 싶은 마음이 지쳐요. 오늘은 세 개만 보고 정해 보세요.', en: 'Reading reviews closely shows care with money; that prudence has prevented real losses. But long comparisons tire out the wanting itself. Today, look at three and decide.', ja: 'レビューを丁寧に見る人は、お金を粗末にしない慎重さがあります。その慎重さが大きな損を防いできました。ただ比較が長引くと、買いたい気持ちが疲れます。今日は三つ見て決めましょう。', zh: '认真看评价，是对钱不舍得乱花的谨慎，这份谨慎替你挡过真正的损失。但比得太久，想买的心会累。今天看三个就定。' } },
    { m: 'hold', l: { ko: '오래 고민하고 사요', en: 'I think about it for a long time', ja: '長く考えてから買う', zh: '想很久才买' },
      p: { ko: '오래 고민하는 건 아껴 쓰는 마음이 크기 때문이에요. 그 마음이 지금의 나를 편안하게 만들었어요. 다만 고민이 길어지면 값이 아니라 시간을 쓰는 거예요. 기한을 하루로 정해 보세요.', en: 'Long deliberation comes from wanting to spend carefully, and that has made your life steadier. But when it stretches, you pay in time rather than money. Give yourself a one-day deadline.', ja: '長く悩むのは、大切に使いたい気持ちが大きいからです。その心が今の暮らしを楽にしてきました。ただ長引くと、お金ではなく時間を使っています。期限を一日に決めてみましょう。', zh: '想很久，是因为舍不得乱花，这份心让你的日子稳当。但拖长了，付出去的不是钱而是时间。给自己定一天的期限。' } },
    { m: 'tell', l: { ko: '누군가에게 물어봐요', en: 'I ask someone', ja: '誰かに聞く', zh: '问问别人' },
      p: { ko: '살 때 사람에게 묻는 건 혼자 결정하는 부담을 나누는 방법이에요. 좋은 조언을 얻는 사람이에요. 다만 마지막 결정은 내 생활을 아는 내가 가장 잘해요. 오늘은 내 기준 한 가지를 먼저 적어 보세요.', en: 'Asking someone shares the weight of deciding alone, and you do get good advice. But the last word belongs to the one who knows your life. Write your own one criterion first today.', ja: '買うときに人に聞くのは、ひとりで決める負担を分ける方法です。いい助言を得られる人です。ただ最後の決定は、自分の暮らしを知る自分がいちばん。今日は自分の基準を一つ先に書いてみましょう。', zh: '买东西问人，是把独自决定的重量分出去，你也确实能得到好建议。但最后该由最懂自己生活的人来定。今天先写下你自己的一个标准。' } }
  ]
},
{
  id: 'hb8', th: 'habit',
  q: { ko: '하루를 마칠 때, 나는 무엇을 하나요?', en: 'When the day ends, what do you do?', ja: '一日を終えるとき、わたしは何をする？', zh: '一天结束时，你会做什么？' },
  o: [
    { m: 'hold', l: { ko: '잘한 일을 세어 봐요', en: 'I count what went well', ja: 'できたことを数える', zh: '数一数做得好的事' },
      p: { ko: '하루 끝에 잘한 일을 찾는 건 오래 쌓아 온 좋은 습관이에요. 그 습관이 힘든 날의 나를 일으켜요. 오늘은 그중 하나를 소리 내어 읽어 보세요. 더 오래 남아요.', en: 'Ending the day by finding what went well is a habit built over years, and it lifts you on hard days. Read one of them aloud tonight; it stays longer.', ja: '一日の終わりにできたことを探すのは、長く積み重ねてきた良い習慣です。その習慣がつらい日の自分を起こします。今夜はその一つを声に出して読んでみましょう。もっと長く残ります。', zh: '在一天末尾找做得好的事，是你积累很久的好习惯，它会在难熬的日子把你扶起来。今晚挑一件念出声来，会留得更久。' } },
    { m: 'watch', l: { ko: '못한 일을 떠올려요', en: 'I replay what I did not do', ja: 'できなかったことを思い返す', zh: '回想没做到的事' },
      p: { ko: '못한 일을 먼저 보는 눈은 성장을 만드는 눈이에요. 다만 그 눈이 나만 향하면 하루가 벌처럼 남아요. 오늘은 못한 일 옆에 잘한 일도 꼭 하나 붙여서 덮어 주세요.', en: 'Seeing what was missed is the eye that grows people — but turned only on yourself, it leaves the day feeling like a punishment. Tonight, put one thing you did well beside each miss before you close it.', ja: 'できなかったことを先に見る目は、成長を生む目です。ただその目が自分だけに向くと、一日が罰のように残ります。今夜はできなかったことの隣に、できたことも必ず一つ添えて閉じましょう。', zh: '先看见没做到的，是会让人成长的眼睛。可这只眼睛只对着自己，一天就像惩罚一样留下。今晚在每件没做到旁边，补上一件做好的。' } },
    { m: 'leap', l: { ko: '내일 계획을 적어요', en: 'I write tomorrow’s plan', ja: '明日の計画を書く', zh: '写下明天的计划' },
      p: { ko: '내일을 적는 사람은 오늘의 피로를 에너지로 바꿔요. 그 습관이 하루를 두 번 살게 해요. 다만 계획이 길면 잠이 밀려요. 오늘은 세 줄까지만 적어 보세요.', en: 'Writing tomorrow turns today’s fatigue into energy, letting you live the day twice. Long plans push sleep away, though. Keep it to three lines tonight.', ja: '明日を書く人は、今日の疲れをエネルギーに変えます。その習慣が一日を二度生かします。ただ計画が長いと眠りが押されます。今夜は三行だけにしましょう。', zh: '写下明天的人，会把今天的疲惫变成能量，让一天活两次。可计划太长会挤走睡眠。今晚只写三行。' } },
    { m: 'rest', l: { ko: '그냥 눕습니다', en: 'I just lie down', ja: 'そのまま横になる', zh: '直接躺下' },
      p: { ko: '그냥 눕는 것도 하루를 닫는 방식이에요. 몸이 원하는 걸 먼저 들어주는 사람이에요. 다만 눕기 전에 1분만 오늘의 나에게 “수고했어”라고 말해 주세요. 그 한마디가 내일의 기운을 바꿔요.', en: 'Just lying down is also a way to close the day — you listen to your body first. Before you do, tell today’s you “you did well” for one minute. That line changes tomorrow’s energy.', ja: 'そのまま横になるのも一日の閉じ方です。体の声を先に聞く人ですね。ただ横になる前に1分だけ、今日の自分に「お疲れさま」と伝えてください。その一言が明日の気力を変えます。', zh: '直接躺下也是一种收尾方式，你先听身体的。只是躺下前，用一分钟对今天的自己说一句“辛苦了”。这一句会换掉明天的精气神。' } }
  ]
}
);
/* 매일 한 줄 질문 — 02 관계·경계 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'rl1', th: 'relation',
  q: { ko: '누군가 나에게 부탁을 해 왔을 때, 나는요?', en: 'When someone asks a favour of you, what happens?', ja: '誰かにお願いされたとき、わたしは？', zh: '有人来请你帮忙时，你会？' },
  o: [
    { m: 'care', l: { ko: '일단 들어줘요', en: 'I say yes first', ja: 'まず引き受ける', zh: '先答应下来' },
      p: { ko: '부탁을 들어주는 마음이 넓어서 사람들이 나를 찾아요. 그건 분명 좋은 힘이에요. 다만 답하기 전에 세 번 숨을 고르면, 나를 지키는 정중함이 생겨요.', en: 'People come to you because your yes comes easily, and that is a real strength. Three breaths before answering adds a courtesy that protects you too.', ja: '頼まれると受け入れる心が広いから、人が集まってきます。それは確かな力です。ただ答える前に三度呼吸すると、自分を守る丁寧さが生まれます。', zh: '你心宽，容易答应，所以大家愿意找你，这是力量。不过回答前先呼吸三次，会多出一份保护自己的体面。' } },
    { m: 'watch', l: { ko: '가능한지 따져 봐요', en: 'I check whether I can', ja: 'できるか確かめる', zh: '先看能不能做到' },
      p: { ko: '바로 답하지 않고 가능한지 확인하는 건 성실함이에요. 그 습관이 약속을 지키는 사람으로 만들었어요. 확인한 뒤의 답은 조금 늦어도 관계를 상하게 하지 않아요.', en: 'Checking before answering comes from honesty and has made you someone who keeps promises. Even a slightly later answer, once checked, does not harm the relationship.', ja: 'すぐ答えず、できるか確かめるのは誠実さです。その癖が約束を守る人を作りました。確かめたうえでの答えは、少し遅くても関係を傷つけません。', zh: '不马上回答、先确认能不能做，是诚实。这个习惯让你成了守约的人。确认过再答，稍微晚一点也不伤关系。' } },
    { m: 'tell', l: { ko: '정중하게 거절해요', en: 'I decline politely', ja: '丁寧に断る', zh: '礼貌地拒绝' },
      p: { ko: '거절을 할 줄 아는 사람은 관계를 오래 갑니다. 미루지 않고 말해 준 정직함 덕분에 오해가 덜 쌓여요. 오늘도 그 문장을 다정하게 유지해 주세요.', en: 'People who can decline keep relationships longer; honesty said without delay leaves less resentment. Keep that sentence as kind as it is today.', ja: '断れる人は関係が長く続きます。先延ばしにせず伝えた正直さのおかげで、誤解が積もりません。今日もその一文をやさしく保ってください。', zh: '会拒绝的人，关系反而走得久。不拖延地说出来，误会就不容易堆积。今天也把那句话说得温柔些。' } },
    { m: 'rest', l: { ko: '일단 대답을 미뤄요', en: 'I put off answering', ja: 'とりあえず返事を延ばす', zh: '先把答复往后放' },
      p: { ko: '대답을 미루는 건 마음속에서 답을 찾고 있다는 뜻이에요. 다만 미룬 시간이 길어지면 상대는 거절로 읽어요. 오늘은 “내일까지 알려 줄게요”라고 기한만 먼저 보내 보세요.', en: 'Delaying means you are still looking for your answer inside. But the longer it takes, the more the other person reads a no. Today, send just a deadline: “I’ll tell you by tomorrow.”', ja: '返事を延ばすのは、心の中で答えを探している証拠です。ただ長くなると、相手は断りと読みます。今日は「明日までに伝えます」と期限だけ先に送りましょう。', zh: '拖着不回，是心里还在找答案。可拖久了，对方会读成拒绝。今天先把期限发出去：“我明天之前回你。”' } }
  ]
},
{
  id: 'rl2', th: 'relation',
  q: { ko: '서운한 일이 생기면, 나는 어떻게 하나요?', en: 'When something hurts you, what do you do?', ja: '悲しいことがあったとき、わたしはどうする？', zh: '心里委屈的时候，你会怎么做？' },
  o: [
    { m: 'tell', l: { ko: '바로 말해요', en: 'I say it right away', ja: 'すぐ言う', zh: '马上说出来' },
      p: { ko: '서운함을 바로 말하는 사람은 관계를 맑게 유지해요. 쌓아 두지 않아서 오해가 자라지 않아요. 다만 말투가 아니라 마음을 먼저 전하면 훨씬 잘 닿아요.', en: 'Saying it right away keeps things clear; nothing piles up, so misunderstanding cannot grow. Lead with the feeling rather than the tone and it lands far better.', ja: '悲しさをすぐ言える人は、関係を澄んだまま保てます。ため込まないので誤解が育ちません。ただ言い方より先に気持ちを伝えると、ずっと届きます。', zh: '马上说出来的人，关系保持得清亮。不攒着，误会就长不大。只是先说心情、再说话气，会更容易被听见。' } },
    { m: 'hold', l: { ko: '참았다가 나중에 말해요', en: 'I hold it in and say it later', ja: '我慢してあとで言う', zh: '先忍着，之后再说' },
      p: { ko: '참는 건 관계를 아끼는 마음이에요. 다만 오래 참으면 말할 때 감정까지 함께 나와요. 오늘은 참은 이유를 한 줄 적어 두고, 24시간 안에 전해 보세요.', en: 'Holding it in shows you treasure the relationship. But held too long, the feeling comes out with interest. Write down why you held back today and share it within a day.', ja: '我慢するのは関係を大切にする気持ちです。ただ長く我慢すると、言うときに感情まで一緒に出ます。今日は我慢した理由を一行書いて、24時間以内に伝えてみましょう。', zh: '忍着，是珍惜关系。但忍久了，说的时候情绪会一起出来。今天把忍下的理由写一行，二十四小时内说出来。' } },
    { m: 'watch', l: { ko: '혼자 조용히 정리해요', en: 'I sort it out quietly alone', ja: 'ひとり静かに整理する', zh: '一个人静静消化' },
      p: { ko: '혼자 정리할 줄 아는 사람은 감정에 휩쓸리지 않아요. 그 힘이 관계를 지켜 왔어요. 다만 정리가 끝난 뒤에는 꼭 한 번 말해 주세요. 말하지 않은 서운함은 상대에게 닿지 않아요.', en: 'You can sort feelings out without being swept away, and that power has protected relationships. Once it is sorted, though, say it once. A hurt never spoken never reaches the other person.', ja: 'ひとりで整理できる人は、感情に流されません。その力が関係を守ってきました。ただ整理が終わったら、必ず一度は伝えましょう。言わなかった悲しみは相手に届きません。', zh: '能自己消化的人，不会被情绪卷走，这份力量护住过关系。只是消化完，一定要说一次。没说出口的委屈，对方永远收不到。' } },
    { m: 'care', l: { ko: '상대 마음을 먼저 헤아려요', en: 'I consider their side first', ja: '相手の気持ちを先に考える', zh: '先体谅对方' },
      p: { ko: '상대를 먼저 헤아리는 마음은 깊은 배려예요. 그 덕분에 많은 사람이 나를 편하게 느껴요. 다만 내 서운함도 같은 크기로 다뤄 주세요. 오늘은 내 마음을 한 문장으로 적어 보세요.', en: 'Considering them first is deep care, and it is why people feel at ease with you. Give your own hurt the same size, though — write your feeling in one sentence today.', ja: '相手を先に思いやる心は深い気づかいです。そのおかげで多くの人があなたと楽に過ごせます。ただ自分の悲しみも同じ大きさで扱ってください。今日は自分の気持ちを一文に。', zh: '先替对方想，是深的体贴，很多人因此在你身边觉得轻松。可你的委屈也该有同样的分量。今天把自己的心情写成一句。' } }
  ]
},
{
  id: 'rl3', th: 'relation',
  q: { ko: '연락이 뜸한 사람에게 나는 어떻게 하나요?', en: 'With someone who has gone quiet, what do you do?', ja: '連絡が途絶えた人に、わたしはどうする？', zh: '对渐渐没联系的人，你会？' },
  o: [
    { m: 'leap', l: { ko: '먼저 연락해요', en: 'I reach out first', ja: '先に連絡する', zh: '先联系' },
      p: { ko: '먼저 연락하는 사람은 관계의 문을 계속 열어 두는 사람이에요. 그 용기가 끊길 뻔한 인연을 살려요. 오늘 안부 한 줄이면 충분해요. 길게 쓰지 않아도 마음은 다 전해져요.', en: 'Reaching out first keeps the door open, and that courage revives connections that almost slipped away. One line asking how they are is enough; you do not need length to be felt.', ja: '先に連絡する人は、関係の扉を開けたままにする人です。その勇気が、切れかけた縁を生かします。今日は短い安否の一行で十分。長くなくても気持ちは届きます。', zh: '先联系的人，会让关系的门一直开着。这份勇气救回了不少快断的缘。今天一句问候就够，不用长也能传到。' } },
    { m: 'hold', l: { ko: '기다려요', en: 'I wait', ja: '待つ', zh: '等一等' },
      p: { ko: '기다리는 마음에는 상대의 사정을 존중하는 여유가 있어요. 그 여유가 관계를 편하게 해요. 다만 기다림이 서운함으로 바뀌기 전에, 가볍게 한 번 신호를 보내 보세요.', en: 'Waiting carries respect for their circumstances and makes the relationship easy. Before the waiting turns into hurt, send one light signal.', ja: '待つ心には相手の事情を尊重する余裕があります。その余裕が関係を楽にします。ただ待つことが悲しみに変わる前に、軽く一度合図を送ってみましょう。', zh: '愿意等，是尊重对方的情况，也让关系轻松。只是别等成委屈，先轻轻发个信号。' } },
    { m: 'watch', l: { ko: '이유를 생각해 봐요', en: 'I wonder why', ja: '理由を考える', zh: '想想为什么' },
      p: { ko: '연락이 없는 이유를 살피는 건 관계를 소중히 여기는 마음이에요. 다만 이유를 혼자 오래 추측하면 실제보다 나쁘게 그려져요. 오늘은 추측 대신 한 번 물어봐 주세요.', en: 'Wondering why shows how much the relationship matters. But guessing alone for long paints it worse than it is. Today, ask instead of guessing.', ja: '連絡がない理由を考えるのは、関係を大切にしているからです。ただひとりで長く推測すると、実際より悪く描きます。今日は推測の代わりに一度聞いてみましょう。', zh: '会去想原因，说明你珍惜这段关系。可一个人猜久了，会把它想得比实际更糟。今天别猜，问一句。' } },
    { m: 'rest', l: { ko: '그냥 둬요', en: 'I leave it be', ja: 'そのままにする', zh: '就放着' },
      p: { ko: '그냥 두는 것도 관계를 놓아 주는 방식이에요. 모든 인연을 다 붙잡지 않아도 괜찮아요. 다만 마음 한켠이 아직 아쉽다면, 그건 아직 끝이 아니라는 신호예요.', en: 'Leaving it be is also a way of letting a relationship go; you need not hold every thread. If a corner of your heart still misses it, that is a sign it is not quite over.', ja: 'そのままにするのも、関係を手放す方法です。すべての縁をつかまなくても大丈夫。ただ心の片隅がまだ名残惜しいなら、それはまだ終わりではない合図です。', zh: '放着不管，也是一种放手。不必抓住每一段缘。可如果心里一角还舍不得，那是还没结束的信号。' } }
  ]
},
{
  id: 'rl4', th: 'relation',
  q: { ko: '여러 사람이 모인 자리에서 나는요?', en: 'In a group, which one are you?', ja: '大勢の場で、わたしは？', zh: '一群人在一起时，你是？' },
  o: [
    { m: 'leap', l: { ko: '분위기를 만들어요', en: 'I set the mood', ja: '場の空気を作る', zh: '把气氛带起来' },
      p: { ko: '먼저 말을 걸고 분위기를 여는 사람은 자리 전체를 편하게 해요. 그 힘은 타고나기 어려운 거예요. 다만 끝난 뒤 혼자 지치는 날이 있다면, 그건 애쓴 만큼 쓴 에너지예요. 오늘은 집에 와서 10분쯤 조용히 있어 주세요.', en: 'Opening the conversation makes the whole room comfortable, and that is hard to learn. If you feel drained alone afterwards, that is simply the energy spent. Sit quietly for ten minutes when you get home.', ja: '先に声をかけて空気を開く人は、場全体を楽にします。その力はなかなか身につきません。ただ終わったあとひとりで疲れるなら、それだけ使ったエネルギーです。今日は帰って十分静かに過ごしましょう。', zh: '先开口、把气氛打开的人，让整个场子都松弛，这本事很难得。若散场后一个人累，那只是用掉的力气。今天回家安静十分钟。' } },
    { m: 'watch', l: { ko: '듣는 편이에요', en: 'I listen', ja: '聞き役', zh: '多听少说' },
      p: { ko: '잘 듣는 사람은 말하지 않아도 존재감이 있어요. 사람들이 나에게 말을 꺼내는 건 편안함을 느끼기 때문이에요. 오늘은 들은 이야기 중 하나에 내 생각도 한마디 보태 보세요.', en: 'Good listeners carry presence without speaking; people open up because you feel safe. Today, add one of your own thoughts to something you heard.', ja: 'よく聞く人は、話さなくても存在感があります。人が話しかけるのは安心するからです。今日は聞いた話の一つに、自分の考えも一言そえてみましょう。', zh: '会听的人，不说什么也有存在感。别人愿意跟你讲，是因为觉得安心。今天在听到的一句话上，加一句你的想法。' } },
    { m: 'care', l: { ko: '조용한 한 사람을 챙겨요', en: 'I look after the quiet one', ja: '静かな人を気づかう', zh: '照顾那个安静的人' },
      p: { ko: '말없는 사람을 먼저 알아보는 눈은 아주 드문 재능이에요. 그 시선이 누군가의 하루를 바꿔요. 오늘은 그 챙김을 나에게도 한 번 돌려 보세요. 나도 오늘 조용한 사람 중 하나였을 수 있어요.', en: 'Noticing the quiet person is a rare gift, and that glance changes someone’s day. Turn the same care on yourself once: you may have been one of the quiet ones today.', ja: '黙っている人を先に見つける目は、とても珍しい才能です。その視線が誰かの一日を変えます。今日はその気づかいを自分にも一度向けてみましょう。自分も今日、静かな人のひとりだったかもしれません。', zh: '先看见不出声的人，是很稀有的天赋，那一眼能换掉别人的一天。今天也把这份照看分给自己一次——今天你也许就是安静的那一个。' } },
    { m: 'rest', l: { ko: '일찍 자리를 뜨는 편이에요', en: 'I leave early', ja: '早めに抜ける', zh: '会早点走' },
      p: { ko: '일찍 빠지는 사람은 자기 에너지를 아는 사람이에요. 그 감각은 오래 가는 힘이에요. 다만 인사는 조금 더 다정하게 하고 나와 보세요. 그 한마디가 다음 초대를 불러요.', en: 'Leaving early means you know your own energy, and that instinct lasts. Say goodbye a little more warmly on the way out; that one line brings the next invitation.', ja: '早めに抜ける人は、自分のエネルギーを知っている人です。その感覚は長く続く力。ただ挨拶だけはもう少しやさしくして出ましょう。その一言が次の招待を呼びます。', zh: '早走的人，清楚自己的能量，这份自觉能撑很久。只是告别时再温柔一点，那一句会带来下一次邀请。' } }
  ]
},
{
  id: 'rl5', th: 'relation',
  q: { ko: '요즘 가장 마음이 어려운 관계는 어디인가요?', en: 'Which relationship feels hardest right now?', ja: '今いちばん難しいと感じる関係は？', zh: '现在最让你为难的关系是？' },
  o: [
    { m: 'hold', l: { ko: '가족이에요', en: 'Family', ja: '家族', zh: '家人' },
      p: { ko: '가족은 끊기 어려워서 더 조심스럽죠. 어려움을 느끼는 건 그만큼 마음을 쓰고 있다는 뜻이에요. 오늘은 해결하려 하지 말고, 안부만 한 번 물어봐 주세요.', en: 'Family is hard to step away from, so it takes more care — feeling the difficulty means you are investing in it. Today, do not try to solve it; just ask how they are.', ja: '家族は切りにくいからこそ慎重になります。難しさを感じるのは、それだけ心を使っている証拠です。今日は解決しようとせず、安否だけ一度聞いてみましょう。', zh: '家人难断，所以更小心。觉得难，说明你在用心。今天先不解决，只问一句近况。' } },
    { m: 'care', l: { ko: '일하는 사람들이에요', en: 'People at work', ja: '仕事の人たち', zh: '工作上的人' },
      p: { ko: '일에서의 관계는 하루의 많은 시간을 함께 써서 더 크게 느껴져요. 웃으며 넘기는 사람일수록 안에 쌓여요. 오늘은 한 사람에게만 조금 더 편하게 말해 보세요.', en: 'Work relationships take up much of the day, so they weigh more. Those who smile through it pile up the most inside. Today, speak a little more freely with just one person.', ja: '仕事の関係は一日の多くを共にするので、大きく感じます。笑って流す人ほど中にたまります。今日は一人にだけ、少し楽に話してみましょう。', zh: '工作里的关系占去一天很多时间，感受也更重。越是笑着带过的人，越会在里面堆着。今天只对一个人，稍微放松地说说话。' } },
    { m: 'watch', l: { ko: '오래된 친구예요', en: 'An old friend', ja: '長年の友人', zh: '老朋友' },
      p: { ko: '오래된 관계가 어려운 건 서로가 많이 변했기 때문이에요. 변한 걸 인정하는 게 관계를 새로 여는 열쇠예요. 오늘은 예전 이야기 대신 요즘 이야기를 꺼내 보세요.', en: 'Old relationships get hard because both people changed; accepting that is the key to reopening it. Today, ask about now instead of the old days.', ja: '古い関係が難しいのは、お互いが大きく変わったからです。変わったことを認めるのが、関係を開き直す鍵。今日は昔話ではなく、最近の話をしてみましょう。', zh: '旧关系难，是因为彼此都变了。承认变化，才是重新打开关系的钥匙。今天别聊从前，聊聊最近。' } },
    { m: 'leap', l: { ko: '새로 만난 사람이에요', en: 'Someone new', ja: '新しく出会った人', zh: '新认识的人' },
      p: { ko: '새로운 관계가 어려운 건 내가 어떤 사람으로 보일지 아직 모르기 때문이에요. 그 설렘은 좋은 신호예요. 오늘은 잘 보이려 하지 말고, 궁금한 것을 하나 물어봐 주세요.', en: 'New relationships are hard because you do not yet know how you look to them — that flutter is a good sign. Today, stop trying to impress and ask one thing you are curious about.', ja: '新しい関係が難しいのは、自分がどう見えるかまだ分からないからです。その高鳴りは良い合図。今日はよく見せようとせず、気になることを一つ聞いてみましょう。', zh: '新关系难，是因为还不知道自己看起来是什么样，那份心跳是好信号。今天别想着表现好，问一件你真的好奇的事。' } }
  ]
},
{
  id: 'rl6', th: 'relation',
  q: { ko: '거절해야 할 때, 나는 어떻게 말하나요?', en: 'When you have to say no, how do you say it?', ja: '断らなければならないとき、どう言う？', zh: '该拒绝的时候，你怎么说？' },
  o: [
    { m: 'tell', l: { ko: '짧게 바로 말해요', en: 'Short and straight', ja: '短くすぐ言う', zh: '简短直接说' },
      p: { ko: '짧게 거절하는 사람은 상대의 시간을 아껴 줘요. 분명한 답이 오히려 서운함을 줄여요. 다만 짧은 말이 차갑게 들릴 수 있으니, 첫 문장에 고마움을 한 스푼 넣어 주세요.', en: 'A short no saves the other person time, and a clear answer actually leaves less hurt. Short can sound cold, so add a spoonful of thanks to the first sentence.', ja: '短く断る人は、相手の時間を大切にします。はっきりした答えのほうが悲しみは少ない。ただ短い言葉は冷たく響くので、最初の一文にありがとうを小さじ一杯。', zh: '简短地拒绝，是替对方省时间，清楚的答案其实更少伤人。只是短话容易显冷，第一句里加一小勺感谢。' } },
    { m: 'care', l: { ko: '이유를 길게 설명해요', en: 'I explain at length', ja: '理由を長く説明する', zh: '把理由解释很久' },
      p: { ko: '이유를 자세히 말하는 건 상대를 배려하는 마음이에요. 다만 설명이 길면 거절이 아니라 협상처럼 들려요. 오늘은 이유를 한 문장으로 줄여 보세요.', en: 'Explaining fully is consideration, but a long reason sounds like an opening to negotiate. Cut it to one sentence today.', ja: '理由を詳しく話すのは相手への気づかいです。ただ長い説明は断りではなく交渉のように聞こえます。今日は理由を一文に縮めてみましょう。', zh: '把理由说全，是替对方着想。可解释太长，听起来不像拒绝，倒像可以商量。今天把理由缩成一句。' } },
    { m: 'watch', l: { ko: '하루 미루고 말해요', en: 'I wait a day', ja: '一日置いてから言う', zh: '拖一天再说' },
      p: { ko: '하루를 두는 건 마음을 정리하는 시간이에요. 그 여유가 말투를 부드럽게 해요. 다만 상대는 그 하루를 기대하며 보내요. 정했다면 오늘 안에 전해 주세요.', en: 'Taking a day lets you settle your mind, and that ease softens your tone. But they spend that day hoping. If you have decided, say it today.', ja: '一日置くのは心を整える時間です。その余裕が言い方を柔らかくします。ただ相手はその一日を期待して過ごします。決めたなら今日中に伝えましょう。', zh: '留一天，是整理心情的时间，那份从容会让语气变软。可对方会带着期待过这一天。决定了，就今天说。' } },
    { m: 'hold', l: { ko: '결국 못 하고 그냥 해요', en: 'I cannot say it, so I just do it', ja: '結局言えずに引き受ける', zh: '最后说不出口，就做了' },
      p: { ko: '거절이 어려운 사람은 관계를 잃고 싶지 않은 마음이 큰 사람이에요. 그 마음은 따뜻하지만, 나를 먼저 챙기지 않으면 오래가기 어려워요. 오늘은 작은 부탁 하나만 정중히 미뤄 보세요. 연습은 작게 시작하면 돼요.', en: 'If no is hard, you are someone who cannot bear losing a relationship — warm, but hard to sustain without caring for yourself first. Today, politely postpone one small request. Practice starts small.', ja: '断れない人は、関係を失いたくない気持ちが大きい人です。その心は温かいけれど、自分を先に大切にしないと長くは続きません。今日は小さなお願いを一つだけ、丁寧に先延ばししてみましょう。練習は小さく始めればいい。', zh: '说不出拒绝的人，很怕失去关系。这份心温暖，但不先照顾自己就撑不久。今天挑一件小小的请求，礼貌地推后。练习可以从小开始。' } }
  ]
},
{
  id: 'rl7', th: 'relation',
  q: { ko: '고마운 사람에게 나는 어떻게 표현하나요?', en: 'How do you show gratitude?', ja: 'ありがとうをどう伝える？', zh: '对感谢的人，你怎么表达？' },
  o: [
    { m: 'tell', l: { ko: '바로 말해요', en: 'I say it right away', ja: 'すぐ言葉にする', zh: '马上说出口' },
      p: { ko: '고마움을 바로 말하는 사람은 상대의 하루에 온기를 남겨요. 그 말은 생각보다 오래 기억돼요. 오늘도 한 사람에게 구체적으로 말해 주세요. “고마워”보다 “그때 그 말이 힘이 됐어”가 더 오래 남아요.', en: 'Saying thanks right away leaves warmth in someone’s day, and it is remembered longer than you think. Be specific today: “that thing you said helped me” outlasts a plain thank you.', ja: 'ありがとうをすぐ言葉にする人は、相手の一日に温もりを残します。その言葉は思ったより長く覚えられています。今日も一人に具体的に伝えましょう。「ありがとう」より「あの言葉が力になった」のほうが残ります。', zh: '马上说出口的人，会在别人一天里留下温度。那句话比你想的被记得更久。今天也对一个人说得具体些：“你那天说的话帮到我了”，比“谢谢”留得久。' } },
    { m: 'hold', l: { ko: '마음에 담아 둬요', en: 'I keep it inside', ja: '心にしまっておく', zh: '放在心里' },
      p: { ko: '고마움을 마음에 담아 두는 건 깊은 사람의 방식이에요. 다만 담아만 두면 상대는 모릅니다. 오늘은 그중 하나만 꺼내서 전해 보세요. 한 문장이면 충분해요.', en: 'Keeping gratitude inside is the way of someone deep — but if it only stays inside, they never know. Take one out and give it today; one sentence is enough.', ja: 'ありがとうを心にしまうのは、深い人のやり方です。ただしまうだけでは相手は知りません。今日はその一つだけ取り出して伝えましょう。一文で十分です。', zh: '把感谢放在心里，是深沉的人的方式。可只放着，对方不会知道。今天拿出一件来说，一句就够。' } },
    { m: 'care', l: { ko: '작은 것으로 보여 줘요', en: 'I show it with something small', ja: '小さなもので示す', zh: '用小东西表示' },
      p: { ko: '말보다 행동으로 보여 주는 사람은 상대를 잘 살펴요. 그 마음은 분명 전해져요. 다만 그 사람이 무엇을 고마워하는지 한 번만 물어봐 주면 마음이 정확히 닿아요.', en: 'You show care through action and notice people well, and it does reach them. Ask once what they were actually grateful for, and it lands exactly.', ja: '言葉より行動で示す人は、相手をよく見ています。その心は確かに届きます。ただ相手が何をありがたく思ったのか一度聞けば、もっと正確に届きます。', zh: '用行动表示的人，很会留意对方，心意确实到得了。只要问一次对方真正感谢的是什么，就更准。' } },
    { m: 'watch', l: { ko: '글로 적어 둬요', en: 'I write it down', ja: '書いて残す', zh: '写下来' },
      p: { ko: '고마움을 글로 남기는 사람은 마음의 온도를 오래 보관해요. 그 기록이 힘든 날 나를 살려요. 오늘은 그 글 중 한 줄을 상대에게도 보내 보세요. 받는 사람에게도 오래 남아요.', en: 'Writing gratitude down keeps the warmth of the heart for a long time, and those notes lift you on hard days. Send one line of it to the person today; it stays with them too.', ja: 'ありがとうを書き残す人は、心の温度を長く保管します。その記録がつらい日に自分を生かします。今日はその中の一行を相手にも送ってみましょう。受け取る人にも長く残ります。', zh: '把感谢写下来的人，会把心里的温度存很久，那些字在难熬的日子会把你扶起来。今天挑一行也发给对方，收到的人也会记得久。' } }
  ]
},
{
  id: 'rl8', th: 'relation',
  q: { ko: '관계에서 내가 가장 지키고 싶은 것은요?', en: 'In relationships, what do you most want to protect?', ja: '関係でいちばん守りたいものは？', zh: '在关系里，你最想守住什么？' },
  o: [
    { m: 'rest', l: { ko: '내 시간이에요', en: 'My own time', ja: '自分の時間', zh: '自己的时间' },
      p: { ko: '내 시간을 지키고 싶은 마음은 건강한 경계의 시작이에요. 그 감각이 있어야 오래 다정할 수 있어요. 오늘은 그 시간을 미안해하지 말고 지켜 주세요.', en: 'Protecting your own time is where a healthy boundary begins, and that instinct is what lets you stay kind for long. Keep that time today without apologising for it.', ja: '自分の時間を守りたい気持ちは、健全な境界の始まりです。その感覚があるから長くやさしくいられます。今日はその時間を、申し訳なく思わず守ってください。', zh: '想守住自己的时间，是健康边界的开始。有这份自觉，才能长久地温柔。今天守住它，不必抱歉。' } },
    { m: 'tell', l: { ko: '솔직함이에요', en: 'Honesty', ja: '正直さ', zh: '坦诚' },
      p: { ko: '솔직함을 지키는 사람은 관계를 오래 맑게 유지해요. 다만 솔직함은 상처가 아니라 신뢰를 향할 때 힘이 돼요. 오늘은 솔직한 말에 다정함을 한 겹 입혀 보세요.', en: 'Honesty keeps relationships clear for a long time — but it carries power when aimed at trust rather than at wounding. Wrap your honest words in one layer of kindness today.', ja: '正直さを守る人は、関係を長く澄んだまま保ちます。ただ正直さは傷ではなく信頼に向かうとき力になります。今日は正直な言葉にやさしさを一重かけてみましょう。', zh: '守住坦诚的人，关系能长久清亮。只是坦诚朝向信任、而不是朝向伤害时，才有力量。今天给真话裹一层温柔。' } },
    { m: 'hold', l: { ko: '신뢰예요', en: 'Trust', ja: '信頼', zh: '信任' },
      p: { ko: '신뢰를 가장 중요하게 여기는 사람은 약속을 조용히 지켜요. 그 일관성이 사람을 모아요. 다만 신뢰는 한 번에 만들어지지 않듯, 흔들려도 바로 끝난 건 아니에요. 오늘은 믿고 싶은 사람 하나를 떠올려 보세요.', en: 'Those who value trust keep promises quietly, and that consistency draws people. Trust is not built in a day, and a wobble is not an ending. Today, think of one person you want to trust.', ja: '信頼を何より大事にする人は、約束を静かに守ります。その一貫性が人を集めます。信頼は一日で作られず、揺れてもすぐ終わりではありません。今日は信じたい人を一人思い浮かべましょう。', zh: '最看重信任的人，会安静地守住约定，这份一致把人们聚过来。信任不是一天建成的，晃了一下也不等于结束。今天想一个你愿意相信的人。' } },
    { m: 'care', l: { ko: '편안함이에요', en: 'Feeling at ease', ja: '居心地のよさ', zh: '自在舒服' },
      p: { ko: '편안함을 지키고 싶은 마음은 관계의 질을 아는 사람이에요. 애쓰지 않아도 되는 자리가 오래 가요. 오늘은 그 편안함을 주는 사람에게 고맙다고 한마디 해 보세요.', en: 'Wanting ease means you know the quality of a relationship; places where you need not try hard last longest. Tell the person who gives you that ease that you are grateful.', ja: '居心地のよさを守りたいのは、関係の質を知っている人です。頑張らなくていい場所が長く続きます。今日はその楽さをくれる人に、ありがとうと一言伝えましょう。', zh: '想守住自在，说明你懂关系的品质。不必用力的地方最长久。今天对给你这份自在的人说一句谢谢。' } }
  ]
}
);
/* 매일 한 줄 질문 — 03 일·진로 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'wk1', th: 'work',
  q: { ko: '월요일 아침, 가장 먼저 드는 생각은요?', en: 'On Monday morning, what comes first?', ja: '月曜の朝、最初に浮かぶ考えは？', zh: '周一早上，最先冒出来的念头是？' },
  o: [
    { m: 'hold', l: { ko: '해야 할 일 목록이에요', en: 'My to-do list', ja: 'やることリスト', zh: '待办清单' },
      p: { ko: '아침부터 할 일이 선명한 사람은 일이 나를 잡아당기지 않게 미리 정리해 둔 거예요. 그 준비가 한 주를 안정시켜요. 오늘은 그 목록에서 하나를 지우는 순간을 일부러 만들어 보세요.', en: 'A clear list at dawn means you have arranged things so work cannot pull you around. That preparation steadies the week. Today, deliberately create the moment you cross one off.', ja: '朝からやることが鮮明なのは、仕事に振り回されないよう先に整えてあるからです。その準備が一週間を安定させます。今日はそのリストから一つ消す瞬間をわざと作りましょう。', zh: '一早待办就清清楚楚，是因为你提前排好了，不让工作牵着你走。这份准备让一周稳下来。今天故意留出划掉一项的那一刻。' } },
    { m: 'watch', l: { ko: '이 일을 계속할 수 있을까요', en: 'Can I keep doing this?', ja: 'この仕事を続けられるだろうか', zh: '这工作还能继续吗' },
      p: { ko: '월요일 아침에 이 질문이 떠오르는 건 지쳤다는 신호이자, 더 잘하고 싶다는 신호예요. 바로 답하지 않아도 괜찮아요. 오늘은 이 질문을 종이에 적어 두고 일주일 뒤에 다시 읽어 보세요.', en: 'That Monday question is a sign of both tiredness and wanting more — you do not need an answer now. Write it down and read it again in a week.', ja: '月曜の朝にこの問いが浮かぶのは、疲れの合図であり、もっとよくしたいという合図です。すぐ答えなくて大丈夫。今日は紙に書いて、一週間後に読み返しましょう。', zh: '周一早上冒出这个问题，既是累了，也是想做得更好。不必马上有答案。今天把它写在纸上，一周后再读。' } },
    { m: 'tell', l: { ko: '오늘 만날 사람들이에요', en: 'The people I will meet', ja: '今日会う人たち', zh: '今天要见的人' },
      p: { ko: '일에 사람이 먼저 떠오르는 사람은 관계로 일을 풀어요. 그 힘 덕분에 혼자서는 못 할 일도 해내요. 오늘은 만나는 사람 한 명에게 먼저 웃어 주세요. 그게 오늘의 가장 좋은 준비예요.', en: 'When people come to mind before tasks, you solve work through relationships — that is how you do what you could not do alone. Smile first at one person you meet today; it is the best preparation you can make.', ja: '仕事より先に人が浮かぶ人は、関係で仕事を解きます。その力で、ひとりではできないこともやってのけます。今日は会う人ひとりに先に笑いかけましょう。それが今日いちばんの準備です。', zh: '先想到人而不是事，你是靠关系把事情做成的。因此你能做成一个人做不了的事。今天对要见的人先笑一下，那就是今天最好的准备。' } },
    { m: 'rest', l: { ko: '조금만 더 쉬고 싶어요', en: 'I want a little more rest', ja: 'もう少し休みたい', zh: '还想再歇一会儿' },
      p: { ko: '월요일의 ‘더 쉬고 싶다’는 게으름이 아니라 주말에도 충분히 쉬지 못했다는 신호예요. 오늘은 퇴근 후 아무 약속도 잡지 말고 일찍 눕는 것만 목표로 해 보세요.', en: 'Monday’s wish for more rest is not laziness; it says the weekend did not actually rest you. Tonight, make early bed your only plan.', ja: '月曜の「もっと休みたい」は怠けではなく、週末に十分休めなかった合図です。今日は退勤後、約束を入れず早く横になることだけを目標にしましょう。', zh: '周一想再歇一会儿，不是懒，是周末没真的歇到。今天下班后什么约都别约，目标只有早点躺下。' } }
  ]
},
{
  id: 'wk2', th: 'work',
  q: { ko: '일이 잘 안 풀릴 때, 나는 어떻게 하나요?', en: 'When work will not go your way, what do you do?', ja: '仕事がうまくいかないとき、わたしは？', zh: '事情不顺时，你会怎么做？' },
  o: [
    { m: 'leap', l: { ko: '더 밀어붙여요', en: 'I push harder', ja: 'もっと押し込む', zh: '更用力推' },
      p: { ko: '밀어붙이는 힘은 분명 당신의 강점이에요. 다만 막힌 곳에서 힘만 늘리면 벽이 더 단단해져요. 오늘은 힘을 빼고, 방법을 하나만 바꿔 보세요.', en: 'Your drive is a real strength, but adding force at a blocked point makes the wall harder. Today, let the force go and change one method instead.', ja: '押し込む力は確かな強みです。ただ詰まった場所で力だけ増やすと、壁がもっと硬くなります。今日は力を抜いて、やり方を一つだけ変えてみましょう。', zh: '你的推力是长处，但在卡住的地方只加力，墙会更硬。今天把力松下来，只换一个做法。' } },
    { m: 'rest', l: { ko: '잠깐 멈춰요', en: 'I stop for a moment', ja: '少し止まる', zh: '先停一下' },
      p: { ko: '막혔을 때 멈출 줄 아는 사람은 오래 갑니다. 멈춤은 포기가 아니라 숨 고르기예요. 오늘은 30분만 완전히 다른 일을 해 보세요. 답은 돌아와서 보이는 경우가 많아요.', en: 'Knowing how to stop when blocked is what makes people last. A pause is breathing, not quitting. Spend thirty minutes on something entirely different today; answers often show up when you return.', ja: '詰まったときに止まれる人は長く続きます。止まることは諦めではなく、呼吸です。今日は30分だけまったく別のことをしましょう。答えは戻ってから見えることが多いです。', zh: '卡住时会停的人走得远。停下不是放弃，是换气。今天用三十分钟做完全不同的事，答案常在回来后才显出来。' } },
    { m: 'watch', l: { ko: '원인을 찾아봐요', en: 'I look for the cause', ja: '原因を探す', zh: '找原因' },
      p: { ko: '원인을 찾는 습관은 같은 실수를 두 번 하지 않게 해요. 그 분석력이 지금의 나를 만들었어요. 다만 원인만 찾다 보면 시작이 늦어져요. 오늘은 원인 하나를 찾으면 바로 작은 시도를 해 보세요.', en: 'Finding causes keeps you from repeating mistakes, and that analysis built who you are. But hunting only causes delays the start. Find one cause today and make one small attempt right away.', ja: '原因を探す癖は、同じ失敗を二度しないようにします。その分析力が今の自分を作りました。ただ原因ばかり探すと始まりが遅れます。今日は原因を一つ見つけたら、すぐ小さく試しましょう。', zh: '找原因的习惯让你不重复犯错，这份分析力造就了你。但只找原因，起步会晚。今天找到一个原因，就马上做一个小尝试。' } },
    { m: 'tell', l: { ko: '누군가와 이야기해요', en: 'I talk it through', ja: '誰かと話す', zh: '找人聊一聊' },
      p: { ko: '막힌 일을 말로 꺼내는 사람은 혼자 안고 있지 않아요. 말하면서 답이 정리되는 타입이에요. 오늘은 가장 편한 사람에게 상황만 설명해 보세요. 해결은 그다음에 따라와요.', en: 'Saying a stuck thing out loud means you do not carry it alone; you think by talking. Explain the situation to the person you are most comfortable with today — the answer follows.', ja: '詰まったことを言葉にする人は、ひとりで抱え込みません。話しながら答えが整うタイプです。今日はいちばん楽な人に状況だけ説明してみましょう。解決はあとからついてきます。', zh: '把卡住的事说出来的人，不会一个人扛。你是边说边理清的类型。今天先跟最自在的人讲讲情况，办法会随后到。' } }
  ]
},
{
  id: 'wk3', th: 'work',
  q: { ko: '새로운 제안이 들어오면, 나는 먼저 무엇을 보나요?', en: 'When a new offer comes, what do you look at first?', ja: '新しい提案が来たら、まず何を見る？', zh: '来了新提议，你先看什么？' },
  o: [
    { m: 'leap', l: { ko: '일단 해볼 수 있는지요', en: 'Whether I can just try it', ja: 'まずやってみられるか', zh: '能不能先试试' },
      p: { ko: '가능성을 먼저 보는 사람은 기회를 놓치지 않아요. 그 추진력이 새로운 길을 열어 왔어요. 다만 시작 전에 시간과 돈의 상한만 정해 두면 마음이 편해져요.', en: 'Seeing possibility first means you rarely miss a chance; that drive has opened new roads. Set a ceiling on time and money before you start and your mind stays easy.', ja: '可能性を先に見る人は、チャンスを逃しません。その推進力が新しい道を開いてきました。ただ始める前に時間とお金の上限だけ決めておくと、心が楽になります。', zh: '先看可能性，你很少错过机会，这份推动力为你开过新路。开始前先定下时间和钱的上限，心就松了。' } },
    { m: 'watch', l: { ko: '조건과 위험을 따져요', en: 'The terms and the risks', ja: '条件とリスク', zh: '条件和风险' },
      p: { ko: '조건을 먼저 보는 건 나와 주변을 지키는 힘이에요. 그 신중함이 큰 손해를 막아 왔어요. 다만 조건이 완벽한 제안은 거의 없어요. 오늘은 조건표에서 ‘양보할 수 있는 것’ 한 칸을 표시해 보세요.', en: 'Checking terms first is how you protect yourself and those around you, and that care has prevented real losses. No offer comes with perfect terms, though. Mark one line on your list as “can concede” today.', ja: '条件を先に見るのは、自分と周りを守る力です。その慎重さが大きな損を防いできました。ただ条件が完璧な提案はほとんどありません。今日は条件表の「譲れるもの」を一枠だけ印をつけてみましょう。', zh: '先看条件，是保护自己和身边人的力量，这份谨慎挡过真正的损失。但条件完美的提议几乎没有。今天在条件表上标出一格“可以让步的”。' } },
    { m: 'care', l: { ko: '누구와 함께하는 일인지요', en: 'Who is behind it', ja: '誰と一緒か', zh: '是和谁一起' },
      p: { ko: '사람을 먼저 보는 건 오래 함께할 수 있는지를 보는 눈이에요. 그 눈은 좋은 인연을 데려와요. 다만 사람이 좋아도 조건이 나쁘면 나중에 관계가 상해요. 오늘은 좋은 점과 함께 불편한 점도 한 줄 적어 두세요.', en: 'Looking at the people means checking whether you can go the distance, and that eye brings good connections. Even good people with bad terms hurt the relationship later — write one uncomfortable point alongside the good today.', ja: '人を先に見るのは、長く一緒にやれるかを見る目です。その目は良い縁を連れてきます。ただ人が良くても条件が悪いと、あとで関係が傷みます。今日は良い点と一緒に、引っかかる点も一行書いておきましょう。', zh: '先看人，是在看能不能走得久，这双眼睛会带来好缘。但人再好、条件太差，日后也会伤关系。今天把好的和别扭的各写一行。' } },
    { m: 'hold', l: { ko: '지금 하는 일이 먼저예요', en: 'The work I already have', ja: '今やっていること', zh: '现在手上的事' },
      p: { ko: '지금 하는 일을 먼저 챙기는 건 책임감이에요. 끝까지 해내는 사람이라는 신뢰가 여기서 와요. 다만 새 제안을 모두 닫아 두면 길이 좁아져요. 오늘은 새 제안 하나만 보관해 두고, 이번 주에 다시 꺼내 보세요.', en: 'Tending to what you already have is responsibility, and it is where your reputation for finishing comes from. Closing every door narrows the road, though. Keep this one offer aside and take it out again this week.', ja: '今の仕事を先に大切にするのは責任感です。最後までやる人という信頼はここから来ます。ただ新しい提案を全部閉じると道が狭くなります。今日は一つだけ保管して、今週また取り出しましょう。', zh: '先顾手上的事，是责任感，你“会做完”的名声就来自这里。可把所有新提议都关上，路会变窄。今天把这一件收起来，这周再拿出来看。' } }
  ]
},
{
  id: 'wk4', th: 'work',
  q: { ko: '일에서 내가 가장 자신 있는 것은요?', en: 'What are you most confident about at work?', ja: '仕事でいちばん自信があることは？', zh: '工作里你最拿手的是？' },
  o: [
    { m: 'leap', l: { ko: '밀고 나가는 힘이요', en: 'Pushing things forward', ja: '前に進める力', zh: '把事情推起来' },
      p: { ko: '밀고 나가는 힘은 시작이 막힌 일을 여는 열쇠예요. 그 힘으로 많은 일이 실제로 이루어졌어요. 다만 그 힘은 나 혼자 쓸 때보다 사람과 함께 쓸 때 더 커져요. 오늘은 한 사람에게 그 힘을 나눠 주세요.', en: 'Drive is the key that opens stalled work, and it has made a lot of things actually happen. It grows when shared — today, lend it to one person.', ja: '押し進める力は、止まった仕事を開く鍵です。その力で多くのことが実現しました。ただその力は、ひとりで使うより人と使うほうが大きくなります。今日は一人にその力を分けてあげましょう。', zh: '往前推的力气，是打开卡住的事的钥匙，很多事情靠它真的成了。这股力气和人一起用会更大。今天分一点给一个人。' } },
    { m: 'hold', l: { ko: '끝까지 해내는 힘이요', en: 'Seeing it through', ja: '最後までやり切る力', zh: '做到最后' },
      p: { ko: '끝까지 해내는 힘은 시간이 지나도 사라지지 않는 신뢰를 쌓아요. 그게 오래 일하는 사람의 진짜 무기예요. 오늘은 그 신뢰를 스스로에게도 한 번 인정해 주세요.', en: 'Finishing builds trust that does not fade with time — the real weapon of someone who lasts. Today, acknowledge that trust to yourself once.', ja: '最後までやり切る力は、時間が経っても消えない信頼を積みます。それが長く働く人の本当の武器です。今日はその信頼を自分にも一度認めてあげましょう。', zh: '做到最后，会积累不会随岁月消失的信任，那是能长久做事的人真正的武器。今天也把这份信任认给自己一次。' } },
    { m: 'watch', l: { ko: '살피는 눈이요', en: 'Reading the situation', ja: '見抜く目', zh: '看得细的眼' },
      p: { ko: '먼저 살피는 눈은 큰 실수를 막고 사람의 마음도 읽어요. 그 눈은 오래 쓰면 더 정확해져요. 다만 본 것을 말하지 않으면 없는 것과 같아요. 오늘은 눈에 들어온 좋은 점 하나를 말해 주세요.', en: 'The eye that watches first prevents big mistakes and reads people too. It grows sharper with use — but what is seen and never said might as well not exist. Today, name one good thing you noticed.', ja: '先に見る目は大きな失敗を防ぎ、人の心も読みます。長く使うほど正確になります。ただ見たことを言わなければ、ないのと同じ。今日は気づいた良い点を一つ伝えましょう。', zh: '先看的那双眼，挡大错，也读得懂人，用得越久越准。可看见了不说，等于没有。今天说出一处你注意到的优点。' } },
    { m: 'tell', l: { ko: '사람을 모으는 힘이요', en: 'Bringing people together', ja: '人をまとめる力', zh: '把人聚起来' },
      p: { ko: '사람을 모으는 힘은 일의 속도를 바꿔요. 혼자 잘하는 사람보다 사람을 움직이는 사람이 더 멀리 가요. 오늘은 그 힘으로 누군가의 이야기를 한 번 들어 주세요. 모으는 힘은 듣는 데서 완성돼요.', en: 'Bringing people together changes how fast work moves; those who move people go further than those who work well alone. Use it today to listen to someone — gathering is completed by listening.', ja: '人を集める力は仕事の速さを変えます。ひとりで上手い人より、人を動かす人のほうが遠くへ行きます。今日はその力で誰かの話を一度聞いてあげましょう。集める力は聞くことで完成します。', zh: '能把人聚起来，会改变事情的快慢。会带人的人比一个人做得好的人走得更远。今天用这份力气听一个人说话——聚拢是在倾听里完成的。' } }
  ]
},
{
  id: 'wk5', th: 'work',
  q: { ko: '일하면서 가장 힘든 순간은 언제인가요?', en: 'When is work hardest for you?', ja: '仕事でいちばんつらい瞬間は？', zh: '工作里最难的时刻是？' },
  o: [
    { m: 'leap', l: { ko: '결정해야 할 때예요', en: 'When I have to decide', ja: '決めなければならないとき', zh: '要做决定的时候' },
      p: { ko: '결정이 힘든 사람은 결과에 책임을 지려는 마음이 크기 때문이에요. 그 책임감이 신뢰를 만들어요. 다만 완벽한 결정은 없어요. 오늘은 결정 하나에 기한을 정해 두고, 그 안에 정해 보세요.', en: 'Decisions weigh on you because you take responsibility for the outcome, and that responsibility earns trust. Perfect decisions do not exist. Set a deadline on one decision today and decide within it.', ja: '決断が重いのは、結果に責任を持とうとする心が大きいからです。その責任感が信頼を作ります。完璧な決断はありません。今日は一つの決断に期限を決め、その中で決めましょう。', zh: '决定难，因为你很愿意为结果负责，这份责任感换来信任。没有完美的决定。今天给一个决定定期限，并在期限内定下。' } },
    { m: 'tell', l: { ko: '사람을 설득해야 할 때예요', en: 'When I have to persuade someone', ja: '人を説得しなければならないとき', zh: '要说服别人的时候' },
      p: { ko: '설득이 힘든 건 상대를 이기고 싶지 않고 함께 가고 싶어서예요. 그 마음이 결국 사람을 움직여요. 오늘은 논리보다 상대가 무엇을 걱정하는지 먼저 물어봐 주세요.', en: 'Persuading is hard because you want to move together, not win; that is what actually moves people. Today, ask what they are worried about before you argue.', ja: '説得がつらいのは、相手に勝ちたいのではなく一緒に行きたいからです。その心が結局人を動かします。今日は論理より先に、相手が何を心配しているか聞いてみましょう。', zh: '说服难，是你不只想赢，更想一起走，而这份心最后真的能打动人。今天先问对方在担心什么，再讲道理。' } },
    { m: 'watch', l: { ko: '혼자 해야 할 때예요', en: 'When I have to do it alone', ja: 'ひとりでやらなければならないとき', zh: '必须一个人做的时候' },
      p: { ko: '혼자 하는 일이 힘든 사람은 함께할 때 힘을 내는 타입이에요. 그건 약점이 아니라 방식이에요. 오늘은 혼자 하는 일에도 중간에 누군가에게 진도만 말해 보세요. 마음이 훨씬 가벼워져요.', en: 'If solo work is hard, you are the type who finds energy together — not a weakness, a method. Even on solo work, tell someone your progress midway today; the load gets lighter.', ja: 'ひとりでやるのがつらい人は、一緒にやるときに力が出るタイプです。弱点ではなく方式です。今日はひとりの仕事でも途中で誰かに進み具合だけ伝えてみましょう。ずっと軽くなります。', zh: '一个人做很难受，你是靠一起做才有劲的类型。那不是弱点，是方式。今天就算独自做事，中途也把进度告诉一个人，会轻很多。' } },
    { m: 'hold', l: { ko: '마무리할 때예요', en: 'When I have to finish', ja: '仕上げるとき', zh: '收尾的时候' },
      p: { ko: '마무리가 힘든 건 끝맺음의 기준이 높아서예요. 그 기준이 결과의 질을 올려 왔어요. 다만 100점을 오래 기다리면 아무것도 못 내놓아요. 오늘은 90%에서 한 번 내보내 보세요.', en: 'Finishing is hard because your bar for “done” is high, and that bar has raised the quality of your work. Waiting for a hundred keeps everything inside. Ship at ninety once today.', ja: '仕上げがつらいのは、終わりの基準が高いからです。その基準が成果の質を上げてきました。ただ100点を長く待つと何も出せません。今日は90%で一度出してみましょう。', zh: '收尾难，是因为你对“完成”的标准高，这份标准抬高了成果的质量。可为了一百分等太久，什么都拿不出来。今天在九成的时候交一次。' } }
  ]
},
{
  id: 'wk6', th: 'work',
  q: { ko: '지금 하는 일을 한 문장으로 말하면요?', en: 'In one sentence, what is your work now?', ja: '今の仕事を一文で言うと？', zh: '现在的工作，用一句话说？' },
  o: [
    { m: 'leap', l: { ko: '재미있어요', en: 'It is fun', ja: '楽しい', zh: '有意思' },
      p: { ko: '재미를 느끼는 사람은 오래 일해요. 그 즐거움이 힘든 날의 연료가 돼요. 오늘은 그 재미를 한 사람에게 말해 보세요. 말로 꺼내면 더 오래 남아요.', en: 'People who find it fun last; that enjoyment is the fuel on hard days. Tell one person about the fun today — said out loud, it lasts longer.', ja: '楽しさを感じる人は長く働けます。その楽しさがつらい日の燃料になります。今日はその楽しさを一人に話してみましょう。口に出すと、より長く残ります。', zh: '觉得有意思的人做得久，那份乐趣是难熬日子的燃料。今天把这份乐趣讲给一个人听，说出来会留更久。' } },
    { m: 'hold', l: { ko: '안정적이에요', en: 'It is stable', ja: '安定している', zh: '稳定' },
      p: { ko: '안정을 고르는 건 현실을 잘 아는 사람의 선택이에요. 그 안정이 다른 사람을 먹이고 지켜 왔어요. 다만 안정만 오래 두면 나 자신이 조금씩 잊혀요. 오늘은 안정 위에 작은 설렘 하나를 얹어 보세요.', en: 'Choosing stability is the choice of someone who knows reality, and that stability has fed and protected others. Too long with only stability and you slowly forget yourself. Today, put one small excitement on top of it.', ja: '安定を選ぶのは、現実をよく知る人の選択です。その安定が誰かを養い、守ってきました。ただ安定だけが長く続くと、自分が少しずつ忘れられます。今日は安定の上に小さな高鳴りを一つ載せてみましょう。', zh: '选稳定，是很懂现实的人的选择，这份稳定养过、护过别人。可只有稳定久了，自己会一点点被忘掉。今天在稳定上放一小份心动。' } },
    { m: 'watch', l: { ko: '배울 게 많아요', en: 'There is a lot to learn', ja: '学ぶことが多い', zh: '能学到很多' },
      p: { ko: '배울 게 많다고 느끼는 사람은 아직 성장 중인 사람이에요. 그 감각이 오늘의 수고를 값지게 만들어요. 다만 배우기만 하고 내 것으로 만들지 않으면 피곤해져요. 오늘 배운 것 하나를 내 방식으로 정리해 보세요.', en: 'Feeling there is much to learn means you are still growing, and that makes today’s effort worth it. Learning without making it yours is exhausting, though. Take one thing you learned today and put it in your own words.', ja: '学ぶことが多いと感じる人は、まだ成長の途中です。その感覚が今日の苦労を値あるものにします。ただ学ぶだけで自分のものにしないと疲れます。今日学んだ一つを自分のやり方で整理しましょう。', zh: '觉得还有很多要学，说明你还在长。这份感觉让今天的辛苦有价值。可只学不收成自己的，会很累。今天把学到的一点，用自己的方式整理出来。' } },
    { m: 'care', l: { ko: '사람이 좋아요', en: 'I like the people', ja: '人がいい', zh: '喜欢这里的人' },
      p: { ko: '사람 때문에 일을 계속하는 건 약한 게 아니에요. 관계가 일의 질을 지켜 주는 힘이에요. 다만 사람이 힘들어질 때를 대비해, 일 자체에서 얻는 보람도 하나 찾아 두세요.', en: 'Staying for the people is not weakness; relationships are what keep the quality of work alive. Just in case the people get hard, find one reward in the work itself too.', ja: '人のために続けるのは弱さではありません。関係が仕事の質を守る力です。ただ人がつらくなったときに備えて、仕事そのもののやりがいも一つ見つけておきましょう。', zh: '为了人留下来，不是软弱，关系是维持事情品质的力量。只是也要提防人际关系变难的时候，从事情本身再找一个成就感。' } }
  ]
},
{
  id: 'wk7', th: 'work',
  q: { ko: '이직이나 새로운 일을 생각하면, 가장 먼저 드는 마음은요?', en: 'Thinking of a new job, what comes first?', ja: '転職や新しい仕事を考えると、最初に浮かぶのは？', zh: '想到换工作或新的开始，最先浮上来的是？' },
  o: [
    { m: 'leap', l: { ko: '설레요', en: 'Excitement', ja: 'わくわく', zh: '心动' },
      p: { ko: '설렘이 먼저 오는 사람은 변화의 문턱에 이미 서 있어요. 그 감각은 오래 미뤄 둔 마음이 보내는 신호예요. 오늘은 설렘을 한 줄로 적어 보세요. 무엇을 원하는지 정확해져요.', en: 'If excitement comes first, you are already at the threshold of change; it is the signal of a wish long postponed. Write that excitement in one line today — it clarifies what you want.', ja: 'わくわくが先に来る人は、変化の敷居にもう立っています。その感覚は、長く先延ばしにした心の合図です。今日はわくわくを一行書いてみましょう。何が欲しいのか正確になります。', zh: '先来的是心动，说明你已经站在变化的门口，那是被拖了很久的心在发信号。今天把这份心动写一行，你会更清楚自己要什么。' } },
    { m: 'watch', l: { ko: '무서워요', en: 'Fear', ja: 'こわい', zh: '害怕' },
      p: { ko: '무서운 마음은 신중함의 다른 이름이에요. 그 마음이 있는 사람은 함부로 나아가지 않아요. 다만 두려움은 준비를 미루는 이유가 되면 안 돼요. 오늘은 두려운 것 세 개를 적고, 그중 하나만 확인해 보세요.', en: 'Fear is another name for care, and it keeps you from rushing in. It must not become a reason to delay preparing, though. Write three fears today and check just one of them.', ja: 'こわさは慎重さの別名です。その心がある人は無茶をしません。ただ恐れが準備を先延ばす理由になってはいけません。今日はこわいことを三つ書いて、一つだけ確かめてみましょう。', zh: '害怕是谨慎的别名，有它在的人不会贸然往前。但怕不该成为拖延准备的理由。今天写下三个怕的点，去确认其中一个。' } },
    { m: 'hold', l: { ko: '미안해요', en: 'Guilt', ja: '申し訳なさ', zh: '愧疚' },
      p: { ko: '떠나는 일에 미안함을 느끼는 건 그동안 정말 잘해 왔다는 뜻이에요. 그 마음은 좋은 사람의 증거예요. 다만 내 인생의 주인은 나라는 것도 함께 기억해 주세요. 오늘은 내가 원하는 것을 먼저 한 줄 적어 보세요.', en: 'Feeling sorry about leaving means you gave it your best — proof of a good heart. Remember too that you are the owner of your own life. Write what you want first, in one line, today.', ja: '去ることに申し訳なさを感じるのは、本当によくやってきた証拠です。その心はいい人の証明。ただ自分の人生の主人は自分だということも思い出してください。今日は自分が望むことを先に一行書きましょう。', zh: '离开会愧疚，说明你一直做得很尽心，那是好人的证据。也请记得，你的人生由你作主。今天先写一行你想要的。' } },
    { m: 'rest', l: { ko: '귀찮아요', en: 'Effort fatigue', ja: '面倒くさい', zh: '觉得麻烦' },
      p: { ko: '귀찮다는 마음은 지금 너무 지쳐 있다는 신호일 때가 많아요. 변화가 싫은 게 아니라, 지금 이 상태로 결정할 힘이 없다는 뜻이에요. 오늘은 이직 생각을 잠시 덮고 먼저 푹 쉬어 보세요.', en: '“Too much effort” is often a sign you are worn out — not that you dislike change, but that you have no strength to decide in this state. Put the thought away today and rest properly first.', ja: '面倒だと感じるのは、今とても疲れている合図のことが多いです。変化が嫌なのではなく、今の状態では決める力がないという意味。今日は転職のことを一旦しまい、まずしっかり休みましょう。', zh: '觉得麻烦，多半是现在太累了。不是讨厌变化，是这个状态下没有力气做决定。今天先把换工作的事放一放，先好好歇。' } }
  ]
},
{
  id: 'wk8', th: 'work',
  q: { ko: '오늘 일 하나만 고를 수 있다면, 무엇을 고르겠어요?', en: 'If you could pick just one task today, which?', ja: '今日一つだけ選べるなら、どれ？', zh: '今天只能挑一件，你选哪个？' },
  o: [
    { m: 'leap', l: { ko: '가장 미뤄 둔 일이요', en: 'The one I have postponed longest', ja: 'いちばん先延ばしにしたこと', zh: '拖得最久的那件' },
      p: { ko: '미룬 일을 먼저 고르는 사람은 용기가 있어요. 그 일이 끝나면 하루 전체가 가벼워져요. 오늘은 15분만 손대 보세요. 끝까지 안 해도 시작한 것만으로 충분해요.', en: 'Choosing the postponed thing takes courage, and once it is done the whole day feels lighter. Give it fifteen minutes today; starting counts even if you do not finish.', ja: '先延ばしにしたことを選ぶ人は勇気があります。それが終わると一日全体が軽くなります。今日は15分だけ手をつけてみましょう。最後まででなくても、始めただけで十分です。', zh: '先挑拖了很久的那件，是有勇气的。它一结束，一整天都会轻。今天先碰十五分钟，不必做完，开始了就够。' } },
    { m: 'rest', l: { ko: '가장 쉬운 일이요', en: 'The easiest one', ja: 'いちばん簡単なこと', zh: '最轻松的那件' },
      p: { ko: '쉬운 일부터 고르는 건 게으름이 아니라 시작의 감각을 되찾는 방법이에요. 하나를 끝내면 기운이 붙어요. 오늘은 정말 5분이면 끝나는 일부터 해 보세요.', en: 'Choosing the easy one is not laziness; it is how you get the feel of starting back. Finishing one brings momentum. Begin today with something that truly takes five minutes.', ja: '簡単なことから選ぶのは怠けではなく、始める感覚を取り戻す方法です。一つ終えると勢いがつきます。今日は本当に5分で終わることから始めましょう。', zh: '从容易的开始，不是懒，是找回“起步”的感觉。做完一件就有劲了。今天就从真的五分钟能完成的那件开始。' } },
    { m: 'hold', l: { ko: '가장 중요한 일이요', en: 'The most important one', ja: 'いちばん大事なこと', zh: '最重要的那件' },
      p: { ko: '중요한 일을 먼저 고르는 사람은 무엇이 본질인지 아는 사람이에요. 그 판단이 결과를 바꿔요. 다만 중요한 일은 에너지가 많이 들어요. 오늘은 그 일에 가장 맑은 시간을 먼저 배정해 주세요.', en: 'Choosing the important thing means you know what is essential, and that judgement changes outcomes. Important work takes energy, so give it your clearest hours first today.', ja: '大事なことを先に選ぶ人は、何が本質かを知る人です。その判断が結果を変えます。ただ大事なことにはエネルギーが要ります。今日はその仕事に、いちばん澄んだ時間を先に割り当てましょう。', zh: '先选重要的，说明你分得清本质，这份判断会改变结果。重要的事费神，今天先把最清醒的时段给它。' } },
    { m: 'care', l: { ko: '누군가를 돕는 일이요', en: 'Helping someone', ja: '誰かを助けること', zh: '帮别人的那件' },
      p: { ko: '남을 돕는 일을 먼저 고르는 마음은 따뜻해요. 그 마음이 곳곳에서 나를 지켜 왔어요. 다만 내 일이 계속 밀리면 마음이 지쳐요. 오늘은 돕는 일을 하고, 그다음 내 일 하나를 꼭 해 주세요.', en: 'Choosing to help first is a warm heart, and it has quietly protected you in many places. If your own work keeps slipping, though, the heart tires. Help today, then do one thing of your own.', ja: '人を助けることを先に選ぶ心は温かいです。その心がいろんな場所で自分を守ってきました。ただ自分の仕事が押し続けると心が疲れます。今日は助けたあと、自分のことを一つ必ずやりましょう。', zh: '先选帮别人，是温暖的心，这份心在很多地方护过你。可自己的事一直往后压，心会累。今天帮完，一定再做一件自己的事。' } }
  ]
}
);
/* 매일 한 줄 질문 — 04 돈·소비 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'mn1', th: 'money',
  q: { ko: '이번 달 카드값을 봤을 때, 내 반응은요?', en: 'Seeing this month’s card bill, how did you react?', ja: '今月のカード請求を見たとき、どう感じた？', zh: '看到这个月账单时，你的反应是？' },
  o: [
    { m: 'hold', l: { ko: '예상과 비슷했어요', en: 'About as expected', ja: '思った通りだった', zh: '跟预想差不多' },
      p: { ko: '예상과 비슷하다고 느끼는 건 지출을 파악하고 있다는 뜻이에요. 그 감각이 돈을 지키는 힘이에요. 오늘은 그중 한 항목만 “이건 남겨도 되나?” 물어봐 주세요. 그 질문이 다음 달을 바꿔요.', en: 'Feeling it matched your expectations means you know where money goes, and that sense protects it. Today, ask of one line item: “Can this stay?” That question changes next month.', ja: '思った通りだと感じるのは、支出を把握している証拠です。その感覚がお金を守る力になります。今日はその一つだけ「これは残していい？」と聞いてみましょう。その問いが来月を変えます。', zh: '觉得跟预想差不多，说明你掌握着花销，这份感觉在护着钱。今天挑其中一项问一句“这个可以留着吗”。这一问会改变下个月。' } },
    { m: 'watch', l: { ko: '조금 놀랐어요', en: 'A little startled', ja: '少し驚いた', zh: '有点被吓到' },
      p: { ko: '놀란 마음은 나쁜 게 아니라, 돈의 흐름이 보이기 시작했다는 신호예요. 오늘은 놀란 항목 하나만 골라 이유를 적어 보세요. 이유를 알면 다음엔 내가 고를 수 있어요.', en: 'Being startled is not bad — it means the flow of money has become visible. Pick the one that surprised you and write why today; once you know why, next time you can choose.', ja: '驚いた心は悪いことではなく、お金の流れが見え始めた合図です。今日は驚いた項目を一つ選んで理由を書いてみましょう。理由が分かれば、次は自分で選べます。', zh: '被吓到不是坏事，是钱的流向开始被看见。今天挑吓到你的那一项写下原因，知道原因，下次就能自己选。' } },
    { m: 'leap', l: { ko: '바로 다시 계산했어요', en: 'I recalculated right away', ja: 'すぐ計算し直した', zh: '马上重新算了一遍' },
      p: { ko: '바로 계산하는 사람은 숫자로 상황을 정리할 줄 알아요. 그 실행력이 불안을 줄여요. 다만 계산만 하고 바꾸지 않으면 같은 달이 반복돼요. 오늘은 계산 결과에서 한 가지만 실제로 바꿔 보세요.', en: 'Recalculating shows you can organise a situation with numbers, and that action cuts anxiety. Changing nothing repeats the month, though. Change one real thing based on the result today.', ja: 'すぐ計算する人は、数字で状況を整理できます。その実行力が不安を減らします。ただ計算だけで変えないと同じ月が繰り返されます。今日は計算の結果から一つだけ実際に変えましょう。', zh: '马上重算，说明你擅长用数字理清局面，这份行动力能减少不安。只算不改，同样的月份会重复。今天从结果里真的改一样。' } },
    { m: 'rest', l: { ko: '일단 덮어 뒀어요', en: 'I closed the app', ja: 'とりあえず閉じた', zh: '先关掉不看' },
      p: { ko: '덮어 두고 싶은 마음은 지금 다른 것에 너무 지쳐 있다는 뜻이에요. 피하고 싶은 게 아니라 볼 힘이 없는 거예요. 오늘은 딱 한 번만 열어서 총액 하나만 확인해 보세요. 그것만으로 충분해요.', en: 'Wanting to close it means you are worn out by other things — not avoiding, just without the strength to look. Open it once today and check only the total. That is enough.', ja: '閉じたくなるのは、今ほかのことに疲れすぎているからです。避けたいのではなく、見る力がないのです。今日は一度だけ開いて、合計だけ確認しましょう。それで十分です。', zh: '想关掉，是别的事太累了。不是想回避，是没力气看。今天只打开一次，看总额就好，够了。' } }
  ]
},
{
  id: 'mn2', th: 'money',
  q: { ko: '충동구매가 찾아오는 순간은 언제인가요?', en: 'When does impulse buying show up?', ja: '衝動買いが来るのはどんなとき？', zh: '冲动消费一般在什么时候来？' },
  o: [
    { m: 'rest', l: { ko: '지칠 때예요', en: 'When I am worn out', ja: '疲れているとき', zh: '很累的时候' },
      p: { ko: '지칠 때 사는 건 물건이 아니라 위로를 사는 거예요. 그 마음은 충분히 이해돼요. 오늘은 사기 전에 물 한 잔과 10분을 먼저 가져 보세요. 10분 뒤에도 같다면 사도 괜찮아요.', en: 'Buying when worn out is buying comfort, not things — a feeling worth understanding. Before buying today, take a glass of water and ten minutes; if it still stands, it is fine to buy.', ja: '疲れたときに買うのは、物ではなく慰めを買っています。その気持ちはよく分かります。今日は買う前に水一杯と十分を先に。十分後も同じなら買ってもいいです。', zh: '累的时候买，买的不是东西，是安慰，这份心完全能理解。今天买之前先喝杯水、等十分钟；十分钟后还想要，就买吧。' } },
    { m: 'leap', l: { ko: '기분이 좋을 때예요', en: 'When I feel good', ja: '気分がいいとき', zh: '心情好的时候' },
      p: { ko: '기분이 좋을 때 쓰는 돈은 나를 축하하는 방식이에요. 그 자체는 나쁘지 않아요. 다만 축하는 한 번이면 충분해요. 오늘은 그중 하나만 고르고, 나머지는 다음의 즐거움으로 남겨 두세요.', en: 'Spending when happy is how you celebrate yourself, and that is not wrong. One celebration is enough, though. Choose one today and leave the rest as a future pleasure.', ja: '気分がいいときのお金は、自分を祝う方法です。それ自体は悪くありません。ただ祝うのは一度で十分。今日は一つだけ選び、残りは次の楽しみに取っておきましょう。', zh: '心情好时花钱，是庆祝自己的方式，本身不坏。庆祝一次就够，今天只挑一样，其余留给下次的开心。' } },
    { m: 'watch', l: { ko: '누군가와 비교될 때예요', en: 'When I compare myself', ja: '誰かと比べたとき', zh: '和别人比较的时候' },
      p: { ko: '비교되는 순간의 지출은 나를 지키려는 마음에서 와요. 그 마음은 자연스러워요. 다만 남의 기준으로 산 물건은 오래 기쁘지 않아요. 오늘은 사고 싶은 이유를 “나를 위한 것”인지 한 번만 확인해 보세요.', en: 'Spending when compared comes from wanting to protect yourself, and that is natural. Things bought by someone else’s standard do not stay pleasing. Today, check once whether the reason is really for you.', ja: '比べられたときの出費は、自分を守りたい心から来ます。その心は自然です。ただ他人の基準で買った物は長く喜べません。今日は買いたい理由が「自分のため」か一度だけ確かめましょう。', zh: '被比较时的花费，来自想护住自己，这很自然。可按别人的标准买的东西，高兴不久。今天确认一次：这个理由是不是真的为你自己。' } },
    { m: 'tell', l: { ko: '외롭거나 사람이 그리울 때예요', en: 'When I feel lonely', ja: 'さみしいとき', zh: '觉得孤单的时候' },
      p: { ko: '외로울 때의 지출은 누군가와 연결되고 싶은 마음이에요. 그 마음은 아주 사람다운 거예요. 다만 그 빈자리는 물건으로 채워지지 않아요. 오늘은 사는 대신 연락하고 싶었던 사람에게 한 줄을 보내 보세요.', en: 'Spending when lonely is a wish to be connected, and that is deeply human. Things do not fill that space, though. Instead of buying today, send one line to someone you have missed.', ja: 'さみしいときの出費は、誰かとつながりたい気持ちです。とても人間らしい。ただその空きは物では埋まりません。今日は買う代わりに、会いたかった人に一行送ってみましょう。', zh: '孤单时花钱，是想和人有连接，这很人性。可那份空，东西填不满。今天不买，先给想念的人发一句。' } }
  ]
},
{
  id: 'mn3', th: 'money',
  q: { ko: '돈을 쓸 때 가장 큰 기준은 무엇인가요?', en: 'Your biggest criterion when spending?', ja: 'お金を使うとき、いちばんの基準は？', zh: '花钱时，你最大的标准是？' },
  o: [
    { m: 'watch', l: { ko: '값어치가 있나예요', en: 'Is it worth it', ja: '値打ちがあるか', zh: '值不值得' },
      p: { ko: '값어치를 따지는 사람은 돈을 오래 바라보는 눈이 있어요. 그 눈이 낭비를 줄여요. 다만 모든 것에 값을 매기면 즐거움도 줄어요. 오늘은 셈 없이 좋아서 고르는 것 하나를 허락해 주세요.', en: 'Weighing value gives you a long view of money, and that eye cuts waste. Pricing everything also shrinks joy. Today, allow yourself one thing chosen simply because you like it.', ja: '値打ちを考える人は、お金を長く見る目があります。その目が無駄を減らします。ただ何にでも値をつけると楽しみも減ります。今日は計算せず、好きだから選ぶものを一つ許してあげましょう。', zh: '看重值不值，你有一双看得长远的眼，这双眼减少浪费。可什么都换算成价值，乐趣也会变少。今天允许自己挑一样，只因为喜欢。' } },
    { m: 'leap', l: { ko: '지금 기분이 좋은가예요', en: 'Does it feel good now', ja: '今の気分がいいか', zh: '现在开心吗' },
      p: { ko: '기분을 기준으로 사는 사람은 순간을 잘 살아요. 그 감각이 삶을 풍성하게 해요. 다만 기분은 내일 달라질 수 있어요. 오늘은 큰 지출 하나만 하루 뒤로 미뤄 보세요. 기분이 남아 있으면 그때 사도 늦지 않아요.', en: 'Buying by feeling means you live the moment well, and that makes life rich. Feelings can shift tomorrow, though. Put one big purchase off for a day; if the feeling stays, it is not too late.', ja: '気分で買う人は、瞬間をよく生きています。その感覚が暮らしを豊かにします。ただ気分は明日変わることがあります。今日は大きな買い物を一つ、一日後ろに。気分が残っていれば、そのとき買っても遅くありません。', zh: '按心情买，你很会活在当下，这让生活丰富。但心情明天会变。今天把一笔大花销往后放一天；如果那份心情还在，再买也不迟。' } },
    { m: 'hold', l: { ko: '안전한가예요', en: 'Is it safe', ja: '安心できるか', zh: '安不安全' },
      p: { ko: '안전을 먼저 보는 건 가족과 나를 지키는 마음이에요. 그 신중함이 지금의 안정을 만들었어요. 다만 안전만 찾으면 기회도 놓쳐요. 오늘은 손해가 크지 않은 작은 시도 하나를 해 보세요.', en: 'Checking safety first is how you protect your family and yourself, and that care built today’s stability. Seeking only safety misses chances too. Try one small thing today where the downside is small.', ja: '安全を先に見るのは、家族と自分を守る心です。その慎重さが今の安定を作りました。ただ安全だけを求めるとチャンスも逃します。今日は損が大きくない小さな挑戦を一つしてみましょう。', zh: '先看安全，是在护着家人和自己，这份谨慎撑出了现在的安稳。但只找安全，也会错过机会。今天做一个小尝试，代价不大。' } },
    { m: 'tell', l: { ko: '누구와 함께인가예요', en: 'Who it is with', ja: '誰とするか', zh: '和谁一起' },
      p: { ko: '함께하는 사람을 먼저 보는 사람은 돈보다 경험을 남겨요. 그 선택은 기억으로 돌아와요. 다만 사람에 맞추다 보면 내 몫이 사라져요. 오늘은 함께 쓰는 돈에서 내가 원하는 것을 한 번 말해 보세요.', en: 'Putting people first leaves you with experiences rather than things, and those return as memories. Matching others can erase your own share, though. In a shared expense today, say once what you want.', ja: '一緒にいる人を先に見る人は、お金より経験を残します。その選択は記憶になって返ってきます。ただ人に合わせていると自分の分が消えます。今日は一緒に使うお金で、自分が望むことを一度言ってみましょう。', zh: '先看和谁一起，你留下的是经历而不是物件，那些会变成记忆回来。可一直配合别人，自己的那份就没了。今天在一笔共同花销里，说出一次你想要的。' } }
  ]
},
{
  id: 'mn4', th: 'money',
  q: { ko: '저축은 나에게 어떤 방식인가요?', en: 'How does saving work for you?', ja: '貯金はわたしにとってどんな方法？', zh: '存钱对你来说是哪种方式？' },
  o: [
    { m: 'hold', l: { ko: '자동이체로 먼저 빼둬요', en: 'Auto-transfer first', ja: '自動振替で先に抜く', zh: '自动转出，先存' },
      p: { ko: '자동이체로 먼저 빼두는 사람은 미래의 나를 잘 챙겨요. 그 시스템이 의지보다 강해요. 오늘은 그 통장의 목적을 한 줄 적어 보세요. 이름이 있으면 더 오래가요.', en: 'Auto-transferring first means you look after future you well — a system stronger than willpower. Write one line about what that account is for today; a name makes it last.', ja: '自動振替で先に抜く人は、未来の自分をよく世話しています。その仕組みは意志より強い。今日はその口座の目的を一行書きましょう。名前があると長続きします。', zh: '自动先转出，你很会照顾未来的自己，这个机制比意志更强。今天给那个账户写一行用途，有了名字会更长久。' } },
    { m: 'care', l: { ko: '남는 만큼 모아요', en: 'Whatever is left', ja: '残った分を貯める', zh: '剩下多少存多少' },
      p: { ko: '남는 만큼 모으는 사람은 지금의 생활을 충분히 소중히 여겨요. 그 균형도 하나의 방식이에요. 다만 남는 돈은 잘 안 남아요. 오늘은 금액을 작게 정해서 먼저 떼어 두는 연습을 해 보세요.', en: 'Saving what is left means you value the life you have now, and that balance is a method too. Leftover money rarely stays left over. Practise setting aside a small fixed amount first today.', ja: '残った分を貯める人は、今の暮らしを十分に大切にしています。そのバランスも一つのやり方です。ただ残るお金はなかなか残りません。今日は少額を決めて先に分ける練習をしてみましょう。', zh: '剩下多少存多少，说明你很珍惜现在的生活，这份平衡也是一种方式。可余钱常常不余。今天试着定一个小数目，先留出来。' } },
    { m: 'leap', l: { ko: '목표가 있어야 해요', en: 'I need a goal', ja: '目標がないと', zh: '要有目标' },
      p: { ko: '목표가 있어야 모으는 사람은 방향이 생기면 힘이 나요. 그 집중력이 큰일을 해내요. 다만 목표가 멀면 중간에 지쳐요. 오늘은 목표를 세 단계로 쪼개고 첫 단계만 기억해 두세요.', en: 'You save when there is a goal — direction gives you energy, and that focus accomplishes big things. Distant goals tire you midway. Break today’s goal into three steps and remember only the first.', ja: '目標があると貯められる人は、方向ができると力が出ます。その集中力が大きなことを成し遂げます。ただ目標が遠いと途中で疲れます。今日は目標を三段階に分けて、最初だけ覚えておきましょう。', zh: '有目标才存得下的人，方向一有劲就来，那份专注能做成大事。可目标太远，中途会累。今天把目标拆成三步，只记住第一步。' } },
    { m: 'rest', l: { ko: '아직은 멀게 느껴져요', en: 'It still feels far off', ja: 'まだ遠く感じる', zh: '还觉得遥远' },
      p: { ko: '저축이 멀게 느껴지는 건 지금 생활이 빠듯하다는 뜻일 수 있어요. 그건 게으름이 아니에요. 오늘은 천 원, 만 원처럼 아주 작은 금액으로 시작해 보세요. 시작한 사람만 다음을 알 수 있어요.', en: 'Saving feeling far away may mean things are tight right now — not laziness. Start today with something very small, a thousand won or ten thousand. Only those who start learn what comes next.', ja: '貯金が遠く感じるのは、今の暮らしがぎりぎりだという意味かもしれません。怠けではありません。今日は千円、一万円のようにごく小さく始めましょう。始めた人だけが次を知れます。', zh: '觉得存钱遥远，也许是现在手头就紧，不是懒。今天从很小开始，一千块、一万块都行。只有开始了，才知道下一步。' } }
  ]
},
{
  id: 'mn5', th: 'money',
  q: { ko: '큰 지출을 앞두고, 나는 어떻게 하나요?', en: 'Before a big purchase, what do you do?', ja: '大きな出費の前、わたしは？', zh: '面对一大笔支出，你会？' },
  o: [
    { m: 'watch', l: { ko: '하루 자고 결정해요', en: 'I sleep on it', ja: '一晩置いて決める', zh: '睡一觉再定' },
      p: { ko: '하루를 두는 사람은 감정과 판단을 분리할 줄 알아요. 그 습관이 큰 후회를 막아 왔어요. 다만 하루가 사흘이 되면 결정이 무거워져요. 오늘은 기한을 딱 정해 두세요.', en: 'Sleeping on it separates feeling from judgement, and that habit has prevented big regrets. When one night becomes three, deciding gets heavier. Set the deadline exactly today.', ja: '一晩置く人は、感情と判断を分けられます。その癖が大きな後悔を防いできました。ただ一晩が三晩になると決断が重くなります。今日は期限をきっちり決めましょう。', zh: '睡一觉再定，你能把情绪和判断分开，这个习惯挡过大后悔。可一晚变三晚，决定会变沉。今天把期限定死。' } },
    { m: 'leap', l: { ko: '바로 결제해요', en: 'I pay right away', ja: 'すぐ決済する', zh: '马上付款' },
      p: { ko: '바로 결제하는 사람은 결심이 빠르고 뒤끝이 없어요. 그 시원함이 삶을 가볍게 해요. 다만 큰 지출일수록 하루의 여백이 값을 지켜 줘요. 오늘은 결제 전에 총액을 한 번만 소리 내어 읽어 보세요.', en: 'Paying right away means you decide fast and do not brood; that lightness serves you. For big spends, a day of margin protects the value. Before paying today, read the total aloud once.', ja: 'すぐ決済する人は決断が早く、引きずりません。その潔さが暮らしを軽くします。ただ大きな出費ほど、一日の余白が値を守ります。今日は決済前に合計を一度声に出して読んでみましょう。', zh: '马上付款，你决心快、不纠缠，这份爽快让日子轻。可越是大笔，留一天的余白越值。今天付款前把总额念出声一次。' } },
    { m: 'tell', l: { ko: '누군가에게 물어봐요', en: 'I ask someone', ja: '誰かに相談する', zh: '问问别人' },
      p: { ko: '큰 지출 앞에서 사람에게 묻는 건 혼자 책임지지 않으려는 지혜예요. 그 과정이 판단을 단단하게 해요. 다만 마지막 결정은 내 살림을 아는 내가 해요. 오늘은 내 기준을 먼저 한 줄 적고 물어보세요.', en: 'Asking someone before a big spend is the wisdom of not carrying it alone, and the process firms up your judgement. The last word belongs to the one who knows your budget. Write your own criterion first today, then ask.', ja: '大きな出費の前に人に聞くのは、ひとりで背負わない知恵です。その過程が判断を固くします。ただ最後の決定は、自分の暮らしを知る自分がします。今日は自分の基準を先に一行書いてから聞きましょう。', zh: '大笔支出前问人，是不想一个人扛的智慧，这个过场会让判断更稳。但最后由懂你收支的你来定。今天先写一行自己的标准，再去问。' } },
    { m: 'hold', l: { ko: '계속 미루고 있어요', en: 'I keep postponing it', ja: 'ずっと先延ばしにしている', zh: '一直往后拖' },
      p: { ko: '미루고 있다면 아직 마음이 정해지지 않은 거예요. 그 망설임은 신중함이지 우유부단이 아니에요. 다만 미루는 사이에 더 필요해질 수도 있어요. 오늘은 “사는 이유”와 “안 사는 이유”를 각각 한 줄씩 적어 보세요.', en: 'Still postponing means your mind is not made up — that is care, not indecision. Waiting can also make it more necessary. Write one line for why to buy and one for why not today.', ja: '先延ばしにしているなら、まだ心が決まっていないのです。その迷いは慎重さで、優柔不断ではありません。ただ延ばす間に、もっと必要になることもあります。今日は「買う理由」と「買わない理由」を一行ずつ書きましょう。', zh: '一直拖着，是心还没定。那份犹豫是慎重，不是优柔。可拖的过程里它也可能变得更必要。今天把“买的理由”和“不买的理由”各写一行。' } }
  ]
},
{
  id: 'mn6', th: 'money',
  q: { ko: '돈 걱정이 커질 때, 나는 무엇을 하나요?', en: 'When money worries grow, what do you do?', ja: 'お金の心配が大きくなるとき、どうする？', zh: '钱的担心变大时，你会做什么？' },
  o: [
    { m: 'watch', l: { ko: '숫자를 확인해요', en: 'I check the numbers', ja: '数字を確かめる', zh: '去看数字' },
      p: { ko: '걱정이 커질 때 숫자를 보는 사람은 불안을 사실로 바꿀 줄 알아요. 그 습관이 막연한 두려움을 줄여요. 오늘은 확인한 뒤 “지금 할 수 있는 한 가지”를 적어 보세요.', en: 'Checking numbers turns anxiety into fact, and that habit shrinks vague fear. After checking today, write the one thing you can do now.', ja: '心配が大きいときに数字を見る人は、不安を事実に変えられます。その癖が漠然とした恐れを減らします。今日は確認したあと「今できる一つ」を書きましょう。', zh: '担心变大时去看数字，你能把不安变成事实，这个习惯能缩小模糊的恐惧。今天确认后，写下“现在能做的一件事”。' } },
    { m: 'leap', l: { ko: '일을 더 벌여요', en: 'I take on more work', ja: '仕事を増やす', zh: '多接点活' },
      p: { ko: '걱정을 일로 푸는 사람은 해결 의지가 강해요. 그 실행력이 위기를 넘겨 왔어요. 다만 몸이 먼저 지치면 오래 못 가요. 오늘은 일을 하나 더 벌이기 전에 잠부터 챙겨 보세요.', en: 'Solving worry with work shows strong resolve, and that drive has carried you through crises. If the body gives out first, it cannot last. Before adding one more job today, protect your sleep.', ja: '心配を仕事で解く人は、解決の意志が強いです。その実行力が危機を越えてきました。ただ体が先に疲れると長く続きません。今日は仕事をもう一つ増やす前に、睡眠から整えましょう。', zh: '用工作去解担心，说明你解决的心很硬，这份行动力带你过了难关。可身体先垮，就走不长。今天多接一份活之前，先把睡眠守住。' } },
    { m: 'tell', l: { ko: '누군가와 나눠요', en: 'I share it with someone', ja: '誰かと分かち合う', zh: '和谁说一说' },
      p: { ko: '돈 걱정을 말로 꺼내는 건 쉽지 않은데, 그걸 하는 사람은 관계를 신뢰하는 사람이에요. 말하고 나면 절반은 가벼워져요. 다만 해결은 내 몫이라는 것도 함께 기억해 주세요.', en: 'Naming money worry is not easy, and doing it shows trust in your relationships. Said out loud, half the weight lifts. Remember too that the solving is still yours.', ja: 'お金の心配を言葉にするのは簡単ではありませんが、それができる人は関係を信頼しています。話すと半分は軽くなります。ただ解決は自分の役目だということも覚えておきましょう。', zh: '把钱的担心说出口不容易，能做到的人很信任关系。说出来，一半的重量就落了。也记得，解决仍是你的份。' } },
    { m: 'hold', l: { ko: '혼자 참고 잠을 줄여요', en: 'I keep it in and sleep less', ja: 'ひとりで抱えて眠る時間を削る', zh: '一个人扛，少睡一点' },
      p: { ko: '혼자 참는 사람은 책임감이 아주 강해요. 그 마음이 가족을 지켜 왔어요. 다만 잠을 줄이며 버티는 건 오래 못 가요. 오늘은 걱정을 종이에 한 줄 내려놓고, 평소보다 일찍 눕는 것만 해 보세요.', en: 'Carrying it alone shows enormous responsibility, and that has protected your family. Enduring on less sleep cannot last. Put one line of the worry on paper tonight and simply go to bed earlier.', ja: 'ひとりで抱える人は責任感がとても強いです。その心が家族を守ってきました。ただ睡眠を削って耐えるのは長く続きません。今夜は心配を一行紙に下ろして、いつもより早く横になることだけしてみましょう。', zh: '一个人扛，责任感非常重，这份心护过家人。可少睡硬撑走不远。今晚把担心写一行放到纸上，只做一件事：比平时早睡。' } }
  ]
},
{
  id: 'mn7', th: 'money',
  q: { ko: '나에게 돈은 어떤 의미인가요?', en: 'What does money mean to you?', ja: 'お金はわたしにとって何？', zh: '钱对你来说意味着什么？' },
  o: [
    { m: 'leap', l: { ko: '자유예요', en: 'Freedom', ja: '自由', zh: '自由' },
      p: { ko: '돈을 자유로 보는 사람은 선택지를 넓히려고 벌어요. 그 목적이 분명해서 낭비가 적어요. 다만 자유는 미래에만 있지 않아요. 오늘은 돈이 적게 들어도 지금 누릴 수 있는 자유를 하나 찾아보세요.', en: 'Seeing money as freedom means you earn to widen your choices, and that clear purpose limits waste. Freedom is not only in the future — find one you can enjoy today without spending much.', ja: 'お金を自由と見る人は、選択肢を広げるために稼ぎます。目的がはっきりしているので無駄が少ない。ただ自由は未来だけにあるのではありません。今日はお金をあまり使わずに今楽しめる自由を一つ見つけましょう。', zh: '把钱看成自由，你赚钱是为了把选择变宽，目的清楚就不易乱花。可自由不只存在于未来。今天找一个不花太多钱、现在就能享受的自由。' } },
    { m: 'hold', l: { ko: '안심이에요', en: 'Reassurance', ja: '安心', zh: '安心' },
      p: { ko: '돈에서 안심을 얻는 사람은 가족과 내일을 지키려는 마음이 커요. 그 마음이 성실함을 만들었어요. 다만 안심은 숫자만으로 채워지지 않아요. 오늘은 통장이 아니라 오늘 하루의 편안함을 한 번 세어 보세요.', en: 'Finding reassurance in money means you want to protect family and tomorrow, and that made you diligent. Reassurance is not filled by numbers alone. Today, count today’s ease instead of the balance.', ja: 'お金に安心を求める人は、家族と明日を守ろうとする心が大きいです。その心が誠実さを作りました。ただ安心は数字だけでは満たされません。今日は口座ではなく、今日一日の楽さを数えてみましょう。', zh: '从钱里得到安心，是护着家人和明天的心很大，这份心养出了认真。可安心不是靠数字填满的。今天数一数今天的从容，而不是余额。' } },
    { m: 'tell', l: { ko: '성과의 증거예요', en: 'Proof of achievement', ja: '成果の証', zh: '成果的证明' },
      p: { ko: '돈을 성과로 보는 사람은 일한 만큼 인정받고 싶은 마음이 있어요. 그 마음이 나를 성장시켰어요. 다만 성과는 나라는 사람의 전체가 아니에요. 오늘은 돈으로 환산되지 않는 잘한 일도 하나 세어 보세요.', en: 'Seeing money as achievement means you want recognition for your work, and that has grown you. Achievement is not the whole of you, though. Count one good thing today that money cannot measure.', ja: 'お金を成果と見る人は、働いた分だけ認められたい気持ちがあります。その心が自分を成長させました。ただ成果は自分全体ではありません。今日はお金に換算できない、よくやったことも一つ数えましょう。', zh: '把钱看成成果，是希望付出被看见，这份心让你成长。可成果不是一个人的全部。今天也数一件用钱衡量不了的好事。' } },
    { m: 'rest', l: { ko: '그냥 수단이에요', en: 'Just a means', ja: 'ただの手段', zh: '只是手段' },
      p: { ko: '돈을 수단으로 보는 사람은 돈에 휘둘리지 않는 중심이 있어요. 그 태도는 오래 편안해요. 다만 수단이 부족할 때의 걱정까지 무시할 필요는 없어요. 오늘은 필요한 만큼을 숫자로 한 번 정리해 보세요.', en: 'Seeing money as a means gives you a centre that money cannot pull around, and that stays comfortable for long. Do not ignore the worry when the means run short. Write down what you actually need, as a number, today.', ja: 'お金を手段と見る人は、お金に振り回されない軸があります。その姿勢は長く楽です。ただ手段が足りないときの心配まで無視しなくていいです。今日は必要な分を数字で一度整理してみましょう。', zh: '把钱看成手段，你有不被钱牵着走的中心，这份态度长久舒服。可手段不够时的担心也不必忽略。今天把真正需要的数目理清一次。' } }
  ]
},
{
  id: 'mn8', th: 'money',
  q: { ko: '이번 달, 가장 아끼고 싶은 지출은요?', en: 'This month, what spending do you most want to trim?', ja: '今月、いちばん減らしたい出費は？', zh: '这个月，最想省下的花销是？' },
  o: [
    { m: 'hold', l: { ko: '배달·커피예요', en: 'Delivery and coffee', ja: '出前・コーヒー', zh: '外卖、咖啡' },
      p: { ko: '작은 지출을 아끼려는 건 큰 결심이에요. 하루에 한 번씩 쌓이는 돈이 가장 잘 보이지 않아서요. 다만 그 작은 즐거움도 나를 살려요. 오늘은 주 2회로만 줄여 보세요. 전부 끊는 것보다 오래가요.', en: 'Trimming small spending is a big decision — daily amounts are the hardest to see. Those small pleasures keep you going too. Cut to twice a week rather than zero; that lasts longer.', ja: '小さな出費を減らすのは大きな決心です。毎日積み重なるお金は見えにくいから。ただその小さな楽しみも自分を生かします。今日は週2回に減らすだけにしましょう。全部やめるより長続きします。', zh: '想省小钱，是很大的决心，因为每天一点点最难看见。可那点小乐趣也在撑着你。今天先减到一周两次，比全戒掉更能持久。' } },
    { m: 'leap', l: { ko: '쇼핑이에요', en: 'Shopping', ja: '買い物', zh: '购物' },
      p: { ko: '쇼핑을 줄이겠다는 마음에는 스스로를 다잡고 싶은 의지가 있어요. 그 힘은 분명 대단해요. 다만 갑자기 0으로 만들면 반동이 와요. 오늘은 장바구니에 담아 두고 하루 뒤에 다시 보는 규칙만 정해 보세요.', en: 'Wanting to cut shopping shows real self-discipline. Suddenly going to zero brings a rebound, though. Today, set one rule: leave it in the cart and look again tomorrow.', ja: '買い物を減らしたい気持ちには、自分を律したい意志があります。その力は確かです。ただ急にゼロにすると反動が来ます。今日はカートに入れて一日後に見直す、というルールだけ決めましょう。', zh: '想少买，有很强的自我要求。可突然归零会反弹。今天只定一条规则：先放购物车，明天再看。' } },
    { m: 'tell', l: { ko: '모임·회비예요', en: 'Gatherings and dues', ja: '集まり・会費', zh: '聚会、会费' },
      p: { ko: '관계에 쓰는 돈을 줄이고 싶은 마음은 지금 사람에 지쳐 있다는 신호일 수 있어요. 그건 관계를 끊자는 뜻이 아니에요. 오늘은 꼭 가고 싶은 모임 하나만 남기고, 나머지는 정중히 미뤄 보세요.', en: 'Wanting to cut spending on people may mean you are tired of people right now — not that you want to end relationships. Keep the one gathering you truly want today and politely postpone the rest.', ja: '人に使うお金を減らしたいのは、今、人に疲れている合図かもしれません。関係を切るという意味ではありません。今日は本当に行きたい集まり一つだけ残し、残りは丁寧に先延ばししましょう。', zh: '想减少花在人身上的钱，也许是现在对人有点累，不代表要断开关系。今天只留那个你真心想去的聚会，其余礼貌地推后。' } },
    { m: 'watch', l: { ko: '구독료예요', en: 'Subscriptions', ja: 'サブスク', zh: '订阅费' },
      p: { ko: '구독료를 아끼려는 사람은 새는 곳을 정확히 보는 눈이 있어요. 그 눈은 살림에 큰 힘이에요. 다만 다 끊으면 생활이 불편해져요. 오늘은 3개월 동안 안 쓴 것 하나만 정리해 보세요.', en: 'Wanting to trim subscriptions shows a sharp eye for leaks, and that serves a household well. Cutting everything makes life awkward. Sort out just one you have not used in three months.', ja: 'サブスクを減らしたい人は、漏れる場所を正確に見る目があります。その目は暮らしの大きな力。ただ全部切ると暮らしが不便になります。今日は三か月使っていないもの一つだけ整理しましょう。', zh: '想省订阅费，你有看漏的口子的眼力，这对过日子很有用。可全停掉生活会不方便。今天只整理一个三个月没用过的。' } }
  ]
}
);
/* 매일 한 줄 질문 — 05 감정·마음 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'fl1', th: 'feeling',
  q: { ko: '오늘 내 기분을 색으로 고르면 어떤 색인가요?', en: 'If today’s mood were a colour, which?', ja: '今日の気分を色で選ぶなら？', zh: '把今天的心情选成一种颜色，是？' },
  o: [
    { m: 'leap', l: { ko: '맑은 하늘색', en: 'Clear sky blue', ja: '澄んだ空色', zh: '清亮的天空蓝' },
      p: { ko: '맑은 색을 고른 날은 마음의 창이 열려 있어요. 오늘의 좋은 기운을 그냥 흘려보내지 말고 한 번 적어 두세요. 힘든 날 그 기록이 우산이 돼요.', en: 'A clear colour means the window of your heart is open today. Do not let the good energy pass by unrecorded — that note becomes an umbrella on a hard day.', ja: '澄んだ色を選んだ日は、心の窓が開いています。今日の良い気を流さずに一度書き留めましょう。つらい日にその記録が傘になります。', zh: '选到清亮的颜色，是心里的窗开着。今天的好气别让它白白流走，记一笔。难熬的日子，那行字会当伞。' } },
    { m: 'watch', l: { ko: '흐린 회색', en: 'Cloudy grey', ja: '曇った灰色', zh: '阴天的灰' },
      p: { ko: '회색은 나쁜 색이 아니라 쉬고 싶다는 신호예요. 마음이 흐린 날은 판단을 미뤄도 괜찮아요. 오늘은 큰 결정 대신 몸을 편하게 하는 작은 일 하나만 해 주세요.', en: 'Grey is not a bad colour; it is a request for rest. On cloudy days you may postpone decisions. Today, skip the big choice and do one small thing that comforts your body.', ja: '灰色は悪い色ではなく、休みたい合図です。心が曇る日は判断を先延ばしにしても大丈夫。今日は大きな決断の代わりに、体を楽にする小さなことを一つ。', zh: '灰不是坏颜色，是想休息的信号。心里阴天，把判断往后放也没关系。今天不做大决定，做一件让身体舒服的小事。' } },
    { m: 'care', l: { ko: '따뜻한 노을색', en: 'Warm sunset', ja: '温かい夕焼け色', zh: '温暖的晚霞色' },
      p: { ko: '따뜻한 색을 고른 날은 마음에 여유가 있어요. 그 여유가 누군가를 챙기고 싶게 만들어요. 오늘은 그 따뜻함을 나에게도 조금 나눠 주세요. 나를 챙기는 것도 같은 마음이에요.', en: 'A warm colour means there is room in your heart, and that room makes you want to look after someone. Share a little of that warmth with yourself today; caring for you is the same heart.', ja: '温かい色を選んだ日は、心に余裕があります。その余裕が誰かを気づかいたくさせます。今日はその温かさを自分にも少し分けてあげましょう。自分を気づかうのも同じ心です。', zh: '选到温暖的颜色，是心里有余地，那份余地把你想往别人身上放。今天也分一点暖给自己——照顾自己，用的是同一颗心。' } },
    { m: 'rest', l: { ko: '깊은 남색', en: 'Deep navy', ja: '深い紺色', zh: '很深的藏青' },
      p: { ko: '깊은 색을 고른 날은 마음이 안으로 들어가 있어요. 그 시간은 나를 정리하는 데 꼭 필요해요. 오늘은 그 안에 너무 오래 있지 않게, 저녁에 짧게 바람을 쐬어 주세요.', en: 'A deep colour means your mind has gone inward, and that time is necessary for sorting yourself out. Do not stay in too long — step out for a short breath of air this evening.', ja: '深い色を選んだ日は、心が内側に入っています。その時間は自分を整理するのに必要です。ただ長く留まりすぎないよう、夕方に短く風に当たってください。', zh: '选到很深的颜色，是心往里收了。那段时间对整理自己必要。只是别待太久，傍晚出去吹一下风。' } }
  ]
},
{
  id: 'fl2', th: 'feeling',
  q: { ko: '화가 났을 때, 나는 어떻게 하나요?', en: 'When you are angry, what do you do?', ja: '怒ったとき、わたしは？', zh: '生气的时候，你会？' },
  o: [
    { m: 'tell', l: { ko: '바로 말해요', en: 'I say it now', ja: 'すぐ言う', zh: '马上说' },
      p: { ko: '화를 바로 말하는 사람은 감정이 맑아요. 쌓아 두지 않아서 뒤끝이 적어요. 다만 말의 속도가 감정의 속도를 앞지르면 상처가 돼요. 오늘은 한 문장만 천천히 말해 보세요.', en: 'Naming anger right away keeps feelings clear and leaves little residue. When words outrun the feeling, though, they wound. Today, say just one sentence slowly.', ja: '怒りをすぐ言える人は、感情が澄んでいます。ため込まないので後を引かない。ただ言葉の速さが感情を追い越すと傷になります。今日は一文だけゆっくり言ってみましょう。', zh: '马上说出来的人，情绪是清亮的，不攒着就少留后味。可话比情绪快，就成伤了。今天只慢慢说一句。' } },
    { m: 'hold', l: { ko: '참아요', en: 'I swallow it', ja: '我慢する', zh: '忍着' },
      p: { ko: '참는 건 성숙함이에요. 다만 참은 화는 사라지지 않고 몸에 남아요. 오늘은 참은 이유를 한 줄 적어 보세요. 이유를 알면 다음엔 덜 참아도 돼요.', en: 'Holding it in is maturity, but swallowed anger does not vanish — it stays in the body. Write one line about why you held back today; knowing why means you can hold less next time.', ja: '我慢するのは大人さです。ただ飲み込んだ怒りは消えず、体に残ります。今日は我慢した理由を一行書いてみましょう。理由が分かれば、次は少し我慢しなくて済みます。', zh: '忍着是成熟，可吞下去的怒不会消失，会留在身体里。今天把忍下的理由写一行；知道为什么，下次就能少忍一点。' } },
    { m: 'rest', l: { ko: '그 자리를 떠나요', en: 'I leave the room', ja: 'その場を離れる', zh: '先离开那个地方' },
      p: { ko: '자리를 뜨는 건 도망이 아니라 스스로를 지키는 지혜예요. 그 선택이 큰 싸움을 막아요. 다만 떠난 뒤에 꼭 한 번은 돌아와 말해야 해요. 오늘은 마음이 가라앉으면 짧게 전해 보세요.', en: 'Leaving is not running away; it is wisdom that protects you and prevents a bigger fight. Just come back and speak once after you cool down. When the feeling settles today, say it briefly.', ja: 'その場を離れるのは逃げではなく、自分を守る知恵です。その選択が大きな争いを防ぎます。ただ離れたあと、必ず一度は戻って話しましょう。今日は心が落ち着いたら短く伝えてください。', zh: '离开不是逃，是护着自己的智慧，这个选择挡下过更大的争执。只是离开之后，一定要回来讲一次。今天心平下来，就简短说一句。' } },
    { m: 'watch', l: { ko: '이유를 분석해요', en: 'I analyse why', ja: '理由を分析する', zh: '分析原因' },
      p: { ko: '화의 이유를 분석하는 사람은 감정을 이해하려는 힘이 있어요. 그 힘이 같은 상처를 줄여요. 다만 분석이 길어지면 화는 그대로 남아요. 오늘은 이유를 한 줄로 끝내고, 몸을 움직여 보세요.', en: 'Analysing anger shows a real wish to understand it, and that reduces repeat hurts. Long analysis leaves the anger intact. Close the reason in one line today and move your body.', ja: '怒りの理由を分析する人は、感情を理解しようとする力があります。その力が同じ傷を減らします。ただ分析が長引くと怒りはそのまま残ります。今日は理由を一行で終えて、体を動かしましょう。', zh: '会分析怒气的人，有想理解情绪的力气，这份力气能减少同样的伤。可分析拉长，怒气还在原地。今天把原因写一行就结束，去动一动。' } }
  ]
},
{
  id: 'fl3', th: 'feeling',
  q: { ko: '마음이 가라앉을 때, 나를 살리는 것은요?', en: 'When you feel low, what brings you back?', ja: '気持ちが沈むとき、自分を生かすものは？', zh: '心情低落时，什么能把你捞回来？' },
  o: [
    { m: 'leap', l: { ko: '몸을 움직여요', en: 'Moving my body', ja: '体を動かす', zh: '动一动身体' },
      p: { ko: '가라앉을 때 몸을 먼저 움직이는 사람은 회복이 빨라요. 몸이 마음보다 먼저 길을 열어 줘요. 오늘은 10분만 걸어 보세요. 결론은 걷고 나서 내려도 늦지 않아요.', en: 'Moving first means you recover faster — the body opens the way before the mind. Walk ten minutes today; the conclusion can come after.', ja: '沈んだときに体を先に動かす人は回復が早いです。体が心より先に道を開きます。今日は10分だけ歩きましょう。結論は歩いたあとでも遅くありません。', zh: '低落时先动身体的人，恢复得快，身体会先给心开路。今天走十分钟就好，结论走完再下也不迟。' } },
    { m: 'rest', l: { ko: '푹 자요', en: 'Deep sleep', ja: 'しっかり眠る', zh: '好好睡一觉' },
      p: { ko: '잠으로 회복하는 사람은 몸의 신호를 정확히 듣는 사람이에요. 그건 좋은 감각이에요. 다만 자고 나서도 같은 마음이 오래가면, 그때는 누군가에게 말해 보세요.', en: 'Recovering through sleep means you hear your body’s signals clearly — a good sense. If the same feeling returns after sleeping for days, that is when to tell someone.', ja: '眠りで回復する人は、体の声を正確に聞いています。それはいい感覚です。ただ寝ても同じ気持ちが続くなら、そのときは誰かに話してみましょう。', zh: '靠睡觉恢复的人，听身体的话听得很准，这是好感觉。可睡完同样的心情还连着几天，就该找人说一说。' } },
    { m: 'tell', l: { ko: '누군가와 이야기해요', en: 'Talking with someone', ja: '誰かと話す', zh: '和人说说话' },
      p: { ko: '말로 회복하는 사람은 관계 속에서 힘을 얻어요. 그건 좋은 자원이에요. 다만 이야기할 사람이 없는 날도 있어요. 그런 날을 위해 나를 살리는 두 번째 방법도 하나 준비해 두세요.', en: 'Recovering through talking means relationships are your resource, and a good one. Some days there is no one to talk to — prepare a second way that lifts you for those days.', ja: '話して回復する人は、関係の中で力を得ます。それは良い資源です。ただ話せる人がいない日もあります。そんな日のために、自分を生かす第二の方法も一つ用意しておきましょう。', zh: '靠说话恢复的人，从关系里得力气，那是好资源。可也有没人可说的日子。为那样的日子，也准备第二个能捞起自己的办法。' } },
    { m: 'watch', l: { ko: '방을 정리해요', en: 'Tidying the room', ja: '部屋を片づける', zh: '整理房间' },
      p: { ko: '마음이 복잡할 때 공간을 정리하는 사람은 손으로 마음을 정리해요. 그 방식은 조용하고 강해요. 오늘은 한 곳만 정리하고, 정리한 자리에 앉아 5분만 쉬어 보세요.', en: 'Tidying when the mind is crowded is sorting your heart with your hands — quiet and strong. Tidy one spot today, then sit there for five minutes.', ja: '心がざわつくとき空間を整える人は、手で心を整えています。そのやり方は静かで強い。今日は一か所だけ片づけ、その場所に座って5分休みましょう。', zh: '心里乱时整理空间，是用手整理心，这方式安静又有力。今天只收一处，然后在收好的地方坐五分钟。' } }
  ]
},
{
  id: 'fl4', th: 'feeling',
  q: { ko: '요즘 가장 자주 드는 마음은요?', en: 'What feeling shows up most lately?', ja: '最近いちばんよく浮かぶ気持ちは？', zh: '最近最常冒出来的心情是？' },
  o: [
    { m: 'leap', l: { ko: '조급함이에요', en: 'Impatience', ja: '焦り', zh: '着急' },
      p: { ko: '조급함은 하고 싶은 게 많다는 뜻이에요. 그 마음은 살아 있다는 증거예요. 다만 조급함은 순서를 가르쳐 주지 않아요. 오늘은 가장 급한 것과 가장 중요한 것을 따로 적어 보세요.', en: 'Impatience means you want a lot, a sign of being alive. It does not tell you the order, though. Write the most urgent and the most important separately today.', ja: '焦りは、やりたいことが多い証拠です。生きている印でもあります。ただ焦りは順番を教えてくれません。今日はいちばん急ぐことと、いちばん大事なことを別々に書きましょう。', zh: '着急说明你想做的事很多，那是活着的证据。可它不告诉你顺序。今天把最急的和最重要的分开写。' } },
    { m: 'rest', l: { ko: '피로예요', en: 'Fatigue', ja: '疲れ', zh: '疲惫' },
      p: { ko: '요즘의 피로는 게으름이 아니라 오래 애쓴 기록이에요. 그 기록을 인정해 주면 마음이 조금 풀려요. 오늘은 해야 할 일을 하나 줄이는 것도 방법이에요.', en: 'Recent fatigue is a record of long effort, not laziness. Acknowledging it loosens the heart a little. Removing one thing from today’s list is also a method.', ja: '最近の疲れは怠けではなく、長く頑張った記録です。その記録を認めてあげると心が少しほどけます。今日はやることを一つ減らすのも方法です。', zh: '最近的疲惫不是懒，是努力很久的记录。承认它，心会松一点。今天从清单上减掉一件，也是办法。' } },
    { m: 'tell', l: { ko: '서운함이에요', en: 'A quiet hurt', ja: '悲しさ', zh: '委屈' },
      p: { ko: '서운함이 자주 올라온다는 건 마음이 말하고 싶어 한다는 신호예요. 그 마음은 관계를 소중히 여기는 데서 와요. 오늘은 서운함을 한 문장으로 적고, 전하고 싶은 사람을 떠올려 보세요.', en: 'A hurt that keeps rising is a heart wanting to speak, and it comes from valuing the relationship. Write it in one sentence today and think of who you want to tell.', ja: '悲しさがよく浮かぶのは、心が話したがっている合図です。その気持ちは関係を大切にしているから来ます。今日は悲しさを一文にして、伝えたい人を思い浮かべましょう。', zh: '委屈常常浮上来，是心有话要说，它来自你对关系的看重。今天把它写成一句，想想你想说给谁听。' } },
    { m: 'care', l: { ko: '고마움이에요', en: 'Gratitude', ja: 'ありがとう', zh: '感谢' },
      p: { ko: '고마움이 자주 드는 건 마음의 그릇이 넓다는 뜻이에요. 그 마음은 사람을 오래 남게 해요. 오늘은 그중 한 사람에게 짧게라도 전해 보세요. 받은 사람의 하루도 바뀌어요.', en: 'Frequent gratitude means a wide heart, and it keeps people close for long. Pass one of them on today, even briefly; it changes their day too.', ja: 'ありがとうがよく浮かぶのは、心の器が広いからです。その心は人を長く残します。今日はその一人に短くても伝えてみましょう。受け取った人の一日も変わります。', zh: '常怀感谢，说明心的容器很大，这份心会让人留得久。今天挑一个人，哪怕短短一句也说出去，对方的一天也会变。' } }
  ]
},
{
  id: 'fl5', th: 'feeling',
  q: { ko: '칭찬을 들으면, 나는 어떻게 반응하나요?', en: 'When praised, how do you respond?', ja: '褒められたとき、どう反応する？', zh: '被夸奖时，你会怎么回应？' },
  o: [
    { m: 'leap', l: { ko: '기분 좋게 받아요', en: 'I take it gladly', ja: '素直に受け取る', zh: '开心地收下' },
      p: { ko: '칭찬을 기분 좋게 받는 사람은 스스로를 인정할 줄 알아요. 그 태도가 사람을 편하게 해요. 오늘은 받은 칭찬을 한 번 더 되새겨 보세요. 그 말은 사실이에요.', en: 'Taking praise gladly means you can acknowledge yourself, and that puts people at ease. Reread the compliment once more today. It is true.', ja: '褒め言葉を素直に受け取る人は、自分を認められます。その姿勢が人を楽にします。今日はもらった言葉をもう一度かみしめましょう。その言葉は本当です。', zh: '开心收下夸奖，说明你会认可自己，这份态度让人舒服。今天把收到的话再回味一次，那是真的。' } },
    { m: 'watch', l: { ko: '겸손하게 넘겨요', en: 'I wave it off modestly', ja: '謙遜して流す', zh: '谦虚地推掉' },
      p: { ko: '칭찬을 겸손으로 넘기는 사람은 상대를 배려하는 마음이 커요. 다만 계속 넘기면 나도 그 말을 못 믿게 돼요. 오늘은 한 번만 “고마워요”로 받아 주세요.', en: 'Waving praise off shows care for the other person, but doing it always means you stop believing it too. Just once today, answer “thank you.”', ja: '褒め言葉を謙遜で流す人は、相手への気づかいが大きいです。ただ流し続けると、自分もその言葉を信じられなくなります。今日は一度だけ「ありがとう」で受け取りましょう。', zh: '用谦虚推掉夸奖，是替对方着想。可总是推掉，你也会开始不信那句话。今天只收一次，说“谢谢”。' } },
    { m: 'hold', l: { ko: '오래 기억해요', en: 'I keep it for a long time', ja: '長く覚えている', zh: '记很久' },
      p: { ko: '칭찬을 오래 기억하는 사람은 그 말을 힘으로 바꿀 줄 알아요. 그건 좋은 재능이에요. 다만 그 말에 기대가 커지면 나를 채찍질하게 돼요. 오늘은 그 말을 힘으로만 써 보세요.', en: 'Keeping praise means you can turn it into strength — a good gift. When it becomes expectation, though, it turns into a whip. Use it only as strength today.', ja: '褒め言葉を長く覚える人は、それを力に変えられます。いい才能です。ただ期待が大きくなると、自分を鞭打つことになります。今日はその言葉を力としてだけ使いましょう。', zh: '把夸奖记很久，你能把它变成力气，这是好天赋。可期待变大后，它会变成鞭子。今天只把它当力气用。' } },
    { m: 'care', l: { ko: '상대를 칭찬해 줘요', en: 'I praise them back', ja: '相手も褒める', zh: '也夸回去' },
      p: { ko: '칭찬을 칭찬으로 돌려주는 사람은 마음이 넉넉해요. 그 주고받음이 관계를 따뜻하게 해요. 다만 내가 받은 말도 온전히 받아 주세요. 오늘은 “고마워, 나도 그렇게 보여서 다행이야”라고 말해 보세요.', en: 'Returning praise shows a generous heart, and that exchange warms relationships. Take your share fully too — today, say “thank you, I am glad it shows.”', ja: '褒め言葉を褒め言葉で返す人は、心が豊かです。そのやりとりが関係を温めます。ただ自分がもらった言葉も十分に受け取ってください。今日は「ありがとう、そう見えてよかった」と言ってみましょう。', zh: '把夸奖还回去，是心很宽裕，这样的来往让关系暖。可你收到的那句也要完整收下。今天说一句：“谢谢，能被这样看见真好。”' } }
  ]
},
{
  id: 'fl6', th: 'feeling',
  q: { ko: '하루 중 마음이 가장 편한 순간은 언제인가요?', en: 'When in the day is your mind most at ease?', ja: '一日でいちばん心が楽な瞬間は？', zh: '一天里，心最松的时刻是？' },
  o: [
    { m: 'rest', l: { ko: '모두 잠든 밤이에요', en: 'Late night, when everyone sleeps', ja: 'みんなが眠った夜', zh: '大家都睡了的深夜' },
      p: { ko: '모두 잠든 밤이 편한 건 그때서야 내 시간이 생기기 때문이에요. 그 조용함이 나를 회복시켜요. 다만 그 시간이 너무 늦으면 다음 날이 힘들어져요. 오늘은 30분만 일찍 그 시간을 가져 보세요.', en: 'Night is easy because only then does your own time appear; the quiet restores you. Too late, though, and tomorrow suffers. Take that time thirty minutes earlier tonight.', ja: 'みんなが眠った夜が楽なのは、そのときやっと自分の時間ができるからです。その静けさが自分を回復させます。ただ遅すぎると翌日がつらくなります。今夜は30分だけ早くその時間を持ちましょう。', zh: '大家都睡了才轻松，是因为那时才有自己的时间，那份安静在把你修回来。可太晚，第二天会难受。今晚把这段时间提前三十分钟。' } },
    { m: 'care', l: { ko: '누군가와 밥 먹을 때예요', en: 'Eating with someone', ja: '誰かとご飯を食べるとき', zh: '和人一起吃饭时' },
      p: { ko: '함께 먹는 시간이 편한 사람은 관계에서 안정을 얻어요. 그 시간은 하루의 중심이에요. 오늘은 그 사람에게 “이 시간이 좋다”고 한마디 해 주세요. 말해 두면 더 오래 남아요.', en: 'Ease at a shared table means relationships steady you, and that time is the centre of your day. Tell that person you like this time today; said aloud, it stays longer.', ja: '一緒に食べる時間が楽な人は、関係の中で安定を得ています。その時間が一日の中心です。今日はその人に「この時間が好き」と一言伝えましょう。口にすると長く残ります。', zh: '一起吃饭最松的人，从关系里得到安稳，那段时间是一天的中心。今天对那个人说一句“我喜欢这段时间”，说出来会留更久。' } },
    { m: 'watch', l: { ko: '혼자 조용히 있을 때예요', en: 'Quiet time alone', ja: 'ひとり静かにいるとき', zh: '一个人安静的时候' },
      p: { ko: '혼자 있는 시간이 편한 사람은 자기 안이 넓어요. 그 넓이가 사람을 받아 주는 힘이 돼요. 다만 그 시간이 너무 길면 사람이 멀어질 수 있어요. 오늘은 그 조용함 뒤에 짧은 안부 하나를 더해 보세요.', en: 'Ease alone means your inner room is spacious, and that space is what lets you hold people. Too long, though, and people drift. After the quiet today, add one short hello.', ja: 'ひとりの時間が楽な人は、自分の内側が広いです。その広さが人を受け止める力になります。ただ長すぎると人が遠ざかります。今日はその静けさのあとに、短い安否を一つ足してみましょう。', zh: '一个人最松的人，内心的房间很大，那份宽能装人。可太久，人会走远。今天在安静之后，再加一句短短的问候。' } },
    { m: 'leap', l: { ko: '뭔가 집중하고 있을 때예요', en: 'When I am absorbed in something', ja: '何かに集中しているとき', zh: '专心做一件事的时候' },
      p: { ko: '집중할 때 편한 사람은 몰입이 곧 휴식이에요. 그 시간에 에너지가 오히려 채워져요. 다만 몰입이 도피가 되면 몸이 먼저 신호를 보내요. 오늘은 집중 사이에 물 한 잔과 스트레칭을 꼭 넣어 주세요.', en: 'For you, absorption is rest — energy refills in that time. When focus becomes escape, the body signals first. Put a glass of water and a stretch between sessions today.', ja: '集中しているときが楽な人は、没頭がそのまま休みです。その時間にエネルギーがむしろ満ちます。ただ没頭が逃げ場になると、体が先に合図を出します。今日は集中の合間に水一杯とストレッチを必ず入れましょう。', zh: '专心时最松的人，沉浸本身就是休息，那段时间能量反而被填满。可专注变成躲避时，身体会先报警。今天在专注之间，一定插一杯水和伸展。' } }
  ]
},
{
  id: 'fl7', th: 'feeling',
  q: { ko: '요즘 나를 가장 많이 웃게 한 것은요?', en: 'What has made you smile most lately?', ja: '最近いちばん笑わせてくれたものは？', zh: '最近最常让你笑的是？' },
  o: [
    { m: 'tell', l: { ko: '사람이에요', en: 'People', ja: '人', zh: '人' },
      p: { ko: '사람이 나를 웃게 한다면 관계가 지금 내 삶의 중심이라는 뜻이에요. 그 웃음은 오래 남아요. 오늘은 그중 한 명에게 “네 덕분에 웃었어”라고 전해 보세요. 그 말이 다시 웃음을 데려와요.', en: 'If people make you smile, relationships are the centre of your life right now, and that laughter lasts. Tell one of them “you made me laugh” today; it brings the smile back.', ja: '人が笑わせてくれるなら、関係が今の暮らしの中心です。その笑いは長く残ります。今日はその一人に「あなたのおかげで笑えた」と伝えましょう。その言葉がまた笑いを連れてきます。', zh: '如果是人让你笑，说明关系现在是你的中心，那份笑留得久。今天告诉其中一个人“因为你，我笑了”，那句话会把笑带回来。' } },
    { m: 'hold', l: { ko: '일이에요', en: 'Work', ja: '仕事', zh: '工作' },
      p: { ko: '일이 나를 웃게 한다면 지금 하는 일이 잘 맞고 있다는 신호예요. 그 감각은 아주 귀해요. 오늘은 그중 즐거웠던 순간 하나를 적어 두세요. 힘든 날 꺼내 볼 수 있어요.', en: 'If work makes you smile, what you do fits you — a rare feeling. Write down one enjoyable moment today; you can take it out on a hard day.', ja: '仕事が笑わせてくれるなら、今の仕事が自分に合っている合図です。その感覚はとても貴重。今日は楽しかった瞬間を一つ書いておきましょう。つらい日に取り出せます。', zh: '如果是工作让你笑，说明现在做的事和你合拍，这份感觉很难得。今天写下一个开心的瞬间，难熬的日子能拿出来。' } },
    { m: 'rest', l: { ko: '작은 것들이에요', en: 'Small things', ja: '小さなこと', zh: '小事' },
      p: { ko: '작은 것에서 웃음을 찾는 사람은 마음의 눈이 밝아요. 그 눈이 하루를 풍성하게 해요. 오늘은 웃게 한 작은 것 세 개를 적어 보세요. 세 개를 채우는 데 오래 걸리지 않을 거예요.', en: 'Finding laughter in small things means a bright inner eye, and it makes the day rich. Write three small things that made you smile today; it will not take long.', ja: '小さなことに笑いを見つける人は、心の目が明るいです。その目が一日を豊かにします。今日は笑わせてくれた小さなことを三つ書きましょう。三つならすぐ埋まります。', zh: '从小事里找到笑，心里的眼很亮，它让一天丰富。今天写下三件让你笑的小事，不用很久就能写满。' } },
    { m: 'leap', l: { ko: '나 자신이에요', en: 'Myself', ja: '自分自身', zh: '我自己' },
      p: { ko: '나 자신이 나를 웃게 한다면 지금 아주 좋은 자리에 있어요. 스스로를 즐길 줄 아는 사람은 쉽게 지치지 않아요. 오늘은 그 웃음이 나온 순간을 한 줄 적어 두세요.', en: 'If you make yourself smile, you are in a good place. People who can enjoy themselves do not tire easily. Write one line about the moment that laughter came today.', ja: '自分自身が笑わせてくれるなら、今とてもいい場所にいます。自分を楽しめる人は簡単には疲れません。今日はその笑みが出た瞬間を一行書きましょう。', zh: '如果是你自己让你笑，你现在处在一个很好的位置。会享受自己的人不容易累。今天把那个笑出来的瞬间写一行。' } }
  ]
},
{
  id: 'fl8', th: 'feeling',
  q: { ko: '마음이 복잡할 때, 나는 무엇을 하나요?', en: 'When your mind is crowded, what do you do?', ja: '心がざわつくとき、わたしは？', zh: '心里乱的时候，你会？' },
  o: [
    { m: 'watch', l: { ko: '적어 봐요', en: 'I write it down', ja: '書いてみる', zh: '写下来' },
      p: { ko: '복잡한 마음을 글로 꺼내는 사람은 스스로를 정리할 줄 알아요. 그 힘은 어디서든 쓸 수 있어요. 오늘은 머릿속 것을 세 줄만 적고, 그중 하나에 동그라미를 쳐 보세요.', en: 'Writing the crowd out shows you can sort yourself, a skill that travels anywhere. Write three lines of what is in your head today and circle one of them.', ja: 'ざわつく心を書いて出す人は、自分を整理できます。その力はどこでも使えます。今日は頭の中を三行だけ書いて、一つに丸をつけましょう。', zh: '把乱麻写出来的人，会自己整理，这本事到哪都能用。今天把脑子里的写三行，圈出其中一行。' } },
    { m: 'tell', l: { ko: '누군가에게 말해요', en: 'I tell someone', ja: '誰かに話す', zh: '找人说说' },
      p: { ko: '복잡한 마음을 말로 푸는 사람은 혼자 감당하지 않아요. 그건 좋은 지혜예요. 다만 말하는 상대에게 답을 기대하기보다, 들어 주는 것만으로 충분하다고 말해 주세요. 마음이 더 편해져요.', en: 'Talking it out means you do not carry everything alone — good wisdom. Rather than expecting an answer, tell them listening is enough. It eases you more.', ja: 'ざわつきを言葉でほどく人は、ひとりで抱え込みません。それはいい知恵です。ただ答えを期待するより、聞いてくれるだけで十分だと伝えましょう。もっと楽になります。', zh: '用说话把乱麻解开的人，不一个人扛，这是好智慧。只是与其期待答案，不如先说一句“你听着就好”，会更松。' } },
    { m: 'hold', l: { ko: '집안일을 해요', en: 'I do housework', ja: '家事をする', zh: '做家务' },
      p: { ko: '복잡할 때 손을 움직이는 사람은 몸으로 마음을 진정시켜요. 그 방식은 조용하고 효과가 좋아요. 다만 집안일이 끝나도 마음이 그대로면, 그때는 앉아서 한 줄 적어 보세요.', en: 'Moving your hands calms the mind through the body — quiet and effective. If the feeling is still there when the chores end, sit and write one line.', ja: 'ざわつくときに手を動かす人は、体で心を落ち着けます。その方法は静かでよく効きます。ただ家事が終わっても心がそのままなら、座って一行書きましょう。', zh: '心里乱时动手的人，是用身体让心静下来，这方式安静又有效。可家务做完心还乱，就坐下来写一行。' } },
    { m: 'rest', l: { ko: '아무것도 안 해요', en: 'I do nothing', ja: '何もしない', zh: '什么都不做' },
      p: { ko: '아무것도 안 하는 것도 마음이 스스로 정리되는 시간이에요. 늘 무언가 해야 한다는 압박에서 벗어나도 괜찮아요. 다만 오늘은 딱 10분만 아무것도 하지 말고, 그다음 물 한 잔을 마셔 보세요.', en: 'Doing nothing is also time for the mind to sort itself; you may step out of the pressure to always be doing. Today, do nothing for exactly ten minutes, then drink a glass of water.', ja: '何もしない時間も、心が自分で整理する時間です。いつも何かをしていなければという圧から離れても大丈夫。今日はきっかり10分だけ何もせず、そのあと水を一杯飲みましょう。', zh: '什么都不做，也是心自己整理的时间。不必一直背着“总要做点什么”的压力。今天什么都不做十分钟，然后喝一杯水。' } }
  ]
}
);
/* 매일 한 줄 질문 — 06 몸·회복 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'en1', th: 'energy',
  q: { ko: '오늘 아침, 몸은 어땠나요?', en: 'How did your body feel this morning?', ja: '今朝、体はどうでしたか？', zh: '今天早上，身体怎么样？' },
  o: [
    { m: 'leap', l: { ko: '가볍고 좋았어요', en: 'Light and good', ja: '軽くてよかった', zh: '轻松舒服' },
      p: { ko: '몸이 가벼운 날은 미뤄 둔 일을 꺼내기 좋은 날이에요. 그 기운을 작은 시작 하나에 써 보세요. 오늘의 가벼움이 내일의 여유가 돼요.', en: 'Light days are good for taking out postponed work. Spend that energy on one small start; today’s lightness becomes tomorrow’s room.', ja: '体が軽い日は、先延ばしにしたことを出すのにいい日です。その気を小さな始まり一つに使いましょう。今日の軽さが明日の余裕になります。', zh: '身体轻的日子，适合把拖着的事拿出来。把这份气力用在一次小小的开始上，今天的轻会变成明天的从容。' } },
    { m: 'rest', l: { ko: '무겁고 뻐근했어요', en: 'Heavy and stiff', ja: '重くてこわばっていた', zh: '又沉又僵' },
      p: { ko: '몸이 무거운 아침은 어제의 나를 알려 주는 신호예요. 오늘은 무리하지 않아도 괜찮아요. 물 한 잔, 5분 스트레칭부터 시작해 보세요. 작게 움직이면 기운이 돌아와요.', en: 'A heavy morning is a signal about yesterday. You need not push today — start with a glass of water and five minutes of stretching. Small movement brings the energy back.', ja: '体が重い朝は、昨日の自分を教える合図です。今日は無理しなくて大丈夫。水一杯と5分のストレッチから始めましょう。小さく動くと気が巡ります。', zh: '早上身体沉，是昨天的你在发信号。今天不用硬撑，先喝一杯水、伸展五分钟。小小一动，气就回来了。' } },
    { m: 'watch', l: { ko: '어딘가 불편했어요', en: 'Something felt off', ja: 'どこか具合が悪かった', zh: '哪里不太舒服' },
      p: { ko: '불편함을 알아차린 건 몸의 말을 잘 듣고 있다는 뜻이에요. 그 감각이 나를 지켜요. 오늘은 참지 말고, 불편한 곳을 한 줄로 적어 두세요. 사흘 넘게 이어지면 병원에 가 보세요.', en: 'Noticing discomfort means you listen to your body well, and that sense protects you. Do not push through; write the spot in one line today. If it lasts past three days, see a doctor.', ja: '不快に気づいたのは、体の声をよく聞いている証拠です。その感覚が自分を守ります。今日は我慢せず、気になる場所を一行書いておきましょう。三日以上続くなら病院へ。', zh: '能察觉不舒服，说明你听得见身体的话，这份感觉在护着你。今天别忍，把不舒服的地方写一行。超过三天，就去医院看看。' } },
    { m: 'hold', l: { ko: '그럭저럭 괜찮았어요', en: 'Just about fine', ja: 'まあまあだった', zh: '还算可以' },
      p: { ko: '‘그럭저럭’은 나쁘지 않아요. 다만 그럭저럭이 오래 이어지면 몸은 조용히 지쳐요. 오늘은 몸에 물어봐 주세요. “지금 가장 편한 자세가 뭐야?” 그 질문만으로도 회복이 시작돼요.', en: '“Just about fine” is not bad, but lasting too long quietly tires the body. Ask your body today: “What position feels best right now?” That question alone starts recovery.', ja: '「まあまあ」は悪くありません。ただ長く続くと体は静かに疲れます。今日は体に聞いてみましょう。「今いちばん楽な姿勢は？」その問いだけで回復が始まります。', zh: '“还算可以”不坏，可久了身体会悄悄累。今天问问身体：“现在最舒服的姿势是什么？”只是这一问，恢复就开始。' } }
  ]
},
{
  id: 'en2', th: 'energy',
  q: { ko: '하루 중 에너지가 가장 좋은 때는 언제인가요?', en: 'When is your energy best?', ja: '一日でいちばん元気なのは？', zh: '一天里，你最有劲的时候是？' },
  o: [
    { m: 'leap', l: { ko: '아침이에요', en: 'Morning', ja: '朝', zh: '早上' },
      p: { ko: '아침에 힘이 오는 사람은 하루를 먼저 여는 사람이에요. 그 시간을 가장 중요한 일에 써 보세요. 오전의 30분이 오후의 세 시간을 벌어 줘요.', en: 'Morning energy means you open the day first. Give that time to the most important thing; thirty morning minutes buy three afternoon hours.', ja: '朝に力が来る人は、一日を先に開く人です。その時間をいちばん大事なことに使いましょう。午前の30分が午後の三時間を稼ぎます。', zh: '早上有力气，你是先打开一天的人。把那段时间给最重要的事，上午三十分钟能换下午三小时。' } },
    { m: 'hold', l: { ko: '오후예요', en: 'Afternoon', ja: '午後', zh: '下午' },
      p: { ko: '오후에 힘이 오는 사람은 아침을 천천히 써도 괜찮아요. 그 리듬을 억지로 바꾸지 않아도 돼요. 오늘은 오후의 집중 시간을 미리 비워 두세요.', en: 'Afternoon energy means you may take the morning slowly; you need not force a different rhythm. Keep your afternoon focus time clear today.', ja: '午後に力が来る人は、朝をゆっくり使っても大丈夫です。そのリズムを無理に変えなくていい。今日は午後の集中時間を先に空けておきましょう。', zh: '下午有力气的人，早上慢一点也不必改节奏。今天先把下午的专注时间空出来。' } },
    { m: 'care', l: { ko: '저녁이에요', en: 'Evening', ja: '夕方', zh: '傍晚' },
      p: { ko: '저녁에 힘이 오는 건 하루의 긴장이 풀리면서 마음이 열리기 때문이에요. 그 시간은 사람과의 대화에 좋아요. 다만 늦은 저녁까지 일을 끌고 가지는 마세요.', en: 'Evening energy comes as the day’s tension releases and the heart opens — good for time with people. Do not drag work into late evening, though.', ja: '夕方に力が来るのは、一日の緊張がほどけて心が開くからです。その時間は人との会話に向いています。ただ遅い夜まで仕事を引きずらないでください。', zh: '傍晚有力气，是因为一天的紧张松开了、心也开了，那段时间适合和人说话。别把工作拖到深夜里。' } },
    { m: 'watch', l: { ko: '밤이에요', en: 'Late night', ja: '夜', zh: '夜里' },
      p: { ko: '밤에 힘이 오는 사람은 조용할 때 집중이 깊어져요. 그 감각은 좋은 재능이에요. 다만 잠을 밀어내면 다음 날이 무너져요. 오늘은 밤의 집중을 30분 일찍 시작해 보세요.', en: 'Night energy means your focus deepens in quiet — a fine gift. Push out sleep and tomorrow collapses, though. Start tonight’s focus thirty minutes earlier.', ja: '夜に力が来る人は、静かなときに集中が深まります。いい才能です。ただ睡眠を押しのけると翌日が崩れます。今夜は夜の集中を30分早く始めましょう。', zh: '夜里有力气，是安静时专注更深，这是好天赋。可挤走睡眠，第二天会塌。今晚把夜里的专注提前三十分钟开始。' } }
  ]
},
{
  id: 'en3', th: 'energy',
  q: { ko: '피로가 쌓이면 가장 먼저 나타나는 신호는요?', en: 'When fatigue builds, what signals first?', ja: '疲れがたまると、最初に出る合図は？', zh: '疲惫累积的时候，最先出现的信号是？' },
  o: [
    { m: 'rest', l: { ko: '잠이 쏟아져요', en: 'I get sleepy', ja: '眠くなる', zh: '特别困' },
      p: { ko: '잠이 쏟아지는 건 몸이 가장 솔직하게 쉬자고 말하는 방식이에요. 그 신호를 미루면 다음엔 더 크게 와요. 오늘은 15분 낮잠을 일정에 넣어 보세요. 그것도 일이에요.', en: 'Sleepiness is the body’s most honest way of asking for rest; postponed, it returns louder. Put a fifteen-minute nap on today’s schedule. That counts as work.', ja: '眠気は、体がいちばん正直に休もうと言う方法です。その合図を先延ばしにすると、次はもっと大きく来ます。今日は15分の昼寝を予定に入れましょう。それも仕事です。', zh: '困，是身体最老实地说想休息。这个信号往后压，下次会更大。今天把十五分钟小睡写进日程，那也算事。' } },
    { m: 'tell', l: { ko: '말이 날카로워져요', en: 'My words get sharp', ja: '言葉が尖る', zh: '说话变冲' },
      p: { ko: '피곤할 때 말이 날카로워지는 건 마음이 여유를 잃었다는 신호예요. 성격이 나빠진 게 아니에요. 오늘은 중요한 대화를 피하고, 먼저 쉬어 주세요. 잘 쉰 뒤의 말은 다릅니다.', en: 'Sharp words under fatigue signal a mind without room, not a bad personality. Avoid important conversations today and rest first; words after rest are different.', ja: '疲れているとき言葉が尖るのは、心に余裕がない合図です。性格が悪くなったのではありません。今日は大事な会話を避けて先に休みましょう。休んだあとの言葉は違います。', zh: '累的时候话变冲，是心里没余地的信号，不是你人变坏了。今天避开重要的谈话，先休息。歇过之后的话不一样。' } },
    { m: 'watch', l: { ko: '어깨·허리가 뻐근해요', en: 'My shoulders and back tighten', ja: '肩・腰がこる', zh: '肩、腰发紧' },
      p: { ko: '몸의 긴장은 마음이 참고 있다는 표시예요. 어깨가 굳는 날은 마음도 함께 굳어 있어요. 오늘은 한 시간마다 일어나 어깨를 크게 한 번 돌려 주세요.', en: 'Tension in the body shows a mind holding something in; on days the shoulders harden, so does the heart. Stand up once an hour today and roll your shoulders wide.', ja: '体の緊張は、心がこらえている印です。肩が固い日は心も固まっています。今日は一時間ごとに立ち上がって、肩を大きく一回まわしましょう。', zh: '身体紧，是心在忍着的标记。肩膀硬的日子，心也一起硬着。今天每小时起身，把肩膀大转一次。' } },
    { m: 'hold', l: { ko: '집중이 안 돼요', en: 'I cannot focus', ja: '集中できない', zh: '集中不了' },
      p: { ko: '집중이 흐려지는 건 의지가 약해서가 아니라 연료가 떨어져서예요. 오늘은 25분 집중·5분 쉼으로 나눠 보세요. 짧게 끊어 하면 다시 돌아와요.', en: 'Fading focus is not weak will but empty fuel. Split today into twenty-five minutes of work and five of rest; breaking it short brings you back.', ja: '集中がぼやけるのは意志が弱いからではなく、燃料が切れているからです。今日は25分集中・5分休みに分けましょう。短く区切れば戻ってきます。', zh: '专注糊了，不是意志弱，是燃料空了。今天拆成二十五分钟专注、五分钟休息；切开做，就回得来。' } }
  ]
},
{
  id: 'en4', th: 'energy',
  q: { ko: '쉬는 날, 나는 어떻게 쉬나요?', en: 'On a day off, how do you rest?', ja: '休みの日、どう休む？', zh: '休息日，你怎么休息？' },
  o: [
    { m: 'leap', l: { ko: '밖으로 나가요', en: 'I go out', ja: '外へ出る', zh: '出门' },
      p: { ko: '밖으로 나가야 쉬는 사람은 기운이 열려 있을 때 회복돼요. 그건 좋은 방식이에요. 다만 쉬는 날에도 일정을 꽉 채우면 쉰 게 아니에요. 오늘은 한 곳만 정하고 나머지는 비워 두세요.', en: 'You recover when energy is open, so going out is your rest. A day packed with plans is not rest, though. Pick one place today and leave the rest empty.', ja: '外に出て休む人は、気が開いているとき回復します。いい方法です。ただ休みの日も予定で埋めると休んだことになりません。今日は一か所だけ決めて、残りは空けておきましょう。', zh: '要出门才休息的人，气打开时才恢复，这是好方式。可休息日也排满，就不算休。今天只定一个地方，其余空着。' } },
    { m: 'rest', l: { ko: '집에서 푹 쉬어요', en: 'I stay in and rest', ja: '家でゆっくり', zh: '在家好好歇' },
      p: { ko: '집에서 쉬는 사람은 자기 회복법을 정확히 아는 사람이에요. 그 감각을 믿어도 돼요. 다만 하루 종일 누워 있으면 오히려 더 무거워질 때가 있어요. 오늘은 창문을 열고 10분만 햇빛을 쬐어 보세요.', en: 'Resting at home means you know your own recovery well, and you can trust that. Lying down all day sometimes feels heavier. Open the window and take ten minutes of sun today.', ja: '家で休む人は、自分の回復法を正確に知っています。その感覚を信じていい。ただ一日中横になると、かえって重くなることもあります。今日は窓を開けて10分だけ陽を浴びましょう。', zh: '在家休息的人，很清楚自己的恢复法，可以信这份感觉。可躺一整天，有时反而更沉。今天开窗晒十分钟太阳。' } },
    { m: 'hold', l: { ko: '밀린 일을 해요', en: 'I catch up on chores', ja: 'たまったことを片づける', zh: '补上落下的事' },
      p: { ko: '쉬는 날 밀린 일을 하는 사람은 책임감이 강해요. 그 마음이 집안을 지켜 왔어요. 다만 일요일 밤에 지쳐 있으면 월요일이 더 무거워져요. 오늘은 밀린 일 절반만 하고 나머지 절반은 쉬세요.', en: 'Catching up on chores shows strong responsibility, and that has kept the household going. If you are worn out on Sunday night, Monday weighs more. Do half today and rest the other half.', ja: '休みの日にたまったことを片づける人は責任感が強いです。その心が家を守ってきました。ただ日曜の夜に疲れていると月曜が重くなります。今日は半分だけして、残りは休みましょう。', zh: '休息日补事情的人，责任感很强，这份心撑着家。可周日晚上累着，周一会更沉。今天做一半，另一半拿来歇。' } },
    { m: 'tell', l: { ko: '사람을 만나요', en: 'I meet people', ja: '人に会う', zh: '见人' },
      p: { ko: '사람을 만나며 충전하는 사람은 관계가 에너지원이에요. 그건 아주 자연스러운 방식이에요. 다만 만나고 나서 지치는 사람이 있다면, 그 사람과의 시간은 조금 줄여도 괜찮아요.', en: 'Recharging through people makes relationships your energy source — very natural. If someone leaves you drained, it is okay to give that person less time.', ja: '人に会って充電する人は、関係がエネルギー源です。とても自然な方法。ただ会ったあと疲れる人がいるなら、その人との時間は少し減らしても大丈夫です。', zh: '靠见人充电的人，关系就是能量来源，这很自然。可如果有人见完让你累，给那个人的时间少一点也没关系。' } }
  ]
},
{
  id: 'en5', th: 'energy',
  q: { ko: '물은 하루에 얼마나 마시나요?', en: 'How much water do you drink a day?', ja: '一日に水はどれくらい飲む？', zh: '一天喝多少水？' },
  o: [
    { m: 'care', l: { ko: '자주 마시는 편이에요', en: 'I drink often', ja: 'よく飲むほう', zh: '常常喝' },
      p: { ko: '물을 잘 챙기는 사람은 몸의 기본을 지키는 사람이에요. 그 작은 습관이 하루의 컨디션을 크게 바꿔요. 오늘은 한 잔 마실 때 스스로에게 “잘하고 있어”라고 말해 주세요.', en: 'Keeping up with water means you protect the basics, and that small habit changes the whole day’s condition. Today, when you drink, tell yourself “you are doing well.”', ja: '水をきちんと飲む人は、体の基本を守る人です。その小さな習慣が一日の調子を大きく変えます。今日は一杯飲むとき、自分に「よくやってる」と言ってあげましょう。', zh: '会记得喝水，你在守住身体的基本，这个小习惯会大幅改变一天的状态。今天喝水时对自己说一句“做得不错”。' } },
    { m: 'watch', l: { ko: '거의 안 마셔요', en: 'Almost none', ja: 'ほとんど飲まない', zh: '几乎不喝' },
      p: { ko: '물을 잊는 사람은 대개 머릿속이 늘 바빠요. 목마름을 느끼기 전에 이미 몸은 기다리고 있어요. 오늘은 눈에 보이는 곳에 물 한 병을 두고, 보일 때마다 한 모금만 마셔 보세요.', en: 'Forgetting water usually means your head is always busy; the body waits before you feel thirst. Put a bottle in sight today and take one sip whenever you see it.', ja: '水を忘れる人は、だいたい頭の中がいつも忙しいです。喉の渇きを感じる前から体は待っています。今日は見える場所に水を一本置き、目に入るたびに一口飲みましょう。', zh: '忘记喝水的人，脑子里总是很忙。你还没觉得渴，身体已经在等。今天把一瓶水放在看得见的地方，看到就喝一口。' } },
    { m: 'leap', l: { ko: '커피로 대신해요', en: 'Coffee instead', ja: 'コーヒーで代わりに', zh: '用咖啡代替' },
      p: { ko: '커피로 하루를 여는 사람은 집중의 스위치를 잘 알아요. 그 감각은 유용해요. 다만 물 대신 커피만 마시면 저녁의 잠이 얇아져요. 오늘은 커피 옆에 물 한 잔을 함께 두세요.', en: 'Opening the day with coffee means you know your focus switch — useful. Coffee instead of water thins your sleep at night, though. Put a glass of water beside the cup today.', ja: 'コーヒーで一日を開く人は、集中のスイッチをよく知っています。便利な感覚です。ただ水の代わりにコーヒーだけだと、夜の眠りが浅くなります。今日はコーヒーの隣に水を一杯置きましょう。', zh: '用咖啡打开一天的人，很懂自己的专注开关，这很有用。可只喝咖啡不喝水，晚上的睡眠会变薄。今天在咖啡旁边放一杯水。' } },
    { m: 'hold', l: { ko: '생각날 때만 마셔요', en: 'Only when I remember', ja: '思い出したときだけ', zh: '想起来才喝' },
      p: { ko: '생각날 때 마시는 건 나쁘지 않아요. 다만 바쁜 날일수록 생각이 잘 안 나요. 오늘은 휴대폰 알람을 두 번만 맞춰 두세요. 그 두 번이면 충분해요.', en: 'Drinking when you remember is fine, but on busy days you rarely remember. Set two phone alarms today; two is enough.', ja: '思い出したとき飲むのは悪くありません。ただ忙しい日ほど思い出せません。今日はスマホのアラームを二回だけ設定しましょう。二回で十分です。', zh: '想起来才喝也没关系，可越忙越想不起来。今天只设两次手机提醒，两次就够。' } }
  ]
},
{
  id: 'en6', th: 'energy',
  q: { ko: '잠들기 전 마지막으로 하는 일은요?', en: 'What is the last thing you do before sleep?', ja: '寝る前に最後にすることは？', zh: '睡前最后一件事是？' },
  o: [
    { m: 'rest', l: { ko: '책이나 영상을 봐요', en: 'A book or a show', ja: '本や動画', zh: '看书或看视频' },
      p: { ko: '잠들기 전 이야기에 잠기는 건 마음을 부드럽게 닫는 방법이에요. 그 시간이 하루의 끝을 만들어요. 다만 이야기가 너무 재미있으면 잠이 밀려요. 오늘은 한 편만 보고 끄는 연습을 해 보세요.', en: 'Sinking into a story before sleep closes the mind gently, and it gives the day its ending. Too good a story pushes sleep away. Practise watching one and turning it off tonight.', ja: '寝る前に物語に浸るのは、心をやわらかく閉じる方法です。その時間が一日の終わりを作ります。ただ面白すぎると眠りが押されます。今夜は一本だけ見て消す練習をしましょう。', zh: '睡前沉进故事里，是把心轻轻合上的办法，那段时间给一天收尾。可故事太好，会挤走睡眠。今晚练习只看一集就关。' } },
    { m: 'watch', l: { ko: '휴대폰을 봐요', en: 'My phone', ja: 'スマホ', zh: '看手机' },
      p: { ko: '잠들기 전 휴대폰은 하루를 정리하는 나름의 방식이에요. 다만 화면의 빛은 잠을 조금 늦춰요. 오늘은 자기 30분 전에 화면 밝기를 낮추고, 마지막 10분은 내려놓아 보세요.', en: 'The phone before sleep is your way of closing the day, though its light delays sleep a little. Tonight, dim the screen thirty minutes before bed and put it down for the last ten.', ja: '寝る前のスマホは、一日を整理する自分なりの方法です。ただ画面の光は眠りを少し遅らせます。今夜は寝る30分前に明るさを落とし、最後の10分は置いてみましょう。', zh: '睡前看手机，是你收尾一天的方式，只是屏幕的光会把睡意推晚一点。今晚睡前半小时调暗，最后十分钟放下。' } },
    { m: 'hold', l: { ko: '내일 준비를 해요', en: 'I prepare tomorrow', ja: '明日の準備', zh: '准备明天' },
      p: { ko: '내일을 준비하고 눕는 사람은 아침이 편해요. 그 습관이 하루를 두 번 편하게 해요. 다만 준비가 길어지면 잠이 줄어요. 오늘은 세 가지만 준비하고 멈춰 보세요.', en: 'Preparing tomorrow makes mornings easy, and that habit eases the day twice. Long preparation costs sleep. Prepare three things today and stop.', ja: '明日を準備して横になる人は、朝が楽です。その習慣が一日を二度楽にします。ただ準備が長いと眠りが減ります。今日は三つだけ用意してやめましょう。', zh: '准备好明天再躺下，早上会轻松，这个习惯让一天松两次。可准备太长会少睡。今天只准备三样就停。' } },
    { m: 'tell', l: { ko: '누군가와 이야기를 나눠요', en: 'I talk with someone', ja: '誰かと話す', zh: '和人聊几句' },
      p: { ko: '잠들기 전 대화가 하루를 닫아 주는 사람은 관계가 안식처예요. 그 대화는 좋은 이불 같아요. 다만 무거운 이야기는 아침으로 미뤄 주세요. 오늘은 가벼운 이야기만 나눠 보세요.', en: 'If a conversation closes your day, relationships are your resting place, and that talk is a warm blanket. Leave heavy topics for morning; keep tonight light.', ja: '寝る前の会話が一日を閉じてくれる人は、関係が安らぎの場です。その会話はいい布団のようです。ただ重い話は朝に回してください。今夜は軽い話だけにしましょう。', zh: '睡前的对话能替你收尾一天，关系就是你的安处，那段话像一床好被子。重的话题留到早上，今晚只聊轻的。' } }
  ]
},
{
  id: 'en7', th: 'energy',
  q: { ko: '몸이 보내는 신호를, 나는 어떻게 대하나요?', en: 'How do you treat your body’s signals?', ja: '体の合図に、どう応える？', zh: '身体的信号，你怎么对待？' },
  o: [
    { m: 'care', l: { ko: '바로 듣는 편이에요', en: 'I listen right away', ja: 'すぐ聞く', zh: '马上听' },
      p: { ko: '몸의 신호를 바로 듣는 사람은 오래 건강하게 일해요. 그 감각이 가장 좋은 보험이다. 오늘은 그 신호 중 하나에 조금 더 친절하게 답해 주세요. 물, 잠, 스트레칭, 무엇이든 좋아요.', en: 'Listening right away keeps you working well for longer — that sense is the best insurance. Answer one signal a little more kindly today: water, sleep, stretching, anything.', ja: '体の合図をすぐ聞く人は、長く元気に働けます。その感覚がいちばんの保険です。今日はその合図の一つにもう少しやさしく応えてあげましょう。水でも睡眠でもストレッチでも。', zh: '马上听见身体的信号，你能长久地做下去，这份感觉是最好的保险。今天对其中一个信号再温柔一点回应：水、睡眠、伸展，都行。' } },
    { m: 'hold', l: { ko: '조금 참아요', en: 'I hold on a while', ja: '少し我慢する', zh: '先忍一下' },
      p: { ko: '조금 참는 건 강한 거예요. 다만 참는 일이 반복되면 몸이 더 크게 말해요. 오늘은 참은 횟수를 세어 보세요. 세 번이 넘으면 그때는 쉬어야 할 신호예요.', en: 'Holding on a while is strength, but repeated holding makes the body speak louder. Count how many times you hold on today; past three, it is a signal to rest.', ja: '少し我慢するのは強さです。ただ我慢が重なると、体はもっと大きく語ります。今日は我慢した回数を数えてみましょう。三回を超えたら休む合図です。', zh: '忍一下是坚强，可忍得多了，身体会说得更响。今天数一数你忍了几次；超过三次，就是该歇的信号。' } },
    { m: 'leap', l: { ko: '일단 밀고 나가요', en: 'I push through', ja: 'とりあえず押し進む', zh: '先顶过去' },
      p: { ko: '밀고 나가는 힘 덕분에 지금까지 많은 일을 해냈어요. 그 힘은 분명 무기예요. 다만 몸은 마지막까지 참다가 한 번에 무너져요. 오늘은 일을 마치고 10분만 아무것도 하지 말고 앉아 있어 주세요.', en: 'Your drive has carried you through a lot, and it is a real weapon. The body endures to the end and then breaks at once. After work today, sit and do nothing for ten minutes.', ja: '押し進める力のおかげで、これまで多くのことを成し遂げました。それは確かな武器です。ただ体は最後までこらえて、一度に崩れます。今日は仕事のあと10分だけ何もせず座っていてください。', zh: '这股推力让你做成了很多事，是真正的武器。可身体会忍到最后，然后一起塌。今天做完事，坐着什么都不做十分钟。' } },
    { m: 'watch', l: { ko: '나중에 보려고 미뤄요', en: 'I put it off for later', ja: 'あとで見ようと延ばす', zh: '想着以后再看' },
      p: { ko: '신호를 미뤄 두는 사람은 지금 해야 할 일이 많다는 뜻이에요. 다만 몸의 신호는 미룰수록 커져요. 오늘은 미뤄 둔 신호 하나만 골라, 예약이든 휴식이든 작은 답을 해 주세요.', en: 'Postponing signals means you have a lot to do right now, but body signals grow the longer they wait. Pick one postponed signal today and answer it small — a booking or a rest.', ja: '合図を先延ばしにするのは、今やることが多いからです。ただ体の合図は延ばすほど大きくなります。今日は延ばしていた合図を一つ選び、予約でも休息でも小さく応えてあげましょう。', zh: '把信号往后放，说明你现在事情多。可身体的信号越拖越大。今天挑一个拖着的信号，给个小回应：预约也好，休息也好。' } }
  ]
},
{
  id: 'en8', th: 'energy',
  q: { ko: '지금 나에게 가장 필요한 회복은 무엇인가요?', en: 'What recovery do you need most now?', ja: '今いちばん必要な回復は？', zh: '现在你最需要的恢复是？' },
  o: [
    { m: 'rest', l: { ko: '푹 자는 것이요', en: 'A deep sleep', ja: 'しっかり眠ること', zh: '好好睡一觉' },
      p: { ko: '잠이 필요하다고 느끼는 건 몸이 정확하게 말하고 있는 거예요. 오늘은 잠을 최우선으로 두어도 괜찮아요. 잠 하나로 절반은 해결되는 날이 있어요.', en: 'Feeling that you need sleep means your body is speaking precisely. Put sleep first today; there are days when sleep solves half of it.', ja: '眠りが必要だと感じるのは、体が正確に話しているからです。今日は睡眠を最優先にしても大丈夫。眠りだけで半分解決する日があります。', zh: '觉得需要睡，是身体在准确说话。今天把睡眠放第一也没关系，有时睡一觉就解一半。' } },
    { m: 'leap', l: { ko: '몸을 움직이는 것이요', en: 'Moving my body', ja: '体を動かすこと', zh: '动一动身体' },
      p: { ko: '움직임이 필요하다는 감각은 기운이 아직 살아 있다는 뜻이에요. 오늘은 15분만 걷거나 가볍게 몸을 펴 보세요. 회복은 멈추는 것만이 아니라 흐르게 하는 것이기도 해요.', en: 'Feeling that you need movement means your energy is still alive. Walk or stretch lightly for fifteen minutes today; recovery is not only stopping, it is also letting things flow.', ja: '動きが必要だという感覚は、気がまだ生きている証拠です。今日は15分だけ歩くか軽く伸ばしましょう。回復は止まることだけでなく、流すことでもあります。', zh: '觉得需要动，是气还活着。今天走十五分钟或轻轻伸展；恢复不只是停下，也是让东西流动。' } },
    { m: 'tell', l: { ko: '사람과 연결되는 것이요', en: 'Connecting with people', ja: '人とつながること', zh: '和人有连接' },
      p: { ko: '사람이 필요하다고 느끼는 건 마음이 관계로 회복되는 사람이라는 뜻이에요. 그건 약함이 아니에요. 오늘은 편한 사람 한 명에게 먼저 연락해 보세요. 길게 말하지 않아도 돼요.', en: 'Needing people means your heart recovers through connection — not a weakness. Reach out to one comfortable person today; you do not need to talk long.', ja: '人が必要だと感じるのは、心が関係で回復する人だという意味です。弱さではありません。今日は楽な人ひとりに先に連絡してみましょう。長く話さなくていいです。', zh: '觉得需要人，说明你的心靠连接恢复，那不是软弱。今天先联系一个让你自在的人，不必聊很久。' } },
    { m: 'watch', l: { ko: '혼자만의 시간이요', en: 'Time alone', ja: 'ひとりの時間', zh: '独处的时间' },
      p: { ko: '혼자만의 시간이 필요하다는 건 사람에게 지친 게 아니라, 나를 다시 만나고 싶다는 뜻이에요. 오늘은 30분만 혼자 조용히 있어 보세요. 그 시간이 사람을 다시 만날 힘을 만들어요.', en: 'Needing time alone means you are not tired of people but want to meet yourself again. Take thirty quiet minutes alone today; that time builds the strength to meet people again.', ja: 'ひとりの時間が必要なのは、人に疲れたのではなく、もう一度自分に会いたいからです。今日は30分だけひとり静かに過ごしましょう。その時間が、また人に会う力を生みます。', zh: '需要独处，不是对人了累，是想再见到自己。今天一个人安静三十分钟，那段时间会养出再见人的力气。' } }
  ]
}
);
/* 매일 한 줄 질문 — 07 전환·선택 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'ch1', th: 'change',
  q: { ko: '지금 나는 어디쯤 서 있다고 느끼나요?', en: 'Where do you feel you are standing now?', ja: '今、自分はどこに立っていると感じる？', zh: '现在，你觉得自己站在哪里？' },
  o: [
    { m: 'leap', l: { ko: '무언가를 시작하는 자리요', en: 'At a beginning', ja: '何かを始める場所', zh: '在某个开始' },
      p: { ko: '시작하는 자리에 있다고 느끼는 건 이미 마음이 움직였다는 뜻이에요. 그 감각을 오래 붙잡아 두세요. 오늘은 시작하고 싶은 것의 첫 문장을 적어 보세요.', en: 'Feeling at a beginning means your heart has already moved — hold on to that sense. Write the first sentence of what you want to start today.', ja: '始まりの場所にいると感じるのは、もう心が動いた証拠です。その感覚を長く持っていてください。今日は始めたいことの最初の一文を書きましょう。', zh: '觉得自己在开始的位置，说明心已经动了，把这份感觉握久一点。今天写下你想开始的那件事的第一句。' } },
    { m: 'watch', l: { ko: '가운데쯤이요', en: 'In the middle', ja: '真ん中あたり', zh: '在中间' },
      p: { ko: '가운데에 있다는 감각은 지루함이 아니라 깊이 들어간 증거예요. 중간은 늘 가장 조용해요. 오늘은 끝이 아니라 지금까지 온 거리를 한 번 세어 보세요.', en: 'Being in the middle is not boredom but proof of depth; the middle is always the quietest part. Count the distance you have come, not the distance left.', ja: '真ん中にいる感覚は退屈ではなく、深く入った証拠です。中ほどはいつもいちばん静か。今日は残りではなく、ここまで来た距離を数えてみましょう。', zh: '在中间不是无聊，是走深了。中段总是最安静。今天数一数已经走过的路，不是剩下的。' } },
    { m: 'hold', l: { ko: '거의 다 왔어요', en: 'Nearly there', ja: 'もうすぐそこ', zh: '快到终点' },
      p: { ko: '거의 다 왔다고 느끼는 사람은 오래 버텨 온 사람이에요. 마지막 구간은 가장 조용하고 가장 어려워요. 오늘은 마무리에 쓸 힘을 조금 남겨 두세요.', en: 'Feeling nearly there means you have endured a long way; the final stretch is the quietest and hardest. Keep a little strength for the finish today.', ja: 'もうすぐだと感じる人は、長く耐えてきた人です。最後の区間は静かで、いちばん難しい。今日は仕上げに使う力を少し残しておきましょう。', zh: '觉得快到了，说明你已经撑了很久。最后一段最安静也最难。今天给收尾留一点力气。' } },
    { m: 'rest', l: { ko: '잠시 쉬어 가는 자리요', en: 'Taking a pause', ja: 'しばし休む場所', zh: '在歇一歇' },
      p: { ko: '쉬어 가는 자리에 있다고 느끼는 건 멈춘 게 아니라 숨을 고르는 중이라는 뜻이에요. 그 시간은 낭비가 아니에요. 오늘은 쉬는 동안 하고 싶은 것 하나만 적어 두세요.', en: 'Feeling you are taking a pause means you are catching your breath, not stopped; that time is not waste. Write one thing you want to do while resting.', ja: '休む場所にいると感じるのは、止まったのではなく呼吸を整えている最中だということ。その時間は無駄ではありません。今日は休んでいる間にしたいことを一つ書きましょう。', zh: '觉得在歇，不是停了，是在换气，那段时间不是浪费。今天在歇的时候，写一件你想做的事。' } }
  ]
},
{
  id: 'ch2', th: 'change',
  q: { ko: '지금 가장 바꾸고 싶은 것은 무엇인가요?', en: 'What do you most want to change now?', ja: '今いちばん変えたいことは？', zh: '现在最想改变的是？' },
  o: [
    { m: 'leap', l: { ko: '일이요', en: 'My work', ja: '仕事', zh: '工作' },
      p: { ko: '일을 바꾸고 싶은 마음은 지금의 나를 더 쓰고 싶다는 뜻이에요. 그건 좋은 신호예요. 오늘은 바꾸고 싶은 이유를 “싫어서”가 아니라 “원해서”로 한 줄 적어 보세요. 그 문장이 방향을 잡아 줘요.', en: 'Wanting to change work means you want more of yourself used — a good sign. Write the reason today not as “because I hate it” but “because I want this.” That sentence sets the direction.', ja: '仕事を変えたい気持ちは、今の自分をもっと使われたいという意味です。良い合図。今日は理由を「嫌だから」ではなく「こうしたいから」で一行書きましょう。その文が方向を決めます。', zh: '想换工作，是想让现在的自己被用得更多，这是好信号。今天把理由写成“因为我想要”而不是“因为我讨厌”，那句话会定方向。' } },
    { m: 'watch', l: { ko: '사는 곳이요', en: 'Where I live', ja: '住む場所', zh: '住的地方' },
      p: { ko: '사는 곳을 바꾸고 싶다는 건 지금의 삶을 다시 그리고 싶다는 뜻이에요. 큰 결정이니 서두를 필요 없어요. 오늘은 지금 집에서 가장 좋은 점 세 개를 적어 보세요. 남길 것과 바꿀 것이 보여요.', en: 'Wanting to change where you live means you want to redraw your life; it is a big decision, no rush. Write three best things about your home today — what to keep and what to change becomes visible.', ja: '住む場所を変えたいのは、今の暮らしを描き直したいからです。大きな決断なので急がなくていい。今日は今の家のいいところを三つ書きましょう。残すものと変えるものが見えます。', zh: '想换住的地方，是想重画现在的生活。这是大决定，不必急。今天写下现在住处最好的三点，就能看出哪些留、哪些换。' } },
    { m: 'tell', l: { ko: '관계요', en: 'A relationship', ja: '関係', zh: '某段关系' },
      p: { ko: '관계를 바꾸고 싶은 마음은 그 관계를 아직 놓고 싶지 않다는 뜻이에요. 오늘은 그 사람에게 바라는 것을 비난 없이 한 문장으로 적어 보세요. 그 문장이 대화의 시작이 돼요.', en: 'Wanting to change a relationship means you are not ready to let it go. Write one sentence of what you hope for, without blame, today; that sentence starts the conversation.', ja: '関係を変えたい気持ちは、まだ手放したくないという意味です。今日はその人に望むことを、責めずに一文で書いてみましょう。その文が会話の始まりになります。', zh: '想改变一段关系，说明你还不想放下它。今天把你对那个人的期待，不责备地写成一句，那句话就是对话的开始。' } },
    { m: 'hold', l: { ko: '내 습관이요', en: 'A habit of mine', ja: '自分の習慣', zh: '自己的习惯' },
      p: { ko: '습관을 바꾸고 싶다면 이미 나를 잘 관찰하고 있는 거예요. 그 관찰이 절반이에요. 오늘은 그 습관이 나를 도와주는 점도 하나 적어 보세요. 미워하지 않아야 오래 바꿀 수 있어요.', en: 'Wanting to change a habit means you have observed yourself well already — half the work. Write one way that habit helps you too; you can only change what you do not hate.', ja: '習慣を変えたいなら、もう自分をよく観察しています。それが半分です。今日はその習慣が自分を助けている点も一つ書きましょう。嫌わないほうが長く変えられます。', zh: '想改一个习惯，说明你已经在好好观察自己，那是一半。今天也写下这个习惯帮到你的地方；不讨厌它，才改得久。' } }
  ]
},
{
  id: 'ch3', th: 'change',
  q: { ko: '그만둘까 고민되는 것이 있나요?', en: 'Is there something you think of quitting?', ja: 'やめようか迷っていることは？', zh: '有想放下的事吗？' },
  o: [
    { m: 'leap', l: { ko: '일이요', en: 'My work', ja: '仕事', zh: '工作' },
      p: { ko: '그만두고 싶은 마음이 오래 머문다면 그건 이미 답에 가까워요. 다만 그만두는 이유가 “더 하고 싶은 것”인지 “지금이 힘들어서”인지 구분해 보세요. 오늘은 그 둘을 따로 적어 보세요.', en: 'If the wish to quit has stayed a long time, you are close to an answer. Separate whether the reason is “something I want more” or “this is hard now.” Write the two apart today.', ja: 'やめたい気持ちが長く居座るなら、もう答えに近いです。ただ理由が「もっとやりたいこと」か「今がつらいから」かを分けましょう。今日はその二つを別々に書きましょう。', zh: '想放下的念头待了很久，说明离答案不远了。分开看：理由是“有更想做的”，还是“现在太难受”。今天两边各写一行。' } },
    { m: 'tell', l: { ko: '관계예요', en: 'A relationship', ja: '関係', zh: '某段关系' },
      p: { ko: '관계를 그만두고 싶은 마음은 대개 지친 마음이 보내는 신호예요. 그건 끝내라는 뜻이 아닐 수 있어요. 오늘은 그 관계에서 “이건 안 된다”는 선 하나만 정해 보세요. 끝내기 전에 선을 그어 보는 거예요.', en: 'Wanting to end a relationship is usually a tired heart signalling, not always a call to finish it. Set one line today — “this I cannot accept” — and draw it before you end anything.', ja: '関係をやめたい気持ちは、たいてい疲れた心の合図です。終わりにしてという意味ではないかもしれません。今日はその関係で「これは無理」という線を一つだけ決めましょう。終える前に線を引いてみるのです。', zh: '想结束一段关系，多半是累的心在发信号，不一定是要结束。今天先在这段关系里定一条线：“这个我接受不了。”在结束之前先画线。' } },
    { m: 'hold', l: { ko: '오래된 습관이요', en: 'An old habit', ja: '古い習慣', zh: '旧习惯' },
      p: { ko: '오래된 습관을 그만두고 싶은 건 성장하고 있다는 증거예요. 다만 오래된 습관은 나를 지켜 온 방식이기도 해요. 오늘은 그 습관이 하던 역할을 무엇이 대신할 수 있는지 한 줄 적어 보세요.', en: 'Wanting to drop an old habit is proof of growth — but that habit has also been a way of protecting you. Write one line today on what could take over its role.', ja: '古い習慣をやめたいのは成長の証拠です。ただ古い習慣は自分を守る方法でもありました。今日はその習慣の役割を何が代われるか、一行書いてみましょう。', zh: '想放下旧习惯，是长大的证据。可旧习惯也是护着你的方式。今天写一行：它的作用，可以由什么来接。' } },
    { m: 'watch', l: { ko: '없어요, 지금은 이어 갈래요', en: 'Nothing — I will keep going', ja: 'ない、今は続ける', zh: '没有，现在想继续' },
      p: { ko: '지금은 이어 가겠다는 마음도 분명한 선택이에요. 멈추지 않는 것도 용기예요. 오늘은 이어 가는 이유를 한 줄 적어 보세요. 힘든 날 그 문장이 나를 붙잡아 줘요.', en: 'Choosing to keep going is a clear choice too; not stopping is also courage. Write one line on why you continue today — that sentence holds you on a hard day.', ja: '今は続けるという選択も、はっきりした決断です。止まらないことも勇気。今日は続ける理由を一行書きましょう。つらい日にその文が自分をつかまえてくれます。', zh: '现在想继续，也是清楚的选择。不停下也需要勇气。今天写一行你继续的理由，难熬的日子那句话会抓住你。' } }
  ]
},
{
  id: 'ch4', th: 'change',
  q: { ko: '새로운 시작 앞에서, 내가 먼저 하는 것은요?', en: 'Before a new start, what do you do first?', ja: '新しい始まりの前、まずすることは？', zh: '新的开始之前，你先做什么？' },
  o: [
    { m: 'leap', l: { ko: '일단 시작해요', en: 'I just start', ja: 'とりあえず始める', zh: '先开始' },
      p: { ko: '먼저 시작하는 사람은 길을 걸으면서 찾아요. 그 실행력이 많은 문을 열어 왔어요. 다만 시작한 것을 세 개까지만 유지해 보세요. 셋을 넘으면 어느 것도 끝나지 않아요.', en: 'Starting first means you find the way while walking, and that drive has opened many doors. Keep only three starts going at once; past three, none of them finish.', ja: '先に始める人は、歩きながら道を見つけます。その実行力が多くの扉を開いてきました。ただ始めたものは三つまでにしましょう。三つを超えるとどれも終わりません。', zh: '先开始的人，边走边找路，这份行动力开过很多门。只是同时只留三个开始；超过三个，哪个都收不了尾。' } },
    { m: 'watch', l: { ko: '준비부터 해요', en: 'I prepare first', ja: 'まず準備する', zh: '先做准备' },
      p: { ko: '준비를 먼저 하는 사람은 실패를 줄이는 힘이 있어요. 그 꼼꼼함이 나를 지켜 왔어요. 다만 준비가 끝나는 날은 잘 오지 않아요. 오늘은 “이 정도면 시작”이라는 기준을 정해 보세요.', en: 'Preparing first cuts failure, and that care has protected you. The day preparation ends rarely comes, though. Set a “good enough to start” line today.', ja: '準備を先にする人は、失敗を減らす力があります。その丁寧さが自分を守ってきました。ただ準備が終わる日はなかなか来ません。今日は「ここまでで始める」基準を決めましょう。', zh: '先做准备，能减少失败，这份细致一直在护着你。可“准备好”的那天很少来。今天定一条“到这儿就出发”的线。' } },
    { m: 'rest', l: { ko: '조금 미뤄요', en: 'I delay a little', ja: '少し先延ばしにする', zh: '往后放一放' },
      p: { ko: '시작을 미루는 마음은 준비가 덜 됐다는 신호일 수 있어요. 그 마음을 무시하지 마세요. 다만 미루는 기간을 정해 두면 마음이 편해져요. 오늘은 “일주일 뒤에 시작”처럼 날짜를 적어 보세요.', en: 'Delaying can signal you are not ready — do not ignore it. Setting an end to the delay eases the mind. Write a date today, like “start in a week.”', ja: '始まりを延ばす心は、準備が足りない合図かもしれません。その気持ちを無視しないでください。ただ延ばす期間を決めると心が楽になります。今日は「一週間後に始める」のように日付を書きましょう。', zh: '推迟开始，可能是还没准备好，别忽视它。给推迟定个期限，心会松。今天写个日期，比如“一周后开始”。' } },
    { m: 'tell', l: { ko: '누군가와 상의해요', en: 'I talk it over', ja: '誰かに相談する', zh: '和人商量' },
      p: { ko: '시작 전에 사람과 상의하는 건 혼자 결정하지 않으려는 지혜예요. 좋은 조언을 얻는 사람이에요. 다만 결정은 내 삶의 주인인 내가 해요. 오늘은 상의한 뒤 “내가 원하는 것”을 한 줄 적어 보세요.', en: 'Talking it over before starting is wisdom about not deciding alone, and you do get good advice. Still, the owner of your life decides. After asking today, write one line of what you want.', ja: '始める前に人と相談するのは、ひとりで決めない知恵です。いい助言を得る人でもあります。ただ決めるのは自分の人生の主人である自分。今日は相談したあと「自分が望むこと」を一行書きましょう。', zh: '开始前和人商量，是不一个人定的智慧，你也确实能得到好建议。但决定的还是你。今天问完之后，写一行“我想要什么”。' } }
  ]
},
{
  id: 'ch5', th: 'change',
  q: { ko: '선택의 기로에서, 나는 어떻게 정하나요?', en: 'At a crossroads, how do you decide?', ja: '選択の岐路で、どう決める？', zh: '站在岔路口，你怎么定？' },
  o: [
    { m: 'leap', l: { ko: '빨리 정해요', en: 'I decide fast', ja: '早く決める', zh: '很快定下' },
      p: { ko: '빨리 정하는 사람은 결정의 무게를 오래 들지 않아요. 그 결단력이 기회를 잡아요. 다만 급한 결정일수록 하루의 여백이 값을 지켜 줘요. 오늘은 큰 선택 하나에 하루만 두어 보세요.', en: 'Deciding fast means you do not carry the weight long, and that decisiveness catches chances. For big choices, a day of margin protects the value. Give one big choice a day today.', ja: '早く決める人は、決断の重さを長く持ちません。その決断力がチャンスをつかみます。ただ急ぐ決断ほど、一日の余白が値を守ります。今日は大きな選択に一日だけ置いてみましょう。', zh: '定得快，你不会长时间背着决定的重量，这份果断抓住机会。可越大的选择，留一天余白越值。今天给一个大选择留一天。' } },
    { m: 'watch', l: { ko: '끝까지 비교해요', en: 'I compare to the end', ja: '最後まで比べる', zh: '比到最后' },
      p: { ko: '끝까지 비교하는 사람은 후회를 줄이는 힘이 있어요. 그 꼼꼼함이 큰 실수를 막아 왔어요. 다만 비교가 길어지면 남는 건 피로예요. 오늘은 비교 기준 세 개만 정하고, 그 셋으로만 골라 보세요.', en: 'Comparing to the end cuts regret, and that care has prevented big mistakes. Long comparison leaves only fatigue. Set three criteria today and choose by those three only.', ja: '最後まで比べる人は、後悔を減らす力があります。その丁寧さが大きな失敗を防いできました。ただ比較が長引くと残るのは疲れだけ。今日は基準を三つだけ決め、その三つで選びましょう。', zh: '比到最后，你能减少后悔，这份细致挡过大错。可比较拉长，剩下的只有累。今天只定三个标准，用这三个来选。' } },
    { m: 'hold', l: { ko: '직감으로 정해요', en: 'I go with my gut', ja: '直感で決める', zh: '凭直觉定' },
      p: { ko: '직감으로 정하는 사람은 오래 쌓아 온 감각을 믿어요. 그 감각은 대개 정확해요. 다만 직감이 두려움인지 진심인지 가끔 확인해 주세요. 오늘은 정한 뒤 “이유”를 한 줄 적어 보세요.', en: 'Going with your gut trusts a sense built over years, and it is usually accurate. Occasionally check whether it is fear or truth. After deciding today, write the reason in one line.', ja: '直感で決める人は、長く積んだ感覚を信じています。その感覚はたいてい正確です。ただ直感が恐れなのか本心なのか、ときどき確かめてください。今日は決めたあと「理由」を一行書きましょう。', zh: '凭直觉定，你信的是积累很久的感觉，它通常很准。偶尔确认一下：这是怕，还是真心。今天定完后，把理由写一行。' } },
    { m: 'tell', l: { ko: '사람에게 물어봐요', en: 'I ask people', ja: '人に聞く', zh: '问别人' },
      p: { ko: '사람에게 묻는 건 혼자 책임지지 않으려는 마음이에요. 여러 의견에서 좋은 것을 고르는 재능이 있어요. 다만 답이 많을수록 흔들려요. 오늘은 가장 나를 아는 한 사람에게만 물어보세요.', en: 'Asking shares the weight, and you are good at picking the best from many opinions. Too many answers shake you. Ask only the one person who knows you best today.', ja: '人に聞くのは、ひとりで背負わない心です。多くの意見から良いものを選ぶ才能があります。ただ答えが多いほど揺れます。今日はいちばん自分を知る人ひとりにだけ聞きましょう。', zh: '问别人，是不想一个人扛。你很会从很多意见里挑出好的。可答案越多越晃。今天只问最了解你的那一个。' } }
  ]
},
{
  id: 'ch6', th: 'change',
  q: { ko: '후회되는 선택이 있다면, 지금 어떤가요?', en: 'A choice you regret — how does it feel now?', ja: '後悔する選択があるなら、今は？', zh: '有后悔的选择的话，现在怎么样？' },
  o: [
    { m: 'hold', l: { ko: '자주 떠올라요', en: 'It comes back often', ja: 'よく思い出す', zh: '常常想起来' },
      p: { ko: '후회가 자주 떠오르는 건 그만큼 그때의 내가 진심이었다는 뜻이에요. 그 기억은 나를 가르치는 선생님이에요. 오늘은 후회에서 “배운 것” 한 줄만 적어 보세요. 나머지는 내려놓아도 돼요.', en: 'Regret returning often means you were sincere then; that memory is a teacher. Write one line of what you learned from it today — you may put the rest down.', ja: '後悔がよく浮かぶのは、それだけあのときの自分が本気だったからです。その記憶は先生です。今日は後悔から「学んだこと」を一行だけ書きましょう。残りは下ろしていいです。', zh: '后悔常回来，说明当时的你很真心，那段记忆是老师。今天只写一行从中学到的，其余的可以放下。' } },
    { m: 'watch', l: { ko: '있지만 지금은 괜찮아요', en: 'It exists, but I am okay now', ja: 'あるけれど、今は大丈夫', zh: '有，但现在还好' },
      p: { ko: '후회를 안고도 괜찮아졌다는 건 회복력이 있다는 뜻이에요. 그 힘은 쉽게 생기지 않아요. 오늘은 그때의 나에게 “그래도 잘 왔다”고 한마디 해 주세요.', en: 'Being okay while carrying regret means real resilience — it is not easily built. Tell the you of that time, “still, we came a good way.”', ja: '後悔を抱えても大丈夫になったのは、回復力がある証拠です。その力は簡単には育ちません。今日はあのときの自分に「それでもよく来たね」と一言伝えましょう。', zh: '带着后悔也能好起来，说明你有恢复力，那不是轻易长出来的。今天对那时的自己说一句：“还是走到了这里。”' } },
    { m: 'leap', l: { ko: '없어요, 다 지나갔어요', en: 'None — it has passed', ja: 'ない、もう過ぎた', zh: '没有，都过去了' },
      p: { ko: '후회를 잘 넘기는 사람은 앞을 보는 힘이 커요. 그 힘으로 지금까지 왔어요. 다만 지나간 일에서 배운 것을 한 번 정리해 두면 같은 길을 덜 돌아요. 오늘은 그 한 가지만 적어 보세요.', en: 'Moving past regret quickly gives you forward power, and it brought you here. Sorting one lesson from the past saves a loop. Write just that one today.', ja: '後悔をうまく越える人は、前を見る力が大きいです。その力でここまで来ました。ただ過ぎたことから学んだことを一度整理すると、同じ道を回りません。今日はその一つだけ書きましょう。', zh: '能很快越过后悔，你向前看的力气很大，也是它把你带到这儿。把过去的一件事理成一条经验，就能少绕一圈。今天只写那一条。' } },
    { m: 'rest', l: { ko: '모르겠어요', en: 'I am not sure', ja: 'わからない', zh: '不知道' },
      p: { ko: '모르겠다고 느끼는 건 아직 그 일을 정리할 힘이 없다는 뜻일 수 있어요. 서두르지 않아도 돼요. 오늘은 후회를 판단하지 말고, 그때의 내가 어떤 마음이었는지만 떠올려 보세요.', en: 'Not knowing may mean you do not yet have the strength to sort it — no rush. Today, do not judge the regret; just recall what your heart was like then.', ja: '分からないと感じるのは、まだ整理する力がないという意味かもしれません。急がなくていいです。今日は後悔を裁かず、あのときの自分がどんな気持ちだったかだけ思い出しましょう。', zh: '不知道，也许是还没力气清理它，不必急。今天先不评判后悔，只回想那时的你是什么心情。' } }
  ]
},
{
  id: 'ch7', th: 'change',
  q: { ko: '1년 뒤의 나는 어떤 모습일까요?', en: 'A year from now, what do you look like?', ja: '一年後の自分はどんな姿？', zh: '一年后的你，是什么样子？' },
  o: [
    { m: 'hold', l: { ko: '지금과 크게 다르지 않을 거예요', en: 'Much the same as now', ja: '今と大きく変わらない', zh: '跟现在差不多' },
      p: { ko: '지금과 비슷할 거라고 생각하는 건 지금이 안정적이라는 뜻이에요. 그 안정은 좋은 바탕이에요. 다만 1년 뒤의 나를 조금만 그려 보면 하루가 달라져요. 오늘은 작은 변화 하나만 정해 보세요.', en: 'Expecting much the same means life is stable now — a good base. Sketching even a little of next year changes today. Choose one small change today.', ja: '今と変わらないと思うのは、今が安定している証拠です。その安定はいい土台です。ただ一年後の自分を少し描くだけで一日が変わります。今日は小さな変化を一つ決めましょう。', zh: '觉得会差不多，说明现在稳。那份稳是好的底子。只稍微画一画一年后的自己，今天就会变。今天定一个小改变。' } },
    { m: 'leap', l: { ko: '많이 달라져 있을 거예요', en: 'Quite different', ja: '大きく変わっている', zh: '会很不一样' },
      p: { ko: '달라질 거라고 믿는 사람은 이미 변화를 향해 걷고 있어요. 그 믿음이 실제로 길을 만들어요. 오늘은 1년 뒤의 하루를 구체적으로 그려 보세요. 아침에 무엇을 하는지부터요.', en: 'Believing you will change means you are already walking toward it, and that belief builds the road. Picture one day a year from now in detail — starting with the morning.', ja: '変わると信じる人は、もう変化へ向かって歩いています。その信じが実際に道を作ります。今日は一年後の一日を具体的に描いてみましょう。朝に何をするかから。', zh: '相信会变的人，已经朝变化走了，那份相信真的会铺路。今天具体画一画一年后的某一天，从早上做什么开始。' } },
    { m: 'care', l: { ko: '조금 나아져 있을 거예요', en: 'A little better', ja: '少し良くなっている', zh: '会好一点' },
      p: { ko: '조금 나아질 거라고 생각하는 건 현실적이면서도 따뜻한 시선이에요. 그 시선이 오늘을 견디게 해요. 오늘은 “1년 뒤 조금 나아진 나”에게 지금 해 줄 수 있는 일 하나를 해 주세요.', en: 'Expecting a little better is both realistic and warm, and that view carries today. Do one thing today for the slightly better you a year from now.', ja: '少し良くなると考えるのは、現実的で温かい目です。その目が今日を支えます。今日は「一年後、少し良くなった自分」に今してあげられることを一つしましょう。', zh: '觉得会好一点，是很现实也很温柔的眼光，它撑着你过今天。今天为一年后“好一点的你”做一件事。' } },
    { m: 'watch', l: { ko: '아직 모르겠어요', en: 'I do not know yet', ja: 'まだ分からない', zh: '还不知道' },
      p: { ko: '모르겠다는 건 아직 가능성이 열려 있다는 뜻이에요. 정해 두지 않아도 괜찮아요. 다만 그 가능성 중 하나를 골라 보는 연습은 도움이 돼요. 오늘은 “되고 싶은 것” 하나만 적어 보세요.', en: 'Not knowing means the possibilities are still open; you need not decide. Practising choosing one is useful, though. Write one thing you would like to become today.', ja: '分からないというのは、まだ可能性が開いているということです。決めなくても大丈夫。ただ可能性の中から一つ選ぶ練習は役立ちます。今日は「なりたいもの」を一つだけ書きましょう。', zh: '不知道，说明可能性还开着，不必定下来。不过练习挑一个也有用。今天只写一个“想成为的样子”。' } }
  ]
},
{
  id: 'ch8', th: 'change',
  q: { ko: '지금 나에게 필요한 용기는 어떤 용기인가요?', en: 'What kind of courage do you need now?', ja: '今必要な勇気はどんな勇気？', zh: '现在你需要的勇气是？' },
  o: [
    { m: 'leap', l: { ko: '시작하는 용기요', en: 'The courage to start', ja: '始める勇気', zh: '开始的勇气' },
      p: { ko: '시작하는 용기가 필요하다고 느끼는 건 이미 마음이 정해졌다는 뜻이에요. 오늘은 아주 작게 시작해 보세요. 10분이면 충분해요. 시작은 크지 않아도 돼요.', en: 'Feeling you need the courage to start means your mind is already set. Start very small today — ten minutes is enough. A start need not be big.', ja: '始める勇気が必要だと感じるのは、もう心が決まっている証拠です。今日はごく小さく始めましょう。10分で十分。始まりは大きくなくていい。', zh: '觉得需要开始的勇气，说明心已经定了。今天小小地开始吧，十分钟就够。开始不必大。' } },
    { m: 'tell', l: { ko: '그만두는 용기요', en: 'The courage to stop', ja: 'やめる勇気', zh: '放下的勇气' },
      p: { ko: '그만두는 용기는 오래 버틴 사람만 가질 수 있어요. 그건 포기가 아니라 방향을 바꾸는 결단이에요. 오늘은 그만두고 싶은 것과 그만둔 뒤의 나를 각각 한 줄 적어 보세요.', en: 'The courage to stop belongs to those who endured long; it is not giving up but changing direction. Write one line about what you want to quit and one about you afterwards.', ja: 'やめる勇気は、長く耐えた人だけが持てます。諦めではなく方向を変える決断です。今日はやめたいものと、やめたあとの自分を一行ずつ書きましょう。', zh: '放下的勇气，只有撑了很久的人才拿得出来。那不是放弃，是换方向。今天把想放下的、和放下之后的你，各写一行。' } },
    { m: 'hold', l: { ko: '기다리는 용기요', en: 'The courage to wait', ja: '待つ勇気', zh: '等待的勇气' },
      p: { ko: '기다리는 용기는 아무것도 안 하는 게 아니라, 때를 믿는 힘이에요. 그 힘은 쉽게 생기지 않아요. 오늘은 기다리는 동안 할 수 있는 작은 준비 하나를 정해 보세요. 기다림이 채워져요.', en: 'Waiting is not doing nothing; it is trusting the timing — not easily built. Choose one small preparation you can do while waiting today; the wait fills up.', ja: '待つ勇気は何もしないことではなく、時を信じる力です。その力は簡単に育ちません。今日は待つ間にできる小さな準備を一つ決めましょう。待つ時間が満たされます。', zh: '等待的勇气不是什么都不做，是相信时机，那不是轻易长出来的。今天定一件等待期间能做的小准备，等待就被填满。' } },
    { m: 'care', l: { ko: '도움을 청하는 용기요', en: 'The courage to ask for help', ja: '助けを求める勇気', zh: '求助的勇气' },
      p: { ko: '도움을 청하는 건 약함이 아니라, 혼자 다 하지 않겠다는 결심이에요. 그 결심이 오래 가게 해요. 오늘은 가장 편한 사람에게 “이번엔 도와줄 수 있어?”라고 한 번 말해 보세요.', en: 'Asking for help is not weakness; it is deciding not to do everything alone, and that decision makes things last. Today, ask the person you are most at ease with: “Can you help me this time?”', ja: '助けを求めるのは弱さではなく、ひとりで全部やらないという決心です。その決心が長く続かせます。今日はいちばん楽な人に「今回、手伝ってくれる？」と一度言ってみましょう。', zh: '求助不是弱，是决定不一个人做完，这个决定才让事情长久。今天对最自在的人说一句：“这次能帮我吗？”' } }
  ]
}
);
/* 매일 한 줄 질문 — 08 나다움 (8문항) */
window.DANBI_ASK_DATA = window.DANBI_ASK_DATA || {};
window.DANBI_ASK_DATA.questions = window.DANBI_ASK_DATA.questions || [];
window.DANBI_ASK_DATA.questions.push(
{
  id: 'sf1', th: 'self',
  q: { ko: '나를 한 단어로 표현하면 무엇인가요?', en: 'In one word, what are you?', ja: '自分を一言で表すと？', zh: '用一个词形容你自己，是？' },
  o: [
    { m: 'care', l: { ko: '따뜻함', en: 'Warm', ja: '温かい', zh: '温暖' },
      p: { ko: '따뜻함을 고른 사람은 사람에게 온기를 남기는 사람이에요. 그 온기는 오래 기억돼요. 다만 온기를 나누려면 나에게도 불을 피워 둬야 해요. 오늘은 나를 따뜻하게 하는 일 하나를 먼저 하세요.', en: 'Choosing warm means you leave warmth in people, and it is remembered long. To share warmth you must keep your own fire lit — do one warming thing for yourself first today.', ja: '温かいを選ぶ人は、人に温もりを残す人です。その温もりは長く覚えられます。ただ分けるには自分にも火を灯しておく必要があります。今日は自分を温めることを先に一つ。', zh: '选“温暖”，你会把暖留下，那份暖被记得久。可分暖之前，也要给自己留一团火。今天先做一件暖自己的事。' } },
    { m: 'hold', l: { ko: '단단함', en: 'Steady', ja: 'しっかり者', zh: '稳' },
      p: { ko: '단단함을 고른 사람은 흔들려도 다시 서는 힘이 있어요. 그 힘으로 많은 날을 지나왔어요. 다만 단단함은 혼자 버티는 게 아니에요. 오늘은 기대도 괜찮다는 걸 한 번 연습해 보세요.', en: 'Choosing steady means you can stand again after swaying, and that strength carried you through many days. Being steady is not the same as standing alone — practise leaning on someone today.', ja: 'しっかり者を選ぶ人は、揺れても立ち直る力があります。その力で多くの日を越えてきました。ただ強さはひとりで耐えることではありません。今日は寄りかかってもいいと一度練習しましょう。', zh: '选“稳”，你晃了也能重新站住，这份力气带你过了很多日子。可稳不等于一个人扛。今天练习一次“可以靠一靠”。' } },
    { m: 'leap', l: { ko: '호기심', en: 'Curious', ja: '好奇心', zh: '好奇' },
      p: { ko: '호기심을 고른 사람은 세상을 계속 새롭게 보는 사람이에요. 그 눈이 나를 젊게 해요. 다만 궁금한 것이 많으면 시작이 흩어져요. 오늘은 궁금한 것 중 하나만 골라 깊이 들어가 보세요.', en: 'Choosing curious means the world stays new to you, and that eye keeps you young. Many curiosities scatter your starts. Pick one today and go deep.', ja: '好奇心を選ぶ人は、世界をずっと新しく見る人です。その目が自分を若くします。ただ気になることが多いと始まりが散ります。今日は一つだけ選んで深く入ってみましょう。', zh: '选“好奇”，世界在你眼里一直新，那双眼睛让你年轻。可好奇太多，开始就散了。今天挑一个，往里深走。' } },
    { m: 'watch', l: { ko: '조용함', en: 'Quiet', ja: '静か', zh: '安静' },
      p: { ko: '조용함을 고른 사람은 소리를 잘 듣는 사람이에요. 그 집중이 사람의 마음을 읽어요. 다만 조용함이 말하지 않는 이유가 되면 마음이 쌓여요. 오늘은 한 사람에게 내 생각을 한 문장 말해 보세요.', en: 'Choosing quiet means you listen well, and that focus reads people. When quiet becomes a reason not to speak, things pile up. Say one sentence of your thought to one person today.', ja: '静かを選ぶ人は、音をよく聞く人です。その集中が人の心を読みます。ただ静かさが話さない理由になると、心がたまります。今日は一人に自分の考えを一文だけ言ってみましょう。', zh: '选“安静”，你很会听，那份专注读得懂人。可安静变成不说的理由，心就会堆。今天对一个人说一句你的想法。' } }
  ]
},
{
  id: 'sf2', th: 'self',
  q: { ko: '혼자 있는 시간, 나는 어떤가요?', en: 'How do you feel when alone?', ja: 'ひとりの時間、わたしは？', zh: '一个人的时候，你怎么样？' },
  o: [
    { m: 'rest', l: { ko: '편안해요', en: 'At ease', ja: '楽', zh: '自在' },
      p: { ko: '혼자가 편한 사람은 자기 안에 머무는 힘이 있어요. 그 힘은 사람과 있을 때도 나를 지켜 줘요. 오늘은 그 편안함 속에서 하고 싶은 것 하나를 정해 보세요.', en: 'Being at ease alone means you can stay inside yourself, and that strength protects you among people too. Choose one thing you want to do in that ease today.', ja: 'ひとりが楽な人は、自分の内側に留まる力があります。その力は人といるときも自分を守ります。今日はその楽さの中で、したいことを一つ決めましょう。', zh: '一个人自在，你有留在自己里面的力气，那份力气在你和人相处时也护着你。今天在那份自在里，挑一件想做的事。' } },
    { m: 'tell', l: { ko: '조금 심심해요', en: 'A bit idle', ja: '少し退屈', zh: '有点空' },
      p: { ko: '혼자 있을 때 심심한 건 사람을 좋아한다는 뜻이에요. 그건 자연스러운 마음이에요. 다만 심심함은 창의력의 씨앗이기도 해요. 오늘은 심심함을 10분만 그대로 느껴 보세요. 그다음 무언가 떠오를 거예요.', en: 'Feeling idle alone means you like people — natural. Idleness is also a seed of creativity. Feel it for ten minutes today without filling it; something will surface.', ja: 'ひとりで退屈なのは、人が好きだという意味です。自然な気持ちです。ただ退屈は創造の種でもあります。今日は退屈を10分だけそのまま感じてみましょう。そのあと何か浮かびます。', zh: '一个人觉得空，说明你喜欢人，这很自然。可空也是创造的种子。今天先什么都不填，空十分钟，之后会有东西浮上来。' } },
    { m: 'leap', l: { ko: '뭔가 하고 있어요', en: 'I keep busy with something', ja: '何かをしている', zh: '总在做点什么' },
      p: { ko: '혼자 있을 때도 뭔가 하는 사람은 시간을 아끼는 사람이에요. 그 습관이 많은 것을 만들어 왔어요. 다만 아무것도 안 하는 시간이 없으면 마음이 쉬지 못해요. 오늘은 10분만 비워 두세요.', en: 'Doing something even alone means you value time, and that habit has made a lot. Without empty time, the mind cannot rest. Leave ten minutes empty today.', ja: 'ひとりのときも何かしている人は、時間を大切にする人です。その癖が多くを作ってきました。ただ何もしない時間がないと心が休めません。今日は10分だけ空けておきましょう。', zh: '一个人也在做点什么，说明你惜时，这个习惯做出过很多。可没有空白，心歇不了。今天留十分钟空着。' } },
    { m: 'watch', l: { ko: '생각이 많아져요', en: 'My thoughts multiply', ja: '考えが増える', zh: '想得很多' },
      p: { ko: '혼자 있으면 생각이 많아지는 건 머리가 쉬지 않고 일한다는 뜻이에요. 그 생각 중에는 진짜 중요한 것이 섞여 있어요. 오늘은 떠오른 생각 중 하나만 종이에 적어 두세요. 나머지는 흘려보내도 돼요.', en: 'Thoughts multiplying alone means your mind keeps working; some of them matter. Write one down today and let the rest pass.', ja: 'ひとりだと考えることが増えるのは、頭が休まず働いているからです。その中に本当に大事なものが混ざっています。今日は浮かんだ考えを一つだけ紙に書きましょう。残りは流していいです。', zh: '一个人就想得多，是脑子一直在工作，其中有些真的重要。今天只写下一个，其余放走。' } }
  ]
},
{
  id: 'sf3', th: 'self',
  q: { ko: '내가 가장 잘하는 것은 무엇이라고 생각하나요?', en: 'What do you think you do best?', ja: '自分がいちばん得意なことは？', zh: '你觉得自己最擅长的是？' },
  o: [
    { m: 'leap', l: { ko: '시작하는 것이요', en: 'Starting', ja: '始めること', zh: '开始' },
      p: { ko: '시작을 잘하는 사람은 세상에 문을 여는 사람이에요. 그 힘으로 많은 것이 실제로 생겼어요. 다만 시작한 것을 끝내는 사람을 곁에 두면 더 멀리 가요. 오늘은 끝내는 데 강한 사람에게 도움을 청해 보세요.', en: 'Good at starting means you open doors in the world, and much exists because of it. With someone who finishes beside you, you go further — ask one today.', ja: '始めるのが得意な人は、世界に扉を開く人です。その力で多くのことが生まれました。ただ始めたことを終える人をそばに置くと、もっと遠くへ行けます。今日は終えるのが得意な人に助けを求めてみましょう。', zh: '擅长开始，你是给世界开门的人，很多东西因它真的出现了。身边有个会收尾的人，你会走更远。今天向一个能收尾的人开口。' } },
    { m: 'hold', l: { ko: '버티는 것이요', en: 'Enduring', ja: '耐えること', zh: '坚持' },
      p: { ko: '버티는 힘은 시간이 지나야 보이는 재능이에요. 그 힘을 아는 사람은 많지 않아요. 다만 버티는 사람은 자기 고생을 잘 말하지 않아요. 오늘은 한 번쯤 “나 요즘 좀 애썼어”라고 말해 보세요.', en: 'Endurance is a talent visible only with time, and few know it. Those who endure rarely speak of their effort — say once today, “I have been trying hard.”', ja: '耐える力は、時間が経って見える才能です。その力を知る人は多くありません。ただ耐える人は自分の苦労を言いません。今日は一度「最近ちょっと頑張った」と言ってみましょう。', zh: '能坚持，是要过时间才看得见的天赋，懂这份力气的人不多。可会撑的人很少说自己辛苦。今天说一次：“我最近挺用力的。”' } },
    { m: 'watch', l: { ko: '살피는 것이요', en: 'Noticing', ja: '気づくこと', zh: '观察' },
      p: { ko: '살피는 재능은 말없이 많은 것을 알아채요. 그 눈이 큰 실수와 큰 상처를 막아요. 다만 알아챈 것을 말하지 않으면 아무도 모릅니다. 오늘은 눈에 들어온 좋은 것 하나를 소리 내어 말해 보세요.', en: 'Noticing quietly catches much, and that eye prevents big mistakes and hurts. What is noticed but unsaid is unknown to everyone — say one good thing you noticed today.', ja: '気づく才能は、黙って多くを知ります。その目が大きな失敗と傷を防ぎます。ただ気づいたことを言わなければ誰も知りません。今日は目に入った良いことを一つ声に出しましょう。', zh: '会观察，是不出声地知道很多，这双眼睛挡过大错和大伤。可看见了不说，没人知道。今天把看到的一件好事说出声。' } },
    { m: 'care', l: { ko: '다독이는 것이요', en: 'Comforting', ja: 'なぐさめること', zh: '安慰' },
      p: { ko: '사람을 다독이는 재능은 세상에서 가장 드문 힘 중 하나예요. 그 힘으로 많은 사람이 다시 일어났어요. 다만 다독이는 사람은 자기를 다독이는 법을 자주 잊어요. 오늘은 나에게 그 말을 해 주세요.', en: 'Comforting is one of the rarest strengths, and many got up again because of it. Comforters forget to comfort themselves — say it to yourself today.', ja: '人をなぐさめる才能は、世の中で最も珍しい力の一つです。その力で多くの人がまた立ち上がりました。ただなぐさめる人は自分をなぐさめる方法を忘れがち。今日は自分にその言葉をかけてください。', zh: '会安慰人，是世上最稀有的力量之一，很多人因为它又站了起来。可会安慰的人常忘了安慰自己。今天把那句说给自己。' } }
  ]
},
{
  id: 'sf4', th: 'self',
  q: { ko: '실수했을 때, 나는 나에게 어떻게 하나요?', en: 'When you make a mistake, how do you treat yourself?', ja: '失敗したとき、自分にどうする？', zh: '犯错时，你怎么对自己？' },
  o: [
    { m: 'tell', l: { ko: '바로 사과해요', en: 'I apologise right away', ja: 'すぐ謝る', zh: '马上道歉' },
      p: { ko: '실수를 바로 인정하는 사람은 신뢰가 빠르게 회복돼요. 그 용기가 관계를 지켜요. 다만 사과한 뒤에는 나도 용서해 주세요. 오늘은 사과 한 번, 자기 용서 한 번을 같이 해 보세요.', en: 'Admitting a mistake quickly restores trust, and that courage protects relationships. After apologising, forgive yourself too. Do one apology and one self-forgiveness today.', ja: '失敗をすぐ認める人は、信頼の回復が早いです。その勇気が関係を守ります。ただ謝ったあとは自分も許してください。今日は謝ること一度、自分を許すこと一度を一緒に。', zh: '马上承认失误，信任恢复得快，那份勇气护住关系。可道歉之后也原谅自己。今天一次道歉，一次自我原谅，一起做。' } },
    { m: 'watch', l: { ko: '원인을 분석해요', en: 'I analyse it', ja: '原因を分析する', zh: '分析原因' },
      p: { ko: '실수를 분석하는 사람은 같은 실수를 잘 반복하지 않아요. 그 힘이 성장을 만들어 왔어요. 다만 분석이 자책으로 넘어가지 않게 해 주세요. 오늘은 원인 세 개와 배운 점 한 개를 적어 보세요.', en: 'Analysing mistakes keeps you from repeating them, and that built your growth. Keep analysis from sliding into blame. Write three causes and one lesson today.', ja: '失敗を分析する人は、同じ失敗を繰り返しません。その力が成長を作ってきました。ただ分析が自責に傾かないように。今日は原因三つと学んだこと一つを書きましょう。', zh: '会分析失误，你不太重复同样的错，这份力气养出了成长。只是别让分析滑成自责。今天写三个原因、一条收获。' } },
    { m: 'hold', l: { ko: '오래 자책해요', en: 'I blame myself for long', ja: '長く自分を責める', zh: '自责很久' },
      p: { ko: '오래 자책하는 사람은 그만큼 기준이 높고 책임감이 커요. 그 마음은 좋은 사람의 것이에요. 다만 자책은 나를 고치지 않고 지치게 해요. 오늘은 자책 문장을 “다음엔 이렇게”로 한 번 바꿔 적어 보세요.', en: 'Long self-blame comes from high standards and strong responsibility — the heart of a good person. Blame tires rather than fixes. Rewrite one blaming sentence as “next time I will…” today.', ja: '長く自分を責める人は、基準が高く責任感が強い。いい人の心です。ただ自責は自分を直さず疲れさせます。今日は責める文を一つ「次はこうする」に書き換えてみましょう。', zh: '自责很久，是因为标准高、责任心重，那是好人的心。可自责不修人，只让人累。今天把一句责备改成“下次我这样”。' } },
    { m: 'leap', l: { ko: '툭툭 털고 넘어가요', en: 'I shake it off', ja: 'すぐ切り替える', zh: '拍拍就过去' },
      p: { ko: '실수를 털고 넘어가는 사람은 회복이 빨라요. 그 힘으로 오래 앞으로 갈 수 있어요. 다만 털어낸 실수에서 배울 것을 한 가지만 챙기면 더 강해져요. 오늘은 그 한 가지만 적어 보세요.', en: 'Shaking off mistakes means fast recovery, and that carries you far. Keep one lesson from what you shook off and you get stronger. Write just that one today.', ja: '失敗を払って進む人は回復が早いです。その力で長く前に進めます。ただ払った失敗から学ぶことを一つだけ拾うと、もっと強くなります。今日はその一つだけ書きましょう。', zh: '拍拍就过去的人，恢复得快，这份力气让你走得久。可从过去的事里捡一条收获，你会更强。今天只写那一条。' } }
  ]
},
{
  id: 'sf5', th: 'self',
  q: { ko: '내 취향을 말할 때, 나는 어떤가요?', en: 'When you say what you like, how does it go?', ja: '自分の好みを話すとき、わたしは？', zh: '说自己的喜好时，你是？' },
  o: [
    { m: 'tell', l: { ko: '자신 있게 말해요', en: 'I say it with confidence', ja: '自信をもって言う', zh: '有底气地说' },
      p: { ko: '취향을 자신 있게 말하는 사람은 자기 안이 분명한 사람이에요. 그 분명함이 사람을 끌어요. 오늘은 그 취향을 하나 더 나눠 보세요. 나를 아는 사람이 늘어나요.', en: 'Saying what you like with confidence shows a clear inner self, and that clarity draws people. Share one more taste today; more people come to know you.', ja: '好みを自信をもって言える人は、自分の内側がはっきりしている人です。その明瞭さが人を惹きます。今日はその好みをもう一つ分かち合いましょう。自分を知る人が増えます。', zh: '能笃定地说喜好，说明你内里很清楚，那份清楚会吸引人。今天再分享一个喜好，认识你的人会多一些。' } },
    { m: 'watch', l: { ko: '조심스럽게 말해요', en: 'I say it carefully', ja: '慎重に言う', zh: '小心地说' },
      p: { ko: '취향을 조심스럽게 말하는 건 상대와 부딪히고 싶지 않은 마음이에요. 그 배려는 좋은 힘이에요. 다만 내 취향은 틀린 게 아니에요. 오늘은 한 번만 “나는 이게 좋아”라고 말해 보세요.', en: 'Saying it carefully shows you do not want friction — good care. Your taste is not wrong. Say once today, “this is what I like.”', ja: '好みを慎重に言うのは、相手とぶつかりたくない心です。いい気づかい。ただ自分の好みは間違いではありません。今日は一度だけ「私はこれが好き」と言ってみましょう。', zh: '小心地说，是不想和人撞上的心，那是好的体贴。可你的喜好没有错。今天说一次：“我喜欢这个。”' } },
    { m: 'rest', l: { ko: '잘 모르겠어요', en: 'I am not sure what I like', ja: 'よく分からない', zh: '不太清楚' },
      p: { ko: '취향을 잘 모르겠다는 건 남의 기준으로 오래 살아왔다는 신호일 수 있어요. 그건 나쁜 게 아니에요. 오늘은 작은 것부터 골라 보세요. 커피, 색, 노래 한 곡. 고르는 연습이 나를 찾아 줘요.', en: 'Not knowing your taste may mean you have lived by others’ standards for long — not a bad thing. Start choosing small things today: a coffee, a colour, a song. Choosing finds you.', ja: '好みが分からないのは、人の基準で長く生きてきた合図かもしれません。悪いことではありません。今日は小さなものから選びましょう。コーヒー、色、一曲。選ぶ練習が自分を見つけます。', zh: '说不清喜好，可能说明你按别人的标准活了很久，那不是坏事。今天从小东西开始挑：咖啡、颜色、一首歌。挑的过程会找到你。' } },
    { m: 'care', l: { ko: '상대에 맞춰요', en: 'I match the other person', ja: '相手に合わせる', zh: '配合对方' },
      p: { ko: '상대에 맞추는 사람은 함께하는 시간을 소중히 여겨요. 그 마음은 관계를 부드럽게 해요. 다만 계속 맞추기만 하면 내 취향이 사라져요. 오늘은 작은 선택 하나만 내 기준으로 해 보세요.', en: 'Matching others shows you value shared time, and it smooths relationships. Always matching erases your taste. Make one small choice by your own standard today.', ja: '相手に合わせる人は、一緒の時間を大切にしています。その心が関係を柔らかくします。ただ合わせ続けると自分の好みが消えます。今日は小さな選択を一つだけ自分の基準で。', zh: '会配合的人，很珍惜一起的时间，这份心让关系柔和。可一直配合，自己的喜好会消失。今天一个小选择，按你的标准来。' } }
  ]
},
{
  id: 'sf6', th: 'self',
  q: { ko: '어떤 칭찬이 가장 듣고 싶은가요?', en: 'Which praise do you most want to hear?', ja: 'どんな褒め言葉がいちばん聞きたい？', zh: '最想听到哪种夸奖？' },
  o: [
    { m: 'hold', l: { ko: '성실하다는 말', en: 'That you are diligent', ja: '誠実だね', zh: '你很认真' },
      p: { ko: '성실하다는 말을 듣고 싶은 건 꾸준함이 내 자랑이라는 뜻이에요. 그 자랑은 시간이 증명해 줘요. 오늘은 그 꾸준함으로 해 온 일 하나를 스스로 인정해 주세요.', en: 'Wanting to be called diligent means consistency is your pride, and time proves it. Acknowledge one thing your consistency has done today.', ja: '誠実と言われたいのは、続けることが自分の誇りだからです。その誇りは時間が証明します。今日はその継続でやってきたことを一つ、自分で認めてあげましょう。', zh: '想听“你很认真”，是把坚持当成骄傲，时间会替你证明。今天自己认一件靠坚持做成的事。' } },
    { m: 'leap', l: { ko: '센스 있다는 말', en: 'That you have good taste', ja: 'センスがいいね', zh: '你很有品味' },
      p: { ko: '센스를 인정받고 싶은 사람은 보는 눈이 좋은 사람이에요. 그 눈이 일상의 질을 높여요. 다만 센스는 보여 줘야 알려져요. 오늘은 내가 고른 것 하나를 누군가에게 보여 주세요.', en: 'Wanting your taste recognised means you have a good eye, and it raises the quality of daily life. Taste is known when shown — show one thing you chose today.', ja: 'センスを認められたい人は、見る目がある人です。その目が日常の質を上げます。ただセンスは見せてこそ伝わります。今日は自分が選んだものを一つ誰かに見せましょう。', zh: '想被夸有品味，是眼力好的人，那双眼睛提高日常的质感。可品味要展示才被知道。今天把你挑的一样东西给谁看看。' } },
    { m: 'care', l: { ko: '다정하다는 말', en: 'That you are kind', ja: 'やさしいね', zh: '你很温柔' },
      p: { ko: '다정하다는 말을 듣고 싶은 건 사람을 소중히 여긴다는 뜻이에요. 그 마음이 곳곳에 닿아 있어요. 다만 나에게도 다정한지 한 번 물어봐 주세요. 오늘은 나를 위한 다정한 행동 하나를 해 보세요.', en: 'Wanting to be called kind means you hold people dear, and that care reaches many places. Ask yourself once whether you are kind to you. Do one kind thing for yourself today.', ja: 'やさしいと言われたいのは、人を大切にしているからです。その心はいろんな所に届いています。ただ自分にもやさしいか一度聞いてみてください。今日は自分のためのやさしい行いを一つ。', zh: '想听“你很温柔”，是把人看得很重，那份心到了很多地方。也问问自己：对自己温柔吗？今天为自己做一件温柔的事。' } },
    { m: 'tell', l: { ko: '솔직하다는 말', en: 'That you are honest', ja: '正直だね', zh: '你很坦诚' },
      p: { ko: '솔직하다는 말을 듣고 싶은 건 꾸밈없이 사람을 만나고 싶다는 뜻이에요. 그 태도가 신뢰를 만들어요. 다만 솔직함이 상처가 되지 않도록 다정함을 함께 실어 보내세요. 오늘은 솔직한 말에 따뜻함을 한 겹 더해 보세요.', en: 'Wanting to be called honest means you want to meet people without pretending, and that builds trust. Send honesty with kindness so it does not wound. Add one layer of warmth to an honest sentence today.', ja: '正直と言われたいのは、飾らず人と会いたいからです。その姿勢が信頼を作ります。ただ正直さが傷にならないよう、やさしさも一緒に。今日は正直な言葉に温かさを一重足しましょう。', zh: '想听“你很坦诚”，是希望不装地和人来往，这份态度会养出信任。可别让坦诚成伤，把温柔一起带上。今天给一句真话多加一层暖。' } }
  ]
},
{
  id: 'sf7', th: 'self',
  q: { ko: '지금 나에게 가장 듣고 싶은 말은요?', en: 'What do you most want to hear right now?', ja: '今いちばん聞きたい言葉は？', zh: '现在最想听到的一句话是？' },
  o: [
    { m: 'hold', l: { ko: '“잘하고 있어”', en: '“You are doing well”', ja: '「よくやってるよ」', zh: '“你做得很好”' },
      p: { ko: '그 말이 듣고 싶다면 지금 스스로를 충분히 인정하지 못하고 있다는 뜻이에요. 오늘은 그 말을 나에게 먼저 해 주세요. 거울 앞에서든 일기장에든, 소리 내어요. 스스로 한 말도 진짜로 들려요.', en: 'Wanting that line means you have not been giving yourself enough credit. Say it to yourself first today — out loud, at the mirror or in a notebook. Words you say yourself are heard too.', ja: 'その言葉が聞きたいなら、今ちゃんと自分を認められていないということ。今日はその言葉を自分に先に言ってあげてください。鏡の前でも日記でも、声に出して。自分で言った言葉も本当に聞こえます。', zh: '想听那句，说明你现在还没充分认可自己。今天先把那句话对自己说一次，对镜子也好，写在本子上也好，说出口。自己说的，也听得见。' } },
    { m: 'rest', l: { ko: '“쉬어도 돼”', en: '“You may rest”', ja: '「休んでいいよ」', zh: '“可以歇一歇”' },
      p: { ko: '쉬어도 된다는 말이 듣고 싶다면 이미 오래 달려 왔다는 뜻이에요. 허락은 남에게 받는 게 아니에요. 오늘은 스스로에게 하루의 반나절을 허락해 주세요. 아무것도 하지 않아도 괜찮아요.', en: 'Wanting permission to rest means you have run a long way. Permission does not come from others. Grant yourself half a day today; doing nothing is fine.', ja: '休んでいいという言葉が聞きたいなら、もう長く走ってきたということ。許可は人からもらうものではありません。今日は自分に半日を許してあげてください。何もしなくても大丈夫。', zh: '想听“可以歇”，说明你已经跑了很久。许可不是别人给的。今天给自己半天，什么都不做也没关系。' } },
    { m: 'leap', l: { ko: '“해봐”', en: '“Go on, try”', ja: '「やってみて」', zh: '“去试试”' },
      p: { ko: '해보라는 말이 듣고 싶은 건 마음이 이미 방향을 알고 있다는 뜻이에요. 그 마음은 오래 미뤄 둔 씨앗이에요. 오늘은 그 일의 첫 한 걸음만 해 보세요. 허락은 이미 나에게 있어요.', en: 'Wanting “go on, try” means your heart already knows the direction — a seed long postponed. Take the first step today; the permission is already yours.', ja: 'やってみてと言われたいのは、心がもう方向を知っているからです。その心は長く先延ばしにした種です。今日はその最初の一歩だけ。許可はもう自分の中にあります。', zh: '想听“去试试”，说明心已经知道方向，那是被搁了很久的种子。今天只走第一步，许可本来就在你这里。' } },
    { m: 'care', l: { ko: '“네 편이야”', en: '“I am on your side”', ja: '「味方だよ」', zh: '“我站你这边”' },
      p: { ko: '네 편이라는 말이 듣고 싶다면 혼자 버틴 시간이 길었다는 뜻이에요. 그 시간을 잘 견뎠어요. 오늘은 그 말을 해 줄 한 사람을 떠올려 보세요. 그리고 그 사람에게 먼저 “네 편이야”라고 말해 보세요.', en: 'Wanting to hear someone is on your side means you have held on alone for long, and you held well. Think of one person who would say it — and be the one who says it first today.', ja: '味方だよと言われたいなら、ひとりで耐えた時間が長かったということ。その時間をよくしのぎました。今日はその言葉を言ってくれる人を思い浮かべ、その人に先に「味方だよ」と伝えてみましょう。', zh: '想听“我站你这边”，说明你一个人撑了很久，而且撑得很好。今天想一个会说这句话的人，然后你先对他说：“我站你这边。”' } }
  ]
},
{
  id: 'sf8', th: 'self',
  q: { ko: '10년 뒤의 나에게 한마디 한다면요?', en: 'One line to yourself ten years from now?', ja: '10年後の自分に一言伝えるなら？', zh: '想对十年后的自己说一句什么？' },
  o: [
    { m: 'hold', l: { ko: '“고마워”', en: '“Thank you”', ja: '「ありがとう」', zh: '“谢谢你”' },
      p: { ko: '미래의 나에게 고맙다고 말하고 싶은 사람은 지금 열심히 살고 있는 사람이에요. 그 마음은 지금의 나를 지탱해요. 오늘은 10년 뒤의 나를 위해 작은 준비 하나를 해 두세요.', en: 'Thanking your future self means you are living hard now, and that feeling holds you up. Make one small preparation today for the you of ten years later.', ja: '未来の自分にありがとうと言いたい人は、今を懸命に生きている人です。その心が今の自分を支えます。今日は十年後の自分のために小さな準備を一つ。', zh: '想对未来的自己说谢谢，说明你现在活得很用力，那份心撑着今天的你。今天为十年后的你准备一件小事。' } },
    { m: 'care', l: { ko: '“미안해”', en: '“I am sorry”', ja: '「ごめんね」', zh: '“对不起”' },
      p: { ko: '미안하다고 말하고 싶은 마음에는 지금 충분히 챙기지 못한 것이 있다는 뜻이에요. 그 마음은 이미 돌보고 있다는 증거예요. 오늘은 그중 하나만 지금 해 주세요. 미안함은 미루지 않을수록 줄어요.', en: 'Wanting to say sorry means something has gone unattended, and that wish is itself care. Do one of those things today; apologies shrink the sooner they are acted on.', ja: 'ごめんねと言いたい心には、今ちゃんとできていないことがあるという意味です。その心はもう気づかっている証拠。今日はその一つだけ今してあげてください。後回しにしないほど、ごめんねは減ります。', zh: '想说对不起，说明有件事现在没照顾到，那份心本身就是在照看。今天把其中一件现在就做了；越不拖，歉意越小。' } },
    { m: 'leap', l: { ko: '“멋졌어”', en: '“You were great”', ja: '「かっこよかったよ」', zh: '“你很棒”' },
      p: { ko: '미래의 나에게 멋졌다고 말하고 싶은 사람은 스스로를 믿는 사람이에요. 그 믿음이 지금의 선택을 용감하게 해요. 오늘은 10년 뒤에도 자랑하고 싶은 선택 하나를 해 보세요. 작아도 돼요.', en: 'Wanting to tell your future self it was great means you believe in yourself, and that makes today’s choices brave. Make one choice today you would still be proud of in ten years — small is fine.', ja: '未来の自分にかっこよかったと言いたい人は、自分を信じている人です。その信じが今の選択を勇敢にします。今日は十年後にも誇りたい選択を一つ。小さくてもいいです。', zh: '想对未来的自己说“你很棒”，说明你信自己，那份相信让今天的选择更勇敢。今天做一个十年后还想骄傲的选择，小一点也行。' } },
    { m: 'rest', l: { ko: '“괜찮아”', en: '“It is okay”', ja: '「大丈夫だよ」', zh: '“没关系”' },
      p: { ko: '미래의 나에게 괜찮다고 말하고 싶은 건 지금의 나를 안심시키고 싶은 마음이에요. 그 마음은 다정함이에요. 오늘은 잘못된 것보다 괜찮은 것을 세 개 세어 보세요. 마음이 조금 놓여요.', en: 'Wanting to say “it is okay” means you want to reassure today’s you, and that is tenderness. Count three things that are okay rather than wrong today; the heart loosens a little.', ja: '未来の自分に大丈夫と言いたいのは、今の自分を安心させたいからです。それはやさしさです。今日は間違ったことより、大丈夫なことを三つ数えましょう。少し心がほどけます。', zh: '想对未来的自己说“没关系”，是想让今天的你安心，那是温柔。今天数三件“没事”的事，不是错的那些，心会松一点。' } }
  ]
}
);
