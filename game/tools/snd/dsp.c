#include <math.h>
// 周波数が動くフィルタ(SVF): mode 0=lp 1=bp 2=hp
void svf(const double*x,const double*fc,double q,int mode,double*y,int n,double sr){double a=0,b=0;for(int i=0;i<n;i++){double f=fc[i];if(f>sr*.45)f=sr*.45;double g=tan(M_PI*f/sr),k=1/q,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;double v3=x[i]-b,v1=a1*a+a2*v3,v2=b+a2*a+a3*v3;a=2*v1-a;b=2*v2-b;y[i]=mode==0?v2:mode==1?v1*k:x[i]-k*v1-v2;}}
// 弦をはじく音: 遅延線+減衰
void ks(const double*x,double delay,double g,double damp,double*y,int n){int N=(int)delay;double fr=delay-N;double lp=0;for(int i=0;i<n;i++){double a=i-N>=0?y[i-N]:0,b=i-N-1>=0?y[i-N-1]:0;double v=a*(1-fr)+b*fr;lp=lp+(v-lp)*(1-damp);y[i]=x[i]+g*lp;}}
// のこぎり波(帯域を抑えたもの)
void saw(const double*f,double ph,double*y,int n,double sr){double p=ph;for(int i=0;i<n;i++){double d=f[i]/sr;double v=2*p-1;if(p<d){double t=p/d;v-=t+t-t*t-1;}else if(p>1-d){double t=(p-1)/d;v-=t*t+t+t+1;}y[i]=v;p+=d;if(p>=1)p-=1;}}
// 音量をそろえる(なめらかな頭おさえ)
void limiter(double*l,double*r,int n,double th,double rel){double g=1;int L=200;for(int pass=0;pass<2;pass++)for(int i=0;i<n;i++){int j=(i+L)%n;double p=fmax(fabs(l[j]),fabs(r[j]));double t=p>th?th/p:1;if(t<g)g+=(t-g)*.02;else g+=(t-g)*rel;if(pass){l[i]*=g;r[i]*=g;}}}
