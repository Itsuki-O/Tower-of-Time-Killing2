# 画面いろいろ(実際の開き方で開く)  menus2.py out [m]
import subprocess,sys
mob=sys.argv[2:]
R="document.querySelectorAll('.setx,.pause,.wsel,.sheetv,.news,.dialog,.wardrobe,.dd,.results,.pickm').forEach(e=>e.remove());GAME.ui.modal=false;GAME.paused=false;"
S=["0",
"document.querySelector('.title')?.remove();GAME.mode='lobby';GAME.enterLobby(true);document.querySelectorAll('.dlg').forEach(e=>e.remove());SAVE.d.hasKey=true;SAVE.d.petsMet=['pyon','hinoko','mofu','kame'];SAVE.d.dex={g001:3};await __run(3);GAME.ui.dialog('案内人ミルラ',['また来たのかい。塔は今日も、あんたを待っておるよ。'],['挑む','話を聞く','やめる'])",
R+"GAME.ui.settings({onPets(){},onDex(){},onHistory(){},onTut(){},onTitle(){}})",
R+"GAME.chooseWeapon();await __slp(500)",R+"GAME.ui.petList(['pyon','hinoko','mofu','kame'])",R+"GAME.ui.dex(ASSETS.roster);await __slp(400)",R+"GAME.ui.wardrobe('outfit');await __slp(300)",R+"GAME.ui.news()"]
subprocess.run(['timeout','560','python3','scr0.py',sys.argv[1],';;'.join(S)]+mob)
