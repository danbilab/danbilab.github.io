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
