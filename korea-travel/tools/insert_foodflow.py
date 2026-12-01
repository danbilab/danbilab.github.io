# -*- coding: utf-8 -*-
"""Insert a 4-step food flow block into every city in assets/data.js (once)."""
import json, re, sys

PATH = "assets/data.js"
src = open(PATH, encoding="utf-8").read()

def L(ko, en, ja, zh):
    return {"ko": ko, "en": en, "ja": ja, "zh": zh}

FLOWS = {
"seoul": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("서울역·시청","Seoul Station · City Hall","ソウル駅・市庁","首尔站、市厅"), L("설렁탕·북엇국","Seolleongtang · pollack soup","ソルロンタン・干しスケトウダラのスープ","雪浓汤、明太鱼汤")),
  (L("점심","Lunch","昼","午餐"), L("광장시장","Gwangjang Market","広場市場","广藏市场"), L("빈대떡·칼국수·육회","Mung-bean pancake · knife noodles · raw beef","ビンデトク・カルグクス・ユッケ","绿豆煎饼、刀削面、生拌牛肉")),
  (L("오후","Afternoon","午後","下午"), L("익선동·북촌","Ikseon-dong · Bukchon","益善洞・北村","益善洞、北村"), L("약과·호떡·커피","Yakgwa · hotteok · coffee","薬菓・ホットク・コーヒー","药果、糖饼、咖啡")),
  (L("저녁","Dinner","夜","晚餐"), L("명동·을지로","Myeongdong · Euljiro","明洞・乙支路","明洞、乙支路"), L("삼겹살·냉면·김치찌개","Pork belly · cold noodles · kimchi stew","サムギョプサル・冷麺・キムチチゲ","五花肉、冷面、泡菜汤")),
 ],
 "note": L("시장에서 하루를 열고 골목 디저트로 넘어가, 저녁은 고기 한 점으로 닫습니다. 점심 전 오전이 시장이 가장 조용합니다.",
           "Open at a market, cross to an alley dessert, and close with one slice of pork. Before noon the market is at its quietest.",
           "市場で一日を開き、路地のデザートに移り、夜は肉一切れで閉じます。昼前の午前が市場がいちばん静かです。",
           "在市场开始一天，转到小巷的甜点，晚上用一块烤肉收尾。午饭前的上午市场最安静。")},
"busan": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("부산역·서면","Busan Station · Seomyeon","釜山駅・西面","釜山站、西面"), L("돼지국밥","Pork soup with rice","テジクッパ","猪肉汤饭")),
  (L("점심","Lunch","昼","午餐"), L("자갈치시장","Jagalchi Market","チャガルチ市場","札嘎其市场"), L("회·밀면","Raw fish · milmyeon","刺身・ミルミョン","生鱼片、麦面")),
  (L("오후","Afternoon","午後","下午"), L("영도 흰여울","Yeongdo, Huinnyeoul","影島ヒンヨウル","影岛白浪") , L("커피·씨앗호떡","Coffee · seed hotteok","コーヒー・種入りホットク","咖啡、瓜子糖饼")),
  (L("저녁","Dinner","夜","晚餐"), L("광안리","Gwangalli","広安里","广安里"), L("조개구이·어묵","Grilled shellfish · fish cake","貝焼き・練り物","烤贝、鱼饼")),
 ],
 "note": L("국밥으로 시작해 시장에서 회를 뜨고, 바다를 끼고 앉아 저녁을 먹습니다. 부산은 끼니 사이 이동이 짧습니다.",
           "Start with pork soup, take raw fish at the market, and sit by the sea for dinner. In Busan the gaps between meals are short.",
           "クッパで始め、市場で刺身をとり、海辺に座って夜を食べます。釜山は食事の間の移動が短いです。",
           "用汤饭开始，在市场吃生鱼片，坐在海边吃晚饭。釜山两顿之间走路就到。")},
