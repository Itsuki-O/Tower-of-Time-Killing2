// 新グラフィックの描き手(ノード上)
const fs=require('fs'),vm=require('vm');const h='/home/claude/work/hd2d/';
function make(extra){const ctx={Math,console,Array,Object,JSON,parseInt,parseFloat,String,Number,Map,Set,Float32Array,Float64Array,Int16Array,Int32Array,Uint8Array,Uint16Array,Uint32Array,Uint8ClampedArray,Proxy,isFinite,Infinity,NaN,Date};ctx.globalThis=ctx;ctx.self=ctx;vm.createContext(ctx);
  const gm=fs.readFileSync(h+'gal_main.js','utf8');const i=gm.indexOf('const WORKER_TAIL=`')+'const WORKER_TAIL=`'.length;const j=gm.indexOf('`;',i);const tail=gm.slice(i,j);
  const src=fs.readFileSync(h+'sp_src.js','utf8')+'\n'+fs.readFileSync(h+'en_src.js','utf8')+'\n'+fs.readFileSync(h+'en_v2.js','utf8')+'\n'+tail+'\n'+fs.readFileSync(h+'motion.js','utf8')+'\n'+(extra||'')+'\n;this.API={renderPosed,sizeK,fitBox,movePose,atkPose,STYLE,BY};';
  vm.runInContext(src,ctx);ctx.API.ctx=ctx;return ctx.API;}
module.exports={make};
