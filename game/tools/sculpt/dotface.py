# 顔: 目・眉・口を1ドットずつ置く(HD-2Dのドット絵の作法)。立体の頭の向きから置く場所だけを決め、絵そのものは手で打った型を使う
# 型の文字: K 濃い線 / D 瞳の濃い色 / E 瞳の色 / L 瞳の明るい色 / W 光 / w 白目 / v 白目の影 / . 透明
import numpy as np
from math import sin,cos
def H(c):return np.array([(c>>16)&255,(c>>8)&255,c&255],float)
def mx(a,b,t):return H(a)*(1-t)+H(b)*t
# 右が目じり。向こう側の目は細い型
EYE0={'S':{'n':['KKKKK','wDDDK','wDDDw','wEEEw','.ELE.'],'far':['KKK','DDK','DDw','EEw','EL.'],
          'u':['KKKKK','wwwwK','wDDww','wDDww','wEEww','.www.'],'ufar':['KKK','wwK','DDw','DDw','EEw','.w.'],
          'g':['.....','KKKKK','wDDDK','wEEEw','.ELE.'],'gfar':['...','KKK','DDK','EEw','EL.'],
          'c':['.....','.....','.....','K...K','.KKK.'],'cfar':['...','...','...','K.K','.K.'],
          'h':['.....','.....','.KKK.','K...K','.....'],'hfar':['...','...','.K.','K.K','...']},
     'L':{'n':['.KKKKK','KDDDKK','wDDDwK','wDDDww','wEEEww','wEEEww','.ELEw.'],'far':['KKKK','DDDK','DDDw','DDDw','EEEw','EEEw','ELE.'],
          'u':['.KKKKK','KwwwwK','wwDDww','wwDDww','wwDDww','wwEEww','wwEEww','.wwww.'],'ufar':['KKKK','wwwK','wDDw','wDDw','wDDw','wEEw','wEEw','.ww.'],
          'g':['......','KKKKKK','vDDDKK','wDDDww','wEEEww','wEEEww','.ELEw.'],'gfar':['....','KKKK','DDDK','DDDw','EEEw','EEEw','ELE.'],
          'c':['......','......','......','......','K....K','KKKKK.','......'],'cfar':['....','....','....','....','K..K','KKK.','....'],
          'h':['......','......','.KKK..','K...KK','......','......','......'],'hfar':['....','....','.KK.','K..K','....','....','....']}}
# ひと回り大きい目(主人公たちとミルラ)。上の小さい型は、頭の小さい元英雄だけが使う
EYE={'S':{'n':['KKKKKK','KDDDDK','wDPPDw','wDPPDw','wDEEDw','wELLEw','.wEEw.'],'far':['KKKK','DDDK','PPDw','PPDw','EEDw','LLEw','EEw.'],
          'u':['.KKKKK','KwwwwK','wwDDww','wDPPDw','wDPPDw','wEEEEw','wELLEw','.wwww.'],'ufar':['KKKK','wwwK','wDDw','DPPw','DPPw','EEEw','ELLw','.ww.'],
          'g':['......','KKKKKK','KDDDDK','wDPPDw','wDEEDw','wELLEw','.wEEw.'],'gfar':['....','KKKK','DDDK','PPDw','EEDw','LLEw','EEw.'],
          'c':['......','......','......','......','K....K','.KKKK.','......'],'cfar':['....','....','....','....','K..K','.KK.','....'],
          'h':['......','......','.KKKK.','KK..KK','K....K','......','......'],'hfar':['....','....','.KK.','K..K','K..K','....','....']},
     'L':{'n':['.KKKKKK','KKDDDKK','wDDPDDK','wDPPPDw','wDPPPDw','wDEEEDw','wEELEEw','wELLLEw','.wEEEw.'],'far':['KKKKK','DDDDK','DPPDK','DPPDw','DPPDw','DEEDw','EELEw','ELLEw','.EEw.'],
          'u':['.KKKKKK','KwwwwwK','wwDDDww','wDDPDDw','wDPPPDw','wDPPPDw','wDEEEDw','wEELEEw','wELLLEw','.wwwww.'],'ufar':['KKKKK','wwwwK','wDDDw','DDPDw','DPPDw','DPPDw','DEEDw','EELEw','ELLEw','.www.'],
          'g':['.......','KKKKKKK','vDDDDKK','wDPPPDK','wDPPPDw','wDEEEDw','wEELEEw','wELLLEw','.wEEEw.'],'gfar':['.....','KKKKK','DDDDK','DPPDK','DPPDw','DEEDw','EELEw','ELLEw','.EEw.'],
          'c':['.......','.......','.......','.......','.......','K.....K','KKKKKK.','.......','.......'],'cfar':['.....','.....','.....','.....','.....','K...K','KKKK.','.....','.....'],
          'h':['.......','.......','..KKK..','.KK.KK.','KK...KK','K.....K','.......','.......','.......'],'hfar':['.....','.....','.KKK.','KK.KK','K...K','.....','.....','.....','.....']}}
