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
