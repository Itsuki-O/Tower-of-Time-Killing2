# 顔の絵: まつげ・まぶた・瞳・眉・鼻・口を、線と塗りで描く。頭の立体の面に写して使う(sculpt3.c の setface)
# 座標は頭の中の長さ(右=x+, 上=y+)。表情: None ふつう / close / talk / smile / smilet / grim / grimt / sad / sadt / surprise / shout
import cairocffi as cr,numpy as np
from math import pi
PPU=26;U0,V0,WU,HU=-6.,5.,12.,10.
H=lambda c:((c>>16&255)/255,(c>>8&255)/255,(c&255)/255)
def mixc(a,b,t):a,b=H(a),H(b);return tuple(x*(1-t)+y*t for x,y in zip(a,b))
# 人となりを目もとで描き分ける: w 目の幅/2, h 高さ, x 目の間, y 高さ, tilt 目じりの上がり, lid 上まぶたの下がり, brow (内側の高さ,外側の高さ,太さ,長さ), lash まつげの量, shape 口もと
ST={'base':dict(w=1.0,h=1.02,x=1.88,y=-.42,tilt=.10,lid=.06,b=(1.34,1.72,.30,1.15),lash=.55,mw=.62,mc=.06),
 'knight':dict(w=1.0,h=.98,x=1.90,y=-.45,tilt=.02,lid=.08,b=(1.42,1.60,.26,1.1),lash=.6,mw=.58,mc=.12),
 'mage':dict(w=1.08,h=1.10,x=1.90,y=-.50,tilt=-.02,lid=.30,b=(1.50,1.46,.17,1.0),lash=1.0,mw=.44,mc=.04),
 'kimono':dict(w=1.08,h=1.06,x=1.90,y=-.50,tilt=.14,lid=.14,b=(1.46,1.62,.16,1.0),lash=1.05,mw=.44,mc=.10),
 'coat':dict(w=1.04,h=.90,x=1.88,y=-.40,tilt=.22,lid=.12,b=(1.10,1.72,.36,1.2),lash=.5,mw=.66,mc=.10),
 'noble':dict(w=1.04,h=.90,x=1.90,y=-.42,tilt=.16,lid=.18,b=(1.36,1.66,.24,1.15),lash=.65,mw=.56,mc=.14),
 'guide':dict(w=1.0,h=.92,x=1.86,y=-.45,tilt=-.02,lid=.12,b=(1.62,1.40,.20,1.05),lash=.8,mw=.56,mc=.14),
 'exhero':dict(w=1.0,h=.74,x=1.86,y=-.40,tilt=.16,lid=.20,b=(1.02,1.42,.26,1.2),lash=.5,mw=.62,mc=-.04)}
