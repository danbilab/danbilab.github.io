/* ===================================================================
   단비랩 스트레칭 캐릭터 리그 v2 (SVG · FK · 2D flat)
   - 모든 각도: 0=위, 90=오른쪽, 180=아래, 270=왼쪽 (시계방향 +)
   - 신체 부위 각도는 부모(척추/대퇴) 기준 상대각
   - 앞/뒤 팔·다리 완전 불투명 분리 + 외곽선 + 요가매트 바닥
   =================================================================== */
(function (global) {
  'use strict';
  const L1 = 27, L2 = 27, NECK = 5, HEADR = 20;
  const ARM1 = 24, ARM2 = 22, LEG1 = 32, LEG2 = 29, FOOT = 13;
  const LW = 2.1;

  const C = {
    outline: '#2A2330',
    skin: '#F7C6A5', skinLine: '#DE9E7B',
    skinFar: '#D9A282', skinFarLine: '#B9835F',
    shirt: '#FF7B54', shirtFar: '#D9633F',
    pants: '#233963', pantsFar: '#16223D',
    shoe: '#5B4238', shoeFar: '#3D2C26', sole: '#E9D3C0',
    hair: '#3A2C29', hair2: '#4A3833',
    ink: '#2A2330', blush: '#FF9E9E',
    matTop: '#DCEAE0', matBody: '#BDD5C5', matEdge: '#9DBBAA',
    shadow: '#2A2330'
  };

  const rad = d => d * Math.PI / 180;
  const V = a => ({ x: Math.sin(rad(a)), y: -Math.cos(rad(a)) });
  const add = (p, v, k) => ({ x: p.x + v.x * (k === undefined ? 1 : k), y: p.y + v.y * (k === undefined ? 1 : k) });
  const norm = v => { const l = Math.hypot(v.x, v.y) || 1; return { x: v.x / l, y: v.y / l }; };
  const perp = v => ({ x: -v.y, y: v.x });
  const dot = (a, b) => a.x * b.x + a.y * b.y;

  /* ---------------- 정/역운동학 ---------------- */
  function fk(p) {
    const o = {};
    const side = { x: Math.cos(rad(p.rot)), y: Math.sin(rad(p.rot)) };
    const shrug = p.shrug || 0;
    o.pelvis = { x: p.px, y: p.py };
    o.hipL = add(o.pelvis, side, -6.5);
    o.hipR = add(o.pelvis, side, 6.5);

    const a1 = p.rot + (p.s1 || 0);
    const a2 = a1 + (p.s2 || 0);
    o.mid = add(o.pelvis, V(a1), L1);
    o.chest = add(o.mid, V(a2), L2 + (p.belly || 0) * 0.7);
    const a3 = a2 + (p.neck || 0);
    o.neckTop = add(o.chest, V(a3), NECK);
    o.headC = add(o.neckTop, V(a3), HEADR + 1);
    o.headA = a3;
    const upA = V(a2);
    o.shL = add(add(o.chest, V(a2), -1.5), side, -11);
    o.shR = add(add(o.chest, V(a2), -1.5), side, 11);
    o.shL = add(o.shL, upA, shrug * 0.9);
    o.shR = add(o.shR, upA, shrug * 0.9);
    o.spineA = a2;

    ['L', 'R'].forEach(k => {
      const a = p['arm' + k][0], e = p['arm' + k][1];
      o['elbow' + k] = add(o['sh' + k], V(a), ARM1);
      o['wrist' + k] = add(o['elbow' + k], V(a + e), ARM2);
      o['hand' + k] = add(o['wrist' + k], V(a + e + (p['hand' + k] || 0)), 8);
      o['armA' + k] = a;
      o['foreA' + k] = a + e;
    });

    ['L', 'R'].forEach(k => {
      const h = p['leg' + k][0], kn = p['leg' + k][1];
      o['knee' + k] = add(o['hip' + k], V(h), LEG1);
      o['ankle' + k] = add(o['knee' + k], V(h + kn), LEG2);
      const fa = p.view === 'side'
        ? h + kn - 90 + (p['foot' + k] || 0)
        : 98 + (k === 'L' ? -7 : 7) + (p['foot' + k] || 0);
      o['toe' + k] = add(o['ankle' + k], V(fa), FOOT * (p.view === 'side' ? 1 : .55));
      o['legA' + k] = h;
      o['shinA' + k] = h + kn;
      o['footA' + k] = fa;
    });
    return o;
  }

  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function set(n, attrs) { for (const k in attrs) n.setAttribute(k, attrs[k]); }

  /* ---------------- 기하 헬퍼 ---------------- */
  function roundedPoly(pts, r) {
    const n = pts.length;
    let d = '';
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
      const l1 = Math.hypot(p0.x - p1.x, p0.y - p1.y) || 1;
      const l2 = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      const rr = Math.min(r, l1 * .45, l2 * .45);
      const v1 = { x: (p0.x - p1.x) / l1, y: (p0.y - p1.y) / l1 };
      const v2 = { x: (p2.x - p1.x) / l2, y: (p2.y - p1.y) / l2 };
      const a = { x: p1.x + v1.x * rr, y: p1.y + v1.y * rr };
      const b = { x: p1.x + v2.x * rr, y: p1.y + v2.y * rr };
      d += (i === 0 ? 'M' : 'L') + a.x.toFixed(1) + ' ' + a.y.toFixed(1);
      d += 'Q' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
    }
    return d + 'Z';
  }

  function torsoGeom(J, p) {
    const sp1 = norm({ x: J.mid.x - J.pelvis.x, y: J.mid.y - J.pelvis.y });
    const sp2 = norm({ x: J.chest.x - J.mid.x, y: J.chest.y - J.mid.y });
    const q1 = perp(sp1), q2 = perp(sp2);
    const top = add(J.chest, sp2, 7);
    const bulge = (p.belly || 0) * .3;
    return [
      add(add(J.pelvis, q1, -13.2), sp1, -1),
      add(J.mid, q1, -(13.6 + bulge)),
      add(top, q2, -13.4),
      add(top, q2, 13.4),
      add(J.mid, q1, 13.6 + bulge),
      add(add(J.pelvis, q1, 13.2), sp1, -1)
    ];
  }

  function shortsGeom(J) {
    const sp1 = norm({ x: J.mid.x - J.pelvis.x, y: J.mid.y - J.pelvis.y });
    const q1 = perp(sp1);
    const waist = add(J.pelvis, sp1, 11.5);
    return [
      add(add(J.pelvis, q1, -14.4), sp1, -3),
      add(waist, q1, -14.2),
      add(waist, q1, 14.2),
      add(add(J.pelvis, q1, 14.4), sp1, -3)
    ];
  }

  /* ---------------- 머리 ---------------- */
  const HEAD_FRONT =
    '<circle r="20" fill="' + C.skin + '" stroke="' + C.outline + '" stroke-width="2.1"/>' +
    '<circle cx="-15.6" cy="-12.6" r="6.8" fill="' + C.hair2 + '" stroke="' + C.outline + '" stroke-width="1.9"/>' +
    '<path d="M-19.7 -1.2 C-20.9 -16 -11.7 -22.3 0.4 -22.3 C12.5 -22.3 20.7 -15.7 19.7 -1.2 C16 -8.3 9 -10.9 0 -10.9 C-9 -10.9 -16 -7.5 -19.7 -1.2 Z" fill="' + C.hair + '" stroke="' + C.outline + '" stroke-width="1.9" stroke-linejoin="round"/>' +
    '<path d="M-13.6 -14.4 C-8 -18 6 -18.4 12.8 -15.2" fill="none" stroke="' + C.hair2 + '" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>' +
    '<ellipse cx="-7.6" cy="-.2" rx="2.15" ry="2.95" fill="' + C.ink + '"/>' +
    '<ellipse cx="7.6" cy="-.2" rx="2.15" ry="2.95" fill="' + C.ink + '"/>' +
    '<path d="M-10.8 -6.3 Q-7.6 -8.4 -4.6 -6.7" fill="none" stroke="' + C.hair + '" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M4.6 -6.7 Q7.6 -8.4 10.8 -6.3" fill="none" stroke="' + C.hair + '" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M-1.9 2.4 Q0 3.7 1.9 2.4" fill="none" stroke="' + C.skinLine + '" stroke-width="1.3" stroke-linecap="round"/>' +
    '<path d="M-3.5 7.5 Q0 10.3 3.5 7.5" fill="none" stroke="' + C.ink + '" stroke-width="1.7" stroke-linecap="round"/>' +
    '<ellipse cx="-12.6" cy="6.2" rx="3.8" ry="2.2" fill="' + C.blush + '" opacity=".5"/>' +
    '<ellipse cx="12.6" cy="6.2" rx="3.8" ry="2.2" fill="' + C.blush + '" opacity=".5"/>';

  const HEAD_SIDE =
    '<circle cx="-15" cy="-10.6" r="6.4" fill="' + C.hair2 + '" stroke="' + C.outline + '" stroke-width="1.9"/>' +
    '<circle r="20" fill="' + C.skin + '" stroke="' + C.outline + '" stroke-width="2.1"/>' +
    '<path d="M18.6 -5.4 C19.6 -14 12 -21.2 1.6 -21 C-8.6 -20.8 -17.4 -15.6 -18.2 -7 C-18.4 -2.6 -16.8 .6 -14.9 2.4 C-13.8 -2.2 -12.2 -6.4 -9.8 -9 C-4.4 -13.6 -1.6 -14.4 4.4 -14 C11 -12.8 16.2 -9.8 18.6 -5.4 Z" fill="' + C.hair + '" stroke="' + C.outline + '" stroke-width="1.9" stroke-linejoin="round"/>' +
    '<path d="M13 -15.4 C8 -18 -2 -17.6 -8 -14.4" fill="none" stroke="' + C.hair2 + '" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>' +
    '<path d="M-3.6 .6 C-1.2 1 -0.6 3.2 -2.1 4.3" fill="none" stroke="' + C.skinLine + '" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path d="M16.9 -3.2 C18.9 -2.2 20.6 .2 20.4 2 C20.2 3.6 18.2 3.8 16.9 3.1" fill="' + C.skin + '" stroke="' + C.outline + '" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<ellipse cx="9" cy="-1.6" rx="2.05" ry="2.8" fill="' + C.ink + '"/>' +
    '<path d="M5.4 -6.6 Q9 -8.6 12.4 -6.3" fill="none" stroke="' + C.hair + '" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M14.8 7.2 Q17 8.9 19.1 6.9" fill="none" stroke="' + C.ink + '" stroke-width="1.7" stroke-linecap="round"/>' +
    '<ellipse cx="10" cy="5" rx="3.3" ry="1.9" fill="' + C.blush + '" opacity=".45"/>';

  /* 발이 매트 아래로 내려가면 무릎을 접어 매트 위에 올린다 */
  function plantFeet(J, floor) {
    ['L', 'R'].forEach(k => {
      const A = J['ankle' + k];
      if (!A || A.y <= floor - 4) return;
      const H = J['hip' + k];
      const tgt = { x: A.x, y: floor - 2 };
      const KN = J['knee' + k];
      const cr = (tgt.x - H.x) * (KN.y - H.y) - (tgt.y - H.y) * (KN.x - H.x);
      const sign = cr >= 0 ? 1 : -1;
      const L1 = LEG1, L2 = LEG2;
      const dx = tgt.x - H.x, dy = tgt.y - H.y;
      let d = Math.hypot(dx, dy);
      d = Math.max(Math.abs(L1 - L2) + .8, Math.min(d, L1 + L2 - .8));
      const ang = Math.atan2(dy, dx);
      const cosA = (d * d + L1 * L1 - L2 * L2) / (2 * d * L1);
      const Aa = Math.acos(Math.max(-1, Math.min(1, cosA)));
      const ja = ang + sign * Aa;
      const kn = { x: H.x + Math.cos(ja) * L1, y: H.y + Math.sin(ja) * L1 };
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const an = { x: kn.x + ux * L2, y: kn.y + uy * L2 };
      const shinA = Math.atan2(ux, -uy) * 180 / Math.PI;
      const off = (J['footA' + k] || 0) - (J['shinA' + k] || 0);
      const fa = shinA + off;
      J['knee' + k] = kn;
      J['ankle' + k] = an;
      J['footA' + k] = fa;
      o_setToe(J, k, an, fa);
    });
  }
  function o_setToe(J, k, an, fa) {
    J['toe' + k] = add(an, V(fa), FOOT);
  }

  /* 손이 매트 아래로 내려가면 팔을 접어 매트 위에 올린다 */
  function plantHands(J, floor, side) {
    ['L', 'R'].forEach(k => {
      const H = J['hand' + k];
      if (!H || H.y <= floor - 1) return;
      const R = J['sh' + k];
      const tgt = { x: H.x - (H.x - J['wrist' + k].x) * .35, y: floor - 1.5 };
      const ex = J['elbow' + k];
      const cr = (tgt.x - R.x) * (ex.y - R.y) - (tgt.y - R.y) * (ex.x - R.x);
      const sign = cr >= 0 ? 1 : -1;
      const L1 = ARM1, L2 = ARM2 + 8;
      const dx = tgt.x - R.x, dy = tgt.y - R.y;
      let d = Math.hypot(dx, dy);
      d = Math.max(Math.abs(L1 - L2) + .8, Math.min(d, L1 + L2 - .8));
      const ang = Math.atan2(dy, dx);
      const cosA = (d * d + L1 * L1 - L2 * L2) / (2 * d * L1);
      const Aa = Math.acos(Math.max(-1, Math.min(1, cosA)));
      const ja = ang + sign * Aa;
      const el = { x: R.x + Math.cos(ja) * L1, y: R.y + Math.sin(ja) * L1 };
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const wr = { x: el.x + ux * ARM2, y: el.y + uy * ARM2 };
      J['elbow' + k] = el;
      J['wrist' + k] = wr;
      J['hand' + k] = { x: wr.x + ux * 8, y: wr.y + uy * 8 };
      J['armA' + k] = Math.atan2(el.x - R.x, -(el.y - R.y)) * 180 / Math.PI;
      J['foreA' + k] = Math.atan2(ux, -uy) * 180 / Math.PI;
    });
  }

  /* ---------------- 캐릭터 ---------------- */
  const CAM = new WeakMap();

  function createCharacter(host, prop) {
    const svg = el('svg', { viewBox: '0 0 320 300', class: 'rig-svg', preserveAspectRatio: 'xMidYMid meet' });

    const gBg = el('g', { class: 'rig-bg' });
    const gGuide = el('g', { class: 'guide', 'pointer-events': 'none' });
    const gFarArm = el('g', { class: 'far-arm' });
    const gFarLeg = el('g', { class: 'far-leg' });
    const gBody = el('g', { class: 'body' });
    const gNearLeg = el('g', { class: 'near-leg' });
    const gNearArm = el('g', { class: 'near-arm' });
    const gHead = el('g', { class: 'head' });
    const gPropFront = el('g', { class: 'prop-front' });

    const matBody = el('rect', { fill: C.matBody });
    const matTop = el('rect', { fill: C.matTop });
    const matEdge = el('line', { stroke: C.matEdge, 'stroke-width': 1.8 });
    const shade = el('ellipse', { fill: C.shadow, opacity: .10 });
    gBg.append(matBody, matTop, matEdge, shade);

    svg.append(gBg, gGuide, gFarArm, gFarLeg, gBody, gNearLeg, gNearArm, gHead, gPropFront);

    const gPropBack = el('g', { class: 'prop-back' });
    if (prop) svg.insertBefore(gPropBack, gFarArm);
    const propObj = prop ? buildProp(prop, gPropBack, gPropFront) : null;
    const baseNoGround = !!(host.classList && host.classList.contains('thumb'));

    /* --- 팔·다리 체인 --- */
    function chain(g, w, color) {
      const o = el('path', { fill: 'none', stroke: C.outline, 'stroke-width': w + LW * 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      const f = el('path', { fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      g.append(o, f);
      return {
        set(a, b) {
          const d = 'M' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + 'L' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
          o.setAttribute('d', d); f.setAttribute('d', d);
        },
        fill(c) { f.setAttribute('stroke', c); }
      };
    }

    /* --- 손 --- */
    function handShape(g, color) {
      const gg = el('g', {});
      const palm = el('path', {
        d: 'M-5.2 -4.4 Q-5.2 -7.2 -2.4 -7.2 L4.2 -7.2 Q8.2 -7.2 8.2 -2.6 Q8.2 2 4.2 2 L-2.4 2 Q-5.2 2 -5.2 -0.6 Z',
        fill: color, stroke: C.outline, 'stroke-width': LW, 'stroke-linejoin': 'round'
      });
      const thumb = el('ellipse', { cx: -0.4, cy: -6.6, rx: 3.6, ry: 2.6, fill: color, stroke: C.outline, 'stroke-width': 1.6, transform: 'rotate(-18)' });
      gg.append(palm, thumb);
      g.append(gg);
      return {
        set(at, ang) { gg.setAttribute('transform', 'translate(' + at.x.toFixed(1) + ' ' + at.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')'); },
        fill(c) { palm.setAttribute('fill', c); thumb.setAttribute('fill', c); }
      };
    }

    /* --- 발 --- */
    function footShape(g, color) {
      const gg = el('g', {});
      const side = el('g', {});
      const front = el('g', {});
      const shoe = el('path', {
        d: 'M-7.4 -5.2 L3.6 -5.2 C8.2 -5.2 10.6 -3.6 10.6 -1.8 C10.6 .2 8.6 2.2 4.4 2.2 L-4.4 2.2 C-6.2 2.2 -7.4 1.2 -7.4 -.8 Z',
        fill: color, stroke: C.outline, 'stroke-width': LW, 'stroke-linejoin': 'round'
      });
      const sole = el('path', { d: 'M-6.4 1.4 L8.6 1.4', fill: 'none', stroke: C.sole, 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .8 });
      const cuff = el('path', { d: 'M-7.2 -3.6 L-1.4 -3.6', fill: 'none', stroke: C.sole, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: .55 });
      side.append(shoe, sole, cuff);
      const fshoe = el('path', {
        d: 'M-6.2 -1.4 Q-6.2 -4.4 -3.4 -4.4 L3.4 -4.4 Q6.2 -4.4 6.2 -1.4 L6.2 3.6 Q6.2 7.4 3.4 7.6 L-3.4 7.6 Q-6.2 7.4 -6.2 3.6 Z',
        fill: color, stroke: C.outline, 'stroke-width': LW, 'stroke-linejoin': 'round'
      });
      const fsole = el('path', { d: 'M-4.6 6.2 Q0 7.4 4.6 6.2', fill: 'none', stroke: C.sole, 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .8 });
      const fcuff = el('path', { d: 'M-5.6 -1.6 Q0 -2.8 5.6 -1.6', fill: 'none', stroke: C.sole, 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .5 });
      front.append(fshoe, fsole, fcuff);
      front.style.display = 'none';
      gg.append(side, front);
      g.append(gg);
      return {
        set(at, ang, opt) {
          const isFront = opt && opt.front;
          side.style.display = isFront ? 'none' : '';
          front.style.display = isFront ? '' : 'none';
          if (isFront) {
            gg.setAttribute('transform', 'translate(' + at.x.toFixed(1) + ' ' + at.y.toFixed(1) + ') rotate(' + (ang - 90).toFixed(1) + ')');
          } else {
            gg.setAttribute('transform', 'translate(' + at.x.toFixed(1) + ' ' + at.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
        }
        },
        fill(c) { shoe.setAttribute('fill', c); fshoe.setAttribute('fill', c); }
      };
    }

    /* --- 몸통 --- */
    const neck = chain(gBody, 10.5, C.skin);
    const torso = el('path', { fill: C.shirt, stroke: C.outline, 'stroke-width': LW, 'stroke-linejoin': 'round' });
    const shorts = el('path', { fill: C.pants, stroke: C.outline, 'stroke-width': LW, 'stroke-linejoin': 'round' });
    gBody.append(torso);
    gBody.append(shorts);
    const shortsHi = el('path', { fill: 'none', stroke: '#3C5688', 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .55 });
    gBody.append(shortsHi);

    /* --- 머리 --- */
    const headF = el('g', { class: 'head-front' });
    const headS = el('g', { class: 'head-side' });
    headF.innerHTML = HEAD_FRONT;
    headS.innerHTML = HEAD_SIDE;
    gHead.append(headF, headS);

    /* --- 체인 인스턴스 --- */
    const fuArm = chain(gFarArm, 10, C.shirtFar);
    const ffArm = chain(gFarArm, 8.6, C.skinFar);
    const fHand = handShape(gFarArm, C.skinFar);
    const fThigh = chain(gFarLeg, 11, C.pantsFar);
    const fShin = chain(gFarLeg, 9.6, C.skinFar);
    const fFoot = footShape(gFarLeg, C.shoeFar);

    const nThigh = chain(gNearLeg, 11.6, C.pants);
    const nShin = chain(gNearLeg, 10, C.skin);
    const nFoot = footShape(gNearLeg, C.shoe);

    const nuArm = chain(gNearArm, 10.6, C.shirt);
    const nfArm = chain(gNearArm, 9.2, C.skin);
    const nHand = handShape(gNearArm, C.skin);

    host.appendChild(svg);

    /* --- 그리기 --- */
    function draw(p) {
      const J = fk(p);
      const side = p.view === 'side';
      const face = p.face === -1 ? -1 : 1;

      // 바닥 기준
      const cam = CAM.get(svg) || {};
      const floor = cam.floor != null ? cam.floor : Math.max(J.toeL.y, J.toeR.y, J.ankleL.y, J.ankleR.y) + 2;
      plantFeet(J, floor);
      plantHands(J, floor, side);

      // 뒤쪽 팔·다리 (불투명 + 어두운 음영)
      fuArm.set(J.shL, J.elbowL);
      ffArm.set(J.elbowL, J.wristL);
      fHand.set(J.wristL, J.foreAL);
      fThigh.set(J.hipL, J.kneeL);
      fShin.set(J.kneeL, J.ankleL);
      fFoot.set(J.ankleL, J.footAL, { front: !side });

      // 몸통
      torso.setAttribute('d', roundedPoly(torsoGeom(J, p), 8));
      shorts.setAttribute('d', roundedPoly(shortsGeom(J), 5));
      const sp1 = norm({ x: J.mid.x - J.pelvis.x, y: J.mid.y - J.pelvis.y });
      const q1 = perp(sp1);
      const w0 = add(J.pelvis, sp1, 10.5), w1 = add(J.pelvis, sp1, 13.2);
      shortsHi.setAttribute('d', 'M' + add(w0, q1, -11.5).x.toFixed(1) + ' ' + add(w0, q1, -11.5).y.toFixed(1) +
        'Q' + (J.pelvis.x + sp1.x * 14.6).toFixed(1) + ' ' + (J.pelvis.y + sp1.y * 14.6).toFixed(1) + ' ' +
        add(w1, q1, 11.5).x.toFixed(1) + ' ' + add(w1, q1, 11.5).y.toFixed(1));

      // 앞쪽 다리·팔
      nThigh.set(J.hipR, J.kneeR);
      nShin.set(J.kneeR, J.ankleR);
      nFoot.set(J.ankleR, J.footAR, { front: !side });
      nuArm.set(J.shR, J.elbowR);
      nfArm.set(J.elbowR, J.wristR);
      nHand.set(J.wristR, J.foreAR);

      // 목
      neck.set(J.chest, J.headC);

      // 머리
      headF.style.display = side ? 'none' : '';
      headS.style.display = side ? '' : 'none';
      gHead.setAttribute('transform', 'translate(' + J.headC.x.toFixed(1) + ' ' + J.headC.y.toFixed(1) + ') rotate(' + J.headA.toFixed(1) + ') scale(' + face + ' 1)');

      // 바닥·매트
      const vb = cam.vb;
      const x0 = vb ? vb.x - 40 : -120, x1 = vb ? vb.x + vb.w + 40 : 440;
      const matW = x1 - x0;
      const floorDraw = floor - 4;
      set(matTop, { x: x0, y: floorDraw, width: matW, height: 6 });
      set(matBody, { x: x0, y: floorDraw + 6, width: matW, height: 13 });
      set(matEdge, { x1: x0, y1: floorDraw, x2: x1, y2: floorDraw });
      [matTop, matBody, matEdge].forEach(n => { n.style.display = baseNoGround ? 'none' : ''; });
      // 접지 그림자
      let minX = 1e9, maxX = -1e9, hit = false;
      [J.toeL, J.toeR, J.ankleL, J.ankleR, J.kneeL, J.kneeR, J.pelvis, J.hipL, J.hipR, J.chest, J.mid].forEach(pt => {
        if (pt.y > floor - 11) { minX = Math.min(minX, pt.x); maxX = Math.max(maxX, pt.x); hit = true; }
      });
      if (!hit) { minX = J.pelvis.x - 26; maxX = J.pelvis.x + 26; }
      set(shade, {
        cx: ((minX + maxX) / 2).toFixed(1), cy: (floorDraw + 2).toFixed(1),
        rx: Math.max(16, Math.min(110, (maxX - minX) / 2 + 9)).toFixed(1), ry: 5
      });
      shade.style.display = baseNoGround ? 'none' : '';

      if (propObj) propObj.update(J);
      return J;
    }

    return { svg, draw, fk, guide: gGuide };
  }

  /* ---------------- 카메라 ---------------- */
  const CONTACT = [['toeL', 4], ['toeR', 4], ['ankleL', 4], ['ankleR', 4], ['kneeL', 6], ['kneeR', 6]];
  function groundOf(pose) {
    const J = fk(pose);
    let m = -1e9;
    CONTACT.forEach(([k, r]) => { if (J[k]) m = Math.max(m, J[k].y + r); });
    ['pelvis', 'mid', 'chest'].forEach(k => { m = Math.max(m, J[k].y + 11.5); });
    return m;
  }
  function bounds(pose) {
    const J = fk(pose);
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    for (const k in J) {
      const v = J[k];
      if (!v || typeof v.x !== 'number') continue;
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
      minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    minX -= 10; maxX += 10; minY -= 10; maxY += 10;
    minX = Math.min(minX, J.headC.x - HEADR - 6); maxX = Math.max(maxX, J.headC.x + HEADR + 6);
    minY = Math.min(minY, J.headC.y - HEADR - 6); maxY = Math.max(maxY, J.headC.y + HEADR + 6);
    return { minX, minY, maxX, maxY };
  }

  function fitViewBox(svg, poses, pad, prop, extra) {
    pad = pad === undefined ? 18 : pad;
    let b = { minX: 1e9, minY: 1e9, maxX: -1e9, maxY: -1e9 };
    poses.forEach(p => {
      const q = bounds(p);
      b.minX = Math.min(b.minX, q.minX); b.maxX = Math.max(b.maxX, q.maxX);
      b.minY = Math.min(b.minY, q.minY); b.maxY = Math.max(b.maxY, q.maxY);
      if (prop) propPoints(fk(p), prop).forEach(pt => {
        b.minX = Math.min(b.minX, pt.x); b.maxX = Math.max(b.maxX, pt.x);
        b.minY = Math.min(b.minY, pt.y); b.maxY = Math.max(b.maxY, pt.y);
      });
    });
    (extra || []).forEach(pt => {
      b.minX = Math.min(b.minX, pt.x); b.maxX = Math.max(b.maxX, pt.x);
      b.minY = Math.min(b.minY, pt.y); b.maxY = Math.max(b.maxY, pt.y);
    });
    const floor = groundOf(poses[0]);
    b.maxY = Math.max(b.maxY, floor + 12);
    const W = 320, H = 300, AR = W / H;
    let w = b.maxX - b.minX + pad * 2, h = b.maxY - b.minY + pad * 2;
    if (w / h < AR) w = h * AR; else h = w / AR;
    const cx = (b.minX + b.maxX) / 2, cy = (b.maxY + pad * .6) - h / 2;
    const vb = { x: +(cx - w / 2).toFixed(1), y: +(cy - h / 2).toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1) };
    svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h);
    CAM.set(svg, { floor, vb });
  }

  /* ---------------- 동작 화살표 ---------------- */
  function guideGeom(ex) {
    if (ex.noGuide) return null;
    const seq = ex._seq || ex.poses;
    const A = fk(seq[0]), B = fk(seq[1] || seq[0]);
    let best = null, bestD = 0;
    [['headC', .92], ['chest', 1.05], ['handR', .78], ['wristR', .78], ['kneeR', 1], ['ankleR', .8], ['pelvis', 1.05], ['elbowR', .8]].forEach(([k, w]) => {
      const d = Math.hypot(B[k].x - A[k].x, B[k].y - A[k].y) * w;
      if (d > bestD) { bestD = d; best = k; }
    });
    if (!best || bestD < 13) return null;
    const shift = (J, key) => {
      if (key === 'headC') { const v = V(J.headA); return { x: J.headC.x + v.x * 34, y: J.headC.y + v.y * 34 }; }
      if (key === 'chest') { const v = V(J.spineA + 90); return { x: J.chest.x + v.x * 44, y: J.chest.y + v.y * 44 }; }
      return J[key];
    };
    const sa = shift(A, best), sb = shift(B, best);
    const dx = sb.x - sa.x, dy = sb.y - sa.y, len = Math.hypot(dx, dy);
    if (len < 10) return null;
    const u = { x: dx / len, y: dy / len };
    const center = { x: (A.pelvis.x + A.chest.x + A.headC.x) / 3, y: (A.pelvis.y + A.chest.y + A.headC.y) / 3 };
    let n = perp(u);
    const mx0 = (sa.x + sb.x) / 2, my0 = (sa.y + sb.y) / 2;
    if (dot(n, { x: mx0 - center.x, y: my0 - center.y }) < 0) n = { x: -n.x, y: -n.y };
    const pts = [];
    for (const k in A) if (A[k] && typeof A[k].x === 'number') { pts.push(A[k]); if (B[k]) pts.push(B[k]); }
    const clearance = (nn, off) => {
      const mx = mx0 + nn.x * off, my = my0 + nn.y * off;
      let dmin = 1e9;
      pts.forEach(pt => { dmin = Math.min(dmin, Math.hypot(pt.x - mx, pt.y - my)); });
      return dmin;
    };
    const other = { x: -n.x, y: -n.y };
    if (clearance(other, 40) > clearance(n, 40) + 6) n = other;
    let off = Math.max(26, Math.min(58, 22 + len * .22));
    [off, off + 14, off + 28].some(o => { if (clearance(n, o) > 30) { off = o; return true; } off = o; return false; });
    const a = { x: sa.x - u.x * 6 + n.x * 12, y: sa.y - u.y * 6 + n.y * 12 };
    const b = { x: sb.x + u.x * 10 + n.x * 12, y: sb.y + u.y * 10 + n.y * 12 };
    const ctrl = { x: (sa.x + sb.x) / 2 + n.x * off + u.x * 4, y: (sa.y + sb.y) / 2 + n.y * off + u.y * 4 };
    // 너무 길면 줄이고, 매트 아래로 내려가지 않게 보정
    const alen = Math.hypot(b.x - a.x, b.y - a.y);
    if (alen > 84) {
      const k = 84 / alen, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      a.x = mx + (a.x - mx) * k; a.y = my + (a.y - my) * k;
      b.x = mx + (b.x - mx) * k; b.y = my + (b.y - my) * k;
      ctrl.x = mx + (ctrl.x - mx) * k; ctrl.y = my + (ctrl.y - my) * k;
    }
    const limY = groundOf(seq[0]) - 7;
    [a, b, ctrl].forEach(pt => { if (pt.y > limY) pt.y = limY; });
    const headAng = Math.atan2(b.y - ctrl.y, b.x - ctrl.x) * 180 / Math.PI;
    return { a, b, ctrl, headAng, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, pts: [a, b, ctrl] };
  }

  function drawGuide(ch, ex) {
    const g = guideGeom(ex);
    if (!g || !ch.guide) return;
    const d = 'M' + g.a.x.toFixed(1) + ' ' + g.a.y.toFixed(1) + 'Q' + g.ctrl.x.toFixed(1) + ' ' + g.ctrl.y.toFixed(1) + ' ' + g.b.x.toFixed(1) + ' ' + g.b.y.toFixed(1);
    const halo = el('path', { d, class: 'gpath halo' });
    const line = el('path', { d, class: 'gpath' });
    const head = el('g', { transform: 'translate(' + g.b.x.toFixed(1) + ' ' + g.b.y.toFixed(1) + ') rotate(' + g.headAng.toFixed(1) + ')' });
    head.appendChild(el('path', { d: 'M1 0 L-10 -5 L-10 5 Z', class: 'ghead' }));
    ch.guide.append(halo, line, head);
  }

  function guideExtra(ex) {
    const g = guideGeom(ex);
    if (!g) return null;
    return [g.a, g.b, g.ctrl, { x: g.b.x + Math.cos(g.headAng * Math.PI / 180) * 12, y: g.b.y + Math.sin(g.headAng * Math.PI / 180) * 12 }];
  }

  /* ===================================================================
     생활 소품 (수건 · 생수병 · 식탁 의자 · 벽 · 쿠션)
     =================================================================== */
  const PC = {
    towel: '#7FB6C9', towel2: '#BCDFEC',
    bottle: '#D6EEF8', bottle2: '#8FC3D6', cap: '#3E86A0', label: '#FFFFFF',
    wood: '#CB9F70', wood2: '#AE8457', wood3: '#8E6A45',
    wall: '#EFE1D3', wall2: '#DDC6B2',
    cushion: '#F7B3A8', cushion2: '#DE8E84'
  };
  const pMid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  function propGeom(J, kind) {
    const floor = Math.max(J.toeL.y, J.toeR.y, J.ankleL.y, J.ankleR.y) + 3;
    if (kind === 'towel') {
      return { A: J.handL, B: J.handR, sag: Math.min(16, Math.hypot(J.handR.x - J.handL.x, J.handR.y - J.handL.y) * .2), floor };
    }
    if (kind === 'towelFoot') {
      const h = pMid(J.handL, J.handR);
      const A = pMid(J.ankleR, J.toeR);
      return { A, B: h, sag: Math.min(9, Math.hypot(h.x - A.x, h.y - A.y) * .12), floor };
    }
    if (kind === 'bottle') return { A: J.handL, B: J.handR, floor };
    if (kind === 'wall') {
      const h = pMid(J.handL, J.handR);
      const side = h.x >= J.pelvis.x ? 1 : -1;
      const w = 26;
      const x = side > 0 ? Math.max(h.x + 3, J.pelvis.x + 32) : Math.min(h.x - 3 - w, J.pelvis.x - 32 - w);
      const top = J.headC.y - 46;
      return { x, w, side, edge: side > 0 ? x : x + w, top, bottom: floor + 2, floor };
    }
    if (kind === 'chair') {
      const hx = (J.handL.x + J.handR.x) / 2, hy = (J.handL.y + J.handR.y) / 2;
      const side = hx >= J.pelvis.x ? 1 : -1;
      const seatY = Math.min(hy + 54, floor - 30);
      return { hx, hy, side, seatY, floor, minX: Math.min(hx - 26, hx + 56 * side), maxX: Math.max(hx + 26, hx + 56 * side) };
    }
    if (kind === 'cushion') {
      const c = pMid(J.kneeL, J.kneeR);
      const b = pMid(J.hipL, J.hipR);
      const cx = c.x + (b.x - c.x) * .42, cy = c.y + (b.y - c.y) * .42;
      const ang = Math.atan2(J.kneeR.y - J.hipR.y, J.kneeR.x - J.hipR.x) * 180 / Math.PI + 90;
      const hw = 13.5, hh = 9;
      const pts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => {
        const a = ang * Math.PI / 180;
        return { x: cx + x * Math.cos(a) - y * Math.sin(a), y: cy + x * Math.sin(a) + y * Math.cos(a) };
      });
      return { cx, cy, ang, hw, hh, corners: pts, floor };
    }
    return { floor };
  }

  function propPoints(J, kind) {
    if (!kind) return [];
    const G = propGeom(J, kind);
    if (kind === 'towel' || kind === 'towelFoot') {
      return [G.A, G.B, { x: (G.A.x + G.B.x) / 2, y: (G.A.y + G.B.y) / 2 + G.sag + 6 }];
    }
    if (kind === 'bottle') return [G.A, G.B].reduce((o, p) => o.concat([{ x: p.x - 10, y: p.y - 25 }, { x: p.x + 10, y: p.y + 18 }]), []);
    if (kind === 'wall') return [{ x: G.x - 3, y: G.top }, { x: G.x + G.w + 3, y: G.bottom }];
    if (kind === 'chair') return [{ x: G.minX - 4, y: G.hy - 10 }, { x: G.maxX + 4, y: G.floor + 2 }];
    if (kind === 'cushion') return G.corners;
    return [];
  }

  function buildProp(kind, gb, gf) {
    const mk = (g, tag, attrs) => { const n = el(tag, attrs); g.appendChild(n); return n; };
    if (kind === 'towel' || kind === 'towelFoot') {
      const wrap = el('g', {});
      gf.appendChild(wrap);
      const band = el('path', { fill: PC.towel, stroke: C.outline, 'stroke-width': 1.9, 'stroke-linejoin': 'round' });
      const fold1 = el('path', { fill: 'none', stroke: PC.towel2, 'stroke-width': 1.7, 'stroke-linecap': 'round', opacity: .95 });
      const fold2 = el('path', { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1.2, 'stroke-linecap': 'round', opacity: .45 });
      wrap.append(band, fold1, fold2);
      const ribbon = (A, B, sag, w) => {
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 + sag;
        const top = [], bot = [], mid = [];
        const N = 12;
        for (let i = 0; i <= N; i++) {
          const t = i / N, it = 1 - t;
          const x = it * it * A.x + 2 * it * t * mx + t * t * B.x;
          const y = it * it * A.y + 2 * it * t * my + t * t * B.y;
          const dx = 2 * it * (mx - A.x) + 2 * t * (B.x - mx);
          const dy = 2 * it * (my - A.y) + 2 * t * (B.y - my);
          const l = Math.hypot(dx, dy) || 1;
          const nx = -dy / l * w / 2, ny = dx / l * w / 2;
          top.push({ x: x + nx, y: y + ny });
          bot.push({ x: x - nx, y: y - ny });
          mid.push({ x, y });
        }
        const f = pt => pt.x.toFixed(1) + ' ' + pt.y.toFixed(1);
        return {
          d: 'M' + top.map(f).join('L') + 'L' + bot.reverse().map(f).join('L') + 'Z',
          mid: 'M' + mid.map(f).join('L'),
          top: 'M' + top.map(f).join('L')
        };
      };
      return {
        update(J) {
          const G = propGeom(J, kind), A = G.A, B = G.B;
          let sag = G.sag;
          const hd = J.headC;
          const cym = (A.y + B.y) / 2 + sag;
          if (Math.hypot((A.x + B.x) / 2 - hd.x, cym - hd.y) < HEADR + 12) sag = Math.min(sag, Math.max(0, hd.y - HEADR - 12 - (A.y + B.y) / 2));
          const R = ribbon(A, B, sag, 8.6);
          band.setAttribute('d', R.d);
          fold1.setAttribute('d', R.mid);
          fold2.setAttribute('d', R.top);
          const behind = ((A.y + B.y) / 2) < J.chest.y + 6;
          const target = behind ? gb : gf;
          if (wrap.parentNode !== target) target.appendChild(wrap);
        }
      };
    }
    if (kind === 'bottle') {
      const gs = [mk(gf, 'g', {}), mk(gf, 'g', {})];
      gs.forEach(g => {
        mk(g, 'rect', { x: -6.9, y: -14.9, width: 13.8, height: 27.8, rx: 6, fill: C.outline, opacity: .92 });
        mk(g, 'rect', { x: -6, y: -14, width: 12, height: 26, rx: 5.4, fill: PC.bottle });
        mk(g, 'rect', { x: -6, y: -5, width: 12, height: 9, fill: PC.label, opacity: .95 });
        mk(g, 'rect', { x: -6, y: 1.4, width: 12, height: 2.2, fill: PC.bottle2, opacity: .55 });
        mk(g, 'rect', { x: -3.9, y: -19.8, width: 7.8, height: 7, rx: 2.2, fill: C.outline, opacity: .92 });
        mk(g, 'rect', { x: -3.2, y: -19, width: 6.4, height: 6, rx: 1.6, fill: PC.cap });
      });
      return {
        update(J) {
          gs[0].setAttribute('transform', 'translate(' + J.handL.x.toFixed(1) + ' ' + J.handL.y.toFixed(1) + ')');
          gs[1].setAttribute('transform', 'translate(' + J.handR.x.toFixed(1) + ' ' + J.handR.y.toFixed(1) + ')');
        }
      };
    }
    if (kind === 'wall') {
      const face = mk(gb, 'rect', { fill: PC.wall });
      const seam = mk(gb, 'line', { stroke: '#FFFFFF', 'stroke-width': 2, opacity: .5 });
      const edge = mk(gb, 'line', { stroke: PC.wall2, 'stroke-width': 3, 'stroke-linecap': 'round' });
      const base = mk(gb, 'rect', { fill: PC.wall2, opacity: .6, rx: 3 });
      return {
        update(J) {
          const G = propGeom(J, 'wall');
          set(face, { x: G.x, y: G.top, width: G.w, height: G.bottom - G.top, rx: 7 });
          set(seam, { x1: G.x + 8, y1: G.top, x2: G.x + 8, y2: G.bottom });
          set(edge, { x1: G.edge, y1: G.top, x2: G.edge, y2: G.bottom });
          set(base, { x: G.x, y: G.bottom - 13, width: G.w, height: 13 });
        }
      };
    }
    if (kind === 'chair') {
      const rail = mk(gb, 'rect', { rx: 6, fill: PC.wood, stroke: C.outline, 'stroke-width': 1.8 });
      const post1 = mk(gb, 'line', { stroke: C.outline, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .9 });
      const post2 = mk(gb, 'line', { stroke: C.outline, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .9 });
      const post1b = mk(gb, 'line', { stroke: PC.wood2, 'stroke-width': 7, 'stroke-linecap': 'round' });
      const post2b = mk(gb, 'line', { stroke: PC.wood2, 'stroke-width': 7, 'stroke-linecap': 'round' });
      const seat = mk(gb, 'line', { stroke: PC.wood, 'stroke-width': 12, 'stroke-linecap': 'round' });
      const seatE = mk(gb, 'line', { stroke: C.outline, 'stroke-width': 14.6, 'stroke-linecap': 'round', opacity: .9 });
      mk(gb, 'g', {});
      const leg1 = mk(gb, 'line', { stroke: PC.wood3, 'stroke-width': 6, 'stroke-linecap': 'round' });
      const leg2 = mk(gb, 'line', { stroke: PC.wood3, 'stroke-width': 6, 'stroke-linecap': 'round' });
      const st = (n, a, b) => { set(n, { x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1) }); };
      return {
        update(J) {
          const G = propGeom(J, 'chair'), { hx, hy, side, seatY, floor } = G;
          set(rail, { x: hx - 24, y: hy - 6.5, width: 48, height: 13 });
          st(post1, { x: hx - 17, y: hy }, { x: hx - 17, y: seatY + 2 });
          st(post2, { x: hx + 17, y: hy }, { x: hx + 17, y: seatY + 2 });
          st(post1b, { x: hx - 17, y: hy }, { x: hx - 17, y: seatY + 2 });
          st(post2b, { x: hx + 17, y: hy }, { x: hx + 17, y: seatY + 2 });
          st(seatE, { x: hx - 21 * side, y: seatY }, { x: hx + 52 * side, y: seatY });
          st(seat, { x: hx - 21 * side, y: seatY }, { x: hx + 52 * side, y: seatY });
          st(leg1, { x: hx + 6 * side, y: seatY + 3 }, { x: hx + 6 * side, y: floor });
          st(leg2, { x: hx + 44 * side, y: seatY + 3 }, { x: hx + 44 * side, y: floor });
        }
      };
    }
    if (kind === 'cushion') {
      const g = mk(gf, 'g', {});
      const body = mk(g, 'path', { fill: PC.cushion, stroke: C.outline, 'stroke-width': 1.8, d: 'M-13.5 -4 Q-13.5 -9 -8 -9 L8 -9 Q13.5 -9 13.5 -4 L13.5 4 Q13.5 9 8 9 L-8 9 Q-13.5 9 -13.5 4 Z' });
      mk(g, 'path', { fill: 'none', stroke: PC.cushion2, 'stroke-width': 1.7, 'stroke-linecap': 'round', d: 'M-8 -5 Q0 -2.2 8 -5' });
      return {
        update(J) {
          const G = propGeom(J, 'cushion');
          g.setAttribute('transform', 'translate(' + G.cx.toFixed(1) + ' ' + G.cy.toFixed(1) + ') rotate(' + G.ang.toFixed(1) + ')');
        }
      };
    }
    return { update() { } };
  }

  global.DanbiRig2 = { createCharacter, fk, bounds, fitViewBox, V, add, C, propGeom, propPoints, guideGeom, drawGuide, guideExtra, CAM };
})(window);