"jeju": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("동문시장","Dongmun Market","東門市場","东门市场"), L("몸국·전복죽","Momguk · abalone porridge","モムグク・アワビ粥","猪肉荞麦汤、鲍鱼粥")),
  (L("점심","Lunch","昼","午餐"), L("제주시","Jeju City","済州市","济州市"), L("고기국수·물회","Pork noodles · cold raw-fish soup","コギククス・ムルフェ","肉面、水拌生鱼")),
  (L("오후","Afternoon","午後","下午"), L("애월·한림","Aewol · Hallim","涯月・翰林","涯月、翰林"), L("감귤·오메기떡·커피","Tangerines · omegi rice cake · coffee","柑橘・オメギ餅・コーヒー","橘子、艾草年糕、咖啡")),
  (L("저녁","Dinner","夜","晚餐"), L("제주시·서귀포","Jeju City · Seogwipo","済州市・西帰浦","济州市、西归浦"), L("흑돼지·고등어구이","Black pork · grilled mackerel","黒豚・サバ焼き","黑猪肉、烤青花鱼")),
 ],
 "note": L("제주는 끼니마다 바다와 밭이 바뀝니다. 아침은 시장에서, 점심은 시내에서, 오후는 바다 쪽으로 달리며 디저트를 고르세요.",
           "On Jeju the sea and the fields change with each meal. Breakfast at the market, lunch in town, then drive toward the water for dessert.",
           "済州は食事ごとに海と畑が変わります。朝は市場で、昼は市内で、午後は海へ向かって走りながらデザートを選んでください。",
           "济州每顿饭的海和田野都不一样。早上在市场，中午在城里，下午往海边开，顺手挑个甜点。")},
"gyeongju": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("경주 중앙시장","Gyeongju Jungang Market","慶州中央市場","庆州中央市场"), L("국밥·잔치국수","Soup rice · janchi-guksu","クッパ・チャンチククス","汤饭、宴会面")),
  (L("점심","Lunch","昼","午餐"), L("황남동","Hwangnam-dong","皇南洞","皇南洞"), L("육회물회·한정식","Beef mulhoe · hanjeongsik","ユッケムルフェ・韓定食","牛肉水拌、韩定食")),
  (L("오후","Afternoon","午後","下午"), L("황리단길","Hwangnidan-gil","ファンリダンギル","皇理团街"), L("팥빵·찰보리빵","Red-bean bread · barley bread","小豆パン・もち麦パン","红豆面包、糯麦面包")),
  (L("저녁","Dinner","夜","晚餐"), L("보문·동천동","Bomun · Dongcheon-dong","普門・東川洞","普门、东川洞"), L("한우·쌈밥","Hanwoo beef · ssam rice","韓牛・サムパプ","韩牛、包饭")),
 ],
 "note": L("경주는 낮이 길어 천천히 먹기 좋습니다. 점심을 조금 가볍게 하고 오후 간식을 넉넉히 잡으세요.",
           "Gyeongju's days are long, which suits slow eating. Keep lunch light and leave room for the afternoon.",
           "慶州は日が長く、ゆっくり食べるのに向いています。昼を軽めにして、午後のおやつを多めに取ってください。",
           "庆州白天长，适合慢慢吃。午饭吃轻一点，给下午的零食留位置。")},
"gangneung": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("경포·주문진","Gyeongpo · Jumunjin","鏡浦・注文津","镜浦、注文津"), L("감자옹심이","Potato dumpling soup","ジャガイモのオンジミ","土豆丸子汤")),
  (L("점심","Lunch","昼","午餐"), L("초당동","Chodang-dong","草堂洞","草堂洞"), L("초당순두부","Chodang soft tofu","草堂スンドゥブ","草堂嫩豆腐")),
  (L("오후","Afternoon","午後","下午"), L("안목해변","Anmok Beach","安木海辺","安木海边"), L("커피·닭강정","Coffee · sweet crispy chicken","コーヒー・タッカンジョン","咖啡、炸鸡块")),
  (L("저녁","Dinner","夜","晚餐"), L("사천·강문","Sacheon · Gangmun","沙川・江門","沙川、江门"), L("회·해물탕","Raw fish · seafood stew","刺身・海鮮鍋","生鱼片、海鲜锅")),
 ],
 "note": L("아침은 뜨끈한 감자옹심이, 점심은 두부, 오후는 바다 앞 커피. 강릉은 커피 한 잔을 위해 한 시간을 비워 두는 곳입니다.",
           "Warm potato dumplings, tofu at noon, coffee in front of the sea. In Gangneung you set aside an hour for one cup.",
           "朝は温かいオンジミ、昼は豆腐、午後は海の前のコーヒー。江陵はコーヒー一杯のために一時間を空けておく街です。",
           "早上热的土豆丸子汤，中午豆腐，下午海边咖啡。江陵会为一杯咖啡留出一小时。")},
