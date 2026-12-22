# 武器ごとの「技の書」(強化ツリー)を作る。元作品のデータ(tools/orig)と新武器(wtree_new.py)をそろえて public/data/wtree.json へ
import json, math, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from wtree_new import NEW
core = json.load(open(H + '/orig/core.json')); ext = json.load(open(H + '/orig/ext.json'))
MAP = {'sword': ('core', 'sword'), 'dagger': ('core', 'dagger'), 'spear': ('core', 'spear'), 'bow': ('core', 'bow'), 'gadget': ('core', 'gadget'), 'hammer': ('core', 'hammer'), 'staff': ('core', 'staff'),
       'brush': ('ext', 'brush'), 'fist': ('ext', 'fist'), 'harp': ('ext', 'music')}
COL = {'sword': '#dfeeff', 'dagger': '#c8ffb0', 'spear': '#ffe8a0', 'bow': '#b0ffc8', 'gadget': '#6ff0ff', 'hammer': '#ffb060', 'staff': '#9fd0ff', 'brush': '#8aa0ff', 'fist': '#ff9a7a', 'harp': '#ffc8f0',
       'axe': '#ff9a6a', 'scythe': '#c8a8ff', 'whip': '#ffb08a', 'tome': '#f0e0b0', 'fan': '#c8fff0', 'gunlance': '#ffb04a', 'kusari': '#c8d0e0', 'shield': '#a8d0ff', 'umbrella': '#ff9ac8', 'boomerang': '#ffe6a0', 'hero': '#fff2a8'}
# 元作品の「要の力」(フラグ式)を、きっかけ＋効果に置きかえる
CK = {'kDance': ('dodge', ['spin', {'life': .5, 'r': 2.6, 'dmg': .9, 'every': .12}]), 'kAuto': ('hurt', ['multi', {'n': 3, 'gap': .06, 'reach': 2.6, 'arc': 6.3, 'dmg': 1}]), 'kSplit': ('final', ['proj', {'n': 3, 'spread': .5, 'spd': 16, 'dmg': .8, 'pierce': 99}]),
      'kFissure': ('final', ['line', {'n': 6, 'step': 1, 'dmg': .8, 'r': 1.1}]), 'kGiant': ('stat', {'add': {'def': 3}}), 'kForge': ('final', ['nova', {'r': 2.6, 'dmg': 1, 'elem': 'burn'}]),
      'kSwarm': ('hit', ['multi', {'n': 1, 'reach': 2.2, 'arc': 2, 'dmg': .4}], .5), 'kBleedBurst': ('hit', ['nova', {'r': 1.6, 'dmg': .9, 'at': 'ctx', 'elem': 'bleed'}], .25), 'kFlash': ('dodge', ['buff', {'crit': 1, 'life': .8}]),
      'kRam': ('dodge', ['beam', {'len': 4, 'dmg': 1, 'w': 1}]), 'kRain': ('hit6', ['rain', {'n': 6, 'r': 3, 'dmg': .9, 'rad': .9, 'dur': 1, 'at': 'enemies'}]), 'kLong': ('stat', {'reachMul': 1.4}),
      'kArrowRain': ('hit6', ['rain', {'n': 8, 'r': 3, 'dmg': .8, 'rad': .9, 'dur': 1, 'at': 'aim'}]), 'kOne': ('final', ['beam', {'len': 14, 'dmg': 1.6, 'w': .6}]), 'kWeb': ('skill', ['nova', {'r': 3, 'dmg': .6, 'stun': 1}]),
      'kFuse': ('hit', ['nova', {'r': 1.4, 'dmg': .5, 'at': 'ctx', 'elem': 'shock'}], .3), 'kCycle': ('skill', ['cdr', {'amt': 1.5}]), 'kQuick': ('hit6', ['proj', {'n': 1, 'spd': 16, 'dmg': 1.6, 'home': 6}]),
      'kFactory': ('hit6', ['summon', {'kind': 'shooter', 'n': 1, 'life': 6, 'dmg': .6, 'cd': .7}]), 'kSwarmCtl': ('skill', ['proj', {'n': 6, 'ring': 1, 'spd': 16, 'dmg': .6}]), 'kChain': ('kill', ['nova', {'r': 2.4, 'dmg': 1, 'at': 'ctx'}])}
