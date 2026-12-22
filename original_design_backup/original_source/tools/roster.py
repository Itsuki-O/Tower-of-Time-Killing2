# 敵500体(通常350+ボス150)と、各層の構成を作る。
# もとの「ひまつぶしの塔」の敵定義(名前・行動・技)を土台に、階層テーマごとの亜種・層の主・地下の影を組み立てる。
import json, random, re
G = json.load(open('/home/claude/work/hd2d/gdefs_min.json')); D = G['defs']
SM = json.load(open('/home/claude/tower-of-time-killing2/game/public/sprites/e/meta.json'))
OUT = '/home/claude/tower-of-time-killing2/game/public/data/roster.json'
rnd = random.Random(2026)
def sheet_of(k):
  c = [k, 'B_' + k.replace('B_', '')]
  for s in SM:
    base = re.sub(r'^(R32|N33|N42|N88|N90|B55)_', '', s)
    if base == k or base == k.replace('B_', '') or s == k: return s
  alias = {'B_elderDragon': 'B55_dragon', 'B_roc': 'B55_roc', 'B_twin': 'B_twinA', 'slimeS': 'slime', 'B_mirror': 'N42_mirrorKnight', 'B_eyelet': 'B_eyelet', 'B_otherYou': '@hero'}
  return alias.get(k)
