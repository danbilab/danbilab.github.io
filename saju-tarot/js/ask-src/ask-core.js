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