TRIG = {'A': 'dodge', 'B': 'hit6', 'C': 'skill'}
ONMAP = {'just': 'dodge', 'charge': 'final', 'jr': 'final', 'crit': 'hit', 'swing': 'hit'}

def tobj(t):  # [m,params] or {m,...}
    if t is None: return None
    if isinstance(t, list): o = dict(t[1]); o['m'] = t[0]; return o
    o = dict(t); return o

def conv_core(w):
    out = []
    for bi, L in enumerate('ABCDE'):
        lst = w[L]; nodes = []
        for i, n in enumerate(lst):
            k, nm, ds, ex = n[0], n[1], n[2], (n[3] if len(n) > 3 else {}) or {}
            nd = {'n': nm, 'd': ds}
            if k in ('F', 's'):
                nd.update(k='skill', cd=ex.get('cd', 6), t=tobj(ex.get('t')))
                if k == 'F': nd['free'] = 1
            elif k == 'u':
                nd.update(k='up', tgt=int(ex['k'][1:]), up=ex.get('up', {}))
            elif k == 't':
                nd.update(k='stat', stat={kk: ex[kk] for kk in ('add', 'mul') if kk in ex})
            elif k in ('m', 'f', 'x'):
                wm = ex.get('wm') or {}
                if wm.get('on') and (wm.get('t') or wm.get('st') or wm.get('heal')):
                    nd.update(k='pass', on=ONMAP.get(wm['on'], wm['on']), p=wm.get('p', 1))
                    if wm.get('t'): nd['t'] = tobj(wm['t'])
                    if wm.get('st'): nd['st'] = wm['st']
                    if wm.get('heal'): nd['heal'] = wm['heal']
                elif wm.get('reachMul'): nd.update(k='stat', stat={'reachMul': wm['reachMul']})
                elif ex.get('add') or ex.get('mul'): nd.update(k='stat', stat={kk: ex[kk] for kk in ('add', 'mul') if kk in ex})
                else: continue
            else: continue
            nd['_i'] = i; nodes.append(nd)
        out.append(nodes)
    keys = []
    for i, kk in enumerate(w['keys']):
        m = CK[kk[2]]; o = {'n': kk[0], 'd': kk[1], 'b': i, 'on': m[0]}
        if m[0] == 'stat': o['stat'] = m[1]
        else: o['t'] = tobj(m[1])
        if len(m) > 2: o['p'] = m[2]
        keys.append(o)
    return out, keys

def conv_ext(w):
    out = []
    for bi, b in enumerate(w['br']):
        sk, ps, up, sts = b[2], b[3], b[4], b[5]
        S = [{'n': s[0], 'd': s[1], 'k': 'skill', 'cd': s[2], 't': tobj(s[3])} for s in sk]
        if bi == 0: S[0]['free'] = 1
        def pas(p):
            o = dict(p[2]); nd = {'n': p[0], 'd': p[1]}
            on = o.pop('on', 'stat')
            if on == 'stat': nd.update(k='stat', stat={kk: o[kk] for kk in o}); return nd
            nd.update(k='pass', on=ONMAP.get(on, on), p=o.pop('p', 1))
            if 't' in o: nd['t'] = tobj(o.pop('t'))
            for kk in ('st', 'heal'):
                if kk in o: nd[kk] = o.pop(kk)
            if o:  # 例: reachMul など
                nd['k'] = 'stat'; nd['stat'] = o
            return nd
        P0, P1 = pas(ps[0]), pas(ps[1])
        U = {'n': up[0], 'd': up[1], 'k': 'up', 'tgt': 0, 'up': up[2]}
        T0 = {'n': sts[0][0], 'd': sts[0][0], 'k': 'stat', 'stat': sts[0][1]}; T1 = {'n': sts[1][0], 'd': sts[1][0], 'k': 'stat', 'stat': sts[1][1]}
        seq = [S[0], P0, S[1], T0, U, S[2], P1, T1, S[3]]
        for i, n in enumerate(seq): n['_i'] = i
        # 技強化の対象は「その枝の最初の技」
        out.append(seq)
    keys = []
    for kk in w['keys']:
        o = {'n': kk[0], 'd': kk[1], 'b': 'ABC'.index(kk[2]), 'on': TRIG[kk[2]], 't': tobj(kk[3])}
        if o['t']['m'] == 'cdr': o['on'] = 'skill'
        keys.append(o)
    return out, keys

