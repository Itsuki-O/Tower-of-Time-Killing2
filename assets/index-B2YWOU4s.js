var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n={device:`pc`,init(){let e=matchMedia(`(pointer:coarse)`).matches,t=Math.min(screen.width,screen.height)<820;this.device=e&&(t||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent))?`mobile`:`pc`,new URLSearchParams(location.search).get(`device`)===`mobile`&&(this.device=`mobile`),new URLSearchParams(location.search).get(`device`)===`pc`&&(this.device=`pc`),document.body.classList.add(this.device);let n=()=>document.body.classList.toggle(`portrait`,innerHeight>innerWidth);addEventListener(`resize`,n),n()},get mobile(){return this.device===`mobile`}},r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,ee=1029,j=1030,te=1031,M=1033,ne=33776,N=33777,re=33778,ie=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37488,pe=37489,me=37490,he=37491,ge=37808,_e=37809,ve=37810,ye=37811,be=37812,xe=37813,Se=37814,Ce=37815,we=37816,Te=37817,Ee=37818,et=37819,tt=37820,nt=37821,rt=36492,it=36494,at=36495,ot=36283,st=36284,ct=36285,P=36286,lt=2300,ut=2301,dt=2302,F=2303,ft=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,_t=`srgb-linear`,vt=`linear`,yt=`srgb`,bt=7680,xt=35044,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Et(){let e=Tt(`canvas`);return e.style.display=`block`,e}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,I(...e))}function an(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function fn(e,t){return(e%t+t)%t}function pn(e,t,n){return(1-n)*e+n*t}function mn(e){return 2**Math.floor(Math.log2(e))}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new B,bn=new vn,xn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new xn,Cn=new xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_t]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Tt(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new B,cr=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=dn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new B,gr=new mr,_r=new B(0,0,0),vr=new B(1,1,1),yr=new B,br=new B,xr=new B,Sr=new mr,Cr=new vn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new B,ti=new vn,ni=new mr,ri=new B,ii=new B,ai=new B,oi=new vn,si=new B(1,0,0),ci=new B(0,1,0),li=new B(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new wr,r=new vn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mr},normalMatrix:{value:new xn}}),this.matrix=new mr,this.matrixWorld=new mr,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new B(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=fn(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=bi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Tn.workingToColorSpace(wi.copy(this),e),Math.round(R(wi.r*255,0,255))*65536+Math.round(R(wi.g*255,0,255))*256+Math.round(R(wi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=gt){Tn.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=pn(xi.h,Si.h,t),r=pn(xi.s,Si.s,t),i=pn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new V;V.NAMES=bi;var Ti=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new V(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ei=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new B,la=new B,ua=new B,da=new lr,fa=new lr,pa=new lr,ma=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new B,new B,new B,new B,new B,new B,new B,new B],_a=new B,va=new ha,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B,eo=new B,to=new B,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new B,ao=new z,oo=0,so=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uo=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ha,po=new B,mo=new B,ho=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new mr,vo=new gi,yo=new B,bo=new ha,xo=new ha,So=new B,Co=new B,wo=new B,To=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=xt,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new B,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},rs=new B,is=new B,as=new xn,os=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bt,this.stencilZFail=bt,this.stencilZPass=bt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,ds=new B,fs=new B,ps=new B,ms=new z,hs=new z,gs=new mr,_s=new B,vs=new B,ys=new B,bs=new z,xs=new z,Ss=new z,Cs=class extends gi{constructor(e=new ls){if(super(),this.isSprite=!0,this.type=`Sprite`,us===void 0){us=new To;let e=new Eo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);us.setIndex([0,1,2,0,2,3]),us.setAttribute(`position`,new ns(e,3,0,!1)),us.setAttribute(`uv`,new ns(e,2,3,!1))}this.geometry=us,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fs.setFromMatrixScale(this.matrixWorld),gs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ws(_s.set(-.5,-.5,0),ps,a,fs,r,i),ws(vs.set(.5,-.5,0),ps,a,fs,r,i),ws(ys.set(.5,.5,0),ps,a,fs,r,i),bs.set(0,0),xs.set(1,0),Ss.set(1,1);let o=e.ray.intersectTriangle(_s,vs,ys,!1,ds);if(o===null&&(ws(vs.set(-.5,.5,0),ps,a,fs,r,i),xs.set(0,1),(o=e.ray.intersectTriangle(_s,ys,vs,!1,ds))===null))return;let s=e.ray.origin.distanceTo(ds);s<e.near||s>e.far||t.push({distance:s,point:ds.clone(),uv:ma.getInterpolation(ds,_s,vs,ys,bs,xs,Ss,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ws(e,t,n,r,i,a){ms.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hs.copy(ms):(hs.x=a*ms.x-i*ms.y,hs.y=i*ms.x+a*ms.y),e.copy(t),e.x+=hs.x,e.y+=hs.y,e.applyMatrix4(gs)}var Ts=new B,Es=new B,ec=new B,tc=new B,nc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Es.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(Es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),s=-tc.dot(ec),c=tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Es).addScaledVector(ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),r=Ts.dot(Ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},H=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new mr,ic=new nc,ac=new ho,oc=new B,sc=new B,cc=new B,lc=new B,uc=new B,dc=new B,fc=new B,pc=new z,mc=new z,hc=new z,gc=new lr,_c=new lr,vc=new B,yc=new B,U=class extends gi{constructor(e=new To,t=new H){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_c.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gc.fromBufferAttribute(a[e],t),o?_c.addScaledVector(gc,r):_c.addScaledVector(gc.sub(n),r))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ic.copy(e.ray).recast(e.near),ac.containsPoint(ic.origin)===!1&&(ic.intersectSphere(ac,oc)===null||ic.origin.distanceToSquared(oc)>(e.far-e.near)**2)||(rc.copy(i).invert(),ic.copy(e.ray).applyMatrix4(rc),(n.boundingBox===null||ic.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ic)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;yc.copy(s),yc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(yc);return c<n.near||c>n.far?null:{distance:c,point:yc.clone(),object:e}}function xc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,sc),e.getVertexAttribute(`position`,c,cc),e.getVertexAttribute(`position`,l,lc);let u=bc(e,t,n,r,sc,cc,lc,vc);if(u){let t=new B;ma.getBarycoord(vc,sc,cc,lc,t),i&&(e.getVertexAttribute(`uv`,s,pc),e.getVertexAttribute(`uv`,c,mc),e.getVertexAttribute(`uv`,l,hc),u.uv=new z().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,pc),e.getVertexAttribute(`uv1`,c,mc),e.getVertexAttribute(`uv1`,l,hc),u.uv1=new z().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),o&&(e.getVertexAttribute(`normal`,s,uc),e.getVertexAttribute(`normal`,c,dc),e.getVertexAttribute(`normal`,l,fc),u.normal=new B().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ma.getNormal(sc,cc,lc,n.normal),u.face=n,u.barycoord=t}return u}var Sc=class extends cr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=new ho,wc=new z(.5,.5),Tc=new B,Ec=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cc)}intersectsSprite(e){return Cc.center.set(0,0,0),Cc.radius=.7071067811865476+wc.distanceTo(e.center),Cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new mr,tl=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];el.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ec),n[e].setFromProjectionMatrix(el,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nl=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new B,il=new B,al=new mr,ol=new nc,sl=new ho,cl=new B,ll=new B,ul=class extends gi{constructor(e=new To,t=new nl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)rl.fromBufferAttribute(t,e-1),il.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=rl.distanceTo(il);e.setAttribute(`lineDistance`,new uo(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),sl.radius+=i,e.ray.intersectsSphere(sl)===!1)return;al.copy(r).invert(),ol.copy(e.ray).applyMatrix4(al);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=dl(this,e,ol,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=dl(this,e,ol,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=dl(this,e,ol,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=dl(this,e,ol,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(rl.fromBufferAttribute(s,i),il.fromBufferAttribute(s,a),n.distanceSqToSegment(rl,il,cl,ll)>r)return;cl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(cl);if(!(c<t.near||c>t.far))return{distance:c,point:ll.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pl=new mr,ml=new nc,hl=new ho,gl=new B,_l=class extends gi{constructor(e=new To,t=new fl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=i,e.ray.intersectsSphere(hl)===!1)return;pl.copy(r).invert(),ml.copy(e.ray).applyMatrix4(pl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gl.fromBufferAttribute(l,n),vl(gl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gl.fromBufferAttribute(l,a),vl(gl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=ml.distanceSqToPoint(e);if(s<n){let n=new B;ml.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yl=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends cr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends cr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends xl{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},W=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wl=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new uo(a,3)),this.setAttribute(`normal`,new uo(o,3)),this.setAttribute(`uv`,new uo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},G=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class e extends G{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new uo(i,3)),this.setAttribute(`normal`,new uo(i.slice(),3)),this.setAttribute(`uv`,new uo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},eu=class e extends El{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new mr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nu=class extends tu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ru=class extends nu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function iu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var au=new B,ou=new B,su=new iu,cu=new iu,lu=new iu,uu=class extends tu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ou.subVectors(r[0],r[1]).add(r[0]),c=ou);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(au.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=au),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),su.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),cu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),lu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(su.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),cu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),lu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(su.calc(s),cu.calc(s),lu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function pu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var mu=class extends tu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pu(e,r.x,i.x,a.x,o.x),pu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends tu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pu(e,r.x,i.x,a.x,o.x),pu(e,r.y,i.y,a.y,o.y),pu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends tu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends tu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends tu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fu(e,r.x,i.x,a.x),fu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends tu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fu(e,r.x,i.x,a.x),fu(e,r.y,i.y,a.y),fu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(du(o,s.x,c.x,l.x,u.x),du(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:uu,CubicBezierCurve:mu,CubicBezierCurve3:hu,EllipseCurve:nu,LineCurve:gu,LineCurve3:_u,QuadraticBezierCurve:vu,QuadraticBezierCurve3:yu,SplineCurve:bu}),Su=class extends tu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Cu=class extends Su{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gu(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vu(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new mu(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wu=class extends Cu{constructor(e){super(e),this.uuid=dn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cu().fromJSON(n))}return this}};function Tu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Eu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=od(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return td(a,o,n,s,c,l,0),o}function Eu(e,t,n,r,i){let a;if(i===rf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ef(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ef(i/r|0,e[i],e[i+1],a);return a&&yd(a,a.next)&&(tf(a),a=a.next),a}function ed(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yd(n,n.next)||vd(n.prev,n,n.next)===0)){if(tf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function td(e,t,n,r,i,a,o){if(!e)return;!o&&a&&dd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?rd(e,r,i,a):nd(e))t.push(c.i,e.i,l.i),tf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=id(ed(e),t),td(e,t,n,r,i,a,2)):o===2&&ad(e,t,n,r,i,a):td(ed(e),t,n,r,i,a,1);break}}}function nd(e){let t=e.prev,n=e,r=e.next;if(vd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&gd(i,s,a,c,o,l,m.x,m.y)&&vd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(vd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=pd(p,m,t,n,r),v=pd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gd(s,u,c,d,l,f,y.x,y.y)&&vd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gd(s,u,c,d,l,f,b.x,b.y)&&vd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gd(s,u,c,d,l,f,y.x,y.y)&&vd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gd(s,u,c,d,l,f,b.x,b.y)&&vd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function id(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yd(r,i)&&bd(r,n,n.next,i)&&wd(r,i)&&wd(i,r)&&(t.push(r.i,n.i,i.i),tf(n),tf(n.next),n=e=i),n=n.next}while(n!==e);return ed(n)}function ad(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_d(o,e)){let s=Ed(o,e);o=ed(o,o.next),s=ed(s,s.next),td(o,t,n,r,i,a,0),td(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function od(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Eu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(md(o))}i.sort(sd);for(let e=0;e<i.length;e++)n=cd(i[e],n);return n}function sd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function cd(e,t){let n=ld(e,t);if(!n)return t;let r=Ed(n,e);return ed(r,r.next),ed(n,n.next)}function ld(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yd(e,n))return n;do{if(yd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ud(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ud(e,t){return vd(e.prev,e,t.prev)<0&&vd(t.next,e,e.next)<0}function dd(e,t,n,r){let i=e;do i.z===0&&(i.z=pd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,fd(i)}function fd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function pd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function md(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hd(e,t,n,r,i,a,o,s)}function _d(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Cd(e,t)&&(wd(e,t)&&wd(t,e)&&Td(e,t)&&(vd(e.prev,e,t.prev)||vd(e,t.prev,t))||yd(e,t)&&vd(e.prev,e,e.next)>0&&vd(t.prev,t,t.next)>0)}function vd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yd(e,t){return e.x===t.x&&e.y===t.y}function bd(e,t,n,r){let i=Sd(vd(e,t,n)),a=Sd(vd(e,t,r)),o=Sd(vd(n,r,e)),s=Sd(vd(n,r,t));return!!(i!==a&&o!==s||i===0&&xd(e,n,t)||a===0&&xd(e,r,t)||o===0&&xd(n,e,r)||s===0&&xd(n,t,r))}function xd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Sd(e){return e>0?1:e<0?-1:0}function Cd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function wd(e,t){return vd(e.prev,e,e.next)<0?vd(e,t,e.next)>=0&&vd(e,e.prev,t)>=0:vd(e,t,e.prev)<0||vd(e,e.next,t)<0}function Td(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ed(e,t){let n=nf(e.i,e.x,e.y),r=nf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ef(e,t,n,r){let i=nf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function tf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var af=class{static triangulate(e,t,n=2){return Tu(e,t,n)}},of=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sf(e),cf(n,e);let a=e.length;t.forEach(sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cf(n,t[e]);let o=af.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lf=class e extends El{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},K=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uf=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new uo(s,3)),this.setAttribute(`normal`,new uo(c,3)),this.setAttribute(`uv`,new uo(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},df=class e extends To{constructor(e=new wu([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new uo(r,3)),this.setAttribute(`normal`,new uo(i,3)),this.setAttribute(`uv`,new uo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;of.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];of.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=of.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ff(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ff(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var pf=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mf=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},hf=class e extends To{constructor(e=new yu(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new xu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vf(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _f(e){let t={};for(let n=0;n<e.length;n++){let r=gf(e[n]);for(let e in r)t[e]=r[e]}return t}function vf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var xf={clone:gf,merge:_f},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wf=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gf(e.uniforms),this.uniformsGroups=yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tf=class extends wf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},q=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ep=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function np(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var rp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ip=class extends rp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ft,endingEnd:ft}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ap=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},op=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sp=class extends rp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=up(n,t,g,y,r);i[p]=cp(x,o,_,b,m)}return i}};function cp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function up(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var dp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=tp(t,this.TimeBufferType),this.values=tp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tp(e.times,Array),values:tp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),np(e.settings)&&(n.settings={inTangents:tp(e.settings.inTangents,Array),outTangents:tp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;np(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;np(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,np(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function fp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}dp.prototype.ValueTypeName=``,dp.prototype.TimeBufferType=Float32Array,dp.prototype.ValueBufferType=Float32Array,dp.prototype.DefaultInterpolation=ut;var mp=class extends dp{constructor(e,t,n){super(e,t,n)}};mp.prototype.ValueTypeName=`bool`,mp.prototype.ValueBufferType=Array,mp.prototype.DefaultInterpolation=lt,mp.prototype.InterpolantFactoryMethodLinear=void 0,mp.prototype.InterpolantFactoryMethodSmooth=void 0;var hp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}};hp.prototype.ValueTypeName=`color`;var gp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`number`;var _p=class extends rp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _p(this.times,this.values,this.getValueSize(),e)}};vp.prototype.ValueTypeName=`quaternion`,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends dp{constructor(e,t,n){super(e,t,n)}};yp.prototype.ValueTypeName=`string`,yp.prototype.ValueBufferType=Array,yp.prototype.DefaultInterpolation=lt,yp.prototype.InterpolantFactoryMethodLinear=void 0,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`vector`;var xp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Sp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Sp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Sp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Cp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},wp=class{constructor(e){this.manager=e===void 0?Cp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Tp=new WeakMap,Ep=class extends wp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=xp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Tp.get(a);e===void 0&&(e=[],Tp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Tt(`img`);function s(){l(),t&&t(this);let n=Tp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Tp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),xp.remove(`image:${e}`);let n=Tp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Tp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},em=class extends wp{constructor(e){super(e)}load(e,t,n,r){let i=new cr,a=new Ep(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tm=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nm=class extends tm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rm=new mr,im=new B,am=new B,om=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new mr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;im.setFromMatrixPosition(e.matrixWorld),t.position.copy(im),am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sm=new B,cm=new vn,lm=new B,um=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mr,this.projectionMatrix=new mr,this.projectionMatrixInverse=new mr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sm,cm,lm),lm.x===1&&lm.y===1&&lm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sm,cm,lm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sm,cm,lm),lm.x===1&&lm.y===1&&lm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sm,cm,lm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dm=new B,fm=new z,pm=new z,mm=class extends um{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dm.x,dm.y).multiplyScalar(-e/dm.z),dm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dm.x,dm.y).multiplyScalar(-e/dm.z)}getViewSize(e,t){return this.getViewBounds(e,fm,pm),t.subVectors(pm,fm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hm=class extends om{constructor(){super(new mm(90,1,.5,500)),this.isPointLightShadow=!0}},gm=class extends tm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_m=class extends um{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vm=class extends om{constructor(){super(new _m(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ym=class extends tm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new vm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bm=-90,xm=1,Sm=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mm(bm,xm,e,t);r.layers=this.layers,this.add(r);let i=new mm(bm,xm,e,t);i.layers=this.layers,this.add(i);let a=new mm(bm,xm,e,t);a.layers=this.layers,this.add(a);let o=new mm(bm,xm,e,t);o.layers=this.layers,this.add(o);let s=new mm(bm,xm,e,t);s.layers=this.layers,this.add(s);let c=new mm(bm,xm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cm=class extends mm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tm(){this._document.hidden===!1&&this.reset()}var Em=RegExp(`[\\[\\]\\.:\\/]`,`g`),eh=`[^\\[\\]\\.:\\/]`,th=`((?:WC+[\\/:])*)`.replace(`WC`,eh),nh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,eh),rh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,eh),ih=RegExp(`^`+th+`([^\\[\\]:\\/]+)?`+nh+rh+`$`),ah=[`material`,`materials`,`bones`,`map`],oh=[`__proto__`,`constructor`,`prototype`],sh=class{constructor(e,t,n){let r=n||ch.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ch=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Em,``)}static parseTrackName(e){let t=ih.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ah.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(oh.includes(r)||oh.includes(n.objectIndex)||oh.includes(i)||oh.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ch.Composite=sh,ch.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ch.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ch.prototype.GetterByBindingType=[ch.prototype._getValue_direct,ch.prototype._getValue_array,ch.prototype._getValue_arrayElement,ch.prototype._getValue_toArray],ch.prototype.SetterByBindingTypeAndVersioning=[[ch.prototype._setValue_direct,ch.prototype._setValue_direct_setNeedsUpdate,ch.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_array,ch.prototype._setValue_array_setNeedsUpdate,ch.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_arrayElement,ch.prototype._setValue_arrayElement_setNeedsUpdate,ch.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ch.prototype._setValue_fromArray,ch.prototype._setValue_fromArray_setNeedsUpdate,ch.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function lh(e,t,n,r){let i=uh(r);switch(n){case T:return e*t;case A:case ee:return e*t/i.components*i.byteLength;case j:case te:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case M:return e*t*4/i.components*i.byteLength;case ne:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case me:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rt:case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case P:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function uh(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ph={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},mh=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new W(5,5,5),i=new wf({name:`CubemapFromEquirect`,uniforms:gf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new Sm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sm(1,10,null),this._boxMesh=new U(new W(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(e,t,n){return new mh(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:_t,depthBuffer:n})}function _h(e,t,n){return new wf({name:e,uniforms:t,vertexShader:ph.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vh(e){return _h(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yh(e){return _h(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bh=256,xh=256,Sh=512,Ch=class{constructor(e){this._cubeMapGenerator=new hh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mn(6/i),16),bh),o=Math.min(2*a,xh),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gh(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wh());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mn(n),xh),Sh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wh(){return _h(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xn}},envmap:{envMap:{value:null},envMapRotation:{value:new xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xn},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0},uvTransform:{value:new xn}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}}},Th={basic:{uniforms:_f([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:ph.meshbasic_vert,fragmentShader:ph.meshbasic_frag},lambert:{uniforms:_f([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:ph.meshlambert_vert,fragmentShader:ph.meshlambert_frag},phong:{uniforms:_f([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ph.meshphong_vert,fragmentShader:ph.meshphong_frag},standard:{uniforms:_f([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ph.meshphysical_vert,fragmentShader:ph.meshphysical_frag},toon:{uniforms:_f([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new V(0)}}]),vertexShader:ph.meshtoon_vert,fragmentShader:ph.meshtoon_frag},matcap:{uniforms:_f([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:ph.meshmatcap_vert,fragmentShader:ph.meshmatcap_frag},points:{uniforms:_f([J.points,J.fog]),vertexShader:ph.points_vert,fragmentShader:ph.points_frag},dashed:{uniforms:_f([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ph.linedashed_vert,fragmentShader:ph.linedashed_frag},depth:{uniforms:_f([J.common,J.displacementmap]),vertexShader:ph.depth_vert,fragmentShader:ph.depth_frag},normal:{uniforms:_f([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:ph.meshnormal_vert,fragmentShader:ph.meshnormal_frag},sprite:{uniforms:_f([J.sprite,J.fog]),vertexShader:ph.sprite_vert,fragmentShader:ph.sprite_frag},background:{uniforms:{uvTransform:{value:new xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ph.background_vert,fragmentShader:ph.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xn}},vertexShader:ph.backgroundCube_vert,fragmentShader:ph.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ph.cube_vert,fragmentShader:ph.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ph.equirect_vert,fragmentShader:ph.equirect_frag},distance:{uniforms:_f([J.common,J.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ph.distance_vert,fragmentShader:ph.distance_frag},shadow:{uniforms:_f([J.lights,J.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:ph.shadow_vert,fragmentShader:ph.shadow_frag}};Th.physical={uniforms:_f([Th.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xn},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xn},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xn},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xn},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xn},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xn}}]),vertexShader:ph.meshphysical_vert,fragmentShader:ph.meshphysical_frag};var Eh={r:0,b:0,g:0},eg=new mr,tg=new xn;tg.set(-1,0,0,0,1,0,0,0,1);function ng(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ch(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Eh,bf(e)),n.buffers.color.setClear(Eh.r,Eh.g,Eh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new W(1,1,1),new wf({name:`BackgroundCubeMaterial`,uniforms:gf(Th.backgroundCube.uniforms),vertexShader:Th.backgroundCube.vertexShader,fragmentShader:Th.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tg),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new K(2,2),new wf({name:`BackgroundMaterial`,uniforms:gf(Th.background.uniforms),vertexShader:Th.background.vertexShader,fragmentShader:Th.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ig(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ag(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function og(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new xn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sg=256,cg=3,lg=20,ug=256,dg=16,fg=3,pg=new B,mg=new V,hg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mg));let h=new Sm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sg,mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gh(e,!1,!1),n=Math.log2(e)-cg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=_g());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ug*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gg(){return _h(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ug}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _g(){return _h(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vg(){return _h(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new hg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function wg(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e_(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uo([0,2,0,0,2,0],2));let d=new Tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new _m(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new dr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xl(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Eg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var t_=new cr,n_=new xl(1,1),r_=new Sl(1),i_=new fr,a_=new pr,o_=new yl,s_=[],c_=[],l_=new Float32Array(16),u_=new Float32Array(9),d_=new Float32Array(4);function f_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=s_[i];if(a===void 0&&(a=new Float32Array(i),s_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function p_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function m_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function h_(e,t){let n=c_[t];n===void 0&&(n=new Int32Array(t),c_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function g_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2fv(this.addr,t),m_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(p_(n,t))return;e.uniform3fv(this.addr,t),m_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4fv(this.addr,t),m_(n,t)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;d_.set(r),e.uniformMatrix2fv(this.addr,!1,d_),m_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;u_.set(r),e.uniformMatrix3fv(this.addr,!1,u_),m_(n,r)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(p_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),m_(n,t)}else{if(p_(n,r))return;l_.set(r),e.uniformMatrix4fv(this.addr,!1,l_),m_(n,r)}}function C_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2iv(this.addr,t),m_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3iv(this.addr,t),m_(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4iv(this.addr,t),m_(n,t)}}function e1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(p_(n,t))return;e.uniform2uiv(this.addr,t),m_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(p_(n,t))return;e.uniform3uiv(this.addr,t),m_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(p_(n,t))return;e.uniform4uiv(this.addr,t),m_(n,t)}}function i1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_,n.setTexture2D(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a_,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_,n.setTextureCube(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i_,i)}function l1(e){switch(e){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return b_;case 35675:return x_;case 35676:return S_;case 5124:case 35670:return C_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return c1}}function u1(e,t){e.uniform1fv(this.addr,t)}function d1(e,t){let n=f_(t,this.size,2);e.uniform2fv(this.addr,n)}function f1(e,t){let n=f_(t,this.size,3);e.uniform3fv(this.addr,n)}function p1(e,t){let n=f_(t,this.size,4);e.uniform4fv(this.addr,n)}function m1(e,t){let n=f_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function h1(e,t){let n=f_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function g1(e,t){let n=f_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _1(e,t){e.uniform1iv(this.addr,t)}function v1(e,t){e.uniform2iv(this.addr,t)}function y1(e,t){e.uniform3iv(this.addr,t)}function b1(e,t){e.uniform4iv(this.addr,t)}function x1(e,t){e.uniform1uiv(this.addr,t)}function S1(e,t){e.uniform2uiv(this.addr,t)}function C1(e,t){e.uniform3uiv(this.addr,t)}function w1(e,t){e.uniform4uiv(this.addr,t)}function T1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i1(n_):t_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||a_,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i),o;p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i1(r_):o_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=h_(n,i);p_(r,a)||(e.uniform1iv(this.addr,a),m_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||i_,a[e])}function n0(e){switch(e){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return h1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return v1;case 35668:case 35672:return y1;case 35669:case 35673:return b1;case 5125:return x1;case 36294:return S1;case 36295:return C1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}var r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n0(t.type)}},a0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o0=/(\w+)(\])?(\[|\.)?/g;function s0(e,t){e.seq.push(t),e.map[t.id]=t}function c0(e,t,n){let r=e.name,i=r.length;for(o0.lastIndex=0;;){let a=o0.exec(r),o=o0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s0(n,l===void 0?new r0(s,e,t):new i0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a0(s),s0(n,e)),n=e}}}var l0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d0=37297,f0=0;function p0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var m0=new xn;function h0(e){Tn._getMatrix(m0,Tn.workingColorSpace,e);let t=`mat3( ${m0.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case vt:return[t,`LinearTransferOETF`];case yt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function g0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+p0(e.getShaderSource(t),r)}return i}var _0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},v0=new B;function y0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function b0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function x0(e){return e!==``}function S0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function T0(e){return e.replace(w0,E0)}function E0(e,t){let n=ph[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T0(n)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(e){return e.replace(ev,nv)}function nv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var iv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},av={302:`ENVMAP_MODE_REFRACTION`},ov={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return iv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:av[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ov[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x0).join(`
`),p=y0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x0).join(`
`)).length>0&&(g+=`
`)):(h=[rv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x0).join(`
`),g=[rv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ph.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_0[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ph.colorspace_pars_fragment,function(e,t){let n=h0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(v0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${v0.x.toFixed(4)}, ${v0.y.toFixed(4)}, ${v0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x0).join(`
`)),o=T0(o),o=S0(o,n),o=C0(o,n),s=T0(s),s=S0(s,n),s=C0(s,n),o=tv(o),s=tv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u0(i,i.VERTEX_SHADER,v),x=u0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=g0(i,b,`vertex`),n=g0(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l0(i,m),w=b0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,d0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cv=0,lv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uv(e),t.set(e,n)),n}},uv=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function dv(e,t,n,r,i,a){let o=new Tr,s=new lv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Th[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Th[t];n=xf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pv),r.length>1&&r.sort(t||mv),i.length>1&&i.sort(t||mv)}}}function gv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hv,e.set(t,[i])):n>=r.length?(i=new hv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _v(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function vv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yv=0;function bv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xv(e){let t=new _v,n=vv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new mr,o=new mr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(bv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Sv(e){let t=new xv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Cv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sv(e),t.set(n,[a])):r>=i.length?(a=new Sv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ev=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ey=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ty=new mr,ny=new B,ry=new B;function iy(e,t,n){let r=new Ec,i=new z,a=new z,s=new lr,c=new Ef,u=new ep,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new wf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new To;g.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new U(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(i.x,i.y,{format:j,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new xl(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new mh(i.x),p.map.depthTexture=new Sl(i.x,_)):(p.map=new dr(i.x,i.y),p.map.depthTexture=new xl(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ny.setFromMatrixPosition(d.matrixWorld),e.position.copy(ny),ry.copy(e.position),ry.add(Ev[t]),e.up.copy(ey[t]),e.lookAt(ry),e.updateMatrixWorld(),n.makeTranslation(-ny.x,-ny.y,-ny.z),ty.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ty,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(i.x,i.y,{format:j,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ay(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new lr().fromArray(ne),ie=new lr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function oy(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vt:Tn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function le(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function pe(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?Se(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let me={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},he={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,me[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=ve(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),i=r.colorSpace===``?null:Tn.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=D(r.image,!1,p.maxTextureSize);l=rt(r,l);let u=m.convert(r.format,r.colorSpace),d=m.convert(r.type),f=j(r.internalFormat,u,d,r.normalized,r.colorSpace,r.isVideoTexture);_e(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,v=c.__version===void 0||o===!0,y=s.dataReady,x=M(r,l);if(r.isDepthTexture)f=te(r.format===k,r.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,null));else if(r.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);r.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height),y&&be(r,l,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,l.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023){if(u!==null){if(_){if(y){if(r.layerUpdates.size>0){let i=lh(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,u,d,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,l.width,l.height,l.depth),y){if(r.layerUpdates.size>0){let t=lh(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,d,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,l.width,l.height,l.depth,0,u,d,l.data)}else if(r.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,l.width,l.height,l.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)):n.texImage3D(e.TEXTURE_3D,0,f,l.width,l.height,l.depth,0,u,d,l.data);else if(r.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<x;i++)n.texImage2D(e.TEXTURE_2D,i,f,t,r,0,u,d,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),b.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(v||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=it(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);r.generateMipmaps=!1}else if(_){if(v){let t=it(l);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,l)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,l);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Se(t,r,i){if(r.image.length!==6)return;let a=ve(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=Tn.getPrimaries(Tn.workingColorSpace),c=r.colorSpace===``?null:Tn.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=rt(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=j(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=M(r,h),C;if(_e(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=te(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=it(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Ce(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=j(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,tt(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?pe(r.depthTexture,0):fe(r.depthTexture,0);let c=o.__webglTexture,l=tt(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)nt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)nt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)Te(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(r.__webglFramebuffer[0],t,0):Te(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),we(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),we(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?xe(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?xe(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,ie),ne(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&nt(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=j(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),we(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),_e(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)Ce(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else Ce(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),_e(c,a),Ce(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),_e(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)Ce(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else Ce(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=ee(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function sy(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wf({vertexShader:cy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new K(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dy=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new uy,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new z,E=null,A=null,ee=new mm;ee.viewport=new lr;let j=new mm;j.viewport=new lr;let te=[ee,j],M=new Cm,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new dr(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new xl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new dr(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new dh;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=te[n];o===void 0&&(o=new mm,o.layers.enable(n),o.viewport=new lr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Cl,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},fy=new mr,py=new xn;py.set(-1,0,0,0,1,0,0,0,1);function my(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(py),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function hy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_y=null;function vy(){return _y===null&&(_y=new Sc(gy,16,16,j,y),_y.name=`DFG_LUT`,_y.minFilter=l,_y.magFilter=l,_y.wrapS=i,_y.wrapT=i,_y.generateMipmaps=!1,_y.needsUpdate=!0),_y}var yy=class{constructor(e={}){let{canvas:t=Et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([M,te,ee]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=gt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new lr,me=new lr,he=null,ge=new V(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new lr(0,0,ve,ye),we=new lr(0,0,ve,ye),Te=!1,Ee=new Ec,et=new tl,tt=!1,nt=!1,rt=new mr,it=new B,at=new lr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,pt,mt,ht,_t,vt,yt,bt,xt,Ct,wt,Tt,en,nn,rn,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){ut=new bg(P),ut.init(),cn=new sy(P,ut),dt=new ag(P,ut,e,cn),F=new ay(P,ut),dt.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new Cg(P),pt=new fv,mt=new oy(P,ut,F,pt,dt,cn,ft),ht=new yg(N),_t=new fh(P),ln=new rg(P,_t),vt=new xg(P,_t,ft,ln),yt=new Tg(P,vt,_t,ln,ft),rn=new wg(P,dt,mt),Tt=new og(pt),bt=new dv(N,ht,ut,dt,ln,Tt),xt=new my(N,pt),Ct=new gv,wt=new Cv(ut),nn=new ng(N,ht,F,yt,g,s),en=new iy(N,yt,dt),un=new hy(P,ft,dt,F),on=new ig(P,ut,ft),sn=new Sg(P,ut,ft),ft.programs=bt.programs,N.capabilities=dt,N.extensions=ut,N.properties=pt,N.renderLists=Ct,N.shadowMap=en,N.state=F,N.info=ft}v!==1009&&(ne=new e_(v,t.width,t.height,o,r,i));let R=new dy(N,P);this.xr=R,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){R.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ne!==null&&ne.dispose(),nn.dispose(),Ct.dispose(),wt.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),bt.dispose(),R.dispose(),R.removeEventListener(`sessionstart`,z),R.removeEventListener(`sessionend`,vn),yn.stop()};function fn(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),re=!0}function pn(){tn(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;dn(),ft.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function mn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=_t.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),k=wt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ie!==null&&ie.updateLights(k.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ie!==null&&en.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),k=j.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function z(){yn.stop()}function vn(){yn.start()}let yn=new dh;yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,R.setAnimationLoop(e),e===null?yn.stop():yn.start()},R.addEventListener(`sessionstart`,z),R.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=R.enabled===!0&&R.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(R.cameraAutoUpdate===!0&&R.updateCamera(t),t=R.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),k=wt.get(e,j.length),k.init(t),k.state.textureUnits=mt.getTextureUnits(),j.push(k),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,St,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),O=Ct.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,R.enabled===!0&&R.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(xe,Se),(st=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1)&&nn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=k.state.shadowsArray;if(en.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);st&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(O,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),st&&nn.render(e),xn(O,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(k=j[j.length-1],mt.setTextureUnits(k.state.textureUnits),tt===!0&&Tt.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ie!==null&&ie.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=yt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,at.z,s,t)}}else a.visible&&O.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),tt===!0&&Tt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&nn.render(n);let u=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),tt===!0&&Tt.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=bt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=pt.get(r),y=k.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=vy()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}l0.upload(P,nr(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l0.upload(P,nr(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=pt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=pt.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=pt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function or(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await an(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},by=t({Save:()=>Y}),xy=`t2.save.test`,Sy={sp:30,nodes:[`core`],weapon:`sword`,bestFloor:0,firstClear:!1,hasKey:!1,seenNews:[],kills:0,runs:0,pet:null,petLv:{},weapons:[],bestBase:0,bestEndless:0,roofClear:!1,petsMet:[],mem:{dodge:0,far:0,near:0,runs:0},settings:{bgm:.6,se:.8,shake:!0,quality:`auto`,keys:{},dmgNum:!0,blur:!0,bright:1,textSpeed:1,btnScale:1,btnAlpha:1,leftHand:!1,stickFixed:!1,vibrate:!0},dex:{},seenIntro:!1,wn:{},wm:{},wl:{},ach:{},cnt:{},skin:`base`,wskin:{},title:``,outfit:`base`},Y={d:structuredClone(Sy),load(){try{let e=localStorage.getItem(xy);if(e){let t=JSON.parse(e);this.d=Object.assign(structuredClone(Sy),t),this.d.settings=Object.assign(structuredClone(Sy.settings),t.settings||{}),t.runs>0&&t.seenIntro===void 0&&(this.d.seenIntro=!0)}}catch{}return this.d},write(){try{localStorage.setItem(xy,JSON.stringify(this.d))}catch{}},reset(){this.d=structuredClone(Sy),this.write()}},Cy=null,wy,Ty,Ey,e2;function t2(){if(Cy)return Cy;Cy=new(window.AudioContext||window.webkitAudioContext),(wy=Cy.createGain()).connect(Cy.destination),Ty=Cy.createGain(),Ey=Cy.createGain(),Ty.connect(wy),Ey.connect(wy),e2=Cy.createConvolver();let e=Cy.sampleRate*2.2,t=Cy.createBuffer(2,e,Cy.sampleRate);for(let n=0;n<2;n++){let r=t.getChannelData(n);for(let t=0;t<e;t++)r[t]=(Math.random()*2-1)*(1-t/e)**2.6}e2.buffer=t;let n=Cy.createGain();return n.gain.value=.22,e2.connect(n),n.connect(wy),n2(),Cy}function n2(){Cy&&(Ty.gain.value=Y.d.settings.se,Ey.gain.value=Y.d.settings.bgm*.55)}function r2(e){let t=Cy,n=t.createBuffer(1,t.sampleRate*e,t.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=t.createBufferSource();return i.buffer=n,i}function i2(e,t,n,r,i){e.gain.setValueAtTime(0,t),e.gain.linearRampToValueAtTime(r,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+i)}function a2(e,t,n,r,i,a=Ty,o=Cy.currentTime){let s=Cy.createOscillator(),c=Cy.createGain();return s.type=e,s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+r),i2(c,o,.005,i,r),s.connect(c),c.connect(a),s.start(o),s.stop(o+r+.05),c}function o2(e,t,n,r,i=`bandpass`,a=Cy.currentTime){let o=r2(e+.05),s=Cy.createBiquadFilter(),c=Cy.createGain();return s.type=i,s.frequency.setValueAtTime(t,a),s.Q.value=n,i2(c,a,.004,r,e),o.connect(s),s.connect(c),c.connect(Ty),o.start(a),o.stop(a+e+.05),s}var s2={swing:()=>{o2(.16,1800,1.2,.35).frequency.exponentialRampToValueAtTime(500,Cy.currentTime+.15)},charge:()=>{o2(.35,900,2,.4).frequency.exponentialRampToValueAtTime(3e3,Cy.currentTime+.3),a2(`sawtooth`,120,60,.3,.12)},hit:()=>{o2(.08,2500,.8,.45),a2(`square`,220,90,.09,.12)},crit:()=>{o2(.12,3200,.7,.5),a2(`triangle`,880,1320,.15,.2),a2(`square`,180,70,.14,.18)},kill:()=>{o2(.35,1200,.6,.35,`lowpass`),a2(`sine`,660,1320,.25,.15),a2(`triangle`,990,1980,.3,.08)},bossdown:()=>{o2(1.4,400,.5,.7,`lowpass`),a2(`sawtooth`,110,30,1.3,.3),a2(`sine`,523,1046,1,.2)},spawn:()=>{o2(.9,300,3,.25).frequency.exponentialRampToValueAtTime(1400,Cy.currentTime+.8),a2(`sine`,140,280,.8,.08)},wind:()=>a2(`triangle`,400,900,.25,.06),slam:()=>{o2(.5,180,.7,.7,`lowpass`),a2(`sine`,90,35,.45,.5)},shot:()=>{a2(`square`,1200,300,.12,.08),o2(.06,3e3,1,.15)},hurt:()=>{a2(`sawtooth`,300,80,.2,.25),o2(.15,800,1,.3)},dodge:()=>{o2(.2,600,1.5,.25).frequency.exponentialRampToValueAtTime(2600,Cy.currentTime+.18)},unlock:()=>{let e=Cy.currentTime;[523,659,784,1046].forEach((t,n)=>a2(`triangle`,t,t,.5,.14,Ty,e+n*.06)),o2(.6,5e3,.5,.12,`highpass`)},ui:()=>a2(`sine`,880,1100,.06,.08),ok:()=>{a2(`triangle`,660,660,.1,.1),a2(`triangle`,990,990,.14,.08,Ty,Cy.currentTime+.07)},skill:()=>{o2(.25,1200,1.4,.35).frequency.exponentialRampToValueAtTime(3600,Cy.currentTime+.22),a2(`triangle`,520,1040,.22,.12)},beam:()=>{a2(`sawtooth`,220,880,.3,.12),o2(.35,2400,.8,.3)},shoot:()=>{a2(`triangle`,1400,500,.12,.1),o2(.07,4e3,1,.12)},zap:()=>{o2(.1,5e3,3,.3),a2(`square`,1800,600,.08,.06)},ougi:()=>{let e=Cy.currentTime;o2(1.6,300,.6,.6,`lowpass`),a2(`sawtooth`,70,35,1.4,.3),[392,523,659,784,1046].forEach((t,n)=>a2(`triangle`,t,t*1.01,1.2,.12,Ty,e+.1+n*.05)),o2(1.2,6e3,.4,.2,`highpass`,e+.2)},cut:()=>{o2(.4,2800,.6,.5),a2(`triangle`,1320,2640,.3,.12)},fall:()=>{o2(.9,220,.5,.6,`lowpass`),a2(`sine`,120,40,.9,.35)},door:()=>{a2(`sine`,220,440,1.2,.15),a2(`sine`,330,660,1.2,.1),o2(1,1500,.5,.1,`highpass`)}},X={play(e){if(Cy)try{s2[e]?.()}catch{}},unlock(){t2(),Cy.resume(),n2(),l2.resume()},vol:n2},c2={title:{bpm:72,key:57,prog:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,5]],lead:`7.5.3.2.0...3.5.7.10.7...`,bass:`0...0...`,pad:`sine`,leadT:`triangle`,drum:``},lobby:{bpm:92,key:60,prog:[[0,4,7,11],[5,9,12,16],[2,5,9,12],[7,11,14,17]],lead:`4.7.11.9.7...4.2.4.7.....`,bass:`0.0.7.0.`,pad:`triangle`,leadT:`sine`,drum:`k...s...k.k.s...`},dungeon:{bpm:118,key:50,prog:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]],lead:`12.10.7.10.12.15.14.12.10.7....`,bass:`0.0.0.12.0.0.-2.10.`,pad:`sawtooth`,leadT:`square`,drum:`k.h.s.h.k.k.s.h.`},water:{bpm:84,key:57,prog:[[0,4,7,11],[-3,0,4,7],[-7,-3,0,4],[-5,-1,2,5]],lead:`16.14.11.9.11.14.16....19.16..`,bass:`0...7...0...5...`,pad:`sine`,leadT:`sine`,drum:`k.......h...h...`},desert:{bpm:104,key:52,prog:[[0,1,4,7],[0,1,5,8],[-2,1,5,7],[0,1,4,7]],lead:`12.13.16.13.12.10.8.7.8.10.12...`,bass:`0.0.0.1.0.0.-2.0.`,pad:`triangle`,leadT:`square`,drum:`k..hk.h.k..hs.h.`},library:{bpm:76,key:62,prog:[[0,3,7,10],[5,8,12,15],[-2,2,5,9],[3,7,10,14]],lead:`15.14.12.10.12...7.8.10.12.14...`,bass:`0...5...-2...3...`,pad:`triangle`,leadT:`triangle`,drum:`....h.......h...`},ice:{bpm:88,key:64,prog:[[0,4,7,14],[-3,0,4,11],[-5,-1,2,9],[-7,-3,0,7]],lead:`19.16.14.11.14...19.21.19.16....`,bass:`0.......-3......`,pad:`sine`,leadT:`triangle`,drum:`..h...h...h...h.`},toys:{bpm:132,key:65,prog:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],lead:`12.14.16.12.16.19.16.14.12.11.12...`,bass:`0.7.0.7.5.12.5.12.`,pad:`square`,leadT:`square`,drum:`k.h.s.h.k.h.s.hh`},storm:{bpm:140,key:50,prog:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]],lead:`12.15.17.15.19.17.15.12.10.12....`,bass:`0.0.0.0.-4.-4.-2.-2.`,pad:`sawtooth`,leadT:`sawtooth`,drum:`k.hskkhsk.hskhss`},magma:{bpm:126,key:45,prog:[[0,3,6],[1,4,8],[0,3,6],[-1,3,6]],lead:`12.13.15.12.18.15.13.12.11.12....`,bass:`0.0.12.0.1.1.13.1.`,pad:`sawtooth`,leadT:`square`,drum:`k.k.s.h.k.k.s.hs`},crumble:{bpm:96,key:48,prog:[[0,3,7],[-1,3,6],[-2,2,5],[-5,-2,2]],lead:`12...11...10...7.8.10.12...`,bass:`0...0...-1...-2...`,pad:`sawtooth`,leadT:`triangle`,drum:`k.......s.......`},dream:{bpm:70,key:67,prog:[[0,4,7,11],[2,5,9,12],[4,7,11,14],[-3,0,4,7]],lead:`19.16.12.16.19.21.19...16.14.12....`,bass:`0.......2.......`,pad:`sine`,leadT:`sine`,drum:``},space:{bpm:80,key:55,prog:[[0,7,14,16],[-3,4,11,12],[-5,2,9,11],[-7,0,7,14]],lead:`24.19.16.14.16...12.14.16.19....`,bass:`0...............`,pad:`sine`,leadT:`triangle`,drum:`....h.......h...`},clock:{bpm:120,key:57,prog:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]],lead:`12.12.15.12.14.14.17.14.12.10.12...`,bass:`0.7.0.7.-2.5.-2.5.`,pad:`triangle`,leadT:`square`,drum:`h.h.h.h.h.h.h.hk`},throne:{bpm:100,key:50,prog:[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,7]],lead:`15.14.12.15.19.17.15.14.12...`,bass:`0...0...-4...-2...`,pad:`sawtooth`,leadT:`triangle`,drum:`k.......k...s...`},rest:{bpm:66,key:62,prog:[[0,4,7,11],[5,9,12,16],[-3,0,4,7],[2,5,9,12]],lead:`16...14.12...11.12.14...`,bass:`0.......5.......`,pad:`sine`,leadT:`sine`,drum:``},summit:{bpm:112,key:60,prog:[[0,4,7,11],[-3,0,4,7],[5,9,12,16],[7,11,14,17]],lead:`12.16.19.21.19.16.14.12.14.16.12...`,bass:`0.0.7.0.-3.-3.4.-3.`,pad:`triangle`,leadT:`triangle`,drum:`k...h...k.h.h...`},final:{bpm:156,key:50,prog:[[0,3,7],[1,5,8],[-2,2,5],[-4,0,3]],lead:`12.15.19.17.15.17.19.22.20.19.17.15.13.12...`,bass:`0.0.12.0.1.1.13.1.-2.-2.10.-2.-4.-4.8.-4.`,pad:`sawtooth`,leadT:`sawtooth`,drum:`k.hsk.hskkhsk.ss`},boss:{bpm:148,key:52,prog:[[0,3,7],[1,5,8],[0,3,7],[-2,1,5]],lead:`12.12.15.12.18.17.15.13.12...`,bass:`0.0.12.0.0.0.13.1.`,pad:`sawtooth`,leadT:`sawtooth`,drum:`k.hsk.hsk.hsk.ss`}},l2={cur:``,timer:0,step:0,nodes:[],play(e){this.cur!==e&&(this.cur=e,this.step=0,clearInterval(this.timer),this.timer=0,Cy&&this.start())},resume(){this.cur&&Cy&&!this.timer&&this.start()},start(){let e=c2[this.cur];if(!e||!Cy)return;let t=60/e.bpm/2,n=Cy.currentTime+.1;this.timer=setInterval(()=>{if(Cy)for(;n<Cy.currentTime+.25;)this.tick(e,n,t),n+=t,this.step++},60)},tick(e,t,n){let r=Cy,i=Math.floor(this.step/16)%e.prog.length,a=this.step%16,o=e.prog[i],s=t=>440*2**((e.key+t-69)/12);if(a===0)for(let i of o){let a=r.createOscillator(),o=r.createGain(),c=r.createBiquadFilter();a.type=e.pad,a.frequency.value=s(i),c.type=`lowpass`,c.frequency.value=900,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(.035,t+.4),o.gain.linearRampToValueAtTime(0,t+n*16),a.connect(c),c.connect(o),o.connect(Ey),o.connect(e2),a.start(t),a.stop(t+n*16+.1)}let c=e.lead.split(`.`),l=c[this.step%c.length];if(l!==``&&l!==void 0&&(this.step>>4)%2==1){let i=+l,a=r.createOscillator(),o=r.createGain();a.type=e.leadT,a.frequency.value=s(i+12),i2(o,t,.01,.05,n*1.8),a.connect(o),o.connect(Ey),o.connect(e2),a.start(t),a.stop(t+n*2)}let u=e.bass.split(`.`),d=u[a%u.length];if(d!==``&&d!==void 0){let e=r.createOscillator(),i=r.createGain();e.type=`triangle`,e.frequency.value=s(+d+o[0]-24),i2(i,t,.01,.12,n*1.6),e.connect(i),i.connect(Ey),e.start(t),e.stop(t+n*2)}let f=e.drum[a];if(f===`k`){let e=r.createOscillator(),n=r.createGain();e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(40,t+.12),i2(n,t,.002,.35,.14),e.connect(n),n.connect(Ey),e.start(t),e.stop(t+.2)}else if(f===`s`||f===`h`){let e=r2(.2),n=r.createBiquadFilter(),i=r.createGain();n.type=f===`s`?`bandpass`:`highpass`,n.frequency.value=f===`s`?1800:7e3,i2(i,t,.002,f===`s`?.16:.05,f===`s`?.12:.04),e.connect(n),n.connect(i),i.connect(Ey),e.start(t),e.stop(t+.2)}}},u2=`varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,d2=`float h21(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*vn(p);p*=2.03;a*=.5;}return v;}`,f2=class{e;kind;active=!1;invuln=!1;t=0;cd=0;acts=[];objs=[];overlay=null;sx=0;sz=0;done=0;vulnT=0;constructor(e,t){this.e=e,this.kind=t}get W(){return this.e.W}add(e){return this.acts.push(e),e}wait(e){return new Promise(t=>this.add({t:0,life:e,up:e=>{if(e.t>=e.life)return t(),!1}}))}rm(e){e.parent?.remove(e),e.geometry?.dispose?.()}hurtHero(e,t,n,r){this.W.hero.hurt(e*this.e.atkMul,t,n,r)}dmg(e){return(this.e.d.atk||14)*e}tele(e,t,n,r,i=9099519){let a=new U(new uf(n*.92,n,40),new H({color:i,transparent:!0,opacity:.8,depthWrite:!1})),o=new U(new wl(n,40),new H({color:i,transparent:!0,opacity:.15,depthWrite:!1,blending:2}));for(let n of[a,o])n.rotation.x=-Math.PI/2,n.position.set(e,.07,t),this.W.R.scene.add(n);this.add({t:0,life:r,kill:()=>{this.rm(a),this.rm(o)},up:e=>{let t=e.t/r;if(o.scale.setScalar(t),a.material.opacity=.5+.5*Math.sin(e.t*20),e.t>=r)return this.rm(a),this.rm(o),!1}})}geyser(e,t,n,r){let i=this.W,a=new U(new G(n*.7,n,1,20,6,!0),new wf({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:{value:0}},vertexShader:u2,fragmentShader:`uniform float uT;varying vec2 vUv;${d2}void main(){float n=fb(vec2(vUv.x*8.0,vUv.y*3.0-uT*6.0));vec3 c=mix(vec3(0.45,0.75,0.95),vec3(1.0),smoothstep(0.45,0.75,n));gl_FragColor=vec4(c,(0.55+n*0.4)*smoothstep(1.0,0.7,vUv.y));}`}));a.position.set(e,0,t),i.R.scene.add(a),i.fx.shock(e,t,n*1.3,0xbfe8ff),i.R.shake=Math.max(i.R.shake,.35),X.play(`slam`),Math.hypot(i.hero.x-e,i.hero.z-t)<n+.3&&this.hurtHero(r,e,t,`slow`);for(let n=0;n<26;n++){let n=Math.random()*6.28,r=Math.random()*3;i.fx.p.emit({x:e,y:1+Math.random()*3,z:t,vx:Math.cos(n)*r,vy:6+Math.random()*6,vz:Math.sin(n)*r,c:new V(Math.random()<.5?0xffffff:0x9ad8ff),s:.35,life:1,g:16})}this.add({t:0,life:.9,kill:()=>this.rm(a),up:e=>{let t=e.t/e.life,n=t<.25?t/.25*6:6*(1-(t-.25)/.75);if(a.scale.set(1,Math.max(.01,n),1),a.position.y=n/2,a.material.uniforms.uT.value=e.t,e.t>=e.life)return this.rm(a),!1}})}waterOverlay(e){let t=this.W,n=t.room;if(e&&!this.overlay){let e=new U(new K(n.x1-n.x0+2,n.z1-n.z0+2),new wf({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uA:{value:0},uS:{value:new z}},vertexShader:u2,fragmentShader:`uniform float uT,uA;uniform vec2 uS;varying vec3 vW;${d2}void main(){vec2 p=vW.xz;float n=fb(p*0.35+vec2(uT*0.15,uT*0.1));float c2=fb(p*1.1-vec2(uT*0.35,-uT*0.25));float caus=pow(1.0-abs(c2-0.5)*2.0,7.0);float d=length(p-uS);float ring=sin(d*3.2-uT*7.0)*0.5+0.5;ring*=smoothstep(7.0,0.5,d);vec3 col=mix(vec3(0.02,0.1,0.22),vec3(0.08,0.28,0.45),n)+vec3(0.4,0.7,0.9)*caus*0.35+vec3(0.6,0.85,1.0)*ring*0.18;float sh=smoothstep(1.8,0.6,length((p-uS)*vec2(1.0,1.6)));col=mix(col,vec3(0.02,0.06,0.14),sh*0.7);gl_FragColor=vec4(col,uA*(0.7+caus*0.1));}`}));e.rotation.x=-Math.PI/2,e.position.set((n.x0+n.x1)/2,.05,(n.z0+n.z1)/2),e.renderOrder=3,t.R.scene.add(e),this.overlay=e}let r=this.overlay;if(!r)return;let i=r.material.uniforms,a=i.uA.value;this.add({t:0,life:.8,up:t=>{if(i.uA.value=e?Math.min(1,t.t/.8):a*(1-t.t/.8),t.t>=t.life)return e||(this.rm(r),this.overlay=null),!1}})}start(){this.active||(this.active=!0,this.t=0,this.acts=[],this.kind===`water`?this.water():this.magma())}update(e){this.t+=e;for(let t=this.acts.length-1;t>=0;t--){let n=this.acts[t];n.t+=e,n.up(n,e)===!1&&this.acts.splice(t,1)}if(this.overlay){let t=this.overlay.material.uniforms;t.uT.value+=e,t.uS.value.set(this.sx,this.sz)}}stop(){for(let e of this.acts)e.kill?.();this.acts=[];for(let e of this.objs)this.rm(e);this.objs=[],this.overlay&&=(this.rm(this.overlay),null),this.active=!1,this.invuln=!1}async water(){let e=this.e,t=this.W,n=t.room,r=t.hero;t.ui.toast(`${e.d.name}が水底へ潜った！`),X.play(`wind`),e.state=`act`,this.invuln=!0,e.vx=e.vz=0,this.sx=e.x,this.sz=e.z,this.waterOverlay(!0),await new Promise(n=>this.add({t:0,life:1.1,up:r=>{let i=r.t/r.life;if(e.a.place(e.x+Math.sin(r.t*40)*.05*(1-i),-i*3.4,e.z,e.fx<0),e.a.mat.uniforms.uFlash.value=.3,e.a.mat.uniforms.uFlashCol.value.set(9099519),Math.random()<.9&&t.fx.p.emit({x:e.x+(Math.random()-.5)*2,y:.2,z:e.z+(Math.random()-.5)*1.4,vy:3+Math.random()*3,vx:(Math.random()-.5)*3,c:new V(0xd8f4ff),s:.35,life:.7,g:12}),r.t%.25<.02&&t.fx.shock(e.x,e.z,1.5+i*2,0xbfe8ff),r.t>=r.life)return n(),!1}})),e.a.mesh.visible=!1,e.hbBg.visible=!1;let i=new U(new Tl(.5,1.4,4),new q({color:1718874,roughness:.4,metalness:.2}));i.scale.set(.35,1,1),t.R.scene.add(i),this.objs.push(i);let a=e=>{let a=r.x-this.sx,o=r.z-this.sz,s=Math.hypot(a,o)||1;return this.sx+=a/s*e,this.sz+=o/s*e,this.sx=Math.max(n.x0+1,Math.min(n.x1-1,this.sx)),this.sz=Math.max(n.z0+1,Math.min(n.z1-1,this.sz)),i.position.set(this.sx,.55,this.sz),i.rotation.y=-Math.atan2(o,a),Math.random()<.8&&t.fx.p.emit({x:this.sx-a/s*.6,y:.2,z:this.sz-o/s*.6,vy:1.2,vx:(Math.random()-.5)*2,c:new V(0xe8f8ff),s:.3,life:.5,g:6}),s},o=0;await new Promise(e=>this.add({t:0,life:4.2,up:(t,n)=>{let r=a(n*6.2);if(t.t-o>1.3&&r<3){o=t.t;let e=this.sx,n=this.sz;this.tele(e,n,1.8,.6),setTimeout(()=>this.active&&this.geyser(e,n,1.8,this.dmg(1.2)),600)}if(t.t>=t.life)return e(),!1}}));for(let e of[1,-1]){let i=n.x0+3+Math.random()*(n.x1-n.x0-6),o=e>0?n.z0+.5:n.z1-.5,s=e>0?n.z1:n.z0,c=new U(new K(n.x1-n.x0,.8),new H({color:0xffffff,transparent:!0,opacity:.7,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set((n.x0+n.x1)/2,.08,o),t.R.scene.add(c);let l=new U(new K(3,1.2),new H({color:0x9affc8,transparent:!0,opacity:.9,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(i,.09,o),t.R.scene.add(l),t.ui.toast(`大波が来る！ 隙間を探せ`),await new Promise(e=>this.add({t:0,life:1.1,kill:()=>{this.rm(c),this.rm(l)},up:(t,n)=>{if(a(n*2),c.material.opacity=.3+.5*Math.abs(Math.sin(t.t*10)),t.t>=t.life)return this.rm(c),this.rm(l),e(),!1}}));let u=new _i,d=new wf({transparent:!0,depthWrite:!0,side:2,uniforms:{uT:{value:0}},vertexShader:u2,fragmentShader:`uniform float uT;varying vec2 vUv;${d2}void main(){float n=fb(vec2(vUv.x*6.0-uT*2.0,vUv.y*4.0-uT*3.0));vec3 c=mix(vec3(0.06,0.25,0.5),vec3(0.85,0.95,1.0),smoothstep(0.7,1.05,vUv.y+n*0.35));gl_FragColor=vec4(c,0.9*smoothstep(0.0,0.1,vUv.y));}`});for(let[t,r]of[[n.x0-1,i-1.5],[i+1.5,n.x1+1]]){if(r-t<.2)continue;let n=new U(new W(r-t,3.4,2.4,24,8,4),d);n.position.set((t+r)/2,1.7,0),u.add(n);let i=n.geometry.attributes.position;for(let t=0;t<i.count;t++){let n=i.getY(t)+1.7,r=i.getZ(t),a=i.getX(t),o=n/3.4;i.setZ(t,r*(1-o*.7)+o*o*1.6*e+Math.sin(a*1.3)*.15),i.setY(t,i.getY(t)+Math.sin(a*.9+r)*.2*o)}n.geometry.computeVertexNormals();let a=new U(new G(.5,.5,r-t,10),new q({color:0xf4fbff,roughness:.4,emissive:3364198}));a.rotation.z=Math.PI/2,a.position.set((t+r)/2,3.3,1.6*e),u.add(a)}u.position.set(0,0,o),t.R.scene.add(u),X.play(`wind`);let f=!1;await new Promise(o=>this.add({t:0,life:99,kill:()=>this.rm(u),up:(c,l)=>{d.uniforms.uT.value=c.t,u.position.z+=e*l*8.5,a(l*3);for(let r=0;r<4;r++){let r=n.x0+Math.random()*(n.x1-n.x0);Math.abs(r-i)>1.5&&t.fx.p.emit({x:r,y:2.8+Math.random(),z:u.position.z,vy:2,vz:e*4,c:new V(0xffffff),s:.35,life:.5,g:8})}if(!f&&Math.abs(r.z-u.position.z)<.7&&Math.abs(r.x-i)>1.4&&(f=!0,this.hurtHero(this.dmg(1.4),r.x,u.position.z-e,`slow`),r.vz+=e*10),e>0&&u.position.z>s+1||e<0&&u.position.z<s-1)return this.rm(u),o(),!1}}))}let s=[];for(let e=n.x0+2;e<n.x1-1;e+=3.4)for(let t=n.z0+2;t<n.z1-1;t+=3.4)s.push([e,t]);for(let e=0;e<2;e++){let t=s.filter((t,n)=>(n+Math.floor(n/6))%2===e);t.forEach(([e,t])=>this.tele(e,t,1.5,.9)),await new Promise(e=>this.add({t:0,life:.9,up:(t,n)=>{if(a(n*2),t.t>=t.life)return e(),!1}})),t.forEach(([e,t],n)=>setTimeout(()=>this.active&&this.geyser(e,t,1.5,this.dmg(1)),n*18)),await this.wait(.5)}let c=r.x,l=r.z;this.sx=c,this.sz=l,i.visible=!1,this.tele(c,l,3.2,1,0xffffff),t.ui.toast(`水面が盛り上がる…！`),await this.wait(1),e.x=c,e.z=l,e.a.mesh.visible=!0,this.geyser(c,l,3.2,this.dmg(1.8)),t.fx.flash(.3),await new Promise(t=>this.add({t:0,life:.8,up:n=>{let r=n.t/n.life;if(e.a.place(e.x,Math.sin(r*Math.PI)*3.4-(1-Math.min(1,r*3))*2,e.z,e.fx<0),n.t>=n.life)return t(),!1}})),t.fx.shock(e.x,e.z,4,0xbfe8ff),t.R.shake=.6,this.waterOverlay(!1),this.rm(i),this.invuln=!1,e.hbBg.visible=!1,this.vulnT=3,t.ui.toast(`${e.d.name}は息を整えている！ 今だ！`),e.state=`chase`,e.t=0,e.gcd=3,e.a.mat.uniforms.uFlash.value=0,this.active=!1,this.cd=16,this.done++}async magma(){let e=this.e,t=this.W,n=t.room,r=t.hero;t.ui.toast(`${e.d.name}が大地を割った！ 岩場へ！`),X.play(`slam`),e.state=`act`,e.vx=e.vz=0,this.invuln=!0,t.R.shake=.8;let i=n.x1-n.x0,a=n.z1-n.z0,o=[],s=()=>{let e=[];for(let t=0;t<4;t++)e.push([n.x0+3+Math.random()*(i-6),n.z0+3+Math.random()*(a-6)]);return e},c={uT:{value:0},uA:{value:0},uI:{value:[new B,new B,new B,new B]}},l=new U(new K(i+2,a+2),new wf({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:u2,fragmentShader:`uniform float uT,uA;uniform vec3 uI[4];varying vec3 vW;${d2}void main(){vec2 p=vW.xz;float safe=0.0;for(int i=0;i<4;i++){safe=max(safe,smoothstep(uI[i].z,uI[i].z-0.3,length(p-uI[i].xy)));}float n=fb(p*0.6+vec2(uT*0.2,-uT*0.15));float c=fb(p*2.0-uT*0.3);vec3 col=mix(vec3(0.35,0.03,0.0),vec3(0.95,0.55,0.12),smoothstep(0.5,0.9,n+c*0.3));col*=0.9;float crust=smoothstep(0.55,0.7,fb(p*1.4+uT*0.05));col=mix(col,vec3(0.12,0.05,0.04),crust*0.6);float rim=smoothstep(0.0,0.35,safe)*smoothstep(1.0,0.6,safe);col=mix(col,vec3(0.25,0.2,0.18),safe);col+=vec3(1.0,0.5,0.1)*rim*0.8;gl_FragColor=vec4(col,uA*(1.0-safe*0.75));}`}));l.rotation.x=-Math.PI/2,l.position.set((n.x0+n.x1)/2,.06,(n.z0+n.z1)/2),l.renderOrder=3,t.R.scene.add(l),this.objs.push(l);let u=[],d=e=>{let n=u;u=[],n.forEach(e=>this.add({t:0,life:.9,kill:()=>this.rm(e),up:t=>{if(e.position.y=.25-t.t*1.2,t.t>=t.life)return this.rm(e),!1}})),e.forEach(([e,n])=>{let r=new U(new G(2.1,2.4,.5,9,1),new q({color:4864562,roughness:.95,flatShading:!0}));r.position.set(e,-.6,n),t.R.scene.add(r),this.objs.push(r),u.push(r),this.add({t:0,life:.7,up:e=>{if(r.position.y=-.6+Math.min(1,e.t/.7)*.55,e.t>=e.life)return!1}})}),o=e,e.forEach((e,t)=>c.uI.value[t].set(e[0],e[1],2.3)),e.forEach(([e,t])=>this.tele(e,t,2.3,.8,0xffe0a0))};d(s()),await this.wait(1.2);let f=0,p=0;for(let e=0;e<2;e++)await new Promise(e=>this.add({t:0,life:3.4,up:(s,l)=>{if(c.uT.value+=l,c.uA.value=Math.min(1,c.uA.value+l*2),f-=l,p-=l,!o.some(([e,t])=>Math.hypot(r.x-e,r.z-t)<2.2)&&f<=0&&r.state!==`dodge`&&(f=.4,this.hurtHero(this.dmg(.45),r.x,r.z,`burn`)),Math.random()<.3){let e=n.x0+Math.random()*i,r=n.z0+Math.random()*a;o.some(([t,n])=>Math.hypot(e-t,r-n)<2.3)||t.fx.p.emit({x:e,y:.2,z:r,vy:2+Math.random()*3,c:new V(0xffb040),s:.35,life:.6,g:6})}if(p<=0){p=.9;let e=r.x,n=r.z;this.tele(e,n,1.3,.7,0xff8a3a),setTimeout(()=>{this.active&&(t.fx.shock(e,n,1.6,0xff6a2a),t.fx.sparks(e,.5,n,0xffa040,18,7),X.play(`slam`),Math.hypot(r.x-e,r.z-n)<1.5&&this.hurtHero(this.dmg(1),e,n,`burn`))},700)}if(s.t>=s.life)return e(),!1}})),e===0&&(t.ui.toast(`岩場が沈む！ 次の岩場へ！`),d(s()),await this.wait(.9));await new Promise(e=>this.add({t:0,life:.8,up:t=>{if(c.uA.value=1-t.t/.8,t.t>=t.life)return this.rm(l),e(),!1}})),this.invuln=!1,this.vulnT=2.5,e.state=`chase`,e.t=0,e.gcd=2.6,t.ui.toast(`${e.d.name}が力を使い果たした！ 今だ！`),this.active=!1,this.cd=18,this.done++}},p2=t({WT:()=>m2}),m2={data:{},async load(e){try{this.data=await(await fetch(e+`data/wtree.json`)).json()}catch{this.data={}}},tree(e){return this.data[e]},node(e,t){return this.data[e]?.nodes.find(e=>e.id===t)},owned(e){let t=Y.d.wn||={};if(!t[e]){t[e]=[`root`];let n=this.data[e];if(n)for(let r of n.nodes)r.free&&t[e].push(r.id)}return t[e]},has(e,t){return this.owned(e).includes(t)},pts(e){let t=Y.d.wm||={};return t[e]===void 0&&(t[e]=4),t[e]},addPts(e,t){this.pts(e),Y.d.wm[e]+=t},avail(e,t){let n=this.owned(e);return!n.includes(t.id)&&t.req.every(e=>n.includes(e))&&!(t.ex||[]).some(e=>n.includes(e))},unlock(e,t){let n=this.node(e,t);if(!n||!this.avail(e,n)||this.pts(e)<n.cost)return!1;Y.d.wm[e]-=n.cost,this.owned(e).push(t);let r=this.load_(e);if(n.k===`skill`){let e=r.sk.indexOf(null);e>=0?r.sk[e]=t:r.sk.length<4&&r.sk.push(t)}return n.k===`ougi`&&!r.ou&&(r.ou=t),Y.write(),!0},load_(e){let t=Y.d.wl||={};if(!t[e]){let n=this.owned(e).filter(t=>this.node(e,t)?.k===`skill`).slice(0,4);for(;n.length<4;)n.push(null);t[e]={sk:n,ou:null}}return t[e]},equip(e,t,n){let r=this.load_(e),i=r.sk.indexOf(n);n&&i>=0&&(r.sk[i]=r.sk[t]),r.sk[t]=n,Y.write()},skill(e,t){let n=this.node(e,t);if(!n||!n.t)return null;let r={...n.t},i=n.cd||6;for(let n of this.data[e].nodes)if(n.k===`up`&&n.tgt===t&&this.has(e,n.id)){let{dmgMul:e,cdMul:t,...a}=n.up||{};Object.assign(r,a),e&&(r.dmg=(r.dmg??1)*e),t&&(i*=t)}return{n,t:r,cd:Math.round(i*10)/10}},passives(e){return this.data[e]?this.data[e].nodes.filter(t=>(t.k===`pass`||t.k===`key`&&t.t)&&this.has(e,t.id)):[]},stats(e){let t={atk:1,aspd:1,crit:0,critd:0,hp:0,def:0,spd:1,dodge:1,cdr:1,reach:1,ddist:1,iframe:1,atkMove:0,dodge2:0,chgspd:1,gauge:1};if(!this.data[e])return t;for(let n of this.data[e].nodes){if(!n.stat||!this.has(e,n.id))continue;let r=n.stat,i=r.add||{},a=r.mul||{};t.atk*=a.atk||1,t.aspd*=a.atkSpd||1,t.crit+=i.crit||0,t.critd+=i.critMul||0,t.hp+=i.maxHp||0,t.def+=(i.def||0)*.03,t.spd*=a.moveSpd||1,t.dodge*=a.dodgeRech||1,t.cdr*=a.cdr||1,t.reach*=r.reachMul||1,t.ddist*=a.dodgeDist||1,t.iframe*=a.iframe||1,t.atkMove+=i.atkMove||0,t.dodge2+=i.dodge2||0,t.chgspd*=a.chgspd||1,t.gauge*=a.gauge||1}return t}},h2=[{id:`base`,name:`いつもの旅装`,desc:`塔に迷いこんだときの服。`,hue:[0,1,1,0]},{id:`sky`,name:`空色の旅装`,desc:`晴れた日の空の色。`,hue:[.1,1,1.05,3]},{id:`rose`,name:`紅の装い`,desc:`情熱の赤。`,hue:[.47,1.1,1,3]},{id:`forest`,name:`森の狩人`,desc:`木漏れ日の緑。`,hue:[-.2,.9,.95,3]},{id:`night`,name:`夜の帳`,desc:`星を縫いこんだ深い藍。`,hue:[.68,.6,.72,4]},{id:`silver`,name:`白銀の騎士`,desc:`光を返す白い装束。`,hue:[.6,.12,1.25,4]},{id:`gold`,name:`黄金の勇者`,desc:`頂を目指す者の色。`,hue:[.12,.85,1.1,4]},{id:`shadow`,name:`影法師`,desc:`自分の影をまとう。`,hue:[.75,.25,.5,4]},{id:`sakura`,name:`桜の舞`,desc:`春の花びらの色。`,hue:[.93,.55,1.15,4]},{id:`ember`,name:`熾火`,desc:`燃え残る炎の色。`,hue:[.04,1,.95,4]},{id:`deep`,name:`深海`,desc:`水没神殿の底の青。`,hue:[.55,.9,.75,4]},{id:`exhero`,name:`元英雄の写し`,desc:`頂で眠っていた人と同じ色。`,hue:[.7,.55,.85,4]}],g2=[{id:`base`,name:`旅人`,desc:`塔に迷いこんだときの旅装。結んだ髪と赤いケープ。`},{id:`knight`,name:`白銀の騎士`,desc:`胸当てと鎖帷子、青い外套。短く整えた髪に額当て。`},{id:`mage`,name:`星詠みの魔導士`,desc:`金の縁取りの長衣と、とんがり帽子。長い銀の髪。`},{id:`kimono`,name:`流浪の剣客`,desc:`白い着物に紺の羽織と袴。高く結った黒髪と鉢巻。`},{id:`coat`,name:`風来の冒険家`,desc:`裾の長い革のコートと赤いマフラー。くせっ毛にゴーグル。`},{id:`noble`,name:`夜会の貴公子`,desc:`燕尾の礼服に金の肩章。後ろへ撫でつけた金髪。`}],_2=[{id:`def`,name:`武器そのまま`,col:null},{id:`fire`,name:`炎の軌跡`,col:0xff6a3a},{id:`ice`,name:`氷の軌跡`,col:9103615},{id:`thunder`,name:`雷の軌跡`,col:0xfff06a},{id:`sakura`,name:`桜の軌跡`,col:0xffa8c8},{id:`dark`,name:`闇の軌跡`,col:0x9a6aff},{id:`gold`,name:`黄金の軌跡`,col:0xffd84a},{id:`star`,name:`星の軌跡`,col:0xe8f0ff},{id:`jade`,name:`翠の軌跡`,col:5963696}],v2=e=>Y.d.cnt?.[e]||0,y2=()=>Object.keys(Y.d.dex||{}).length,b2=()=>Object.values(Y.d.wn||{}).reduce((e,t)=>e+t.length,0),x2=()=>Object.entries(Y.d.wn||{}).reduce((e,[t,n])=>e+n.filter(e=>e.endsWith(`_O`)).length,0),S2=(e,t,n,r,i,a)=>({id:e,name:t,desc:n,prog:r,goal:i,rw:a}),C2=[S2(`first`,`はじめの一歩`,`塔に挑む`,()=>Y.d.runs,1,{title:`迷いこんだ者`,sp:10}),S2(`f10`,`十の階段`,`第10層に着く`,()=>Y.d.bestFloor,10,{skin:`sky`,title:`階段を数える者`}),S2(`f25`,`水の底から`,`第25層に着く`,()=>Y.d.bestFloor,25,{skin:`deep`,sp:30}),S2(`f50`,`塔の半ば`,`第50層に着く`,()=>Y.d.bestFloor,50,{outfit:`knight`,skin:`rose`,title:`中腹の旅人`}),S2(`f75`,`星の海`,`第75層に着く`,()=>Y.d.bestFloor,75,{wcol:`star`,sp:60}),S2(`f100`,`王の間`,`第100層の主を倒す`,()=>Y.d.bestFloor,100,{skin:`gold`,title:`玉座を越えた者`}),S2(`roof`,`頂の静けさ`,`屋上で眠る人と手合わせする`,()=>+!!Y.d.roofClear,1,{skin:`exhero`,title:`英雄を継ぐ者`}),S2(`b50`,`地下の影`,`地下の塔で第50層に着く`,()=>Y.d.bestBase,50,{skin:`shadow`,title:`影を歩む者`}),S2(`b100`,`地の底`,`地下の塔の第100層を越える`,()=>Y.d.bestBase,100,{wcol:`dark`,title:`深淵を見た者`}),S2(`e30`,`果てなき道`,`エンドレスで第30層に着く`,()=>Y.d.bestEndless,30,{skin:`silver`,title:`果てを知らぬ者`}),S2(`k100`,`百の敵`,`敵を100体倒す`,()=>Y.d.kills,100,{wcol:`fire`,sp:20}),S2(`k1000`,`千の敵`,`敵を1000体倒す`,()=>Y.d.kills,1e3,{outfit:`kimono`,skin:`ember`,title:`千人斬り`}),S2(`k5000`,`万に迫る`,`敵を5000体倒す`,()=>Y.d.kills,5e3,{wcol:`gold`,title:`伝説の剣客`}),S2(`boss10`,`主を討つ者`,`層の主を10体倒す`,()=>v2(`boss`),10,{wcol:`thunder`,sp:40}),S2(`boss50`,`主殺し`,`層の主を50体倒す`,()=>v2(`boss`),50,{title:`主殺し`,sp:120}),S2(`ougi1`,`奥義、解き放つ`,`奥義を1回使う`,()=>v2(`ougi`),1,{title:`奥義を知る者`,sp:20}),S2(`ougi50`,`極みの道`,`奥義を50回使う`,()=>v2(`ougi`),50,{wcol:`jade`,title:`極みの使い手`}),S2(`skill100`,`技の冴え`,`技を100回使う`,()=>v2(`skill`),100,{wcol:`ice`,sp:30}),S2(`skill1000`,`技の鬼`,`技を1000回使う`,()=>v2(`skill`),1e3,{title:`技の鬼`}),S2(`dodge500`,`見切り上手`,`回避を500回する`,()=>v2(`dodge`),500,{outfit:`coat`,skin:`forest`,title:`風のような`}),S2(`dmg1m`,`百万の一撃`,`与えたダメージの合計が100万`,()=>v2(`dmg`),1e6,{title:`破壊の化身`,sp:100}),S2(`learn30`,`学びの徒`,`技の書の項目を30個習得する`,b2,30,{sp:40}),S2(`learn150`,`技の書を読み解く者`,`技の書の項目を150個習得する`,b2,150,{title:`技の書の主`}),S2(`ougiAll3`,`三つの奥義`,`奥義を3つ習得する`,x2,3,{outfit:`mage`,skin:`night`,sp:50}),S2(`dex50`,`図鑑づくり`,`図鑑に50体の敵を載せる`,y2,50,{sp:40}),S2(`dex200`,`博物学者`,`図鑑に200体の敵を載せる`,y2,200,{outfit:`noble`,skin:`sakura`,title:`博物学者`}),S2(`dex500`,`塔のすべて`,`図鑑を500体まで埋める`,y2,500,{wcol:`sakura`,title:`塔の語り部`}),S2(`pets6`,`お供の友`,`お供に6種出会う`,()=>(Y.d.petsMet||[]).length,6,{sp:30}),S2(`pets12`,`みんな友だち`,`お供12種すべてに出会う`,()=>(Y.d.petsMet||[]).length,12,{title:`お供に好かれる者`}),S2(`weap8`,`武器収集家`,`武器を8種そろえる`,()=>8+(Y.d.weapons||[]).filter(e=>e!==`hero`).length,16,{sp:60}),S2(`weapAll`,`武器庫の主`,`すべての武器を手に入れる`,()=>(Y.d.weapons||[]).length,13,{title:`武器庫の主`}),S2(`runs20`,`七転び八起き`,`20回挑む`,()=>Y.d.runs,20,{sp:50}),...[`sword`,`dagger`,`spear`,`bow`,`gadget`,`hammer`,`staff`,`brush`].map(e=>S2(`mw_`+e,{sword:`剣`,dagger:`双短剣`,spear:`槍`,bow:`弓`,gadget:`機巧`,hammer:`大鎚`,staff:`杖`,brush:`筆`}[e]+`の達人`,`その武器で敵を300体倒す`,()=>v2(`kill_`+e),300,{title:{sword:`剣聖`,dagger:`影の刃`,spear:`槍の名手`,bow:`百発百中`,gadget:`機巧師`,hammer:`大地を砕く者`,staff:`大魔導`,brush:`絵師の極み`}[e],sp:40}))],w2={pending:[],check(e){let t=Y.d.ach||={};for(let n of C2)t[n.id]||n.prog()>=n.goal&&(t[n.id]=Date.now(),n.rw.sp&&(Y.d.sp+=n.rw.sp),e?.(n));Y.write()},has(e){return!!Y.d.ach?.[e]},skinOpen(e){return e===`base`||C2.some(t=>t.rw.skin===e&&this.has(t.id))},outfitOpen(e){return e===`base`||C2.some(t=>t.rw.outfit===e&&this.has(t.id))},wcolOpen(e){return e===`def`||C2.some(t=>t.rw.wcol===e&&this.has(t.id))},titles(){return C2.filter(e=>e.rw.title&&this.has(e.id)).map(e=>e.rw.title)},skin(){return h2.find(e=>e.id===Y.d.skin)||h2[0]},wcol(e,t){let n=Y.d.wskin?.[e],r=_2.find(e=>e.id===n);return r&&r.col!==null?r.col:t}},T2=t({Assets:()=>e4}),E2=`/Tower-of-Time-Killing2/`,e4={meta:{},sheets:{},tex:{},news:[],async loadImage(e){let t=new Image;return t.decoding=`async`,t.src=e,await t.decode(),t},emeta:{},roster:null,_fl:{},_sh:{},field(e){return this.tex[e+`_fl_col`]?Promise.resolve():this._fl[e]?this._fl[e]:this._fl[e]=Promise.all([`fl_col`,`fl_nor`,`wl_col`,`wl_nor`].map(async t=>{let n=new cr(await this.loadImage(E2+`field/`+e+`_`+t+`.webp`));n.colorSpace=t.endsWith(`nor`)?``:gt,n.anisotropy=4,n.needsUpdate=!0,this.tex[e+`_`+t]=n})).then(()=>{})},sheet(e){if(!e||e.startsWith(`@`)||this.sheets[e])return Promise.resolve();if(this._sh[e])return this._sh[e];let t=this.emeta[e];return t?this._sh[e]=this.loadImage(E2+`sprites/e/`+e+`.webp`).then(n=>{let r=new cr(n);r.magFilter=o,r.minFilter=o,r.generateMipmaps=!1,r.colorSpace=gt,r.needsUpdate=!0,this.sheets[e]=Object.assign({key:e,tex:r,img:n},t)}):Promise.resolve()},async atlas(e,t){let n=await(await fetch(E2+`sprites/`+e+`.atlas.json`)).json(),r=await Promise.all(n.pages.map(async(t,n)=>{let r=new cr(await this.loadImage(E2+`sprites/`+e+`_`+n+`.webp`));return r.magFilter=o,r.minFilter=o,r.generateMipmaps=!1,r.colorSpace=gt,r.needsUpdate=!0,r})),i={key:t,tex:r[0],img:null,cw:1,ch:1,ground:0,cols:1,rows:1,d:n.d,rects:n.rects,pages:r,pw:n.pages,layout:n.layout};if(this.sheets[t]&&this.sheets[t].rects){let e=this.sheets[t],i=e.rects.length,a=e.pages.length;e.rects.push(...n.rects.map(e=>[e[0]+a,...e.slice(1)])),e.pages.push(...r),e.pw.push(...n.pages);for(let t in n.layout)e.layout[t]=n.layout[t].map(e=>e+i);return e}return this.sheets[t]=i,i},suf(){try{let e=JSON.parse(localStorage.getItem(`t2.save.test`)||`{}`).outfit;return e&&e!==`base`?`-`+e:``}catch{return``}},sheetsFor(e){return Promise.all([...new Set(e)].map(e=>this.sheet(e)))},async init(e){this.meta=await(await fetch(E2+`sprites/meta.json`)).json(),this.emeta=await(await fetch(E2+`sprites/e/meta.json`)).json(),this.roster=await(await fetch(E2+`data/roster.json`)).json();try{this.news=await(await fetch(E2+`data/news.json`,{cache:`no-cache`})).json()}catch{this.news=[]}delete this.meta.hero;let t=Object.keys(this.meta),n=[`b_dungeon`,`lobby`,`train`].flatMap(e=>[`fl_col`,`fl_nor`,`wl_col`,`wl_nor`].map(t=>e+`_`+t+`.webp`)).concat([`stone.png`,`flame.png`]),r=0,i=t.length+n.length;await Promise.all([((e,t)=>this.atlas(e,t))(`hero3`+this.suf(),`hero`),...t.map(async t=>{let n=await this.loadImage(E2+`sprites/`+t+`.webp`),a=new cr(n);a.magFilter=o,a.minFilter=o,a.generateMipmaps=!1,a.colorSpace=gt,a.needsUpdate=!0,this.sheets[t]=Object.assign({key:t,tex:a,img:n},this.meta[t]),e(++r/i)}),...n.map(async t=>{let n=await this.loadImage(E2+`field/`+t),a=t.replace(/\.(webp|png)$/,``),s=new cr(n);s.colorSpace=a.endsWith(`nor`)?``:gt,s.anisotropy=4,a===`flame`&&(s.magFilter=o,s.minFilter=o,s.generateMipmaps=!1),s.needsUpdate=!0,this.tex[a]=s,e(++r/i)})])}},t4=1/24,n4=`varying vec2 vUv;varying float vY;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vY=position.y;gl_Position=projectionMatrix*viewMatrix*w;}`,r4=`uniform sampler2D map;uniform vec4 uRect;uniform float uFlip,uFlash,uOpacity,uDissolve,uEmerge,uLight,uH;uniform vec3 uFlashCol,uEdgeCol,uTint;uniform vec4 uHue;varying vec2 vUv;varying float vY;
vec3 rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);float e=1e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
vec3 hsv2rgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(1.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 uv=vUv;if(uFlip>0.5)uv.x=1.0-uv.x;vec4 c=texture2D(map,vec2(uRect.x+uv.x*uRect.z,uRect.y+uv.y*uRect.w));if(c.a<0.5)discard;
 vec3 base=c.rgb;if(uHue.w>2.5){vec3 h=rgb2hsv(base);float skin=step(h.x,0.11)+step(0.97,h.x);skin=clamp(skin,0.,1.)*step(h.y,0.62)*step(0.45,h.z);float gold=step(0.095,h.x)*step(h.x,0.17)*step(0.42,h.y);float keep=smoothstep(0.06,0.2,h.y)*(1.-max(skin,gold));if(uHue.w>3.5)h.x=mix(h.x,uHue.x,keep);else h.x=fract(h.x+uHue.x*keep);h.y=min(1.,mix(h.y,h.y*uHue.y,keep));h.z*=mix(1.,uHue.z,keep);base=hsv2rgb(h);}else if(uHue.w>0.5){vec3 h=rgb2hsv(base);if(uHue.w>1.5){float keep=smoothstep(0.05,0.25,h.y);h.x=mix(h.x,uHue.x,keep);h.y=min(1.,mix(h.y,max(h.y,0.35),keep)*uHue.y);}else{h.x=fract(h.x+uHue.x);h.y=min(1.,h.y*uHue.y);}h.z*=uHue.z;base=hsv2rgb(h);}
 vec3 col=base*uLight*uTint;col=mix(col,uFlashCol,uFlash);
 float n=vn(vUv*vec2(18.0,26.0));
 if(uDissolve>0.0){float t=n*0.85+vUv.y*0.15;if(t<uDissolve)discard;float e=smoothstep(uDissolve+0.08,uDissolve,t);col=mix(col,uEdgeCol*2.2,e);}
 if(uEmerge<1.0){float lim=uEmerge*1.15-0.08+n*0.08;if(vUv.y>lim)discard;float e=smoothstep(lim-0.12,lim,vUv.y);col=mix(col,vec3(0.75,0.45,1.0)*1.8,e);col=mix(col,vec3(0.35,0.15,0.6),(1.0-uEmerge)*0.5);}
 gl_FragColor=vec4(col,uOpacity);}`,i4=class{mesh;mat;shadow;sheet;anims;cur=``;fi=0;t=0;loop=!0;done=!1;speed=1;scale;constructor(e,t,n=1,r){this.sheet=e,this.scale=n,this.anims=r||e.anims||{};let i=e.cw*t4*n,a=e.ch*t4*n,o=e.rects?new K(1,1):new K(i,a);e.rects||o.translate(0,a/2-(e.ch-e.ground)*t4*n,0),this.mat=new wf({uniforms:{map:{value:e.tex},uRect:{value:new lr(0,0,1,1)},uFlip:{value:0},uFlash:{value:0},uOpacity:{value:1},uDissolve:{value:0},uEmerge:{value:1},uLight:{value:1},uH:{value:a},uFlashCol:{value:new V(1,1,1)},uEdgeCol:{value:new V(1,.6,.2)},uTint:{value:new V(1,1,1)},uHue:{value:new lr(0,1,1,0)}},vertexShader:n4,fragmentShader:r4,transparent:!0}),this.mesh=new U(o,this.mat),this.mesh.rotation.x=-.3,this.mesh.renderOrder=3;let s=e.rects?.62*n:Math.max(.35,e.cw*t4*n*.32);this.shadow=new U(new wl(1,24),new H({color:0,transparent:!0,opacity:.35,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(s,s*.45,1),this.shadow.renderOrder=1,t.add(this.mesh),t.add(this.shadow),this.showCell(0)}flip=!1;lastCell=0;showCell(e){let t=this.sheet;if(this.lastCell=e,t.rects){let n=t.rects[e];if(!n)return;let r=t.pw[n[0]];this.mat.uniforms.map.value=t.pages[n[0]],this.mat.uniforms.uRect.value.set(n[1]/r[0],1-(n[2]+n[4])/r[1],n[3]/r[0],n[4]/r[1]);let i=t4*this.scale/t.d,a=-n[5]*i,o=(n[3]-n[5])*i;if(this.flip){let e=a;a=-o,o=-e}let s=n[6]*i,c=(n[6]-n[4])*i,l=this.mesh.geometry.attributes.position;l.setXYZ(0,a,s,0),l.setXYZ(1,o,s,0),l.setXYZ(2,a,c,0),l.setXYZ(3,o,c,0),l.needsUpdate=!0,this.mesh.geometry.computeBoundingSphere(),this.mat.uniforms.uH.value=n[4]*i}else this.mat.uniforms.uRect.value.set(e%t.cols/t.cols,1-(Math.floor(e/t.cols)+1)/t.rows,1/t.cols,1/t.rows)}play(e,t=!0,n=!1){this.anims[e]||(e=this.anims.idle?`idle`:Object.keys(this.anims)[0]),(this.cur!==e||n)&&(this.cur=e,this.fi=0,this.t=0,this.loop=t,this.done=!1,this.showCell(this.anims[e][0][0]))}update(e){let t=this.anims[this.cur];if(t){for(this.t+=e*1e3*this.speed;this.t>=t[this.fi][1];)if(this.t-=t[this.fi][1],this.fi+1>=t.length){if(this.loop)this.fi=0;else{this.done=!0,this.t=0;break}}else this.fi++;this.showCell(t[this.fi][0])}}place(e,t,n,r){this.mesh.position.set(e,t,n),this.mat.uniforms.uFlip.value=+!!r,this.sheet.rects&&r!==this.flip&&(this.flip=r,this.showCell(this.lastCell)),this.shadow.position.set(e,.03,n);let i=Math.max(.4,1-t*.25);this.shadow.scale.x=this.shadow.scale.y/.45*i,this.shadow.material.opacity=.35*i}dispose(){this.mesh.parent?.remove(this.mesh),this.shadow.parent?.remove(this.shadow),this.mesh.geometry.dispose(),this.mat.dispose(),this.shadow.geometry.dispose()}},a4=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=0.5,s=0.0;for(int i=0;i<5;i++){s+=a*vn(p);p*=2.03;a*=0.5;}return s;}`,o4=`varying vec2 vUv;varying vec3 vL;varying vec3 vW;void main(){vUv=uv;vL=position;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,s4=`uniform float uT,uOn;uniform vec3 uA,uB;varying vec2 vUv;${a4}
void main(){vec2 d=vUv-0.5;d.y*=0.82;float r=length(d)*2.0;float a=atan(d.y,d.x);float sw=fbm(vec2(a*2.0+r*3.0-uT*1.2,r*4.0-uT*0.8));float core=smoothstep(1.0,0.0,r);
 float ring=smoothstep(0.06,0.0,abs(r-0.92));vec3 c=mix(uA,uB,sw)*(0.6+1.2*sw)*core+ring*uB*1.6;c+=pow(core,6.0)*vec3(1.0)*0.8;
 float al=clamp(core*1.2+ring,0.0,1.0);c*=mix(0.18,1.0,uOn);gl_FragColor=vec4(c,al*mix(0.55,1.0,uOn));}`,c4=`uniform float uT,uP;varying vec2 vUv;${a4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float n=fbm(d*4.0+vec2(uT*0.6,-uT*0.9));float n2=fbm(d*7.0-vec2(uT*1.1,uT*0.4));
 float grow=smoothstep(0.0,0.25,uP)*smoothstep(1.0,0.7,uP);float m=smoothstep(1.0,0.2+0.5*n,r)*grow;
 vec3 c=mix(vec3(0.25,0.05,0.45),vec3(0.85,0.45,1.0),n2);c+=smoothstep(0.75,1.0,n2)*vec3(1.0,0.8,1.0)*0.6;gl_FragColor=vec4(c,m*(0.55+0.45*n));}`,l4=`uniform float uT,uP;varying vec2 vUv;${a4}
void main(){float n=fbm(vec2(vUv.x*5.0,vUv.y*2.5-uT*1.6));float side=smoothstep(0.0,0.3,vUv.x)*smoothstep(1.0,0.7,vUv.x);float top=smoothstep(1.0,0.2,vUv.y);
 float grow=smoothstep(0.0,0.2,uP)*smoothstep(1.0,0.55,uP);vec3 c=mix(vec3(0.3,0.08,0.5),vec3(0.9,0.6,1.0),n);gl_FragColor=vec4(c,side*top*n*grow*0.9);}`,u4=`uniform vec3 uCol;uniform float uT,uP,uA0,uAL,uR0,uR1,uW;varying vec3 vL;${a4}
void main(){float r=length(vL.xy);float a=atan(vL.y,vL.x);float t=fract((a-uA0)/6.28318);if(t>uAL/6.28318)discard;t=t/(uAL/6.28318);float head=uP*1.3;float tr=smoothstep(head-0.6,head,t)*step(t,head);
 float rr=(r-uR0)/(uR1-uR0);float band=smoothstep(0.0,0.4,rr)*smoothstep(1.05,0.8,rr);float edge=smoothstep(0.72,1.0,rr);float n=fbm(vec2(t*7.0-uT*8.0,rr*3.0));
 vec3 c=mix(uCol,vec3(1.0),edge*0.85);gl_FragColor=vec4(c*uW,tr*band*(0.55+0.6*n)*(1.0-uP*0.5));}`,d4=`uniform vec3 uCol;uniform float uT,uP;varying vec2 vUv;${a4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float an=atan(d.y,d.x);float w=0.16*(1.0-uP)+0.03;float n=fbm(vec2(an*3.0,uT*2.0)+r*4.0);float ring=smoothstep(w,0.0,abs(r-uP*(0.85+0.15*n)));
 float core=smoothstep(uP,0.0,r)*0.3*(1.0-uP);gl_FragColor=vec4(mix(uCol,vec3(1.0),ring*0.6),(ring*(0.8+0.4*n)+core)*(1.0-uP*uP));}`,f4=`uniform vec3 uCol;uniform float uT,uP,uA0,uAL,uR0,uR1,uW;varying vec3 vL;${a4}
void main(){float r=length(vL.xy);float a=atan(vL.y,vL.x);float t=fract((a-uA0)/6.28318);if(t>uAL/6.28318)discard;t=t/(uAL/6.28318);float head=min(1.0,uP*3.0);if(t>head)discard;
 float rr=(r-uR0)/(uR1-uR0);float w=0.5+0.5*sin(t*3.14159);float c0=0.5-w*0.42,c1=0.5+w*0.42;float n=fbm(vec2(t*14.0,rr*9.0));float dry=fbm(vec2(t*40.0,rr*2.0));
 float m=smoothstep(c0-0.06,c0+0.02,rr+n*0.12)*smoothstep(c1+0.06,c1-0.02,rr-n*0.12);m*=step(0.28+t*0.35,dry+0.5);float fade=1.0-smoothstep(0.55,1.0,uP);
 gl_FragColor=vec4(uCol*(0.6+0.4*n),m*0.92*fade);}`,p4=new Map,m4=(e,t)=>e+Math.random()*(t-e);function h4(e,t,n,r){let i=p4.get(e);if(i)return i;let a=document.createElement(`canvas`);return a.width=t,a.height=n,r(a.getContext(`2d`)),i=new bl(a),i.colorSpace=gt,i.anisotropy=4,p4.set(e,i),i}function g4(e,t,n,r,i=!1){t.sort((e,t)=>e[1]-t[1]);for(let[r,i,a]of t)e.fillStyle=`hsl(${n[0]},${n[1]}%,${n[2]-16}%)`,e.beginPath(),e.ellipse(r,i+a*.1,a*.82,a*.78,0,0,7),e.fill();for(let[a,o,s]of t){let t=Math.round(s*s*.5/r);for(let c=0;c<t;c++){let t=Math.random()*6.283,c=Math.sqrt(Math.random())*s,l=a+Math.cos(t)*c,u=o+Math.sin(t)*c*.9,d=(l-a)/s,f=(u-o)/s,p=Math.max(-1,Math.min(1,-d*.55-f*.85))*(c/s),m=n[2]-10+p*22+(Math.random()-.5)*8-(1-c/s)*6;e.fillStyle=`hsl(${n[0]+p*8+(Math.random()-.5)*6},${n[1]+p*6}%,${Math.max(6,Math.min(90,m))}%)`,e.save(),e.translate(l,u),e.rotate(i?(Math.random()-.5)*.8+(d>0?.6:-.6):Math.random()*6.283),e.beginPath(),e.ellipse(0,0,(i?5:3.6)*r,(i?1.2:2.2)*r,0,0,7),e.fill(),e.restore()}}for(let[i,a,o]of t)for(let t=0;t<o*.25;t++){let t=-2.2+(Math.random()-.5)*1.4,s=o*(.6+Math.random()*.35);e.fillStyle=`hsla(${n[0]-10},${n[1]+10}%,${Math.min(92,n[2]+30)}%,.8)`,e.beginPath(),e.ellipse(i+Math.cos(t)*s,a+Math.sin(t)*s,2.4*r,1.5*r,Math.random()*3,0,7),e.fill()}}function _4(e,t=0){return h4(`tree`+e+t,384,480,n=>{n.scale(1.5,1.5);let r=e===`sakura`?[342,62,80]:e===`pine`?[150,34,26]:e===`birch`?[88,48,44]:[104+t%3*6,44,34];if(n.fillStyle=e===`birch`?`#e8e4dc`:`#4a3020`,n.beginPath(),n.moveTo(116,320),n.quadraticCurveTo(126,250,124,160),n.lineTo(136,160),n.quadraticCurveTo(134,250,144,320),n.fill(),n.fillStyle=`rgba(0,0,0,.25)`,n.fillRect(132,170,6,150),e===`birch`){n.fillStyle=`#3a3a3a`;for(let e=0;e<8;e++)n.fillRect(122,190+e*15,8+Math.random()*8,3)}if(e!==`pine`){n.strokeStyle=`#4a3020`,n.lineWidth=4;for(let e=0;e<4;e++)n.beginPath(),n.moveTo(130,200-e*14),n.quadraticCurveTo(130+(e%2?30:-30),160-e*10,130+(e%2?50:-50),140-e*16),n.stroke()}let i=[];if(e===`pine`)for(let e=0;e<7;e++){let t=50+e*34,n=16+e*14;for(let r=0;r<5;r++)i.push([128+m4(-n,n)*.8,t+m4(-6,10),m4(12,18)+e*1.5])}else{let e=14+t%4;for(let t=0;t<e;t++){let e=Math.random()*6.28,t=Math.sqrt(Math.random())*70;i.push([128+Math.cos(e)*t,118+Math.sin(e)*t*.75,m4(26,40)])}}if(g4(n,i,r,1.1,e===`pine`),e===`sakura`)for(let e=0;e<60;e++)n.fillStyle=`rgba(255,246,250,.95)`,n.beginPath(),n.arc(m4(50,210),m4(40,190),m4(1.5,3),0,7),n.fill()})}function v4(e=0){return h4(`cloud`+e,256,128,e=>{for(let t=0;t<26;t++){let t=m4(40,216),n=m4(50,90)-Math.max(0,40-Math.abs(t-128)*.4)*Math.random(),r=m4(18,40),i=e.createRadialGradient(t,n-r*.3,1,t,n,r);i.addColorStop(0,`rgba(255,255,255,.95)`),i.addColorStop(.6,`rgba(250,250,255,.7)`),i.addColorStop(1,`rgba(220,230,250,0)`),e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()}})}function y4(e,t,n,r=!0,i=0xffffff){let a=new Cs(new ls({map:e,color:i,fog:r,transparent:!0,alphaTest:.25,depthWrite:!0}));return a.scale.set(t,n,1),a.center.set(.5,0),a}function b4(){return h4(`meadow`,512,512,e=>{e.fillStyle=`#6aa04a`,e.fillRect(0,0,512,512);for(let t=0;t<2600;t++){let t=Math.random()*512,n=Math.random()*512,r=m4(4,18);e.fillStyle=`hsla(${m4(85,110)},${m4(35,55)}%,${m4(32,50)}%,.35)`,e.beginPath(),e.ellipse(t,n,r,r*.6,0,0,7),e.fill()}for(let t=0;t<900;t++)e.fillStyle=`hsla(${m4(70,100)},50%,${m4(55,70)}%,.5)`,e.fillRect(Math.random()*512,Math.random()*512,1,3)})}function x4(e=0){return h4(`bush`+e,288,192,t=>{t.scale(1.5,1.5);let n=[96+e*7,46,36],r=[];for(let e=0;e<7;e++){let e=m4(45,147);r.push([e,92-Math.max(0,40-Math.abs(e-96)*.6)*Math.random(),m4(18,28)])}if(g4(t,r,n,.9),e%2)for(let e=0;e<14;e++){let n=m4(40,150),r=m4(55,105);t.fillStyle=[`#ffd84a`,`#ff9ab8`,`#fff4f8`,`#b8a0ff`][e%4];for(let e=0;e<5;e++)t.beginPath(),t.arc(n+Math.cos(e*1.256)*2.2,r+Math.sin(e*1.256)*2.2,1.6,0,7),t.fill();t.fillStyle=`#fff6c0`,t.beginPath(),t.arc(n,r,1,0,7),t.fill()}})}function S4(){return h4(`ray`,64,256,e=>{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`rgba(255,245,210,.9)`),t.addColorStop(1,`rgba(255,245,210,0)`),e.fillStyle=t,e.fillRect(0,0,64,256);let n=e.createLinearGradient(0,0,64,0);n.addColorStop(0,`rgba(0,0,0,1)`),n.addColorStop(.5,`rgba(0,0,0,0)`),n.addColorStop(1,`rgba(0,0,0,1)`),e.globalCompositeOperation=`destination-out`,e.fillStyle=n,e.fillRect(0,0,64,256)})}function C4(){return h4(`disk`,1024,1024,e=>{e.fillStyle=`#6f7a5a`,e.fillRect(0,0,1024,1024);let t=[];for(let e=40;e<520;e+=34+(e>300?8:0))t.push(e);for(let n=0;n<t.length-1;n++){let r=t[n],i=t[n+1],a=Math.max(6,Math.round(r*2*Math.PI/70)),o=Math.random()*6.28;for(let t=0;t<a;t++){let n=o+t/a*6.283+.012,s=o+(t+1)/a*6.283-.012,c=72+Math.random()*12,l=38+Math.random()*10;e.beginPath(),e.arc(512,512,i-2.5,n,s),e.arc(512,512,r+2.5,s,n,!0),e.closePath();let u=e.createRadialGradient(512,512,r,512,512,i);u.addColorStop(0,`hsl(${l},16%,${c}%)`),u.addColorStop(1,`hsl(${l},14%,${c-9}%)`),e.fillStyle=u,e.fill(),e.strokeStyle=`rgba(255,255,255,.25)`,e.lineWidth=1.5,e.stroke()}}e.strokeStyle=`rgba(190,160,90,.8)`,e.lineWidth=6;for(let t of[150,175])e.beginPath(),e.arc(512,512,t,0,7),e.stroke();e.lineWidth=3;for(let t=0;t<8;t++){let n=t/8*6.283;e.beginPath(),e.moveTo(512+Math.cos(n)*40,512+Math.sin(n)*40),e.lineTo(512+Math.cos(n)*150,512+Math.sin(n)*150),e.stroke()}for(let t=0;t<260;t++){let t=Math.random()*1024,n=Math.random()*1024,r=6+Math.random()*30,i=e.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,Math.random()<.5?`rgba(80,110,60,.18)`:`rgba(60,50,40,.1)`),i.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=i,e.fillRect(t-r,n-r,r*2,r*2)}})}var w4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},T4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},E4=new _m(-1,1,1,-1,0,1),e3=new class extends To{constructor(){super(),this.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new uo([0,2,0,0,2,0],2))}},t3=class{constructor(e){this._mesh=new U(e3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,E4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},n3=class extends T4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xf.clone(e.uniforms),this.material=new wf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new t3(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},r3=class extends T4{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},i3=class extends T4{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},a3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new dr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:y}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new n3(w4),this.copyPass.material.blending=0,this.timer=new wm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}r3!==void 0&&(r instanceof r3?n=!0:r instanceof i3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},o3=class extends T4{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},s3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},c3=class e extends T4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new dr(i,a,{type:y,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new dr(i,a,{type:y,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new dr(i,a,{type:y,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=s3;this.highPassUniforms=xf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xf.clone(w4.uniforms),this.blendMaterial=new wf({uniforms:this.copyUniforms,vertexShader:w4.vertexShader,fragmentShader:w4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new H,this._fsQuad=new t3(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new wf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new wf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};c3.BlurDirectionX=new z(1,0),c3.BlurDirectionY=new z(0,1);var l3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},u3=class extends T4{constructor(){super(),this.isOutputPass=!0,this.uniforms=xf.clone(l3.uniforms),this.material=new Tf({name:l3.name,uniforms:this.uniforms,vertexShader:l3.vertexShader,fragmentShader:l3.fragmentShader}),this._fsQuad=new t3(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},d3=`varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f3=e=>e<0?0:e>1?1:e*e*(3-2*e),p3=(e,t,n)=>e+(t-e)*n;function m3(){return new Promise(e=>{let t=document.createElement(`div`);t.className=`intro`,t.innerHTML=`<canvas></canvas><div class="lbx t"></div><div class="lbx b"></div><div class="itx"></div><button class="iskip">とばす ▶▶</button>`,document.body.appendChild(t);let n=t.querySelector(`canvas`),i=t.querySelector(`.itx`),a=new yy({canvas:n,antialias:!0});a.setPixelRatio(Math.min(1.5,devicePixelRatio)),a.toneMapping=4,a.toneMappingExposure=1.05,a.outputColorSpace=gt;let o=null,s=new ea,c=new mm(40,1,.1,900),l=()=>{a.setSize(innerWidth,innerHeight,!1),o?.setSize(innerWidth,innerHeight),c.aspect=innerWidth/innerHeight,c.updateProjectionMatrix()};l(),addEventListener(`resize`,l);let u=new Ti(0x9ac8b8,.012);s.fog=u,(o=new a3(a)).addPass(new o3(s,c)),o.addPass(new c3(new z(256,256),.75,.55,.72)),o.addPass(new u3);let d=new n3({uniforms:{tDiffuse:{value:null},uRes:{value:new z(innerWidth,innerHeight)}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform vec2 uRes;varying vec2 vUv;void main(){float d=abs(vUv.y-0.48);float k=smoothstep(0.18,0.5,d)*3.0;vec3 c=texture2D(tDiffuse,vUv).rgb;if(k>0.05){vec3 s=c;float w=1.0;for(int i=0;i<16;i++){float a=float(i)*2.3999;float r=sqrt(float(i)+0.5)/4.0;s+=texture2D(tDiffuse,vUv+vec2(cos(a),sin(a))*r*k/uRes).rgb;w+=1.0;}c=s/w;}vec2 v=vUv-0.5;v.x*=1.2;c*=1.0-smoothstep(0.35,0.9,length(v))*0.6;c=mix(c,c*vec3(1.08,1.0,0.86),0.5);gl_FragColor=vec4(c,1.0);}`});o.addPass(d);let f={uT:{value:0},uM:{value:0}},p=new U(new pf(600,32,16),new wf({side:1,depthWrite:!1,fog:!1,uniforms:f,vertexShader:d3,fragmentShader:`uniform float uT,uM;varying vec3 vW;${a4}void main(){vec3 d=normalize(vW);float h=d.y;vec3 day=mix(vec3(1.0,0.93,0.82),vec3(0.38,0.62,0.95),smoothstep(-0.05,0.5,h));vec3 sd=normalize(vec3(-0.4,0.3,-1.0));day+=vec3(1.0,0.9,0.7)*pow(max(0.0,dot(d,sd)),40.0)*0.8;float cl=fbm(d.xz/(h+0.3)*2.0+uT*0.01);day=mix(day,vec3(1.0),smoothstep(0.55,0.8,cl)*smoothstep(0.0,0.3,h)*0.8);
    vec3 night=mix(vec3(0.35,0.16,0.42),vec3(0.03,0.02,0.1),smoothstep(-0.1,0.6,h));float st=step(0.997,fract(sin(dot(floor(d.xy*400.0+d.z*300.0),vec2(12.9898,78.233)))*43758.5453));night+=st*smoothstep(0.05,0.3,h)*vec3(0.9,0.9,1.0);night+=vec3(0.5,0.25,0.7)*smoothstep(0.6,0.9,fbm(d.xz*3.0+uT*0.02))*0.35*smoothstep(0.0,0.4,h);
    gl_FragColor=vec4(mix(day,night,uM),1.0);}`}));s.add(p);let m=new ym(0xffe2b0,2.6);m.position.set(-30,40,-60),s.add(m);let h=new nm(0xcfe4ff,4876858,.9);s.add(h);let g=new K(600,600,240,240);g.rotateX(-Math.PI/2);let _=g.attributes.position,v=new Float32Array(_.count*3),y=new V,b=(e,t)=>{let n=Math.abs(e-Math.sin(t*.04)*6),r=(Math.sin(e*.05)*Math.cos(t*.04)+Math.sin(e*.13+t*.09)*.4)*2.2;r*=Math.min(1,n/14);let i=Math.abs(t+58);return i<6&&(r-=(1-i/6)*1.6),r};for(let e=0;e<_.count;e++){let t=_.getX(e),n=_.getZ(e);_.setY(e,b(t,n));let r=Math.abs(t-Math.sin(n*.04)*6);y.setHSL(.27+Math.sin(t*.2+n*.13)*.02,.48,.34+Math.sin(t*.07)*.04),r<2.2?y.set(0xb8a47a):r<3&&y.lerp(new V(0xb8a47a),.5),v.set([y.r,y.g,y.b],e*3)}g.setAttribute(`color`,new so(v,3)),g.computeVertexNormals();{let e=b4();e.wrapS=e.wrapT=r,e.repeat.set(60,60),s.add(new U(g,new q({vertexColors:!0,map:e,roughness:1})))}new mr,new vn,new B,new B;let x=(e,t)=>e+Math.random()*(t-e),S=[`broad`,`broad`,`pine`,`birch`,`broad`,`sakura`].map((e,t)=>_4(e,20+t));for(let e=0;e<220;e++){let e=x(-140,30),t=Math.random()<.5?-1:1,n=Math.sin(e*.04)*6+t*x(7.5,18),r=x(7,13),i=y4(S[[0,1,2,2,3,4][Math.random()*6|0]],r*.75,r);i.position.set(n,b(n,e)-.4,e),s.add(i)}let C=[0,1,2,3].map(e=>x4(e));for(let e=0;e<260;e++){let t=x(-150,28),n=Math.random()<.5?-1:1,r=Math.sin(t*.04)*6+n*x(2.4,9),i=x(1,2.4),a=y4(C[e%4],i*1.5,i);a.position.set(r,b(r,t)-.1,t),s.add(a)}let w=[];for(let e=0;e<14;e++){let e=new U(new K(4,26),new H({map:S4(),transparent:!0,opacity:.22,blending:2,depthWrite:!1,side:2,fog:!1})),t=x(-120,10);e.position.set(Math.sin(t*.04)*6+x(-8,8),10,t),e.rotation.set(0,x(-.5,.5),.45),s.add(e),w.push(e)}{let e=Math.sin(-2.32)*6,t=new U(new K(200,7,100,1),new wf({transparent:!0,uniforms:{uT:f.uT},vertexShader:d3,fragmentShader:`uniform float uT;varying vec2 vUv;varying vec3 vW;${a4}void main(){float n=fbm(vec2(vW.x*0.12-uT*0.6,vW.z*0.5));float c2=fbm(vec2(vW.x*0.4-uT*1.2,vW.z*1.2));vec3 c=mix(vec3(0.12,0.3,0.32),vec3(0.45,0.7,0.72),n)+vec3(1.0)*pow(smoothstep(0.7,0.9,c2),2.0)*0.5;float e=smoothstep(0.0,0.15,vUv.y)*smoothstep(1.0,0.85,vUv.y);gl_FragColor=vec4(c,e*0.92);}`}));t.rotation.x=-Math.PI/2,t.position.set(e,-.35,-58),s.add(t);let n=new q({color:0xc8b898,roughness:.9});for(let t=0;t<=12;t++){let r=t/12,i=Math.sin(r*Math.PI)*1.3,a=new U(new W(4.2,.45,.9),n);a.position.set(e,i-.1,-63+r*10),a.rotation.x=-Math.cos(r*Math.PI)*.35,s.add(a);for(let t of[-1,1]){let o=new U(new W(.25,.5,.95),n);o.position.set(e+t*2,i+.3,-63+r*10),o.rotation.x=a.rotation.x,s.add(o)}}for(let t=0;t<24;t++){let n=new U(new wl(x(.25,.5),10),new q({color:4889162,roughness:.8}));if(n.rotation.x=-Math.PI/2,n.position.set(e+x(-18,18),-.3,-58+x(-2.5,2.5)),!(Math.abs(n.position.x-e)<2.5)&&(s.add(n),t%4==0)){let e=new Cs(new ls({color:0xff9ac0}));e.scale.setScalar(.35),e.position.set(n.position.x,-.1,n.position.z),s.add(e)}}}for(let e=0;e<160;e++){let e=x(-260,30),t=Math.random()<.5?-1:1,n=Math.sin(e*.04)*6+t*x(7,70),r=x(4.5,8.5),i=y4(S[Math.random()*S.length|0],r*.8,r);i.position.set(n,b(n,e)-.3,e),s.add(i)}for(let e=0;e<70;e++){let t=x(-150,25),n=Math.sin(t*.04)*6+(Math.random()<.5?-1:1)*x(3,6),r=new Cs(new ls({color:[0xfff4f8,0xffd84a,0xff9ab8,0xb8a8ff][e%4],transparent:!0,opacity:.9}));r.scale.setScalar(.18),r.position.set(n,b(n,t)+.12,t),s.add(r)}let T=-150,E=new _i,D=new wf({uniforms:{uT:{value:0}},vertexShader:d3,fragmentShader:`uniform float uT;varying vec3 vW;varying vec2 vUv;${a4}void main(){float a=vUv.x*40.0,y=vW.y;float brick=step(0.08,fract(y*0.9))*step(0.06,fract(a+floor(y*0.9)*0.5));vec3 c=mix(vec3(0.16,0.12,0.24),vec3(0.3,0.24,0.4),fbm(vec2(a*0.3,y*0.2)))*(0.75+0.25*brick);float band=smoothstep(0.0,0.05,abs(fract(y*0.04-vUv.x*1.0)-0.5)-0.45);c+=vec3(0.95,0.75,0.4)*(1.0-band)*0.25;
    vec2 wp=vec2(fract(a*0.5),fract(y*0.08));float win=step(0.42,wp.x)*step(wp.x,0.58)*step(0.3,wp.y)*step(wp.y,0.55)*step(0.6,fract(sin(floor(a*0.5)*7.0+floor(y*0.08)*13.0)*43758.5));c=mix(c,vec3(1.0,0.78,0.4)*(1.2+0.3*sin(uT*2.0+y)),win);gl_FragColor=vec4(c,1.0);}`}),O=new U(new G(11,15,420,96,40,!0),D);O.position.y=205,E.add(O);for(let e=0;e<14;e++){let t=new U(new mf(15-e*.28,.9,8,48),new q({color:9075354,roughness:.7}));t.rotation.x=Math.PI/2,t.position.y=6+e*30,E.add(t)}let k=new W(3,7,.5);k.translate(1.5,3.5,0);let A=new U(k,new q({color:3810324})),ee=new W(3,7,.5);ee.translate(-1.5,3.5,0);let j=new U(ee,A.material);A.position.set(-3,0,14.6),j.position.set(3,0,14.6),E.add(A,j);let te=new U(new mf(3.4,.5,8,24,Math.PI),new q({color:0xc8a050,metalness:.6,roughness:.3}));te.position.set(0,7,14.7),E.add(te);let M=new U(new K(6,7),new H({color:0xffe0a0,transparent:!0,opacity:0,blending:2,depthWrite:!1}));M.position.set(0,3.5,14.4),E.add(M),E.position.set(Math.sin(T*.04)*6,b(Math.sin(T*.04)*6,T)-.5,T),E.visible=!1,s.add(E);let ne=new wf({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uA:{value:0}},vertexShader:d3,fragmentShader:`uniform float uT,uA;varying vec3 vW;varying vec2 vUv;${a4}void main(){float n=fbm(vW.xz*0.03+vec2(uT*0.04,uT*0.02))*fbm(vW.xz*0.08-uT*0.05);float e=smoothstep(0.0,0.3,vUv.y)*smoothstep(1.0,0.5,vUv.y);gl_FragColor=vec4(mix(vec3(0.62,0.42,0.86),vec3(0.95,0.88,1.0),n),n*1.6*uA*e);}`});for(let e=0;e<26;e++){let e=new U(new K(90,14),ne);e.position.set(x(-40,40),x(1,9),x(-170,10)),e.rotation.y=x(-.6,.6),s.add(e)}let N=e4.sheets.hero,re=N.layout,ie=(e,t)=>(re[`sword|`+e]||re[e]||[0]).map(e=>[e,t]),ae=new i4(N,s,1.1,{walk_b:ie(`walk_b`,90),idle_b:ie(`idle_b`,300),walk_s:ie(`walk_s`,90),walk_f:ie(`walk_f`,90)});ae.mesh.rotation.x=0,ae.play(`walk_b`);let oe=new gm(0xffe0b0,0,40,1.4);s.add(oe);let se=new To,ce=new Float32Array(1800);for(let e=0;e<600;e++)ce.set([x(-30,30),x(0,18),x(-170,20)],e*3);se.setAttribute(`position`,new so(ce,3));let le=new fl({size:.25,color:0xffe8f0,transparent:!0,opacity:.8,blending:2,depthWrite:!1});s.add(new _l(se,le));let ue=[[1,5,`ある、何もすることのない午後。`],[5.6,9.6,`ひまつぶしに、知らない道を歩いてみることにした。`],[10.4,14.4,`……気がつくと、あたりは紫の霧につつまれていた。`],[15.4,19.6,`霧が晴れた先に、てっぺんの見えない塔が立っていた。`],[20.6,24.6,`扉が、ひとりでに開く。まるで、待っていたかのように。`]],de=performance.now(),fe=!1,pe=-1,me=!1,he=0;l2.play(`title`);let ge=()=>{fe||(fe=!0,t.classList.add(`out`),setTimeout(()=>{cancelAnimationFrame(he),a.dispose(),t.remove(),removeEventListener(`resize`,l),e()},800))};t.querySelector(`.iskip`).onclick=e=>{e.stopPropagation(),X.play(`ui`),ge()};let _e=e=>Math.sin(e*.04)*6,ve=0,ye=e=>{if(fe)return;let n=Math.max(0,(e-de)/1e3),r=Math.min(.05,n-ve);ve=n,f.uT.value=n,D.uniforms.uT.value=n,ne.uniforms.uT.value=n;let a=10-Math.min(n,22.6)*7.1,s=Math.max(-131,a),l=_e(s),d=a<=-131,p=`b`,g=!1;{let e=c.position.x-l,t=c.position.z-s,n=Math.atan2(e,t);Math.abs(n)>2.3?p=`f`:Math.abs(n)>.7&&(p=`s`,g=e>0)}ae.play(d&&n<22.6?`idle_b`:`walk_`+p),ae.update(r);let _=s;if(n>22.6){let e=Math.min(1,(n-22.6)/2.2);_=s-e*5,ae.mat.uniforms.uOpacity.value=1-Math.max(0,e-.55)*2.2}let v=Math.abs(_+58)<5?Math.sin((_+63)/10*Math.PI)*1.3+.15-b(l,_):0;ae.place(l,b(l,_)+Math.max(0,v),_,g),ae.mesh.quaternion.copy(c.quaternion),ae.mesh.rotation.x=0,ae.mesh.rotation.z=0;let y=f3((n-9.5)/3)*(1-f3((n-15)/3));ne.uniforms.uA.value=y;let x=f3((n-10)/5);f.uM.value=x;for(let e of w)e.material.opacity=.22*(1-x)*(.6+.4*Math.sin(n*.7+e.position.z));u.color.lerpColors(new V(0x9ac8b8),new V(3810392),x),u.density=.012-x*.006+y*.03,m.intensity=p3(2.2,.3,x),h.intensity=p3(.9,.45,x),h.color.lerpColors(new V(0xcfe4ff),new V(9071304),x),le.color.lerpColors(new V(0xffe8f0),new V(0xc8a8ff),x),E.visible=n>13.5,oe.intensity=n>20.5?Math.min(60,(n-20.5)*40):0,oe.position.set(E.position.x,E.position.y+4,-131);let S=f3((n-20.6)/2.2);A.rotation.y=-S*1.4,j.rotation.y=S*1.4,M.material.opacity=S*.9;let C=new B(l,b(l,_)+1,_);if(n<5.5){let e=f3(n/5.5);c.position.set(l+p3(12,6.5,e),C.y+p3(1.8,.8,e),_+p3(-4,3.5,e)),c.lookAt(C.x,C.y-.5,C.z-1)}else if(n<10.5){let e=f3((n-5.5)/5),t=p3(1.1,-.5,e);c.position.set(l+Math.sin(t)*8,C.y+p3(.8,2.6,e),_+Math.cos(t)*8),c.lookAt(C.x,C.y,C.z-3)}else if(n<15.5){let e=f3((n-10.5)/5);c.position.set(l+p3(-3.5,-1.5,e),C.y+p3(2.4,1,e),_+p3(5.5,7.5,e)),c.lookAt(C.x,C.y+e*3,C.z-10-e*20)}else if(n<20.5){let e=f3((n-15.5)/5);c.position.set(l-2+e*1.5,C.y+.6,_+8-e*2),c.lookAt(E.position.x,p3(25,170,e),T)}else{let e=f3((n-20.5)/4.2);c.position.set(p3(l-.5,E.position.x,e),p3(C.y+1.6,E.position.y+3.2,e),p3(_+7,-119,e)),c.lookAt(E.position.x,E.position.y+p3(5,3.6,e),-136)}for(let e=0;e<600;e++)ce[e*3]+=.02+Math.sin(n+e)*.01,ce[e*3+1]+=Math.sin(n*.7+e)*.004,ce[e*3]>30&&(ce[e*3]=-30);se.attributes.position.needsUpdate=!0,n>20.6&&!me&&(me=!0,X.play(`door`)),o.render();let O=ue.findIndex(([e,t])=>n>=e&&n<t);if(O!==pe&&(pe=O,i.classList.remove(`on`),O>=0&&setTimeout(()=>{i.textContent=ue[O][2],i.classList.add(`on`)},120)),n>24.8&&!t.querySelector(`.ititle`)){let e=document.createElement(`div`);e.className=`ititle`,e.innerHTML=`<span class="jp">ひまつぶしの塔</span><span class="two">2</span>`,t.appendChild(e),t.classList.add(`white`),X.play(`unlock`)}n>29?ge():he=requestAnimationFrame(ye)};he=requestAnimationFrame(ye)})}var h3=class{r;scene=new ea;cam;comp;bloom;hd;low=new URLSearchParams(location.search).has(`lowgfx`);camTarget=new B;camOff=new B(0,13.8,22);shake=0;zoom=1;constructor(e){this.r=new yy({canvas:e,antialias:!n.mobile,powerPreference:`high-performance`}),this.r.setPixelRatio(this.low?.5:Math.min(devicePixelRatio,n.mobile?1.5:2)),this.r.shadowMap.enabled=!new URLSearchParams(location.search).has(`noshadow`),this.r.shadowMap.type=2,this.r.outputColorSpace=gt,this.r.toneMapping=4,this.r.toneMappingExposure=1.05,this.cam=new mm(38,1,.5,950),this.scene.fog=new Ei(723480,30,70),this.scene.background=new V(460314),this.comp=new a3(this.r),this.comp.addPass(new o3(this.scene,this.cam)),this.bloom=new c3(new z(256,256),n.mobile?.55:.7,.5,.82),this.comp.addPass(this.bloom),this.comp.addPass(new u3),this.hd=new n3({uniforms:{tDiffuse:{value:null},uRes:{value:new z(1,1)},uFocus:{value:.5},uBand:{value:.26},uBlur:{value:n.mobile?1.6:2.4},uWarm:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform vec2 uRes;uniform float uFocus,uBand,uBlur,uWarm;varying vec2 vUv;
      void main(){float d=abs(vUv.y-uFocus);float k=smoothstep(uBand,uBand+0.3,d)*uBlur;vec3 c=texture2D(tDiffuse,vUv).rgb;
       if(k>0.05){vec3 s=c;float w=1.0;for(int i=0;i<12;i++){float a=float(i)*2.3999;float r=sqrt(float(i)+0.5)/3.5;vec2 o=vec2(cos(a),sin(a))*r*k/uRes;s+=texture2D(tDiffuse,vUv+o).rgb;w+=1.0;}c=s/w;}
       float l=dot(c,vec3(0.299,0.587,0.114));c=mix(vec3(l),c,1.12);
       c=mix(c,c*vec3(0.86,0.88,1.12),(1.0-smoothstep(0.0,0.45,l))*0.35*uWarm);c=mix(c,c*vec3(1.08,1.0,0.88),smoothstep(0.45,1.0,l)*0.3*uWarm);
       vec2 v=vUv-0.5;v.x*=uRes.x/uRes.y*0.7;c*=1.0-smoothstep(0.35,0.95,length(v))*0.55;
       gl_FragColor=vec4(c,1.0);}`}),this.comp.addPass(this.hd),addEventListener(`resize`,()=>this.resize()),this.resize()}resize(){let e=innerWidth,t=innerHeight;if(this.r.setSize(e,t,!1),this.fixed){let n=this.fixed.box;this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.fitRoom(n[0],n[1],n[2],n[3],n[4])}this.comp.setSize(e,t),this.hd&&this.hd.uniforms.uRes.value.set(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}fixed=null;fitRoom(e,t,n,r,i=4){let a=(e+t)/2,o=(n+r)/2+1.2,s=.6,c=[[e,0,r+.6],[t,0,r+.6],[e,i*.55,n],[t,i*.55,n],[a,i*.8,n]];for(let e=0;e<80;e++){this.camTarget.set(a,0,o);let e=this.camOff.clone().multiplyScalar(s);this.cam.position.set(a+e.x,e.y,o+e.z),this.cam.lookAt(a,.6,o-2.6),this.cam.updateMatrixWorld();let t=!0;for(let e of c){let n=new B(e[0],e[1],e[2]).project(this.cam);if(Math.abs(n.x)>.97||n.y>.9||n.y<-.93){t=!1;break}}if(t)break;s+=.02}this.fixed={x:a,z:o,zoom:s,box:[e,t,n,r,i]},this.zoom=s,this.camTarget.set(a,0,o)}focus=null;follow(e,t,n,r=!1){if(this.fixed&&(e=this.fixed.x,t=this.fixed.z,this.zoom=this.fixed.zoom,r=!0),this.focus){let r=this.focus;r.k+=(r.tk-r.k)*Math.min(1,n*2.5),e+=(r.x-e)*r.k,t+=(r.z+1.5-t)*r.k,this.zoom+=(r.zoom-this.zoom)*r.k,r.tk===0&&r.k<.01&&(this.focus=null)}let i=r?1:1-Math.exp(-n*6);this.camTarget.x+=(e-this.camTarget.x)*i,this.camTarget.z+=(t-this.camTarget.z)*i;let a=this.camOff.clone().multiplyScalar(this.zoom),o=0,s=0;this.shake>0&&(o=(Math.random()-.5)*this.shake,s=(Math.random()-.5)*this.shake,this.shake=Math.max(0,this.shake-n*2.2)),this.cam.position.set(this.camTarget.x+a.x+o,this.camTarget.y+a.y+s,this.camTarget.z+a.z),this.cam.lookAt(this.camTarget.x+o*.5,.6,this.camTarget.z-2.6)}nopost=new URLSearchParams(location.search).has(`nopost`);ft=16;fT=0;last=performance.now();prMax=Math.min(devicePixelRatio,n.mobile?1.5:2);auto=!0;adapt(){let e=performance.now(),t=Math.min(100,e-this.last);if(this.last=e,this.ft=this.ft*.95+t*.05,this.fT+=t,!this.auto||this.low||this.fT<1500)return;this.fT=0;let n=this.r.getPixelRatio();this.ft>21&&n>.7?(this.setPR(Math.max(.7,n*.85)),this.ft>30&&this.r.shadowMap.enabled&&(this.r.shadowMap.enabled=!1,this.scene.traverse(e=>{let t=e.material;t&&(t.needsUpdate=!0)}))):this.ft<14.5&&n<this.prMax&&this.setPR(Math.min(this.prMax,n*1.1))}setPR(e){this.r.setPixelRatio(e),this.comp.setPixelRatio(e),this.resize()}render(){this.adapt(),this.nopost?this.r.render(this.scene,this.cam):this.comp.render()}toScreen(e){let t=e.clone().project(this.cam);return{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight,vis:t.z<1}}},g3=2e3,_3=class{geo=new To;pts;n=0;P=new Float32Array(g3*3);V=new Float32Array(g3*3);C=new Float32Array(g3*3);S=new Float32Array(g3);A=new Float32Array(g3);L=new Float32Array(g3);LT=new Float32Array(g3);G=new Float32Array(g3);DR=new Float32Array(g3);S1=new Float32Array(g3);constructor(e){this.geo.setAttribute(`position`,new so(this.P,3)),this.geo.setAttribute(`color`,new so(this.C,3)),this.geo.setAttribute(`size`,new so(this.S,1)),this.geo.setAttribute(`alpha`,new so(this.A,1));let t=new wf({vertexShader:`attribute float size;attribute float alpha;varying vec3 vC;varying float vA;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*(300.0/-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-0.5;float r=length(d)*2.0;float a=smoothstep(1.0,0.0,r);a=a*a;gl_FragColor=vec4(vC*(1.0+smoothstep(0.4,0.0,r)),a*vA);}`,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2});this.pts=new _l(this.geo,t),this.pts.frustumCulled=!1,this.pts.renderOrder=10,e.add(this.pts)}emit(e){if(this.n>=g3)return;let t=this.n++;this.P.set([e.x,e.y,e.z],t*3),this.V.set([e.vx||0,e.vy||0,e.vz||0],t*3),this.C.set([e.c.r,e.c.g,e.c.b],t*3),this.S[t]=e.s??.4,this.S1[t]=e.s1??0,this.L[t]=this.LT[t]=e.life??.6,this.G[t]=e.g??0,this.DR[t]=e.drag??1.5,this.A[t]=1}update(e){for(let t=0;t<this.n;t++){if(this.L[t]-=e,this.L[t]<=0){let e=--this.n;for(let[n,r]of[[this.P,3],[this.V,3],[this.C,3]])for(let i=0;i<r;i++)n[t*r+i]=n[e*r+i];for(let n of[this.S,this.A,this.L,this.LT,this.G,this.DR,this.S1])n[t]=n[e];t--;continue}let n=Math.exp(-this.DR[t]*e);this.V[t*3]*=n,this.V[t*3+2]*=n,this.V[t*3+1]=this.V[t*3+1]*n-this.G[t]*e,this.P[t*3]+=this.V[t*3]*e,this.P[t*3+1]+=this.V[t*3+1]*e,this.P[t*3+2]+=this.V[t*3+2]*e;let r=this.L[t]/this.LT[t];this.A[t]=Math.min(1,r*2.2),this.S1[t]&&(this.S[t]+=(this.S1[t]-this.S[t])*Math.min(1,e*4))}this.geo.setDrawRange(0,this.n);for(let e of[`position`,`color`,`size`,`alpha`])this.geo.attributes[e].needsUpdate=!0}},v3=class{p;list=[];time=0;hitstop=0;R;flashEl;constructor(e){this.R=e,this.p=new _3(e.scene),this.flashEl=document.createElement(`div`),this.flashEl.className=`flash`,document.body.appendChild(this.flashEl)}plane(e,t,n=!0){let r=new wf({uniforms:Object.assign({uT:{value:0},uP:{value:0}},t),vertexShader:o4,fragmentShader:e,transparent:!0,depthWrite:!1,side:2,blending:n?2:1}),i=new U(new K(1,1),r);return i.renderOrder=6,this.R.scene.add(i),i}add(e){return this.list.push(e),e}mist(e,t,n){let r=this.plane(c4,{},!1);r.rotation.x=-Math.PI/2,r.position.set(e,.06,t),r.scale.setScalar(n*3.2);let i=this.plane(l4,{},!0);i.position.set(e,n*1.4,t+.1),i.scale.set(n*2.6,n*3.2,1);let a=new V(.75,.4,1);this.add({t:0,T:1.4,objs:[r,i],up:(r,o)=>{let s=r.t/r.T;for(let e of r.objs){let t=e.material;t.uniforms.uP.value=s,t.uniforms.uT.value=this.time}if(i.quaternion.copy(this.R.cam.quaternion),Math.random()<.7){let r=Math.random()*6.28,i=Math.random()*n;this.p.emit({x:e+Math.cos(r)*i,y:.1,z:t+Math.sin(r)*i,vy:1.2+Math.random()*1.6,c:a,s:.35,s1:.05,life:.9,drag:.5})}}})}slash(e,t,n,r,i,a,o,s=1){let c=new uf(a*.35,a,40,1),l=new wf({uniforms:{uT:{value:0},uP:{value:0},uCol:{value:new V(o)},uA0:{value:-r-i/2},uAL:{value:i},uR0:{value:a*.35},uR1:{value:a},uW:{value:s}},vertexShader:o4,fragmentShader:u4,transparent:!0,depthWrite:!1,blending:2,side:2}),u=new U(c,l);u.rotation.x=-Math.PI/2,u.position.set(e,t,n),u.renderOrder=7,this.R.scene.add(u),this.add({t:0,T:.2,objs:[u],up:e=>{l.uniforms.uP.value=e.t/e.T,l.uniforms.uT.value=this.time}})}ink(e,t,n,r,i,a,o=789526){let s=new uf(a*.3,a,48,1),c=new wf({uniforms:{uT:{value:0},uP:{value:0},uCol:{value:new V(o)},uA0:{value:-r-i/2},uAL:{value:i},uR0:{value:a*.3},uR1:{value:a},uW:{value:1}},vertexShader:o4,fragmentShader:f4,transparent:!0,depthWrite:!1,side:2}),l=new U(s,c);l.rotation.x=-Math.PI/2,l.position.set(e,t,n),l.renderOrder=7,this.R.scene.add(l),this.add({t:0,T:.75,objs:[l],up:e=>{c.uniforms.uP.value=e.t/e.T,c.uniforms.uT.value=this.time}})}shock(e,t,n,r){let i=this.plane(d4,{uCol:{value:new V(r)}});i.rotation.x=-Math.PI/2,i.position.set(e,.07,t),i.scale.setScalar(n*2.4),this.add({t:0,T:.45,objs:[i],up:e=>{let t=i.material;t.uniforms.uP.value=e.t/e.T,t.uniforms.uT.value=this.time}})}sparks(e,t,n,r,i=10,a=6){let o=new V(r);for(let r=0;r<i;r++){let r=Math.random()*6.28,i=Math.random()*1.2;this.p.emit({x:e,y:t,z:n,vx:Math.cos(r)*a*Math.random(),vy:Math.sin(i)*a*.8,vz:Math.sin(r)*a*Math.random(),c:o.clone().lerp(new V(1,1,1),Math.random()*.6),s:.22+Math.random()*.2,life:.25+Math.random()*.3,g:9,drag:3})}}kill(e,t,n,r,i=!1){let a=new V(r),o=new V(1,1,1),s=new V(1,.82,.35);this.shock(e,n,i?3.5:1.6,r),this.sparks(e,t+.6,n,r,i?40:18,i?9:6);for(let r=0;r<(i?30:12);r++)this.p.emit({x:e+(Math.random()-.5)*.6,y:t+.4+Math.random()*.8,z:n+(Math.random()-.5)*.6,vx:(Math.random()-.5)*.8,vy:1.5+Math.random()*2.5,vz:(Math.random()-.5)*.8,c:a.clone().lerp(o,.4),s:.45,s1:.05,life:1+Math.random()*.6,drag:.8});for(let r=0;r<(i?16:5);r++){let r=Math.random()*6.28;this.p.emit({x:e,y:t+.5,z:n,vx:Math.cos(r)*3,vy:4+Math.random()*3,vz:Math.sin(r)*3,c:s,s:.3,life:.9,g:14,drag:1})}i?(this.flash(.5),this.R.shake=.6,this.hitstop=.18):(this.R.shake=Math.max(this.R.shake,.12),this.hitstop=Math.max(this.hitstop,.05))}pillar(e,t,n){let r=new V(n);for(let n=0;n<40;n++){let n=Math.random()*6.28,i=Math.random()*.7;this.p.emit({x:e+Math.cos(n)*i,y:.1,z:t+Math.sin(n)*i,vy:3+Math.random()*5,c:r,s:.35,s1:.05,life:1.1,drag:.3})}this.shock(e,t,2.2,n)}flash(e=.6){this.flashEl.animate([{opacity:e},{opacity:0}],{duration:260,easing:`ease-out`})}dmgText(e,t,n,r){let i=this.R.toScreen(new B(e,t,n));if(!i.vis)return;let a=document.createElement(`div`);a.className=`dmg st`,a.textContent=r,a.style.left=i.x+`px`,a.style.top=i.y+`px`,document.body.appendChild(a),setTimeout(()=>a.remove(),900)}beam(e,t,n,r,i,a){let o=new V(a),s=(i,a,o)=>{let s=new U(new K(r,i),new H({color:a,transparent:!0,opacity:o,blending:2,depthWrite:!1}));return s.geometry.translate(r/2,0,0),s.rotation.set(-Math.PI/2,0,-n),s.position.set(e,.9,t),s.renderOrder=7,this.R.scene.add(s),s},c=s(i,o,.9),l=s(i*.35,new V(1,1,1),1);for(let i=0;i<30;i++){let i=Math.random()*r;this.p.emit({x:e+Math.cos(n)*i,y:.9,z:t+Math.sin(n)*i,vx:(Math.random()-.5)*2,vy:Math.random()*2,vz:(Math.random()-.5)*2,c:o,s:.35,life:.5})}this.add({t:0,T:.45,objs:[],up:e=>{let t=e.t/e.T;for(let e of[c,l])e.scale.y=1+t*.4-(t>.6?(t-.6)*2.4:0),e.material.opacity=(e===c?.9:1)*(1-t);if(e.t+.02>=e.T)for(let e of[c,l])e.parent?.remove(e),e.geometry.dispose()}})}beamVol(e,t,n,r,i,a){let o=new V(a),s=(i,a,o)=>{let s=new U(new G(i,i,r,16,1,!0),new wf({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uT:{value:0},uC:{value:a},uA:{value:o}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uT,uA;uniform vec3 uC;varying vec2 vUv;void main(){float s=0.6+0.4*sin(vUv.y*40.0-uT*40.0+vUv.x*6.28*3.0);gl_FragColor=vec4(uC*(1.2+s*0.5),uA*s);}`}));return s.rotation.set(0,-n,Math.PI/2),s.position.set(e+Math.cos(n)*r/2,.95,t+Math.sin(n)*r/2),s.renderOrder=7,this.R.scene.add(s),s},c=s(i*.55,o,.55),l=s(i*.22,new V(1,1,1),.9);this.scorch(e+Math.cos(n)*r/2,t+Math.sin(n)*r/2,r,i*1.1,n);for(let a=0;a<40;a++){let a=Math.random()*r;this.p.emit({x:e+Math.cos(n)*a,y:.95+(Math.random()-.5)*i*.5,z:t+Math.sin(n)*a,vx:(Math.random()-.5)*4,vy:Math.random()*3,vz:(Math.random()-.5)*4,c:o,s:.4,life:.5,g:4})}this.sparks(e+Math.cos(n)*r,1,t+Math.sin(n)*r,a,20,8),this.add({t:0,T:.55,objs:[c,l],up:e=>{let t=e.t/e.T,n=t<.2?t/.2:1-(t-.2)/.8;for(let e of[c,l])e.scale.set(1,Math.max(.05,n),1),e.scale.z=Math.max(.05,n),e.material.uniforms.uT.value=this.time}})}scorch(e,t,n,r,i=0,a=1050632){let o=new U(new K(1,1),new wf({transparent:!0,depthWrite:!1,uniforms:{uA:{value:.7},uC:{value:new V(a)}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uA;uniform vec3 uC;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 p=vUv-0.5;float r=length(p*vec2(1.0,1.0))*2.0;float n=h(floor(vUv*24.0));float a=smoothstep(1.0,0.4,r+n*0.25);gl_FragColor=vec4(uC,a*uA);}`}));return o.rotation.set(-Math.PI/2,0,-i),o.scale.set(n,r,1),o.position.set(e,.04,t),o.renderOrder=2,this.R.scene.add(o),this.add({t:0,T:2.5,objs:[o],up:e=>{o.material.uniforms.uA.value=.7*(1-e.t/e.T)}}),o}burst(e,t,n,r){let i=new V(r),a=new U(new pf(1,24,12,0,Math.PI*2,0,Math.PI/2),new wf({transparent:!0,depthWrite:!1,blending:2,uniforms:{uC:{value:i},uA:{value:1}},vertexShader:`varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform vec3 uC;uniform float uA;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.0-abs(dot(vN,vV)),2.0);gl_FragColor=vec4(uC*1.6+f,(0.25+f)*uA);}`}));a.position.set(e,0,t),this.R.scene.add(a),this.shock(e,t,n,r),this.scorch(e,t,n*2.1,n*2.1);let o=[],s=new q({color:5918792,roughness:1,flatShading:!0});for(let r=0;r<Math.min(12,4+n*2);r++){let n=new U(new eu(.1+Math.random()*.14,0),s),r=Math.random()*6.28;n.v=[Math.cos(r)*(2+Math.random()*3),3+Math.random()*4,Math.sin(r)*(2+Math.random()*3)],n.position.set(e,.2,t),this.R.scene.add(n),o.push(n)}for(let r=0;r<24;r++){let r=Math.random()*6.28,a=Math.random()*n*2;this.p.emit({x:e+Math.cos(r)*n*.3,y:.3,z:t+Math.sin(r)*n*.3,vx:Math.cos(r)*a,vy:1+Math.random()*3,vz:Math.sin(r)*a,c:i.clone().lerp(new V(1,1,1),.3),s:.5,s1:.1,life:.6,drag:2})}this.add({t:0,T:.9,objs:[a,...o],up:(e,t)=>{let r=Math.min(1,e.t/.35);a.scale.set(n*r,n*r*.8,n*r),a.material.uniforms.uA.value=Math.max(0,1-e.t/.45);for(let e of o){let n=e.v;n[1]-=18*t,e.position.x+=n[0]*t,e.position.y=Math.max(.08,e.position.y+n[1]*t),e.position.z+=n[2]*t,e.rotation.x+=t*8}}})}spikes(e,t,n,r){let i=new V(r),a=Math.max(3,Math.round(n*3)),o=[],s=new q({color:new V(6971480).lerp(i,.25),emissive:i.clone().multiplyScalar(.35),roughness:.7,flatShading:!0});for(let r=0;r<a;r++){let r=Math.random()*6.28,i=Math.random()*n*.7,a=.8+Math.random()*n*.9,c=new U(new Tl(.18+Math.random()*.2,a,5),s);c.position.set(e+Math.cos(r)*i,-a,t+Math.sin(r)*i),c.rotation.set((Math.random()-.5)*.5,Math.random()*6,(Math.random()-.5)*.5),c.h=a,this.R.scene.add(c),o.push(c)}this.shock(e,t,n,r),this.scorch(e,t,n*1.8,n*1.8);for(let r=0;r<14;r++){let r=Math.random()*6.28;this.p.emit({x:e+Math.cos(r)*n*.5,y:.2,z:t+Math.sin(r)*n*.5,vx:Math.cos(r)*3,vy:3+Math.random()*3,vz:Math.sin(r)*3,c:new V(9075304),s:.4,life:.6,g:10})}this.add({t:0,T:.9,objs:o,up:e=>{let t=e.t/e.T;for(let e of o){let n=e.h;e.position.y=t<.12?-n/2+t/.12*n:t>.7?n/2-(t-.7)/.3*n:n/2}}})}slab(e,t,n,r,i,a){let o=new V(a),s=new U(new mf(i*.82,i*.12,6,28,Math.min(6.28,r)),new H({color:o.clone().multiplyScalar(1.4),transparent:!0,opacity:.9,blending:2,depthWrite:!1}));s.rotation.set(-Math.PI/2,0,-n-r/2),s.position.set(e,.8,t),s.scale.z=.35,this.R.scene.add(s);let c=new U(new mf(i*.82,i*.04,4,28,Math.min(6.28,r)),new H({color:0xffffff,transparent:!0,depthWrite:!1,blending:2}));c.rotation.copy(s.rotation),c.position.copy(s.position),c.position.y+=.05,this.R.scene.add(c);for(let a=0;a<16;a++){let a=n+(Math.random()-.5)*r;this.p.emit({x:e+Math.cos(a)*i*.85,y:.8,z:t+Math.sin(a)*i*.85,vx:Math.cos(a)*3,vy:.5,vz:Math.sin(a)*3,c:o,s:.35,life:.35})}this.add({t:0,T:.3,objs:[s,c],up:e=>{let t=e.t/e.T;s.material.opacity=.9*(1-t),c.material.opacity=1-t,s.scale.set(1+t*.15,1+t*.15,.35)}})}pillarHit(e,t,n,r){this.shock(e,t,n,r);let i=new V(r);for(let r=0;r<14;r++){let r=Math.random()*6.28;this.p.emit({x:e+Math.cos(r)*n*.5,y:.1,z:t+Math.sin(r)*n*.5,vy:5+Math.random()*4,c:i,s:.3+Math.random()*.2,life:.45,drag:.5})}}dmg(e,t,n,r,i=``){let a=this.R.toScreen(new B(e,t,n));if(!a.vis)return;let o=document.createElement(`div`);o.className=`dmg `+i,o.textContent=String(Math.round(r)),o.style.left=a.x+(Math.random()-.5)*24+`px`,o.style.top=a.y+`px`,document.body.appendChild(o),setTimeout(()=>o.remove(),820)}update(e){this.time+=e,this.p.update(e);for(let t=this.list.length-1;t>=0;t--){let n=this.list[t];if(n.t+=e,n.up(n,e),n.t>=n.T){for(let e of n.objs){e.parent?.remove(e);let t=e;t.geometry?.dispose(),t.material?.dispose()}this.list.splice(t,1)}}}},y3={up:`KeyW`,down:`KeyS`,left:`KeyA`,right:`KeyD`,attack:`KeyJ`,dodge:`Space`,act:`KeyE`,tree:`Tab`,menu:`KeyP`,sk1:`KeyU`,sk2:`KeyI`,sk3:`KeyO`,sk4:`KeyL`,ougi:`KeyH`},b3={K:{...y3},keys:new Set,pressed:new Set,mx:0,my:0,stick:{x:0,y:0},btn:new Set,btnPressed:new Set,mouseDown:!1,mousePressed:!1,enabled:!0,init(){addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),[`Tab`,`Space`,`ArrowUp`,`ArrowDown`,this.K.tree,this.K.dodge].includes(e.code)&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.btn.clear()});let e=document.getElementById(`view`);e.addEventListener(`mousedown`,e=>{e.button===0&&(this.mouseDown=!0,this.mousePressed=!0)}),addEventListener(`mouseup`,()=>this.mouseDown=!1),addEventListener(`mousemove`,e=>{this.mx=e.clientX,this.my=e.clientY}),e.addEventListener(`contextmenu`,e=>e.preventDefault())},press(e){this.btn.has(e)||this.btnPressed.add(e),this.btn.add(e)},release(e){this.btn.delete(e)},down(...e){return e.some(e=>this.keys.has(e)||this.btn.has(e))},hit(...e){return e.some(e=>this.pressed.has(e)||this.btnPressed.has(e))},eatAttack(){this.pressed.delete(this.K.attack),this.btnPressed.delete(`attack`),this.mousePressed=!1},attackHit(){return this.hit(this.K.attack,`attack`)||this.mousePressed},move(){let e=0,t=0;this.down(this.K.left,`ArrowLeft`)&&--e,this.down(this.K.right,`ArrowRight`)&&(e+=1),this.down(this.K.up,`ArrowUp`)&&--t,this.down(this.K.down,`ArrowDown`)&&(t+=1),e+=this.stick.x,t+=this.stick.y;let n=Math.hypot(e,t);return n>1?{x:e/n,y:t/n}:{x:e,y:t}},endFrame(){this.pressed.clear(),this.btnPressed.clear(),this.mousePressed=!1}};function x3(e,t=new mr){let n=e.attributes.position,r=e.attributes.uv,i=new B;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).applyMatrix4(t),r.setXY(e,(i.x+32)/64,1-(i.z+22)/32);r.needsUpdate=!0}function S3(e=0xffffff,t=`b_dungeon`){return new q({map:e4.tex[t+`_fl_col`],normalMap:e4.tex[t+`_fl_nor`],normalScale:new z(1.7,1.7),roughness:.78,metalness:.05,color:e})}function C3(e=0xffffff,t=`b_dungeon`){let n=e4.tex[t+`_wl_col`].clone(),i=e4.tex[t+`_wl_nor`].clone();for(let e of[n,i])e.wrapS=e.wrapT=r,e.needsUpdate=!0;return new q({map:n,normalMap:i,normalScale:new z(2.4,2.4),roughness:.9,color:e})}var w3=null;function T3(e=0xffffff,t=1){w3||(w3=e4.tex.stone.clone(),w3.wrapS=w3.wrapT=r,w3.needsUpdate=!0);let n=w3.clone();return n.repeat.set(t,t),n.needsUpdate=!0,new q({map:n,roughness:.85,color:e,bumpMap:n,bumpScale:1.2})}function E3(e,t=.5){let n=e.attributes.position,r=e.attributes.normal,i=e.attributes.uv;for(let e=0;e<n.count;e++){let a=Math.abs(r.getX(e)),o=Math.abs(r.getY(e)),s=n.getX(e),c=n.getY(e),l=n.getZ(e);a>.5?i.setXY(e,l*t,c*t):o>.5?i.setXY(e,s*t,l*t):i.setXY(e,s*t,c*t)}return i.needsUpdate=!0,e}function Z(e,t,n,r,i,a,o,s,c=.5){let l=new U(E3(new W(e,t,n),c),r);return l.position.set(i,a,o),s.add(l),l}function e6(e,t,n,r,i=.55,a){let s=e4.tex.flame.clone();s.repeat.set(.25,1),s.needsUpdate=!0,s.magFilter=o,s.minFilter=o;let c=new U(new K(i*.66,i),new H({map:s,transparent:!0,depthWrite:!1,blending:2,color:0xffe0b0}));c.position.set(t,n+i*.4,r),c.renderOrder=6,e.add(c);let l=Math.random()*4;return a?.push(e=>{s.offset.x=Math.floor(e*10+l)%4*.25,c.rotation.x=-.3}),c}function t6(e,t,n={}){let r=new _i,i=-e/2,a=e/2,o=-t/2-2,s=t/2-2,c=n.set||`b_dungeon`,l;if(n.holes&&n.holes.length){let e=new wu,t=i-1,r=a+1,c=o-1,u=s+3;e.moveTo(t,-c),e.lineTo(r,-c),e.lineTo(r,-u),e.lineTo(t,-u),e.closePath();for(let t of n.holes){let n=new Cu;n.moveTo(t.x-t.w/2,-(t.z-t.d/2)),n.lineTo(t.x-t.w/2,-(t.z+t.d/2)),n.lineTo(t.x+t.w/2,-(t.z+t.d/2)),n.lineTo(t.x+t.w/2,-(t.z-t.d/2)),n.closePath(),e.holes.push(n)}(l=new df(e)).rotateX(-Math.PI/2)}else(l=new K(e+2,t+4,1,1)).rotateX(-Math.PI/2),l.translate(0,0,(o+s)/2+1);x3(l);let u=S3(n.tint,c);n.nscale&&u.normalScale.set(n.nscale,n.nscale);let d=new U(l,u);r.add(d);let f=C3(n.wallTint,c);n.nscale&&f.normalScale.set(n.nscale*1.3,n.nscale*1.3);let p=n.wallH||4.2,m=p,h=n.sideH||p,g=(e,t,n,i,a=p)=>{let o=Math.hypot(n-e,i-t),s=new W(o,a,1.2),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,c.getX(e)*o/16,c.getY(e)*a/8);let l=new U(s,f);return l.position.set((e+n)/2,a/2,(t+i)/2),l.rotation.y=-Math.atan2(i-t,n-e),r.add(l),l};if(!n.noWalls){if(n.gap){let e=n.gap;g(i-.6,o-.6,e.x0,o-.6),g(e.x1,o-.6,a+.6,o-.6);let t=new U(new W(e.x1-e.x0,p-e.y1,1.2),f);t.position.set((e.x0+e.x1)/2,e.y1+(p-e.y1)/2,o-.6),r.add(t)}else g(i-.6,o-.6,a+.6,o-.6)}if(n.noWalls||(g(i-.6,o-.6,i-.6,s+1,h),g(a+.6,o-.6,a+.6,s+1,h)),h<p&&!n.noWalls)for(let e of[i-.6,a+.6]){let t=new U(new W(1.2,p-h,3),f);t.position.set(e,h+(p-h)/2,o+.9),r.add(t)}let _=T3(0xb8aa98,1);if(!n.noWalls)for(let[e,t,n,c]of[[i-1.3,o-.6,a+1.3,o-.6],[i-.6,o-.6,i-.6,s+1],[a+.6,o-.6,a+.6,s+1]]){let i=Math.hypot(n-e,c-t)+.2,a=Math.abs(n-e)>.1,o=Z(a?i:1.6,.35,a?1.6:i,_,(e+n)/2,(a?p:h)+.17,(t+c)/2,r);o.renderOrder=0,Z(a?i:1.36,.4,a?1.36:i,_,(e+n)/2,.2,(t+c)/2,r)}if(!n.noWalls){let t=new U(new W(e+2.4,.5,.8),f);t.position.set(0,.25,s+1.6),r.add(t)}let v=new nm(0xb8c4ff,2759704,n.amb??.75);r.add(v);let y=new ym(0xfff0d8,n.shadow?1.25:.9);if(y.position.set(-7,16,9),r.add(y),n.shadow){y.castShadow=!0;let n=y.shadow.camera;n.left=-e/2-3,n.right=e/2+3,n.top=t/2+6,n.bottom=-t/2-6,n.near=1,n.far=60,y.shadow.mapSize.set(2048,2048),y.shadow.bias=-8e-4,y.shadow.normalBias=.03,y.target.position.set(0,0,(o+s)/2),r.add(y.target)}if(!n.noWalls){let n=document.createElement(`canvas`);n.width=4,n.height=64;let c=n.getContext(`2d`),l=c.createLinearGradient(0,0,0,64);l.addColorStop(0,`rgba(0,0,0,.62)`),l.addColorStop(1,`rgba(0,0,0,0)`),c.fillStyle=l,c.fillRect(0,0,4,64);let u=new bl(n),d=(e,t,n,i)=>{let a=new U(new K(n,1.6),new H({map:u,transparent:!0,depthWrite:!1}));a.rotation.set(-Math.PI/2,0,i),a.position.set(e,.012,t),a.renderOrder=1,r.add(a)};d(0,o+.8,e+2,0),d(i+.8,(o+s)/2+1,t+4,-Math.PI/2),d(a-.8,(o+s)/2+1,t+4,Math.PI/2)}let b=[],x=[],S=new q({color:2761760,roughness:.55,metalness:.7}),C=Math.min(m-1.2,2.9);for(let[e,t]of n.torches||[[i+1,o+.2],[a-1,o+.2],[0,o+.2]]){let n=new gm(0xffa35a,16,12,1.5);n.position.set(e,C+.3,t+.8),r.add(n),b.push(n),Z(.12,.12,.5,S,e,C-.25,t+.1,r);let i=new U(new G(.2,.1,.22,10),S);i.position.set(e,C-.05,t+.35),r.add(i);let a=new U(new W(.3,.5,.06),S);a.position.set(e,C-.35,t-.02),r.add(a),e6(r,e,C,t+.38,.62,x);let o=Math.random()*9;x.push(e=>{let t=.85+.15*Math.sin(e*9+o)*Math.sin(e*13.7+o*2);n.intensity=16*t})}return{group:r,w:e,d:t,x0:i,x1:a,z0:o,z1:s,cols:[],lights:b,anim:x}}function n6(e,t,n,r=.55,i=4.2){let a=T3(0xd8ccbc,1),o=e.group,s=new U(new G(r,r*1.06,i-.9,16,1),a);s.position.set(t,i/2,n),o.add(s);for(let e=0;e<8;e++){let a=e/8*Math.PI*2,s=new U(new W(.05,i-1.1,.05),new q({color:5918792,roughness:1}));s.position.set(t+Math.cos(a)*r*.98,i/2,n+Math.sin(a)*r*.98),o.add(s)}Z(r*2.7,.3,r*2.7,a,t,.15,n,o),Z(r*2.3,.2,r*2.3,a,t,.4,n,o),Z(r*2.7,.32,r*2.7,a,t,i-.16,n,o),Z(r*2.3,.22,r*2.3,a,t,i-.42,n,o),e.cols.push({x0:t-r*1.2,x1:t+r*1.2,z0:n-r*1.2,z1:n+r*1.2})}function r6(e,t,n,r,i,a,o,s=!0){let c=new _i,l=T3(0xb8a898,1);for(let e of[-1,1])Z(.8,i,1,l,e*(r/2+.4),i/2,0,c),Z(1.1,.4,1.3,l,e*(r/2+.4),.2,0,c);Z(r+2,.9,1.2,l,0,i+.35,0,c),Z(r+2.4,.25,1.4,l,0,i+.9,0,c);let u=new U(new lf(.32),new H({color:o}));u.position.set(0,i+.35,.65),c.add(u);let d=new wf({uniforms:{uT:{value:0},uOn:{value:+!!s},uA:{value:new V(a)},uB:{value:new V(o)}},vertexShader:o4,fragmentShader:s4,transparent:!0,depthWrite:!1,side:2}),f=new U(new K(r,i),d);f.position.set(0,i/2,.05),c.add(f);let p=new gm(o,s?10:2,8,1.8);return p.position.set(0,i/2,1.4),c.add(p),c.position.set(t,0,n),e.group.add(c),e.anim.push(e=>{d.uniforms.uT.value=e,u.rotation.y=e,p.intensity=(d.uniforms.uOn.value>.5?10:2)*(.85+.15*Math.sin(e*3))}),e.cols.push({x0:t-r/2-.8,x1:t-r/2,z0:n-.5,z1:n+.5},{x0:t+r/2,x1:t+r/2+.8,z0:n-.5,z1:n+.5}),{group:c,mat:d}}function i6(e,t,n=3.4,r=4.4,i=7,a=0xa88bff){let o=e.group,s=e.z0,c=S3(0xbfb8d8,t),l=C3(0x9a94b8,t),u=new K(n+.4,i);u.rotateX(-Math.PI/2),u.translate(0,.01,s-.6-i/2),x3(u);let d=new U(u,c);o.add(d);for(let e of[-1,1]){let t=new U(new W(.6,r+.6,i),l);t.position.set(e*(n/2+.3),(r+.6)/2,s-.6-i/2),o.add(t)}let f=new U(new W(n+1.2,.4,i),l);f.position.set(0,r+.4,s-.6-i/2),o.add(f);let p=new U(new K(n,r),new H({color:new V(a).multiplyScalar(.6)}));p.position.set(0,r/2,s-.6-i+.02),o.add(p);let m=new gm(a,6,8,1.6);return m.position.set(0,r*.6,s-2.5),o.add(m),e6(o,-n/2+.1,2.6,s-2.2,.4,e.anim),e6(o,n/2-.1,2.6,s-2.2,.4,e.anim),{end:p,L:m}}var a6=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},o6=(e,t=!0)=>{let n=new bl(e);return n.colorSpace=gt,t&&(n.magFilter=o,n.minFilter=d),n.anisotropy=4,n},s6=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,c6=null;function l6(){if(c6)return c6;let[e,t]=a6(128,128),n=s6(5);for(let e=0;e<8;e++){let r=e*16,i=70+n()*30;t.fillStyle=`rgb(${i+30},${i*.62+12},${i*.36})`,t.fillRect(0,r,128,16);for(let e=0;e<40;e++)t.fillStyle=`rgba(40,20,8,${.08+n()*.12})`,t.fillRect(n()*128,r+n()*16,10+n()*40,1);t.fillStyle=`rgba(20,10,4,.75)`,t.fillRect(0,r+15,128,1),t.fillStyle=`rgba(255,220,170,.12)`,t.fillRect(0,r,128,1)}return c6=o6(e),c6.wrapS=c6.wrapT=r,c6}var u6=(e=0xffffff)=>new q({map:l6(),color:e,roughness:.75,bumpMap:l6(),bumpScale:.8}),d6=()=>new q({color:3814448,roughness:.45,metalness:.8}),f6=(e=2758656)=>new q({color:0xe0b050,roughness:.28,metalness:.95,emissive:e});function p6(){let[e,t]=a6(128,256),n=s6(11);for(let e=0;e<6;e++){let r=e*21.3,i=52+n()*18;t.fillStyle=`rgb(${i+22},${i*.55+8},${i*.32})`,t.fillRect(r,0,22,256);for(let e=0;e<60;e++)t.fillStyle=`rgba(20,8,2,${.1+n()*.15})`,t.fillRect(r+n()*21,n()*256,1,8+n()*40);t.fillStyle=`rgba(10,4,0,.8)`,t.fillRect(r+20,0,2,256)}for(let e of[28,120,214]){t.fillStyle=`#2a2622`,t.fillRect(0,e,128,16),t.fillStyle=`#5a5450`,t.fillRect(0,e,128,2),t.fillStyle=`#141210`,t.fillRect(0,e+14,128,2);for(let n=8;n<128;n+=20)t.fillStyle=`#8a8480`,t.beginPath(),t.arc(n,e+8,3,0,7),t.fill(),t.fillStyle=`#d0ccc8`,t.fillRect(n-1,e+6,1,1)}return t.strokeStyle=`rgba(0,0,0,.6)`,t.lineWidth=4,t.strokeRect(2,2,124,252),o6(e)}function m6(e,t){let[n,r]=a6(64,160),i=r.createLinearGradient(0,0,64,0);i.addColorStop(0,e),i.addColorStop(.5,`#ffffff22`),i.addColorStop(1,e),r.fillStyle=e,r.fillRect(0,0,64,140),r.fillStyle=`rgba(0,0,0,.18)`;for(let e=0;e<64;e+=8)r.fillRect(e,0,3,140);if(r.beginPath(),r.moveTo(0,140),r.lineTo(32,160),r.lineTo(64,140),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(0,138),r.lineTo(32,158),r.lineTo(64,138),r.lineTo(64,130),r.lineTo(0,130),r.fill(),r.fillStyle=`#e8c060`,r.fillRect(0,0,64,6),r.fillRect(0,0,3,140),r.fillRect(61,0,3,140),r.fillRect(0,124,64,3),r.fillStyle=`#f2cf72`,t===`tower`){r.fillRect(26,38,12,52),r.fillRect(22,34,20,6);for(let e=0;e<3;e++)r.fillRect(22+e*8,28,4,6);r.fillRect(20,88,24,6),r.fillStyle=`#2a1040`,r.fillRect(30,52,4,8),r.fillRect(30,70,4,8),r.fillStyle=`#f2cf72`,r.beginPath(),r.arc(32,20,5,0,7),r.fill()}else{r.beginPath();for(let e=0;e<10;e++){let t=-Math.PI/2+e*Math.PI/5,n=e%2?9:22;r.lineTo(32+Math.cos(t)*n,62+Math.sin(t)*n)}r.fill()}return o6(n)}function h6(){let[e,t]=a6(128,64),n=[`#7a3ae0`,`#e0a030`,`#3a8ae0`,`#c03a6a`,`#3ac0a0`,`#e0d060`];for(let e=0;e<9;e++){let r=Math.PI+e/9*Math.PI,i=Math.PI+(e+1)/9*Math.PI;t.fillStyle=n[e%n.length],t.beginPath(),t.moveTo(64,64),t.arc(64,64,62,r,i),t.fill()}t.fillStyle=`#ffe9a0`,t.beginPath(),t.arc(64,64,18,Math.PI,0),t.fill(),t.strokeStyle=`#1a1010`,t.lineWidth=3;for(let e=0;e<=9;e++){let n=Math.PI+e/9*Math.PI;t.beginPath(),t.moveTo(64,64),t.lineTo(64+Math.cos(n)*64,64+Math.sin(n)*64),t.stroke()}for(let e of[18,40,62])t.beginPath(),t.arc(64,64,e,Math.PI,0),t.stroke();return o6(e,!1)}function g6(e,t=256,n=64,r=`#f6e2a8`,i=`rgba(40,24,12,.0)`){let[a,o]=a6(t,n);return o.fillStyle=i,o.fillRect(0,0,t,n),o.font=`bold ${Math.floor(n*.56)}px "DotGothic16", sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=`rgba(0,0,0,.6)`,o.fillText(e,t/2+2,n/2+3),o.fillStyle=r,o.fillText(e,t/2,n/2+1),o6(a,!1)}function _6(e=`#9ff4ff`){let[t,n]=a6(512,512);n.translate(256,256),n.strokeStyle=e,n.fillStyle=e,n.lineWidth=6,n.beginPath(),n.arc(0,0,240,0,7),n.stroke(),n.lineWidth=3,n.beginPath(),n.arc(0,0,200,0,7),n.stroke();let r=s6(9);for(let e=0;e<24;e++){n.save(),n.rotate(e/24*Math.PI*2),n.translate(0,-220),n.lineWidth=3,n.beginPath();for(let e=0;e<3;e++)n.moveTo((r()-.5)*22,(r()-.5)*22),n.lineTo((r()-.5)*22,(r()-.5)*22);n.stroke(),n.restore()}for(let e=0;e<6;e++)n.save(),n.rotate(e/6*Math.PI*2),n.beginPath(),n.moveTo(0,-200),n.lineTo(173,100),n.stroke(),n.restore();return o6(t,!1)}var v6=`uniform float uT;uniform vec3 uCol;varying vec2 vUv;${a4}
void main(){float e=smoothstep(0.0,0.25,vUv.x)*smoothstep(1.0,0.75,vUv.x);float f=smoothstep(0.0,0.6,vUv.y)*0.7+0.3*vUv.y;float n=fbm(vec2(vUv.x*3.0+uT*0.1,vUv.y*1.5-uT*0.05));gl_FragColor=vec4(uCol,e*f*(0.10+0.12*n));}`;function y6(e,t,n,r,i){let a=new wf({uniforms:{uT:{value:0},uCol:{value:new V(i)}},vertexShader:o4,fragmentShader:v6,transparent:!0,depthWrite:!1,blending:2,side:2}),o=t.distanceTo(n),s=new K(r,o);s.translate(0,-o/2,0);let c=new U(s,a);return c.position.copy(t),c.lookAt(n),c.rotateX(-Math.PI/2),c.renderOrder=8,e.group.add(c),e.anim.push(e=>{a.uniforms.uT.value=e}),c}function b6(e,t,n,r=0xffe2b0,i=18){let a=new V(r),o=0;e.anim.push((e,r)=>{for(o+=r*i;o>1;)o--,t.p.emit({x:n[0]+Math.random()*(n[1]-n[0]),y:.3+Math.random()*4.5,z:n[2]+Math.random()*(n[3]-n[2]),vx:(Math.random()-.5)*.15,vy:.05+Math.random()*.12,vz:(Math.random()-.5)*.15,c:a,s:.06+Math.random()*.07,life:3+Math.random()*3,drag:.1})})}function x6(e,t,n,r,i=0xff9a3a){let a=d6(),o=e.group;for(let e=0;e<3;e++){let t=e/3*Math.PI*2,i=new U(new G(.05,.06,1.3,6),a);i.position.set(n+Math.cos(t)*.32,.62,r+Math.sin(t)*.32),i.rotation.set(Math.sin(t)*.25,0,-Math.cos(t)*.25),o.add(i)}let s=new U(new G(.62,.34,.42,14,1,!0),a);s.position.set(n,1.38,r),o.add(s);let c=new U(new mf(.62,.06,6,20),f6());c.rotation.x=Math.PI/2,c.position.set(n,1.59,r),o.add(c);let l=new U(new wl(.56,14),new H({color:0xff6a20}));l.rotation.x=-Math.PI/2,l.position.set(n,1.52,r),o.add(l),e6(o,n,1.5,r,1.1,e.anim),e6(o,n-.22,1.5,r+.05,.8,e.anim),e6(o,n+.24,1.5,r-.02,.75,e.anim);let u=new gm(i,26,13,1.5);u.position.set(n,2.4,r+.3),o.add(u);let d=new V(0xffb050),f=new V(0xff6020),p=0;e.anim.push((e,i)=>{for(u.intensity=26*(.85+.15*Math.sin(e*11+n)*Math.sin(e*7.3)),p+=i*14;p>1;)p--,t.p.emit({x:n+(Math.random()-.5)*.6,y:1.8,z:r+(Math.random()-.5)*.6,vx:(Math.random()-.5)*.4,vy:1.4+Math.random()*1.6,vz:(Math.random()-.5)*.4,c:Math.random()<.5?d:f,s:.12+Math.random()*.1,life:.7+Math.random()*.6,drag:.6})}),e.cols.push({x0:n-.65,x1:n+.65,z0:r-.65,z1:r+.65})}function S6(e,t,n,r,i,a){let o=m6(i,a),s=new U(new K(1.3,3.25,1,6),new q({map:o,transparent:!0,alphaTest:.5,roughness:.9,side:2}));s.geometry.translate(0,-1.62,0),s.position.set(t,n,r),e.group.add(s);let c=new U(new G(.04,.04,1.6,6),f6());c.rotation.z=Math.PI/2,c.position.set(t,n+.02,r+.03),e.group.add(c);for(let i of[-1,1]){let a=new U(new pf(.07,8,6),f6());a.position.set(t+i*.82,n+.02,r+.03),e.group.add(a)}let l=Math.random()*6;for(let i of[-1,1])Z(.08,.08,.34,f6(),t+i*.7,n+.02,r-.17,e.group);e.anim.push(e=>{s.rotation.x=.04+Math.max(0,Math.sin(e*.9+l))*.05,s.rotation.y=Math.sin(e*.6+l)*.02})}function C6(e,t){let n=e.z0,r=e.group,i=T3(0xcfc0ac,1),a=T3(0xa89880,1);Z(11,.12,5,a,0,.06,n+2.5,r),Z(9.6,.3,3.8,i,0,.15,n+1.9,r),Z(8.2,.5,2.6,a,0,.25,n+1.3,r);let o=f6(3809280);for(let[e,t,i]of[[11,n+5,.13],[9.6,n+3.8,.31],[8.2,n+2.6,.51]])Z(e,.04,.08,o,0,i,t,r);for(let t of[-1,1]){let o=t*4.8,s=n+1.4,c=new U(new G(.62,.68,6.6,18),i);c.position.set(o,3.8,s),r.add(c),Z(1.8,.5,1.8,a,o,.75,s,r),Z(1.6,.3,1.6,i,o,1.1,s,r),Z(1.9,.45,1.9,a,o,7.2,s,r),Z(1.6,.25,1.6,i,o,6.9,s,r);for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=new U(new W(.07,6.2,.07),new q({color:4866104,roughness:1}));n.position.set(o+Math.cos(t)*.64,3.8,s+Math.sin(t)*.64),r.add(n)}e.cols.push({x0:o-.9,x1:o+.9,z0:s-.9,z1:s+.9})}let s=n+.55,c=2.7,l=4.6;for(let e of[-1,1])Z(1,l,1.4,i,e*3.2,2.8,s,r);for(let e=0;e<11;e++){let t=e/11*Math.PI,n=(e+1)/11*Math.PI,a=(t+n)/2,o=new U(new W(1,3.2*(n-t)-.04,1.45),e===5?T3(0xe8d8c0,1):i);o.position.set(Math.cos(a)*6.4/2,5.1+Math.sin(a)*6.4/2,s),o.rotation.z=a,r.add(o)}Z(1,1.2,1.6,T3(0xf0e0c8,1),0,8.4,s+.05,r);let u=new U(new lf(.3),new H({color:0xc89aff}));u.position.set(0,8.4,s+.9),r.add(u);let d=new U(new wl(c,24,0,Math.PI),new H({map:h6(),color:0xc8b8d8}));d.position.set(0,5.1,s-.3),r.add(d);{let t=T3(0x9a8e80,1),i=T3(5918792,1),a=n-1.2,o=.75,s=7.2;for(let e=0;e<8;e++){let n=.5+(e+1)*.34;Z(5.6000000000000005,n,.77,e%2?t:i,0,n/2,a-.4-e*o,r).material.color.multiplyScalar(Math.max(.45,1-e*.06)),Z(5.6000000000000005,.05,.06,f6(),0,n+.02,a-.4-e*o+o/2,r)}for(let e of[-1,1])Z(.6,5.2,s,i,e*3,2.6,a-s/2,r);Z(6.6000000000000005,.3,s,i,0,5.05,a-s/2,r);let l=new U(new K(c*2,2.6),new H({color:0xfff0c8}));l.position.set(0,4.42,a-s+.05),r.add(l);let u=new U(new K(c*2,5),new H({color:0xffd890,transparent:!0,opacity:.18,blending:2,depthWrite:!1}));u.position.set(0,2.8,a-2.2),r.add(u);for(let t of[-1,1])e6(r,t*2.6,2.8,a-1.8,.45,e.anim);let d=new gm(0xffb060,8,7,1.6);d.position.set(0,3,a-2),r.add(d);let f=new gm(0xffe8b0,16,10,1.4);f.position.set(0,3.2,a-s+1.5),r.add(f),Z(7.4,2.2,1.2,T3(0xb8a898,1),0,6.4,a+.1,r)}let f=new q({map:p6(),roughness:.7,metalness:.1}),p=[];for(let e of[-1,1]){let t=new _i;t.position.set(e*c,.5,s-.2);let n=new U(new W(c,l,.28),[d6(),d6(),d6(),d6(),f,f]);n.position.set(-e*c/2,l/2,0),t.add(n);let i=new U(new mf(.28,.06,8,18),o);i.position.set(-e*2.25,l*.45,.2),t.add(i);let a=new U(new G(.16,.16,.1,10),o);a.rotation.x=Math.PI/2,a.position.set(-e*2.25,2.3699999999999997,.18),t.add(a);for(let n of[.5,4.1]){let r=new U(new W(1.2,.22,.06),d6());r.position.set(-e*.6,n,.17),t.add(r)}t.rotation.y=-e*.7,r.add(t),p.push(t)}let m=new gm(0xffd08a,0,14,1.4);return m.position.set(0,2.6,s+2),r.add(m),e.anim.push(e=>{u.rotation.y=e}),e.cols.push({x0:-5.6,x1:5.6,z0:n-.5,z1:n+2.7}),{open:n=>{let r=0,i=new V(0xffe6b0);e.anim.push((e,a)=>{r+=a;let o=Math.min(1,r/1.4),c=1-(1-o)**3;p[0].rotation.y=.7+c*.8,p[1].rotation.y=-.7-c*.8,m.intensity=c*40;for(let e=0;e<4;e++)t.p.emit({x:(Math.random()-.5)*5,y:.6+Math.random()*4,z:s,vz:2+Math.random()*2,vy:Math.random(),c:i,s:.12,life:.8,drag:.5});o>=1&&r<9&&(r=99,n())})}}}var w6=`uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;void main(){vec2 d=vUv-0.5;float a=uT*0.3;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec4 c=texture2D(map,m*d+0.5);float pul=0.7+0.3*sin(uT*2.0);gl_FragColor=vec4(c.rgb*vec3(1.0,0.6,1.4)*1.6*pul,c.a*0.9*uOn);}`;function T6(e,t,n,r,i,a,o){let s=e.group,c=T3(0xb0a494,1),l=T3(5918792,1);for(let[e,t,o,c]of[[n-i/2-.25,r,.5,a],[n+i/2+.25,r,.5,a],[n,r-a/2-.25,i+1,.5]])Z(o,4.2,c,l,e,-2.1,t,s,.7);for(let e=0;e<8;e++){let t=a/8;Z(i-.05,.3,t+.02,e%2?c:l,n,-.2-e*.48,r+a/2-t*(e+.5),s).material.color.multiplyScalar(1-e*.09)}let u=new U(new K(i+1,a+1),new H({color:328458}));u.rotation.x=-Math.PI/2,u.position.set(n,-4.2+.1,r),s.add(u);let d=new U(new K(i,a),new wf({uniforms:{uT:{value:0}},vertexShader:o4,fragmentShader:`uniform float uT;varying vec2 vUv;${a4}void main(){float n=fbm(vUv*3.0+vec2(uT*0.1,uT*0.05));float y=vUv.y;gl_FragColor=vec4(vec3(0.08,0.03,0.14)*(0.6+n),smoothstep(0.95,0.1,y)*0.88);}`,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(n,-.6,r),s.add(d),e.anim.push(e=>{d.material.uniforms.uT.value=e});let f=T3(0xd8ccb8,1);for(let[e,t,o,c]of[[n-i/2-.35,r,.7,a+1.4],[n+i/2+.35,r,.7,a+1.4],[n,r-a/2-.35,i,.7]])Z(o,.45,c,f,e,.22,t,s),Z(o+.1,.1,c+.1,f6(),e,.47,t,s);Z(i+1.4,.12,.5,f,n,.06,r+a/2+.25,s);let p=[];for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let o=n+e*(i/2+.35),c=r+t*(a/2+.35);Z(.5,1.2,.5,f,o,.6,c,s);let l=new U(new pf(.24,10,8),f6());l.position.set(o,1.35,c),s.add(l),p.push(new B(o,1.05,c))}let m=d6(),h=(e,t)=>{for(let n=0;n<=14;n++){let r=n/14,i=e.clone().lerp(t,r);i.y-=Math.sin(r*Math.PI)*.45;let a=new U(new mf(.07,.022,4,8),m);a.position.copy(i),a.rotation.y=Math.atan2(t.x-e.x,t.z-e.z)+n%2*Math.PI/2,s.add(a)}};h(p[0],p[1]),h(p[0],p[2]),h(p[1],p[3]);let g=new gm(o?0xb060ff:6994175,o?8:12,7,1.6);g.position.set(n,.8,r),s.add(g);let _=new V(o?0x9a5aff:8044799),v=0;if(e.anim.push((e,s)=>{for(g.intensity=(o?8:12)*(.8+.2*Math.sin(e*2.2)),v+=s*8;v>1;)v--,t.p.emit({x:n+(Math.random()-.5)*i,y:-.5,z:r+(Math.random()-.5)*a,vy:.4+Math.random()*.6,c:_,s:.12+Math.random()*.12,life:2,drag:.3})}),o){let t=new _i;for(let e=-4;e<=4;e++){let o=new U(new W(.1,.1,a+.3),m);o.position.set(n+e*i/9,.12,r),t.add(o)}for(let e=-4;e<=4;e++){let o=new U(new W(i+.3,.1,.1),m);o.position.set(n,.14,r+e*a/9),t.add(o)}s.add(t);let o=new U(new K(Math.min(i,a)*1.05,Math.min(i,a)*1.05),new wf({uniforms:{uT:{value:0},uOn:{value:1},map:{value:_6(`#ffffff`)}},vertexShader:o4,fragmentShader:w6,transparent:!0,depthWrite:!1,blending:2}));o.rotation.x=-Math.PI/2,o.position.set(n,.22,r),s.add(o),e.anim.push(e=>{o.material.uniforms.uT.value=e});let c=new _i,l=new U(new W(.5,.42,.2),f6(4860416));c.add(l);let u=new U(new mf(.17,.05,6,14,Math.PI),d6());u.position.y=.2,c.add(u);let d=new U(new W(.06,.14,.03),new H({color:1050632}));d.position.set(0,-.03,.11),c.add(d),c.position.set(n,.45,r+a/2+.1),s.add(c),e.anim.push(e=>{c.rotation.z=Math.sin(e*1.6)*.06})}e.cols.push({x0:n-i/2-.7,x1:n+i/2+.7,z0:r-a/2-.7,z1:r+a/2+.2})}var E6=`uniform float uT,uOn;varying vec2 vUv;${a4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;if(r>1.0)discard;float a=atan(d.y,d.x);float sw=fbm(vec2(a*1.6+r*4.0-uT*1.4,r*3.0-uT*0.6));float sw2=fbm(vec2(a*3.0-r*2.0+uT*0.8,r*6.0));
 vec3 deep=vec3(0.02,0.06,0.18),mid=vec3(0.1,0.55,0.95),hi=vec3(0.75,1.0,1.0);vec3 c=mix(deep,mid,smoothstep(0.3,0.8,sw));c=mix(c,hi,smoothstep(0.72,0.95,sw2)*0.8);
 float stars=step(0.985,fract(sin(dot(floor(vUv*80.0),vec2(12.9,78.2)))*43758.5));c+=stars*vec3(1.0)*(1.0-r);
 c+=smoothstep(0.75,1.0,r)*mid*1.4;c*=mix(0.15,1.0,uOn);gl_FragColor=vec4(c,mix(0.6,1.0,uOn));}`;function eb(e,t,n,r,i){let a=e.group,o=T3(0xc0b8b0,1),s=new U(new G(3,3.2,.3,32),o);s.position.set(n,.15,r),a.add(s);let c=new U(new G(2.3,2.5,.3,32),o);c.position.set(n,.42,r),a.add(c);for(let[e,t]of[[3,.31],[2.3,.58]]){let o=new U(new mf(e,.05,6,48),f6(i?2121840:1052688));o.rotation.x=Math.PI/2,o.position.set(n,t,r),a.add(o)}let l=new U(new K(4.4,4.4),new wf({uniforms:{uT:{value:0},uOn:{value:i?1:.25},map:{value:_6(`#9ff4ff`)}},vertexShader:o4,fragmentShader:`uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;void main(){vec2 d=vUv-0.5;float a=-uT*0.2;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec4 c=texture2D(map,m*d+0.5);gl_FragColor=vec4(c.rgb*vec3(0.6,1.2,1.4)*1.4,c.a*uOn);}`,transparent:!0,depthWrite:!1,blending:2}));l.rotation.x=-Math.PI/2,l.position.set(n,.6,r),a.add(l);let u=3.4,d=2.35,f=new _i;f.position.set(n,u,r),a.add(f);let p=[],m=new q({color:8057087,emissive:i?3854591:663600,emissiveIntensity:i?1.4:.5});for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new U(new W(.62,.78,.7),T3(0xd0c8c0,1));if(n.position.set(Math.cos(t)*d,Math.sin(t)*d,0),n.rotation.z=t,f.add(n),p.push(n),e%2==0){let e=new U(new W(.24,.3,.05),m);e.position.set(0,0,.37),n.add(e)}}let h=new U(new mf(1.9000000000000001,.05,6,64),new H({color:i?0xaaf6ff:3166304}));f.add(h);let g=new U(new wl(1.9300000000000002,48),new wf({uniforms:{uT:{value:0},uOn:{value:+!!i}},vertexShader:o4,fragmentShader:E6,transparent:!0,depthWrite:!1}));f.add(g);let _=new U(new uf(2.85,3.3,64),new wf({uniforms:{uT:{value:0},map:{value:_6(`#9ff4ff`)},uOn:{value:i?1:.2}},vertexShader:o4,fragmentShader:`uniform float uT,uOn;uniform sampler2D map;varying vec2 vUv;varying vec3 vL;void main(){float a=atan(vL.y,vL.x)+uT*0.25;float r=length(vL.xy);float s=step(0.5,fract(a*24.0/6.2832))*0.6+0.4;float e=smoothstep(0.0,0.08,abs(r-${3.075.toFixed(3)})-0.0);gl_FragColor=vec4(vec3(0.5,1.0,1.1)*1.5,(1.0-smoothstep(0.12,0.22,abs(r-${3.075.toFixed(3)})))*s*0.7*uOn);}`,transparent:!0,depthWrite:!1,blending:2,side:2}));_.position.z=-.05,f.add(_);let v=[];for(let e=0;e<9;e++){let e=new U(new eu(.16+Math.random()*.16,0),T3(0xb8b0a8,1));a.add(e),v.push({m:e,a:Math.random()*6.28,r:3.1+Math.random()*.8,y:1+Math.random()*4.5,s:.2+Math.random()*.3})}let y=new gm(5953791,i?22:3,12,1.5);y.position.set(n,u,r+1.6),a.add(y);let b=new V(9105663),x=new V(0xffffff),S=0;if(e.anim.push((e,a)=>{f.position.y=i?u+Math.sin(e*.9)*.12:2.2,f.rotation.z=i?e*.12:.3,p.forEach((t,n)=>{let r=n/16*Math.PI*2,a=i?.06*Math.sin(e*1.4+n):0;t.position.set(Math.cos(r)*(d+a),Math.sin(r)*(d+a),i?Math.sin(e+n*.7)*.05:0),i||(t.position.y=Math.sin(r)*d-Math.max(0,Math.sin(r))*0)}),g.material.uniforms.uT.value=e,_.material.uniforms.uT.value=e,l.material.uniforms.uT.value=e;for(let t of v)t.a+=a*t.s*(i?1:.2),t.m.position.set(n+Math.cos(t.a)*t.r,i?t.y+Math.sin(e+t.a*3)*.3:.2+t.y*.03,r+Math.sin(t.a)*t.r*.5),t.m.rotation.set(e*t.s,e*t.s*1.3,0);if(y.intensity=(i?22:3)*(.85+.15*Math.sin(e*2.5)),i)for(S+=a*22;S>1;){S--;let e=Math.random()*6.28,i=Math.random()*1.85;t.p.emit({x:n+Math.cos(e)*i,y:f.position.y+Math.sin(e)*i,z:r+.1,vz:.6+Math.random(),vy:(Math.random()-.3)*.5,c:Math.random()<.2?x:b,s:.08+Math.random()*.1,life:1.4,drag:.4})}}),!i){let e=d6();for(let t of[-1,1]){let i=new B(n-2.6,2.8+t*.8-1.2,r+.5),o=new B(n+2.6,2.8-t*.8-1.2,r+.5);for(let t=0;t<=18;t++){let n=i.clone().lerp(o,t/18),r=new U(new mf(.08,.025,4,8),e);r.position.copy(n),r.rotation.set(0,t%2*Math.PI/2,Math.atan2(o.y-i.y,o.x-i.x)),a.add(r)}}}e.cols.push({x0:n-3,x1:n+3,z0:r-2.6,z1:r+2.4})}function tb(e,t,n,r){let i=e.group,a=u6(0xc08a5a);{let e=new gm(0xffd8a0,4,4,1.6);e.position.set(t-1.2,2.6,n),i.add(e)}Z(1.1,3.6,4.6,a,t,1.8,n,i,1),Z(1.3,.25,4.9,f6(),t,3.7,n,i),Z(1.25,.3,4.8,a,t,.15,n,i);for(let e of[1,2,3])Z(1,.08,4.4,u6(0xa87050),t-.1,e,n,i);let o=new U(new K(4.3,3.2),new q({color:3807786,roughness:1}));o.rotation.y=-Math.PI/2,o.position.set(t+.4,1.9,n),i.add(o),r.forEach((e,r)=>{let a=t-.15,o=n-1.5+r%3*1.5,s=1.04+Math.floor(r/3)*1,c=e?f6(5912576):new q({color:3816004,roughness:.8}),l=new U(new G(.22,.08,.36,12),c);l.position.set(a,s+.42,o),i.add(l);let u=new U(new G(.04,.04,.16,6),c);u.position.set(a,s+.17,o),i.add(u);let d=new U(new G(.16,.18,.08,10),c);d.position.set(a,s+.05,o),i.add(d);for(let e of[-1,1]){let t=new U(new mf(.1,.025,4,10,Math.PI),c);t.position.set(a,s+.45,o+e*.24),t.rotation.set(0,Math.PI/2,e*-Math.PI/2),i.add(t)}if(e){let e=new gm(0xffd070,2.2,2.2,2);e.position.set(a-.4,s+.6,o),i.add(e)}}),e.cols.push({x0:t-.6,x1:t+.6,z0:n-2.4,z1:n+2.4})}function nb(e,t,n){let r=e4.sheets.guide,i=r.layout,a=new i4(r,e.group,.82,{idle:i.idle_f.map(e=>[e,260]),talk:i.talk_f.map(e=>[e,160]),idle_s:i.idle_s.map(e=>[e,260])});a.play(`idle`),a.place(t,0,n,!1);let o=new gm(0xffc870,5,4,1.8);return o.position.set(t-.7,2.1,n+.5),e.group.add(o),e.anim.push((e,t)=>{a.update(t),o.intensity=5*(.85+.15*Math.sin(e*8)*Math.sin(e*5.3))}),e.cols.push({x0:t-.5,x1:t+.5,z0:n-.4,z1:n+.4}),a}function rb(e){e.group.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;n.isMeshStandardMaterial&&!n.transparent&&(t.receiveShadow=!0,t.geometry.parameters,t.castShadow=!(t.geometry.type===`ShapeGeometry`||t.geometry.type===`PlaneGeometry`&&t.rotation.x!==0))})}function ib(e,t){let n=-10.5,r=-3.6,i=3.2,a=4.4,s=t6(32,22,{set:`lobby`,tint:0xfff2e4,wallTint:0xf2e6d8,amb:.5,wallH:7.5,sideH:3.2,shadow:!0,nscale:2.6,gap:{x0:-2.7,x1:2.7,y1:5.1},torches:[[-14.6,-13],[14.6,-13],[-9.3,-13],[9.3,-13]],holes:[{x:n,z:r,w:i,d:a}]});for(let e of[-1,1])for(let t of[-9.5,-2.2])n6(s,e*14.4,t,.55,7.5);for(let e of[-1,1]){let t=e*11.9,n=new U(new K(1.4,2.6),new H({color:0xbfd8ff}));n.position.set(t,5.6,s.z0+.02),s.group.add(n);let r=new U(new wl(.7,16,0,Math.PI),new H({color:0xd8e8ff}));r.position.set(t,6.9,s.z0+.02),s.group.add(r);for(let e of[-.78,.78])Z(.22,3.4,.3,T3(0xd8ccb8,1),t+e,5.8,s.z0+.1,s.group);Z(1.9,.25,.4,T3(0xd8ccb8,1),t,4.25,s.z0+.15,s.group),Z(.08,2.6,.06,d6(),t,5.6,s.z0+.06,s.group),y6(s,new B(t,6.2,s.z0+.2),new B(t-e*2.2,0,s.z0+6.5),1.6,0xcfe0ff)}let c=C6(s,e);x6(s,e,-6.6,s.z0+3.4),x6(s,e,6.6,s.z0+3.4),S6(s,-7.6,6.6,s.z0+.34,`#4a2a7a`,`tower`),S6(s,7.6,6.6,s.z0+.34,`#4a2a7a`,`tower`),T6(s,e,n,r,i,a,!t.hasKey),eb(s,e,10.6,-5.2,t.firstClear),tb(s,15.2,2.4,t.trophies);let l=nb(s,-4.4,-1.2);{let e=new em().load(`/Tower-of-Time-Killing2/ui/portrait_exhero.png`);e.colorSpace=gt,e.magFilter=o;let t=new _i,n=f6(2758656),r=new U(new K(1.5,1.9),new q({map:e,roughness:.9}));t.add(r);for(let[e,r,i,a]of[[1.8,.16,0,1.03],[1.8,.16,0,-1.03],[.16,2.2,.9,0],[.16,2.2,-.9,0]]){let o=new U(new W(e,r,.12),n);o.position.set(i,a,.04),t.add(o)}let i=new U(new K(1.4,.26),new H({map:g6(`頂に立った者`,256,48,`#f6e2a8`,`rgba(40,24,12,.9)`),transparent:!0}));i.position.set(0,-1.3,.02),t.add(i),t.rotation.y=Math.PI/2,t.position.set(-15.95,1.95,2.4),s.group.add(t);let a=new gm(0xffd8a0,3,4,1.6);a.position.set(-14.8,2.6,2.4),s.group.add(a)}let u=u6(0x9a6a40);for(let[e,t,n]of[[-14.8,6.4,.9],[-13.7,6.9,.7],[14.6,6.6,.8]])Z(n,n,n,u,e,n/2,t,s.group,1.2);for(let[e,t]of[[-14.9,4.9],[13.6,7.2]]){let n=new U(new G(.42,.38,1,14),u);n.position.set(e,.5,t),s.group.add(n);for(let n of[.22,.78]){let r=new U(new mf(.42,.03,4,16),d6());r.rotation.x=Math.PI/2,r.position.set(e,n,t),s.group.add(r)}s.cols.push({x0:e-.45,x1:e+.45,z0:t-.45,z1:t+.45})}return s.cols.push({x0:-15.4,x1:-13.2,z0:5.8,z1:7.4},{x0:14.1,x1:15.1,z0:6.1,z1:7.1}),b6(s,e,[-15,15,-12,8]),rb(s),{R:s,door:c,guide:l}}var ab=[`sword`,`dagger`,`spear`,`bow`,`gadget`,`hammer`,`staff`,`brush`];function ob(e){let t=new _i,n=new q({color:0xdfe6f0,metalness:.95,roughness:.22}),r=f6(),i=u6(9067056),a=new q({color:2761256,roughness:.6}),o=(e,n,r,i,a=0,o=0)=>{let s=new U(e,n);return s.position.set(r,i,a),s.rotation.z=o,t.add(s),s};if(e===`sword`&&(o(new W(.12,1.05,.03),n,0,.95),o(new Tl(.085,.18,4),n,0,1.56).rotation.y=Math.PI/4,o(new W(.46,.07,.08),r,0,.4),o(new G(.04,.04,.3,8),a,0,.22),o(new pf(.06,8,6),r,0,.05)),e===`dagger`)for(let e of[-1,1]){let i=new _i,o=new U(new W(.09,.55,.025),n);o.position.y=.55,i.add(o);let s=new U(new W(.26,.05,.06),r);s.position.y=.27,i.add(s);let c=new U(new G(.03,.03,.22,6),a);c.position.y=.14,i.add(c),i.rotation.z=e*.35,i.position.set(e*.12,.1,0),t.add(i)}if(e===`spear`&&(o(new G(.035,.035,1.9,8),i,0,.95),o(new Tl(.09,.4,4),n,0,2.1),o(new mf(.06,.02,4,10),r,0,1.88).rotation.x=Math.PI/2,o(new W(.04,.2,.12),new q({color:0xc02a3a}),.04,1.75)),e===`bow`){let e=new U(new mf(.7,.035,6,24,Math.PI),i);e.rotation.z=-Math.PI/2,e.position.set(-.05,.95,0),t.add(e),o(new G(.008,.008,1.4,4),new H({color:0xf0e8d0}),-.05,.95),o(new W(.08,.2,.06),r,.63,.95)}if(e===`gadget`){o(new W(.34,.3,.26),new q({color:9071162,metalness:.7,roughness:.35}),0,.8),o(new G(.06,.07,.5,10),n,0,1.15);let e=o(new mf(.17,.04,4,8),r,.2,.82);e.rotation.y=Math.PI/2,o(new pf(.06,8,6),new H({color:7008511}),0,1.42),o(new G(.03,.03,.5,6),i,0,.4)}if(e===`hammer`){o(new G(.045,.045,1.4,8),i,0,.7),o(new W(.62,.34,.34),new q({color:9080472,metalness:.9,roughness:.35}),0,1.45);for(let e of[-1,1])o(new W(.06,.38,.38),r,e*.3,1.45)}if(e===`staff`){o(new G(.04,.05,1.7,8),i,0,.85);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=o(new Tl(.03,.3,4),r,Math.cos(t)*.1,1.8,Math.sin(t)*.1);n.rotation.z=-Math.cos(t)*.4}o(new pf(.13,12,10),new H({color:0xc08aff}),0,1.86)}e===`brush`&&(o(new G(.04,.04,1.2,8),new q({color:0x9a2a2a,roughness:.4}),0,.75),o(new G(.055,.045,.12,8),r,0,1.38),o(new Tl(.08,.34,10),new q({color:1578010,roughness:.9}),0,1.6).rotation.x=Math.PI,o(new mf(.05,.012,4,8),r,0,.14));let s=i,c=n,l=r;if(e===`katana`&&(o(new W(.06,1.1,.02),c,.03,1).rotation.z=-.06,o(new G(.1,.1,.03,10),l,0,.42),o(new G(.035,.035,.34,8),a,0,.24)),e===`axe`&&(o(new G(.045,.05,1.5,8),s,0,.75),o(new G(.34,.34,.06,16,1,!1,0,Math.PI),c,.05,1.35).rotation.set(Math.PI/2,0,Math.PI/2)),e===`scythe`){o(new G(.04,.04,1.9,8),s,0,.95);let e=o(new mf(.45,.05,4,16,Math.PI*.8),c,-.4,1.85);e.rotation.z=Math.PI*.1}if(e===`whip`){for(let e=0;e<10;e++)o(new pf(.04,6,4),new q({color:6961690}),Math.sin(e*.6)*.25,.3+e*.12);o(new G(.04,.04,.3,6),l,0,.15)}if(e===`fist`)for(let e of[-.15,.15])o(new W(.2,.22,.2),new q({color:9067066,metalness:.4}),e,.9),o(new W(.22,.06,.22),l,e,1.02);if(e===`chakram`){o(new mf(.32,.05,6,24),c,0,1);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;o(new Tl(.05,.14,4),c,Math.cos(t)*.38,1+Math.sin(t)*.38).rotation.z=t-Math.PI/2}}if(e===`tome`&&(o(new W(.4,.52,.1),new q({color:2767498}),0,.95),o(new W(.42,.1,.12),l,0,.95),o(new pf(.05,8,6),new H({color:0x9ad0ff}),0,1.3)),e===`fan`){let e=o(new wl(.5,16,Math.PI*.2,Math.PI*.6),new q({color:3836522,side:2}),0,.75);e.rotation.y=Math.PI/2,o(new G(.03,.03,.3,6),a,0,.6)}if(e===`gunlance`&&(o(new G(.07,.06,1.6,10),c,0,.9),o(new Tl(.1,.4,6),c,0,1.9),o(new W(.24,.3,.2),new q({color:9067050,metalness:.6}),0,.55)),e===`kusari`){o(new G(.03,.03,.5,6),s,-.2,.6);let e=o(new mf(.18,.025,4,10,Math.PI),c,-.2,.9);e.rotation.z=Math.PI/2;for(let e=0;e<8;e++)o(new mf(.03,.01,4,6),c,-.1+e*.05,.5-e*.03);o(new pf(.07,8,6),c,.3,.3)}if(e===`shield`&&(o(new W(.7,1.1,.1),new q({color:5925530,metalness:.6,roughness:.4}),0,.8),o(new W(.74,.06,.12),l,0,1.3),o(new G(.1,.1,.05,12),l,0,.85,.06).rotation.x=Math.PI/2),e===`umbrella`&&(o(new G(.025,.025,1.5,6),s,0,.75),o(new Tl(.16,.7,10,1,!0),new q({color:0xd04a6a,side:2}),0,1.3)),e===`bell`){o(new G(.03,.03,1.5,6),new q({color:0xc02a2a}),0,.75);for(let e of[-1,0,1])o(new pf(.08,10,8),l,e*.14,1.55-Math.abs(e)*.1)}if(e===`harp`){let e=o(new mf(.35,.04,6,16,Math.PI*1.3),l,0,1);e.rotation.z=-Math.PI*.15;for(let e=0;e<5;e++)o(new G(.006,.006,.5-e*.06,4),new H({color:0xfff0d0}),-.15+e*.08,.95)}if(e===`boomerang`)for(let e of[-1,1]){let t=o(new W(.5,.1,.03),new q({color:0xc89a5a}),e*.17,1);t.rotation.z=e*.5}return e===`hero`&&(o(new W(.15,1.2,.03),new q({color:0xfff6d0,emissive:6969888,metalness:.8,roughness:.2}),0,1.05),o(new W(.55,.08,.1),l,0,.42),o(new lf(.07),new H({color:0x9ae8ff}),0,.42,.06),o(new G(.04,.04,.32,8),a,0,.22)),t}function sb(e,t,n=ab){let r=t6(26,16,{set:`train`,tint:0xfff0e0,wallTint:0xfff4ea,amb:.75,wallH:5,sideH:2.6,shadow:!0,nscale:2.4,torches:[[-10,-10],[-4,-10],[5.925,-10]]}),i=r.group,a=u6(0x9a6a40),o=[],s=n;Math.min(1.75,14/Math.max(1,s.length)),s.forEach((e,n)=>{let c=s.length>8?Math.floor(n/Math.ceil(s.length/2)):0,l=-1.2+(s.length>8?n%Math.ceil(s.length/2):n)*(s.length>8?14/Math.ceil(s.length/2):1.75),u=r.z0+1.1+c*2.6;Z(1.4,.14,.7,a,l,.07,u,i,1.5);for(let e of[-1,1])Z(.12,2.4,.12,a,l+e*.62,1.2,u-.15,i,1.5);Z(1.4,.12,.14,a,l,2.35,u-.15,i,1.5),Z(1.4,.1,.14,a,l,1.1,u-.15,i,1.5);let d=ob(e);d.position.set(l,.15,u+.05),d.scale.setScalar(e===`spear`?.95:1.05),i.add(d);let f=new U(new K(1.3,.34),new H({map:g6(t[e]||e,256,64),transparent:!0}));f.position.set(l,.45,u+.4),f.rotation.x=-.5,i.add(f);let p=new gm(0xffe0a0,2.5,3.2,1.6);p.position.set(l,2,u+1),i.add(p),o.push({id:e,x:l,z:u,light:p,g:d})}),r.cols.push({x0:-2.1,x1:13,z0:r.z0,z1:r.z0+1.6}),s.length>8&&r.cols.push({x0:-2.1,x1:13,z0:r.z0+2.6,z1:r.z0+4.2});let c=new U(new uf(3.4,3.6,48),new H({color:0xe8d0a0,transparent:!0,opacity:.55}));c.rotation.x=-Math.PI/2,c.position.set(-6,.02,-3),i.add(c);let l=new U(new wl(3.4,48),new q({color:0xb89a6a,roughness:1,transparent:!0,opacity:.55}));l.rotation.x=-Math.PI/2,l.position.set(-6,.015,-3),i.add(l);let u=new _i;Z(.12,1.8,.12,a,0,.9,0,u);let d=new U(new W(2,.7,.1),a);d.position.y=1.7,u.add(d);let f=new U(new K(1.9,.55),new H({map:g6(`訓練場`,256,64,`#fff0c8`),transparent:!0}));f.position.set(0,1.7,.06),u.add(f),u.position.set(-10.5,0,-8.6),i.add(u);for(let[e,t]of[[-11.8,4.2],[-10.6,4.6],[11.9,4.4]]){let n=new U(new G(.5,.5,.7,14),new q({color:0xd8b860,roughness:1}));n.rotation.z=Math.PI/2,n.position.set(e,.5,t),i.add(n),r.cols.push({x0:e-.4,x1:e+.4,z0:t-.5,z1:t+.5})}for(let[e,t]of[[12,-2.5],[12,-1.4]])Z(.9,.9,.9,a,e,.45,t,i,1.2);r.cols.push({x0:11.5,x1:12.5,z0:-3,z1:-.9});let p=r.x0+.1,m=1.5,h=T3(0xc8b8a0,1);Z(.6,3.2,.4,h,p,1.6,.19999999999999996,i),Z(.6,3.2,.4,h,p,1.6,2.8,i),Z(.6,.5,3,h,p,3.3,m,i);let g=new U(new K(2.2,3),new q({map:p6(),roughness:.7}));g.rotation.y=Math.PI/2,g.position.set(p+.05,1.5,m),i.add(g);let _=nb(r,r.x0+2.6,-.7000000000000002);return b6(r,e,[-12,12,-9,5],0xffe8c0,12),rb(r),{R:r,racks:o,guide:_}}function cb(e,t,n,r,i,a,s,c){let l=document.createElement(`canvas`);l.width=e*n*r,l.height=t*n;let u=l.getContext(`2d`);for(let t=0;t<r;t++)u.save(),u.translate(t*e*n,0),u.scale(n,n),s(u,t),u.restore();let d=new bl(l);return d.magFilter=o,d.minFilter=o,d.generateMipmaps=!1,d.colorSpace=gt,{key:a,tex:d,img:l,cw:e,ch:t,ground:i,cols:r,rows:1,d:n,anims:c}}var lb=(e,t,n,r,i,a)=>{let o=e.createLinearGradient(t,n,r,i);return a.forEach(([e,t])=>o.addColorStop(e,t)),o};function ub(){return cb(40,50,3,2,47,`dummy`,(e,t)=>{e.save(),t&&(e.translate(20,42),e.rotate(-.15),e.translate(-20,-42)),e.fillStyle=lb(e,18.4,0,21.6,0,[[0,`#3e2714`],[.4,`#9a6838`],[1,`#3a2210`]]),e.fillRect(18.4,14,3.2,28),e.fillStyle=lb(e,0,18.5,0,21.5,[[0,`#a87444`],[1,`#4a2e16`]]),e.fillRect(6,18.5,28,3),e.fillStyle=lb(e,12,0,28,0,[[0,`#6e5a34`],[.35,`#c9ae6e`],[1,`#5a4626`]]),e.beginPath(),e.moveTo(13.5,17),e.quadraticCurveTo(11,26,13.5,36),e.lineTo(26.5,36),e.quadraticCurveTo(29,26,26.5,17),e.fill(),[[5.2,`#f2ead8`],[4.1,`#b8282a`],[3,`#f2ead8`],[1.9,`#b8282a`],[.8,`#f8d860`]].forEach(([t,n])=>{e.fillStyle=n,e.beginPath(),e.arc(20,27.5,t,0,7),e.fill()}),e.fillStyle=lb(e,15,0,25,0,[[0,`#6a5630`],[.4,`#d2b878`],[1,`#5e4a28`]]),e.beginPath(),e.ellipse(20,11,5.2,5.6,0,0,7),e.fill(),e.strokeStyle=`#2e1e10`,e.lineWidth=.6;for(let t of[-2.2,2.2])e.beginPath(),e.moveTo(20+t-.9,9.1),e.lineTo(20+t+.9,10.9),e.moveTo(20+t+.9,9.1),e.lineTo(20+t-.9,10.9),e.stroke();e.restore(),e.fillStyle=`#5a3a22`,e.fillRect(13,42,14,5)},{idle:[[0,1e3]],walk:[[0,1e3]],wind:[[0,1e3]],atk:[[0,1e3]],rec:[[0,1e3]],stun:[[1,120],[0,200]]})}var db={skill:`技`,pass:`受け身`,stat:`能力`,up:`技の強化`,key:`要の力`,ougi:`奥義`,oup:`奥義の強化`,root:`始まり`},fb={hit:`攻撃が当たったとき`,dodge:`回避したとき`,final:`3段目・溜め攻撃のとき`,skill:`技を使ったとき`,kill:`敵を倒したとき`,hurt:`攻撃を受けたとき`,hit6:`6回当てるごと`},pb={multi:`連続斬り`,spin:`回転`,rain:`降りそそぐ`,nova:`衝撃`,beam:`光線`,dash:`突進`,zone:`領域`,line:`連なる衝撃`,vortex:`渦`,proj:`飛び道具`,orbit:`周回`,trap:`設置`,summon:`呼び出し`,buff:`強化`,leap:`跳躍`,chain:`連鎖`,blinkStab:`瞬身`,cdr:`短縮`},mb=(e,t)=>{let n=parseInt(e.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${t})`};function hb(e,t,r){let i=m2.tree(t);if(!i)return e.innerHTML=`<p class="dim">この武器の技の書はまだ読めない。</p>`,()=>{};e.innerHTML=`<div class="wbook"><canvas></canvas><div class="wbtop"><span class="pts"><b></b><small>熟練</small></span><span class="hintb">${n.mobile?`ドラッグで移動・2本指で拡大`:`ドラッグで移動・ホイールで拡大`}</span></div><div class="wbside"></div></div>`;let a=e.querySelector(`.wbook`),o=a.querySelector(`canvas`),s=o.getContext(`2d`),c=a.querySelector(`.wbside`),l=a.querySelector(`.pts b`),u=0,d=0,f=Math.min(2,devicePixelRatio),p=()=>{let e=o.getBoundingClientRect();u=e.width,d=e.height,o.width=u*f,o.height=d*f},m=new ResizeObserver(p);m.observe(o),p();let h=.5,g=0,_=0,v=null,y=null,b=0,x=!0;h=Math.max(.34,Math.min(.8,Math.min(u,d)/1250));let S=(e,t)=>[u/2+(e+g)*h,d/2+(t+_)*h],C=e=>m2.has(t,e.id),w=e=>m2.avail(t,e),T=e=>e.b===-2?`#e8e4f0`:e.b<0?i.col:i.br[e.b].col,E=e=>e.k===`root`?46:e.k===`oup`?22:e.k===`ougi`?40:e.k===`skill`||e.k===`key`?26:e.k===`up`?18:15,D=Array.from({length:220},()=>({x:(Math.random()-.5)*2400,y:(Math.random()-.5)*2400,r:Math.random()*1.3+.3,p:Math.random()*6})),O=new Image;O.src=`/Tower-of-Time-Killing2/ui/`+t+`.webp`;let k=new Map,A=e=>{let t=k.get(e.id);return t||(t=new Image,t.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(u8(e,T(e)).replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" `)),k.set(e.id,t)),t},ee=[],j=[];function te(e,t,n){s.beginPath();for(let r=0;r<6;r++){let i=r*Math.PI/3-Math.PI/2;s.lineTo(e+Math.cos(i)*n,t+Math.sin(i)*n)}s.closePath()}function M(e,t,n,r=4,i=0){s.beginPath();for(let a=0;a<r*2;a++){let o=i+a*Math.PI/r-Math.PI/2,c=a%2?n*.45:n;s.lineTo(e+Math.cos(o)*c,t+Math.sin(o)*c)}s.closePath()}function ne(e){if(!e){c.innerHTML=`<h4 style="color:${i.col}">技の書</h4><p>5つの道それぞれに、技・受け身・能力があり、最後に<b>奥義</b>が眠っている。</p><p class="dim">技は4つまで、奥義は1つ装備できる。熟練はこの武器で敵を倒すとたまる。</p>`;return}let n=T(e),a=e.k===`skill`?m2.skill(t,e.id):null,o=C(e),s=w(e),l=m2.load_(t),u=`<span class="kind" style="--c:${n}">${db[e.k]}${e.b>=0?` ・ `+i.br[e.b].n+`の道`:e.b===-2?` ・ 操作の輪`:``}</span><h4 style="color:${n}">${e.n}</h4><p>${e.d}</p>`;a&&(u+=`<div class="meta"><span>型 <b>${pb[a.t.m]||`—`}</b></span><span>待ち時間 <b>${a.cd}秒</b></span>${a.t.elem?`<span>属性 <b>${{burn:`炎`,poison:`毒`,shock:`雷`,ice:`氷`,bleed:`出血`,curse:`呪い`,slow:`鈍足`,root:`拘束`}[a.t.elem]||a.t.elem}</b></span>`:``}</div><canvas class="demo" width="240" height="120"></canvas>`),(e.k===`pass`||e.k===`key`)&&e.on&&(u+=`<div class="meta"><span>きっかけ <b>${fb[e.on]||`常に`}</b></span>${e.p&&e.p<1?`<span>確率 <b>${Math.round(e.p*100)}%</b></span>`:``}</div>`),e.k===`key`&&(u+=`<p class="dim">要の力は3つのうち1つだけ選べる。</p>`),e.k===`up`&&e.tgt&&(u+=`<p class="dim">対象: ${m2.node(t,e.tgt)?.n}</p>`),e.k===`ougi`&&(u+=`<canvas class="demo" width="240" height="120"></canvas>`),u+=`<div class="cost">${o?`<span class="got">習得済み</span>`:`<span>必要な熟練 <b>${e.cost}</b></span>`}</div>`,!o&&s?u+=`<button class="btn gold" data-a="learn" ${m2.pts(t)<e.cost?`disabled`:``}>${m2.pts(t)<e.cost?`熟練が足りない`:`習得する`}</button>`:o||(u+=`<p class="dim">${(e.ex||[]).some(e=>m2.has(t,e))?`ほかの要の力を選んだため、選べない。`:`手前の項目を先に習得しよう。`}</p>`),o&&e.k===`skill`&&(u+=`<div class="eq">${[0,1,2,3].map(t=>`<button class="btn ${l.sk[t]===e.id?`on`:``}" data-s="${t}">技${t+1}</button>`).join(``)}</div>`),o&&e.k===`ougi`&&(u+=`<button class="btn ${l.ou===e.id?`on`:``}" data-a="ou">${l.ou===e.id?`装備中`:`この奥義を装備`}</button>`),c.innerHTML=u;let d=c.querySelector(`[data-a=learn]`);d&&(d.onclick=()=>{if(m2.unlock(t,e.id)){X.play(`unlock`),j.push({n:e,t:0});let[t,i]=[e.x,e.y];for(let e=0;e<40;e++){let e=Math.random()*6.28,r=80+Math.random()*260;ee.push({x:t,y:i,vx:Math.cos(e)*r,vy:Math.sin(e)*r,l:.9,c:n})}ne(e),r()}}),c.querySelectorAll(`[data-s]`).forEach(n=>n.onclick=()=>{m2.equip(t,+n.dataset.s,e.id),X.play(`ok`),ne(e),r()});let f=c.querySelector(`[data-a=ou]`);f&&(f.onclick=()=>{m2.load_(t).ou=e.id,X.play(`ok`),ne(e),r()});let p=c.querySelector(`.demo`);p&&gb(p,e.k===`ougi`?{m:`ougi`,style:e.style}:a.t,n)}ne(null);let N=new Map,re=0,ie=0,ae=1;o.addEventListener(`pointerdown`,e=>{if(N.set(e.pointerId,{x:e.clientX,y:e.clientY}),re=0,o.setPointerCapture(e.pointerId),N.size===2){let[e,t]=[...N.values()];ie=Math.hypot(e.x-t.x,e.y-t.y),ae=h}}),o.addEventListener(`pointermove`,e=>{let t=o.getBoundingClientRect(),n=N.get(e.pointerId);if(!n){y=oe(e.clientX-t.left,e.clientY-t.top),o.style.cursor=y?`pointer`:`grab`;return}if(N.size===2){n.x=e.clientX,n.y=e.clientY;let[t,r]=[...N.values()];h=Math.max(.25,Math.min(1.6,ae*Math.hypot(t.x-r.x,t.y-r.y)/ie)),re=99;return}let r=e.clientX-n.x,i=e.clientY-n.y;re+=Math.abs(r)+Math.abs(i),g+=r/h,_+=i/h,n.x=e.clientX,n.y=e.clientY}),o.addEventListener(`pointerup`,e=>{if(N.delete(e.pointerId),re<8){let t=o.getBoundingClientRect(),n=oe(e.clientX-t.left,e.clientY-t.top);n&&(v=n,X.play(`ui`),ne(n))}}),o.addEventListener(`wheel`,e=>{e.preventDefault();let t=o.getBoundingClientRect(),n=h;h=Math.max(.25,Math.min(1.6,h*Math.exp(-e.deltaY*.0012)));let r=e.clientX-t.left-u/2,i=e.clientY-t.top-d/2;g+=r/h-r/n,_+=i/h-i/n},{passive:!1});function oe(e,t){let n=null,r=1e9;for(let a of i.nodes){let[i,o]=S(a.x,a.y),s=Math.hypot(i-e,o-t);s<E(a)*h+10&&s<r&&(r=s,n=a)}return n}let se=performance.now();function ce(e){if(!x||!o.isConnected){x=!1,m.disconnect();return}let n=Math.min(.05,(e-se)/1e3);se=e,b+=n,l.textContent=String(m2.pts(t)),s.setTransform(f,0,0,f,0,0);let r=s.createRadialGradient(u/2,d/2,0,u/2,d/2,Math.max(u,d)*.8);r.addColorStop(0,`#16123a`),r.addColorStop(1,`#05040e`),s.fillStyle=r,s.fillRect(0,0,u,d);for(let e of D){let[t,n]=S(e.x*.5,e.y*.5);s.globalAlpha=.3+.3*Math.sin(b*1.4+e.p),s.fillStyle=`#d8deff`,s.fillRect(t,n,e.r,e.r)}s.globalAlpha=1;let[a,c]=S(0,0);i.br.forEach((e,t)=>{let n=-Math.PI/2+t*Math.PI*2/5,r=s.createRadialGradient(a,c,60*h,a,c,820*h);r.addColorStop(0,mb(e.col,.12)),r.addColorStop(1,mb(e.col,0)),s.fillStyle=r,s.beginPath(),s.moveTo(a,c),s.arc(a,c,820*h,n-.5,n+.5),s.closePath(),s.fill();let[i,o]=S(Math.cos(n)*860,Math.sin(n)*860);s.font=`700 ${Math.max(14,44*h)}px "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=e.col,s.shadowColor=e.col,s.shadowBlur=14,s.fillText(e.n,i,o),s.shadowBlur=0}),s.save(),s.translate(a,c),s.strokeStyle=mb(i.col,.25),s.lineWidth=1;for(let e of[70,100,520,780])s.beginPath(),s.arc(0,0,e*h,0,7),s.stroke();s.rotate(b*.05);for(let e=0;e<60;e++)s.rotate(Math.PI/30),s.fillStyle=e%5?mb(i.col,.25):mb(`#f2c66a`,.6),s.fillRect(780*h,-1,(e%5?8:18)*h,2);s.restore();for(let e of i.nodes)for(let t of e.req){let n=i.nodes.find(e=>e.id===t);if(!n)continue;let[r,a]=S(n.x,n.y),[o,c]=S(e.x,e.y),l=C(e),u=w(e),d=T(e),f=(r+o)/2+(c-a)*.12,p=(a+c)/2-(o-r)*.12;if(s.beginPath(),s.moveTo(r,a),s.quadraticCurveTo(f,p,o,c),s.lineWidth=(l?4:2.2)*h+.5,s.strokeStyle=l?d:u?mb(d,.55):`rgba(80,84,120,.35)`,l&&(s.shadowColor=d,s.shadowBlur=12),s.setLineDash(u&&!l?[8*h,6*h]:[]),s.lineDashOffset=-b*30,s.stroke(),s.shadowBlur=0,s.setLineDash([]),l){let t=(b*.6+(e.x+e.y)*.001)%1,n=(1-t)*(1-t)*r+2*(1-t)*t*f+t*t*o,i=(1-t)*(1-t)*a+2*(1-t)*t*p+t*t*c,l=s.createRadialGradient(n,i,0,n,i,9*h+2);l.addColorStop(0,`#fff`),l.addColorStop(1,mb(d,0)),s.fillStyle=l,s.beginPath(),s.arc(n,i,9*h+2,0,7),s.fill()}}for(let e of i.nodes){let[t,n]=S(e.x,e.y),r=E(e)*h,i=T(e),a=C(e),o=w(e),c=v===e,l=y===e;if(a){let e=s.createRadialGradient(t,n,0,t,n,r*2.2);e.addColorStop(0,mb(i,.55)),e.addColorStop(1,mb(i,0)),s.fillStyle=e,s.beginPath(),s.arc(t,n,r*2.2,0,7),s.fill()}if(s.globalAlpha=a||o?1:.45,e.k===`root`)s.fillStyle=`#0c0a22`,s.beginPath(),s.arc(t,n,r,0,7),s.fill(),s.lineWidth=3*h,s.strokeStyle=`#f2c66a`,s.stroke(),O.complete&&(s.imageSmoothingEnabled=!1,s.drawImage(O,t-r*.75,n-r*.75,r*1.5,r*1.5),s.imageSmoothingEnabled=!0);else if(e.k===`ougi`)s.save(),s.translate(t,n),s.rotate(b*(a?.5:.12)),M(0,0,r*1.25,8),s.fillStyle=a?mb(i,.9):`rgba(18,14,40,.95)`,s.fill(),s.lineWidth=2*h,s.strokeStyle=`#f2c66a`,s.stroke(),s.restore(),s.beginPath(),s.arc(t,n,r*.72,0,7),s.fillStyle=`#100c26`,s.fill(),s.strokeStyle=a?`#fff`:i,s.lineWidth=2*h,s.stroke(),s.font=`900 ${Math.max(10,26*h)}px "Hiragino Mincho ProN","Yu Mincho",serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=a?`#fff`:`#f2c66a`,s.fillText(`奥`,t,n+1);else if(e.k===`skill`){let c=A(e);c.complete&&s.drawImage(c,t-r*1.1,n-r*1.1,r*2.2,r*2.2),te(t,n,r*1.02),s.lineWidth=(a?3:1.6)*h+.5,s.strokeStyle=a?`#fff`:o?i:`rgba(110,116,150,.6)`,o&&!a&&(s.globalAlpha=.6+.4*Math.sin(b*4)),s.stroke()}else e.k===`oup`?(s.save(),s.translate(t,n),s.rotate(b*.3),M(0,0,r*1.1,6),s.restore(),s.fillStyle=a?`#f2c66a`:`rgba(30,24,10,.95)`,s.fill(),s.lineWidth=1.6*h,s.strokeStyle=a?`#fff`:`#f2c66a`,s.stroke()):e.k===`key`?(s.save(),s.translate(t,n),s.rotate(Math.PI/4+(a?b*.4:0)),M(0,0,r*1.1,4),s.restore(),s.fillStyle=a?`#f2c66a`:`rgba(30,24,10,.95)`,s.fill(),s.lineWidth=2*h,s.strokeStyle=a?`#fff`:`#f2c66a`,s.stroke()):(s.beginPath(),e.k===`stat`?(s.moveTo(t,n-r),s.lineTo(t+r,n),s.lineTo(t,n+r),s.lineTo(t-r,n),s.closePath()):s.arc(t,n,r,0,7),s.fillStyle=a?i:`rgba(16,14,36,.95)`,s.fill(),s.lineWidth=1.8*h+.4,s.strokeStyle=a?`#fff`:o?i:`rgba(110,116,150,.5)`,o&&!a&&(s.globalAlpha=.6+.4*Math.sin(b*4)),s.stroke(),e.k===`up`?(s.strokeStyle=a?`#10102a`:i,s.lineWidth=2.4*h,s.beginPath(),s.moveTo(t-r*.45,n),s.lineTo(t+r*.45,n),s.moveTo(t,n-r*.45),s.lineTo(t,n+r*.45),s.stroke()):e.k===`pass`&&(s.fillStyle=a?`#10102a`:i,s.beginPath(),s.arc(t,n,r*.3,0,7),s.fill()));if(s.globalAlpha=1,(c||l)&&(s.strokeStyle=i,s.lineWidth=1.5,s.beginPath(),s.arc(t,n,r*1.6+Math.sin(b*6)*2,0,7),s.stroke()),(e.k===`skill`||e.k===`ougi`||e.k===`key`?h>.32:h>.75||l||c)&&e.k!==`root`){let i=Math.max(10,(e.k===`ougi`?15:e.k===`skill`?12:10)*Math.max(.85,h*1.2));s.font=`${e.k===`skill`||e.k===`ougi`?700:500} ${i}px "Hiragino Sans","Noto Sans JP",sans-serif`,s.textAlign=`center`,s.textBaseline=`top`;let c=e.k===`ougi`&&e.name||e.n,l=s.measureText(c).width,u=n+r*(e.k===`ougi`?1.35:1.15)+4;s.fillStyle=`rgba(6,5,16,.7)`,s.fillRect(t-l/2-5,u-2,l+10,i+5),s.fillStyle=a?`#fff`:o?`#d8dcf8`:`#70749a`,s.fillText(c,t,u)}}for(let e=j.length-1;e>=0;e--){let t=j[e];t.t+=n;let[r,i]=S(t.n.x,t.n.y),a=t.t/.8;a>=1?j.splice(e,1):(s.strokeStyle=T(t.n),s.globalAlpha=1-a,s.lineWidth=4*(1-a)+1,s.beginPath(),s.arc(r,i,(20+a*140)*h,0,7),s.stroke(),s.globalAlpha=1)}for(let e=ee.length-1;e>=0;e--){let t=ee[e];if(t.l-=n,t.l<=0){ee.splice(e,1);continue}t.x+=t.vx*n,t.y+=t.vy*n,t.vx*=.92,t.vy*=.92;let[r,i]=S(t.x,t.y);s.globalAlpha=Math.min(1,t.l*2),s.fillStyle=t.c,s.fillRect(r-1.5,i-1.5,3,3)}s.globalAlpha=1,requestAnimationFrame(ce)}return requestAnimationFrame(ce),()=>{x=!1,m.disconnect()}}function gb(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height,o=a/2,s=[[150,40],[180,70],[160,92],[205,50]],c=performance.now(),l=t.m,u=d=>{if(!e.isConnected)return;let f=(d-c)/1e3%2.2,p=Math.min(1,f/1.4);r.clearRect(0,0,i,a),r.fillStyle=`#0a0818`,r.fillRect(0,0,i,a),r.strokeStyle=`rgba(255,255,255,.05)`;for(let e=0;e<i;e+=20)r.beginPath(),r.moveTo(e,0),r.lineTo(e,a),r.stroke();for(let e=0;e<a;e+=20)r.beginPath(),r.moveTo(0,e),r.lineTo(i,e),r.stroke();for(let[e,t]of s)r.fillStyle=`#c84a5a`,r.beginPath(),r.arc(e,t,6,0,7),r.fill();r.fillStyle=`#9ad0ff`,r.beginPath(),r.arc(60+(l===`dash`?p*120:0),o,7,0,7),r.fill(),r.strokeStyle=n,r.fillStyle=n,r.lineWidth=3,r.globalAlpha=1-Math.max(0,p-.8)*4;let m=t.n||1;if(l===`multi`)for(let e=0;e<Math.min(m,8)&&!(p<e/Math.min(m,8));e++){let n=(e%2?.4:-.4)*(t.x?1:.3),i=(t.reach||2.5)*14,a=Math.min(6.2,t.arc||2.4);r.beginPath(),r.arc(60,o,i,n-a/2,n+a/2),r.stroke()}else if(l===`spin`){let e=(t.r||2.4)*14;r.beginPath(),r.arc(60,o,e,p*12,p*12+4.5),r.stroke()}else if(l===`rain`||l===`ougi`&&t.style===`rain`)for(let e=0;e<12;e++){let t=e/12;if(p<t)continue;let n=140+e*37%80,i=20+e*53%80;r.beginPath(),r.arc(n,i,8*(1-(p-t)),0,7),r.stroke(),r.beginPath(),r.moveTo(n,i-30*(1-Math.min(1,(p-t)*5))),r.lineTo(n,i),r.stroke()}else if(l===`nova`||l===`trap`){let e=t.at?170:60,n=t.at?65:o,i=(t.r||2.4)*14*p;r.beginPath(),r.arc(e,n,i,0,7),r.stroke(),r.globalAlpha*=.25,r.fill()}else if(l===`beam`||l===`line`){let e=(t.len||(t.n||5)*(t.step||1))*14,n=t.ring?4:Math.min(m,7);for(let i=0;i<n;i++){let a=t.ring?i*Math.PI/2:n>1?(i-(n-1)/2)*(t.spread||.3)/((n-1)/2):0;r.lineWidth=(t.w||.8)*8,r.beginPath(),r.moveTo(60,o),r.lineTo(60+Math.cos(a)*e*p,o+Math.sin(a)*e*p),r.stroke()}}else if(l===`dash`||l===`leap`)r.lineWidth=8,r.beginPath(),r.moveTo(60,o),r.lineTo(60+p*120,o-(l===`leap`?Math.sin(p*3.14)*40:0)),r.stroke();else if(l===`zone`||l===`vortex`){let e=(t.r||3)*14;r.beginPath(),r.arc(165,65,e,0,7),r.globalAlpha*=.3,r.fill(),r.globalAlpha=1,r.beginPath(),r.arc(165,65,e*(l===`vortex`?1-p*.7:1),p*8,p*8+4),r.stroke()}else if(l===`proj`||l===`summon`){let e=t.ring?8:Math.min(m,9);for(let n=0;n<e;n++){let i=t.ring?n*Math.PI*2/e:e>1?(n-(e-1)/2)*(t.spread||.3)/((e-1)/2):0,a=p*150;t.ret&&p>.5&&(a=(1-p)*150),r.beginPath(),r.arc(60+Math.cos(i)*a,o+Math.sin(i)*a,(t.size||.6)*6,0,7),r.fill()}}else if(l===`orbit`)for(let e=0;e<m;e++){let n=p*10+e*6.28/m;r.beginPath(),r.arc(60+Math.cos(n)*(t.r||2)*14,o+Math.sin(n)*(t.r||2)*14,5,0,7),r.fill()}else if(l===`chain`){let e=60,t=o;for(let n=0;n<Math.min(4,Math.floor(p*5));n++){let[i,a]=s[n];r.beginPath(),r.moveTo(e,t),r.lineTo((e+i)/2+6,(t+a)/2-6),r.lineTo(i,a),r.stroke(),e=i,t=a}}else if(l===`buff`){r.beginPath(),r.arc(60,o,12+Math.sin(p*12)*3,0,7),r.stroke();for(let e=0;e<6;e++)r.fillRect(48+e*5,o-p*40-e%3*6,2,6)}else if(l===`ougi`){let e=p*160;r.lineWidth=4,r.beginPath(),r.arc(120,o,e,0,7),r.stroke();for(let t=0;t<8;t++){let n=t*Math.PI/4+p;r.beginPath(),r.moveTo(120,o),r.lineTo(120+Math.cos(n)*e,o+Math.sin(n)*e),r.stroke()}}r.globalAlpha=1,requestAnimationFrame(u)};requestAnimationFrame(u)}var Q=(e,t,n,r,i,a={})=>Object.assign({anim:e,dur:t,hit:n,shape:r,dmg:i},a),_b=[{id:`sword`,name:`剣`,role:`剣士`,desc:`振り・斬り上げ・振り下ろしの三連。溜めで鋭い突き。`,col:0xbfe4ff,spd:1,steps:[Q(`sword_0`,.34,.12,{kind:`arc`,r:2.5,a:2.4},1,{lunge:.5}),Q(`sword_1`,.34,.12,{kind:`arc`,r:2.5,a:2.2},1.1,{lunge:.4}),Q(`sword_2`,.48,.2,{kind:`arc`,r:2.8,a:1.7},1.7,{lunge:.7,shock:!0})],charge:Q(`sword_3`,.5,.26,{kind:`line`,len:4.8,w:1.1},2.6,{lunge:2.2})},{id:`dagger`,name:`双短剣`,role:`軽業師`,desc:`素早い連続の突きと斬り。溜めで回転斬り。`,col:0xd8ffd0,spd:1.12,steps:[Q(`dagger_0`,.2,.07,{kind:`line`,len:2,w:1},.6,{lunge:.35}),Q(`dagger_1`,.22,.08,{kind:`arc`,r:2,a:2},.65,{lunge:.3}),Q(`dagger_2`,.3,.1,{kind:`arc`,r:2.2,a:2.6},.9,{lunge:.5,multi:2})],charge:Q(`dagger_3`,.45,.2,{kind:`ring`,r:2.4},2,{multi:3})},{id:`spear`,name:`槍`,role:`騎士`,desc:`遠くまで届く突き。三段目は薙ぎ払い。溜めで突進突き。`,col:0xfff0b8,spd:.96,steps:[Q(`spear_0`,.34,.14,{kind:`line`,len:3.8,w:.9},1,{lunge:.4}),Q(`spear_1`,.34,.12,{kind:`line`,len:4,w:.9},1.1,{lunge:.4,multi:2}),Q(`spear_2`,.44,.18,{kind:`arc`,r:3.4,a:2.6},1.4,{lunge:.3})],charge:Q(`spear_3`,.55,.3,{kind:`line`,len:6,w:1.2},2.8,{lunge:3.4})},{id:`bow`,name:`弓`,role:`狩人`,desc:`離れて射る。連射と貫く矢。溜めで大矢。`,col:0xc8ffb0,spd:1.02,steps:[Q(`bow_0`,.32,.16,{kind:`proj`,spd:24},.9),Q(`bow_1`,.3,.1,{kind:`proj`,spd:24,n:2,spread:.18},.7),Q(`bow_2`,.42,.22,{kind:`proj`,spd:28,pierce:!0},1.4)],charge:Q(`bow_3`,.5,.28,{kind:`proj`,spd:32,pierce:!0,size:2},3)},{id:`gadget`,name:`機巧`,role:`技師`,desc:`小型の機械で撃つ・投げる・砲撃。`,col:0xffd080,spd:1,steps:[Q(`gadget_0`,.26,.1,{kind:`proj`,spd:26},.8),Q(`gadget_1`,.4,.2,{kind:`aoe`,r:1.9,ahead:4.2},1.3,{shock:!0}),Q(`gadget_2`,.46,.2,{kind:`proj`,spd:18,size:2.2,pierce:!0},1.7)],charge:Q(`gadget_3`,.5,.3,{kind:`aoe`,r:2.8,ahead:5},2.6,{shock:!0})},{id:`hammer`,name:`大鎚`,role:`重戦士`,desc:`重い一撃。叩きつけは衝撃波。溜めで大地割り。`,col:0xffb080,spd:.86,steps:[Q(`hammer_0`,.5,.24,{kind:`arc`,r:2.8,a:2.5},1.5,{lunge:.3}),Q(`hammer_1`,.58,.3,{kind:`aoe`,r:2.7,ahead:1.6},2,{shock:!0}),Q(`hammer_2`,.56,.22,{kind:`ring`,r:2.9},1.6)],charge:Q(`hammer_3`,.7,.4,{kind:`aoe`,r:3.8,ahead:1.8},3.4,{shock:!0})},{id:`staff`,name:`杖`,role:`魔術師`,desc:`魔弾・雷・円陣。溜めで隕石。`,col:0xd8b8ff,spd:1,steps:[Q(`staff_0`,.34,.16,{kind:`proj`,spd:16,size:1.4},1.1),Q(`staff_1`,.44,.24,{kind:`aoe`,r:2.1,ahead:4.5},1.4,{shock:!0}),Q(`staff_2`,.44,.2,{kind:`ring`,r:2.6},1.3)],charge:Q(`staff_3`,.7,.44,{kind:`aoe`,r:3.2,ahead:5.5},2.8,{shock:!0})},{id:`brush`,name:`筆`,role:`絵師`,desc:`墨で払う・跳ねる・円を描く。溜めで大きな一筆。`,col:0x9ab8ff,spd:1,steps:[Q(`brush_0`,.36,.14,{kind:`arc`,r:2.9,a:2.2},1,{lunge:.3}),Q(`brush_1`,.34,.14,{kind:`line`,len:3.6,w:1.3},1.1,{lunge:.3}),Q(`brush_2`,.46,.2,{kind:`ring`,r:2.5},1.4)],charge:Q(`brush_3`,.6,.32,{kind:`line`,len:6.4,w:1.6},2.7,{lunge:1.2})},{id:`axe`,name:`大斧`,role:`戦斧使い`,desc:`肩から振り下ろす重い斧。溜めで回転斬り。`,col:0xffc8a0,spd:.84,steps:[Q(`axe_0`,.52,.26,{kind:`arc`,r:2.8,a:2.2},1.7,{lunge:.4}),Q(`axe_1`,.58,.3,{kind:`aoe`,r:2.4,ahead:1.6},2.1,{shock:!0}),Q(`axe_2`,.56,.22,{kind:`ring`,r:3},1.7)],charge:Q(`axe_3`,.72,.4,{kind:`ring`,r:3.6},3.2,{multi:2,shock:!0})},{id:`scythe`,name:`大鎌`,role:`死神`,desc:`大きく弧を描いて刈り取る。溜めで周りを薙ぐ大回転。`,col:0xc8a8ff,spd:.92,steps:[Q(`scythe_0`,.44,.2,{kind:`arc`,r:3.4,a:2.8},1.3,{lunge:.3}),Q(`scythe_1`,.44,.2,{kind:`arc`,r:3.4,a:2.8},1.3,{lunge:.3}),Q(`scythe_2`,.52,.22,{kind:`ring`,r:3.4},1.6,{multi:2})],charge:Q(`scythe_3`,.66,.32,{kind:`ring`,r:4.2},2.9,{multi:3})},{id:`whip`,name:`鞭`,role:`調教師`,desc:`遠くまでしなる一打。溜めで周りを打つ円の鞭。`,col:0xffe0a0,spd:1.05,steps:[Q(`whip_0`,.32,.14,{kind:`line`,len:4.8,w:.8},.9),Q(`whip_1`,.32,.14,{kind:`line`,len:4.8,w:.8},.95),Q(`whip_2`,.44,.2,{kind:`arc`,r:4.2,a:2.2},1.3)],charge:Q(`whip_3`,.55,.28,{kind:`ring`,r:4.4},2.4,{multi:2})},{id:`fist`,name:`拳甲`,role:`拳士`,desc:`速い拳の連打。溜めで突き上げる昇拳。`,col:0xffa080,spd:1.25,steps:[Q(`fist_0`,.18,.06,{kind:`line`,len:1.8,w:1.1},.65,{lunge:.4}),Q(`fist_1`,.18,.06,{kind:`line`,len:1.8,w:1.1},.7,{lunge:.4}),Q(`fist_2`,.3,.12,{kind:`arc`,r:2.2,a:2.4},1.2,{lunge:.6,multi:3})],charge:Q(`fist_3`,.45,.22,{kind:`aoe`,r:2.2,ahead:1.2},3,{shock:!0,lunge:1})},{id:`tome`,name:`魔導書`,role:`賢者`,desc:`頁から魔弾を放つ。三段目は追尾の三連弾。溜めで魔法陣。`,col:0xa8c8ff,spd:1,steps:[Q(`tome_0`,.32,.14,{kind:`proj`,spd:18,size:1.3},1),Q(`tome_1`,.34,.16,{kind:`proj`,spd:18,size:1.2,n:3,spread:.2},.7),Q(`tome_2`,.42,.2,{kind:`aoe`,r:2.2,ahead:4},1.4,{shock:!0})],charge:Q(`tome_3`,.66,.4,{kind:`aoe`,r:3.6,ahead:3},2.8,{shock:!0,multi:2})},{id:`fan`,name:`鉄扇`,role:`舞手`,desc:`舞うように風を払う。溜めで竜巻。`,col:0xb8ffd8,spd:1.12,steps:[Q(`fan_0`,.3,.12,{kind:`arc`,r:3,a:2},.9,{lunge:.2}),Q(`fan_1`,.3,.12,{kind:`line`,len:4.2,w:1.8},1),Q(`fan_2`,.42,.2,{kind:`ring`,r:2.8},1.3)],charge:Q(`fan_3`,.6,.32,{kind:`aoe`,r:3,ahead:3.5},2.5,{multi:3})},{id:`gunlance`,name:`銃槍`,role:`砲槍兵`,desc:`突いて撃つ。溜めで爆ぜる竜撃砲。`,col:0xffb870,spd:.92,steps:[Q(`gunlance_0`,.36,.15,{kind:`line`,len:3.8,w:1},1.1,{lunge:.4}),Q(`gunlance_1`,.36,.15,{kind:`line`,len:4,w:1},1.1,{lunge:.4}),Q(`gunlance_2`,.46,.2,{kind:`aoe`,r:2.4,ahead:2.6},1.6,{shock:!0})],charge:Q(`gunlance_3`,.66,.4,{kind:`aoe`,r:3.2,ahead:3.2},3.4,{shock:!0})},{id:`kusari`,name:`鎖鎌`,role:`忍`,desc:`鎌で斬り、鎖分銅で薙ぐ。溜めで遠くへ投げる。`,col:0xd0d8e8,spd:1.08,steps:[Q(`kusari_0`,.24,.08,{kind:`arc`,r:2.2,a:2},.75,{lunge:.4}),Q(`kusari_1`,.26,.1,{kind:`arc`,r:2.2,a:2.2},.8,{lunge:.3}),Q(`kusari_2`,.44,.2,{kind:`ring`,r:3.6},1.3,{multi:2})],charge:Q(`kusari_3`,.5,.26,{kind:`line`,len:7.5,w:.9},2.6)},{id:`shield`,name:`大盾`,role:`守護者`,desc:`盾で殴り、押しのける。構えている間は傷が浅い。溜めで突進。`,col:0xc8d8ff,spd:.9,steps:[Q(`shield_0`,.36,.16,{kind:`arc`,r:2.3,a:1.8},1.1,{lunge:.5}),Q(`shield_1`,.4,.18,{kind:`arc`,r:2.4,a:2},1.2,{lunge:.6}),Q(`shield_2`,.5,.24,{kind:`aoe`,r:2.5,ahead:1.4},1.7,{shock:!0})],charge:Q(`shield_3`,.6,.3,{kind:`line`,len:6,w:1.8},2.6,{lunge:4})},{id:`umbrella`,name:`番傘`,role:`傘術師`,desc:`突いて開き、くるりと回す。溜めで舞い降りる一撃。`,col:16759e3,spd:1.04,steps:[Q(`umbrella_0`,.3,.12,{kind:`line`,len:3.2,w:1},.9,{lunge:.4}),Q(`umbrella_1`,.34,.14,{kind:`ring`,r:2.4},1),Q(`umbrella_2`,.42,.2,{kind:`line`,len:3.6,w:1.4},1.3,{lunge:.5})],charge:Q(`umbrella_3`,.6,.34,{kind:`aoe`,r:3,ahead:2.6},2.6,{shock:!0})},{id:`harp`,name:`竪琴`,role:`吟遊詩人`,desc:`音符を飛ばす。和音で広がる。溜めで響きの波。`,col:0xffd8f8,spd:1.05,steps:[Q(`harp_0`,.3,.14,{kind:`proj`,spd:17,size:1.2},.85),Q(`harp_1`,.32,.14,{kind:`proj`,spd:17,n:3,spread:.3},.7),Q(`harp_2`,.4,.2,{kind:`proj`,spd:15,n:5,spread:.25},.7)],charge:Q(`harp_3`,.6,.34,{kind:`ring`,r:4.2},2.6,{multi:2})},{id:`boomerang`,name:`ブーメラン`,role:`風来坊`,desc:`弧を描いて戻る刃。溜めで三枚投げ。`,col:0xffe6a0,spd:1.06,steps:[Q(`boomerang_0`,.3,.14,{kind:`proj`,spd:19,pierce:!0,size:1.3},.9),Q(`boomerang_1`,.3,.14,{kind:`proj`,spd:19,pierce:!0,size:1.3},.9),Q(`boomerang_2`,.4,.2,{kind:`proj`,spd:21,pierce:!0,size:1.7,n:2,spread:.4},1)],charge:Q(`boomerang_3`,.52,.28,{kind:`proj`,spd:20,pierce:!0,size:1.8,n:3,spread:.5},2)},{id:`hero`,name:`英雄剣`,role:`英雄`,desc:`元英雄から受け継いだ剣。振るたびに光の刃が飛ぶ。`,col:0xfff2a8,spd:1.08,steps:[Q(`hero_0`,.32,.12,{kind:`arc`,r:3,a:2.6},1.5,{lunge:.5}),Q(`hero_1`,.32,.12,{kind:`proj`,spd:24,pierce:!0,size:2},1.5,{lunge:.4}),Q(`hero_2`,.46,.2,{kind:`arc`,r:3.4,a:2},2.4,{lunge:.7,shock:!0})],charge:Q(`hero_3`,.55,.28,{kind:`line`,len:9,w:2},4.5,{lunge:2.5,multi:2})}],vb=[{name:`剛`,sub:`攻撃`,col:`#ff6a5a`},{name:`守`,sub:`守り`,col:`#5ab4ff`},{name:`迅`,sub:`身のこなし`,col:`#5affb0`},{name:`理`,sub:`魔術`,col:`#b48cff`},{name:`運`,sub:`幸運`,col:`#ffd25a`},{name:`技`,sub:`武器の技`,col:`#5ae8ff`}],yb=[[[`力の芽`,`攻撃+4%`,{atk:.04}],[`研がれた刃`,`攻撃+5%`,{atk:.05}],[`会心の眼`,`会心率+4%`,{crit:.04}],[`猛撃`,`攻撃+6%`,{atk:.06}],[`連撃の型`,`3段目の威力+15%`,{fin:.15}],[`会心の刃`,`会心ダメージ+20%`,{critd:.2}],[`剛力`,`攻撃+8%`,{atk:.08}],[`覇気`,`攻撃+12% 会心率+5%`,{atk:.12,crit:.05}]],[[`頑丈`,`体力+10`,{hp:10}],[`鉄の皮`,`受けるダメージ-4%`,{def:.04}],[`回復の泉`,`部屋を片付けると体力回復+5`,{regen:5}],[`強靭`,`体力+15`,{hp:15}],[`受け流し`,`受けるダメージ-6%`,{def:.06}],[`不屈`,`一度だけ倒れずに耐える`,{guts:1}],[`城壁`,`体力+25`,{hp:25}],[`守護者`,`受けるダメージ-12%`,{def:.12}]],[[`軽い足`,`移動速度+4%`,{spd:.04}],[`早い回避`,`回避の間隔-8%`,{dodge:.08}],[`残像`,`回避後の攻撃+20%`,{after:.2}],[`疾風`,`移動速度+6%`,{spd:.06}],[`見切り`,`回避の無敵時間+30%`,{iframe:.3}],[`連続回避`,`回避を2回まで続けられる`,{dodge2:1}],[`神速`,`移動速度+8%`,{spd:.08}],[`風の化身`,`回避の間隔-20%`,{dodge:.2}]],[[`魔力の芽`,`溜め攻撃+10%`,{chg:.1}],[`集中`,`溜めが速い+12%`,{chgspd:.12}],[`魔力の器`,`溜め攻撃+12%`,{chg:.12}],[`共鳴`,`範囲攻撃の広さ+10%`,{area:.1}],[`詠唱短縮`,`溜めが速い+15%`,{chgspd:.15}],[`魔力の奔流`,`溜め攻撃+20%`,{chg:.2}],[`広域`,`範囲攻撃の広さ+15%`,{area:.15}],[`大魔導`,`溜め攻撃+30%`,{chg:.3}]],[[`小銭拾い`,`強化ポイント+5%`,{sp:.05}],[`幸運の兆し`,`会心率+3%`,{crit:.03}],[`宝の匂い`,`強化ポイント+8%`,{sp:.08}],[`四つ葉`,`体力回復の出る確率+10%`,{luck:.1}],[`商才`,`強化ポイント+10%`,{sp:.1}],[`大吉`,`会心率+6%`,{crit:.06}],[`黄金律`,`強化ポイント+15%`,{sp:.15}],[`天運`,`まれに攻撃を無効にする`,{dodgeLuck:.08}]],[[`基本の型`,`通常攻撃+5%`,{norm:.05}],[`踏み込み`,`攻撃の踏み込み+20%`,{lunge:.2}],[`武の心得`,`通常攻撃+6%`,{norm:.06}],[`連携`,`ペットの攻撃+10%`,{pet:.1}],[`速攻`,`攻撃の速さ+6%`,{aspd:.06}],[`極意`,`通常攻撃+10%`,{norm:.1}],[`疾風怒濤`,`攻撃の速さ+10%`,{aspd:.1}],[`達人`,`全ての攻撃+10%`,{atk:.1}]]],bb=(()=>{let e=[];return e.push({id:`core`,br:-1,name:`塔の核`,desc:`ここから力が広がる`,cost:0,tier:`key`,eff:{},x:0,y:0,req:[]}),yb.forEach((t,n)=>{let r=n/6*Math.PI*2-Math.PI/2,i=`core`;t.forEach((a,o)=>{let s=o===t.length-1?`key`:o%3==2?`major`:`minor`,c=130+o*78,l=(o%2?1:-1)*(o>0&&o<t.length-1?.16:0)*(o%3==1),u=r+l,d=`b${n}_${o}`;e.push({id:d,br:n,name:a[0],desc:a[1],eff:a[2],cost:s===`key`?12:s===`major`?6:3+Math.floor(o/2),tier:s,x:Math.cos(u)*c,y:Math.sin(u)*c,req:[i]}),i=d})}),e})(),xb=[{id:`pyon`,name:`ぴょんた`,role:`攻撃`,desc:`小さな体で体当たりを繰り返すうさぎ。`,col:`#ff8aa8`,branches:[`連打ラッシュ`,`一撃の大跳躍`,`分身体当たり`]},{id:`hinoko`,name:`ひのこ`,role:`攻撃`,desc:`火の玉を吐く子竜。`,col:`#ff9a4a`,branches:[`火炎放射`,`爆ぜる火球`,`燃え広がる炎`]},{id:`kiraboshi`,name:`きらぼし`,role:`攻撃`,desc:`星を降らせる小さな星の精。`,col:`#ffe36a`,branches:[`流れ星の雨`,`巨大な一番星`,`追いかける星`]},{id:`mofu`,name:`もふまる`,role:`回復・守り`,desc:`ふわふわの毛で傷を癒やす羊。`,col:`#f4f0ff`,branches:[`じわじわ回復`,`危ない時の大回復`,`回復の綿雲`]},{id:`kame`,name:`かめごん`,role:`回復・守り`,desc:`甲羅の盾で守る亀。`,col:`#8adf9a`,branches:[`身代わりの盾`,`反射の甲羅`,`守りの結界`]},{id:`hotaru`,name:`ほたりん`,role:`回復・守り`,desc:`光の粉で体を守る蛍。`,col:`#c8ff7a`,branches:[`光の衣`,`倒れても一度起こす`,`光で傷をふさぐ`]},{id:`kumo`,name:`あみぐも`,role:`妨害`,desc:`糸で敵の足を止める子蜘蛛。`,col:`#c8a8ff`,branches:[`足止めの網`,`絡みつく糸の罠`,`網を張る陣地`]},{id:`yuki`,name:`ゆきんこ`,role:`妨害`,desc:`冷たい息で敵を凍えさせる雪の子。`,col:`#a8e8ff`,branches:[`凍える息`,`氷の柱`,`吹雪`]},{id:`nemu`,name:`ねむねこ`,role:`妨害`,desc:`あくびで敵を眠らせる猫。`,col:`#ffc8e8`,branches:[`眠りのあくび`,`夢の中の混乱`,`ぐっすり範囲睡眠`]},{id:`gaogao`,name:`がおがお`,role:`引きつけ`,desc:`大きな声で敵を引きつける小さなライオン。`,col:`#ffb84a`,branches:[`挑発の咆哮`,`頑丈なたてがみ`,`反撃の爪`]},{id:`piyo`,name:`ぴよすけ`,role:`支援`,desc:`歌で力を高めるひよこ。`,col:`#fff07a`,branches:[`攻撃の歌`,`速さの歌`,`会心の歌`]},{id:`kogane`,name:`こがねむし`,role:`支援`,desc:`宝を見つけてくる黄金の虫。`,col:`#ffd84a`,branches:[`ポイント集め`,`回復の実を探す`,`宝箱の嗅覚`]}],Sb=[`sword`,`dagger`,`spear`,`bow`,`gadget`,`hammer`,`staff`,`brush`],Cb=[[`axe`,8],[`scythe`,16],[`whip`,24],[`fist`,32],[`tome`,40],[`fan`,48],[`gunlance`,56],[`kusari`,64],[`shield`,72],[`umbrella`,80],[`harp`,88],[`boomerang`,95],[`hero`,101]].map(([e,t])=>({id:e,floor:t,get name(){return _b.find(t=>t.id===e)?.name||``}}));function wb(e){return _b.filter(t=>Sb.includes(t.id)||e.includes(t.id))}var Tb=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild};function Eb(){let e=Y.d.settings,t=window.GAME;if(document.documentElement.style.setProperty(`--bs`,String(e.btnScale)),document.documentElement.style.setProperty(`--ba`,String(e.btnAlpha)),document.body.classList.toggle(`lefthand`,!!e.leftHand),document.body.classList.toggle(`nodmg`,!e.dmgNum),t?.R){let r=t.R;r.auto=e.quality===`auto`,r.r.toneMappingExposure=e.bright,r.hd&&(r.hd.uniforms.uBlur.value=e.blur?n.mobile?1.6:2.4:0);let i=e.quality===`low`?.6:e.quality===`high`?Math.min(2,devicePixelRatio):Math.min(n.mobile?1.5:2,devicePixelRatio);r.low||(r.r.setPixelRatio(i),r.resize())}X.vol()}var e8={up:`上へ移動`,down:`下へ移動`,left:`左へ移動`,right:`右へ移動`,attack:`攻撃(長押しで溜め)`,dodge:`回避`,act:`調べる`,tree:`強化ツリー`,menu:`メニュー`,sk1:`技1`,sk2:`技2`,sk3:`技3`,sk4:`技4`,ougi:`奥義`},t8=e=>e.replace(/^Key/,``).replace(/^Digit/,``).replace(`Space`,`スペース`).replace(`ShiftLeft`,`左Shift`).replace(`ShiftRight`,`右Shift`).replace(`ControlLeft`,`左Ctrl`).replace(`Arrow`,`矢印`).replace(`Enter`,`Enter`);function n8(e,t){let r=Y.d.settings,i=`sound`,a=Tb(`<div class="pause setx"><div class="panel fade-in"><h3>${t.pausedTitle?`一時停止`:`設定`}<small>${n.mobile?``:`P / Esc で閉じる`}</small></h3>${t.extraTop||``}
    <div class="stabs"><button data-t="sound">音</button><button data-t="view">画面</button><button data-t="ctrl">操作</button><button data-t="other">その他</button></div><div class="sbody"></div><div class="sfoot"><button class="btn gold" data-a="close">戻る</button></div></div></div>`);e.appendChild(a);let o=a.querySelector(`.sbody`),s=(e,t,n,i,a,o=e=>String(Math.round(e*100))+`%`)=>`<div class="srow"><span>${t}</span><input type="range" min="${n}" max="${i}" step="${a}" value="${r[e]}" data-k="${e}"><em>${o(r[e])}</em></div>`,c=(e,t,n=``)=>`<div class="srow"><span>${t}${n?`<small>${n}</small>`:``}</span><button class="tog ${r[e]?`on`:``}" data-tg="${e}"><i></i></button></div>`,l=(e,t,n)=>`<div class="srow"><span>${t}</span><div class="seg">${n.map(([t,n])=>`<button data-sk="${e}" data-v="${t}" class="${r[e]===t?`on`:``}">${n}</button>`).join(``)}</div></div>`,u=()=>{a.querySelectorAll(`[data-t]`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===i)),i===`sound`&&(o.innerHTML=s(`bgm`,`音楽`,0,1,.05)+s(`se`,`効果音`,0,1,.05)),i===`view`&&(o.innerHTML=l(`quality`,`画質`,[[`low`,`軽い`],[`auto`,`おまかせ`],[`high`,`きれい`]])+s(`bright`,`明るさ`,.6,1.5,.05)+c(`blur`,`上下のぼかし`,`ミニチュアのような見え方`)+c(`shake`,`画面の揺れ`)+c(`dmgNum`,`ダメージの数字`)),i===`ctrl`&&(o.innerHTML=n.mobile?s(`btnScale`,`ボタンの大きさ`,.7,1.4,.05)+s(`btnAlpha`,`ボタンの濃さ`,.3,1,.05)+c(`leftHand`,`左利き配置`,`ボタンを左、移動を右にする`)+c(`stickFixed`,`移動スティックを固定`,`触れた場所ではなく左下に出す`)+c(`vibrate`,`振動`):`<div class="keys">${Object.keys(y3).map(e=>`<div class="srow"><span>${e8[e]}</span><button class="kb" data-key="${e}">${t8(b3.K[e])}</button></div>`).join(``)}</div><div class="srow"><span></span><button class="btn" data-a="kreset">キー配置を元に戻す</button></div><p class="snote">マウスの左クリックでも攻撃できます。Escはいつでもメニューを開きます。</p>`),i===`other`&&(o.innerHTML=s(`textSpeed`,`会話の文字の速さ`,.5,2.5,.1,e=>e.toFixed(1)+`倍`)+`<div class="srow"><span>はじまりの映像</span><button class="btn" data-a="intro">もう一度見る</button></div>`),o.querySelectorAll(`input[type=range]`).forEach(e=>e.oninput=()=>{let t=e.dataset.k;r[t]=+e.value;let n=e.nextElementSibling;n.textContent=t===`textSpeed`?(+e.value).toFixed(1)+`倍`:Math.round(e.value*100)+`%`,Y.write(),Eb()}),o.querySelectorAll(`[data-tg]`).forEach(e=>e.onclick=()=>{let t=e.dataset.tg;r[t]=!r[t],e.classList.toggle(`on`),X.play(`ui`),Y.write(),Eb()}),o.querySelectorAll(`[data-sk]`).forEach(e=>e.onclick=()=>{let t=e.dataset.sk;r[t]=e.dataset.v,o.querySelectorAll(`[data-sk=${t}]`).forEach(e=>e.classList.remove(`on`)),e.classList.add(`on`),X.play(`ui`),Y.write(),Eb()}),o.querySelectorAll(`[data-key]`).forEach(e=>e.onclick=()=>{let t=e.dataset.key;e.textContent=`キーを押す…`,e.classList.add(`wait`);let n=e=>{if(e.preventDefault(),e.stopPropagation(),removeEventListener(`keydown`,n,!0),e.code!==`Escape`){for(let n in b3.K)b3.K[n]===e.code&&n!==t&&(b3.K[n]=b3.K[t]);b3.K[t]=e.code,r.keys={...b3.K},Y.write()}u(),X.play(`ok`)};addEventListener(`keydown`,n,!0)});let e=o.querySelector(`[data-a=kreset]`);e&&(e.onclick=()=>{Object.assign(b3.K,y3),r.keys={},Y.write(),u()});let t=o.querySelector(`[data-a=intro]`);t&&(t.onclick=()=>{d(),window.GAME?.playIntro?.()})};a.querySelectorAll(`[data-t]`).forEach(e=>e.onclick=()=>{i=e.dataset.t,X.play(`ui`),u()}),u();let d=()=>{a.remove(),removeEventListener(`keydown`,f),t.onClose()},f=e=>{e.code!==`Escape`&&e.code!==b3.K.menu||a.querySelector(`.wait`)||(e.preventDefault(),X.play(`ui`),d())};return setTimeout(()=>addEventListener(`keydown`,f),50),a.querySelector(`[data-a=close]`).onclick=()=>{X.play(`ui`),d()},t.bind?.(a),a}var r8=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},i8=class{root=document.getElementById(`ui`);hud;promptEl=null;dlgOpen=!1;modal=!1;add(e){return this.root.appendChild(e),e}slide(e){return new Promise(t=>{let n=r8(`<div class="slidew"><i></i><i></i><i></i></div>`);document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add(`in`)),setTimeout(async()=>{await e(),n.classList.add(`out`),setTimeout(()=>{n.remove(),t()},520)},480)})}climb(e,t,n,r){return new Promise(i=>{let a=r8(`<div class="climb"><div class="steps">${Array.from({length:14},(e,t)=>`<i style="--i:${t}"></i>`).join(``)}</div><div class="cf"><span class="a">${e}</span><span class="ar">▲</span><span class="b">${t}</span><small>${n}</small></div></div>`);document.body.appendChild(a),X.play(`door`),setTimeout(async()=>{a.classList.add(`up`),X.play(`unlock`),await r(),setTimeout(()=>{a.classList.add(`out`),setTimeout(()=>{a.remove(),i()},600)},900)},900)})}defeat(e,t){let n=r8(`<div class="defeat2 ${t?`big`:``}"><i></i><div><small>${t?`大いなる主`:`層の主`}</small><b>${e}</b><em>討ち果たした</em></div><i></i></div>`);document.body.appendChild(n),setTimeout(()=>n.classList.add(`out`),t?2400:1800),setTimeout(()=>n.remove(),t?3e3:2400)}quiet(){let e=r8(`<div class="quiet">${Array.from({length:24},(e,t)=>`<i style="--x:${Math.random()*100}vw;--d:${Math.random()*3}s;--s:${.6+Math.random()}"></i>`).join(``)}</div>`);document.body.appendChild(e),setTimeout(()=>e.remove(),4200)}sigCall(e,t,n){let r=r8(`<div class="sigcall"><small>${e}</small><b>${t}</b></div>`);r.style.setProperty(`--sc`,`#`+n.toString(16).padStart(6,`0`)),document.body.appendChild(r),setTimeout(()=>r.remove(),1600)}toast(e){let t=r8(`<div class="toast">${e}</div>`);document.body.appendChild(t),setTimeout(()=>t.remove(),2500)}banner(e,t){let n=r8(`<div class="banner"><div class="n">${e}</div><div class="s">${t}</div><div class="ln"></div></div>`);document.body.appendChild(n),n.animate([{opacity:0,transform:`scale(1.08)`},{opacity:1,transform:`none`,offset:.15},{opacity:1,offset:.8},{opacity:0}],{duration:2600,easing:`ease-out`}).onfinish=()=>n.remove()}wipe(e){return new Promise(t=>{let n=r8(`<div class="wipe"></div>`);document.body.appendChild(n),n.animate([{clipPath:`circle(0% at 50% 50%)`},{clipPath:`circle(75% at 50% 50%)`}],{duration:380,easing:`cubic-bezier(.6,0,.4,1)`,fill:`forwards`}).onfinish=async()=>{await e(),await new Promise(e=>setTimeout(e,120)),n.style.clipPath=``,n.animate([{clipPath:`circle(75% at 50% 50%)`,opacity:1},{clipPath:`circle(0% at 50% 50%)`,opacity:1}],{duration:480,easing:`cubic-bezier(.6,0,.4,1)`,fill:`forwards`}).onfinish=()=>{n.remove(),t()}}})}prompt(e,t=0,r=0){if(!e){this.promptEl?.remove(),this.promptEl=null;return}this.promptEl||(this.promptEl=r8(`<div class="prompt"></div>`),document.body.appendChild(this.promptEl));let i=(n.mobile?``:`<span class="kbd">E</span>`)+`<i class="pk"><svg viewBox="0 0 20 20"><path d="M8 3h4l-.6 9h-2.8z" fill="#2a1204"/><circle cx="10" cy="15.6" r="2.1" fill="#2a1204"/></svg></i>`;this.promptEl.innerHTML=i+`<b>`+e+`</b>`,this.promptEl.style.left=t+`px`,this.promptEl.style.top=r+`px`}dialog(e,t,r){return new Promise(i=>{this.dlgOpen=!0;let a=/ミルラ/.test(e)?`guide`:``,o=r8(`<div class="dialog panel fade-in${a?` has-por`:``}">${a?`<div class="por"><img src="/Tower-of-Time-Killing2/ui/${a}.webp" alt=""></div>`:``}<div class="who"><span>${e}</span></div><div class="txt"></div><div class="choices"></div><div class="nx">${n.mobile?`タップで進む`:`E / クリックで進む`}</div></div>`);this.add(o);let s=o.querySelector(`.txt`),c=o.querySelector(`.choices`),l=0,u=0,d=``,f=()=>{d=t[l];let e=0;s.textContent=``,clearInterval(u),u=setInterval(()=>{s.textContent=d.slice(0,++e),e%2==0&&X.play(`ui`),e>=d.length&&(clearInterval(u),u=0,l===t.length-1&&r&&p())},28/(Y.d.settings.textSpeed||1))},p=()=>{c.innerHTML=``,r.forEach((e,t)=>{let n=r8(`<button class="btn">${e}</button>`);n.onclick=e=>{e.stopPropagation(),X.play(`ok`),m(t)},c.appendChild(n)})},m=e=>{o.remove(),removeEventListener(`keydown`,g),this.dlgOpen=!1,setTimeout(()=>i(e),50)},h=()=>{u?(clearInterval(u),u=0,s.textContent=d,l===t.length-1&&r&&p()):l===t.length-1?r||m(0):(l++,f())},g=e=>{[`KeyE`,`Enter`,`Space`,`KeyJ`].includes(e.code)&&(e.preventDefault(),h())};o.onclick=h,setTimeout(()=>addEventListener(`keydown`,g),80),f()})}title(e){let t=e4.news.filter(e=>!Y.d.seenNews.includes(e.id)).length,r=r8(`<div class="title"><div class="logo fade-in"><div class="jp">ひまつぶしの塔<span class="two">2</span></div><span class="en">TOWER OF TIME-KILLING II</span><div class="line"></div></div>
      <div class="menu"><button class="btn gold" data-a="start">塔へ入る<small>ENTER THE TOWER</small></button><button class="btn" data-a="news">お知らせ<small>NEWS</small></button><button class="btn" data-a="opt">設定<small>SETTINGS</small></button></div>
      <button class="btn newsBtn" data-a="news" style="position:absolute">お知らせ ${t?`<span class="badge">${t}</span>`:``}</button>
      <div class="ver">ver 0.2 (1222-0823) ・ ${n.mobile?`スマホ版`:`PC版`}</div></div>`);n.mobile&&r.querySelector(`.newsBtn`).remove(),this.add(r),r.querySelectorAll(`[data-a]`).forEach(t=>t.onclick=n=>{n.stopPropagation(),X.unlock(),X.play(`ok`);let i=t.dataset.a;i===`start`?(r.remove(),e()):i===`news`?this.news(()=>{r.querySelector(`.badge`)?.remove()}):i===`opt`&&this.settings()});let i=()=>{X.unlock(),l2.play(`title`),removeEventListener(`pointerdown`,i),removeEventListener(`keydown`,i)};return addEventListener(`pointerdown`,i),addEventListener(`keydown`,i),r}news(e){this.modal=!0;let t=new Set(Y.d.seenNews),n=r8(`<div class="news panel fade-in"><header><b>お知らせ</b><button class="x">✕</button></header><div class="list">${e4.news.map(e=>`<article class="${t.has(e.id)?``:`new`}"><span class="tag">${e.tag}</span><time>${e.date}</time><h4>${e.title}</h4><p>${e.body}</p></article>`).join(``)||`<p style="color:var(--dim)">お知らせはありません</p>`}</div></div>`);this.add(n);for(let e of e4.news)t.add(e.id);Y.d.seenNews=[...t],Y.write(),n.querySelector(`.x`).onclick=()=>{X.play(`ui`),n.remove(),this.modal=!1,e?.()}}settings(e){if(this.modal)return;this.modal=!0;let t=e?`<div class="pmenu">${e.onPets?`<button class="btn" data-a="pets">お供の一覧</button><button class="btn" data-a="dex">敵の図鑑</button><button class="btn" data-a="ach">実績と着せ替え</button>`:``}${e.onTitle?`<button class="btn" data-a="title">タイトルへ</button>`:``}</div>`:``;n8(document.body,{pausedTitle:!!e,extraTop:t,onClose:()=>{this.modal=!1},bind:t=>{let n=t.querySelector(`[data-a=pets]`);n&&(n.onclick=()=>e.onPets());let r=t.querySelector(`[data-a=dex]`);r&&(r.onclick=()=>e.onDex());let i=t.querySelector(`[data-a=ach]`);i&&(i.onclick=()=>this.wardrobe());let a=t.querySelector(`[data-a=title]`);a&&(a.onclick=()=>{t.remove(),this.modal=!1,e.onTitle()})}})}achToast(e){let t=e.rw,n=[t.outfit?`服装「${g2.find(e=>e.id===t.outfit)?.name}」`:``,t.skin?`色「${h2.find(e=>e.id===t.skin)?.name}」`:``,t.wcol?`武器の彩り「${_2.find(e=>e.id===t.wcol)?.name}」`:``,t.title?`称号「${t.title}」`:``,t.sp?`強化ポイント+${t.sp}`:``].filter(Boolean),r=r8(`<div class="achT"><i>★</i><div><small>実績を達成</small><b>${e.name}</b><span>${n.join(`・`)}</span></div></div>`);document.body.appendChild(r),X.play(`unlock`),setTimeout(()=>r.classList.add(`out`),3600),setTimeout(()=>r.remove(),4200)}wardrobe(e=`ach`){let t=r8(`<div class="sheetv wardrobe"><div class="panel fade-in"><div class="whead"><h3>実績と着せ替え <small>${C2.filter(e=>w2.has(e.id)).length} / ${C2.length}</small></h3><div class="wtabs"><button data-t="ach">実績</button><button data-t="outfit">服装</button><button data-t="skin">色</button><button data-t="wcol">武器の彩り</button><button data-t="title">称号</button></div></div><div class="wdb"></div><div class="wfoot"><button class="btn gold" data-a="x">閉じる</button></div></div></div>`);document.body.appendChild(t);let n=t.querySelector(`.wdb`),r=e,i=Y.d.weapon,a=()=>{if(t.querySelectorAll(`.wtabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===r)),r===`ach`&&(n.innerHTML=`<div class="alist">${C2.map(e=>{let t=w2.has(e.id),n=Math.min(1,e.prog()/e.goal),r=e.rw;return`<div class="ai ${t?`got`:``}"><i>${t?`★`:`☆`}</i><div><b>${e.name}</b><small>${e.desc}</small><div class="pb"><span style="width:${n*100}%"></span></div></div><em>${[r.outfit?`服装`:``,r.skin?`色`:``,r.wcol?`彩り`:``,r.title?`称号`:``,r.sp?`P+`+r.sp:``].filter(Boolean).join(` `)}</em></div>`}).join(``)}</div>`),r===`outfit`&&(n.innerHTML=`<p class="dim">服と髪型がまるごと変わる。色は「色」で重ねて選べる。</p><div class="ogrid">${g2.map(e=>{let t=w2.outfitOpen(e.id);return`<button class="of ${(Y.d.outfit||`base`)===e.id?`on`:``}" data-o="${e.id}" ${t?``:`disabled`}><img src="/Tower-of-Time-Killing2/ui/outfit_${e.id}.webp" alt="" style="${t?``:`filter:brightness(0) opacity(.5)`}"><b>${t?e.name:`？？？`}</b><small>${t?e.desc:C2.find(t=>t.rw.outfit===e.id)?.desc+`で手に入る`}</small></button>`}).join(``)}</div>`,n.querySelectorAll(`.of`).forEach(e=>e.onclick=async()=>{let t=e.dataset.o;Y.d.outfit!==t&&(Y.d.outfit=t,Y.write(),X.play(`ok`),e.classList.add(`loading`),await window.GAME?.W?.hero?.reloadOutfit(),a())})),r===`skin`&&(n.innerHTML=`<div class="sgrid">${h2.map(e=>{let t=w2.skinOpen(e.id);return`<button class="sk2 ${Y.d.skin===e.id?`on`:``}" data-s="${e.id}" ${t?``:`disabled`}><canvas width="90" height="110"></canvas><b>${t?e.name:`？？？`}</b><small>${t?e.desc:C2.find(t=>t.rw.skin===e.id)?.desc+`で手に入る`}</small></button>`}).join(``)}</div>`,n.querySelectorAll(`.sk2`).forEach(e=>{let t=e.dataset.s;d8(e.querySelector(`canvas`),h2.find(e=>e.id===t),w2.skinOpen(t)),e.onclick=()=>{Y.d.skin=t,Y.write(),window.GAME?.W?.hero?.applySkin(),X.play(`ok`),a()}})),r===`wcol`){let e=_b.find(e=>e.id===i)?.name;n.innerHTML=`<p class="dim">いま持っている「${e}」の振りの色を変える。武器ごとに選べる。</p><div class="cgrid">${_2.map(e=>{let t=w2.wcolOpen(e.id),n=(Y.d.wskin?.[i]||`def`)===e.id,r=e.col===null?_b.find(e=>e.id===i).col:e.col;return`<button class="cw ${n?`on`:``}" data-c="${e.id}" ${t?``:`disabled`} style="--c:#${r.toString(16).padStart(6,`0`)}"><i></i><b>${t?e.name:`？？？`}</b></button>`}).join(``)}</div>`,n.querySelectorAll(`.cw`).forEach(e=>e.onclick=()=>{(Y.d.wskin||={})[i]=e.dataset.c,Y.write(),X.play(`ok`),a()})}if(r===`title`){let e=w2.titles();n.innerHTML=`<p class="dim">称号はロビーの看板と、塔の結果に出る。</p><div class="tlist"><button class="tt ${Y.d.title?``:`on`}" data-x="">つけない</button>${e.map(e=>`<button class="tt ${Y.d.title===e?`on`:``}" data-x="${e}">${e}</button>`).join(``)}${C2.filter(e=>e.rw.title&&!w2.has(e.id)).map(e=>`<button class="tt" disabled>？？？</button>`).join(``)}</div>`,n.querySelectorAll(`.tt:not([disabled])`).forEach(e=>e.onclick=()=>{Y.d.title=e.dataset.x,Y.write(),X.play(`ok`),a()})}};t.querySelectorAll(`.wtabs button`).forEach(e=>e.onclick=()=>{r=e.dataset.t,X.play(`ui`),a()}),a(),t.querySelector(`[data-a=x]`).onclick=()=>{X.play(`ui`),t.remove()}}petList(e){let t=r8(`<div class="sheetv"><div class="panel fade-in"><h3>お供の一覧 <small>${e.length} / ${xb.length} 匹と冒険した</small></h3><div class="pgrid">${xb.map(t=>`<div class="pc ${e.includes(t.id)?`met`:``}" style="--pc:${t.col}"><div class="pa"><img src="/Tower-of-Time-Killing2/pets/${t.id}.webp" alt=""></div><b>${t.name}</b><span class="rl">${t.role}</span><p>${t.desc}</p><div class="br">${t.branches.map(e=>`<i>${e}</i>`).join(``)}</div>${e.includes(t.id)?`<em>共に登った</em>`:``}</div>`).join(``)}</div><button class="btn gold" data-a="x">閉じる</button></div></div>`);document.body.appendChild(t),t.querySelector(`[data-a=x]`).onclick=()=>{X.play(`ui`),t.remove()}}dex(e){let t=Y.d.dex||{},n=Object.keys(e.enemies).length,r=r8(`<div class="sheetv"><div class="panel fade-in"><h3>敵の図鑑 <small>${Object.keys(t).filter(t=>e.enemies[t]).length} / ${n} 体</small></h3><div class="dtabs">${e.biomes.map((e,t)=>`<button class="btn ${t?``:`sel`}" data-b="${e.id}">${e.name.replace(/^第100層 /,``)}</button>`).join(``)}<button class="btn" data-b="deep">地下の影</button></div><div class="dlist"></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);document.body.appendChild(r);let i=r.querySelector(`.dlist`),a=n=>{let r=Object.values(e.enemies).filter(t=>n===`deep`?t.basement:!t.basement&&(t.id.startsWith(n+`_`)||t.boss&&e.floors[t.floor]?.biome===n||n===`throne`&&(t.id===`g100`||t.id===`roof`)));i.innerHTML=r.map(e=>t[e.id]?`<div class="de known ${e.boss?`boss`:``}" data-e="${e.id}"><canvas width="64" height="64"></canvas><div><b>${e.name}</b><small>${e.boss?`主`:`通常`} ・ ${e.basement?`地下`:`第`}${Math.min(100,e.floor)}層 ・ 倒した数 ${t[e.id]}</small></div></div>`:`<div class="de unk ${e.boss?`boss`:``}"><div class="q">?</div><div><b>？？？</b><small>${e.boss?`主`:`通常`} ・ まだ出会っていない</small></div></div>`).join(``),i.querySelectorAll(`.known`).forEach(n=>{let r=e.enemies[n.dataset.e];o8(n.querySelector(`canvas`),r,!1),n.onclick=()=>this.dexDetail(r,t[r.id])})};r.querySelectorAll(`[data-b]`).forEach(e=>e.onclick=()=>{r.querySelectorAll(`[data-b]`).forEach(e=>e.classList.remove(`sel`)),e.classList.add(`sel`),X.play(`ui`),a(e.dataset.b)}),a(e.biomes[0].id),r.querySelector(`[data-a=x]`).onclick=()=>{X.play(`ui`),r.remove()}}dexDetail(e,t){let n={melee:`近接`,aoe:`範囲`,shot:`弾`,beam:`光線`,lob:`投てき`,spikeLine:`連鎖`,strikeRing:`輪`,blink:`瞬間移動`,leap:`跳びかかり`,summon:`召喚`,place:`設置`,zoneSt:`呪域`,wind:`突風`,barrage:`弾幕`,buff:`強化`,cross:`十字`,waves:`波動`,pull:`引き寄せ`,sweepWall:`薙ぎ払い`,boom:`自爆`,steal:`吸収`,floorfire:`炎の床`,pillars:`柱`,belts:`帯`},r=r8(`<div class="sheetv dd"><div class="panel fade-in"><div class="ddl"><canvas width="220" height="220"></canvas><div class="ddst"><span>体力 <b>${e.hp}</b></span><span>強さ <b>${Math.round(e.atk)}</b></span><span>速さ <b>${(e.spd||0).toFixed(1)}</b></span></div></div><div class="ddr"><small>${e.boss?`主`:`通常の敵`} ・ ${e.basement?`地下`:`第`}${Math.min(100,e.floor)}層</small><h3>${e.name}</h3><p>${e.desc||``}</p>${e.sig?`<div class="sig">固有技「${e.sig}」</div>`:``}<div class="mv">${(e.moves||[]).map(e=>`<i>${e.sig||n[e.kind||`melee`]||`技`}</i>`).join(``)}</div><small>倒した数 ${t}</small></div><button class="btn gold" data-a="x">閉じる</button></div></div>`);document.body.appendChild(r),o8(r.querySelector(`canvas`),e,!0),r.querySelector(`[data-a=x]`).onclick=()=>{X.play(`ui`),r.remove()}}petCard(e){return new Promise(t=>{this.modal=!0;let n=`/Tower-of-Time-Killing2/pets/`,r=xb.length,i=xb.findIndex(t=>t.id===e.id),a=r8(`<div class="petsel"><div class="ps-bg"></div><div class="ps-circle"><i></i><i></i><i></i></div><div class="ps-title">塔がお供を選んでいる…</div><div class="ps-ring">${xb.map((e,t)=>`<div class="ps-it" style="--a:${t*360/r}deg;--pc:${e.col}"><img src="${n}${e.id}.webp" alt=""></div>`).join(``)}</div><div class="ps-flash"></div><div class="ps-rays"></div><div class="ps-card"></div><div class="ps-skip">タップで飛ばす</div></div>`);this.add(a);let o=a.querySelector(`.ps-ring`),s=[...a.querySelectorAll(`.ps-it`)];X.play(`charge`);let c=-(i*360/r)-1440,l=performance.now(),u=0,d=!1,f=0,p=e=>1-(1-e)**4,m=e=>{let t=Math.min(1,(e-l)/3200),n=c*p(t);o.style.transform=`rotateX(-12deg) rotateY(${n}deg)`;let i=Math.floor(-n/(360/r));i!==u&&(u=i,X.play(`ui`)),s.forEach((e,t)=>{let i=((t*360/r+n)%360+360)%360,a=Math.cos(i*Math.PI/180);e.style.opacity=String(.35+.65*Math.max(0,a)),e.style.filter=`brightness(${.5+.7*Math.max(0,a)}) drop-shadow(0 0 ${a>.9?14:0}px var(--pc))`}),t<1?f=requestAnimationFrame(m):h()},h=()=>{if(!d){d=!0,cancelAnimationFrame(f),o.style.transform=`rotateX(-12deg) rotateY(${c}deg)`,a.classList.add(`hit`),s.forEach((e,t)=>{t===i?e.classList.add(`win`):e.classList.add(`out`)}),X.play(`unlock`);for(let t=0;t<26;t++){let n=document.createElement(`b`);n.className=`ps-spark`;let r=Math.random()*Math.PI*2,i=120+Math.random()*220;n.style.setProperty(`--dx`,Math.cos(r)*i+`px`),n.style.setProperty(`--dy`,Math.sin(r)*i*.7+`px`),n.style.background=t%3?e.col:`#fff8d0`,n.style.animationDelay=Math.random()*.15+`s`,a.appendChild(n)}setTimeout(()=>{let r=a.querySelector(`.ps-card`);r.style.setProperty(`--pc`,e.col),r.innerHTML=`<div class="pc-art"><div class="pc-halo"></div><img src="${n}${e.id}.webp" alt=""></div><div class="pc-body"><div class="pc-sub">今回のお供</div><h3>${[...e.name].map((e,t)=>`<span style="animation-delay:${.05+t*.07}s">${e}</span>`).join(``)}</h3><div class="pc-role">${e.role}</div><p>${e.desc}</p><div class="pc-br"><small>登るほど、この子は自分で3つの道のどれかへ育っていく</small>${e.branches.map((e,t)=>`<span style="animation-delay:${.6+t*.12}s">${e}</span>`).join(``)}</div><button class="btn gold">いっしょに登る</button></div>`,a.classList.add(`show`),X.play(`ok`),r.querySelector(`button`).onclick=e=>{e.stopPropagation(),X.play(`ok`),a.classList.add(`bye`),setTimeout(()=>{a.remove(),this.modal=!1,t()},380)}},650)}};a.addEventListener(`pointerdown`,()=>{d||h()}),f=requestAnimationFrame(m)})}makeHud(){return this.hud=r8(`<div class="hud"><div class="floor"><i class="fgem"></i><div class="ft"><div class="n"></div><div class="s"></div></div></div>
    <div class="sp"><i class="spgem"></i><div><b></b><small>強化ポイント</small></div></div><div class="pet"></div>
    <div class="status"><div class="wep"><div class="ic"></div><div class="info"><div class="nm"></div><div class="combo"><i></i><i></i><i></i></div></div></div>
    <div class="hp"><div class="por"><img class="hface" src="BUui/face_hero.webp" alt=""></div><div class="hpw"><div class="frame"><span class="lab">HP</span><div class="bar"><div class="ghost"></div><div class="fill"></div><div class="tick"></div></div></div><div class="num"><span class="cur">0</span><span class="sl">/</span><span class="max">0</span></div></div></div></div>
    <div class="boss"><div class="bn"><i></i><span class="nm"></span><i></i></div><div class="frame"><div class="bar"><div class="ghost"></div><div class="fill"></div><div class="tick"></div></div></div></div>
    <div class="hint"><span><span class="kbd">J</span>攻撃<em>長押しで溜め</em></span><span><span class="kbd wide">Space</span>回避</span><span><span class="kbd">E</span>調べる</span><span><span class="kbd wide">Tab</span>強化</span><span><span class="kbd wide">Esc</span>メニュー</span></div>
    <div class="skbar">${[0,1,2,3].map(e=>`<div class="sk" data-i="${e}"><div class="g"></div><div class="cdm"></div><b class="cdn"></b><span class="key"></span></div>`).join(``)}<div class="sk ou"><div class="g"></div><svg class="ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle class="fillc" cx="20" cy="20" r="17"/></svg><span class="key"></span><em>奥義</em></div></div><div class="skname"></div></div>`.replace(/BU/g,`/Tower-of-Time-Killing2/`)),this.add(this.hud),n.mobile&&this.touch(),this.hud.querySelectorAll(`.skbar .sk`).forEach((e,t)=>{let n=t<4?`sk`+(t+1):`ougi`;e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),b3.press(n),setTimeout(()=>b3.release(n),80)})}),this.hud}updSkills(e,t){let r=this.hud?.querySelector(`.skbar`);if(!r)return;let i=m2.load_(t),a=t+`|`+i.sk.join(`,`)+`|`+i.ou,o=b3.K;r.dataset.k!==a&&(r.dataset.k=a,r.querySelectorAll(`.sk`).forEach((e,r)=>{let a=e,s=r<4?i.sk[r]:i.ou,c=s?m2.node(t,s):null,l=c?m2.tree(t).br[c.b]?.col||`#fff`:`#555`;a.classList.toggle(`empty`,!c),a.style.setProperty(`--c`,l),a.querySelector(`.g`).innerHTML=c?u8(c,l):``,a.title=c?c.n:``,a.querySelector(`.key`).textContent=n.mobile?``:l8(r<4?o[`sk`+(r+1)]:o.ougi)})),r.querySelectorAll(`.sk`).forEach((t,n)=>{let r=t;if(n<4){let t=e.cds[n]>0?e.cds[n]/e.cdMax[n]:0;r.querySelector(`.cdm`).style.setProperty(`--p`,String(t)),r.querySelector(`.cdn`).textContent=e.cds[n]>0?e.cds[n]<1?e.cds[n].toFixed(1):String(Math.ceil(e.cds[n])):``,r.classList.toggle(`ready`,!!i.sk[n]&&e.cds[n]<=0)}else r.querySelector(`.fillc`).style.strokeDashoffset=String(106.8*(1-e.gauge/100)),r.classList.toggle(`ready`,e.gauge>=100&&!!i.ou)})}skillName(e,t){let n=this.hud?.querySelector(`.skname`);n&&(n.textContent=e,n.style.setProperty(`--c`,typeof t==`number`?`#`+t.toString(16).padStart(6,`0`):t),n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`))}ougiCut(e,t,n){return new Promise(r=>{let i=`/Tower-of-Time-Killing2/`,a=`${i}ui/cut/${Y.d.outfit||`base`}_${window.GAME?.W?.hero?.w?.id||Y.d.weapon||`sword`}.webp`,o=r8(`<div class="oc" style="--c:${t}"><canvas class="ocsp"></canvas><div class="ocbar t"></div><div class="ocbar b"></div>
      <div class="ocp p1"><div class="ocin" style="background-image:url(${a})"></div></div>
      <div class="ocp p2"><div class="ocglow"></div><img class="occh g1" src="${a}" alt=""><img class="occh g2" src="${a}" alt=""><img class="occh" src="${a}" alt=""></div>
      <div class="ocp p3"><img class="ocw" src="${i}ui/${n}.webp" alt=""></div>
      <div class="octt"><small>奥 義</small><b style="font-size:min(8vw,${Math.round(70/Math.max(3,e.length))}vw,96px)">${e}</b><i class="ink"></i></div><div class="ocflash"></div></div>`);document.body.appendChild(o),X.play(`cut`);let s=o.querySelector(`.ocsp`);s.width=innerWidth,s.height=innerHeight;let c=s.getContext(`2d`),l=performance.now(),u=Array.from({length:90},()=>({a:Math.random()*6.28,w:1+Math.random()*4,r0:.25+Math.random()*.3,sp:Math.random()})),d=e=>{if(!o.isConnected)return;let t=(e-l)/1e3;c.clearRect(0,0,s.width,s.height);let n=s.width*.5,r=s.height*.5,i=Math.hypot(n,r);c.globalCompositeOperation=`lighter`;for(let e of u){let a=i*(e.r0+(t*2+e.sp)%1*.25);c.strokeStyle=`rgba(255,255,255,${.25+e.sp*.35})`,c.lineWidth=e.w,c.beginPath(),c.moveTo(n+Math.cos(e.a)*a,r+Math.sin(e.a)*a),c.lineTo(n+Math.cos(e.a)*i,r+Math.sin(e.a)*i),c.stroke()}c.globalCompositeOperation=`source-over`,requestAnimationFrame(d)};requestAnimationFrame(d),setTimeout(()=>X.play(`crit`),380),setTimeout(()=>o.classList.add(`out`),1500),setTimeout(()=>r(),1650),setTimeout(()=>o.remove(),2100)})}setFloor(e,t){this.hud.querySelector(`.floor .n`).textContent=e,this.hud.querySelector(`.floor .s`).textContent=t}setPet(e){let t=this.hud.querySelector(`.pet`);t.innerHTML=e?`<i><img src="/Tower-of-Time-Killing2/ui/face_pet_${e.id}.webp" alt=""></i><span>${e.name}<br><small style="color:var(--dim)">${e.role}</small></span>`:``}setBoss(e,t=1){let n=this.hud.querySelector(`.boss`);n.classList.toggle(`on`,!!e),e&&(n.querySelector(`.nm`).textContent=e,n.querySelector(`.fill`).style.transform=`scaleX(${Math.max(0,t)})`,n.querySelector(`.ghost`).style.transform=`scaleX(${Math.max(0,t)})`)}updHud(e){let t=this.hud,n=Math.max(0,e.hp/e.maxHp),r=t.querySelector(`.hp`);r.querySelector(`.fill`).style.transform=`scaleX(${n})`,r.querySelector(`.ghost`).style.transform=`scaleX(${n})`,r.dataset.st=n>.5?`ok`:n>.2?`mid`:`low`,r.querySelector(`.cur`).textContent=String(e.hp),r.querySelector(`.max`).textContent=String(e.maxHp),t.querySelector(`.sp b`).textContent=String(Y.d.sp);let i=t.querySelector(`.wep .ic`);i.dataset.w!==e.w.id&&(i.dataset.w=e.w.id,i.innerHTML=`<img src="/Tower-of-Time-Killing2/ui/${e.w.id}.webp" alt="">`,t.querySelector(`.wep .nm`).innerHTML=`${e.w.name}<small>${e.w.role}</small>`);{let e=t.querySelector(`.hface`),n=Y.d.outfit||`base`;e&&e.dataset.o!==n&&(e.dataset.o=n,e.src=`/Tower-of-Time-Killing2/ui/`+(n===`base`?`face_hero`:`face_`+n)+`.webp`)}t.querySelectorAll(`.combo i`).forEach((t,n)=>t.classList.toggle(`on`,e.state===`atk`&&e.step>=n))}weaponSelect(e,t,n,r={}){return new Promise(i=>{this.modal=!0;let a=e.includes(t)?t:e[0],o=`mv`,s=()=>{},c=_b.filter(t=>e.includes(t.id)),l=_b.filter(t=>!e.includes(t.id)),u=r8(`<div class="wsel"><div class="panel fade-in"><div class="whead"><h3>${r.title||`武器をえらぶ`}<small>塔の中では持ち替えられない</small></h3><div class="wtabs"><button data-t="mv" class="on">動き</button><button data-t="book">技の書</button><button data-t="eq">技の装備</button></div></div>
      <div class="wbody"><div class="wgrid">${c.map(e=>`<button data-w="${e.id}" style="--wc:#${e.col.toString(16).padStart(6,`0`)}"><img src="/Tower-of-Time-Killing2/ui/${e.id}.webp" alt=""><span>${e.name}</span><i class="wp"></i></button>`).join(``)}${l.map(e=>`<button class="lk" disabled><span class="q">?</span><span>？？？</span></button>`).join(``)}</div>
      <div class="wmain"><div class="wtab" data-p="mv"><div class="wprev"><canvas width="260" height="200"></canvas><div class="wi"><small class="rl"></small><h4></h4><p class="ds"></p><div class="stat"></div><div class="mv"></div><div class="ld"></div></div></div></div><div class="wtab" data-p="book"></div><div class="wtab" data-p="eq"></div></div></div>
      <div class="wfoot"><button class="btn" data-a="no">やめる</button><button class="btn gold" data-a="ok">${r.okLabel||`この武器で挑む`}</button></div></div></div>`);this.add(u);let d=u.querySelector(`canvas`),f=d.getContext(`2d`);f.imageSmoothingEnabled=!1;let p=0,m=e=>e.kind===`arc`?`扇の斬撃`:e.kind===`line`?`突き`:e.kind===`ring`?`周りを一回転`:e.kind===`aoe`?`前方を爆発`:`飛び道具`,h=()=>u.querySelectorAll(`[data-w]`).forEach(e=>{let t=e.dataset.w;e.querySelector(`.wp`).textContent=m2.pts(t)>0?String(m2.pts(t)):``}),g=()=>{let e=m2.load_(a);return`<div class="ldrow">${[0,1,2,3].map(t=>{let n=e.sk[t]?m2.node(a,e.sk[t]):null;return`<span class="lds" title="${n?n.n:``}">${n?u8(n,m2.tree(a).br[n.b].col):``}</span>`}).join(``)}<span class="lds ou">${e.ou?u8(m2.node(a,e.ou),`#f2c66a`):``}</span></div>`},_=()=>{u.querySelectorAll(`.wtabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===o)),u.querySelectorAll(`.wtab`).forEach(e=>e.style.display=e.dataset.p===o?``:`none`),s(),o===`book`&&(s=hb(u.querySelector(`[data-p=book]`),a,()=>{h()})),o===`eq`&&v(),o===`mv`&&(u.querySelector(`.ld`).innerHTML=`<small>装備中の技</small>`+g())},v=()=>{let e=u.querySelector(`[data-p=eq]`),t=m2.tree(a),n=m2.load_(a),r=0,i=t.nodes.filter(e=>e.k===`skill`&&m2.has(a,e.id)),o=t.nodes.filter(e=>e.k===`ougi`&&m2.has(a,e.id)),s=()=>{e.innerHTML=`<div class="eqw"><div class="slots">${[0,1,2,3].map(e=>{let i=n.sk[e]?m2.node(a,n.sk[e]):null;return`<button class="slot ${r===e?`on`:``}" data-i="${e}"><span class="gl">${i?u8(i,t.br[i.b].col):``}</span><b>技${e+1}</b><small>${i?i.n:`空き`}</small></button>`}).join(``)}<div class="slot ous"><span class="gl">${n.ou?u8(m2.node(a,n.ou),`#f2c66a`):``}</span><b>奥義</b><small>${n.ou?m2.node(a,n.ou).name:`未装備`}</small></div></div>
        <p class="dim">枠を選んでから、下の技を押すと入れ替わる。</p><div class="pool">${i.map(e=>`<button data-n="${e.id}" style="--c:${t.br[e.b].col}"><span class="gl">${u8(e,t.br[e.b].col)}</span><span>${e.n}<small>${t.br[e.b].n}・待ち${m2.skill(a,e.id).cd}秒</small></span></button>`).join(``)||`<p class="dim">まだ技を習得していない。「技の書」で習得しよう。</p>`}</div>
        ${o.length?`<h5>奥義</h5><div class="pool">${o.map(e=>`<button data-o="${e.id}" class="${n.ou===e.id?`on`:``}" style="--c:#f2c66a"><span class="gl">${u8(e,`#f2c66a`)}</span><span>${e.name}<small>${t.br[e.b].n}の極み</small></span></button>`).join(``)}</div>`:``}</div>`,e.querySelectorAll(`[data-i]`).forEach(e=>e.onclick=()=>{r=+e.dataset.i,X.play(`ui`),s()}),e.querySelectorAll(`[data-n]`).forEach(e=>e.onclick=()=>{m2.equip(a,r,e.dataset.n),X.play(`ok`),r=(r+1)%4,s()}),e.querySelectorAll(`[data-o]`).forEach(e=>e.onclick=()=>{n.ou=e.dataset.o,Y.write(),X.play(`ok`),s()})};s()},y=async e=>{a=e,u.querySelectorAll(`[data-w]`).forEach(t=>t.classList.toggle(`on`,t.dataset.w===e));let t=_b.find(t=>t.id===e);X.play(`ui`),u.querySelector(`.rl`).textContent=t.role,u.querySelector(`h4`).textContent=t.name,u.querySelector(`.ds`).textContent=t.desc;let r=Math.round(t.steps.reduce((e,t)=>e+t.dmg,0)/3*10)/10,i=Math.max(...t.steps.map(e=>e.shape.r||e.shape.len||(e.shape.kind===`proj`?9:2))),o=(e,t)=>`<i>`+`■`.repeat(Math.max(1,Math.round(e/t*5)))+`</i>`+`□`.repeat(5-Math.max(1,Math.round(e/t*5)));u.querySelector(`.stat`).innerHTML=`<span>威力 ${o(r,1.7)}</span><span>速さ ${o(t.spd,1.25)}</span><span>間合い ${o(Math.min(i,9),9)}</span><span>熟練 <b>${m2.pts(e)}</b></span>`,u.querySelector(`.mv`).innerHTML=t.steps.map((e,t)=>`<span>${t+1}段目 ${m(e.shape)}</span>`).join(``)+`<span class="c">溜め ${m(t.charge.shape)}</span>`,_();let s=++p;if(await n(e),s!==p)return;let c=e4.sheets.hero,l=c.layout,h=[...l[e+`|idle_s`]||[],...[0,1,2,3].flatMap(t=>l[e+`|`+e+`_`+t+`_s`]||[])],g=0,v=()=>{if(s!==p||!d.isConnected)return;let e=c.rects[h[g%h.length]],t=c.pages[e[0]].image;f.clearRect(0,0,d.width,d.height);let n=2.5/(c.d||2);f.drawImage(t,e[1],e[2],e[3],e[4],d.width/2-e[5]*n,d.height-18-e[6]*n,e[3]*n,e[4]*n),g++,setTimeout(v,g%h.length<4?220:95)};v()};u.querySelectorAll(`[data-w]`).forEach(e=>e.onclick=()=>y(e.dataset.w)),u.querySelectorAll(`.wtabs button`).forEach(e=>e.onclick=()=>{o=e.dataset.t,X.play(`ui`),_()}),h(),y(a);let b=e=>{p++,s(),u.remove(),this.modal=!1,Y.write(),i(e)};u.querySelector(`[data-a=ok]`).onclick=()=>{X.play(`ok`),b(a)},u.querySelector(`[data-a=no]`).onclick=()=>{X.play(`ui`),b(null)}})}touch(){let e=r8(`<div class="touch"><div class="stickZone"></div><div class="stick"><i></i></div><div class="btns"><div class="tb atk"><svg viewBox="0 0 32 32"><path d="M24 4l4 0 0 4-13 13-4-4z" fill="#fff"/><path d="M9 17l6 6-2 2-2-1-3 3-2-2 3-3-1-2z" fill="#f2c66a"/></svg><b>攻撃</b></div><div class="tb dodge"><svg viewBox="0 0 32 32"><path d="M6 8l9 8-9 8M15 8l9 8-9 8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg><b>回避</b></div><div class="tb act"><svg viewBox="0 0 32 32"><circle cx="14" cy="14" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M19 19l7 7" stroke="#f2c66a" stroke-width="4" stroke-linecap="round"/></svg><b>調べる</b></div></div><div class="topbtns"><div class="tb treeB"><svg viewBox="0 0 32 32"><path d="M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#f2c66a"/></svg></div><div class="tb menu"><svg viewBox="0 0 32 32"><path d="M7 9h18M7 16h18M7 23h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></div></div></div>`);this.add(e);let t=e.querySelector(`.stickZone`),n=e.querySelector(`.stick`),r=n.querySelector(`i`),i=-1,a=0,o=0;t.addEventListener(`pointerdown`,e=>{i=e.pointerId,a=e.clientX,o=e.clientY,Y.d.settings.stickFixed&&(a=Y.d.settings.leftHand?innerWidth-110:110,o=innerHeight-110),n.style.display=`block`,n.style.left=a+`px`,n.style.top=o+`px`,t.setPointerCapture(i)}),t.addEventListener(`pointermove`,e=>{if(e.pointerId!==i)return;let t=e.clientX-a,n=e.clientY-o,s=Math.hypot(t,n);s>52&&(t*=52/s,n*=52/s),r.style.transform=`translate(${t}px,${n}px)`,b3.stick.x=t/52,b3.stick.y=n/52});let s=e=>{e.pointerId===i&&(i=-1,n.style.display=`none`,r.style.transform=``,b3.stick.x=b3.stick.y=0)};t.addEventListener(`pointerup`,s),t.addEventListener(`pointercancel`,s);let c=(t,n)=>{let r=e.querySelector(t);r.addEventListener(`pointerdown`,e=>{e.preventDefault(),X.unlock(),r.classList.add(`on`),b3.press(n)});let i=()=>{r.classList.remove(`on`),b3.release(n)};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i),r.addEventListener(`pointerleave`,i)};c(`.atk`,`attack`),c(`.dodge`,`dodge`),c(`.act`,`act`),c(`.menu`,`menu`),c(`.treeB`,`treeBtn`)}},a8=new Map;async function o8(e,t,n){let r=t.id,i=a8.get(r);if(!i){if(t.sheet?.startsWith(`@`)){let e=new Image;e.src=`/Tower-of-Time-Killing2/ui/face_hero.webp`,await e.decode().catch(()=>{});let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height,t.getContext(`2d`).drawImage(e,0,0),i=[t]}else{await e4.sheet(t.sheet);let e=e4.sheets[t.sheet];if(!e)return;let n=e.d,r=e.cw*n,a=e.ch*n;i=(e.anims.idle||[[0,1]]).map(([n])=>{let i=document.createElement(`canvas`);i.width=r,i.height=a;let o=i.getContext(`2d`);if(o.drawImage(e.img,n%e.cols*r,Math.floor(n/e.cols)*a,r,a,0,0,r,a),t.hue||t.sat!==1||t.bri!==1){let e=o.getImageData(0,0,r,a),n=e.data;for(let e=0;e<n.length;e+=4){if(!n[e+3])continue;let[r,i,a]=s8(n[e],n[e+1],n[e+2]);if(t.hueMode===`abs`){let e=Math.min(1,Math.max(0,(i-.05)/.2));r+=(t.hue/360-r)*e,i=Math.min(1,(i+(Math.max(i,.35)-i)*e)*(t.sat??1))}else r=(r+t.hue/360)%1,i=Math.min(1,i*(t.sat??1));a*=t.bri??1;let[o,s,c]=c8(r,i,a);n[e]=o,n[e+1]=s,n[e+2]=c}o.putImageData(e,0,0)}return i})}a8.set(r,i)}let a=e.getContext(`2d`);a.imageSmoothingEnabled=!1;let o=0,s=()=>{if(!e.isConnected&&o>0)return;let t=i[o%i.length];a.clearRect(0,0,e.width,e.height);let r=Math.min(e.width/t.width,e.height/t.height)*.95;a.drawImage(t,(e.width-t.width*r)/2,(e.height-t.height*r)/2,t.width*r,t.height*r),o++,n&&setTimeout(s,240)};s()}function s8(e,t,n){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4,(a/=6)<0&&(a+=1)),[a,r?i/r:0,r]}function c8(e,t,n){let r=r=>{let i=(r+e*6)%6;return n-n*t*Math.max(0,Math.min(i,4-i,1))};return[r(5)*255,r(3)*255,r(1)*255]}function l8(e){return(e||``).replace(/^Key/,``).replace(/^Digit/,``).replace(`Space`,`␣`)}function u8(e,t){let n=e.k===`ougi`?`ougi`:e.t?.m||``,r={multi:`M8 26 Q20 6 32 14`,spin:`M20 8 A12 12 0 1 1 8 20`,rain:`M12 8v10M20 6v12M28 8v10`,nova:`M20 20m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0`,beam:`M6 20H34`,dash:`M6 20H30M24 14l6 6-6 6`,zone:`M8 26 Q20 34 32 26`,line:`M8 28l6-8 6 8 6-8 6 8`,vortex:`M20 20m-3 0a3 3 0 1 0 6 0a8 8 0 1 0 -16 0`,proj:`M8 20H24M20 14l8 6-8 6`,orbit:`M20 20m-11 0a11 6 0 1 0 22 0a11 6 0 1 0 -22 0`,trap:`M10 28h20l-4-8h-12z`,summon:`M20 8l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z`,buff:`M20 30V10M12 18l8-8 8 8`,leap:`M8 30 Q20 0 32 30`,chain:`M10 10l8 8-4 4 10 8`,ougi:`M20 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z`};return`<svg viewBox="0 0 40 40"><path d="M20 2l16 9v18l-16 9-16-9V11z" fill="rgba(10,8,24,.85)" stroke="${t}" stroke-width="2"/><path d="${r[n]||r.nova}" fill="none" stroke="${t}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><text x="20" y="25" text-anchor="middle" font-size="14" fill="#fff" font-family="serif" style="paint-order:stroke;stroke:#000;stroke-width:3px">${(e.name||e.n).replace(/^奥義「/,``)[0]}</text></svg>`}function d8(e,t,n){let r=e4.sheets.hero;if(!r)return;let i=r.layout[`sword|idle_f`]||[0],a=r.rects[i[0]],o=r.pages[a[0]].image,s=document.createElement(`canvas`);s.width=a[3],s.height=a[4];let c=s.getContext(`2d`);c.drawImage(o,a[1],a[2],a[3],a[4],0,0,a[3],a[4]);let l=c.getImageData(0,0,s.width,s.height),u=l.data,[d,f,p,m]=t.hue;for(let e=0;e<u.length;e+=4){if(!u[e+3])continue;if(!n){u[e]=u[e+1]=u[e+2]=30;continue}if(m<3)continue;let[t,r,i]=s8(u[e],u[e+1],u[e+2]),a=(t<.11||t>.97)&&r<.62&&i>.45,o=t>.095&&t<.17&&r>.42,s=Math.min(1,Math.max(0,(r-.06)/.14))*(a||o?0:1);m>3.5?t+=(d-t)*s:t=((t+d*s)%1+1)%1,r=Math.min(1,r+(r*f-r)*s),i*=1+(p-1)*s;let[c,l,h]=c8(t,r,Math.min(1,i));u[e]=c,u[e+1]=l,u[e+2]=h}c.putImageData(l,0,0);let h=e.getContext(`2d`);h.imageSmoothingEnabled=!1;let g=Math.min(e.width/s.width,e.height/s.height)*.95;h.clearRect(0,0,e.width,e.height),h.drawImage(s,(e.width-s.width*g)/2,e.height-s.height*g,s.width*g,s.height*g)}function f8(e,t){let r=document.createElement(`div`);r.className=`tree`,r.innerHTML=`<canvas></canvas><div class="top"><b>星脈の回路</b><span class="spv"><span class="v"></span><small>強化ポイント</small></span></div><button class="x close">✕</button>
  <div class="side panel"></div><div class="legend"><span><i style="background:#fff"></i>解放済み</span><span><i style="border:1px solid #9ab"></i>解放できる</span><span><i style="background:#333"></i>まだ届かない</span><span>ドラッグで移動・ホイールで拡大</span></div>`,document.getElementById(`ui`).appendChild(r);let i=r.querySelector(`canvas`),a=i.getContext(`2d`),o=r.querySelector(`.side`),s=r.querySelector(`.spv .v`),c=0,l=0,u=Math.min(2,devicePixelRatio),d=()=>{c=innerWidth,l=innerHeight,i.width=c*u,i.height=l*u};d(),addEventListener(`resize`,d);let f=n.mobile?.55:.8,p=n.mobile?-60:-140,m=0,h=null,g=null,_=0,v=!0,y=Y.d.sp,b=Array.from({length:260},()=>({x:(Math.random()-.5)*2600,y:(Math.random()-.5)*2e3,r:Math.random()*1.4+.2,p:Math.random()*6})),x=e=>Y.d.nodes.includes(e.id),S=e=>!x(e)&&e.req.every(e=>Y.d.nodes.includes(e)),C=[],w=[],T=(e,t)=>[c/2+(e+p)*f,l/2+(t+m)*f],E=e=>e.tier===`key`?e.id===`core`?44:30:e.tier===`major`?22:15,D=e=>e.br<0?`#ffffff`:vb[e.br].col;function O(e,t,n,r=0){a.beginPath();for(let i=0;i<6;i++){let o=r+i*Math.PI/3+Math.PI/6;a.lineTo(e+Math.cos(o)*n,t+Math.sin(o)*n)}a.closePath()}function k(e,t,n,r){a.beginPath();for(let i=0;i<8;i++){let o=r+i*Math.PI/4,s=i%2?n*.55:n;a.lineTo(e+Math.cos(o)*s,t+Math.sin(o)*s)}a.closePath()}function A(e){if(!e){o.innerHTML=`<h3 style="color:var(--dim)">ノードを選ぶ</h3><p>光る線をたどって、塔の核から力を広げていきます。</p>`;return}let t=e.br<0?{name:`核`,sub:`始まり`,col:`#fff`}:vb[e.br],n=x(e)?`<span style="color:#9fffc8">解放済み</span>`:S(e)?``:`<span style="color:var(--dim)">前のノードを先に解放</span>`;o.innerHTML=`<h3 style="color:${t.col}">${e.name}</h3><div class="br" style="color:${t.col}">${t.name} ・ ${t.sub}</div><span class="tier" style="color:${t.col}">${{minor:`小さな力`,major:`大きな力`,key:`要の力`}[e.tier]}</span><p>${e.desc}</p>
      <div class="cost"><span>必要ポイント <b>${e.cost}</b></span>${n}</div>${S(e)?`<button class="btn gold" style="width:100%;margin-top:12px" ${Y.d.sp<e.cost?`disabled style="width:100%;margin-top:12px;filter:grayscale(1)"`:``}>${Y.d.sp<e.cost?`ポイントが足りない`:`解放する`}</button>`:``}`;let r=o.querySelector(`button`);r&&Y.d.sp>=e.cost&&(r.onclick=()=>ee(e))}function ee(t){if(!S(t)||Y.d.sp<t.cost)return;Y.d.sp-=t.cost,Y.d.nodes.push(t.id),Y.write();let n=bb.find(e=>e.id===t.req[0]);C.push({k:`flow`,t:0,a:n,b:t,col:D(t)}),X.play(`charge`),setTimeout(()=>{C.push({k:`burst`,t:0,b:t,col:D(t)}),X.play(`unlock`);let[n,r]=[t.x,t.y];for(let e=0;e<60;e++){let e=Math.random()*6.28,i=60+Math.random()*260;w.push({x:n,y:r,vx:Math.cos(e)*i,vy:Math.sin(e)*i,l:.6+Math.random()*.6,c:D(t)})}e()},380),A(t)}A(null);let j=new Map,te=0,M=0,ne=1;i.addEventListener(`pointerdown`,e=>{if(j.set(e.pointerId,{x:e.clientX,y:e.clientY}),te=0,i.setPointerCapture(e.pointerId),j.size===2){let[e,t]=[...j.values()];M=Math.hypot(e.x-t.x,e.y-t.y),ne=f}}),i.addEventListener(`pointermove`,e=>{let t=j.get(e.pointerId);if(!t){g=N(e.clientX,e.clientY);return}if(j.size===2){t.x=e.clientX,t.y=e.clientY;let[n,r]=[...j.values()];f=Math.max(.35,Math.min(2,ne*Math.hypot(n.x-r.x,n.y-r.y)/M)),te=99;return}let n=e.clientX-t.x,r=e.clientY-t.y;te+=Math.abs(n)+Math.abs(r),p+=n/f,m+=r/f,t.x=e.clientX,t.y=e.clientY}),i.addEventListener(`pointerup`,e=>{if(j.delete(e.pointerId),te<8){let t=N(e.clientX,e.clientY);t&&(h===t&&!n.mobile&&S(t)&&ee(t),h=t,X.play(`ui`),A(t))}}),i.addEventListener(`wheel`,e=>{e.preventDefault();let t=f;f=Math.max(.35,Math.min(2,f*Math.exp(-e.deltaY*.0012)));let n=e.clientX-c/2,r=e.clientY-l/2;p+=n/f-n/t,m+=r/f-r/t},{passive:!1});function N(e,t){for(let n of bb){let[r,i]=T(n.x,n.y);if(Math.hypot(r-e,i-t)<E(n)*f+6)return n}return null}let re=()=>{v&&(v=!1,removeEventListener(`keydown`,ie),removeEventListener(`resize`,d),r.animate([{opacity:1},{opacity:0,transform:`scale(.97)`}],{duration:220}).onfinish=()=>{r.remove(),t()})},ie=e=>{(e.code===`Escape`||e.code===`Tab`)&&(e.preventDefault(),re()),e.code===`Enter`&&h&&ee(h)};addEventListener(`keydown`,ie),r.querySelector(`.close`).onclick=re;let ae=performance.now();function oe(e){if(!v)return;let t=Math.min(.05,(e-ae)/1e3);ae=e,_+=t,y+=(Y.d.sp-y)*Math.min(1,t*8),s.textContent=String(Math.round(y)),a.setTransform(u,0,0,u,0,0);let n=a.createRadialGradient(c/2,l/2,0,c/2,l/2,Math.max(c,l)*.75);n.addColorStop(0,`#120f2e`),n.addColorStop(1,`#030209`),a.fillStyle=n,a.fillRect(0,0,c,l);for(let e of b){let[t,n]=T(e.x*.6,e.y*.6);a.globalAlpha=.35+.35*Math.sin(_*1.5+e.p),a.fillStyle=`#cfd8ff`,a.fillRect(t,n,e.r,e.r)}a.globalAlpha=1;let[r,i]=T(0,0);a.save(),a.translate(r,i),a.strokeStyle=`rgba(140,160,255,.12)`,a.lineWidth=1;for(let e of[100,260,420,580,740])a.beginPath(),a.arc(0,0,e*f,0,7),a.stroke();a.rotate(_*.03);for(let e=0;e<72;e++)a.rotate(Math.PI/36),a.fillStyle=e%6?`rgba(140,160,255,.18)`:`rgba(242,198,106,.4)`,a.fillRect(740*f,-1,(e%6?6:14)*f,2);a.restore(),vb.forEach((e,t)=>{let n=t/6*Math.PI*2-Math.PI/2,[r,i]=T(Math.cos(n)*820,Math.sin(n)*820);a.font=`700 ${46*f}px "Hiragino Mincho ProN","Yu Mincho",serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=e.col,a.shadowColor=e.col,a.shadowBlur=18,a.globalAlpha=.85,a.fillText(e.name,r,i),a.shadowBlur=0,a.font=`500 ${12*f}px sans-serif`,a.fillStyle=`#9aa0c8`,a.fillText(e.sub,r,i+34*f),a.globalAlpha=1});for(let e of bb)for(let t of e.req){let n=bb.find(e=>e.id===t),[r,i]=T(n.x,n.y),[o,s]=T(e.x,e.y),c=x(e),l=S(e),u=D(e);a.lineWidth=(c?3.2:2)*f,a.strokeStyle=c?u:l?u+`88`:`rgba(90,96,130,.35)`,c&&(a.shadowColor=u,a.shadowBlur=14);let d=(r+o)/2+(s-i)*.12,p=(i+s)/2-(o-r)*.12;a.beginPath(),a.moveTo(r,i),a.quadraticCurveTo(d,p,o,s),a.stroke(),a.shadowBlur=0,c&&(a.setLineDash([6*f,18*f]),a.lineDashOffset=-_*40*f,a.strokeStyle=`rgba(255,255,255,.75)`,a.lineWidth=1.4*f,a.beginPath(),a.moveTo(r,i),a.quadraticCurveTo((r+o)/2+(s-i)*.12,(i+s)/2-(o-r)*.12,o,s),a.stroke(),a.setLineDash([]))}for(let e of bb){let[t,n]=T(e.x,e.y),r=E(e)*f,i=D(e),o=x(e),s=S(e),c=h===e,l=g===e;if(o){let e=a.createRadialGradient(t,n,0,t,n,r*2.4);e.addColorStop(0,i+`aa`),e.addColorStop(1,i+`00`),a.fillStyle=e,a.beginPath(),a.arc(t,n,r*2.4,0,7),a.fill()}if(e.tier===`key`?k(t,n,r,_*(o?.6:.15)):O(t,n,r),a.fillStyle=o?i:s?`rgba(20,18,44,.95)`:`rgba(14,13,28,.95)`,a.fill(),a.lineWidth=(c?3:1.6)*f*1.2,a.strokeStyle=o?`#fff`:s?i:`rgba(110,116,150,.5)`,s&&!o&&(a.globalAlpha=.6+.4*Math.sin(_*4)),a.stroke(),a.globalAlpha=1,e.tier===`major`&&(O(t,n,r*.55,Math.PI/6),a.strokeStyle=o?`rgba(255,255,255,.8)`:i+`66`,a.lineWidth=1.2*f,a.stroke()),e.id===`core`){a.save(),a.translate(t,n),a.rotate(-_*.4),a.strokeStyle=`rgba(255,255,255,.6)`,a.lineWidth=1.5*f;for(let e=0;e<3;e++)a.rotate(Math.PI*2/3),a.beginPath(),a.arc(0,0,r*1.35,0,1.4),a.stroke();a.restore(),a.fillStyle=`#1a1440`,a.font=`700 ${22*f}px serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(`塔`,t,n+1)}if((c||l)&&(a.strokeStyle=i,a.lineWidth=1.5*f,a.beginPath(),a.arc(t,n,r*1.6+Math.sin(_*6)*2,0,7),a.stroke()),f>.55&&e.id!==`core`){a.font=`${e.tier===`minor`?500:700} ${(e.tier===`minor`?11:13)*Math.max(.8,f)}px "Hiragino Sans",sans-serif`,a.textAlign=`center`,a.textBaseline=`top`;let i=a.measureText(e.name).width,c=(e.tier===`minor`?11:13)*Math.max(.8,f);a.fillStyle=`rgba(6,5,16,.7)`,a.fillRect(t-i/2-5,n+r+4*f,i+10,c+5),a.fillStyle=o?`#fff`:s?`#c8cbe8`:`#5a5f80`,a.fillText(e.name,t,n+r+6*f)}}for(let e=C.length-1;e>=0;e--){let n=C[e];if(n.t+=t,n.k===`flow`&&n.a){let t=Math.min(1,n.t/.38),[r,i]=T(n.a.x,n.a.y),[o,s]=T(n.b.x,n.b.y),c=r+(o-r)*t,l=i+(s-i)*t,u=a.createRadialGradient(c,l,0,c,l,26*f);u.addColorStop(0,`#fff`),u.addColorStop(.3,n.col),u.addColorStop(1,n.col+`00`),a.fillStyle=u,a.beginPath(),a.arc(c,l,26*f,0,7),a.fill(),t>=1&&C.splice(e,1)}else{let t=n.t/.9,[r,i]=T(n.b.x,n.b.y);for(let e of[0,.15,.3]){let o=Math.max(0,t-e);o<=0||o>1||(a.strokeStyle=n.col,a.globalAlpha=1-o,a.lineWidth=4*(1-o)*f+1,a.beginPath(),a.arc(r,i,(20+o*160)*f,0,7),a.stroke())}a.globalAlpha=Math.max(0,1-t*3),a.fillStyle=`#fff`,a.beginPath(),a.arc(r,i,50*f*(1-t),0,7),a.fill(),a.globalAlpha=1,t>=1&&C.splice(e,1)}}for(let e=w.length-1;e>=0;e--){let n=w[e];if(n.l-=t,n.l<=0){w.splice(e,1);continue}n.x+=n.vx*t,n.y+=n.vy*t,n.vx*=.94,n.vy*=.94;let[r,i]=T(n.x,n.y);a.globalAlpha=Math.min(1,n.l*2),a.fillStyle=n.c,a.fillRect(r-1.5,i-1.5,3,3)}a.globalAlpha=1,requestAnimationFrame(oe)}return requestAnimationFrame(oe),re}var p8=`uniform vec3 uCol;uniform float uT,uP,uShape,uArc,uInner;varying vec2 vUv;varying vec3 vW;${a4}
void main(){vec2 d=vUv-0.5;float r=length(d)*2.0;float edge;float prog;
 if(uShape<0.5){edge=1.0-r;prog=step(r,uP);}
 else if(uShape<1.5){edge=min(min(vUv.x,1.0-vUv.x),min(vUv.y,1.0-vUv.y))*2.0;prog=step(vUv.y,uP);}
 else if(uShape<2.5){float a=abs(atan(d.x,d.y));if(a>uArc*0.5||r>1.0)discard;edge=min(1.0-r,(uArc*0.5-a)*r*1.5);prog=step(r,uP);}
 else{if(r<uInner||r>1.0)discard;edge=min(1.0-r,r-uInner)*3.0;prog=step(r,uInner+(1.0-uInner)*uP);}
 if(edge<0.0)discard;float rim=smoothstep(0.08,0.0,edge);float st=step(0.55,fract((vW.x+vW.z)*1.3-uT*1.8));float fl=smoothstep(0.82,1.0,uP);
 vec3 c=mix(uCol,vec3(1.0),rim*0.45+fl*0.5);float a2=(0.07+0.1*st+0.9*rim)*0.9+prog*(0.26+0.22*fbm(vW.xz*1.5+uT));gl_FragColor=vec4(c*(1.0+rim),clamp(a2*(0.8+0.2*sin(uT*14.0)*fl),0.0,1.0));}`,m8={burn:`火傷`,poison:`毒`,bleed:`出血`,slow:`鈍足`,root:`拘束`,shock:`感電`,curse:`呪い`,silence:`封印`,freeze:`凍結`},h8=class e{W;a;hp;max;shield=0;state=`spawn`;t=0;x;z;vx=0;vz=0;fx=-1;fz=0;hb;hbBg;boss;flyY=0;cds=new Map;gcd=.8;mv=null;teles=[];tx=0;tz=0;ang=0;phase=0;slowT=0;rootT=0;atkMul;spdMul=1;leapFrom=[0,0];leapT=0;summoned=0;parentSummon=null;lastHitT=0;hx0=NaN;hz0=NaN;stunRes=0;d;constructor(e,t,n,r,i){this.W=e,this.d=t,this.x=n,this.z=r,this.boss=!!t.boss||t.ai===`boss`;let a=e=>1+.06*(e-1)+4e-4*(e-1)**2,o=e.endless?a(e.endless*1.4)/a(t.floor||1):1,s=e.endless?(5+.55*e.endless*1.4)/(5+.55*(t.floor||1)):1;this.max=this.hp=Math.round(t.hp*o),this.atkMul=(t.atk||8)/8*s;let c=i||(t.sheet===`@hero`?e4.sheets.hero:t.sheet===`@exhero`?e4.sheets.exhero||e4.sheets.hero:e4.sheets[t.sheet])||e4.sheets.slime,l=c.rects?g8(c,t.sheet===`@exhero`?`exhero`:`sword`):void 0;this.a=new i4(c,e.R.scene,t.scale||.82,l),this.a.play(`idle`),this.a.mat.uniforms.uEmerge.value=0,t.hue!==void 0&&(t.hue||t.sat!==1||t.bri!==1)&&this.a.mat.uniforms.uHue.value.set((t.hueMode,t.hue/360),t.sat??1,t.bri??1,t.hueMode===`abs`?2:1),t.sheet===`@hero`&&this.a.mat.uniforms.uHue.value.set(.78,.5,.55,2),t.id===`dummy`&&(this.state=`chase`,this.a.mat.uniforms.uEmerge.value=1);let u=Math.max(.8,t.r*1.8),d=e=>new H({color:e,depthTest:!1,transparent:!0});this.hbBg=new U(new K(u+.06,.12),d(656912)),this.hb=new U(new K(u,.07),d(t.tier>=2?0xffb040:0xff5d73)),this.hb.geometry.translate(u/2,0,0),this.hb.position.set(-u/2,0,.001),this.hbBg.add(this.hb),this.hbBg.renderOrder=12,this.hb.renderOrder=13,this.hbBg.visible=!1,this.boss||e.R.scene.add(this.hbBg);for(let e of t.moves||[])this.cds.set(e.id,(e.cd||3)*(.3+Math.random()*.5));this.boss&&t.orn&&this.ornament(t.orn),t.id!==`dummy`&&(e.fx.mist(n,r,Math.max(.7,t.r*1.3)*(this.boss?1.6:1)),X.play(`spawn`))}orn=null;ornUp=null;ornament(e){let t=new _i,n=new V(this.col),r=new H({color:n,transparent:!0,opacity:.8,blending:2,depthWrite:!1}),i=this.a.sheet.ch*(this.d.scale||.82)/24*.62,a=[];if(e===`halo`){let e=new U(new mf(.5,.05,6,28),r);e.rotation.x=Math.PI/2-.3,e.position.y=i+.5,t.add(e),a.push(e)}if(e===`crown`)for(let e=0;e<5;e++){let n=new U(new Tl(.08,.35,4),r),o=e/5*Math.PI*2;n.position.set(Math.cos(o)*.32,i+.45,Math.sin(o)*.32),t.add(n),a.push(n)}if(e===`wings`)for(let e of[-1,1]){let r=new U(new K(1.6,1.1),new H({color:n,transparent:!0,opacity:.35,blending:2,depthWrite:!1,side:2}));r.geometry.translate(e*.8,0,0),r.position.set(0,i*.7,-.2),r.userData.s=e,t.add(r),a.push(r)}if(e===`runes`||e===`rings`){let n=new U(new uf(1.1,1.25,40),r);if(n.rotation.x=-Math.PI/2,n.position.y=e===`runes`?.05:i*.5,t.add(n),a.push(n),e===`rings`){let e=n.clone();e.rotation.x=0,t.add(e),a.push(e)}}if(e===`shards`)for(let e=0;e<6;e++){let e=new U(new lf(.12),r);t.add(e),a.push(e)}this.W.R.scene.add(t),this.orn=t,this.ornUp=r=>{t.position.set(this.x,this.h,this.z),a.forEach((t,n)=>{if(e===`shards`){let e=r*1.5+n;t.position.set(Math.cos(e)*1.1,i*.6+Math.sin(r*2+n)*.3,Math.sin(e)*.7),t.rotation.y=r*3}else e===`wings`?t.rotation.y=t.userData.s*(.3+Math.sin(r*4)*.25):e===`runes`||e===`rings`?t.rotation.z=r*(n?-.8:.6):e===`halo`?t.rotation.z=r:e===`crown`&&(t.position.y=i+.45+Math.sin(r*3+n)*.03)}),(e===`motes`||e===`flames`)&&Math.random()<.6&&this.W.fx.p.emit({x:this.x+(Math.random()-.5)*1.6,y:this.h+Math.random()*i,z:this.z+(Math.random()-.5),vy:e===`flames`?2:.6,c:n,s:e===`flames`?.3:.15,life:.8})}}get h(){return this.state===`leap`?Math.sin(Math.min(1,this.leapT)*Math.PI)*3.2:this.d.fly?.9+Math.sin(this.W.time*3+this.x)*.15:0}get col(){return this.d.col||0xffa060}update(e){if(this.d.id===`dummy`){isNaN(this.hx0)&&(this.hx0=this.x,this.hz0=this.z),this.x=this.hx0,this.z=this.hz0,this.vx=this.vz=0,this.state=`chase`,this.hp=99999,this.a.update(e),this.a.cur===`hit`&&this.a.done&&this.a.play(`idle`),this.a.place(this.x,0,this.z,!1);let t=this.a.mat.uniforms.uFlash;t.value>0&&(t.value=Math.max(0,t.value-e*6));return}if(this.gim&&this.state!==`dying`){let t=this.gim;if(t.cd-=e,t.vulnT>0&&(t.vulnT-=e),t.active){this.t+=e,t.update(e),this.a.update(e);return}if(this.phase>=1&&t.cd<=0&&t.done<1+this.phase&&this.state===`chase`){t.start();return}}let t=this.W,n=t.hero;this.t+=e,this.gcd-=e,this.slowT-=e,this.rootT-=e;for(let[t,n]of this.cds)this.cds.set(t,n-e);let r=n.x-this.x,i=n.z-this.z,a=Math.hypot(r,i)||1,o=this.d.spd*this.spdMul*(this.slowT>0?.5:1)*(this.rootT>0?0:1);for(let e of this.teles)e.mat.uniforms.uT.value=t.time;if(this.state===`rest`)this.vx=this.vz=0,this.a.play(`sit`),this.a.mat.uniforms.uEmerge.value=1;else if(this.state===`spawn`){let e=Math.min(1,this.t/1.1);this.a.mat.uniforms.uEmerge.value=Math.max(0,(e-.25)/.75),e>=1&&(this.state=`chase`,this.t=0,this.gcd=.3+Math.random()*.6)}else if(this.state===`chase`){this.fx=r/a,this.fz=i/a;let e=this.d.ai,n=t.memory,s=e===`ranged`?6:e===`static`?99:(this.d.stop||1.4)+this.d.r;n.far>n.near*1.5&&e!==`ranged`&&(s*=.8),n.near>n.far*1.5&&e===`ranged`&&(s*=1.25);let c=0,l=0;if(e!==`static`&&(a>s?(c=this.fx,l=this.fz):e===`ranged`&&a<s*.6&&(c=-this.fx,l=-this.fz)),e===`flyer`||this.d.fly){let e=Math.sin(this.t*3+this.x)*.9;c+=-this.fz*e,l+=this.fx*e}if(t.formMode&&!this.boss&&a>3){let e=this.W.enemies.indexOf(this)%2?1:-1;c+=-this.fz*e*.45,l+=this.fx*e*.45}for(let e of t.enemies)if(e!==this&&e.d.id!==`dummy`){let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n);r<(this.d.r+e.d.r)*1.2&&r>.01&&(c+=t/r*.8,l+=n/r*.8)}let u=Math.hypot(c,l);if(u>1&&(c/=u,l/=u),this.vx=c*o,this.vz=l*o,this.a.play(u>.1?`walk`:`idle`),this.gcd<=0){let e=this.pick(a);e&&this.startMove(e)}}else if(this.state===`wind`){this.vx=this.vz=0;let e=this.mv,n=e.wind*(t.memory.dodgeRate>.55?1.2:1)*(this.phase>=2?.85:1),a=Math.min(1,this.t/n);for(let e of this.teles)e.mat.uniforms.uP.value=Math.min(1,Math.max(0,(this.t-e.delay)/Math.max(.05,n-e.delay)));((e.kind||`melee`)===`melee`||e.kind===`beam`||e.kind===`shot`||e.kind===`wind`)&&a<(t.memory.dodgeRate>.55?.8:.6)&&(this.ang=Math.atan2(i,r),this.fx=Math.cos(this.ang),this.fz=Math.sin(this.ang),this.layoutTeles()),this.boss&&Math.random()<.5&&t.fx.p.emit({x:this.x+(Math.random()-.5)*2,y:.2+Math.random()*2,z:this.z+(Math.random()-.5),vy:1.5,c:new V(e.col||this.col),s:.25,life:.5}),this.t>=n&&this.release()}else if(this.state===`act`){let e=this.mv;if(e.dash){let n=Math.max(0,1-this.t/e.dash),r=e.dspd||14;this.vx=this.fx*r*n,this.vz=this.fz*r*n,t.ghost(this.a,e.col||this.col),this.t<e.dash?this.meleeCheck(e):this.vx=this.vz=0}else this.vx=this.vz=0;this.t>Math.max(.3,e.dash||0)&&(this.state=`rec`,this.t=0,this.a.play(`rec`,!1,!0))}else if(this.state===`leap`){let e=this.mv,t=e.flight||.6;this.leapT=this.t/t;let n=Math.min(1,this.leapT);this.x=this.leapFrom[0]+(this.tx-this.leapFrom[0])*n,this.z=this.leapFrom[1]+(this.tz-this.leapFrom[1])*n,this.vx=this.vz=0,this.leapT>=1&&(this.state=`rec`,this.t=0,this.land(e))}else if(this.state===`rec`)this.vx*=.8,this.vz*=.8,this.t>(this.mv?.rec??.5)&&(this.state=`chase`,this.t=0,this.gcd=(this.boss?.4:.7)+Math.random()*.5);else if(this.state===`stun`)this.vx*=.82,this.vz*=.82,this.t>.22&&(this.state=`chase`,this.t=0);else if(this.state===`dying`&&this.boss){this.bossFall(e);return}else if(this.state===`dying`){let e=Math.min(1,this.t/(this.boss?1.4:.65));this.a.mat.uniforms.uDissolve.value=e,this.a.mat.uniforms.uFlash.value=Math.max(0,.9-e*2),this.boss&&Math.random()<.5&&t.fx.sparks(this.x+(Math.random()-.5)*2,1+Math.random()*2,this.z,this.col,4,5),e>=1&&(this.dispose(),t.enemies.splice(t.enemies.indexOf(this),1))}if(this.state!==`dying`&&this.state!==`spawn`&&this.state!==`leap`){let n=this.x+this.vx*e,r=this.z+this.vz*e;[this.x,this.z]=t.collide(this.x,this.z,n,r,this.d.r*.8)}this.a.update(e),this.a.place(this.x,this.h,this.z,this.fx<0),this.ornUp&&this.state!==`dying`&&this.ornUp(t.time),this.a.mat.uniforms.uFlash.value>0&&this.state!==`dying`&&(this.a.mat.uniforms.uFlash.value=Math.max(0,this.a.mat.uniforms.uFlash.value-e*5)),this.boss||(this.hbBg.visible=this.hp<this.max&&this.state!==`dying`,this.hbBg.position.set(this.x,this.h+this.a.sheet.ch*(this.d.scale||.82)/24*.62+.3,this.z),this.hbBg.quaternion.copy(t.R.cam.quaternion),this.hb.scale.x=Math.max(.001,this.hp/this.max))}pick(e){let t=this.W.memory,n=(this.d.moves||[]).filter(t=>(this.cds.get(t.id)??0)<=0&&e<=(t.range||3)*1.05&&e>=(t.min||0));if(!n.length)return null;let r=null,i=-1;for(let e of n){let n=e.kind||`melee`,a=1+Math.random();t.dodgeRate>.5&&[`aoe`,`strikeRing`,`spikeLine`,`barrage`,`sweepWall`].includes(n)&&(a+=1.2),t.far>t.near*1.5&&[`blink`,`leap`,`shot`,`beam`].includes(n)&&(a+=1.2),t.near>t.far*1.5&&[`wind`,`aoe`,`melee`].includes(n)&&(a+=.8),n===`summon`&&this.summoned>=(e.max||3)&&(a=-1),n===`buff`&&this.hp>this.max*.8&&e.buff!==`shield`&&(a*=.3),a>i&&(i=a,r=e)}return r}tele(e,t,n,r=0,i=1,a=.6,o){let s=new wf({uniforms:{uT:{value:0},uP:{value:0},uShape:{value:e},uArc:{value:i},uInner:{value:a},uCol:{value:new V(o??this.mv?.tcol??this.mv?.col??this.col).lerp(new V(1,.25,.2),.45)}},vertexShader:o4,fragmentShader:p8,transparent:!0,depthWrite:!1}),c=new U(new K(1,1),s);c.rotation.x=-Math.PI/2,c.scale.set(t,n,1),c.renderOrder=4,this.W.R.scene.add(c);let l={m:c,mat:s,x:0,z:0,shape:e,w:t,h:n,ang:0,r:0,delay:r};return this.teles.push(l),l}placeTele(e,t,n,r=0){e.x=t,e.z=n,e.ang=r,e.m.position.set(t,.05,n),e.m.rotation.set(-Math.PI/2,0,-r-Math.PI/2)}layoutTeles(){let e=this.mv.kind||`melee`;if(e!==`melee`&&e!==`beam`&&e!==`shot`&&e!==`wind`)return;let t=this.teles[0];if(t){if(t.shape===1){let e=t.h;this.placeTele(t,this.x+this.fx*e/2,this.z+this.fz*e/2,this.ang)}else this.placeTele(t,this.x,this.z,this.ang)}}clearTeles(){for(let e of this.teles)e.m.parent?.remove(e.m),e.m.geometry.dispose(),e.mat.dispose();this.teles=[]}targetPoint(e){let t=this.W.hero;if(e.at===`self`)return[this.x,this.z];let n=t.x+t.vx*.15,r=t.z+t.vz*.15,i=n-this.x,a=r-this.z,o=Math.hypot(i,a)||1,s=e.range||8;return o>s&&(n=this.x+i/o*s,r=this.z+a/o*s),[n,r]}startMove(e){let t=this.W.hero;this.mv=e,this.state=`wind`,this.t=0,this.a.play(`wind`,!1,!0),this.cds.set(e.id,(e.cd||3)*(this.phase>=1?.82:1)*(this.phase>=2?.85:1)),this.ang=Math.atan2(t.z-this.z,t.x-this.x),this.fx=Math.cos(this.ang),this.fz=Math.sin(this.ang);let n=e.kind||`melee`,[r,i]=this.targetPoint(e);this.tx=r,this.tz=i;let a=e.shape===`cone`?2:e.shape===`ring`?3:+(e.shape===`rect`);if(n===`melee`)a===1?this.tele(1,e.wid||1.4,e.len||2.5):a===2?this.tele(2,(e.len||3)*2,(e.len||3)*2,0,e.arc||1.6):this.tele(0,(e.rad||1.8)*2,(e.rad||1.8)*2),this.layoutTeles();else if(n===`shot`||n===`beam`)this.tele(1,n===`beam`?e.wid||1.4:Math.max(.4,e.size||.4),e.len||e.range||9),this.layoutTeles();else if(n===`wind`)this.tele(2,(e.len||8)*2,(e.len||8)*2,0,e.arc||1.6),this.layoutTeles();else if(n===`aoe`||n===`place`||n===`zoneSt`||n===`steal`||n===`leap`||n===`blink`||n===`lob`||n===`shrink`||n===`boom`){let o=e.multi||1,s=(e.rad||1.6)*(n===`shrink`?2.2:1);for(let c=0;c<o;c++){let o=c?(Math.random()-.5)*6:0,l=c?(Math.random()-.5)*4:0,u=r+o,d=i+l;n===`blink`&&e.behind&&(u=t.x+t.fx*1.3,d=t.z+t.fz*1.3),n===`boom`&&(u=this.x,d=this.z);let f=this.tele(a===3?3:0,s*2,s*2,c*.06,1,e.inner||.6);this.placeTele(f,u,d)}}else if(n===`strikeRing`){let t=e.n||6,n=e.ring||2.6,a=e.rad||1.2,o=this.tele(0,a*2,a*2);this.placeTele(o,r,i);for(let e=0;e<t;e++){let s=e/t*Math.PI*2;o=this.tele(0,a*2,a*2,.05*e),this.placeTele(o,r+Math.cos(s)*n,i+Math.sin(s)*n)}}else if(n===`spikeLine`||n===`belts`||n===`pillars`){let t=n===`pillars`?6:e.fan||1,r=n===`pillars`?Math.PI/3:e.fanA||.4,i=e.n||7,a=e.step||1.2,o=e.rad||.9;for(let s=0;s<t;s++){let c=n===`pillars`?s*r:this.ang+(s-(t-1)/2)*r;for(let t=1;t<=i;t++){let n=this.tele(0,o*2,o*2,t*(e.gap||.05));this.placeTele(n,this.x+Math.cos(c)*a*t,this.z+Math.sin(c)*a*t)}}}else if(n===`cross`)for(let t=0;t<4;t++){let n=this.ang+t*Math.PI/2+Math.PI/4,r=this.tele(1,e.wid||1.5,e.len||14);this.placeTele(r,this.x+Math.cos(n)*(e.len||14)/2,this.z+Math.sin(n)*(e.len||14)/2,n)}else if(n===`waves`){let t=e.n||4,n=e.rad||8;for(let e=0;e<t;e++){let r=n*(e+1)/t,i=this.tele(3,r*2,r*2,e*.12,1,Math.max(.05,1-n/t/r*.45));this.placeTele(i,this.x,this.z)}}else if(n===`pull`)this.tele(2,(e.len||10)*2,(e.len||10)*2,0,e.arc||2.2,.6,9071359),this.placeTele(this.teles[0],this.x,this.z,this.ang);else if(n===`barrage`){let t=this.tele(3,(e.rad||2.2)*2,(e.rad||2.2)*2,0,1,e.inner||.7);this.placeTele(t,this.x,this.z)}else if(n===`sweepWall`){let t=e.cols||6,n=e.rows||5,r=-this.fz,i=this.fx;for(let a=0;a<n;a++)for(let n=0;n<t;n++){let o=this.tele(0,1.9,1.9,a*(e.gap||.2)),s=(n-(t-1)/2)*1.8;this.placeTele(o,this.x+this.fx*(2+a*1.8)+r*s,this.z+this.fz*(2+a*1.8)+i*s)}}else if(n===`summon`||n===`buff`||n===`fog`||n===`floorfire`){let e=this.tele(3,3.6,3.6,0,1,.75,9099519);this.placeTele(e,this.x,this.z)}else{let e=this.tele(0,3,3);this.placeTele(e,r,i)}e.sig&&(this.W.ui.sigCall?.(this.d.name,e.sig,this.col),this.W.fx.flash(.15)),X.play(`wind`)}dmgOf(e){return(e.dmg??10)*this.atkMul*(this.phase>=2?1.15:1)}hurtHero(e,t,n,r=1){let i=this.W.hero;if(i.hurt(this.dmgOf(e)*r,t,n,e.st)){if(e.kb){let r=Math.atan2(i.z-n,i.x-t);i.vx+=Math.cos(r)*e.kb,i.vz+=Math.sin(r)*e.kb}return!0}return i.state===`dodge`&&this.W.memory.dodges++,!1}inCircle(e,t,n){let r=this.W.hero;return Math.hypot(r.x-e,r.z-t)<n+.3}meleeCheck(e){if(this.t-this.lastHitT<.3&&this.lastHitT>0)return;let t=this.W.hero,n=t.x-this.x,r=t.z-this.z,i=n*this.fx+r*this.fz,a=Math.abs(-n*this.fz+r*this.fx),o=!1,s=e.shape;if(s===`rect`)o=i>-.4&&i<(e.len||2.5)*(e.dash?.4:1)+.3&&a<(e.wid||1.4)/2+.3;else if(s===`cone`){let t=Math.hypot(n,r),i=Math.abs(Math.atan2(r,n)-this.ang);i>Math.PI&&(i=2*Math.PI-i),o=t<(e.len||3)+.3&&i<(e.arc||1.6)/2+.15}else o=Math.hypot(n,r)<(e.rad||1.8)+.3;o&&(this.lastHitT=this.t,this.hurtHero(e,this.x,this.z))}release(){let t=this.W,n=t.hero,r=this.mv,i=r.kind||`melee`,a=r.col||this.col;this.a.play(`atk`,!1,!0),this.state=`act`,this.t=0,this.lastHitT=0;let o=[...this.teles];this.clearTeles();let s=(e,n,i,o=1,s)=>{t.fx.burst(e,n,i,a),this.inCircle(e,n,i)&&this.hurtHero(s?{...r,st:s}:r,e,n,o)};if(i===`melee`)r.dash?X.play(`swing`):(X.play(`swing`),t.fx.slab(this.x+this.fx*.3,this.z+this.fz*.3,this.ang,r.shape===`cone`?r.arc||1.6:r.shape===`rect`?.7:Math.PI*2,(r.len||r.rad||2)+.3,a),this.meleeCheck(r));else if(i===`shot`){let e=r.n||1;for(let n=0;n<e;n++){let i=this.ang+(n-(e-1)/2)*(r.spread||.2);t.shoot(this.x+Math.cos(i)*.6,this.z+Math.sin(i)*.6,Math.cos(i),Math.sin(i),r.spd||10,this.dmgOf(r),a,!1,(r.size||.4)*2.2,!1,r.st)}X.play(`shot`)}else if(i===`beam`){let e=r.len||12,i=r.wid||1.4;t.fx.beamVol(this.x,this.z,this.ang,e,i,a),t.R.shake=Math.max(t.R.shake,.3);let o=n.x-this.x,s=n.z-this.z,c=o*this.fx+s*this.fz,l=Math.abs(-o*this.fz+s*this.fx);c>0&&c<e&&l<i/2+.3&&this.hurtHero(r,this.x,this.z),X.play(`shot`)}else if(i===`aoe`||i===`shrink`)o.forEach((e,n)=>setTimeout(()=>{this.state!==`dying`&&(s(e.x,e.z,e.w/2),X.play(`slam`),t.R.shake=Math.max(t.R.shake,this.boss?.35:.15))},n*70));else if(i===`place`||i===`zoneSt`)for(let e of o)s(e.x,e.z,e.w/2,.6,r.st||r.zt),t.hazard(e.x,e.z,r.hz?.r||e.w/2,r.hz?.life||4,r.hz?.type||r.zt||r.st||`curse`,(r.hz?.dmg||2)*this.atkMul,r.hz?.st||r.st||r.zt);else if(i===`lob`){let e=o[0];e&&t.lob(this.x,this.z,e.x,e.z,r.flight||.55,a,()=>{s(e.x,e.z,e.w/2),r.hz&&t.hazard(e.x,e.z,r.hz.r,r.hz.life,r.hz.type,r.hz.dmg*this.atkMul,r.hz.st)}),X.play(`shot`)}else if(i===`strikeRing`||i===`spikeLine`||i===`belts`||i===`pillars`||i===`sweepWall`)o.forEach(e=>setTimeout(()=>{this.state!==`dying`&&(t.fx.spikes(e.x,e.z,e.w/2,a),this.inCircle(e.x,e.z,e.w/2)&&this.hurtHero(r,e.x,e.z),r.hz&&t.hazard(e.x,e.z,r.hz.r,r.hz.life,r.hz.type,r.hz.dmg*this.atkMul,r.hz.st))},e.delay*1e3)),X.play(`slam`),t.R.shake=Math.max(t.R.shake,.2);else if(i===`cross`){for(let e of o){t.fx.beamVol(this.x,this.z,e.ang,r.len||14,r.wid||1.5,a);let i=n.x-this.x,o=n.z-this.z,s=Math.cos(e.ang),c=Math.sin(e.ang),l=i*s+o*c,u=Math.abs(-i*c+o*s);l>0&&l<(r.len||14)&&u<(r.wid||1.5)/2+.3&&this.hurtHero(r,this.x,this.z)}t.R.shake=.4,X.play(`shot`)}else if(i===`waves`)o.forEach((e,i)=>setTimeout(()=>{if(this.state===`dying`)return;t.fx.shock(this.x,this.z,e.w/2,a),t.fx.spikes(this.x+Math.cos(i)*e.w/2*.7,this.z+Math.sin(i)*e.w/2*.7,1,a);let o=Math.hypot(n.x-this.x,n.z-this.z);Math.abs(o-e.w/2)<1.1&&this.hurtHero(r,this.x,this.z),t.R.shake=Math.max(t.R.shake,.3),X.play(`slam`)},e.delay*1e3+i*120));else if(i===`pull`){let e=r.len||10,i=n.x-this.x,a=n.z-this.z,o=Math.hypot(i,a),s=Math.abs(Math.atan2(a,i)-this.ang);s>Math.PI&&(s=2*Math.PI-s);for(let n=0;n<30;n++){let n=this.ang+(Math.random()-.5)*(r.arc||2.2),i=Math.random()*e;t.fx.p.emit({x:this.x+Math.cos(n)*i,y:.6,z:this.z+Math.sin(n)*i,vx:-Math.cos(n)*8,vz:-Math.sin(n)*8,c:new V(0xb08aff),s:.2,life:.4})}o<e&&s<(r.arc||2.2)/2&&(n.vx-=i/o*10,n.vz-=a/o*10,this.hurtHero(r,this.x,this.z,.5))}else if(i===`barrage`){let e=r.n||16,n=r.waves||2;for(let i=0;i<n;i++)setTimeout(()=>{if(this.state!==`dying`){for(let n=0;n<e;n++){let o=n/e*Math.PI*2+i*(r.pat===`spiral`?.35:.18);t.shoot(this.x,this.z,Math.cos(o),Math.sin(o),7.5,this.dmgOf(r),a,!1,.9)}X.play(`shot`)}},i*260)}else if(i===`blink`){let e=o[0];t.fx.mist(this.x,this.z,1),e&&([this.x,this.z]=t.collide(this.x,this.z,e.x,e.z,this.d.r*.8)),t.fx.mist(this.x,this.z,1),this.ang=Math.atan2(n.z-this.z,n.x-this.x),this.fx=Math.cos(this.ang),this.fz=Math.sin(this.ang),t.fx.slab(this.x,this.z,this.ang,Math.PI*1.2,(r.rad||1.4)+.5,a),this.inCircle(this.x,this.z,(r.rad||1.4)+.3)&&this.hurtHero(r,this.x,this.z),X.play(`swing`)}else if(i===`leap`){let e=o[0];this.leapFrom=[this.x,this.z],this.tx=e?e.x:n.x,this.tz=e?e.z:n.z,this.state=`leap`,this.t=0,this.leapT=0;let t=this.tele(0,(r.rad||3)*2,(r.rad||3)*2);this.placeTele(t,this.tx,this.tz),t.mat.uniforms.uP.value=1,X.play(`dodge`)}else if(i===`wind`){let e=r.len||10;for(let n=0;n<3;n++)t.fx.slab(this.x,this.z,this.ang+(n-1)*.15,r.arc||1.6,e*(.6+n*.2),0xcfeaff);for(let n=0;n<30;n++){let n=this.ang+(Math.random()-.5)*(r.arc||1.6),i=Math.random()*e;t.fx.p.emit({x:this.x+Math.cos(n)*i,y:.3+Math.random(),z:this.z+Math.sin(n)*i,vx:Math.cos(n)*9,vz:Math.sin(n)*9,c:new V(0xc8b8a0),s:.35,life:.45})}let i=n.x-this.x,a=n.z-this.z,o=Math.hypot(i,a),s=Math.abs(Math.atan2(a,i)-this.ang);s>Math.PI&&(s=2*Math.PI-s),o<e&&s<(r.arc||1.6)/2&&(n.vx+=i/o*(r.push||8),n.vz+=a/o*(r.push||8),this.hurtHero(r,this.x,this.z,.5))}else if(i===`summon`){let n=r.n||2;for(let i=0;i<n&&this.summoned<(r.max||3);i++){let n=t.summonDef(r.type||`slime`);if(!n)break;let i=Math.random()*6.28,a=new e(t,n,this.x+Math.cos(i)*2,this.z+Math.sin(i)*2);a.parentSummon=this,this.summoned++,t.enemies.push(a)}}else if(i===`buff`||i===`fog`){if(r.buff===`shield`)for(let e of t.enemies)Math.hypot(e.x-this.x,e.z-this.z)<(r.rad||8)&&(e.shield=(r.amt||30)*this.atkMul,t.fx.pillar(e.x,e.z,9099519));else this.hp=Math.min(this.max,this.hp+this.max*.15),this.spdMul=1.25,t.fx.pillar(this.x,this.z,10158e3)}else if(i===`floorfire`)for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.hazard(this.x+Math.cos(n)*2.6,this.z+Math.sin(n)*2.6,1.2,5,`fire`,3*this.atkMul,`burn`)}else if(i===`steal`){let e=o[0];e&&this.inCircle(e.x,e.z,e.w/2)&&(this.hp=Math.min(this.max,this.hp+this.max*.06)),e&&s(e.x,e.z,e.w/2)}else if(i===`boom`)s(this.x,this.z,r.rad||1.8),t.R.shake=.3,this.hp=0,this.die();else{let e=o[0];e&&s(e.x,e.z,e.w/2)}}land(e){let t=this.W;this.clearTeles(),t.fx.shock(this.x,this.z,e.rad||3,e.col||this.col),t.fx.sparks(this.x,.3,this.z,e.col||this.col,24,8),t.R.shake=Math.max(t.R.shake,.45),X.play(`slam`),this.inCircle(this.x,this.z,e.rad||3)&&this.hurtHero(e,this.x,this.z)}hit(e,t,n,r){if(this.state!==`dying`&&this.state!==`spawn`&&this.state!==`rest`){if(this.gim?.invuln)this.W.fx.sparks(this.x,.3,this.z,9099519,3,2);else{if(this.gim&&this.gim.vulnT>0&&(e=Math.round(e*1.5)),this.shield>0){let t=Math.min(this.shield,e);if(this.shield-=t,e-=t,this.W.fx.sparks(this.x,1.2,this.z,9099519,6,4),e<=0)return}if(this.hp-=e,this.a.mat.uniforms.uFlash.value=1,this.a.mat.uniforms.uFlashCol.value.set(0xffffff),this.W.fx.dmg(this.x,this.h+1.6,this.z,e,t?`crit`:``),this.d.id===`dummy`)this.hp=99999,this.a.play(`hit`,!1,!0),this.a.mat.uniforms.uFlash.value=.7;else if(this.hp<=0)this.die();else if(this.boss){let e=this.hp/this.max,t=e<.33?2:+(e<.66);t>this.phase&&(this.phase=t,this.spdMul=1+t*.12,this.W.fx.flash(.5),this.W.fx.pillar(this.x,this.z,this.col),this.W.R.shake=.5,this.W.ui.toast(t===1?`${this.d.name}の動きが変わった！`:`${this.d.name}が本気になった！`),X.play(`bossdown`))}else if(this.state!==`act`&&this.state!==`leap`&&(this.d.kbRes||0)<.9){if(this.state===`wind`&&this.d.tier>=2&&Math.random()<.6)return;this.clearTeles(),this.state=`stun`,this.t=0,this.a.play(`stun`,!1,!0),this.vx=0,this.vz=0}}}}die(){let e=this.W;this.state!==`dying`&&(this.clearTeles(),this.state=`dying`,this.t=0,this.a.mat.uniforms.uEdgeCol.value.set(this.col),e.fx.kill(this.x,this.h,this.z,this.col,this.boss||this.d.tier>=2),this.hbBg.visible=!1,X.play(this.boss?`bossdown`:`kill`),this.parentSummon&&this.parentSummon.summoned--,e.onKill(this))}fallDir=1;quiet=!1;bossFall(e){let t=this.W,n=this.t,r=this.a.mesh,i=this.a.mat.uniforms,a=this.quiet;this.a.update(e*.3);let o=a?1.2:.7,s=a?2.6:1.45,c=a?4.2:2.5,l=a?6:3.6,u=0;n<o&&(u=a?0:Math.sin(n*60)*.08*(1-n/o),i.uFlash.value=a?.2:Math.sin(n*22)>0?.7:.1,i.uFlashCol.value.set(a?0xfff2d0:0xffffff),!a&&Math.random()<.5&&t.fx.sparks(this.x+(Math.random()-.5)*1.5,this.h+1+Math.random()*2,this.z,this.col,4,6));let d=Math.min(1,Math.max(0,(n-o)/(s-o))),f=a?d*d*(3-2*d):d*d*d;r.rotation.z=-this.fallDir*f*(a?.35:1.45),this.a.scale;let p=a?f*.25:0;if(this.a.place(this.x+u,this.h-p,this.z,this.fx<0),this.a.mesh.scale.y=1-(a?f*.25:0),n>=s&&!this._landed&&(this._landed=!0,!a)){t.fx.shock(this.x+this.fallDir*-1.5,this.z,4,0xc8b8a0);for(let e=0;e<40;e++){let e=Math.random()*6.28;t.fx.p.emit({x:this.x+Math.cos(e)*2,y:.3,z:this.z+Math.sin(e)*1.4,vx:Math.cos(e)*5,vy:1+Math.random()*2.5,vz:Math.sin(e)*4,c:new V(0x9a8a72),s:.6,s1:.1,life:1.1,drag:1.6})}t.R.shake=.8,t.fx.hitstop=.12,X.play(`fall`)}if(n>s&&n<c&&(i.uFlash.value=a?.1:.12+.1*Math.sin(n*6)),n>=c){let e=Math.min(1,(n-c)/(l-c));i.uDissolve.value=e,i.uEdgeCol.value.set(a?0xfff2c8:this.col),Math.random()<.8&&t.fx.p.emit({x:this.x+(Math.random()-.5)*2.4,y:this.h+.4+Math.random()*1.6,z:this.z+(Math.random()-.5)*.8,vy:1.4+Math.random()*2,c:new V(a?0xfff2c8:this.col).lerp(new V(1,1,1),.5),s:.4,s1:.05,life:1.4,drag:.4}),e>=1&&(this.dispose(),t.enemies.splice(t.enemies.indexOf(this),1))}}gim=null;dispose(){this.gim?.stop(),this.a.dispose(),this.clearTeles(),this.orn&&=(this.orn.parent?.remove(this.orn),null),this.hbBg.parent?.remove(this.hbBg)}};function g8(e,t){let n=e.layout,r={},i=e=>(n[t+`|`+e]||n[`sword|`+e]||[0]).map(e=>[e,100]);return r.idle=i(`idle_s`),r.walk=i(`walk_s`).map(([e])=>[e,80]),r.wind=i((t===`exhero`?`exhero`:`sword`)+`_3_s`).slice(0,2).map(([e])=>[e,9e3]),r.atk=i((t===`exhero`?`exhero`:`sword`)+`_0_s`).slice(1,3),r.rec=i((t===`exhero`?`exhero`:`sword`)+`_0_s`).slice(3),r.stun=i(`idle_s`).slice(0,1),r.hit=r.stun,n[t+`|sit_f`]&&(r.sit=n[t+`|sit_f`].map(e=>[e,700])),r}function _8(){let e={};for(let t of Y.d.nodes){let n=bb.find(e=>e.id===t);if(n)for(let t in n.eff)e[t]=(e[t]||0)+n.eff[t]}return{atk:1+(e.atk||0),crit:.05+(e.crit||0),critd:1.5+(e.critd||0),hp:100+(e.hp||0),def:Math.min(.6,e.def||0),spd:1+(e.spd||0),dodge:1-(e.dodge||0),iframe:1+(e.iframe||0),chg:1+(e.chg||0),chgspd:1+(e.chgspd||0),area:1+(e.area||0),sp:1+(e.sp||0),norm:1+(e.norm||0),aspd:1+(e.aspd||0),lunge:1+(e.lunge||0),fin:1+(e.fin||0),regen:e.regen||0,guts:e.guts||0,after:e.after||0,dodge2:e.dodge2||0,luck:e.luck||0,dodgeLuck:e.dodgeLuck||0,pet:1+(e.pet||0)}}var v8={burn:0xff7a3a,poison:0x9aff5a,bleed:0xff3a5a,shock:0xfff06a,ice:0xa8e8ff,slow:9095423,curse:0xb06aff,root:9101178,stun:0xffffff},y8={brush:[1052696,5929727],fan:[0xffc8e8,0xc8fff0],scythe:[9071359,2759242],tome:[0xf8f0d8,0xffe27a],harp:[0xffc8f0,0xfff0a0],umbrella:[0xff9ac8,9095423],hero:[0xfff2a8,0xffffff]},b8=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,255,255,.8)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new bl(e)})(),x8=class{W;cds=[0,0,0,0];cdMax=[1,1,1,1];gauge=0;objs=[];sps=[];hits6=0;buffs=[];ougiT=0;allyMul=1;allyT=0;constructor(e){this.W=e}get H(){return this.W.hero}wid(){return this.H.w.id}load(){return m2.load_(this.wid())}reset(){this.cds=[0,0,0,0],this.clear(),this.buffs=[]}clear(){for(let e of this.objs)e.kill?.();this.objs=[];for(let e of this.sps)this.rm(e.m);this.sps=[]}rm(e){e.parent?.remove(e),e.geometry?.dispose?.()}buf(e){let t=e===`crit`||e===`df`?0:1;for(let n of this.buffs)n.k===e&&(t=e===`crit`||e===`df`?t+n.v:t*n.v);return t}base(){let e=this.H,t=e.st;return(this.W.test?.atk||1)*12*t.atk*this.buf(`atk`)*(e.buffT>0?1+e.buffAtk:1)}col(){return this.H.col}tryCast(e){let t=this.H,n=this.load().sk[e];if(!n||this.cds[e]>0||t.state===`dead`||t.sts.silence||this.ougiT>0)return!1;let r=m2.skill(this.wid(),n);if(!r)return!1;let i=r.cd*t.st.cdr;return this.cds[e]=this.cdMax[e]=i,t.skillPose(r.t.m,r.t.m===`spin`?Math.min(1.2,r.t.life||.6):.42),r.t.elem&&[`burn`,`ice`,`shock`,`poison`,`curse`,`bleed`].includes(r.t.elem)&&(t.enchant={elem:r.t.elem,t:6,col:v8[r.t.elem]}),X.play(`skill`),this.W.ui.skillName?.(r.n.n,this.col()),this.run(r.t,{src:`skill`}),this.trigger(`skill`),this.W.stat(`skill`,1),this.gauge=Math.min(100,this.gauge+4),!0}canOugi(){return this.gauge>=100&&!!this.load().ou&&this.ougiT<=0}trigger(e,t={}){let n=this.wid();e===`hit`&&(this.hits6++,this.hits6>=6&&(this.hits6=0,this.trigger(`hit6`)));for(let r of m2.passives(n))if(r.on===e&&!(r.p!==void 0&&r.p<1&&Math.random()>r.p)&&(r.heal&&this.heal(r.heal),r.st&&t.e&&this.status(t.e,r.st,1),r.t)){if(r.t.m===`cdr`){for(let e=0;e<4;e++)this.cds[e]=Math.max(0,this.cds[e]-(r.t.amt||1));continue}this.run(r.t,{src:`pass`,x:t.x,z:t.z,small:!0})}}heal(e){let t=this.H,n=Math.max(1,Math.round(t.maxHp*e));t.hp=Math.min(t.maxHp,t.hp+n),this.W.fx.dmgText(t.x,2.4,t.z,`+`+n),this.W.fx.p.emit({x:t.x,y:1,z:t.z,vy:2,c:new V(10158e3),s:.5,life:.6})}alive(){return this.W.enemies.filter(e=>e.state!==`dying`&&e.state!==`spawn`&&e.state!==`rest`)}deal(e,t,n={},r=this.H.x,i=this.H.z){let a=this.H.st,o=Math.random()<a.crit+this.buf(`crit`),s=e.curseT>0?1.2:1,c=Math.max(1,Math.round(this.base()*t*s*(o?a.critd:1)*(.9+Math.random()*.2)*(n.ougi,1))),l=e.x-r,u=e.z-i,d=Math.hypot(l,u)||1;e.hit(c,o,l/d*(n.kb?n.kb/5:1),u/d*(n.kb?n.kb/5:1)),n.ougi||(this.gauge=Math.min(100,this.gauge+(n.small?.6:1.4)*(this.H.st.gauge||1))),this.W.stat(`dmg`,c),n.stun&&!e.boss?e.rootT=Math.max(e.rootT,n.stun):n.stun&&(e.slowT=Math.max(e.slowT,n.stun)),n.elem&&this.status(e,n.elem,1),this.W.fx.sparks(e.x,e.h+.8,e.z,o?0xffd35a:n.elem&&v8[n.elem]||this.col(),o?12:6,6),o&&(this.W.fx.hitstop=Math.max(this.W.fx.hitstop,.04))}status(e,t,n){let r=e;t===`slow`||t===`ice`?e.slowT=Math.max(e.slowT,2.5*n):t===`root`||t===`freeze`?e.boss?e.slowT=2:e.rootT=Math.max(e.rootT,.9*n):t===`stun`?e.boss||(e.rootT=Math.max(e.rootT,.6)):t===`curse`?r.curseT=5:t===`shock`?(r.dot=r.dot||{},r.dot.shock=1.2,e.boss||(e.rootT=Math.max(e.rootT,.2))):(r.dot=r.dot||{},r.dot[t]=Math.max(r.dot[t]||0,3.5))}aimPt(e=4.5){let t=this.H,n=null,r=1e9;for(let e of this.alive()){let i=e.x-t.x,a=e.z-t.z,o=Math.hypot(i,a),s=o*(1.6-(i*t.fx+a*t.fz)/(o||1));o<14&&s<r&&(r=s,n=e)}return n?{x:n.x,z:n.z,e:n}:{x:t.x+t.fx*e,z:t.z+t.fz*e,e:null}}clampPt(e,t){let n=this.W.room;return[Math.max(n.x0+.6,Math.min(n.x1-.6,e)),Math.max(n.z0+.6,Math.min(n.z1-.6,t))]}run(e,t){if(!e)return;let n=this.H,r=this.W,i=r.fx,a=t.col??(e.elem&&v8[e.elem]||this.col()),o=t.mul??1,s=Math.atan2(n.fz,n.fx),c={stun:e.stun,kb:e.kb,elem:e.elem,small:t.small,ougi:t.ougi},l=t.x??n.x,u=t.z??n.z;if(e.at===`aim`){let e=this.aimPt();l=e.x,u=e.z}else e.at===`ahead`?(l=n.x+n.fx*2.6,u=n.z+n.fz*2.6):e.at===`ctx`&&(l=t.x??n.x,u=t.z??n.z);let d=(e.dmg??1)*o,f=e.m;this.wid()===`brush`&&!t.small&&this.inkArt(f,e,l,u,s);let p=(e,t)=>{e<=0?t():this.objs.push({t:0,life:e,up:e=>{if(e.t>=e.life)return t(),!1}})},m=y8[this.wid()],h=(e,t,n,r=a)=>{let o=new V(r);for(let r=0;r<n;r++){let n=Math.random()*6.28,a=Math.random()*3;i.p.emit({x:e,y:.3+Math.random(),z:t,vx:Math.cos(n)*a,vy:1+Math.random()*3,vz:Math.sin(n)*a,c:m&&Math.random()<.5?new V(m[r%2]):o,s:.3+Math.random()*.25,life:.5+Math.random()*.4,drag:2})}};if(f===`multi`){let r=e.n||1;for(let o=0;o<r;o++)p(o*(e.gap||.08)+(e.delay||0),()=>{!t.small&&!t.ougi&&r>1&&o%2==0&&(e.gap||.08)>.05&&n.playStep(o%4==0?0:1,Math.max(.12,(e.gap||.08)*2));let l=s+(e.jit?(Math.random()-.5)*e.jit:0);e.x&&(l+=o%2?.5:-.5);let u=(e.reach||2.5)*n.st.reach,f=e.arc||2.4,p=n.x,m=n.z;i.slash(p,.9,m,e.rev&&o%2?l+Math.PI*0:l,f,u,a,1.2),f>5&&i.shock(p,m,u,a);for(let e of this.alive()){let t=e.x-p,n=e.z-m;if(Math.hypot(t,n)>u+e.d.r)continue;let r=Math.abs(Math.atan2(n,t)-l);r>Math.PI&&(r=2*Math.PI-r),r<f/2+.3&&this.deal(e,d,c)}X.play(`swing`),h(p+Math.cos(l)*u*.6,m+Math.sin(l)*u*.6,4)})}else if(f===`spin`){let t=e.r||2.4,o=e.life||1,s=e.every||.15,l=0,u=this.ringMesh(t,a);u.position.set(n.x,.5,n.z),r.R.scene.add(u),this.objs.push({t:0,life:o,kill:()=>this.rm(u),up:(e,r)=>{if(u.position.set(n.x,.5,n.z),u.rotation.z+=r*14,u.material.opacity=.85*Math.min(1,(e.life-e.t)*4),l-=r,Math.random()<.8){let e=Math.random()*6.28;i.p.emit({x:n.x+Math.cos(e)*t,y:.6,z:n.z+Math.sin(e)*t,vx:-Math.sin(e)*6,vz:Math.cos(e)*6,c:new V(m?m[0]:a),s:.3,life:.3})}if(l<=0){l=s;for(let e of this.alive())Math.hypot(e.x-n.x,e.z-n.z)<t+e.d.r&&this.deal(e,d,{...c,small:!0});Math.random()<.3&&X.play(`swing`)}if(e.t>=e.life)return this.rm(u),!1}})}else if(f===`rain`){let t=e.n||8,n=e.dur||1.2,r=e.rad||.9,i=e.r||3;for(let o=0;o<t;o++)p(o*n/t,()=>{let t,n,o=this.alive();if(e.at===`enemies`&&o.length){let e=o[Math.random()*o.length|0];t=e.x+(Math.random()-.5),n=e.z+(Math.random()-.5)}else{let e=Math.random()*6.28,r=Math.sqrt(Math.random())*i;t=l+Math.cos(e)*r,n=u+Math.sin(e)*r}[t,n]=this.clampPt(t,n),this.strike(t,n,r,a,()=>{for(let e of this.alive())Math.hypot(e.x-t,e.z-n)<r+e.d.r&&this.deal(e,d,c,t,n)})})}else if(f===`nova`){let o=(e.r||2.4)*(t.ougi,1),s=e.n||1,f=(t,n)=>{let s=e.rings||1;for(let e=0;e<s;e++)p(e*.14,()=>{let r=o*(s>1?.55+.45*e/(s-1):1);i.shock(t,n,r,a),i.pillarHit(t,n,r*.6,a),h(t,n,8);for(let e of this.alive())Math.hypot(e.x-t,e.z-n)<r+e.d.r&&this.deal(e,d/s*(s>1?1.4:1),c,t,n)});e.heal&&this.heal(e.heal),r.R.shake=Math.max(r.R.shake,Math.min(.5,o*.08)),X.play(o>3?`slam`:`hit`)};e.guard&&(n.guardT=e.guard,this.aura(a,e.guard));for(let t=0;t<s;t++){let r=l,i=u;if(t>0&&e.at===`aim`){let e=this.aimPt();r=e.x+(Math.random()-.5)*2,i=e.z+(Math.random()-.5)*2}let s=(e.delay||0)+t*.3;s>.05&&this.tele(r,i,o,a,s),p(s,()=>f(e.at||t?r:n.x,e.at||t?i:n.z))}}else if(f===`beam`){let t=e.n||1,r=(e.len||6)*n.st.reach,o=e.w||.8,l=()=>{for(let l=0;l<t;l++){let u=e.ring?s+l*Math.PI*2/t:s+(t>1?(l-(t-1)/2)*(e.spread||.3)/Math.max(1,(t-1)/2):0);i.beam(n.x,n.z,u,r,o,a);let f=Math.cos(u),p=Math.sin(u);for(let e of this.alive()){let t=e.x-n.x,i=e.z-n.z,a=t*f+i*p,s=Math.abs(-t*p+i*f);a>-.3&&a<r+e.d.r&&s<o/2+e.d.r&&this.deal(e,d,c)}}e.heal&&this.heal(e.heal),X.play(`beam`)};if(e.delay){for(let i=0;i<t;i++)this.teleLine(n.x,n.z,s,r,o,a,e.delay);p(e.delay,l)}else l()}else if(f===`dash`){let t=e.n||1;for(let o=0;o<t;o++)p(o*.26,()=>{let t=o%2?-1:1,s=e.dist||4.5,l=n.x,u=n.z,f=n.x+n.fx*s*t,p=n.z+n.fz*s*t;n.inv=Math.max(n.inv,.32999999999999996),n.dashTo(f,p,.18);let m=new Set;i.beam(l,u,Math.atan2(p-u,f-l),s,e.w||1.2,a),this.objs.push({t:0,life:.22999999999999998,up:t=>{r.ghost(n.a,a);for(let t of this.alive())m.has(t)||Math.hypot(t.x-n.x,t.z-n.z)<(e.w||1.2)/2+t.d.r+.3&&(m.add(t),this.deal(t,d,c));if(t.t>=t.life)return!1}}),X.play(`dodge`)})}else if(f===`zone`){let t=e.r||3,r=e.life||3,[o,s]=e.at===`aim`?[l,u]:[n.x,n.z],f=this.disc(o,s,t,a),p=0,h=!e.at;this.objs.push({t:0,life:r,kill:()=>this.rm(f),up:(r,o)=>{h&&f.position.set(n.x,.05,n.z);let s=f.position.x,l=f.position.z;if(f.material.uniforms.uT.value=r.t,f.material.uniforms.uA.value=Math.min(1,r.t*4,(r.life-r.t)*3),p-=o,Math.random()<.5){let e=Math.random()*6.28,n=Math.random()*t;i.p.emit({x:s+Math.cos(e)*n,y:.1,z:l+Math.sin(e)*n,vy:1.5,c:new V(m?m[0]:a),s:.3,life:.7})}if(p<=0){p=e.every||.4;for(let e of this.alive())Math.hypot(e.x-s,e.z-l)<t+e.d.r&&this.deal(e,d,{...c,small:!0},s,l);e.heal&&Math.hypot(n.x-s,n.z-l)<t&&this.heal(e.heal)}if(r.t>=r.life)return this.rm(f),!1}})}else if(f===`line`){let t=e.n||5,o=e.step||1,l=n.x,u=n.z,f=s;for(let n=0;n<t;n++)p(n*.06,()=>{let[t,s]=this.clampPt(l+Math.cos(f)*o*(n+1),u+Math.sin(f)*o*(n+1)),p=e.r||1;i.pillarHit(t,s,p,a),this.spike(t,s,p,a);for(let e of this.alive())Math.hypot(e.x-t,e.z-s)<p+e.d.r&&this.deal(e,d,c,t,s);e.linger&&r.hazardFriendly?.(t,s,p,e.linger,a),n%2==0&&X.play(`hit`)})}else if(f===`vortex`){let t=e.r||3,n=e.life||1.4,s=l,f=u,p=this.disc(s,f,t,a,!0),m=0;this.objs.push({t:0,life:n,kill:()=>this.rm(p),up:(n,l)=>{p.material.uniforms.uT.value=n.t*3,p.material.uniforms.uA.value=Math.min(1,n.t*4);for(let e of this.alive()){let n=s-e.x,r=f-e.z,i=Math.hypot(n,r);i<t*1.6&&i>.3&&!e.boss&&(e.x+=n/i*l*4,e.z+=r/i*l*4)}for(let e=0;e<2;e++){let e=Math.random()*6.28;i.p.emit({x:s+Math.cos(e)*t,y:.4,z:f+Math.sin(e)*t,vx:-Math.cos(e)*4-Math.sin(e)*4,vz:-Math.sin(e)*4+Math.cos(e)*4,c:new V(a),s:.3,life:.5})}if((m-=l)<=0){m=.25;for(let e of this.alive())Math.hypot(e.x-s,e.z-f)<t+e.d.r&&this.deal(e,d,{...c,small:!0},s,f)}if(n.t>=n.life){this.rm(p),i.shock(s,f,t*1.2,a),i.sparks(s,.8,f,a,30,9),r.R.shake=.35,X.play(`slam`);for(let n of this.alive())Math.hypot(n.x-s,n.z-f)<t*1.2+n.d.r&&this.deal(n,(e.burst||1.5)*o,{...c,kb:10},s,f);return!1}}})}else if(f===`proj`){let r=e.n||1;for(let i=0;i<r;i++){let o=e.ring?s+i*Math.PI*2/r:s+(r>1?(i-(r-1)/2)*(e.spread||.3)/((r-1)/2):0);this.shot(t.x!==void 0&&e.at===`ctx`?t.x:n.x,t.z!==void 0&&e.at===`ctx`?t.z:n.z,o,e,d,a)}X.play(`shoot`)}else if(f===`orbit`){let t=e.n||2,o=e.r||2,s=e.life||5,l=[];for(let n=0;n<t;n++){let t=this.orb(a,(e.size||.7)*1.1);r.R.scene.add(t),l.push(t)}let u=new Map;this.objs.push({t:0,life:s,kill:()=>l.forEach(e=>this.rm(e)),up:(r,s)=>{if(l.forEach((s,l)=>{let f=r.t*3.2+l*Math.PI*2/t,p=n.x+Math.cos(f)*o,h=n.z+Math.sin(f)*o;s.position.set(p,1,h),Math.random()<.5&&i.p.emit({x:p,y:1,z:h,c:new V(m?m[l%2]:a),s:.3,life:.3});for(let t of this.alive())(u.get(t)||0)>r.t||Math.hypot(t.x-p,t.z-h)<t.d.r+.5*(e.size||1)&&(u.set(t,r.t+.4),this.deal(t,d,{...c,small:!0},p,h))}),r.t>=r.life)return l.forEach(e=>this.rm(e)),!1}})}else if(f===`trap`){let t=e.n||3;for(let o=0;o<t;o++){let s=o*Math.PI*2/t+Math.random()*.4,f=l+Math.cos(s)*(e.r||0),p=u+Math.sin(s)*(e.r||0);e.back&&(f=n.x,p=n.z,n.dashTo(n.x-n.fx*e.back,n.z-n.fz*e.back,.16)),[f,p]=this.clampPt(f,p);let m=this.orb(a,.6);m.position.set(f,.35,p),r.R.scene.add(m);let h=e.rad||1.6;this.objs.push({t:0,life:e.life||8,kill:()=>this.rm(m),up:t=>{if(m.scale.setScalar(.6+.15*Math.sin(t.t*8)),this.alive().some(e=>Math.hypot(e.x-f,e.z-p)<1+e.d.r)&&t.t>.3&&!e.fuse||e.fuse&&t.t>=(e.life||1)||t.t>=t.life){this.rm(m),i.shock(f,p,h,a),i.sparks(f,.5,p,a,24,8),r.R.shake=Math.max(r.R.shake,.25),X.play(`slam`);for(let e of this.alive())Math.hypot(e.x-f,e.z-p)<h+e.d.r&&this.deal(e,d,c,f,p);return!1}}})}}else if(f===`summon`){let t=e.n||1;for(let n=0;n<t;n++)this.ally(e,d,a,n,t)}else if(f===`buff`){let t=e.life||5;for(let n of[`atk`,`aspd`,`spd`,`crit`,`df`])e[n]&&this.buffs.push({k:n,v:e[n],t});if(e.ally&&(this.allyMul=e.ally,this.allyT=t),e.heal&&this.heal(e.heal),e.stun)for(let t of this.alive())Math.hypot(t.x-n.x,t.z-n.z)<(e.r||3)&&this.status(t,`stun`,1);this.aura(a,Math.min(t,1.2)),i.pillar(n.x,n.z,a),X.play(`unlock`)}else if(f===`leap`){let t=e.n||1;for(let o=0;o<t;o++)p(o*.6,()=>{let t=this.aimPt(e.dist||5),[o,s]=this.clampPt(t.x,t.z);this.tele(o,s,e.r||2.4,a,.45),n.leapTo(o,s,.45),p(.45,()=>{i.shock(o,s,e.r||2.4,a),i.sparks(o,.4,s,a,30,9),h(o,s,12),r.R.shake=.45,X.play(`slam`);for(let t of this.alive())Math.hypot(t.x-o,t.z-s)<(e.r||2.4)+t.d.r&&this.deal(t,d,c,o,s)})})}else if(f===`chain`){let r={x:t.x??n.x,z:t.z??n.z},i=new Set;for(let t=0;t<(e.n||4);t++)p(t*.07,()=>{let e=null,t=9;for(let n of this.alive()){if(i.has(n))continue;let a=Math.hypot(n.x-r.x,n.z-r.z);a<t&&(t=a,e=n)}e&&(i.add(e),this.bolt(r.x,r.z,e.x,e.z,a),this.deal(e,d,c),r={x:e.x,z:e.z},X.play(`zap`))})}else if(f===`blinkStab`){let e=this.aimPt();if(e.e){let t=e.e;n.x=t.x-n.fx*.9,n.z=t.z-n.fz*.9,r.ghost(n.a,a),i.slash(t.x,.9,t.z,s,2,2,a,1.3),this.deal(t,d,c)}}else if(f===`cdr`)for(let t=0;t<4;t++)this.cds[t]=Math.max(0,this.cds[t]-(e.amt||1))}inkArt(e,t,n,r,i){let a=this.H;if(e===`nova`||e===`zone`||e===`vortex`||e===`spin`||e===`orbit`||e===`trap`||e===`summon`){let e=t.at?[n,r]:[a.x,a.z];this.inkDecal(`enso`,e[0],e[1],(t.r||2.6)*1.05,0,1.4,4)}else if(e===`rain`)for(let e=0;e<6;e++){let e=Math.random()*6.28,i=Math.random()*(t.r||3);this.inkDecal(`dot`,n+Math.cos(e)*i,r+Math.sin(e)*i,.6+Math.random()*.6,Math.random()*6,.25,3)}else{let e=t.len||(t.n||4)*(t.step||1)||t.dist||t.reach||4;this.inkDecal(`stroke`,a.x+Math.cos(i)*e/2,a.z+Math.sin(i)*e/2,e,i,.5,3.5)}}inkDecal(e,t,n,r,i,a,o){let s=this.W,c=e===`stroke`?new K(r,r*.16+.6):new K(r*2.2,r*2.2),l=new wf({transparent:!0,depthWrite:!1,uniforms:{uP:{value:0},uA:{value:1},uK:{value:e===`stroke`?0:e===`enso`?1:2},uS:{value:Math.random()*10}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uP,uA,uK,uS;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){float a=0.0,e=0.0;if(uK<0.5){float t=vUv.x;if(t>uP)discard;float w=0.5*(0.35+0.65*sin(min(1.0,t*1.1+0.05)*3.14159))*(1.0-t*0.35);float d=abs(vUv.y-0.5-sin(t*6.0+uS)*0.04);float dry=n(vec2(t*60.0,vUv.y*6.0+uS));float dd=d+n(vec2(t*20.0,vUv.y*20.0))*0.08;a=smoothstep(w,w-0.06,dd)*step(0.18+t*0.45,dry+0.35);e=a*smoothstep(w-0.16,w-0.04,dd);}
       else if(uK<1.5){vec2 p=vUv-0.5;float r=length(p)*2.0;float th=atan(p.y,p.x);float t=fract((th+uS)/6.28318);if(t>uP*0.92)discard;float w=0.11*(1.0-t*0.6)+0.02;float dry=n(vec2(t*80.0,r*10.0));float dd=abs(r-0.82+n(vec2(t*8.0,uS))*0.05);a=smoothstep(w,w-0.03,dd)*step(0.15+t*0.5,dry+0.3);e=a*smoothstep(w-0.06,w-0.015,dd);}
       else{vec2 p=vUv-0.5;float r=length(p)*2.0+n(p*8.0+uS)*0.25;a=smoothstep(0.55,0.45,r)+step(r,0.9)*step(0.93,h(floor(vUv*18.0)+uS))*0.9;e=a*smoothstep(0.35,0.5,r);}
       gl_FragColor=vec4(mix(vec3(0.03,0.03,0.07),vec3(0.5,0.68,1.0),min(1.0,e*1.2)),a*0.9*uA);}`}),u=new U(c,l);u.rotation.x=-Math.PI/2,u.rotation.z=-i,u.position.set(t,.035,n),u.renderOrder=2,s.R.scene.add(u),this.objs.push({t:0,life:o,kill:()=>this.rm(u),up:e=>{if(l.uniforms.uP.value=Math.min(1,e.t/a),l.uniforms.uA.value=Math.min(1,(e.life-e.t)/.8),e.t<a&&Math.random()<.6&&s.fx.p.emit({x:t+(Math.random()-.5)*r*.5,y:.2,z:n+(Math.random()-.5)*.5,vy:1.2,c:new V(Math.random()<.3?5929727:1052696),s:.22,life:.5}),e.t>=e.life)return this.rm(u),!1}})}ringMesh(e,t){let n=new U(new uf(e*.82,e,48,1,0,Math.PI*1.5),new H({color:new V(t).multiplyScalar(1.4),transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2}));return n.rotation.x=-Math.PI/2,n.renderOrder=7,n}orb(e,t){let n=new Cs(new ls({map:b8,color:new V(e).multiplyScalar(1.6),blending:2,depthWrite:!1,transparent:!0}));return n.scale.setScalar(t*1.6),n.renderOrder=8,n}disc(e,t,n,r,i=!1){let a=new U(new wl(n,48),new wf({uniforms:{uT:{value:0},uA:{value:0},uC:{value:new V(r)},uS:{value:+!!i}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uT,uA,uS;uniform vec3 uC;varying vec2 vUv;void main(){vec2 p=vUv-0.5;float r=length(p)*2.0;float a=atan(p.y,p.x);float rim=smoothstep(0.86,0.98,r)*smoothstep(1.0,0.97,r);float w=0.5+0.5*sin(a*6.0+uS*r*10.0-uT*4.0);float rune=smoothstep(0.62,0.66,r)*smoothstep(0.72,0.68,r)*(0.6+0.4*w);float fill=(1.0-r)*0.35*(0.7+0.3*sin(r*18.0-uT*6.0));float al=(rim*1.2+rune+fill)*uA;if(r>1.0)discard;gl_FragColor=vec4(uC*(1.2+rim),al*0.85);}`,transparent:!0,depthWrite:!1,blending:2}));return a.rotation.x=-Math.PI/2,a.position.set(e,.05,t),a.renderOrder=4,this.W.R.scene.add(a),a}tele(e,t,n,r,i){let a=this.disc(e,t,n,r);this.objs.push({t:0,life:i,kill:()=>this.rm(a),up:e=>{if(a.material.uniforms.uA.value=.4+.4*(e.t/i),a.material.uniforms.uT.value=e.t*2,a.scale.setScalar(.3+.7*Math.min(1,e.t/i*1.5)),e.t>=i)return this.rm(a),!1}})}teleLine(e,t,n,r,i,a,o){let s=new U(new K(r,i),new H({color:a,transparent:!0,opacity:.25,blending:2,depthWrite:!1}));s.geometry.translate(r/2,0,0),s.rotation.set(-Math.PI/2,0,-n),s.position.set(e,.06,t),this.W.R.scene.add(s),this.objs.push({t:0,life:o,kill:()=>this.rm(s),up:e=>{if(s.material.opacity=.15+.35*e.t/o,e.t>=o)return this.rm(s),!1}})}strike(e,t,n,r,i){let a=this.W,o=new U(new G(.08,.18,6,6,1,!0),new H({color:new V(r).multiplyScalar(1.6),transparent:!0,opacity:.9,blending:2,depthWrite:!1}));o.position.set(e,9,t),a.R.scene.add(o);let s=y8[this.wid()];this.objs.push({t:0,life:.22,kill:()=>this.rm(o),up:c=>{if(o.position.y=9-6*(c.t/.22)-3,c.t>=c.life){this.rm(o),a.fx.shock(e,t,n,r);let c=new V(s?s[0]:r);for(let n=0;n<8;n++){let n=Math.random()*6.28;a.fx.p.emit({x:e,y:.2,z:t,vx:Math.cos(n)*3,vy:2+Math.random()*3,vz:Math.sin(n)*3,c,s:.3,life:.5,g:6})}return i(),!1}}})}spike(e,t,n,r){let i=new U(new Tl(n*.45,n*1.8,6),new q({color:r,emissive:new V(r).multiplyScalar(.4),roughness:.5}));i.position.set(e,-1,t),i.rotation.set((Math.random()-.5)*.4,Math.random()*6,(Math.random()-.5)*.4),this.W.R.scene.add(i),this.objs.push({t:0,life:.7,kill:()=>this.rm(i),up:e=>{let t=e.t/e.life;if(i.position.y=t<.15?-1+t/.15*1.8:.8-Math.max(0,t-.6)*4,e.t>=e.life)return this.rm(i),!1}})}bolt(e,t,n,r,i){let a=[];for(let i=0;i<=8;i++){let o=i/8;a.push(new B(e+(n-e)*o+(i&&i<8?(Math.random()-.5)*.8:0),1+(i&&i<8?(Math.random()-.5)*.8:0),t+(r-t)*o+(i&&i<8?(Math.random()-.5)*.8:0)))}let o=new ul(new To().setFromPoints(a),new nl({color:new V(i).multiplyScalar(2),transparent:!0,blending:2}));this.W.R.scene.add(o),this.W.fx.sparks(n,1,r,i,8,5),this.objs.push({t:0,life:.2,kill:()=>this.rm(o),up:e=>{if(o.material.opacity=1-e.t/e.life,e.t>=e.life)return this.rm(o),!1}})}aura(e,t){let n=this.H,r=new V(e);this.objs.push({t:0,life:t,up:e=>{for(let e=0;e<2;e++){let e=Math.random()*6.28;this.W.fx.p.emit({x:n.x+Math.cos(e)*.7,y:.2,z:n.z+Math.sin(e)*.5,vy:2.5,c:r,s:.3,life:.5})}if(e.t>=e.life)return!1}})}shot(e,t,n,r,i,a){let o=this.orb(a,(r.size||.6)*1.2);o.position.set(e,1,t),this.W.R.scene.add(o);let s=r.spd||14;this.sps.push({m:o,x:e+Math.cos(n)*.5,z:t+Math.sin(n)*.5,vx:Math.cos(n)*s,vz:Math.sin(n)*s,t:0,life:r.life||1.6,dmg:i,col:a,pierce:r.pierce||0,size:r.size||.6,home:r.home||0,ret:!!r.ret,expl:r.expl||0,bounce:r.bounce||0,elem:r.elem,stun:r.stun,tick:r.tick,hit:new Map,ox:e,oz:t})}ally(e,t,n,r,i){let a=this.H,o=this.W,s=r*Math.PI*2/i+Math.PI/2,c=a.x+Math.cos(s)*1.6,l=a.z+Math.sin(s)*1.6,u=e.kind||`shooter`,d=e.life||8,f=0;if(u===`melee`){let r=o.makeGhostHero(n,e.big?1.4:1),i=c,s=l;this.objs.push({t:0,life:d,kill:()=>r.dispose(),up:(u,d)=>{f-=d;let p=null,m=99;for(let e of this.alive()){let t=Math.hypot(e.x-c,e.z-l);t<m&&(m=t,p=e)}p?(i=p.x,s=p.z):(i=a.x-1.2,s=a.z+.4);let h=i-c,g=s-l,_=Math.hypot(h,g);if(_>1.3&&(c+=h/_*d*6.5,l+=g/_*d*6.5),r.set(c,l,h<0,_>1.3),p&&m<1.8&&f<=0&&(f=e.cd||.7,r.swing(),o.fx.slash(c,.9,l,Math.atan2(g,h),2.4,2,n,1),this.deal(p,t*this.allyMul,{small:!0},c,l)),u.t>=u.life)return o.fx.pillar(c,l,n),r.dispose(),!1}});return}let p=this.orb(n,u===`healer`?.9:.8),m=new U(new lf(.28),new q({color:n,emissive:new V(n).multiplyScalar(.6),metalness:.4,roughness:.3}));o.R.scene.add(p,m),o.fx.pillar(c,l,n),this.objs.push({t:0,life:d,kill:()=>{this.rm(p),this.rm(m)},up:(i,d)=>{if(u===`orbiter`){let e=i.t*2+s;c=a.x+Math.cos(e)*2.2,l=a.z+Math.sin(e)*2.2}let h=1.4+Math.sin(i.t*3+r)*.2;if(p.position.set(c,h,l),m.position.set(c,h,l),m.rotation.y+=d*3,f-=d,u===`healer`)f<=0&&(f=1,this.heal(.015));else if(f<=0){let r=null,i=12;for(let e of this.alive()){let t=Math.hypot(e.x-c,e.z-l);t<i&&(i=t,r=e)}if(r){f=e.cd||.8;let i=Math.atan2(r.z-l,r.x-c);e.chain||e.elem===`shock`?(this.bolt(c,l,r.x,r.z,n),this.deal(r,t*this.allyMul,{small:!0,elem:e.elem},c,l)):this.shot(c,l,i,{spd:18,size:.45,home:4,elem:e.elem},t*this.allyMul,n)}}if(i.t>=i.life)return this.rm(p),this.rm(m),o.fx.sparks(c,1.4,l,n,12,4),!1}})}async ougi(){if(!this.canOugi())return;let e=this.wid(),t=m2.node(e,this.load().ou),n=this.H,r=this.W;this.gauge=0,this.ougiT=6,n.inv=Math.max(n.inv,6.5);let i=new V(m2.tree(e).br[t.b].col).getHex();r.stat(`ougi`,1);let a=4.2*(1+m2.owned(e).filter(e=>e.startsWith(t.b+`_U`)).length*.35),o=t.elem||void 0,s=t.style||`nova`,c=e=>new Promise(t=>this.objs.push({t:0,life:e,up:e=>{if(e.t>=e.life)return t(),!1}}));r.freezeT=99,n.lock=!0;let l=document.createElement(`div`);l.className=`ougidark`,document.body.appendChild(l),r.R.focus={x:n.x,z:n.z,zoom:(r.R.fixed?.zoom||1)*.58,k:0,tk:1};let u=this.disc(n.x,n.z,3.4,i,!0),d=new V(i);X.play(`charge`),this.objs.push({t:0,life:1.1,kill:()=>this.rm(u),up:e=>{let t=e.t/e.life;u.material.uniforms.uA.value=Math.min(1,t*2),u.material.uniforms.uT.value=e.t*4,u.scale.setScalar(.4+t*.8);for(let e=0;e<4;e++){let e=Math.random()*6.28,t=4+Math.random()*2;r.fx.p.emit({x:n.x+Math.cos(e)*t,y:.3+Math.random()*2.5,z:n.z+Math.sin(e)*t,vx:-Math.cos(e)*t*2.2,vz:-Math.sin(e)*t*2.2,vy:.5,c:d,s:.4,life:.45,drag:0})}if(n.a.mat.uniforms.uFlash.value=t*.6,n.a.mat.uniforms.uFlashCol.value.set(i),e.t>=e.life)return this.rm(u),!1}}),await c(.9),await r.ui.ougiCut(t.name,m2.tree(e).br[t.b].col,e),n.a.mat.uniforms.uFlash.value=0,r.R.focus.zoom=(r.R.fixed?.zoom||1)*.8,X.play(`ougi`),r.fx.flash(.5);let f=r.room,p=(f.x0+f.x1)/2,m=(f.z0+f.z1)/2;e===`brush`?await this.ougiInk(t.name,p,m,a,o):s===`rain`||s===`trap`?await this.ougiBlades(i,a,o):s===`beam`||s===`line`||s===`chain`?await this.ougiBeams(i,a,o):s===`spin`||s===`orbit`||s===`vortex`||s===`zone`?await this.ougiStorm(i,a,o):s===`multi`||s===`dash`||s===`blinkStab`||s===`leap`?await this.ougiFlash(i,a,o):s===`proj`||s===`summon`?await this.ougiHalo(i,a,o):await this.ougiSigil(i,a,o,p,m),r.fx.flash(.8),r.R.shake=.8,r.fx.hitstop=.15,r.freezeT=0,n.lock=!1,l.classList.add(`out`),setTimeout(()=>l.remove(),600),r.R.focus&&(r.R.focus.tk=0)}async ougiBlades(e,t,n){let r=this.W,i=this.H,a=this.alive(),o=Math.max(12,a.length*3),s=[],c=new H({color:new V(e).multiplyScalar(1.8),transparent:!0,opacity:.95,blending:2,depthWrite:!1});for(let e=0;e<o;e++){let t=new U(new lf(1,0),c);t.scale.set(.18,1.6,.18);let n=e/o*6.28;t.position.set(i.x+Math.cos(n)*3,8+Math.sin(e)*.5,i.z+Math.sin(n)*2),t.rotation.z=Math.PI,r.R.scene.add(t),s.push(t)}await new Promise(e=>this.objs.push({t:0,life:.7,up:t=>{if(s.forEach((e,n)=>{e.position.y=8+Math.sin(t.t*6+n)*.3}),t.t>=t.life)return e(),!1}}));for(let a=0;a<o;a++){let o=s[a],c=this.alive()[a%Math.max(1,this.alive().length)],l=c?c.x+(Math.random()-.5):i.x+(Math.random()-.5)*10,u=c?c.z+(Math.random()-.5):i.z+(Math.random()-.5)*6,d=o.position.x,f=o.position.y,p=o.position.z;this.objs.push({t:-a*.06,life:.18,kill:()=>this.rm(o),up:i=>{if(i.t<0)return;let a=Math.min(1,i.t/i.life);if(o.position.set(d+(l-d)*a,f*(1-a),p+(u-p)*a),i.t>=i.life){this.rm(o),r.fx.shock(l,u,1.8,e),r.fx.sparks(l,.4,u,e,14,8),r.R.shake=Math.max(r.R.shake,.3),X.play(`hit`);for(let e of this.alive())Math.hypot(e.x-l,e.z-u)<1.8+e.d.r&&this.deal(e,t*.4,{ougi:!0,elem:n},l,u);return!1}}})}await new Promise(e=>setTimeout(e,o*60+500));for(let e of this.alive())this.deal(e,t*.6,{ougi:!0,elem:n,stun:.8});r.fx.shock(i.x,i.z,9,e)}async ougiBeams(e,t,n){let r=this.W,i=this.H,a=0;await new Promise(o=>this.objs.push({t:0,life:1.6,up:(s,c)=>{let l=s.t*2.2;if((a-=c)<=0){a=.26;for(let a=0;a<4;a++){let o=l+a*Math.PI/2;r.fx.beam(i.x,i.z,o,20,.9,e);let s=Math.cos(o),c=Math.sin(o);for(let e of this.alive()){let r=e.x-i.x,a=e.z-i.z,o=r*s+a*c,l=Math.abs(-r*c+a*s);o>0&&l<1+e.d.r&&this.deal(e,t*.14,{ougi:!0,elem:n})}}r.R.shake=Math.max(r.R.shake,.25)}if(i.a.place(i.x,1+Math.sin(s.t*3)*.2,i.z,!1),s.t>=s.life)return o(),!1}}));for(let t=0;t<8;t++)r.fx.beam(i.x,i.z,t*Math.PI/4,22,1.6,e);for(let e of this.alive())this.deal(e,t*.7,{ougi:!0,elem:n,stun:.8})}async ougiStorm(e,t,n){let r=this.W,i=this.H,a=new U(new G(4.5,2,14,40,20,!0),new wf({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uT:{value:0},uC:{value:new V(e)},uA:{value:0}},vertexShader:`uniform float uT;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;float a=uT*4.0+p.y*0.4;p.xz*=1.0+sin(p.y*0.8+uT*6.0)*0.08;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,fragmentShader:`uniform float uT,uA;uniform vec3 uC;varying vec2 vUv;void main(){float s=sin((vUv.x*18.0+vUv.y*6.0-uT*7.0))*0.5+0.5;float s2=sin((vUv.x*7.0-vUv.y*3.0-uT*4.0))*0.5+0.5;float e=smoothstep(0.0,0.2,vUv.y)*smoothstep(1.0,0.6,vUv.y);gl_FragColor=vec4(uC*1.5+s*0.4,(s*s2*0.8+0.1)*e*uA);}`}));a.position.set(i.x,7,i.z),r.R.scene.add(a);let o=0;await new Promise(s=>this.objs.push({t:0,life:2,kill:()=>this.rm(a),up:(c,l)=>{let u=a.material.uniforms;u.uT.value=c.t,u.uA.value=Math.min(1,c.t*3,(c.life-c.t)*3),a.rotation.y+=l*4,o-=l;for(let e of this.alive()){let t=i.x-e.x,n=i.z-e.z,r=Math.hypot(t,n)||1;e.boss||(e.x+=(t/r*3-n/r*4)*l,e.z+=(n/r*3+t/r*4)*l)}if(o<=0){o=.15;for(let e of this.alive())Math.hypot(e.x-i.x,e.z-i.z)<6&&this.deal(e,t*.06,{ougi:!0,elem:n})}for(let t=0;t<5;t++){let t=Math.random()*6.28,n=2+Math.random()*3;r.fx.p.emit({x:i.x+Math.cos(t)*n,y:Math.random()*10,z:i.z+Math.sin(t)*n,vx:-Math.sin(t)*9,vz:Math.cos(t)*9,vy:3,c:new V(e),s:.4,life:.5,drag:.5})}if(r.R.shake=Math.max(r.R.shake,.2),c.t>=c.life)return this.rm(a),s(),!1}})),r.fx.shock(i.x,i.z,8,e),r.fx.sparks(i.x,2,i.z,e,60,14);for(let e of this.alive())this.deal(e,t*.8,{ougi:!0,elem:n,kb:14,stun:.8})}async ougiFlash(e,t,n){let r=this.W,i=this.H,a=i.x,o=i.z,s=this.alive().slice(0,14),c=[];for(let t of s)if(await new Promise(e=>setTimeout(e,85)),t.state!==`dying`){r.ghost(i.a,e),i.x=t.x-i.fx*1.2,i.z=t.z-i.fz*1.2;for(let n of[-1,1]){let i=new U(new K(3,.14),new H({color:new V(e).multiplyScalar(2),transparent:!0,blending:2,depthWrite:!1}));i.position.set(t.x,1.2,t.z),i.rotation.set(0,0,n*.8),i.quaternion.premultiply(r.R.cam.quaternion),r.R.scene.add(i),c.push(i)}r.fx.sparks(t.x,1,t.z,0xffffff,10,6),X.play(`swing`)}i.x=a,i.z=o,await new Promise(e=>setTimeout(e,500)),X.play(`crit`);for(let t of c)r.fx.shock(t.position.x,t.position.z,1.6,e),this.rm(t);for(let i of s)if(i.state!==`dying`){for(let t=0;t<2;t++)r.fx.slash(i.x,1,i.z,Math.random()*6.28,1.5,3,e,1.6);this.deal(i,t*1.6,{ougi:!0,elem:n,stun:.8})}}async ougiHalo(e,t,n){let r=this.W,i=this.H,a=[];for(let t=0;t<24;t++){let t=this.orb(e,.9);r.R.scene.add(t),a.push(t)}await new Promise(e=>this.objs.push({t:0,life:1.1,kill:()=>a.forEach(e=>this.rm(e)),up:t=>{let n=Math.min(1,t.t/.7);if(a.forEach((e,r)=>{let a=r/24*6.28+t.t*2;e.position.set(i.x+Math.cos(a)*3.2*n,2.4+Math.sin(a)*2.2*n,i.z-.5)}),t.t>=t.life)return a.forEach(e=>this.rm(e)),e(),!1}})),a.forEach((r,i)=>this.shot(r.position.x,r.position.z,i/24*6.28,{spd:16,size:1,home:5,pierce:3,life:1.6,elem:n},t*.35,e)),await new Promise(e=>setTimeout(e,900));for(let e of this.alive())this.deal(e,t*.5,{ougi:!0,elem:n,stun:.6})}async ougiSigil(e,t,n,r,i){let a=this.W,o=this.disc(r,i,9,e,!0);await new Promise(t=>this.objs.push({t:0,life:1.6,kill:()=>this.rm(o),up:n=>{let s=o.material.uniforms;if(s.uA.value=Math.min(1,n.t*2),s.uT.value=n.t*3,o.rotation.z+=.02,Math.random()<.5){let t=Math.random()*6.28,n=Math.random()*8;a.fx.pillarHit(r+Math.cos(t)*n,i+Math.sin(t)*n*.7,1,e)}if(n.t>1.2&&o.scale.setScalar(Math.max(.05,1-(n.t-1.2)/.4)),n.t>=n.life)return this.rm(o),t(),!1}})),a.fx.shock(r,i,12,0xffffff),a.fx.shock(r,i,8,e),a.fx.sparks(r,1,i,e,80,16);for(let e of this.alive())this.deal(e,t*1.4,{ougi:!0,elem:n,stun:.8})}async ougiInk(e,t,n,r,i){let a=this.W,o=a.room,s=(o.x1-o.x0)*.42,c=(o.z1-o.z0)*.34,l=[];for(let e=0;e<=40;e++){let r=e/40;l.push(new B(t-s+r*s*2,0,n+Math.sin(r*Math.PI*2.2)*c*(1-r*.3)))}let u=new uu(l),d=e=>new wf({transparent:!0,depthWrite:!1,side:2,uniforms:{uP:{value:0},uG:{value:e},uA:{value:1}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform float uP,uG,uA;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){float t=vUv.x;if(t>uP)discard;float w=0.5*(0.25+0.75*sin(min(1.0,t*1.05+0.04)*3.14159));float d=abs(vUv.y-0.5);float dd=d+n(vec2(t*90.0,vUv.y*8.0))*0.07;float dry=n(vec2(t*160.0,vUv.y*14.0));float a=smoothstep(w,w-0.05,dd)*step(0.12+t*0.35*(1.0-uG),dry+0.3);float e=a*smoothstep(w-0.14,w-0.02,dd);float head=smoothstep(uP-0.03,uP,t);
      vec3 c=mix(vec3(0.03,0.03,0.07),vec3(0.5,0.7,1.0),max(e,uG*0.6)+head*0.6);gl_FragColor=vec4(c*(1.0+uG),a*uA*0.95);}`}),f=(e,t,n)=>{let r=[],i=[],a=[];for(let o=0;o<=200;o++){let s=o/200,c=e.getPoint(s),l=e.getTangent(s),u=-l.z,d=l.x,f=Math.hypot(u,d)||1,p=t*(.55+.45*Math.sin(s*Math.PI));if(r.push(c.x+u/f*p,n,c.z+d/f*p,c.x-u/f*p,n,c.z-d/f*p),i.push(s,0,s,1),o<200){let e=o*2;a.push(e,e+1,e+2,e+1,e+3,e+2)}}let o=new To;return o.setAttribute(`position`,new uo(r,3)),o.setAttribute(`uv`,new uo(i,2)),o.setIndex(a),o},p=d(0),m=new U(f(u,1.6,.04),p);m.renderOrder=2,a.R.scene.add(m),await new Promise(e=>this.objs.push({t:0,life:1,up:t=>{let n=t.t/t.life;p.uniforms.uP.value=n;let r=u.getPoint(Math.min(1,n));for(let e=0;e<4;e++)a.fx.p.emit({x:r.x+(Math.random()-.5),y:.2,z:r.z+(Math.random()-.5),vx:(Math.random()-.5)*3,vy:1+Math.random()*3,vz:(Math.random()-.5)*3,c:new V(Math.random()<.3?8035071:657940),s:.3,life:.6,g:6});if(Math.random()<.3&&this.inkDecal(`dot`,r.x+(Math.random()-.5)*3,r.z+(Math.random()-.5)*2,.4+Math.random()*.5,0,.1,3),t.t>=t.life)return e(),!1}})),X.play(`ougi`),a.R.shake=.5;let h=this.alive(),g=[u.getPoint(0).clone().setY(.4)];h.slice(0,8).forEach((e,t)=>g.push(new B(e.x,1+t%2*1.2,e.z))),g.push(new B(t+s*.6,4,n-c),new B(t,9,n-c*1.5),new B(t-s*.4,15,n-c*2));let _=new uu(g),v=new hf(_,220,.75,12,!1);{let e=v.attributes.position;for(let t=0;t<=220;t++){let n=t/220,r=_.getPointAt(n),i=(.35+.65*Math.sin(Math.min(1,n*1.15+.05)*Math.PI))*(1+.18*Math.sin(n*60));for(let n=0;n<=12;n++){let a=t*13+n;e.setXYZ(a,r.x+(e.getX(a)-r.x)*i,r.y+(e.getY(a)-r.y)*i,r.z+(e.getZ(a)-r.z)*i)}}v.computeVertexNormals()}let y=new wf({transparent:!0,depthWrite:!1,uniforms:{uP:{value:0},uA:{value:1}},vertexShader:`varying vec2 vUv;varying vec3 vN,vV;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float uP,uA;varying vec2 vUv;varying vec3 vN,vV;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){float t=vUv.x;if(t>uP)discard;float fr=pow(1.0-abs(dot(vN,vV)),2.2);float streak=h(vec2(floor(vUv.y*24.0),floor(t*6.0)));float tail=smoothstep(uP-0.55,uP-0.2,t);float a=(0.75+fr*0.25)*tail;if(streak<0.25&&fr>0.4)a*=0.3;float head=smoothstep(uP-0.04,uP,t);vec3 c=mix(vec3(0.02,0.02,0.05),vec3(0.35,0.6,1.0),fr*0.9)+vec3(0.6,0.8,1.0)*head*0.8;gl_FragColor=vec4(c,a*uA);}`}),b=new U(v,y);a.R.scene.add(b);let x=new Set;await new Promise(e=>this.objs.push({t:0,life:1.3,up:t=>{let n=t.t/t.life;y.uniforms.uP.value=n,p.uniforms.uA.value=1-n*.5;let o=_.getPoint(Math.min(1,n));for(let e=0;e<6;e++)a.fx.p.emit({x:o.x+(Math.random()-.5)*.8,y:o.y+(Math.random()-.5)*.8,z:o.z+(Math.random()-.5)*.8,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,vz:(Math.random()-.5)*4,c:new V(Math.random()<.4?9089279:526351),s:.45,s1:.05,life:.7,drag:1.5});for(let e of this.alive())!x.has(e)&&Math.hypot(e.x-o.x,e.z-o.z)<1.8+e.d.r&&(x.add(e),this.deal(e,r*.7,{ougi:!0,elem:i}),a.fx.sparks(e.x,1,e.z,0x9ab8ff,16,8),this.inkDecal(`dot`,e.x,e.z,1.2,0,.1,3),X.play(`crit`));if(a.R.shake=Math.max(a.R.shake,.25),t.t>=t.life)return e(),!1}}));for(let e=0;e<26;e++){let a=this.alive()[e%Math.max(1,this.alive().length)],o=a?a.x+(Math.random()-.5)*2:t+(Math.random()-.5)*s*2,l=a?a.z+(Math.random()-.5)*2:n+(Math.random()-.5)*c*2;this.objs.push({t:-e*.04,life:.01,up:e=>{if(!(e.t<0))return this.strike(o,l,1,5929727,()=>{this.inkDecal(`dot`,o,l,.7,0,.1,2.5);for(let e of this.alive())Math.hypot(e.x-o,e.z-l)<1.1+e.d.r&&this.deal(e,r*.12,{ougi:!0,elem:i})}),!1}})}await new Promise(e=>setTimeout(e,1300));for(let e of this.alive())this.deal(e,r*.6,{ougi:!0,elem:i,stun:1});this.objs.push({t:0,life:.8,kill:()=>{this.rm(b),this.rm(m)},up:e=>{if(y.uniforms.uA.value=1-e.t/e.life,p.uniforms.uA.value=.5*(1-e.t/e.life),e.t>=e.life)return this.rm(b),this.rm(m),!1}})}update(e){let t=this.W,n=this.H;for(let t=0;t<4;t++)this.cds[t]=Math.max(0,this.cds[t]-e);this.ougiT-=e,this.allyT-=e,this.allyT<=0&&(this.allyMul=1);for(let t=this.buffs.length-1;t>=0;t--)this.buffs[t].t-=e,this.buffs[t].t<=0&&this.buffs.splice(t,1);for(let t=this.objs.length-1;t>=0;t--){let n=this.objs[t];n.t+=e,n.up(n,e)===!1&&this.objs.splice(t,1)}for(let n of t.enemies){let r=n;if(r.curseT>0&&(r.curseT-=e),!r.dot||n.state===`dying`)continue;r.dotTick=(r.dotTick||0)-e;let i=!1;for(let t in r.dot)r.dot[t]-=e,r.dot[t]<=0?delete r.dot[t]:i=!0;if(i&&r.dotTick<=0){r.dotTick=.5;let e=0;for(let t in r.dot)e+=t===`poison`?.22:t===`bleed`?.28:t===`burn`?.3:.15;let i=Math.max(1,Math.round(this.base()*e));n.hp-=i,t.fx.dmg(n.x,n.h+1.4,n.z,i,`dot`);for(let e in r.dot)t.fx.p.emit({x:n.x+(Math.random()-.5)*.6,y:n.h+.6,z:n.z,vy:1.6,c:new V(v8[e]||0xffffff),s:.35,life:.6});n.hp<=0&&n.die()}}for(let r=this.sps.length-1;r>=0;r--){let i=this.sps[r];if(i.t+=e,i.home){let t=null,n=9;for(let e of this.alive()){if(i.hit.has(e)&&!i.tick)continue;let r=Math.hypot(e.x-i.x,e.z-i.z);r<n&&(n=r,t=e)}if(t){let n=Math.hypot(i.vx,i.vz),r=Math.atan2(i.vz,i.vx),a=Math.atan2(t.z-i.z,t.x-i.x)-r;for(;a>Math.PI;)a-=6.283;for(;a<-Math.PI;)a+=6.283;let o=r+Math.max(-1,Math.min(1,a))*i.home*e;i.vx=Math.cos(o)*n,i.vz=Math.sin(o)*n}}if(i.ret&&i.t>i.life*.5){let t=n.x-i.x,r=n.z-i.z,a=Math.hypot(t,r)||1,o=Math.hypot(i.vx,i.vz);i.vx+=(t/a*o-i.vx)*Math.min(1,e*6),i.vz+=(r/a*o-i.vz)*Math.min(1,e*6),a<.8&&(i.t=99)}i.x+=i.vx*e,i.z+=i.vz*e,i.m.position.set(i.x,1,i.z),i.ret&&(i.m.material.rotation+=e*20),Math.random()<.9&&t.fx.p.emit({x:i.x,y:1,z:i.z,c:new V(i.col),s:.35*i.size,life:.25});let a=t.room,o=i.t>i.life+(i.ret?i.life:0);(i.x<a.x0||i.x>a.x1||i.z<a.z0||i.z>a.z1)&&(i.bounce>0?(i.bounce--,i.x<a.x0||i.x>a.x1?i.vx*=-1:i.vz*=-1,i.x=Math.max(a.x0,Math.min(a.x1,i.x)),i.z=Math.max(a.z0,Math.min(a.z1,i.z))):i.ret||(o=!0));for(let e of this.alive()){let n=i.hit.get(e);if(!(n!==void 0&&(!i.tick||i.t-n<.3))&&Math.hypot(e.x-i.x,e.z-i.z)<e.d.r+.35*i.size+.2){if(i.hit.set(e,i.t),this.deal(e,i.dmg,{small:!0,elem:i.elem,stun:i.stun},i.x-i.vx,i.z-i.vz),i.expl){t.fx.shock(i.x,i.z,i.expl,i.col),t.fx.sparks(i.x,1,i.z,i.col,20,8);for(let t of this.alive())t!==e&&Math.hypot(t.x-i.x,t.z-i.z)<i.expl+t.d.r&&this.deal(t,i.dmg*.7,{small:!0,elem:i.elem},i.x,i.z);o=!0;break}if(!i.pierce&&!i.ret&&!i.tick){o=!0;break}}}o&&(t.fx.sparks(i.x,1,i.z,i.col,5,3),this.rm(i.m),this.sps.splice(r,1))}}};function S8(e){let t=_8(),n=m2.stats(e);return t.atk*=n.atk,t.aspd*=n.aspd,t.crit+=n.crit,t.critd+=n.critd,t.hp+=n.hp,t.def=Math.min(.7,t.def+n.def),t.spd*=n.spd,t.dodge*=n.dodge,t.cdr=n.cdr,t.reach=n.reach,t.ddist=n.ddist,t.iframe*=n.iframe,t.atkMove=n.atkMove,n.dodge2&&(t.dodge2=1),t.chgspd*=n.chgspd,t.gauge=n.gauge,t}new B;function C8(){let e=e4.sheets.hero.layout,t={},n={idle:300,walk:82};for(let r in e){let i=r.split(`|`).pop().split(`_`)[0];t[r]=e[r].map(e=>[e,n[i]||90])}return t}var w8=class{W;a;x=0;z=3;vx=0;vz=0;fx=1;fz=0;hp=100;maxHp=100;st;w;state=`free`;t=0;step=0;queued=!1;chargeT=0;charging=!1;cur=null;hitDone=!1;dodgeCd=0;dodgeN=0;inv=0;afterBuf=0;guts=0;dir=`f`;walkT=0;lock=!1;sts={};stTick=0;petShield=0;buffAtk=0;buffT=0;guardT=0;mv=null;poseT=0;constructor(e){this.W=e,this.a=new i4(e4.sheets.hero,e.R.scene,.82,C8()),this.w=_b[0],this.st=S8(`sword`),Y.d.weapon!==`sword`&&this.setWeapon(Y.d.weapon),this.maxHp=this.hp=this.st.hp,this.guts=this.st.guts,this.a.play(this.w.id+`|idle_f`),this.applySkin()}async reloadOutfit(){let e=this.w.id;delete e4.sheets.hero,await e4.atlas(`hero3`+e4.suf(),`hero`);let t=this.W.R.scene;this.a.dispose(),this.a=new i4(e4.sheets.hero,t,.82,C8()),await this.ensureWeapon(e),this.a.anims=C8(),this.a.play(e+`|idle_`+this.dir),this.applySkin()}applySkin(){let e=w2.skin().hue;this.a.mat.uniforms.uHue.value.set(e[0],e[1],e[2],e[3])}get col(){return w2.wcol(this.w.id,this.w.col)}async ensureWeapon(e){if(e4.sheets.hero.layout[e+`|idle_f`])return!0;try{return await e4.atlas(`hero3_`+e+e4.suf(),`hero`),this.a.anims=C8(),!0}catch{return!1}}async setWeapon(e){await this.ensureWeapon(e)||(e=`sword`),this.w=_b.find(t=>t.id===e)||_b[0],Y.d.weapon=this.w.id,this.refresh(),this.W.skills?.reset(),Y.write(),this.a.play(this.w.id+`|idle_`+this.dir)}refresh(){let e=this.hp/this.maxHp;this.st=S8(this.w.id),this.maxHp=this.st.hp,this.hp=Math.max(1,Math.round(this.maxHp*e))}update(e){let t=this.W;this.t+=e,this.dodgeCd-=e,this.inv-=e,this.afterBuf-=e;for(let t in this.sts)this.sts[t]-=e,this.sts[t]<=0&&delete this.sts[t];if(this.buffT-=e,this.stTick-=e,this.stTick<=0){this.stTick=.5;let e=(this.sts.burn?.02:0)+(this.sts.poison?.015:0)+(this.sts.bleed?.018:0);if(e>0&&this.state!==`dead`){let t=Math.max(1,Math.round(this.maxHp*e));this.hp=Math.max(+(this.guts>0),this.hp-t),this.W.fx.dmg(this.x,2,this.z,t,`hero`),this.hp<=0&&(this.state=`dead`,this.W.onHeroDead())}}let n=this.sts.root||this.sts.shock||this.sts.freeze,r=this.lock||n?{x:0,y:0}:b3.move(),i=this.sts.slow?.55:1,a={x:r.x*i,y:r.y*i},o=Math.hypot(a.x,a.y)>.12;if(this.guardT-=e,this.poseT-=e,this.enchant){if(this.enchant.t-=e,this.enchant.t<=0)this.enchant=null;else if(Math.random()<.7){let e=this.enchant,t=this.x+this.fx*.5+(Math.random()-.5)*.5,n=this.z+this.fz*.5;this.W.fx.p.emit({x:t,y:.8+Math.random()*1,z:n,vy:e.elem===`burn`?2.5:.6,vx:(Math.random()-.5)*.8,c:new V(e.col),s:e.elem===`burn`?.45:.3,s1:.05,life:.45,drag:1})}}if(this.mv){let n=this.mv;n.t+=e;let r=Math.min(1,n.t/n.T),i=1-(1-r)*(1-r),a=n.x0+(n.x1-n.x0)*i,o=n.z0+(n.z1-n.z0)*i;[this.x,this.z]=t.collide(this.x,this.z,a,o,.38),this.a.update(e),this.a.place(this.x,n.jump?Math.sin(r*Math.PI)*2.6:.05,this.z,this.dir===`s`&&this.fx<0),r>=1&&(this.mv=null);return}if(!this.lock&&this.state!==`dead`&&this.state!==`hurt`){for(let e=0;e<4;e++)b3.hit(b3.K[`sk`+(e+1)],`sk`+(e+1))&&t.skills.tryCast(e);b3.hit(b3.K.ougi,`ougi`)&&t.skills.ougi()}if(this.state===`free`){let e=6.6*this.st.spd*(this.sts.haste?1.22:1)*t.skills.buf(`spd`);if(this.vx=a.x*e,this.vz=a.y*e,o){this.fx=a.x,this.fz=a.y;let e=Math.hypot(this.fx,this.fz);this.fx/=e,this.fz/=e}!this.lock&&b3.hit(b3.K.dodge,`dodge`)&&(this.dodgeCd<=0||this.st.dodge2&&this.dodgeN<2)?this.startDodge(a):!this.lock&&b3.attackHit()&&(this.charging=!0,this.chargeT=0,this.startStep(0))}else if(this.state===`atk`){let n=this.cur,r=this.w.spd*this.st.aspd*1.18*t.skills.buf(`aspd`),i=n.dur/r;if(b3.attackHit()&&(this.queued=!0),this.charging&&!this.sts.silence&&(b3.down(b3.K.attack,`attack`)||b3.mouseDown))this.chargeT+=e*this.st.chgspd,this.chargeT>.2&&Math.random()<.6&&t.fx.p.emit({x:this.x+(Math.random()-.5)*1.2,y:.2+Math.random()*1.4,z:this.z+(Math.random()-.5)*.8,vy:1.4,c:new V(this.w.col),s:.25,life:.5});else if(this.charging&&(this.charging=!1,this.chargeT>.38&&this.step===0)){this.startStep(-1);return}let a=(n.lunge||0)*this.st.lunge;if(this.t/i<.5?(this.vx=this.fx*a*3.2/i,this.vz=this.fz*a*3.2/i):(this.vx*=.8,this.vz*=.8),this.st.atkMove>0){let e=b3.move();this.vx+=e.x*6.6*this.st.atkMove,this.vz+=e.y*6.6*this.st.atkMove}if(!this.hitDone&&this.t>=n.hit/r&&(this.hitDone=!0,t.heroStrike(this,n,this.step<0)),this.t>=i){if(this.queued&&this.step>=0&&this.step<2){let e=b3.move();if(Math.hypot(e.x,e.y)>.2){this.fx=e.x,this.fz=e.y;let t=Math.hypot(this.fx,this.fz);this.fx/=t,this.fz/=t}this.startStep(this.step+1)}else this.charging&&this.step>=0&&this.chargeT<.38&&(b3.down(b3.K.attack,`attack`)||b3.mouseDown)?this.t=i:(this.state=`free`,this.charging=!1)}}else if(this.state===`dodge`){let n=.26,r=(1-this.t/n)*this.st.ddist;this.vx=this.fx*17*r+this.fx*2.5,this.vz=this.fz*17*r+this.fz*2.5,Math.random()<.9&&t.ghost(this.a,9099519),this.t<e*1.5&&t.stat(`dodge`,1),this.t>=n&&(this.state=`free`,this.afterBuf=.6,t.skills.trigger(`dodge`))}else this.state===`hurt`?(this.vx*=.85,this.vz*=.85,this.t>.28&&(this.state=`free`)):this.state===`dead`&&(this.vx=this.vz=0);let s=this.x+this.vx*e,c=this.z+this.vz*e;[this.x,this.z]=t.collide(this.x,this.z,s,c,.38),this.state===`free`&&this.poseT<=0&&(o?(this.dir=Math.abs(a.y)>Math.abs(a.x)*1.15?a.y<0?`b`:`f`:`s`,this.a.play(this.w.id+`|walk_`+this.dir)):this.a.play(this.w.id+`|idle_`+this.dir)),this.a.update(e);let l=this.dir===`s`&&this.fx<0;this.a.place(this.x,this.state===`dodge`?.05:0,this.z,l),this.a.mat.uniforms.uFlash.value=this.inv>0&&this.state===`hurt`?.5:this.chargeT>.38&&this.charging?.25+.15*Math.sin(this.t*30):0,this.a.mat.uniforms.uFlashCol.value.set(this.charging?this.w.col:0xffffff),this.a.mat.uniforms.uOpacity.value=this.inv>0&&this.state!==`dodge`&&Math.sin(this.t*40)>0?.55:1}startStep(e){let t=e<0?this.w.charge:this.w.steps[e];this.cur=t,this.step=e,this.state=`atk`,this.t=0,this.hitDone=!1,this.queued=!1,this.dir=this.faceDir();let n=this.w.id+`|`+t.anim+`_`+this.dir;this.a.play(n,!1,!0);let r=(e4.sheets.hero.layout[n]||[0,0,0,0]).length;this.a.speed=r*90/(t.dur*1e3/(this.w.spd*this.st.aspd*1.18)),X.play(e<0?`charge`:`swing`)}skillPose(e=`nova`,t=.45){if(this.state!==`free`&&this.state!==`atk`)return;this.state=`free`,this.dir=this.faceDir();let n=e===`spin`||e===`orbit`||e===`vortex`?2:e===`dash`||e===`leap`||e===`beam`||e===`line`?3:e===`multi`||e===`proj`||e===`blinkStab`?0:3;this.playStep(n,t),this.W.fx.p.emit({x:this.x,y:1.2,z:this.z,c:new V(this.col),s:1.4,life:.25})}playStep(e,t){let n=e===3?this.w.charge:this.w.steps[e],r=this.w.id+`|`+n.anim+`_`+this.dir,i=e4.sheets.hero.layout[r];i&&(this.a.play(r,!1,!0),this.a.speed=i.length*90/(t*1e3),this.poseT=t)}enchant=null;dashTo(e,t,n){this.mv={x0:this.x,z0:this.z,x1:e,z1:t,t:0,T:n,jump:!1},this.state=`free`}leapTo(e,t,n){this.mv={x0:this.x,z0:this.z,x1:e,z1:t,t:0,T:n,jump:!0},this.inv=Math.max(this.inv,n+.1),this.state=`free`}faceDir(){return Math.abs(this.fz)>Math.abs(this.fx)*1.1?this.fz<0?`b`:`f`:`s`}startDodge(e){if(Math.hypot(e.x,e.y)>.15){this.fx=e.x,this.fz=e.y;let t=Math.hypot(this.fx,this.fz);this.fx/=t,this.fz/=t}this.state=`dodge`,this.t=0,this.inv=.32*this.st.iframe,this.dodgeN=this.dodgeCd>0?this.dodgeN+1:1,this.dodgeCd=.55*this.st.dodge,this.dir=this.faceDir(),this.a.play(`dodge_`+this.dir,!1,!0),this.a.speed=1.3,this.charging=!1,X.play(`dodge`)}hurt(e,t,n,r,i=!1){if(this.inv>0&&!i||this.state===`dead`||this.W.test?.god)return!1;if(r&&m8[r]){let e={burn:3,poison:4,bleed:3,slow:2.5,root:.8,shock:.6,curse:5,silence:4,freeze:.9};this.sts[r]||this.W.fx.dmgText(this.x,2.6,this.z,m8[r]),this.sts[r]=Math.max(this.sts[r]||0,e[r]||2)}if(this.guardT>0&&!i)return this.W.fx.sparks(this.x,1.2,this.z,0xfff2a8,14,6),X.play(`crit`),!1;if(e*=Math.max(.2,1-this.W.skills.buf(`df`)),this.sts.curse&&(e*=1.3),this.petShield>0){let t=Math.min(this.petShield,e);if(this.petShield-=t,(e-=t)<=0)return this.W.fx.sparks(this.x,1,this.z,9099519,6,4),!1}if(i){let t=Math.max(1,Math.round(e*(1-this.st.def)));return this.hp=Math.max(+(this.guts>0),this.hp-t),this.W.fx.dmg(this.x,2,this.z,t,`hero`),this.hp<=0&&(this.state=`dead`,this.W.onHeroDead()),!1}if(Math.random()<this.st.dodgeLuck)return this.W.fx.dmg(this.x,1.8,this.z,0,`hero`),!1;let a=Math.max(1,Math.round(e*(1-this.st.def)));if(this.hp-=a,this.W.fx.dmg(this.x,2,this.z,a,`hero`),this.W.R.shake=Y.d.settings.shake?.3:0,this.W.fx.sparks(this.x,1,this.z,0xff5070,10,5),X.play(`hurt`),Y.d.settings.vibrate&&navigator.vibrate)try{navigator.vibrate(30)}catch{}if(this.hp<=0&&this.guts>0&&(this.guts--,this.hp=1,this.W.fx.pillar(this.x,this.z,0xffd25a),this.W.ui.toast(`不屈 ― 踏みとどまった`)),this.hp<=0)return this.hp=0,this.state=`dead`,this.t=0,this.a.play(`hurt_`+this.dir),this.W.onHeroDead(),!0;this.W.skills.trigger(`hurt`);let o=Math.atan2(this.z-n,this.x-t);return this.vx=Math.cos(o)*6,this.vz=Math.sin(o)*6,this.state=`hurt`,this.t=0,this.inv=.7,this.a.play(`hurt_`+this.dir),this.charging=!1,!0}},T8=class{R;fx;room;hero;enemies=[];projs=[];teles=[];time=0;floor=1;ui;memory={dodges:0,hits:0,dodgeRate:0,ranged:!1,far:0,near:0};hpMul=1;atkMul=1;endless=0;formMode=!1;hazards=[];summonDef=()=>null;skills;freezeT=0;hazardFriendly;onKillCb=()=>{};onHeroDeadCb=()=>{};constructor(e,t,n){this.R=e,this.fx=t,this.ui=n,this.skills=new x8(this)}stat(e,t){let n=Y.d.cnt||={};n[e]=(n[e]||0)+t}makeGhostHero(e,t=1){let n=new i4(e4.sheets.hero,this.R.scene,.82*t,C8());n.mat.uniforms.uFlash.value=.45,n.mat.uniforms.uFlashCol.value.set(e),n.mat.uniforms.uOpacity.value=.7;let r=this.hero.w,i=0;return{set:(e,t,a,o)=>{i>0?i-=1/60:n.play(r.id+`|`+(o?`walk_s`:`idle_s`)),n.update(1/60),n.place(e,0,t,a)},swing:()=>{i=.3,n.play(r.id+`|`+r.steps[0].anim+`_s`,!1,!0),n.speed=2},dispose:()=>n.dispose()}}dmgScale(){return 1+(this.floor-1)*.09}collide(e,t,n,r,i){let a=this.room;n=Math.max(a.x0+i,Math.min(a.x1-i,n)),r=Math.max(a.z0+i,Math.min(a.z1-i+(a.door?.open,0),r));for(let o of a.cols)if(n>o.x0-i&&n<o.x1+i&&r>o.z0-i&&r<o.z1+i){let a=!(e>o.x0-i&&e<o.x1+i&&r>o.z0-i&&r<o.z1+i),s=!(n>o.x0-i&&n<o.x1+i&&t>o.z0-i&&t<o.z1+i);if(a)r=t;else if(s)n=e;else{let e=n-(o.x0-i),t=o.x1+i-n,a=r-(o.z0-i),s=o.z1+i-r,c=Math.min(e,t,a,s);c===e?n=o.x0-i-.001:c===t?n=o.x1+i+.001:r=c===a?o.z0-i-.001:o.z1+i+.001}}let o=a.circle;if(o){let e=n-o.cx,t=r-o.cz,a=Math.hypot(e,t),s=o.r-i-.3;a>s&&(n=o.cx+e/a*s,r=o.cz+t/a*s)}return[n,r]}ghost(e,t){let n=e.sheet.rects?e.mesh.geometry.clone():e.mesh.geometry,r=e.mat.clone();r.uniforms.uFlash.value=.65,r.uniforms.uFlashCol.value.set(t),r.depthWrite=!1;let i=new U(n,r);i.position.copy(e.mesh.position),i.rotation.copy(e.mesh.rotation),i.renderOrder=2,this.R.scene.add(i),this.fx.add({t:0,T:.22,objs:[],up:e=>{r.uniforms.uOpacity.value=.55*(1-e.t/e.T),e.t+.02>=e.T&&(i.parent?.remove(i),r.dispose())}})}shoot(e,t,n,r,i,a,o,s,c=1,l=!1,u){let d=new U(new pf(.16*c,12,10),new H({color:s?new V(o).multiplyScalar(1.6):new V(1,1,1)}));if(d.position.set(e,1,t),this.R.scene.add(d),!s){let e=new U(new pf(.3*c,14,10),new H({color:new V(o).multiplyScalar(1.3),transparent:!0,opacity:.55,blending:2,depthWrite:!1}));d.add(e);let t=new U(new mf(.36*c,.05*c,6,20),new H({color:o,transparent:!0,opacity:.8,blending:2,depthWrite:!1}));d.add(t),d.spin=t}this.projs.push({m:d,x:e,z:t,vx:n*i,vz:r*i,dmg:a,col:o,hero:s,t:0,pierce:l,size:c,hitSet:new Set,st:u})}styleProj(e,t){let n=null;if(t===`bow`){let e=new _i,t=new U(new G(.03,.03,1.1,5),new H({color:0xc8a070}));t.rotation.z=Math.PI/2;let r=new U(new Tl(.08,.22,6),new H({color:0xffffff}));r.rotation.z=-Math.PI/2,r.position.x=.6;let i=new U(new K(.25,.14),new H({color:0x9affc8,side:2}));i.position.x=-.5,e.add(t,r,i),n=e}else if(t===`boomerang`){let t=new _i;for(let e of[-1,1]){let n=new U(new W(.7,.06,.16),new H({color:e>0?0xc88a4a:0xb03040}));n.position.x=.3*e,n.rotation.y=e*.5,t.add(n)}n=t,e.style=`ret`,e.pierce=!0}else t===`tome`?(n=new U(new K(.45,.55),new H({color:0xfff6dc,side:2})),e.style=`spin`):t===`harp`&&(e.style=`note`);n&&(e.m.visible=!1,n.position.copy(e.m.position),this.R.scene.add(n),e.vis=n,e.style||=`aim`)}hazard(e,t,n,r,i,a,o){let s={fire:0xff6a2a,burn:0xff6a2a,poison:9109338,curse:0xb06aff,silence:0x9ab0c8,root:7000186,slow:6994175,ice:0x9ae8ff,freeze:0x9ae8ff,shock:0xfff070}[i]||0xff8a5a,c=new U(new wl(n,28),new H({color:s,transparent:!0,opacity:0,blending:2,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(e,.04,t),c.renderOrder=3,this.R.scene.add(c),this.hazards.push({x:e,z:t,r:n,life:r,t:0,type:i,dmg:a,st:o,m:c,tick:0})}lob(e,t,n,r,i,a,o){let s=new U(new pf(.22,10,8),new H({color:new V(a).multiplyScalar(1.5)}));this.R.scene.add(s);let c=new V(a);this.fx.add({t:0,T:i,objs:[],up:a=>{let l=Math.min(1,a.t/i);s.position.set(e+(n-e)*l,1+Math.sin(l*Math.PI)*3,t+(r-t)*l),this.fx.p.emit({x:s.position.x,y:s.position.y,z:s.position.z,c,s:.3,life:.3}),a.t+.02>=i&&(s.parent?.remove(s),s.geometry.dispose(),o())}})}heroStrike(e,t,n){let r=e.st,i=Math.atan2(e.fz,e.fx),a=e.col,o=(this.test?.atk||1)*12*t.dmg*r.atk*(n?r.chg:r.norm)*(e.step===2?r.fin:1)*(e.afterBuf>0?1+r.after:1)*(e.buffT>0?1+e.buffAtk:1),s=t.shape,c=[];this.weaponFx(e,s,n);let l=(t,n=1)=>{let i=Math.random()<r.crit,s=Math.round(o*n*(i?r.critd:1)*(.9+Math.random()*.2)),l=t.x-e.x,u=t.z-e.z,d=Math.hypot(l,u)||1;t.hit(s,i,l/d,u/d),this.stat(`dmg`,s),this.fx.sparks(t.x,t.h+.8,t.z,i?0xffd35a:a,i?16:9,i?8:6),this.fx.hitstop=Math.max(this.fx.hitstop,i?.07:.035),X.play(i?`crit`:`hit`),c.push(t),e.enchant&&this.skills.status(t,e.enchant.elem,1),this.skills.trigger(`hit`,{e:t,x:t.x,z:t.z})},u=this.enemies.filter(e=>e.state!==`dying`&&e.state!==`spawn`);if((e.step===2||n)&&setTimeout(()=>this.skills.trigger(`final`),30),s.kind===`arc`){let t=s.r*(n?r.area:1)*r.reach;this.styledSlash(e,i,s.a,t,a,n);for(let n of u){let r=n.x-e.x,a=n.z-e.z;if(Math.hypot(r,a)>t+n.d.r)continue;let o=Math.abs(Math.atan2(a,r)-i);o>Math.PI&&(o=2*Math.PI-o),o<s.a/2+.25&&l(n)}}else if(s.kind===`line`){let t=s.len*r.reach;e.w.id===`fist`?this.fistHit(e,t,a):e.w.id===`brush`?this.fx.ink(e.x,.9,e.z,i,.35,t):this.fx.slash(e.x,.9,e.z,i,.5,t,a,1.2);for(let n=0;n<12;n++)this.fx.p.emit({x:e.x+e.fx*t*n/12,y:.9,z:e.z+e.fz*t*n/12,vx:e.fx*2,vz:e.fz*2,c:new V(a),s:.45,life:.25});for(let n of u){let r=n.x-e.x,i=n.z-e.z,a=r*e.fx+i*e.fz,o=Math.abs(-r*e.fz+i*e.fx);a>-.3&&a<t+n.d.r&&o<s.w/2+n.d.r&&l(n)}}else if(s.kind===`ring`){let t=s.r*r.area;this.styledSlash(e,i,Math.PI*2,t,a,n),this.fx.shock(e.x,e.z,t,a);for(let n of u)Math.hypot(n.x-e.x,n.z-e.z)<t+n.d.r&&l(n)}else if(s.kind===`aoe`){let n=s.r*r.area,i=e.x+e.fx*s.ahead,o=e.z+e.fz*s.ahead;this.fx.shock(i,o,n,a),this.fx.sparks(i,.4,o,a,24,7);for(let e=0;e<20;e++)this.fx.p.emit({x:i+(Math.random()-.5)*n,y:.2,z:o+(Math.random()-.5)*n,vy:3+Math.random()*4,c:new V(a),s:.4,life:.6});t.shock&&(this.R.shake=Math.max(this.R.shake,.35));for(let e of u)Math.hypot(e.x-i,e.z-o)<n+e.d.r&&l(e)}else if(s.kind===`proj`){let t=s.n||1;for(let n=0;n<t;n++){let r=i+(n-(t-1)/2)*(s.spread||0);this.shoot(e.x+Math.cos(r)*.6,e.z+Math.sin(r)*.6,Math.cos(r),Math.sin(r),s.spd,o,a,!0,s.size||1,!!s.pierce),this.styleProj(this.projs[this.projs.length-1],e.w.id)}}if(t.multi&&c.length)for(let e=1;e<t.multi;e++)setTimeout(()=>{for(let e of c)e.state!==`dying`&&l(e,.5)},e*90);t.shock&&s.kind!==`aoe`&&(this.fx.shock(e.x+e.fx*1.5,e.z+e.fz*1.5,2.2,a),this.R.shake=Math.max(this.R.shake,.25)),this.memory.ranged=[`bow`,`gadget`,`staff`].includes(e.w.id)}weaponFx(e,t,n){let r=e.w.id,i=e.x+e.fx*1.4,a=e.z+e.fz*1.4,o=(t,n,r={})=>{let o=new V(t);for(let t=0;t<n;t++)this.fx.p.emit(Object.assign({x:i+(Math.random()-.5)*2,y:.4+Math.random()*1.2,z:a+(Math.random()-.5)*1.4,vx:e.fx*3+(Math.random()-.5)*2,vy:Math.random()*2,vz:e.fz*3+(Math.random()-.5)*2,c:o,s:.2+Math.random()*.2,life:.6},r))};r===`brush`?(o(1315868,n?40:18,{s:.3,life:.9}),o(4877055,6),this.hazardInk(i,a,n?1.8:1)):r===`fan`?o(0xd8fff0,24,{vx:e.fx*9,vz:e.fz*9,s:.12,life:.4}):r===`katana`||r===`hero`?o(r===`hero`?0xfff0a0:0xe8f4ff,12,{s:.15,life:.35}):r===`hammer`||r===`axe`||r===`shield`||r===`gunlance`?(t.kind===`aoe`||n)&&o(9075306,18,{vy:5,s:.25}):r===`bell`||r===`harp`?o(r===`bell`?0xfff0a0:0xffc8f0,10,{vy:1.5,s:.3,life:1}):r===`staff`||r===`tome`?(n&&this.fx.shock(i,a,2.4,e.w.col),o(e.w.col,10,{vy:2})):r===`scythe`||r===`kusari`?o(0xb08aff,10,{s:.18}):r===`fist`&&o(0xffa080,8,{s:.25,life:.3})}styledSlash(e,t,n,r,i,a){let o=e.w.id,s=this.fx,c=e=>new V(e);if(e.enchant){let i=e.enchant;s.slash(e.x,.95,e.z,t,n,r*1.08,i.col,1.4);for(let a=0;a<18;a++){let a=t+(Math.random()-.5)*n,o=r*(.5+Math.random()*.55);s.p.emit({x:e.x+Math.cos(a)*o,y:.7+Math.random()*.6,z:e.z+Math.sin(a)*o,vy:i.elem===`burn`?3:1,c:c(i.col),s:.45,s1:.05,life:.6,drag:1.4})}}if(o===`brush`){s.ink(e.x,.9,e.z,t,n,r);for(let i=0;i<5;i++){let a=t+(i/4-.5)*n*.8;this.hazardInk(e.x+Math.cos(a)*r*.7,e.z+Math.sin(a)*r*.7,.35+Math.random()*.35)}for(let i=0;i<14;i++){let i=t+(Math.random()-.5)*n,a=r*(.6+Math.random()*.4);s.p.emit({x:e.x+Math.cos(i)*a,y:.9,z:e.z+Math.sin(i)*a,vx:-Math.sin(i)*3,vy:1+Math.random()*2,vz:Math.cos(i)*3,c:c(Math.random()<.2?5929727:789528),s:.25,life:.6,g:6})}}else if(o===`whip`){s.slash(e.x,.9,e.z,t,n,r,i,.8);let a=e.x+Math.cos(t)*r,o=e.z+Math.sin(t)*r;s.sparks(a,1,o,0xfff2c0,12,7),s.shock(a,o,.9,0xfff2c0)}else if(o===`scythe`){s.slash(e.x,.9,e.z,t,n,r,0xb08aff,1.2),s.slash(e.x,.95,e.z,t,n*.9,r*.8,3807850,.9);for(let i=0;i<10;i++){let i=t+(Math.random()-.5)*n;s.p.emit({x:e.x+Math.cos(i)*r,y:.7+Math.random(),z:e.z+Math.sin(i)*r,vy:1.4,c:c(0xc8a8ff),s:.3,life:.8,drag:1})}}else if(o===`fan`){for(let i=0;i<3;i++)s.slash(e.x,.8+i*.25,e.z,t+(i-1)*.25,n*.8,r*(.8+i*.12),i===1?0xffc8e8:0xd8fff0,.7);for(let i=0;i<10;i++){let i=t+(Math.random()-.5)*n;s.p.emit({x:e.x+Math.cos(i)*r*.8,y:1+Math.random(),z:e.z+Math.sin(i)*r*.8,vx:Math.cos(i)*5,vz:Math.sin(i)*5,vy:.5,c:c(Math.random()<.5?16759e3:0xffffff),s:.2,life:.9,drag:1.2,g:1})}}else if(o===`axe`||o===`hammer`){if(s.slash(e.x,.9,e.z,t,n,r,i,1.3),n<6){let n=e.x+Math.cos(t)*r*.8,i=e.z+Math.sin(t)*r*.8;s.shock(n,i,1.4,0xc8a070);for(let e=0;e<16;e++)s.p.emit({x:n+(Math.random()-.5),y:.2,z:i+(Math.random()-.5),vx:(Math.random()-.5)*4,vy:3+Math.random()*3,vz:(Math.random()-.5)*4,c:c(9073752),s:.35,life:.7,g:10});this.R.shake=Math.max(this.R.shake,.18)}}else if(o===`kusari`){s.slash(e.x,.9,e.z,t,n,r,0xd8e0f0,.9);for(let i=0;i<8;i++){let a=t+(i/7-.5)*n;s.p.emit({x:e.x+Math.cos(a)*r,y:1,z:e.z+Math.sin(a)*r,c:c(0xa8b0c8),s:.22,life:.35})}}else if(o===`hero`){s.slash(e.x,.9,e.z,t,n,r*1.05,0xfff2a8,1.5),s.slash(e.x,.95,e.z,t,n*.7,r*.8,0xffffff,1);for(let i=0;i<8;i++){let i=t+(Math.random()-.5)*n;s.p.emit({x:e.x+Math.cos(i)*r,y:1+Math.random()*.5,z:e.z+Math.sin(i)*r,vy:1.2,c:c(0xfff6c8),s:.35,life:.9,drag:1})}}else if(o===`umbrella`){s.slash(e.x,.9,e.z,t,n,r,0xff9ac8,1.1);for(let t=0;t<8;t++){let t=Math.random()*6.28;s.p.emit({x:e.x+Math.cos(t)*r*.6,y:1.2,z:e.z+Math.sin(t)*r*.6,vy:-1,c:c(0x9ad8ff),s:.2,life:.6,g:4})}}else s.slash(e.x,.9,e.z,t,n,r,i,1.1)}fistHit(e,t,n){let r=e.x+e.fx*t*.8,i=e.z+e.fz*t*.8;this.fx.shock(r,i,.8,0xffd0a0),this.fx.sparks(r,1,i,0xffd0a0,10,6);for(let t=0;t<6;t++)this.fx.p.emit({x:e.x+e.fx*.5,y:.8+Math.random()*.6,z:e.z+e.fz*.5,vx:e.fx*14,vz:e.fz*14,c:new V(0xffffff),s:.15,life:.12,drag:0})}hazardInk(e,t,n){let r=new U(new wl(n,18),new H({color:657940,transparent:!0,opacity:.55,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.rotation.z=Math.random()*6,r.scale.set(1,.6+Math.random()*.5,1),r.position.set(e,.03,t),this.R.scene.add(r),this.fx.add({t:0,T:2.5,objs:[],up:e=>{r.material.opacity=.55*(1-e.t/e.T),e.t+.02>=e.T&&(r.parent?.remove(r),r.geometry.dispose())}})}onKill(e){this.skills.trigger(`kill`,{x:e.x,z:e.z}),this.onKillCb(e)}onHeroDead(){this.onHeroDeadCb()}update(e){this.time+=e;for(let e of this.teles)e.uniforms.uT.value=this.time;this.hero.update(e),this.skills.update(e),this.freezeT-=e;for(let t of[...this.enemies])this.freezeT>0&&t.state!==`dying`?t.a.update(0):t.update(e);for(let t=this.projs.length-1;t>=0;t--){let n=this.projs[t];if(n.t+=e,n.style===`ret`&&n.t>.38){let t=this.hero,r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)||1,o=Math.hypot(n.vx,n.vz);n.vx+=(r/a*o-n.vx)*Math.min(1,e*7),n.vz+=(i/a*o-n.vz)*Math.min(1,e*7),a<.7&&(n.t=99),n.t>.5&&n.hitSet.clear()}n.x+=n.vx*e,n.z+=n.vz*e,n.m.position.set(n.x,1,n.z),n.m.spin&&(n.m.spin.rotation.x+=e*9,n.m.spin.rotation.y+=e*6);let r=n.vis;r&&(r.position.set(n.x,1,n.z),n.style===`ret`?r.rotation.y+=e*22:n.style===`spin`?(r.rotation.y+=e*9,r.rotation.x=-1):r.rotation.y=-Math.atan2(n.vz,n.vx)),n.style===`note`&&Math.random()<.4&&this.fx.p.emit({x:n.x,y:1.3,z:n.z,vy:1.5,c:new V(0xffc8f0),s:.4,life:.5}),this.fx.p.emit({x:n.x,y:1,z:n.z,c:new V(n.col),s:.3*n.size,life:.22});let i=n.t>(n.style===`ret`?3:2.2)||n.x<this.room.x0||n.x>this.room.x1||n.z<this.room.z0||n.z>this.room.z1+1;for(let e of this.room.cols)n.x>e.x0&&n.x<e.x1&&n.z>e.z0&&n.z<e.z1&&(i=!0);if(n.hero){for(let e of this.enemies)if(!(e.state===`dying`||e.state===`spawn`||n.hitSet.has(e))&&Math.hypot(e.x-n.x,e.z-n.z)<e.d.r+.25*n.size){n.hitSet.add(e);let t=Math.random()<this.hero.st.crit,r=Math.round(n.dmg*(t?this.hero.st.critd:1));if(e.hit(r,t,n.vx/20,n.vz/20),this.fx.sparks(n.x,1,n.z,n.col,10,5),X.play(`hit`),!n.pierce){i=!0;break}}}else Math.hypot(this.hero.x-n.x,this.hero.z-n.z)<.35+.15*n.size&&(this.hero.hurt(n.dmg,n.x-n.vx,n.z-n.vz,n.st)?i=!0:this.hero.state===`dodge`&&this.memory.dodges++);if(i){this.fx.sparks(n.x,1,n.z,n.col,6,3),n.m.parent?.remove(n.m);let e=n.vis;e&&e.parent?.remove(e),n.m.geometry.dispose(),n.m.material.dispose(),this.projs.splice(t,1)}}this.memory.dodgeRate=this.memory.dodgeRate*.999+(this.hero.state===`dodge`?.001:0)*30;{let t=1e9;for(let e of this.enemies)e.d.id!==`dummy`&&e.state!==`dying`&&(t=Math.min(t,Math.hypot(e.x-this.hero.x,e.z-this.hero.z)));t<1e8&&(t<3.2?this.memory.near+=e:t>5.5&&(this.memory.far+=e))}for(let t=this.hazards.length-1;t>=0;t--){let n=this.hazards[t];n.t+=e;let r=n.m.material;r.opacity=Math.min(.45,n.t*2)*Math.min(1,(n.life-n.t)*2)*(.8+.2*Math.sin(this.time*6+t)),Math.random()<.25&&this.fx.p.emit({x:n.x+(Math.random()-.5)*n.r*1.6,y:.1,z:n.z+(Math.random()-.5)*n.r*1.6,vy:1+Math.random(),c:r.color,s:.25,life:.6}),n.tick-=e,n.tick<=0&&Math.hypot(this.hero.x-n.x,this.hero.z-n.z)<n.r&&(n.tick=.5,this.hero.hurt(n.dmg,n.x,n.z,n.st,!0)),n.t>=n.life&&(n.m.parent?.remove(n.m),n.m.geometry.dispose(),r.dispose(),this.hazards.splice(t,1))}for(let t of this.room.anim)t(this.time,e)}clearEntities(){this.skills.clear();for(let e of this.enemies)e.dispose();this.enemies=[];for(let e of this.hazards)e.m.parent?.remove(e.m);this.hazards=[];for(let e of this.projs)e.m.parent?.remove(e.m),e.vis?.parent?.remove(e.vis);this.projs=[]}},$=(e,t)=>e+Math.random()*(t-e),E8=(e,t={})=>new q(Object.assign({color:e,roughness:.7},t));function ex(e,t,n,r,i={}){let a=new V(n),o=0;e.anim.push((n,s)=>{for(o+=s*r;o>1;)o--,t.p.emit({x:$(e.x0,e.x1),y:i.fall?$(4,7):$(i.y0??.2,i.y1??3.5),z:$(e.z0,e.z1+1),vx:(i.vx??0)+$(-.2,.2),vy:i.fall?-$(.6,1.4):i.vy??$(.1,.4),vz:$(-.2,.2),c:a,s:i.s??$(.06,.14),life:i.life??$(2.5,4),drag:.05})})}var tx=`uniform float uT;uniform vec3 uCol;varying vec2 vUv;varying vec3 vW;${a4}
void main(){vec2 p=vW.xz;float n=fbm(p*0.9+vec2(uT*0.25,uT*0.18));float c=fbm(p*2.6-vec2(uT*0.4,-uT*0.3));float caus=pow(1.0-abs(c-0.5)*2.0,6.0);float e=1.0-length(vUv-0.5)*2.0;
 vec3 col=mix(uCol*0.55,uCol,n)+vec3(0.6,0.9,1.0)*caus*0.55;gl_FragColor=vec4(col,smoothstep(0.0,0.25,e)*0.72);}`,nx=`uniform float uT;varying vec2 vUv;varying vec3 vW;${a4}
void main(){vec2 p=vW.xz;float n=fbm(p*1.2+vec2(uT*0.15,-uT*0.1));float e=1.0-length(vUv-0.5)*2.0;vec3 col=mix(vec3(0.9,0.2,0.02),vec3(1.0,0.85,0.3),smoothstep(0.45,0.8,n));gl_FragColor=vec4(col*1.6,smoothstep(0.0,0.2,e));}`;function rx(e,t,n,r,i,a,o=3840728){let s=new wf({uniforms:{uT:{value:0},uCol:{value:new V(o)}},vertexShader:o4,fragmentShader:a,transparent:!0,depthWrite:!1}),c=new U(new wl(1,40),s);return c.rotation.x=-Math.PI/2,c.scale.set(r,i,1),c.position.set(t,.03,n),c.renderOrder=2,e.group.add(c),e.anim.push(e=>{s.uniforms.uT.value=e}),c}function ix(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`),n=[`#7a2a2a`,`#2a4a7a`,`#2a6a3a`,`#6a5a2a`,`#5a2a6a`,`#8a6a3a`,`#3a3a4a`],r=0;for(;r<128;){let e=5+Math.random()*7,i=40+Math.random()*22;t.fillStyle=n[Math.random()*n.length|0],t.fillRect(r,64-i,e-1,i),t.fillStyle=`rgba(255,220,140,.6)`,t.fillRect(r+1,64-i+6,e-3,2),r+=e}let i=new bl(e);return i.colorSpace=gt,i.magFilter=o,i}function ax(e,t,n,r,i){let a=e.group,o=e.x1-e.x0,s=e.z0,c=e.z1,l=t=>t%2?e.x1-1.2:e.x0+1.2;if(t===`summit`)sx(e,n,o,s,c);else if(i){let t=new U(new pf(90,24,16),new wf({side:1,depthWrite:!1,uniforms:{uT:{value:0}},vertexShader:o4,fragmentShader:`uniform float uT;varying vec3 vW;${a4}void main(){float h=normalize(vW).y;vec3 c=mix(vec3(1.0,0.75,0.55),vec3(0.25,0.4,0.85),smoothstep(-0.1,0.6,h));float cl=fbm(vW.xz*0.03+uT*0.01);c=mix(c,vec3(1.0,0.95,0.9),smoothstep(0.55,0.75,cl)*0.6*smoothstep(0.0,0.3,h));gl_FragColor=vec4(c,1.0);}`}));a.add(t),e.anim.push(e=>{t.material.uniforms.uT.value=e}),ex(e,n,0xffffff,10,{vx:2.5,y0:1,y1:5,s:.1})}else{switch(t){case`dungeon`:{let t=E8(3814448,{metalness:.7,roughness:.4});for(let n=0;n<4;n++){let r=e.x0+3+n*(o-6)/3;for(let e=0;e<8;e++){let n=new U(new mf(.08,.025,4,8),t);n.position.set(r,3.6-e*.17,s+.15),n.rotation.y=e%2*Math.PI/2,a.add(n)}}for(let e=0;e<5;e++){let t=new U(new eu($(.12,.22),0),E8(0xe8e0cc));t.position.set(l(e)+$(-.4,.4),.1,$(s+2,c-1)),a.add(t)}ex(e,n,0xffe8c0,6);break}case`water`:{rx(e,e.x0+o*.22,(s+c)/2+1,2.6,1.6,tx),rx(e,e.x1-o*.2,s+4,2.2,1.3,tx);for(let e=0;e<6;e++){let t=new U(new Tl(.15,$(.6,1.4),5),E8(0xff8aa8,{emissive:3803674}));t.position.set(l(e),.4,$(s+1.5,c-1)),a.add(t)}ex(e,n,0xa8e8ff,12,{vy:.6,s:.1});let t=new gm(4901119,8,14,1.5);t.position.set(0,3,(s+c)/2),a.add(t),e.anim.push(e=>{t.intensity=8+Math.sin(e*1.3)*2});break}case`desert`:for(let e=0;e<6;e++){let t=new U(new pf(1,12,8),E8(0xe0b878,{roughness:1}));t.scale.set($(1,2),$(.15,.35),$(.8,1.4)),t.position.set(l(e)+$(-1,1),0,$(s+1,c)),a.add(t)}for(let t=0;t<2;t++){let n=new U(new G(.5,.55,$(1.2,2.4),10),T3(0xe8c890)),r=t?e.x1-2.4:e.x0+2.4;n.position.set(r,.8,s+2.5),n.rotation.z=$(-.2,.2),a.add(n),e.cols.push({x0:r-.55,x1:r+.55,z0:s+1.95,z1:s+3.05})}ex(e,n,0xffd89a,20,{vx:2,y0:.1,y1:1.5,s:.07});break;case`library`:{let t=ix();for(let n=0;n<Math.floor(o/3.2);n++){let r=e.x0+1.8+n*3.2;if(Math.abs(r)<2.6)continue;let i=new _i;Z(2.8,3.6,.7,E8(5913122),0,1.8,0,i);for(let e=0;e<3;e++){let n=new U(new K(2.5,.95),new q({map:t,roughness:.8}));n.position.set(0,.55+e*1.15,.36),i.add(n)}i.position.set(r,0,s+.45),a.add(i)}e.cols.push({x0:e.x0,x1:e.x1,z0:s,z1:s+.9});for(let t=0;t<4;t++){let t=new U(new W(.5,.08,.36),E8(9054762)),n=$(2,3.5),r=$(e.x0+2,e.x1-2),i=$(s+3,c-2),o=Math.random()*6;a.add(t),e.anim.push(e=>{t.position.set(r+Math.sin(e*.5+o)*.6,n+Math.sin(e*1.3+o)*.25,i),t.rotation.set(Math.sin(e+o)*.2,e*.4+o,0)})}for(let t=0;t<4;t++)e6(a,l(t),.9,$(s+2,c-1),.35,e.anim);ex(e,n,0xffe0b0,8);break}case`ice`:for(let e=0;e<9;e++){let t=new U(new lf(1,0),new q({color:0xbfe8ff,emissive:2779802,roughness:.1,metalness:.2,transparent:!0,opacity:.85})),n=$(.7,1.8);t.scale.set(n*.35,n,n*.35);let r=l(e)+$(-.6,.6),i=$(s+1.5,c-.5);t.position.set(r,n*.7,i),t.rotation.z=$(-.3,.3),a.add(t)}ex(e,n,0xffffff,18,{fall:!0,s:.09,life:5});break;case`toys`:{let t=[0xff8a96,0xffd66a,8574624,8563455];for(let n=0;n<8;n++){let r=$(.6,1.1),i=new U(new W(r,r,r),E8(t[n%4],{roughness:.5})),o=l(n)+$(-.5,.5),u=$(s+1.5,c-1);i.position.set(o,r/2,u),i.rotation.y=$(0,1),a.add(i),e.cols.push({x0:o-r/2,x1:o+r/2,z0:u-r/2,z1:u+r/2})}for(let n=0;n<3;n++){let r=new U(new pf(.4,16,12),E8(t[(n+1)%4],{roughness:.3})),i=$(e.x0+3,e.x1-3),o=$(s+3,c-2),l=Math.random()*6;a.add(r),e.anim.push(e=>{r.position.set(i,.4+Math.abs(Math.sin(e*2+l))*.6,o)})}ex(e,n,0xffc8f0,10,{s:.1});break}case`storm`:{let t=new gm(0xd8e8ff,0,40,1);t.position.set(0,8,(s+c)/2),a.add(t);let r=2;e.anim.push((e,i)=>{(r-=i)<0&&(r=$(2.5,6),t.intensity=60,n.flash(.25)),t.intensity*=.86}),ex(e,n,0xd8e8ff,30,{vx:6,y0:.5,y1:4,s:.05,life:1.2});break}case`magma`:{rx(e,e.x0+o*.2,s+3.5,1.8,1,nx),rx(e,e.x1-o*.25,(s+c)/2+2,2.2,1.2,nx),e.cols.push({x0:e.x0+o*.2-1.6,x1:e.x0+o*.2+1.6,z0:s+2.7,z1:s+4.3},{x0:e.x1-o*.25-2,x1:e.x1-o*.25+2,z0:(s+c)/2+1,z1:(s+c)/2+3});let t=new gm(0xff5a1a,18,16,1.4);t.position.set(0,2,(s+c)/2),a.add(t),e.anim.push(e=>{t.intensity=16+Math.sin(e*3)*3}),ex(e,n,0xff8a3a,22,{vy:1.2,s:.09,life:2});break}case`crumble`:for(let e=0;e<6;e++){let t=new U(new eu($(.3,.7),0),T3(0x9a9098));t.position.set(l(e)+$(-.6,.6),.2,$(s+1.5,c)),t.rotation.set($(0,3),$(0,3),0),a.add(t)}for(let t=0;t<2;t++){let n=new U(new G(.5,.55,2.6,10),T3(0xb0a8b0));n.position.set(t?e.x1-3:e.x0+3,1,s+3),n.rotation.z=(t?1:-1)*.5,a.add(n)}ex(e,n,0xc8c0d0,14,{fall:!0,s:.08});break;case`dream`:for(let t=0;t<6;t++){let t=new _i;for(let e=0;e<4;e++){let n=new U(new pf($(.4,.7),12,10),E8(0xffe0f6,{emissive:6961770,roughness:1}));n.position.set(e*.5-.7,$(-.1,.2),$(-.2,.2)),t.add(n)}let n=$(e.x0+2,e.x1-2),r=$(s+1,c-1),i=$(3,4.5),o=Math.random()*6;a.add(t),e.anim.push(e=>{t.position.set(n+Math.sin(e*.3+o)*1.2,i+Math.sin(e*.8+o)*.2,r)})}ex(e,n,0xfff0a0,14,{s:.12});break;case`space`:for(let t=0;t<3;t++){let n=new U(new pf($(.8,2),24,16),E8([9087231,0xff9a7a,0xb8ffd8][t],{emissive:[1714794,5904906,1722938][t]}));n.position.set(e.x0+4+t*(o-8)/2,$(6,8),s-$(3,8)),a.add(n)}ex(e,n,0xffffff,16,{s:.07,life:3});break;case`clock`:{let t=E8(0xc89a4a,{metalness:.9,roughness:.3});for(let n=0;n<3;n++){let r=new _i,i=$(1.2,2),c=new U(new G(i,i,.25,24),t);c.rotation.x=Math.PI/2,r.add(c);for(let e=0;e<12;e++){let n=e/12*Math.PI*2,a=new U(new W(.3,.4,.25),t);a.position.set(Math.cos(n)*(i+.15),Math.sin(n)*(i+.15),0),a.rotation.z=n,r.add(a)}let l=e.x0+3+n*(o-6)/2;r.position.set(l,2.6+n%2*.8,s+.2),a.add(r);let u=(n%2?-1:1)*$(.2,.5);e.anim.push(e=>{r.rotation.z=e*u})}ex(e,n,0xffe0a0,6);break}case`throne`:{let t=E8(0xe8c860,{metalness:.9,roughness:.25});for(let n=0;n<4;n++){let r=(n<2?-1:1)*(o/2-3),i=s+3+n%2*6,c=new U(new G(.5,.55,5,14),T3(6969994));c.position.set(r,2.5,i),a.add(c);let l=new U(new mf(.55,.06,6,20),t);l.rotation.x=Math.PI/2,l.position.set(r,4.6,i),a.add(l),e.cols.push({x0:r-.6,x1:r+.6,z0:i-.6,z1:i+.6}),e6(a,r,5,i+.5,.5,e.anim)}let r=new U(new K(3,c-s),E8(7999520,{roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(0,.02,(s+c)/2),a.add(r),ex(e,n,0xd8b0ff,10)}}if(r){let e=new gm(0xffffff,6,18,1.4);e.position.set(0,5,s+6),a.add(e)}}}function ox(e,t){let n=0,r=.5,i=1;for(let a=0;a<5;a++)n+=r*(Math.sin(e*i*.7+Math.cos(t*i*.53)*1.7)*Math.cos(t*i*.61+Math.sin(e*i*.41)*1.3)),i*=2.03,r*=.5;return n}function sx(e,t,n,i,a){let o=e.group,s=(i+a)/2,c=e.circle?.r||n*.45,l=new U(new pf(420,48,24),new wf({side:1,depthWrite:!1,fog:!1,uniforms:{uT:{value:0}},vertexShader:o4,fragmentShader:`uniform float uT;varying vec3 vW;${a4}void main(){vec3 d=normalize(vW);float h=d.y;vec3 c=mix(vec3(0.86,0.9,0.92),vec3(0.36,0.6,0.9),smoothstep(-0.02,0.5,h));vec3 sd=normalize(vec3(0.45,0.35,-0.8));float s=max(0.0,dot(d,sd));c+=vec3(1.0,0.92,0.75)*(pow(s,400.0)*2.0+pow(s,8.0)*0.2);float cl=fbm(d.xz/(abs(h)+0.25)*2.0+vec2(uT*0.006,0.0));c=mix(c,vec3(0.98),smoothstep(0.55,0.8,cl)*smoothstep(0.05,0.3,h)*0.7);gl_FragColor=vec4(c,1.0);}`}));o.add(l),e.anim.push(e=>{l.material.uniforms.uT.value=e});let u=new U(new wl(c,96),new q({map:C4(),roughness:.95}));u.rotation.x=-Math.PI/2,u.position.set(0,.01,s),u.receiveShadow=!0,o.add(u);let d=new U(new mf(c+.25,.3,10,120),new q({color:0xe8e2d4,roughness:.8}));d.rotation.x=Math.PI/2,d.position.set(0,.1,s),o.add(d);let f=new q({color:0xece6d8,roughness:.8});for(let e=0;e<28;e++){let t=e/28*Math.PI*2;if(Math.sin(t)>.55)continue;let n=new U(new G(.22,.28,.9,10),f);n.position.set(Math.cos(t)*(c+.3),.45,s+Math.sin(t)*(c+.3)),o.add(n);let r=new U(new pf(.24,10,8),f);r.position.set(n.position.x,.98,n.position.z),o.add(r)}let p=new U(new G(c+.1,c+6,80,72,8,!0),new q({color:0xcfc4b0,roughness:.95}));p.position.set(0,-40,s),o.add(p);let m=new U(new G(c+.5,c+.5,.6,72,1,!0),new q({color:0xb09860,roughness:.6,metalness:.3}));m.position.set(0,-1.2,s),o.add(m);let h=new K(700,700,150,150);h.rotateX(-Math.PI/2);let g=h.attributes.position,_=new Float32Array(g.count*3),v=new V,y=e=>s-95+Math.sin(e*.018)*22,b=(e,t)=>{let n=Math.abs(t-y(e)),r=ox(e*.01,t*.01)*12+Math.max(0,-(t-s)-230)*.2;r-=Math.max(0,1-n/18)*8;let i=Math.hypot(e,t-s);return r-=Math.max(0,1-i/40)*4};for(let e=0;e<g.count;e++){let t=g.getX(e),n=g.getZ(e)+s-150,r=b(t,n);g.setY(e,-78+r),g.setZ(e,n);let i=ox(t*.04+3,n*.04);v.setHSL(.26+i*.04,.7+i*.08,.42+i*.08+r*.006);let a=Math.abs(n-y(t));a<20&&v.lerp(new V(0x9aa878),Math.max(0,1-(a-12)/8)*.5),_.set([v.r,v.g,v.b],e*3)}h.setAttribute(`color`,new so(_,3)),h.computeVertexNormals();let x=b4();x.wrapS=x.wrapT=r,x.repeat.set(70,70),o.add(new U(h,new q({vertexColors:!0,map:x,roughness:1})));let S=new U(new K(700,16,220,1),new wf({transparent:!0,uniforms:{uT:{value:0}},vertexShader:o4,fragmentShader:`uniform float uT;varying vec2 vUv;varying vec3 vW;${a4}void main(){float n=fbm(vec2(vW.x*0.05-uT*0.4,vW.z*0.2));float n2=fbm(vec2(vW.x*0.2-uT*1.0,vW.z*0.6));vec3 c=mix(vec3(0.35,0.62,0.82),vec3(0.82,0.94,1.0),smoothstep(0.4,0.8,n));c+=vec3(1.0)*pow(smoothstep(0.7,0.9,n2),2.0)*0.6;float e=smoothstep(0.0,0.2,vUv.y)*smoothstep(1.0,0.8,vUv.y);gl_FragColor=vec4(c,e);}`}));{let e=S.geometry.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t);e.setY(t,e.getY(t)+(y(n)-(s-95)))}}S.rotation.x=-Math.PI/2,S.position.set(0,-83.5,s-95),o.add(S),e.anim.push(e=>{S.material.uniforms.uT.value=e});let C=[`broad`,`broad`,`pine`,`birch`,`broad`,`pine`].map((e,t)=>_4(e,40+t));for(let e=0;e<70;e++){let e=(Math.random()-.5)*420,t=s+60-Math.random()*330;if(Math.abs(t-y(e))<16)continue;let n=5+(Math.random()*12|0);for(let r=0;r<n;r++){let n=e+(Math.random()-.5)*26,r=t+(Math.random()-.5)*16;if(Math.abs(r-y(n))<12)continue;let i=$(7,12),a=y4(C[Math.random()*C.length|0],i*.85,i);a.position.set(n,-78+b(n,r)-.6,r),o.add(a)}}for(let e=0;e<80;e++){let e=$(-3.1,3.1),t=$(c+14,c+60),n=Math.sin(e)*t,r=s-Math.cos(e)*t,i=$(4,7),a=y4(C[Math.random()*3|0],i*.85,i);a.position.set(n,-78+b(n,r)-.5,r),o.add(a)}for(let e=0;e<3;e++){let t=new K(1e3,200,260,50),n=t.attributes.position,r=new Float32Array(n.count*3);for(let t=0;t<n.count;t++){let i=n.getX(t),a=n.getY(t)+100,o=(Math.abs(ox(i*.005+e*7,e*3))**.75*1.6+.3)*(120-e*26)+ox(i*.025,e)*7,s=Math.min(a,o);n.setY(t,s);let c=s/Math.max(1,o),l=s>o*.62&&o>55-e*10,u=new V(e===0?8165052:e===1?9480396:0xa4bcd8);l?u.lerp(new V(0xf6f9ff),.9*Math.min(1,(s/o-.62)*6)):u.lerp(new V(5929562),(e===2?.35:.15)*(1-c)),r.set([u.r,u.g,u.b],t*3)}t.setAttribute(`color`,new so(r,3));let i=new U(t,new H({vertexColors:!0,fog:!0}));i.position.set(0,-82,s-380+e*50),i.scale.y=1.6,o.add(i)}let w=[];for(let e=0;e<12;e++){let t=new Cs(new ls({map:v4(e%4),color:0xe8eef6,transparent:!0,depthWrite:!1,opacity:$(.4,.7),fog:!0})),n=$(40,80);t.scale.set(n,n*.4,1),t.position.set($(-250,250),$(-30,20),s-$(120,330)),o.add(t),w.push(t)}e.anim.push((e,t)=>w.forEach((e,n)=>{e.position.x+=t*(1+n%3*.4),e.position.x>260&&(e.position.x=-260)}));let T=[];for(let e=0;e<6;e++){let e=new ul(new To().setFromPoints([new B(-.6,.2,0),new B(0,0,0),new B(.6,.2,0)]),new nl({color:3817552}));o.add(e),T.push(e)}e.anim.push(e=>T.forEach((t,n)=>{let r=(e*.015+n*.03)%1;t.position.set(-120+r*240+n%3*3,6+Math.sin(e+n)*.6+n%2*2,i-50-n*2);let a=Math.sin(e*8+n)*.25,o=t.geometry.attributes.position;o.setY(0,.2+a),o.setY(2,.2+a),o.needsUpdate=!0}));{let t=y4(_4(`sakura`,9),9,10.5,!1);t.position.set(-2.6,0,s-c*.62),o.add(t),e.cols.push({x0:-3.2,x1:-2,z0:s-c*.62-.6,z1:s-c*.62+.6})}ex(e,t,0xffe0ec,1,{vx:.8,y0:1.5,y1:5,s:.14,life:6});let E=new ym(0xfff2dc,1.2);E.position.set(14,22,6),o.add(E);let D=new nm(0xd8ecff,8034906,.6);o.add(D)}var cx=class{R;fx;ui=new i8;W;mode=`boot`;spots=[];floor=1;roomIdx=0;roomsPer=2;cleared=!1;busy=!1;treeOpen=!1;paused=!1;pet=null;petA=null;petX=0;petZ=0;petT=0;trial=null;titleT=0;dummySh;trophyMeshes=[];async boot(){b3.init(),Y.load(),Object.assign(b3.K,Y.d.settings.keys||{}),Eb();let e=document.createElement(`div`);e.className=`title`,e.innerHTML=`<div class="press" style="animation:none">読み込み中… <span id="ldp">0</span>%</div>`,document.body.appendChild(e),await m2.load(`/Tower-of-Time-Killing2/`),await e4.init(e=>{document.getElementById(`ldp`).textContent=String(Math.round(e*100))}),e.remove(),this.R=new h3(document.getElementById(`view`)),this.fx=new v3(this.R),this.W=new T8(this.R,this.fx,this.ui);let t=document.createElement(`div`);t.className=`vignette`,document.body.appendChild(t),this.dummySh=ub(),this.W.onKillCb=e=>this.onKill(e),this.W.onHeroDeadCb=()=>this.onDead(),this.buildLobby(),this.W.hero=new w8(this.W),this.W.hero.x=0,this.W.hero.z=4,this.W.hero.lock=!0,this.W.hero.a.place(0,0,4,!1),this.mode=`title`,this.ui.title(async()=>{Y.d.seenIntro||(await m3(),Y.d.seenIntro=!0,Y.write()),this.enterLobby(!0)});let n=performance.now(),r=1/60,i=e=>{let t=Math.min(.05,(e-n)/1e3);n=e,r=Math.abs(t-r)<.012?r*.7+t*.3:t,this.frame(r),requestAnimationFrame(i)};requestAnimationFrame(i)}lobbyDoor=null;guideA=null;buildLobby(){this.W.clearEntities(),this.W.room&&this.R.scene.remove(this.W.room.group),this.spots=[];let e=[Y.d.runs>0,Y.d.bestFloor>=10,Y.d.bestFloor>=50,Y.d.hasKey,Y.d.roofClear,Y.d.bestBase>=50,Y.d.bestBase>=100,Y.d.bestEndless>=30,Y.d.kills>=1e3],t=ib(this.fx,{firstClear:Y.d.roofClear||Y.d.bestFloor>=100,hasKey:Y.d.hasKey,trophies:e}),n=t.R;this.W.room=n,this.R.scene.add(n.group),this.R.scene.fog=new Ei(723480,60,120),this.lobbyDoor=t.door,this.R.fitRoom(n.x0,n.x1,n.z0,n.z1,5),this.guideA=t.guide,this.spots.push({x:0,z:n.z0+3.4,r:2.8,label:`塔へ挑む`,act:()=>this.askEnter()}),this.spots.push({x:10.6,z:-2.8,r:1.9,label:`エンドレスの門`,act:async()=>{!Y.d.roofClear&&Y.d.bestFloor<100?this.ui.dialog(`封じられた門`,[`石の輪は地に落ち、鎖で縛られている。`,`塔の頂にたどり着いた者だけが、この門を目覚めさせられるらしい。`]):await this.ui.dialog(`エンドレスの門`,[`石の輪が静かに回り、終わりのない塔へ続く渦が開いている。`,`5層ごとにテーマが変わり、敵はどこまでも強くなる。最高記録: ${Y.d.bestEndless}層`,`渦に飛びこむ?`],[`飛びこむ`,`やめておく`])===0&&await this.chooseWeapon()&&this.enterTower(`endless`)}}),this.spots.push({x:-10.5,z:-1.2,r:1.9,label:`地下への階段`,act:async()=>{Y.d.hasKey?await this.ui.dialog(`地下への階段`,[`封印は解けている。冷たい風が下から吹き上がってくる。`,`地下は塔の影。敵は見慣れた姿でも、ずっと強い。最高記録: 地下${Y.d.bestBase}層`,`地下へ降りる?`],[`降りる`,`やめておく`])===0&&await this.chooseWeapon()&&this.enterTower(`basement`):this.ui.dialog(`封じられた階段`,[`鉄格子の上で、紫の封印がゆっくり回っている。`,`錠前がついている。鍵があれば開きそうだ。`])}}),this.spots.push({x:14.6,z:2.4,r:2.6,label:`トロフィー`,act:()=>this.ui.dialog(`トロフィー棚`,[`到達した最高の層: 第${Y.d.bestFloor}層 / 挑戦した回数: ${Y.d.runs}回 / 倒した敵: ${Y.d.kills}体`,`集めたトロフィー: ${e.filter(Boolean).length} / ${e.length}`,`地下の最高: 地下${Y.d.bestBase}層 / エンドレスの最高: ${Y.d.bestEndless}層`,`金色に輝く杯が増えるほど、塔はあなたを覚えていく。`])}),this.spots.push({x:-4.4,z:-1.2,r:1.75,label:`案内人ミルラ`,act:()=>this.talkGuide()}),this.spots.push({x:-14.6,z:2.4,r:1.6,label:`古い肖像画`,act:()=>this.ui.dialog(`古い肖像画`,Y.d.roofClear?[`頂で眠っていた人の、若いころの姿だ。`,`今は、あの草原で風に吹かれているのだろう。`]:[`色あせた肖像画。剣を携えた若者が描かれている。`,`札には「頂に立った者」とだけ記されている。`,`……この人は、まだどこかにいるのだろうか。`])})}trainRacks=[];buildTraining(){this.W.clearEntities(),this.W.room&&this.R.scene.remove(this.W.room.group),this.spots=[];let e={};for(let t of _b)e[t.id]=t.name;let t=sb(this.fx,e,wb(Y.d.weapons).map(e=>e.id)),n=t.R;this.W.room=n,this.R.scene.add(n.group),this.guideA=t.guide,n.anim.push(e=>{for(let n of t.racks){let t=this.W.hero.w.id===n.id;n.light.intensity=t?9+Math.sin(e*4)*2:2.5,n.light.color.set(t?0xfff0b0:0xffd8a0),n.g.position.y=.15+(t?.08+Math.sin(e*2.4)*.05:0)}}),this.trainRacks=t.racks,this.R.scene.fog=new Ei(723480,60,120),this.R.fitRoom(n.x0,n.x1,n.z0,n.z1,4);for(let[e,t]of[[-7.6,-1.8],[-4.4,-3.4],[-6.8,-5]]){let r=new h8(this.W,{id:`dummy`,name:`訓練の的`,sheet:`dummy`,hp:99999,atk:0,spd:0,r:.55,scale:.82,ai:`static`,moves:[],col:0xffe0a0,sp:0},e,t);this.W.enemies.push(r),n.cols.push({x0:e-.4,x1:e+.4,z0:t-.3,z1:t+.3})}for(let n of t.racks)this.spots.push({x:n.x,z:n.z+.5,r:1.5,label:(e[n.id]||n.id)+`を持つ`,when:()=>this.W.hero.w.id!==n.id,act:()=>{this.W.hero.setWeapon(n.id),this.fx.pillar(this.W.hero.x,this.W.hero.z,this.W.hero.w.col),X.play(`unlock`),this.ui.toast(`${e[n.id]} に持ち替えた`)}});this.spots.push({x:n.x0+2.6,z:-.7,r:1.75,label:`案内人ミルラ`,act:()=>this.talkGuideTrain()}),this.spots.push({x:n.x0+.4,z:1.5,r:1.7,label:`拠点へ戻る`,act:()=>this.enterLobby()})}async talkGuideTrain(){await this.ui.dialog(`案内人ミルラ`,[`ここは訓練場。人形は何度でも起き上がるよ。`,`奥の棚に近づけば、武器を持ち替えられる。溜め攻撃も試してみて。`],[`拠点に戻る`,`もう少し練習する`])===0&&this.enterLobby()}enterTraining(){this.ui.wipe(()=>{this.mode=`train`,this.buildTraining();let e=this.W.hero;e.x=this.W.room.x0+2.4,e.z=1.5,e.state=`free`,e.lock=!1,this.R.follow(e.x,e.z,1,!0),this.ui.setFloor(`訓練場`,`武器を試す場所`)}).then(()=>this.ui.banner(`訓練場`,`TRAINING GROUND`))}async talkGuide(){let e=await this.ui.dialog(`案内人ミルラ`,[`ようこそ、ひまつぶしの塔へ。わたしはミルラ。`,`何を聞きたい?`],[`訓練場へ連れて行って`,`遊び方`,`武器のこと`,`強化ツリー`,`お供ペット`,`なんでもない`]);if(e===0){await this.ui.dialog(`案内人ミルラ`,[`いいよ。ランタンについてきて。`]),this.enterTraining();return}let t=[[n.mobile?`左側をなぞると歩ける。右下の大きなボタンで攻撃、長押しで溜め攻撃。`:`WASDで歩いて、Jかクリックで攻撃。長押しすると溜め攻撃になる。`,n.mobile?`「回避」で素早く身をかわせる。かわしている間は攻撃が当たらない。`:`Spaceで回避。かわしている間は攻撃が当たらない。`,`部屋の敵を全部倒すと、奥の門が開く。`],[`最初から使える武器は、剣・双短剣・槍・弓・機巧・大鎚・杖・筆の8つ。`,`塔を登るほど、新しい武器が見つかるはず。`,`訓練場の棚で持ち替えて、人形で試してみて。わたしに声をかければ連れて行くよ。`],[`敵を倒すと「強化ポイント」が貯まる。`,n.mobile?`右上の✦で強化ツリーを開いて、光る線をたどって力を広げよう。`:`Tabで強化ツリーを開いて、光る線をたどって力を広げよう。`],[`塔に入るとき、お供のペットが一匹ついてくる。`,`どの子が来るかは塔が決める。登るほど、その子は自分で強くなっていく。`,`ペットは全部で12匹。いつか全員に会えるといいね。`]];e>=1&&e<5&&await this.ui.dialog(`案内人ミルラ`,t[e-1])}async askEnter(){await this.ui.dialog(`塔の入口`,[`重い扉の向こうに、果てしない階段が続いている。`,`塔に挑む?`],[`挑む`,`まだ準備する`])===0&&await this.chooseWeapon()&&(this.busy=!0,X.play(`door`),this.R.shake=.25,await new Promise(e=>this.lobbyDoor?this.lobbyDoor.open(e):e()),this.busy=!1,this.enterTower())}enterLobby(e=!1){this.ui.wipe(()=>{this.mode=`lobby`,this.buildLobby();let e=this.W.hero;e.x=0,e.z=4,e.state=`free`,e.hp=e.maxHp,e.lock=!1,e.refresh(),this.ui.hud||this.ui.makeHud(),this.ui.hud.style.display=``,this.ui.setFloor(`拠点ロビー`,Y.d.title?`称号「`+Y.d.title+`」`:`塔の入口`),this.ui.setBoss(null),this.setPet(null),this.R.follow(e.x,e.z,1,!0),l2.play(`lobby`)}).then(()=>{e&&this.ui.banner(`拠点ロビー`,`THE ENTRANCE HALL`)})}run={kind:`tower`,floor:1,room:0,rooms:3};get RS(){return e4.roster}biomeOf(e){let t=this.RS;return this.run.kind===`endless`?t.biomes[Math.floor((e-1)/5)%12]:this.run.kind===`basement`?t.biomes.find(n=>n.id===t.basement[e].biome):e>100?t.biomes.find(e=>e.id===`throne`):t.biomes.find(n=>n.id===t.floors[e].biome)}floorPlan(e){let t=this.RS;if(e>100&&this.run.kind===`tower`)return{rooms:[],guard:`roof`};if(this.run.kind===`basement`)return t.basement[e];if(this.run.kind===`tower`)return t.floors[e];let n=this.biomeOf(e),r=Object.values(t.enemies).filter(e=>!e.boss&&!e.basement&&e.id.startsWith(n.id+`_`)),i=Object.values(t.enemies).filter(e=>e.boss&&!e.basement&&e.id!==`roof`&&e.id!==`g100`),a=e=>r[Math.random()*r.length|0]?.id,o=Math.min(10,4+Math.floor(e/6));return{rooms:[0,1].map(()=>({form:[`line`,`circle`,`pincer`,`wedge`,`scatter`,`guard`][Math.random()*6|0],waves:[Array.from({length:o},a),Array.from({length:Math.max(2,o-2)},a)]})),guard:e%5==0?i[Math.random()*i.length|0].id:null}}edef(e){return this.RS.enemies[e]}async playIntro(){this.paused=!0,await m3(),this.paused=!1,(this.mode===`lobby`||this.mode===`train`)&&l2.play((this.mode,`lobby`))}async chooseWeapon(){let e=await this.ui.weaponSelect(wb(Y.d.weapons).map(e=>e.id),Y.d.weapon,e=>this.W.hero.ensureWeapon(e));return e?(await this.W.hero.setWeapon(e),!0):!1}async enterTower(e=`tower`){let t=xb[Math.random()*xb.length|0];Y.d.pet=t.id,Y.d.runs++,Y.d.firstClear=!0,Y.d.petsMet.includes(t.id)||Y.d.petsMet.push(t.id),Y.write(),await this.ui.petCard(t),this.run={kind:e,floor:1,room:0,rooms:3},this.floor=1,this.roomIdx=0,this.W.hero.refresh(),this.W.hero.hp=this.W.hero.maxHp,this.petLv=0,this.petBranch=-1;let n=Y.d.mem;this.W.memory={dodges:0,hits:0,dodgeRate:n.dodge*.6,ranged:!1,far:n.far*.3,near:n.near*.3},await this.ui.wipe(async()=>{this.mode=`tower`,this.setPet(t),await this.buildTowerRoom()}),this.floorBanner()}floorBanner(){let e=this.biomeOf(this.run.floor),t=this.run.kind,n=t===`basement`?`地下${this.run.floor}層`:t===`endless`?`果てなき${this.run.floor}層`:this.run.floor>100?`屋上`:`第${this.run.floor}層`;this.ui.banner(n,e.name)}setPet(e){this.pet=e,this.ui.setPet(e),this.petA&&=(this.petA.dispose(),null),e&&(this.petA=new i4(e4.sheets[`pet_`+e.id],this.R.scene,.82),this.petA.play(`walk`),this.petX=this.W.hero.x-1,this.petZ=this.W.hero.z)}isGuardRoom(){return this.run.room===this.run.rooms-1}async buildTowerRoom(){let e=this.run.floor,t=this.biomeOf(e),n=this.floorPlan(e),r=this.isGuardRoom()?n.guard:null,i=e>100&&this.run.kind===`tower`;n.rooms.length||(this.run.room=this.run.rooms-1);let a=new Set;for(let e of n.rooms)for(let t of e.waves)for(let e of t)a.add(e);n.guard&&a.add(n.guard);let o=[...a].map(e=>this.edef(e)?.sheet).filter(Boolean);for(let e of a)for(let t of this.edef(e)?.moves||[])if(t.kind===`summon`&&t.type){let e=this.summonDefOf(t.type);e&&o.push(e.sheet)}await Promise.all([e4.field(i?`b_summit`:t.field),e4.sheetsFor(o),i?this.loadExHero():Promise.resolve()]),this.W.clearEntities(),this.R.scene.remove(this.W.room.group),this.spots=[],this.cleared=!1,this.trial=null,this.waveIdx=0;let s=!!r||i,c=s?34:26+(Math.random()*3|0)*2,l=s?22:16+(Math.random()*2|0)*2,u=this.run.kind===`basement`,d=t6(c,l,{gap:s?void 0:{x0:-1.7,x1:1.7,y1:4.4},noWalls:i,set:i?`b_summit`:t.field,tint:u?0x9a90c8:i?0xffffff:t.tint,amb:i?1.1:(t.amb??.7)*(u?.7:1),shadow:!0,nscale:2.2,torches:i?[]:void 0});this.W.room=d,this.R.scene.add(d.group);for(let e of d.lights)e.color.set(u?0x9a7aff:t.torch);if(this.R.fitRoom(d.x0,d.x1,d.z0,d.z1,4),this.R.bloom0??=this.R.bloom.strength,this.R.bloom.strength=i?.22:this.R.bloom0,this.R.bloom.threshold=i?.95:.82,this.R.scene.fog=i?new Ei(0xc4d8ea,150,620):new Ei(t.fog,60,120),this.R.scene.background=new V(i?0xbcd8ff:t.fog),i&&(d.circle={cx:0,cz:(d.z0+d.z1)/2,r:Math.min(d.x1-d.x0,d.z1-d.z0+4)/2},d.group.children[0].visible=!1),ax(d,i?`summit`:t.id,this.fx,s,i),!s&&Math.random()<.7){let e=Math.random()*3|0;for(let t=0;t<e;t++)n6(d,(Math.random()<.5?-1:1)*(4+Math.random()*(c/2-9)),d.z0+3+Math.random()*(l-9),.55)}if(s)d.door=void 0;else{i6(d,t.field,3.4,4.4,8,u?0x9a5aff:t.torch);let e=r6(d,0,d.z0+.7,3.4,4.4,1706554,u?0x9a5aff:0xa88bff,!1);d.door={x:0,z:d.z0+1.6,open:!1,mesh:e.group,mat:e.mat}}let f=this.W.hero;f.x=0,f.z=d.z1-1.5,f.state=`free`,this.R.follow(f.x,f.z,1,!0),this.petX=f.x-1,this.petZ=f.z,this.W.floor=e,this.floor=e,this.W.endless=this.run.kind===`endless`?e:0,this.W.summonDef=e=>this.summonDefOf(e);let p=this.run.kind===`basement`?`地下${e}層`:this.run.kind===`endless`?`果てなき${e}層`:i?`屋上`:`第${e}層`;this.ui.setFloor(p,`${i?`天つ風の頂`:t.name}　・　${s?`主の間`:`部屋 ${this.run.room+1} / ${this.run.rooms-1}`}`),this.ui.setBoss(null),l2.play(s?i?`rest`:e===100||this.run.kind===`basement`&&e===100?`final`:`boss`:t.bgm||`dungeon`),s&&i?this.restingHero():s?setTimeout(()=>this.spawnGuard(r),900):this.run.room>0&&Math.random()<.3?this.makeTrial(d):setTimeout(()=>this.spawnWave(),700)}restingHero(){let e=this.edef(`roof`),t=this.W.room,n=new h8(this.W,e,0,t.z0+4.2);n.state=`rest`,n.fx=0,n.fz=1,this.W.enemies.push(n),this.waveLeft=1,this.spots.push({x:0,z:t.z0+5.2,r:2.2,label:`眠る人に近づく`,when:()=>n.state===`rest`,act:async()=>{await this.ui.dialog(`???`,[`……ああ、とうとう来たのか。`,`昔、わたしもここまで登った。退屈から逃げるように、ずっと。`,`ここは静かでいい。風と、川の音だけがある。`],[`あなたは?`]),await this.ui.dialog(`元英雄 アステル`,[`名前なんて、もう誰も呼ばないよ。`,`さあ、最後に少しだけ付き合ってくれ。きみの剣が、退屈を斬れるかどうか。`]),n.state=`chase`,n.t=0,n.gcd=1.2,this.ui.banner(`元英雄 アステル`,`頂で待っていた人`),l2.play(`summit`),this.fx.flash(.3)}})}summonDefOf(e){let t=this.biomeOf(this.run.floor),n=this.RS.enemies,r=Object.values(n).filter(t=>t.base===e&&!t.boss&&!!t.basement==(this.run.kind===`basement`));return r.find(e=>e.id.startsWith(t.id))||r[0]||null}waveIdx=0;waveLeft=0;formPos(e,t,n){let r=this.W.room;this.W.hero;let i=(r.z0+r.z1)/2-1.5,a=r.w-6,o=r.d*.5;switch(e){case`line`:return[-a/2+a*(n+.5)/t,r.z0+3.2];case`circle`:{let e=n/t*Math.PI*2;return[0+Math.cos(e)*Math.min(6,a/2),i+Math.sin(e)*Math.min(4,o/2)]}case`pincer`:return[(n%2?1:-1)*(a/2-1),i-2+Math.floor(n/2)*1.6];case`wedge`:{let e=Math.ceil(n/2);return[(n%2?1:-1)*e*1.6,r.z0+2.6+e*1.3]}case`guard`:{let e=n>=Math.ceil(t/2);return[(-a/2+a*((e?n-Math.ceil(t/2):n)+.5)/Math.ceil(t/2))*.8,e?r.z0+2.6:r.z0+5.2]}default:return[(Math.random()-.5)*a,r.z0+3+Math.random()*o]}}spawnWave(){if(this.mode!==`tower`)return;let e=this.floorPlan(this.run.floor),t=e.rooms[Math.min(e.rooms.length-1,this.run.room)];if(!t){this.roomClear();return}let n=t.waves[this.waveIdx]||[];this.W.formMode=t.form===`pincer`||t.form===`circle`,this.waveIdx>0&&this.ui.toast(`第${this.waveIdx+1}波`),n.forEach((e,r)=>setTimeout(()=>{if(this.mode!==`tower`)return;let i=this.edef(e);if(!i){this.waveLeft--;return}let[a,o]=this.formPos(t.form,n.length,r);this.W.enemies.push(new h8(this.W,i,a,o))},300+r*220)),this.waveLeft=n.length}spawnGuard(e){if(this.mode!==`tower`)return;let t=this.edef(e),n=this.W.room;this.fx.flash(.4),this.R.shake=.6;let r=new h8(this.W,t,0,n.z0+6),i=this.biomeOf(this.run.floor).id;(i===`water`||i===`magma`)&&(r.gim=new f2(r,i)),this.W.enemies.push(r),this.waveLeft=1,this.ui.banner(t.name,this.run.floor>100?`塔の頂に立つ者`:t.id===`g100`?`塔を治める者`:t.id===`bg100`?`塔の根に巣食うもの`:`${this.run.kind===`basement`?`地下`:`第`}${this.run.floor}層の主`),X.play(`slam`)}testSpawn(e,t=0){let n=this.edef(e);n&&e4.sheetsFor([n.sheet]).then(()=>{let e=this.W.room,r=new h8(this.W,n,Math.max(e.x0+1,Math.min(e.x1-1,t)),e.z0+5),i=this.biomeOf(this.run?.floor||1).id;n.boss&&(i===`water`||i===`magma`)&&(r.gim=new f2(r,i)),this.W.enemies.push(r)})}petLv=0;petBranch=-1;makeTrial(e){let t=new _i,n=new U(new G(1.1,1.3,.5,8),C3(0xb8b0d8));n.position.y=.25,t.add(n);let r=new U(new lf(.6),new q({color:0xffd25a,emissive:0xaa6a10,metalness:.3,roughness:.2}));r.position.y=1.6,t.add(r);let i=new gm(0xffd25a,8,7,1.6);i.position.y=1.6,t.add(i);let a=(e.z0+e.z1)/2;t.position.set(0,0,a),e.group.add(t),e.cols.push({x0:-1.1,x1:1.1,z0:a-1.1,z1:a+1.1}),e.anim.push(e=>{r.rotation.y=e*1.5,r.position.y=1.6+Math.sin(e*2)*.15});let o=[{id:`time`,name:`制限時間`,desc:`25秒以内に全ての敵を倒す`},{id:`nohit`,name:`無傷の誓い`,desc:`攻撃を3回受ける前に全ての敵を倒す`},{id:`nodash`,name:`不動の構え`,desc:`回避を使わずに全ての敵を倒す`}],s=o[Math.random()*o.length|0];this.openDoor(!0),this.ui.toast(`試練の部屋`),this.spots.push({x:0,z:a+1.9,r:1.8,label:`試練の装置を起動`,when:()=>!this.trial,act:async()=>{await this.ui.dialog(`試練の装置`,[`試練「${s.name}」 ― ${s.desc}。`,`成功すれば大きな報酬。失敗すれば何も得られない。`,`起動する?`],[`起動する`,`やめておく`])===0&&(this.trial={k:s,t:0,hits:0,dodges:0,hp0:this.W.hero.hp,done:!1},this.closeDoor(),r.material.color.set(0xff5a5a),i.color.set(0xff5a5a),this.fx.pillar(0,a,0xff5a5a),X.play(`slam`),this.waveIdx=1,this.spawnWave(),this.ui.banner(s.name,s.desc))}})}trialFail(e){this.trial&&!this.trial.done&&(this.trial.done=!0,this.ui.banner(`試練 失敗`,e),X.play(`hurt`))}openDoor(e=!1){let t=this.W.room.door;t&&!t.open&&(t.open=!0,t.mat.uniforms.uOn.value=1,e||(this.fx.pillar(t.x,t.z-.6,0xa88bff),X.play(`door`),this.ui.toast(`奥の門が開いた`)))}closeDoor(){let e=this.W.room.door;e&&(e.open=!1,e.mat.uniforms.uOn.value=0)}onKill(e){if(e.d.id===`dummy`)return;Y.d.kills++,Y.d.dex[e.d.id]=(Y.d.dex[e.d.id]||0)+1;let t=Math.max(1,Math.round(e.d.sp*this.W.hero.st.sp*(this.pet?.id===`kogane`&&this.petBranch===0?1.3:1)));if(Y.d.sp+=t,m2.addPts(this.W.hero.w.id,e.boss?6:(e.d.tier||0)>=2?2:1),this.W.stat(`kill_`+this.W.hero.w.id,1),e.boss&&this.W.stat(`boss`,1),Y.write(),this.mode===`tower`&&!e.parentSummon){if(this.waveLeft--,e.boss&&this.isGuardRoom()){this.W.enemies.forEach(t=>{t!==e&&t.state!==`dying`&&t.die()}),this.ui.setBoss(null);let t=this.run.kind===`tower`&&this.run.floor>100;e.quiet=t,e.fallDir=e.x>this.W.hero.x?-1:1,this.R.focus={x:e.x,z:e.z,zoom:(this.R.fixed?.zoom||1)*(t?.7:.62),k:0,tk:1},t||(this.slowmo=1.1,this.fx.flash(.8)),this.W.hero.inv=99,setTimeout(()=>this.guardDown(e),t?6200:3800)}else if(this.W.enemies.filter(t=>t.state!==`dying`&&t!==e&&!t.parentSummon).length===0&&this.waveLeft<=0&&!this.cleared){let e=this.floorPlan(this.run.floor).rooms[this.run.room];!this.trial&&e&&this.waveIdx<e.waves.length-1?(this.waveIdx++,setTimeout(()=>this.spawnWave(),900)):setTimeout(()=>this.roomClear(),600)}}}achT=3;slowmo=0;stairs=null;async guardDown(e){let t=this.run.floor,n=this.W.hero;this.cleared=!0;let r=this.run.kind===`tower`&&t>100,i=e.d.id===`g100`||e.d.id===`bg100`||r||t%10==0;r?(this.ui.quiet(),await new Promise(e=>setTimeout(e,2600)),this.R.focus&&(this.R.focus.tk=0),n.inv=0):(this.ui.defeat(e.d.name,i),await new Promise(e=>setTimeout(e,i?2200:1600))),this.R.focus&&(this.R.focus.tk=0),n.inv=0,l2.play(r?`rest`:this.biomeOf(t).bgm||`dungeon`),n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*.35));let a=Math.round(10+t*2);Y.d.sp+=a;let o=[r?`${e.d.name}は、静かに目を閉じた。`:`${e.d.name}を倒した！`,`強化ポイント +${a}・体力が回復した`];if(this.run.kind===`tower`){let e=Cb.find(e=>e.floor===t&&!Y.d.weapons.includes(e.id));e&&(Y.d.weapons.push(e.id),o.push(`新しい武器「${e.name}」を手に入れた！ 塔に入るときに選べる。`)),t===100&&!Y.d.hasKey&&(Y.d.hasKey=!0,o.push(`王の玉座の下から、古びた鍵が転がり出た。どこかの錠前に合いそうだ。`,`玉座の奥に、屋上へ続く階段が現れた…`)),t>=100&&(Y.d.bestFloor=100),r&&(Y.d.roofClear=!0,Y.d.weapons.includes(`hero`)||(Y.d.weapons.push(`hero`),o.push(`元英雄の剣が、あなたの手に残った。「英雄剣」を受け継いだ。`)))}this.run.kind===`basement`&&(Y.d.bestBase=Math.max(Y.d.bestBase,t)),this.run.kind===`endless`&&(Y.d.bestEndless=Math.max(Y.d.bestEndless,t)),Y.write(),await this.ui.dialog(`ごほうび`,o),r?(await this.ui.dialog(`頂`,[`風が草をゆらしている。遠くで川が光っている。`,`ひまつぶしの塔、制覇――。`,`(地下への錠前と、エンドレスの門が目を覚ました)`]),this.enterLobby()):this.run.kind===`basement`&&t>=100?(await this.ui.dialog(`地下100層`,[`塔の根は静かになった。`,`地下の塔、制覇。`]),this.enterLobby()):this.spawnStairs()}spawnStairs(){let e=this.W.room,t=new _i,n=T3(0xe8e0f0,1),r=e.z0+3,i=[];for(let e=0;e<7;e++){let r=Z(2.6-e*.05,.3,.8,n,0,0,0,t);r.userData.ty=.15+e*.34,r.position.set(0,-1-e*.3,-e*.7),i.push(r)}let a=new U(new G(1.6,1.6,8,24,1,!0),new H({color:0xfff0c0,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}));a.position.set(0,4,-2.1),t.add(a);let o=new gm(0xffe8b0,0,12,1.4);o.position.set(0,3,-1),t.add(o),t.position.set(0,0,r),e.group.add(t),this.fx.shock(0,r,4,0xffe8b0),this.R.shake=.4,X.play(`door`);let s=0;e.anim.push((e,t)=>{s+=t,i.forEach((e,t)=>{let n=Math.min(1,Math.max(0,(s-t*.12)/.5));e.position.y=-1-t*.3+(e.userData.ty+1+t*.3)*(1-(1-n)**3)}),a.material.opacity=Math.min(.25,s*.2)*(.8+.2*Math.sin(e*3)),o.intensity=Math.min(14,s*10),Math.random()<.4&&this.fx.p.emit({x:(Math.random()-.5)*2.6,y:.2,z:r-Math.random()*4,vy:2,c:new V(0xfff0c0),s:.15,life:1})}),e.cols.push({x0:-1.4,x1:1.4,z0:r-4.8,z1:r-.6}),this.stairs={x:0,z:r+.4,ready:!0},this.ui.toast(`上へ続く階段が現れた`)}roomClear(){if(this.cleared)return;this.cleared=!0;let e=this.W.hero;if(e.st.regen&&(e.hp=Math.min(e.maxHp,e.hp+e.st.regen)),this.trial&&!this.trial.done){this.trial.done=!0;let t=12+this.floor*3;Y.d.sp+=t,e.hp=Math.min(e.maxHp,e.hp+30),Y.write(),this.ui.banner(`試練 達成`,`強化ポイント +${t}・体力回復`),this.fx.pillar(e.x,e.z,0xffd25a),X.play(`unlock`)}this.pet?.id===`kogane`&&this.petBranch===1&&(e.hp=Math.min(e.maxHp,e.hp+Math.round(e.maxHp*.1)),this.fx.sparks(e.x,1.2,e.z,0x9aff9a,12,3)),this.openDoor()}async nextRoom(e=!1){if(this.busy)return;this.busy=!0;let t=this.W.hero;t.lock=!0,t.state=`free`;let n=e?this.W.room.z0-1:this.W.room.z0-3,r=t.x,i=t.z;await new Promise(a=>{let o=0,s=e?1.1:.8;this.W.room.anim.push((c,l)=>{o+=l;let u=Math.min(1,o/s);t.x=r+(0-r)*u,t.z=i+(n-i)*u,t.dir=`b`,t.a.play(t.w.id+`|walk_b`),t.a.place(t.x,e?u*2.2:0,t.z,!1),t.a.mat.uniforms.uOpacity.value=1-Math.max(0,u-.5)*2,u>=1&&o<99&&(o=999,a())})}),this.run.room++;let a=!1;this.run.room>=this.run.rooms&&(this.run.room=0,this.run.floor++,a=!0,this.run.kind===`tower`&&(Y.d.bestFloor=Math.max(Y.d.bestFloor,Math.min(100,this.run.floor))),Y.write(),this.petGrow());let o=async()=>{this.stairs=null,await this.buildTowerRoom(),t.a.mat.uniforms.uOpacity.value=1};a?await this.ui.climb(this.floorLabel(this.run.floor-1),this.floorLabel(this.run.floor),this.biomeOf(this.run.floor).name,o):await this.ui.slide(o);let s=this.W.room;t.x=0,t.z=s.z1+1.5,t.lock=!0,await new Promise(e=>{let n=0;s.anim.push((r,i)=>{n+=i;let a=Math.min(1,n/.6);t.z=s.z1+1.5-3*a,t.dir=`b`,t.a.play(t.w.id+`|walk_b`),a>=1&&n<99&&(n=999,e())})}),t.lock=!1,a&&this.floorBanner(),this.busy=!1}floorLabel(e){let t=this.run.kind;return t===`basement`?`地下${e}層`:t===`endless`?`果てなき${e}層`:e>100?`頂`:`第${e}層`}petGrow(){if(!this.pet)return;this.petLv++;let e=this.pet;if(this.petBranch<0&&this.petLv>=4){let t=this.W.memory,n=this.W.hero.hp<this.W.hero.maxHp*.5,r=+(t.far>t.near);n&&(r=2),Math.random()<.25&&(r=Math.random()*3|0),this.petBranch=r,this.ui.banner(`${e.name}が育った`,`「${e.branches[r]}」の道へ`),this.fx.pillar(this.petX,this.petZ,new V(e.col).getHex()),X.play(`unlock`)}else this.petLv%10==0&&this.ui.toast(`${e.name}の力が強くなった (Lv.${this.petLv+1})`)}onDead(){setTimeout(async()=>{let e=this.run.kind;this.ui.banner(`力尽きた`,`${e===`basement`?`地下`:e===`endless`?`果てなき`:`第`}${this.run.floor}層まで到達`);let t=this.W.memory,n=Y.d.mem;n.dodge=n.dodge*.7+Math.min(1,t.dodgeRate)*.3,n.far=n.far*.7+t.far*.3,n.near=n.near*.7+t.near*.3,n.runs++,e===`tower`&&(Y.d.bestFloor=Math.max(Y.d.bestFloor,this.run.floor)),e===`basement`&&(Y.d.bestBase=Math.max(Y.d.bestBase,this.run.floor)),e===`endless`&&(Y.d.bestEndless=Math.max(Y.d.bestEndless,this.run.floor)),Y.write(),setTimeout(()=>this.enterLobby(),2200)},600)}exReady=!1;async loadExHero(){e4.sheets.exhero||await e4.atlas(`exhero`,`exhero`).catch(()=>{})}frame(e){let t=this.W;if(!t)return;let n=e;this.fx.hitstop>0&&(this.fx.hitstop-=e,n=e*.08),this.slowmo>0&&(this.slowmo-=e,n*=.22),t.test&&(n*=t.test.slow);let r=this.ui.modal||this.ui.dlgOpen||this.treeOpen||this.busy;if(this.mode===`title`){this.titleT+=e;let n=this.titleT*.12;this.R.camTarget.set(Math.sin(n)*3,0,-6),this.R.cam.position.set(Math.sin(n)*8,4.6,1+Math.cos(n)*2),this.R.cam.lookAt(0,3.4,-12);for(let n of t.room.anim)n(this.titleT,e);t.time+=e;for(let n of t.enemies)n.update(e);this.fx.update(e),this.R.render(),b3.endFrame();return}if(t.hero.lock=r,r||(b3.hit(`Escape`,b3.K.menu,`menu`)?this.ui.settings({weapons:this.mode===`lobby`||this.mode===`train`,onWeapon:e=>this.W.hero.setWeapon(e),owned:wb(Y.d.weapons).map(e=>e.id),onTitle:()=>location.reload(),onPets:()=>this.ui.petList(Y.d.petsMet),onDex:()=>this.ui.dex(e4.roster)}):b3.hit(b3.K.tree,`treeBtn`)&&(this.treeOpen=!0,f8(()=>this.W.hero.refresh(),()=>{this.treeOpen=!1}))),!r&&t.hero.state===`free`&&b3.attackHit()){let e=null,n=1e9;for(let r of this.spots){let i=Math.hypot(t.hero.x-r.x,t.hero.z-r.z);(!r.when||r.when())&&i<r.r&&i<n&&(e=r,n=i)}let r=t.enemies.some(e=>e.d.id!==`dummy`&&e.state!==`dying`&&Math.hypot(e.x-t.hero.x,e.z-t.hero.z)<4.5);e&&!r&&(b3.eatAttack(),X.play(`ui`),this.ui.prompt(null),e.act())}if(r&&this.mode!==`tower`||t.update(r&&this.mode!==`tower`?0:r?n*0:n),r){t.time+=e;for(let n of t.room.anim)n(t.time,e)}if(this.petA&&this.pet){let n=t.hero,i=n.x-n.fx*1.2-.6,a=n.z-n.fz*1.2+.4,o=Math.hypot(i-this.petX,a-this.petZ),s=Math.min(1,e*4);this.petX+=(i-this.petX)*s,this.petZ+=(a-this.petZ)*s,this.petT+=e,this.petA.play(o>.3?`walk`:`idle`),this.petA.update(e),this.petA.place(this.petX,0,this.petZ,i<this.petX-.05),this.mode===`tower`&&!r&&this.petAct(e)}if(this.trial&&!this.trial.done){let n=this.trial;n.t+=e,t.hero.hp<n.hp0&&(n.hits++,n.hp0=t.hero.hp),t.hero.state===`dodge`&&(n.dodged=!0),n.k.id===`time`&&n.t>25&&this.trialFail(`時間切れ`),n.k.id===`nohit`&&n.hits>=3&&this.trialFail(`3回攻撃を受けた`),n.k.id===`nodash`&&n.dodged&&this.trialFail(`回避を使った`),n.done&&this.cleared}let i=null,a=1e9;if(!r)for(let e of this.spots){let n=Math.hypot(t.hero.x-e.x,t.hero.z-e.z);(!e.when||e.when())&&n<e.r&&n<a&&(i=e,a=n)}if(this.mode===`tower`&&t.room.door?.open&&!this.busy&&(this.cleared||this.trial===null)&&Math.hypot(t.hero.x-t.room.door.x,t.hero.z-t.room.door.z)<1.3&&this.nextRoom(),this.mode===`tower`&&this.stairs&&!this.busy&&Math.abs(t.hero.x-this.stairs.x)<1.5&&Math.abs(t.hero.z-this.stairs.z)<1.2&&this.nextRoom(!0),i&&!r){let e=this.R.toScreen(new B(i.x,2.6,i.z));this.ui.prompt(i.label,e.x,e.y),b3.hit(b3.K.act,`act`)&&(X.play(`ui`),this.ui.prompt(null),i.act())}else this.ui.prompt(null);let o=t.enemies.find(e=>e.boss&&e.state!==`rest`);o&&this.ui.setBoss(o.d.name,o.hp/o.max),this.achT-=e,this.achT<=0&&(this.achT=1.5,w2.check(e=>this.ui.achToast(e))),this.ui.hud&&(this.ui.updHud(t.hero),this.ui.updSkills(t.skills,t.hero.w.id)),this.R.follow(t.hero.x,t.hero.z,e),this.fx.update(e),this.R.render(),b3.endFrame()}petCd=0;petAct(e){let t=this.W,n=this.pet,r=this.petBranch,i=1+this.petLv*.06;if(this.petCd-=e,this.petCd>0)return;let a=new V(n.col).getHex(),o=t.hero,s=t.enemies.filter(e=>e.state!==`dying`&&e.state!==`spawn`&&e.d.id!==`dummy`),c=s.sort((e,t)=>Math.hypot(e.x-this.petX,e.z-this.petZ)-Math.hypot(t.x-this.petX,t.z-this.petZ))[0],l=7*o.st.pet*i*(1+this.run.floor*.05);if(n.role===`攻撃`){if(!c)return;let e=c.x-this.petX,n=c.z-this.petZ,i=r===2?3:1;for(let o=0;o<i;o++){let s=Math.atan2(n,e)+(o-(i-1)/2)*.25;t.shoot(this.petX,this.petZ,Math.cos(s),Math.sin(s),14,l*(r===1?1.9:1),a,!0,r===1?2:1.2,r===1)}this.petCd=r===0?.9:1.6}else if(n.role===`回復・守り`){if(r===1&&n.id!==`hotaru`&&o.hp<o.maxHp*.35){o.hp=Math.min(o.maxHp,o.hp+Math.round(o.maxHp*.3)),this.fx.pillar(o.x,o.z,9109424),this.petCd=18;return}if(n.id===`kame`||n.id===`hotaru`&&r!==2){o.petShield=Math.max(o.petShield,Math.round(10*i)),this.fx.sparks(o.x,1.2,o.z,9099519,8,2),this.petCd=r===0?4:6;return}o.hp<o.maxHp&&(o.hp=Math.min(o.maxHp,o.hp+Math.round((r===0?3:5)*i)),this.fx.sparks(o.x,1.2,o.z,9109424,8,2)),this.petCd=r===2?2:3}else if(n.role===`妨害`){if(!c)return;let e=r===2?s.filter(e=>Math.hypot(e.x-this.petX,e.z-this.petZ)<6):[c];for(let t of e)n.id===`yuki`||r===0?t.slowT=2.5:t.rootT=1.2,t.state===`wind`&&!t.boss&&r===1&&(t.clearTeles(),t.state=`stun`,t.t=0),this.fx.sparks(t.x,1,t.z,a,10,3);r===2&&this.fx.shock(this.petX,this.petZ,6,a),this.petCd=r===2?4.5:2.4}else if(n.role===`引きつけ`){for(let e of s)Math.hypot(e.x-this.petX,e.z-this.petZ)<(r===0?7:5)&&(e.gcd=Math.max(e.gcd,.6),r===2&&e.hit(Math.round(l*.6),!1,0,0));this.fx.shock(this.petX,this.petZ,r===0?3.5:2.5,a),r===1&&(o.petShield=Math.max(o.petShield,Math.round(6*i))),this.petCd=3.2}else n.id===`piyo`?(o.buffT=4,o.buffAtk=r===0?.25:r===2?.15:0,r===1&&(o.sts.haste=4),this.fx.sparks(o.x,1.6,o.z,a,10,2),this.petCd=5):(this.fx.sparks(this.petX,.8,this.petZ,a,6,2),this.petCd=4)}},lx=`modulepreload`,ux=function(e){return`/Tower-of-Time-Killing2/`+e},dx={},fx={},px=function(e){return e.pathname.endsWith(`.css`)},mx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},hx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ux(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=px(i);return mx(dx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?fx[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:lx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete fx[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(fx[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};n.init();var gx=new cx;hx(async()=>{let{Updater:e}=await import(`./updater-BbCNXDhs.js`);return{Updater:e}},[]).then(({Updater:e})=>{e.start(()=>gx.mode),window.UPD=e,setInterval(()=>e.tick(),1e3)}),window.GAME=gx,hx(()=>Promise.resolve().then(()=>T2).then(e=>window.ASSETS=e.Assets),void 0),hx(()=>Promise.resolve().then(()=>by).then(e=>window.SAVE=e.Save),void 0),hx(()=>Promise.resolve().then(()=>p2).then(e=>window.WTR=e.WT),void 0),gx.boot();{document.title=`【テスト版】ひまつぶしの塔2`;let e=setInterval(()=>{gx.W&&gx.ui&&Object.keys(window.ASSETS?.roster?.enemies||{}).length&&(clearInterval(e),hx(()=>import(`./testpanel-CILNU2uD.js`).then(e=>e.testPanel(gx)),[]))},500)}export{Y as a,m2 as i,e4 as n,C2 as r,Cb as t};