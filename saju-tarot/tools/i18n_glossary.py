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