"jeonju": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("남부시장","Nambu Market","南部市場","南部市场"), L("콩나물국밥","Bean-sprout soup rice","もやしクッパ","豆芽汤饭")),
  (L("점심","Lunch","昼","午餐"), L("한옥마을·남부시장","Hanok village · Nambu Market","韓屋村・南部市場","韩屋村、南部市场"), L("전주비빔밥","Jeonju bibimbap","全州ビビンバ","全州拌饭")),
  (L("오후","Afternoon","午後","下午"), L("한옥마을 골목","Hanok village alleys","韓屋村の路地","韩屋村小巷"), L("모주·초코파이","Moju · choco-pie","モジュ・チョコパイ","母酒、巧克力派")),
  (L("저녁","Dinner","夜","晚餐"), L("남부시장 청년몰","Nambu Market youth mall","南部市場チョンニョンモール","南部市场青年街"), L("전·국수·막걸리","Pancakes · noodles · makgeolli","チヂミ・麺・マッコリ","煎饼、面、马格利")),
 ],
 "note": L("전주는 세 끼를 같은 시장에서 해결할 수 있습니다. 아침 국밥, 점심 비빔밥, 저녁 전과 막걸리 — 사이사이 골목을 걷습니다.",
           "In Jeonju three meals can come from one market: soup rice, bibimbap, then pancakes and makgeolli, with alleys in between.",
           "全州は三食を同じ市場で済ませられます。朝はクッパ、昼はビビンバ、夜はチヂミとマッコリ。合間に路地を歩きます。",
           "全州三顿都能在同一个市场解决：早上汤饭，中午拌饭，晚上煎饼配马格利，中间就逛小巷。")},
"yeosu": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("여수역·학동","Yeosu Station · Hakdong","麗水駅・鶴洞","丽水站、鹤洞"), L("해장국·국밥","Hangover soup · soup rice","ヘジャングク・クッパ","解酒汤、汤饭")),
  (L("점심","Lunch","昼","午餐"), L("교동시장·중앙동","Gyodong Market · Jungang-dong","校洞市場・中央洞","校洞市场、中央洞"), L("서대회·게장백반","Sole sashimi · crab with rice","スデフェ・ケジャン定食","舌鳎生鱼片、酱蟹套餐")),
  (L("오후","Afternoon","午後","下午"), L("돌산·이순신광장","Dolsan · Yi Sun-sin Square","突山・李舜臣広場","突山、李舜臣广场"), L("갓김치·커피","Mustard kimchi · coffee","カッキムチ・コーヒー","芥菜泡菜、咖啡")),
  (L("저녁","Dinner","夜","晚餐"), L("낭만포차 거리","Romantic pocha street","ロマンポチャ通り","浪漫布车街"), L("조개구이·해물라면","Grilled shellfish · seafood ramyeon","貝焼き・海鮮ラーメン","烤贝、海鲜拉面")),
 ],
 "note": L("바다를 보면서 먹는 하루입니다. 갓김치는 사서 들고 다니면 냄새가 나니 마지막에 사세요.",
           "A day eaten looking at the sea. Buy mustard kimchi last — it travels badly.",
           "海を見ながら食べる一日です。カッキムチは持ち歩くと匂うので最後に買ってください。",
           "这是看着海吃的一天。芥菜泡菜带着走会串味，最后再买。")},
"sokcho": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("아바이마을","Abai Village","アバイ村","阿爸村"), L("아바이순대·국밥","Abai sundae · soup rice","アバイスンデ・クッパ","阿爸米肠、汤饭")),
  (L("점심","Lunch","昼","午餐"), L("중앙시장","Jungang Market","中央市場","中央市场"), L("오징어순대·닭강정","Squid sundae · sweet crispy chicken","イカスンデ・タッカンジョン","鱿鱼米肠、炸鸡块")),
  (L("오후","Afternoon","午後","下午"), L("영금정·청호동","Yeonggeumjeong · Cheongho-dong","永郎湖・青湖洞","灵琴亭、青湖洞"), L("커피·쥐포","Coffee · dried filefish","コーヒー・クジポ","咖啡、烤鱼脯")),
  (L("저녁","Dinner","夜","晚餐"), L("대포항·중앙시장","Daepo harbour · Jungang Market","大浦港・中央市場","大浦港、中央市场"), L("물회·조개구이","Cold raw-fish soup · grilled shellfish","ムルフェ・貝焼き","水拌生鱼、烤贝")),
 ],
 "note": L("산과 바다 사이에서 먹는 하루입니다. 닭강정은 봉지째 사서 바다까지 들고 가는 게 이 동네 방식입니다.",
           "A day of eating between mountain and sea. Here you buy the chicken by the bag and carry it to the water.",
           "山と海の間で食べる一日です。タッカンジョンは袋ごと買って海まで持っていくのがこの街の流儀です。",
           "这是在山与海之间吃的一天。这里买炸鸡块是一袋一袋买，拎到海边去吃。")},