# 操作の輪(旧ツリーの「操作」系を取り入れる)
CTL_DEF = [['回避距離', '回避の距離 +15%', {'mul': {'dodgeDist': 1.15}}], ['見切りの受付', '回避の無敵時間 +20%', {'mul': {'iframe': 1.2}}], ['攻撃中の歩み', '攻撃中も少し動ける', {'add': {'atkMove': .3}}],
           ['二の足', '回避を続けて2回できる', {'add': {'dodge2': 1}}], ['溜めの冴え', '溜めが速くなる +20%', {'mul': {'chgspd': 1.2}}], ['息継ぎ', '技の待ち時間 -6%', {'mul': {'cdr': .94}}]]
CTLS = {}
for w, src in MAP.items():
    if src[0] == 'core' and core[src[1]].get('ctl'):
        out = []
        for c in core[src[1]]['ctl'][:6]:
            st = c[2] if isinstance(c[2], dict) else {}
            mul, add = st.get('mul', {}), st.get('add', {})
            if 'dodgeDist' in mul: out.append([c[0], c[1], {'mul': {'dodgeDist': mul['dodgeDist']}}])
            elif 'dodgeInv' in add: out.append([c[0], c[1], {'mul': {'iframe': 1.2}}])
            elif 'dodgeBonus' in add: out.append([c[0], c[1], {'add': {'dodge2': 1}}])
            elif 'dodgeRech' in mul: out.append([c[0], c[1], {'mul': {'dodgeRech': mul['dodgeRech']}}])
            elif 'chargeSpd' in mul: out.append([c[0], c[1], {'mul': {'chgspd': mul['chargeSpd']}}])
            elif 'atkMoveAdd' in add or 'chargeMoveAdd' in add: out.append([c[0], c[1], {'add': {'atkMove': .3}}])
        names = {o[0] for o in out}
        for d in CTL_DEF:
            if len(out) >= 6: break
            if d[0] not in names: out.append(d)
        CTLS[w] = out[:6]