# ---- 階層テーマ ----
BIOMES = [
 dict(id='dungeon', name='朽ちた地下牢', f=(1, 10), field='b_dungeon', tint=0xdcd4ff, amb=0.65, fog=0x0b0a18, torch=0xffa35a, bgm='dungeon', elem='none', hue=0, adj=['錆びた', '湿った', '牢の', '古びた']),
 dict(id='water', name='水没した神殿', f=(11, 20), field='b_water', tint=0xd8f0ff, amb=0.75, fog=0x06202a, torch=0x7ad8ff, bgm='water', elem='water', hue=190, adj=['水底の', '泡沫の', '潮騒の', '藻をまとう']),
 dict(id='desert', name='砂に沈む遺跡', f=(21, 30), field='b_desert', tint=0xfff0d8, amb=0.85, fog=0x2a1a0a, torch=0xffc070, bgm='desert', elem='earth', hue=35, adj=['砂塵の', '灼砂の', '蜃気楼の', '干からびた']),
 dict(id='library', name='果てなき大書庫', f=(31, 40), field='b_library', tint=0xfff0e0, amb=0.7, fog=0x1a1008, torch=0xffb060, bgm='library', elem='dark', hue=280, adj=['頁の', '墨染めの', '禁書の', '栞の']),
 dict(id='ice', name='凍てつく氷窟', f=(41, 50), field='b_ice', tint=0xe8f4ff, amb=0.85, fog=0x0a1a2a, torch=0x9ad8ff, bgm='ice', elem='ice', hue=200, adj=['氷結の', '霜の', '吹雪の', '凍える']),
 dict(id='toys', name='おもちゃ箱の間', f=(51, 55), field='b_toys', tint=0xfff4fa, amb=0.95, fog=0x2a1a30, torch=0xffd0f0, bgm='toys', elem='none', hue=320, adj=['ぜんまいの', '色紙の', 'つぎはぎの', 'ころころ']),
 dict(id='storm', name='嵐の空中回廊', f=(56, 60), field='b_storm', tint=0xe0e8ff, amb=0.8, fog=0x101828, torch=0xc8d8ff, bgm='storm', elem='thunder', hue=55, adj=['雷鳴の', '嵐の', '稲妻の', '風切りの']),
 dict(id='magma', name='煮えたぎる溶岩窟', f=(61, 70), field='b_magma', tint=0xffe0d0, amb=0.7, fog=0x2a0a04, torch=0xff6a2a, bgm='magma', elem='fire', hue=10, adj=['灼熱の', '熔けた', '火の粉の', '焦げた']),
 dict(id='crumble', name='崩れゆく回廊', f=(71, 75), field='b_crumble', tint=0xe8e4ec, amb=0.6, fog=0x141218, torch=0xd0c0ff, bgm='crumble', elem='dark', hue=260, adj=['崩れかけの', '瓦礫の', '朽ち果てた', '亡びの']),
 dict(id='dream', name='まどろみの夢路', f=(76, 80), field='b_dream', tint=0xfff0ff, amb=0.95, fog=0x2a1438, torch=0xffb0ff, bgm='dream', elem='light', hue=300, adj=['夢うつつの', 'まどろむ', '綿菓子の', '幻の']),
 dict(id='space', name='星海の回廊', f=(81, 90), field='b_space', tint=0xd8e0ff, amb=0.6, fog=0x02040e, torch=0x8ab0ff, bgm='space', elem='light', hue=230, adj=['星屑の', '彗星の', '銀河の', '虚空の']),
 dict(id='clock', name='刻の歯車塔', f=(91, 99), field='b_clock', tint=0xfff0d8, amb=0.75, fog=0x1a1004, torch=0xffd080, bgm='clock', elem='metal', hue=40, adj=['刻む', '真鍮の', '逆回りの', '止まった']),
 dict(id='throne', name='第100層 玉座の間', f=(100, 100), field='b_throne', tint=0xf0e8ff, amb=0.7, fog=0x0a0618, torch=0xd8b0ff, bgm='throne', elem='dark', hue=270, adj=['王の']),
]
SP = {
 'dungeon': ['slime', 'bat', 'goblin', 'skel', 'skelArcher', 'spider', 'himamushi', 'bombBug', 'ghost', 'knight', 'golem', 'mimic', 'poisonSlime', 'rustHound', 'shaman'],
 'water': ['eel', 'crab', 'drownedKnight', 'starJelly', 'tentacle', 'inkBlob', 'tarMaw', 'poisonSlime', 'myconid', 'wisp', 'maneater', 'slime', 'venomSpider', 'frostWolf'],
 'desert': ['salamander', 'rockWorm', 'caveGiant', 'goblin', 'bomberGoblin', 'thunderBeast', 'venomSpider', 'spiderQueen', 'assassin', 'shadowLancer', 'mimic', 'skelArcher', 'golem', 'chiefShaman'],
 'library': ['pageEater', 'inkBlob', 'candleImp', 'skelMage', 'ghost', 'phantomKnight', 'glassAngel', 'ashPriest', 'mirrorKnight', 'wisp', 'bloodShaman', 'mimic', 'assassin'],
 'ice': ['frostWolf', 'iceWolf', 'yeti', 'iceFairy', 'iceGolem', 'frostMage', 'crystalBug', 'shadowWolf', 'slimeKing', 'bigKnight', 'crab'],
 'toys': ['mimic', 'springSpider', 'gearGnawer', 'bombBug', 'candleImp', 'himamushi', 'slime', 'inkBlob'],
 'storm': ['stormBat', 'thunderSpirit', 'thunderbird', 'thunderBeast', 'eel', 'gargoyle', 'vampBat'],
 'magma': ['magmaSlime', 'magmaGolem', 'fireSpirit', 'flameImp', 'salamander', 'lavaCentipede', 'fireDemon', 'bomberGoblin', 'rockWorm'],
 'crumble': ['armorSkel', 'bigKnight', 'phantomKnight', 'shadowLancer', 'gargoyle', 'caveGiant', 'ghost', 'assassin'],
 'dream': ['wisp', 'starJelly', 'glassAngel', 'himamushi', 'inkBlob', 'candleImp', 'maneater', 'iceFairy'],
 'space': ['starJelly', 'wisp', 'glassAngel', 'thunderSpirit', 'crystalBug', 'B_eyelet', 'tentacle', 'assassin', 'shadowWolf', 'mirrorKnight'],
 'clock': ['gearSoldier', 'gearGuardian', 'cogKnight', 'gearGnawer', 'springSpider', 'rustHound', 'armorSkel'],
 'throne': [],
}
BOSS = {
 'dungeon': ['B_junk', 'B_junkKing', 'B_ratKing', 'B_mimicKing'], 'water': ['B_inkKraken', 'B_slimeEmperor', 'B_abyssQueen', 'B_nursery'],
 'desert': ['B_boneSerpent', 'B_colossus', 'B_worldTree', 'B_hourglass'], 'library': ['B_twin', 'B_ashBishop', 'B_mirror', 'B_eyes', 'B_ancestor'],
 'ice': ['B_wolfKing', 'B_yetiKing', 'B_crystalQueen'], 'toys': ['B_kendama', 'B_blocks', 'B_doodle', 'B_jester', 'B_paperEagle'],
 'storm': ['B_observer', 'B_stormDragon', 'B_thunderLord', 'B_stormBeast', 'B_roc'], 'magma': ['B_core', 'B_infernal', 'B_magmaTitan', 'B_phoenix', 'B_witch'],
 'crumble': ['B_fallenSword', 'B_gargoyleLord', 'B_shadowLord', 'B_aegisWarden'], 'dream': ['B_dreamSheep', 'B_kaleido', 'B_unicorn', 'B_empress', 'B_oblivion'],
 'space': ['B_starSeer', 'B_bloodEye', 'B_himaShard', 'B_twinDragon', 'B_elderDragon', 'B_engine'],
 'clock': ['B_clockKeeper', 'B_gearQueen', 'B_foreman', 'B_hourglass', 'B_engine', 'B_chessKing', 'B_colossus', 'B_otherYou', 'B_junkKing'],
}
BIG = ['golem', 'knight', 'caveGiant', 'slimeKing', 'spiderQueen', 'bigKnight', 'iceWolf', 'yeti', 'gearGuardian', 'fireDemon', 'chiefShaman', 'magmaGolem', 'iceGolem', 'drownedKnight', 'mirrorKnight', 'phantomKnight', 'thunderBeast', 'tentacle', 'crab', 'cogKnight', 'lavaCentipede', 'mimic', 'glassAngel', 'gargoyle']
TIER = ['', '強化', '古き']
EPI = ['番人', '主', '覇者', '長', '大将', '親玉', '支配者', '守り手', '首領', '帝']
ELEMCOL = {'none': 0xffe0a0, 'water': 0x6ad0ff, 'earth': 0xe0b070, 'dark': 0xb080ff, 'ice': 0xa8e8ff, 'thunder': 0xfff070, 'fire': 0xff7a3a, 'light': 0xfff0c0, 'metal': 0xd8c890}
AIMAP = {'melee': 'melee', 'pack': 'melee', 'swarm': 'melee', 'fly': 'flyer', 'kite': 'ranged', 'ranged': 'ranged', 'support': 'ranged', 'mid': 'heavy', 'boss': 'boss', 'assassin': 'melee', 'tentacle': 'ranged', 'gargoyle': 'flyer', 'belt': 'melee', 'static': 'static', 'ghost': 'flyer'}
E = {}; used = set()
def uniq(n):
  b = n; i = 2
  while n in used: n = b + '・' + '弐参肆伍陸漆捌玖'[min(i - 2, 7)]; i += 1
  used.add(n); return n
