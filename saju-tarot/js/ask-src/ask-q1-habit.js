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
