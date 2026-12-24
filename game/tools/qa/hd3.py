exec(open('/tmp/qa/hd.py').read().split("if __name__")[0])
import sc
def f3(a):
  O,yaw,el,k,x,sm=a;head2.SMALL[0]=sm;sc.EDGE[0]=.8 if sm else .22;p=dict(P0);p.update(x=x,ty='ap' if not sm else p['ty'],ap=not sm);s=S();build(s,p,O);r,ox,oy=render(s,yaw,el,k,tones=5);r=outline(np.pad(r,((2,2),(2,2),(0,0))));im=Image.fromarray(r)
  if sm:return im
  n=int(24*k);c=Image.new('RGBA',(n,n),(92,86,116,255));y=int(oy+2-49.5*k-n*.5);c.alpha_composite(im.crop((int(ox+2-n/2),y,int(ox+2-n/2)+n,y+n)));return c
if __name__=='__main__':
  with Pool(2) as pl:R=pl.map(f3,[(O,yw,.1,5,x,False) for yw,x in((.42,None),(1.1,'smilet')) for O in OF]+[(O,y,.38,2,None,True) for y in(.42,1.1,pi) for O in OF],1)
  o=Image.new('RGB',(6*318,2*318+3*230),(92,86,116))
  for i,r in enumerate(R[:12]):r=r.resize((318,318),0);o.paste(r,(i%6*318,i//6*318))
  for i,r in enumerate(R[12:]):r=r.resize((r.width*2,r.height*2),0);o.paste(r,(i%6*318+40,640+i//6*230),r)
  o.save('/tmp/qa/hd.png')