def mk(eid, base, name, floor, hue=0, sat=1.0, bri=1.0, scale=.82, boss=False, tier=0, elem='none', extra=None, basement=False, desc=''):
  b = D[base]; sh = sheet_of(base)
  if not sh: return None
  k = 1 + .06 * (floor - 1) + (.0004 * (floor - 1) ** 2)
  if basement: k *= 2.6
  bh = min(max(b['hp'], 500), 1500) if b.get('ai') == 'boss' else (min(b['hp'], 160) if boss else b['hp'])
  hp = round(bh * k * (1 + .25 * tier) * (2.6 if boss and not b.get('ai') == 'boss' else 1))
  atk = round((5 + floor * .55) * (1 + .12 * tier) * (2.6 if basement else 1), 1)
  moves = [dict(m) for m in b.get('moves', [])]
  if extra: moves += extra
  ai = AIMAP.get(b.get('ai'), 'melee')
  if boss and ai != 'boss': ai = 'boss'
  e = dict(id=eid, base=base, name=name, sheet=sh, hue=hue, sat=sat, bri=bri, scale=scale, hp=hp, atk=atk, spd=b.get('spd', 2), r=b.get('r', .5) * (1.25 if scale > .9 else 1),
           ai=ai, role=b.get('role', b.get('ai')), moves=moves, col=ELEMCOL.get(elem, 0xffe0a0), sp=max(1, round((2 + floor * .25) * (6 if boss else 1) * (1 + tier * .3))), boss=boss, tier=tier,
           elem=elem, floor=floor, kbRes=b.get('kbRes', 1 if boss else 0), fly=b.get('ai') in ('fly', 'gargoyle', 'ghost') or base == 'B_eyelet', split=b.get('split'), summonT=None, desc=desc, basement=basement)
  E[eid] = e; return e
