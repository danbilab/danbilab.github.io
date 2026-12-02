/* ==========================================================================
   단비 사주·타로 — 6대 심층 운세 모듈
   ① 직업운 ② 중년운 ③ 노년운 ④ 배우자운 ⑤ 자녀운 ⑥ 부모운

   원칙
   - 원국의 실제 글자(년·월·일·시의 간지와 십성), 지지 사이의 합·충·형·해·파,
     대운의 시작 나이와 실제 연도, 용신·조후, 신살의 자리를 문장 안에 직접 적습니다.
   - 그래서 같은 생일이 아니면 같은 문장이 나오지 않습니다.
   - 어떤 기운도 겁을 주지 않습니다. 미리 알고 조심하면 좋아진다는 태도를 지킵니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var SC = global.SajuCore, C = global.SajuContent;
  var EL = SC.EL;
  var ELHAN = { '목': '木', '화': '火', '토': '土', '금': '金', '수': '水' };

  /* ---------- 작은 도구 ---------- */
  function DF() { return global.SajuDiff; }
  function mod5(n) { return ((n % 5) + 5) % 5; }
  function elIdx(el) { return EL.indexOf(el); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function josa(word, w, wo) { return DF().josa(word, w, wo); }
  function ira(word) { return DF().ira(word); }
  function eun(word) { return DF().eun(word); }
  function iGa(word) { return DF().iGa(word); }
  /* 머리글에 자리 이름을 이미 썼으므로 '월지가 丑 —' 같은 도입부를 떼어 낸다 */
  function body1(s) { return String(s || '').replace(/^[^—]{0,18}—\s*/, ''); }
  function hope(r, salt) { return DF().close(r, salt); }
  /* 표의 여러 문장을 한 문장으로 이어, 사람마다 다른 앞머리와 붙인다 */
  function one(t) { return String(t == null ? '' : t).replace(/\.\s+/g, ' — ').replace(/\.\s*$/, ''); }

  function dayGan(r) { return SC.GAN[r.pillars[2].gan]; }
  function dayGanKo(r) { return SC.GAN_KO[r.pillars[2].gan]; }
  function dayZhi(r) { return SC.ZHI[r.pillars[2].zhi]; }
  function zhiOf(r, i) {
    var p = r.pillars[i];
    return (p && p.zhi !== null && p.zhi !== undefined) ? SC.ZHI[p.zhi] : null;
  }
  function godOfGan(r, i) {
    var p = r.pillars[i];
    if (!p || p.gan === null || p.gan === undefined) return null;
    return SC.tenGod(r.pillars[2].gan, p.gan);
  }
  function gs(r) { return r.groupScore || {}; }
  function gsOf(r, g) { return Math.round((gs(r)[g] || 0) * 10) / 10; }

  function tgOfDw(r, d) { return SC.tenGod(r.pillars[2].gan, SC.GAN.indexOf(d.gan)); }
  function decades(r, lo, hi) {
    return r.daewoon.list.filter(function (d) { return d.ageFrom >= lo && d.ageFrom <= hi; });
  }
  function ageNow(r) { return DF().ageNow(r); }
  function dLabel(d) { return d.ageFrom + '–' + (d.ageFrom + 9) + '세 ' + d.gan + d.zhi + '(' + d.ganKo + d.zhiKo + ')'; }
  function span(r, d) { return DF().dwSpan(r, d); }

  /* ======================================================================
     0. 10일간 — 일의 결
     ====================================================================== */
  var GAN_CAREER = {
    '甲': {
      head: '큰 나무의 결',
      core: '방향을 먼저 세우고 사람을 그 방향으로 데려가는 일이 맞습니다. 목표가 분명할 때 힘이 나고, 흐릿한 일에는 의욕이 붙지 않습니다.',
      edge: '처음 판을 여는 자리, 기준을 세워야 하는 자리에서 가장 강합니다.',
      care: '혼자 다 짊어지려는 습성이 있어, 역할을 나누지 않으면 중반에 먼저 지칩니다.'
    },
    '乙': {
      head: '덩굴의 결',
      core: '정면으로 밀지 않고 사람과 사람 사이를 이어 목적지에 닿는 일이 맞습니다. 부탁과 조율이 곧 능력이 됩니다.',
      edge: '관계가 실적이 되는 자리(영업·상담·기획 조율)에서 빛납니다.',
      care: '부탁을 거절하지 못해 일이 쌓이는 것이 유일한 약점입니다. 마감을 먼저 말해 두세요.'
    },
    '丙': {
      head: '한낮의 해의 결',
      core: '일의 존재감을 드러내는 쪽이 맞습니다. 무대가 있고 사람이 보는 자리일수록 힘이 커집니다.',
      edge: '발표·영업·방송·강의처럼 시선을 받는 자리에서 압도적입니다.',
      care: '시작은 화려한데 마무리에서 힘이 빠질 수 있어, 끝내는 사람을 곁에 두면 좋습니다.'
    },
    '丁': {
      head: '촛불의 결',
      core: '한 우물을 깊게 파서 값어치를 만드는 일이 맞습니다. 넓게 벌리기보다 한곳을 오래 비추는 쪽이 남습니다.',
      edge: '전문성과 완성도가 단가가 되는 자리에서 대체 불가능해집니다.',
      care: '완벽을 기다리다 시작이 늦어지는 것이 늘 아쉬운 지점입니다. 80점이면 먼저 내놓으세요.'
    },
    '戊': {
      head: '큰 산의 결',
      core: '자리를 잡고 사람이 기대어 쉬게 하는 일이 맞습니다. 일이 흔들려도 중심을 지키는 힘이 있습니다.',
      edge: '기반을 다지는 자리(운영·부동산·행정·제조)에서 오래 갑니다.',
      care: '변화에 반응이 느려 기회를 놓칠 수 있으니, 한 달에 한 번 새 소식에 일부러 귀를 기울이세요.'
    },
    '己': {
      head: '기름진 밭의 결',
      core: '여러 갈래를 챙기며 실속을 만드는 일이 맞습니다. 크게 벌이기보다 빠짐없이 굴리는 힘이 좋습니다.',
      edge: '생활에 붙은 일(유통·회계·교육·돌봄)을 정확하게 처리하는 능력이 뛰어납니다.',
      care: '모두를 챙기다 정작 내 몫을 놓치기 쉬우니, 값을 부르는 연습이 필요합니다.'
    },
    '庚': {
      head: '강철의 결',
      core: '복잡한 것을 정리해 결론을 내는 일이 맞습니다. 어중간한 상태를 오래 두지 못하는 성격이 무기입니다.',
      edge: '승부처·위기 수습·조직 정비에서 남보다 강합니다.',
      care: '단호함이 차갑게 읽히면 사람이 떠나니, 이유를 함께 설명하면 오히려 신뢰가 커집니다.'
    },
    '辛': {
      head: '보석의 결',
      core: '디테일과 품질로 값을 올리는 일이 맞습니다. 싸게 많이보다 비싸게 제대로가 통하는 사람입니다.',
      edge: '완성도가 곧 브랜드가 되는 자리(디자인·정밀·편집·뷰티)에서 빛납니다.',
      care: '기준이 높아 스스로에게 너무 엄격해지기 쉬우니, 다듬을 것은 다듬되 내놓는 날을 정해 두세요.'
    },
    '壬': {
      head: '큰물의 결',
      core: '흐름을 읽고 사람과 자원을 연결하는 일이 맞습니다. 한자리에 갇히기보다 판이 넓은 자리에서 힘이 납니다.',
      edge: '기획·전략·유통·플랫폼처럼 오가는 자리에 있으면 성과가 붙습니다.',
      care: '판을 넓히는 데 강한 만큼 마무리가 얕아지기 쉬워, 끝내는 일 하나를 정해 두세요.'
    },
    '癸': {
      head: '이슬비의 결',
      core: '사람의 마음과 작은 틈을 읽어 가치를 만드는 일이 맞습니다. 눈에 안 보이는 것을 알아채는 감각이 있습니다.',
      edge: '글·상담·돌봄·기획처럼 섬세함이 값이 되는 일에서 강합니다.',
      care: '감정을 먼저 쓰다 지치기 쉬우니, 일과 마음의 경계를 정해 두면 오래 갑니다.'
    }
  };

  /* ======================================================================
     1. 조직 vs 1인 — 십성 비율로 고른다
     ====================================================================== */
  var EMPLOY = {
    'org': {
      tag: '조직형',
      text: '관성이 가장 두터워 조직 안에서 자리를 넓히는 쪽이 유리합니다. 직함과 권한, 책임이 붙는 자리에서 실력이 인정받고, 맡긴 일을 끝까지 해내는 신뢰가 가장 큰 자산이 됩니다.',
      tip: '오래 묶이면 답답해질 수 있으니, 사내 프로젝트 리더처럼 반쯤 독립된 자리를 노려 보세요. 조직 안의 작은 사업처럼 움직이면 두 마리가 함께 채워집니다.'
    },
    'own': {
      tag: '자기이름형',
      text: '식상이 가장 강해 내 이름으로 결과물을 내는 쪽이 맞습니다. 프리랜서·1인 사업·콘텐츠 제작에서 능력이 배로 나오고, 만든 것이 반복해서 팔리는 구조에 특히 강합니다.',
      tip: '혼자 다 하면 성장이 멈춥니다. 정산·세무·영업처럼 손이 가는 일 하나는 반드시 밖으로 맡기세요.'
    },
    'money': {
      tag: '사업형',
      text: '재성이 가장 강해 돈이 도는 자리에 서는 것이 맞습니다. 판매·유통·중개·투자처럼 물건과 사람이 오가는 구조에서 감각이 살아나고, 숫자로 판단할 때 실수가 적습니다.',
      tip: '들어오는 만큼 나가는 문도 큽니다. 통장을 나누고 고정지출을 자동이체로 먼저 떼어 두면 남는 것이 달라집니다.'
    },
    'peer': {
      tag: '동업형',
      text: '비겁이 가장 강해 사람과 함께 판을 키우는 쪽이 맞습니다. 동료·친구·동업자와 손발을 맞출 때 혼자일 때보다 두세 배로 움직입니다.',
      tip: '역할과 몫을 처음에 문서로 정해 두면 다툼 없이 오래갑니다. 돈거래만은 반드시 기록하세요.'
    },
    'learn': {
      tag: '전문직형',
      text: '인성이 가장 강해 배운 것을 값으로 바꾸는 자리가 맞습니다. 자격·연구·교육·컨설팅처럼 경력이 쌓일수록 단가가 올라가는 구조에서 오래 갑니다.',
      tip: '배움에 머물지 말고 결과물로 꺼내 놓는 날을 정해 두세요. 강의 한 번, 원고 한 편이 경력을 증명합니다.'
    },
    'balance': {
      tag: '하이브리드형',
      text: '다섯 기운이 고르게 섞여 있어 한 가지 틀에 묶기보다 두 가지를 겸하는 쪽이 맞습니다. 본업 하나에 부업 하나, 조직 안에서 자기 프로젝트 하나를 함께 두면 만족이 큽니다.',
      tip: '욕심이 여러 갈래로 번지면 어느 것도 깊어지지 않습니다. 지금은 두 개까지만 붙잡으세요.'
    }
  };

  function employ(r) {
    var g = gs(r);
    var list = [['org', g['관성'] || 0], ['own', g['식상'] || 0], ['money', g['재성'] || 0], ['peer', g['비겁'] || 0], ['learn', g['인성'] || 0]];
    list.sort(function (a, b) { return b[1] - a[1]; });
    var key = (list[0][1] < 2.2) ? 'balance' : list[0][0];
    var e = EMPLOY[key];
    return {
      key: key, tag: e.tag, text: e.text, tip: e.tip,
      note: '십성 비율 — 관성 ' + gsOf(r, '관성') + ' · 식상 ' + gsOf(r, '식상') + ' · 재성 ' + gsOf(r, '재성') + ' · 비겁 ' + gsOf(r, '비겁') + ' · 인성 ' + gsOf(r, '인성')
    };
  }

  /* ======================================================================
     2. 12지지 — 월주(사회의 자리)
     ====================================================================== */
  var MONTH_JOB = {
    '子': '월지가 子 — 밤과 정보의 자리입니다. 조용히 자료를 모아 판단하는 일, 남이 쉬는 시간에 견디는 일에서 강점이 나옵니다.',
    '丑': '월지가 丑 — 느리지만 새지 않는 자리입니다. 재고·자산·절차를 관리하는 일에서 신뢰를 얻습니다.',
    '寅': '월지가 寅 — 먼저 문을 여는 자리입니다. 새 시장·새 사업·초기 팀처럼 판이 아직 없는 곳에서 힘이 납니다.',
    '卯': '월지가 卯 — 사람을 잇는 자리입니다. 소개·제휴·교육처럼 관계가 곧 실적이 되는 일이 맞습니다.',
    '辰': '월지가 辰 — 판을 키우는 자리입니다. 작은 이익보다 규모를 만드는 일에서 이름이 남습니다.',
    '巳': '월지가 巳 — 관찰과 정보의 자리입니다. 남보다 먼저 알아채 정리하는 일(분석·기획·리서치)에서 강합니다.',
    '午': '월지가 午 — 드러나고 움직이는 자리입니다. 활동량이 많은 일, 사람을 향한 일에서 기운이 오릅니다.',
    '未': '월지가 未 — 챙기고 정산하는 자리입니다. 돌봄·유통·회계처럼 꼼꼼함이 값이 되는 일이 맞습니다.',
    '申': '월지가 申 — 손재주와 재치의 자리입니다. 기술·영업·기획처럼 여러 일을 동시에 다루는 자리에서 빛납니다.',
    '酉': '월지가 酉 — 정확함의 자리입니다. 품질·감사·편집처럼 틀리면 안 되는 일에서 인정받습니다.',
    '戌': '월지가 戌 — 신뢰의 자리입니다. 오래 거래하는 관계, 약속을 지키는 일에서 자산이 쌓입니다.',
    '亥': '월지가 亥 — 베풀고 나누는 자리입니다. 사람을 모으는 일, 후원·네트워크·서비스에서 복이 돌아옵니다.'
  };

  /* ======================================================================
     3. 대운 간의 십성 — 10년 해석
     ====================================================================== */
  var DECADE_TG = {
    '비견': { head: '내 이름을 거는 10년', career: '동료·동업·독립의 문이 열립니다.', life: '내 페이스가 강해지는 시기라 주변 속도에 휩쓸리지 마세요.', care: '돈거래와 보증만 한 번 더 확인하세요.' },
    '겁재': { head: '경쟁이 성장의 연료가 되는 10년', career: '경쟁자 덕에 실력이 빨리 늡니다.', life: '사람 사이 힘겨루기가 생기기 쉬운 시기입니다.', care: '사람 사이 돈 문제만 조심하면 됩니다.' },
    '식신': { head: '만든 것이 값이 되는 10년', career: '내 이름으로 만든 결과물이 수익이 됩니다.', life: '마음이 편해지고 먹고 즐기는 복이 따르는 시기입니다.', care: '편안해져 몸이 느슨해지기 쉬우니 운동을 하나 정해 두세요.' },
    '상관': { head: '틀을 깨고 이름을 알리는 10년', career: '기존 방식에 물음표를 던지는 일에서 두각을 나타냅니다.', life: '하고 싶은 말이 많아지는 시기입니다.', care: '말이 앞서 구설이 생기기 쉬우니 한 번 더 듣고 말하세요.' },
    '편재': { head: '돈의 판이 넓어지는 10년', career: '여러 갈래 수입, 큰 거래, 새 시장이 들어옵니다.', life: '사람과 자원이 넓게 오가는 시기입니다.', care: '들어오는 만큼 나가니 통장을 나눠 두세요.' },
    '정재': { head: '쌓는 10년', career: '꾸준한 성과가 자산이 됩니다.', life: '생활이 안정되고 살림이 정돈되는 시기입니다.', care: '안정에 머물러 도전을 미루지 않도록 새 시도 하나는 남겨 두세요.' },
    '편관': { head: '압박이 실력으로 바뀌는 10년', career: '어려운 자리를 맡으면 오히려 이름이 남습니다.', life: '책임이 무거워지는 대신 사람을 이끄는 힘이 붙습니다.', care: '긴장이 몸에 쌓이니 어깨와 수면을 챙기세요.' },
    '정관': { head: '자리가 정해지는 10년', career: '직함·자격·계약이 따라오는 시기입니다.', life: '규칙이 생기고 생활이 반듯해집니다.', care: '책임이 늘어 쉬는 시간이 줄 수 있으니 일정에 빈칸을 먼저 넣으세요.' },
    '편인': { head: '깊어지는 10년', career: '한 분야를 파고들어 전문가로 서는 시기입니다.', life: '혼자 있는 시간이 늘고 생각이 깊어집니다.', care: '혼자만의 세계에 오래 머물지 않도록 사람 만나는 날을 정해 두세요.' },
    '정인': { head: '배움이 자산이 되는 10년', career: '공부·자격·문서의 복이 큽니다.', life: '어른과 스승의 도움을 받기 좋은 시기입니다.', care: '준비만 하다 시작을 미루지 않도록 작은 결과물을 먼저 내놓으세요.' }
  };

  /* ======================================================================
     4. 12지지 — 중년의 결
     ====================================================================== */
  var MID_ZHI = {
    '子': '일지 子의 중년은 밤에 정리하고 낮에 실행하는 리듬이 맞습니다.',
    '丑': '일지 丑의 중년은 느리게 쌓아 단단해지는 시기입니다.',
    '寅': '일지 寅의 중년은 먼저 움직이는 시기입니다.',
    '卯': '일지 卯의 중년은 사람을 통해 길이 열리는 시기입니다.',
    '辰': '일지 辰의 중년은 판이 커지는 시기입니다.',
    '巳': '일지 巳의 중년은 안을 다지며 때를 보는 시기입니다.',
    '午': '일지 午의 중년은 활동이 넓어지는 시기입니다.',
    '未': '일지 未의 중년은 정리와 돌봄의 시기입니다.',
    '申': '일지 申의 중년은 기술과 재치가 값이 되는 시기입니다.',
    '酉': '일지 酉의 중년은 완성도를 높이는 시기입니다.',
    '戌': '일지 戌의 중년은 신뢰가 자산이 되는 시기입니다.',
    '亥': '일지 亥의 중년은 나누는 만큼 돌아오는 시기입니다.'
  };

  /* ======================================================================
     5. 12지지 — 말년의 리듬
     ====================================================================== */
  var HOUR_LATE = {
    '子': '말년에는 밤의 고요를 즐기는 쪽이 맞습니다. 늦은 시간의 독서·기록·취미가 삶의 낙이 됩니다.',
    '丑': '말년에는 느린 리듬이 복입니다. 같은 시간의 식사와 아침 산책이 몸을 지켜 줍니다.',
    '寅': '말년에도 움직이는 쪽이 건강합니다. 여행·산책·새 취미를 하나씩 늘리세요.',
    '卯': '말년에는 사람과 어울리는 작은 모임이 낙입니다. 꽃과 정원, 손님 맞는 일이 기운을 살립니다.',
    '辰': '말년에는 큰 그림을 그리는 취미가 좋습니다. 집과 땅, 가족의 판을 정리하는 일이 즐거움이 됩니다.',
    '巳': '말년에는 관찰과 기록이 낙입니다. 일기·사진·수집이 오래 가는 즐거움이 됩니다.',
    '午': '말년에도 활동량을 유지하는 것이 핵심입니다. 걷기·여행·사교 모임이 건강을 지킵니다.',
    '未': '말년에는 돌봄과 정원이 낙입니다. 텃밭·요리·아끼는 사람 챙기기가 큰 기쁨이 됩니다.',
    '申': '말년에는 손으로 만드는 취미가 좋습니다. 기술·공예·가르침이 즐거움과 수입을 함께 줍니다.',
    '酉': '말년에는 정갈한 생활이 복입니다. 정리·수집·감상처럼 취향을 다듬는 일이 낙입니다.',
    '戌': '말년에는 오래된 인연이 낙입니다. 약속을 지키며 만나는 몇 사람이 가장 큰 자산입니다.',
    '亥': '말년에는 베풀고 나누는 일이 복입니다. 봉사·후원·후배 돌봄이 마음을 채웁니다.'
  };

  /* ======================================================================
     6. 12지지 — 배우자궁(일지)
     ====================================================================== */
  var DAY_ZHI_SPOUSE = {
    '子': '배우자궁이 子 — 밤에 대화가 잘 통하는 사람, 조용히 곁을 지키는 사람과 인연이 깊습니다.',
    '丑': '배우자궁이 丑 — 느리지만 한 번 정하면 오래가는 사람이 맞습니다.',
    '寅': '배우자궁이 寅 — 나보다 한 걸음 먼저 움직이는 사람과 잘 맞습니다.',
    '卯': '배우자궁이 卯 — 부드럽고 배려가 깊은 사람과 인연이 깊습니다.',
    '辰': '배우자궁이 辰 — 큰 그림을 그리는 사람, 나를 자라게 하는 사람과 잘 맞습니다.',
    '巳': '배우자궁이 巳 — 관찰이 깊고 지적인 사람과 통합니다. 처음엔 거리를 두다가 깊어지는 인연입니다.',
    '午': '배우자궁이 午 — 밝고 표현이 분명한 사람과 잘 맞습니다.',
    '未': '배우자궁이 未 — 정이 많고 살림을 잘 챙기는 사람과 인연이 깊습니다.',
    '申': '배우자궁이 申 — 대화가 즐겁고 재치 있는 사람과 잘 맞습니다.',
    '酉': '배우자궁이 酉 — 취향이 분명하고 정갈한 사람과 통합니다.',
    '戌': '배우자궁이 戌 — 약속을 지키고 의리가 있는 사람과 인연이 깊습니다.',
    '亥': '배우자궁이 亥 — 넉넉하고 베푸는 사람과 잘 맞습니다.'
  };

  /* ======================================================================
     7. 12지지 — 자녀궁(시지)
     ====================================================================== */
  var HOUR_CHILD = {
    '子': '자녀궁이 子 — 늦게라도 깊이 통하는 자녀와 인연이 있습니다.',
    '丑': '자녀궁이 丑 — 표현이 느린 자녀일 수 있습니다. 기다려 주면 마음이 천천히 열립니다.',
    '寅': '자녀궁이 寅 — 자기 주장이 또렷한 자녀와 인연이 깊습니다.',
    '卯': '자녀궁이 卯 — 다정하고 사람을 좋아하는 자녀로 집안이 부드러워집니다.',
    '辰': '자녀궁이 辰 — 큰 꿈을 가진 자녀와 인연이 있습니다.',
    '巳': '자녀궁이 巳 — 관찰이 깊은 자녀입니다. 캐묻기보다 곁에 있어 주면 마음을 엽니다.',
    '午': '자녀궁이 午 — 활동적이고 밝은 자녀로 집안이 환해집니다.',
    '未': '자녀궁이 未 — 정이 많고 챙기는 자녀입니다. 내 마음도 말로 표현해 주세요.',
    '申': '자녀궁이 申 — 재치 있고 손재주 좋은 자녀와 인연이 깊습니다.',
    '酉': '자녀궁이 酉 — 기준이 뚜렷하고 야무진 자녀입니다.',
    '戌': '자녀궁이 戌 — 의리가 있고 책임감 있는 자녀입니다.',
    '亥': '자녀궁이 亥 — 넉넉하고 베푸는 자녀입니다.'
  };

  /* ======================================================================
     8. 12지지 — 조상·부모궁(년지)
     ====================================================================== */
  var YEAR_PARENT = {
    '子': '년주가 子 — 집안에 조용히 정보를 나누는 결이 흐릅니다.',
    '丑': '년주가 丑 — 느리지만 단단한 가풍입니다.',
    '寅': '년주가 寅 — 먼저 나서는 기질이 집안에 있습니다.',
    '卯': '년주가 卯 — 정이 많고 사람을 좋아하는 가풍입니다.',
    '辰': '년주가 辰 — 큰 그림을 그리는 가풍입니다.',
    '巳': '년주가 巳 — 관찰과 지혜의 가풍입니다.',
    '午': '년주가 午 — 밝고 표현이 분명한 가풍입니다.',
    '未': '년주가 未 — 챙기고 정리하는 가풍입니다.',
    '申': '년주가 申 — 재치와 기술의 가풍입니다.',
    '酉': '년주가 酉 — 정갈하고 기준이 분명한 가풍입니다.',
    '戌': '년주가 戌 — 의리와 책임의 가풍입니다.',
    '亥': '년주가 亥 — 넉넉하고 베푸는 가풍입니다.'
  };

  /* ======================================================================
     9. 십성 — 부모와의 기질적 인연(년간)
     ====================================================================== */
  var PARENT_GOD = {
    '비견': '부모님과 기질이 닮은 자리입니다. 고집이 부딪히면 말보다 행동으로 이해를 보여 주세요.',
    '겁재': '집안에서 경쟁과 자극이 있었을 수 있습니다. 그 힘이 지금의 승부욕으로 남았습니다.',
    '식신': '부모님이 내 재능을 키워 준 자리입니다. 표현을 아끼지 않으면 부모님이 크게 기뻐합니다.',
    '상관': '틀 밖으로 나가려는 마음이 집안에서 시작됐습니다. 다른 점을 인정하면 관계가 가벼워집니다.',
    '편재': '집안의 가장(혹은 아버지)의 영향이 큰 자리입니다.',
    '정재': '생활을 알뜰히 꾸리는 부모님의 결이 내게 남았습니다.',
    '편관': '집안의 엄격함이 나를 단단하게 했습니다.',
    '정관': '부모님이 세워 준 규칙이 지금의 중심입니다.',
    '편인': '부모님과 생각의 결이 다를 수 있습니다. 이해하려 애쓰기보다 존중하는 쪽이 편안합니다.',
    '정인': '부모님의 보호와 배움이 큰 자리입니다.'
  };

  /* ======================================================================
     10. 소통·거리감 — 십성 그룹
     ====================================================================== */
  var CHILD_TALK = {
    '식상': '말로 표현하고 함께 만드는 방식으로 소통하면 잘 통해요.',
    '인성': '가르치기보다 같이 배우는 자세가 필요합니다.',
    '관성': '규칙을 정하면 일관되게 지켜 주세요.',
    '재성': '물질로 표현하기보다 함께하는 시간이 더 크게 남습니다.',
    '비겁': '친구처럼 지내면 마음이 열립니다. 다만 선을 넘는 간섭은 피하세요.'
  };

  /* ======================================================================
     11. 강약 — 중년·노년의 태도
     ====================================================================== */
  var STRENGTH_MID = {
    '신강': '기운이 강한 사주라 중년에는 스스로 결정하는 힘이 큽니다. 다만 혼자 밀어붙이면 주변이 지치니, 사람을 쓰는 법을 익히면 판이 커집니다.',
    '신약': '기운이 섬세한 사주라 중년에는 주변을 살피는 힘이 강점입니다. 좋은 사람 곁에 서면 실력이 두 배가 되고, 혼자 버티는 시간이 길면 먼저 지칩니다.',
    '중화': '균형이 좋은 사주라 중년에는 판을 조율하는 자리에서 빛납니다. 벌이는 힘과 지키는 힘이 함께 있어 큰 흔들림 없이 갑니다.'
  };
  var SEASON_MID = {
    'spring': '봄에 태어나 새 일을 시작하는 쪽으로 중년이 흐릅니다.',
    'summer': '여름에 태어나 사람을 만나는 자리에서 성과가 납니다.',
    'autumn': '가을에 태어나 정리와 마무리에서 이득을 봅니다.',
    'winter': '겨울에 태어나 준비와 축적에서 힘이 납니다.'
  };

  /* ======================================================================
     계산 도우미
     ====================================================================== */
  function peakDecade(r) {
    var list = r.daewoon.list.filter(function (d) { return d.ageFrom >= 30 && d.ageFrom <= 48; });
    if (!list.length) list = r.daewoon.list.filter(function (d) { return d.ageFrom >= 30 && d.ageFrom <= 55; });
    if (!list.length) list = r.daewoon.list.filter(function (d) { return d.ageFrom + 9 >= 28; });
    if (!list.length) list = r.daewoon.list.slice(0, 3);
    var dz = dayZhi(r), best = null, bestScore = -99;
    list.forEach(function (d) {
      var rel = SC.branchRelation(dz, d.zhi);
      var g = DF().GROUP[tgOfDw(r, d)] || '비겁';
      var s = rel.score * 2 + (g === '관성' || g === '재성' ? 1.4 : g === '식상' ? 1.2 : g === '인성' ? 0.8 : 0.5);
      if (s > bestScore) { bestScore = s; best = d; }
    });
    return best;
  }
  function hapDecade(r, lo, hi) {
    var dz = dayZhi(r), found = null;
    r.daewoon.list.forEach(function (d) {
      if (found) return;
      if (d.ageFrom < lo || d.ageFrom > hi) return;
      var rel = SC.branchRelation(dz, d.zhi);
      if (rel.type === 'samhap' || rel.type === 'yukhap') found = d;
    });
    return found;
  }
  function roughDecade(r, lo, hi) {
    var dz = dayZhi(r), found = null;
    r.daewoon.list.forEach(function (d) {
      if (found) return;
      if (d.ageFrom < lo || d.ageFrom > hi) return;
      var rel = SC.branchRelation(dz, d.zhi);
      if (rel.type === 'chung' || rel.type === 'hyung' || rel.type === 'wonjin') found = d;
    });
    return found;
  }
  function hourKnown(r) { return DF().hourKnown(r); }
  function sal(r) {
    try { return (global.Insight && global.Insight.shinsal) ? global.Insight.shinsal(r) : { active: [] }; }
    catch (e) { return { active: [] }; }
  }
  function hasSal(s, key) {
    for (var i = 0; i < s.active.length; i++) if (s.active[i].key === key) return true;
    return false;
  }
  function salOf(s, key) {
    for (var i = 0; i < s.active.length; i++) if (s.active[i].key === key) return s.active[i];
    return null;
  }
  function dwGodText(r, d) {
    var god = tgOfDw(r, d);
    var t = DECADE_TG[god] || DECADE_TG['비견'];
    return { god: god, head: t.head, career: t.career, life: t.life, care: t.care };
  }
  /* 대운 문장 — 실제 간지·십성·연도·일지 관계를 모두 넣는다 */
  function dwLine(r, d, tone) {
    var D = DF();
    var g = D.dwGods(r, d);
    var rel = DF().relToDay(r, d.zhi);
    var t = DECADE_TG[g.ganGod] || DECADE_TG['비견'];
    var zhi = DECADE_TG[g.zhiGod] || t;
    var lead = tone === 'late' ? '' : '';
    return dLabel(d) + ' (' + span(r, d) + ') 대운은 천간 ' + D.jko(d.gan + '(' + d.ganKo + ')', d.ganKo, '이', '가') + ' ' + g.ganGod +
      ', 지지 ' + D.jko(d.zhi + '(' + d.zhiKo + ')', d.zhiKo, '이', '가') + ' ' + josa(g.zhiGod, '으로', '로') + ' 들어오는 10년입니다 — ' + lead + one(t.career) + ' ' + one(zhi.life) + ' ' +
      DF().relSentence(r, d.zhi, '이 대운의 ' + d.zhi + '와 일지 ' + dayZhi(r)) + '.';
  }

  /* ======================================================================
     ① 직업운
     ====================================================================== */
  function secCareer(r) {
    var D = DF();
    var ganHan = dayGan(r), gc = GAN_CAREER[ganHan];
    var emp = employ(r);
    var mz = zhiOf(r, 1), mzGod = r.pillars[1].zhiGod, mzKo = SC.ZHI_KO[r.pillars[1].zhi];
    var mzGz = SC.GAN[r.pillars[1].gan] + mz;
    var peak = peakDecade(r);
    var ys = null;
    try { ys = global.Insight ? global.Insight.yongsin(r) : null; } catch (e3) { ys = null; }
    var jobList = D.jobCandidates(r);
    var sJob = null;
    ['관성', '식상', '재성'].forEach(function (k) {
      var n = D.starCount(r, k);
      if (!sJob || n > sJob.n) sJob = { k: k, n: n, pos: D.starAt(r, k) };
    });
    var sJobText = sJob.n ? D.STAR_JOB[sJob.k][0] + sJob.pos.map(function (x) { return x.pos; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join('·') + D.STAR_JOB[sJob.k][1] + '. ' + D.STAR_JOB[sJob.k][2] : '';
    var work = D.pick(r, 'work', D.STRENGTH_WORK[r.strength.label] || D.STRENGTH_WORK['중화']);
    var empLine = '관성 ' + gsOf(r, '관성') + ' · 식상 ' + gsOf(r, '식상') + ' · 재성 ' + gsOf(r, '재성') + ' · 비겁 ' + gsOf(r, '비겁') + ' · 인성 ' + gsOf(r, '인성') +
      '로 갈리는 이 사주는 ' + one(emp.text);

    var body = '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">' + ganHan + ' ' + dayGanKo(r) + '일간 · ' + gc.head + ' —</b> ' + one(gc.core) + '. ' +
        '월주 ' + mzGz + '(' + SC.GAN_KO[r.pillars[1].gan] + mzKo + ')의 ' + mzGod + '이 이 결이 사회에서 쓰이는 자리를 정합니다.</p>' +
      '<p><b style="color:var(--gold-2)">사회의 자리 · 월지 ' + mzKo + '(' + mz + ')</b> ' + one(D.MONTH_GOD_JOB[mzGod]) + '. ' + body1(MONTH_JOB[mz]) + '</p>' +
      '<p><b style="color:var(--gold-2)">일주 ' + r.iljuKey + (r.ilju ? ' · ' + r.ilju.img : '') + '</b> ' + one((r.ilju ? r.ilju.work : '') + ' ' + gc.edge) + ' — ' + ganHan + '일간에 ' + mzKo + '월이 겹친 자리입니다.</p>' +
      '</div>' +
      '<div class="stat-grid mt14">' +
      '<div class="stat"><div class="k">일하는 방식</div><div class="v" style="font-size:14px">' + emp.tag + '</div></div>' +
      '<div class="stat"><div class="k">가장 강한 십성</div><div class="v" style="font-size:14px">' + r.topGroup + ' ' + gsOf(r, r.topGroup) + '</div></div>' +
      '<div class="stat"><div class="k">커리어 전성기</div><div class="v" style="font-size:14px">' + (peak ? peak.ageFrom + '–' + (peak.ageFrom + 9) + '세' : '준비 중') + '</div></div>' +
      '</div>' +
      '<p class="note">' + emp.note + '</p>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">' + emp.tag + ' 쪽으로 기우는 이유</b> ' + empLine + ' — ' + (sJobText ? '그중 ' + sJobText : emp.tip) + '</p>' +
      '<p><b style="color:var(--gold-2)">일할 때의 약점</b> ' + one(gc.care + ' ' + work) + ' — ' + r.strength.label + '(' + r.strength.score + ')' + (r.strength.label === '중화' ? '와' : '과') + ' ' + josa(r.maxEl.key, '이', '가') + ' ' + r.maxEl.pct + '%로 넘치는 ' + r.maxEl.key + ' 기운에서 옵니다.</p>' +
      (peak ? '<p><b style="color:var(--gold-2)">커리어 정점</b> ' + dwLine(r, peak) + '</p>' : '') +
      (ys ? '<p><b style="color:var(--gold-2)">일할 때 곁에 두면 힘이 되는 기운 · ' + ys.el + ' ' + (ELHAN[ys.el] || '') + '</b> ' + r.strength.label + ' 사주라 ' + ys.dir + ' 기운이 필요합니다. 사무실·작업대에 ' + ys.el + ' 계열 소품을 두거나, 그 기운이 있는 사람과 일을 같이하면 막힘이 풀립니다 — ' + josa(r.minEl.key, '이', '가') + ' ' + r.minEl.pct + '%로 가장 얇습니다.</p>' : '') +
      '</div>' +
      '<div class="kw mt8">' + jobList.map(function (j) { return '<span>' + j + '</span>'; }).join('') +
      '<span>' + emp.tag + '</span></div>' +
      '<p class="note mt14">💗 ' + hope(r, 'career') + '</p>';
    return { num: '09', title: '💼 직업운 — 적성과 커리어의 지도', tagline: '일간 10 × 월주 간지 × 십성 자리 × 대운', body: body };
  }

  /* ======================================================================
     ② 중년운
     ====================================================================== */
  function secMidlife(r) {
    var D = DF();
    var dz = dayZhi(r);
    var mid = decades(r, 30, 59);
    var first = mid[0] || null;
    var second = mid[1] || null;
    var hap = hapDecade(r, 30, 56);
    var rough = roughDecade(r, 30, 56);
    var age = ageNow(r);
    var nextTurn = null;
    r.daewoon.list.forEach(function (d) { if (!nextTurn && d.ageFrom > age) nextTurn = d; });
    var mzGod = r.pillars[1].zhiGod;
    var mz = zhiOf(r, 1);
    var roughRel = rough ? SC.branchRelation(dz, rough.zhi) : null;

    var body = '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">중년의 뼈대 · 일주 ' + r.iljuKey + (r.ilju ? ' — ' + r.ilju.img : '') + '</b> ' + one(r.ilju ? r.ilju.trait : '') + '. ' + (MID_ZHI[dz] || '') + ' ' + (D.MID_ZHI_ACT[dz] || '') + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.strength.label + '(' + r.strength.score + ') · ' + r.season.ko + ' ' + SC.ZHI_KO[r.pillars[1].zhi] + '월 태생</b> ' + one((STRENGTH_MID[r.strength.label] || '') + ' ' + (SEASON_MID[r.season.key] || '')) + ' — 겨울·여름 같은 계절 결이 대운과 만나는 지점이 이 사주의 전환점입니다.</p>' +
      '<p><b style="color:var(--gold-2)">중년의 무대 · 월지 ' + r.pillars[1].zhiKo + '(' + mz + ')</b> ' + one(D.MID_MONTH_GOD[mzGod] || '') + '. ' + body1(MONTH_JOB[mz]) + '</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">';
    if (first) body += '<p><b style="color:var(--gold-2)">' + dLabel(first) + ' · ' + (DECADE_TG[tgOfDw(r, first)] || {}).head + '</b> ' + dwLine(r, first) + '</p>';
    if (second) body += '<p><b style="color:var(--gold-2)">' + dLabel(second) + ' · ' + (DECADE_TG[tgOfDw(r, second)] || {}).head + '</b> ' + dwLine(r, second) + '</p>';
    if (!first) body += '<p class="note">이 사주는 30대에 첫 대운이 아직 들어오지 않아, 지금은 주변 환경의 영향을 크게 받습니다 — ' + josa(r.topGroup, '이', '가') + ' ' + gsOf(r, r.topGroup) + '로 강한 결이 곁의 사람을 고르는 기준이 됩니다.</p>';
    body += '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">전환점</b> ' +
      (nextTurn ? nextTurn.ageFrom + '세(' + DF().yearOfAge(r, nextTurn.ageFrom) + '년)에 ' + nextTurn.gan + nextTurn.zhi + '(' + nextTurn.ganKo + nextTurn.zhiKo + ') 대운으로 넘어가고, 그 1~2년은 사람·일·사는 곳이 한 번 정리되는 시기라 그 전에 기반을 정리해 두면 새 판에 가볍게 올라갑니다.'
        : '이 사주의 대운은 8개(80년)까지 계산되어 지금은 이미 계산된 구간 안에 있으니, 큰 전환보다 쌓는 시기로 보면 됩니다.') + '</p>' +
      '<p><b style="color:var(--gold-2)">기회가 열리는 때</b> ' +
      (hap ? dLabel(hap) + ' (' + span(r, hap) + ') 대운은 일지 ' + dz + '와 ' + SC.branchRelation(dz, hap.zhi).label + '으로 맞아, 이 10년에 새 판을 시작하면 같은 노력에 결과가 두 배로 붙습니다.'
        : '일지 ' + dz + '와 육합·삼합으로 맞는 대운이 중년 구간에 뚜렷하지 않아, 대신 ' + josa(r.topGroup, '이', '가') + ' ' + gsOf(r, r.topGroup) + '로 강한 이 사주는 준비해 둔 사람에게 문이 열립니다 — ' + r.season.ko + ' 태생의 ' + (r.johu ? r.johu.need : '토') + ' 기운을 40대에 일과 사람에 붙여 두세요.') + '</p>' +
      '<p><b style="color:var(--gold-2)">조심할 선택</b> ' +
      (rough ? dLabel(rough) + ' (' + span(r, rough) + ') 대운은 일지 ' + dz + '와 ' + roughRel.label + '이라 ' + D.MID_CAUTION[roughRel.type] + '.'
        : '일지 ' + dz + '와 부딪히는 대운이 중년 구간에 없어 큰 흔들림은 적습니다. 다만 ' + josa(r.maxEl.key, '이', '가') + ' ' + r.maxEl.pct + '%로 넘치는 기운이 과욕으로 나타나기 쉬우니, 잘 되는 흐름에 한 번 더 크게 걸지 마세요.') + '</p>' +
      '</div>' +
      '<p class="note mt14">💗 ' + hope(r, 'midlife') + '</p>';
    return { num: '10', title: '🌿 중년운 — 30~50대의 흐름', tagline: '일주 60 × 월지 십성 × 대운 간지 · 실제 연도', body: body };
  }

  /* ======================================================================
     ③ 노년운
     ====================================================================== */
  function secElder(r) {
    var D = DF();
    var known = hourKnown(r);
    var hz = zhiOf(r, 3);
    var hGod = godOfGan(r, 3);
    var late = decades(r, 60, 95);
    var d1 = late[0] || null;
    var d2 = late[1] || null;
    var dz = dayZhi(r);
    var w = D.wealthText(r, 'elder');
    var h = D.healthText(r, 'elder');
    var joy = known ? D.JOY_ZHI[hz] : D.JOY_ZHI[dz];
    var joyGan = known ? D.JOY_GAN[hGod] : D.JOY_GAN[godOfGan(r, 2) || '정인'];

    var body = '<div class="prose">';
    if (known) {
      body += '<p><b style="color:var(--gold-2)">말년의 자리 · 시주 ' + HOUR_KNOWN_LABEL(r) + ' · ' + hGod + '</b> 시주는 자녀와 말년을 함께 보는 자리입니다. ' +
        (hGod ? '시간이 ' + ira(hGod) + ' 말년에는 ' + GOD_LATE[hGod] : '시주가 조용히 자리해 말년에는 한결같은 리듬이 복이 됩니다.') +
        ' 시지 ' + hz + '는 ' + ANIMAL(hz) + '의 자리라 ' + (HOUR_LATE[hz] || '') + '</p>';
    } else {
      body += '<p><b style="color:var(--gold-2)">생시를 넣으면 더 정확해요</b> 태어난 시간을 입력하면 시주(자녀·말년의 자리)까지 함께 풀어 말년의 결을 더 또렷하게 볼 수 있습니다. 지금은 일지 ' + dz + '(일주 ' + r.iljuKey + ')와 용신·조후로 말년의 바탕을 읽었습니다.</p>';
    }
    body += '<p><b style="color:var(--gold-2)">말년의 안온함 · 일지 ' + r.pillars[2].zhiKo + '(' + dz + ') · ' + (r.johu ? r.johu.need : '용신') + ' 기운</b> ' +
      (r.johu ? '노년에는 ' + r.season.ko + '에 태어난 ' + dayGanKo(r) + ' 일간에게 필요한 ' + r.johu.need + ' ' + (ELHAN[r.johu.need] || '') + ' 기운을 곁에 두는 것이 가장 좋은 안온함입니다. ' + r.johu.fix : '') + '</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">';
    if (d1) {
      var t1 = D.lateDecadeText(r, d1, '1');
      body += '<p><b style="color:var(--gold-2)">' + dLabel(d1) + ' (' + span(r, d1) + ') · ' + t1.head + '</b> ' + t1.body + '</p>';
    } else {
      body += '<p class="note">이 사주의 대운 목록은 8개(80년)까지 계산됩니다. 그 이후는 대운보다 일지와 용신의 결을 따라갑니다.</p>';
    }
    if (d2) {
      var t2 = D.lateDecadeText(r, d2, '2');
      body += '<p><b style="color:var(--gold-2)">' + dLabel(d2) + ' (' + span(r, d2) + ') · ' + t2.head + '</b> ' + t2.body + '</p>';
    }
    body += '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">건강 지키기 · ' + r.maxEl.key + ' ' + r.maxEl.pct + '% · ' + r.minEl.key + ' ' + r.minEl.pct + '%</b> ' +
        h.over + ' — 반대로 ' + h.weak + ', ' + h.act + ' — 특히 ' + r.season.ko + ' ' + SC.ZHI_KO[r.pillars[1].zhi] + '월에 이 신호가 먼저 옵니다.</p>' +
      '<p><b style="color:var(--gold-2)">재산 지키기 · ' + (w.count ? '재성 ' + w.count + '자리' : '재성 없음') + '</b> ' + w.main + '. ' + w.kind + (w.multi ? '. ' + w.multi : '') + '</p>' +
      (known ? '<p><b style="color:var(--gold-2)">삶의 낙</b> ' + joy + ' — ' + joyGan + '.</p>' : '<p class="note">생시를 넣으면 말년의 취미와 낙까지 함께 볼 수 있습니다 — 지금은 ' + r.iljuKey + '일주 ' + r.dayGanHan + '일간의 결에서 ' + joy + '이 낙의 중심으로 나옵니다.</p>') +
      '</div>' +
      '<p class="note mt14">💗 ' + hope(r, 'elder') + '</p>';
    return { num: '11', title: '🌙 노년운 — 말년의 안온함', tagline: '시주 · 일지 · 말년 대운 · 재성 자리 · 용신·조후', body: body };
  }

  var ANIMALS = SC.ZHI_ANIMAL;
  function ANIMAL(zhi) { return ANIMALS[SC.ZHI.indexOf(zhi)]; }

  var GOD_LATE = {
    '비견': '내 방식대로 사는 힘이 남아 있는 자리입니다. 혼자서도 잘 지내지만, 곁의 사람에게 먼저 손을 내밀면 더 넉넉해집니다.',
    '겁재': '사람 사이 힘 조절이 남는 자리입니다. 경쟁보다 나눔으로 쓰면 오히려 든든한 사람이 됩니다.',
    '식신': '먹고 즐기고 만드는 복이 말년까지 이어지는 자리입니다. 취미 하나가 건강을 지킵니다.',
    '상관': '하고 싶은 말이 많은 자리입니다. 표현이 활기이며, 한 박자 고르면 사람들이 더 따릅니다.',
    '편재': '돈과 사람이 오가는 자리가 말년까지 남는 사주입니다. 다만 큰 지출은 기록으로 남기세요.',
    '정재': '생활이 알뜰하게 정돈되는 자리입니다. 장부와 정기 점검이 노년의 재산을 지켜 줍니다.',
    '편관': '책임과 권한이 남는 자리입니다. 후배를 이끄는 일에 그 힘을 쓰면 가장 빛납니다.',
    '정관': '자리와 질서가 남는 자리입니다. 규칙적인 생활이 곧 장수입니다.',
    '편인': '생각이 깊어지는 자리입니다. 취미와 공부가 말년의 좋은 벗이 됩니다.',
    '정인': '배움과 보호를 받는 자리입니다. 후배·자녀가 나를 편안하게 해 주고, 배움이 마음을 채웁니다.'
  };

  function HOUR_KNOWN_LABEL(r) {
    return SC.ZHI_KO[r.input.hour] + '시 ' + SC.GAN[r.pillars[3].gan] + SC.ZHI[r.pillars[3].zhi];
  }

  /* ======================================================================
     ④ 배우자운
     ====================================================================== */
  function secSpouse(r) {
    var D = DF();
    var dz = dayZhi(r);
    var ganHan = dayGan(r);
    var isMale = r.input.gender === 'm';
    var starGroup = isMale ? '재성' : '관성';
    var starCnt = D.starCount(r, starGroup);
    var starPos = D.starAt(r, starGroup);
    var starGods = D.starGods(r, starGroup);
    var s = sal(r);
    var timing = D.spouseTiming(r);
    var deepGan = (global.SajuDeep && global.SajuDeep.GAN[ganHan]) ? global.SajuDeep.GAN[ganHan] : null;
    var partner = deepGan ? deepGan.partner : '';
    var yinYang = (r.pillars[2].gan % 2 === 0) ? '양' : '음';
    var yinYangText = yinYang === '양'
      ? '일간 ' + ganHan + '이 양(陽)의 기운이라 상대는 부드럽고 섬세한 음(陰)의 결을 가진 사람이 편안하고'
      : '일간 ' + ganHan + '이 음(陰)의 기운이라 상대는 밝고 추진력 있는 양(陽)의 결을 가진 사람이 편안하며';
    var posKey = starPos.length ? (function () {
      var order = { '일': 0, '월': 1, '시': 2, '년': 3 };
      return starPos.slice().sort(function (a, b) { return order[a.pos] - order[b.pos]; })[0].pos;
    })() : 'none';
    var cntKey = starCnt >= 4 ? '4' : String(starCnt);
    var kindKey = (starGods.indexOf('편재') >= 0 || starGods.indexOf('편관') >= 0) && (starGods.indexOf('정재') >= 0 || starGods.indexOf('정관') >= 0) ? '기타'
      : starGods.indexOf('편재') >= 0 ? '편재' : starGods.indexOf('정재') >= 0 ? '정재'
        : starGods.indexOf('편관') >= 0 ? '편관' : '정관';
    var dayRel = D.relPairs(r).filter(function (p) { return p.a.i === 2 || p.b.i === 2; });
    var relLine = dayRel.length
      ? dayRel.map(function (p) {
        var other = p.a.i === 2 ? p.b : p.a;
        return '일지 ' + dz + '와 ' + other.ko + ' ' + other.zhi + '가 ' + p.rel.label + '이라 ' + p.rel.desc.replace(/\.$/, '') + ' — ' + other.ko + '의 자리에서 생기는 패턴이 배우자와의 사이에도 반복됩니다';
      }).join(' ')
      : '일지 ' + dz + '와 부딪히는 지지가 원국에 없어 큰 마찰 없이 담백하게 이어지는 구조입니다 — 다만 무심해지기 쉬우니 표현을 의식하세요';

    var salLine = [];
    if (hasSal(s, 'dohwa')) salLine.push('도화살이 ' + salOf(s, 'dohwa').posLabels.join('·') + '에 앉아 인연이 먼저 들어오는 사주입니다 — 사람의 시선을 끄는 힘이 ' + r.strength.label + '의 결로 다듬어져 가장 강한 무기가 됩니다');
    else salLine.push('도화가 ' + (hasSal(s, 'hongyeom') ? '홍염으로 대신' : '뚜렷하지 않아') + ' 첫눈보다 알수록 깊어지는 인연이고, ' + dz + ' 일지의 결이 관계의 온도를 정합니다');
    if (hasSal(s, 'hongyeom')) salLine.push('홍염살이 ' + salOf(s, 'hongyeom').posLabels.join('·') + '에 있어 조용한데 자꾸 눈에 밟히는 매력이 있습니다');
    if (hasSal(s, 'yeokma')) salLine.push('역마살이 ' + salOf(s, 'yeokma').posLabels.join('·') + '에 있어 인연이 먼 곳에서 오거나 함께 옮겨 다니며 판을 넓힙니다');
    if (hasSal(s, 'cheoneul')) salLine.push('천을귀인이 ' + salOf(s, 'cheoneul').posLabels.join('·') + '에 앉아 곁의 사람이 곧 귀인이 됩니다 — 큰일 앞에서 배우자·연인에게 먼저 기대 보세요');
    else salLine.push('귀인의 자리가 뚜렷하지 않아 ' + ganHan + '일간인 내가 먼저 마음을 열 때 인연이 깊어집니다');

    var whenLine;
    if (timing.near) {
      whenLine = dLabel(timing.near) + ' (' + span(r, timing.near) + ') 대운에 ' + timing.star + '이 들어와 인연의 문이 열립니다 — ' +
        DF().yearOfAge(r, timing.near.ageFrom) + '년부터 소개·만남의 자리를 늘리면 흐름이 붙습니다.';
    } else if (timing.past) {
      whenLine = dLabel(timing.past) + ' (' + span(r, timing.past) + ') 대운이 ' + timing.star + '의 자리였습니다 — 그때 만난 사람이 오래가는 인연이고, 지금 곁의 사람과 그 결을 다시 살리면 한 번 더 깊어집니다.';
    } else {
      whenLine = '뚜렷한 ' + timing.star + ' 대운이 중년 이후에 잡히지 않아 ' + dz + ' 일지의 결대로 오래 곁에 있던 사람에게 천천히 깊어지는 사주입니다 — 익숙한 동선을 조금 벗어나는 것만으로 새 문이 열립니다.';
    }
    var y27 = timing.rel27;
    var when27 = '2027 정미년의 未는 일지 ' + dz + '와 ' + y27.label + '이 되어 ' +
      (y27.type === 'yukhap' || y27.type === 'samhap' ? '관계가 자연스럽게 깊어지는 해이니 그해 상반기에 만남·고백·소개를 잡으면 흐름을 탑니다.'
        : y27.type === 'chung' ? '관계의 틀이 흔들리는 해이니 크게 결정하기보다 대화를 늘리는 쪽이 낫습니다.'
          : y27.type === 'plain' ? '무난하게 지나가니 쌓아 온 관계를 천천히 다지는 해로 쓰세요.'
            : '가까운 사이에서 서운함이 생기기 쉬운 해라 표현을 자주 하는 쪽이 좋습니다.');

    var body = '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">배우자궁 · 일지 ' + r.pillars[2].zhiKo + '(' + dz + ', ' + ANIMAL(dz) + ')</b> ' + body1(DAY_ZHI_SPOUSE[dz]) + ' 일주 ' + r.iljuKey + '의 ' + (r.ilju ? r.ilju.k : '') + ' 결이 여기에 겹칩니다.</p>' +
      '<p><b style="color:var(--gold-2)">일주 ' + r.iljuKey + ' · ' + (r.ilju ? r.ilju.k : '') + '</b> ' + one(r.ilju ? r.ilju.love : '') + '. ' + (r.johu ? '조후로는 ' + r.johu.need + ' 기운을 가진 사람이 곁에 있으면 마음이 편안합니다.' : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">잘 맞는 배우자상</b> ' + (partner ? partner + '입니다 — ' : '') + yinYangText + ', ' + (r.input.gender === 'm' ? '재성' : '관성') + '이 ' + starCnt + '자리로 놓인 만큼 그 자리에서 만난 사람이 오래갑니다.</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">' + (isMale ? '남성 사주 · 재성(아내·인연의 별) ' : '여성 사주 · 관성(남편·인연의 별) ') + starCnt + ' · ' + (starPos.length ? starPos.map(function (x) { return x.pos + (x.where === '간' ? ' 천간' : ' 지지'); }).join(' · ') : '원국에 없음') + '</b> ' + D.SPOUSE_CNT[cntKey] + '. ' + (starCnt ? D.SPOUSE_KIND[kindKey] : '인연의 별이 없어 관계의 모양을 내가 정하는 사주입니다 — 기준을 먼저 세워 두면 흔들리지 않습니다') + '</p>' +
      '<p><b style="color:var(--gold-2)">만나는 경로</b> ' + D.pick(r, 'spath', D.SPOUSE_PATH[posKey]) + '</p>' +
      '<p><b style="color:var(--gold-2)">매력의 기운</b> ' + salLine.join('. ') + '.</p>' +
      '<p><b style="color:var(--gold-2)">인연이 붙는 때</b> ' + whenLine + '</p>' +
      '<p><b style="color:var(--gold-2)">2027년의 인연 흐름</b> ' + when27 + '</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">관계 패턴</b> ' + relLine + '.</p>' +
      '<p><b style="color:var(--gold-2)">관계를 오래 유지하는 팁</b> ' + one(D.SPOUSE_AGE[r.strength.label] + '. ' + SPOUSE_TIP(r)) + '.</p>' +
      '</div>' +
      '<p class="note mt14">💗 ' + hope(r, 'spouse') + '</p>';
    return { num: '12', title: '💍 배우자운 — 인연과 관계의 결', tagline: '일주 60 × 인연의 별 자리 × 합충 × 대운', body: body };
  }

  function topGroupOf(r) { return r.topGroup; }
  function SPOUSE_TIP(r) {
    var D = DF();
    var g = gs(r);
    var dz = dayZhi(r);
    var rel = D.relPairs(r).filter(function (p) { return p.a.i === 2 || p.b.i === 2; });
    var base = (g['식상'] || 0) >= 2.5
      ? '표현이 많은 편이라 말로 사랑을 전하는 쪽이 잘 맞습니다.'
      : (g['인성'] || 0) >= 2.5
        ? '생각이 많은 편이라 혼자 결론내리지 말고 물어보는 습관이 필요합니다.'
        : '말보다 행동으로 챙기는 편이니, 가끔은 한마디로 표현해 주세요.';
    var tail = rel.length
      ? '특히 ' + rel[0].a.short + '주와 일지의 ' + josa(rel[0].rel.label.replace(/\(.*?\)/, ''), '이', '가') + ' 관계의 급소라, 그 자리에서 올라오는 말을 한 번만 삼키면 훨씬 편안해집니다.'
      : '원국에 관계를 흔드는 충·형이 없으니, 안정된 리듬을 일부러 깨지 않는 것이 오래 가는 비결입니다.';
    return base + ' ' + tail.replace(/\.\s*$/, '') + ' — ' + dayZhi(r) + ' 일지에 ' + (g[topGroupOf(r)] || 0) + '로 얹힌 ' + topGroupOf(r) + '의 결이 그 습관의 온도를 정합니다.';
  }

  /* ======================================================================
     ⑤ 자녀운
     ====================================================================== */
  function secChild(r) {
    var D = DF();
    var known = hourKnown(r);
    var hz = zhiOf(r, 3);
    var isMale = r.input.gender === 'm';
    var starGroup = isMale ? '관성' : '식상';
    var cnt = D.starCount(r, starGroup);
    var pos = D.starAt(r, starGroup);
    var s = sal(r);
    var dz = dayZhi(r);
    var timing = D.childTiming(r);
    var cntKey = cnt >= 3 ? '3' : String(cnt);
    var relInfo = null, relText = '', elRel = null;
    if (known) {
      relInfo = SC.branchRelation(dz, hz);
      relText = '일지 ' + dz + '와 시지 ' + hz + '가 ' + relInfo.label + '입니다 — ' + (CHILD_DISTANCE[relInfo.type] || '');
      elRel = SC.elRelation(r.dayEl, EL[SC.EL_ZHI[r.pillars[3].zhi]]);
    }
    var talk = one(CHILD_TALK[r.topGroup] || '') + ' — ' + r.topGroup + '이 ' + gsOf(r, r.topGroup) + '로 가장 두터운 이 사주(' + (pos.length ? '자녀의 별이 ' + pos.map(function (x) { return x.ko; }).join('·') + '에 있음' : '자녀의 별이 원국에 얇음') + ')는 ' +
      (r.topGroup === '관성' ? '규칙과 역할을 정해 두면 아이가 안심합니다.'
        : r.topGroup === '식상' ? '같이 만들어 보는 시간이 가장 큰 가르침이 됩니다.'
          : r.topGroup === '인성' ? '설명보다 함께 읽고 함께 배우는 쪽이 잘 통해요.'
            : r.topGroup === '재성' ? '함께 쓰고 함께 계산하는 경험이 아이를 키웁니다.'
              : '친구처럼 지내되 선을 분명히 하면 신뢰가 쌓입니다.');

    var body = '<div class="prose">';
    if (known) {
      body += '<p><b style="color:var(--gold-2)">자녀궁 · 시주 ' + HOUR_KNOWN_LABEL(r) + '</b> ' + body1(HOUR_CHILD[hz]) +
        (godOfGan(r, 3) ? ' 시간이 ' + ira(godOfGan(r, 3)) + ' ' + GOD_CHILD[godOfGan(r, 3)] : '') + '</p>';
    } else {
      body += '<p><b style="color:var(--gold-2)">생시를 넣으면 더 정확해요</b> 태어난 시간을 입력하면 시주(자녀궁)까지 함께 풀어 자녀와의 인연과 소통 방식을 더 또렷하게 볼 수 있습니다 — 지금은 ' + r.strength.label + ' 사주의 ' + starGroup + ' ' + cnt + '자리와 일지 ' + dz + '로 읽었습니다.</p>';
    }
    body += '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">' + (isMale ? '남성 사주 · 관성(자녀의 별) ' : '여성 사주 · 식상(자녀의 별) ') + cnt + '</b> ' + D.pick(r, 'childcnt', D.CHILD_CNT[cntKey]) +
        (pos.length ? ' 실제로는 ' + pos.map(function (x) { return x.pos + (x.where === '간' ? ' 천간 ' : ' 지지 ') + x.god; }).join(', ') + '으로 놓여 있습니다.' : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">소통 방식</b> ' + talk + '</p>' +
      (known ? '<p><b style="color:var(--gold-2)">서로 복이 되는 거리감</b> ' + relText + '</p>' : '') +
      (known ? '<p><b style="color:var(--gold-2)">오행의 흐름</b> 자녀궁 시지 ' + hz + '의 ' + EL[SC.EL_ZHI[r.pillars[3].zhi]] + ' 기운이 나의 ' + r.dayEl + ' 기운과 만나 ' + elRel.label + '을 이루며, ' + (CHILD_EL_TXT[elRel.type] || '') + '</p>' : '') +
      '<p><b style="color:var(--gold-2)">자녀 이야기가 커지는 때</b> ' +
      (timing.near ? dLabel(timing.near) + ' (' + span(r, timing.near) + ') 대운에 ' + timing.star + '이 들어와, 이 10년에 자녀·후배 문제가 삶의 중심으로 올라옵니다 — ' + DF().yearOfAge(r, timing.near.ageFrom) + '년 무렵부터입니다.'
        : '자녀의 별 대운이 중년 이후에 뚜렷하지 않아, 대신 ' + josa(r.topGroup, '이', '가') + ' ' + gsOf(r, r.topGroup) + '로 강한 이 사주가 먼저 다가가는 쪽이 관계를 키웁니다.') + '</p>' +
      '<p><b style="color:var(--gold-2)">자녀로 이어지는 복</b> ' +
      (hasSal(s, 'cheoneul') ? '천을귀인이 ' + salOf(s, 'cheoneul').posLabels.join('·') + '에 있어 자녀·후배가 나를 돕는 복이 있습니다. ' : '') +
      (hasSal(s, 'geumyeo') ? '금여록이 ' + salOf(s, 'geumyeo').posLabels.join('·') + '에 있어 자녀와 후배 덕이 따릅니다.' : '자녀 복은 기다리는 것보다 먼저 다가가는 쪽에서 커집니다 — ' + dz + ' 일지의 결이 그 방식을 알려 줍니다.') + '</p>' +
      '</div>' +
      '<p class="note mt14">자녀운은 아이를 갖는 시기나 수를 정해 주는 것이 아니라, 인연의 결을 미리 알아 부딪힘을 줄이는 지도입니다 — 이 사주에서는 ' + (known ? '시지 ' + hz : '일지 ' + dz) + '의 결이 기준입니다.</p>' +
      '<p class="note">💗 ' + hope(r, 'child') + '</p>';
    return { num: '13', title: '🌱 자녀운 — 자녀와의 인연', tagline: '시주 · 자녀의 별 자리 × 합충 × 대운', body: body };
  }

  var GOD_CHILD = {
    '비견': '자녀가 나와 닮은 고집을 가질 수 있어요. 부딪힐 때는 말보다 함께하는 시간이 답입니다.',
    '겁재': '자녀와 경쟁하는 구도가 되기 쉬워요. 이기는 대화보다 이해하는 대화를 택하세요.',
    '식신': '자녀가 편안하고 먹고 즐기는 복이 따르는 자리입니다.',
    '상관': '자녀가 말과 재주가 밝은 자리입니다. 비판보다 칭찬을 먼저 하면 재능이 크게 자랍니다.',
    '편재': '자녀에게 넉넉하게 쓰는 자리입니다. 물질보다 시간을 주는 쪽이 오래 남습니다.',
    '정재': '자녀의 살림과 생활을 챙기는 자리입니다. 스스로 하게 두면 더 빨리 자랍니다.',
    '편관': '자녀가 기개가 강한 자리입니다. 엄격함 뒤에 사랑을 꼭 말로 붙여 주세요.',
    '정관': '자녀가 반듯하게 자라는 자리입니다.',
    '편인': '자녀의 생각이 남다른 자리입니다. 이해하지 못해도 존중해 주면 재능이 됩니다.',
    '정인': '자녀가 배움과 보호의 복을 타고난 자리입니다.'
  };

  var CHILD_EL_TXT = {
    'same': '같은 기운이라 성격이 닮아 편하지만, 서로 물러서지 않으면 답답해질 수 있습니다.',
    'saeng': '서로를 살려 주는 흐름이라 함께할수록 기운이 붙습니다.',
    'geuk': '서로의 방식이 달라 부딪힐 수 있지만, 한 걸음 물러서면 오히려 서로를 크게 자라게 합니다.',
    'plain': '서로 간섭하지 않는 담백한 흐름이라 편안한 거리를 지키면 좋습니다.'
  };

  var CHILD_DISTANCE = {
    'samhap': '서로의 부족함을 채워 주는 사이입니다. 함께할수록 복이 커지니 자주 만나세요.',
    'yukhap': '말하지 않아도 마음이 통하는 사이입니다. 곁에 있어 주는 것만으로 위로가 됩니다.',
    'same': '성격이 닮아 편하지만, 서로 물러서지 않으면 답답해질 수 있습니다.',
    'chung': '생활 리듬과 생각이 정반대인 부분이 있습니다. 가까이 살기보다 적당한 거리를 두는 쪽이 오히려 정이 깊어집니다.',
    'hyung': '서로의 약점을 건드리기 쉬운 사이입니다. 말투 하나를 부드럽게 바꾸면 크게 달라집니다.',
    'wonjin': '애증이 오가는 사이입니다. 서운함을 쌓지 말고 그때그때 말하세요.',
    'hae': '작은 오해가 생기기 쉽습니다. 확인과 설명을 자주 하는 쪽이 좋습니다.',
    'pa': '작은 균열이 쌓이기 쉽습니다. 사소한 서운함을 그때그때 풀면 충분합니다.',
    'plain': '서로 간섭하지 않는 담백한 사이입니다. 표현을 조금 더하면 더 가까워집니다.'
  };

  /* ======================================================================
     ⑥ 부모운
     ====================================================================== */
  function secParent(r) {
    var D = DF();
    var yz = zhiOf(r, 0);
    var yGod = godOfGan(r, 0);
    var mz = zhiOf(r, 1);
    var mGanGod = godOfGan(r, 1);
    var inCnt = D.starCount(r, '인성'), biCnt = D.starCount(r, '비겁');
    var inPos = D.starAt(r, '인성');
    var dz = dayZhi(r);
    var yearRel = SC.branchRelation(dz, yz);
    var monthRel = SC.branchRelation(dz, mz);
    var dg = global.SajuDeep && global.SajuDeep.GAN[dayGan(r)];
    var dm = C.DAY_MASTER[dayGan(r)];
    var yGz = SC.GAN[r.pillars[0].gan] + yz;
    var mGz = SC.GAN[r.pillars[1].gan] + mz;

    var body = '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">조상·부모궁 · 년주 ' + yGz + '(' + SC.GAN_KO[r.pillars[0].gan] + SC.ZHI_KO[r.pillars[0].zhi] + ') · ' + (yGod || '') + '</b> ' +
        body1(YEAR_PARENT[yz]) + ' — 년간 ' + D.jko(SC.GAN[r.pillars[0].gan] + '(' + SC.GAN_KO[r.pillars[0].gan] + ')', SC.GAN_KO[r.pillars[0].gan], '이', '가') + ' ' + josa(yGod || '', '으로', '로') + ' 서 있어 ' + one(PARENT_GOD[yGod] || '') + '. 년지 ' + yz + '와 일지 ' + dz + '는 ' + yearRel.label + '입니다.</p>' +
      '<p><b style="color:var(--gold-2)">월주 ' + mGz + ' · ' + (mGanGod || '') + '</b> 월주는 부모와 청년을 함께 보는 자리입니다 — ' + one(D.PARENT_MONTH_GOD[mGanGod] || '') + '. 월지 ' + mz + '와 일지 ' + dz + '는 ' + monthRel.label + '이라 ' + (monthRel.type === 'samhap' || monthRel.type === 'yukhap' ? '부모의 삶의 방식이 내게 자연스럽게 이어집니다.' : monthRel.type === 'chung' ? '부모가 원한 길과 내가 간 길이 다를 수 있으니 그 다름을 설명해 드리면 오해가 풀립니다.' : (monthRel.type === 'plain' || monthRel.type === 'same') ? '서로의 방식을 크게 간섭하지 않는 사이입니다.' : '가까운 자리에서 서운함이 쌓이기 쉬우니 말투를 한 번 더 곱씹으면 좋습니다.') + '</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">부모님과의 기질적 인연 · 인성 ' + inCnt + ' · 비겁 ' + biCnt + '</b> ' + one(PARENT_COUNT_TEXT(inCnt, biCnt)) + '. 년주 ' + yGz + '의 결이 그 숫자에 그대로 드러납니다.' +
        (inPos.length ? ' 인성은 ' + inPos.map(function (x) { return x.ko; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join('·') + '에 있어 그 자리의 시기에 부모·스승의 도움이 컸습니다.' : ' 인성이 원국에 없어 도움을 기다리기보다 스스로 여는 쪽으로 자란 사주입니다.') + '</p>' +
      '<p><b style="color:var(--gold-2)">물려받은 기운</b> ' + dayGanKo(r) + '(' + dayGan(r) + ') 일간의 바탕 — ' + one(dm ? dm.nature : '') + ' — ' + r.iljuKey + '일주에 ' + mz + '월이 겹친 이 사주에서 그 기질이 가장 또렷합니다.' +
        ' 이 기질은 부모님이 직접 가르친 것이 아니라 함께 살아온 시간에 스며든 것이고, 물려받은 재능 ' +
        (dg ? '‘' + dg.talent + '’' : '') + '을 인정하고 키우는 것이 곧 효입니다.' +
        (r.johu ? ' 조후로 보면 ' + r.season.ko + ' 태생에 ' + r.johu.need + ' 기운이 필요한 사주라, 부모님이 채워 준 ' + r.johu.need + '의 온기가 지금도 바탕입니다.' : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">성인이 된 후의 관계 지혜</b> ' + one(PARENT_WISDOM(r, yearRel)) + ' (일지 ' + dz + ' · 년지 ' + yz + ' ' + yearRel.label + ')</p>' +
      '</div>' +
      '<p class="note mt14">💗 ' + hope(r, 'parent') + '</p>';
    return { num: '14', title: '🏡 부모운 — 물려받은 기운', tagline: '년주·월주 간지 × 인성 자리 × 합충', body: body };
  }

  function PARENT_COUNT_TEXT(inCnt, biCnt) {
    var a;
    if (inCnt >= 3) a = '인성이 두터워 부모님의 보호와 배움이 크게 자리한 사주입니다. 배운 것을 돌려드리는 일이 가장 좋은 효입니다.';
    else if (inCnt >= 2) a = '인성이 알맞아 부모님과 배움으로 이어지는 사이입니다. 가르침을 기억하고 한 번씩 말로 감사를 남기세요.';
    else if (inCnt >= 1) a = '인성이 담백해 부모님께 기대기보다 스스로 서는 쪽으로 자랐습니다. 그 독립심이 부모님을 안심시킵니다.';
    else a = '인성이 얇아 일찍부터 스스로 결정해 온 사주입니다. 부모님께는 결과보다 과정을 이야기해 드리면 마음이 놓이십니다.';
    var b;
    if (biCnt >= 3) b = ' 비겁이 ' + biCnt + '로 강해 형제·친척과의 인연이 두텁고, 집안일에 자주 불려 다니는 자리입니다. 적당한 선을 정해 두면 오래 편안합니다.';
    else if (biCnt >= 1.5) b = ' 비겁이 ' + biCnt + '로 형제·친척과 무난하게 지내는 편입니다.';
    else b = ' 비겁이 ' + biCnt + '로 많지 않아도 깊게 지내는 편입니다. 한 번 만나면 통하는 사이입니다.';
    return a + b;
  }

  function PARENT_WISDOM(r, rel) {
    var st = r.strength ? r.strength.label : '중화';
    var base = st === '신강'
      ? '내 기준이 뚜렷해 부모님의 조언이 잔소리로 들리기 쉽습니다. 반박하기 전에 한 번 더 듣고, 동의하지 않아도 “그렇게 생각하셨구나”라고 말해 주면 관계가 크게 부드러워집니다.'
      : st === '신약'
        ? '부모님의 기대에 맞추느라 내 마음을 미루기 쉽습니다. 지금 내 생활과 원하는 것을 차분히 이야기해 드리면 오히려 안심하십니다.'
        : '서로의 속도를 맞추는 데 능한 사주입니다. 한 달에 한 번 정해진 시간에 안부를 드리는 규칙이 관계를 오래 지켜 줍니다.';
    var relText = {
      samhap: ' 년지와 일지가 삼합이라 집안의 기운이 나를 밀어 줍니다. 큰 결정 앞에서 부모님과 상의하면 힘이 됩니다.',
      yukhap: ' 년지와 일지가 육합이라 말하지 않아도 통하는 사이입니다. 함께하는 시간이 곧 효입니다.',
      chung: ' 년지와 일지가 상충이라 생각과 생활 방식이 크게 다를 수 있습니다. 가까이 지내기보다 적당한 거리와 규칙적인 안부가 관계를 지킵니다.',
      hyung: ' 년지와 일지가 형이라 서로의 약점을 건드리기 쉽습니다. 말투를 한 단계만 부드럽게 바꾸면 달라집니다.',
      wonjin: ' 년지와 일지가 원진이라 애증이 오가는 사이입니다. 서운함을 쌓지 말고 그때그때 표현하세요.',
      hae: ' 년지와 일지가 해라 작은 오해가 생기기 쉽습니다. 확인하는 전화 한 통이면 충분합니다.',
      pa: ' 년지와 일지가 파라 사소한 서운함이 쌓이기 쉽습니다. 먼저 손을 내미는 쪽이 이깁니다.',
      same: ' 년지와 일지가 같은 기운이라 닮아서 편하지만, 서로 물러서지 않으면 답답해질 수 있습니다.',
      plain: ' 년지와 일지가 무난해 특별한 부딪힘 없이 지내는 사이입니다 — 표현을 조금만 더하면 더 가까워집니다.'
    }[rel.type] || '';
    return base + relText;
  }

  /* ======================================================================
     복사용 요약
     ====================================================================== */
  function summaries(r) {
    var D = DF();
    var ganHan = dayGan(r);
    var emp = employ(r);
    var peak = peakDecade(r);
    var mid = decades(r, 35, 55);
    var dz = dayZhi(r);
    var isMale = r.input.gender === 'm';
    var known = hourKnown(r);
    var hz = zhiOf(r, 3);
    var timing = D.spouseTiming(r);
    var deepGan = (global.SajuDeep && global.SajuDeep.GAN[ganHan]) ? global.SajuDeep.GAN[ganHan] : null;
    var late = decades(r, 60, 95)[0];
    return [
      '직업운 · ' + emp.tag + ' · 적성 ' + D.jobCandidates(r).slice(0, 2).join('·') + ' · 전성기 ' + (peak ? peak.ageFrom + '–' + (peak.ageFrom + 9) + '세' : '미정'),
      '중년운 · ' + (mid[0] ? dLabel(mid[0]) + ' 흐름' : '기반을 다지는 시기') + ' · ' + (D.MID_ZHI_ACT[dz] || ''),
      '노년운 · ' + (known ? '시주 ' + HOUR_KNOWN_LABEL(r) + ' · ' : '일지 ' + dz + ' 기준 · ') + (late ? dLabel(late) + ' 대운' : (r.johu ? r.johu.need + ' 기운을 곁에 두면 안온' : '균형이 안온함')),
      '배우자운 · ' + (DAY_ZHI_SPOUSE[dz] || '').split('—')[0].trim() + ' · ' + (deepGan ? deepGan.partner : '') + (timing.near ? ' · 인연의 자리 ' + timing.near.ageFrom + '–' + (timing.near.ageFrom + 9) + '세' : ''),
      '자녀운 · ' + (isMale ? '관성 ' : '식상 ') + D.starCount(r, isMale ? '관성' : '식상') + ' · ' + (known ? (HOUR_CHILD[hz] || '').split('—')[0].trim() : '식상·일지 기반'),
      '부모운 · 년주 ' + SC.GAN[r.pillars[0].gan] + yzOf(r) + ' · 인성 ' + D.starCount(r, '인성')
    ];
  }
  function yzOf(r) { return SC.ZHI[r.pillars[0].zhi]; }
  function dayZhiYear(r) { return SC.ZHI[r.pillars[0].zhi]; }

  function copyLines(r) {
    return summaries(r).map(function (s) { return '· ' + s; });
  }

  global.LifeFortunes = {
    secCareer: secCareer,
    secMidlife: secMidlife,
    secElder: secElder,
    secSpouse: secSpouse,
    secChild: secChild,
    secParent: secParent,
    summaries: summaries,
    copyLines: copyLines,
    employ: employ,
    peakDecade: peakDecade
  };
})(typeof window !== 'undefined' ? window : globalThis);
