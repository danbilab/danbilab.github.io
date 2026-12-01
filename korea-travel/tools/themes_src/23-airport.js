/* ------------------------------------------------- 23 지방 공항 입국 · 1박 2일 */
{
  id: 'airport', emoji: '✈️', tint: '#A8C9E8', cover: 'seoul-p3', overnight: true,
  name: { ko: '지방 공항으로 입국', ja: '地方空港から入国', zh: '从地方机场入境', en: 'Arriving at a regional airport' },
  sub: { ko: '청주 · 김해 · 양양에서 서울과 경기로, 1박 2일', ja: '清州・金海・襄陽からソウルと京畿へ、1泊2日', zh: '从清州、金海、襄阳到首尔与京畿，两天一夜', en: 'Cheongju, Gimhae or Yangyang into Seoul and Gyeonggi — one night, two days' },
  tag: { ko: '공항에서 바로 서울로, 다음 날은 경기까지', ja: '空港からすぐソウルへ、翌日は京畿まで', zh: '从机场直奔首尔，第二天走到京畿', en: 'Straight from the gate to Seoul, then Gyeonggi the next day' },
  intro: {
    ko: '인천공항만 입국구가 아닙니다. 청주·김해·양양으로 들어오면 서울까지 오히려 가깝고, 항공권과 대기 시간이 한결 가벼운 경우가 많습니다. 이 코스는 청주국제공항에 내려 서울에서 하루를 묵고, 다음 날 수원 화성 성곽을 걸은 뒤 돌아오는 1박 2일입니다. 김해나 양양으로 들어와도 같은 방식으로 짤 수 있도록, 공항마다 서울로 나오는 길을 함께 적었습니다. 버스와 기차 시간표는 날마다 달라지니 떠나기 전에 공항 홈페이지와 코레일 앱에서 확인하세요.',
    ja: '仁川空港だけが韓国の入り口ではありません。清州・金海・襄陽から入れば、ソウルまでむしろ近く、航空券も待ち時間も軽いことがよくあります。このコースは清州国際空港に降りてソウルで一泊し、翌日に水原華城の城壁を歩いて帰る1泊2日です。金海や襄陽から入っても同じ形で組めるよう、空港ごとにソウルへ出る道も書きました。バスと列車の時刻は日ごとに変わるので、出発前に空港のサイトとコレールアプリで確認してください。',
    zh: '仁川机场并不是进入韩国的唯一入口。从清州、金海或襄阳入境，往往离首尔更近，机票和排队也更轻松。这条路线在清州国际机场落地，在首尔住一晚，第二天走过水原华城的城墙再返程，共两天一夜。从金海或襄阳入境也能照这个形状安排，因此也写了各机场去首尔的走法。巴士和列车时刻每天都会变，出发前请在机场网站和 Korail 应用上确认。',
    en: 'Incheon is not the only door into Korea. Landing at Cheongju, Gimhae or Yangyang often puts you closer to Seoul, with a lighter fare and a shorter queue. This route lands at Cheongju, spends a night in Seoul, walks the Suwon fortress wall the next morning and heads home — one night, two days. The same shape works from Gimhae or Yangyang, so the road into Seoul from each airport is written out too. Timetables change from day to day: check the airport site and the Korail app before you travel.'
  },
  seasons: [{ ko: '겨울', ja: '冬', zh: '冬天', en: 'Winter' }, { ko: '사계절', ja: '四季', zh: '四季', en: 'All year' }],
  transport: { ko: '공항버스 · KTX · 지하철', ja: '空港バス・KTX・地下鉄', zh: '机场巴士、KTX、地铁', en: 'Airport bus · KTX · subway' },
  duration: { ko: '1박 2일 · 약 30시간', ja: '1泊2日・約30時間', zh: '两天一夜，约30小时', en: 'One night, two days · about 30 hours' },
  hub: {
    ko: '청주국제공항', ja: '清州国際空港', zh: '清州国际机场', en: 'Cheongju International Airport', q: '청주국제공항',
    note: {
      ko: '서울에서 남쪽으로 한 시간 남짓, 경기 남부와 가깝습니다. 국제선 운항편이 적어 요일마다 시간표가 다르니, 입국편과 서울로 가는 버스 막차를 먼저 맞춰 보세요. 김해와 양양도 같은 방식으로 서울과 이어집니다.',
      ja: 'ソウルから南へ1時間あまり、京畿南部に近い空港です。国際線の便が少なく曜日ごとに時刻が違うので、到着便とソウル行きバスの終発を先に合わせてください。金海と襄陽も同じ形でソウルにつながります。',
      zh: '在首尔以南一小时左右，离京畿南部很近。国际航班不多，每周时刻不同，请先把入境航班和去首尔巴士的末班时间对上。金海和襄阳也用同样的方式连到首尔。',
      en: 'An hour or so south of Seoul and close to southern Gyeonggi. International flights are few and the timetable differs by day, so match your arrival with the last bus to Seoul first. Gimhae and Yangyang connect to Seoul the same way.'
    }
  },
  course: {
    title: { ko: '청주공항에서 서울·수원까지 1박 2일', ja: '清州空港からソウル・水原まで1泊2日', zh: '从清州机场到首尔、水原的两天一夜', en: 'Cheongju airport to Seoul and Suwon in two days' },
    meta: { ko: '11곳 · 1박 2일 · 도보 6km', ja: '11ヶ所・1泊2日・徒歩6km', zh: '11个地点，两天一夜，步行6公里', en: '11 stops · one night · 6 km on foot' },
    steps: [
      { phase: 'start', time: '14:00', name: { ko: '청주국제공항', ja: '清州国際空港', zh: '清州国际机场', en: 'Cheongju airport' }, q: '청주국제공항', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: {
          ko: '입국장을 나오면 국내선 쪽에 유심과 교통카드 판매대가 있습니다. 도착층 안내소에서 서울행 버스 시간표를 받아 두고, 표는 미리 사 두세요. 짐이 많으면 공항에서 숙소로 보내는 택배 접수도 됩니다.',
          ja: '入国ロビーを出ると国内線側にSIMと交通カードの販売台があります。到着階の案内所でソウル行きバスの時刻表をもらい、切符は先に買っておきましょう。荷物が多いなら空港から宿へ送る宅配も使えます。',
          zh: '走出入境大厅，在国内线一侧有手机卡和交通卡售卖台。先到到达层问询处拿一张去首尔的巴士时刻表，并提前买好票。行李多的话，也可以用机场寄送到住处。',
          en: 'Past arrivals, the domestic side has SIM and transit-card counters. Pick up a bus timetable at the arrival-hall desk and buy the ticket in advance. With heavy bags, the airport courier can send them on to your hotel.'
        } },
      { phase: 'afternoon', time: '15:30', name: { ko: '서울로', ja: 'ソウルへ', zh: '前往首尔', en: 'On to Seoul' }, q: '청주공항 버스', move: { ko: '공항버스 약 1시간 40분 · 오송역 경유 KTX 50분', ja: '空港バス約1時間40分・五松駅経由KTX50分', zh: '机场巴士约1小时40分，或经五松站KTX 50分钟', en: 'Airport bus about 1 hr 40 min, or KTX via Osong in 50 min' },
        desc: {
          ko: '서울행 리무진은 강남·잠실·서울역 방면으로 나뉩니다. 표가 없으면 오송역까지 버스로 30분 안팎, 거기서 KTX로 서울역까지 50분 남짓 걸립니다. 어느 쪽이 빠른지는 그날 시간표에 달렸습니다.',
          ja: 'ソウル行きのリムジンは江南・蚕室・ソウル駅方面に分かれます。切符がないときは五松駅までバスで30分前後、そこからKTXでソウル駅まで50分ほどです。どちらが速いかはその日の時刻表しだいです。',
          zh: '去首尔的机场巴士分为江南、蚕室、首尔站方向。买不到票时，先坐巴士约30分钟到五松站，再从那里坐 KTX 到首尔站约50分钟。哪种更快要看当天的时刻表。',
          en: 'The Seoul coaches split between Gangnam, Jamsil and Seoul Station. If they are full, take a bus to Osong station (about 30 minutes) and the KTX from there to Seoul Station in a little over 50 minutes. Which is quicker depends on that day’s timetable.'
        } },
      { phase: 'evening', time: '17:30', name: { ko: '서울역 · 숙소', ja: 'ソウル駅・宿', zh: '首尔站、住处', en: 'Seoul Station and your room' }, q: '서울역', move: { ko: '도보 5~10분', ja: '徒歩5〜10分', zh: '步行5–10分钟', en: 'Walk, 5–10 min' },
        desc: {
          ko: '서울역 근처에 1박 숙소를 잡으면 다음 날 동선이 가볍습니다. 체크인 전이라면 역 안 물품보관함에 짐을 맡기고 바로 나가세요.',
          ja: 'ソウル駅の近くに一泊の宿を取ると翌日の動きが軽くなります。チェックイン前なら、駅のロッカーに荷物を預けてすぐ出かけましょう。',
          zh: '把一晚的住处订在首尔站附近，第二天的动线会轻松很多。还不能入住时，先把行李寄存在车站储物柜再出门。',
          en: 'A room near Seoul Station makes the next morning light. If you are too early to check in, drop the bags in a station locker and go straight out.'
        } },
      { phase: 'evening', time: '18:30', name: { ko: '명동 저녁', ja: '明洞で夕食', zh: '明洞晚餐', en: 'Dinner in Myeongdong' }, q: '명동', move: { ko: '도보·지하철 약 10분', ja: '徒歩・地下鉄約10分', zh: '步行或地铁约10分钟', en: 'Walk or subway, about 10 min' },
        desc: {
          ko: '골목이 촘촘해서 어디로 들어가도 한 끼는 나옵니다. 겨울이면 국물 있는 메뉴를 고르면 몸이 먼저 풀립니다.',
          ja: '路地が細かいので、どこに入っても一食は出ます。冬なら汁物を選ぶと体が先にほぐれます。',
          zh: '小巷很密，随便走进哪条都能吃到一顿。冬天挑带汤的菜，身体先暖起来。',
          en: 'The alleys are dense enough that any turn ends in a meal. In winter, order something with broth and you thaw from the inside.'
        } },
      { phase: 'evening', time: '20:00', name: { ko: '남산 · N서울타워', ja: '南山・Nソウルタワー', zh: '南山、N首尔塔', en: 'Namsan and N Seoul Tower' }, q: 'N서울타워', move: { ko: '케이블카 약 20분', ja: 'ケーブルカー約20分', zh: '缆车约20分钟', en: 'Cable car, about 20 min' },
        desc: {
          ko: '해가 진 뒤 30분이 가장 예쁩니다. 겨울 밤은 바람이 세니 장갑과 목도리를 챙기세요. 내려오는 케이블카는 줄이 길어질 수 있습니다.',
          ja: '日が沈んでからの30分がいちばんきれいです。冬の夜は風が強いので手袋とマフラーを。下りのケーブルカーは列が長くなることがあります。',
          zh: '日落后半小时最好看。冬夜风大，记得手套和围巾。下山的缆车可能会排长队。',
          en: 'The half hour after sunset is the best light. Winter nights are windy — gloves and a scarf. The queue for the cable car down can get long.'
        },
        photo: 'seoul-p3' },
      { phase: 'morning', time: '08:30', name: { ko: '서울역 근처 아침', ja: 'ソウル駅近くの朝食', zh: '首尔站附近的早餐', en: 'Breakfast near Seoul Station' }, q: '서울역 설렁탕', move: { ko: '도보', ja: '徒歩', zh: '步行', en: 'Walk' },
        desc: {
          ko: '설렁탕이나 북엇국으로 둘째 날을 엽니다. 9시 전에 움직이면 궁궐 문 열 때쯤 도착합니다.',
          ja: 'ソルロンタンや干しスケトウダラのスープで二日目を始めます。9時前に動けば、宮殿の開門のころに着きます。',
          zh: '用雪浓汤或明太鱼汤开启第二天。九点前出门，正好赶上宫殿开门。',
          en: 'Open day two with seolleongtang or dried pollack soup. Move before nine and you reach the palace as the gates open.'
        } },
      { phase: 'morning', time: '09:30', name: { ko: '경복궁', ja: '景福宮', zh: '景福宫', en: 'Gyeongbokgung Palace' }, q: '경복궁', move: { ko: '지하철 약 20분', ja: '地下鉄約20分', zh: '地铁约20分钟', en: 'Subway, about 20 min' },
        desc: {
          ko: '10시 수문장 교대식을 보려면 조금 서두르세요. 화요일은 휴무이고, 한복을 입으면 입장이 무료입니다. 겨울 아침 마당은 바람이 통합니다.',
          ja: '10時の守門将交代式を見るなら少し急いでください。火曜日は休みで、韓服を着ると入場が無料です。冬の朝の庭は風が通ります。',
          zh: '想看十点的守门将换岗仪式就稍微快一点。周二休息，穿韩服免门票。冬天的早晨，庭院里风很透。',
          en: 'Hurry a little if you want the 10 a.m. guard-changing ceremony. Closed on Tuesdays, free in hanbok, and the courtyard is windy on a winter morning.'
        },
        photo: 'seoul-cover' },
      { phase: 'lunch', time: '11:30', name: { ko: '광장시장', ja: '広場市場', zh: '广藏市场', en: 'Gwangjang Market' }, q: '광장시장', move: { ko: '택시 약 10분 · 지하철 15분', ja: 'タクシー約10分・地下鉄15分', zh: '出租车约10分钟、地铁15分钟', en: 'Taxi 10 min · subway 15 min' },
        desc: {
          ko: '빈대떡, 육회, 칼국수 중 하나로 점심. 겨울이면 시장 골목의 붕어빵과 호떡 냄새가 길을 알려 줍니다.',
          ja: 'ビンデトク、ユッケ、カルグクスのどれかで昼食。冬なら市場の路地のパンパンとホットクの匂いが道を教えてくれます。',
          zh: '用绿豆煎饼、生牛肉或刀削面当中饭。冬天市场小巷里的鲫鱼饼和糖饼香味会给你带路。',
          en: 'Lunch on bindaetteok, yukhoe or knife noodles. In winter the smell of bungeoppang and hotteok in the market alleys shows you the way.'
        },
        photo: 'seoul-p1' },
      { phase: 'afternoon', time: '13:00', name: { ko: '수원으로', ja: '水原へ', zh: '前往水原', en: 'On to Suwon' }, q: '수원역', move: { ko: '1호선 약 1시간 · KTX 30분 안팎', ja: '1号線約1時間・KTX30分前後', zh: '地铁1号线约1小时、KTX约30分钟', en: 'Line 1 about an hour · KTX around 30 min' },
        desc: {
          ko: '서울역에서 1호선으로 갈아타면 수원역까지 한 번에 갑니다. KTX는 수원에 서는 열차가 따로 있으니 앱에서 확인하세요. 짐은 서울역에 맡기고 오면 가볍습니다.',
          ja: 'ソウル駅から1号線に乗れば水原駅まで一度で行けます。KTXは水原に停まる列車が別にあるのでアプリで確認してください。荷物はソウル駅に預ければ軽くなります。',
          zh: '从首尔站换乘1号线可以一路到水原站。KTX 有停靠水原的班次，请在应用上确认。行李寄存在首尔站会轻松很多。',
          en: 'Change to Line 1 at Seoul Station and ride straight to Suwon. Only some KTX trains stop at Suwon — check the app. Leaving the bags at Seoul Station keeps the day light.'
        } },
      { phase: 'afternoon', time: '14:00', name: { ko: '수원 화성', ja: '水原華城', zh: '水原华城', en: 'Suwon Hwaseong Fortress' }, q: '수원화성', move: { ko: '버스·도보 약 20분', ja: 'バス・徒歩約20分', zh: '巴士或步行约20分钟', en: 'Bus and walk, about 20 min' },
        desc: {
          ko: '성곽을 따라 걷는 길은 겨울에도 좋습니다. 성문과 망루를 지나며 한 바퀴 돌면 두 시간, 해 질 무렵이 가장 예쁘지만 어두워지기 전에 내려오세요.',
          ja: '城壁に沿って歩く道は冬もいいです。門と望楼を抜けて一周すると2時間、日が沈むころがいちばんきれいですが、暗くなる前に下りてください。',
          zh: '沿着城墙走的路冬天也好。穿过城门和望楼绕一圈约两小时，日落时最好看，但要在天黑前下来。',
          en: 'The walk along the wall is good in winter too. A loop past the gates and watchtowers takes about two hours; sunset is the best light, but come down before dark.'
        },
        photo: 'seoul-p4' },
      { phase: 'return', time: '16:30', name: { ko: '수원역', ja: '水原駅', zh: '水原站', en: 'Suwon Station' }, q: '수원역', move: { ko: '버스·도보 약 20분', ja: 'バス・徒歩約20分', zh: '巴士或步行约20分钟', en: 'Bus and walk, about 20 min' },
        desc: {
          ko: '수원역에서 서울역으로 돌아가 청주공항행 버스로, 또는 KTX로 오송역까지 간 뒤 공항버스로 갈아탑니다. 귀국편이 이른 아침이면 이 순서를 거꾸로 잡아 공항 근처에서 하룻밤을 자는 편이 안전합니다.',
          ja: '水原駅からソウル駅に戻り清州空港行きのバスで、またはKTXで五松駅まで行き空港バスに乗り換えます。帰国便が早朝なら、この順番を逆にして空港近くで一泊するほうが安全です。',
          zh: '从水原站回首尔站，再坐去清州机场的巴士；或坐 KTX 到五松站换机场巴士。回国航班是清早的话，把这个顺序倒过来、在机场附近住一晚更稳妥。',
          en: 'Back to Seoul Station for the Cheongju airport bus, or take the KTX to Osong and change to the airport bus. With an early-morning flight home, reverse the order and sleep near the airport instead.'
        } }
    ]
  },
  conds: [
    { k: { ko: '입국 공항', ja: '入国の空港', zh: '入境机场', en: 'Arrival airport' }, v: { ko: '청주 (김해·양양도 같은 방식)', ja: '清州（金海・襄陽も同じ形）', zh: '清州（金海、襄阳同理）', en: 'Cheongju (Gimhae and Yangyang work the same way)' } },
    { k: { ko: '서울까지', ja: 'ソウルまで', zh: '到首尔', en: 'Into Seoul' }, v: { ko: '공항버스 1시간 40분 · 오송역 경유 50분 안팎', ja: '空港バス1時間40分・五松駅経由50分前後', zh: '机场巴士1小时40分，经五松站约50分钟', en: 'Airport bus 1 hr 40 min, or about 50 min via Osong' } },
    { k: { ko: '1박 숙소', ja: '1泊の宿', zh: '一晚住处', en: 'One night' }, v: { ko: '서울역·명동 근처', ja: 'ソウル駅・明洞近く', zh: '首尔站、明洞附近', en: 'Near Seoul Station or Myeongdong' } },
    { k: { ko: '짐', ja: '荷物', zh: '行李', en: 'Bags' }, v: { ko: '역 물품보관함 · 공항 택배 접수', ja: '駅ロッカー・空港宅配', zh: '车站储物柜、机场寄送', en: 'Station lockers, airport courier' } },
    { k: { ko: '귀환', ja: '帰り', zh: '返程', en: 'Return' }, v: { ko: '수원역 → 서울역 → 청주공항', ja: '水原駅 → ソウル駅 → 清州空港', zh: '水原站 → 首尔站 → 清州机场', en: 'Suwon → Seoul Station → Cheongju airport' } },
    { k: { ko: '미리 확인', ja: '事前確認', zh: '提前确认', en: 'Check first' }, v: { ko: '버스·기차 시간표 (공항 홈페이지 · 코레일 앱)', ja: 'バス・列車の時刻（空港サイト・コレールアプリ）', zh: '巴士和列车时刻（机场网站、Korail 应用）', en: 'Bus and train times on the airport site and the Korail app' } }
  ],
  places: [
    { name: { ko: '청주국제공항', ja: '清州国際空港', zh: '清州国际机场', en: 'Cheongju airport' }, region: 'jeolla', q: '청주국제공항', hot: true, note: { ko: '서울·경기 남부와 가까운 입국구. 이 코스의 출발점입니다.', ja: 'ソウル・京畿南部に近い入り口。このコースの出発点です。', zh: '离首尔和京畿南部很近的入口，也是这条路线的起点。', en: 'The gateway closest to Seoul and southern Gyeonggi — where this route starts.' } },
    { name: { ko: '김해국제공항', ja: '金海国際空港', zh: '金海国际机场', en: 'Gimhae airport' }, region: 'gyeongsang', q: '김해국제공항', note: { ko: '부산 도심과 바로 이어집니다. 서울은 부산역에서 KTX로 2시간 반 안팎.', ja: '釜山市内と直結。ソウルへは釜山駅からKTXで2時間半前後。', zh: '与釜山市区直接相连。去首尔可在釜山站坐 KTX 约两个半小时。', en: 'It opens straight onto Busan; Seoul is about two and a half hours by KTX from Busan Station.' } },
    { name: { ko: '양양국제공항', ja: '襄陽国際空港', zh: '襄阳国际机场', en: 'Yangyang airport' }, region: 'gangwon', q: '양양국제공항', note: { ko: '동해안 쪽 입국구. 서울로는 버스나 강릉역 KTX를 이용합니다.', ja: '東海岸側の入り口。ソウルへはバスか江陵駅のKTXを使います。', zh: '东海岸一侧的入口。去首尔坐巴士或到江陵站坐 KTX。', en: 'The east-coast gateway; reach Seoul by coach or by KTX from Gangneung.' } },
    { name: { ko: '대구국제공항', ja: '大邱国際空港', zh: '大邱国际机场', en: 'Daegu airport' }, region: 'gyeongsang', q: '대구국제공항', note: { ko: '동대구역으로 이어져 서울까지 KTX 2시간 안팎.', ja: '東大邱駅につながり、ソウルまでKTX2時間前後。', zh: '连到东大邱站，去首尔 KTX 约两小时。', en: 'Linked to Dongdaegu station, about two hours to Seoul by KTX.' } },
    { name: { ko: '무안국제공항', ja: '務安国際空港', zh: '务安国际机场', en: 'Muan airport' }, region: 'jeolla', q: '무안국제공항', note: { ko: '서남권 입국구. 광주송정역 KTX로 서울까지 이어집니다.', ja: '西南圏の入り口。光州松汀駅のKTXでソウルにつながります。', zh: '西南圈的入口。可到光州松汀站坐 KTX 去首尔。', en: 'The south-west gateway, connecting to Seoul by KTX from Gwangju Songjeong.' } },
    { name: { ko: '서울역', ja: 'ソウル駅', zh: '首尔站', en: 'Seoul Station' }, region: 'capital', q: '서울역', note: { ko: '이 코스의 1박 거점. 물품보관함과 공항버스 정류장이 함께 있습니다.', ja: 'このコースの一泊拠点。ロッカーと空港バス乗り場がそろっています。', zh: '这条路线的过夜据点，有储物柜和机场巴士站。', en: 'The night stop for this route, with lockers and the airport bus stop in one place.' } },
    { name: { ko: '수원 화성', ja: '水原華城', zh: '水原华城', en: 'Suwon Hwaseong' }, region: 'capital', q: '수원화성', note: { ko: '성곽을 따라 걷는 두 시간. 겨울 오후에 가장 조용합니다.', ja: '城壁沿いを歩く2時間。冬の午後がいちばん静かです。', zh: '沿城墙走两小时。冬天下午最安静。', en: 'Two hours along the wall — quietest on a winter afternoon.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早餐', en: 'Breakfast' }, emoji: '🍲', dish: { ko: '설렁탕 · 북엇국', ja: 'ソルロンタン・干しスケトウダラスープ', zh: '雪浓汤、明太鱼汤', en: 'Seolleongtang · dried pollack soup' }, note: { ko: '서울역 근처에서 진한 국물로 하루를 엽니다.', ja: 'ソウル駅近くで濃いスープから一日を始めます。', zh: '在首尔站附近用浓汤开启一天。', en: 'A deep broth near Seoul Station starts the day.' } },
    { slot: { ko: '점심', ja: '昼', zh: '午餐', en: 'Lunch' }, emoji: '🥘', dish: { ko: '빈대떡 · 육회 · 칼국수', ja: 'ビンデトク・ユッケ・カルグクス', zh: '绿豆煎饼、生牛肉、刀削面', en: 'Bindaetteok · yukhoe · knife noodles' }, note: { ko: '시장 안에서 한 접시씩 나눠 먹기 좋습니다.', ja: '市場の中で一皿ずつ分けて食べるのに向いています。', zh: '在市场里一碟一碟分着吃最合适。', en: 'Share a plate at a time inside the market.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🐟', dish: { ko: '붕어빵 · 호떡', ja: 'パンパン・ホットク', zh: '鲫鱼饼、糖饼', en: 'Bungeoppang · hotteok' }, note: { ko: '겨울 시장 골목의 냄새를 따라가면 됩니다.', ja: '冬の市場の路地の匂いをたどればいいです。', zh: '跟着冬天市场小巷的香味走就行。', en: 'Follow the smell of a winter market alley.' } },
    { slot: { ko: '저녁', ja: '夕食', zh: '晚餐', en: 'Dinner' }, emoji: '🍖', dish: { ko: '수원 왕갈비 · 갈비탕', ja: '水原ワンカルビ・カルビタン', zh: '水原大王排骨、排骨汤', en: 'Suwon king galbi · galbitang' }, note: { ko: '수원에서 마무리하면 기차역이 바로 앞입니다.', ja: '水原で締めれば駅がすぐ前です。', zh: '在水原收尾，车站就在眼前。', en: 'Finish in Suwon with the station right there.' } }
  ],
  photos: [
    { file: 'seoul-p3', cap: { ko: 'N서울타워에서 본 서울 야경', ja: 'Nソウルタワーから見たソウルの夜景', zh: '从 N 首尔塔看首尔夜景', en: 'Seoul at night from N Seoul Tower' } },
    { file: 'seoul-cover', cap: { ko: '경복궁 근정전', ja: '景福宮勤政殿', zh: '景福宫勤政殿', en: 'Geunjeongjeon hall at Gyeongbokgung' } },
    { file: 'seoul-p1', cap: { ko: '광장시장의 빈대떡', ja: '広場市場のビンデトク', zh: '广藏市场的绿豆煎饼', en: 'Bindaetteok at Gwangjang Market' } }
  ],
  tip: {
    ko: '지방 공항은 국제선 운항편이 적어 요일마다 시간표가 다릅니다. 입국 항공편과 서울로 가는 버스 막차를 먼저 맞추고, 1박 숙소는 서울역 근처로 잡으세요. 수원 화성은 겨울에 해가 이르게 지므로 오후 일정은 15시 전에 시작하는 편이 좋습니다.',
    ja: '地方空港は国際線が少なく曜日ごとに時刻が違います。到着便とソウル行きバスの終発を先に合わせ、一泊の宿はソウル駅の近くに。水原華城は冬に日が早く沈むので、午後の予定は15時前に始めると安心です。',
    zh: '地方机场国际航班较少，每周时刻不同。先把入境航班和去首尔巴士的末班对上，一晚的住处订在首尔站附近。水原华城冬天日落早，下午的安排最好在十五点前开始。',
    en: 'Regional airports run few international flights, and the timetable differs by day. Match your arrival with the last bus to Seoul, and book the night near Seoul Station. Suwon’s sunset comes early in winter — start the afternoon before three.'
  }
},
