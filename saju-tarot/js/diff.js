/* ==========================================================================
   단비 사주·타로 — 차별화 엔진 (SajuDiff)

   왜 필요한가
   - 사람마다 원국(년·월·일·시)의 글자가 다른데, 해석이 12지지·10일간·5십성
     단위로만 갈리면 생일이 달라도 같은 문장이 나옵니다.
   - 그래서 이 모듈은 ①원국의 실제 글자(간지·십성·위치) ②합충형해파
     ③대운의 시작 나이와 실제 연도 ④용신·조후 ⑤신살의 자리 를 문장 안에
     직접 박아 넣고, 같은 뜻이라도 서로 다른 문장 틀을 돌려 씁니다.

   원칙 — 겁주지 않기. 미리 살피면 달라진다는 태도 유지.
   ========================================================================== */
(function (global) {
  'use strict';

  var SC = global.SajuCore;
  var EL = SC.EL;
  var GAN = SC.GAN, ZHI = SC.ZHI;
  var GAN_KO = SC.GAN_KO, ZHI_KO = SC.ZHI_KO;
  var ANIMAL = SC.ZHI_ANIMAL;
  var ELHAN = { '목': '木', '화': '火', '토': '土', '금': '金', '수': '水' };
  var POS = ['year', 'month', 'day', 'hour'];
  var POS_KO = ['년주', '월주', '일주', '시주'];
  var POS_SHORT = ['년', '월', '일', '시'];
  var GROUP = { '비견': '비겁', '겁재': '비겁', '식신': '식상', '상관': '식상', '편재': '재성', '정재': '재성', '편관': '관성', '정관': '관성', '편인': '인성', '정인': '인성' };

  /* ---------------- 도구 ---------------- */
  function mod(n, m) { return ((n % m) + m) % m; }
  function hash(str) {
    var s = 7;
    for (var i = 0; i < s2(str).length; i++) s = (s * 131 + s2(str).charCodeAt(i)) % 999983;
    return s;
  }
  function s2(v) { return String(v == null ? '' : v); }
  function seed(r, salt) {
    return hash([r.iljuKey, r.solar && r.solar.y, r.solar && r.solar.m, r.solar && r.solar.d,
      r.input ? r.input.hour : '', r.yearHanja, (salt || '')].join('|'));
  }
  function pick(r, salt, arr) { return arr[seed(r, salt) % arr.length]; }
  function hasBatchim(word) {
    var c = s2(word).charCodeAt(s2(word).length - 1);
    return (c >= 0xAC00 && c <= 0xD7A3) ? ((c - 0xAC00) % 28) !== 0 : false;
  }
  function josa(word, withB, without) { return s2(word) + (hasBatchim(word) ? withB : without); }
  function ira(word) { return s2(word) + (hasBatchim(word) ? '이라' : '라'); }
  /* 한자 표기 뒤에 한글 독음으로 조사를 붙인다: jko('戊(무)','무','은','는') → '戊(무)는' */
  function jko(base, ko, withB, without) { return s2(base) + (hasBatchim(ko) ? withB : without); }
  function eun(word) { return s2(word) + (hasBatchim(word) ? '은' : '는'); }
  function iGa(word) { return s2(word) + (hasBatchim(word) ? '이' : '가'); }

  /* ---------------- 원국 사실 ---------------- */
  function hourKnown(r) {
    return r.input.hour >= 0 && r.pillars[3] && r.pillars[3].gan !== null && r.pillars[3].gan !== undefined;
  }
  function pillarList(r) {
    var out = [];
    for (var i = 0; i < 4; i++) {
      var p = r.pillars[i];
      if (!p || p.gan === null || p.gan === undefined) continue;
      if (i === 3 && !hourKnown(r)) continue;
      out.push({
        i: i, pos: POS[i], ko: POS_KO[i], short: POS_SHORT[i],
        gan: GAN[p.gan], zhi: (p.zhi === null || p.zhi === undefined) ? null : ZHI[p.zhi],
        ganKo: GAN_KO[p.gan], zhiKo: (p.zhi === null || p.zhi === undefined) ? null : ZHI_KO[p.zhi],
        gz: GAN[p.gan] + ((p.zhi === null || p.zhi === undefined) ? '' : ZHI[p.zhi]),
        gzKo: GAN_KO[p.gan] + ((p.zhi === null || p.zhi === undefined) ? '' : ZHI_KO[p.zhi]),
        god: SC.tenGod(r.pillars[2].gan, p.gan),
        zhiGod: (p.zhi === null || p.zhi === undefined) ? null : SC.tenGod(r.pillars[2].gan, GAN.indexOf(SC.JANGGAN[ZHI[p.zhi]][0])),
        ganEl: EL[SC.EL_GAN[p.gan]],
        zhiEl: (p.zhi === null || p.zhi === undefined) ? null : EL[SC.EL_ZHI[p.zhi]]
      });
    }
    return out;
  }
  function gzAt(r, i) {
    var p = r.pillars[i];
    if (!p || p.gan === null || p.gan === undefined) return null;
    var z = (p.zhi === null || p.zhi === undefined) ? null : ZHI[p.zhi];
    return { gan: GAN[p.gan], zhi: z, gz: GAN[p.gan] + (z || ''), ko: GAN_KO[p.gan] + (z ? ZHI_KO[p.zhi] : '') };
  }
  /* 특정 십성 그룹이 어느 자리에 있는지: [{pos:'월', god:'정재', where:'간'|'지'}] */
  function starAt(r, group) {
    var out = [];
    pillarList(r).forEach(function (p) {
      if (GROUP[p.god] === group) out.push({ pos: p.short, ko: p.ko, god: p.god, where: '간' });
      if (p.zhiGod && GROUP[p.zhiGod] === group) out.push({ pos: p.short, ko: p.ko, god: p.zhiGod, where: '지' });
    });
    return out;
  }
  function starCount(r, group) {
    var n = 0;
    pillarList(r).forEach(function (p) {
      if (GROUP[p.god] === group) n++;
      if (p.zhiGod && GROUP[p.zhiGod] === group) n++;
    });
    return n;
  }
  function starGods(r, group) {
    var out = [];
    pillarList(r).forEach(function (p) {
      if (GROUP[p.god] === group) out.push(p.god);
      if (p.zhiGod && GROUP[p.zhiGod] === group) out.push(p.zhiGod);
    });
    return out;
  }
  function posListText(list) {
    var seen = [], out = [];
    list.forEach(function (x) { if (seen.indexOf(x.pos) < 0) { seen.push(x.pos); out.push(x.pos); } });
    return out.join('·');
  }
  /* 모든 지지 쌍의 관계 */
  function relPairs(r) {
    var ps = pillarList(r), out = [];
    for (var i = 0; i < ps.length; i++) {
      for (var j = i + 1; j < ps.length; j++) {
        if (!ps[i].zhi || !ps[j].zhi) continue;
        var rel = SC.branchRelation(ps[i].zhi, ps[j].zhi);
        if (rel.type === 'plain') continue;
        out.push({ a: ps[i], b: ps[j], rel: rel });
      }
    }
    return out;
  }
  function relToDay(r, zhi) {
    var dz = ZHI[r.pillars[2].zhi];
    return SC.branchRelation(dz, zhi);
  }
  function dwList(r, lo, hi) {
    return r.daewoon.list.filter(function (d) { return d.ageFrom >= lo && d.ageFrom <= hi; });
  }
  function dwOf(r, age) {
    var found = null;
    r.daewoon.list.forEach(function (d) { if (!found && age >= d.ageFrom && age < d.ageFrom + 10) found = d; });
    return found;
  }
  function yearOfAge(r, age) { return r.solar.y + age - 1; }
  function dwSpan(r, d) { return yearOfAge(r, d.ageFrom) + '–' + yearOfAge(r, d.ageFrom + 9); }
  function dwLabel(r, d) {
    return d.ageFrom + '–' + (d.ageFrom + 9) + '세 ' + d.gan + d.zhi + '(' + d.ganKo + d.zhiKo + '), ' + dwSpan(r, d);
  }
  function dwGods(r, d) {
    var ganGod = SC.tenGod(r.pillars[2].gan, GAN.indexOf(d.gan));
    var zhiGod = SC.tenGod(r.pillars[2].gan, GAN.indexOf(SC.JANGGAN[d.zhi][0]));
    return { ganGod: ganGod, zhiGod: zhiGod, ganGroup: GROUP[ganGod], zhiGroup: GROUP[zhiGod] };
  }
  function ageNow(r) { return Math.max(1, 2026 - r.solar.y + 1); }

  function yongsinEl(r) {
    var de = EL.indexOf(r.dayEl);
    var cands = r.strength.label === '신강'
      ? [mod(de + 1, 5), mod(de + 2, 5), mod(de + 3, 5)]
      : [mod(de + 4, 5), de];
    var best = cands.map(function (i) { return { key: EL[i], pct: r.elements[i].pct }; })
      .sort(function (a, b) { return a.pct - b.pct; })[0];
    return best.key;
  }
  function needEl(r) { return r.johu ? r.johu.need : yongsinEl(r); }

  /* ======================================================================
     1. 조각 표 — 말년
     ====================================================================== */
  var LATE_GAN = {
    '비견': ['내 이름으로 살아온 방식을 그대로 밀고 가는 시기', '내 페이스가 가장 진해지는 10년', '누가 뭐라 해도 내 방식으로 정리하는 시기'],
    '겁재': ['경쟁과 비교가 다시 붙는 시기', '사람 사이 힘 조절이 다시 필요해지는 10년', '누군가와 나란히 서서 힘을 겨루는 시기'],
    '식신': ['만든 것과 먹는 즐거움이 값이 되는 시기', '입과 손이 즐거운 10년', '취미가 생활의 중심으로 올라오는 시기'],
    '상관': ['하고 싶은 말을 참지 않게 되는 시기', '표현이 다시 세지는 10년', '말과 글이 밖으로 나가는 시기'],
    '편재': ['돈과 사람이 넓게 오가는 시기', '들어오는 문이 여러 개 열리는 10년', '판이 넓어지는 시기'],
    '정재': ['장부와 살림이 단단해지는 시기', '새는 곳을 막는 힘이 생기는 10년', '가진 것을 정확히 관리하는 시기'],
    '편관': ['책임이 다시 어깨에 얹히는 시기', '맡은 자리를 끝까지 지키는 10년', '긴장이 실력으로 바뀌는 시기'],
    '정관': ['규칙과 자리가 정리되는 시기', '서류와 절차가 나를 지켜 주는 10년', '반듯한 틀이 편해지는 시기'],
    '편인': ['혼자 깊어지는 시기', '한 우물을 오래 들여다보는 10년', '생각이 안쪽으로 모이는 시기'],
    '정인': ['배움과 보호가 다시 들어오는 시기', '가르치고 돌봄을 받는 10년', '아는 것을 나누면 사람이 모이는 시기']
  };
  var LATE_ZHI = {
    '子': '밤과 정보의 자리라 늦은 시간의 기록·공부가 잘 맞습니다',
    '丑': '재고와 절차의 자리라 서두르지 않는 관리가 남습니다',
    '寅': '문을 여는 자리라 새 취미·새 인연이 먼저 찾아옵니다',
    '卯': '사람을 잇는 자리라 소개와 모임이 늘어납니다',
    '辰': '판을 키우는 자리라 집·땅·가족의 일이 커집니다',
    '巳': '관찰의 자리라 기록과 수집이 깊어집니다',
    '午': '움직이는 자리라 여행과 바깥 활동이 늘어납니다',
    '未': '챙기고 정산하는 자리라 살림과 돌봄이 늘어납니다',
    '申': '손재주와 재치의 자리라 기술·공예가 즐거움이 됩니다',
    '酉': '정확함의 자리라 정리와 취향이 날카로워집니다',
    '戌': '신뢰의 자리라 오래된 약속과 사람이 남습니다',
    '亥': '나누는 자리라 베풀수록 사람이 모입니다'
  };
  var REL_CLAUSE = {
    samhap: '사람과 자리가 저절로 붙습니다',
    yukhap: '곁에 있는 사람이 곧 힘이 됩니다',
    chung: '사는 틀이 한 번 흔들립니다',
    hyung: '가까운 사이에서 말투가 상처가 되기 쉽습니다',
    wonjin: '애증이 오갑니다',
    hae: '작은 오해가 잦습니다',
    pa: '약속이 어긋나기 쉽습니다',
    same: '편한 대신 변화가 더딥니다',
    plain: '부딪히지 않아 무난하게 흐릅니다'
  };
  /* 일지와 어떤 지지의 관계를, 두 글자를 모두 넣은 한 문장으로 */
  function relSentence(r, zhi, lead) {
    var dz = ZHI[r.pillars[2].zhi];
    var rel = SC.branchRelation(dz, zhi);
    var subject = lead || (dz + ' 일지와 ' + zhi);
    if (rel.type === 'plain') return eun(subject) + ' 부딪히지 않아 무난하게 흐릅니다';
    return eun(subject) + ' ' + rel.label + ' — ' + REL_CLAUSE[rel.type];
  }
  /* 재산 — 재성이 놓인 자리별 */
  var WEALTH_POS = {
    '년': ['재성이 년주에 있어 집안에서 물려받은 것(집·땅·명의)이 말년의 바탕이 됩니다', '년주의 재성은 조상·초년의 자리라, 부모 세대가 남긴 것을 정리하는 일이 곧 재산 관리입니다', '재성이 년주에 앉아 있어 집안 재산의 흐름을 내가 마지막으로 정리하게 됩니다'],
    '월': ['재성이 월주에 있어 사회에서 쌓은 경력과 인맥이 말년의 수입으로 이어집니다', '월주의 재성은 부모·사회의 자리라, 평생 일해 온 이름값이 말년에 값을 합니다', '재성이 월주에 있어 은퇴 뒤에도 사람을 통해 들어오는 돈이 끊기지 않습니다'],
    '일': ['재성이 일주에 붙어 있어 배우자·동업자와 함께 관리할 때 재산이 새지 않습니다', '일주의 재성은 배우자·내 자리라, 부부 공동의 장부가 곧 재산의 성패입니다', '재성이 일주에 있어 내 손끝의 지출 습관이 재산을 그대로 결정합니다'],
    '시': ['재성이 시주에 있어 자녀·후배에게 넘기는 구조를 미리 짜 두면 다툼이 없습니다', '시주의 재성은 자녀·말년의 자리라, 물려줄 것과 지킬 것을 나눠 두는 것이 핵심입니다', '재성이 시주에 있어 노후 수입원이 자녀·제자 쪽에서 만들어집니다'],
    'none': ['재성이 원국에 뚜렷하지 않아, 돈이 몸에 붙는 형태가 아니라 벌 때 확실히 모으는 방식이 필요합니다', '재성이 없는 사주는 통장 구조로 재산을 만듭니다. 자동이체·분리 계좌가 가장 강한 무기입니다', '재성이 얇아 벌이보다 지키는 장치가 먼저입니다. 고정지출을 먼저 떼어 두면 남는 것이 달라집니다']
  };
  var WEALTH_KIND = {
    '편재': ['편재라 들어오는 문이 여러 개인 만큼 나가는 문도 여러 개입니다', '편재는 큰돈을 다루는 감각이지만 손이 크게 나가기 쉬운 재성입니다', '편재가 힘을 쓰면 한 번에 큰 돈이 오가니, 규모를 정해 두고 움직이세요'],
    '정재': ['정재라 장부와 고정 수입이 재산의 뼈대가 됩니다', '정재는 꾸준히 쌓는 힘이라 자동적립이 가장 잘 맞습니다', '정재가 힘을 쓰면 작아도 새지 않는 구조가 남습니다'],
    'both': ['편재와 정재가 함께 있어 버는 그릇과 지키는 그릇이 둘입니다', '정재로 고정 수입을 만들고 편재로 한 번 크게 움직이는 이중 구조가 맞습니다', '편재·정재가 같이 있어 한쪽은 벌고 한쪽은 지키는 분업이 가능합니다']
  };

  /* 건강 — 넘치는 오행 / 얇은 오행 */
  var OVER_SIGN = {
    '목': '눈·관절·힘줄이 먼저 뻣뻣해지고 잠이 얕아집니다',
    '화': '혈압·가슴 두근거림·얕은 잠으로 먼저 신호가 옵니다',
    '토': '위장이 무겁고 허리·무릎에 체중이 먼저 실립니다',
    '금': '폐·기관지·피부가 건조해지고 감기에 오래 붙잡힙니다',
    '수': '냉증·허리·신장 쪽이 먼저 시리고 밤잠이 짧아집니다'
  };
  var WEAK_SIGN = {
    '목': '손발 저림과 눈의 피로가 오래 남습니다',
    '화': '손발이 차고 의욕이 가라앉는 날이 생깁니다',
    '토': '소화가 느려지고 속이 자주 허합니다',
    '금': '기침이 오래가고 피부가 쉽게 상합니다',
    '수': '귀가 먹먹하고 허리와 다리에 힘이 빠집니다'
  };
  var KEEP_ACT = {
    '목': ['아침에 20분 걷고 눈을 자주 멀리 두세요', '스트레칭으로 힘줄을 풀고 술은 양을 정해 두세요', '새싹 채소와 부추를 자주, 화면은 한 시간마다 쉬세요'],
    '화': ['저녁 카페인을 끊고 잠자는 시간을 고정하세요', '햇빛 아래 15분 걷기로 열을 밖으로 돌리세요', '붉은 과일과 따뜻한 차, 자기 전 화면 줄이기'],
    '토': ['식사 시간을 맞추고 저녁은 가볍게 드세요', '오래 앉아 있으면 한 시간마다 허리를 펴세요', '고구마·단호박 같은 뿌리 음식과 맨발 걷기'],
    '금': ['환기와 물 마시기, 실내 습도를 챙기세요', '미세먼지 심한 날은 마스크, 목을 따뜻하게 두세요', '배·무·도라지와 깊은 호흡 5분'],
    '수': ['발과 아랫배를 따뜻하게 하고 밤잠을 줄이지 마세요', '물을 자주 마시고 허리 운동을 가볍게 하세요', '검은콩·미역·생선과 뜨거운 족욕']
  };

  /* 말년의 낙 — 시지와 시간(時干) */
  var JOY_ZHI = {
    '子': '밤의 고요', '丑': '느린 아침', '寅': '이른 산책', '卯': '작은 정원',
    '辰': '집과 땅 정리', '巳': '기록과 수집', '午': '바깥 활동', '未': '텃밭과 요리',
    '申': '손으로 만드는 일', '酉': '정갈한 수집', '戌': '오래된 약속', '亥': '나누는 일'
  };
  var JOY_GAN = {
    '비견': '혼자서도 하루를 잘 채우는 편이라, 취미 하나를 오래 붙잡으면 그것이 낙이 됩니다',
    '겁재': '누군가와 겨루는 취미(바둑·운동·게임)가 오히려 기운을 살립니다',
    '식신': '맛과 손맛이 낙입니다. 요리·베이킹처럼 먹는 일이 건강까지 챙깁니다',
    '상관': '말하고 써서 남기는 일이 낙입니다. 기록·강의·글쓰기가 잘 맞습니다',
    '편재': '사람과 돈이 오가는 자리에 서 있을 때 살아 있음을 느낍니다',
    '정재': '살림을 정확히 챙길 때 마음이 놓입니다. 장부 정리가 곧 취미입니다',
    '편관': '후배를 이끄는 자리에서 존재감이 남습니다',
    '정관': '규칙적인 시간표가 있어야 몸이 편합니다',
    '편인': '혼자 파고드는 공부나 명상이 깊은 낙이 됩니다',
    '정인': '배운 것을 가르치거나 정리해 남기는 일이 마음을 채웁니다'
  };

  /* ======================================================================
     2. 조각 표 — 직업
     ====================================================================== */
  var MONTH_GOD_JOB = {
    '비견': '비견의 사회궁은 내 이름을 걸고 시작하는 자리입니다. 남과 같이 출발해도 최종 결정은 내가 내려야 실력이 남습니다',
    '겁재': '겁재의 사회궁은 경쟁이 있는 판입니다. 비교당하는 자리에 서지만, 그 긴장이 실력을 빨리 끌어올립니다',
    '식신': '식신의 사회궁은 만들어 내는 일입니다. 결과물이 눈에 보이는 직무에서 평가가 붙습니다',
    '상관': '상관의 사회궁은 기존 방식을 고치는 일입니다. 개선·기획·홍보에서 존재감이 큽니다',
    '편재': '편재의 사회궁은 돈이 도는 판입니다. 영업·유통·중개처럼 거래가 오가는 자리에서 감각이 삽니다',
    '정재': '정재의 사회궁은 숫자와 장부입니다. 관리·회계·운영처럼 정확성이 값이 되는 일이 맞습니다',
    '편관': '편관의 사회궁은 압박이 큰 자리입니다. 어려운 현장을 맡을수록 이름이 남습니다',
    '정관': '정관의 사회궁은 조직의 규칙 안입니다. 직함과 절차가 나를 지켜 줍니다',
    '편인': '편인의 사회궁은 한 분야를 깊게 파는 자리입니다. 연구·기술·전문직이 오래 갑니다',
    '정인': '정인의 사회궁은 배움과 문서입니다. 자격·교육·행정처럼 경력이 쌓이는 일이 맞습니다'
  };
  var STAR_JOB = {
    '관성': ['관성이 ', '에 있어 조직 안에서 자리를 받는 힘이 있습니다', '직함·책임이 붙는 자리에서 신뢰가 쌓입니다'],
    '식상': ['식상이 ', '에 있어 내 손으로 만든 결과가 평가의 근거가 됩니다', '결과물로 말하는 자리가 맞습니다'],
    '재성': ['재성이 ', '에 있어 돈이 오가는 판에서 판단이 빠릅니다', '매출·정산처럼 숫자로 확인되는 자리에서 강합니다'],
    '인성': ['인성이 ', '에 있어 배운 것이 곧 경력이 됩니다', '자격과 문서로 단가를 올리는 구조가 맞습니다'],
    '비겁': ['비겁이 ', '에 있어 동료와 함께 판을 키우는 힘이 있습니다', '혼자보다 여럿일 때 성과가 커집니다']
  };
  var STRENGTH_WORK = {
    '신강': ['결정이 빠른 대신 밀어붙이는 힘이 세서, 사람을 쓰는 법을 익히면 판이 커집니다', '혼자 다 해내려는 습성이 있어 중간에 먼저 지칩니다. 역할을 나누는 것이 승부처입니다'],
    '신약': ['주변을 살피는 힘이 좋아 조직·팀에서 귀하게 쓰입니다. 다만 혼자 버티는 시간이 길면 먼저 지칩니다', '확신을 기다리다 기회를 놓치기 쉬워, 조건이 여덟 할이면 움직이는 편이 낫습니다'],
    '중화': ['벌이는 힘과 지키는 힘이 함께 있어, 조직과 독립 사이를 오가도 흔들림이 적습니다', '균형이 강점이지만 욕심이 여러 갈래로 번지면 깊이가 얕아집니다']
  };

  /* ======================================================================
     3. 조각 표 — 중년
     ====================================================================== */
  var MID_MONTH_GOD = {
    '비견': '월지 비견의 중년은 내 이름으로 다시 서는 시기입니다. 30대 후반에서 40대 초에 독립·분사의 결정이 오면 그때가 문입니다',
    '겁재': '월지 겁재의 중년은 경쟁이 실력을 끌어올리는 시기입니다. 비교당하는 자리를 피하지 않을 때 성장이 빠릅니다',
    '식신': '월지 식신의 중년은 만든 것이 값을 하는 시기입니다. 40대에 손에 익힌 결과물이 계속 팔리는 구조를 만들면 남습니다',
    '상관': '월지 상관의 중년은 틀을 고치는 시기입니다. 기존 방식을 바꾸는 제안이 통하는 나이입니다',
    '편재': '월지 편재의 중년은 판이 넓어지는 시기입니다. 40대의 거래처·시장 확장이 이후 10년을 좌우합니다',
    '정재': '월지 정재의 중년은 쌓는 시기입니다. 30대에 만든 고정 수입이 40대의 안전판이 됩니다',
    '편관': '월지 편관의 중년은 무거운 자리를 맡는 시기입니다. 힘든 자리를 피하지 않으면 이름이 남습니다',
    '정관': '월지 정관의 중년은 자리가 정해지는 시기입니다. 자격·직함을 갖추는 일이 곧 성과입니다',
    '편인': '월지 편인의 중년은 깊어지는 시기입니다. 한 분야를 파고들어 전문가로 서면 이후가 편합니다',
    '정인': '월지 정인의 중년은 배움이 자산이 되는 시기입니다. 가르치고 정리한 것이 수입으로 바뀝니다'
  };
  var MID_GAN_ACT = {
    '비견': '동료·동업의 문이 열리고', '겁재': '경쟁자가 실력을 끌어올리고',
    '식신': '만든 것이 수익이 되고', '상관': '틀을 깨는 제안이 통하고',
    '편재': '새 시장과 큰 거래가 들어오고', '정재': '고정 수입과 자격이 단단해지고',
    '편관': '무거운 자리가 맡겨지고', '정관': '직함과 절차가 따라오고',
    '편인': '한 분야가 깊어지고', '정인': '배움과 문서의 복이 붙고'
  };
  var MID_ZHI_ACT = {
    '子': '밤에 정리한 생각이 낮의 결정을 바꿉니다', '丑': '느리게 쌓은 것이 45세 무렵 결실로 돌아옵니다',
    '寅': '새 판을 여는 결정이 유리합니다', '卯': '사람을 통해 길이 열립니다',
    '辰': '작게 시작한 일이 규모로 커집니다', '巳': '준비해 둔 것이 한 번에 드러납니다',
    '午': '이동과 확장이 자리를 만듭니다', '未': '지키는 구조를 만드는 쪽이 오래 남습니다',
    '申': '손에 익힌 기술 하나가 무기가 됩니다', '酉': '깊게 파서 단가를 올리는 쪽이 맞습니다',
    '戌': '쌓은 관계가 안전판이 됩니다', '亥': '베푼 것이 사람으로 돌아옵니다'
  };
  var MID_CAUTION = {
    'chung': '생활 리듬이 흔들리는 구간이라 이사·투자·보증은 한 박자 늦추면 충분히 넘어갑니다',
    'hyung': '가까운 사이에서 말이 상처가 되기 쉬운 구간이라, 지적 대신 부탁의 형태로 말하세요',
    'wonjin': '애증이 오가는 구간이라 서운함을 그날 안에 한 문장으로 말해 두세요',
    'hae': '작은 오해가 잦은 구간이라 확인 전화 한 통이 관계를 지킵니다',
    'pa': '약속이 어긋나기 쉬운 구간이라 약속은 작게 잡고 꼭 지키세요',
    'samhap': '사람과 일이 저절로 붙는 구간이라 새 판을 시작하면 결과가 두 배로 붙습니다',
    'yukhap': '곁의 사람이 힘이 되는 구간이라 혼자 결정하지 말고 상의하세요',
    'same': '편하지만 변화가 더딘 구간이라, 일부러 낯선 시도를 하나 넣으세요',
    'plain': '큰 파도 없이 쌓이는 구간이라 준비에 시간을 쓰기 좋습니다'
  };

  /* ======================================================================
     4. 조각 표 — 배우자·인연
     ====================================================================== */
  var SPOUSE_PATH = {
    '년': ['인연의 별이 년주에 있어 먼 곳·오래된 인연·집안을 통해 만납니다', '년주의 인연성은 소개나 집안 연결로 이어집니다. 낯선 자리보다 아는 사람의 연결이 빠릅니다', '인연이 년주에 있어 처음 만나는 자리가 물리적으로 멉니다. 여행·타지·온라인에서 시작되는 인연이 오래갑니다'],
    '월': ['인연의 별이 월주에 있어 직장·학교·사회 활동에서 만납니다', '월주의 인연성은 일하는 자리에서 이어집니다. 함께 일하거나 같은 목표를 가진 사람이 인연입니다', '인연이 월주에 있어 소개보다 같은 판에서 자연스럽게 가까워지는 쪽입니다'],
    '일': ['인연의 별이 일주에 붙어 있어 가까운 사이·동료·친구가 인연으로 이어집니다', '일주의 인연성은 이미 곁에 있는 사람에게서 열립니다. 오래 알던 사람이 결국 인연입니다', '인연이 일주에 있어 거리보다 익숙함이 중요합니다. 가까운 자리에서 마음이 움직입니다'],
    '시': ['인연의 별이 시주에 있어 나보다 어리거나 늦게 만나는 인연이 많습니다', '시주의 인연성은 아래 사람·후배·늦은 인연으로 이어집니다', '인연이 시주에 있어 서두르면 어긋나고, 늦게 시작할수록 깊어집니다'],
    'none': ['인연의 별이 원국에 뚜렷하지 않아 스스로 문을 여는 사주입니다. 기다리기보다 나를 보여 주는 쪽이 빠릅니다', '재성·관성이 얇아 인연이 먼저 들어오기보다 내가 선택하는 쪽입니다', '인연의 별이 담백해 관계의 형태를 내가 정합니다. 서두르지 않아도 제자리를 찾습니다']
  };
  var SPOUSE_CNT = {
    '0': '인연의 별이 없어 한 번의 만남을 오래 키우는 쪽입니다',
    '1': '인연의 별이 하나라 관계가 단순하고 오래갑니다',
    '2': '인연의 별이 둘이라 만남이 자연스럽게 이어지고 속도도 무리 없습니다',
    '3': '인연의 별이 셋 이상이라 관계가 비교적 빨리 정해집니다. 다만 상대에게 맞추느라 내 중심을 잃지 마세요',
    '4': '인연의 별이 여러 자리에 흩어져 있어 선택의 순간이 자주 옵니다. 기준을 먼저 정해 두면 흔들리지 않습니다'
  };
  var SPOUSE_KIND = {
    '편재': '인연의 별이 편재라, 크게 베풀고 싶어지는 상대에게 끌립니다. 통 크게 해 주다 지출이 앞서지 않게 하세요',
    '정재': '인연의 별이 정재라, 생활을 함께 꾸리는 감각이 맞는 사람에게 마음이 갑니다',
    '편관': '인연의 별이 편관이라, 긴장하게 만드는 사람에게 끌립니다. 존중의 언어가 관계를 오래 지킵니다',
    '정관': '인연의 별이 정관이라, 태도를 바로잡아 주는 사람에게 마음이 갑니다',
    '기타': '인연의 별이 여러 형태로 섞여 있어, 편안함과 긴장 사이에서 끌림이 갈립니다'
  };
  var SPOUSE_AGE = {
    '신강': '먼저 이끄는 쪽이라 상대가 말할 틈을 주는 것이 핵심입니다',
    '신약': '상대의 기분을 먼저 살피느라 내 마음을 미루기 쉽습니다',
    '중화': '서로의 속도를 맞추는 데 능해, 그 균형 자체가 매력입니다'
  };

  /* ======================================================================
     5. 조각 표 — 자녀·부모
     ====================================================================== */
  var CHILD_CNT = {
    '0': ['자녀의 별이 얇아 일찍 독립하는 흐름입니다. 자주 만나기보다 진심을 담은 한 번의 대화가 오래 남습니다', '자녀의 별이 담백해 거리를 두고 지켜볼 때 마음이 잘 통합니다', '자녀의 별이 적어 아이보다 후배·제자를 키우는 인연이 그 복을 대신 채웁니다'],
    '1': ['자녀의 별이 하나라 한 사람에게 마음이 깊게 쏠립니다. 기대가 커지는 만큼 아이의 속도를 봐 주세요', '자녀의 별이 하나라 관계가 단순하고 오래갑니다'],
    '2': ['자녀의 별이 둘이라 서로의 자리를 존중하는 사이가 됩니다', '자녀의 별이 알맞게 있어 기다림과 표현이 균형을 이룹니다'],
    '3': ['자녀의 별이 셋 이상이라 인연이 깊고 자녀가 나를 통해 자라는 힘이 큽니다. 모두를 챙기려다 지치지 않게 나를 먼저 돌보세요', '자녀의 별이 여러 자리에 있어 손이 많이 가지만 그만큼 정이 깊습니다']
  };
  var PARENT_ZZI = {
    '子': '조용히 정보를 나누는 가풍', '丑': '느리지만 단단한 가풍', '寅': '먼저 나서는 기질의 가풍',
    '卯': '정이 많고 사람을 좋아하는 가풍', '辰': '큰 그림을 그리는 가풍', '巳': '관찰과 지혜의 가풍',
    '午': '밝고 표현이 분명한 가풍', '未': '챙기고 정리하는 가풍', '申': '재치와 손기술의 가풍',
    '酉': '정갈하고 기준이 분명한 가풍', '戌': '의리와 책임의 가풍', '亥': '넉넉하고 베푸는 가풍'
  };
  var PARENT_MONTH_GOD = {
    '비견': '월간이 비견이라 부모 세대와 기질이 닮았습니다. 고집이 부딪히면 말보다 행동으로 이해를 보여 주세요',
    '겁재': '월간이 겁재라 집안에 경쟁과 자극이 있었습니다. 그 힘이 지금의 승부욕으로 남았습니다',
    '식신': '월간이 식신이라 부모님이 내 재능을 키워 준 자리입니다. 표현을 아끼지 않으면 크게 기뻐하십니다',
    '상관': '월간이 상관이라 틀 밖으로 나가려는 마음이 집안에서 시작됐습니다. 다른 점을 인정하면 관계가 가벼워집니다',
    '편재': '월간이 편재라 집안의 가장의 영향이 큽니다. 그 기질을 물려받아 판을 키우는 힘이 있습니다',
    '정재': '월간이 정재라 생활을 알뜰히 꾸리는 결이 내게 남았습니다. 물질보다 정성으로 효를 표현하세요',
    '편관': '월간이 편관이라 집안의 엄격함이 나를 단단하게 했습니다. 지금은 그 무게를 이해할 나이가 되었습니다',
    '정관': '월간이 정관이라 부모님이 세워 준 규칙이 지금의 중심입니다. 감사는 한 번은 말로 남겨 두세요',
    '편인': '월간이 편인이라 부모님과 생각의 결이 다를 수 있습니다. 이해하려 애쓰기보다 존중하는 쪽이 편합니다',
    '정인': '월간이 정인이라 부모님의 보호와 배움이 큰 자리입니다. 그 배움을 돌려드리는 일이 가장 좋은 효입니다'
  };

  /* ======================================================================
     6. 오행·십성 조합 문장 (섹션 02·04 보강)
     ====================================================================== */
  var EL_PAIR = {
    '목': {
      '목': '목이 겹쳐 시작은 빠른데 마무리가 약합니다. 벌인 일을 접는 기준을 먼저 정해 두세요',
      '화': '목이 화를 살려 말과 결과물이 함께 나옵니다. 표현이 앞서 지출이 커지지 않게만 하세요',
      '토': '목이 토를 눌러 계획이 현실에 붙습니다. 다만 남의 자리를 자꾸 고치려 들면 관계가 상합니다',
      '금': '금이 목을 다듬어 기준이 날카로워집니다. 완벽을 기다리다 시작을 놓치지 마세요',
      '수': '수가 목을 키워 배운 것이 오래 남습니다. 생각만 하다 시작이 늦어지는 것만 조심하세요'
    },
    '화': {
      '목': '목이 화를 키워 사람을 끄는 힘이 큽니다. 시작한 일을 끝까지 끌고 가는 사람을 곁에 두세요',
      '화': '화가 겹쳐 열정이 넘치지만 쉽게 타 버립니다. 쉬는 시간을 일정에 먼저 넣으세요',
      '토': '화가 토를 살려 사람을 챙기는 일이 성과가 됩니다. 대신 나를 돌보는 시간이 뒤로 밀립니다',
      '금': '화가 금을 녹여 결단이 빠르지만 관계가 차갑게 읽힐 수 있습니다. 이유를 함께 설명하세요',
      '수': '수가 화를 누르며 열기를 식힙니다. 의욕이 가라앉는 날은 컨디션 탓으로 두고 무리하지 마세요'
    },
    '토': {
      '목': '목이 토를 파고들어 고집이 세집니다. 새 제안을 한 번 더 들어 보면 판이 넓어집니다',
      '화': '화가 토를 따뜻하게 해 사람을 편안하게 합니다. 다만 정에 끌려 일을 떠안지 마세요',
      '토': '토가 겹쳐 안정은 좋지만 변화가 더딥니다. 한 달에 한 번 낯선 시도를 넣으세요',
      '금': '금이 토에서 나와 실속이 분명해집니다. 정리와 결단이 빨라 남보다 먼저 도착합니다',
      '수': '수가 토를 적셔 유연해집니다. 흐름을 읽는 힘이 좋아 중간에서 값을 만드는 자리가 맞습니다'
    },
    '금': {
      '목': '목이 금을 다투어 판단은 빠른데 추진이 엇갈립니다. 결정 전에 한 번 더 확인하세요',
      '화': '화가 금을 녹여 기준이 흔들립니다. 원칙을 세 개만 정해 두면 흔들리지 않습니다',
      '토': '토가 금을 살려 기반이 단단해집니다. 부동산·설비처럼 남는 자산이 재산의 몸통이 됩니다',
      '금': '금이 겹쳐 정확하고 단호합니다. 그 칼날이 사람을 베지 않게 말투를 한 겹 부드럽게 하세요',
      '수': '수가 금을 씻어 말과 글이 맑아집니다. 기록으로 남기면 그대로 값이 됩니다'
    },
    '수': {
      '목': '목이 수를 빨아들여 생각이 실행으로 잘 넘어갑니다. 배운 것을 오늘 하나 실행하세요',
      '화': '화가 수를 말려 열과 냉이 번갈아 옵니다. 컨디션 기복을 일정에 미리 반영하세요',
      '토': '토가 수를 막아 답답해지기 쉽습니다. 물·여행·음악처럼 흐르는 것을 곁에 두세요',
      '금': '금이 수를 키워 분석과 통찰이 깊어집니다. 혼자만의 시간이 생산의 시간이 됩니다',
      '수': '수가 겹쳐 생각이 많고 마음이 깊습니다. 상상과 사실을 구분하는 메모가 약이 됩니다'
    }
  };
  var GOD_FIRST = {
    '비겁': '사람을 모으는 힘이 먼저 서고',
    '식상': '만들어 내는 힘이 먼저 서고',
    '재성': '값을 만드는 감각이 먼저 서고',
    '관성': '책임지는 힘이 먼저 서고',
    '인성': '배우고 정리하는 힘이 먼저 섭니다'
  };
  var GOD_SECOND = {
    '비겁': '그 위에 동료의 힘이 얹혀 혼자보다 여럿일 때 커집니다',
    '식상': '그 위에 표현의 힘이 얹혀 만든 것이 밖으로 나갑니다',
    '재성': '그 위에 돈의 감각이 얹혀 결과가 수입으로 바뀝니다',
    '관성': '그 위에 책임이 얹혀 자리가 만들어집니다',
    '인성': '그 위에 배움이 얹혀 깊이가 생깁니다'
  };
  var GOD_WEAK = {
    '비겁': '비겁이 얇아 혼자 결정하는 시간이 많고, 힘들 때 손을 내미는 연습이 필요합니다',
    '식상': '식상이 얇아 표현보다 실행이 앞섭니다. 만든 것을 보여 주는 자리를 일부러 만드세요',
    '재성': '재성이 얇아 돈이 먼저가 아니라 잘하는 것이 먼저 커져야 돈이 따라옵니다',
    '관성': '관성이 얇아 규칙보다 자율이 편합니다. 실력으로 평가받는 구조가 맞습니다',
    '인성': '인성이 얇아 배움을 혼자 익히는 데 시간이 걸립니다. 사람과 함께 배우면 훨씬 빠릅니다'
  };

  /* ======================================================================
     7. 생성기
     ====================================================================== */
  function ganGodOfDay(r) { return SC.GAN[r.pillars[2].gan]; }

  /* 말년 대운 문장 */
  function lateDecadeText(r, d, salt) {
    var g = dwGods(r, d), rel = relToDay(r, d.zhi);
    var lead = pick(r, 'lategan' + salt, LATE_GAN[g.ganGod] || LATE_GAN['비견']);
    var zhi = LATE_ZHI[d.zhi] || '';
    return {
      head: lead,
      body: dLabel_(r, d) + ' 대운은 천간 ' + jko(d.gan + '(' + d.ganKo + ')', d.ganKo, '이', '가') + ' ' + g.ganGod + ', 지지 ' + jko(d.zhi + '(' + d.zhiKo + ')', d.zhiKo, '이', '가') + ' ' + josa(g.zhiGod, '으로', '로') + ' 들어오는 시기로, ' +
        lead + ' — ' + zhi + '. ' + relSentence(r, d.zhi, '이 대운의 ' + d.zhi) + '.',
      rel: rel
    };
  }
  function dLabel_(r, d) { return d.ageFrom + '–' + (d.ageFrom + 9) + '세 ' + d.gan + d.zhi + '(' + d.ganKo + d.zhiKo + ')'; }

  /* 재산 관리 문장 */
  function wealthText(r, salt) {
    var pos = starAt(r, '재성');
    var pe = (r.tenGodCount['편재'] || 0), je = (r.tenGodCount['정재'] || 0);
    var kind = (pe >= 1 && je >= 1) ? 'both' : pe > je ? '편재' : je > pe ? '정재' : 'none';
    var posKey = pos.length ? pickPosKey(r, pos) : 'none';
    var main = pick(r, 'wpos' + salt, WEALTH_POS[posKey] || WEALTH_POS['none']);
    var kindText = kind === 'none' ? '' : pick(r, 'wkind' + salt, WEALTH_KIND[kind] || []);
    var multi = '';
    if (pos.length >= 3) multi = '재성이 ' + pos.length + '자리에 흩어져 있어 들어오는 길이 여럿입니다. 그만큼 새는 곳도 여럿이라 자동이체로 먼저 떼어 두는 장치가 필요합니다.';
    else if (pos.length === 2) multi = '재성이 두 자리에 걸쳐 있어 벌이와 관리의 역할을 나누면 훨씬 편해집니다.';
    return { main: main, kind: kindText, multi: multi, posKey: posKey, count: pos.length, pe: pe, je: je };
  }
  function pickPosKey(r, pos) {
    var order = { '일': 0, '월': 1, '시': 2, '년': 3 };
    var best = pos.slice().sort(function (a, b) { return order[a.pos] - order[b.pos]; })[0];
    return best ? best.pos : 'none';
  }

  /* 건강 문장 */
  function healthText(r, salt) {
    var mx = r.maxEl.key, mn = r.minEl.key;
    return {
      over: OVER_SIGN[mx] || '',
      weak: WEAK_SIGN[mn] || '',
      act: pick(r, 'keep' + salt, KEEP_ACT[mn] || [])
    };
  }

  /* 배우자 인연 시기: 인연의 별(재성/관성) 운이 오는 대운과 2027 세운 */
  function spouseTiming(r) {
    var isMale = r.input.gender === 'm';
    var star = isMale ? '재성' : '관성';
    var age = ageNow(r), near = null, past = null;
    r.daewoon.list.forEach(function (d) {
      var g = dwGods(r, d);
      if (g.ganGroup !== star && g.zhiGroup !== star) return;
      if (d.ageFrom + 9 < age) { if (!past) past = d; }
      else if (!near) near = d;
    });
    var rel = SC.branchRelation(SC.ZHI[r.pillars[2].zhi], '午'); /* 2026 */
    var rel27 = SC.branchRelation(SC.ZHI[r.pillars[2].zhi], '未');
    return { star: star, near: near, past: past, starCount: starCount(r, star), rel27: rel27, age: age };
  }

  /* 자녀 시기: 자녀의 별 대운 */
  function childTiming(r) {
    var star = r.input.gender === 'm' ? '관성' : '식상';
    var age = ageNow(r), near = null;
    r.daewoon.list.forEach(function (d) {
      if (near) return;
      var g = dwGods(r, d);
      if ((g.ganGroup === star || g.zhiGroup === star) && d.ageFrom + 9 >= age - 5) near = d;
    });
    return { star: star, near: near, count: starCount(r, star) };
  }

  /* 마무리 — 원국 사실을 근거로 한 한 줄 처방 (사람마다 다르게) */
  var CLOSE_TAIL = [
    '오늘 하나만 바꾸면 흐름은 충분히 달라집니다',
    '지금의 결을 아는 것만으로 절반은 된 셈입니다',
    '작은 선택 하나가 같은 기운을 다른 결과로 바꿉니다',
    '한 걸음만 옮기면 길이 보입니다',
    '이번 주에 하나만 해 보세요 — 그것으로 충분합니다',
    '서두를 필요는 없습니다 — 방향만 맞추면 됩니다',
    '이 한 가지만 지켜도 같은 해가 다르게 지나갑니다',
    '조급해하지 않아도 됩니다 — 지금의 리듬이 이미 답입니다',
    '무리하지 않는 선에서 꾸준히 하면 충분합니다',
    '한 번 해 보고 몸에 맞는 것만 남기세요'
  ];
  function close(r, salt) {
    var ne = needEl(r);
    var act = pick(r, 'close' + (salt || ''), KEEP_ACT[ne] || []);
    var tail = pick(r, 'tail' + (salt || ''), CLOSE_TAIL);
    var d = dwOf(r, ageNow(r));
    var where = d ? d.gan + d.zhi + ' 대운(' + dwSpan(r, d) + ')' : '첫 대운 전';
    return '가장 얇은 ' + josa(r.minEl.key, '이', '가') + ' ' + r.minEl.pct + '%이고 ' + josa(r.maxEl.key, '이', '가') + ' ' + r.maxEl.pct + '%로 넘치는 이 사주는 ' +
      ne + '(' + ELHAN[ne] + ') 기운을 곁에 두는 쪽이 맞습니다 — ' + act + ', ' + where + '에는 특히 그렇게 해 보세요 — ' + tail + '.';
  }

  /* 오행 조합 */
  function elPair(r) {
    var mx = r.maxEl.key, mn = r.minEl.key;
    var t = EL_PAIR[mx] && EL_PAIR[mx][mn];
    return t || '';
  }
  /* 십성 조합 */
  function godPair(r) {
    var e = r.godEntries;
    var a = e[0].group, b = e[1].group;
    var weakGroup = e[e.length - 1].group;
    return {
      first: a, second: b,
      text: (GOD_FIRST[a] || '') + ' ' + (GOD_SECOND[b] || '') + '.',
      weak: GOD_WEAK[weakGroup] || '',
      weakGroup: weakGroup
    };
  }

  /* 직업 후보 — 같은 용신이라도 월지·일주에 따라 다르게 */
  function jobCandidates(r) {
    var D = global.SajuDeep, C = global.SajuContent;
    var pools = [];
    var g = D && D.GAN[ganGodOfDay(r)];
    if (g && g.jobs) pools.push(g.jobs);
    if (C && C.JOB_BY_EL) pools.push(C.JOB_BY_EL[yongsinEl(r)] || []);
    var mzEl = EL[SC.EL_ZHI[r.pillars[1].zhi]];
    var mzJobs = { '목': ['교육·콘텐츠', '원예·농업'], '화': ['홍보·영업', '요식·서비스'], '토': ['유통·매장', '회계·총무'], '금': ['감사·품질', '디자인·편집'], '수': ['기획·데이터', '물류·중개'] }[mzEl] || [];
    pools.push(mzJobs);
    var seedN = seed(r, 'jobs');
    var out = [], guard = 0;
    while (out.length < 4 && guard < 30) {
      var pool = pools[guard % pools.length];
      if (pool && pool.length) {
        var cand = pool[(seedN + guard * 7) % pool.length];
        if (out.indexOf(cand) < 0) out.push(cand);
      }
      guard++;
    }
    return out;
  }

  /* ======================================================================
     8. 내보내기
     ====================================================================== */
  global.SajuDiff = {
    mod: mod, hash: hash, seed: seed, pick: pick, josa: josa, ira: ira, eun: eun, iGa: iGa, jko: jko,
    ELHAN: ELHAN, POS: POS, POS_KO: POS_KO, GROUP: GROUP,
    hourKnown: hourKnown, pillars: pillarList, gzAt: gzAt, starAt: starAt, starCount: starCount,
    starGods: starGods, relPairs: relPairs, relToDay: relToDay,
    relSentence: relSentence, dwList: dwList, dwOf: dwOf, dwSpan: dwSpan, dwLabel: dwLabel, dwGods: dwGods, yearOfAge: yearOfAge, ageNow: ageNow,
    yongsinEl: yongsinEl, needEl: needEl, close: close, elPair: elPair, godPair: godPair,
    jobCandidates: jobCandidates, wealthText: wealthText, healthText: healthText,
    lateDecadeText: lateDecadeText, spouseTiming: spouseTiming, childTiming: childTiming,
    LATE_GAN: LATE_GAN, LATE_ZHI: LATE_ZHI, REL_CLAUSE: REL_CLAUSE, WEALTH_POS: WEALTH_POS,
    JOY_ZHI: JOY_ZHI, JOY_GAN: JOY_GAN, MONTH_GOD_JOB: MONTH_GOD_JOB, STAR_JOB: STAR_JOB,
    STRENGTH_WORK: STRENGTH_WORK, MID_MONTH_GOD: MID_MONTH_GOD, MID_GAN_ACT: MID_GAN_ACT,
    MID_ZHI_ACT: MID_ZHI_ACT, MID_CAUTION: MID_CAUTION, SPOUSE_PATH: SPOUSE_PATH,
    SPOUSE_CNT: SPOUSE_CNT, SPOUSE_KIND: SPOUSE_KIND, SPOUSE_AGE: SPOUSE_AGE,
    CHILD_CNT: CHILD_CNT, PARENT_ZZI: PARENT_ZZI, PARENT_MONTH_GOD: PARENT_MONTH_GOD,
    OVER_SIGN: OVER_SIGN, WEAK_SIGN: WEAK_SIGN, KEEP_ACT: KEEP_ACT
  };
})(typeof window !== 'undefined' ? window : globalThis);
