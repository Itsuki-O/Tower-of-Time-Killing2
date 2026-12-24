// 彫刻エンジン: なめらかにつながる距離関数の形を、凹凸・影・遮蔽・縁の光つきで描き、ドット絵用の色段で塗る
#include <math.h>
#include <stdlib.h>
#include <string.h>
typedef float F; typedef struct{F x,y,z;} V;
static inline V v(F x,F y,F z){V a={x,y,z};return a;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,F k){return v(a.x*k,a.y*k,a.z*k);} static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline F len(V a){return sqrtf(dot(a,a));} static inline V nrm(V a){F l=len(a);return l>1e-9f?mul(a,1/l):v(0,1,0);}
static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline F cl(F x,F a,F b){return x<a?a:x>b?b:x;} static inline F mix(F a,F b,F t){return a+(b-a)*t;} static inline F ss(F a,F b,F x){F t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);}
static inline F hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u;h=(h^(h>>13))*1274126177u;h^=h>>16;return (h&0xffffff)/16777216.0f;}
static F vn(F x,F y,F z){int i=floorf(x),j=floorf(y),k=floorf(z);F a=x-i,b=y-j,c=z-k;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 #define H(p,q,r) hs(i+p,j+q,k+r)
 return mix(mix(mix(H(0,0,0),H(1,0,0),a),mix(H(0,1,0),H(1,1,0),a),b),mix(mix(H(0,0,1),H(1,0,1),a),mix(H(0,1,1),H(1,1,1),a),b),c);}
static F fbm(F x,F y,F z){return vn(x,y,z)*.55f+vn(x*2.1f,y*2.1f,z*2.1f)*.3f+vn(x*4.3f,y*4.3f,z*4.3f)*.15f;}
static void vor(F x,F y,F z,F*d1,F*d2,F*id){int i=floorf(x),j=floorf(y),k=floorf(z);*d1=9;*d2=9;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){int p=i+a,q=j+b,r=k+c;F X=p+hs(p,q,r)-x,Y=q+hs(q+7,r,p)-y,Z=r+hs(r,p+3,q)-z;F d=sqrtf(X*X+Y*Y+Z*Z);if(d<*d1){*d2=*d1;*d1=d;*id=hs(p+11,q,r+5);}else if(d<*d2)*d2=d;}}
// prim: 0 type,1 mat,2 grp,3 k,4 op(0足す 1削る 2塗る),5 disp,6 amp,7 freq, 8.. params ; 36,37,38,39 bound sphere
#define PN 40
static int NP; static const F*PR; static F TH; // bounds
typedef struct{F d;int m;int g;int p;} R;
static inline V toloc(const F*q,V p){V d=sub(p,v(q[0],q[1],q[2]));const F*m=q+6;return v(d.x*m[0]+d.y*m[1]+d.z*m[2],d.x*m[3]+d.y*m[4]+d.z*m[5],d.x*m[6]+d.y*m[7]+d.z*m[8]);}
// 曲線への最短点: 距離の2乗はuの4次式になるので、式のまま粗く探してからニュートン法でつめる(速い)
static inline F sdbez(V p,V A,V B,V C,F*t){V a=add(sub(A,mul(B,2)),C),b=mul(sub(B,A),2),c=sub(A,p);F k4=dot(a,a),k3=2*dot(a,b),k2=dot(b,b)+2*dot(a,c),k1=2*dot(b,c),k0=dot(c,c);F best=1e9,u=0;
 F f[12];for(int i=0;i<=10;i++){F w=i*.1f;f[i]=(((k4*w+k3)*w+k2)*w+k1)*w;}int bi=0;for(int i=0;i<=10;i++)if(f[i]<best){best=f[i];bi=i;}u=bi*.1f;F lo=fmaxf(u-.1f,0),hi=fminf(u+.1f,1);
 for(int k=0;k<4;k++){F g=((4*k4*u+3*k3)*u+2*k2)*u+k1,h=(12*k4*u+6*k3)*u+2*k2;if(h>1e-6f)u=cl(u-g/h,lo,hi);else u=g>0?lo:hi;}
 *t=u;return sqrtf(fmaxf((((k4*u+k3)*u+k2)*u+k1)*u+k0,0));}