"damyang": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("담양터미널","Damyang terminal","潭陽ターミナル","潭阳客运站"), L("잔치국수·국밥","Janchi-guksu · soup rice","チャンチククス・クッパ","宴会面、汤饭")),
  (L("점심","Lunch","昼","午餐"), L("죽녹원 근처","Near Juknokwon","竹緑苑の近く","竹绿苑附近"), L("떡갈비·국수","Tteokgalbi · noodles","トッカルビ・麺","排骨饼、面")),
  (L("오후","Afternoon","午後","下午"), L("관방제림·메타세쿼이아길","Gwanbangjerim · metasequoia road","官防堤林・メタセコイア並木","官防堤林、水杉路"), L("딸기·죽순·커피","Strawberries · bamboo shoots · coffee","イチゴ・タケノコ・コーヒー","草莓、竹笋、咖啡")),
  (L("저녁","Dinner","夜","晚餐"), L("담양읍","Damyang town","潭陽邑","潭阳邑"), L("떡갈비·전·막걸리","Tteokgalbi · pancakes · makgeolli","トッカルビ・チヂミ・マッコリ","排骨饼、煎饼、马格利")),
 ],
 "note": L("대나무숲 사이로 걷다가 먹는 하루입니다. 떡갈비는 두 번 먹어도 좋으니 점심과 저녁에 나눠 보세요.",
           "A day of walking the bamboo and eating in between. Tteokgalbi is good twice — split it between lunch and dinner.",
           "竹藪を歩きながら食べる一日です。トッカルビは二度食べてもいいので、昼と夜に分けてください。",
           "这是在竹林间走、顺便吃的一天。排骨饼吃两次也不腻，午饭晚饭各来一次。")},
"anseong": {
 "steps": [
  (L("아침","Breakfast","朝","早上"), L("안성터미널","Anseong terminal","安城ターミナル","安城客运站"), L("국밥·해장국","Soup rice · hangover soup","クッパ・ヘジャングク","汤饭、解酒汤")),
  (L("점심","Lunch","昼","午餐"), L("안성 중앙시장","Anseong Jungang Market","安城中央市場","安城中央市场"), L("장터국밥·전","Market soup rice · pancakes","市場クッパ・チヂミ","市场汤饭、煎饼")),
  (L("오후","Afternoon","午後","下午"), L("안성천·칠장사 가는 길","Anseong stream road","安城川・七長寺へ","安城川、七长寺路"), L("포도·배·인삼","Grapes · pears · ginseng","ぶどう・梨・高麗人参","葡萄、梨、人参")),
  (L("저녁","Dinner","夜","晚餐"), L("안성 시내","Anseong town","安城市内","安城市内"), L("한우 구이·국밥","Hanwoo grill · soup rice","韓牛焼き・クッパ","韩牛烤肉、汤饭")),
 ],
 "note": L("안성은 아침과 점심을 시장에서, 저녁을 한우로 나누면 하루가 딱 맞습니다. 가을에는 포도, 겨울에는 배를 사 두세요.",
           "Have market breakfast and lunch, then hanwoo at night, and the day fits. Buy grapes in autumn, pears in winter.",
           "安城は朝と昼を市場で、夜を韓牛に分けると一日がちょうど収まります。秋はぶどう、冬は梨を買ってください。",
           "安城早上和中午在市场吃、晚上吃韩牛，一天就刚刚好。秋天买葡萄，冬天买梨。")},
}

def js(obj, indent):
    txt = json.dumps(obj, ensure_ascii=False, indent=1)
    pad = " " * indent
    return txt.replace("\n", "\n" + pad)

count = 0
for cid, fl in FLOWS.items():
    anchor = "    id: '%s', region" % cid
    i = src.index(anchor)
    j = src.index("\n    photos: [", i)
    if "foodFlow:" in src[i:j]:
        print("skip (already)", cid); continue
    block = "\n    foodFlow: {\n"
    block += "      steps: [\n"
    rows = []
    for when, where, eat in fl["steps"]:
        rows.append("        { when: %s, where: %s, eat: %s }" % (
            js(when, 10).replace("\n", " "), js(where, 10).replace("\n", " "), js(eat, 10).replace("\n", " ")))
    block += ",\n".join(rows) + "\n"
    block += "      ],\n"
    block += "      note: %s\n" % json.dumps(fl["note"], ensure_ascii=False)
    block += "    },"
    src = src[:j] + block + src[j:]
    count += 1

open(PATH, "w", encoding="utf-8").write(src)
print("inserted", count, "foodFlow blocks")