def paint(O,x=None,hair=0x2446b4,eye=0x2c68d8,skin=0xf6cfae,small=False,ov=None,mouth=True):
  Q=dict(ST[O]);Q.update(ov or {});W,Hh=int(WU*PPU),int(HU*PPU);sf=cr.ImageSurface(cr.FORMAT_ARGB32,W,Hh);c=cr.Context(sf);c.scale(PPU,-PPU);c.translate(-U0,-V0);c.set_line_cap(cr.LINE_CAP_ROUND);c.set_line_join(cr.LINE_JOIN_ROUND)
  fem=O in('mage','kimono','guide');ink=mixc(hair,0x140a18,.80);sk2=mixc(skin,0xb0504c,.42);sk3=mixc(skin,0x7a2c40,.62)
  x=x or '';w,h=Q['w'],Q['h'];lid=Q['lid'];wide=1.
  if x in('surprise',):wide=1.16;lid=0
  if x=='shout':wide=.94;lid+=.10
  if x in('grim','grimt'):lid+=.18
  if x in('sad','sadt'):lid+=.16
  if x=='smilet':lid+=.05
  if small:w*=1.14;h*=1.36;lid*=.45  # 引きの絵: 見下ろしで縦に縮むぶん、目を縦に大きく
  bi,bo,bt,bl=Q['b'];
  if x in('grim','grimt','shout'):bi-=.30;bo+=.10
  if x in('sad','sadt'):bi+=.34;bo-=.26
  if x=='surprise':bi+=.42;bo+=.40
  if x in('smile','smilet'):bi+=.10;bo+=.08
  shut=x=='close' or Q.get('shut')
  # ほお
  if not small:
    for s in(-1,1):
      g=cr.RadialGradient(s*2.55,-1.75,0,s*2.55,-1.75,1.25);r=(1.,.42,.40);g.add_color_stop_rgba(0,*r,.20 if fem or x in('smile','smilet') else .12);g.add_color_stop_rgba(1,*r,0);c.set_source(g);c.arc(s*2.55,-1.75,1.3,0,2*pi);c.fill()
  for s in(-1,1):
    c.save();c.translate(s*Q['x'],Q['y']);c.scale(s,1);t=Q['tilt'];hh=h*wide
    up=lambda dy=0:(( -w,-.14*hh),(-.62*w,(.98-lid*1.5)*hh+dy),(.30*w,(1.12-lid*1.5)*hh+dy),(w,.10*hh+t+dy*.3))
    if shut:
      # 閉じた目: 下向きの弧とまつげ
      c.set_source_rgb(*ink);c.set_line_width(.26 if not small else .42);c.move_to(-w*.95,-.02);c.curve_to(-.5*w,-.52*h,.4*w,-.56*h,w*1.05,-.04+t*.5);c.stroke()
      if not small:
        c.set_line_width(.13)
        for i in range(3 if fem else 2):q=.55+i*.25;c.move_to(w*q,-.36*h+.22*i*h);c.line_to(w*(q+.24),-.62*h+.20*i*h);c.stroke()
        c.set_source_rgba(*sk3,.45);c.set_line_width(.09);c.move_to(-w*.7,.42);c.curve_to(-.3*w,.52,.4*w,.52,w*.95,.36);c.stroke()
    else:
      a,b,d,e=up();c.move_to(*a);c.curve_to(*b,*d,*e);c.curve_to(.86*w,-.86*hh,-.46*w,-1.06*hh,-w,-.14*hh);c.close_path();P=c.copy_path()
      c.set_source_rgb(.985,.975,.985);c.fill()
      c.save();c.append_path(P);c.clip()
      # 白目の上の影
      g=cr.LinearGradient(0,hh*1.0,0,-hh*.5);g.add_color_stop_rgba(0,.42,.36,.58,.85);g.add_color_stop_rgba(.42,.60,.56,.76,.35);g.add_color_stop_rgba(1,.8,.8,.95,0);c.set_source(g);c.paint()
      # 瞳
      rxx=(.64 if x!='surprise' else .50)*w*(1.1 if small else 1);ry=(.98 if x!='surprise' else .74)*hh;ix,iy=-.04*w,-.03*hh
      c.save();c.translate(ix,iy);c.scale(rxx,ry);c.arc(0,0,1,0,2*pi);c.restore();I=c.copy_path()
      g=cr.LinearGradient(0,iy+ry,0,iy-ry);g.add_color_stop_rgb(0,*mixc(eye,0x080414,.80));g.add_color_stop_rgb(.38,*mixc(eye,0x0c0a24,.42));g.add_color_stop_rgb(.68,*H(eye));g.add_color_stop_rgb(1,*mixc(eye,0xffffff,.52));c.set_source(g);c.fill()
      c.save();c.append_path(I);c.clip()
      if not small:
        # 瞳の筋と、下の光の弧
        c.set_line_width(.045)
        for i in range(17):q=pi+pi*(i+.5)/17;q=2*pi-(q-pi);cx,cy=np.cos(q),np.sin(q);c.set_source_rgba(*mixc(eye,0xffffff,.55 if i%2 else .12),.5);c.move_to(ix+cx*rxx*.42,iy+cy*ry*.42);c.line_to(ix+cx*rxx*.9,iy+cy*ry*.9);c.stroke()
        c.save();c.translate(ix,iy-.42*ry);c.scale(rxx*.62,ry*.34);c.arc(0,0,1,0,2*pi);c.restore();c.set_source_rgba(*mixc(eye,0xffffff,.72),.42);c.fill()
      # 瞳孔
      c.save();c.translate(ix,iy+.02);c.scale(rxx*.44,ry*.44);c.arc(0,0,1,0,2*pi);c.restore();c.set_source_rgb(*mixc(eye,0x050208,.88));c.fill()
      c.restore();c.append_path(I);c.set_source_rgb(*mixc(eye,0x080414,.84));c.set_line_width(.13 if not small else .16);c.stroke()
      # 光
      c.set_source_rgb(1,1,1);k=1.0 if not small else 1.3;hx=-.30*w*s
      c.save();c.translate(ix+hx*.8,iy+.40*ry);c.scale(.235*w*k,.27*hh*k);c.arc(0,0,1,0,2*pi);c.restore();c.fill()
      if not small:c.save();c.translate(ix-hx*.85,iy-.45*ry);c.scale(.12*w,.13*hh);c.arc(0,0,1,0,2*pi);c.restore();c.set_source_rgba(1,1,1,.88);c.fill()
      c.restore()
      # 上まつげ: 目じりへ太くなる
      L=Q['lash'];T=.17+.05*L if not small else .34;a,b,d,e=up();f1=(a[0]-.03,a[1]-.02)
      c.move_to(*f1);c.curve_to(b[0],b[1]+T*.9,d[0],d[1]+T*1.5,e[0]+.20+.14*L,e[1]+.16+.10*L);c.line_to(e[0]+.02,e[1]-.10);c.curve_to(d[0],d[1]-.03,b[0],b[1]-.02,*a);c.close_path();c.set_source_rgb(*ink);c.fill_preserve();c.set_line_width(.05);c.stroke()
      if not small:
        if fem:
          for i in range(3):
            q=i/2;px,py=e[0]*(.72+.16*i),e[1]+(.52-.26*i)*hh*(1-lid);c.move_to(px-.10,py);c.curve_to(px+.16,py+.06,px+.28,py+.16,px+.36+.04*i,py+.30-.04*i);c.curve_to(px+.24,py+.06,px+.14,py-.06,px,py-.12);c.close_path();c.fill()
        # 下まつげ・二重の線
        c.set_source_rgba(*mixc(hair,0x5a2030,.7),.85);c.set_line_width(.085);c.move_to(.98*w,.02+t*.8);c.curve_to(.84*w,-.84*hh,.1*w,-1.0*hh,-.34*w,-.90*hh);c.stroke()
        c.set_source_rgba(*sk3,.60);c.set_line_width(.085);c.move_to(-.62*w,b[1]*.80+.34);c.curve_to(-.2*w,d[1]*.80+.52,.5*w,d[1]*.80+.46,1.02*w,e[1]+.52);c.stroke()
    c.restore()
    # 眉: 内側が太く、外へ細く
    c.save();c.scale(s,1);B0=Q['x']-bl*1.04;B1=Q['x']+bl*1.02;tb=bt*(1.0 if not small else .95);bi+=.34 if small else 0;bo+=.34 if small else 0;mb=(bi+bo)/2+.20
    c.move_to(B0,bi-tb*.5);c.curve_to(B0+.02,bi+tb*.5,B0+.10,bi+tb*.6,B0+.2,bi+tb*.62);c.curve_to(Q['x']-.1,mb+tb*.62,Q['x']+.5,mb+tb*.55,B1,bo-.16);c.curve_to(Q['x']+.4,mb-tb*.12,Q['x']-.2,mb-tb*.30,B0,bi-tb*.5);c.close_path();c.set_source_rgb(*mixc(hair,0x1c1020,.50));c.fill();c.restore()
  if O=='exhero':  # 左のほおの古い傷
    c.set_source_rgba(*mixc(skin,0x9a4450,.62),.9);c.set_line_width(.13 if not small else .2);c.move_to(-2.85,-1.05);c.curve_to(-2.5,-1.5,-2.0,-1.95,-1.55,-2.2);c.stroke()
    if not small:c.set_source_rgba(1,.94,.90,.7);c.set_line_width(.05);c.move_to(-2.80,-1.15);c.curve_to(-2.45,-1.6,-1.98,-2.03,-1.55,-2.29);c.stroke()
  # 鼻: 影の小さなくさびと、鼻すじの光
  if not small:
    c.set_source_rgba(*sk2,.80);c.move_to(.02,-1.74);c.curve_to(.20,-1.88,.34,-1.80,.36,-1.66);c.curve_to(.24,-1.74,.12,-1.72,.02,-1.74);c.close_path();c.fill();c.set_source_rgba(*sk2,.30);c.set_line_width(.09);c.move_to(.30,-1.1);c.curve_to(.30,-1.35,.34,-1.5,.40,-1.62);c.stroke()
    c.set_source_rgba(1,.97,.92,.65);c.save();c.translate(-.06,-1.50);c.scale(.10,.15);c.arc(0,0,1,0,2*pi);c.restore();c.fill()
  # 口
  my=-2.62;mw=Q['mw'];mc=Q['mc'];lip=mixc(skin,0xa02c3c,.62);dk=(.36,.07,.12)
  if mouth:
    if x in('talk','grimt','sadt','smilet','shout','surprise'):
      mh={'talk':.44,'grimt':.42,'sadt':.34,'smilet':.62,'shout':1.05,'surprise':.52}[x];ww={'smilet':mw*1.35,'shout':mw*1.25,'surprise':mw*.62}.get(x,mw);cv=.20 if x=='smilet' else -.10 if x in('sadt','grimt') else .04
      c.move_to(-ww,my+cv);c.curve_to(-ww*.4,my+(.02 if x!='surprise' else .24),ww*.4,my+(.02 if x!='surprise' else .24),ww,my+cv);c.curve_to(ww*.86,my-mh*1.2,-ww*.86,my-mh*1.2,-ww,my+cv);c.close_path();P=c.copy_path();c.set_source_rgb(*dk);c.fill()
      if not small or x in('shout','smilet'):
        c.save();c.append_path(P);c.clip();c.set_source_rgb(.90,.42,.44);c.save();c.translate(0,my-mh*1.02);c.scale(ww*.62,mh*.42);c.arc(0,0,1,0,2*pi);c.restore();c.fill();c.set_source_rgb(.98,.96,.95);c.rectangle(-ww,my+cv+.2,2*ww,-(.20+.16+max(cv,0)*1.1));c.fill();c.restore()
      c.append_path(P);c.set_source_rgb(*mixc(skin,0x5a1424,.86));c.set_line_width(.10 if not small else .16);c.stroke()
      if not small:c.set_source_rgba(*lip,.35);c.set_line_width(.13);c.move_to(-ww*.36,my-mh*1.08-.10);c.curve_to(-ww*.1,my-mh*1.16-.12,ww*.1,my-mh*1.16-.12,ww*.36,my-mh*1.08-.10);c.stroke()
    else:
      cv={'smile':.24,'grim':-.10,'sad':-.16}.get(x,mc);c.set_source_rgb(*mixc(skin,0x7a1c30,.80 if not small else .62));c.set_line_width(.115 if not small else .26);ww=mw*(1.15 if x=='smile' else 1)
      c.move_to(-ww,my+cv);c.curve_to(-ww*.45,my-cv*.5-.03,-.08,my-cv*.5+.03,0,my-cv*.5-.02);c.curve_to(.08,my-cv*.5+.03,ww*.45,my-cv*.5-.03,ww,my+cv);c.stroke()
      if not small:
        c.set_source_rgba(*lip,.42 if fem else .26);c.save();c.translate(0,my-.26-cv*.4);c.scale(ww*.46,.105);c.arc(0,0,1,0,2*pi);c.restore();c.fill()
  a=np.frombuffer(bytes(sf.get_data()),np.uint8).reshape(Hh,W,4).astype(np.float32);al=a[...,3:4];rgb=np.where(al>0,a[...,:3]*255/np.maximum(al,1),0)[...,::-1];return np.concatenate([rgb,al],2).clip(0,255).astype(np.uint8)