// 戻り値=距離, L=部品の中での位置(模様が動きについてくる), y軸が毛や鱗の流れ
static inline __attribute__((always_inline)) F prim(const F*P,V p,V*L,F*rad,int wl){const F*q=P+8;int t=(int)P[0];*rad=1;
 if(t==0){V l=toloc(q,p);V r=v(q[3],q[4],q[5]);V a=v(l.x/r.x,l.y/r.y,l.z/r.z);F k0=len(a);V b=v(a.x/r.x,a.y/r.y,a.z/r.z);F k1=len(b);*L=l;*rad=(r.x+r.z)*.5f;return k1<1e-6f?-fminf(r.x,fminf(r.y,r.z)):k0*(k0-1)/k1;}
 if(t==1||t==4){V a=v(q[0],q[1],q[2]),b=v(q[3],q[4],q[5]);F r1=q[6],r2=q[7];V ba=sub(b,a),pa=sub(p,a);F l2=dot(ba,ba),h=cl(dot(pa,ba)/l2,0,1);V c=sub(pa,mul(ba,h));F r=mix(r1,r2,h);if(wl){V ax=nrm(ba),s=fabsf(ax.y)<.9f?nrm(cross(ax,v(0,1,0))):nrm(cross(ax,v(1,0,0))),w=cross(ax,s);*L=v(dot(pa,s),dot(pa,ax),dot(pa,w));}*rad=r;
  if(t==1){F sl=(r1-r2)/sqrtf(l2);return (len(c)-r)/sqrtf(1+sl*sl);}
  F hh=dot(pa,ba)/l2,L1=sqrtf(l2);F ex=fabsf(hh-.5f)*L1-L1*.5f,rr=len(sub(pa,mul(ba,hh)))-mix(r1,r2,cl(hh,0,1));F sl=(r1-r2)/L1;rr/=sqrtf(1+sl*sl);F o=q[8];rr+=o;ex+=o;return fminf(fmaxf(rr,ex),0)+sqrtf(fmaxf(rr,0)*fmaxf(rr,0)+fmaxf(ex,0)*fmaxf(ex,0))-o;}
 if(t==2){V l=toloc(q,p);F o=q[15],tp=q[16];F sx=q[3],sz=q[5];if(tp!=0){F k=1+tp*cl(l.y/q[4],-1,1);sx*=k;sz*=k;}V a=v(fabsf(l.x)-sx+o,fabsf(l.y)-q[4]+o,fabsf(l.z)-sz+o);*L=l;*rad=(sx+sz)*.5f;F m=fminf(fmaxf(a.x,fmaxf(a.y,a.z)),0);a.x=fmaxf(a.x,0);a.y=fmaxf(a.y,0);a.z=fmaxf(a.z,0);return (m+len(a)-o)*(tp!=0?.85f:1);}
 if(t==3){V l=toloc(q,p);F a=sqrtf(l.x*l.x+l.z*l.z)-q[3];if(wl)*L=v(atan2f(l.x,l.z)*q[3],l.y,a);*rad=q[4];return sqrtf(a*a+l.y*l.y*(q[5]*q[5]))/(q[5]>1?q[5]:1)-q[4]/(q[5]>1?q[5]:1);}
 if(t==5){V a=v(q[0],q[1],q[2]),b=v(q[3],q[4],q[5]),c=v(q[6],q[7],q[8]);V ba=sub(b,a),pa=sub(p,a),cb=sub(c,b),pb=sub(p,b),ac=sub(a,c),pc=sub(p,c),n=cross(ba,ac);F s=(dot(cross(ba,n),pa)>0?1:-1)+(dot(cross(cb,n),pb)>0?1:-1)+(dot(cross(ac,n),pc)>0?1:-1);F d;
  if(s<2){V e=sub(mul(ba,cl(dot(ba,pa)/dot(ba,ba),0,1)),pa),f=sub(mul(cb,cl(dot(cb,pb)/dot(cb,cb),0,1)),pb),g=sub(mul(ac,cl(dot(ac,pc)/dot(ac,ac),0,1)),pc);d=sqrtf(fminf(dot(e,e),fminf(dot(f,f),dot(g,g))));}else{d=fabsf(dot(n,pa))/len(n);}
  *rad=1;if(wl){V m=nrm(sub(c,a)),nn=nrm(n);*L=v(dot(pa,cross(m,nn)),dot(pa,m),0);}return d-q[9];}
 if(t==6){V a=v(q[0],q[1],q[2]),b=v(q[3],q[4],q[5]),c=v(q[6],q[7],q[8]);F u;F d=sdbez(p,a,b,c,&u);F r=mix(q[9],q[10],u);if(q[11]>0)r*=1+q[11]*sinf(u*3.14159f);*rad=r;if(!wl)return (d-r)*.85f;V ce=add(add(mul(a,(1-u)*(1-u)),mul(b,2*u*(1-u))),mul(c,u*u));V T=nrm(add(mul(sub(b,a),2*(1-u)),mul(sub(c,b),2*u)));/* 束の向きの基準は曲がりの面で決める(途中で向きが裏返って継ぎ目が出ないように) */ V pn=cross(sub(b,a),sub(c,b));if(len(pn)<1e-3f*(len(sub(b,a))+1e-6f)*(len(sub(c,b))+1e-6f)){V ch=sub(c,a);pn=fabsf(ch.x)<.8f*len(ch)?cross(ch,v(1,0,0)):cross(ch,v(0,0,1));}V s=nrm(cross(T,pn)),w=cross(T,s),o=sub(p,ce);F Ln=len(sub(b,a))+len(sub(c,b));*L=v(dot(o,s),u*Ln*.9f,dot(o,w));*rad=r;return (d-r)*.85f;}
 return 1e9;}
