# 訓練場・戦闘・3択・結果・星脈  hud.py out [m]
import subprocess,sys
R="document.querySelectorAll('.setx,.pause,.wsel,.sheetv,.news,.dialog,.wardrobe,.dd,.results,.pickm,.dlg').forEach(e=>e.remove());GAME.ui.modal=false;GAME.paused=false;"
S=["document.querySelector('.title')?.remove();GAME.titleS?.close();GAME.titleS=null;GAME.mode='lobby';GAME.enterLobby(true);await __run(4);"+R,
"GAME.ui.wipe(()=>{GAME.mode='train';GAME.buildTraining();GAME.W.hero.x=0;GAME.W.hero.z=2});await __run(3);"+R]
subprocess.run(['timeout','560','python3','scr0.py',sys.argv[1],';;'.join(S)]+sys.argv[2:])
S=["BUILD.addC(20);BUILD.addW('sword',20);document.querySelectorAll('.banner,.toast').forEach(e=>e.remove())","delete GAME.maybePick;GAME.W.hero.x=0;GAME.paused=false;GAME.maybePick();await __slp(600)"]
subprocess.run(['timeout','560','python3','scr.py',sys.argv[1]+'b',';;'.join(S)]+sys.argv[2:])
from PIL import Image
a=Image.open(sys.argv[1]+'.png');b=Image.open(sys.argv[1]+'b.png');o=Image.new('RGB',(2000,a.height+b.height));o.paste(a,(0,0));o.paste(b,(0,a.height));o.save(sys.argv[1]+'.png')