MOUTH={'S':{'n':['mmm'],'s':['m..m','.mm.'],'f':['.mm.','m..m'],'t':['rrr','.p.'],'T':['rrrr','rppr','.rr.'],'o':['rr','rr'],'j':['tttt','rppr','.rr.']},
       'L':{'n':['mmmm'],'s':['m...m','.mmm.'],'f':['.mmm.','m...m'],'t':['rrrr','.pp.'],'T':['trrt','rrrr','rppr','.pp.'],'o':['.r.','rrr','.r.'],'j':['ttttt','rrrrr','.rpr.']}}
# 人ごとの違い: x 目の間 / y 高さ / lid 伏し目 / b 眉(内, 外)のずらし / th 眉の太さ / m ふだんの口 / fem ほおとまつげ
ST={'base':dict(x=1.72,y=-.40,b=(0,0),m='n'),'knight':dict(x=1.72,y=-.42,b=(0,0),m='s'),'mage':dict(x=1.74,y=-.55,b=(0,-1),m='n',fem=1,lid=1),'kimono':dict(x=1.74,y=-.50,b=(0,0),m='n',fem=1),
 'coat':dict(x=1.70,y=-.40,b=(-1,1),m='s',th=1),'noble':dict(x=1.72,y=-.42,b=(0,0),m='s',lid=1),'guide':dict(x=1.72,y=-.45,b=(0,-1),m='s',fem=1),'exhero':dict(x=1.70,y=-.34,b=(0,0),m='n',lid=1,th=1)}