static F disp(int t,V l,F rad,F f){F a;switch(t){
 case 1:{a=atan2f(l.x,l.z)*fmaxf(rad,1);F s=vn(a*f*1.7f,l.y*f*.28f,rad*.3f),c=vn(a*f*.55f,l.y*f*.35f+s*.6f,3);F saw=l.y*f*.33f+c*1.3f;saw-=floorf(saw);return (1-fabsf(s*2-1))*.45f+c*.5f+(1-saw)*.4f-.6f;}
 case 2:case 8:{F n=fmaxf(4,roundf(6.2832f*fmaxf(rad,.5f)*f));F u=(atan2f(l.x,l.z)/6.2832f+.5f)*n,w=l.y*f*(t==8?.75f:1.1f);F row=floorf(w);u+=((int)row&1)*.5f;F fu=u-floorf(u)-.5f,fw=w-row;F e=1-ss(.32f,.52f,sqrtf(fu*fu+(fw-.55f)*(fw-.55f)*.55f));F r=e*(.45f+.55f*(1-fw));if(t==8)r-=.35f*(1-ss(0,.08f,fabsf(fu)))*e;return r-.4f;}
 case 3:{F d1,d2,id;vor(l.x*f,l.y*f,l.z*f,&d1,&d2,&id);F cr=ss(.0f,.13f,d2-d1);return (id-.5f)*.7f+cr*.55f-.5f+(fbm(l.x*f*3,l.y*f*3,l.z*f*3)-.5f)*.35f;}
 case 4:{F w=l.y*f;w-=floorf(w);return (1-w)*.75f-.35f-(w>.9f?.4f:0);}
 case 5:{a=atan2f(l.x,l.z);F n=fbm(sinf(a)*1.5f+5,l.y*f*.18f,cosf(a)*1.5f);return sinf(a*7+n*9)*.55f+sinf(a*13+n*5+1)*.25f;}
 case 6:{a=atan2f(l.x,l.z)*fmaxf(rad,1);F n=vn(a*f*1.2f+vn(a*f*.4f,l.y*f*.3f,1)*2,l.y*f*.22f,5);return 1-fabsf(n*2-1)*1.6f-.4f;}
 case 7:{F d1,d2,id;vor(l.x*f,l.y*f,l.z*f,&d1,&d2,&id);F r=.22f+id*.25f;return id>.35f&&d1<r?sqrtf(1-d1*d1/(r*r))*.9f:0;}
 case 9:{return (fbm(l.x*f,l.y*f,l.z*f)-.5f)*.8f;}
 case 10:{F d1,d2,id;vor(l.x*f,l.y*f,l.z*f,&d1,&d2,&id);return -(1-ss(0,.12f,d2-d1))*.8f;}
 case 11:{F w=fabsf(sinf(l.y*f*3.1416f));return w*.5f-.3f;}
 }return 0;}