COST = {'skill': 2, 'pass': 2, 'stat': 1, 'up': 3, 'key': 6, 'ougi': 8, 'oup': 6}
def build(wid):
    if wid in MAP:
        src, k = MAP[wid]; w = (core if src == 'core' else ext)[k]
        brs, keys = conv_core(w) if src == 'core' else conv_ext(w)
        brn = [{'n': b[0], 'col': b[1]} for b in w['br']]; ougi = w['ougi']
    else:
        w = NEW[wid]; brs, keys = conv_ext(w); brn = [{'n': b[0], 'col': b[1]} for b in w['br']]; ougi = w['ougi']
    nodes = [{'id': 'root', 'b': -1, 'k': 'root', 'n': '技の書', 'd': '武器を極める道のはじまり。', 'cost': 0, 'req': [], 'x': 0, 'y': 0}]
    for bi, seq in enumerate(brs):
        a0 = -math.pi / 2 + bi * 2 * math.pi / 5; prev = 'root'; sk = []
        ca, sa = math.cos(a0), math.sin(a0); px, py = -sa, ca
        for j, n in enumerate(seq):
            nid = f'{bi}_{j}'; n = dict(n); i0 = n.pop('_i')
            if n['k'] == 'skill': sk.append(nid)
            if n['k'] == 'up':
                n['tgt'] = sk[min(n['tgt'], len(sk) - 1)] if sk else None
                if not n['tgt']: continue
            r = 105 + j * 54; side = 0 if n['k'] == 'skill' else (30 if j % 2 else -30)
            n.update(id=nid, b=bi, cost=0 if n.get('free') else COST[n['k']], req=[prev], x=round(ca * r + px * side, 1), y=round(sa * r + py * side, 1))
            nodes.append(n); prev = nid
        last = prev; r = 105 + len(seq) * 54 + 10
        kk = [k for k in keys if k['b'] == bi]
        if kk:
            k = dict(kk[0]); k.update(id=f'{bi}_K', k='key', cost=COST['key'], req=[last], x=round(ca * r, 1), y=round(sa * r, 1), ex=[f'{o["b"]}_K' for o in keys if o['b'] != bi]); k.pop('b'); k['b'] = bi
            nodes.append(k); last = k['id']; r += 64
        # 奥義: 枝の最後の技の型を大きくしたもの
        big = next(n for n in reversed(seq) if n['k'] == 'skill')
        # 枝の後半: 最後の技を極める・奥義ゲージの溜まり
        lastsk = [n for n in nodes if n.get('b') == bi and n['k'] == 'skill']
        if lastsk:
            t3 = lastsk[-1]; nodes.append({'id': f'{bi}_X', 'b': bi, 'k': 'up', 'n': t3['n'] + '・極', 'd': t3['n'] + 'の威力が1.3倍になり、待ち時間が15%短くなる。', 'tgt': t3['id'], 'up': {'dmgMul': 1.3, 'cdMul': .85}, 'cost': 4, 'req': [t3['id']], 'x': round(t3['x'] + px * 46, 1), 'y': round(t3['y'] + py * 46, 1)})
        nodes.append({'id': f'{bi}_G', 'b': bi, 'k': 'stat', 'n': '奥義の心得', 'd': '奥義ゲージの溜まり +15%', 'stat': {'mul': {'gauge': 1.15}}, 'cost': 2, 'req': [last], 'x': round(ca * (r - 30) - px * 50, 1), 'y': round(sa * (r - 30) - py * 50, 1)})
        nodes.append({'id': f'{bi}_O', 'b': bi, 'k': 'ougi', 'n': '奥義「' + ougi[bi] + '」', 'name': ougi[bi], 'd': f'{brn[bi]["n"]}の極み。画面の敵すべてを巻きこむ大技。ゲージが満ちたら放てる。', 'style': big['t']['m'], 'elem': big['t'].get('elem'), 'cost': COST['ougi'], 'req': [last], 'x': round(ca * (r + 10), 1), 'y': round(sa * (r + 10), 1)})
        for u in (1, 2):
            nodes.append({'id': f'{bi}_U{u}', 'b': bi, 'k': 'oup', 'n': '奥義強化「' + ougi[bi] + '」' + ('壱' if u == 1 else '弐'), 'd': '奥義の威力が上がる(+35%)。' + ('さらに奥義の間、受けるダメージがなくなる時間が伸びる。' if u == 2 else ''), 'cost': 6 + u * 2, 'req': [f'{bi}_O' if u == 1 else f'{bi}_U1'], 'x': round(ca * (r + 10 + u * 58), 1), 'y': round(sa * (r + 10 + u * 58), 1)})
    CTL = CTLS.get(wid) or CTL_DEF
    for i, c in enumerate(CTL):
        a = -math.pi / 2 + (i + .5) * 2 * math.pi / 6
        nodes.append({'id': f'C_{i}', 'b': -2, 'k': 'stat', 'ctl': 1, 'n': c[0], 'd': c[1] + '(操作)', 'stat': c[2], 'cost': 2, 'req': ['root'], 'x': round(math.cos(a) * 78, 1), 'y': round(math.sin(a) * 78, 1)})
    return {'col': COL[wid], 'br': brn, 'nodes': nodes}

ALL = ['sword', 'dagger', 'spear', 'bow', 'gadget', 'hammer', 'staff', 'brush', 'axe', 'scythe', 'whip', 'fist', 'tome', 'fan', 'gunlance', 'kusari', 'shield', 'umbrella', 'harp', 'boomerang', 'hero']
OUT = {w: build(w) for w in ALL}
# 旧作にならい、最初から使える技を4つ(各枝の最初の技)
for _w, _t in OUT.items():
    for _b in range(4):
        _f = next((n for n in _t['nodes'] if n.get('b') == _b and n['k'] == 'skill'), None)
        if _f: _f['free'] = 1; _f['cost'] = 0
json.dump(OUT, open(H + '/../public/data/skilllib.json', 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
c = Counter(); ms = Counter()
for w, d in OUT.items():
    for n in d['nodes']:
        c[n['k']] += 1
        if n.get('t'): ms[n['t']['m']] += 1
print(c, ms, os.path.getsize(H + '/../public/data/skilllib.json'))
for w, d in OUT.items(): print(w, len(d['nodes']), sum(1 for n in d['nodes'] if n['k'] == 'skill'))