X_={None:('',0,None),'close':('c',0,None),'talk':('',0,'t'),'smile':('',0,'s'),'smilet':('h',1,'j'),'grim':('g',-1,'f'),'grimt':('g',-1,'t'),'sad':('g',2,'f'),'sadt':('g',2,'t'),'surprise':('u',1,'o'),'shout':('g',-1,'T')}
# オープニング用: 目・眉・口を、顔の中心からの決まった間隔で置く(ひとつずつ四捨五入すると、コマごとに目が泳いで見える)
SNAP=[False]
def stamp(out,mk,px,F,yaw,elev,sc,ox,oy):
  O,x,hair,eye,skin,shut=px;Q=ST[O];ca,sa,ce,se=cos(yaw),sin(yaw),cos(elev),sin(elev);ex=np.array([-ca,0,sa]);ey=np.array([-se*sa,ce,-se*ca]);ez=np.array([ce*sa,se,ce*ca])
  M=np.array(F[:9],float).reshape(3,3);o=np.array(F[9:12],float);q=float(F[12]);k=q*sc;Z='S' if k<3.5 else 'L';HH,WW=mk.shape
  W=lambda h:o+M@np.array(h,float)*q
  up=np.array([M[:,1]@ex,M[:,1]@ey]);turn=0
  if np.hypot(*up)>.35 and up[1]<.5*abs(up[0]):turn=1 if up[0]<0 else 3       # 横倒し: 型ごと90度まわす
  if up[1]<-.6*np.hypot(*up):turn=2
  ink=mx(hair,0x120816,.80);C={'K':ink,'D':mx(eye,0x080414,.52),'E':H(eye),'P':mx(eye,0x080414,.78),'L':mx(eye,0xffffff,.45),'W':np.array([255,255,255.]),'w':np.array([244,242,250.]),'v':np.array([190,186,216.]),
   'm':mx(skin,0x6a2028,.62),'r':np.array([118,30,42.]),'p':np.array([226,116,116.]),'t':np.array([250,246,242.]),'b':mx(hair,0x1a0e1c,.46),'c':mx(skin,0xf07070,.42)}
  def put(pt,rows,mir=False,cx=None,dy=0,dx=0):
    a=np.array([list(r) for r in rows]);
    if mir:a=a[:,::-1]
    d=np.array([dx,dy],float)
    for _ in range(turn):a=np.rot90(a);d=np.array([d[1],-d[0]])
    p=W(pt);X=ox+p@ex*sc+d[0];Y=oy-p@ey*sc+d[1];h,w=a.shape
    if SNAP[0]:
      c=W((0,Q['y'],4.));cx_,cy_=ox+c@ex*sc,oy-c@ey*sc;X=np.floor(cx_+.5)+np.floor((X-cx_)*2+.5)/2;Y=np.floor(cy_+.5)+np.floor(Y-cy_+.5)
    x0=int(np.floor(X-w/2+.5));y0=int(np.floor(Y-h/2+.5))
    for j in range(h):
      for i in range(w):
        c=a[j,i];u,v=x0+i,y0+j
        if c!='.' and 0<=u<WW and 0<=v<HH and mk[v,u]:out[v,u,:3]=C[c].clip(0,255)
    return a
  if M[:,2]@ez<.10:return
  ek,bs,mo=X_[x if x in X_ else None]
  if shut:ek='c'
  if not ek and Q.get('lid') and Z=='L':ek='g'
  R=4.0;big=Z=='L';EY=EYE0 if O=='exhero' else EYE;up_=0 if O=='exhero' else 1.
  for s in(-1,1):
    a=s*Q['x']/R;n=M@np.array([sin(a),0,cos(a)]);f=n@ez
    if f<.16:continue
    # 画面で外側(目じり)がどちらか: 模型の+xは画面の左
    out_r=((M[:,0]*s)@ex)>0;far=f<(.80 if M[:,2]@ex*(1 if out_r else -1)>.12 else .5)
    pt=(sin(a)*R,Q['y'],cos(a)*R);T=EY[Z][ek+'far' if far and ek else 'far' if far else ek or 'n'];put(pt,T,not out_r)
    # 光: いつも画面の左上
    if ek in('','g','u'):
      w=len(T[0]);r0=next(i for i,r in enumerate(T) if 'D' in r)+(0 if O=='exhero' or ek=='u' else 1);row=T[r0] if out_r else T[r0][::-1];c0=next(i for i,q in enumerate(row) if q in 'DP');W1=np.full((len(T),w),'.');W1[r0,c0]='W'
      if big:W1[r0+1,c0]='W'
      if big and O!='exhero':W1[r0:r0+2,c0+1]='W'
      elif O!='exhero' and not far:W1[r0+1,c0]='W'
      if turn==0:put(pt,[''.join(r) for r in W1])
    # 眉: 内と外の2つの段で傾きを出す
    n_=(4 if big else 3)-(1 if far else 0);bi,bo=Q['b'];bi=bi+bs*(1 if bs!=1 else 1);bo=bo+(1 if bs==-1 else -1 if bs==2 else bs)
    lift=(5.6 if big else 4.2)+up_+(1 if ek=='u' else 0)-(1 if ek=='g' else 0);B=np.full((5,n_+1),'.');half=(n_+1)//2
    for i in range(n_+1):
      v=2-int(np.clip(bi if i<half else bo,-2,2));B[v,i]='b'
      if big and (Q.get('th') and i<half+1):B[min(4,v+1),i]='b'
    put(pt,[''.join(r) for r in B],not out_r,dy=-lift,dx=(0 if big else 0))
    if big and (Q.get('fem') or x in('smile','smilet')) and not far:put((sin(a*1.35)*R,-1.75-up_*.45,cos(a*1.35)*R),['cc.c' if s>0 else 'c.cc'])
  mv=MOUTH[Z][mo or Q['m']]
  if not big and mo is None:mv=MOUTH[Z]['n']
  put((0,-2.55 if big else -2.45,3.7),mv)
