#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""단비 사주·타로 — 번역 용어집.

- INLINE: 문장 안에서도 치환하는 역술 전문용어(2자 이상). 기계번역이 엉뚱하게 옮기는 말들.
- OVERRIDES: 문자열 전체가 이 말일 때만 적용하는 보정(1자 낱말, 동음이의어).
  사주 용어는 원어(한자)를 괄호로 함께 남겨 뜻을 잃지 않게 합니다.
"""

INLINE = [
    # 십성
    ('비견', 'Friend (比肩)', '比肩', '比肩'),
    ('겁재', 'Rob Wealth (劫財)', '劫財', '劫财'),
    ('식신', 'Eating God (食神)', '食神', '食神'),
    ('상관', 'Hurting Officer (傷官)', '傷官', '伤官'),
    ('편재', 'Indirect Wealth (偏財)', '偏財', '偏财'),
    ('정재', 'Direct Wealth (正財)', '正財', '正财'),
    ('편관', 'Seven Killings (偏官)', '偏官', '偏官'),
    ('정관', 'Direct Officer (正官)', '正官', '正官'),
    ('편인', 'Indirect Resource (偏印)', '偏印', '偏印'),
    ('정인', 'Direct Resource (正印)', '正印', '正印'),
    ('비겁', 'Peer group (比劫)', '比劫', '比劫'),
    ('식상', 'Output group (食傷)', '食傷', '食伤'),
    ('재성', 'Wealth group (財星)', '財星', '财星'),
    ('관성', 'Officer group (官星)', '官星', '官星'),
    ('인성', 'Resource group (印星)', '印星', '印星'),
    # 강약·용신
    ('신강', 'strong day master (身強)', '身強', '身强'),
    ('신약', 'weak day master (身弱)', '身弱', '身弱'),
    ('중화', 'balanced (中和)', '中和', '中和'),
    ('용신', 'Yongshin (用神)', '用神', '用神'),
    ('희신', 'favorable element (喜神)', '喜神', '喜神'),
    ('기신', 'unfavorable element (忌神)', '忌神', '忌神'),
    ('대운', 'major luck cycle (大運)', '大運', '大运'),
    ('세운', 'yearly luck (歲運)', '歲運', '岁运'),
    ('월운', 'monthly luck (月運)', '月運', '月运'),
    ('일주', 'day pillar (日柱)', '日柱', '日柱'),
    ('일간', 'day master (日干)', '日干', '日干'),
    ('일지', 'day branch (日支)', '日支', '日支'),
    ('시주', 'hour pillar (時柱)', '時柱', '时柱'),
    ('월주', 'month pillar (月柱)', '月柱', '月柱'),
    ('연주', 'year pillar (年柱)', '年柱', '年柱'),
    ('사주팔자', 'four pillars and eight characters (四柱八字)', '四柱八字', '四柱八字'),
    ('사주', 'saju (四柱)', '四柱', '四柱'),
    ('만세력', 'Myeongri calendar', '万歳暦', '万年历'),
    ('천간', 'heavenly stems (天干)', '天干', '天干'),
    ('지지', 'earthly branches (地支)', '地支', '地支'),
    ('오행', 'five elements (五行)', '五行', '五行'),
    ('음양', 'yin and yang (陰陽)', '陰陽', '阴阳'),
    ('신살', 'special stars (神煞)', '神煞', '神煞'),
    ('격국', 'chart pattern (格局)', '格局', '格局'),
    ('조후', 'seasonal balance (調候)', '調候', '调候'),
    ('삼합', 'three-harmony (三合)', '三合', '三合'),
    ('육합', 'six-harmony (六合)', '六合', '六合'),
    ('상충', 'clash (相沖)', '相沖', '相冲'),
    ('상생', 'generating cycle (相生)', '相生', '相生'),
    ('상극', 'overcoming cycle (相克)', '相克', '相克'),
    ('겉궁합', 'surface compatibility', '表面的な相性', '表面合盘'),
    ('속궁합', 'deep compatibility', '本質的な相性', '深层合盘'),
    # 신살
    ('천을귀인', 'Heavenly Noble (天乙貴人)', '天乙貴人', '天乙贵人'),
    ('도화살', 'Peach Blossom (桃花煞)', '桃花煞', '桃花煞'),
    ('역마살', 'Wandering Horse (驛馬煞)', '驛馬煞', '驿马煞'),
    ('화개살', 'Canopy (華蓋煞)', '華蓋煞', '华盖煞'),
    ('문창귀인', 'Literary Noble (文昌貴人)', '文昌貴人', '文昌贵人'),
    ('양인살', 'Yang Blade (羊刃煞)', '羊刃煞', '羊刃煞'),
    ('백호살', 'White Tiger (白虎煞)', '白虎煞', '白虎煞'),
    ('괴강살', 'Gwaegang (魁罡煞)', '魁罡煞', '魁罡煞'),
    ('홍염살', 'Red Charm (紅艶煞)', '紅艶煞', '红艳煞'),
    ('공망', 'void (空亡)', '空亡', '空亡'),
    # 손금·관상
    ('생명선', 'life line', '生命線', '生命线'),
    ('두뇌선', 'head line', '頭脳線', '智慧线'),
    ('감정선', 'heart line', '感情線', '感情线'),
    ('운명선', 'fate line', '運命線', '事业线'),
    ('태양선', 'sun line', '太陽線', '太阳线'),
    ('재물선', 'money line', '財運線', '财运线'),
    ('결혼선', 'marriage line', '結婚線', '婚姻线'),
    ('건강선', 'health line', '健康線', '健康线'),
    ('성공선', 'success line', '成功線', '成功线'),
    ('사업선', 'business line', '事業線', '事业线'),
    ('손금', 'palm reading', '手相', '手相'),
    ('관상', 'face reading', '顔相', '面相'),
    ('귀상', 'ear reading', '耳相', '耳相'),
    ('족상', 'foot reading', '足相', '足相'),
    ('왼손', 'left hand', '左手', '左手'),
    ('오른손', 'right hand', '右手', '右手'),
    # 서양
    ('별자리', 'zodiac sign', '星座', '星座'),
    ('띠별', 'by zodiac animal', '干支別', '按生肖'),
    ('띠', 'zodiac animal', '干支', '生肖'),
    ('수비학', 'numerology', '数秘術', '数字命理'),
    ('라이프 패스', 'Life Path', 'ライフパス', '生命灵数'),
    ('전생', 'past life', '前世', '前世'),
    ('타로', 'tarot', 'タロット', '塔罗'),
    ('메이저 아르카나', 'Major Arcana', '大アルカナ', '大阿尔卡那'),
    ('정방향', 'upright', '正位置', '正位'),
    ('역방향', 'reversed', '逆位置', '逆位'),
    ('수정구', 'crystal ball', '水晶玉', '水晶球'),
    ('주역', 'I Ching', '易経', '易经'),
    ('64괘', '64 hexagrams', '64卦', '64卦'),
    ('운명의 수레바퀴', 'Wheel of Fortune', '運命の輪', '命运之轮'),
    ('매달린 사람', 'The Hanged Man', '吊された男', '倒吊人'),
    # 띠
    ('쥐띠', 'Rat', '子年（ねずみ）', '鼠'),
    ('소띠', 'Ox', '丑年（うし）', '牛'),
    ('호랑이띠', 'Tiger', '寅年（とら）', '虎'),
    ('토끼띠', 'Rabbit', '卯年（うさぎ）', '兔'),
    ('용띠', 'Dragon', '辰年（たつ）', '龙'),
    ('뱀띠', 'Snake', '巳年（へび）', '蛇'),
    ('말띠', 'Horse', '午年（うま）', '马'),
    ('양띠', 'Sheep', '未年（ひつじ）', '羊'),
    ('원숭이띠', 'Monkey', '申年（さる）', '猴'),
    ('닭띠', 'Rooster', '酉年（とり）', '鸡'),
    ('개띠', 'Dog', '戌年（いぬ）', '狗'),
    ('돼지띠', 'Pig', '亥年（いのしし）', '猪'),
    # 별자리
    ('양자리', 'Aries', '牡羊座', '白羊座'),
    ('황소자리', 'Taurus', '牡牛座', '金牛座'),
    ('쌍둥이자리', 'Gemini', '双子座', '双子座'),
    ('게자리', 'Cancer', '蟹座', '巨蟹座'),
    ('사자자리', 'Leo', '獅子座', '狮子座'),
    ('처녀자리', 'Virgo', '乙女座', '处女座'),
    ('천칭자리', 'Libra', '天秤座', '天秤座'),
    ('전갈자리', 'Scorpio', '蠍座', '天蝎座'),
    ('사수자리', 'Sagittarius', '射手座', '射手座'),
    ('염소자리', 'Capricorn', '山羊座', '摩羯座'),
    ('물병자리', 'Aquarius', '水瓶座', '水瓶座'),
    ('물고기자리', 'Pisces', '魚座', '双鱼座'),
    # 오라 컬러
    ('코랄 레드', 'Coral Red', 'コーラルレッド', '珊瑚红'),
    ('딥 네이비', 'Deep Navy', 'ディープネイビー', '深海军蓝'),
    ('샴페인 골드', 'Champagne Gold', 'シャンパンゴールド', '香槟金'),
    ('에메랄드 그린', 'Emerald Green', 'エメラルドグリーン', '祖母绿'),
    ('라벤더 퍼플', 'Lavender Purple', 'ラベンダーパープル', '薰衣草紫'),
    ('아이보리', 'Ivory', 'アイボリー', '象牙白'),
    ('버건디', 'Burgundy', 'バーガンディ', '勃艮第红'),
    ('스카이 블루', 'Sky Blue', 'スカイブルー', '天蓝色'),
    ('올리브 그린', 'Olive Green', 'オリーブグリーン', '橄榄绿'),
    ('로즈 핑크', 'Rose Pink', 'ローズピンク', '玫瑰粉'),
    ('앰버 골드', 'Amber Gold', 'アンバーゴールド', '琥珀金'),
    ('실버 그레이', 'Silver Grey', 'シルバーグレー', '银灰色'),
]

# 정확히 이 문자열일 때만 적용하는 보정
OVERRIDES = {
    # 오늘의 운세 카드 · 대운 (2026-12-14 심화)
    '오늘 일진 ': ('Today’s day pillar ', '今日の日辰 ', '今日日辰 '),
    '오늘 일진': ('Today’s day pillar', '今日の日辰', '今日日辰'),
    '오늘의 지갑': ('Today’s wallet', '今日のお財布', '今日的钱包'),
    '오늘의 귀인과 조심할 기운': ('Today’s benefactor and the energy to guard against', '今日の貴人と気をつける気運', '今日的贵人与需提防的气运'),
    '오늘의 귀인과 조심할 띠': ('Today’s benefactor and the zodiac to watch', '今日の貴人と気をつける干支', '今日的贵人与需提防的生肖'),
    '지금 내가 서 있는 대운': ('The 10-year cycle I am in now', '今立っている大運', '我现在所处的大运'),
    '배우자 자리(일지)로 보는 인연': ('The match seen through your spouse seat (day branch)', '配偶者の座（日支）で見る縁', '从配偶宫（日支）看缘分'),
    '오늘 지갑, 열어도 될까요': ('Should I open my wallet today?', '今日は財布を開けてもいい？', '今天可以打开钱包吗？'),
    '오늘의 사주 총운': ('Today’s saju reading', '今日の四柱総運', '今日四柱总运'),
    '오늘의 재물·지출운': ('Today’s money & spending', '今日の金運・出費運', '今日财运·支出运'),
    '오늘의 인연·대인운': ('Today’s people & connection', '今日の縁・対人運', '今日缘分·人际运'),
    '대운 — 인생 10년 흐름': ('Major luck cycle — your 10-year flow', '大運 — 人生10年の流れ', '大运 — 人生十年流'),
    '대운': ('Major luck cycle', '大運', '大运'),
    '내게 필요한 기운과 이 대운': ('The energy I need in this cycle', '私に必要な気運とこの大運', '我所需的气运与这步大运'),
    '10년의 결': ('the tone of these 10 years', '10年の質感', '这十年的质地'),
    '십성 · 일지 관계': ('Ten God · day-branch relation', '十神・日支の関係', '十神·日支关系'),
    '오늘 흐름': ('Today’s flow', '今日の流れ', '今日走势'),
    '재물': ('Wealth', '財運', '财富'),
    '인연': ('Bonds', '縁', '缘分'),
    '컨디션': ('Condition', '体調', '状态'),
    '들어오는 돈': ('Money in', '入るお金', '进账'),
    '남는 돈': ('Money kept', '残るお金', '留存的钱'),
    '계약·협상': ('Contracts & deals', '契約・交渉', '合同·谈判'),
    '대화 온도': ('Talk temperature', '会話の温度', '对话温度'),
    '새 인연': ('New bonds', '新しい縁', '新缘分'),
    '오래 가기': ('Going long', '長く続く', '长久'),
    '내 힘의 10년': ('10 years of my own power', '自分の力の10年', '自身力量的十年'),
    '표현의 10년': ('10 years of expression', '表現の10年', '表达的十年'),
    '재물의 10년': ('10 years of wealth', '財の10年', '财富的十年'),
    '자리의 10년': ('10 years of position', '立場の10年', '位置的十年'),
    '배움의 10년': ('10 years of learning', '学びの10年', '学习的十年'),
    # 오행·천간·지지
    '목': ('Wood', '木', '木'),
    '화': ('Fire', '火', '火'),
    '토': ('Earth', '土', '土'),
    '금': ('Metal', '金', '金'),
    '수': ('Water', '水', '水'),
    '불': ('Fire', '火', '火'),
    '물': ('Water', '水', '水'),
    '흙': ('Earth', '土', '土'),
    '공기': ('Air', '風', '风'),
    '땅': ('Earth', '地', '地'),
    '하늘': ('Heaven', '天', '天'),
    '우레': ('Thunder', '雷', '雷'),
    '바람': ('Wind', '風', '风'),
    '산': ('Mountain', '山', '山'),
    '못': ('Lake', '沢', '泽'),
    '갑': ('Jia · Yang Wood', '甲', '甲'),
    '을': ('Yi · Yin Wood', '乙', '乙'),
    '병': ('Bing · Yang Fire', '丙', '丙'),
    '정': ('Ding · Yin Fire', '丁', '丁'),
    '무': ('Wu · Yang Earth', '戊', '戊'),
    '기': ('Ji · Yin Earth', '己', '己'),
    '경': ('Geng · Yang Metal', '庚', '庚'),
    '신': ('Xin · Yin Metal', '辛', '辛'),
    '임': ('Ren · Yang Water', '壬', '壬'),
    '계': ('Gui · Yin Water', '癸', '癸'),
    '자': ('Rat · Zi', '子', '子'),
    '축': ('Ox · Chou', '丑', '丑'),
    '인': ('Tiger · Yin', '寅', '寅'),
    '묘': ('Rabbit · Mao', '卯', '卯'),
    '진': ('Dragon · Chen', '辰', '辰'),
    '사': ('Snake · Si', '巳', '巳'),
    '오': ('Horse · Wu', '午', '午'),
    '미': ('Sheep · Wei', '未', '未'),
    '유': ('Rooster · You', '酉', '酉'),
    '술': ('Dog · Xu', '戌', '戌'),
    '해': ('Pig · Hai', '亥', '亥'),
    '양': ('Yang', '陽', '阳'),
    '음': ('Yin', '陰', '阴'),
    # 괘 이름(주역)
    '소축': ('Xiao Chu · Small Accumulation', '小畜', '小畜'),
    '동인': ('Tong Ren · Fellowship', '同人', '同人'),
    '대유': ('Da You · Great Possession', '大有', '大有'),
    '서합': ('Shi He · Biting Through', '噬嗑', '噬嗑'),
    '무망': ('Wu Wang · Innocence', '無妄', '无妄'),
    '대축': ('Da Chu · Great Accumulation', '大畜', '大畜'),
    '대과': ('Da Guo · Great Excess', '大過', '大过'),
    '대장': ('Da Zhuang · Great Power', '大壯', '大壮'),
    '명이': ('Ming Yi · Darkening of the Light', '明夷', '明夷'),
    '가인': ('Jia Ren · The Family', '家人', '家人'),
    '귀매': ('Gui Mei · The Marrying Maiden', '歸妹', '归妹'),
    '중부': ('Zhong Fu · Inner Truth', '中孚', '中孚'),
    '소과': ('Xiao Guo · Small Excess', '小過', '小过'),
    '기제': ('Ji Ji · After Completion', '旣濟', '既济'),
    '미제': ('Wei Ji · Before Completion', '未濟', '未济'),
    '괘': ('hexagram', '卦', '卦'),
    '효': ('line (爻)', '爻', '爻'),
    # 타로 카드
    '바보': ('The Fool', '愚者', '愚者'),
    '마법사': ('The Magician', '魔術師', '魔术师'),
    '여황제': ('The Empress', '女帝', '女皇'),
    '황제': ('The Emperor', '皇帝', '皇帝'),
    '교황': ('The Hierophant', '教皇', '教皇'),
    '연인': ('The Lovers', '恋人', '恋人'),
    '전차': ('The Chariot', '戦車', '战车'),
    '힘': ('Strength', '力', '力量'),
    '은둔자': ('The Hermit', '隠者', '隐士'),
    '정의': ('Justice', '正義', '正义'),
    '죽음': ('Death', '死神', '死神'),
    '절제': ('Temperance', '節制', '节制'),
    '악마': ('The Devil', '悪魔', '恶魔'),
    '탑': ('The Tower', '塔', '高塔'),
    '별': ('The Star', '星', '星星'),
    '달': ('The Moon', '月', '月亮'),
    '태양': ('The Sun', '太陽', '太阳'),
    '심판': ('Judgement', '審判', '审判'),
    '세계': ('The World', '世界', '世界'),
    '룬': ('rune', 'ルーン', '卢恩符文'),
    # 앱 용어
    '개운법': ('luck-boosting tips', '開運法', '开运法'),
    '질문지': ('question set', '質問集', '问题集'),
    '작명': ('name giving', '命名', '起名'),
    '상호 추천': ('business name ideas', '屋号の提案', '商号推荐'),
    '오늘의 운세': ('Today’s Fortune', '今日の運勢', '今日运势'),
    '띠': ('zodiac animal', '干支', '生肖'),
}

# 인라인 태그로 나뉜 문장 — 요소 전체를 통째로 바꿔 넣는 표제(HTML 허용)
SHELL = {
    '동양의 사주 × 서양 별자리,한 장의 리포트로 읽다': (
        'Eastern saju meets Western zodiac —<br class="brk">read as <span class="em">one report</span>',
        '東洋の四柱 × 西洋の星座を<br class="brk"><span class="em">一枚のレポート</span>で読む',
        '东方四柱 × 西方星座,<br class="brk">读成<span class="em">一份报告</span>'),
    '카드를 섞고, 직접 뽑으세요': (
        'Shuffle the deck, <span class="em">draw your own card</span>',
        'カードを混ぜて、<span class="em">自分で引いてください</span>',
        '洗好牌,<span class="em">自己抽一张</span>'),
    '오늘의 띠 · 별자리 운세': (
        'Today’s <span class="em">zodiac animal &amp; star sign</span> fortune',
        '今日の<span class="em">干支・星座</span>運勢',
        '今日<span class="em">生肖·星座</span>运势'),
    '우리, 몇 점일까?': (
        'How <span class="em">compatible</span> are we?',
        '私たち、<span class="em">何点</span>でしょう？',
        '我们,<span class="em">能得几分</span>?'),
    '손금 · 관상 · 귀상 · 족상': (
        '<span class="em">Palm</span> · Face · Ear · Foot reading',
        '<span class="em">手相</span>・顔相・耳相・足相',
        '<span class="em">手相</span>·面相·耳相·足相'),
    '세계의 점술 한자리에': (
        'The world’s <span class="em">divination</span> in one place',
        '世界の<span class="em">占術</span>をひとところに',
        '世界<span class="em">占卜</span>汇聚一堂'),
    '사주 다음은, 지금의 나': (
        'After the chart, <span class="em">the you of now</span>',
        '四柱の次は、<span class="em">今の私</span>',
        '四柱之后,<span class="em">现在的我</span>'),
}

SHELL_AND_OVERRIDES = {
    # 탭 이름
    '✨통합 사주·별자리': ('✨Saju & Zodiac', '✨四柱・星座', '✨四柱与星座'),
    '🃏타로': ('🃏Tarot', '🃏タロット', '🃏塔罗'),
    '📅오늘의 띠·별자리': ('📅Today’s Signs', '📅今日の干支・星座', '📅今日生肖·星座'),
    '💞궁합': ('💞Compatibility', '💞相性', '💞合盘'),
    '🖐️손금·관상': ('🖐️Palm & Face', '🖐️手相・顔相', '🖐️手相·面相'),
    '🌍세계 점술': ('🌍World Divination', '🌍世界の占術', '🌍世界占卜'),
    '🧠AI 성향': ('🧠AI Personality', '🧠AI性格', '🧠AI性格'),
    '통합 사주·별자리': ('Saju & Zodiac', '四柱・星座', '四柱与星座'),
    '오늘의 띠·별자리': ('Today’s Zodiac', '今日の干支・星座', '今日生肖·星座'),
    '손금·관상': ('Palm & Face', '手相・顔相', '手相·面相'),
    '세계 점술': ('World Divination', '世界の占術', '世界占卜'),
    'AI 성향': ('AI Personality', 'AI性格', 'AI性格'),
    '사주 궁합': ('Saju Compatibility', '四柱相性', '四柱合盘'),
    '세계의 점술': ('World Divination', '世界の占術', '世界占卜'),
    '띠 · 별자리': ('Zodiac animal · Sign', '干支・星座', '生肖·星座'),
    '손금 관상 귀상 족상': ('Palm · Face · Ear · Foot', '手相・顔相・耳相・足相', '手相·面相·耳相·足相'),
    'AI ME · 나의 AI 성향 리포트': ('AI ME · My AI Personality Report', 'AI ME・私のAI性格レポート', 'AI ME·我的AI性格报告'),
    '지금의 나 · 후천운': ('The present me · acquired fortune', '今の私・後天運', '现在的我·后天运'),
    '사주 × AI 성향 비교': ('Saju × AI personality', '四柱 × AI性格', '四柱 × AI性格'),
    '조합형 AI 성향 유형': ('combined AI personality type', '組み合わせ型AI性格タイプ', '组合型AI性格类型'),
    '사주 × AI 성향': ('Saju × AI personality', '四柱 × AI性格', '四柱 × AI性格'),
    '사주·별자리 리포트': ('Saju & Zodiac Report', '四柱・星座レポート', '四柱·星座报告'),
    '단비 사주·별자리 리포트': ('Danbi Saju & Zodiac Report', 'Danbi 四柱・星座レポート', 'Danbi 四柱·星座报告'),
    '단비 타로 리포트': ('Danbi Tarot Reading', 'Danbi タロットリーディング', 'Danbi 塔罗解读'),
    '단비 오늘의 운세': ('Danbi Daily Fortune', 'Danbi 今日の運勢', 'Danbi 今日运势'),
    '단비 궁합 리포트': ('Danbi Compatibility Report', 'Danbi 相性レポート', 'Danbi 合盘报告'),
    '단비 손금·관상 리포트': ('Danbi Palm & Face Report', 'Danbi 手相・顔相レポート', 'Danbi 手相·面相报告'),
    '단비 AI 성향 리포트': ('Danbi AI Personality Report', 'Danbi AI性格レポート', 'Danbi AI性格报告'),
    '단비 세계 점술': ('Danbi World Divination', 'Danbi 世界の占術', 'Danbi 世界占卜'),
    '주역 괘 풀이': ('I Ching hexagram reading', '易経の卦読み', '易经卦解'),
    '주역 64괘': ('64 hexagrams of the I Ching', '易経64卦', '易经64卦'),
    '오라 컬러': ('Aura color', 'オーラカラー', '气场颜色'),
    '수정구의 답': ('The crystal ball’s answer', '水晶玉の答え', '水晶球的答案'),
    '오늘의 오라': ('Today’s aura', '今日のオーラ', '今日气场'),
    '라이프 패스 리포트': ('Life Path Report', 'ライフパスレポート', '生命灵数报告'),
    'AI 성향 리포트': ('AI Personality Report', 'AI性格レポート', 'AI性格报告'),
    '궁합 리포트': ('Compatibility Report', '相性レポート', '合盘报告'),
    '사주·별자리 리포트': ('Saju & Zodiac Report', '四柱・星座レポート', '四柱·星座报告'),
    '손금·관상 종합 리포트': ('Palm & Face Summary Report', '手相・顔相の総合レポート', '手相·面相综合报告'),
    '타로 리딩': ('Tarot Reading', 'タロットリーディング', '塔罗解读'),
    '룬 리딩': ('Rune Reading', 'ルーンリーディング', '卢恩解读'),
    '괘 ·': ('Hexagram ·', '卦・', '卦·'),
    '확인해 보면 생각보다 별일 아닙니다.': (
        'Once you look, it is usually smaller than you feared.',
        '確認してみると、思ったより大したことではありません。',
        '仔细看看,往往没有想的那么严重。'),
    '모름': ('Unknown', '不明', '未知'),
    '시간 모름': ('Unknown time', '時刻不明', '时辰未知'),
}

SHELL_AND_OVERRIDES.update({
    # 제목·설명
    '단비 사주·타로 — 전통 사주 × 별자리 × 타로 × AI 성향 분석, 무료·회원가입 없음': (
        'Danbi Saju & Tarot — traditional saju × zodiac × tarot × AI personality, free, no sign-up',
        'Danbi 四柱・タロット — 伝統四柱 × 星座 × タロット × AI性格分析、無料・登録不要',
        'Danbi 四柱·塔罗 — 传统四柱 × 星座 × 塔罗 × AI性格分析,免费·无需注册'),
    '단비 사주·타로 — 전통 사주 × 별자리 × 타로': (
        'Danbi Saju & Tarot — traditional saju × zodiac × tarot',
        'Danbi 四柱・タロット — 伝統四柱 × 星座 × タロット',
        'Danbi 四柱·塔罗 — 传统四柱 × 星座 × 塔罗'),
    '단비 사주·타로 — 무료 사주·별자리·타로·손금관상': (
        'Danbi Saju & Tarot — free saju, zodiac, tarot, palm reading',
        'Danbi 四柱・タロット — 無料の四柱・星座・タロット・手相顔相',
        'Danbi 四柱·塔罗 — 免费四柱、星座、塔罗、手相面相'),
    '단비 사주·타로 — 무료 사주·타로·손금관상': (
        'Danbi Saju & Tarot — free saju, tarot, palm reading',
        'Danbi 四柱・タロット — 無料の四柱・タロット・手相顔相',
        'Danbi 四柱·塔罗 — 免费四柱、塔罗、手相面相'),
    '단비 사주·타로 — 무료 사주·타로': (
        'Danbi Saju & Tarot — free saju & tarot',
        'Danbi 四柱・タロット — 無料の四柱・タロット',
        'Danbi 四柱·塔罗 — 免费四柱与塔罗'),
    '단비 사주·타로': ('Danbi Saju & Tarot', 'Danbi 四柱・タロット', 'Danbi 四柱·塔罗'),
    '단비 사주·타로 홈': ('Danbi Saju & Tarot home', 'Danbi 四柱・タロット ホーム', 'Danbi 四柱·塔罗 首页'),
    '단비 사주·타로 앱 아이콘': ('Danbi Saju & Tarot app icon', 'Danbi 四柱・タロット アプリアイコン', 'Danbi 四柱·塔罗 应用图标'),
    '홈 화면에 추가 — 단비 사주·타로': ('Add to home screen — Danbi Saju & Tarot', 'ホーム画面に追加 — Danbi 四柱・タロット', '添加到主屏幕 — Danbi 四柱·塔罗'),
    '단비 사주·타로 결과': ('Danbi Saju & Tarot result', 'Danbi 四柱・タロットの結果', 'Danbi 四柱·塔罗结果'),
    '[단비 사주·타로]': ('[Danbi Saju & Tarot]', '[Danbi 四柱・タロット]', '[Danbi 四柱·塔罗]'),
    '단비 사주·타로  ·  DanbiLab': ('Danbi Saju & Tarot  ·  DanbiLab', 'Danbi 四柱・タロット  ·  DanbiLab', 'Danbi 四柱·塔罗  ·  DanbiLab'),
    '단비': ('Danbi', 'Danbi', 'Danbi'),
    '사주·타로': ('Saju & Tarot', '四柱・タロット', '四柱·塔罗'),
    # 폼 라벨
    '성별 대운 방향에만 사용': ('Gender (used only for the luck cycle direction)', '性別（大運の向きのみに使用）', '性别（仅用于大运方向）'),
    '태어난 시간 모르면 선택': ('Birth time — choose if unknown', '出生時刻（不明なら選択）', '出生时间（不知道可选）'),
    '시간을 모르면 시주를 뺀 3주 6자로 풉니다.': (
        'If you do not know the time, we read three pillars and six characters without the hour pillar.',
        '時刻が不明なら、時柱を除いた三柱六字で読みます。',
        '如果不知道时辰,就以去掉时柱的三柱六字来推算。'),
    '시간 모름 (모름으로 풀기)': (
        'Unknown time (read without the hour pillar)',
        '時刻不明（時柱を除いて読む）',
        '时辰未知（去掉时柱推算）'),
    '모름으로 풀기': ('read without it', '不明として読む', '按未知推算'),
    '양력': ('Solar', '新暦', '阳历'),
    '음력': ('Lunar', '旧暦', '农历'),
    '윤달입니다': ('Leap month', '閏月です', '闰月'),
    '닉네임·가명': ('Nickname or alias', 'ニックネーム・仮名', '昵称·化名'),
    '생년월일': ('Date of birth', '生年月日', '出生日期'),
    '태어난 시간': ('Birth time', '出生時刻', '出生时间'),
    '달력 기준': ('Calendar', '暦の基準', '历法'),
    '내 생년월일': ('My birth date', '私の生年月日', '我的出生日期'),
    '성별': ('Gender', '性別', '性别'),
    '여성': ('Female', '女性', '女性'),
    '남성': ('Male', '男性', '男性'),
    '회원가입 없음': ('No sign-up', '登録不要', '无需注册'),
    # 결과 카드/공유
    '친구에게 공유': ('Share with a friend', '友だちにシェア', '分享给朋友'),
    '이미지 저장': ('Save image', '画像を保存', '保存图片'),
    '결과와 링크가 복사되었어요!': (
        'Result and link copied — paste it into KakaoTalk or Instagram!',
        '結果とリンクをコピーしました。カカオトークやInstagramに貼り付けてください。',
        '已复制结果和链接,可粘贴到 KakaoTalk 或 Instagram。'),
    '이미지를 저장했어요. 카톡·인스타에 사진으로 붙여넣기 하세요.': (
        'Image saved — attach it as a photo in KakaoTalk or Instagram.',
        '画像を保存しました。カカオトークやInstagramに写真として添付してください。',
        '图片已保存,可作为照片发送到 KakaoTalk 或 Instagram。'),
    '결과와 링크가 복사되었어요! 카톡·인스타에 붙여넣기 하세요.': (
        'Result and link copied — paste it into KakaoTalk or Instagram!',
        '結果とリンクをコピーしました。カカオトークやInstagramに貼り付けてください。',
        '已复制结果和链接,可粘贴到KakaoTalk或Instagram。'),
    '이미지를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.': (
        'The image could not be made. Please try again in a moment.',
        '画像を作れませんでした。少しあとで再度お試しください。',
        '无法生成图片,请稍后再试。'),
    '재미와 참고로 보는 무료 운세입니다. 입력한 정보는 서버로 전송되지 않습니다.': (
        'A free fortune for fun and reference. Your input is never sent to a server.',
        '楽しみと参考のための無料占いです。入力内容はサーバーに送信されません。',
        '供娱乐与参考的免费占卜。您输入的内容不会发送到服务器。'),
    '결과': ('Result', '結果', '结果'),
    '사주·별자리': ('Saju & zodiac', '四柱・星座', '四柱·星座'),
})

SHELL_AND_OVERRIDES.update({
    '✨ 내 사주·별자리 풀기': ('✨ Read my saju & zodiac', '✨ 私の四柱・星座を読む', '✨ 解读我的四柱·星座'),
    '💞 궁합 보기': ('💞 See compatibility', '💞 相性を見る', '💞 查看合盘'),
    '단비랩 Danbi Lab': ('Danbi Lab', 'Danbi Lab', 'Danbi Lab'),
    '단비랩': ('DanbiLab', 'DanbiLab', 'DanbiLab'),
    '한국어': ('한국어', '한국어', '한국어'),
    'English': ('English', 'English', 'English'),
    '日本語': ('日本語', '日本語', '日本語'),
    '中文': ('中文', '中文', '中文'),
    '오늘의 총운': ('Today’s overall', '今日の全体運', '今日整体运'),
    '연애·썸': ('Love & crush', '恋愛・片思い', '恋爱·暧昧'),
    '금전·사업': ('Money & work', '金銭・仕事', '金钱·事业'),
    '고민 결정': ('Deciding something', '悩みの決断', '难题抉择'),
    '원카드': ('One card', 'ワンカード', '单张'),
    '3장 (과거·현재·미래)': ('3 cards (past · present · future)', '3枚（過去・現在・未来）', '3张（过去·现在·未来）'),
    '원스톤': ('One stone', 'ワンストーン', '单石'),
    '3스톤 (과거·현재·미래)': ('3 stones (past · present · future)', '3ストーン（過去・現在・未来）', '3石（过去·现在·未来）'),
    '12띠': ('12 zodiac animals', '12干支', '12生肖'),
    '12별자리': ('12 star signs', '12星座', '12星座'),
    '북유럽 룬 스톤': ('Norse rune stones', '北欧ルーンの石', '北欧卢恩石'),
    '오라 컬러 & 수정구': ('Aura color & crystal ball', 'オーラカラー＆水晶玉', '气场颜色与水晶球'),
    '주역 3코인 점': ('I Ching three-coin reading', '易経の三枚銭占い', '易经三枚铜钱占卜'),
    '서양 수비학 · 라이프 패스 & 올해의 개인 수': (
        'Western numerology · Life Path & your personal year',
        '西洋数秘術・ライフパス＆今年の個人数',
        '西方数字命理·生命灵数与今年个人数'),
    '오늘의 한마디': ('A word for today', '今日のひとこと', '今日一句'),
    '행운의 색': ('Lucky colour', 'ラッキーカラー', '幸运色'),
    '종합 형상 리포트': ('Overall reading report', '総合的な読みのレポート', '综合解读报告'),
    '각자의 기질': ('Each person’s nature', 'それぞれの気質', '各自的性格'),
    '결과 복사하기': ('📋 Copy result', '📋 結果をコピー', '📋 复制结果'),
})

# 기계번역이 특히 어색하게 옮긴 조합 문장 — 손으로 고친 번역을 그대로 씁니다.

SHELL_AND_OVERRIDES.update({
    '📩 제휴·협찬 문의': ('📩 Partnership & sponsorship', '📩 提携・協賛のご相談', '📩 合作·赞助咨询'),
    '제휴·협찬 문의': ('Partnership & sponsorship', '提携・協賛のご相談', '合作·赞助咨询'),
    '제휴·협찬 문의 메일 보내기': (
        'Email us about partnership or sponsorship',
        '提携・協賛についてメールで問い合わせる',
        '发送合作·赞助咨询邮件'),
})


# 기계번역이 망가뜨린 조각("입니다" -> "no see")과 문장 중간 낱말 보정
OVERRIDES.update({
    '입니다': ('is', 'です', '是'),
    '입니다.': ('.', '。', '。'),
    '입니다 —': (' —', ' —', ' —'),
    '입니다,': (',', '、', '，'),
    '입니까': ('is it', 'ですか', '吗'),
    '이고': ('and', 'で', '并且'),
    '이며': ('and', 'であり', '并且'),
    '이라': ('as', 'として', '作为'),
    '라서': ('so', 'なので', '所以'),
    '앉은': ('sitting', '座っている', '坐在'),
    '앉아': ('sits', '座って', '坐'),
    '결이': ('texture', '質感', '纹理'),
    '겹쳐': ('overlaps', '重なって', '重叠'),
    '중심인': ('centered', '中心の', '为中心的'),
    '있어': ('there is', 'があり', '有'),
    '년지': ('year branch (年支)', '年支', '年支'),
    '월 천간': ('month heavenly stem (月干)', '月干', '月干'),
    '일 지지': ('day branch (日支)', '日支', '日支'),
    '년 간': ('year heavenly stem (年干)', '年干', '年干'),
    '시 천간': ('hour heavenly stem (時干)', '時干', '时干'),
    '올해의': ('this year\'s', '今年の', '今年的'),
    '계절 결': ('seasonal texture', '季節の質感', '季节气质'),
    '신호': ('signal', 'サイン', '信号'),
    '월지': ('month branch (月支)', '月支', '月支'),
    '일지': ('day branch (日支)', '日支', '日支'),
    '시지': ('hour branch (時支)', '時支', '时支'),
    '않는': ('not', 'ない', '不'),
    '느리지만': ('slow but', '遅いが', '虽慢但'),
    '얻습니다': ('gain', '得ます', '获得'),
    '부터': ('from', 'から', '从'),
    '까지': ('to', 'まで', '到'),
    '에는': ('in', 'には', '在'),
    '에서': ('in', 'で', '在'),
    '으로': ('to', 'へ', '到'),
    '나': ('Me', '私', '我'),
    '상대': ('You', '相手', '对方'),
    '효': ('line', '爻', '爻'),
    '만': ('age', '満', '满'),
    '사주 근거 하나': ('One piece of chart evidence', '四柱の根拠を一つ', '一个命理依据'),
    '사주 근거 하나 —': ('One piece of chart evidence —', '四柱の根拠を一つ —', '一个命理依据 —'),
    '예: 김': ('e.g. Kim', '例: キム', '例: 金'),
    'ㄱ·ㅋ = 木 목': ('ㄱ · ㅋ = Wood (木)', 'ㄱ·ㅋ = 木', 'ㄱ·ㅋ = 木'),
    'ㄴ·ㄷ·ㄹ·ㅌ = 火 화': ('ㄴ · ㄷ · ㄹ · ㅌ = Fire (火)', 'ㄴ·ㄷ·ㄹ·ㅌ = 火', 'ㄴ·ㄷ·ㄹ·ㅌ = 火'),
    'ㅁ·ㅂ·ㅍ = 水 수': ('ㅁ · ㅂ · ㅍ = Water (水)', 'ㅁ·ㅂ·ㅍ = 水', 'ㅁ·ㅂ·ㅍ = 水'),
    'ㅅ·ㅈ·ㅊ = 金 금': ('ㅅ · ㅈ · ㅊ = Metal (金)', 'ㅅ·ㅈ·ㅊ = 金', 'ㅅ·ㅈ·ㅊ = 金'),
    'ㅇ·ㅎ = 土 토': ('ㅇ · ㅎ = Earth (土)', 'ㅇ·ㅎ = 土', 'ㅇ·ㅎ = 土'),
})

# 요일 표기 (12.1 (화) 처럼 날짜 옆에 붙는 형태)
OVERRIDES.update({
    '(일)': ('(Sun)', '(日)', '(周日)'),
    '(월)': ('(Mon)', '(月)', '(周一)'),
    '(화)': ('(Tue)', '(火)', '(周二)'),
    '(수)': ('(Wed)', '(水)', '(周三)'),
    '(목)': ('(Thu)', '(木)', '(周四)'),
    '(금)': ('(Fri)', '(金)', '(周五)'),
    '(토)': ('(Sat)', '(土)', '(周六)'),
    '일요일': ('Sunday', '日曜日', '星期日'),
    '월요일': ('Monday', '月曜日', '星期一'),
    '화요일': ('Tuesday', '火曜日', '星期二'),
    '수요일': ('Wednesday', '水曜日', '星期三'),
    '목요일': ('Thursday', '木曜日', '星期四'),
    '금요일': ('Friday', '金曜日', '星期五'),
    '토요일': ('Saturday', '土曜日', '星期六'),
})

# 지지·천간 + 한자 괄호 (묘(卯), 신(辛) …)
_JI = [('자', '子'), ('축', '丑'), ('인', '寅'), ('묘', '卯'), ('진', '辰'), ('사', '巳'),
       ('오', '午'), ('미', '未'), ('신', '申'), ('유', '酉'), ('술', '戌'), ('해', '亥')]
_GAN = [('갑', '甲', 'Gap'), ('을', '乙', 'Eul'), ('병', '丙', 'Byeong'), ('정', '丁', 'Jeong'),
        ('무', '戊', 'Mu'), ('기', '己', 'Gi'), ('경', '庚', 'Gyeong'), ('신', '辛', 'Sin'),
        ('임', '壬', 'Im'), ('계', '癸', 'Gye')]
_JI_EN = {'자': 'Rat', '축': 'Ox', '인': 'Tiger', '묘': 'Rabbit', '진': 'Dragon', '사': 'Snake',
          '오': 'Horse', '미': 'Goat', '신': 'Monkey', '유': 'Rooster', '술': 'Dog', '해': 'Pig'}
for _ko, _h in _JI:
    OVERRIDES[_ko + '(' + _h + ')'] = ('%s (%s)' % (_JI_EN[_ko], _h), _h, _h)
for _ko, _h, _r in _GAN:
    OVERRIDES[_ko + '(' + _h + ')'] = ('%s (%s)' % (_r, _h), _h, _h)

PAT_OVERRIDES = {
    # 오늘 일진 부제 (2026-12-14)
    '· 오늘 일진 {0}': ('· Day pillar {0}', '・今日の日辰 {0}', '·今日日辰 {0}'),
    '· 오늘 일진 {0} ·': ('· Day pillar {0} ·', '・今日の日辰 {0}・', '·今日日辰 {0}·'),
    '· 오늘 일진 {0} · {1}': ('· Day pillar {0} · {1}', '・今日の日辰 {0}・{1}', '·今日日辰 {0}·{1}'),
    '· 오늘 일진 {0} · {1} —': ('· Day pillar {0} · {1} —', '・今日の日辰 {0}・{1} —', '·今日日辰 {0}·{1} —'),
    '· 오늘 일진 {0} · {1} — {2}': ('· Day pillar {0} · {1} — {2}', '・今日の日辰 {0}・{1} — {2}', '·今日日辰 {0}·{1} — {2}'),
    '오늘 일진 {0}은 {1} 기운이에요. ': ('Today’s day pillar {0} brings {1} energy. ', '今日の日辰 {0}は{1}の気運です。', '今日日辰 {0}是{1}气运。'),
    # 문장 중간에서 시작하는 템플릿 — 앞 문맥에 이어지는 소문자/연결 표현으로 옮긴다
    '사주라 {0} 기운이 지금 필요합니다. {1} 같은 습관으로 그 힘을 채워 보세요. {2}(참고용 제안입니다)': (
        'so you need {0} energy now. Build that strength with habits like {1}. {2} (for reference only)',
        'なので、今は{0}の気が必要です。{1}のような習慣でその力を満たしてください。{2}（参考のための提案です）',
        ',现在需要{0}的能量。用{1}这样的习惯来补充这份力量。{2}(仅供参考)'),
    '사주라 {0} 기운이 지금 필요합니다.': (
        'so you need {0} energy now.',
        'なので今は{0}の気が必要です。',
        ',现在需要{0}的能量。'),
    '사주라 {0} 기운이 필요합니다. 사무실·작업대에 {1} 계열 소품을 두거나, 그 기운이 있는 사람과 일을 같이하면 막힘이 풀립니다.': (
        'so {0} energy is what you need. Keep {1} items on your desk, or work alongside someone who carries that energy, and the blockages clear.',
        'なので{0}の気が必要です。机や作業台に{1}の小物を置くか、その気を持つ人と一緒に仕事をすると詰まりが解けます。',
        ',需要{0}的能量。在桌上放{1}系小物,或与带有这种能量的人共事,阻塞就会打开。'),
    '사주라 {0} 기운이 필요합니다.': (
        'so {0} energy is what you need.',
        'なので{0}の気が必要です。',
        ',需要{0}的能量。'),
    '기운이 지금 필요합니다. {0} 같은 습관으로 그 힘을 채워 보세요. {1}(참고용 제안입니다)': (
        'energy is needed now. Build that strength with habits like {0}. {1} (for reference only)',
        '今その気が必要です。{0}のような習慣で力満たしてください。{1}（参考のための提案です）',
        '现在需要这份能量。用{0}这样的习惯补充。{1}(仅供参考)'),
    '기운이 지금 필요합니다.': ('energy is needed now.', '今その気が必要です。', '现在需要这份能量。'),
    '같은 습관으로 그 힘을 채워 보세요. {0}(참고용 제안입니다)': (
        'Build that strength with habits like {0}. {1}',
        '{0}のような習慣でその力を満たしてください。{1}',
        '用{0}这样的习惯来补充这份力量。{1}'),
}

SHELL_AND_OVERRIDES.update({
    '🛍️ 감성 필사 에세이 · 단비랩 스마트스토어 →': ('🛍️ Handwritten-style essay · DanbiLab Smart Store →', '🛍️ 手書き風エッセイ・DanbiLab スマートストア →', '🛍️ 手写风格随笔·DanbiLab 智能商店 →'),
    '안내': ('Notes', 'ご案内', '说明'),
    '단비랩 스마트스토어': ('DanbiLab Smart Store', 'DanbiLab スマートストア', 'DanbiLab 智能商店'),
    '감성 필사 에세이 · 단비랩 스마트스토어 →': (
        'Handwritten-style essay · DanbiLab Smart Store →',
        '手書き風エッセイ・DanbiLab スマートストア →',
        '手写风格随笔·DanbiLab 智能商店 →'),
    '본 서비스는 재미와 참고용이며, 의학·법률·투자 판단의 근거가 아닙니다.': (
        'This service is for fun and reference only and is not a basis for medical, legal, or investment decisions.',
        '本サービスは娯楽と参考のためのもので、医学・法律・投資の判断の根拠ではありません。',
        '本服务仅供娱乐和参考,不能作为医疗、法律、投资判断的依据。'),
    '이름·생년월일·사진은 서버로 전송되지 않고 브라우저 안에서만 계산됩니다. 어떤 값도 저장하지 않습니다.': (
        'Your name, birth date, and photos are never sent to a server — everything is calculated inside your browser, and nothing is stored.',
        '名前・生年月日・写真はサーバーに送信されず、ブラウザ内だけで計算されます。どの値も保存しません。',
        '姓名、出生日期和照片不会发送到服务器,只在浏览器内计算,不保存任何数值。'),
    '사진 분석은 기기 안(FileReader + Canvas)에서만 이뤄지며, 새로고침하면 사라집니다.': (
        'Photo analysis runs only on your device (FileReader + Canvas) and disappears when you reload.',
        '写真の分析は端末内（FileReader + Canvas）でのみ行われ、再読み込みすると消えます。',
        '照片分析只在设备内(FileReader + Canvas)进行,刷新后即消失。'),
    '만세력 계산은 절입 시각을 한국 표준시(KST)로 보정해 계산합니다.': (
        'The Myeongri calendar calculation corrects solar-term entry times to Korea Standard Time (KST).',
        '万年暦の計算は節入り時刻を韓国標準時（KST）に補正して行います。',
        '万年历计算会将节气交接时刻校正为韩国标准时间(KST)。'),
    '무료': ('Free', '無料', '免费'),
    '© 2026 Danbi Lab · 무료 ·': ('© 2026 Danbi Lab · Free ·', '© 2026 Danbi Lab · 無料 ·', '© 2026 Danbi Lab · 免费 ·'),
    'AI와 글을 쓰는 단비랩입니다. 이 사이트는 회원가입도, 개인정보 수집도 없이 누구나 오늘의 기운을 가볍게 확인하도록 만든 무료 도구입니다.': (
        'DanbiLab writes with AI. This is a free tool made so anyone can check today’s energy lightly — no sign-up, no personal data collection.',
        'AIと文章を書くDanbiLabです。このサイトは登録も個人情報の収集もなく、誰でも今日の気を気軽に確かめられる無料ツールです。',
        'DanbiLab 与 AI 一起写作。本网站是免费工具,无需注册、不收集个人信息,任何人都能轻松查看今日的气运。'),
})

SHELL_AND_OVERRIDES.update({
    '12띠': ('12 zodiac animals', '12干支', '12生肖'),
    '12띠 · 출생 연도별 오늘의 운세': ('12 zodiac animals · today’s fortune by birth year', '12干支・生まれ年別の今日の運勢', '12生肖·按出生年份的今日运势'),
    '12별자리 · 출생 연도별 오늘의 운세': ('12 star signs · today’s fortune by birth year', '12星座・生まれ年別の今日の運勢', '12星座·按出生年份的今日运势'),
    '오늘의 운세 · 매일 오전 0시 자동 갱신': ('Today’s fortune · refreshed every midnight', '今日の運勢・毎日0時に自動更新', '今日运势·每天0点自动更新'),
})

SHELL_AND_OVERRIDES.update({
    '22장의 메이저 아르카나가 뒤집혀 있습니다. 마음속으로 질문을 정하고 1장 또는 3장을 골라 주세요.': (
        'The 22 Major Arcana cards are face down. Hold a question in mind and choose 1 card or 3 cards.',
        '22枚の大アルカナが伏せてあります。心の中で質問を決めて、1枚か3枚を選んでください。',
        '22张大阿尔卡那牌背面朝上。在心里定好问题,选择1张或3张。'),
    '뽑을 장수': ('Number of cards', '引く枚数', '抽牌张数'),
    '아래 카드 더미에서 마음을 정하고 한 장을 눌러 주세요.': (
        'Look over the deck below, settle your mind, and press one card.',
        '下のカードの束から心を決めて、一枚を押してください。',
        '在下面的牌堆中静心后,点选一张。'),
    '아래 카드 더미에서 마음을 정하고 한 장을 눌러 주세요': (
        'Look over the deck below, settle your mind, and press one card.',
        '下のカードの束から心を決めて、一枚を押してください。',
        '在下面的牌堆中静心后,点选一张。'),
    '카드 다시 섞기': ('Reshuffle cards', 'カードを切り直す', '重新洗牌'),
    '직접 질문을 적어 보세요 — 예: 그 사람과 이번 달에 만날 수 있을까?': (
        'Write your own question — e.g. Will I meet that person this month?',
        '質問を直接入力してみてください — 例：あの人と今月会える？',
        '请写下你的问题 — 例:这个月能见到那个人吗?'),
    '자주 묻는 질문': ('Frequently asked', 'よくある質問', '常见问题'),
    '고르면 그 질문에 맞춰 읽어 드려요': ('Pick one and the reading follows your question', '選ぶとその質問に合わせて読みます', '选择后会按你的问题解读'),
    'tarot 카드 {0}번째': ('Tarot card {0}', 'タロットカード {0}枚目', '塔罗牌第{0}张'),
    'tarot 카드 {0}': ('Tarot card {0}', 'タロットカード {0}', '塔罗牌 {0}'),
    '고민 주제': ('Topic of concern', '悩みのテーマ', '咨询主题'),
})

PAT_OVERRIDES.update({
    '만 {0}': ('age {0}', '{0}歳', '{0}岁'),
    '만 {0}세': ('age {0}', '{0}歳', '{0}岁'),
    '{0} / 6 효': ('line {0} / 6', '{0} / 6爻', '第{0}爻 / 6'),
    '타로 카드 {0}번째': ('Tarot card {0}', 'タロットカード {0}枚目', '塔罗牌第{0}张'),
    '룬 돌 {0}': ('Rune stone {0}', 'ルーンストーン {0}', '卢恩石 {0}'),
    '타로 카드 {0}': ('Tarot card {0}', 'タロットカード {0}', '塔罗牌 {0}'),
    'tarot 카드 {0}번째': ('Tarot card {0}', 'タロットカード {0}枚目', '塔罗牌第{0}张'),
    'tarot 카드 {0}': ('Tarot card {0}', 'タロットカード {0}', '塔罗牌 {0}'),
    'tarot 카드': ('Tarot card', 'タロットカード', '塔罗牌'),
})

# ── 2026-12-03: 가벼운 카드 화면(light.js)·홈/푸터 UI 보정 ─────────────────
# 기계번역이 낱말 하나를 어색하게 옮긴 자리(전체→entire, 점→dot …)와
# 인사말·브랜드 문구처럼 사람이 다듬어야 하는 문장을 손으로 적는다.
OVERRIDES.update({
    # 화면 뼈대
    '전체': ('All', 'すべて', '全部'),
    '바꾸기': ('Change', '変更', '更改'),
    '보기': ('View', '表示', '查看'),
    '오늘': ('Today', '今日', '今天'),
    '공유': ('Share', '共有', '分享'),
    '홈 화면에 추가': ('Add to Home Screen', 'ホーム画面に追加', '添加到主屏幕'),
    '홈 화면': ('Home screen', 'ホーム画面', '主屏幕'),
    '오늘의 운세': ('Today’s Fortune', '今日の運勢', '今日运势'),
    '단비 운세': ('Danbi Fortune', 'Danbi 運勢', 'Danbi 运势'),
    '단비 운세 홈': ('Danbi Fortune home', 'Danbi 運勢ホーム', 'Danbi 运势首页'),
    '단비 운세 앱 아이콘': ('Danbi Fortune app icon', 'Danbi 運勢アプリアイコン', 'Danbi 运势应用图标'),
    '안내': ('Notes', 'ご案内', '说明'),
    '무료': ('Free', '無料', '免费'),
    # 카드 제목·태그
    '재물운': ('Wealth', '金運', '财运'),
    '애정운': ('Love', '恋愛運', '爱情运'),
    '건강운': ('Health', '健康運', '健康运'),
    '직업운': ('Career', '仕事運', '事业运'),
    '신년운': ('New year', '新年運', '新年运'),
    '월별': ('Monthly', '月別', '按月'),
    '총평': ('Overview', '総評', '总评'),
    '성향': ('Traits', '性格', '性格'),
    '재능': ('Talent', '才能', '才能'),
    '작명': ('Naming', '命名', '起名'),
    '이번 달': ('This month', '今月', '本月'),
    '연애': ('Love', '恋愛', '恋爱'),
    '돈': ('Money', 'お金', '金钱'),
    '일': ('Work', '仕事', '工作'),
    '친구': ('Friends', '友達', '朋友'),
    '가족': ('Family', '家族', '家人'),
    '반전': ('Twist', 'ギャップ', '反差'),
    '질문': ('Question', '質問', '问题'),
    '주역': ('I Ching', '易経', '易经'),
    '결정': ('Decision', '決定', '决定'),
    '룬': ('Rune', 'ルーン', '卢恩'),
    '수정구': ('Crystal ball', '水晶玉', '水晶球'),
    '오라': ('Aura', 'オーラ', '气场'),
    '사진': ('Photo', '写真', '照片'),
    '손금': ('Palm', '手相', '手相'),
    '관상': ('Face', '顔相', '面相'),
    '타로': ('Tarot', 'タロット', '塔罗'),
    '별자리': ('Zodiac', '星座', '星座'),
    '띠': ('Zodiac animal', '干支', '生肖'),
    '궁합': ('Compatibility', '相性', '合盘'),
    # 수치 단위
    '점': (' pts', '点', '分'),
    '만세': ('age', '満', '满'),
    # 푸터·문의
    '문의 메일 보내기': ('Email us', 'お問い合わせメール', '发送咨询邮件'),
    '📩 문의하기': ('📩 Contact us', '📩 お問い合わせ', '📩 联系我们'),
    '🛍️ 단비랩 스마트스토어 →': ('🛍️ DanbiLab Smart Store →', '🛍️ DanbiLab スマートストア →', '🛍️ DanbiLab 智能商店 →'),
    '단비랩 Danbi Lab': ('DanbiLab', 'DanbiLab', 'DanbiLab'),
    'AI와 글을 쓰는 단비랩입니다.': ('DanbiLab — writing with AI.', 'AIと文章を書くDanbiLabです。', 'DanbiLab 与 AI 一起写作。'),
    'AI와 글을 쓰는 단비랩입니다. 이 사이트는 회원가입도, 개인정보 수집도 없이 누구나 오늘의 기운을 가볍게 확인하도록 만든 무료 도구입니다.': (
        'DanbiLab — writing with AI. A free tool anyone can open for a light read on today’s energy — no sign-up, no personal data collected.',
        'AIと文章を書くDanbiLabです。このサイトは、登録も個人情報の収集もなく、誰でも今日の運気を気軽に確かめられる無料ツールです。',
        'DanbiLab 与 AI 一起写作。本网站是一个免费工具，无需注册、不收集个人信息，任何人都能轻松查看今日的运势。'),
    '만세력 계산은 절입 시각을 한국 표준시(KST)로 보정합니다.': (
        'The Four Pillars calendar adjusts solar-term boundary times to Korea Standard Time (KST).',
        '四柱推命の暦の計算では、節入りの時刻を韓国標準時（KST）に補正します。',
        '四柱命理的历法计算会将节气交接时刻换算为韩国标准时间（KST）。'),
    '© 2026 Danbi Lab · 무료 ·': ('© 2026 DanbiLab · Free ·', '© 2026 DanbiLab · 無料 ·', '© 2026 DanbiLab · 免费 ·'),
    '본 서비스는 재미와 참고용이며, 의학·법률·투자 판단의 근거가 아닙니다.': (
        'This service is for fun and reference only, not a basis for medical, legal, or investment decisions.',
        '本サービスは娯楽と参考のためのもので、医療・法律・投資の判断の根拠にはなりません。',
        '本服务仅供娱乐和参考，不能作为医疗、法律、投资判断的依据。'),
})

PAT_OVERRIDES.update({
    '별점 {0}점': ('{0} out of 5 stars', '5点中{0}点', '5分中{0}分'),
})

# 기계번역이 실패해 비어 있던 문장 (ja·zh)
OVERRIDES.update({
    '확인해 보면 생각보다 별일 아닙니다.': (
        'Once you check, it is usually smaller than you feared.',
        '確かめてみると、思ったより大したことではありません。',
        '仔细看看，往往没有想象的那么严重。'),
    '괘 ·': ('hexagram ·', '卦 ·', '卦 ·'),
    '한 사람은 벌고 한 사람은 지키는 구조가 잘 맞아요. 역할을 정해 두면 새는 돈이 줄어요.': (
        'One earning and one guarding suits you well. Split the roles and less money leaks away.',
        '一人が稼ぎ、一人が守る形がよく合います。役割を決めておくと、漏れるお金が減ります。',
        '一个人赚、一个人守的结构很适合你们。先把分工定好，漏掉的钱就会减少。'),
    '좋아하는 마음이 말과 행동으로 잘 드러나는 달이에요. 다만 속도는 상대에게 맞춰 주세요.': (
        'This is a month when your fondness shows in words and actions. Just match your pace to theirs.',
        '好きという気持ちが言葉と行動によく表れる月です。ただ、速さは相手に合わせてください。',
        '这个月你的心意会自然地流露在言语和行动里。只要把节奏配合对方就好。'),
    '마음이 먼저 통해요. 말보다 함께 밥 먹는 시간이 약이에요.': (
        'Hearts connect first. A meal together does more than words.',
        '気持ちが先に通じます。言葉より、一緒にご飯を食べる時間が薬になります。',
        '心会先相通。比起说话，一起吃饭的时间更管用。'),
})

# ── 2026-12-03: 홈 카드 목록·탭·지표 이름 (사람이 읽는 화면) ────────────────
OVERRIDES.update({
    # 탭
    '한 줄 질문': ('Daily question', '一行質問', '每日一问'),
    '매일 한 줄 질문': ('One question a day', '毎日ひとつの質問', '每日一个问题'),
    '별자리·띠': ('Zodiac & animal signs', '星座・干支', '星座与生肖'),
    '세계 점술': ('World divination', '世界の占術', '世界占卜'),
    '사주': ('Saju (Four Pillars)', '四柱推命', '四柱推命'),
    'AI 성향': ('AI personality', 'AI性格', 'AI性格'),
    # 홈 부제
    '보고 싶은 카드를 누르면 바로 보여드려요.': (
        'Tap a card and the reading opens right away.',
        '見たいカードを押すと、すぐにご覧いただけます。',
        '点一下想看的卡片，马上为您解读。'),
    '하루에 하나, 나에게 던지는 질문. 고르고 적으면 내 마음의 결이 보여요.': (
        'One question a day, asked of yourself. Pick an answer and write a line — your heart’s pattern appears.',
        '一日ひとつ、自分への問い。選んで書くと、心の質感が見えてきます。',
        '每天一个问题，问向自己。选一选、写一句，就能看见内心的纹理。'),
    '마음속 질문을 정하고 카드를 뽑아 보세요.': (
        'Hold a question in mind and draw a card.',
        '心の中の問いを決めて、カードを引いてください。',
        '在心里定好问题，再抽一张牌。'),
    '오늘부터 올해 궁합까지, 별자리로 한눈에.': (
        'Today, this year, and compatibility — all by star sign.',
        '今日から今年の相性まで、星座でひと目で。',
        '从今天到今年的合盘，用星座一眼看清。'),
    '보고 싶은 궁합을 누르면 두 사람 케미가 바로 떠요.': (
        'Tap a compatibility card and the two of you appear right away.',
        '見たい相性を押すと、二人のケミがすぐにわかります。',
        '点一下想看的合盘，两人的默契马上呈现。'),
    '사진 한 장, 또는 그림으로 골라서 봐요.': (
        'One photo, or just pick from the pictures.',
        '写真一枚、または絵から選んで見られます。',
        '一张照片，或直接按图选择。'),
    '룬·수정구·주역, 다른 결의 지혜.': (
        'Runes, crystal ball, I Ching — wisdom in a different key.',
        'ルーン・水晶玉・易経、別の質感の知恵。',
        '卢恩、水晶球、易经——另一种气质的智慧。'),
    '카드를 고르면 5문항으로 내 성향을 풀어 드려요.': (
        'Pick a card and five questions tell your type.',
        'カードを選ぶと、5問で性格を読み解きます。',
        '选一张卡片，五道题为你解读性格。'),
    # 카드 제목
    '오늘의 한 줄 질문': ('Today’s question', '今日のひとつの問い', '今日一问'),
    '내 마음 패턴': ('My heart pattern', '心のパターン', '我的心情模式'),
    '지난 질문과 답': ('Past questions & answers', 'これまでの質問と答え', '过往提问与回答'),
    '질문 둘러보기': ('Browse questions', '質問を見て回る', '浏览问题'),
    '내 사주 총평': ('My saju overview', '私の四柱総評', '我的四柱总评'),
    '2027년 흐름': ('The 2027 flow', '2027年の流れ', '2027年的流势'),
    '숨은 재능 찾기': ('Find your hidden talent', '隠れた才能探し', '寻找隐藏的才能'),
    '내 이름·별명 추천': ('Name & nickname ideas', '名前・ニックネーム提案', '名字与昵称推荐'),
    '오늘의 한 장': ('One card for today', '今日の一枚', '今日一张牌'),
    '연애·재회 3장': ('Love & reunion · 3 cards', '恋愛・復縁の3枚', '恋爱与重逢·三张牌'),
    '선택의 기로 3장': ('At a crossroads · 3 cards', '選択の岐路の3枚', '抉择关头·三张牌'),
    '오늘 내 별자리 한 줄 승부수': ('Today’s one-line call for your sign', '今日の星座ひとこと勝負', '今日星座一句话攻略'),
    '올해 제일 잘 풀리는 별자리 TOP': ('Signs that shine most this year', '今年いちばん運が開ける星座TOP', '今年最顺的星座TOP'),
    '나랑 찰떡 vs 삐걱거리는 별자리': ('Signs that click vs. signs that creak', '相性ぴったり vs すれ違いの星座', '最合拍与最别扭的星座'),
    '별자리로 보는 내 돈 새는 구멍': ('Where your money leaks, by sign', '星座で見るお金の漏れ口', '用星座看你的漏财口'),
    '별자리 성격·일 스타일': ('Sign personality & work style', '星座の性格と仕事スタイル', '星座性格与工作风格'),
    '내 띠로 보는 올해 대박 타이밍': ('Your big-break timing by zodiac animal', '干支で見る今年の大当たり時期', '用生肖看今年的爆发时机'),
    '눈만 마주쳐도 통하는 설렘 궁합': ('The spark that needs no words', '目が合うだけで通じるときめき相性', '对视就懂的怦然合盘'),
    '같이 손잡으면 돈 모이는 부자 궁합': ('Partners who build money together', '手を組むとお金が貯まる富豪相性', '携手就能聚财的富贵合盘'),
    '일할 때 대박 나는 환상의 파트너': ('The ideal partner at work', '仕事で大当たりする理想のパートナー', '工作时最能爆发的搭档'),
    '평생 안 끊어지는 찐친 케미': ('Friendship that never fades', '一生切れない親友ケミ', '一辈子不断的至亲默契'),
    '말 한마디로 분위기 바뀌는 가족 궁합': ('Family bonds that turn on one sentence', 'ひとことで空気が変わる家族相性', '一句话就改变气氛的家人合盘'),
    '첫인상과 속마음, 온도차 몇 도?': ('First impression vs. inner feelings — how many degrees?', '第一印象と本音、温度差は何度？', '第一印象与内心，温差几度？'),
    '돈 잘 버는 손금': ('The palm that earns well', 'よく稼ぐ手相', '能赚钱的手相'),
    '도화 있는 손금': ('The palm of charm', '恋の花のある手相', '带桃花的手相'),
    '내 손금 사진으로 보기': ('See my palm from a photo', '手相を写真で見る', '用照片看我的手相'),
    '관상·귀상·발 모양': ('Face, ears and feet', '顔相・耳相・足の形', '面相·耳相·脚型'),
    '룬 한 알': ('One rune stone', 'ルーンひとつ', '一枚卢恩石'),
    '수정구 예·아니오': ('Crystal ball: yes or no', '水晶玉 はい・いいえ', '水晶球 是与否'),
    '주역 동전점': ('I Ching coin toss', '易経のコイン占い', '易经铜钱占'),
    '오늘의 오라 색': ('Today’s aura color', '今日のオーラ色', '今日气场色'),
    '3분 컷! 내 본성 팩폭 테스트': ('3-minute test: your true nature', '3分でわかる本性テスト', '3分钟看本性测试'),
    '내가 돈 버는 진짜 스타일은?': ('What’s your real money style?', 'お金を稼ぐ本当のスタイルは？', '你真正赚钱的风格是？'),
    '연애할 때 자꾸 꼬이는 진짜 이유': ('Why love keeps tangling up', '恋愛がこじれる本当の理由', '恋爱总打结的真正原因'),
    '지금 내 멘탈 배터리 몇 %?': ('How full is your mental battery?', '今のメンタル充電は何％？', '你的心力还剩几成？'),
    '남들이 부러워하는 내 숨은 무기 3가지': ('Three hidden strengths others envy', '人がうらやむ隠れた武器3つ', '别人羡慕的三个隐藏武器'),
    # 카드 설명
    '하루에 하나, 나에게 던지는 질문': ('One question a day, asked of yourself', '一日ひとつ、自分への問い', '每天一个问题，问向自己'),
    '최근 고른 결과 메모 키워드 요약': ('A keyword summary of your recent picks and notes', '最近選んだ結果とメモのキーワード要約', '最近选择与笔记的关键词摘要'),
    '날짜별 기록 되돌아보기': ('Look back at your records by date', '日付ごとの記録を振り返る', '按日期回顾记录'),
    '64개 질문을 주제별로': ('64 questions by topic', '64の質問をテーマ別に', '64个问题按主题浏览'),
    '이번 달 돈이 들어오는 길과 새는 곳': ('Where money comes in and leaks this month', '今月お金が入る道と漏れる所', '这个月钱财的来路与漏处'),
    '이번 달 마음의 흐름과 잘 맞는 사람': ('This month’s heart flow and who fits it', '今月の心の流れと相性のいい人', '这个月的心情流向与合拍的人'),
    '먼저 챙겨야 할 몸의 신호': ('Body signals to look after first', '先に気をつけたい体のサイン', '需要先留意的身体信号'),
    '이번 달 일이 풀리는 방식': ('How work unblocks this month', '今月仕事がほどける形', '这个月工作理顺的方式'),
    '타고난 성향·일·관계를 한 번에': ('Your nature, work and relationships at once', '生まれ持った性格・仕事・関係を一度に', '天生性格、工作与关系一次看清'),
    '좋은 달과 쉬어 갈 달': ('Good months and months to rest', '良い月と休む月', '顺遂的月份与歇息的月份'),
    '내 안에 이미 있는 무기': ('The weapon already inside you', 'すでに内側にある武器', '你早已拥有的武器'),
    '부르기 좋은 이름 제안': ('Names that are good to be called', '呼びやすい名前の提案', '好听好叫的名字建议'),
    '카드 한 장으로 보는 오늘': ('Today through one card', '1枚のカードで見る今日', '一张牌看今天'),
    '첫 만남 · 지금 · 앞으로': ('First meeting · now · ahead', '出会い・今・これから', '初见·现在·将来'),
    '지금 상황 · 조언 · 결과': ('Situation · advice · outcome', '現状・助言・結果', '现状·建议·结果'),
    '오늘의 기운 · 행운 컬러와 숫자': ('Today’s energy, lucky color and number', '今日の気・ラッキーカラーと数字', '今日运势·幸运色与数字'),
    '내 별자리 순위까지 한눈에': ('See where your sign ranks', '自分の星座の順位もひと目で', '一眼看到我的星座排名'),
    '잘 맞는 별자리 Top 3 공개': ('Top 3 signs that fit you', '相性のいい星座Top3', '最合拍的星座前三名'),
    '이번 달 소비 주의점까지': ('Plus this month’s spending watch-outs', '今月の出費の注意点まで', '连这个月的消费注意点'),
    '숨은 매력과 일할 때 빛나는 순간': ('Hidden charm and your shining moment at work', '隠れた魅力と仕事で輝く瞬間', '隐藏的魅力与工作时闪光的一刻'),
    '돈이 들어오는 달은 언제?': ('Which month brings the money?', 'お金が入る月はいつ？', '钱财进帐的月份是何时？'),
    '우리, 연애하면 몇 점일까?': ('How would we score in love?', '私たち、恋したら何点？', '我们恋爱能打几分？'),
    '동업·사업 파트너 재물 케미': ('Money chemistry as business partners', '共同・事業パートナーの金運ケミ', '合伙与事业伙伴的财运默契'),
    '직장 동료·상사와의 일 호흡': ('Work rhythm with colleagues and bosses', '職場の同僚・上司との息', '与同事、上司的工作默契'),
    '이 사람과 친구로 오래 갈 수 있을까?': ('Can we stay friends for the long run?', 'この人と友人で長く続く？', '能和这个人做一辈子的朋友吗？'),
    '부모·자식·형제, 대화법까지': ('Parents, children, siblings — even how to talk', '親・子・きょうだい、話し方まで', '父母、子女、兄弟，连说话方式'),
    '겉궁합 vs 속궁합 반전 체크': ('Surface vs. hidden compatibility check', '表面的相性 vs 本音の相性', '表面合盘与内里合盘的反差'),
    '재물선 모양별 특징': ('What each money-line shape means', '財運線の形ごとの特徴', '财运线不同形状的特点'),
    '감정선으로 보는 인연': ('Connections through the heart line', '感情線で見る縁', '从感情线看缘分'),
    '사진 한 장이면 충분해요': ('One photo is all it takes', '写真一枚で十分です', '一张照片就够了'),
    '얼굴·귀·발까지 한 번에': ('Face, ears and feet at once', '顔・耳・足まで一度に', '脸、耳、脚一次看'),
    '돌 하나로 보는 오늘의 태도': ('Today’s attitude from one stone', '石ひとつで見る今日の姿勢', '一颗石头看今天的态度'),
    '궁금한 것 하나만 물어보세요': ('Ask just one thing', '気になることをひとつだけ', '只问一件好奇的事'),
    '동전 여섯 번으로 보는 방향': ('Direction from six coin tosses', 'コイン6回で見る方向', '六次投币看方向'),
    '오늘 나를 감싸는 기운': ('The energy around you today', '今日あなたを包む気', '今天环绕你的气场'),
    '10문항이면 내 타입 바로 나옴': ('Ten questions, your type', '10問でタイプがわかる', '十道题就出类型'),
    '5문항이면 내 돈 타입 나옴': ('Five questions, your money type', '5問でお金タイプがわかる', '五道题看你的金钱类型'),
    '5문항이면 꼬이는 이유가 보여요': ('Five questions show why it tangles', '5問でこじれる理由が見える', '五道题看出纠结的原因'),
    '5문항이면 오늘 배터리 확인': ('Five questions, today’s battery', '5問で今日の充電を確認', '五道题查看今天的电量'),
    '5문항이면 내 무기 3가지': ('Five questions, your three strengths', '5問で武器3つ', '五道题看你的三个武器'),
    # 필터 칩
    '고민': ('Concerns', '悩み', '烦恼'),
    '올해': ('This year', '今年', '今年'),
    '성격': ('Personality', '性格', '性格'),
    '멘탈': ('Mind', 'メンタル', '心力'),
    '강점': ('Strengths', '強み', '强项'),
    '띠': ('Animal sign', '干支', '生肖'),
    '오늘': ('Today', '今日', '今天'),
    # 지표 이름
    '이번 달 재물 지수': ('Money index this month', '今月の金運指数', '本月财运指数'),
    '이번 달 애정 지수': ('Love index this month', '今月の恋愛指数', '本月爱情指数'),
    '이번 달 일 지수': ('Work index this month', '今月の仕事指数', '本月工作指数'),
    '이번 달 컨디션 지수': ('Condition index this month', '今月のコンディション指数', '本月状态指数'),
    '올해 흐름 지수': ('This year’s flow index', '今年の流れ指数', '今年流势指数'),
    '2027년 흐름 지수': ('2027 flow index', '2027年の流れ指数', '2027年流势指数'),
    '오늘의 별자리 지수': ('Today’s sign index', '今日の星座指数', '今日星座指数'),
    '올해 띠 운세 지수': ('This year’s animal-sign index', '今年の干支運指数', '今年生肖运势指数'),
    '오늘의 돈 지수': ('Today’s money index', '今日のお金指数', '今日财运指数'),
    '재물 케미 지수': ('Money chemistry', '金運ケミ指数', '财运默契'),
    '애정 케미 지수': ('Love chemistry', '恋愛ケミ指数', '爱情默契'),
    '일 호흡 지수': ('Work chemistry', '仕事の息指数', '工作默契'),
    '찐친 케미 지수': ('Best-friend chemistry', '親友ケミ指数', '至亲默契'),
    '가족 케미 지수': ('Family chemistry', '家族ケミ指数', '家人默契'),
    '재능 지수': ('Talent index', '才能指数', '才能指数'),
    # 오행·지표 낱말
    '나무': ('Wood', '木', '木'),
    '불': ('Fire', '火', '火'),
    '흙': ('Earth', '土', '土'),
    '쇠': ('Metal', '金', '金'),
    '물': ('Water', '水', '水'),
    '목': ('Wood', '木', '木'),
    '화': ('Fire', '火', '火'),
    '토': ('Earth', '土', '土'),
    '금': ('Metal', '金', '金'),
    '수': ('Water', '水', '水'),
    '오행 비율': ('Five elements ratio', '五行の割合', '五行比例'),
    # 결과 절 제목
    '돈이 들어오는 길': ('Where the money comes in', 'お金が入る道', '钱财的来路'),
    '이번 달 새는 곳': ('Where it leaks this month', '今月の漏れ口', '这个月的漏财处'),
    '이번 달 한 가지': ('One thing to do this month', '今月のひとつ', '这个月的一件事'),
    '이번 달 마음의 흐름': ('This month’s heart flow', '今月の心の流れ', '这个月的心情流向'),
    '이번 달 일의 흐름': ('This month’s work flow', '今月の仕事の流れ', '这个月的工作流向'),
    '오늘의 한 수': ('Today’s best move', '今日の一手', '今天的一步好棋'),
    '조심할 한 가지': ('One thing to watch', '気をつけること', '要留意的一件事'),
    '한 가지만 더하면': ('Just one more thing', 'あとひとつ足すなら', '再补上一件事'),
    '오래 가는 포인트': ('What makes it last', '長続きのポイント', '长久的要点'),
    '서로 조심할 한마디': ('A word to be careful with', 'お互いに気をつける一言', '彼此要小心的一句话'),
    '잘 풀리는 시기': ('When things flow', '運が開ける時期', '顺利的时期'),
    '이번 달 소비 주의': ('Spending watch-outs this month', '今月の出費注意', '本月消费提醒'),
    '올해 쓰는 법': ('How to use this year', '今年の使い方', '今年怎么用'),
    '한 해를 쓰는 법': ('How to use the year', '一年の使い方', '一年怎么用'),
    '다툴 때 푸는 법': ('How to untangle a fight', 'けんかのほどき方', '吵架怎么化解'),
    '말 통하는 대화법': ('How to talk so it lands', '話が通じる会話法', '让话说得通的沟通法'),
    '반전을 살리는 법': ('How to use the twist', 'ギャップの活かし方', '如何用好反差'),
    '첫 만남의 온도': ('The temperature of a first meeting', '初対面の温度', '初见时的温度'),
    '가까워진 뒤': ('After getting closer', '近づいてから', '走近之后'),
    '첫 만남에서 보이는 것': ('What shows at first meeting', '初対面で見えるもの', '初见时看得见的'),
    '가까워지면 드러나는 것': ('What appears once closer', '近づくと見えてくるもの', '走近后显现的'),
    '나와 잘 맞는 사람': ('Who fits you well', '相性のいい人', '和你合拍的人'),
    '잘 맞는 일': ('Work that fits you', '向いている仕事', '适合你的工作'),
    '타고난 성향': ('Your natural bent', '生まれ持った性向', '天生的性格'),
    '타고난 방식': ('Your natural way', '生まれ持ったやり方', '天生的方式'),
    '숨은 매력': ('Hidden charm', '隠れた魅力', '隐藏的魅力'),
    '오늘의 기운': ('Today’s energy', '今日の気', '今日的运势'),
    '행운의 색': ('Lucky color', 'ラッキーカラー', '幸运色'),
    '수호행성 · 탄생석': ('Ruling planet · birthstone', '守護星・誕生石', '守护星·诞生石'),
    '내 별자리': ('My sign', '私の星座', '我的星座'),
    '내 띠': ('My animal sign', '私の干支', '我的生肖'),
    '올해 내 띠의 흐름': ('This year for my animal sign', '今年の私の干支の流れ', '今年我的生肖流势'),
    # 별·사람 이름표
    '사람의 달': ('A month of people', '人の月', '人的月份'),
    '돈의 달': ('A month of money', 'お金の月', '金钱的月份'),
    '표현의 달': ('A month of expression', '表現の月', '表达的月份'),
    '책임의 달': ('A month of responsibility', '責任の月', '责任的月份'),
    '배움의 달': ('A month of learning', '学びの月', '学习的月份'),
    '모으는 사람': ('The saver', '貯める人', '会存的人'),
    '배우는 사람': ('The learner', '学ぶ人', '学习的人'),
    '움직이는 사람': ('The mover', '動く人', '行动的人'),
    '만들어내는 사람': ('The maker', 'つくる人', '创造的人'),
    '균형 잡힌 사람': ('The balanced one', 'バランスの人', '平衡的人'),
    '책임지는 사람': ('The one who carries it', '責任を負う人', '担起责任的人'),
    # 기타 UI
    '내 생년월일 바꾸기': ('Change my birth date', '生年月日を変える', '更改我的出生日期'),
    '내 생년월일': ('My birth date', '私の生年月日', '我的出生日期'),
    '사주 8글자·자세히 보기': ('The eight characters in detail', '四柱八字・詳しく見る', '四柱八字·详细查看'),
    '사주 전체 리포트 펼치기': ('Open the full saju report', '四柱の全体レポートを開く', '展开四柱完整报告'),
    '사주 전체 리포트 접기': ('Close the full saju report', '四柱の全体レポートを閉じる', '收起四柱完整报告'),
    '궁합 전체 리포트 펼치기': ('Open the full compatibility report', '相性の全体レポートを開く', '展开合盘完整报告'),
    '결과 보기': ('See the result', '結果を見る', '查看结果'),
    '다시 하기': ('Try again', 'もう一度', '再来一次'),
    '다시 검사하기': ('Take the test again', 'もう一度受ける', '重新测试'),
    '저장한 생년월일 지우기': ('Clear my saved birth date', '保存した生年月日を消す', '清除已保存的出生日期'),
    '태어난 시간·음력까지 넣을까요?': ('Add birth time or lunar date?', '生まれた時刻・旧暦も入れる？', '要填出生时间或阴历吗？'),
    '생년월일만 넣으면 바로 보여드려요. 한 번 넣으면 다음부터는 묻지 않아요.': (
        'Just your birth date and the reading opens. You will not be asked again.',
        '生年月日を入れるだけですぐにお見せします。一度入れれば次からは聞きません。',
        '只要填上出生日期就马上为您解读。填过一次，下次不再询问。'),
    '두 사람 정보 모두 서버로 전송되지 않습니다.': (
        'Neither person’s details are sent to a server.',
        'お二人の情報はどちらもサーバーに送信されません。',
        '两人的信息都不会传送到服务器。'),
    '질문까지 정할까요? (선택)': ('Want to choose a question? (optional)', '質問まで決めますか？（任意）', '要定下问题吗？（可选）'),
    '내 생년월일 바꾸기': ('Change my birth date', '生年月日を変える', '更改我的出生日期'),
    '질문 둘러보기': ('Browse questions', '質問を見て回る', '浏览问题'),
    '링크를 복사했어요.': ('Link copied.', 'リンクをコピーしました。', '链接已复制。'),
    '저장한 정보를 지웠어요.': ('Saved details cleared.', '保存した情報を消しました。', '已清除保存的信息。'),
    '날짜를 다시 확인해 주세요.': ('Please check the date again.', '日付をもう一度ご確認ください。', '请再确认一下日期。'),
})

# 문서 제목·검색 설명 (탭 제목·검색 결과에 그대로 노출)
OVERRIDES.update({
    '단비 운세 — 오늘의 운세·사주·타로 무료로 보기': (
        'Danbi Fortune — today’s fortune, saju and tarot, free',
        'Danbi 運勢 — 今日の運勢・四柱・タロットを無料で',
        'Danbi 运势 — 今日运势、四柱、塔罗免费看'),
    '단비 운세 — 오늘의 운세·사주·타로': (
        'Danbi Fortune — today’s fortune, saju and tarot',
        'Danbi 運勢 — 今日の運勢・四柱・タロット',
        'Danbi 运势 — 今日运势、四柱、塔罗'),
    '단비 운세 — 무료 사주·타로·손금': (
        'Danbi Fortune — free saju, tarot and palm reading',
        'Danbi 運勢 — 無料の四柱・タロット・手相',
        'Danbi 运势 — 免费四柱、塔罗、手相'),
    '생년월일만 넣으면 오늘의 운세부터 이번 달 재물운·애정운, 내 사주 총평, 타로, 궁합, 손금·관상, 매일 한 줄 질문까지 무료로. 회원가입 없이, 입력한 정보는 내 브라우저에만.': (
        'Enter your birth date for today’s fortune, this month’s money and love, your saju overview, tarot, compatibility, palm and face reading and a daily question — free, no sign-up, and your details stay in your browser.',
        '生年月日を入れるだけで、今日の運勢から今月の金運・恋愛運、四柱総評、タロット、相性、手相・顔相、毎日のひとつの質問まで無料で。登録不要、入力した情報はブラウザの中だけに。',
        '输入出生日期，即可免费查看今日运势、本月财运与爱情运、四柱总评、塔罗、合盘、手相面相以及每日一问。无需注册，输入的信息只保存在你的浏览器中。'),
    '이번 달 재물운·애정운, 내 사주 총평, 타로·궁합·손금까지 카드 한 장으로 가볍게. 무료, 회원가입 없이.': (
        'This month’s money and love, your saju overview, tarot, compatibility and palm reading — one card away. Free, no sign-up.',
        '今月の金運・恋愛運、四柱総評、タロット・相性・手相まで、カード1枚で気軽に。無料、登録不要。',
        '本月财运与爱情运、四柱总评、塔罗·合盘·手相，一张卡片轻松看。免费，无需注册。'),
})

OVERRIDES.update({
    '직업·일운': ('Career & work', '仕事・仕事運', '职业·事业运'),
    '월 직업·일운': ('Career & work this month', '今月の仕事・仕事運', '本月职业·事业运'),
})

SHELL_AND_OVERRIDES.update({
    'AI와 글을 쓰는 단비랩입니다. 이 사이트는 회원가입도, 개인정보 수집도 없이 누구나 오늘의 기운을 가볍게 확인하도록 만든 무료 도구입니다.': (
        'DanbiLab — writing with AI. A free tool anyone can open for a light read on today’s energy — no sign-up, no personal data collected.',
        'AIと文章を書くDanbiLabです。このサイトは、登録も個人情報の収集もなく、誰でも今日の運気を気軽に確かめられる無料ツールです。',
        'DanbiLab 与 AI 一起写作。本网站是一个免费工具，无需注册、不收集个人信息，任何人都能轻松查看今日的运势。'),
    '© 2026 Danbi Lab · 무료 ·': ('© 2026 DanbiLab · Free ·', '© 2026 DanbiLab · 無料 ·', '© 2026 DanbiLab · 免费 ·'),
    'AI 성향': ('AI personality', 'AI性格', 'AI性格'),
})

OVERRIDES.update({
    '오늘의 행운': ('Your luck today', '今日の幸運', '今日的幸运'),
    '별자리는 정답이 아니라 오늘을 정리하는 말이에요. 마음에 드는 한 줄만 가져가세요.': (
        'The stars are not the answer — they are words to tidy up today. Take only the line you like.',
        '星座は答えではなく、今日を整理する言葉です。気に入った一行だけ持っていってください。',
        '星座不是答案，而是整理今天的一句话。只带走你喜欢的那一行就好。'),
    '별자리는 정답이 아니라 내가 편하게 쓰는 말이에요. 마음에 드는 한 줄만 가져가세요.': (
        'The stars are not the answer — they are words you can use comfortably. Take only the line you like.',
        '星座は答えではなく、私が気楽に使う言葉です。気に入った一行だけ持っていってください。',
        '星座不是答案，而是你可以随意取用的话。只带走你喜欢的那一行就好。'),
    '아래 카드 더미에서 마음을 정하고 한 장을 눌러 주세요.': (
        'Pick one card from the deck below.',
        '下のカードの山から一枚選んで押してください。',
        '从下面的牌堆里选一张点开吧。'),
    '집착': ('attachment', '執着', '执着'),
    '정방향': ('upright', '正位置', '正位'),
    '역방향': ('reversed', '逆位置', '逆位'),
    '오늘의 별자리': ('Today’s sign', '今日の星座', '今日星座'),
    '속마음': ('inner feelings', '本音', '真心'),
})

OVERRIDES.update({
    # 궁합 입력 폼
    '① 나': ('① Me', '① 私', '① 我'),
    '② 상대': ('② Partner', '② 相手', '② 对方'),
    '나': ('Me', '私', '我'),
    '상대': ('Partner', '相手', '对方'),
    '이름·별명 (선택)': ('Name or nickname (optional)', '名前・ニックネーム（任意）', '名字或昵称（可选）'),
    '이름·별명': ('Name or nickname', '名前・ニックネーム', '名字或昵称'),
    '태어난 해': ('year of birth', '生まれた年', '出生年份'),
    '태어난 달': ('month of birth', '生まれた月', '出生月份'),
    '태어난 날': ('day of birth', '生まれた日', '出生日期'),
    '두 사람 생년월일만 넣으면 돼요.': ('Just both birth dates and you are set.', 'お二人の生年月日を入れるだけです。', '只要填上两人的出生日期就好。'),
    '내 정보는 저장된 생일로 채워 뒀어요.': ('Your side is filled in from your saved birthday.', 'あなたの情報は保存された誕生日で埋めてあります。', '你的一栏已用保存的生日填好。'),
    '한 번 넣으면 다음부터는 묻지 않아요.': ('Enter it once and you will not be asked again.', '一度入れれば次からは聞きません。', '填过一次，下次不再询问。'),
    '한 번 넣으면 저장돼서 다른 궁합 카드에서도 그대로 써요.': (
        'Enter it once and it is saved for the other compatibility cards too.',
        '一度入れれば保存され、他の相性カードでもそのまま使えます。',
        '填一次就会保存，其他合盘卡片也能直接用。'),
    # 별자리 오늘 카드 (12별자리 공통 문구)
    '오늘은 밀어붙이면 그대로 되는 날': ('Push today and it goes your way', '今日は押せばそのまま通る日', '今天是推一把就成的日子'),
    '오늘은 먼저 말 거는 쪽이 이기는 날': ('Speak first today and you win', '今日は先に声をかけた方が勝つ日', '今天先开口的人会赢'),
    '오늘은 한 가지만 확실히 끝내면 되는 날': ('Finish one thing cleanly today', '今日はひとつだけ確実に終えればいい日', '今天把一件事做扎实就够'),
    '오늘은 속도보다 확인이 이기는 날': ('Today checking beats speed', '今日は速さより確認が勝つ日', '今天确认比速度更管用'),
    '오늘은 쉬어 가도 괜찮은 날': ('It is fine to take it slow today', '今日は休んでも大丈夫な日', '今天慢一点也没关系'),
    '미뤄 둔 제안·연락·결제를 오늘 안에 끝내세요. 타이밍이 좋아요.': (
        'Finish the offers, calls and payments you put off today. The timing is good.',
        '先延ばしにした提案・連絡・支払いを今日中に終えてください。タイミングがいいです。',
        '把拖延的提案、联系和付款今天内做完。时机正好。'),
    '먼저 인사하고 먼저 말 거세요. 오늘은 그 한마디가 기회를 데려와요.': (
        'Greet first and speak first. Today that one line brings the chance.',
        '先にあいさつし、先に声をかけてください。今日はその一言がチャンスを連れてきます。',
        '先打招呼、先开口。今天这一句话会把机会带来。'),
    '해야 할 일 세 개만 적고 위에서 하나를 끝내세요.': (
        'Write just three to-dos and finish the first one.',
        'やることを三つだけ書いて、上からひとつ終えましょう。',
        '只写下三件要做的事，完成最上面那件。'),
    '확인 없이 넘기지 마세요. 문자·송금·약속을 한 번 더 보세요.': (
        'Do not let anything pass unchecked. Look once more at messages, transfers and appointments.',
        '確認せずに流さないでください。メッセージ・送金・約束をもう一度見ましょう。',
        '别不确认就放过。再看一遍消息、转账和约定。'),
    '큰 결정은 미루세요. 잘 먹고 일찍 자는 게 오늘의 최고 선택이에요.': (
        'Put big decisions off. Eating well and sleeping early is today’s best choice.',
        '大きな決断は先延ばしに。よく食べて早く寝るのが今日の最善です。',
        '大决定先推后。好好吃饭、早点睡，是今天最好的选择。'),
    '재미와 참고로 보는 운세입니다. 오늘 하루는 내가 만드는 거예요.': (
        'This reading is for fun and reference. Today is a day you make.',
        '娯楽と参考のための占いです。今日一日は自分でつくるものです。',
        '这是供娱乐和参考的运势。今天这一天，由你自己创造。'),
})

OVERRIDES.update({
    # 홈 화면 추가 버튼·앱 이름
    '홈 화면에 추가 — 단비 운세': ('Add to Home screen — Danbi Fortune', 'ホーム画面に追加 — Danbi 運勢', '添加到主屏幕 — Danbi 运势'),
    # 세계 점술 화면
    '내 숫자로 보는 성향': ('What my numbers say about me', '数字で見る私の性格', '用数字看我的性格'),
    '수비학 해': ('numerology year', '数秘の年', '数字命理年'),
    '수비학 달': ('numerology month', '数秘の月', '数字命理月'),
    '수비학 일': ('numerology day', '数秘の日', '数字命理日'),
    '효': ('lines', '爻', '爻'),
    '엽전 세 개를 여섯 번 던져 괘를 만듭니다.': (
        'Toss three coins six times to build a hexagram.',
        '硬貨を3枚、6回投げて卦を作ります。',
        '掷三枚铜钱六次，组成一卦。'),
    '질문을 하나 고르고 수정구를 눌러 주세요. 예/아니오로 답합니다.': (
        'Pick one question and touch the crystal ball. It answers yes or no.',
        '質問をひとつ選んで水晶玉を押してください。はい／いいえで答えます。',
        '选一个问题，点一下水晶球。它会回答是或否。'),
    '오늘 나를 감싸는 에너지 컬러를 확인해 보세요.': (
        'See the energy color around you today.',
        '今日あなたを包むエネルギーの色を確かめてみましょう。',
        '看看今天环绕你的能量色。'),
    '아직 색을 보지 않았어요': ('No color yet', 'まだ色を見ていません', '还没有看颜色'),
    '오늘의 오라 보기': ('See today’s aura', '今日のオーラを見る', '查看今日气场'),
    # 손금·관상
    '돈이 모이는 손금은 따로 있어요': ('Some palms hold money better', 'お金が貯まる手相は別にあります', '能聚财的手相另有一种'),
    '사람을 끄는 손금은 따로 있어요': ('Some palms draw people in', '人を惹きつける手相は別にあります', '能吸引人的手相另有一种'),
    '내 손은 어떤지 궁금하면 사진 한 장만 올려 주세요. 서버로 보내지 않고 기기 안에서만 봐요.': (
        'Curious about your own hand? Upload one photo — it stays on your device, never sent to a server.',
        '自分の手が気になる方は、写真を一枚だけアップしてください。サーバーには送らず、端末の中だけで見ます。',
        '想知道自己的手相？上传一张照片就好——不会传到服务器，只在设备里查看。'),
    # 카드 결과 문장 (기계번역이 뒤집힌 자리)
    '크게 벌기보다 한 번 더 챙기는 달이에요. 그 한 번이 이번 달의 복이 돼요.': (
        'This is a month for checking once more rather than earning big. That one check becomes this month’s luck.',
        '大きく稼ぐより、もう一度確かめる月です。その一度が今月の福になります。',
        '比起大赚，这个月更适合再多照看一次。那一次就是本月的福气。'),
    '서로 시험하는 달이에요. 보증·동업·큰 약속은 한 번 더 확인하세요. 특히 빌려준 돈은 잊지 말고 보내야 할 때 한 번 더 확인하세요.': (
        'A month that tests each other. Double-check guarantees, partnerships and big promises. Above all, do not forget money you lent — check once more before you send it.',
        'お互いを試す月です。保証・共同・大きな約束はもう一度確認してください。とくに貸したお金は忘れず、送る前にもう一度確かめましょう。',
        '这是互相考验的月份。担保、合伙和重大约定请再确认一次。尤其是借出去的钱别忘了，转账前再核对一遍。'),
})

# 해시태그 (# + 낱말) — 사전에 낱말이 있어도 '#'이 붙은 채로 기계번역되던 자리
TAGS = {
    '#재물운': '#Wealth', '#애정운': '#Love', '#건강운': '#Health', '#직업운': '#Career',
    '#오늘의운세': '#TodaysFortune', '#궁합': '#Compatibility', '#별명': '#Nickname',
    '#성향': '#Traits', '#작명': '#Naming', '#3가지': '#Three', '#꾸준함': '#Steady',
    '#돈궁합': '#MoneyMatch', '#돈타입': '#MoneyType', '#차분함': '#Calm',
    '#가족궁합': '#FamilyMatch', '#반전케미': '#TwistChemistry', '#부자궁합': '#WealthMatch',
    '#설렘궁합': '#SparkMatch', '#숨은무기': '#HiddenStrength', '#좋은달': '#GoodMonth',
    '#찐친케미': '#BestFriendChemistry', '#찰떡궁합': '#PerfectMatch', '#대박타이밍': '#BigBreak',
    '#쉬어갈 달': '#RestMonth', '#연애스타일': '#LoveStyle', '#파트너궁합': '#PartnerMatch',
    '#10분 충전': '#TenMinuteRecharge', '#5문항 진단': '#FiveQuestionTest',
}
TAG_KO = {
    'ko': None,
    'en': {'#재물운': '#Wealth', '#애정운': '#Love', '#건강운': '#Health', '#직업운': '#Career',
           '#오늘의운세': '#TodaysFortune', '#궁합': '#Compatibility', '#별명': '#Nickname',
           '#성향': '#Traits', '#작명': '#Naming', '#3가지': '#Three', '#꾸준함': '#Steady',
           '#돈궁합': '#MoneyMatch', '#돈타입': '#MoneyType', '#차분함': '#Calm',
           '#가족궁합': '#FamilyMatch', '#반전케미': '#TwistChemistry', '#부자궁합': '#WealthMatch',
           '#설렘궁합': '#SparkMatch', '#숨은무기': '#HiddenStrength', '#좋은달': '#GoodMonth',
           '#찐친케미': '#BestFriendChemistry', '#찰떡궁합': '#PerfectMatch', '#대박타이밍': '#BigBreak',
           '#쉬어갈 달': '#RestMonth', '#연애스타일': '#LoveStyle', '#파트너궁합': '#PartnerMatch',
           '#10분 충전': '#TenMinuteRecharge', '#5문항 진단': '#FiveQuestionTest'},
    'ja': {'#재물운': '#金運', '#애정운': '#恋愛運', '#건강운': '#健康運', '#직업운': '#仕事運',
           '#오늘의운세': '#今日の運勢', '#궁합': '#相性', '#별명': '#ニックネーム',
           '#성향': '#性格', '#작명': '#命名', '#3가지': '#3つ', '#꾸준함': '#コツコツ',
           '#돈궁합': '#お金の相性', '#돈타입': '#お金タイプ', '#차분함': '#落ち着き',
           '#가족궁합': '#家族の相性', '#반전케미': '#ギャップケミ', '#부자궁합': '#富豪の相性',
           '#설렘궁합': '#ときめき相性', '#숨은무기': '#隠れた武器', '#좋은달': '#良い月',
           '#찐친케미': '#親友ケミ', '#찰떡궁합': '#最高の相性', '#대박타이밍': '#大当たり',
           '#쉬어갈 달': '#休む月', '#연애스타일': '#恋愛スタイル', '#파트너궁합': '#パートナー相性',
           '#10분 충전': '#10分チャージ', '#5문항 진단': '#5問診断'},
    'zh': {'#재물운': '#财运', '#애정운': '#爱情运', '#건강운': '#健康运', '#직업운': '#事业运',
           '#오늘의운세': '#今日运势', '#궁합': '#合盘', '#별명': '#昵称',
           '#성향': '#性格', '#작명': '#起名', '#3가지': '#三个', '#꾸준함': '#坚持',
           '#돈궁합': '#金钱合盘', '#돈타입': '#金钱类型', '#차분함': '#沉稳',
           '#가족궁합': '#家人合盘', '#반전케미': '#反差默契', '#부자궁합': '#富贵合盘',
           '#설렘궁합': '#心动合盘', '#숨은무기': '#隐藏武器', '#좋은달': '#好月份',
           '#찐친케미': '#至亲默契', '#찰떡궁합': '#最佳合盘', '#대박타이밍': '#爆发时机',
           '#쉬어갈 달': '#休息月', '#연애스타일': '#恋爱风格', '#파트너궁합': '#伙伴合盘',
           '#10분 충전': '#十分充电', '#5문항 진단': '#五题测试'},
}
for _i, _ls in enumerate(('en', 'ja', 'zh')):
    for _k, _v in TAG_KO[_ls].items():
        _cur = OVERRIDES.get(_k)
        if _cur is None:
            OVERRIDES[_k] = tuple([TAG_KO['en'].get(_k, _v), TAG_KO['ja'].get(_k, _v), TAG_KO['zh'].get(_k, _v)])
        else:
            OVERRIDES[_k] = tuple(list(_cur[:_i]) + [_v] + list(_cur[_i + 1:]))

OVERRIDES.update({
    '직업·일운': ('Career & work', '仕事運', '职业·事业运'),
    '월 직업·일운': ('Career & work this month', '今月の仕事運', '本月职业·事业运'),
})

OVERRIDES.update({
    '특히 빌려주는 돈은 잊고 보내는 마음으로만 하세요.': (
        'Above all, treat money you lend as money already given — lend only what you can let go.',
        'とくに貸すお金は、あげたつもりで。手放せる分だけにしましょう。',
        '尤其是借出去的钱，就当是送出去的——只借你能放手的数目。'),
    '커피·배달처럼 작은 지출을 한 번만 줄여도 남아요.': (
        'Cutting even one small expense — coffee, delivery — already leaves money behind.',
        'コーヒーやデリバリーのような小さな出費を一度減らすだけでも残ります。',
        '哪怕只减少一次咖啡、外卖这样的小开销，也能存下钱。'),
    '소개·모임·동업에서 기회가 와요. 혼자 벌기보다 같이 벌 때 판이 커지는 타입이에요.': (
        'Chances come through introductions, gatherings and partnerships. You grow more when you earn together than alone.',
        '紹介・集まり・共同事業からチャンスが来ます。一人で稼ぐより、一緒に稼ぐと場が広がるタイプです。',
        '机会来自介绍、聚会和合伙。你属于一起赚时局面更大的类型。'),
    '영업·중개·공동사업·서비스처럼 사람이 통로가 되는 일이 맞아요.': (
        'Work where people are the channel suits you — sales, brokering, joint ventures, service.',
        '営業・仲介・共同事業・サービスのように、人が通路になる仕事が向いています。',
        '适合以人为通道的工作——销售、中介、共同事业、服务。'),
    '빌려주는 돈과 같이 쓰는 돈에서 새요. 동업은 시작 전에 몫을 문서로 남기세요.': (
        'It leaks where money is lent or shared. Put the split in writing before you start a partnership.',
        '貸すお金と一緒に使うお金から漏れます。共同事業は始める前に取り分を書面に残しましょう。',
        '漏在借出去的钱和共同花销上。合伙之前先把份额写下来。'),
})

OVERRIDES.update({
    '재미와 참고로 보는 무료 운세입니다.': (
        'A free reading for fun and reference.',
        '娯楽と参考のための無料占いです。',
        '这是供娱乐和参考的免费运势。'),
    '이 사이트는 회원가입도, 개인정보 수집도 없이 누구나 오늘의 기운을 가볍게 확인하도록 만든 무료 도구입니다.': (
        'A free tool anyone can open for a light read on today’s energy — no sign-up, no personal data collected.',
        'このサイトは、登録も個人情報の収集もなく、誰でも今日の運気を気軽に確かめられる無料ツールです。',
        '本网站是一个免费工具，无需注册、不收集个人信息，任何人都能轻松查看今日的运势。'),
})

OVERRIDES.update({
    '띠를 고르면 오늘의 운세가 펼쳐집니다. 이어서 태어난 연도별 운세도 함께 볼 수 있어요. 매일 자정에 새로 계산됩니다.': (
        'Pick an animal sign and today’s reading opens. You can also see the reading for each birth year below. It recalculates every midnight.',
        '干支を選ぶと今日の運勢が開きます。生まれた年ごとの運勢も続けて見られます。毎日0時に新しく計算されます。',
        '选一个生肖，就能打开今日运势。还可以接着查看按出生年份的运势。每天零点重新计算。'),
    '별자리를 고르면 오늘의 운세가 펼쳐집니다. 이어서 태어난 연도별 운세도 함께 볼 수 있어요. 매일 자정에 새로 계산됩니다.': (
        'Pick a star sign and today’s reading opens. You can also see the reading for each birth year below. It recalculates every midnight.',
        '星座を選ぶと今日の運勢が開きます。生まれた年ごとの運勢も続けて見られます。毎日0時に新しく計算されます。',
        '选一个星座，就能打开今日运势。还可以接着查看按出生年份的运势。每天零点重新计算。'),
})


# ── 전문 만세력 확장(2026-12-03)에서 새로 쓰는 표제 ──────────────────────────
# 표·뱃지에 홀로 놓이는 말이라 문장 표식(INLINE) 대신 정확 일치(OVERRIDES)로 넣는다.
OVERRIDES.update({
    '년주': ('year pillar (年柱)', '年柱', '年柱'),
    '십성': ('ten gods (十星)', '十星', '十星'),
    '지지 십성': ('branch ten god', '地支十星', '地支十星'),
    '지장간': ('hidden stems (藏干)', '藏干', '藏干'),
    '12운성': ('twelve stages (十二運星)', '十二運星', '十二运星'),
    '12신살': ('twelve special stars (十二神煞)', '十二神煞', '十二神煞'),
    '본원(일간)': ('self · day master', '本元（日干）', '本元（日干）'),
    '초기': ('early qi (初氣)', '初氣', '初气'),
    '중기': ('middle qi (中氣)', '中氣', '中气'),
    '정기': ('main qi (正氣)', '正氣', '正气'),
    '득령': ('seasonal support (得令)', '得令', '得令'),
    '득지': ('root support (得地)', '得地', '得地'),
    '득세': ('surrounding support (得勢)', '得勢', '得势'),
    '절입': ('solar-term entry (節入)', '節入', '节入'),
    '천덕귀인': ('Heavenly Virtue (天德貴人)', '天德貴人', '天德贵人'),
    '월덕귀인': ('Monthly Virtue (月德貴人)', '月德貴人', '月德贵人'),
    '학당귀인': ('Academy Noble (學堂貴人)', '學堂貴人', '学堂贵人'),
    '금여': ('Gold Chariot (金輿)', '金輿', '金舆'),
    '괴강': ('Gwaegang (魁罡)', '魁罡', '魁罡'),
    '백호': ('White Tiger (白虎)', '白虎', '白虎'),
    '양인': ('Yang Blade (羊刃)', '羊刃', '羊刃'),
    '년간(年干)': ('year stem', '年干', '年干'),
    '월간(月干)': ('month stem', '月干', '月干'),
    '일간(日干)': ('day stem', '日干', '日干'),
    '시간(時干)': ('hour stem', '時干', '时干'),
    '년지(年支)': ('year branch', '年支', '年支'),
    '월지(月支)': ('month branch', '月支', '月支'),
    '일지(日支)': ('day branch', '日支', '日支'),
    '시지(時支)': ('hour branch', '時支', '时支'),
    '원국과 부딪히는 자리 없음': ('no clash with the natal chart', '原局と衝く所なし', '与原局无冲'),
    # 12운성
    '장생(長生)': ('Birth (長生)', '長生', '长生'),
    '목욕(沐浴)': ('Bath (沐浴)', '沐浴', '沐浴'),
    '관대(冠帶)': ('Cap & Belt (冠帶)', '冠帶', '冠带'),
    '임관(臨官)': ('Office (臨官)', '臨官', '临官'),
    '제왕(帝王)': ('Peak (帝王)', '帝王', '帝王'),
    '쇠(衰)': ('Decline (衰)', '衰', '衰'),
    '병(病)': ('Illness (病)', '病', '病'),
    '사(死)': ('Death (死)', '死', '死'),
    '묘(墓)': ('Tomb (墓)', '墓', '墓'),
    '절(絶)': ('Severance (絶)', '絶', '绝'),
    '태(胎)': ('Conception (胎)', '胎', '胎'),
    '양(養)': ('Nurture (養)', '養', '养'),
    # 12신살
    '겁살(劫殺)': ('Robbery Star (劫殺)', '劫殺', '劫杀'),
    '재살(災殺)': ('Disaster Star (災殺)', '災殺', '灾杀'),
    '천살(天殺)': ('Heavenly Kill (天殺)', '天殺', '天杀'),
    '지살(地殺)': ('Earth Star (地殺)', '地殺', '地杀'),
    '년살(年殺)': ('Year Star (年殺)', '年殺', '年杀'),
    '월살(月殺)': ('Month Star (月殺)', '月殺', '月杀'),
    '망신(亡身)': ('Disgrace (亡身)', '亡身', '亡身'),
    '장성(將星)': ('General Star (將星)', '將星', '将星'),
    '반안(攀鞍)': ('Saddle Star (攀鞍)', '攀鞍', '攀鞍'),
    '역마(驛馬)': ('Wandering Horse (驛馬)', '驛馬', '驿马'),
    '육해(六害)': ('Six Harm (六害)', '六害', '六害'),
    '화개(華蓋)': ('Canopy (華蓋)', '華蓋', '华盖'),
    # 합·충 표제
    '천간합(合)': ('stem combination (天干合)', '天干合', '天干合'),
    '천간충(沖)': ('stem clash (天干沖)', '天干沖', '天干冲'),
    '육합(六合)': ('six combination (六合)', '六合', '六合'),
    '삼합(三合)': ('three combination (三合)', '三合', '三合'),
    '반합(半合)': ('half combination (半合)', '半合', '半合'),
    '방합(方合)': ('directional combination (方合)', '方合', '方合'),
    '반방(半方)': ('half directional (半方)', '半方', '半方'),
    '육충(六沖)': ('six clash (六沖)', '六沖', '六冲'),
    '형(刑)': ('punishment (刑)', '刑', '刑'),
    '파(破)': ('destruction (破)', '破', '破'),
    '해(害)': ('harm (害)', '害', '害'),
    '원진(怨嗔)': ('mutual resentment (怨嗔)', '怨嗔', '怨嗔'),
    '자형(自刑)': ('self-punishment (自刑)', '自刑', '自刑'),
    # 격국
    '건록격(建祿格)': ('Geonrok pattern (建祿格)', '建祿格', '建禄格'),
    '양인격(羊刃格)': ('Yangin pattern (羊刃格)', '羊刃格', '羊刃格'),
    '식신격(食神格)': ('Eating God pattern (食神格)', '食神格', '食神格'),
    '상관격(傷官格)': ('Hurting Officer pattern (傷官格)', '傷官格', '伤官格'),
    '편재격(偏財格)': ('Indirect Wealth pattern (偏財格)', '偏財格', '偏财格'),
    '정재격(正財格)': ('Direct Wealth pattern (正財格)', '正財格', '正财格'),
    '편관격(偏官格)': ('Seven Killings pattern (偏官格)', '偏官格', '偏官格'),
    '정관격(正官格)': ('Direct Officer pattern (正官格)', '正官格', '正官格'),
    '편인격(偏印格)': ('Indirect Resource pattern (偏印格)', '偏印格', '偏印格'),
    '정인격(正印格)': ('Direct Resource pattern (正印格)', '正印格', '正印格'),
})

# ── 전문 만세력 확장: 새 화면 문장의 손번訳(기계번역 오역 보정) ────────────────
OVERRIDES.update({
    '4주 8자 원국표': ('Full chart — four pillars, eight characters', '四柱八字 原局表', '四柱八字 原局表'),
    '신강·신약 근거': ('Why this chart is strong or weak', '身強・身弱の根拠', '身强·身弱的依据'),
    '글자 관계 — 합·충·형·파·해': ('Character relations — combinations and clashes', '文字の関係 — 合・冲・刑・破・害', '字与字的关系 — 合·冲·刑·破·害'),
    '귀인 · 특수살': ('Noble helpers & special stars', '貴人・特殊神煞', '贵人·特殊神煞'),
    '십성 분포까지 함께 보면': ('With the ten-god distribution, this reads as', '十星の分布まで合わせると', '连同十星分布一起看'),
    '십성': ('ten gods (十星)', '十星', '十星'),
    '두 천간이 합해 한 오행으로 묶입니다 — 서로의 빈자리를 채워 주는 자리입니다.':
        ('The two stems combine into one element — they fill each other’s empty place.',
         '二つの天干が合して一つの五行にまとまります — 互いの空いた場所を埋める配置です。',
         '两个天干相合化为一个五行 — 彼此填补空缺的位置。'),
    '두 천간이 정면으로 부딪힙니다 — 생각과 말이 자주 어긋나는 자리입니다.':
        ('The two stems clash head-on — thoughts and words often miss each other here.',
         '二つの天干が正面からぶつかります — 考えと言葉がすれ違いやすい配置です。',
         '两个天干正面相冲 — 想法与言语容易错开。'),
    '두 지지가 육합으로 묶입니다 — 한쪽이 기울면 다른 쪽이 받쳐 줍니다.':
        ('The two branches form a six-combination — when one leans, the other props it up.',
         '二つの地支が六合で結ばれます — 片方が傾けばもう片方が支えます。',
         '两个地支六合相合 — 一方倾斜时另一方支撑。'),
    '세 지지가 삼합으로 모여 한 기운을 이룹니다 — 힘이 크게 살아나는 자리입니다.':
        ('Three branches join in a trine and become one energy — strength comes alive here.',
         '三つの地支が三合に集まり一つの気を作ります — 力が大きく生きる配置です。',
         '三个地支三合汇聚成一股气 — 力量大为苏醒。'),
    '두 지지가 반합으로 가까워집니다 — 둘이 만나면 한쪽 기운이 크게 살아납니다.':
        ('The two branches form a half-combination — together, one energy rises strongly.',
         '二つの地支が半合で近づきます — 二人が会えば片方の気が大きく生き返ります。',
         '两个地支半合相近 — 两者相遇，一方之气大为复苏。'),
    '세 지지가 방합으로 한 계절을 이룹니다 — 결이 같은 사람이 모이는 자리입니다.':
        ('Three branches form a season (directional combination) — people of the same grain gather here.',
         '三つの地支が方合で一つの季節を作ります — 同じ気質の人が集まる配置です。',
         '三个地支方合成一个季节 — 同气相求的人聚在一起。'),
    '두 지지가 정면으로 부딪힙니다 — 생활의 리듬이 흔들리기 쉬운 자리입니다.':
        ('The two branches clash head-on — the rhythm of daily life easily shakes.',
         '二つの地支が正面からぶつかります — 生活のリズムが揺れやすい配置です。',
         '两个地支正面相冲 — 生活节奏容易动摇。'),
    '두 지지가 형을 이룹니다 — 가까운 사이일수록 말이 날카로워지기 쉽습니다.':
        ('The two branches form a punishment — the closer the bond, the sharper words become.',
         '二つの地支が刑を成します — 近しい間柄ほど言葉が鋭くなりがちです。',
         '两个地支相刑 — 越是亲近，言语越容易变尖。'),
    '두 지지가 파합니다 — 작은 약속이 어긋나기 쉬운 자리입니다.':
        ('The two branches break — small promises easily slip.',
         '二つの地支が破れます — 小さな約束がずれやすい配置です。',
         '两个地支相破 — 小小的约定容易错位。'),
    '두 지지가 해합니다 — 오해가 쌓이지 않게 확인이 필요한 자리입니다.':
        ('The two branches harm each other — check in before misunderstandings pile up.',
         '二つの地支が害します — 誤解が積もらぬよう確認が要る配置です。',
         '两个地支相害 — 需要确认，别让误会堆积。'),
    '두 지지가 원진입니다 — 끌리면서도 서운함이 남는 자리입니다.':
        ('The two branches resent each other — drawn together, yet hurt lingers.',
         '二つの地支が怨嗔です — 引かれ合いながらも物足りなさが残る配置です。',
         '两个地支相怨嗔 — 彼此吸引，却又留下怅然。'),
    '같은 지지가 겹쳐 자형입니다 — 같은 실수가 반복되기 쉬운 자리입니다.':
        ('The same branch repeats as a self-punishment — the same mistake easily recurs.',
         '同じ地支が重なって自刑です — 同じ失敗が繰り返しやすい配置です。',
         '相同地支重叠成自刑 — 同样的失误容易反复。'),
    '두 지지가 반방으로 결을 같이합니다 — 비슷한 사람끼리 힘을 보태는 자리입니다.':
        ('The two branches share a half-season — similar people add strength to each other.',
         '二つの地支が半方で気を共にします — 似た者同士が力を添える配置です。',
         '两个地支半方同气 — 相近的人彼此添力。'),
    '월지가 일간을 도와 줍니다.': ('The month branch supports the day master.', '月支が日干を助けます。', '月支生助日干。'),
    '월지가 일간을 도와주지 못합니다.': ('The month branch does not support the day master.', '月支が日干を助けられません。', '月支不能生助日干。'),
    '일지가 일간의 뿌리가 됩니다.': ('The day branch is the day master’s root.', '日支が日干の根になります。', '日支成为日干的根。'),
    '일지가 일간의 뿌리가 되지 못합니다.': ('The day branch is not the day master’s root.', '日支が日干の根になりません。', '日支不能成为日干的根。'),
    '주변 간지가 일간을 든든히 도와 줍니다.': ('The surrounding stems and branches firmly support the day master.', '周りの干支が日干をしっかり支えます。', '周围的干支稳稳支撑日干。'),
    '주변 간지의 도움이 절반쯤 걸립니다.': ('About half of the surrounding stems and branches support the day master.', '周りの干支の助けが半分ほどかかります。', '周围干支的助力大约一半。'),
    '주변 간지의 도움이 얇습니다.': ('Support from the surrounding stems and branches is thin.', '周りの干支の助けが薄いです。', '周围干支的助力单薄。'),
    '월지와 주변의 도움이 함께 걸려 일간의 힘이 단단한 편입니다.': ('With the month branch and the surroundings behind it, the day master stands firm.', '月支と周りの助けが重なり、日干の力がしっかりしています。', '月支与周围的助力一同落在日干上，力量很稳。'),
    '도움과 뺄셈이 비슷하게 걸려 힘이 균형을 이룬 사주입니다.': ('Support and drain weigh about the same, so the chart is balanced.', '助けと削りが同じくらいで、力が釣り合った四柱です。', '助力与消耗相当，力量达成平衡的四柱。'),
    '일간을 도와주는 글자가 얇아 주변의 도움을 기다리는 편입니다.': ('Few characters support the day master, so it leans on those around it.', '日干を助ける字が薄く、周りの助けを待つ側です。', '生助日干的字单薄，偏向等待周围的帮助。'),
    '월지 지장간이 천간에 투출해 격이 섰습니다 — 그 기운이 삶의 앞줄에서 쓰입니다.':
        ('A hidden stem of the month branch surfaces in the stems and sets the pattern — that energy works on the front line of life.',
         '月支の蔵干が天干に透けて格局が立ちました — その気が人生の前面で使われます。',
         '月支藏干透出天干，格局成立 — 这股气在人生的前台发挥作用。'),
    '천간에 투출한 글자가 없어 월지 본기로 격을 잡았습니다 — 격이 안으로 깊은 편입니다.':
        ('No hidden stem surfaces in the stems, so the pattern comes from the month branch’s main qi — it runs deep inside.',
         '天干に透けた字がなく、月支の本気で格局を取りました — 格局が内に深い方です。',
         '天干没有透出的字，以月支本气定格局 — 格局偏深藏于内。'),
    '힘이 넘치는 사주라 덜어내는 기운을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.':
        ('With strength to spare, the chart takes a draining element as its useful god — keep that energy close in daily life and the board eases.',
         '力の余る四柱なので、抜く気を用神に取りました — その気を暮らしのそばに置けば流れが楽になります。',
         '力量有余的四柱，以泄去之气为用神 — 把这股气放在生活近处，局面会顺。'),
    '힘이 얇은 사주라 나를 돕는 기운을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.':
        ('With little strength, the chart takes a supporting element as its useful god — keep that energy close in daily life and the board eases.',
         '力の薄い四柱なので、自分を助ける気を用神に取りました — その気を暮らしのそばに置けば流れが楽になります。',
         '力量单薄的四柱，以生助之气为用神 — 把这股气放在生活近处，局面会顺。'),
    '균형이 잡힌 사주라 가장 얇은 기운을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.':
        ('In a balanced chart, the thinnest element becomes the useful god — keep that energy close in daily life and the board eases.',
         '釣り合った四柱なので、最も薄い気を用神に取りました — その気を暮らしのそばに置けば流れが楽になります。',
         '平衡的四柱，以最薄弱之气为用神 — 把这股气放在生活近处，局面会顺。'),
    '원국 안에 뚜렷한 합·충이 없습니다 — 글자끼리 크게 부딪히지 않아 흔들림이 적고, 대신 스스로 밀고 나가는 힘으로 갑니다.':
        ('There is no clear combination or clash in this chart — the characters do not collide, so there is little shaking; it moves forward on its own strength.',
         '原局に目立つ合・冲はありません — 字同士がぶつからず揺れが少なく、自分の力で進む四柱です。',
         '原局中没有明显的合·冲 — 字与字不相撞，波动较小，靠自身力量前行。'),
    '이 원국에 크게 드러난 귀인·특수살은 없습니다 — 화려한 기복보다 꾸준함으로 쌓는 편이 맞습니다.':
        ('No noble helper or special star stands out in this chart — steady accumulation suits it better than dramatic swings.',
         'この原局に大きく出た貴人・特殊神煞はありません — 派手な起伏より、積み重ねる方が合っています。',
         '此原局没有明显显现的贵人与特殊神煞 — 比起大起大落，更适合稳步累积。'),
    '이 두 지지가 들어오는 해와 달은 한 번 비워 두면 좋습니다 — 일주 기준 공망은':
        ('Years and months that bring these two branches are best left empty for a while — the void from the day pillar is',
         'この二つの地支が巡ってくる年と月は、一度空けておくのが良いです — 日柱基準の空亡は',
         '这两个地支到来的年月，最好先空一空 — 以日柱为准的空亡是'),
})
OVERRIDES.update({
    '균형이 잡힌 사주라 나를 돕는 두 기운 중 얇은 쪽을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.':
        ('In a balanced chart, the thinner of the two supporting elements becomes the useful god — keep that energy close in daily life and the board eases.',
         '釣り合った四柱なので、自分を助ける二つの気のうち薄い方を用神に取りました — その気を暮らしのそばに置けば流れが楽になります。',
         '平衡的四柱，以两个生助之气中较薄的一方为用神 — 把这股气放在生活近处，局面会顺。'),
})
OVERRIDES.update({
    '사주 원국 · 4주 8자': ('Natal chart — four pillars, eight characters', '四柱原局 · 四柱八字', '四柱原局 · 四柱八字'),
    '축월': ('Chou month (丑月)', '丑月', '丑月'),
})
OVERRIDES.update({
    '역행': ('retrograde (逆行)', '逆行', '逆行'),
    '순행': ('forward (順行)', '順行', '顺行'),
})
# 별자리 카드 — 원소 태그(#불 기운 등)는 조각으로 만들기 때문에 완성형으로 넣는다.
OVERRIDES.update({
    '#불 기운': ('#Fire sign', '#火のサイン', '#火象星座'),
    '#흙 기운': ('#Earth sign', '#地のサイン', '#土象星座'),
    '#공기 기운': ('#Air sign', '#風のサイン', '#风象星座'),
    '#물 기운': ('#Water sign', '#水のサイン', '#水象星座'),
    '#화 기운': ('#Fire energy', '#火の気', '#火能量'),
    '#토 기운': ('#Earth energy', '#土の気', '#土能量'),
    '#목 기운': ('#Wood energy', '#木の気', '#木能量'),
    '#수 기운': ('#Water energy', '#水の気', '#水能量'),
    '별자리 귀인': ('Your sign benefactor', '星座の貴人', '星座贵人'),
    '오늘의 별자리 기운': ('Today’s sign energy', '今日の星座の気', '今天星座的气'),
    '오늘의 행운 포인트': ('Today’s lucky points', '今日の幸運ポイント', '今天的幸运要点'),
    '오늘 조심할 별자리': ('Sign to watch today', '今日気をつける星座', '今天要留意的星座'),
    '오늘 피하면 좋은 것': ('Best to avoid today', '今日避けたいこと', '今天最好避开的事'),
    '오늘의 애정·대인 지수': ('Today’s love & people index', '今日の恋愛・対人指数', '今天的爱情·人际指数'),
    '호감과 연락의 흐름': ('Flow of interest and contact', '好感と連絡の流れ', '好感与联络的流向'),
    '오늘 케미 좋은 별자리': ('Sign that clicks with you today', '今日相性の良い星座', '今天与你合拍的星座'),
    '오늘 건네면 좋은 한마디': ('A good line for today', '今日かけると良い一言', '今天适合说的一句话'),
    '연락하기 좋은 시간': ('Best time to reach out', '連絡に良い時間', '适合联络的时间'),
    '오늘 관계를 위해 한 가지': ('One thing for your relationships today', '今日の人間関係のために一つ', '今天为关系做一件事'),
    '오늘의 재물·일 지수': ('Today’s money & work index', '今日の金運・仕事指数', '今天的财运·工作指数'),
    '돈이 움직이는 타이밍': ('When money moves', 'お金が動くタイミング', '钱财流动的时机'),
    '지갑 단속 포인트': ('Where to tighten your wallet', '財布の締めどころ', '钱包要收紧的地方'),
    '돈이 모이는 습관': ('Habit that grows money', 'お金が貯まる習慣', '让钱聚起来的习惯'),
    '오늘의 집중 키워드': ('Today’s focus keyword', '今日の集中キーワード', '今天的专注关键词'),
    '피해야 할 지출': ('Spending to avoid', '避けたい支出', '该避开的支出'),
    '오늘 일에서 한 가지': ('One step for your work today', '今日の仕事で一つ', '今天工作上的一步'),
    '이번 주 별자리 흐름': ('This week’s sign flow', '今週の星座の流れ', '本周星座流向'),
    '이번 주 가장 빛나는 요일': ('Brightest day this week', '今週いちばん輝く日', '本周最闪亮的日子'),
    '이번 주 숨 고를 요일': ('Day to catch your breath', '今週ひと息つく日', '本周喘口气的日子'),
    '이번 주 일·재물 포인트': ('Work & money point this week', '今週の仕事・金運ポイント', '本周工作·财运要点'),
    '이번 주 관계 포인트': ('Relationship point this week', '今週の人間関係ポイント', '本周关系要点'),
    '이번 주에 한 가지': ('One thing to do this week', '今週やる一つ', '本周要做的一件事'),
    '요일별 기운 보기': ('Day-by-day energy', '曜日ごとの気', '每天的运势'),
    '요일마다 그날의 일진과 내 별자리를 비교한 점수예요. 점수가 낮은 날은 쉬어 가는 날로 쓰면 됩니다.':
        ('Each day is scored by comparing that day’s pillar with your sign. Use the lower days for rest.',
         '曜日ごとにその日の日辰と自分の星座を比べた点数です。低い日は休む日として使えば大丈夫です。',
         '这是把当天日辰和你的星座比较后的分数。分数低的日子当作休息日就好。'),
    '이번 달 별자리 총운': ('This month’s sign outlook', '今月の星座の全体運', '本月星座总运'),
    '이번 달 좋은 날': ('Good days this month', '今月の良い日', '本月的好日子'),
    '이번 달 조심할 날': ('Days to be careful this month', '今月気をつける日', '本月要留意的日子'),
    '이번 달 챙겨야 할 한 가지': ('One thing to keep this month', '今月押さえる一つ', '本月要把握的一件事'),
    '이번 달 나를 살리는 것': ('What keeps you well this month', '今月あなたを生かすもの', '本月滋养你的事物'),
    '이번 주': ('This week', '今週', '本周'),
    '주간 총운': ('Weekly luck', '週間の全体運', '本周总运'),
    '상순 · 1일–10일': ('Early month · 1st–10th', '上旬 · 1〜10日', '上旬 · 1–10日'),
    '중순 · 11일–20일': ('Mid month · 11th–20th', '中旬 · 11〜20日', '中旬 · 11–20日'),
    '하순 · 21일–말일': ('Late month · 21st–end', '下旬 · 21〜月末', '下旬 · 21–月底'),
    '달 초에는 새로 시작하는 일을 꺼내기 좋아요.': ('Early in the month is good for starting something new.', '月初めは新しいことを始めるのに良い時期です。', '月初适合拿出新开始的事。'),
    '달 초에는 지난달에 정리한 것을 바탕으로 첫걸음을 떼 보세요.': ('Early in the month, take the first step from what you sorted out last month.', '月初めは先月整理したことを土台に第一歩を踏み出してみてください。', '月初以整理好的上月为基础迈出第一步吧。'),
    '달 중순에는 사람을 만나고 확인하는 일이 잘 풀려요.': ('Mid month is good for meeting people and checking things.', '中旬は人に会い、確認する仕事がよく進みます。', '中旬适合见人和确认事情。'),
    '달 중순에는 미뤄 둔 연락과 약속을 한 번에 정리하세요.': ('Mid month, clear the calls and plans you put off.', '中旬は後回しにした連絡と約束を一度に片づけてください。', '中旬把拖延的联络和约定一次整理好。'),
    '달 말에는 마무리와 정산이 잘 맞아요.': ('Late in the month, wrapping up and settling accounts go well.', '月末は締めくくりと精算に向いています。', '月底适合收尾和结算。'),
    '달 말에는 벌인 일을 닫고 다음 달 준비를 하세요.': ('Late in the month, close what you opened and prepare for the next.', '月末は広げたことを閉じて、来月の準備をしてください。', '月底把铺开的事收好，为下月做准备。'),
    '가운데 날의 일진은 {gz}이에요.': ('The middle day’s pillar is {gz}.', '中日の日辰は{gz}です。', '中间那天的日辰是{gz}。'),
    '오늘 일진 {gz} · {el} 기운이에요.': ('Today’s pillar is {gz} · {el} energy.', '今日の日辰は{gz} · {el}の気です。', '今天的日辰是{gz} · {el}之气。'),
})
# 별자리 오늘·이번 주·이번 달 — 화면 맨 앞에 나오는 문장은 손으로 다듬습니다.
OVERRIDES.update({
    '오늘은 내 별자리와 같은 결의 기운이 들어와요. 편안하고 익숙한 하루지만, 익숙한 답만 고르면 새로움은 없어요.':
        ('Today brings energy of the same grain as your sign. It is a comfortable, familiar day — but if you only pick the familiar answer, nothing new comes.',
         '今日は自分の星座と同じ質の気が入ってきます。楽で慣れた一日ですが、慣れた答えだけを選ぶと新しさは生まれません。',
         '今天进来的是与你星座同质的气。舒适而熟悉的一天，但只选熟悉的答案，就不会有新鲜事。'),
    '오늘은 내 기운이 그대로 겹치는 날이에요. 힘이 세지는 만큼 고집도 세지니 한 번씩 물러서 주세요.':
        ('Today your own energy doubles up. You are stronger, but also more stubborn — step back once in a while.',
         '今日は自分の気がそのまま重なる日です。力が強くなる分、頑固さも強くなるので、時々一歩引いてください。',
         '今天你自身的气重叠在一起。力量变强的同时也更固执，请偶尔退一步。'),
    '오늘 들어오는 기운이 내 별자리를 살려 줘요. 먼저 말을 걸고 먼저 움직이는 쪽이 반응을 받아요.':
        ('Today’s energy supports your sign. Whoever speaks first and moves first gets the response.',
         '今日入ってくる気が自分の星座を生かしてくれます。先に声をかけ、先に動いた方が反応を受け取ります。',
         '今天进来的气在扶助你的星座。先开口、先行动的一方会得到回应。'),
    '내가 기운을 뻗는 날이에요. 만들고 말하고 시작하기에 좋은 하루입니다.':
        ('It is a day you push your energy outward — good for making, speaking and starting.',
         '自分が気を伸ばす日です。作り、話し、始めるのに良い一日です。',
         '这是你向外伸展气的一天，适合创造、表达和开始。'),
    '오늘은 내가 하루를 누르는 쪽이에요. 결정이 빨라지는 대신 말이 세질 수 있으니 톤만 낮춰 보세요.':
        ('Today you hold the upper hand over the day. Decisions come fast, but words can turn sharp — lower your tone a little.',
         '今日は自分が一日を押さえる側です。決断は速くなりますが言葉が強くなりやすいので、口調だけ下げてみてください。',
         '今天你压着这一天走。决定会变快，但话容易变重，只要把语气放低就好。'),
    '오늘은 주도권이 내게 있어요. 밀어붙이되 힘은 일곱만 쓰면 끝까지 갑니다.':
        ('You have the initiative today. Push forward, but use only seven-tenths of your strength and you will last to the end.',
         '今日は主導権が自分にあります。押し進めますが、力は七分だけ使えば最後まで行けます。',
         '今天主动权在你手上。可以推进，但只用七分力就能走到最后。'),
    '오늘 기운이 내 별자리 결을 살짝 눌러요. 큰일은 아니지만 무리하면 하루가 무거워집니다.':
        ('Today’s energy presses lightly on your sign. Nothing serious, but if you overdo it the day turns heavy.',
         '今日の気が自分の星座の質を少し押さえます。大ごとではありませんが、無理をすると一日が重くなります。',
         '今天的气微微压着你的星座。不是大事，但硬撑就会让一天变沉。'),
    '오늘은 흐름이 반 박자 비껴가요. 속도를 조금 늦추면 오히려 편해져요.':
        ('The flow misses a half beat today. Slow down a little and it actually gets easier.',
         '今日は流れが半拍ずれます。少し速度を落とすと、かえって楽になります。',
         '今天的节奏慢了半拍。稍微放慢，反而更轻松。'),
    '오늘 들어오는 기운이 내게 모자란 결을 채워 줘요. 마음이 한결 편안한 하루입니다.':
        ('Today’s energy fills what your sign lacks. Your heart is easier all day.',
         '今日入ってくる気が自分に足りない質を満たしてくれます。心が一段と楽な一日です。',
         '今天进来的气会补上你所缺的部分。心里比平时更安稳的一天。'),
    '오늘은 하루가 나를 도와주는 쪽이에요. 미뤄 둔 일을 꺼내면 뜻밖에 잘 풀립니다.':
        ('The day works in your favour. Take out what you have been putting off and it goes better than expected.',
         '今日は一日が自分を助けてくれる側です。後回しにしたことを出せば、思いのほか良く進みます。',
         '今天是日子在帮你的方向。把拖延的事拿出来，会意外地顺利。'),
})
OVERRIDES.update({
    '곁에 있는 사람에게 먼저 안부를 건네 보세요.': ('Say hello to the person beside you first.', 'そばにいる人に先に安否を伝えてみてください。', '先向身边的人问一声好。'),
    '고맙다는 말을 한 번 더 하면 관계가 한 칸 올라갑니다.': ('One more thank-you lifts the relationship a notch.', 'ありがとうをあと一度言えば関係が一段上がります。', '多说一次谢谢，关系就上一格。'),
    '서운한 마음은 그날 안에 짧게 말해 두세요.': ('Say the hurt in one short line before the day ends.', '寂しい気持ちはその日のうちに短く伝えておいてください。', '委屈的心情当天简短说出来。'),
    '같은 결이라 말이 통하고 템포도 비슷해요.': ('Same element — you understand each other fast and keep the same tempo.', '同じ質なので話が通じ、テンポも似ています。', '同一质气，话互通，节奏也相似。'),
    '바람이 불을 키워요. 같이 있으면 서로의 아이디어가 살아나요.': ('Air feeds fire. Together, each other’s ideas come alive.', '風が火を育てます。一緒にいると互いのアイデアが生き返ります。', '风助火。在一起时彼此的想法会活起来。'),
    '물이 흙을 적셔요. 곁에 있으면 마음이 편안해져요.': ('Water softens earth. Being near brings calm.', '水が土を潤します。そばにいると心が楽になります。', '水润土。在身边会让人安心。'),
    '서로 다른 결이라 배울 게 많아요.': ('Different elements — there is a lot to learn from each other.', '違う質なので学ぶことが多いです。', '质气不同，互相能学到的很多。'),
    '불의 별자리와 만나면 서로 세게 나가다 부딪히기 쉬워요. 오늘은 한 번 양보하는 쪽이 이깁니다.':
        ('With a fire sign you both push hard and clash easily. Give way once today and you win.',
         '火の星座とは互いに強く出てぶつかりやすいです。今日は一度譲った方が勝ちます。',
         '和火象星座，双方都硬着来容易撞上。今天让一步的一方赢。'),
    '흙의 별자리와는 확인하고 또 확인하려는 마음이 부딪혀요. 말을 짧게 하면 편해집니다.':
        ('With an earth sign your urge to double-check collides. Keep sentences short and it eases.',
         '地の星座とは確認を重ねたい気持ちがぶつかります。言葉を短くすると楽になります。',
         '和土象星座，反复确认的心会撞上。把话说短就轻松了。'),
    '공기의 별자리와는 말이 자꾸 새는 쪽으로 흘러요. 약속은 문자로 남겨 두세요.':
        ('With an air sign words keep slipping. Leave plans in writing.',
         '風の星座とは話が流れやすいです。約束はメッセージで残してください。',
         '和风象星座，话容易漏出去。约定用文字留下来。'),
    '물의 별자리와는 서운한 마음이 안으로 쌓이기 쉬워요. 지금 느낀 감정을 그날 안에 꺼내세요.':
        ('With a water sign, hurt feelings build up inside. Say what you feel before the day ends.',
         '水の星座とは寂しい気持ちが内に積もりやすいです。今感じた感情をその日のうちに出してください。',
         '和水象星座，委屈容易在心里堆积。当天的感受当天说出来。'),
    '오전 6–12시': ('6 AM – 12 PM', '午前6〜12時', '上午6–12时'),
    '오후 12–18시': ('12 – 6 PM', '午後12〜18時', '下午12–18时'),
    '저녁·밤 18–24시': ('6 PM – 12 AM', '夕方・夜18〜24時', '傍晚·夜18–24时'),
    '오늘 마음을 꺼내기 좋은 시간은 {t}이에요. 길게 쓰지 말고 한두 줄이면 충분합니다.':
        ('{t} is a good time to bring your feelings out today. Keep it short — one or two lines is enough.',
         '今日、気持ちを出すのに良い時間は{t}です。長く書かず、一、二行で十分です。',
         '今天适合把心意说出来的时间是{t}。不用写长，一两行就够。'),
    '오늘은 계획한 지출만 하면 충분한 날': ('A day where spending only what you planned is enough', '今日は計画した支出だけで十分な日', '今天只花计划内的钱就够了'),
    '#일운': ('#Work luck', '#仕事運', '#工作运'),
    '큰 지출은 하루 묵히기. 장바구니에 넣고 다음 날 보면 절반은 안 사요.':
        ('Let big spending wait a day. Put it in the cart and tomorrow half of it you will not buy.',
         '大きな支出は一日寝かせる。カートに入れて翌日見ると半分は買いません。',
         '大笔支出先放一天。放进购物车第二天再看，一半都不会买。'),
})

# 별자리 오늘 — 오전·오후·밤 세 토막 (27문장)
OVERRIDES.update({
    '오전에는 시작하는 기운이 올라와요. 미뤄 둔 연락 하나를 이 시간에 보내면 답이 잘 옵니다.':
        ('Morning lifts the energy of starting. Send the one message you have been putting off and a reply comes easily.',
         '午前は始める気が上がります。後回しにした連絡を一つこの時間に送れば、返事が来やすいです。',
         '上午起势的气会升起来。把拖延的一条联络在这个时间发出去，容易得到回复。'),
    '오전에는 머리가 맑아요. 오늘 결정할 일은 점심 전에 정해 두면 오후가 가벼워집니다.':
        ('Your head is clear in the morning. Decide before lunch what must be decided today and the afternoon gets light.',
         '午前は頭が澄んでいます。今日決めることは昼前に決めておくと、午後が軽くなります。',
         '上午头脑清楚。今天要定的事在午饭前定下，下午就轻松了。'),
    '오전은 몸이 먼저 움직이는 시간이에요. 미루던 정리 하나를 해 두면 하루가 트입니다.':
        ('Morning is when the body moves first. Finish one thing you have been tidying off and the whole day opens up.',
         '午前は体が先に動く時間です。先延ばしの片づけを一つ済ませておくと、一日が開けます。',
         '上午是身体先动的时段。把拖延的整理做一件，一整天就打开了。'),
    '오전은 무난하게 흘러가요. 하던 순서대로 하나씩 처리하면 됩니다.':
        ('The morning passes evenly. Just work through things one at a time in your usual order.',
         '午前は無難に流れます。いつもの順番どおり一つずつ片づければ大丈夫です。',
         '上午平顺地过去。按平常的顺序一件件处理就好。'),
    '오전에는 큰 결정보다 준비가 잘 맞아요. 오후에 쓸 재료를 미리 모아 두세요.':
        ('Morning suits preparation more than big decisions. Gather what the afternoon will need.',
         '午前は大きな決断より準備が向いています。午後に使う材料を先に集めておいてください。',
         '上午更适合准备而不是大决定。先把下午要用的材料收齐。'),
    '오전 기운은 담백해요. 오늘 할 일 세 개만 적어 두면 마음이 정리됩니다.':
        ('The morning energy is plain. Write down just three things for today and your mind settles.',
         '午前の気は淡白です。今日やることを三つだけ書けば、心が整います。',
         '上午的气清淡。只写下今天要做的三件事，心就定下来了。'),
    '오전에는 서두르면 두 번 일하게 돼요. 순서를 적고 위에서부터 하나만 하세요.':
        ('Rush in the morning and you do the work twice. Write the order down and do only the top one.',
         '午前に急ぐと二度手間になります。順番を書いて上から一つだけやってください。',
         '上午急着来会做两遍。把顺序写下，只做最上面的一件。'),
    '오전은 마음이 조금 예민할 수 있어요. 답장은 한 번 더 읽고 쓰면 오해가 줄어요.':
        ('Your feelings can be a little raw in the morning. Read once more before you reply and misunderstandings shrink.',
         '午前は心が少し敏感かもしれません。返信はもう一度読んでから書けば誤解が減ります。',
         '上午心里可能有点敏感。回信前再读一遍，误会就少了。'),
    '오전에는 컨디션이 늦게 올라와요. 따뜻한 물 한 잔으로 몸을 먼저 깨워 주세요.':
        ('Your body wakes slowly in the morning. Warm water first, then start.',
         '午前は調子が上がるのが遅いです。温かい水を一杯で体を先に起こしてください。',
         '上午状态起得慢。先用一杯温水把身体唤醒。'),
    '오후에는 사람을 만나기 좋은 기운이 와요. 미뤄 둔 부탁이나 이야기는 이 시간에 꺼내 보세요.':
        ('The afternoon brings good energy for meeting people. Bring out the request or the talk you have been holding.',
         '午後は人に会うのに良い気が来ます。後回しにした頼みごとや話をこの時間に出してみてください。',
         '下午来了适合见人的气。把拖延的请求或话在这个时间拿出来。'),
    '오후에는 일이 손에 잡혀요. 가장 중요한 하나를 이 시간에 끝내면 하루가 남습니다.':
        ('Work sits in your hands in the afternoon. Finish the single most important thing now and the day is a gain.',
         '午後は仕事が手につきます。いちばん大事な一つをこの時間に終えれば、一日が残ります。',
         '下午手上的事抓得住。把最重要的那件在这个时段完成，一天就赚了。'),
    '오후 기운이 밝아요. 웃는 얼굴로 먼저 인사하면 그게 그대로 돌아옵니다.':
        ('The afternoon is bright. Greet first with a smile and it comes straight back.',
         '午後の気は明るいです。笑顔で先に挨拶すれば、そのまま返ってきます。',
         '下午的气明亮。带着笑脸先打招呼，就会原样回来。'),
    '오후는 잔잔하게 흘러요. 급한 일보다 순서대로 정리하는 쪽이 이득입니다.':
        ('The afternoon runs calm. Sorting in order pays more than rushing.',
         '午後は穏やかに流れます。急ぐことより順に片づける方が得です。',
         '下午平缓地流。按顺序整理比急着赶更划算。'),
    '오후에는 집중이 길게 가지 않아요. 짧게 일하고 짧게 쉬는 방식이 잘 맞습니다.':
        ('Focus does not last long in the afternoon. Short work and short rests suit you.',
         '午後は集中が長く続きません。短く働いて短く休むやり方が合います。',
         '下午注意力不长久。短做短歇的方式更适合。'),
    '오후 기운은 무난해요. 해야 할 일을 반만 끝내도 오늘은 충분합니다.':
        ('The afternoon energy is ordinary. Finishing half of your list is enough for today.',
         '午後の気は無難です。やるべきことの半分を終えれば今日は十分です。',
         '下午的气中平。把该做的做一半，今天就够了。'),
    '오후에는 말이 앞서기 쉬워요. 보내기 전에 한 번만 더 읽어 보세요.':
        ('Words run ahead of you in the afternoon. Read once more before you send.',
         '午後は言葉が先走りやすいです。送る前にもう一度読んでください。',
         '下午话容易跑在前面。发送前再读一遍。'),
    '오후 기운이 무거워질 수 있어요. 앉아만 있지 말고 10분 걸으면 판단이 맑아집니다.':
        ('The afternoon can turn heavy. Do not stay seated — ten minutes of walking clears your judgement.',
         '午後の気が重くなることがあります。座りっぱなしにせず10分歩けば判断が澄みます。',
         '下午的气会变重。别一直坐着，走十分钟判断就清明。'),
    '오후에는 일이 한 번 꺾일 수 있어요. 조급해하지 말고 다음 순서로 넘어가세요.':
        ('Work may stall once in the afternoon. Do not get impatient — move on to the next item.',
         '午後は仕事が一度折れることがあります。焦らず次の順番に移ってください。',
         '下午事情可能卡一次。别着急，换到下一件。'),
    '밤에는 마음이 부드러워져요. 곁에 있는 사람에게 짧은 안부를 보내면 관계가 한 칸 올라갑니다.':
        ('Evening softens the heart. A short hello to someone near you lifts the relationship a notch.',
         '夜は心が柔らかくなります。そばにいる人に短い安否を送れば、関係が一段上がります。',
         '夜晚心会变软。给身边的人发一句短短的问候，关系就上一格。'),
    '밤 기운이 차분해요. 내일 할 일을 세 줄만 적어 두면 아침이 가벼워집니다.':
        ('The evening energy is calm. Three lines for tomorrow make the morning light.',
         '夜の気は落ち着いています。明日やることを三行だけ書けば朝が軽くなります。',
         '夜的气安静。把明天要做的事写三行，早晨就轻了。'),
    '밤에는 생각이 잘 정리돼요. 오늘 고마웠던 일 하나를 적어 두면 마음이 남습니다.':
        ('Thoughts sort well at night. Write one thing you were grateful for and it stays with you.',
         '夜は考えがよく整います。今日ありがたかったことを一つ書けば心に残ります。',
         '夜里思路理得清。把今天感谢的一件事写下来，就会留在心里。'),
    '밤은 조용히 마무리하기 좋아요. 오늘 쓴 돈과 한 일을 한 줄씩 적어 보세요.':
        ('Night is good for a quiet close. Note one line each for what you spent and what you did.',
         '夜は静かに締めるのに良いです。今日使ったお金とやったことを一行ずつ書いてみてください。',
         '夜晚适合安静收尾。把今天花的钱和做的事各写一行。'),
    '밤에는 결정보다 정리가 잘 맞아요. 내일로 넘길 일은 미련 없이 넘기세요.':
        ('Night suits sorting more than deciding. Hand tomorrow’s work over without regret.',
         '夜は決断より整理が向いています。明日に回すことは未練なく回してください。',
         '夜晚更适合整理而不是决定。交到明天的事就干脆交出去。'),
    '밤 기운은 담백해요. 따뜻하게 씻고 조금 일찍 눕는 게 오늘의 좋은 선택입니다.':
        ('The night energy is plain. A warm wash and going to bed a little early is today’s best choice.',
         '夜の気は淡白です。温かく洗って少し早く横になるのが今日の良い選択です。',
         '夜的气清淡。洗个暖水澡，早一点躺下，是今天最好的选择。'),
    '밤에는 생각이 깊어져 서운한 마음이 커지기 쉬워요. 그 마음은 내일 아침에 다시 보세요.':
        ('Night deepens thought and hurt feelings grow. Look at that feeling again tomorrow morning.',
         '夜は考えが深まり、寂しい気持ちが大きくなりやすいです。その気持ちは明日の朝にもう一度見てください。',
         '夜里想得深，委屈的心容易变大。那份心情留到明天早上再看。'),
    '밤에는 화면을 조금 멀리하세요. 눈과 마음이 같이 쉬어야 내일이 편해집니다.':
        ('Keep the screen a little further away at night. Eyes and heart rest together, and tomorrow is easier.',
         '夜は画面を少し遠ざけてください。目と心が一緒に休むと明日が楽になります。',
         '夜里把屏幕放远一点。眼睛和心一起休息，明天才轻松。'),
    '밤 기운이 얇아요. 큰 결정은 내일로 미루고 일찍 눕는 쪽이 이깁니다.':
        ('The night energy is thin. Postpone big decisions and going to bed early wins.',
         '夜の気は薄いです。大きな決断は明日に回し、早く横になる方が勝ちます。',
         '夜的气薄。大决定推到明天，早点躺下才是赢。'),
})

# 별자리 카드 해시태그 — 값으로 만드는 #태그는 조각으로는 번역되지 않으므로 완성형으로 넣습니다.
OVERRIDES.update({
    '#양자리': ('#Aries', '#牡羊座', '#白羊座'),
    '#황소자리': ('#Taurus', '#牡牛座', '#金牛座'),
    '#쌍둥이자리': ('#Gemini', '#双子座', '#双子座'),
    '#게자리': ('#Cancer', '#蟹座', '#巨蟹座'),
    '#사자자리': ('#Leo', '#獅子座', '#狮子座'),
    '#처녀자리': ('#Virgo', '#乙女座', '#处女座'),
    '#천칭자리': ('#Libra', '#天秤座', '#天秤座'),
    '#전갈자리': ('#Scorpio', '#蠍座', '#天蝎座'),
    '#사수자리': ('#Sagittarius', '#射手座', '#射手座'),
    '#염소자리': ('#Capricorn', '#山羊座', '#摩羯座'),
    '#물병자리': ('#Aquarius', '#水瓶座', '#水瓶座'),
    '#물고기자리': ('#Pisces', '#魚座', '#双鱼座'),
    '#코랄 레드': ('#Coral Red', '#コーラルレッド', '#珊瑚红'),
    '#딥 네이비': ('#Deep Navy', '#ディープネイビー', '#深海军蓝'),
    '#샴페인 골드': ('#Champagne Gold', '#シャンパンゴールド', '#香槟金'),
    '#에메랄드 그린': ('#Emerald Green', '#エメラルドグリーン', '#翡翠绿'),
    '#라벤더 퍼플': ('#Lavender Purple', '#ラベンダーパープル', '#薰衣草紫'),
    '#아이보리': ('#Ivory', '#アイボリー', '#象牙白'),
    '#버건디': ('#Burgundy', '#バーガンディ', '#酒红'),
    '#스카이 블루': ('#Sky Blue', '#スカイブルー', '#天蓝'),
    '#올리브 그린': ('#Olive Green', '#オリーブグリーン', '#橄榄绿'),
    '#로즈 핑크': ('#Rose Pink', '#ローズピンク', '#玫瑰粉'),
    '#앰버 골드': ('#Amber Gold', '#アンバーゴールド', '#琥珀金'),
    '#실버 그레이': ('#Silver Grey', '#シルバーグレー', '#银灰'),
    '#화성': ('#Mars', '#火星', '#火星'),
    '#금성': ('#Venus', '#金星', '#金星'),
    '#수성': ('#Mercury', '#水星', '#水星'),
    '#달': ('#Moon', '#月', '#月亮'),
    '#태양': ('#Sun', '#太陽', '#太阳'),
    '#목성': ('#Jupiter', '#木星', '#木星'),
    '#토성': ('#Saturn', '#土星', '#土星'),
    '#천왕성': ('#Uranus', '#天王星', '#天王星'),
    '#해왕성': ('#Neptune', '#海王星', '#海王星'),
    '#플루토': ('#Pluto', '#冥王星', '#冥王星'),
    '이 둘을 곁에 두면 마음이 정리됩니다.': ('Keeping these two near settles the mind.',
        'この二つをそばに置くと心が整います。', '把这两样放在身边，心会安定下来。'),
    '이 날에 중요한 약속·계약·부탁을 잡으면 잘 풀려요.': ('Set important plans, contracts or requests on these days and they go well.',
        'この日に大切な約束・契約・頼みごとを入れるとよく進みます。', '把重要的约定、合约和请求放在这一天，会顺利。'),
    '큰 결정과 큰 지출은 이 날을 피하고, 정리와 휴식으로 쓰면 좋아요.': ('Avoid big decisions and big spending on these days; use them to sort things out and rest.',
        '大きな決断と大きな出費はこの日を避け、整理と休息に使うと良いです。', '大决定和大笔支出避开这两天，用来整理和休息就好。'),
})

# 오늘의 별자리 카드 머리글 — 기계번역이 뜻을 뒤집거나 엉뚱하게 옮긴 일본어를 손으로 고칩니다.
OVERRIDES.update({
    '오늘은 오래 미뤄 둔 일이 술술 풀리는 날': ('Today is the day long-postponed work slides forward', '今日は長く先延ばしにしていたことがすらすら進む日', '今天是拖延已久的事情顺利解决的日子'),
    '오늘은 결정이 빨라도 탈이 없는 날': ('Today you can decide fast without trouble', '今日は決断が速くても問題が起きない日', '今天决定得快也不会有问题'),
    '오늘은 반 보 앞서 가는 날': ('Today you are half a step ahead', '今日は半歩先を行く日', '今天是走在半步之前的日子'),
    '오늘은 마음먹은 대로 반은 되는 날': ('Today half of what you set out to do gets done', '今日は思ったように半分は進む日', '今天是心里想的一半能成的日子'),
    '오늘은 서두르지 않는 게 답인 날': ('Today the answer is not to rush', '今日は急がないのが答えの日', '今天不急才是答案'),
    '오늘은 기운이 얇아 조금 느린 날': ('Today the energy is thin and a little slow', '今日は気が薄くて少しゆっくりな日', '今天气薄，节奏会慢一些'),
    '오늘은 몸을 먼저 챙기는 날': ('Today you look after your body first', '今日は体を先にいたわる日', '今天先照顾好身体'),
    '오늘은 큰 결정을 미뤄도 되는 날': ('Today you may postpone a big decision', '今日は大きな決断を先延ばしにしてもよい日', '今天可以把重大决定推后'),
    '오늘은 평범하지만 단단한 날': ('Today is ordinary but solid', '今日は平凡だけどしっかりした日', '今天平凡却扎实'),
    '오늘은 일이 꺾이면 잠깐 멈추면 되는 날': ('Today you can pause for a moment when work stalls', '今日は物事が折れたら少し休めばいい日', '今天事情卡住时停一下就好'),
    '오늘은 조금만 더 밀면 되는 날': ('Today you only need to push a little more', '今日はもう少し押せばいい日', '今天只要再推一点就好'),
    '오늘은 말이 잘 먹히는 날이에요. 미뤄 둔 부탁이 있다면 오늘이에요.':
        ('Words land well today. If you have a request you have been putting off, today is the day.',
         '今日は言葉がよく届く日です。先延ばしにした頼みごとがあるなら今日です。',
         '今天话很管用。有拖延的请求，就是今天。'),
    '마음이 넉넉한 날이에요. 그 마음으로 한 사람을 챙겨 주세요.':
        ('Your heart is roomy today. With that heart, look after one person.',
         '心にゆとりのある日です。その心で一人を気にかけてあげてください。',
         '今天是心宽的一天。用那份心照顾一个人吧。'),
})
OVERRIDES.update({
    '이번 주는 반 보 앞서 가는 주예요': ('This week you walk half a step ahead', '今週は半歩先を行く週です', '这周是走前半步的一周'),
    '이번 주는 사람을 통해 풀리는 주예요': ('This week opens up through people', '今週は人を通じてほどける週です', '这周靠人来解开'),
    '이번 주는 흐름이 내 편이에요 — 한 가지를 끝까지 밀어 보세요': ('The flow is on your side this week — push one thing to the end',
        '今週は流れが味方です — 一つを最後まで押し通してみてください', '这周的流向站在你这边 — 把一件事推到底吧'),
    '이번 달은 사람을 통해 풀리는 달이에요': ('This month opens up through people', '今月は人を通じてほどける月です', '这个月靠人来解开'),
    '이번 달은 내실을 다지는 달이에요 — 서두르지 마세요': ('This month you firm up the inside — do not rush',
        '今月は内実を固める月です — 急がないでください', '这个月是打实底的月份 — 不要着急'),
    '이번 주는 결정이 빨라도 탈이 없어요. 마음먹은 일 하나를 월요일에 시작하면 금요일엔 모양이 됩니다.':
        ('You can decide fast this week without trouble. Start the one thing you chose on Monday and it takes shape by Friday.',
         '今週は決断が速くても問題が起きません。決めたことを一つ月曜日に始めれば、金曜日には形になります。',
         '这周决定得快也不会有问题。把定下的一件事周一开头，周五就有样子。'),
    '이번 주는 반 보 앞서 가요. <b>베스트 데이 하나</b>만 잘 써도 한 주가 남습니다.':
        ('You walk half a step ahead this week. Use one <b>best day</b> well and the week is a gain.',
         '今週は半歩先を行きます。<b>ベストデイ</b>を一つうまく使えば一週間が残ります。',
         '这周走在前半步。把一个<b>最佳日</b>用好，一周就有盈余。'),
})

# 별자리 카드 마무리 한 줄 — 카드마다 문장이 하나뿐이라 손으로 다듬습니다(태그 있는 형태·없는 형태 함께).
OVERRIDES.update({
    '오늘은 별자리 흐름이 내 편이에요. 미뤄 둔 일 하나를 <b>오늘 안에</b> 끝내 보세요.': ('The flow is on your side today. Finish one thing you have been putting off <b>today</b>.', '今日は流れが味方です。先延ばしにしたことを一つ<b>今日中に</b>終えてみてください。', '今天流向站在你这边。把拖延的一件事<b>在今天</b>做完吧。'),
    '오늘은 별자리 흐름이 내 편이에요. 미뤄 둔 일 하나를 오늘 안에 끝내 보세요.': ('The flow is on your side today. Finish one thing you have been putting off today.', '今日は流れが味方です。先延ばしにしたことを一つ今日中に終えてみてください。', '今天流向站在你这边。把拖延的一件事在今天做完吧。'),
    '오늘은 반 보 앞서 가는 날이에요. <b>한 가지만 확실히</b> 해 두면 충분합니다.': ('Today you are half a step ahead. <b>One thing done properly</b> is enough.', '今日は半歩先を行く日です。<b>一つだけ確実に</b>やっておけば十分です。', '今天是走在前半步的日子。<b>只把一件做扎实</b>就够。'),
    '오늘은 반 보 앞서 가는 날이에요. 한 가지만 확실히 해 두면 충분합니다.': ('Today you are half a step ahead. One thing done properly is enough.', '今日は半歩先を行く日です。一つだけ確実にやっておけば十分です。', '今天是走在前半步的日子。只把一件做扎实就够。'),
    '조금 천천히 가도 괜찮은 날이에요. 좋지 않은 날이 아니라 <b>충전하는 날</b>이라고 생각하세요.': ('It is fine to go a little slower today. Nothing bad — think of it as a <b>recharging day</b>.', '少しゆっくり進んでも大丈夫な日です。悪い日ではなく<b>充電する日</b>だと思ってください。', '今天慢一点也没关系。不是坏日子，请当成<b>充电的一天</b>。'),
    '조금 천천히 가도 괜찮은 날이에요. 좋지 않은 날이 아니라 충전하는 날이라고 생각하세요.': ('It is fine to go a little slower today. Nothing bad — think of it as a recharging day.', '少しゆっくり進んでも大丈夫な日です。悪い日ではなく充電する日だと思ってください。', '今天慢一点也没关系。不是坏日子，请当成充电的一天。'),
    '오늘은 마음이 잘 통해요. <b>먼저 건네는 한마디</b>가 관계를 한 칸 올려 놓습니다.': ('Your heart reaches others well today. <b>One word said first</b> lifts a relationship a notch.', '今日は気持ちがよく通じます。<b>先にかける一言</b>が関係を一段上げます。', '今天心意通得很好。<b>先说的一句话</b>会把关系抬高一格。'),
    '오늘은 마음이 잘 통해요. 먼저 건네는 한마디가 관계를 한 칸 올려 놓습니다.': ('Your heart reaches others well today. One word said first lifts a relationship a notch.', '今日は気持ちがよく通じます。先にかける一言が関係を一段上げます。', '今天心意通得很好。先说的一句话会把关系抬高一格。'),
    '오늘은 곁에 있는 사람을 챙기면 좋은 날이에요. <b>짧은 안부</b> 하나면 충분합니다.': ('Today is good for looking after the people around you. <b>A short hello</b> is enough.', '今日はそばにいる人を気にかけると良い日です。<b>短い安否</b>一つで十分です。', '今天适合照顾身边的人。<b>一句短短的问候</b>就够。'),
    '오늘은 곁에 있는 사람을 챙기면 좋은 날이에요. 짧은 안부 하나면 충분합니다.': ('Today is good for looking after the people around you. A short hello is enough.', '今日はそばにいる人を気にかけると良い日です。短い安否一つで十分です。', '今天适合照顾身边的人。一句短短的问候就够。'),
    '오늘은 서두르지 않아도 괜찮아요. 마음을 아껴 두면 더 좋은 때에 자연스럽게 전해집니다.': ('You do not have to hurry today. Hold the feeling a little and it arrives naturally at a better time.', '今日は急がなくても大丈夫です。気持ちを少し取っておけば、もっと良い時に自然に伝わります。', '今天不用着急。把心意先留着，会在更好的时候自然传达。'),
    '오늘은 돈이 움직이는 날이에요. 들어오는 것만큼 <b>남기는 한 번</b>을 같이 하면 이번 주가 든든해집니다.': ('Money moves today. Keep <b>one saving</b> for every amount that comes in and the week feels solid.', '今日はお金が動く日です。入ってきた分だけ<b>残す一回</b>を一緒にすると今週が安心です。', '今天是钱在动的日子。进来多少就<b>存下一次</b>，这一周会很踏实。'),
    '오늘은 돈이 움직이는 날이에요. 들어오는 것만큼 남기는 한 번을 같이 하면 이번 주가 든든해집니다.': ('Money moves today. Keep one saving for every amount that comes in and the week feels solid.', '今日はお金が動く日です。入ってきた分だけ残す一回を一緒にすると今週が安心です。', '今天是钱在动的日子。进来多少就存下一次，这一周会很踏实。'),
    '오늘은 챙기는 쪽에 힘이 있어요. <b>작은 지출 하나</b>만 막아도 하루가 남습니다.': ('You are strong at holding on today. <b>Blocking one small expense</b> already leaves the day in the black.', '今日は守る側に力があります。<b>小さな出費を一つ</b>抑えるだけでも一日が残ります。', '今天守的一方更有力。<b>挡下一笔小支出</b>，一天就有盈余。'),
    '오늘은 챙기는 쪽에 힘이 있어요. 작은 지출 하나만 막아도 하루가 남습니다.': ('You are strong at holding on today. Blocking one small expense already leaves the day in the black.', '今日は守る側に力があります。小さな出費を一つ抑えるだけでも一日が残ります。', '今天守的一方更有力。挡下一笔小支出，一天就有盈余。'),
    '오늘은 벌기보다 지키는 날이에요. 큰 결제를 하루만 묵히면 그 돈이 그대로 남아요.': ('Today is for keeping rather than earning. Let one big payment wait a day and the money stays.', '今日は稼ぐより守る日です。大きな支払いを一日寝かせれば、そのお金はそのまま残ります。', '今天是守而不是赚的日子。把一笔大支出放一天，那笔钱就留住了。'),
    '이번 주는 흐름이 내 편이에요. <b>가장 빛나는 요일</b>에 중요한 일을 몰아 보세요.': ('The flow is on your side this week. Group the important things on your <b>brightest day</b>.', '今週は流れが味方です。<b>いちばん輝く日</b>に大切なことを集めてください。', '这周流向站在你这边。把重要的事集中在<b>最闪亮的那天</b>。'),
    '이번 주는 흐름이 내 편이에요. 가장 빛나는 요일에 중요한 일을 몰아 보세요.': ('The flow is on your side this week. Group the important things on your brightest day.', '今週は流れが味方です。いちばん輝く日に大切なことを集めてください。', '这周流向站在你这边。把重要的事集中在最闪亮的那天。'),
    '이번 주는 반 보 앞서 가요. <b>베스트 데이 하나</b>만 잘 써도 한 주가 남습니다.': ('You are half a step ahead this week. Use one <b>best day</b> well and the week is a gain.', '今週は半歩先を行きます。<b>ベストデイ</b>を一つうまく使えば一週間が残ります。', '这周走在前半步。把一个<b>最佳日</b>用好，一周就有盈余。'),
    '이번 주는 반 보 앞서 가요. 베스트 데이 하나만 잘 써도 한 주가 남습니다.': ('You are half a step ahead this week. Use one best day well and the week is a gain.', '今週は半歩先を行きます。ベストデイを一つうまく使えば一週間が残ります。', '这周走在前半步。把一个最佳日用好，一周就有盈余。'),
    '이번 주는 조금 천천히 가는 게 좋아요. <b>숨 고를 요일</b>에 잘 쉬면 다음 주가 가벼워집니다.': ('A little slower is better this week. Rest well on the <b>day to catch your breath</b> and next week is lighter.', '今週は少しゆっくり進むのが良いです。<b>ひと息つく日</b>にしっかり休めば来週が軽くなります。', '这周稍微慢一点更好。在<b>喘口气的日子</b>好好休息，下周就轻了。'),
    '이번 주는 조금 천천히 가는 게 좋아요. 숨 고를 요일에 잘 쉬면 다음 주가 가벼워집니다.': ('A little slower is better this week. Rest well on the day to catch your breath and next week is lighter.', '今週は少しゆっくり進むのが良いです。ひと息つく日にしっかり休めば来週が軽くなります。', '这周稍微慢一点更好。在喘口气的日子好好休息，下周就轻了。'),
    '이번 달은 흐름이 크게 열려 있어요. <b>좋은 날</b>에 중요한 일을 몰아 보세요.': ('This month is wide open. Group the important things on the <b>good days</b>.', '今月は流れが大きく開けています。<b>良い日</b>に大切なことを集めてください。', '这个月非常开阔。把重要的事集中在<b>好日子</b>。'),
    '이번 달은 흐름이 크게 열려 있어요. 좋은 날에 중요한 일을 몰아 보세요.': ('This month is wide open. Group the important things on the good days.', '今月は流れが大きく開けています。良い日に大切なことを集めてください。', '这个月非常开阔。把重要的事集中在好日子。'),
    '이번 달은 반 보 앞서 가요. <b>상순·중순·하순</b>의 결이 다르니 좋은 시기에 힘을 쓰세요.': ('You are half a step ahead this month. The <b>early, mid and late</b> parts differ, so spend your strength in the good stretch.', '今月は半歩先を行きます。<b>上旬・中旬・下旬</b>で質が違うので、良い時期に力を入れてください。', '这个月走在前半步。<b>上旬、中旬、下旬</b>质感不同，在好的时段使劲。'),
    '이번 달은 반 보 앞서 가요. 상순·중순·하순의 결이 다르니 좋은 시기에 힘을 쓰세요.': ('You are half a step ahead this month. The early, mid and late parts differ, so spend your strength in the good stretch.', '今月は半歩先を行きます。上旬・中旬・下旬で質が違うので、良い時期に力を入れてください。', '这个月走在前半步。上旬、中旬、下旬质感不同，在好的时段使劲。'),
    '이번 달은 내실을 다지는 달이에요. 서두르지 않으면 달 말에 남는 게 있습니다.': ('This month is for firming up the inside. Do not rush and something stays at month end.', '今月は内実を固める月です。急がなければ月末に残るものがあります。', '这个月是打实底的月份。不着急的话，月底会留下东西。'),
})
OVERRIDES.update({
    '오늘의 별자리 총운': ('Today’s sign overview', '今日の星座の全体運', '今天星座总运'),
    '오늘의 별자리 애정·인간관계': ('Today’s sign love & people', '今日の星座の恋愛・人間関係', '今天星座的爱情·人际'),
    '오늘의 별자리 재물·일운': ('Today’s sign money & work', '今日の星座の金運・仕事運', '今天星座的财运·工作运'),
    '이번 주 별자리 운세': ('This week’s sign fortune', '今週の星座運勢', '本周星座运势'),
    '이번 달 별자리 운세': ('This month’s sign fortune', '今月の星座運勢', '本月星座运势'),
    '지수 · 시간대별 기운 · 행운 포인트': ('Index · energy by time · lucky points', '指数・時間帯別の気・ラッキーポイント', '指数 · 各时段的气 · 幸运要点'),
    '오늘 케미 좋은 별자리 · 연락 흐름': ('Sign that clicks today · contact flow', '今日相性の良い星座・連絡の流れ', '今天合拍的星座 · 联络流向'),
    '돈이 움직이는 타이밍 · 지갑 단속': ('When money moves · wallet watch', 'お金が動くタイミング・財布の締め', '钱财流动的时机 · 管好钱包'),
    '베스트 데이 · 요일별 기운': ('Best day · energy by weekday', 'ベストデイ・曜日別の気', '最佳日 · 每天的气'),
    '상순·중순·하순 흐름 · 좋은 날': ('Early, mid, late flow · good days', '上旬・中旬・下旬の流れ・良い日', '上中下旬流向 · 好日子'),
    '재미와 참고로 보는 운세입니다. 요일 점수는 그날 일진과 내 별자리의 관계로 계산해요.':
        ('This reading is for fun and reference. Each weekday score compares that day’s day pillar with your sign.',
         '娯楽と参考のための占いです。曜日の点数は、その日の日辰と自分の星座の関係から計算します。',
         '这是娱乐参考的运势。每天的分数是用当天的日辰和你的星座比较算出来的。'),
    '재미와 참고로 보는 운세입니다. 날짜 점수는 그날 일진과 내 별자리의 관계로 계산해요.':
        ('This reading is for fun and reference. Each date score compares that day’s day pillar with your sign.',
         '娯楽と参考のための占いです。日付の点数は、その日の日辰と自分の星座の関係から計算します。',
         '这是娱乐参考的运势。日期的分数是用当天的日辰和你的星座比较算出来的。'),
})
OVERRIDES.update({
    '총운': ('total luck', '総運', '总运'),
})
