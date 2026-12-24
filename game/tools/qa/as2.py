# 全画面を撮る: allscr.py 出力名 [m|p]   PORT で対象のビルドを選ぶ
import subprocess,sys
out=sys.argv[1];mob=sys.argv[2:]
R="document.querySelectorAll('.scr [data-x],.cir .close').forEach(e=>e.click());await __run(.3);document.querySelectorAll('.scr,.dialog,.results,.pickm,.cir,.summon,.ask2').forEach(e=>e.remove());GAME.stage?.close?.();GAME.ui.modal=false;GAME.paused=false;GAME.treeOpen=false;GAME.ui.dlgOpen=false;GAME.ui.hud.style.visibility='';"
S=["0",
"document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.mode='lobby';GAME.enterLobby(true);SAVE.d.hasKey=true;SAVE.d.petsMet=['pyon','hinoko','mofu','kame'];SAVE.d.dex={g1:3,dungeon_slime_0:4,dungeon_ghost_0:9,dungeon_goblin_0:2,g2:1,g3:1};SAVE.d.ach={};await __run(4)",
"GAME.ui.dialog('案内人ミルラ',['また来たのかい。塔は今日も、あんたを待っておるよ。'],['挑む','話を聞く','やめる'])",
R+"GAME.chooseWeapon();await __slp(900);await __run(1)",
R+"GAME.ui.settings({onPets(){},onDex(){},onHistory(){},onTut(){},onTitle(){}})",R+"GAME.ui.settings()",
R+"GAME.ui.petList(['pyon','hinoko','mofu','kame'])",R+"GAME.ui.dex(ASSETS.roster);await __slp(500)",R+"GAME.ui.wardrobe('ach');await __slp(200)",R+"GAME.ui.wardrobe('outfit');await __slp(300)",R+"GAME.ui.news()",
R+"GAME.enterTraining();await __run(4)"]
T=["0","const W=GAME.W;const ids=Object.keys(ASSETS.roster.enemies).filter(k=>k.startsWith('dungeon_'));for(let i=0;i<6;i++)GAME.testSpawn(ids[i*3],i*3-8);await __slp(500);await __run(1.4)",
"const W=GAME.W;for(const e of [...W.enemies])e.dispose();W.enemies.length=0;for(const n of BUILD.tree('sword').nodes.slice(0,14))BUILD.learn('sword',n.id);const T0=TREE_;for(let k=0;k<3;k++)for(const n of T0.slice(0,14))BUILD.learnC(n.id);GAME.openStar();await __slp(500)",
"document.querySelector('.cir [data-m=w]').click();await __run(.8);const q=document.querySelectorAll('.nd.sk');q[0]?.click();await __run(.4)",
"document.querySelector('.cir .map').click()",
R+"PICK_.showPick('sword',PICK_.roll('sword'),{onDone(){},onTree(){}})",
R+"GAME.ui.settings({inRun:true,onPets(){},onDex(){},onHistory(){}})",
R+"GAME.W.combat.s.total=48210;GAME.W.combat.s.time=312;GAME.W.combat.s.kills=43;RESULTS.showResults(GAME.W.combat.s,{kind:'tower',reason:'敗北',floor:'第12層',room:'部屋2',label:'塔の挑戦'})",
R+"GACHA_.revealPet('hinoko');await __run(4)",
R+"GAME.run.room=2;GAME.buildTowerRoom();await __run(6)"]
subprocess.run(['timeout','900','python3','scr0.py',out+'_a',';;'.join([S[0],S[1],S[7]])]+mob)
subprocess.run(['timeout','900','python3','scr.py',out+'_b',';;'.join(T[:4]+T[9:])]+mob)
