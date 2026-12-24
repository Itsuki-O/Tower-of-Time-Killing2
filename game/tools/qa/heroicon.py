import sys,os;os.chdir('/home/claude/tower-of-time-killing2/game/tools/sculpt');sys.path.insert(0,'.')
import wp
from wp import *
import sc as sc_
N='/home/claude/tower-of-time-killing2/game/public/ui_hd/';old=Image.open(N+'hero.webp').convert('RGBA');W=old.width;b=old.getbbox();print(W,b)
sc_.EDGE[0]=.3
def one(sc):
  s=S();s.push((0,0,0),rz(.0));wp.E['hero'](s);s.pop();r,_,_=render(s,.12,.08,sc,tones=6);r=outline(np.pad(r,((2,2),(2,2),(0,0))));i=Image.fromarray(r);return i.crop(i.getbbox())
i=one(3.);k=3.*61/i.height;i=one(k);c=i.resize((i.width*2,i.height*2),0);c.save(N+'hero2.webp',lossless=True);print(c.size)
o=Image.new('RGB',(400,140),(60,56,80));[o.paste(x,(j*100+4,4),x) for j,x in enumerate((old,c,Image.open(N+'sword.webp').convert('RGBA')))];o.resize((1200,420),0).save('/tmp/qa/hi.png')