static F smin(F a,F b,F k){if(k<=0)return a<b?a:b;F h=fmaxf(k-fabsf(a-b),0)/k;return fminf(a,b)-h*h*k*.25f;}
static __thread int IXB[4096],IXS[4096];static __thread int*IX;static __thread int NI;
static R map(V p,int col){F gd[64];int gm[64],gp[64];int ng=0;static __thread int seen[64];R r={1e9,0,0,0};
 int cg=-1;F d=1e9,best=1e9;int bm=0,bp=0;
 for(int j=0;j<=NI;j++){int i=j<NI?IX[j]:NP;const F*P=PR+i*PN;int g=i<NP?(int)P[2]:-2;
  if(g!=cg){if(cg!=-1&&d<r.d){r.d=d;r.m=bm;r.g=cg;r.p=bp;}cg=g;d=1e9;best=1e9;if(i==NP)break;}
  F bd=len(sub(p,v(P[36],P[37],P[38])))-P[39];int op=(int)P[4];
  if(op==0){if(bd>r.d+.5f&&bd>d+P[3])continue;if(bd>6+P[3]*2){F x=bd*.9f+1;if(x<d){d=x;best=x;bm=(int)P[1];bp=i;}continue;}}
  else if(bd>P[3]+1)continue;
  V L;F rad;F e=prim(P,p,&L,&rad,0);int dt=(int)P[5];
  if(dt&&e<P[6]*2+.5f&&e>-P[6]*4){F tx=0;if(dt>0){prim(P,p,&L,&rad,1);tx=disp(dt,L,rad,P[7]);}e-=tx*P[6];}
  if(op==0){d=smin(d,e,P[3]);if(e<best){best=e;bm=(int)P[1];bp=i;}}
  else if(op==1){F k=P[3];F ne=-e;F h=k>0?fmaxf(k-fabsf(d-ne),0)/k:0;F nd=fmaxf(d,ne)+h*h*k*.25f;if(ne>d-.15f&&P[1]>=0){bm=(int)P[1];}d=nd;}
  else if(op==2){if(e<0){bm=(int)P[1];bp=i;}}
 }(void)gd;(void)gm;(void)gp;(void)ng;(void)seen;(void)col;return r;}