# ---- 通常敵: テーマごとに種族×段階 ----
normals = {}
for B in BIOMES:
  if not SP[B['id']]: continue
  f0, f1 = B['f']; span = f1 - f0 + 1; lst = []
  for si, sp in enumerate(SP[B['id']]):
    if sp not in D: continue
    nt = 3 if span >= 10 else 2
    for t in range(nt):
      fl = f0 + int(span * t / nt)
      adj = B['adj'][(si + t) % len(B['adj'])]
      if adj.rstrip('の')[:1] in D[sp]['name']: adj = B['adj'][(si + t + 1) % len(B['adj'])]
      if adj.rstrip('の')[:1] in D[sp]['name']: adj = B['adj'][(si + t + 2) % len(B['adj'])]
      nm = D[sp]['name'] if (B['id'] == 'dungeon' and t == 0) else (adj + D[sp]['name'] if t < 2 else (('古の' + B['adj'][(si + 2) % len(B['adj'])] + D[sp]['name']) if D[sp]['name'][-1] in '長王帝' else B['adj'][(si + 2) % len(B['adj'])] + D[sp]['name'] + 'の長'))
      hue = 0 if B['id'] == 'dungeon' and t == 0 else (B['hue'] - 0 + t * 18 + rnd.randint(-12, 12)) % 360 if t > 0 or B['id'] not in ('dungeon',) else 0
      if t == 0 and B['id'] != 'dungeon': hue = (rnd.randint(-25, 25)) % 360 if B['elem'] == 'none' else (B['hue'] + rnd.randint(-15, 15)) % 360
      eid = '%s_%s_%d' % (B['id'], sp, t)
      e = mk(eid, sp, uniq(nm), fl, hue=hue if not (B['id'] == 'dungeon' and t == 0) else 0, sat=1.0 + .1 * t, bri=1.0, tier=t, elem=B['elem'] if t > 0 or B['id'] != 'dungeon' else 'none',
             desc='%sに棲む%s。' % (B['name'], D[sp]['name']))
      if e: e['hueMode'] = 'abs' if B['elem'] != 'none' and not (B['id'] == 'dungeon') else 'rel'; lst.append(eid)
  normals[B['id']] = lst
tower_norm = sum(len(v) for v in normals.values())
# 地下の影(色違い)
bas_norm = []
pool = [e for e in list(E.values())]
rnd.shuffle(pool)
for i, e in enumerate(pool[:max(0, 350 - tower_norm)]):
  fl = 1 + i % 100
  ne = mk('deep_' + e['id'], e['base'], uniq('影の' + D[e['base']]['name'] + ('' if e['tier'] < 2 or D[e['base']]['name'][-1] in '長王帝' else 'の長')), fl, hue=(e['hue'] + 160) % 360, sat=.55, bri=.8, tier=e['tier'], elem='dark', basement=True, desc='地下に沈んだ塔の影。光を嫌う。')
  if ne: ne['hueMode'] = 'abs'; ne['shadow'] = 1; bas_norm.append(ne['id'])
