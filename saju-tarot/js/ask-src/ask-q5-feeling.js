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