// mat: 0-2 影 3-5 中 6-8 光 9 spec 10 gloss 11 emi 12 pat 13 pf 14 pa 15-17 pcol 18 sss 19 metal
#define MN 20
static V ramp(const F*M,F x){V a=v(M[0],M[1],M[2]),b=v(M[3],M[4],M[5]),c=v(M[6],M[7],M[8]);V dk=mul(a,.55f);if(x<.2f){F t=x/.2f;return add(mul(dk,1-t),mul(a,t));}if(x<.55f){F t=(x-.2f)/.35f;return add(mul(a,1-t),mul(b,t));}F t=cl((x-.55f)/.4f,0,1);return add(mul(b,1-t),mul(c,t));}
static F pat(int t,V p,F f){F d1,d2,id;switch(t){case 1:return ss(.45f,.6f,fbm(p.x*f,p.y*f,p.z*f));case 2:{F s=sinf(p.y*f*6.28f+vn(p.x*f,p.y*f,p.z*f)*3);return ss(.1f,.4f,s);}case 3:vor(p.x*f,p.y*f,p.z*f,&d1,&d2,&id);return 1-ss(.22f,.34f,d1);case 4:vor(p.x*f,p.y*f,p.z*f,&d1,&d2,&id);return 1-ss(.03f,.1f,d2-d1);case 5:return hs(floorf(p.x*f),floorf(p.y*f),floorf(p.z*f))>.8f;case 6:{F a=atan2f(p.x,p.z);return ss(.2f,.5f,sinf(a*f*4+p.y*.4f));}case 7:return (((int)floorf(p.x*f)+(int)floorf(p.y*f)+(int)floorf(p.z*f))&1);case 8:return cl(p.y*f+.5f,0,1);case 9:{F s=sinf(p.y*f*6.28f);return s>.55f;}case 11:{vor(p.x*f,p.y*f*.8f,p.z*f,&d1,&d2,&id);return id>.38f?1-ss(.08f+id*.14f,.13f+id*.18f,d1):0;}}return 0;}
// 顔の絵: 頭の向きに合わせて、描いた目・眉・鼻・口を顔の面に写す(pat==10)。1点が受け持つ広さぶんを平均して読むので、遠くても近くてもにじまない
static const unsigned char*FT=0;static int FW,FH;static F FU,FV,FD,FM[13],FR_=4;
void setface(const unsigned char*t,int w,int h,F u0,F v0,F ppu,const F*m,F r){FT=t;FW=w;FH=h;FU=u0;FV=v0;FD=ppu;FR_=r;if(m)memcpy(FM,m,sizeof(F)*13);}
static unsigned char*MK=0;void setmask(unsigned char*m){MK=m;}
static F EDGE=.8f;void setedge(F e){EDGE=e;}
static V headp(V p){V d=sub(p,v(FM[9],FM[10],FM[11]));return v((d.x*FM[0]+d.y*FM[3]+d.z*FM[6])/FM[12],(d.x*FM[1]+d.y*FM[4]+d.z*FM[7])/FM[12],(d.x*FM[2]+d.y*FM[5]+d.z*FM[8])/FM[12]);}
static F facetex(V p,F foot,V*c){V d=sub(p,v(FM[9],FM[10],FM[11]));V h=v((d.x*FM[0]+d.y*FM[3]+d.z*FM[6])/FM[12],(d.x*FM[1]+d.y*FM[4]+d.z*FM[7])/FM[12],(d.x*FM[2]+d.y*FM[5]+d.z*FM[8])/FM[12]);if(h.z<.2f)return 0;F u=atan2f(h.x,h.z)*FR_,vv=h.y;F X=(u-FU)*FD,Y=(FV-vv)*FD,q=fmaxf(.5f,foot/FM[12]*FD*.34f);int x0=floorf(X-q),x1=ceilf(X+q),y0=floorf(Y-q),y1=ceilf(Y+q);F a=0,w=0;V s=v(0,0,0);for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){F g=(1-fabsf(x+.5f-X)/(q+1))*(1-fabsf(y+.5f-Y)/(q+1));if(g<=0)continue;w+=g;if(x<0||y<0||x>=FW||y>=FH)continue;const unsigned char*T=FT+(y*FW+x)*4;F A=T[3]/255.f*g;a+=A;s=add(s,mul(v(T[0],T[1],T[2]),A));}if(a<1e-4f||w<=0)return 0;*c=mul(s,1/a);return a/w;}
int render(int np,const F*pr,const F*mt,F yaw,F elev,F sc,int W,int HH,F ox,F oy,int tones,unsigned char*out,float*depo){
 NP=np;PR=pr;F ca=cosf(yaw),sa=sinf(yaw),ce=cosf(elev),se=sinf(elev);
 // view(X右,Y上,Z手前)→模型
 #define L2(X,Y,Z) v(-(X)*ca+(-(Y)*se+(Z)*ce)*sa,(Y)*ce+(Z)*se,(X)*sa+(-(Y)*se+(Z)*ce)*ca)
 V D=L2(0,0,1),KL=nrm(L2(-.62f,.72f,.55f)),RL=nrm(L2(.8f,.25f,-.55f)),UP=v(0,1,0);V HV=nrm(add(KL,D));
 F zmax=-1e9,zmin=1e9;for(int i=0;i<np;i++){const F*P=pr+i*PN;if(P[4]!=0)continue;F z=dot(v(P[36],P[37],P[38]),D);zmax=fmaxf(zmax,z+P[39]+2);zmin=fminf(zmin,z-P[39]-2);}
 int N=W*HH;F*dep=malloc(N*4),*lum=malloc(N*4);int*gr=malloc(N*4);unsigned char*em=calloc(N,1);
 int nb=0;F*pcx=malloc(np*4+4),*pcy=malloc(np*4+4);{V ex=L2(1,0,0),ey=L2(0,1,0);for(int i=0;i<np;i++){const F*P=pr+i*PN;V c=v(P[36],P[37],P[38]);pcx[i]=dot(c,ex);pcy[i]=dot(c,ey);}}
 for(int i=0;i<N;i++){dep[i]=-1e9;gr[i]=-1;out[i*4+3]=0;}
 for(int ty=0;ty<HH;ty+=8)for(int tx=0;tx<W;tx+=8){F cx=(tx+4-ox)/sc,cy=(oy-ty-4)/sc,tr=6.f/sc;nb=0;int nh=0;F tz=-1e9,tn0=1e9;for(int i=0;i<np&&nb<4096;i++){const F*P=pr+i*PN;F dx=pcx[i]-cx,dy=pcy[i]-cy;F D2=sqrtf(dx*dx+dy*dy)-tr-P[39]-P[3];if(D2<7.4f){IXB[nb++]=i;if(P[4]==0){F z=dot(v(P[36],P[37],P[38]),D);if(D2<0)nh++;if(D2<3){tz=fmaxf(tz,z+P[39]+P[3]+2);tn0=fminf(tn0,z-P[39]-P[3]-2);}}}}if(!nh)continue;
 for(int y=ty;y<ty+8&&y<HH;y++)for(int x=tx;x<tx+8&&x<W;x++){IX=IXB;NI=nb;int i=y*W+x;F X=(x+.5f-ox)/sc,Y=(oy-y-.5f)/sc;
  // 画面の点を通る視線
  V o0=L2(X,Y,0);F t=fminf(zmax,tz);R r;int hit=0;F eps=.18f/sc;
  for(int s=0;s<700&&t>zmin&&t>tn0;s++){V p=add(o0,mul(D,t));r=map(p,0);if(r.d<eps){hit=1;break;}t-=fmaxf(r.d*.72f,eps*.6f);}
  if(!hit)continue;V p=add(o0,mul(D,t));dep[i]=t;gr[i]=r.g;
  F e=.42f/sc;V n=nrm(v(map(add(p,v(e,0,0)),0).d-map(sub(p,v(e,0,0)),0).d,map(add(p,v(0,e,0)),0).d-map(sub(p,v(0,e,0)),0).d,map(add(p,v(0,0,e)),0).d-map(sub(p,v(0,0,e)),0).d));
  const F*M=mt+r.m*MN;
  F sh=1;{int ns=0;for(int q=0;q<np&&ns<4096;q++){const F*P=pr+q*PN;V c=sub(v(P[36],P[37],P[38]),p);F al=dot(c,KL);if(al<-P[39]-1)continue;F ds=sqrtf(fmaxf(dot(c,c)-al*al,0));if(ds<P[39]+P[3]+1+fminf(fmaxf(al,0)+P[39],70)*.2f)IXS[ns++]=q;}IX=IXS;NI=ns;F tt=1.2f;for(int s=0;s<26&&tt<70;s++){F h=map(add(p,mul(KL,tt)),0).d;if(h<.05f){sh=0;break;}sh=fminf(sh,h*5.f/tt);tt+=cl(h*.8f,.6f,7);}sh=cl(sh,0,1);IX=IXB;NI=nb;}
  F ao=0,w=1;for(int s=1;s<=4;s++){F h=s*s*.42f+.3f;ao+=(h-map(add(p,mul(n,h)),0).d)*w/h;w*=.72f;}ao=cl(1-ao*.45f,0,1);
  F nl=dot(n,KL),nv=fmaxf(dot(n,D),0);F df=cl(nl*.82f+.18f,0,1)*mix(.28f,1,sh);
  F lv=.10f+df*.72f+.20f*(.5f+.5f*n.y);lv*=mix(.42f,1.04f,ao);
  if(M[18]>0){lv+=M[18]*(powf(1-nv,1.5f)*.35f+cl(-nl,0,1)*.3f);}
  V col=v(0,0,0);F sp=powf(fmaxf(dot(n,HV),0),fmaxf(M[10],1))*M[9]*mix(.15f,1,sh);
  if(M[19]>0){V rf=sub(mul(n,2*dot(n,D)),D);F env=ss(-.1f,.5f,rf.y)*.6f+ss(.55f,.8f,dot(rf,KL))*.7f-ss(.0f,.35f,-rf.y)*.35f;lv=mix(lv,cl(lv*.45f+env*.62f*mix(.5f,1,ao),0,1.1f),M[19]);}
  if(M[11]>0)lv=mix(lv,.62f+.38f*nv,cl(M[11],0,1));
  int tn=(int)M[12];if(MK)MK[i]=tn==10;if(tn==10){F fh=1;if(FT){V h=headp(p);fh=ss(.25f,.65f,h.y);}F q=fminf(ss(-.46f,-.38f,nl),1-fh*(1-ss(.30f,.42f,sh))*(nl<.0f?0:1));lv=mix(.46f,.76f,cl(q,0,1));}
  if(tn==12){F q=ss(.06f,.13f,nl)*ss(.25f,.36f,sh);lv=mix(.25f,.52f,q);if(ao<.42f)lv=.25f;if(FT){V h=headp(p);F u=atan2f(h.x,h.z),w=u*2.9f/3.14159f*2;w-=floorf(w);F tr=fabsf(w*2-1);F yb=M[13]+.13f*(tr*2-1);F b=(1-ss(.27f,.32f,fabsf(h.y-yb)/(M[14]+1e-3f)))*(1-ss(.52f,.58f,tr));lv=mix(lv,.80f,b*ss(-.05f,.05f,nl)*(h.y>1?1:0));}}lv=cl(lv+sp*.55f,0,1.15f);F q=lv*tones;F fr=q-floorf(q);if(tn!=10&&tn!=12)lv=(floorf(q)+ss(.42f,.58f,fr))/tones;
  col=ramp(M,lv);
  if((int)M[12]==10&&FT){V fc;F a=facetex(p,1/sc,&fc);if(a>0){F k=cl(.62f+lv*.5f,.7f,1.05f);fc=v(cl(fc.x*k,0,255),cl(fc.y*k,0,255),cl(fc.z*k,0,255));col=add(mul(col,1-a),mul(fc,a));}}else if(tn&&tn!=10&&tn!=12){const F*P=pr+r.p*PN;V L;F rd;prim(P,p,&L,&rd,1);F pt=pat((int)M[12],L,M[13])*M[14];V pc=v(M[15],M[16],M[17]);F k=.35f+lv*.95f;pc=v(cl(pc.x*k,0,255),cl(pc.y*k,0,255),cl(pc.z*k,0,255));col=add(mul(col,1-pt),mul(pc,pt));}
  if(sp>.5f){F k=cl((sp-.5f)*1.6f,0,1);k=k>.5f?.85f:.45f;col=add(mul(col,1-k),mul(v(255,250,238),k));}
  F rim=(tn==10||tn==12)?0:cl(dot(n,RL),0,1)*powf(1-nv,1.6f);if(rim>.2f&&M[11]<=.5f){F k=rim>.4f?.5f:.28f;if((int)PR[r.p*PN+5]>0)k*=.3f; /* でこぼこの布では、縁の光が点々になるので弱める */col=add(mul(col,1-k),mul(v(150,185,255),k));}
  lum[i]=lv;em[i]=M[11]>.5f?1:(tn==12?2:0);out[i*4]=cl(col.x,0,255);out[i*4+1]=cl(col.y,0,255);out[i*4+2]=cl(col.z,0,255);out[i*4+3]=255;}}free(pcx);free(pcy);
 // 部品どうしの重なりの線
 unsigned char*o2=malloc(N*4);memcpy(o2,out,N*4);
 for(int y=0;y<HH;y++)for(int x=0;x<W;x++){int i=y*W+x;if(gr[i]<0||em[i]==1)continue;F k=1;static const int dx[4]={1,-1,0,0},dy[4]={0,0,1,-1};for(int s=0;s<4;s++){int a=x+dx[s],b=y+dy[s];if(a<0||b<0||a>=W||b>=HH)continue;int j=b*W+a;if(gr[j]<0)continue;F g=dep[j]-dep[i];if(em[i]==2&&em[j]==2&&gr[j]!=gr[i]&&g>EDGE){k=fminf(k,.62f);}if(g>(gr[j]!=gr[i]?1.6f:3.2f)){k=fminf(k,g>4?.42f:.6f);}}
  if(k<1)for(int c=0;c<3;c++)o2[i*4+c]=out[i*4+c]*k+(c==2?10:c==0?6:4)*(1-k);}
 // 光る部分のにじみ
 for(int y=0;y<HH;y++)for(int x=0;x<W;x++){int i=y*W+x;if(gr[i]<0||em[i]==1)continue;F b=0;int bj=-1;for(int a=-3;a<=3;a++)for(int c=-3;c<=3;c++){int X=x+a,Y=y+c;if(X<0||Y<0||X>=W||Y>=HH)continue;int j=Y*W+X;if(em[j]!=1)continue;F w=1-sqrtf(a*a+c*c)/4.f;if(w>b){b=w;bj=j;}}if(bj>=0&&b>0){F k=b>.6f?.45f:.2f;for(int c=0;c<3;c++)o2[i*4+c]=cl(o2[i*4+c]+out[bj*4+c]*k*.8f,0,255);}}
 memcpy(out,o2,N*4);if(depo)memcpy(depo,dep,N*4);free(o2);free(dep);free(lum);free(gr);free(em);return 0;}
