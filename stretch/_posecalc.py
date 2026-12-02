import math, json, sys

L1 = 27; L2 = 27; NECK = 5; HEADR = 20
ARM1 = 24; ARM2 = 22; LEG1 = 32; LEG2 = 29; FOOT = 13

def V(a):
    r = math.radians(a)
    return (math.sin(r), -math.cos(r))

def add(p, v, k=1):
    return (p[0] + v[0] * k, p[1] + v[1] * k)

def fk(p):
    o = {}
    px = p.get('px', 160); py = p.get('py', 214); rot = p.get('rot', 0)
    side = (math.cos(math.radians(rot)), math.sin(math.radians(rot)))
    shrug = p.get('shrug', 0)
    o['pelvis'] = (px, py)
    o['hipL'] = add(o['pelvis'], side, -6.5)
    o['hipR'] = add(o['pelvis'], side, 6.5)
    a1 = rot + p.get('s1', 0)
    a2 = a1 + p.get('s2', 0)
    o['mid'] = add(o['pelvis'], V(a1), L1)
    o['chest'] = add(o['mid'], V(a2), L2 + p.get('belly', 0) * .7)
    a3 = a2 + p.get('neck', 0)
    o['neckTop'] = add(o['chest'], V(a3), NECK)
    o['headC'] = add(o['neckTop'], V(a3), HEADR + 1)
    o['headA'] = a3
    upA = V(a2)
    o['shL'] = add(add(add(o['chest'], V(a2), -1.5), side, -11), upA, shrug * .9)
    o['shR'] = add(add(add(o['chest'], V(a2), -1.5), side, 11), upA, shrug * .9)
    for k in 'LR':
        a, e = p['arm' + k]
        o['elbow' + k] = add(o['sh' + k], V(a), ARM1)
        o['wrist' + k] = add(o['elbow' + k], V(a + e), ARM2)
        o['hand' + k] = add(o['wrist' + k], V(a + e + p.get('hand' + k, 0)), 8)
        o['armA' + k] = a; o['foreA' + k] = a + e
        h, kn = p['leg' + k]
        o['knee' + k] = add(o['hip' + k], V(h), LEG1)
        o['ankle' + k] = add(o['knee' + k], V(h + kn), LEG2)
        fa = h + kn - 90 + p.get('foot' + k, 0)
        o['toe' + k] = add(o['ankle' + k], V(fa), FOOT)
    return o

def show(name, p):
    J = fk(p)
    keys = ['pelvis', 'mid', 'chest', 'headC', 'shR', 'elbowR', 'wristR', 'handR', 'kneeR', 'ankleR', 'toeR',
            'handL', 'kneeL', 'toeL']
    print(name, ' '.join('%s=%.0f,%.0f' % (k, J[k][0], J[k][1]) for k in keys))
    lows = {k: J[k][1] for k in ['toeL', 'toeR', 'ankleL', 'ankleR', 'kneeL', 'kneeR', 'pelvis', 'chest', 'mid']}
    print('   ground', max(lows.values()), max(lows, key=lows.get),
          ' bodyUnder=%.0f' % (max(J['pelvis'][1], J['mid'][1], J['chest'][1]) + 13),
          ' hands=%.0f' % max(J['handL'][1], J['handR'][1]))

def P(o):
    d = dict(px=160, py=214, rot=0, s1=0, s2=0, neck=0, face=1, view='front',
             armL=[186, 6], armR=[174, 6], legL=[184, 3], legR=[176, 3],
             footL=0, footR=0, handL=0, handR=0, shrug=0, belly=0, farShirt=None)
    d.update(o)
    return d

if __name__ == '__main__':
    # 고양이–소 자세 후보
    cat = P(dict(px=108, py=249, rot=86, s1=-34, s2=48, neck=34, view='side', face=1,
                 armL=[176, -8], armR=[180, -4], legL=[180, 88], legR=[184, 86], footL=88, footR=86))
    cow = P(dict(px=108, py=249, rot=86, s1=14, s2=-30, neck=-32, view='side', face=1,
                 armL=[178, -6], armR=[182, -2], legL=[180, 88], legR=[184, 86], footL=88, footR=86))
    show('cat', cat); show('cow', cow)