_C={}
# 立体 s の今の座標(頭の中心)に、顔の絵を貼る
def put(s,O,x,col,small,ov=None,R=4.05,mouth=True):
  k=(O,x,tuple(sorted(col.items())),small,repr(ov),mouth)
  if k not in _C:_C[k]=paint(O,x,small=small,ov=ov,mouth=mouth,**col).tobytes()
  M,o,q=s.T[-1];s.face=(_C[k],int(WU*PPU),int(HU*PPU),U0,V0,float(PPU),np.array(list(np.asarray(M,float).flatten())+list(o)+[q],np.float32),R)
if __name__=='__main__':
  from PIL import Image
  im=Image.new('RGB',(6*320,4*260),(246,207,174))
  H_={'base':(0x2446b4,0x2c68d8),'knight':(0x9a6844,0x3c70c0),'mage':(0xc0a4ec,0x9a50d8),'kimono':(0x34304a,0x3860c0),'coat':(0xb03c2c,0xc06a30),'noble':(0xecc468,0x3c80d0)}
  for j,x in enumerate((None,'close','smilet','shout')):
    for i,(O,(h,e)) in enumerate(H_.items()):p=Image.fromarray(paint(O,x,h,e),'RGBA');im.paste(p,(i*320+4,j*260),p)
  im.save('/tmp/qa/z.png')
