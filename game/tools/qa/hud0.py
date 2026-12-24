import subprocess,sys
R="document.querySelectorAll('.setx,.pause,.wsel,.sheetv,.news,.dialog,.wardrobe,.dd,.results,.pickm,.dlg,.banner,.toast').forEach(e=>e.remove());GAME.ui.modal=false;GAME.paused=false;"
C="(()=>{const H=GAME.W.hero;H.x=%s;H.z=%s;GAME.R.follow(H.x,H.z,1,true)})();"
S=["document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.mode='lobby';GAME.enterLobby(true);await __run(4);"+R]
for x,z in((-11,0),(11,0)):S.append(C%(x,z)+R)
S+=["GAME.ui.wipe(()=>{GAME.mode='train';GAME.buildTraining();GAME.W.hero.x=0;GAME.W.hero.z=2});await __run(3);"+R]
subprocess.run(['timeout','560','python3','scr0.py',sys.argv[1],';;'.join(S)]+sys.argv[2:])
