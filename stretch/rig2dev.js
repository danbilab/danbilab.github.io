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
        : 96 + (k === 'L' ? -9 : 9) + (p['foot' + k] || 0);
      o['toe' + k] = add(o['ankle' + k], V(fa), FOOT * (p.view === 'side' ? 1 : .86));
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
      const shoe = el('path', {
        d: 'M-7.4 -5.2 L3.6 -5.2 C8.2 -5.2 10.6 -3.6 10.6 -1.8 C10.6 .2 8.6 2.2 4.4 2.2 L-4.4 2.2 C-6.2 2.2 -7.4 1.2 -7.4 -.8 Z',
        fill: color, stroke: C.outline, 'stroke-width': LW, 'stroke-linejoin': 'round'
      });
      const sole = el('path', { d: 'M-6.4 1.4 L8.6 1.4', fill: 'none', stroke: C.sole, 'stroke-width': 1.5, 'stroke-linecap': 'round', opacity: .8 });
      const cuff = el('path', { d: 'M-7.2 -3.6 L-1.4 -3.6', fill: 'none', stroke: C.sole, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: .55 });
      gg.append(shoe, sole, cuff);
      g.append(gg);
      return {
        set(at, ang, sq) {
          gg.setAttribute('transform', 'translate(' + at.x.toFixed(1) + ' ' + at.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')' + (sq ? ' scale(' + sq[0] + ' ' + sq[1] + ')' : ''));
        },
        fill(c) { shoe.setAttribute('fill', c); }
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
      fFoot.set(J.ankleL, J.footAL, side ? null : [1.14, .92]);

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
      nFoot.set(J.ankleR, J.footAR, side ? null : [1.14, .92]);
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
      const floorDraw = floor - 2;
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
    b.maxY = Math.max(b.maxY, floor + 14);
    const W = 320, H = 300, AR = W / H;
    let w = b.maxX - b.minX + pad * 2, h = b.maxY - b.minY + pad * 2;
    if (w / h < AR) w = h * AR; else h = w / AR;
    const cx = (b.minX + b.maxX) / 2, cy = (b.minY + b.maxY) / 2;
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
    [['headC', .95], ['chest', .85], ['handR', 1], ['wristR', .9], ['kneeR', 1], ['ankleR', .8], ['pelvis', 1.05], ['elbowR', .85]].forEach(([k, w]) => {
      const d = Math.hypot(B[k].x - A[k].x, B[k].y - A[k].y) * w;
      if (d > bestD) { bestD = d; best = k; }
    });
    if (!best || bestD < 24) return null;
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
    const off = Math.max(26, Math.min(58, 22 + len * .22));
    const a = { x: sa.x - u.x * 6 + n.x * 12, y: sa.y - u.y * 6 + n.y * 12 };
    const b = { x: sb.x + u.x * 10 + n.x * 12, y: sb.y + u.y * 10 + n.y * 12 };
    const ctrl = { x: (sa.x + sb.x) / 2 + n.x * off + u.x * 4, y: (sa.y + sb.y) / 2 + n.y * off + u.y * 4 };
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
      const x = side > 0 ? J.pelvis.x + 76 : J.pelvis.x - 76 - w;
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
      const edge = mk(gf, 'path', { fill: 'none', stroke: C.outline, 'stroke-width': 12.2, 'stroke-linecap': 'round', opacity: .9 });
      const outer = mk(gf, 'path', { fill: 'none', stroke: PC.towel, 'stroke-width': 9.6, 'stroke-linecap': 'round' });
      const inner = mk(gf, 'path', { fill: 'none', stroke: PC.towel2, 'stroke-width': 4.2, 'stroke-linecap': 'round', opacity: .9 });
      return {
        update(J) {
          const G = propGeom(J, kind), A = G.A, B = G.B;
          const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 + G.sag;
          const d = 'M' + A.x.toFixed(1) + ' ' + A.y.toFixed(1) + 'Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + B.x.toFixed(1) + ' ' + B.y.toFixed(1);
          edge.setAttribute('d', d); outer.setAttribute('d', d); inner.setAttribute('d', d);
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
</script>
<script>
/* ===================================================================
   단비랩 · 집에서 하는 부위별 스트레칭 — 데이터
   =================================================================== */
(function (global) {

  const P = o => Object.assign({
    px: 160, py: 214, rot: 0, s1: 0, s2: 0, neck: 0, face: 1, view: 'front',
    armL: [186, 6], armR: [174, 6],
    legL: [184, 3], legR: [176, 3],
    footL: 0, footR: 0, handL: 0, handR: 0, shrug: 0, belly: 0, farShirt: null
  }, o);

  /* ---------- 자주 쓰는 자세 ---------- */
  const STAND = P({});
  const TILT_L = P({ neck: 30, s2: -4, armL: [190, 4], armR: [172, 6], face: 1 });
  const TILT_R = P({ neck: -30, s2: 4, armL: [188, 6], armR: [170, 4], face: 1 });

  /* ===================================================================
     운동 36가지 (부위별 5개 + 생활 소품 6개)
     =================================================================== */
  const EX = [

    /* ------------------------- 허리 ------------------------- */
    {
      id: 'catcow', cat: 'back', name: '고양이–소 자세', time: 40, sets: 2,
      dose: '2세트 · 천천히 8회 · 세트 사이 15초',
      target: '척추 전체 · 허리 · 등', effect: '굳어 있던 허리와 등을 부드럽게 깨워 척추 주변 긴장을 풀어 줍니다. 앉아서 오래 일한 날 첫 동작으로 좋습니다.',
      breath: '등을 둥글게 말 때 숨을 내쉬고, 배를 내리며 가슴을 펼 때 숨을 들이마십니다.',
      caution: '허리를 크게 꺾지 말고 통증이 없는 범위까지만 움직이세요. 손목이 아프면 주먹을 쥐고 바닥을 짚습니다.',
      steps: [
        '네발 자세로 무릎은 골반 아래, 손은 어깨 아래에 둡니다.',
        '숨을 내쉬며 등을 천장 쪽으로 둥글게 말고 턱을 살짝 당깁니다.',
        '숨을 들이마시며 배를 바닥 쪽으로 내리고 가슴을 앞으로 폅니다.',
        '두 자세를 천천히 번갈아 8회 반복합니다.'
      ],
      tip: '시선은 손끝 쪽을 따라가면 목이 편안합니다.',
      camera: { y: 0, zoom: 1 },
      poses: [
        P({ px: 108, py: 247, rot: 86, s1: -48, s2: 62, neck: 6, view: 'side', face: 1,
            armL: [172, -10], armR: [178, -6], legL: [180, 88], legR: [184, 86], footL: 88, footR: 86 }),
        P({ px: 108, py: 247, rot: 86, s1: 16, s2: -28, neck: -18, view: 'side', face: 1,
            armL: [176, -8], armR: [182, -4], legL: [180, 88], legR: [184, 86], footL: 88, footR: 86 })
      ], cycle: 3400
    },
    {
      id: 'kneehug', cat: 'back', name: '무릎 가슴 당기기', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '허리 아래 · 엉덩이 · 골반', effect: '누워서 무릎을 당기면 허리 아래쪽이 바닥에 붙으면서 긴장이 풀리고, 엉덩이 근육도 함께 이완됩니다.',
      breath: '무릎을 당길 때 숨을 내쉬고, 자세를 유지하며 천천히 숨을 쉬세요. 20초 동안 숨을 참지 않습니다.',
      caution: '무릎에 통증이 있으면 허벅지 뒤를 손으로 받쳐 당기세요. 허리가 아플 때는 범위를 줄여 당깁니다.',
      steps: [
        '등을 대고 누워 무릎을 세우고 발바닥을 바닥에 둡니다.',
        '한쪽 무릎을 두 손으로 잡고 천천히 가슴 쪽으로 당깁니다.',
        '반대쪽 다리는 바닥에 펴 두고 허리를 바닥에 붙입니다.',
        '20초 유지한 뒤 천천히 내려놓고 좌우를 바꿉니다.'
      ],
      tip: '어깨에 힘이 들어가지 않게 목을 바닥에 편안히 둡니다.',
      guide: { at: 'kneeR', r: 34, mode: 'arc' },
      poses: [
        P({ px: 188, py: 254, rot: 270, view: 'side', face: 1, armL: [95, 8], armR: [98, 10],
            legL: [90, 0], legR: [92, 4], neck: 0 }),
        P({ px: 188, py: 254, rot: 270, view: 'side', face: 1, armL: [70, 40], armR: [66, 44],
            legL: [90, 0], legR: [315, 105], footR: 22, neck: 0 })
      ], cycle: 3000
    },
    {
      id: 'bridge', cat: 'back', name: '골반 브릿지', time: 40, sets: 3,
      dose: '3세트 · 12회 · 세트 사이 20초',
      target: '엉덩이 · 허리 · 코어', effect: '엉덩이 근육을 깨워 허리를 받쳐 주는 힘을 기릅니다. 오래 앉아 약해진 엉덩이와 허리 안정에 좋습니다.',
      breath: '골반을 들 때 숨을 내쉬고, 내릴 때 숨을 들이마십니다. 올라간 상태에서 숨을 참지 않습니다.',
      caution: '허리를 과하게 꺾지 말고 엉덩이에 힘을 주어 올립니다. 목과 어깨는 바닥에 붙인 채로 움직이세요.',
      steps: [
        '등을 대고 누워 무릎을 세우고 발을 엉덩이 폭으로 둡니다.',
        '발뒤꿈치로 바닥을 누르며 엉덩이에 힘을 주어 골반을 들어 올립니다.',
        '무릎·골반·어깨가 일직선이 되면 2초 멈춥니다.',
        '천천히 골반을 내리고 12회 반복합니다.'
      ],
      tip: '무릎이 안쪽으로 모이지 않게 발끝과 같은 방향을 유지하세요.',
      guide: { at: 'pelvis', r: 0, mode: 'line' },
      poses: [
        P({ px: 205, py: 258, rot: 264, view: 'side', face: 1, s1: 2, s2: 2, neck: 8,
            armL: [108, 6], armR: [104, 8], legL: [72, 112], legR: [68, 116] }),
        P({ px: 205, py: 236, rot: 224, view: 'side', face: 1, s1: 2, s2: 2, neck: 41,
            armL: [112, 8], armR: [108, 10], legL: [118, 62], legR: [114, 66] })
      ], cycle: 2600
    },
    {
      id: 'birddog', cat: 'back', name: '새–개 자세', time: 40, sets: 2,
      dose: '2세트 · 좌우 각 8회 · 3초 유지',
      target: '허리 · 코어 · 엉덩이', effect: '반대쪽 팔과 다리를 뻗어 몸통을 버티는 힘을 길러 줍니다. 허리가 흔들리지 않게 잡아 주는 코어 운동입니다.',
      breath: '팔과 다리를 뻗을 때 숨을 내쉬고, 돌아올 때 숨을 들이마십니다. 유지하는 동안 편하게 호흡합니다.',
      caution: '허리가 아래로 처지지 않게 배에 힘을 주세요. 손목이 불편하면 주먹을 쥐고 합니다.',
      steps: [
        '네발 자세에서 무릎은 골반 아래, 손은 어깨 아래에 둡니다.',
        '오른팔을 앞으로, 왼쪽 다리를 뒤로 천천히 뻗습니다.',
        '골반이 돌아가지 않게 3초 멈추고 배에 힘을 유지합니다.',
        '천천히 돌아와 반대쪽도 같은 방법으로 반복합니다.'
      ],
      tip: '뻗은 손끝과 발끝이 멀어지는 느낌으로 길게 늘여 주세요.',
      guide: { at: 'handR', r: 40, mode: 'arc' },
      poses: [
        P({ px: 110, py: 236, rot: 90, view: 'side', face: 1, neck: -84,
            armL: [172, -22], armR: [176, -18], legL: [180, 86], legR: [184, 82], footL: 88, footR: 86 }),
        P({ px: 110, py: 236, rot: 90, view: 'side', face: 1, s1: -8, s2: -5, neck: -76,
            armL: [172, -22], armR: [50, 4], legL: [262, 8], legR: [184, 82], footL: 88, footR: 86 })
      ], cycle: 3200
    },
    {
      id: 'child', cat: 'back', name: '어린이 자세', time: 45, sets: 2,
      dose: '2세트 · 40초 유지 · 세트 사이 15초',
      target: '허리 · 등 · 어깨', effect: '무릎을 꿇고 상체를 숙여 허리와 등을 길게 늘여 줍니다. 하루의 긴장을 내려놓는 마무리 동작으로 좋습니다.',
      breath: '숨을 들이마시며 등을 넓게, 내쉬며 허리를 더 길게 늘입니다. 40초 동안 천천히 호흡합니다.',
      caution: '무릎이 아프면 무릎 아래에 수건을 받치세요. 머리를 바닥에 대지 않아도 됩니다.',
      steps: [
        '무릎을 꿇고 앉아 엉덩이를 뒤꿈치에 붙입니다.',
        '상체를 천천히 앞으로 숙이며 두 팔을 앞으로 길게 뻗습니다.',
        '이마를 바닥이나 손등에 대고 허리를 길게 늘입니다.',
        '40초 유지한 뒤 천천히 상체를 일으킵니다.'
      ],
      tip: '엉덩이가 들리면 무릎 아래 수건을 받쳐 주세요.',
      guide: { at: 'chest', mode: 'curve', bow: 26 },
      poses: [
        P({ px: 150, py: 240, rot: 90, view: 'side', face: 1, s1: 10, s2: 6, neck: -16,
            armL: [97, 5], armR: [93, 3], legL: [178, 92], legR: [182, 88], footL: 90, footR: 88 }),
        P({ px: 148, py: 242, rot: 90, view: 'side', face: 1, s1: 16, s2: 10, neck: -22,
            armL: [95, 2], armR: [91, 2], legL: [178, 92], legR: [182, 88], footL: 90, footR: 88 })
      ], cycle: 4200
    },

    /* ------------------------- 목·어깨 ------------------------- */
    {
      id: 'neckside', cat: 'neck', name: '목 좌우로 기울이기', time: 30, sets: 3,
      dose: '3세트 · 좌우 각 15초 유지',
      target: '목 옆 · 승모근', effect: '목 옆 근육을 늘여 주어 뻣뻣한 목과 어깨 뭉침을 풀어 줍니다. 화면을 오래 볼 때 쉬는 시간에 하기 좋습니다.',
      breath: '기울일 때 숨을 내쉬고, 유지하며 천천히 숨을 들이마시고 내쉽니다.',
      caution: '목을 절대 돌리거나 힘으로 당기지 마세요. 어지러우면 즉시 멈추고 편한 자세를 취합니다.',
      steps: [
        '등을 펴고 앉거나 서서 어깨에 힘을 뺍니다.',
        '숨을 내쉬며 머리를 오른쪽으로 천천히 기울입니다.',
        '왼쪽 어깨가 들리지 않게 두고 15초 유지합니다.',
        '천천히 돌아와 왼쪽도 같은 방법으로 반복합니다.'
      ],
      tip: '반대쪽 어깨를 살짝 아래로 눌러 주면 더 시원합니다.',
      guide: { at: 'head', r: 34, mode: 'arc' },
      poses: [
        P({ neck: 4, s2: 0, armL: [188, 6], armR: [172, 6] }),
        P({ neck: 32, s2: -6, armL: [192, 4], armR: [170, 8] })
      ], cycle: 4200, seq: 'alt'
    },
    {
      id: 'chintuck', cat: 'neck', name: '턱 당기기', time: 35, sets: 3,
      dose: '3세트 · 10회 · 3초 유지',
      target: '목 앞 · 깊은 목 굽힘근', effect: '거북목 자세로 앞으로 나온 머리를 제자리로 되돌리는 힘을 기릅니다. 목 뒤 통증과 두통 완화에 도움이 됩니다.',
      breath: '턱을 당길 때 숨을 내쉬고, 3초 유지하며 숨을 편하게 쉬고, 돌아올 때 숨을 들이마십니다.',
      caution: '고개를 숙이는 것이 아니라 턱을 뒤로 미는 동작입니다. 목에 힘을 주어 세게 누르지 마세요.',
      steps: [
        '등을 펴고 앉아 시선은 정면을 봅니다.',
        '턱을 살짝 아래로 당기며 머리를 뒤로 밀어 넣습니다.',
        '목 뒤가 길어지는 느낌으로 3초 멈춥니다.',
        '천천히 원래 자리로 돌아와 10회 반복합니다.'
      ],
      tip: '벽에 뒤통수를 살짝 대고 하면 느낌이 더 정확합니다.',
      guide: { at: 'head', r: 40, mode: 'slide' },
      poses: [
        P({ view: 'side', neck: 12, s2: 2, armL: [186, 8], armR: [174, 8] }),
        P({ view: 'side', neck: -14, s2: -3, armL: [190, 6], armR: [178, 6], px: 162 })
      ], cycle: 2800
    },
    {
      id: 'shrug', cat: 'neck', name: '어깨 으쓱·돌리기', time: 30, sets: 2,
      dose: '2세트 · 10회 · 천천히',
      target: '어깨 · 승모근 · 견갑', effect: '어깨를 올렸다 내리며 승모근의 긴장을 풀고, 어깨 관절 주변을 부드럽게 움직여 줍니다.',
      breath: '어깨를 올릴 때 숨을 들이마시고, 내릴 때 길게 내쉽니다.',
      caution: '어깨를 귀까지 세게 올리지 말고 편하게 올립니다. 목에 힘이 들어가면 잠시 쉬세요.',
      steps: [
        '등을 펴고 서서 팔을 몸 옆에 자연스럽게 둡니다.',
        '숨을 들이마시며 어깨를 귀 쪽으로 올립니다.',
        '숨을 내쉬며 어깨를 훅 내리고 힘을 뺍니다.',
        '천천히 10회 반복한 뒤 어깨를 뒤로 돌립니다.'
      ],
      tip: '어깨를 내릴 때 팔이 길어지는 느낌을 의식하세요.',
      guide: { at: 'chest', mode: 'curve', bow: 22 },
      poses: [
        P({ shrug: 0, armL: [184, 8], armR: [176, 8] }),
        P({ shrug: 15, armL: [196, 12], armR: [164, 12], neck: -6 })
      ], cycle: 2400
    },
    {
      id: 'wing', cat: 'neck', name: '날개뼈 모으기', time: 35, sets: 2,
      dose: '2세트 · 12회 · 3초 유지',
      target: '날개뼈 주변 · 등 · 어깨 뒤', effect: '굽은 등을 펴고 날개뼈를 모아 주는 근육을 깨워 어깨 앞쪽의 뭉침을 줄여 줍니다.',
      breath: '팔을 벌리며 숨을 들이마시고, 날개뼈를 모으며 숨을 내쉽니다.',
      caution: '어깨가 으쓱 올라가지 않게 합니다. 팔을 너무 세게 뒤로 보내지 마세요.',
      steps: [
        '팔꿈치를 옆으로 들고 손은 어깨 높이에 둡니다.',
        '팔꿈치를 그대로 두고 양팔을 옆으로 넓게 벌립니다.',
        '날개뼈를 가운데로 모으듯 등을 조이고 3초 유지합니다.',
        '천천히 앞으로 돌아와 12회 반복합니다.'
      ],
      tip: '가슴을 살짝 들어 올리면 등 근육이 더 잘 느껴집니다.',
      guide: { at: 'handR', r: 36, mode: 'arc' },
      poses: [
        P({ armL: [96, 86], armR: [86, 86], handL: -20, handR: 20 }),
        P({ armL: [126, 74], armR: [58, 74], s2: -4, handL: -30, handR: 30 })
      ], cycle: 2800
    },
    {
      id: 'trap', cat: 'neck', name: '승모근 스트레칭', time: 40, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '목 뒤 · 승모근 · 어깨', effect: '손으로 머리를 살짝 도와 목 옆과 승모근을 길게 늘여 줍니다. 목이 자주 뻐근한 분께 좋습니다.',
      breath: '기울일 때 숨을 내쉬고, 유지하며 천천히 숨을 들이마시고 내쉽니다.',
      caution: '손으로 머리를 당기지 말고 무게만 살짝 얹습니다. 팔이 저리면 바로 멈추세요.',
      steps: [
        '등을 펴고 앉아 오른손을 머리 왼쪽 위에 살짝 얹습니다.',
        '머리를 오른쪽 어깨 쪽으로 기울이며 목을 늘입니다.',
        '왼쪽 어깨를 떨어뜨리고 20초 유지합니다.',
        '천천히 돌아와 반대쪽도 같은 방법으로 합니다.'
      ],
      tip: '시선은 살짝 아래를 보면 목 옆이 더 길어집니다.',
      guide: { at: 'head', r: 34, mode: 'arc' },
      poses: [
        P({ neck: 6, armL: [206, 8], armR: [168, 100] }),
        P({ neck: 34, s2: -6, armL: [210, 6], armR: [150, 116], handR: -40 })
      ], cycle: 4200, seq: 'alt'
    },

    /* ------------------------- 키 성장 ------------------------- */
    {
      id: 'reach', cat: 'grow', name: '하늘로 쭉 뻗기', time: 30, sets: 3,
      dose: '3세트 · 20초 유지 · 세트 사이 15초',
      target: '전신 · 척추 · 어깨', effect: '팔끝과 발끝을 반대 방향으로 길게 늘여 척추를 바로 세우고 몸 전체를 깨워 줍니다.',
      breath: '숨을 들이마시며 위로 길게 뻗고, 내쉬며 힘을 뺍니다.',
      caution: '어깨에 힘이 들어가면 팔을 살짝 굽혀도 됩니다. 발끝으로 서 있을 때 균형을 잡으세요.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '양팔을 위로 뻗어 손끝을 하늘로 향하게 합니다.',
        '발뒤꿈치를 살짝 들어 몸을 위로 길게 늘입니다.',
        '20초 유지한 뒤 천천히 내려옵니다.'
      ],
      tip: '갈비뼈가 들리지 않게 배에 힘을 살짝 주세요.',
      guide: { at: 'handR', r: 36, mode: 'arc' },
      poses: [
        P({ armL: [58, 10], armR: [-52, 10], legL: [183, 3], legR: [177, 3] }),
        P({ armL: [44, 6], armR: [-38, 6], legL: [181, 2], legR: [179, 2], py: 206, footL: 24, footR: 24, s2: -4 })
      ], cycle: 4000
    },
    {
      id: 'cobra', cat: 'grow', name: '코브라 자세', time: 35, sets: 2,
      dose: '2세트 · 15초 유지 · 세트 사이 15초',
      target: '척추 · 가슴 · 허리 앞', effect: '엎드려 상체를 들어 올려 척추를 뒤로 펴 줍니다. 굽은 자세로 굳은 가슴과 배 앞쪽을 늘여 줍니다.',
      breath: '상체를 들 때 숨을 들이마시고, 내려놓을 때 천천히 내쉽니다.',
      caution: '허리에 통증이 있으면 팔꿈치를 구부린 낮은 자세로 합니다. 목을 꺾지 마세요.',
      steps: [
        '엎드려 누워 다리를 어깨너비로 두고 발등을 바닥에 댑니다.',
        '손바닥을 가슴 옆에 짚고 팔꿈치를 몸쪽으로 모읍니다.',
        '숨을 들이마시며 가슴을 천천히 들어 올립니다.',
        '15초 유지한 뒤 천천히 가슴을 내립니다.'
      ],
      tip: '어깨는 귀에서 멀어지게, 가슴은 앞으로 밀지 말고 위로 들어 올립니다.',
      guide: { at: 'chest', mode: 'curve', bow: 24 },
      poses: [
        P({ px: 190, py: 262, rot: 90, view: 'side', face: 1, s1: 0, s2: 0, neck: -10,
            armL: [165, -20], armR: [160, -24], legL: [268, 0], legR: [272, 0], footL: 90, footR: 90 }),
        P({ px: 190, py: 262, rot: 90, view: 'side', face: 1, s1: -20, s2: -18, neck: -40,
            armL: [168, -34], armR: [164, -38], legL: [268, 0], legR: [272, 0], footL: 90, footR: 90 })
      ], cycle: 4600
    },
    {
      id: 'hang', cat: 'grow', name: '매달려 길게 늘어나기', time: 35, sets: 3,
      dose: '3세트 · 20초 매달리기',
      target: '어깨 · 척추 · 옆구리', effect: '팔을 위로 뻗어 매달리듯 체중을 실으면 척추가 압박에서 벗어나 길게 늘어납니다. 성장기 아이들에게 좋은 동작입니다.',
      breath: '숨을 내쉬며 몸을 아래로 길게 늘리고, 유지하며 편하게 호흡합니다.',
      caution: '매달릴 곳이 없으면 팔만 위로 뻗어도 좋습니다. 어깨가 아프면 무리하지 마세요.',
      steps: [
        '문틀이나 철봉을 두 손으로 어깨너비보다 넓게 잡습니다.',
        '숨을 내쉬며 몸을 아래로 축 늘어뜨립니다.',
        '발은 바닥에 살짝 대고도 좋습니다. 20초 유지합니다.',
        '천천히 내려와 어깨를 돌려 풀어 줍니다.'
      ],
      tip: '어깨에 힘을 빼고 팔이 길어진다는 느낌에 집중하세요.',
      guide: { at: 'chest', mode: 'curve', bow: 22 },
      poses: [
        P({ armL: [-14, 2], armR: [14, 2], py: 208, footL: 26, footR: 26, legL: [182, 2], legR: [178, 2] }),
        P({ armL: [-10, 0], armR: [10, 0], py: 214, footL: 12, footR: 12, legL: [184, 4], legR: [176, 4], neck: 0, s2: 4 })
      ], cycle: 4400
    },
    {
      id: 'legraise', cat: 'grow', name: '누워 다리 뻗기', time: 40, sets: 2,
      dose: '2세트 · 좌우 각 10회',
      target: '복부 · 허벅지 뒤 · 허리', effect: '누워 다리를 들어 올리며 복부와 허벅지 뒤를 함께 늘여 줍니다. 허리를 바닥에 붙여 코어도 함께 단련됩니다.',
      breath: '다리를 들 때 숨을 내쉬고, 내릴 때 숨을 들이마십니다.',
      caution: '허리가 뜨면 반대쪽 무릎을 세워 바닥을 지지하세요. 다리 각도는 70~80도까지만 합니다.',
      steps: [
        '등을 대고 누워 두 다리를 길게 뻗습니다.',
        '한쪽 다리를 천천히 위로 들어 올립니다.',
        '무릎을 편 채 하늘을 향해 3초 멈춥니다.',
        '천천히 내리고 좌우를 번갈아 10회씩 합니다.'
      ],
      tip: '발끝을 하늘로 세우면 허벅지 뒤가 더 잘 늘어납니다.',
      guide: { at: 'kneeR', r: 36, mode: 'arc' },
      poses: [
        P({ px: 190, py: 254, rot: 270, view: 'side', face: 1, armL: [95, 8], armR: [98, 8],
            legL: [90, 0], legR: [86, 2], neck: 0 }),
        P({ px: 190, py: 254, rot: 270, view: 'side', face: 1, armL: [95, 8], armR: [98, 8],
            legL: [90, 0], legR: [352, 0], footR: 8, neck: 0 })
      ], cycle: 3000
    },
    {
      id: 'jump', cat: 'grow', name: '제자리 점프', time: 30, sets: 3,
      dose: '3세트 · 15회 · 세트 사이 30초',
      target: '전신 · 다리 · 종아리', effect: '가볍게 제자리 점프를 하면 뼈에 자극이 전해지고 다리 힘이 길러집니다. 키 성장 운동의 대표 동작입니다.',
      breath: '점프 전 숨을 들이마시고, 착지하며 숨을 내쉽니다.',
      caution: '무릎이 아프거나 체중이 실리기 부담되면 발뒤꿈치만 살짝 들었다 놓으세요. 바닥은 미끄럽지 않은 곳에서 합니다.',
      steps: [
        '두 발을 어깨너비로 벌리고 서서 배에 힘을 줍니다.',
        '무릎을 살짝 굽히며 팔을 뒤로 보냅니다.',
        '팔을 위로 뻗으며 가볍게 제자리에서 점프합니다.',
        '무릎을 살짝 굽혀 부드럽게 착지하고 15회 반복합니다.'
      ],
      tip: '착지 소리가 조용할수록 무릎에 무리가 가지 않습니다.',
      guide: { at: 'pelvis', r: 0, mode: 'line' },
      poses: [
        P({ py: 220, armL: [164, 40], armR: [196, 40], legL: [172, 16], legR: [188, 16], s1: 6, neck: -6 }),
        P({ py: 176, armL: [-4, 6], armR: [4, 6], legL: [178, 6], legR: [182, 6], footL: 30, footR: 30, s1: -2, neck: 6 })
      ], cycle: 1000
    },

    /* ------------------------- 다리·무릎 ------------------------- */
    {
      id: 'squat', cat: 'legs', name: '스쿼트', time: 40, sets: 3,
      dose: '3세트 · 12회 · 세트 사이 20초',
      target: '허벅지 · 엉덩이 · 무릎', effect: '앉았다 일어나며 허벅지 앞과 엉덩이를 강화해 무릎과 허리를 안정시킵니다. 하체 혈액순환에도 좋습니다.',
      breath: '앉을 때 숨을 들이마시고, 일어날 때 숨을 내쉽니다.',
      caution: '무릎이 발끝보다 앞으로 나가지 않게 하세요. 무릎 통증이 있으면 의자에 앉았다 일어나는 동작으로 바꿉니다.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '엉덩이를 뒤로 빼며 의자에 앉듯 천천히 내려갑니다.',
        '허벅지가 바닥과 평행이 되면 잠시 멈춥니다.',
        '발바닥으로 바닥을 밀며 일어나 12회 반복합니다.'
      ],
      tip: '시선은 정면, 가슴은 들고 등은 곧게 유지하세요.',
      guide: { at: 'kneeR', r: 38, mode: 'arc' },
      poses: [
        P({ px: 160, py: 212, rot: 0, view: 'side', face: 1, s1: 8, s2: 4, neck: -6,
            armL: [120, 20], armR: [124, 16], legL: [176, 4], legR: [180, 4] }),
        P({ px: 150, py: 244, rot: 0, view: 'side', face: 1, s1: 20, s2: 6, neck: -14,
            armL: [78, 24], armR: [82, 20], legL: [128, 60], legR: [124, 64], footL: 6, footR: 6 })
      ], cycle: 2600
    },
    {
      id: 'calf', cat: 'legs', name: '종아리 벽 스트레칭', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '종아리 · 아킬레스건 · 발목', effect: '발목을 늘여 종아리의 뭉침과 부기를 줄여 줍니다. 오래 서 있거나 걸은 날 다리 피로에 좋습니다.',
      breath: '앞으로 기울일 때 숨을 내쉬고, 유지하며 천천히 호흡합니다.',
      caution: '뒤쪽 발뒤꿈치가 바닥에서 떨어지지 않게 하세요. 발목이 아프면 범위를 줄입니다.',
      steps: [
        '벽을 마주 보고 두 손을 벽에 짚습니다.',
        '오른발을 한 걸음 뒤로 보내 발뒤꿈치를 바닥에 붙입니다.',
        '앞무릎을 굽히며 몸을 벽 쪽으로 천천히 기울입니다.',
        '뒤 종아리가 늘어나면 20초 유지하고 좌우를 바꿉니다.'
      ],
      tip: '뒤쪽 발끝을 정면으로 두면 종아리 바깥까지 시원하게 늘어납니다.',
      guide: { at: 'pelvis', r: 0, mode: 'line' },
      poses: [
        P({ px: 170, py: 214, view: 'side', s1: 6, s2: 2, neck: -4, armL: [108, 12], armR: [108, 12],
            legL: [152, 24], legR: [188, 2] }),
        P({ px: 160, py: 220, view: 'side', s1: 16, s2: 4, neck: -8, armL: [102, 8], armR: [102, 8],
            legL: [146, 32], legR: [194, 0], footR: 12 })
      ], cycle: 3800
    },
    {
      id: 'quad', cat: 'legs', name: '허벅지 앞 스트레칭', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '허벅지 앞 · 무릎 앞 · 골반 앞', effect: '발목을 잡아 허벅지 앞을 늘여 줍니다. 앉아 있는 시간이 길어 짧아진 허벅지 앞을 풀어 줍니다.',
      breath: '발을 잡아당길 때 숨을 내쉬고, 유지하며 편하게 호흡합니다.',
      caution: '무릎이 아프면 발목 대신 수건을 걸어 잡으세요. 허리를 꺾지 말고 골반을 아래로 내립니다.',
      steps: [
        '한 손을 벽에 짚고 한쪽 다리로 섭니다.',
        '반대쪽 발목을 뒤로 잡습니다.',
        '무릎을 붙이고 골반을 살짝 아래로 내립니다.',
        '허벅지 앞이 늘어나면 20초 유지 후 좌우를 바꿉니다.'
      ],
      tip: '배꼽을 당기고 엉덩이에 힘을 주면 허리가 편합니다.',
      guide: { at: 'kneeR', r: 34, mode: 'arc' },
      poses: [
        P({ px: 168, py: 210, view: 'side', s1: 4, armL: [100, 14], armR: [150, 20],
            legL: [180, 2], legR: [178, 4] }),
        P({ px: 168, py: 214, view: 'side', s1: 6, neck: -4, armL: [100, 14], armR: [212, 62],
            legL: [180, 2], legR: [184, 112], footR: 20 })
      ], cycle: 3600
    },
    {
      id: 'sideraise', cat: 'legs', name: '옆으로 다리 들기', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 15회',
      target: '엉덩이 옆 · 허벅지 바깥', effect: '옆으로 다리를 들어 엉덩이 옆 근육을 강화합니다. 골반을 안정시키고 다리 붓기를 줄이는 데 도움이 됩니다.',
      breath: '다리를 들 때 숨을 내쉬고, 내릴 때 숨을 들이마십니다.',
      caution: '상체가 기울지 않게 벽을 짚고 하세요. 발끝은 정면을 향하게 둡니다.',
      steps: [
        '옆으로 서서 한 손을 벽에 짚습니다.',
        '몸을 곧게 유지하고 바깥쪽 다리를 옆으로 듭니다.',
        '발끝이 앞을 향한 채로 2초 멈춥니다.',
        '천천히 내리고 15회 반복한 뒤 반대쪽도 합니다.'
      ],
      tip: '다리를 높이 드는 것보다 몸이 흔들리지 않는 것이 중요합니다.',
      guide: { at: 'kneeR', r: 36, mode: 'arc' },
      poses: [
        P({ armL: [150, 20], armR: [30, 10], legL: [186, 4], legR: [176, 4] }),
        P({ armL: [150, 20], armR: [26, 8], legL: [186, 4], legR: [136, 4], s2: -4, neck: -4 })
      ], cycle: 2400
    },
    {
      id: 'legsup', cat: 'legs', name: '다리 벽에 올리기', time: 45, sets: 1,
      dose: '1세트 · 3분까지 유지 (처음엔 1분)',
      target: '다리 전체 · 발목 · 무릎 뒤', effect: '다리를 심장보다 높게 올려 다리에 고인 피와 붓기를 빼 줍니다. 하루 종일 서 있거나 앉아 있었던 날 저녁에 좋습니다.',
      breath: '편안하게 코로 숨쉬고 내쉬며, 몸의 힘을 모두 내려놓습니다.',
      caution: '어지럽거나 발이 저리면 다리를 내리고 잠시 누워 있으세요. 허리가 불편하면 엉덩이 아래에 쿠션을 받칩니다.',
      steps: [
        '벽 옆에 누워 엉덩이를 벽에 가깝게 붙입니다.',
        '두 다리를 벽에 올려 하늘을 향하게 합니다.',
        '팔은 몸 옆에 두고 어깨 힘을 뺍니다.',
        '1분부터 시작해 3분까지 천천히 늘립니다.'
      ],
      tip: '발끝을 살짝 흔들어 주면 저림이 줄어듭니다.',
      guide: { at: 'kneeR', r: 34, mode: 'arc' },
      poses: [
        P({ px: 186, py: 256, rot: 270, view: 'side', face: 1, s1: 0, s2: 0, neck: 0,
            armL: [95, 8], armR: [98, 8], legL: [356, 2], legR: [4, 2], footL: 8, footR: 8 }),
        P({ px: 186, py: 256, rot: 270, view: 'side', face: 1, s1: 0, s2: 0, neck: 0,
            armL: [95, 8], armR: [98, 8], legL: [2, 3], legR: [358, 1], footL: 14, footR: 4 })
      ], cycle: 4000
    },

    /* ------------------------- 팔·손목 ------------------------- */
    {
      id: 'wrist', cat: 'arms', name: '손목 앞뒤로 굽히기', time: 30, sets: 2,
      dose: '2세트 · 좌우 각 10회 · 3초 유지',
      target: '손목 · 팔뚝 · 손가락', effect: '손목을 앞뒤로 부드럽게 굽혀 팔뚝의 긴장을 풀고 손목 통증과 저림을 예방합니다. 키보드·휴대폰 사용이 많은 분께 좋습니다.',
      breath: '손목을 굽힐 때 숨을 내쉬고, 돌아올 때 숨을 들이마십니다.',
      caution: '통증이 느껴지는 방향으로는 끝까지 굽히지 마세요. 저림이 심하면 바로 멈춥니다.',
      steps: [
        '팔을 앞으로 뻗어 손바닥을 위로 향하게 합니다.',
        '반대손으로 손가락을 잡아 아래로 천천히 당깁니다.',
        '3초 유지한 뒤 손목을 위로 굽혀 손등 쪽을 늘입니다.',
        '앞뒤를 번갈아 10회 반복하고 반대쪽도 합니다.'
      ],
      tip: '팔꿈치를 편 상태로 하면 팔뚝까지 늘어납니다.',
      guide: { at: 'handR', r: 30, mode: 'arc' },
      poses: [
        P({ armL: [82, 6], armR: [78, 6], handL: -70, handR: -70, s2: 2 }),
        P({ armL: [82, 6], armR: [78, 6], handL: 60, handR: 60, s2: 2 })
      ], cycle: 2400
    },
    {
      id: 'chestopen', cat: 'arms', name: '팔 벌려 가슴 열기', time: 35, sets: 2,
      dose: '2세트 · 15초 유지 · 세트 사이 10초',
      target: '가슴 · 어깨 앞 · 팔 안쪽', effect: '양팔을 크게 벌려 가슴을 펴면 굽은 어깨와 뭉친 가슴이 열리고 숨이 편해집니다.',
      breath: '팔을 벌리며 숨을 들이마시고, 유지하며 천천히 내쉽니다.',
      caution: '어깨가 아프면 팔을 낮게 벌립니다. 허리를 꺾지 말고 가슴만 엽니다.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '양팔을 옆으로 넓게 벌려 손바닥을 앞으로 향합니다.',
        '가슴을 앞으로 열고 날개뼈를 모아 15초 유지합니다.',
        '천천히 팔을 내려 어깨를 풀어 줍니다.'
      ],
      tip: '시선은 정면, 턱은 살짝 당겨 목이 꺾이지 않게 하세요.',
      guide: { at: 'handR', r: 40, mode: 'arc' },
      poses: [
        P({ armL: [92, 20], armR: [88, 20], s2: 4, neck: 2 }),
        P({ armL: [116, 6], armR: [64, 6], s2: -8, neck: -4, handL: -10, handR: 10 })
      ], cycle: 3600
    },
    {
      id: 'armcircle', cat: 'arms', name: '어깨 크게 돌리기', time: 35, sets: 2,
      dose: '2세트 · 앞뒤 각 10바퀴',
      target: '어깨 관절 · 견갑 · 팔', effect: '어깨를 크게 원으로 돌려 관절 주변을 부드럽게 하고, 굳은 어깨와 팔 저림을 풀어 줍니다.',
      breath: '숨을 참지 말고 원을 그리며 자연스럽게 들이마시고 내쉽니다.',
      caution: '빠르게 돌리지 말고 천천히 크게 돌립니다. 어깨에서 소리가 나고 아프면 작게 합니다.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '양팔을 옆으로 쭉 뻗습니다.',
        '팔을 앞에서 위로, 뒤로 보내며 큰 원을 그립니다.',
        '앞으로 10바퀴, 뒤로 10바퀴 천천히 돌립니다.'
      ],
      tip: '손끝으로 벽을 그린다는 느낌으로 크게 돌리세요.',
      guide: { at: 'handR', r: 42, mode: 'arc' },
      poses: [
        P({ armL: [90, 0], armR: [90, 0] }),
        P({ armL: [45, 0], armR: [45, 0] }),
        P({ armL: [0, 0], armR: [0, 0] }),
        P({ armL: [315, 0], armR: [315, 0] }),
        P({ armL: [270, 0], armR: [270, 0] }),
        P({ armL: [225, 0], armR: [225, 0] }),
        P({ armL: [180, 0], armR: [180, 0] }),
        P({ armL: [135, 0], armR: [135, 0] })
      ], cycle: 4800, linear: true
    },
    {
      id: 'finger', cat: 'arms', name: '손가락 깍지 펴기', time: 30, sets: 3,
      dose: '3세트 · 10회 · 3초 유지',
      target: '손가락 · 손바닥 · 손목', effect: '손가락을 깍지 끼고 펴 주면 손바닥 근육과 손목이 부드러워지고 손 저림이 줄어듭니다.',
      breath: '손을 앞으로 밀 때 숨을 내쉬고, 돌아올 때 숨을 들이마십니다.',
      caution: '손가락을 세게 젖히지 마세요. 관절이 아프면 손목만 가볍게 돌립니다.',
      steps: [
        '양손 손가락을 깍지 끼고 가슴 앞에 둡니다.',
        '손바닥이 앞으로 향하게 하며 팔을 쭉 뻗습니다.',
        '손가락 사이가 벌어지도록 3초 유지합니다.',
        '천천히 돌아와 10회 반복합니다.'
      ],
      tip: '어깨가 올라가지 않게 팔만 앞으로 밀어 주세요.',
      guide: { at: 'handR', r: 26, mode: 'arc' },
      poses: [
        P({ armL: [60, 88], armR: [120, 88], handL: -20, handR: 20, s2: 3 }),
        P({ armL: [84, 4], armR: [96, 4], handL: -6, handR: 6, s2: 2 })
      ], cycle: 2600
    },
    {
      id: 'triceps', cat: 'arms', name: '팔 뒤쪽 스트레칭', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '팔 뒤 · 어깨 · 겨드랑이', effect: '팔꿈치를 굽혀 팔 뒤쪽을 늘여 줍니다. 팔을 많이 쓰는 분, 어깨가 뻐근한 분께 좋습니다.',
      breath: '팔꿈치를 당길 때 숨을 내쉬고, 유지하며 천천히 호흡합니다.',
      caution: '팔꿈치를 세게 누르지 마세요. 어깨가 아프면 손을 머리에 대기만 해도 좋습니다.',
      steps: [
        '오른팔을 위로 들어 팔꿈치를 굽혀 손을 등 뒤로 보냅니다.',
        '왼손으로 오른쪽 팔꿈치를 살짝 잡습니다.',
        '왼손으로 부드럽게 당기며 20초 유지합니다.',
        '천천히 풀고 반대쪽도 같은 방법으로 합니다.'
      ],
      tip: '갈비뼈가 들리지 않게 배에 힘을 살짝 주세요.',
      guide: { at: 'elbowR', r: 30, mode: 'arc' },
      poses: [
        P({ armL: [150, 30], armR: [-16, 100], handR: 20, s2: -4, neck: 4 }),
        P({ armL: [140, 60], armR: [-8, 118], handR: 40, s2: -10, neck: 10 })
      ], cycle: 3800
    },

    /* ------------------------- 전신 릴렉스 ------------------------- */
    {
      id: 'wakeup', cat: 'relax', name: '아침 전신 기지개', time: 35, sets: 2,
      dose: '2세트 · 20초 유지 · 세트 사이 10초',
      target: '전신 · 옆구리 · 척추', effect: '잠에서 깬 몸을 위로 길게 늘여 척추와 옆구리를 깨워 줍니다. 하루를 가볍게 시작하는 첫 동작입니다.',
      breath: '숨을 크게 들이마시며 위로 뻗고, 내쉬며 옆으로 살짝 기웁니다.',
      caution: '눈을 뜨자마자 어지러우면 앉아서 합니다. 허리를 과하게 꺾지 마세요.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '양팔을 위로 뻗으며 숨을 크게 들이마십니다.',
        '오른팔을 잡아당기듯 왼쪽으로 살짝 기울입니다.',
        '반대쪽도 번갈아 하며 몸을 길게 늘입니다.'
      ],
      tip: '발뒤꿈치로 바닥을 누르며 키가 커지는 느낌으로 하세요.',
      guide: { at: 'handR', r: 40, mode: 'arc' },
      poses: [
        P({ view: 'side', armL: [-6, 4], armR: [10, 4], s1: -6, s2: -6, neck: 8, py: 208, footL: 20, footR: 20 }),
        P({ armL: [30, 10], armR: [-20, 10], s1: 0, s2: 6, neck: 16, py: 212, footL: 10, footR: 10, face: 1 })
      ], cycle: 4200
    },
    {
      id: 'fold', cat: 'relax', name: '서서 앞으로 숙이기', time: 40, sets: 2,
      dose: '2세트 · 30초 유지',
      target: '허리 · 엉덩이 · 허벅지 뒤', effect: '상체를 숙여 허리와 허벅지 뒤를 길게 늘여 줍니다. 하루 동안 굳은 등과 다리를 한 번에 풀어 줍니다.',
      breath: '숙일 때 숨을 내쉬고, 유지하며 깊게 숨쉬며 목과 어깨 힘을 뺍니다.',
      caution: '허리가 아플 때는 무릎을 푹 굽히고 하세요. 일어날 때는 천천히 허리를 세웁니다.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '무릎을 살짝 굽히며 상체를 천천히 숙입니다.',
        '손은 바닥이나 정강이에 두고 목 힘을 뺍니다.',
        '30초 유지한 뒤 천천히 한 마디씩 일어납니다.'
      ],
      tip: '머리 무게로 목이 당겨지니 턱은 살짝 당겨 둡니다.',
      guide: { at: 'chest', mode: 'curve', bow: 30 },
      poses: [
        P({ view: 'side', s1: 6, s2: 4, neck: -4, armL: [176, 10], armR: [180, 10], legL: [180, 2], legR: [180, 4] }),
        P({ px: 164, py: 218, view: 'side', s1: 76, s2: 20, neck: 10, armL: [176, 6], armR: [180, 6],
            legL: [184, 10], legR: [176, 6] })
      ], cycle: 4400
    },
    {
      id: 'sidebend', cat: 'relax', name: '옆구리 늘리기', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '옆구리 · 허리 옆 · 어깨', effect: '한쪽 팔을 들어 옆으로 기울여 옆구리와 허리 옆을 늘여 줍니다. 앉아서 몸이 한쪽으로 굳은 날 좋습니다.',
      breath: '기울일 때 숨을 내쉬고, 유지하며 늘어난 옆구리로 숨을 들이마십니다.',
      caution: '옆으로만 기울고 앞으로 숙이지 않습니다. 허리를 비틀지 마세요.',
      steps: [
        '두 발을 어깨너비로 벌리고 섭니다.',
        '오른팔을 머리 위로 들어 손끝을 왼쪽으로 보냅니다.',
        '상체를 왼쪽으로 천천히 기울여 20초 유지합니다.',
        '천천히 돌아와 반대쪽도 합니다.'
      ],
      tip: '골반이 옆으로 밀리지 않게 두 발에 체중을 고르게 둡니다.',
      guide: { at: 'chest', mode: 'curve', bow: 26 },
      poses: [
        P({ armL: [8, 6], armR: [62, 26], s1: -8, s2: -8, neck: 4 }),
        P({ armL: [18, 4], armR: [340, 4], s1: -22, s2: -14, neck: -14, handR: 10 })
      ], cycle: 4200, seq: 'alt'
    },
    {
      id: 'hippelvis', cat: 'relax', name: '허리·골반 돌리기', time: 35, sets: 2,
      dose: '2세트 · 좌우 각 8바퀴',
      target: '허리 · 골반 · 옆구리', effect: '골반으로 큰 원을 그리며 허리 주변을 부드럽게 풀어 줍니다. 오래 앉아 뻣뻣해진 허리에 좋습니다.',
      breath: '원을 그리며 자연스럽게 숨을 들이마시고 내쉽니다.',
      caution: '허리를 크게 꺾지 말고 작은 원부터 시작하세요. 어지러우면 멈춥니다.',
      steps: [
        '두 발을 어깨너비로 벌리고 무릎을 살짝 굽힙니다.',
        '손을 허리에 얹고 골반을 앞으로 밀며 준비합니다.',
        '골반으로 오른쪽 → 뒤 → 왼쪽 → 앞으로 큰 원을 그립니다.',
        '한 방향으로 8바퀴, 반대 방향으로 8바퀴 돌립니다.'
      ],
      tip: '상체는 고정하고 골반만 움직인다고 생각하세요.',
      guide: { at: 'pelvis', r: 0, mode: 'line' },
      poses: [
        P({ px: 160, py: 216, s1: 6, armL: [206, 62], armR: [154, 62], legL: [180, 16], legR: [180, 16] }),
        P({ px: 166, py: 214, s1: 4, armL: [198, 68], armR: [162, 68], legL: [180, 16], legR: [180, 16] }),
        P({ px: 160, py: 212, s1: 2, armL: [206, 62], armR: [154, 62], legL: [180, 16], legR: [180, 16] }),
        P({ px: 154, py: 214, s1: 4, armL: [202, 64], armR: [158, 64], legL: [180, 16], legR: [180, 16] })
      ], cycle: 4000, linear: true
    },
    {
      id: 'breathing', cat: 'relax', name: '누워서 복식호흡', time: 45, sets: 1,
      dose: '1세트 · 3분 (4초 들이쉬고 6초 내쉬기)',
      target: '횡격막 · 허리 · 전신', effect: '배로 깊게 숨쉬면 몸이 이완되고 잠자기 전 마음이 가라앉습니다. 허리를 바닥에 붙여 코어도 편안해집니다.',
      breath: '코로 4초 들이마시고, 코나 입으로 6초 천천히 내쉽니다. 배가 먼저 올라오게 합니다.',
      caution: '어지러우면 숨을 짧게 하고 잠시 쉬세요. 목에 힘이 들어가지 않게 합니다.',
      steps: [
        '등을 대고 누워 무릎을 세우고 한 손을 배에 얹습니다.',
        '코로 4초 동안 숨을 들이마시며 배를 부풀립니다.',
        '6초 동안 천천히 내쉬며 배를 가라앉힙니다.',
        '이 호흡을 3분 동안 반복합니다.'
      ],
      tip: '내쉬는 숨을 들이쉬는 숨보다 길게 하면 더 빨리 편안해집니다.',
      guide: { at: 'chest', mode: 'curve', bow: 22 },
      poses: [
        P({ px: 190, py: 256, rot: 270, view: 'side', face: 1, neck: 2, s1: 2, s2: 2,
            armL: [70, 30], armR: [66, 34], legL: [62, 102], legR: [58, 106], belly: 0 }),
        P({ px: 190, py: 256, rot: 270, view: 'side', face: 1, neck: 4, s1: -3, s2: -3,
            armL: [72, 28], armR: [68, 32], legL: [62, 102], legR: [58, 106], belly: 11 })
      ], cycle: 9000
    },

    /* ------------------------- 생활 소품 ------------------------- */
    {
      id: 'towelShoulder', cat: 'props', name: '수건으로 어깨·등 펴기', time: 40, sets: 2,
      dose: '2세트 · 천천히 10회 · 세트 사이 15초',
      target: '어깨 · 등 · 가슴 앞',
      effect: '수건을 양손으로 잡고 머리 위로 넘기면 어깨가 크게 돌아가고 등과 가슴 앞이 함께 늘어납니다. 운동 기구 없이 어깨가 굳은 날 바로 할 수 있는 동작입니다.',
      breath: '수건을 머리 위로 올릴 때 숨을 들이마시고, 뒤로 넘기며 숨을 내쉽니다.',
      caution: '어깨가 아프면 수건을 넓게 잡아 조금만 움직이세요. 허리를 꺾지 말고 배에 힘을 살짝 줍니다.',
      steps: [
        '수건을 어깨너비만큼 잡고 배 앞에 섭니다.',
        '숨을 들이마시며 수건을 머리 위로 천천히 올립니다.',
        '숨을 내쉬며 수건을 머리 뒤로 넘겨 등 쪽까지 내립니다.',
        '천천히 배 앞으로 돌아와 10회 반복합니다.'
      ],
      tip: '수건을 팽팽하게 당길수록 어깨가 시원하게 늘어납니다.',
      prop: 'towel', propTag: '준비물: 수건 1장', propShort: '수건 1장', noGuide: true,
      poses: [
        P({ armL: [196, 4], armR: [164, -4], s2: 3, neck: -2 }),
        P({ armL: [272, 0], armR: [88, 0], s2: 1 }),
        P({ armL: [358, -12], armR: [2, 12], s2: -6, neck: 5 }),
        P({ armL: [272, 0], armR: [88, 0], s2: 1 })
      ], cycle: 6200
    },
    {
      id: 'towelHamstring', cat: 'props', name: '수건 걸고 다리 들기', time: 40, sets: 2,
      dose: '2세트 · 좌우 각 20초 유지',
      target: '허벅지 뒤 · 종아리 · 허리',
      effect: '발바닥에 수건을 걸고 다리를 당기면 허벅지 뒤가 길게 늘어납니다. 손이 발에 닿지 않아도 되니 허리와 다리가 굳은 분도 편하게 할 수 있습니다.',
      breath: '수건을 당길 때 숨을 내쉬고, 20초 유지하는 동안 천천히 숨을 쉽니다.',
      caution: '허리가 바닥에서 뜨지 않게 반대쪽 무릎을 세워 두세요. 다리를 억지로 당기지 않습니다.',
      steps: [
        '누워서 한쪽 발바닥에 수건을 걸고 양손으로 수건 끝을 잡습니다.',
        '무릎을 편 채 다리를 천천히 들어 올립니다.',
        '수건을 당겨 발을 몸 쪽으로 끌어당기며 20초 유지합니다.',
        '천천히 내리고 반대쪽도 같은 방법으로 합니다.'
      ],
      tip: '발끝을 몸 쪽으로 당기면 허벅지 뒤가 더 시원하게 늘어납니다.',
      prop: 'towelFoot', propTag: '준비물: 수건 1장', propShort: '수건 1장', noGuide: true,
      poses: [
        P({ px: 198, py: 256, rot: 272, view: 'side', face: 1, neck: 8,
            armL: [38, 34], armR: [34, 38], legL: [66, 100], legR: [42, 0], footR: 14 }),
        P({ px: 198, py: 256, rot: 272, view: 'side', face: 1, neck: 8,
            armL: [28, 40], armR: [24, 44], legL: [66, 100], legR: [8, 0], footR: 20 })
      ], cycle: 4400
    },
    {
      id: 'bottleRaise', cat: 'props', name: '생수병 팔·어깨 들기', time: 40, sets: 3,
      dose: '3세트 · 12회 · 세트 사이 20초',
      target: '어깨 · 팔 · 등',
      effect: '500ml 생수병 두 개면 충분한 가벼운 근력 운동이 됩니다. 팔을 옆으로 들면 어깨가 열리고 굳은 목·어깨가 풀립니다.',
      breath: '팔을 들 때 숨을 내쉬고, 내릴 때 숨을 들이마십니다.',
      caution: '생수병은 뚜껑을 꼭 닫고 미끄러지지 않게 잡으세요. 어깨가 아프면 어깨 높이까지만 듭니다.',
      steps: [
        '생수병 두 개를 양손에 들고 두 발을 어깨너비로 벌립니다.',
        '팔을 옆으로 천천히 들어 어깨 높이까지 올립니다.',
        '잠시 멈췄다가 머리 위까지 올렸다 내립니다.',
        '12회 반복합니다.'
      ],
      tip: '어깨가 으쓱 올라가지 않게 팔만 들어 올리세요.',
      prop: 'bottle', propTag: '준비물: 500ml 생수병 2개', propShort: '생수병 2개', noGuide: true,
      poses: [
        P({ armL: [188, 6], armR: [172, 6] }),
        P({ armL: [272, 2], armR: [88, 2], s2: -3 }),
        P({ armL: [338, -6], armR: [22, 6], s2: 2, neck: 2 })
      ], cycle: 4600
    },
    {
      id: 'chairHinge', cat: 'props', name: '의자 잡고 허리 펴기', time: 40, sets: 2,
      dose: '2세트 · 20초 유지 · 세트 사이 15초',
      target: '허리 · 등 · 종아리',
      effect: '식탁 의자 등받이를 잡고 상체를 숙이면 등과 허리가 길게 늘어납니다. 앉아서 일한 뒤 굳은 등을 펴는 데 좋습니다.',
      breath: '상체를 숙일 때 숨을 내쉬고, 유지하는 동안 천천히 숨을 쉽니다.',
      caution: '등을 둥글게 말지 말고 곧게 편 채 엉덩이만 뒤로 뺍니다. 어지러우면 바로 일어나세요.',
      steps: [
        '의자 등받이를 양손으로 잡고 한 걸음 뒤에 섭니다.',
        '무릎을 살짝 굽히고 엉덩이를 뒤로 빼며 상체를 숙입니다.',
        '등이 일직선이 되면 20초 유지합니다.',
        '천천히 일어나 2~3회 반복합니다.'
      ],
      tip: '의자는 흔들리지 않게 벽 쪽에 두고 하세요.',
      prop: 'chair', propTag: '준비물: 식탁 의자 1개', propShort: '식탁 의자', noGuide: true,
      poses: [
        P({ px: 148, py: 214, view: 'side', s1: 4, s2: 2, neck: -4,
            armL: [100, 12], armR: [96, 16], legL: [178, 3], legR: [182, 3] }),
        P({ px: 134, py: 218, view: 'side', s1: 32, s2: 6, neck: -28,
            armL: [104, 4], armR: [100, 8], legL: [172, 10], legR: [176, 8] })
      ], cycle: 4600
    },
    {
      id: 'wallChest', cat: 'props', name: '벽 짚고 가슴 펴기', time: 35, sets: 2,
      dose: '2세트 · 20초 유지 · 세트 사이 15초',
      target: '가슴 · 어깨 앞 · 팔',
      effect: '벽을 짚고 가슴을 벽 쪽으로 보내면 가슴 앞과 어깨가 열립니다. 굽은 어깨가 뻐근한 날 벽 하나로 하는 스트레칭입니다.',
      breath: '가슴을 벽 쪽으로 보낼 때 숨을 내쉬고, 돌아올 때 숨을 들이마십니다.',
      caution: '손목이 아프면 주먹을 쥐고 벽을 짚으세요. 허리를 꺾지 말고 머리부터 발끝까지 일직선을 유지합니다.',
      steps: [
        '벽을 마주 보고 한 걸음 떨어져 섭니다.',
        '양손을 어깨 높이로 벽에 짚습니다.',
        '팔꿈치를 굽히며 가슴을 벽 쪽으로 천천히 보냅니다.',
        '가슴 앞이 늘어나면 20초 유지하고 천천히 밀어 돌아옵니다.'
      ],
      tip: '고개를 들지 말고 시선은 손등 쪽에 두세요.',
      prop: 'wall', propTag: '준비물: 벽 (문 옆도 좋아요)', propShort: '벽', noGuide: true,
      poses: [
        P({ px: 150, py: 212, view: 'side', s1: -2, armL: [86, 6], armR: [82, 10],
            legL: [176, 4], legR: [180, 2], neck: -4 }),
        P({ px: 150, py: 212, view: 'side', s1: 12, s2: 2, armL: [84, 26], armR: [80, 30],
            legL: [174, 6], legR: [180, 2], neck: -16 })
      ], cycle: 4200
    },
    {
      id: 'cushionBridge', cat: 'props', name: '쿠션 끼고 브릿지', time: 40, sets: 3,
      dose: '3세트 · 12회 · 세트 사이 20초',
      target: '엉덩이 · 허벅지 안쪽 · 허리',
      effect: '무릎 사이에 베개나 쿠션을 끼고 엉덩이를 들면 허벅지 안쪽까지 함께 힘이 들어갑니다. 엉덩이와 허리를 받쳐 주는 힘을 기릅니다.',
      breath: '골반을 들 때 숨을 내쉬고, 내릴 때 숨을 들이마십니다. 올라간 상태에서 숨을 참지 않습니다.',
      caution: '허리를 꺾지 말고 엉덩이에 힘을 주어 올립니다. 무릎이 아프면 쿠션을 빼고 하세요.',
      steps: [
        '등을 대고 누워 무릎을 세우고 쿠션을 무릎 사이에 끼웁니다.',
        '쿠션이 빠지지 않게 무릎을 살짝 조입니다.',
        '엉덩이에 힘을 주어 골반을 천천히 들어 올립니다.',
        '2초 멈췄다가 내리며 12회 반복합니다.'
      ],
      tip: '쿠션을 누르는 느낌으로 무릎에 힘을 주면 허벅지 안쪽까지 좋아요.',
      prop: 'cushion', propTag: '준비물: 베개나 쿠션 1개', propShort: '베개·쿠션', noGuide: true,
      poses: [
        P({ px: 205, py: 254, rot: 264, view: 'side', face: 1, s1: 2, s2: 2, neck: 8,
            armL: [90, 2], armR: [104, 8], legL: [70, 100], legR: [66, 104] }),
        P({ px: 205, py: 206, rot: 224, view: 'side', face: 1, s1: 2, s2: 2, neck: 41,
            armL: [96, 4], armR: [112, 8], legL: [115, 60], legR: [111, 64] })
      ], cycle: 2800
    }
  ];

  /* ===================================================================
     루틴 — 시간대별 코스
     =================================================================== */
  const ROUTINES = [
    {
      id: 'morning10', kind: 'day10', emoji: '🌅', name: '아침 10분', tag: '기상 후 몸 깨우기',
      desc: '자고 난 몸을 위에서 아래로 깨우는 순서. 목·어깨로 시작해 허리, 하체까지 8동작.',
      color: '#FF8A66', bg: '#FFF0E6',
      plan: [['reach', 70], ['neckside', 70], ['shrug', 70], ['catcow', 70], ['birddog', 65], ['squat', 65], ['calf', 60], ['sidebend', 60]],
      rest: 10
    },
    {
      id: 'lunch10', kind: 'day10', emoji: '☀️', name: '점심·쉬는 시간 10분', tag: '앉아 있다 뻐근할 때',
      desc: '책상에서 일어나 10분. 굳은 목·어깨·손목과 숨은 허리를 풀어 오후를 가볍게.',
      color: '#F2B544', bg: '#FFF6DF',
      plan: [['neckside', 65], ['chintuck', 65], ['wing', 70], ['chestopen', 65], ['wrist', 65], ['triceps', 65], ['hippelvis', 65], ['calf', 70]],
      rest: 10
    },
    {
      id: 'evening10', kind: 'day10', emoji: '🌙', name: '저녁 10분', tag: '하루 피로·붓기 빼기',
      desc: '서거나 앉아 있던 하루를 내려놓는 순서. 허리와 다리 붓기를 풀고 호흡으로 마무리.',
      color: '#7C6BE0', bg: '#F1EEFF',
      plan: [['legsup', 75], ['kneehug', 70], ['bridge', 65], ['quad', 65], ['calf', 60], ['child', 70], ['sidebend', 60], ['breathing', 65]],
      rest: 10
    },
    {
      id: 'wakeup5', kind: 'quick', emoji: '☀️', name: '일어나자마자 잠깐', tag: '3~5분 · 침대에서',
      desc: '이불 속에서도 할 수 있는 기상 루틴. 기지개 → 무릎 당기기 → 고양이 자세 → 목 풀기.',
      color: '#FFA94D', bg: '#FFF3E3',
      plan: [['reach', 70], ['kneehug', 70], ['catcow', 70], ['neckside', 60]],
      rest: 10
    },
    {
      id: 'bedtime5', kind: 'quick', emoji: '🌙', name: '잠자기 전 5분', tag: '5분 · 꿀잠 릴렉스',
      desc: '붓기 빼고 허리 풀고 복식호흡까지. 불을 낮추고 천천히 따라 하면 잠이 스르르 옵니다.',
      color: '#8B7BE8', bg: '#F3F0FF',
      plan: [['legsup', 70], ['kneehug', 70], ['child', 70], ['breathing', 60]],
      rest: 10
    }
  ];

  const CATS = [
    { id: 'back', name: '허리', emoji: '🦴', color: '#FF8A66', desc: '허리 통증 완화 · 코어 안정' },
    { id: 'neck', name: '목·어깨', emoji: '💆', color: '#F2B544', desc: '거북목 · 승모근 뭉침 풀기' },
    { id: 'grow', name: '키 성장', emoji: '🌱', color: '#61B98A', desc: '성장기 아이 · 학생 키 크기' },
    { id: 'legs', name: '다리·무릎', emoji: '🦵', color: '#7C6BE0', desc: '다리 붓기 · 피로 · 하체' },
    { id: 'arms', name: '팔·손목', emoji: '🙌', color: '#E4779B', desc: '팔 저림 · 손목 · 어깨' },
    { id: 'relax', name: '전신 릴렉스', emoji: '🌙', color: '#4FA8C7', desc: '아침 기상 · 자기 전 5분' },
    { id: 'props', name: '생활 소품', emoji: '🧺', color: '#C98A5B', desc: '수건·생수병·의자·벽·쿠션으로' }
  ];

  // 세트 간 휴식 표기 보강
  EX.forEach(e => {
    if (e.sets > 1 && !/세트 사이/.test(e.dose)) e.dose += ' · 세트 사이 15초';
  });

  const EX_BY_ID = {};
  EX.forEach(e => EX_BY_ID[e.id] = e);

  // 루틴 총 시간 계산
  ROUTINES.forEach(r => {
    r.work = r.plan.reduce((s, p) => s + p[1], 0);
    r.total = r.work + r.rest * (r.plan.length - 1);
    r.min = Math.floor(r.total / 60);
    r.sec = r.total % 60;
    r.timeLabel = r.sec ? `${r.min}분 ${r.sec}초` : `${r.min}분`;
  });

  global.DATA = { EX, EX_BY_ID, CATS, ROUTINES, P };
})(window);