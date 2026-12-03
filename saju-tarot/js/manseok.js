/* ==========================================================================
   단비 사주·타로 — 전문 만세력 확장 엔진 (모두 브라우저 안에서만 계산)
   · 4주 8자 원국표: 천간·지지 십성, 지장간(초기·중기·정기), 12운성, 12신살, 공망
   · 글자 관계: 천간합·천간충, 육합·삼합·반합·방합·육충·형·파·해·원진
   · 귀인·특수살: 천을·문창·천덕·월덕·학당·금여·괴강·백호·양인
   · 신강·신약 근거(득령·득지·득세), 격국, 용신·희신·기신
   · 대운 → 세운(10년) → 월운(12개월) 클릭 연동
   ========================================================================== */
(function (global) {
  'use strict';

  var SC = global.SajuCore;
  if (!SC) return;

  var GAN = SC.GAN, ZHI = SC.ZHI, GAN_KO = SC.GAN_KO, ZHI_KO = SC.ZHI_KO;
  var EL = SC.EL, EL_GAN = SC.EL_GAN, EL_ZHI = SC.EL_ZHI;

  function mod(n, m) { return ((n % m) + m) % m; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function gzIdx(g, z) {
    for (var i = 0; i < 60; i++) if (i % 10 === g && i % 12 === z) return i;
    return 0;
  }
  function godOfZhi(dayGan, zhiIdx) {
    var jg = SC.JANGGAN[ZHI[zhiIdx]];
    return SC.tenGod(dayGan, GAN.indexOf(jg[0]));
  }

  /* ---------------- 12운성 (포태법) ---------------- */
  var UNSEONG = [
    ['장생(長生)', 'Growth'], ['목욕(沐浴)', 'Bath'], ['관대(冠帶)', 'Cap & Belt'], ['임관(臨官)', 'Office'],
    ['제왕(帝王)', 'Peak'], ['쇠(衰)', 'Decline'], ['병(病)', 'Illness'], ['사(死)', 'Death'],
    ['묘(墓)', 'Tomb'], ['절(絶)', 'Severance'], ['태(胎)', 'Conception'], ['양(養)', 'Nurture']
  ];
  /* 일간별 장생지: 甲亥 乙午 丙寅 丁酉 戊寅 己酉 庚巳 辛子 壬申 癸卯 */
  var UNSEONG_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];
  function unseongIdx(dayGan, zhiIdx) {
    var s = UNSEONG_START[dayGan];
    return dayGan % 2 === 0 ? mod(zhiIdx - s, 12) : mod(s - zhiIdx, 12);
  }
  function unseong(dayGan, zhiIdx) { return UNSEONG[unseongIdx(dayGan, zhiIdx)][0]; }

  /* ---------------- 12신살 (년지 기준) ---------------- */
  var SHINSAL = ['겁살(劫殺)', '재살(災殺)', '천살(天殺)', '지살(地殺)', '년살(年殺)', '월살(月殺)',
    '망신(亡身)', '장성(將星)', '반안(攀鞍)', '역마(驛馬)', '육해(六害)', '화개(華蓋)'];
  var SAMHAP_GROUP = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];
  function samhapStart(zhiIdx) {
    for (var i = 0; i < SAMHAP_GROUP.length; i++) if (SAMHAP_GROUP[i].indexOf(zhiIdx) >= 0) return SAMHAP_GROUP[i][0];
    return 8;
  }
  function shinsal(baseZhi, zhiIdx) {
    var start = samhapStart(baseZhi);
    return SHINSAL[mod(zhiIdx - (start - 3), 12)];
  }

  /* ---------------- 공망 (일주 기준) ---------------- */
  function gongmang(dayGan, dayZhi) {
    var s = Math.floor(gzIdx(dayGan, dayZhi) / 10) * 10;
    return [mod(s + 10, 12), mod(s + 11, 12)];
  }

  /* ---------------- 합·충·형·파·해 ---------------- */
  var GAN_HE = { '甲己': '토', '乙庚': '금', '丙辛': '수', '丁壬': '목', '戊癸': '화' };
  var GAN_CHUNG = ['甲庚', '乙辛', '丙壬', '丁癸'];
  var YUKHAP = { '子丑': '토', '寅亥': '목', '卯戌': '화', '辰酉': '금', '巳申': '수', '午未': '토' };
  var SAMHAP = [[['申', '子', '辰'], '수'], [['亥', '卯', '未'], '목'], [['寅', '午', '戌'], '화'], [['巳', '酉', '丑'], '금']];
  var BANGHAP = [[['寅', '卯', '辰'], '목'], [['巳', '午', '未'], '화'], [['申', '酉', '戌'], '금'], [['亥', '子', '丑'], '수']];
  var CHUNG = ['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥'];
  var HYUNG = [['寅', '巳'], ['巳', '申'], ['寅', '申'], ['丑', '戌'], ['戌', '未'], ['丑', '未'], ['子', '卯']];
  var PA = ['子酉', '午卯', '巳申', '寅亥', '辰丑', '戌未'];
  var HAE = ['子未', '丑午', '寅巳', '卯辰', '申亥', '酉戌'];
  var WONJIN = ['子未', '丑午', '寅酉', '卯申', '辰亥', '巳戌'];
  var JAHYUNG = ['辰', '午', '酉', '亥'];

  function key2(a, b) { return ZHI.indexOf(a) <= ZHI.indexOf(b) ? a + b : b + a; }
  function inList(list, a, b) {
    var k = key2(a, b);
    for (var i = 0; i < list.length; i++) if (key2(list[i][0], list[i][1]) === k) return true;
    return false;
  }
  function inStr(list, a, b) {
    var k = key2(a, b);
    for (var i = 0; i < list.length; i++) if (key2(list[i].charAt(0), list[i].charAt(1)) === k) return true;
    return false;
  }

  var STEM_HAN = { '년': '年干', '월': '月干', '일': '日干', '시': '時干' };
  var BRANCH_HAN = { '년': '年支', '월': '月支', '일': '日支', '시': '時支' };

  var REL_TEXT = {
    ganhap: '두 천간이 합해 한 오행으로 묶입니다 — 서로의 빈자리를 채워 주는 자리입니다.',
    ganchung: '두 천간이 정면으로 부딪힙니다 — 생각과 말이 자주 어긋나는 자리입니다.',
    yukhap: '두 지지가 육합으로 묶입니다 — 한쪽이 기울면 다른 쪽이 받쳐 줍니다.',
    samhap: '세 지지가 삼합으로 모여 한 기운을 이룹니다 — 힘이 크게 살아나는 자리입니다.',
    banhap: '두 지지가 반합으로 가까워집니다 — 둘이 만나면 한쪽 기운이 크게 살아납니다.',
    banghap: '세 지지가 방합으로 한 계절을 이룹니다 — 결이 같은 사람이 모이는 자리입니다.',
    chung: '두 지지가 정면으로 부딪힙니다 — 생활의 리듬이 흔들리기 쉬운 자리입니다.',
    hyung: '두 지지가 형을 이룹니다 — 가까운 사이일수록 말이 날카로워지기 쉽습니다.',
    pa: '두 지지가 파합니다 — 작은 약속이 어긋나기 쉬운 자리입니다.',
    hae: '두 지지가 해합니다 — 오해가 쌓이지 않게 확인이 필요한 자리입니다.',
    wonjin: '두 지지가 원진입니다 — 끌리면서도 서운함이 남는 자리입니다.',
    jahyeong: '같은 지지가 겹쳐 자형입니다 — 같은 실수가 반복되기 쉬운 자리입니다.',
    banbang: '두 지지가 반방으로 결을 같이합니다 — 비슷한 사람끼리 힘을 보태는 자리입니다.'
  };
  var REL_TAG = {
    ganhap: ['천간합(合)', 'good'], ganchung: ['천간충(沖)', 'bad'],
    yukhap: ['육합(六合)', 'good'], samhap: ['삼합(三合)', 'good'], banhap: ['반합(半合)', 'good'],
    banghap: ['방합(方合)', 'good'], banbang: ['반방(半方)', 'good'],
    chung: ['육충(六沖)', 'bad'], hyung: ['형(刑)', 'bad'],
    pa: ['파(破)', 'bad'], hae: ['해(害)', 'bad'], wonjin: ['원진(怨嗔)', 'bad'], jahyeong: ['자형(自刑)', 'bad']
  };

  /* ---------------- 귀인·특수살 ---------------- */
  var CHEONEUL = { 0: [1, 7], 4: [1, 7], 6: [1, 7], 1: [0, 8], 5: [0, 8], 2: [11, 9], 3: [11, 9], 8: [3, 5], 9: [3, 5], 7: [2, 6] };
  var MUNCHANG = { 0: 5, 1: 6, 2: 8, 3: 9, 4: 8, 5: 9, 6: 11, 7: 0, 8: 2, 9: 3 };
  var CHEONDUK = { 2: '丁', 3: '申', 4: '壬', 5: '辛', 6: '亥', 7: '甲', 8: '癸', 9: '寅', 10: '丙', 11: '乙', 0: '巳', 1: '庚' };
  var WOLDUK = { 2: '丙', 6: '丙', 10: '丙', 8: '壬', 0: '壬', 4: '壬', 11: '甲', 3: '甲', 7: '甲', 5: '庚', 9: '庚', 1: '庚' };
  var GEUMYEO = { 0: 4, 1: 5, 2: 7, 3: 8, 4: 7, 5: 8, 6: 10, 7: 11, 8: 1, 9: 2 };
  var BAEKHO = { 0: 4, 1: 7, 2: 10, 3: 1, 4: 4, 5: 7, 6: 10, 7: 1, 8: 4, 9: 7 };
  var GOEGANG = ['庚辰', '庚戌', '壬辰', '戊戌'];

  /* ============================================================
     원국 계산
     ============================================================ */
  function calcChart(r) {
    var P = r.pillars;
    var dayGan = P[2].gan, dayZhi = P[2].zhi;
    var yearZhi = P[0].zhi;
    var gm = gongmang(dayGan, dayZhi);
    var order = [3, 2, 1, 0];
    var rows = order.map(function (pi) {
      var p = P[pi];
      var known = p.gan !== null && p.gan !== undefined;
      var o = {
        key: p.key, label: p.label,
        ganHan: known ? p.ganHan : '', ganKo: known ? p.ganKo : '', ganEl: known && p.ganEl != null ? EL[p.ganEl] : '',
        zhiHan: p.zhi === null || p.zhi === undefined ? '' : p.zhiHan,
        zhiKo: p.zhi === null || p.zhi === undefined ? '' : p.zhiKo,
        zhiEl: p.zhi === null || p.zhi === undefined ? '' : EL[EL_ZHI[p.zhi]],
        ganGod: pi === 2 ? '본원(일간)' : (p.ganGod || ''),
        zhiGod: p.zhiGod || '',
        janggan: [], unseong: '', shinsal: '', gongmang: false, known: known
      };
      if (p.zhi !== null && p.zhi !== undefined) {
        var jg = SC.JANGGAN[ZHI[p.zhi]];
        var ph = jg.length === 3 ? ['정기', '중기', '초기'] : jg.length === 2 ? ['정기', '중기'] : ['정기'];
        var list = jg.map(function (g, i) {
          var gi = GAN.indexOf(g);
          return { han: g, ko: GAN_KO[gi], god: SC.tenGod(dayGan, gi), phase: ph[i], order: ph[i] === '초기' ? 0 : ph[i] === '중기' ? 1 : 2 };
        });
        list.sort(function (a, b) { return a.order - b.order; });
        o.janggan = list;
        o.unseong = unseong(dayGan, p.zhi);
        o.shinsal = shinsal(yearZhi, p.zhi);
        o.gongmang = gm.indexOf(p.zhi) >= 0;
      }
      return o;
    });

    var pos = [];
    [['year', '년'], ['month', '월'], ['day', '일'], ['hour', '시']].forEach(function (x) {
      var p = P[x[0] === 'year' ? 0 : x[0] === 'month' ? 1 : x[0] === 'day' ? 2 : 3];
      if (p.gan !== null && p.gan !== undefined) pos.push({ kind: 'gan', ch: GAN[p.gan], at: x[1] + '간(' + STEM_HAN[x[1]] + ')', pi: p.key });
      if (p.zhi !== null && p.zhi !== undefined) pos.push({ kind: 'zhi', ch: ZHI[p.zhi], at: x[1] + '지(' + BRANCH_HAN[x[1]] + ')', pi: p.key });
    });

    return {
      rows: rows, gongmang: gm, pos: pos,
      relations: relationsOf(pos),
      nobles: noblesOf(P, dayGan, yearZhi),
      evidence: evidenceOf(r, dayGan),
      gyeok: gyeokgukOf(r, dayGan),
      yong: yongsinOf(r, dayGan)
    };
  }

  function relationsOf(pos) {
    var map = {}, order = [];
    function add(type, chars, ats, el) {
      var self = chars.length === 2 && chars[0] === chars[1];
      var key = type + '|' + chars.slice().sort().join('');
      var it = map[key];
      if (!it) {
        it = map[key] = { type: type, chars: self ? [chars[0]] : chars, pos: (self ? [chars[0]] : chars).map(function () { return []; }), el: el };
        order.push(it);
      }
      ats.forEach(function (arr) {
        if (self) {
          arr.forEach(function (v) { if (v && it.pos[0].indexOf(v) < 0) it.pos[0].push(v); });
          return;
        }
        for (var i = 0; i < it.chars.length; i++) {
          if (arr[i] && it.pos[i].indexOf(arr[i]) < 0) it.pos[i].push(arr[i]);
        }
      });
    }

    var gans = pos.filter(function (p) { return p.kind === 'gan'; });
    var zhis = pos.filter(function (p) { return p.kind === 'zhi'; });
    var i, j;
    for (i = 0; i < gans.length; i++) {
      for (j = i + 1; j < gans.length; j++) {
        var gk = key2(gans[i].ch, gans[j].ch);
        if (GAN_HE[gk]) add('ganhap', [gans[i].ch, gans[j].ch], [[gans[i].at, gans[j].at]], GAN_HE[gk]);
        else if (GAN_CHUNG.indexOf(gk) >= 0) add('ganchung', [gans[i].ch, gans[j].ch], [[gans[i].at, gans[j].at]]);
      }
    }

    /* 삼합·방합 (3글자 모두 있을 때) */
    var used = {};
    [[SAMHAP, 'samhap'], [BANGHAP, 'banghap']].forEach(function (grp) {
      grp[0].forEach(function (set) {
        var hits = [];
        set[0].forEach(function (ch) {
          var found = zhis.filter(function (z) { return z.ch === ch; });
          if (found.length) hits.push(found[0]);
        });
        if (hits.length >= 3) {
          add(grp[1], set[0], [hits.map(function (h) { return h.at; })], set[1]);
          hits.forEach(function (h) { used[h.at] = 1; });
        }
      });
    });

    /* 두 글자 관계 */
    for (i = 0; i < zhis.length; i++) {
      for (j = i + 1; j < zhis.length; j++) {
        var a = zhis[i], b = zhis[j];
        if (used[a.at] && used[b.at]) continue;
        var k = key2(a.ch, b.ch);
        var ats = [[a.at, b.at]];
        if (a.ch === b.ch && JAHYUNG.indexOf(a.ch) >= 0) { add('jahyeong', [a.ch, b.ch], ats); continue; }
        if (YUKHAP[k]) { add('yukhap', [a.ch, b.ch], ats, YUKHAP[k]); continue; }
        if (inStr(CHUNG, a.ch, b.ch)) { add('chung', [a.ch, b.ch], ats); continue; }
        if (inList(HYUNG, a.ch, b.ch)) { add('hyung', [a.ch, b.ch], ats); continue; }
        if (inStr(PA, a.ch, b.ch)) { add('pa', [a.ch, b.ch], ats); continue; }
        if (inStr(HAE, a.ch, b.ch)) { add('hae', [a.ch, b.ch], ats); continue; }
        if (inStr(WONJIN, a.ch, b.ch)) { add('wonjin', [a.ch, b.ch], ats); continue; }
        var half = null;
        SAMHAP.forEach(function (set) {
          if (set[0].indexOf(a.ch) >= 0 && set[0].indexOf(b.ch) >= 0) half = { t: 'banhap', el: set[1] };
        });
        if (!half) BANGHAP.forEach(function (set) {
          if (set[0].indexOf(a.ch) >= 0 && set[0].indexOf(b.ch) >= 0) half = { t: 'banbang', el: set[1] };
        });
        if (half) add(half.t, [a.ch, b.ch], ats, half.el);
      }
    }
    return order;
  }

  function noblesOf(P, dayGan, yearZhi) {
    var out = [];
    var zhiPos = [], ganPos = [];
    [['년', P[0]], ['월', P[1]], ['일', P[2]], ['시', P[3]]].forEach(function (x) {
      var p = x[1];
      if (p.gan !== null && p.gan !== undefined) ganPos.push({ at: x[0] + '간(' + STEM_HAN[x[0]] + ')', ch: GAN[p.gan], idx: p.gan });
      if (p.zhi !== null && p.zhi !== undefined) zhiPos.push({ at: x[0] + '지(' + BRANCH_HAN[x[0]] + ')', ch: ZHI[p.zhi], idx: p.zhi });
    });
    function zhiHits(list) {
      return zhiPos.filter(function (z) { return list.indexOf(z.idx) >= 0; }).map(function (z) { return z.at; });
    }
    function ganHits(chars) {
      return ganPos.filter(function (g) { return chars.indexOf(g.ch) >= 0; }).map(function (g) { return g.at; });
    }
    function add(key, han, hits) { if (hits.length) out.push({ key: key, han: han, at: hits }); }

    add('천을귀인', '天乙貴人', zhiHits(CHEONEUL[dayGan] || []));
    add('문창귀인', '文昌貴人', zhiHits([MUNCHANG[dayGan]]));
    var cd = CHEONDUK[P[1].zhi];
    if (cd) {
      var cdHits = ganHits([cd]).concat(zhiHits([ZHI.indexOf(cd)])).filter(function (v) { return v; });
      add('천덕귀인', '天德貴人', cdHits);
    }
    add('월덕귀인', '月德貴人', ganHits([WOLDUK[P[1].zhi]]));
    add('학당귀인', '學堂貴人', zhiHits([UNSEONG_START[dayGan]]));
    add('금여', '金輿', zhiHits([GEUMYEO[dayGan]]));
    add('백호', '白虎', zhiHits([BAEKHO[dayGan]]));
    add('양인', '羊刃', zhiHits([ZHI.filter(function (z, i) { return unseongIdx(dayGan, i) === 4; }).map(function (z) { return ZHI.indexOf(z); })[0]]));
    var dayGZ = GAN[dayGan] + ZHI[P[2].zhi];
    if (GOEGANG.indexOf(dayGZ) >= 0) out.push({ key: '괴강', han: '魁罡', at: ['일주'] });
    return out;
  }

  /* ---------------- 득령·득지·득세 ---------------- */
  function evidenceOf(r, dayGan) {
    var P = r.pillars;
    var dayEl = EL_GAN[dayGan];
    function supports(el) { return el === dayEl || el === mod(dayEl + 4, 5); }
    var monthEl = EL_ZHI[P[1].zhi], dayZhiEl = EL_ZHI[P[2].zhi];
    var deungnyeong = supports(monthEl);
    var deungji = supports(dayZhiEl);
    var cnt = 0;
    [P[0].gan, P[1].gan, P[3].gan].forEach(function (g) { if (g !== null && g !== undefined && supports(EL_GAN[g])) cnt++; });
    [P[0].zhi, P[1].zhi, P[3].zhi].forEach(function (z) {
      if (z !== null && z !== undefined && supports(EL_ZHI[z])) cnt++;
    });
    var deungse = cnt >= 2;
    return {
      deungnyeong: deungnyeong, deungji: deungji, deungse: deungse, partial: cnt === 2, cnt: cnt,
      monthEl: EL[monthEl], monthHan: SC.EL_HANJA[monthEl],
      dayEl: EL[dayEl], dayHan: SC.EL_HANJA[dayEl],
      dayZhiEl: EL[dayZhiEl], dayZhiHan: SC.EL_HANJA[dayZhiEl],
      total: (deungnyeong ? 1 : 0) + (deungji ? 1 : 0) + (deungse ? 1 : 0),
      monthZhiHan: ZHI[P[1].zhi], dayZhiHan: ZHI[P[2].zhi], dayGanHan: GAN[dayGan]
    };
  }

  /* ---------------- 격국 ---------------- */
  var GYEOK_NAME = {
    '비견': ['건록격(建祿格)', 'Geonrok'], '겁재': ['양인격(羊刃格)', 'Yangin'],
    '식신': ['식신격(食神格)', 'Eating God'], '상관': ['상관격(傷官格)', 'Hurting Officer'],
    '편재': ['편재격(偏財格)', 'Indirect Wealth'], '정재': ['정재격(正財格)', 'Direct Wealth'],
    '편관': ['편관격(偏官格)', 'Seven Killings'], '정관': ['정관격(正官格)', 'Direct Officer'],
    '편인': ['편인격(偏印格)', 'Indirect Resource'], '정인': ['정인격(正印格)', 'Direct Resource']
  };
  function gyeokgukOf(r, dayGan) {
    var P = r.pillars;
    var branch = P[1].zhi;
    var jg = SC.JANGGAN[ZHI[branch]];
    var stems = [];
    if (P[0].gan !== null && P[0].gan !== undefined) stems.push({ idx: P[0].gan, at: '년간' });
    if (P[1].gan !== null && P[1].gan !== undefined) stems.push({ idx: P[1].gan, at: '월간' });
    if (P[3].gan !== null && P[3].gan !== undefined) stems.push({ idx: P[3].gan, at: '시간' });
    var prio = jg.length === 3 ? [2, 1, 0] : jg.length === 2 ? [1, 0] : [0];
    for (var i = 0; i < prio.length; i++) {
      var g = jg[prio[i]];
      for (var j = 0; j < stems.length; j++) {
        if (GAN[stems[j].idx] === g) {
          var god = SC.tenGod(dayGan, stems[j].idx);
          return {
            god: god, name: GYEOK_NAME[god][0], en: GYEOK_NAME[god][1],
            exposed: true, gan: g, at: stems[j].at,
            phase: prio[i] === jg.length - 1 ? '정기' : (jg.length === 3 && prio[i] === 1 ? '중기' : '초기'),
            branchHan: ZHI[branch], branchKo: ZHI_KO[branch]
          };
        }
      }
    }
    var g0 = jg[0];
    var god0 = SC.tenGod(dayGan, GAN.indexOf(g0));
    return {
      god: god0, name: GYEOK_NAME[god0][0], en: GYEOK_NAME[god0][1],
      exposed: false, gan: g0, at: '', phase: '정기',
      branchHan: ZHI[branch], branchKo: ZHI_KO[branch]
    };
  }

  /* ---------------- 용신·희신·기신 ---------------- */
  function yongsinOf(r, dayGan) {
    var de = EL_GAN[dayGan];
    var pct = r.elements.map(function (e) { return e.pct; });
    var label = r.strength.label;
    var cands, yong, hee, gi, why;
    if (label === '신강') {
      cands = [mod(de + 1, 5), mod(de + 2, 5), mod(de + 3, 5)];
      cands.sort(function (a, b) { return pct[a] - pct[b]; });
      yong = cands[0];
      hee = mod(yong + 4, 5);
      gi = pct[de] >= pct[mod(de + 4, 5)] ? de : mod(de + 4, 5);
      why = '신강';
    } else if (label === '신약') {
      var in1 = mod(de + 4, 5);
      if (pct[in1] >= 10) { yong = in1; hee = de; }
      else { yong = de; hee = in1; }
      gi = pct[mod(de + 2, 5)] >= pct[mod(de + 3, 5)] ? mod(de + 2, 5) : mod(de + 3, 5);
      why = '신약';
    } else {
      yong = 0;
      for (var i = 1; i < 5; i++) if (pct[i] < pct[yong]) yong = i;
      hee = mod(yong + 4, 5);
      gi = pct.indexOf(Math.max.apply(null, pct));
      why = '중화';
    }
    if (yong === hee) hee = mod(yong + 4, 5);
    if (gi === yong) gi = mod(yong + 2, 5);
    if (gi === hee) gi = mod(gi + 2, 5);
    return {
      yong: EL[yong], yongHan: SC.EL_HANJA[yong], yongPct: pct[yong],
      hee: EL[hee], heeHan: SC.EL_HANJA[hee], heePct: pct[hee],
      gi: EL[gi], giHan: SC.EL_HANJA[gi], giPct: pct[gi],
      why: why, dir: label === '신강' ? '기운을 덜어내는' : label === '신약' ? '나를 돕는' : '가장 얇은'
    };
  }

  /* ============================================================
     대운 · 세운 · 월운
     ============================================================ */
  var MONTH_NO = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1];
  var MONTH_ZHI_KO = ['인월', '묘월', '진월', '사월', '오월', '미월', '신월', '유월', '술월', '해월', '자월', '축월'];

  function yearGZ(y) { var gi = SC.yearGanzhiIndex(y); return { g: gi % 10, z: gi % 12, han: GAN[gi % 10] + ZHI[gi % 12] }; }

  /* 어떤 간지가 원국과 만드는 주요 관계 */
  function pulse(g, z, r) {
    var P = r.pillars, out = [];
    var dayGan = P[2].gan;
    var gHan = GAN[g], zHan = ZHI[z];
    var gk;
    if (P[0].gan !== null && P[0].gan !== undefined) { gk = key2(GAN[P[0].gan], gHan); if (GAN_HE[gk]) out.push({ t: 'ganhap', pos: '년간', el: GAN_HE[gk] }); else if (GAN_CHUNG.indexOf(gk) >= 0) out.push({ t: 'ganchung', pos: '년간' }); }
    if (P[1].gan !== null && P[1].gan !== undefined) { gk = key2(GAN[P[1].gan], gHan); if (GAN_HE[gk]) out.push({ t: 'ganhap', pos: '월간', el: GAN_HE[gk] }); else if (GAN_CHUNG.indexOf(gk) >= 0) out.push({ t: 'ganchung', pos: '월간' }); }
    gk = key2(GAN[dayGan], gHan);
    if (GAN_HE[gk]) out.push({ t: 'ganhap', pos: '일간', el: GAN_HE[gk] });
    else if (GAN_CHUNG.indexOf(gk) >= 0) out.push({ t: 'ganchung', pos: '일간' });
    if (P[3].gan !== null && P[3].gan !== undefined) { gk = key2(GAN[P[3].gan], gHan); if (GAN_HE[gk]) out.push({ t: 'ganhap', pos: '시간', el: GAN_HE[gk] }); else if (GAN_CHUNG.indexOf(gk) >= 0) out.push({ t: 'ganchung', pos: '시간' }); }

    var zpos = [['년지', P[0].zhi], ['월지', P[1].zhi], ['일지', P[2].zhi], ['시지', P[3].zhi]];
    zpos.forEach(function (zp) {
      if (zp[1] === null || zp[1] === undefined) return;
      var ch = ZHI[zp[1]], k = key2(ch, zHan);
      if (ch === zHan && JAHYUNG.indexOf(ch) >= 0) { out.push({ t: 'jahyeong', pos: zp[0] }); return; }
      if (YUKHAP[k]) { out.push({ t: 'yukhap', pos: zp[0], el: YUKHAP[k] }); return; }
      if (inStr(CHUNG, ch, zHan)) { out.push({ t: 'chung', pos: zp[0] }); return; }
      if (inList(HYUNG, ch, zHan)) { out.push({ t: 'hyung', pos: zp[0] }); return; }
      if (inStr(PA, ch, zHan)) { out.push({ t: 'pa', pos: zp[0] }); return; }
      if (inStr(HAE, ch, zHan)) { out.push({ t: 'hae', pos: zp[0] }); return; }
      if (inStr(WONJIN, ch, zHan)) { out.push({ t: 'wonjin', pos: zp[0] }); return; }
      var half = null;
      SAMHAP.forEach(function (set) { if (set[0].indexOf(ch) >= 0 && set[0].indexOf(zHan) >= 0) half = { t: 'banhap', el: set[1] }; });
      if (!half) BANGHAP.forEach(function (set) { if (set[0].indexOf(ch) >= 0 && set[0].indexOf(zHan) >= 0) half = { t: 'banghap', el: set[1] }; });
      if (half) out.push({ t: half.t, pos: zp[0], el: half.el });
    });
    return out;
  }

  function monthsOf(Y, dayGan, r) {
    var yg = SC.yearGanzhiIndex(Y) % 10, arr = [];
    for (var k = 0; k < 12; k++) {
      var g = mod(yg * 2 + 2 + k, 10), z = mod(2 + k, 12);
      arr.push({
        no: MONTH_NO[k], zhiKo: MONTH_ZHI_KO[k], gan: GAN[g], zhi: ZHI[z], ganIdx: g, zhiIdx: z,
        ganGod: SC.tenGod(dayGan, g), zhiGod: godOfZhi(dayGan, z),
        unseong: unseong(dayGan, z), rels: pulse(g, z, r)
      });
    }
    return arr;
  }

  function daewoonData(r) {
    var by = r.solar.y;
    var now = new Date();
    var curYear = now.getFullYear(), curMonth = now.getMonth() + 1;
    var curAge = curYear - by + 1;
    var dayGan = r.pillars[2].gan;
    var list = r.daewoon.list.map(function (d, i) {
      var from = by + d.ageFrom - 1, to = from + 9;
      var sw = [];
      for (var y = from; y <= to; y++) {
        var gz = yearGZ(y), z = gz.z;
        sw.push({
          y: y, age: y - by + 1, gan: gz.han.charAt(0), zhi: gz.han.charAt(1),
          ganGod: SC.tenGod(dayGan, gz.g), zhiGod: godOfZhi(dayGan, z),
          unseong: unseong(dayGan, z), rels: pulse(gz.g, z, r),
          months: monthsOf(y, dayGan, r)
        });
      }
      return {
        idx: i, ageFrom: d.ageFrom, ageTo: d.ageFrom + 9, fromYear: from, toYear: to,
        gan: d.gan, zhi: d.zhi, ganKo: d.ganKo, zhiKo: d.zhiKo, el: d.el,
        ganGod: SC.tenGod(dayGan, GAN.indexOf(d.gan)),
        zhiGod: godOfZhi(dayGan, ZHI.indexOf(d.zhi)),
        unseong: unseong(dayGan, ZHI.indexOf(d.zhi)),
        rels: pulse(GAN.indexOf(d.gan), ZHI.indexOf(d.zhi), r),
        sewoon: sw
      };
    });
    var curDw = 0;
    for (var i = 0; i < list.length; i++) {
      if (curAge >= list[i].ageFrom && curAge <= list[i].ageTo) { curDw = i; break; }
      if (curAge < list[i].ageFrom) { curDw = Math.max(0, i - 1); break; }
    }
    return { list: list, curAge: curAge, curYear: curYear, curMonth: curMonth, curDw: curDw };
  }

  /* ============================================================
     HTML
     ============================================================ */
  function charCell(han, ko, el, extra) {
    if (!han) return '<span class="mj-empty">—</span>';
    return '<span class="mj-char el-' + el + '">' + han + '<small>' + ko + '</small></span>' + (extra || '');
  }

  function tableHtml(m, r) {
    var rows = m.rows;
    function cells(fn) {
      return rows.map(function (o) { return '<span class="mj-c">' + fn(o) + '</span>'; }).join('');
    }
    var html = '<div class="mj-table">';
    html += '<div class="mj-tr mj-head"><span class="mj-lbl"></span>' +
      rows.map(function (o) { return '<span class="mj-h">' + o.label + '</span>'; }).join('') + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">십성</span>' + cells(function (o) {
      return o.known ? (o.ganGod || '—') : '—';
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">천간</span>' + cells(function (o) {
      return charCell(o.ganHan, o.ganKo, o.ganEl);
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">지지</span>' + cells(function (o) {
      return charCell(o.zhiHan, o.zhiKo, o.zhiEl, o.gongmang ? '<span class="mj-gong">空</span>' : '');
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">지지 십성</span>' + cells(function (o) {
      return o.zhiGod || '—';
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">지장간</span>' + cells(function (o) {
      if (!o.janggan.length) return '<span class="mj-empty">—</span>';
      return '<span class="mj-jg">' + o.janggan.map(function (j) {
        return '<span><i>' + j.phase + '</i> <b>' + j.han + '</b> ' + j.god + '</span>';
      }).join('') + '</span>';
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">12운성</span>' + cells(function (o) {
      return o.unseong || '—';
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">12신살</span>' + cells(function (o) {
      return o.shinsal || '—';
    }) + '</div>';

    html += '<div class="mj-tr"><span class="mj-lbl">공망</span>' + cells(function (o) {
      return o.gongmang ? '<span class="mj-gong">空</span>' : '<span class="mj-empty">—</span>';
    }) + '</div>';

    html += '</div>';
    return html;
  }

  function relationItem(rel) {
    var tag = REL_TAG[rel.type];
    var who = rel.chars.map(function (ch, i) {
      return '<b>' + ch + '</b> <i>' + rel.pos[i].join('·') + '</i>';
    }).join(' · ');
    return '<div class="rel">' +
      '<span class="rel-tag ' + tag[1] + '">' + tag[0] + '</span>' +
      '<span class="rel-body"><span class="rel-who">' + who +
      (rel.el ? ' <span class="rel-el">→ ' + rel.el + ' ' + (SC.EL_HANJA[EL.indexOf(rel.el)] || '') + '</span>' : '') +
      '</span><span class="rel-d">' + REL_TEXT[rel.type] + '</span></span></div>';
  }

  function relationsHtml(m) {
    if (!m.relations.length) {
      return '<p class="note">원국 안에 뚜렷한 합·충이 없습니다 — 글자끼리 크게 부딪히지 않아 흔들림이 적고, 대신 스스로 밀고 나가는 힘으로 갑니다.</p>';
    }
    return '<div class="rel-list">' + m.relations.map(relationItem).join('') + '</div>';
  }

  function noblesHtml(m) {
    if (!m.nobles.length) {
      return '<p class="note">이 원국에 크게 드러난 귀인·특수살은 없습니다 — 화려한 기복보다 꾸준함으로 쌓는 편이 맞습니다.</p>';
    }
    return '<div class="nb-list">' + m.nobles.map(function (n) {
      return '<span class="nb"><b>' + n.key + '</b><em>' + n.han + '</em><span>' + n.at.join(' · ') + '</span></span>';
    }).join('') + '</div>';
  }

  function evidenceHtml(m) {
    var e = m.evidence;
    function card(label, state, value, desc) {
      var mark = state === 2 ? '△' : state ? 'O' : 'X';
      var cls = state === 2 ? 'part' : state ? 'on' : 'off';
      return '<div class="ev"><span class="ev-k">' + label + '</span>' +
        '<b class="ev-b ' + cls + '">' + mark + '</b>' +
        '<span class="ev-v">' + value + '</span><span class="ev-d">' + desc + '</span></div>';
    }
    var totalText = {
      '신강': '월지와 주변의 도움이 함께 걸려 일간의 힘이 단단한 편입니다.',
      '중화': '도움과 뺄셈이 비슷하게 걸려 힘이 균형을 이룬 사주입니다.',
      '신약': '일간을 도와주는 글자가 얇아 주변의 도움을 기다리는 편입니다.'
    }[m.strengthLabel] || '';
    return '<div class="ev-grid">' +
      card('득령', e.deungnyeong ? 1 : 0, e.monthZhiHan + ' ' + e.monthHan, e.deungnyeong ? '월지가 일간을 도와 줍니다.' : '월지가 일간을 도와주지 못합니다.') +
      card('득지', e.deungji ? 1 : 0, e.dayZhiHan + ' ' + e.dayZhiEl, e.deungji ? '일지가 일간의 뿌리가 됩니다.' : '일지가 일간의 뿌리가 되지 못합니다.') +
      card('득세', e.cnt >= 3 ? 1 : e.cnt === 2 ? 2 : 0, e.cnt + ' / 6', e.cnt >= 3 ? '주변 간지가 일간을 든든히 도와 줍니다.' : e.cnt === 2 ? '주변 간지의 도움이 절반쯤 걸립니다.' : '주변 간지의 도움이 얇습니다.') +
      '</div>' +
      '<p class="note mt8">' + totalText + ' 십성 분포까지 함께 보면 <b>' + m.strengthLabel + '</b></p>';
  }

  function gyeokHtml(m) {
    var g = m.gyeok, y = m.yong;
    return '<div class="gk-box">' +
      '<div class="gk-row"><span class="gk-k">격국</span><b>' + g.name + '</b><span class="gk-v">' +
      g.branchHan + ' · ' + g.gan + (g.at ? ' · ' + g.at : '') + '</span></div>' +
      '<p class="note">' + (g.exposed
        ? '월지 지장간이 천간에 투출해 격이 섰습니다 — 그 기운이 삶의 앞줄에서 쓰입니다.'
        : '천간에 투출한 글자가 없어 월지 본기로 격을 잡았습니다 — 격이 안으로 깊은 편입니다.') + '</p>' +
      '<div class="ys-line">' +
      '<span class="ys-chip">용신 <b>' + y.yong + ' ' + y.yongHan + '</b> ' + y.yongPct + '%</span>' +
      '<span class="ys-chip">희신 <b>' + y.hee + ' ' + y.heeHan + '</b> ' + y.heePct + '%</span>' +
      '<span class="ys-chip">기신 <b>' + y.gi + ' ' + y.giHan + '</b> ' + y.giPct + '%</span>' +
      '</div>' +
      '<p class="note">' + ({
        '신강': '힘이 넘치는 사주라 덜어내는 기운을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.',
        '신약': '힘이 얇은 사주라 나를 돕는 기운을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.',
        '중화': '균형이 잡힌 사주라 가장 얇은 기운을 용신으로 잡았습니다 — 그 기운을 생활 곁에 두면 판이 편해집니다.'
      }[m.strengthLabel] || '') + '</p>' +
      '</div>';
  }

  /* ---- 대운 ---- */
  var dw = null;

  function relChips(rels) {
    if (!rels.length) return '<span class="rel-chip none">원국과 부딪히는 자리 없음</span>';
    return rels.map(function (x) {
      var tag = REL_TAG[x.t];
      return '<span class="rel-chip ' + tag[1] + '">' + x.pos + ' · ' + tag[0] + (x.el ? ' ' + x.el : '') + '</span>';
    }).join('');
  }

  function daewoonHtml(r, m) {
    dw = { data: daewoonData(r), r: r, sel: 0, year: 0, month: 0 };
    dw.sel = dw.data.curDw;
    var cur = dw.data.list[dw.sel];
    dw.year = dw.data.curYear >= cur.fromYear && dw.data.curYear <= cur.toYear ? dw.data.curYear : cur.fromYear;
    dw.month = dw.data.curMonth;
    return '<div id="dwMount"><div class="dw-rail">' + dw.data.list.map(function (d) {
      return '<button type="button" class="dw-card' + (d.idx === dw.sel ? ' is-on' : '') + '" data-dw="' + d.idx + '" aria-pressed="' + (d.idx === dw.sel ? 'true' : 'false') + '">' +
        '<span class="a">' + d.ageFrom + '–' + d.ageTo + '세</span>' +
        '<span class="g" style="color:' + (d.el === '목' ? '#1B6B4C' : d.el === '화' ? '#A83A32' : d.el === '토' ? '#8A6410' : d.el === '금' ? '#4B5563' : '#2C4A85') + '">' + d.gan + d.zhi + '</span>' +
        '<span class="k">' + d.ganKo + d.zhiKo + '</span></button>';
    }).join('') + '</div><div id="dwBody"></div></div>';
  }

  function dwBodyHtml() {
    var d = dw.data.list[dw.sel];
    var html = '';
    html += '<div class="dw-head"><b><span>' + d.ageFrom + '–' + d.ageTo + '세</span> ' +
      '<span class="dw-gz">' + d.gan + d.zhi + '</span> <span>대운</span></b>' +
      '<span>' + d.fromYear + '–' + d.toYear + '</span></div>';
    html += '<div class="badges mt8">' +
      '<span class="badge">천간 ' + d.gan + ' · ' + d.ganGod + '</span>' +
      '<span class="badge">지지 ' + d.zhi + ' · ' + d.zhiGod + '</span>' +
      '<span class="badge">12운성 · ' + d.unseong + '</span></div>';
    html += '<div class="rel-line">' + relChips(d.rels) + '</div>';

    html += '<div class="sw-list">';
    d.sewoon.forEach(function (s) {
      var on = s.y === dw.year;
      var isNow = s.y === dw.data.curYear;
      html += '<button type="button" class="sw' + (on ? ' is-on' : '') + '" data-y="' + s.y + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="y">' + s.y + (isNow ? '<em class="now">올해</em>' : '') + '</span>' +
        '<span class="a">' + s.age + '세</span>' +
        '<span class="g">' + s.gan + s.zhi + '</span>' +
        '<span class="t">' + s.ganGod + ' · ' + s.unseong + '</span></button>';
      if (on) html += monthBlock(s);
    });
    html += '</div>';
    return html;
  }

  function monthBlock(s) {
    var html = '<div class="mw-block">' +
      '<div class="mw-head"><b>' + s.y + '년 ' + s.gan + s.zhi + ' · 월운</b><span>12개월</span></div>' +
      '<div class="rel-line">' + relChips(s.rels) + '</div>' +
      '<div class="mw">' + s.months.map(function (mo) {
        var on = mo.no === dw.month && s.y === dw.data.curYear;
        return '<button type="button" class="mw-c' + (on ? ' is-on' : '') + '" data-m="' + mo.no + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<span class="m">' + mo.no + '월</span>' +
          '<span class="g">' + mo.gan + mo.zhi + '</span>' +
          '<span class="t">' + mo.ganGod + ' · ' + mo.unseong + '</span></button>';
      }).join('') + '</div>';
    var sel = s.months.filter(function (mo) { return mo.no === dw.month; })[0];
    if (sel) {
      html += '<p class="note">' + sel.no + '월 ' + sel.zhi + '월 — ' + sel.ganGod + ' · ' + sel.zhiGod + ' · ' + sel.unseong + '</p>' +
        '<div class="rel-line">' + relChips(sel.rels) + '</div>';
    }
    html += '</div>';
    return html;
  }

  function paintDw(root) {
    if (!dw || !root) return;
    var cards = root.querySelectorAll('[data-dw]');
    Array.prototype.forEach.call(cards, function (c) {
      var on = +c.getAttribute('data-dw') === dw.sel;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var body = root.querySelector('#dwBody');
    if (body) body.innerHTML = dwBodyHtml();
  }

  function mountDw(root) {
    if (!dw || !root) return;
    paintDw(root);
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-dw],[data-y],[data-m]') : null;
      if (!t) return;
      if (t.hasAttribute('data-dw')) {
        var i = +t.getAttribute('data-dw');
        if (i === dw.sel) return;
        dw.sel = i;
        var d = dw.data.list[i];
        dw.year = dw.data.curYear >= d.fromYear && dw.data.curYear <= d.toYear ? dw.data.curYear : d.fromYear;
        dw.month = dw.data.curMonth;
      } else if (t.hasAttribute('data-y')) {
        var y = +t.getAttribute('data-y');
        if (y === dw.year) return;
        dw.year = y;
        dw.month = (y === dw.data.curYear) ? dw.data.curMonth : 0;
      } else if (t.hasAttribute('data-m')) {
        var mm = +t.getAttribute('data-m');
        dw.month = (mm === dw.month) ? 0 : mm;
      }
      paintDw(root);
    });
  }

  global.SajuManseok = {
    build: function (r) {
      var m = calcChart(r);
      m.strengthLabel = r.strength.label;
      return m;
    },
    tableHtml: tableHtml,
    relationsHtml: relationsHtml,
    noblesHtml: noblesHtml,
    evidenceHtml: evidenceHtml,
    gyeokHtml: gyeokHtml,
    daewoonHtml: daewoonHtml,
    mountDaewoon: mountDw,
    relChips: relChips,
    /* 검사용 */
    _u: { unseong: unseong, shinsal: shinsal, gongmang: gongmang, relationsOf: relationsOf, monthsOf: monthsOf, daewoonData: daewoonData, dwBody: dwBodyHtml, monthBlock: monthBlock }
  };
})(typeof window !== 'undefined' ? window : globalThis);