# ---- ボス: 各層の主(100) ----
SLAM = dict(id='bossSlam', kind='aoe', shape='circle', at='self', rad=3.2, wind=1.0, range=4, cd=5, dmg=16, kb=8, rec=.8)
RING = dict(id='bossRing', kind='barrage', shape='ring', at='self', rad=2, wind=.9, range=30, cd=7, dmg=7, n=14, waves=2, pat='ring', rec=.5)
CHARGE = dict(id='bossCharge', shape='rect', len=7, wid=1.6, wind=.8, dash=.45, dspd=16, dmg=15, kb=8, rec=.9, cd=4.5, range=8)
guards = {}; bi = 0
for B in BIOMES:
  f0, f1 = B['f']
  if B['id'] == 'throne':
    e = mk('g100', 'B_ruler', '塔の王', 100, scale=.95, boss=True, elem='dark', desc='塔のすべてを治める王。退屈をきらい、挑む者を待ち続けていた。'); e['hueMode'] = 'rel'; guards[100] = 'g100'; continue
  bl = [b for b in BOSS[B['id']] if b in D]; big = [s for s in SP[B['id']] if s in BIG] or [s for s in SP[B['id']]]
  for fl in range(f0, f1 + 1):
    idx = fl - f0
    if B['id'] == 'clock':  # 91-99は層ごとに決まったボス
      bb = bl[idx % len(bl)]; nm = D[bb]['name'] if bb != 'B_otherYou' else 'もう一人のあなた'
      e = mk('g%d' % fl, bb, uniq('第%d刻 %s' % (fl - 90, nm)), fl, scale=.9, boss=True, elem=B['elem'], desc='時計塔の%d番目の番人。' % (fl - 90)); e['hueMode'] = 'rel'
    elif fl == f1 or (fl - f0) % 3 == 2:
      bb = bl[(idx // 3) % len(bl)] if bl else big[0]
      first = all(E[g]['base'] != bb for g in guards.values())
      nm = D[bb]['name'] if first else B['adj'][idx % len(B['adj'])] + D[bb]['name']
      e = mk('g%d' % fl, bb, uniq(nm), fl, hue=0 if first else (B['hue'] + idx * 25) % 360, scale=.9, boss=True, elem=B['elem'], desc='%sに君臨する者。' % B['name']); e['hueMode'] = 'rel' if first else 'abs'
    else:
      sp = big[idx % len(big)]
      nm = D[sp]['name'] + 'の' + EPI[(fl * 7) % len(EPI)]
      if nm in used: nm = B['adj'][idx % len(B['adj'])] + nm
      e = mk('g%d' % fl, sp, uniq(nm), fl, hue=(B['hue'] + 40 + idx * 13) % 360, sat=1.2, scale=1.25, boss=True, tier=min(2, fl // 15), elem=B['elem'], extra=[dict(SLAM), dict(RING) if idx % 2 else dict(CHARGE)], desc='群れを率いる大きな%s。' % D[sp]['name']); e['hueMode'] = 'abs'
    guards[fl] = e['id']
# 地下の主(49色違い+地下100層の新ボス)
bguards = {}
gl = [guards[f] for f in sorted(guards)]
for i in range(49):
  fl = (i + 1) * 2; src = E[gl[(i * 2 + 1) % len(gl)]]
  e = mk('bg%d' % fl, src['base'], uniq('影の' + D[src['base']]['name'] if src['base'] in D else '影の主'), fl, hue=(src['hue'] + 170) % 360, sat=.6, bri=.85, scale=src['scale'], boss=True, tier=2, elem='dark', basement=True,
         extra=[dict(RING)], desc='地下に映った主の影。')
  e['hueMode'] = 'abs'; e['shadow'] = 1; bguards[fl] = e['id']
VOID = [dict(id='voidRain', kind='strikeRing', shape='circle', at='target', rad=1.6, wind=.9, range=30, cd=4, n=8, ring=3.4, dmg=22, col=0xb06aff, rec=.5),
        dict(id='voidBeam', kind='beam', shape='rect', len=18, wid=2.2, wind=1.0, range=20, cd=5, dmg=26, col=0xb06aff, rec=.7),
        dict(id='voidCall', kind='summon', type='wisp', n=3, max=4, shape='circle', at='self', rad=2, wind=.8, range=30, cd=12, rec=.5),
        dict(id='voidRing', kind='barrage', shape='ring', at='self', rad=2.4, wind=.8, range=30, cd=6, dmg=12, n=24, waves=3, pat='ring', col=0xd09aff, rec=.4)]
e = mk('bg100', 'B_himaTrue', '底なしの虚(うろ)', 100, hue=275, sat=1.3, bri=1.1, scale=1.05, boss=True, tier=2, elem='dark', basement=True, extra=VOID, desc='地下100層、塔の根に巣食う虚。時間そのものを喰らう。')
e['hueMode'] = 'abs'; e['moves'] = e['moves'] + []; bguards[100] = 'bg100'
# 屋上: 元英雄(専用の姿)
E['roof'] = dict(id='roof', base='roof', name='元英雄 アステル', sheet='@exhero', hue=0, sat=1, bri=1, hueMode='rel', scale=.95, hp=9000, atk=70, spd=4.2, r=.6, ai='boss', role='boss', boss=True, tier=3, elem='light', col=0xfff0a0, sp=500, floor=101, kbRes=1, fly=False,
  moves=[dict(id='heroDash', shape='rect', len=9, wid=1.5, wind=.55, dash=.5, dspd=22, dmg=34, kb=9, rec=.6, cd=3, range=10),
         dict(id='heroStars', kind='strikeRing', shape='circle', at='target', rad=1.5, wind=.8, range=30, cd=5, n=7, ring=3, dmg=30, col=0xfff0a0, rec=.5),
         dict(id='heroWave', kind='beam', shape='rect', len=16, wid=1.8, wind=.85, range=18, cd=4.5, dmg=36, col=0xffe080, rec=.7),
         dict(id='heroBlink', kind='blink', shape='circle', at='target', rad=1.8, wind=.4, range=20, cd=4, dmg=32, behind=1, rec=.6),
         dict(id='heroNova', kind='barrage', shape='ring', at='self', rad=2.4, wind=.9, range=30, cd=8, dmg=22, n=28, waves=3, pat='ring', col=0xfff6c0, rec=.5)],
  desc='かつて塔の頂に立った英雄。退屈に呑まれ、今は塔を守る側に立っている。', phases=3)
# ---- 主ひとりひとりに固有技と飾りをつける / 見た目の重なりをなくす ----
SIGT = [
 ('流星', dict(kind='strikeRing', shape='circle', at='target', rad=1.5, wind=.9, range=30, n=8, ring=3.2, dmg=18, rec=.5)),
 ('十字閃', dict(kind='cross', shape='rect', len=16, wid=1.5, wind=1.0, range=30, dmg=20, rec=.6)),
 ('螺旋弾', dict(kind='barrage', shape='ring', at='self', rad=2.2, wind=.8, range=30, dmg=9, n=10, waves=6, pat='spiral', rec=.5)),
 ('大落下', dict(kind='aoe', shape='circle', at='target', rad=1.8, wind=1.0, range=30, multi=7, dmg=17, rec=.6)),
 ('追い牙', dict(kind='spikeLine', shape='circle', at='target', rad=1, wind=.8, range=16, n=10, step=1.3, gap=.05, fan=3, fanA=.5, dmg=15, rec=.6)),
 ('地鳴り', dict(kind='waves', shape='ring', at='self', rad=8, wind=.9, range=12, n=4, dmg=16, rec=.7)),
 ('檻', dict(kind='strikeRing', shape='circle', at='target', rad=1.1, wind=1.1, range=30, n=12, ring=2.4, dmg=15, rec=.6)),
 ('呪いの雨', dict(kind='place', shape='circle', at='target', rad=1.3, wind=.9, range=30, multi=6, dmg=8, rec=.5, hz=dict(type='curse', r=1.2, life=5, dmg=3, st='curse'))),
 ('双撃', dict(shape='rect', len=8, wid=1.8, wind=.7, dash=.5, dspd=20, dmg=20, kb=9, rec=.5, range=10)),
 ('引き寄せ', dict(kind='pull', shape='cone', arc=2.4, len=12, range=12, wind=.8, dmg=8, push=-10, rec=.4)),
 ('薙ぎ払い', dict(kind='sweepWall', shape='circle', at='target', rad=1, wind=1.0, range=20, cols=7, rows=6, gap=.18, dmg=15, rec=.7)),
 ('光輪', dict(kind='barrage', shape='ring', at='self', rad=2.6, wind=.9, range=30, dmg=11, n=22, waves=4, pat='ring', rec=.5)),
]
ELW = {'none': ['古き', '大いなる'], 'water': ['水禍の', '渦潮の'], 'earth': ['砂塵の', '岩砕きの'], 'dark': ['闇夜の', '黒き'], 'ice': ['氷晶の', '凍てつく'], 'thunder': ['雷霆の', '轟く'], 'fire': ['灼熱の', '業火の'], 'light': ['星明かりの', '白き'], 'metal': ['鋼の', '刻みの']}
ORN = ['halo', 'motes', 'crown', 'wings', 'runes', 'flames', 'shards', 'rings']
signames = set()
for i, e in enumerate(sorted([e for e in E.values() if e['boss']], key=lambda x: (x.get('basement', False), x['floor'], x['id']))):
  tn, tm = SIGT[(i * 7 + len(e['name'])) % len(SIGT)]; m = dict(tm); m['id'] = 'sig_' + e['id']; m['cd'] = 6 + (i % 4); m['col'] = e['col']; m['tcol'] = e['col']
  for k in ('n', 'ring', 'multi', 'waves', 'rad', 'len'):
    if k in m: m[k] = round(m[k] * (0.85 + ((i * 37) % 30) / 100), 2) if isinstance(m[k], float) else max(2, int(m[k] + ((i * 3) % 3) - 1))
  w = ELW.get(e['elem'], ELW['none']); nm = w[i % 2] + tn
  j = 0
  while nm in signames: j += 1; nm = w[(i + j) % 2] + tn + '・' + '壱弐参肆伍陸漆捌玖拾'[min(j - 1, 9)]
  signames.add(nm); m['sig'] = nm; e['sig'] = nm; e['moves'] = e['moves'] + [m]; e['orn'] = ORN[(i * 5 + e['floor']) % len(ORN)]
seen = set()
for e in E.values():
  key = (e['sheet'], e['hue'] % 360, round(e['sat'], 2), round(e['bri'], 2), e['scale'])
  while key in seen: e['hue'] = (e['hue'] + 23) % 360; e['hueMode'] = 'abs'; key = (e['sheet'], e['hue'] % 360, round(e['sat'], 2), round(e['bri'], 2), e['scale'])
  seen.add(key)
# ---- 層ごとの構成 ----
FORM = ['line', 'circle', 'pincer', 'wedge', 'scatter', 'guard']
def wave_for(lst, fl, n, rng):
  best = {}
  for e in lst:
    x = E[e]
    if x['floor'] <= fl and (x['base'] not in best or E[best[x['base']]]['tier'] < x['tier']): best[x['base']] = e
  cand = list(best.values()) or lst[:3]
  pick = rng.sample(cand, min(len(cand), rng.randint(2, 4)))
  return [pick[i % len(pick)] if i < len(pick) else rng.choice(pick) for i in range(n)]
floors = {}
for B in BIOMES:
  f0, f1 = B['f']
  for fl in range(f0, f1 + 1):
    rr = random.Random(fl * 31)
    rooms = []
    if B['id'] != 'throne':
      for r in range(2):
        n = min(9, 3 + fl // 12 + r + rr.randint(0, 1))
        rooms.append(dict(form=rr.choice(FORM), waves=[wave_for(normals[B['id']], fl, n, rr), wave_for(normals[B['id']], fl, max(2, n - 2), rr)] if fl > 3 or r else [wave_for(normals[B['id']], fl, n, rr)]))
    floors[fl] = dict(biome=B['id'], rooms=rooms, guard=guards[fl])
bfloors = {}
for fl in range(1, 101):
  rr = random.Random(fl * 97); bid = BIOMES[min(11, (fl - 1) // 9)]['id']
  lst = [x for x in bas_norm if E[x]['floor'] <= fl][-10:] or bas_norm[:6]
  rooms = [dict(form=rr.choice(FORM), waves=[[rr.choice(lst) for _ in range(min(10, 4 + fl // 15))], [rr.choice(lst) for _ in range(min(8, 3 + fl // 20))]]) for _ in range(2)]
  bfloors[fl] = dict(biome=bid, rooms=rooms, guard=bguards.get(fl))
nb = sum(1 for e in E.values() if e['boss'] and e['id'] != 'roof'); nn = sum(1 for e in E.values() if not e['boss'])
json.dump(dict(biomes=BIOMES, enemies=E, floors=floors, basement=bfloors), open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print('normal', nn, 'boss', nb, 'total', nn + nb, '+roof')
