import json,base64,sys,os,io
from PIL import Image
D=int(os.environ.get('DENS','2'));src=sys.argv[1];outd=sys.argv[2];os.makedirs(outd,exist_ok=True)
fr=json.load(open(src));meta={}
def up(v):return -(-v//D)*D
for s,v in fr.items():
  F=v['fr'];ims=[]
  L=R=U=Dn=0
  for f in F:
    yo=int(round(f['yo']*24*D))
    L=max(L,int(f['ox']+0.5));R=max(R,f['W']-int(f['ox']+0.5));U=max(U,int(f['oy']+0.5)+yo);Dn=max(Dn,f['H']-int(f['oy']+0.5))
    if f['g']:g=f['g'];L=max(L,int(g['ox']+.5));R=max(R,g['W']-int(g['ox']+.5));U=max(U,int(g['oy']+.5));Dn=max(Dn,g['H']-int(g['oy']+.5))
  L=up(L+1);R=up(R+1);U=up(U+1);Dn=up(max(Dn,2))
  cw=L+R;ch=U+Dn;n=len(F);cols=max(1,min(n,4096//cw));rows=-(-n//cols)
  sheet=Image.new('RGBA',(cols*cw,rows*ch),(0,0,0,0))
  for i,f in enumerate(F):
    cx=(i%cols)*cw;cy=(i//cols)*ch;yo=int(round(f['yo']*24*D))
    if f['g']:g=f['g'];gi=Image.frombytes('RGBA',(g['W'],g['H']),base64.b64decode(g['img']));sheet.alpha_composite(gi,(cx+L-int(g['ox']+.5),cy+U-int(g['oy']+.5)))
    im=Image.frombytes('RGBA',(f['W'],f['H']),base64.b64decode(f['img']));sheet.alpha_composite(im,(cx+L-int(f['ox']+.5),cy+U-yo-int(f['oy']+.5)))
  sheet.save(f'{outd}/{s}.png')
  A={'idle':[[0,240],[1,240],[2,240],[3,240]],'walk':[[4,115],[5,115],[6,115],[7,115],[8,115],[9,115]],'wind':[[10,9e3]],'atk':[[11,9e3]],'rec':[[12,9e3]],'stun':[[0,9e3]],'guard':[[10,9e3]],'stone':[[0,9e3]]}
  meta[s]={'cw':cw//D,'ch':ch//D,'ground':U//D,'cols':cols,'rows':rows,'d':D,'anims':A,'key':v['key'],'wing':1 if v.get('winged') else 0,'drag':1 if v.get('fly') else 0}
mp=outd+'/meta.json';old=json.load(open(mp)) if os.path.exists(mp) else {};old.update(meta);json.dump(old,open(mp,'w'))
print(len(meta))
