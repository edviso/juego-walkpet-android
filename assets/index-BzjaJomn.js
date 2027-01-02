var dr=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)dr(n,r,{get:e[r],enumerable:!0});return t&1||dr(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ou={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},su={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i=`attached`,a=1e3,o=1001,s=1002,c=1003,l=1004,u=1005,d=1006,f=1007,p=1008,m=1009,h=1010,g=1011,_=1012,v=1013,y=1014,b=1015,x=1016,S=1017,C=1018,w=1020,T=35902,E=35899,D=1021,O=1022,ee=1023,k=1026,A=1027,j=1028,M=1029,N=1030,te=1031,ne=1033,re=33776,ie=33777,P=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,F=2300,dt=2301,ft=2302,pt=2303,I=2400,mt=2401,ht=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=2e3;function wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,L(...e))}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=1234567,sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:sn,RAD2DEG:cn,generateUUID:ln,clamp:z,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(on=e);let t=on+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*sn},radToDeg:function(e){return e*cn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vn.copy(this).projectOnVector(e),this.sub(vn)}reflect(e){return this.sub(vn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new V,yn=new _n,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new H,xn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=wt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new V,or=class e extends rn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=o,i=o,a=d,s=p,c=ee,l=m,u=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=ln(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case a:e.x-=Math.floor(e.x);break;case o:e.x=e.x<0?0:1;break;case s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case a:e.y-=Math.floor(e.y);break;case o:e.y=e.y<0?0:1;break;case s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:d,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:d,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*te,i[12]=a*w+o*O+s*j+c*ne,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*te,i[13]=l*w+u*O+d*j+f*ne,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*te,i[14]=p*w+m*O+h*j+g*ne,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*te,i[15]=_*w+v*O+y*j+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ct,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new V,pr=new U,mr=new V(0,0,0),hr=new V(1,1,1),gr=new V,_r=new V,vr=new V,yr=new U,br=new _n,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new V,Tr=new _n,Er=new U,ei=new V,ti=new V,ni=new V,ri=new _n,ii=new V(1,0,0),ai=new V(0,1,0),oi=new V(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new xr,r=new _n,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new V(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=_i[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Cn.workingToColorSpace(Si.copy(this),e),Math.round(z(Si.r*255,0,255))*65536+Math.round(z(Si.g*255,0,255))*256+Math.round(z(Si.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=_t){Cn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=dn(vi.h,yi.h,t),r=dn(vi.s,yi.s,t),i=dn(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new xi;xi.NAMES=_i;var Ci=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=new V,sa=new sr,ca=new sr,la=new sr,ua=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),!Ea(Ta,ha,ga,_a,Sa)))return!1;va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return Ea(t,ha,ga,_a,Sa)?(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ea(t,ha,ga,_a,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new V,new V,new V,new V,new V,new V,new V,new V],pa=new V,ma=new da,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=new V,Sa=new V,Ca=new V,wa=new V,Ta=[1,0,0,0,1,0,0,0,1];function Ea(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eo=new V,to=new B,no=0,ro=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:no++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=b,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix4(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyNormalMatrix(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.transformDirection(e),this.setXYZ(t,eo.x,eo.y,eo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},io=class extends ro{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ao=class extends ro{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oo=class extends ro{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new da,co=new V,lo=new V,uo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new U,mo=new pi,ho=new V,go=new da,_o=new da,vo=new V,yo=new V,bo=new V,xo=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ao:io)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,go.min),bo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(yo.addVectors(go.min,_o.min),bo.addVectors(go.max,_o.max),go.expandByPoint(yo),go.expandByPoint(bo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ro(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ro(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ro(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=St,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Co(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Co(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Co(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var wo=new V,To=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix4(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyNormalMatrix(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.transformDirection(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ro(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},Eo=new V,es=new V,ts=new H,ns=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Eo.subVectors(n,t).cross(es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Eo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ts.getNormalMatrix(e),r=this.coplanarPoint(Eo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rs=0,is=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ns().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},as=class extends is{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new xi(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},os,ss=new V,cs=new V,ls=new V,us=new B,ds=new B,fs=new U,ps=new V,ms=new V,hs=new V,gs=new B,_s=new B,vs=new B,ys=class extends pi{constructor(e=new as){if(super(),this.isSprite=!0,this.type=`Sprite`,os===void 0){os=new xo;let e=new So(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);os.setIndex([0,1,2,0,2,3]),os.setAttribute(`position`,new To(e,3,0,!1)),os.setAttribute(`uv`,new To(e,2,3,!1))}this.geometry=os,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),cs.setFromMatrixScale(this.matrixWorld),fs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ls.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;bs(ps.set(-.5,-.5,0),ls,a,cs,r,i),bs(ms.set(.5,-.5,0),ls,a,cs,r,i),bs(hs.set(.5,.5,0),ls,a,cs,r,i),gs.set(0,0),_s.set(1,0),vs.set(1,1);let o=e.ray.intersectTriangle(ps,ms,hs,!1,ss);if(o===null&&(bs(ms.set(-.5,.5,0),ls,a,cs,r,i),_s.set(0,1),(o=e.ray.intersectTriangle(ps,hs,ms,!1,ss))===null))return;let s=e.ray.origin.distanceTo(ss);s<e.near||s>e.far||t.push({distance:s,point:ss.clone(),uv:ua.getInterpolation(ss,ps,ms,hs,gs,_s,vs,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function bs(e,t,n,r,i,a){us.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ds.copy(us):(ds.x=a*us.x-i*us.y,ds.y=i*us.x+a*us.y),e.copy(t),e.x+=ds.x,e.y+=ds.y,e.applyMatrix4(fs)}var xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ss.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cs),o=ws.dot(this.direction),s=-ws.dot(Cs),c=ws.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ss).addScaledVector(Cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),r=xs.dot(xs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,re=T-N*D,ie=E-te*D,P=O-N*k,ae=ee-te*k,oe=A-N*M,se=j-te*M,ce=oe*ae-se*P,le=re*se-ie*oe,ue=P*ie-ae*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*k+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ec=new U,tc=new Ts,nc=new uo,rc=new V,ic=new V,ac=new V,oc=new V,sc=new V,cc=new V,lc=new V,uc=new B,dc=new B,fc=new B,pc=new sr,mc=new sr,hc=new V,gc=new V,_c=class extends pi{constructor(e=new xo,t=new Es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){mc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(pc.fromBufferAttribute(a[e],t),o?mc.addScaledVector(pc,r):mc.addScaledVector(pc.sub(n),r))}n.add(mc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(i),tc.copy(e.ray).recast(e.near),nc.containsPoint(tc.origin)===!1&&(tc.intersectSphere(nc,rc)===null||tc.origin.distanceToSquared(rc)>(e.far-e.near)**2)||(ec.copy(i).invert(),tc.copy(e.ray).applyMatrix4(ec),(n.boundingBox===null||tc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,tc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ic),e.getVertexAttribute(`position`,c,ac),e.getVertexAttribute(`position`,l,oc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gc.copy(s),gc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gc);return c<n.near||c>n.far?null:{distance:c,point:gc.clone(),object:e}}(e,t,n,r,ic,ac,oc,hc);if(u){let t=new V;ua.getBarycoord(hc,ic,ac,oc,t),i&&(e.getVertexAttribute(`uv`,s,uc),e.getVertexAttribute(`uv`,c,dc),e.getVertexAttribute(`uv`,l,fc),u.uv=new B().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,uc),e.getVertexAttribute(`uv1`,c,dc),e.getVertexAttribute(`uv1`,l,fc),u.uv1=new B().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z)),o&&(e.getVertexAttribute(`normal`,s,sc),e.getVertexAttribute(`normal`,c,cc),e.getVertexAttribute(`normal`,l,lc),u.normal=new V().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ua.getNormal(ic,ac,oc,n.normal),u.face=n,u.barycoord=t}return u}var yc=new sr,bc=new sr,xc=new sr,Sc=new sr,Cc=new sr,wc=new V,Tc=new uo,Ec=new U,el=new Ts,tl=class extends _c{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=i,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new da),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new uo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(r),e.ray.intersectsSphere(Tc)!==!1&&(Ec.copy(r).invert(),el.copy(e.ray).applyMatrix4(Ec),this.boundingBox===null||el.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,el))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Cc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Cc),n.x=Cc.x,n.y=Cc.y,n.z=Cc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bc.fromBufferAttribute(r.attributes.skinIndex,e),xc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(yc.copy(t),t.set(0,0,0,0)):(yc.set(t.x,t.y,t.z,1),t.set(0,0,0)),yc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xc.getComponent(e);if(r!==0){let i=bc.getComponent(e);Sc.copy(yc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Sc,r)}}return t.isVector4&&(t.w=yc.w),t.applyMatrix4(this.bindMatrixInverse)}},nl=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},rl=class extends or{constructor(e=null,t=1,n=1,r,i,a,o,s,l=c,u=c,d,f){super(null,a,o,s,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},il=new U,al=new U,ol=class e{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:al;il.multiplyMatrices(i,t[r]),il.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rl(t,e,e,ee,b);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new nl),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},sl=class extends ro{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cl=new U,ll=new U,ul=[],dl=new da,fl=new U,pl=new _c,ml=new uo,hl=class extends _c{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),dl.copy(e.boundingBox).applyMatrix4(cl),this.boundingBox.union(dl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),ml.copy(e.boundingSphere).applyMatrix4(cl),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cl),ll.multiplyMatrices(n,cl),pl.matrixWorld=ll,pl.raycast(e,ul);for(let e=0,n=ul.length;e<n;e++){let n=ul[e];n.instanceId=i,n.object=this,t.push(n)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(r*this.count),r,this.count,j,b));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gl=new uo,_l=new B(.5,.5),vl=new V,yl=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,i=new ns,a=new ns){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ct,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gl)}intersectsSprite(e){return gl.center.set(0,0,0),gl.radius=.7071067811865476+_l.distanceTo(e.center),gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(gl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bl=new U,xl=class e{constructor(){this.coordinateSystem=Ct,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yl),n[e].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sl=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cl=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wl=class extends or{constructor(e,t,n=y,r,i,a,o=c,s=c,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tl=class extends wl{constructor(e,t=y,n=301,r,i,a=c,o=c,s,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},El=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},eu=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oo(c,3)),this.setAttribute(`normal`,new oo(l,3)),this.setAttribute(`uv`,new oo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tu=class e extends xo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new oo(a,3)),this.setAttribute(`normal`,new oo(o,3)),this.setAttribute(`uv`,new oo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nu=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oo(u,3)),this.setAttribute(`normal`,new oo(d,3)),this.setAttribute(`uv`,new oo(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ru=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new oo(i,3)),this.setAttribute(`normal`,new oo(i.slice(),3)),this.setAttribute(`uv`,new oo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},iu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},au=class extends iu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends au{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cu=new V,lu=new V,uu=new r,du=new r,fu=new r,pu=class extends iu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(lu.subVectors(n[0],n[1]).add(n[0]),s=lu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(cu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=cu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),uu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),du.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),fu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(uu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),du.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),fu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(uu.calc(o),du.calc(o),fu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function gu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var _u=class extends iu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gu(e,n.x,r.x,i.x,a.x),gu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends iu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gu(e,n.x,r.x,i.x,a.x),gu(e,n.y,r.y,i.y,a.y),gu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yu=class extends iu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends iu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends iu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(hu(e,n.x,r.x,i.x),hu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends iu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(hu(e,n.x,r.x,i.x),hu(e,n.y,r.y,i.y),hu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:pu,CubicBezierCurve:_u,CubicBezierCurve3:vu,EllipseCurve:au,LineCurve:yu,LineCurve3:bu,QuadraticBezierCurve:xu,QuadraticBezierCurve3:Su,SplineCurve:class extends iu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(mu(a,o.x,s.x,c.x,l.x),mu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}}}),wu=class e extends ru{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tu=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Eu=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oo(p,3)),this.setAttribute(`normal`,new oo(m,3)),this.setAttribute(`uv`,new oo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ed=class e extends xo{constructor(e=new Su(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new oo(u,3)),this.setAttribute(`normal`,new oo(d,3)),this.setAttribute(`uv`,new oo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rd(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nd(e){let t={};for(let n=0;n<e.length;n++){let r=td(e[n]);for(let e in r)t[e]=r[e]}return t}function rd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function id(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var ad={clone:td,merge:nd},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cd=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=td(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new xi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ld=class extends cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ud=class extends is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new xi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dd=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fd=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function md(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gd=class extends hd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mt:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mt:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_d=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yd=class extends hd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sd(n,t,g,y,r);i[p]=bd(x,o,_,b,m)}return i}};function bd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pd(t,this.TimeBufferType),this.values=pd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pd(e.times,Array),values:pd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),md(e.settings)&&(n.settings={inTangents:pd(e.settings.inTangents,Array),outTangents:pd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case F:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return F;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;md(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;md(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,md(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cd.prototype.ValueTypeName=``,Cd.prototype.TimeBufferType=Float32Array,Cd.prototype.ValueBufferType=Float32Array,Cd.prototype.DefaultInterpolation=dt;var Ed=class extends Cd{constructor(e,t,n){super(e,t,n)}};Ed.prototype.ValueTypeName=`bool`,Ed.prototype.ValueBufferType=Array,Ed.prototype.DefaultInterpolation=F,Ed.prototype.InterpolantFactoryMethodLinear=void 0,Ed.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};ef.prototype.ValueTypeName=`color`;var tf=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`number`;var nf=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_n.slerpFlat(i,0,a,c-o,a,c,s);return i}},rf=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}};rf.prototype.ValueTypeName=`quaternion`,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends Cd{constructor(e,t,n){super(e,t,n)}};af.prototype.ValueTypeName=`string`,af.prototype.ValueBufferType=Array,af.prototype.DefaultInterpolation=F,af.prototype.InterpolantFactoryMethodLinear=void 0,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`vector`;var sf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},uf=class{constructor(e){this.manager=e===void 0?lf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var df=new WeakMap,ff=class extends uf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=df.get(a);e===void 0&&(e=[],df.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=wt(`img`);function s(){l(),t&&t(this);let n=df.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}df.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sf.remove(`image:${e}`);let n=df.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}df.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pf=class extends uf{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new ff(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},mf=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new xi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hf=class extends mf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gf=new U,_f=new V,vf=new V,yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=m,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bf=new V,xf=new _n,Sf=new V,Cf=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=Ct,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wf=new V,Tf=new B,Ef=new B,ep=class extends Cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wf.x,wf.y).multiplyScalar(-e/wf.z),wf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wf.x,wf.y).multiplyScalar(-e/wf.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tp=class extends Cf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends yf{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rp=class extends mf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new np}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ip=-90,ap=1,op=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ep(ip,ap,e,t);r.layers=this.layers,this.add(r);let i=new ep(ip,ap,e,t);i.layers=this.layers,this.add(i);let a=new ep(ip,ap,e,t);a.layers=this.layers,this.add(a);let o=new ep(ip,ap,e,t);o.layers=this.layers,this.add(o);let s=new ep(ip,ap,e,t);s.layers=this.layers,this.add(s);let c=new ep(ip,ap,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sp=class extends ep{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cp=RegExp(`[\\[\\]\\.:\\/]`,`g`),lp=`[^\\[\\]\\.:\\/]`,up=`((?:WC+[\\/:])*)`.replace(`WC`,lp),dp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lp),fp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lp),pp=RegExp(`^`+up+`([^\\[\\]:\\/]+)?`+dp+fp+`$`),mp=[`material`,`materials`,`bones`,`map`],hp=[`__proto__`,`constructor`,`prototype`],gp=class{constructor(e,t,n){let r=n||_p.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_p=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cp,``)}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hp.includes(r)||hp.includes(n.objectIndex)||hp.includes(i)||hp.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_p.Composite=gp,_p.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_p.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_p.prototype.GetterByBindingType=[_p.prototype._getValue_direct,_p.prototype._getValue_array,_p.prototype._getValue_arrayElement,_p.prototype._getValue_toArray],_p.prototype.SetterByBindingTypeAndVersioning=[[_p.prototype._setValue_direct,_p.prototype._setValue_direct_setNeedsUpdate,_p.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_p.prototype._setValue_array,_p.prototype._setValue_array_setNeedsUpdate,_p.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_p.prototype._setValue_arrayElement,_p.prototype._setValue_arrayElement_setNeedsUpdate,_p.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_p.prototype._setValue_fromArray,_p.prototype._setValue_fromArray_setNeedsUpdate,_p.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vp=new U,yp=class{constructor(e,t,n=0,r=1/0){this.ray=new Ts(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(e,t=!0,n=[]){return xp(e,this,n,t),n.sort(bp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xp(e[r],this,n,t);return n.sort(bp),n}};function bp(e,t){return e.distance-t.distance}function xp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xp(r[e],t,n,!0)}}var Sp=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=z(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(z(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Cp=class extends rn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wp(e,t,n,r){let i=function(e){switch(e){case m:case h:return{byteLength:1,components:1};case _:case g:case x:return{byteLength:2,components:1};case S:case C:return{byteLength:2,components:4};case y:case v:case b:return{byteLength:4,components:1};case T:case E:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case D:return e*t;case j:case M:return e*t/i.components*i.byteLength;case N:case te:return e*t*2/i.components*i.byteLength;case O:return e*t*3/i.components*i.byteLength;case ee:case ne:return e*t*4/i.components*i.byteLength;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ep(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var em={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},tm=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new eu(5,5,5),i=new cd({name:`CubemapFromEquirect`,uniforms:td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _c(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=d),new op(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new op(1,10,null),this._boxMesh=new _c(new eu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rm(e,t,n){return new tm(e,{minFilter:p,generateMipmaps:t,type:x,colorSpace:vt,depthBuffer:n})}function im(e,t,n){return new cd({name:e,uniforms:t,vertexShader:em.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function am(e){return im(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function om(e){return im(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sm=256,cm=256,lm=512,um=class{constructor(e){this._cubeMapGenerator=new nm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),sm),o=Math.min(2*a,cm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rm(a,!1,!1),n.texture.minFilter=d);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=im(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),cm),lm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new xi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new xi(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},dm={basic:{uniforms:nd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:em.meshbasic_vert,fragmentShader:em.meshbasic_frag},lambert:{uniforms:nd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new xi(0)},envMapIntensity:{value:1}}]),vertexShader:em.meshlambert_vert,fragmentShader:em.meshlambert_frag},phong:{uniforms:nd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new xi(0)},specular:{value:new xi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:em.meshphong_vert,fragmentShader:em.meshphong_frag},standard:{uniforms:nd([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new xi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:em.meshphysical_vert,fragmentShader:em.meshphysical_frag},toon:{uniforms:nd([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new xi(0)}}]),vertexShader:em.meshtoon_vert,fragmentShader:em.meshtoon_frag},matcap:{uniforms:nd([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:em.meshmatcap_vert,fragmentShader:em.meshmatcap_frag},points:{uniforms:nd([W.points,W.fog]),vertexShader:em.points_vert,fragmentShader:em.points_frag},dashed:{uniforms:nd([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:em.linedashed_vert,fragmentShader:em.linedashed_frag},depth:{uniforms:nd([W.common,W.displacementmap]),vertexShader:em.depth_vert,fragmentShader:em.depth_frag},normal:{uniforms:nd([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:em.meshnormal_vert,fragmentShader:em.meshnormal_frag},sprite:{uniforms:nd([W.sprite,W.fog]),vertexShader:em.sprite_vert,fragmentShader:em.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:em.background_vert,fragmentShader:em.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:em.backgroundCube_vert,fragmentShader:em.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:em.cube_vert,fragmentShader:em.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:em.equirect_vert,fragmentShader:em.equirect_frag},distance:{uniforms:nd([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:em.distance_vert,fragmentShader:em.distance_frag},shadow:{uniforms:nd([W.lights,W.fog,{color:{value:new xi(0)},opacity:{value:1}}]),vertexShader:em.shadow_vert,fragmentShader:em.shadow_frag}};dm.physical={uniforms:nd([dm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new xi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new xi(0)},specularColor:{value:new xi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:em.meshphysical_vert,fragmentShader:em.meshphysical_frag};var fm={r:0,b:0,g:0},pm=new U,mm=new H;mm.set(-1,0,0,0,1,0,0,0,1);function hm(e,t,n,r,i,a){let o=new xi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new um(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(fm,id(e)),n.buffers.color.setClear(fm.r,fm.g,fm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _c(new eu(1,1,1),new cd({name:`BackgroundCubeMaterial`,uniforms:td(dm.backgroundCube.uniforms),vertexShader:dm.backgroundCube.vertexShader,fragmentShader:dm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mm),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _c(new Tu(2,2),new cd({name:`BackgroundMaterial`,uniforms:td(dm.background.uniforms),vertexShader:dm.background.vertexShader,fragmentShader:dm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _m(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ym(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ns,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bm=256,xm=3,Sm=20,Cm=256,wm=16,Tm=3,Em=new V,eh=new xi,th=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Em}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eh));let h=new op(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bm,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rm(e,!1,!1),n=Math.log2(e)-xm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=im(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cm}u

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
	`),this._integrationMaterial=im(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=im(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new tm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ih(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ao:io)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ah(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function oh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function sh(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ur(h,p,m,u);g.type=b,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ch(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uh(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new oo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oo([0,2,0,0,2,0],2));let d=new ld({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _c(u,d),p=new tp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lr(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:x,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wl(t,n),a===!0&&(l.format=A,l.type=w)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dh=new or,fh=new wl(1,1),ph=new Tl(1),mh=new ur,hh=new t,gh=new Sl,_h=[],vh=[],yh=new Float32Array(16),bh=new Float32Array(9),xh=new Float32Array(4);function Sh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_h[i];if(a===void 0&&(a=new Float32Array(i),_h[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ch(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Th(e,t){let n=vh[t];n===void 0&&(n=new Int32Array(t),vh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2fv(this.addr,t),wh(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ch(n,t))return;e.uniform3fv(this.addr,t),wh(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4fv(this.addr,t),wh(n,t)}}function rg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;xh.set(r),e.uniformMatrix2fv(this.addr,!1,xh),wh(n,r)}}function ig(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;bh.set(r),e.uniformMatrix3fv(this.addr,!1,bh),wh(n,r)}}function ag(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;yh.set(r),e.uniformMatrix4fv(this.addr,!1,yh),wh(n,r)}}function og(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2iv(this.addr,t),wh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3iv(this.addr,t),wh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4iv(this.addr,t),wh(n,t)}}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2uiv(this.addr,t),wh(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3uiv(this.addr,t),wh(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4uiv(this.addr,t),wh(n,t)}}function mg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mg(fh):dh,n.setTexture2D(t||a,i)}function gg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hh,i)}function _g(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mg(ph):gh,n.setTextureCube(t||a,i)}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mh,i)}function yg(e,t){e.uniform1fv(this.addr,t)}function bg(e,t){let n=Sh(t,this.size,2);e.uniform2fv(this.addr,n)}function xg(e,t){let n=Sh(t,this.size,3);e.uniform3fv(this.addr,n)}function Sg(e,t){let n=Sh(t,this.size,4);e.uniform4fv(this.addr,n)}function Cg(e,t){let n=Sh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wg(e,t){let n=Sh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tg(e,t){let n=Sh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Eg(e,t){e.uniform1iv(this.addr,t)}function e_(e,t){e.uniform2iv(this.addr,t)}function t_(e,t){e.uniform3iv(this.addr,t)}function n_(e,t){e.uniform4iv(this.addr,t)}function r_(e,t){e.uniform1uiv(this.addr,t)}function i_(e,t){e.uniform2uiv(this.addr,t)}function a_(e,t){e.uniform3uiv(this.addr,t)}function o_(e,t){e.uniform4uiv(this.addr,t)}function s_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i),o;Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mg(fh):dh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function c_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hh,a[e])}function l_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i),o;Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mg(ph):gh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function u_(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mh,a[e])}var d_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Eh;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return rg;case 35675:return ig;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return sg;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}(t.type)}},f_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return yg;case 35664:return bg;case 35665:return xg;case 35666:return Sg;case 35674:return Cg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return r_;case 36294:return i_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return u_}}(t.type)}},p_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},m_=/(\w+)(\])?(\[|\.)?/g;function h_(e,t){e.seq.push(t),e.map[t.id]=t}function g_(e,t,n){let r=e.name,i=r.length;for(m_.lastIndex=0;;){let a=m_.exec(r),o=m_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){h_(n,l===void 0?new d_(s,e,t):new f_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new p_(s),h_(n,e)),n=e}}}var __=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);g_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function v_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var y_=37297,b_=0,x_=new H;function S_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var C_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},w_=new V;function T_(e){return e!==``}function E_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function n1(e){return e.replace(t1,r1)}function r1(e,t){let n=em[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n1(n)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a1(e){return e.replace(i1,o1)}function o1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var c1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l1={302:`ENVMAP_MODE_REFRACTION`},u1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T_).join(`
`)).length>0&&(g+=`
`)):(h=[s1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T_).join(`
`),g=[s1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:em.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=C_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,em.colorspace_pars_fragment,function(e,t){let n=function(e){Cn._getMatrix(x_,Cn.workingColorSpace,e);let t=`mat3( ${x_.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(w_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${w_.x.toFixed(4)}, ${w_.y.toFixed(4)}, ${w_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T_).join(`
`)),o=n1(o),o=E_(o,n),o=e1(o,n),s=n1(s),s=E_(s,n),s=e1(s,n),o=a1(o),s=a1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=v_(i,i.VERTEX_SHADER,v),x=v_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=S_(i,b,`vertex`),n=S_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new __(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,y_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f1=0,p1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m1(e),t.set(e,n)),n}},m1=class{constructor(e){this.id=f1++,this.code=e,this.usedTimes=0}};function h1(e,t,n,r,i,a){let o=new Sr,s=new p1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,P=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:P,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dm[t];n=ad.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_1),r.length>1&&r.sort(t||v1),i.length>1&&i.sort(t||v1)}}}function b1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y1,e.set(t,[i])):n>=r.length?(i=new y1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new xi};break;case`SpotLight`:n={position:new V,direction:new V,color:new xi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new xi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new xi,groundColor:new xi};break;case`RectAreaLight`:n={color:new xi,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var S1=0;function C1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w1(e){let t=new x1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(C1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=S1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T1(e){let t=new w1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T1(e),t.set(n,[a])):r>=i.length?(a=new T1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`,n0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],r0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],i0=new U,a0=new V,o0=new V;function s0(e,t,n){let r=new yl,i=new B,a=new B,o=new sr,s=new dd,l=new fd,u={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new xo;g.setAttribute(`position`,new ro(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _c(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],p=u.shadow;if(p===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(i.x,i.y,{format:N,type:x,minFilter:d,magFilter:d,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new wl(i.x,i.y,b),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c}else u.isPointLight?(p.map=new tm(i.x),p.map.depthTexture=new Tl(i.x,y)):(p.map=new lr(i.x,i.y),p.map.depthTexture=new wl(i.x,i.y,y)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=d,p.map.depthTexture.magFilter=d):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,s);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a0.setFromMatrixPosition(u.matrixWorld),e.position.copy(a0),o0.copy(e.position),o0.add(n0[t]),e.up.copy(r0[t]),e.lookAt(o0),e.updateMatrixWorld(),n.makeTranslation(-a0.x,-a0.y,-a0.z),i0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(i0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,u,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}S=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(i.x,i.y,{format:N,type:x}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c0(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new sr().fromArray(te),ie=new sr().fromArray(ne);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+ee-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l0(e,t,n,r,i,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):wt(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:Cn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){P(e.target)}function ie(e){ae(e.target)}function P(e){e.removeEventListener(`dispose`,re),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(t){t.removeEventListener(`dispose`,ie),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,a){let o=r.get(t);t.version>0&&o.__version!==t.version?function(t,a,o){if(a.image.length!==6)return;let s=me(t,a),c=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let l=r.get(c);if(c.version!==l.__version||s===!0){n.activeTexture(e.TEXTURE0+o);let t=Cn.getPrimaries(Cn.workingColorSpace),r=a.colorSpace===``?null:Cn.getPrimaries(a.colorSpace),u=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=a.isCompressedTexture||a.image[0].isCompressedTexture,f=a.image[0]&&a.image[0].isDataTexture,p=[];for(let e=0;e<6;e++)!d&&!f?p[e]=D(a.image[e],!0,i.maxCubemapSize):p[e]=f?a.image[e].image:a.image[e],p[e]=we(a,p[e]);let h=p[0],g=m.convert(a.format,a.colorSpace),_=m.convert(a.type),v=j(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,b=l.__version===void 0||s===!0,x=c.dataReady,S=N(a,h),C;if(pe(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(v=M(a.format===A,a.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(d){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=p[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=a.mipmaps,y&&b){C.length>0&&S++;let t=Te(p[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(f){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,p[t].width,p[t].height,g,_,p[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,p[t].width,p[t].height,0,g,_,p[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,p[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,p[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(a)&&a.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),l.__version=c.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}(o,t,a):n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture,e.TEXTURE0+a)}let ue={[a]:e.REPEAT,[o]:e.CLAMP_TO_EDGE,[s]:e.MIRRORED_REPEAT},de={[c]:e.NEAREST,[l]:e.NEAREST_MIPMAP_NEAREST,[u]:e.NEAREST_MIPMAP_LINEAR,[d]:e.LINEAR,[f]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=c,s=s!==1003&&s!==1006&&a.mipmaps.length>0?l:c),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,a,o){let s=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(s=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(s=e.TEXTURE_3D);let c=me(t,a),l=a.source;n.bindTexture(s,t.__webglTexture,e.TEXTURE0+o);let u=r.get(l);if(l.version!==u.__version||c===!0){if(n.activeTexture(e.TEXTURE0+o),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=a.colorSpace===``?null:Cn.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let r=D(a.image,!1,i.maxTextureSize);r=we(a,r);let d=m.convert(a.format,a.colorSpace),f=m.convert(a.type),p=j(a.internalFormat,d,f,a.normalized,a.colorSpace,a.isVideoTexture);pe(s,a);let h,g=a.mipmaps,_=a.isVideoTexture!==!0,v=u.__version===void 0||c===!0,y=l.dataReady,x=N(a,r);if(a.isDepthTexture)p=M(a.format===A,a.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,p,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,p,r.width,r.height,0,d,f,null));else if(a.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,f,h.data):n.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,d,f,h.data);a.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,p,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(a,r,d,f)):n.texImage2D(e.TEXTURE_2D,0,p,r.width,r.height,0,d,f,r.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],a.format!==1023){if(d!==null){if(_){if(y){if(a.layerUpdates.size>0){let r=wp(h.width,h.height,a.format,a.type);for(let i of a.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,d,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,d,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,p,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,d,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,p,h.width,h.height,r.depth,0,d,f,h.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],a.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,f,h.data):n.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,d,f,h.data):d===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,d,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,h.data)}}else if(a.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,r.width,r.height,r.depth),y){if(a.layerUpdates.size>0){let t=wp(r.width,r.height,a.format,a.type);for(let i of a.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,d,f,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,d,f,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,r.width,r.height,r.depth,0,d,f,r.data)}else if(a.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,p,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,d,f,r.data)):n.texImage3D(e.TEXTURE_3D,0,p,r.width,r.height,r.depth,0,d,f,r.data);else if(a.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,p,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,p,t,i,0,d,f,null),t>>=1,i>>=1}}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,o;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(a),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{o=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Te(g[0]);n.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,d,f,h):n.texImage2D(e.TEXTURE_2D,t,p,d,f,h);a.generateMipmaps=!1}else if(_){if(v){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,d,f,r)}else n.texImage2D(e.TEXTURE_2D,0,p,d,f,r);O(a)&&a.mipmapsAutoUpdate===!0&&ee(s),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function _e(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=j(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,Se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let l=s.__webglTexture,u=Se(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)Ce(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ie),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),pe(l,o),_e(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&ee(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):P(t))}C.clear(),b.clear()}}function u0(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cd({vertexShader:d0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _c(new Tu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,h=typeof XRWebGLBinding<`u`,g=new p0,_={},v=t.getContextAttributes(),b=null,x=null,S=[],C=[],T=new B,E=null,D=null,O=new ep;O.viewport=new sr;let j=new ep;j.viewport=new sr;let M=[O,j],N=new sp,te=null,ne=null;function re(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}te=null,ne=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new gi,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new gi,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new gi,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,P),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?A:k,a=v.stencil?w:y);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new lr(d.textureWidth,d.textureHeight,{format:ee,type:m,depthTexture:new wl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new lr(f.framebufferWidth,f.framebufferHeight,{format:ee,type:m,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),N.near=j.near=O.near=t,N.far=j.far=O.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,O.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(e){return _[e]};let oe=null,se=new Tp;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=M[n];o===void 0&&(o=new ep,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new El,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},h0=new U,g0=new H;g0.set(-1,0,0,0,1,0,0,0,1);function _0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,id(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function v0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b0=null,x0=class{constructor(e={}){let{canvas:t=function(){let e=wt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=m}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let b=g,T=new Set([ne,te,M]),E=new Set([m,y,_,w,S,C]),D=new Uint32Array(4),O=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,j=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=_t;let ue=0,de=0,fe=null,pe=-1,me=null,he=new sr,ge=new sr,_e=null,ve=new xi(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new sr(0,0,be,xe),Ee=new sr(0,0,be,xe),et=!1,tt=new yl,nt=new xl,rt=!1,it=!1,at=new U,ot=new V,st=new sr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,ht,gt,vt,yt,bt,xt,St,Tt,en,tn,nn,rn,an,on,sn,cn,ln,z,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),R(`WebGLRenderer: `+e.message),e}function dn(){ft=new rh(F),ft.init(),ln=new u0(F,ft),pt=new vm(F,ft,e,ln),I=new c0(F,ft),pt.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),se=F.createFramebuffer(),ce=F.createFramebuffer(),le=F.createFramebuffer(),mt=new oh(F),ht=new g1,gt=new l0(F,ft,I,ht,pt,ln,mt),vt=new nh(P),yt=new Ep(F),z=new gm(F,yt),bt=new ih(F,yt,mt,z),xt=new ch(F,bt,yt,z,mt),on=new sh(F,pt,gt),nn=new ym(ht),St=new h1(P,vt,ft,pt,z,nn),Tt=new _0(P,ht),en=new b1,tn=new E1(ft),an=new hm(P,vt,I,xt,v,c),rn=new s0(P,xt,pt),un=new v0(F,mt,pt,I),sn=new _m(F,ft,mt),cn=new ah(F,ft,mt),mt.programs=St.programs,P.capabilities=pt,P.extensions=ft,P.properties=ht,P.renderLists=en,P.shadowMap=rn,P.state=I,P.info=mt}b!==1009&&(ie=new uh(b,t.width,t.height,s,r,i));let fn=new m0(P,F);function pn(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),ae=!0}function mn(){Et(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;dn(),mt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function hn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=ht.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),ht.remove(e)}(t)}function B(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=fn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){fn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=T.has(t)}if(e){let e=fe.texture.type,t=E.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferuiv(F.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,F.clearBufferiv(F.COLOR,0,O))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),ie!==null&&ie.dispose(),an.dispose(),en.dispose(),tn.dispose(),gt.dispose(),ht.dispose(),vt.dispose(),xt.dispose(),bt.dispose(),z.dispose(),un.dispose(),St.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,vn),fn.removeEventListener(`sessionend`,yn),H.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?P.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Cn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||s,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ht.get(r),S=A.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;nn.setState(r,e,t)}let C=!1,w=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==S.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?C=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?C=!0:b.vertexAlphas===f&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,b.__version=r.version);let T=b.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=ht.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):er(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,T,b));let E=!1,D=!1,O=!1,k=T.getUniforms(),j=b.uniforms;if(I.useProgram(T.program)&&(O=D=E=!0),r.id!==pe&&(pe=r.id,D=!0),E||me!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(F,`projectionMatrix`,e.projectionMatrix),k.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&k.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,O=D=!0)}if(b.needsLights&&(S.state.sunShadowMap.length>0&&k.setValue(F,`sunShadowMap`,S.state.sunShadowMap,gt),S.state.directionalShadowMap.length>0&&k.setValue(F,`directionalShadowMap`,S.state.directionalShadowMap,gt),S.state.spotShadowMap.length>0&&k.setValue(F,`spotShadowMap`,S.state.spotShadowMap,gt),S.state.pointShadowMap.length>0&&k.setValue(F,`pointShadowMap`,S.state.pointShadowMap,gt)),i.isSkinnedMesh){k.setOptional(F,i,`bindMatrix`),k.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(F,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(k.setOptional(F,i,`batchingTexture`),k.setValue(F,`batchingTexture`,i._matricesTexture,gt),k.setOptional(F,i,`batchingIdTexture`),k.setValue(F,`batchingIdTexture`,i._indirectTexture,gt),k.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(F,`batchingColorTexture`,i._colorsTexture,gt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&on.update(i,n,T),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(b0===null&&(b0=new rl(y0,16,16,N,x),b0.name=`DFG_LUT`,b0.minFilter=d,b0.magFilter=d,b0.wrapS=o,b0.wrapT=o,b0.generateMipmaps=!1,b0.needsUpdate=!0),b0)),D){if(k.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,O),a&&r.fog===!0&&Tt.refreshFogUniforms(j,a),Tt.refreshMaterialUniforms(j,r,Se,xe,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}__.upload(F,tr(b),j,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(__.upload(F,tr(b),j,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(F,`center`,i.center),k.setValue(F,`modelViewMatrix`,i.modelViewMatrix),k.setValue(F,`normalMatrix`,i.normalMatrix),k.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,T),un.bind(n,T)}}return T}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let f=n.drawRange,p=n.attributes.position,m=f.start*u,h=(f.start+f.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;z.setup(i,r,c,n,l);let _,v=sn;if(l!==null&&(_=yt.get(l),(v=cn).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=ht.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),A=tn.get(n),A.init(t),re.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),oe!==null&&oe.updateLights(A.state.lightsArray),it=this.localClippingEnabled,(rt=nn.init(this.clippingPlanes,it))===!0&&nn.setGlobalState(this.clippingPlanes,t),oe!==null&&rn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];B(o,n,t,e),r.add(o)}else B(i,n,t,e),r.add(i)}}),A=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ht.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){H.stop()}function yn(){H.start()}let H=new Tp;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=xt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,st.z,s,t)}}else a.visible&&k.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),rt===!0&&nn.setGlobalState(P.clippingPlanes,n),r&&I.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?x:m,minFilter:p,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ve),(ye=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),lt&&an.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),rt===!0&&nn.setGlobalState(P.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),P.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ct);let r=ht.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=St.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,P),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=__.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=ht.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=ht.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}H.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&H.setContext(self),this.setAnimationLoop=function(e){_n=e,fn.setAnimationLoop(e),e===null?H.stop():H.start()},fn.addEventListener(`sessionstart`,vn),fn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(P,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,fe),A=tn.get(e,re.length),A.init(t),A.state.textureUnits=gt.getTextureUnits(),re.push(A),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,Ct,t.reversedDepth),it=this.localClippingEnabled,rt=nn.init(this.clippingPlanes,it),k=en.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,P.sortObjects)}bn(e,t,0,P.sortObjects),k.finish(),oe!==null&&oe.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(Ce,we),(lt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&an.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&nn.beginShadows();let i=A.state.shadowsArray;if(rn.render(i,e,t),rt===!0&&nn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);lt&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),lt&&an.render(e),xn(k,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),z.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(A=re[re.length-1],gt.setTextureUnits(A.state.textureUnits),rt===!0&&nn.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=ht.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ht.get(e.texture).__webglTexture=t,ht.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ht.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=ht.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(he),I.scissor(ge),I.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,ht.get(e.texture).__webglTexture,ht.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ht.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ht.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?ht.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(he),I.scissor(ge),I.setScissorTest(_e),i){let r=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ht.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ht.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ht.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ln.convert(u),ln.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ht.get(e),r=ht.get(t),h=ht.get(n.__renderTarget),g=ht.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ht.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ht.has(e)){let n=ht.get(e),r=ht.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ce),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){ht.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,I.reset(),z.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},S0={type:`change`},C0={type:`start`},w0={type:`end`},T0=new Ts,E0=new ns,ev=Math.cos(70*gn.DEG2RAD),tv=new V,nv=2*Math.PI,rv={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},iv=1e-6,av=class extends Cp{constructor(e,t=null){super(e,t),this.state=rv.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:ou.ROTATE,MIDDLE:ou.DOLLY,RIGHT:ou.PAN},this.touches={ONE:su.ROTATE,TWO:su.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new _n,this._lastTargetPosition=new V,this._quat=new _n().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sp,this._sphericalDelta=new Sp,this._scale=1,this._panOffset=new V,this._rotateStart=new B,this._rotateEnd=new B,this._rotateDelta=new B,this._panStart=new B,this._panEnd=new B,this._panDelta=new B,this._dollyStart=new B,this._dollyEnd=new B,this._dollyDelta=new B,this._dollyDirection=new V,this._mouse=new B,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sv.bind(this),this._onPointerDown=ov.bind(this),this._onPointerUp=cv.bind(this),this._onContextMenu=hv.bind(this),this._onMouseWheel=dv.bind(this),this._onKeyDown=fv.bind(this),this._onTouchStart=pv.bind(this),this._onTouchMove=mv.bind(this),this._onMouseDown=lv.bind(this),this._onMouseMove=uv.bind(this),this._interceptControlDown=gv.bind(this),this._interceptControlUp=_v.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=rv.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(S0),this.update(),this.state=rv.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tv.copy(t).sub(this.target),tv.applyQuaternion(this._quat),this._spherical.setFromVector3(tv),this.autoRotate&&this.state===rv.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=nv:n>Math.PI&&(n-=nv),r<-Math.PI?r+=nv:r>Math.PI&&(r-=nv),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(tv.setFromSpherical(this._spherical),tv.applyQuaternion(this._quatInverse),t.copy(this.target).add(tv),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=tv.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new V(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new V(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=tv.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(T0.origin.copy(this.object.position),T0.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(T0.direction))<ev?this.object.lookAt(this.target):(E0.setFromNormalAndCoplanarPoint(this.object.up,this.target),T0.intersectPlane(E0,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>iv||8*(1-this._lastQuaternion.dot(this.object.quaternion))>iv||this._lastTargetPosition.distanceToSquared(this.target)>iv?(this.dispatchEvent(S0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?nv/60/60*this.autoRotateSpeed:nv/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tv.setFromMatrixColumn(t,0),tv.multiplyScalar(-e),this._panOffset.add(tv)}_panUp(e,t){this.screenSpacePanning===!0?tv.setFromMatrixColumn(t,1):(tv.setFromMatrixColumn(t,0),tv.crossVectors(this.object.up,tv)),tv.multiplyScalar(e),this._panOffset.add(tv)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;tv.copy(r).sub(this.target);let i=tv.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nv*this._rotateDelta.x/t.clientHeight),this._rotateUp(nv*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(nv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-nv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(nv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-nv*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nv*this._rotateDelta.x/t.clientHeight),this._rotateUp(nv*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new B,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ov(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function sv(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function cv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(w0),this.state=rv.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function lv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ou.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=rv.DOLLY;break;case ou.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=rv.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=rv.ROTATE}break;case ou.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=rv.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=rv.PAN}break;default:this.state=rv.NONE}this.state!==rv.NONE&&this.dispatchEvent(C0)}function uv(e){switch(this.state){case rv.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case rv.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case rv.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function dv(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===rv.NONE&&(e.preventDefault(),this.dispatchEvent(C0),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(w0))}function fv(e){this.enabled!==!1&&this._handleKeyDown(e)}function pv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case su.ROTATE:if(this.enableRotate===!1){this.state=rv.NONE;break}this._handleTouchStartRotate(e),this.state=rv.TOUCH_ROTATE;break;case su.PAN:if(this.enablePan===!1){this.state=rv.NONE;break}this._handleTouchStartPan(e),this.state=rv.TOUCH_PAN;break;default:this.state=rv.NONE}break;case 2:switch(this.touches.TWO){case su.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=rv.TOUCH_DOLLY_PAN;break;case su.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=rv.TOUCH_DOLLY_ROTATE;break;default:this.state=rv.NONE}break;default:this.state=rv.NONE}this.state!==rv.NONE&&this.dispatchEvent(C0)}function mv(e){switch(this._trackPointer(e),this.state){case rv.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case rv.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case rv.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case rv.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=rv.NONE}}function hv(e){this.enabled!==!1&&e.preventDefault()}function gv(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function _v(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var vv=`
uniform sampler2D caraT;
uniform vec4 parp, mira, boca;
uniform float ojoK;

vec4 rasgo( vec2 p ) {
  vec2 uv = ( vec2( p.x, -p.y ) + vec2( 320., 112. ) ) / vec2( 640., 300. );
  return texture2D( caraT, clamp( uv, 0., 1. ) );
}

void cara( inout vec3 col, inout float propia, inout vec3 luz ) {
  if ( vQ.z < 35. ) return;
  vec2 p = vQ.xy;
  float aa = max( fwidth( p.x ), fwidth( p.y ) ) + .1;
  if ( p.y > -98. && abs( p.x ) > 55. ) {
    float lado = sign( p.x );
    vec2 centro = vec2( lado * 158., 2. );
    p = centro + ( p - centro ) / ojoK;
    float x = ( abs( p.x ) - 158. ) / 92.;
    float apertura = clamp( ( parp.x + parp.y - parp.z - parp.w ) / 144., 0., 1. );
    float arco = sqrt( max( 0., 1. - x * x ) );
    float cierre = -16. - 13. * arco + 4. * x;
    float arriba = mix( cierre, 24. + 85. * arco, apertura );
    float abajo = mix( cierre, -96., sqrt( apertura ) );
    float dentro = smoothstep( abajo - aa, abajo + aa, p.y ) *
                   ( 1. - smoothstep( arriba - aa, arriba + aa, p.y ) ) * smoothstep( .02, .11, apertura );
    vec4 arte = rasgo( p - clamp( mira.xy * .22, vec2( -5. ), vec2( 5. ) ) );
    float k = arte.a * dentro;
    col = mix( col, arte.rgb, k );
    propia = max( propia, .92 * k );

    float linea = 1. - smoothstep( 1.1, 2.4 + aa, abs( p.y - arriba ) );
    linea *= ( 1. - smoothstep( .42, .88, apertura ) ) *
             ( 1. - smoothstep( .83, 1.01, abs( x ) ) );
    col *= 1. - .67 * linea;
  } else if ( p.y < -98. && abs( p.x ) < 118. ) {
    vec4 labio = rasgo( p );
    col = mix( col, labio.rgb, labio.a );
    propia = max( propia, .54 * labio.a );
    float ancho = mix( 33., 64., boca.z );
    float x = abs( p.x ) / ancho;
    float altura = 3. + 35. * boca.x;
    float borde = -134. - 4. * smoothstep( .12, .9, x );
    float y = ( p.y - borde ) / altura;
    float abertura = 1. - smoothstep( .94, 1.06, length( vec2( x, y + .51 ) ) );
    abertura *= smoothstep( .07, .25, boca.x ) * ( 1. - smoothstep( -.24, -.11, y ) );
    vec3 interior = mix( vec3( .027, .003, .006 ), vec3( .32, .048, .066 ), smoothstep( -.45, -1.4, y ) );
    col = mix( col, interior, abertura );
    propia = max( propia, .71 * abertura );
  }
}
`,yv=`./`;async function bv(e){let[t,n,r]=await Promise.all([fetch(yv+e+`/forma.json?v=1b9040a1`).then(e=>e.json()),fetch(yv+e+`/forma.bin?v=1b9040a1`).then(e=>e.arrayBuffer()),fetch(yv+e+`/sitio.json?v=1b9040a1`).then(e=>e.json())]);return{D:t,b:n,S:r}}function xv({D:e,b:t,S:n},r=()=>!0){let i=e.trozos.filter(r),a=i.reduce((e,t)=>e+t.v,0),o=i.reduce((e,t)=>e+t.i,0),s=new Float32Array(a*3),c=new Int8Array(a*4),l=new Uint16Array(a*2),u=new Uint8Array(a*4),d=new Uint8Array(a*4),f=new Int8Array(a*4),p=new Uint8Array(a),m=[],h=new Uint32Array(a),g=new(a>65535?Uint32Array:Uint16Array)(o),_=0,v=0,y=new Map;{let t=0;for(let n of e.trozos)y.set(n,t),t+=n.v}for(let e of i){s.set(new Float32Array(t,e.p,e.v*3),_*3);let r=new Int8Array(t,e.r,e.v*3);for(let t=0;t<e.v;t++)c[(_+t)*4]=r[t*3],c[(_+t)*4+1]=r[t*3+1],c[(_+t)*4+2]=r[t*3+2];{let r=new Uint16Array(t,e.u,e.v*2),[i,a,o,s]=n[e.n];for(let t=0;t<e.v;t++)l[(_+t)*2]=i*65535+r[t*2]*o,l[(_+t)*2+1]=a*65535+r[t*2+1]*s}u.set(new Uint8Array(t,e.hi,e.v*4),_*4),d.set(new Uint8Array(t,e.hw,e.v*4),_*4),f.set(new Int8Array(t,e.f,e.v*4),_*4),p.set(new Uint8Array(t,e.c,e.v),_);let i=new Uint16Array(t,e.t,e.i);for(let t=0;t<e.i;t++)g[v+t]=i[t]+_;for(let t=0;t<e.v;t++)m.push(e.n),h[_+t]=y.get(e)+t;_+=e.v,v+=e.i}let b=new xo;return b.setAttribute(`position`,new ro(s,3)),b.setAttribute(`normal`,new ro(c,4,!0)),b.setAttribute(`uv`,new ro(l,2,!0)),b.setAttribute(`skinIndex`,new ro(u,4)),b.setAttribute(`skinWeight`,new ro(d,4,!0)),b.setAttribute(`pelo`,new ro(f,4)),b.setIndex(new ro(g,1)),Object.assign(b.userData,{zona:m,junta:p,de:h}),b}var Sv=new U;new _n,new V,new V,new V;var Cv=class{constructor(e){this.lista=[],this.por={},this.rep={};let t=e.huesos.map(e=>new _n().setFromRotationMatrix(new U().set(e.g[0],e.g[3],e.g[6],0,e.g[1],e.g[4],e.g[7],0,e.g[2],e.g[5],e.g[8],0,0,0,0,1)));e.huesos.forEach((n,r)=>{let i=new nl;i.name=n.n;let a=n.p;if(a>=0){let o=e.huesos[a].o,s=t[a].clone().invert();i.position.set(n.o[0]-o[0],n.o[1]-o[1],n.o[2]-o[2]).applyQuaternion(s),i.quaternion.copy(s).multiply(t[r]),this.lista[a].add(i)}else i.position.set(...n.o);this.lista.push(i),this.por[n.n]=i,this.rep[n.n]={p:i.position.clone(),q:i.quaternion.clone(),g:t[r],o:new V(...n.o)}}),this.raiz=this.lista[0],this.raiz.updateMatrixWorld(!0),this.esq=new ol(this.lista),this.inv=this.esq.boneInverses.map(e=>e.clone()),this.sitio=e.huesos.map(e=>this.rep[e.n].p.clone()),this.esc={};for(let t of e.huesos)this.esc[t.n]=new V(1,1,1);this.D=e}mide(e){this.D.huesos.forEach((t,n)=>{let r=this.rep[t.n].p.copy(this.sitio[n]);t.p>=0&&r.multiply(this.esc[this.D.huesos[t.p].n]),t.n===`cadera`&&(r.y=e),this.por[t.n].position.copy(r),this.esq.boneInverses[n].copy(this.inv[n]).premultiply(Sv.makeScale(this.esc[t.n].x,this.esc[t.n].y,this.esc[t.n].z))})}},wv=`
varying vec3 vViewPosition; varying vec3 vQ; float sombra = 1.; uniform float mugre; uniform sampler2D barroT;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float n = dot( geometryNormal, directLight.direction ), d = saturate( ( n + .45 ) / 1.45 ); d = d * d * ( 3. - 2. * d ) * mix( mix( 1., sombra, SOMBRA ), 1., smoothstep( .10, - .30, n ) * .6 );
  float b = pow( 1. - saturate( dot( geometryNormal, geometryViewDir ) ), 3. ) * saturate( n * .7 + .45 ) * mix( .35, 1., sombra );
  reflectedLight.directDiffuse += directLight.color * ( d * BRDF_Lambert( material.diffuseColor ) + b * .30 * BRDF_Lambert( mix( material.diffuseColor, vec3( 1., .80, .48 ), .55 ) ) );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) { reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor ); }
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
vec3 h( float r, float g, float b ) { return pow( vec3( r, g, b ) / 255., vec3( 2.2 ) ); }
void ensucia( inout vec3 c, vec2 uv ) {
  if ( mugre < .01 ) return; float m = texture2D( barroT, uv ).r, u = 1. - mugre, k = smoothstep( u, u + .05, m ), borde = smoothstep( u + .20, u + .03, m ), e = clamp( - dFdy( m ) / max( fwidth( vQ.x ) + fwidth( vQ.y ) + fwidth( vQ.z ), .05 ) * 55., - 1., 1. );
  float g = sin( vQ.x * .13 + sin( vQ.y * .09 ) * 2. ) * sin( vQ.y * .15 + sin( vQ.z * .11 ) * 2. ); vec3 b = mix( h( 122., 86., 56. ), h( 84., 56., 36. ), borde * .8 ) * ( 1. + .10 * g + .42 * e ); c = mix( c, c * h( 226., 206., 186. ), .5 * mugre ); c = mix( c, b, k * .95 );
}
`,Tv=em.lights_fragment_begin.replace(`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap`,`sombra = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap`);Tv===em.lights_fragment_begin&&console.error(`la versión de Three.js cambió: la sombra no se puede separar`);var Ev=`
uniform sampler2D ojoT, cejaT; uniform vec4 parp, mira, boca, ceja; uniform vec3 camCab; uniform float rubor, ojoK;
float brillo( float a, float b, float x ) { return smoothstep( a, b, x ); }
void cara( inout vec3 col, inout float propia, inout vec3 luz ) {
  if ( vQ.z < 0. ) return; float lado = vQ.x < 0. ? - 1. : 1.; vec2 P = vec2( abs( vQ.x ), vQ.y ); float aa = max( fwidth( vQ.x ), fwidth( vQ.y ) ) * .8 + .05;
  { vec2 r = ( P - vec2( 205., - 94. ) ) / vec2( 52., 27. ); float q = exp( - dot( r, r ) * 1.6 ) * rubor; col = mix( col, col * vec3( 1.10, .70, .66 ) + vec3( .05, 0., 0. ), q ); }
  // ---------- ceja ----------
  { vec2 c = vec2( - P.x, P.y - ceja.x ) - vec2( - 150., 140. ); float s = sin( ceja.y ), k = cos( ceja.y ); c = vec2( k * c.x + s * c.y, - s * c.x + k * c.y ); vec2 u = vec2( c.x + 80., 54. - c.y ) / vec2( 160., 108. ); if ( all( greaterThan( u, vec2( .01 ) ) ) && all( lessThan( u, vec2( .99 ) ) ) ) col = mix( col, h( 62., 35., 25. ), textureLod( cejaT, u, log2( max( ( aa - .05 ) * 1.25 * float( textureSize( cejaT, 0 ).x ) / 160., 1. ) ) ).r * .95 ); }
  // ---------- ojo ----------
  vec2 p = ( P - vec2( 152., 2. ) ) / ojoK;
  if ( dot( p, p ) < 13000. ) {
    const vec2 R = vec2( 71.5, 65.5 ); vec2 k = p / R; float k0 = length( k ), k1 = length( k / R ), de = k0 * ( k0 - 1. ) / max( k1, 1e-4 ), u = clamp( 1. - k.x * k.x, 0., 1. );
    float ta = parp.x + parp.y * u - mira.w * p.x / 71., ba = parp.z + parp.w * u, sa = - 2. * p.x / ( R.x * R.x ), dt = ( p.y - ta ) / sqrt( 1. + pow( sa * parp.y - mira.w / 71., 2. ) ), db = ( ba - p.y ) / sqrt( 1. + pow( sa * parp.w, 2. ) ), d = max( de, max( dt, db ) );
    float abre = clamp( ( parp.x + parp.y - parp.z - parp.w ) / 110., 0., 1. ), cen = clamp( ( min( parp.x + parp.y, R.y ) + max( parp.z + parp.w, - R.y ) ) * .5, - 40., 40. ), arr = smoothstep( - 26., 30., p.y - cen * u ), fino = mix( .45, 1., smoothstep( 80., 40., abs( p.x ) ) );
    float gr = mix( 4.6, mix( 6.5, 14., abre ), arr ) * mix( fino, 1., abre ), linea = 1. - smoothstep( gr - aa, gr + aa, d ), dentro = ( 1. - smoothstep( - aa, aa, d ) ) * smoothstep( 1., 9., parp.x + parp.y - parp.z - parp.w );
    vec2 ab = vec2( 24., - 5. ), ap = p - vec2( 64., - 5. ); float t = clamp( dot( ap, ab ) / dot( ab, ab ), 0., 1. ), dw = length( ap - ab * t ) - mix( 7., 4.5, t ); linea = max( linea, 1. - smoothstep( - aa, aa, dw ) );
    ab = vec2( - 7., - 8. ); ap = p - vec2( - 61., - 37. ); t = clamp( dot( ap, ab ) / dot( ab, ab ), 0., 1. ); dw = length( ap - ab * t ) - mix( 6., 2.2, t ); linea = max( linea, ( 1. - smoothstep( - aa, aa, dw ) ) * step( .35, abre ) );
    col *= 1. - .22 * exp( - max( d - gr, 0. ) / 8. ) * step( 0., d ); col = mix( col, mix( h( 74., 38., 20. ), h( 20., 11., 9. ), arr ), linea );
    if ( dentro > .001 ) {
      float techo = min( ta - p.y, R.y * sqrt( u ) - p.y ); vec3 b = h( 250., 246., 247. ) * mix( vec3( .50, .43, .47 ), vec3( 1. ), smoothstep( - 2., 34., techo ) ) * mix( vec3( .62, .55, .64 ), vec3( 1. ), smoothstep( 74., 40., p.x ) );
      vec3 V = normalize( camCab - vQ ); vec2 par = V.xy / max( V.z, .4 ), q = vec2( p.x * lado, p.y ) + par * vec2( 7., 4. ), g = mira.xy + vec2( - lado * 11., 0. ), c = ( q - g ) / mira.z; vec2 uv = vec2( .5 + c.x / 128., .5 - c.y / 128. ); vec4 I = textureLod( ojoT, clamp( uv, 0., 1. ), log2( max( ( aa - .05 ) * 1.25 * float( textureSize( ojoT, 0 ).x ) / 128. / mira.z, 1. ) ) );
      float cae = mix( .42, 1., smoothstep( - 3., 26., techo ) ); b = mix( b * mix( .72, 1., smoothstep( 58., 72., length( c ) ) ), I.rgb * cae, I.a );
      vec2 hl = q - g * .9 - par * 4. - vec2( 23., 25.5 ); hl = vec2( .90 * hl.x + .43 * hl.y, - .43 * hl.x + .90 * hl.y ); float e = length( hl / vec2( 14., 11.8 ) ); float B = 1. - smoothstep( 1. - aa * .09, 1. + aa * .09, e ), halo = exp( - e * e * .55 ) * .22;
      float b2 = 1. - smoothstep( .8, 1.2, length( ( q - g - vec2( 27., - 27. ) ) / vec2( 5.2, 4.2 ) ) ); b += vec3( .35, .5, 1. ) * halo * I.a; b = mix( b, vec3( 1. ), max( B, b2 * .55 ) ); b += vec3( .9, .8, .8 ) * .35 * smoothstep( 5., 0., p.y - max( ba, - R.y * sqrt( u ) ) ) * ( 1. - I.a );
      col = mix( col, b, dentro ); propia = max( propia, dentro * .82 );
    }
  }
  // ---------- boca ----------
  if ( P.x < 150. && P.y < - 96. && P.y > - 300. ) {
    float x = P.x, W = 68. * boca.z, hc = boca.y > 0. ? mix( 14., 41., boca.y ) : mix( 14., - 24., - boca.y ), L = - 155.5 + ( x < 56. ? 18.5 * pow( 1. - x / 56., 2. ) : hc * pow( min( ( x - 56. ) / W, 1. ), 2. ) ) + boca.w * 5. * sin( vQ.x * .13 ) * smoothstep( 0., 20., x ), sl = x < 56. ? - 37. / 56. * ( 1. - x / 56. ) : 2. * hc * min( ( x - 56. ) / W, 1. ) / W, fin = 56. + W;
    float w = 88. * boca.z, H = 66. * boca.x, L0 = - 155.5 + hc * pow( clamp( ( w - 56. ) / W, 0., 1. ), 2. ), kx = clamp( x / w, 0., 1. ), bo = L0 - H * pow( max( 1. - pow( kx, 2.2 ), 0. ), .8 ), e = max( max( P.y - L, bo - P.y ), x - w ), f = max( fwidth( e ), aa ), hay = step( .02, boca.x ), dentro = ( 1. - smoothstep( - f * .6, f * .6, e ) ) * hay;
    float tl = mix( 4., 15., smoothstep( 1., .25, kx ) ) * min( 1., boca.x * 2.6 ), ll = max( max( bo - tl - P.y, P.y - bo ), x - w - 4. ), labio = ( 1. - smoothstep( - aa, aa, ll ) ) * hay;
    col = mix( col, col * vec3( .80, .72, .70 ), hay * .55 * exp( - max( bo - tl - P.y, 0. ) / 8. ) * step( P.y, bo ) * smoothstep( w - 6., w - 40., x ) );
    if ( dentro > .001 ) {
      float fondo = L0 - H; vec3 b = mix( h( 52., 16., 16. ), h( 138., 48., 45. ), smoothstep( - 4., 40., L - P.y ) * .9 ); vec2 tq = ( vec2( vQ.x - 3., P.y - fondo + 5. ) ) / vec2( 56., 39. ); float tr = length( tq ), len = 1. - smoothstep( .95, 1.02, tr );
      vec3 lc = mix( h( 236., 138., 126. ), h( 196., 84., 78. ), smoothstep( .1, 1., tr ) ); lc *= 1. - .28 * exp( - pow( ( vQ.x - 3. ) / 3.2, 2. ) ) * smoothstep( - .1, .5, tq.y ); lc += vec3( .28, .16, .15 ) * exp( - pow( ( tq.y - .12 ) / .10, 2. ) - pow( ( abs( tq.x ) - .30 ) / .22, 2. ) ); b = mix( b, lc, len );
      float bd = L0 - H * pow( max( 1. - pow( 47. * boca.z / w, 2.2 ), 0. ), .8 ), dy = ( P.y - bd + 3. ) / 19., dx = abs( x - 47. * boca.z ) / 9.; float di = max( dx + dy * .96 - 1., - dy ); b = mix( b, mix( h( 250., 240., 220. ), h( 205., 178., 150. ), smoothstep( - .2, .9, ( x - 47. * boca.z ) / 9. ) ), 1. - smoothstep( - .05, .05, di ) );
      col = mix( col, b, dentro ); propia = max( propia, dentro * .35 );
    }
    col = mix( col, mix( h( 38., 18., 14. ), h( 122., 88., 78. ), .8 * exp( - pow( ( P.y - bo + tl * .55 ) / 2.2, 2. ) ) * smoothstep( .75, .1, kx ) ), labio );
    float dl = abs( P.y - L ) / sqrt( 1. + sl * sl ), gl = mix( 3.4, 2.2, smoothstep( 40., fin, x ) ), pasa = length( vec2( max( x - fin, 0. ), P.y - L ) ); float li = 1. - smoothstep( gl - aa, gl + aa, x > fin ? pasa : dl ); float fl = ( 1. - smoothstep( 2.1 - aa, 2.1 + aa, x ) ) * step( - 139., P.y ) * step( P.y, - 104. ); col = mix( col, h( 92., 46., 36. ), fl * .9 );
    vec2 cr = vec2( x - fin - 1., P.y - ( - 155.5 + hc ) ); float pl = ( 1. - smoothstep( 1.5, 4.2, abs( cr.x + cr.y * .45 ) ) ) * smoothstep( 15., 5., abs( cr.y ) ) * .55 * max( boca.y, 0. ); col = mix( col, h( 96., 56., 42. ), pl ); col = mix( col, h( 46., 23., 17. ), li );
  }
}
`,ey=`uniform float hoci, mele; vec3 infla( vec3 p, vec3 n ) { vec3 d = ( p * 1270. - vec3( 0., 330., 60. ) ) / vec3( 230., 210., 220. ), e = ( p * 1270. - cab - vec3( 0., - 118., 262. ) ) / vec3( 175., 150., 150. ); return ( n * panza * exp( - dot( d, d ) * 1.2 ) + vec3( 0., 0., hoci ) * exp( - pow( dot( e, e ), 1.5 ) ) ) / 1270.; }`,ty=`vAlto = ( modelMatrix * vec4( transformed, 1. ) ).y;`,ny=`varying float vAlto; uniform vec4 fulgor;
void enciende( inout vec3 c, vec3 n, vec3 v, vec3 q ) {
  if ( fulgor.z < .002 ) return; float o = .016 * sin( q.x * .045 + fulgor.w * 5. ) + .012 * sin( q.z * .06 - fulgor.w * 4. ), a = vAlto + o - fulgor.x, b = vAlto + o - fulgor.y, f = 1. - abs( dot( n, normalize( v ) ) ), l = smoothstep( .025, - .025, a ) * smoothstep( .025, - .025, b );
  vec3 e = mix( mix( vec3( 1., .66, .26 ), vec3( 1., .90, .60 ), smoothstep( - .7, .8, n.y + n.x * .3 ) ), vec3( 1., .99, .94 ), smoothstep( .25, .95, f ) + .10 * sin( vAlto * 26. - fulgor.w * 7. ) ); c = mix( c, e, l * fulgor.z ) + vec3( 1., .74, .30 ) * ( exp( - abs( a ) * 34. ) + exp( - abs( b ) * 34. ) ) * fulgor.z;
}
`;function ry(e,t,{cara:n=!1,mechon:r=!1,caraPropia:i}={}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vQ; varying float vAlto; uniform vec3 cab; uniform float panza; ${ey}${r?` attribute vec4 sale, rumbo, mec, tinte; uniform vec4 brazoId; uniform vec2 pega; varying vec4 vTinte; varying float vT, vR, vS, vN;`:``}`),e.vertexShader=r?e.vertexShader.replace(`#include <begin_vertex>`,`float cor = mec.z * ( skinIndex.x == brazoId.x || skinIndex.x == brazoId.y ? pega.x : skinIndex.x == brazoId.z || skinIndex.x == brazoId.w ? pega.y : 1. ), da = normalize( transformedNormal ).z, crece = mix( cor, 1., smoothstep( .80, .22, da ) ) / 127000.; { vec3 q = position * 1270. - cab; crece *= 1. + mele * smoothstep( 120., 230., abs( q.x ) ) * smoothstep( 60., - 70., q.y ) * smoothstep( - 270., - 215., q.y ); } vec3 transformed = position + infla( position, normal ) + sale.xyz * crece; vTinte = tinte; vT = mec.x; vR = mec.y; vS = mec.w * 2. - 1.; vN = rumbo.w;`):e.vertexShader.replace(`#include <begin_vertex>`,`vec3 transformed = position + infla( position, normal );`),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`${r?`vec4 mvPosition = modelViewMatrix * vec4( transformed, 1. ); vec3 lado = cross( ( modelViewMatrix * skinMatrix * vec4( rumbo.xyz, 0. ) ).xyz, mvPosition.xyz ); mvPosition.xyz += lado / max( length( lado ), 1e-6 ) * sale.w * crece; gl_Position = projectionMatrix * mvPosition;`:`#include <project_vertex>`}
vQ = position * 1270. - cab; ${ty}`),r&&(e.vertexShader=e.vertexShader.replace(`#include <shadowmap_vertex>`,`#ifdef USE_SHADOWMAP
 worldPosition.xyz += normalize( mat3( modelMatrix ) * objectNormal ) * .022;
#endif
#include <shadowmap_vertex>`));let a=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,`#define SOMBRA ${n?`.38`:`.85`}
`+wv+ny+(n?i??Ev:``)).replace(`#include <lights_fragment_begin>`,Tv);r&&(a=a.replace(`#include <common>`,`#include <common>
varying vec4 vTinte; varying float vT, vR, vS, vN; float azar( float a ) { return fract( sin( a * 91.345 ) * 47453.5453 ); }`).replace(`#include <normal_fragment_begin>`,`float faceDirection = 1.; vec3 normal = normalize( vNormal ), nonPerturbedNormal = normal;`)),a=a.replace(`#include <map_fragment>`,`${r?`vec4 tx = texture2D( map, vMapUv, .6 ); diffuseColor.rgb = mix( tx.rgb, pow( vTinte.rgb, vec3( 2.2 ) ), vTinte.a ); if ( vN > .5 ) { float lock = step( 20., vN ), n = vN - lock * 20., c = ( vS * .5 + .5 ) * n, i = min( floor( c ), n - 1. ), e = azar( i + vR * 57. + 1. ), l = mix( mix( .62, .88, lock ), 1., e ), g = .62 * ( 1. - pow( clamp( vT / l, 0., 1. ), mix( 1.6, 4., lock ) ) ) * smoothstep( - .04, .26, vT - .10 * azar( i + vR * 11. + 3. ) ); float fw = fwidth( c ), a = clamp( ( g - abs( c - i - .5 ) ) / max( fw, 1e-4 ) + .5, 0., 1. ) * step( vT, l ); diffuseColor.a *= mix( a, smoothstep( 1., .45, vT ) * smoothstep( 1.05, .7, abs( vS ) ), smoothstep( .30, .75, fw ) ); diffuseColor.rgb *= mix( 1., mix( .84, 1.14, azar( i + vR * 31. + 7. ) ), max( vT, lock ) ); } diffuseColor.rgb *= mix( .95, 1.05, vT );`:`diffuseColor *= texture2D( map, vMapUv, - .4 );`}
float propia = ${r?`step( .9, vTinte.a ) * .8`:`0.`}; vec3 luz = vec3( 0. ); ensucia( diffuseColor.rgb, vMapUv ); ${n?`cara( diffuseColor.rgb, propia, luz );`:``}`),a=a.replace(`#include <opaque_fragment>`,`outgoingLight = mix( outgoingLight, diffuseColor.rgb * mix( .82, 1., sombra ), propia ) + luz; enciende( outgoingLight, normal, vViewPosition, vQ );
#include <opaque_fragment>`),e.fragmentShader=a},e.customProgramCacheKey=()=>`piel`+ +n+ +r+(i?`-propia`:``),e}var iy=`
varying vec2 vTela; varying vec4 vE; uniform sampler2D selloT; uniform vec4 selloR, quien; uniform vec3 ribete, hilo, visera, frente;
void teje( inout vec3 c ) {
  float parte = floor( vE.y * 5.1 + .5 ), borde = vE.x * 255., aa = max( fwidth( vTela.x ), fwidth( vTela.y ) ); vec2 t = vTela; bool gorra = quien.x > .5;
  float acanala = .5 + .5 * sin( t.x * 6.2832 / 9. ), fino = smoothstep( 6., 2., aa );
  if ( gorra && parte < .5 && quien.y > .5 && abs( t.x ) < 172. - t.y * .28 ) c = frente * ( .97 + .05 * sin( t.x * 1.6 ) * sin( t.y * 1.6 ) * fino );
  bool cinta = borde < vE.w * 255.;      // cuello, puños, cintura y vuelta del bajo
  if ( parte > .5 && parte < 1.5 && cinta ) c = mix( ribete, ribete * mix( .70, 1.16, acanala ), quien.z > .5 ? fino : fino * .25 );
  if ( gorra && parte > 1.5 ) c = ( parte > 2.5 ? ribete : visera * mix( .72, 1., smoothstep( 0., 22., t.y ) ) ) * ( 1. + .06 * sin( t.x * 1.6 ) * sin( t.y * 1.6 ) * fino );
  if ( parte > 3.5 && cinta ) c = quien.w > .5 ? mix( c, vec3( .62, .70, .82 ), .45 ) : c * .86;
  { vec2 k = ( t - selloR.xy ) / ( selloR.zw - selloR.xy ); if ( all( greaterThan( k, vec2( .004 ) ) ) && all( lessThan( k, vec2( .996 ) ) ) && ! cinta && parte < 1.5 ) { vec4 z = texture2D( selloT, k ); c = mix( c, z.rgb / max( z.a, .01 ), z.a ); } }
  // costuras: la de cada borde y, en la gorra, las que juntan los gajos
  float g = max( 1.5, aa * .55 ), p = 0., s = 0.; if ( parte < .5 || parte > 3.5 && cinta ) { float d = abs( borde - 13. ); s = 1. - smoothstep( g * .7, g * 1.5, d ); p = s * smoothstep( .18, .30, abs( fract( t.x / 13. ) - .5 ) ); }
  if ( parte > 1.5 && parte < 2.5 ) { float d = abs( mod( borde, 15. ) - 9. ); s = ( 1. - smoothstep( g * .6, g * 1.3, d ) ) * step( borde, 45. ); p = s * smoothstep( .18, .30, abs( fract( t.x / 13. ) - .5 ) ); }
  if ( gorra && parte < .5 ) { float w = 240., d = abs( mod( t.x + 120., w ) - w * .5 ); c *= 1. - .30 * ( 1. - smoothstep( 1.5, 5., d ) ); }
  c = mix( c, c * .62, s * .55 ); c = mix( c, hilo, p * .85 );
}
`;function ay(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 telaUv; attribute vec4 borde; varying vec2 vTela; varying vec4 vE; varying vec3 vQ; varying float vAlto; uniform vec3 cab; uniform float panza, perna; ${ey}`).replace(`#include <begin_vertex>`,`vec3 transformed = position + infla( position, normal ); vTela = telaUv; if ( vTela.y < - 110. ) vTela.y = ( vTela.y + 110. ) * perna - 110.; vE = borde;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vQ = position * 1270. - cab; `+ty),e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,`#define SOMBRA .85
`+wv+ny+iy).replace(`#include <lights_fragment_begin>`,Tv).replace(`#include <map_fragment>`,`diffuseColor.rgb = texture2D( map, vTela / 160. ).rgb; teje( diffuseColor.rgb ); diffuseColor.rgb *= vE.z; ensucia( diffuseColor.rgb, vMapUv );`).replace(`#include <opaque_fragment>`,`enciende( outgoingLight, normal, vViewPosition, vQ );
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`tela`,e}var oy=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},sy=1270;function cy(e,{cubre:t=.9,extra:n=[],minimo:r=5,semilla:i=7,corto:a=()=>0,denso:o=()=>1}={}){let s=oy(i),c=e.attributes,l=c.position.array,u=c.normal.array,d=c.pelo.array,f=c.uv.array,p=c.skinIndex.array,m=c.skinWeight.array,h=e.index.array,g=e.userData.zona,_=e.userData.junta,v=[],y=e=>7+.34*e;for(let e=0;e<h.length;e+=3){let n=h[e],i=h[e+1],a=h[e+2],c=(d[n*4+3]+d[i*4+3]+d[a*4+3])/3;if(c<r)continue;let u=l[i*3]-l[n*3],f=l[i*3+1]-l[n*3+1],p=l[i*3+2]-l[n*3+2],m=l[a*3]-l[n*3],b=l[a*3+1]-l[n*3+1],x=l[a*3+2]-l[n*3+2],S=Math.hypot(f*x-p*b,p*m-u*x,u*b-f*m)*.5*sy*sy,C=Math.floor(S*t*o(g[n])*(1+_[n]/255*1.4)/(y(c)*c*.8)+s());for(;C--;){let e=s(),t=s();e+t>1&&(e=1-e,t=1-t),v.push([n,i,a,e,t])}}for(let e=v.length-1;e>0;e--){let t=Math.floor(s()*(e+1));[v[e],v[t]]=[v[t],v[e]]}let b=v.length*6+n.length*8*2,x=v.length*12+n.length*7*6,S=new Float32Array(b*3),C=new Int16Array(b*4),w=new Int8Array(b*4),T=new Int8Array(b*4),E=new Uint16Array(b*2),D=new Uint8Array(b*4),O=new Uint8Array(b*4),ee=new Uint8Array(b*4),k=new Uint8Array(b*4),A=new Uint32Array(x),j=new Uint32Array(v.length),M=0,N=0,te=0,ne=(e,t,n,r,i,a,o,c,l,{alza:u=.3,col:d,cor:f=0,seg:p=2,arco:m=0,cae:h=0,punta:g=!1,pelos:_=5,fino:v=.3})=>{let[y,b,x]=n,j=Math.hypot(y,b,x)||1;y/=j,b/=j,x/=j;let te=t[1]*x-t[2]*b,ne=t[2]*y-t[0]*x,re=t[0]*b-t[1]*y,ie=Math.hypot(te,ne,re)||1;te/=ie,ne/=ie,re/=ie;let P=M,ae=s()*255;for(let n=0;n<=p;n++){let s=n/p,A=s?r*(s*.97-.06*s*s):-r*.1,j=s?r*u*(1.7*s-.7*s*s)-h*r*s*s-.6:-1,N=r*m*s*s,ie=y*A+te*N+t[0]*j,P=b*A+ne*N+t[1]*j,oe=x*A+re*N+t[2]*j,se=.97-.12*s,ce=u*(1.7-1.4*s)-2*h*s,le=2*m*s,ue=y*se+te*le+t[0]*ce,de=b*se+ne*le+t[1]*ce,fe=x*se+re*le+t[2]*ce,pe=127/Math.hypot(ue,de,fe),me=i*.5*(1-(1-v)*s**1.4);for(let n of[-1,1])S[M*3]=e[0],S[M*3+1]=e[1],S[M*3+2]=e[2],C[M*4]=ie*100,C[M*4+1]=P*100,C[M*4+2]=oe*100,C[M*4+3]=me*n*100,w[M*4]=ue*pe,w[M*4+1]=de*pe,w[M*4+2]=fe*pe,w[M*4+3]=_,T[M*4]=t[0]*127,T[M*4+1]=t[1]*127,T[M*4+2]=t[2]*127,E[M*2]=a,E[M*2+1]=o,D.set(c,M*4),O.set(l,M*4),ee[M*4]=s*255,ee[M*4+1]=ae,ee[M*4+2]=f*255,ee[M*4+3]=n>0?255:0,d&&(k.set(d,M*4),g&&(k[M*4+3]=d[3]*s)),M++}for(let e=0;e<p;e++){let t=P+e*2;A[N++]=t,A[N++]=t+1,A[N++]=t+2,A[N++]=t+1,A[N++]=t+3,A[N++]=t+2}};for(let e of n)ne(e.p,e.n,e.d,e.l,e.w,e.uv[0]*65535,e.uv[1]*65535,e.si,e.sw,{alza:e.alza??.2,col:e.col,cor:1,seg:7,arco:e.arco??0,cae:e.cae??0,punta:!!e.punta,pelos:e.pelos?e.pelos+20:0,fino:e.fino??.25});let re=N;for(let[t,n,r,i,o]of v){let c=1-i-o,h=c>=i&&c>=o?t:i>=o?n:r;j[te++]=e.userData.de[h];let v=(e,a,s)=>e[t*a+s]*c+e[n*a+s]*i+e[r*a+s]*o,b=v(u,4,0),x=v(u,4,1),S=v(u,4,2),C=Math.hypot(b,x,S)||1;b/=C,x/=C,S/=C;let w=v(d,4,3)*(.75+s()*.6),T=(s()-.5)*.7,E=v(d,4,0),D=v(d,4,1),O=v(d,4,2),ee=x*O-S*D,k=S*E-b*O,A=b*D-x*E;ne([v(l,3,0),v(l,3,1),v(l,3,2)],[b,x,S],[E+ee*T,D+k*T,O+A*T],w,y(w)*(.8+s()*.4),v(f,2,0),v(f,2,1),p.subarray(h*4,h*4+4),m.subarray(h*4,h*4+4),{alza:.1+s()*.18,cor:Math.max(a(g[h]),_[h]/255),arco:(s()-.5)*.5,pelos:4+Math.floor(s()*3)})}let ie=new xo,P=(e,t,n,r)=>ie.setAttribute(e,new ro(t,n,r));return P(`position`,S,3),P(`normal`,T,4,!0),P(`uv`,E,2,!0),P(`skinIndex`,D,4),P(`skinWeight`,O,4,!0),P(`sale`,C,4),P(`rumbo`,w,4),P(`mec`,ee,4,!0),P(`tinte`,k,4,!0),ie.setIndex(new ro(A,1)),Object.assign(ie.userData,{fijo:re,total:N,paso:12,raiz:j,copete:n.map(e=>!!e.punta),tramo:42}),ie}var ly={tigre:[{id:`infante`,talla:1,cab:1,oreja:1,pecho:[1,1,1],cadera:[1,1,1],brazo:[1,1],mano:1,pierna:[1,1],pie:1,cola:[1,1],ojo:1,hocico:0,melena:0},{id:`adolescente`,talla:1.13,cab:.87,oreja:.98,pecho:[.9,1.06,.88],cadera:[.83,1.05,.84],brazo:[1.17,.88],mano:1.03,pierna:[1.52,.86],pie:1.04,cola:[.95,1.18],ojo:.93,hocico:14,melena:.1},{id:`adulto`,talla:1.25,cab:.8,oreja:.74,pecho:[1.12,1.12,1.04],cadera:[.92,1.1,.9],brazo:[1.2,1.08],mano:1.15,pierna:[1.68,1.02],pie:1.13,cola:[1.1,1.3],ojo:.81,hocico:34,melena:.65}],siames:[{id:`infante`,talla:1,cab:1,oreja:1,pecho:[1,1,1],cadera:[1,1,1],brazo:[1,1],mano:1,pierna:[1,1],pie:1,cola:[1,1],ojo:1,hocico:0,melena:0},{id:`adolescente`,talla:1.13,cab:.87,oreja:.98,pecho:[.9,1.06,.88],cadera:[.83,1.05,.84],brazo:[1.17,.88],mano:1.03,pierna:[1.52,.86],pie:1.04,cola:[.95,1.18],ojo:.93,hocico:14,melena:.1},{id:`adulto`,talla:1.25,cab:.8,oreja:.74,pecho:[1.12,1.12,1.04],cadera:[.92,1.1,.9],brazo:[1.2,1.08],mano:1.15,pierna:[1.68,1.02],pie:1.13,cola:[1.1,1.3],ojo:.81,hocico:34,melena:.65}],leon:[{id:`infante`,talla:1,cab:1,oreja:1,pecho:[1,1,1],cadera:[1,1,1],brazo:[1,1],mano:1,pierna:[1,1],pie:1,cola:[1,1],ojo:1,hocico:0,melena:0},{id:`adolescente`,talla:1.13,cab:.89,oreja:.94,pecho:[.94,1.07,.92],cadera:[.85,1.06,.87],brazo:[1.17,.93],mano:1.03,pierna:[1.46,.9],pie:1.05,cola:[1,1.12],ojo:.94,hocico:16,melena:.5},{id:`adulto`,talla:1.25,cab:.8,oreja:.81,pecho:[1.16,1.12,1.1],cadera:[.96,1.1,.96],brazo:[1.21,1.1],mano:1.12,pierna:[1.56,1.04],pie:1.12,cola:[1.07,1.24],ojo:.86,hocico:29,melena:1.55}],picozapato:[{id:`infante`,talla:1,cab:1,oreja:1,pecho:[1,1,1],cadera:[1,1,1],brazo:[1,1],mano:1,pierna:[1,1],pie:1,cola:[1,1],ojo:1,hocico:0,melena:0},{id:`adolescente`,talla:1.12,cab:.9,oreja:1,pecho:[1.02,1.04,.97],cadera:[.94,1.03,.94],brazo:[1.07,.96],mano:1.02,pierna:[1.24,.96],pie:1.04,cola:[1,1.12],ojo:.96,hocico:0,melena:0},{id:`adulto`,talla:1.25,cab:.8,oreja:1,pecho:[1.09,1.1,1.01],cadera:[1.02,1.07,.98],brazo:[1.13,.98],mano:1.06,pierna:[1.45,1.02],pie:1.09,cola:[1.04,1.21],ojo:.9,hocico:0,melena:0}],gatonegro:[{id:`infante`,talla:1,cab:1,oreja:1,pecho:[1,1,1],cadera:[1,1,1],brazo:[1,1],mano:1,pierna:[1,1],pie:1,cola:[1,1],ojo:1,hocico:0,melena:0},{id:`adolescente`,talla:1.13,cab:.89,oreja:.91,pecho:[.94,1.05,.91],cadera:[.89,1.04,.9],brazo:[1.13,.93],mano:1.02,pierna:[1.32,.93],pie:1.04,cola:[.95,1.04],ojo:.93,hocico:0,melena:0},{id:`adulto`,talla:1.25,cab:.8,oreja:.81,pecho:[1.02,1.1,.98],cadera:[.96,1.08,.96],brazo:[1.18,1.01],mano:1.07,pierna:[1.5,1],pie:1.1,cola:[1.02,1.08],ojo:.88,hocico:0,melena:0}]},uy=(e,t,n)=>Array.isArray(e)?e.map((e,r)=>uy(e,t[r],n)):typeof e==`number`?e+(t-e)*n:e,dy=(e,t=`tigre`)=>{let n=ly[t]??ly.tigre,r=Math.min(n.length-2,Math.max(0,Math.floor(e))),i=Math.min(1,Math.max(0,e-r)),a=n[r],o=n[r+1];return Object.fromEntries(Object.keys(a).map(e=>[e,uy(a[e],o[e],i)]))},fy=`./`,py={cola:.5},my={oreja:1.9,cabeza:1.35,brazo:.8,torso:.8,pierna:.8,pie:.5,cola:1.1},hy=class e{static async crea(t,n=`png`){let r=new pf,i=(e,n=!0)=>r.loadAsync(`${fy}${t}/${e}?v=1b9040a1`).then(e=>(e.flipY=!1,e.anisotropy=8,n&&(e.colorSpace=_t),e)),a=t===`gatonegro`?i(`cara.png`):void 0,[o,s,c,l,u,d]=await Promise.all([bv(t),i(`piel.`+n),i(`ojo.`+n),i(`ceja.png`,!1),i(`barro.png`,!1),a]);return new e(o,{piel:s,ojo:c,ceja:l,barro:u,cara:d},t)}constructor(e,t,n){this.id=n,this.iris=e.D.iris??1;let r=(...e)=>({value:new sr(...e)}),i=this.u={ojoT:{value:t.ojo},cejaT:{value:t.ceja},barroT:{value:t.barro},mugre:{value:0},cab:{value:new V(...e.D.cab)},camCab:{value:new V(0,0,3e3)},parp:r(76,0,-76,0),mira:r(0,0,1,0),boca:r(1,1,1,0),ceja:r(0,0,0,0),rubor:{value:0},panza:{value:0},fulgor:r(-1,9,0,0),ojoK:{value:1},perna:{value:1},hoci:{value:0},mele:{value:0},brazoId:r(...[`brazo_i`,`codo_i`,`brazo_d`,`codo_d`].map(t=>e.D.huesos.findIndex(e=>e.n===t))),pega:{value:new B(1,1)}};{let t=t=>Math.round(e.D.huesos.find(e=>e.n===t).o[1]*1270);this.K={pie:t(`pie_i`),pierna:t(`muslo_i`)-t(`pie_i`),cadera:t(`cadera`)-t(`muslo_i`),vientre:t(`pecho`)-t(`cadera`),pecho:t(`cabeza`)-t(`pecho`),ojos:Math.round(e.D.cab[1])-t(`cabeza`)}}t.cara&&(i.caraT={value:t.cara});let a=this.h=new Cv(e.D),o=this.g=new mi,s=(e,n)=>{let r=new tl(e,ry(new ud({map:t.piel}),i,n));return r.bind(a.esq,new U),r.frustumCulled=!1,r.castShadow=!n?.mechon,r.receiveShadow=!0,o.add(r),r};o.add(a.raiz),this.cuerpo=s(xv(e,e=>e.n!==`cabeza`)),this.cabeza=s(xv(e,e=>e.n===`cabeza`),{cara:!0,caraPropia:t.cara?vv:void 0}),this.pelo=s(cy(xv(e),{extra:e.D.extra,corto:e=>py[e]??0,denso:e=>my[e]??1}),{mechon:!0}),Object.assign(this.pelo.material,{side:2,alphaToCoverage:!0,blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:200,blendDstAlpha:201}),this.total=this.pelo.geometry.index.count,this.v=new V,this.edad=-1,this.crece(0)}crece(e){if(e===this.edad)return;this.edad=e;let t=this.F=dy(e,this.id),n=this.h.esc,r=this.u,i=(e,t,r=t,i=t)=>n[e].set(t,r,i),[a,o]=t.brazo,[s,c]=t.pierna,[l,u]=t.cola;i(`cadera`,...t.cadera),i(`pecho`,...t.pecho);for(let e of[`cabeza`,`quijada`,`hocico`])i(e,t.cab);for(let e of[`_i`,`_d`])i(`oreja`+e,t.oreja),i(`brazo`+e,a,o),i(`codo`+e,a,o),i(`mano`+e,t.mano),i(`muslo`+e,c,s,c),i(`rodilla`+e,c,s,c),i(`pie`+e,t.pie);for(let e=0;e<7;e++)i(`cola_`+e,l,l,u);let d=this.K;t.alto=d.pie*t.pie+d.pierna*s+d.cadera*t.cadera[1],this.h.mide(t.alto/1270),this.h.rep.hocico.p.z+=t.hocico*t.cab/1270,this.h.por.hocico.position.copy(this.h.rep.hocico.p),r.ojoK.value=t.ojo,r.perna.value=s,r.hoci.value=t.hocico,r.mele.value=t.melena,this.g.scale.setScalar(t.talla),t.cuello=t.alto+d.vientre*t.cadera[1]+d.pecho*t.pecho[1],t.ojos=(t.cuello+d.ojos*t.cab)/1270*t.talla,t.marco=t.talla,t.sube=t.ojos/.715,t.total=(t.cuello+550*t.cab)/1270*t.talla}esconde(e,t){this.bajo={piel:e,pelo:t}}tapa(e){if(e===(this.bits??0))return;this.bits=e;let{piel:t,pelo:n}=this.bajo;for(let n of[this.cuerpo,this.cabeza]){let r=n.geometry,i=r.userData,a=i.todo??=r.index.array.slice(),o=r.index.array,s=0;for(let n=0;n<a.length;n+=3)t[i.de[a[n]]]&t[i.de[a[n+1]]]&t[i.de[a[n+2]]]&e||(o[s++]=a[n],o[s++]=a[n+1],o[s++]=a[n+2]);r.index.needsUpdate=!0,r.setDrawRange(0,s)}let r=this.pelo.geometry,i=r.userData,a=i.todo??=r.index.array.slice(),o=r.index.array,s=0;i.fijo0??=i.fijo,i.copete.forEach((t,n)=>{t&&e&16||(o.set(a.subarray(n*i.tramo,(n+1)*i.tramo),s),s+=i.tramo)}),i.fijo=s;for(let t=0,r=i.fijo0;t<i.raiz.length;t++,r+=12)if(!(n[i.raiz[t]]&e)){for(let e=0;e<12;e++)o[s+e]=a[r+e];s+=12}i.total=s,r.index.needsUpdate=!0,this.cuanto(this.k??1)}cuanto(e){this.k=e;let t=this.pelo.geometry.userData;this.pelo.geometry.setDrawRange(0,t.fijo+Math.floor((t.total-t.fijo)*e/t.paso)*t.paso)}mira(e){let t=e=>gn.smoothstep(-this.v.set(1,0,0).applyQuaternion(this.h.por[e].quaternion).y,.5,.8);this.u.pega.value.set(t(`brazo_i`),t(`brazo_d`));let n=this.h.por.cabeza,r=this.h.rep.cabeza.o;this.g.updateMatrixWorld(!0),n.worldToLocal(this.v.copy(e.position)),this.v.divideScalar(this.F.cab),this.u.camCab.value.set((this.v.x+r.x)*1270,(this.v.y+r.y)*1270,(this.v.z+r.z)*1270).sub(this.u.cab.value)}},gy=new V,_y=new V,vy=new V,yy=new U,by=(e,t,n)=>(gy.fromArray(e),n<0&&(gy.x*=-1),gy.normalize(),_y.fromArray(t),n<0&&(_y.x*=-1),_y.negate().addScaledVector(gy,-_y.dot(gy)).normalize(),vy.crossVectors(gy,_y),new _n().setFromRotationMatrix(yy.makeBasis(gy,_y,vy))),xy=e=>(e.y*=-1,e.z*=-1,e);function Sy(e,t,n,r,i,{mano:a=r,nMano:o=i,nBrazo:s}={}){let c=t>0?`i`:`d`,l=by(n,s??i,t),u=by(r,i,t),d=by(a,o,t),f=t<0?xy:e=>e;return e[`brazo_`+c]=f(l.clone()),e[`codo_`+c]=f(l.clone().invert().multiply(u)),e[`mano_`+c]=f(u.clone().invert().multiply(d)),e}new xr;var{sin:Cy,cos:wy,PI:Ty,max:Ey,min:e2,abs:t2,floor:n2,sqrt:r2,exp:i2}=Math,a2=Ty/180,o2=1/1270,s2=2*Ty,c2=(e,t,n)=>(n=e2(1,Ey(0,(n-e)/(t-e))))*n*(3-2*n),G=(e,t,n,r,i)=>c2(t,n,e)*(1-c2(r,i,e)),K=(e,t,n=0)=>Cy((e*t+n)*s2),l2=(e,t)=>Ey(-t,e2(t,e)),q=(e,t,n)=>e+(t-e)*n,u2=(e,t,n)=>e.map((e,r)=>q(e,t[r],n)),d2=()=>({sitio:[0,0,0],alto:0,raiz:[0,0,0],cad:[0,0,0],pec:[0,0,0],cab:[0,0,0],quij:0,pies:[138,76,12,0,0,-138,76,12,0,0],colaY:[50,8,4,0,0,6,8],colaX:[4,-8,-22,-26,-18,10,24],ore:[0,0,0,0],parp:[76,0,-76,0],mira:[0,0,1,0],boca:[0,.4,.9,0],ceja:[0,0],rubor:0,panza:0,sigue:.6,ojos:1,barro:0,noche:0,globo:0,zzz:0,moscas:0,sacude:0,amor:0,anda:0,carne:0,mord:0,espuma:0,lluvia:0,salpica:0,brillo:0,confeti:0,luz:[0,0,0],halo:0,chispa:0,estalla:0,penumbra:0,sentada:0,brazos:null}),f2=[-8,30,-8,30],p2=[-12,-26,-12,-26],m2=(e,t,n)=>{let r={};return Sy(r,1,...t),Sy(r,-1,...n.map(e=>[-e[0],e[1],e[2]])),e.brazos=r,e},h2=(e,t,n)=>e.map((e,r)=>u2(e,t[r],n)),g2={paso:1.72,zancada:62,apoyo:.6},_2={feliz(e){let t=d2(),n=e%7.2,r=t2(K(e,.85)),i=G(n,4.4,4.75,6.5,6.9),a=Ey(0,n-4.75),o=a%.82,s=i>0&&a<1.64?Ey(0,o/.46*4*(1-o/.46))*+(o<.46):0,c=a<1.7?G(o,.44,.56,.6,.8)+G(n,4.5,4.7,4.72,4.8):0;if(t.sitio=[0,-10+9*r*(1-i)+74*s-26*c,0],t.alto=.012*(r-.5)*(1-i)+.035*(s>.02)*(1-s)-.045*c,t.raiz=[0,17,0],t.cad=[0,0,2.5*K(e,.85,.1)],t.pec=[-2-3*i,0,-7*(1-i)+3*K(e,.85)],t.cab=[-7-5*i,-9,q(13+5*K(e,.425),3*K(e,1.2),i)],s>0)for(let e of[0,5])t.pies[e+1]+=74*s,t.pies[e+3]=26*s**.5;let l=K(e,1.7)*.23,u=[[.86,-.42,.22],[.6+l,.74-t2(l)*.3,.28],[-.42,-.05,1]],d=[[.84,.3,.2],[.52+.06*K(e,2.4),.84,.22],[-.3,-.1,1]];return m2(t,h2(u,d,i),h2([[.24,-.95,.14],[-.62,-.13+.03*r,.77],[-.3,-.88,-.3]],d,i)),t.colaY=[78,8,6,4,0,8,12].map((t,n)=>t+(n?11:22)*K(e,1.7,-.09*n)),t.colaX=[0,-8,-30,-34,-20,14,34],t.parp=u2([76,0,-76,0],f2,Ey(G(n,1.9,2.05,3.1,3.25),G(n,4.7,4.8,6.4,6.6))),t.boca=[1,1,1,0],t.quij=2+2*r,t.ceja=[5+6*i,.05],t.rubor=.55,t.ore=[6,0,6,0],t.amor=i,t},hambre(e){let t=d2(),n=e%5.2,r=e*s2*.62,i=G(n,.5,.75,1.7,2.1),a=.07*wy(r),o=.075*Cy(r);return t.sitio=[3*K(e,.24),-20-3*i,0],t.raiz=[0,9,0],t.pec=[8+3*i,0,2*K(e,.24)],t.cab=[q(1,19,i),q(-3,-5,i),q(9+2*K(e,.3),2,i)],t.sigue=.7*(1-i),m2(t,[[.3,-.88,.34],[-.74+a,-.1+o,.66],[-.3,-.62,-.72]],[[.3,-.88,.34],[-.7-a,-.34-o,.62],[-.3,-.62,-.72]]),t.panza=9*i*Cy(e*s2*8.5)*(.5+.5*K(e,2.6))-5*(1-i)+3*K(e,.3),t.colaY=[46,6,4,0,0,4,6].map((t,n)=>t+5*K(e,.3,-.08*n)),t.colaX=[36,16,0,-10,-16,-14,-8],t.parp=u2([60,8,-72,0],[6,36,-76,0],i),t.mira=[0,-15*i,1.08,10+10*i],t.ojos=1-i,t.boca=[.1+.1*i,-.75,.62,.35*i],t.ceja=[10,.34],t.ore=[-20,8,-20,8],t.globo=G(n,1.9,2.3,9,9.1)+1-c2(.1,.5,n),e<1.9&&(t.globo=c2(.5,.9,e)),t},sucio(e){let t=d2(),n=e%6.4,r=G(n,.5,1,2.9,3.3),i=G(n,3.7,3.85,4.75,5.1),a=e*s2*5.2,o=G(n,5.1,5.3,5.9,6.3);t.sitio=[4*i*Cy(a),-12-12*i,0],t.raiz=[0,-6,0],t.cad=[0,6*i*Cy(a),0],t.pec=[q(3,7,i),15*i*Cy(a-.5),0],t.cab=[q(q(2,13,r),5,i),q(0,19,r)+25*i*Cy(a-1.2),q(q(-5,8,r),11*Cy(a-.9),i)],t.sigue=.6*(1-Ey(r,i));let s=.1*i*Cy(a),c=[[.8,-.58,.16],[.7,-.66,.28],[-.4,-.6,.55]];return m2(t,h2(h2(c,[[.56,-.62,.54],[.1,.44+.02*K(e,1.1),.89],[-.2,.72,-.66]],r),[[.74+s,-.66,.1],[.8+s,-.52,.2],[-.4,-.6,.3]],i),h2(c,[[.74-s,-.66,.1],[.8-s,-.52,.2],[-.4,-.6,.3]],i)),t.colaY=[58,8,4,0,0,8,10].map((t,n)=>t+5*K(e,.5,-.1*n)+16*i*Cy(a-1.6-n*.5)),t.colaX=[14,4,-14,-22,-18,0,14],t.parp=u2(u2([52,10,-64,6],[38,8,-58,8],r),p2,Ey(i,0)),t.mira=[13*r,-11*r,.96,-5+3*r],t.ojos=1-r,t.boca=[0,q(-.55,-.8,r),q(.78,.66,i),q(.9,1.2,r)],t.ceja=[q(-2,-8,r),q(.1,-.1,r)],t.ore=[-14-8*i,6+20*i*Cy(a),-14-8*i,6-20*i*Cy(a)],t.barro=1,t.moscas=1-.8*i,t.sacude=i,t.panza=-2+3*o,t},sueno(e){let t=d2(),n=e%9.4,r=Ey(G(n,.3,2.6,2.9,3.12),G(n,3.6,5.4,5.6,5.8)*.75),i=G(n,6.3,6.95,8.2,8.9),a=K(e,.21);t.sitio=[7*a*(1-i),-17-7*r+7*i,0],t.raiz=[0,6,0],t.cad=[0,0,-1.6*a],t.pec=[q(6+6*r,-9,i),0,2*a],t.cab=[q(q(4,27,r),-15,i),q(-3,2,r),q(5*a+7*r,4,i)],t.sigue=.35*(1-r)*(1-i);let o=[[.48,-.87,.06],[.3,-.94,.16],[-.72,-.12,.1]],s=[[.95,-.12,-.14],[.88,.46,.02],[.2,-.3,1]];return m2(t,h2(o,s,i),h2(o,s,i)),t.colaY=[40,10,8,6,4,4,6].map((t,n)=>t+2*K(e,.21,-.06*n)),t.colaX=[52,18,-8,-20,-18,-10,-8],t.parp=u2(u2([2,26,-72,0],p2,c2(.25,.8,r)),[-6,-22,-6,-22],i),t.mira=[0,-5*(1-i),1,15*(1-i)*(1-r)],t.ojos=.5,t.boca=[q(0,1,i),q(-.12,-.25,i),q(.52,.7,i),0],t.quij=17*i,t.ceja=[q(2,12,i),.24],t.ore=[-24+10*i,6,-24+10*i,6],t.noche=1,t.zzz=c2(.6,.95,r),t.panza=5*K(e,.21)+5*i,t},camina(e){let t=d2(),n=e*g2.paso,r=n*s2,i=g2.zancada,a=g2.apoyo;t.anda=1,t.raiz=[0,30,0],t.sitio=[7*Cy(r+.5),-17-7*wy(2*r-.5),0],t.alto=-.01*wy(2*r-.5),t.cad=[2,7*Cy(r+1.57),3.6*Cy(r+.5)],t.pec=[4,-13*Cy(r+1.57),-4.6*Cy(r+.5)],t.cab=[-5+1.8*wy(2*r-1.4),4*Cy(r+1.57),3.4*Cy(r+.2)],t.sigue=.5;for(let[e,r]of[[0,0],[5,.5]]){let o=((n+r)%1+1)%1,s,c=76,l;if(o<a){let e=o/a;s=i-2*i*e,l=-13*(1-c2(0,.18,e))+27*c2(.62,1,e),c+=30*c2(.62,1,e)+5*(1-c2(0,.18,e)),s+=14*c2(.62,1,e)}else{let e=(o-a)/(1-a);s=-i+14*(1-e)+2*i*(e*e*(3-2*e)),l=q(27,-13,c2(0,.8,e)),c+=q(30,5,e)+40*Cy(Ty*e2(1,e*1.05))}t.pies[e+1]=c,t.pies[e+2]=12+s,t.pies[e+3]=l}let o=e=>{let t=Cy(r+1.57+(e>0?Ty:0));return[[.62,-.76,.1+.46*t],[.34,-.62+.2*Ey(t,0),.55+.5*t],[-.8,-.3,.2]]};return m2(t,o(1),o(-1)),t.colaY=[56,8,6,2,0,8,12].map((e,t)=>e+(t?5:13)*Cy(r-t*.55)),t.colaX=[2,-8,-26,-30,-18,12,28].map((e,t)=>e+4*wy(2*r-t*.5)),t.boca=[.42+.1*wy(2*r),1,.92,0],t.quij=1.5,t.ceja=[4,.03],t.rubor=.35,t.ore=[2,0,2,0],t},tranquilo(e){let t=d2(),n=e%15,r=K(e,.13),i=G(n,3.6,4.4,6.2,7),a=G(n,9.5,10.3,12,12.8),o=G(n,7.6,7.9,8.8,9.2),s=Ey(i,a);t.sitio=[7*r,-11+2*K(e,.26),0],t.raiz=[0,9,0],t.cad=[0,0,-1.8*r],t.pec=[1-3*o,4*i-4*a,2.4*r],t.cab=[-1-5*i-10*o+3*a,25*i-24*a,3*r+5*i-5*a],t.sigue=.8*(1-Ey(s,o));let c=e=>[[.45,-.88,.12+.04*e],[.2,-.92,.32+.07*e],[-.72,-.12,.1]];return m2(t,c(K(e,.13,.1)),c(K(e,.13,.6))),t.colaY=[54,8,5,2,0,8,10].map((t,n)=>t+9*K(e,.42,-.08*n)),t.colaX=[6,-6,-22,-28,-18,12,28],t.parp=[70,6,-74,0],t.mira=[7*i-7*a,4*i,1,0],t.ojos=1-s,t.boca=[0,.85,.82,0],t.ceja=[2+5*o,.03],t.rubor=.22,t.ore=[4+7*s,0,4+7*s,0],t},aburrido(e){let t=d2(),n=e%8.6,r=G(n,.3,1.4,1.8,2.7),i=G(n,4.3,4.8,7.4,8),a=i*K(n-4.6,.8),o=G(n,1.9,2.8,3.4,4.6);t.sitio=[9*i,-19+10*r-6*o,0],t.raiz=[0,-9,0],t.cad=[0,0,2*i],t.pec=[6-8*r+3*o,0,-2.5*i],t.cab=[9-12*r+6*o+7*i,q(7,-7,i),q(8,-4,i)],t.sigue=.35*(1-i),t.pies[6]+=9*i,t.pies[7]+=24*i+30*a,t.pies[8]=-9*i,t.pies[9]=-8*i;let s=[[.36,-.93,.03+.07*i],[.12,-.97,.2],[-.72,-.12,.1]];return m2(t,s,s),t.colaY=[44,8,6,4,2,4,6].map((t,n)=>t+3*K(e,.23,-.08*n)),t.colaX=[46,14,-8,-18,-16,-8,-4],t.parp=[q(27,20,o),10,-70,0],t.mira=[-9*i,-9*i-3,1,6],t.ojos=.6*(1-i),t.boca=[.16*G(n,1.7,1.95,2.5,2.8),-.42,.5,0],t.ceja=[1+5*r,.2],t.ore=[-20,6,-20,6],t.panza=6*r,t},duerme(e){let t=d2(),n=K(e,.17);t.sitio=[0,-170+2*n,-6],t.raiz=[0,9,0],t.cad=[-5,0,0],t.pec=[10+1.6*n,0,2],t.cab=[17+2.4*n,3,10],t.sigue=0,t.ojos=0,t.pies=[132,58,186,-74,20,-132,58,186,-74,-20];let r=[[.4,-.88,.26],[-.34,-.66,.67],[-.62,.1,-.74]];return m2(t,r,r),t.colaY=[58,22,20,16,12,8,6],t.colaX=[34,4,-6,-8,-6,-4,-4],t.parp=p2,t.boca=[.05+.05*n,.35,.5,0],t.ceja=[0,.1],t.rubor=.25,t.ore=[-18,4,-18,4],t.noche=1,t.zzz=1,t.panza=7*n,t},come(e){let t=d2(),n=[1,1.95,2.9],r=Ey(...n.map(t=>G(e,t-.4,t-.1,t+.08,t+.36))),i=Ey(...n.map(t=>G(e,t-.34,t-.12,t-.03,t+.05))),a=G(e,1.1,1.3,3.75,3.95)*(1-r),o=K(e,3.1),s=G(e,.05,.5,3.7,4.05),c=c2(3.85,4.15,e);t.sitio=[0,-12+4*t2(K(e,1.55))*a+6*c,0],t.raiz=[0,9,0],t.pec=[2+5*r-3*c,0,3*K(e,.78)*a],t.cab=[2+10*r-2*a-5*c,-3*(1-r),6*K(e,.78)*a+5*c],t.sigue=.55*(1-r);let l=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]],u=[[.52,-.72,.46],[-.34,.2,.92],[-.92,.1,-.36]],d=[[.66,-.42,.62],[-.4,.74,.54],[-.93,-.02,-.36]],f=[[.3,-.88,.34],[-.74+.07*K(e,1.3),-.12+.07*K(e,1.3,.25),.66],[-.3,-.62,-.72]],p=h2(h2(l,u,s),d,r);return m2(t,h2(p,f,c),p),t.carne=G(e,.1,.5,3.7,3.95),t.mord=n.reduce((t,n)=>t+ +(e>n),0)+ +(e>3.6),t.parp=u2([72,4,-74,0],f2,Ey(a,c)),t.mira=[0,-10*(1-a),1.05,0],t.boca=[q(q(.12,.16+.14*o,a),1,Ey(i,.8*c)),.9,q(.85,1,i),0],t.quij=15*i+4*(1+o)*a+2*c,t.ceja=[5+4*i,.06],t.rubor=.3+.4*c,t.ore=[5,0,5,0],t.amor=G(e,3.9,4,4.6,4.8),t.panza=5*c,t.colaY=[66,8,6,3,0,8,12].map((t,n)=>t+(n?9:17)*K(e,1.5,-.09*n)),t.colaX=[2,-8,-28,-32,-18,14,32],t},bano(e){let t=d2(),n=G(e,.5,.9,3.3,3.7),r=G(e,3.4,3.8,4.9,5.2),i=G(e,5.15,5.3,5.95,6.2),a=e*s2*5.2,o=c2(6,6.35,e),s=K(e,2.3),c=K(e,2.3,.25),l=c2(-.35,.35,K(e,.38,.1));t.espuma=G(e,.15,1.5,3.8,5),t.lluvia=r,t.salpica=i,t.brillo=G(e,5.95,6.2,7.4,8),t.sitio=[5*s*n+4*i*Cy(a),-13-10*i+6*o,0],t.raiz=[0,6,0],t.cad=[0,6*i*Cy(a),0],t.pec=[2-5*r+5*i,15*i*Cy(a-.5),4*s*n],t.cab=[2*n-15*r-5*o,24*i*Cy(a-1.2),q(-8,8,l)*n+11*i*Cy(a-.9)+6*o],t.sigue=.3*(1-i);let u=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]],d=[[.66,-.26,.6],[-.3+.05*c,.87+.07*s,.36],[-.8,-.1,-.55]],f=[[.3,-.88,.34],[-.74+.09*s,-.12+.09*c,.66],[-.3,-.62,-.72]],p=[[.8,.1,.42],[.42+.05*s,.82,.34],[-.1,.4,.9]],m=[[.76+.1*i*Cy(a),-.64,.1],[.8,-.52,.2],[-.4,-.6,.3]],h=[[.76-.1*i*Cy(a),-.64,.1],[.8,-.52,.2],[-.4,-.6,.3]],g=[[.3,-.82,.5],[-.7,.26,.66],[-.5,.5,-.7]],_=(e,t)=>h2(h2(h2(h2(u,h2(d,f,e),n),p,r),t,i),g,o);return m2(t,_(l,m),_(1-l,h)),t.parp=u2(u2([70,6,-74,0],[-10,-20,-10,-20],Ey(n,i)),f2,Ey(r,o)),t.boca=[q(q(0,.75,r),.45,o),q(.5,1,Ey(r,o)),.88,0],t.quij=3*r,t.ceja=[2+5*r,.05],t.rubor=.3+.5*o,t.amor=o,t.ore=[-12*n-8*i,18*i*Cy(a),-12*n-8*i,-18*i*Cy(a)],t.colaY=[56,8,5,2,0,8,10].map((t,n)=>t+9*K(e,1.1,-.1*n)+16*i*Cy(a-1.6-n*.5)),t.colaX=[6,-4,-20,-28,-18,10,24],t},caricia(e){let t=d2(),n=G(e,0,.28,2.1,2.6),r=K(e,.85);t.sitio=[6*r*n,-11+9*n,0],t.raiz=[0,9,0],t.cad=[0,0,2*r*n],t.pec=[-3*n,0,-4*r*n],t.cab=[-7*n,0,12*r*n+2],t.sigue=.7;for(let e of[0,5])t.pies[e+1]+=17*n,t.pies[e+2]+=7*n,t.pies[e+3]=20*n;let i=[[.3,-.82,.5],[-.7,.26+.05*r,.66],[-.5,.5,-.7]],a=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]];return m2(t,h2(a,i,n),h2(a,i,n)),t.colaY=[70,8,6,4,0,8,12].map((t,n)=>t+(n?10:20)*K(e,1.6,-.09*n)),t.colaX=[0,-8,-30,-34,-20,14,34],t.parp=u2([72,4,-74,0],f2,n),t.boca=[.32*n,1,.95,0],t.ceja=[7*n,.06],t.rubor=.3+.7*n,t.ore=[-9*n,5*r*n,-9*n,-5*r*n],t.amor=n,t},cosquillas(e){let t=d2(),n=G(e,0,.16,1.9,2.4),r=K(e,4.1),i=K(e,1.05),a=[[.3,-.88,.34],[-.74,-.12,.66],[-.3,-.62,-.72]],o=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]];return t.sitio=[11*i*n,-13-8*n+6*t2(r)*n,0],t.raiz=[0,9,0],t.cad=[0,6*i*n,0],t.pec=[8*n,9*i*n,6*i*n],t.cab=[-9*n+2.5*r*n,0,10*i*n],t.sigue=.6,m2(t,h2(o,a,n),h2(o,a,n)),t.colaY=[70,8,6,4,0,8,12].map((t,n)=>t+(n?11:22)*K(e,2,-.09*n)),t.colaX=[0,-8,-30,-34,-20,14,34],t.parp=u2([72,4,-74,0],f2,n),t.boca=[n,1,1,0],t.quij=(6+4*r)*n,t.ceja=[9*n,.05],t.rubor=.3+.6*n,t.panza=8*r*n,t.ore=[8*n,0,8*n,0],t.amor=G(e,.6,.7,1.6,1.8),t},celebra(e){let t=d2(),n=[[.25,.52,78],[.95,.7,128],[1.85,.5,78],[2.45,.5,66]],r=0,i=G(e,0,.16,.18,.25);for(let[t,a,o]of n){let n=(e-t)/a;n>0&&n<1&&(r=4*o*n*(1-n)),i=Ey(i,G(e,t+a-.02,t+a+.06,t+a+.08,t+a+.17))}let a=360*c2(.98,1.62,e),o=G(e,.05,.3,3.1,3.6);if(t.sitio=[0,-10+r-26*i,0],t.alto=.03*e2(1,r/40)-.045*i,t.raiz=[0,12+(a>=359.9?0:a),0],t.pec=[-4*o,0,3*K(e,1.2)],t.cab=[-10*o,0,4*K(e,1.2)],r>0)for(let e of[0,5])t.pies[e+1]+=r,t.pies[e+3]=24*e2(1,r/40);let s=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]],c=[[.84,.3,.2],[.52+.08*K(e,2.4),.84,.22],[-.3,-.1,1]];return m2(t,h2(s,c,o),h2(s,c,o)),t.colaY=[78,8,6,4,0,8,12].map((t,n)=>t+(n?11:22)*K(e,1.9,-.09*n)),t.colaX=[0,-8,-30,-34,-20,14,34],t.parp=u2([76,0,-76,0],f2,G(e,.3,.45,1.7,1.9)),t.boca=[1,1,1,0],t.quij=4,t.ceja=[10,.05],t.rubor=.6,t.ore=[8,0,8,0],t.confeti=G(e,.15,.2,1.5,1.55),t.amor=G(e,1.6,1.7,3.2,3.3),t},juega(e){let t=d2(),n=t2(K(e,1.1)),r=K(e,.55),i=e=>h2([[.5,-.48,.72],[-.05,.3,.95],[-.2,-.8,.55]],[[.6,.22,.77],[.16,.8,.58],[0,-.55,.83]],.5+.5*e);return t.sitio=[9*r,-17+9*n,0],t.raiz=[0,4,0],t.cad=[0,0,2*r],t.pec=[2,8*r,3*r],t.cab=[-5,0,4*r],t.sigue=1,m2(t,i(r),i(-r)),t.colaY=[70,8,6,4,0,8,12].map((t,n)=>t+(n?10:18)*K(e,1.5,-.09*n)),t.colaX=[0,-8,-30,-34,-20,14,34],t.boca=[.55+.1*n,1,.95,0],t.quij=2,t.ceja=[9,.04],t.rubor=.35,t.ore=[10,0,10,0],t},crece(e){let t=d2(),n=G(e,.15,.6,1.5,2.1),r=G(e,1.8,3,5.9,7.1),i=G(e,7.3,7.7,8.5,9),a=c2(8.6,9.1,e),o=360*c2(2.5,5.7,e),s=K(e,.55),c=G(e,0,.3,1.2,1.9)*Cy(e*s2*7),l=G(e,6.95,7.1,7.12,7.35);if(t.luz=[c2(1,3,e),c2(6,7.7,e),c2(.9,1.2,e)*(1-c2(7.7,8,e))],t.halo=c2(.6,3.2,e)*(1-c2(6.1,7.6,e))*(.86+.14*K(e,1.25)),t.chispa=G(e,.3,1.4,5.4,6),t.estalla=c2(5.75,6.75,e),t.penumbra=.82*G(e,.2,1.8,7.2,8.8),t.sitio=[1.2*c,-12+(72+9*s)*r-16*l,0],t.alto=.018*r-.03*l,t.raiz=[0,9+(o>=359.9?0:o),0],t.pec=[4*n-7*r+5*i,0,2*s*r],t.cab=[15*n-13*r+14*i-7*a,10*n*Cy(e*2.6)+14*i*K(e-7.3,.8),3*s*r+4*a],t.sigue=.7*(1-Ey(n,r,i)),r>0)for(let e of[0,5])t.pies[e+1]+=(72+9*s)*r,t.pies[e+3]=26*r,t.pies[e]+=(e?1:-1)*14*r;let u=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]],d=[[.52,-.66,.54],[.02,.34+.03*K(e,.9),.94],[-.25,.8,-.55]],f=[[.9,-.36+.06*s,.16],[.88,.1+.1*s,.34],[-.1,.3,.95]],p=[[.84,.3,.2],[.52+.06*K(e,2.2),.84,.22],[-.3,-.1,1]],m=h2(h2(h2(u,d,Ey(n,i)),f,r),p,a);return m2(t,m,m),t.colaY=[60,8,6,4,0,8,12].map((t,n)=>t+(n?8:14)*K(e,.8+.6*a,-.09*n)),t.colaX=[4,-6,-24,-30,-18,14,32],t.parp=u2(u2([80,4,-78,0],p2,r),f2,a),t.mira=[0,-13*Ey(n,i),1.1,0],t.ojos=1-Ey(n,i),t.boca=[q(.3*Ey(n,i),1,a),q(.2,1,Ey(r*.6,a)),q(.55,1,a),0],t.quij=2*a,t.ceja=[11*Ey(n,i)+8*a,.1],t.rubor=.3+.4*a,t.ore=[8*n-6*r+8*a,0,8*n-6*r+8*a,0],t.amor=a,t},niega(e){let t=d2(),n=G(e,0,.2,1.4,1.8),r=[[.3,-.88,.34],[-.74,-.12,.66],[-.3,-.62,-.72]],i=[[.45,-.88,.12],[.2,-.92,.32],[-.72,-.12,.1]];return t.sitio=[0,-12,0],t.raiz=[0,9,0],t.pec=[-2*n,0,0],t.cab=[3*n,19*K(e,1.75)*n,0],t.sigue=.7,m2(t,h2(i,r,n),i),t.panza=7*n,t.parp=u2([70,6,-74,0],f2,n),t.boca=[0,.9,.82,0],t.ceja=[4,.05],t.rubor=.3,t}},v2=e=>{let t=e2(1,Ey(0,(e-3.1)/2.5));return Ey(0,e2(1,c2(0,1,t)+.2*Cy(t*3*s2)*Cy(t*Ty)))},y2=Object.keys(d2()).filter(e=>e!==`brazos`),b2=(e,t,n)=>{if(n>=1)return t;let r={};for(let i of y2)r[i]=Array.isArray(e[i])?e[i].map((e,r)=>q(e,t[i][r],n)):q(e[i],t[i],n);r.brazos={};for(let i in t.brazos)r.brazos[i]=e.brazos[i].clone().slerp(t.brazos[i],n);return r},x2=new xr,S2=(e,[t,n,r],i=`YXZ`)=>e.setFromEuler(x2.set(t*a2,n*a2,r*a2,i)),C2=()=>new V,w2=()=>new _n,T2=class{constructor(e,t){this.x=0,this.v=0,this.k=e,this.c=t}paso(e,t){return this.v+=(e-this.k*this.x-this.c*this.v)*t,this.x+=this.v*t,this.x}},E2=class{constructor(e){this.m=e,this.h=e.h.por,this.rep=e.h.rep,this.t=0,this.t0=0,this.cual=`feliz`,this.fun=1,this.pesta=2,this.cierra=0,this.giro=[0,0],this.ojo=[0,0],this.salto=[0,0,0],this.oi=new T2(210,11),this.od=new T2(210,11),this.co=new T2(60,7),this.q=w2(),this.q1=w2(),this.q2=w2(),this.q3=w2(),this.qc=w2(),this.v=C2(),this.a=C2(),this.b=C2(),this.K=C2(),this.u=C2(),this.p=C2(),this.cp=C2(),this.pasa=C2(),this.vy=0,this.H=[C2(),C2()],this.dm=[C2(),C2()],this.ds=[C2(),C2()],this.medidas(),this.P=_2.feliz(0),this.mugre=0,this.mugreFin=0,this.foco=null}medidas(){let{F:e,h:{esc:t}}=this.m;this.edad=this.m.edad;for(let[e,n]of[[0,1],[1,-1]])this.H[e].set(118*n,-10,4).multiply(t.cadera),this.dm[e].set(19*n,-110,8).multiply(t.muslo_i),this.ds[e].set(n,-104,0).multiply(t.rodilla_i);this.l1=this.dm[0].length(),this.l2=this.ds[0].length(),this.abre=(this.H[0].x+this.dm[0].x+this.ds[0].x)/138,this.zan=e.pierna[0],this.tob=76*e.pie,this.baja=(e.alto-130*e.cadera[1])/170;for(let e of[...this.dm,...this.ds])e.normalize()}pon(e,t=0,n=!1){(e!==this.cual||n)&&(this.desde=this.P,this.cual=e,this.t0=this.t-t,this.fun=0)}estado(e){return(this.m.id===`gatonegro`&&this.cual===`tranquilo`&&!(this.m.bits&15)?function(e){let t=_2.tranquilo(e),n=K(e,.26);t.sentada=1,t.sitio=[0,-173+2*n,-45],t.raiz=[0,0,0],t.cad=[-9,0,0],t.pec=[8,0,0],t.cab=[3,.24*t.cab[1],.25*t.cab[2]],t.sigue=0,t.ore=[0,0,0,0],t.pies=[172,62,47,-4,9,-172,62,47,-4,-9],t.colaX=[0,-2,-4,-9,-9,-32,-52],t.colaY=[-44+3*K(e,.29),-5,-2,-2,6,-3,-19];let r=[.04,-.86,.5],i=[-.13,-.91,.4],a=[0,-.35,-.94],o={mano:[0,-.61,.79],nMano:[0,-.96,-.24]};return t.brazos={},Sy(t.brazos,1,r,i,a,o),Sy(t.brazos,-1,[-r[0],...r.slice(1)],[-i[0],...i.slice(1)],a,o),t}:_2[this.cual])(e)}avanza(e,t){this.t+=e,this.fun=e2(1,this.fun+e/.55),this.mugre+=Ey(-e*.45,e2(e*.45,this.mugreFin-this.mugre)),this.edad!==this.m.edad&&this.medidas();let{F:n}=this.m,r=this.foco??t.position,i=this.t,a=this.estado(i-this.t0),o=this.fun*this.fun*(3-2*this.fun),s=this.P=b2(this.desde??a,a,o),c=this.h,l=this.rep,u=this.m,d=s.sitio[1]*(s.sitio[1]<0?this.baja:e2(this.baja,1.15)),f=S2(this.q,s.raiz),p=K(i,.32);c.raiz.quaternion.copy(f),c.raiz.scale.set(1+s.alto*-.5,1+s.alto,1+s.alto*-.5),c.raiz.position.set(s.sitio[0]*o2,d*o2,s.sitio[2]*o2),S2(c.cadera.quaternion,s.cad),S2(c.pecho.quaternion,[s.pec[0]-.8*p,s.pec[1],s.pec[2]]),c.pecho.position.copy(l.pecho.p),c.pecho.position.y+=2.2*p*o2;for(let e in s.brazos)c[e].quaternion.copy(s.brazos[e]);if(u.id===`gatonegro`)for(let e of[`i`,`d`]){let t=`brazo_`+e;c[t].position.copy(l[t].p);let r=e===`i`?1:-1;c[t].position.x-=r*28*n.pecho[0]*s.sentada*o2,c[t].position.y-=42*n.pecho[1]*s.sentada*o2,c[t].position.z+=46*n.pecho[2]*s.sentada*o2}if(u.bits&3)for(let e of[`_i`,`_d`]){let t=c[`brazo`+e].quaternion,n=this.v.set(1,0,0).applyQuaternion(this.q2.copy(t).multiply(c[`codo`+e].quaternion)).x;t.premultiply(this.q2.setFromAxisAngle(this.u.set(1,0,0),-8*a2*c2(.1,.5,-n)))}if(s.carne>.01&&this.edad>0)for(let e of[`_i`,`_d`])c[`brazo`+e].quaternion.premultiply(this.q2.setFromAxisAngle(this.u.set(1,0,0),-(this.edad<1?4*this.edad:4+6*(this.edad-1))*a2*s.carne));let m=this.q1.copy(f).multiply(c.cadera.quaternion).multiply(c.pecho.quaternion),h=this.v.copy(r);h.y-=n.ojos*.95,h.normalize().applyQuaternion(this.q2.copy(m).invert());let g=Math.atan2(h.x,h.z)/a2,_=-Math.asin(l2(h.y,1))/a2,v=1-c2(95,135,t2(g));g=l2(g,48)*v,_=l2(_,20)*v;let y=1-i2(-e*6);this.giro[0]+=(_-this.giro[0])*y,this.giro[1]+=(g-this.giro[1])*y,S2(c.cabeza.quaternion,[q(s.cab[0],s.cab[0]*.6+this.giro[0],s.sigue)+.6*p,q(s.cab[1],s.cab[1]*.3+this.giro[1],s.sigue),s.cab[2]]),c.quijada.quaternion.setFromAxisAngle(this.u.set(1,0,0),s.quij*a2);let b=this.q3.copy(m).multiply(c.cabeza.quaternion),x=this.v.copy(r);x.y-=n.ojos,x.normalize().applyQuaternion(this.q2.copy(b).invert()),i>this.salto[2]&&(this.salto=[(Math.random()-.5)*7,(Math.random()-.5)*4,i+.7+Math.random()*2.2]);let S=1-i2(-e*16),C=x.z>0?l2(x.x*58,17):0,w=x.z>0?l2(x.y*46,11):0;this.ojo[0]+=(C+this.salto[0]-this.ojo[0])*S,this.ojo[1]+=(w+this.salto[1]-this.ojo[1])*S,i>this.pesta+.22&&(this.pesta=i+(Math.random()<.18?.12:1.8+Math.random()*3.2));let T=i-this.pesta,E=T>0?G(T,0,.07,.1,.21):0,D=u.u,O=p2.map((e,t)=>q(s.parp[t],e,E));D.parp.value.fromArray(O),D.mira.value.set(s.mira[0]+this.ojo[0]*s.ojos,s.mira[1]+this.ojo[1]*s.ojos,s.mira[2]*u.iris,s.mira[3]*(1-E)),D.boca.value.fromArray(s.boca),D.ceja.value.set(s.ceja[0]-5*E,s.ceja[1],0,0),D.rubor.value=s.rubor,D.mugre.value=Ey(s.barro,this.mugre),D.panza.value=s.panza+3*p;{let[e,t,r]=s.luz,a=d*o2*n.talla;D.fulgor.value.set(a+q(-.1,n.total+.12,e),a+q(n.total+.16,-.16,t),r,i)}for(let[e,t,r]of[[0,`i`,1],[1,`d`,-1]]){let i=e*5,a=this.a.set(s.pies[i]*this.abre,this.tob+(s.pies[i+1]-76)*this.zan,12+(s.pies[i+2]-12)*this.zan),o=s.raiz[1];a.applyAxisAngle(this.u.set(0,1,0),o*a2),a.x-=s.sitio[0],a.y-=d,a.z-=s.sitio[2],a.applyQuaternion(this.q2.copy(f).invert()),a.y/=1+s.alto,a.y-=n.alto,a.applyQuaternion(this.q2.copy(c.cadera.quaternion).invert());let l=this.H[e],u=this.b.copy(a).sub(l),p=e2(u.length(),this.l1+this.l2-.6),m=u.normalize(),h=(this.l1**2+p*p-this.l2**2)/(2*p),g=r2(Ey(0,this.l1**2-h*h)),_=this.p.set(.22*r,0,1);_.addScaledVector(m,-_.dot(m)).normalize();let v=this.K.copy(m).multiplyScalar(h).addScaledVector(_,g),y=this.v.copy(m).multiplyScalar(p).sub(v).normalize();v.normalize();let b=c[`muslo_`+t].quaternion.setFromUnitVectors(this.dm[e],v),x=this.q2.setFromUnitVectors(this.ds[e],y);c[`rodilla_`+t].quaternion.copy(b).invert().multiply(x),this.qc.copy(f).multiply(c.cadera.quaternion).multiply(x).invert(),c[`pie_`+t].quaternion.copy(this.qc).multiply(S2(this.q2,[s.pies[i+3],s.raiz[1]+s.pies[i+4],0]))}u.g.updateMatrixWorld(!0);let ee=this.cp.setFromMatrixPosition(c.cabeza.matrixWorld),k=(ee.y-this.pasa.y)/Ey(e,.001),A=s.cab[2]+s.cab[1],j=l2((k-this.vy)/Ey(e,.001),30),M=l2((A-(this.lado??A))/Ey(e,.001),500);this.vy=k,this.lado=A,this.pasa.copy(ee);let N=e2(e,.02),te=this.oi.paso(-j*1.3*60+M*5,N),ne=this.od.paso(-j*1.3*60-M*5,N);this.tic=this.tic??3,i>this.tic+.3&&(this.tic=i+2.5+Math.random()*5);let re=G(i-this.tic,0,.06,.1,.28)*16;for(let[e,t,n,r]of[[`i`,s.ore[0],s.ore[1],te],[`d`,s.ore[2],s.ore[3],ne]])c[`oreja_`+e].quaternion.copy(l[`oreja_`+e].q).multiply(S2(this.q2,[l2(r,34)*.6+n,0,(e===`i`?1:-1)*(t+l2(r,34)*.5+(e===`i`?re:0))]));for(let e=0;e<7;e++)c[`cola_`+e].quaternion.copy(l[`cola_`+e].q).multiply(S2(this.q2,[s.colaX[e],s.colaY[e],0]));u.mira(t)}},e4=`./`,t4=e=>new xi(e),n4=2.3,r4=`
float hz( vec3 p ) { p = fract( p * .3183 + .1 ); p *= 17.; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float vz( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3. - 2. * f ); return mix( mix( mix( hz( i ), hz( i + vec3( 1., 0., 0. ) ), f.x ), mix( hz( i + vec3( 0., 1., 0. ) ), hz( i + vec3( 1., 1., 0. ) ), f.x ), f.y ), mix( mix( hz( i + vec3( 0., 0., 1. ) ), hz( i + vec3( 1., 0., 1. ) ), f.x ), mix( hz( i + vec3( 0., 1., 1. ) ), hz( i + vec3( 1. ) ), f.x ), f.y ), f.z ); }`,i4=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(e,t,n,r,i=r,a=r,o){let s=o??new V().subVectors(t,e).cross(new V().subVectors(n,e)).normalize();for(let[o,c]of[[e,r],[t,i],[n,a]])this.p.push(o.x,o.y,o.z),this.n.push(s.x,s.y,s.z),this.c.push(c.r,c.g,c.b)}bola(e,t,n,r,i=10,a=7,o=()=>1){let s=(s,c)=>{let l=s/i*2*Math.PI,u=c/a*Math.PI,d=new V(Math.sin(u)*Math.cos(l),Math.cos(u),Math.sin(u)*Math.sin(l)),f=o(d);return{v:new V(e.x+d.x*t.x*f,e.y+d.y*t.y*f,e.z+d.z*t.z*f),n:d,c:n.clone().lerp(r,d.y*.5+.5)}},c=e=>{this.p.push(e.v.x,e.v.y,e.v.z),this.n.push(e.n.x,e.n.y,e.n.z),this.c.push(e.c.r,e.c.g,e.c.b)};for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=s(t,e),r=s(t+1,e),i=s(t+1,e+1),o=s(t,e+1);e&&[n,r,i].forEach(c),e<a-1&&[n,i,o].forEach(c)}}geo(){let e=new xo;return e.setAttribute(`position`,new oo(this.p,3)),e.setAttribute(`normal`,new oo(this.n,3)),e.setAttribute(`color`,new oo(this.c,3)),e}},J=(e,t,n)=>new V(e,t,n),a4=J(0,1,0);function o4(e,t,n,r,i=6){let a=new i4,o=t4(`#6fa63f`),s=t4(t),c=t4(n),l=J(.006,.062,.004);a.tri(J(-.0028,-.004,0),J(.0028,-.004,0),l,o,o,o,a4),a.tri(J(0,-.004,-.0028),J(0,-.004,.0028),l,o,o,o,a4);let u=.021;for(let e=0;e<i;e++){let t=e/i*6.283,n=3.1416/i*.92,r=(e,n,r)=>J(l.x+Math.cos(t+e)*n,l.y+r,l.z+Math.sin(t+e)*n+0),o=r(0,.003,0),d=r(-n,u*.72,.004),f=r(n,u*.72,.004),p=r(-n*.45,u,.0055),m=r(n*.45,u,.0055);a.tri(o,f,d,c,s,s,a4),a.tri(d,f,m,s,s,s,a4),a.tri(d,m,p,s,s,s,a4)}return a.bola(J(l.x,l.y+.003,l.z),J(.0082,.006,.0082),t4(r),t4(r).lerp(t4(`#fff`),.35),7,4),a.geo()}function s4(e,t,n,r,i,a,o,s=34,c=21){let l=[];for(let e=0;e<r;e++){let t=e/r*6.283+o()*.7,i=e?n*.52:0;l.push([Math.cos(t)*i,e?(o()-.35)*n*.3:n*.16,Math.sin(t)*i,n*(e?.6+o()*.1:.84)])}let u=3*r;for(let e=0;e<u;e++){let t=1-(e+.5)/u*1.55,r=e*2.39996+o()*.5,i=Math.sqrt(1-t*t),a=n*(.86+o()*.1);l.push([Math.cos(r)*i*a,n*.1+t*a*.86,Math.sin(r)*i*a,n*(.34+o()*.12)])}let d=n*.055,f=e=>{let t=0;for(let n of l)t+=Math.exp(-(Math.hypot(e.x-n[0],(e.y-n[1])/.92,e.z-n[2])-n[3])/d);return-d*Math.log(t)},p=e=>{let t=n*2.2,r=J(0,0,0);for(let n=0;n<40;n++){let n=f(r.copy(e).multiplyScalar(t));if(n<1e-4)break;t-=n*.8}return r.copy(e).multiplyScalar(t)},m=n*.02,h=[];for(let e=0;e<=c;e++)for(let r=0;r<=s;r++){let o=(r%s+e%2*.5)/s*6.283,l=e/c*Math.PI,u=J(Math.sin(l)*Math.cos(o),Math.cos(l),Math.sin(l)*Math.sin(o)),d=p(u),g=J(f(J(d.x+m,d.y,d.z))-f(J(d.x-m,d.y,d.z)),f(J(d.x,d.y+m,d.z))-f(J(d.x,d.y-m,d.z)),f(J(d.x,d.y,d.z+m))-f(J(d.x,d.y,d.z-m))).normalize(),_=Math.min(1,Math.max(0,.5+f(d.clone().addScaledVector(g,n*.2))/(n*.2)*.62-.12)),v=Math.min(1,Math.max(0,.46+.4*g.y+.3*(d.y/n)*.5))*(.5+.5*_);h.push({v:d.add(t),n:g.lerp(u,.35).normalize(),c:i.clone().lerp(a,v)})}let g=t=>{e.p.push(t.v.x,t.v.y,t.v.z),e.n.push(t.n.x,t.n.y,t.n.z),e.c.push(t.c.r,t.c.g,t.c.b)};for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=h[e*(s+1)+t],r=h[e*(s+1)+t+1],i=h[(e+1)*(s+1)+t],a=h[(e+1)*(s+1)+t+1];e%2?(e&&[n,r,a].forEach(g),e<c-1&&[n,a,i].forEach(g)):(e&&[n,r,i].forEach(g),e<c-1&&[r,a,i].forEach(g))}}function c4(e,t=`#4b8b4a`,n=`#b2da74`){let r=new i4,i=t4(`#7d5636`),a=t4(`#b98a58`);for(let e=0;e<9;e++){let t=e=>{let t=e/9*6.283,n=Math.cos(t),r=Math.sin(t);return[J(n*.04,-.03,r*.04),J(n*.021,.32,r*.021),J(n,.1,r),i.clone().lerp(a,.5+.5*Math.cos(t-.9))]},n=t(e),o=t(e+1),s=n[2].clone().add(o[2]).normalize();r.tri(n[0],n[1],o[1],n[3],n[3],o[3],s),r.tri(n[0],o[1],o[0],n[3],o[3],o[3],s)}return s4(r,J(0,.42,0),.2,6,t4(t),t4(n),e),r.geo()}var l4=class e{static async crea(){let t=new pf,[n,r]=await Promise.all([`dia`,`noche`].map(e=>t.loadAsync(`${e4}tigre/cielo_${e}.webp?v=1b9040a1`)));for(let e of[n,r])e.wrapS=a,e.colorSpace=_t,e.generateMipmaps=!1,e.minFilter=d;return new e(n,r)}constructor(e,t){this.g=new mi,this.bola=new mi,this.bola.position.y=-2.3,this.g.add(this.bola),this.eje=J(-Math.cos(Math.PI/6),0,Math.sin(Math.PI/6));let n=this.u={t:{value:0},cam:{value:J(0,0,1)},pies:{value:[J(0,1,0),J(0,1,0)]}},r=new ud({color:`#fff`});r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vO, vM; varying float vA;`+r4).replace(`#include <project_vertex>`,`#include <project_vertex>
vO = position; vA = vz( position * 3.1 ); vM = ( modelMatrix * vec4( position, 1. ) ).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vO, vM; varying float vA; uniform vec3 pies[2];`).replace(`#include <map_fragment>`,`
      float a = vA, b = .5 + .5 * sin( vO.x * 11. + 2.4 * sin( vO.y * 7.3 ) ) * sin( vO.z * 10. + 2.1 * sin( vO.x * 8.1 ) ), c = .5 + .5 * sin( vO.x * 37. + 2. * sin( vO.z * 29. ) ) * sin( vO.y * 41. + 2. * sin( vO.x * 23. ) ); vec3 v = mix( vec3( .185, .385, .085 ), vec3( .420, .640, .170 ), smoothstep( .25, .8, a * .65 + b * .35 ) ); v *= .86 + .28 * c;
      float s = 0.; for ( int i = 0; i < 2; i ++ ) { vec2 q = vM.xz - pies[i].xz; s = max( s, exp( - dot( q, q ) / .0052 ) * smoothstep( .10, .0, pies[i].y ) ); } vec2 q = vM.xz - ( pies[0].xz + pies[1].xz ) * .5; s = 1. - ( 1. - .62 * s ) * ( 1. - .30 * exp( - dot( q, q ) / .05 ) * step( - .5, vM.y ) ); diffuseColor.rgb = v * ( 1. - s );`)};let i=new _c(new Eu(n4,120,80),r);i.receiveShadow=!0,this.bola.add(i),this.capas=[];let a=(e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296})(21),o=new U,s=new _n,c=new _n,l=J(),u=J(),d=t4(`#fff`),f=(e,t,r,i,{alto:f=!1,tono:p=.1,brisa:m=0,sombra:h=!0,angulos:g}={})=>{let _=new ud({vertexColors:!0,side:2});_.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float t; uniform vec3 cam, pies[2];`).replace(`#include <begin_vertex>`,`vec3 transformed = position; vec3 raizM = ( modelMatrix * instanceMatrix * vec4( 0., 0., 0., 1. ) ).xyz;
        ${f?`transformed *= smoothstep( .55, .05, dot( normalize( raizM.xz ), normalize( cam.xz ) ) );`:``} ${m?`{ vec2 q = raizM.xz - pies[0].xz, w = raizM.xz - pies[1].xz; transformed.y *= raizM.y < - .3 ? 1. : 1. - .72 * exp( - min( dot( q, q ), dot( w, w ) ) / .011 ); } transformed.xz += ( sin( t * 1.7 + raizM.x * 9. + raizM.z * 7. ) * .6 + sin( t * 3.1 + raizM.z * 13. ) * .4 ) * position.y * ${m.toFixed(3)};`:``}`).replace(`#include <beginnormal_vertex>`,m?`vec3 objectNormal = vec3( 0., 1., 0. );`:`#include <beginnormal_vertex>`),m&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`float faceDirection = 1.; vec3 normal = normalize( vNormal ), nonPerturbedNormal = normal;`))},_.customProgramCacheKey=()=>`pl`+ +f+m;let v=new hl(e,_,t);v.receiveShadow=h,v.frustumCulled=!1;for(let e=0;e<t;e++){let t=r(a)/n4,n=g?g[e]:a()*2*Math.PI,f=J(-this.eje.z,0,this.eje.x).multiplyScalar(-1);l.copy(a4).multiplyScalar(Math.cos(n)).addScaledVector(f,Math.sin(n)).multiplyScalar(Math.cos(t)).addScaledVector(this.eje,Math.sin(t)),s.setFromUnitVectors(a4,l),c.setFromAxisAngle(a4,a()*6.283);let m=i[0]+a()*(i[1]-i[0]);o.compose(l.multiplyScalar(n4),s.multiply(c),u.set(m,m*(.9+a()*.25),m)),v.setMatrixAt(e,o),v.setColorAt(e,d.setRGB(1-p*a(),1-p*a()*.7,1-p*a()))}return this.bola.add(v),this.capas.push({o:v,n:t}),v},p=(e,t)=>n=>(n()<.5?-1:1)*(e+n()*(t-e)),m=e=>t=>(t()+t()-1)*e;this.hierba=f(function(e){let t=new i4,n=t4(`#79ad4c`),r=t4(`#9ccb5c`),i=t4(`#d2ea90`);for(let a=0;a<6;a++){let o=a/6*6.28+e()*.8,s=.04+e()*.034,c=.0085+e()*.004,l=.01+e()*.012,u=J(Math.cos(o)*l*.7,-.006,Math.sin(o)*l*.7),d=J(-Math.sin(o)*c,0,Math.cos(o)*c),f=J(Math.cos(o)*l*1.5,s*.6,Math.sin(o)*l*1.5),p=J(Math.cos(o)*l*3.1,s,Math.sin(o)*l*3.1),m=d.clone().multiplyScalar(.8);t.tri(u.clone().add(d),u.clone().sub(d),f.clone().add(m),n,n,r,a4),t.tri(u.clone().sub(d),f.clone().sub(m),f.clone().add(m),n,r,r,a4),t.tri(f.clone().add(m),f.clone().sub(m),p,r,r,i,a4)}return t.geo()}(a),4600,m(2),[.75,1.5],{brisa:.5,tono:.22}),f(o4(a,`#ffffff`,`#f3e4ea`,`#f7c23c`),150,m(1.8),[.9,1.5],{brisa:.22,tono:.04}),f(o4(a,`#ffb5c5`,`#f27f9d`,`#ffe08a`,5),90,m(1.8),[.9,1.4],{brisa:.22,tono:.05}),f(o4(a,`#b9a4f2`,`#8a74d8`,`#fff2b0`,5),80,m(1.8),[.8,1.3],{brisa:.22,tono:.05}),f(function(){let e=new i4;t4(`#c73c2f`);let t=t4(`#f06a4d`),n=t4(`#fff6e6`);e.bola(J(0,.028,0),J(.015,.04,.015),t4(`#e3cfae`),n,9,6),e.bola(J(0,.062,0),J(.047,.034,.047),t4(`#b7362c`),t,14,8,e=>e.y<0?1-.5*-e.y:1);for(let[t,r,i]of[[.3,.75,.01],[1.7,.55,.008],[2.9,.8,.009],[4.1,.5,.009],[5.2,.72,.007],[0,1.45,.009]]){let a=J(Math.cos(t)*Math.cos(r),Math.sin(r),Math.sin(t)*Math.cos(r));e.bola(J(a.x*.0455,.062+a.y*.0325,a.z*.0455),J(i,i*.6,i),n,n,6,4)}return e.geo()}(),26,p(.42,1.3),[.8,1.7]),f(function(e){let t=new i4,n=[e()*6,e()*6,e()*6];return t.bola(J(0,.008,0),J(.05,.03,.04),t4(`#8f8b86`),t4(`#d9d3c8`),11,7,e=>1+.1*Math.sin(e.x*4+n[0])+.08*Math.sin(e.z*5+n[1])),t.geo()}(a),34,p(.4,1.5),[.6,1.7],{tono:.12}),f(function(e){let t=new i4;return s4(t,J(0,.06,0),.12,5,t4(`#4f8f45`),t4(`#a4d168`),e),t.geo()}(a),20,p(.85,1.6),[.8,1.5],{alto:!0,tono:.12}),f(c4(a),11,p(1.05,1.7),[.85,1.35],{alto:!0,tono:.1}),f(c4(a,`#6f9b3d`,`#dfe07a`),6,p(1.1,1.7),[.8,1.2],{alto:!0,tono:.1}),this.c={dia:{value:e},nox:{value:t},noche:{value:0},az:{value:0},hor:{value:0},asp:{value:.5},k:{value:.77},t:n.t};let h=new _c(new xo().setAttribute(`position`,new oo([-1,-1,0,3,-1,0,-1,3,0],3)),new cd({uniforms:this.c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main() { p = position.xy; gl_Position = vec4( p, 1., 1. ); }`,fragmentShader:`varying vec2 p; uniform sampler2D dia, nox; uniform float noche, az, hor, asp, k, t; void main() { float alto = clamp( ( p.y - hor ) * k, - .24, 1.74 ); vec2 uv = vec2( .322 + az / 6.2831853 + p.x * asp * k * .25 + t * .00035, ( alto + .25 ) / 2. ); vec3 c = mix( texture2D( dia, uv ).rgb, texture2D( nox, uv - vec2( t * .00035, 0. ) ).rgb, noche ); gl_FragColor = vec4( c, 1. ); #include <colorspace_fragment>
 gl_FragColor.rgb += ( fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - .5 ) / 160.;
 }`.replace(/#include/,`
#include`)}));h.frustumCulled=!1,h.renderOrder=-10,this.g.add(h),this.h=new hf(`#fffaf4`,`#dcc3b4`,2.62);let g=this.s=new rp(`#fff3df`,1.45);g.position.set(1.6,2.6,2.4),g.castShadow=!0,Object.assign(g.shadow.camera,{left:-.85,right:.85,top:1.05,bottom:-.75,near:.5,far:7}),g.shadow.mapSize.set(2048,2048),g.shadow.bias=-6e-4,g.shadow.normalBias=.008,g.shadow.radius=3,this.g.add(this.h,g),this.L=[[t4(`#fffaf4`),t4(`#b0afee`)],[t4(`#dcc3b4`),t4(`#7c6aa6`)],[t4(`#fff3df`),t4(`#ccd2ff`)]],this.gira=0,this.v=J(),this.w=J(),this.q=new _n}mide(e){if(e===this.alta)return;this.alta=e;let t=this.s.shadow.camera;Object.assign(t,{left:-.85*e,right:.85*e,top:1.05*e,bottom:-.75*e}),t.updateProjectionMatrix()}calidad(e){for(let{o:t,n}of this.capas)t.count=Math.max(4,Math.round(n*(n>60?[1,.8,.6,.45][e]:1)));let t=[2048,1536,1024,1024][e],n=this.s.shadow;n.mapSize.x!==t&&(n.mapSize.set(t,t),n.map?.dispose(),n.map=null)}avanza(e,t,n,r,i,a){this.u.t.value+=e,this.gira+=t/n4,this.bola.quaternion.setFromAxisAngle(this.eje,this.gira),this.u.cam.value.copy(r.position);for(let e=0;e<2;e++)this.u.pies.value[e].set(a[e].x,Math.max(0,a[e].y-.06),a[e].z);let o=this.L;this.h.color.copy(o[0][0]).lerp(o[0][1],n),this.h.groundColor.copy(o[1][0]).lerp(o[1][1],n),this.h.intensity=2.62-.42*n,this.s.color.copy(o[2][0]).lerp(o[2][1],n),this.s.intensity=1.45-.35*n;let s=this.c,c=this.w.set(0,-2.3,0),l=this.v.copy(r.position).sub(c),u=l.length(),d=Math.acos(n4/u),f=this.eje2??=J();f.set(r.position.z,0,-r.position.x).normalize(),l.normalize().applyQuaternion(this.q.setFromAxisAngle(f,-d)).multiplyScalar(n4).add(c).project(r),s.hor.value=l.y,s.noche.value=n,s.asp.value=this.asp??.5,s.az.value=Math.atan2(r.position.x,r.position.z)}},u4=`./`,d4=()=>new V,f4=(e,t,n)=>e+(t-e)*n,p4=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),m4=class e{static async crea(){let t=new pf,n=await Promise.all([`globo`,`zeta`,`amor`].map(e=>t.loadAsync(`${u4}tigre/${e}.png?v=1b9040a1`)));return n.forEach(e=>{e.colorSpace=_t}),new e(...n)}constructor(e,t,n){this.g=new mi;let r=(e,t=1)=>{let n=new ys(new as({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));return n.renderOrder=20+t,n.visible=!1,this.g.add(n),n};this.globo=r(e,0),this.globo.center.set(.08,.06),this.zetas=[0,1,2].map(e=>r(t,e)),this.amores=Array.from({length:6},(e,t)=>Object.assign(r(n,t),{vida:9})),this.d=d4(),this.a=d4(),this.c=d4(),this.t=0,this.cz=0,this.toca=0;let i=new ud({color:`#3a332e`}),a=new Es({color:`#f3f6ff`,transparent:!0,opacity:.75,side:2,depthWrite:!1}),o=new Eu(1,10,7),s=new tu(1,12).translate(1,0,0);this.moscas=[0,1,2,3].map(e=>{let t=new mi,n=new _c(o,i),r=new _c(o,i);n.scale.set(.0125,.0115,.017),r.scale.setScalar(.0095),r.position.z=.019;let c=[1,-1].map(e=>{let n=new _c(s,a);n.scale.set(.017*e,.0095,1),n.rotation.x=-Math.PI/2;let r=new mi;return r.position.set(0,.009,-.002),r.add(n),t.add(r),r});return t.add(n,r),t.visible=!1,t.userData={a:c,f:e*1.7+1},this.g.add(t),t}),this.N=34,this.go=new hl(new Eu(1,7,5),new ud({color:`#80593a`}),this.N),this.go.frustumCulled=!1,this.gotas=Array.from({length:this.N},()=>({p:d4(),v:d4(),r:0})),this.g.add(this.go),this.m=new U,this.i=0,this.ac=0}avanza(e,t,n,r,{talla:i,sube:a}){let o=this.t+=e,s=this.d.setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(i),c=this.a.setFromMatrixColumn(r.matrixWorld,1).multiplyScalar(i);{let e=t.globo,a=this.globo;if(a.visible=e>.01,a.visible){a.position.copy(n).addScaledVector(s,.135).addScaledVector(c,.235+.01*Math.sin(o*1.9));let t=r.projectionMatrix.elements,l=Math.max(.1,-this.c.copy(a.position).applyMatrix4(r.matrixWorldInverse).z),u=this.c.copy(a.position).project(r),d=((this.techo??1)-.02-u.y)*l/t[5]/.94/i,f=(.97-u.x)*l/t[0]/.92/i,p=Math.min(.4,Math.max(.27,Math.min(d,f)));a.position.addScaledVector(c,Math.max(-.1,Math.min(0,(d-p)*.94))).addScaledVector(s,Math.max(-.08,Math.min(0,(f-p)*.92)));let m=i*p*p4(0,1,e)*(1+.1*Math.sin(Math.min(1,e)*Math.PI));a.scale.set(m,m,1),a.material.opacity=p4(0,.35,e)}}this.cz+=e;for(let e=0;e<3;e++){let r=this.zetas[e],a=(this.cz/2.7+e/3)%1;if(r.visible=t.zzz>.02,!r.visible)continue;let o=i*f4(.04,.115,a);r.scale.set(o,o,1),r.position.copy(n).addScaledVector(s,f4(.17,.33,a)+.018*Math.sin(a*9+e)).addScaledVector(c,f4(.17,.5,a)),r.material.opacity=t.zzz*p4(0,.18,a)*(1-p4(.7,1,a)),r.material.rotation=.22*Math.sin(a*7+e)}if(this.toca-=e,t.amor>.5&&this.toca<=0){this.toca=.24;let e=this.amores.find(e=>e.vida>1.3);if(e){let t=Math.random()<.5?-1:1;e.vida=0,e.x=t*(.16+Math.random()*.22),e.y=.1+Math.random()*.16,e.k=.7+Math.random()*.5}}for(let t of this.amores){t.vida+=e;let r=t.vida/1.3;if(t.visible=r<1,!t.visible)continue;let a=i*.085*t.k*(p4(0,.18,r)*1.12-.12*p4(.18,.3,r));t.scale.set(a,a,1),t.position.copy(n).addScaledVector(s,t.x+.02*Math.sin(r*8+t.k*9)).addScaledVector(c,t.y+.28*r),t.material.opacity=1-p4(.6,1,r)}for(let[e,r]of this.moscas.entries()){let a=t.moscas,s=r.userData.f;if(r.visible=a>.02,!r.visible)continue;let c=(t,r)=>{let o=t*(1.25+.13*e)+s*4;return r.set(Math.sin(o)*(.33+.05*e)+.05*Math.sin(o*3.7),.1+.17*Math.sin(o*1.31+s)+.03*Math.sin(o*6.1),Math.cos(o*.9+s)*.34+.06).multiplyScalar(f4(2.6,1,a)*i).add(n)};c(o,r.position),r.lookAt(c(o+.08,this.c)),r.scale.setScalar(p4(0,.5,a));let l=Math.sin(o*78+e)*.75;r.userData.a[0].rotation.z=l,r.userData.a[1].rotation.z=-l}for(this.ac+=t.sacude>.4?e*46*t.sacude:0;this.ac>1;){this.ac--;let e=this.gotas[this.i=(this.i+1)%this.N],t=Math.random()*6.283,n=.3+Math.random()*.62,r=(n>.55?.24:.19)*i;e.p.set(Math.cos(t)*r,n*a,Math.sin(t)*r),e.v.set(Math.cos(t)*(.7+Math.random()*.9),.35+Math.random()*1,Math.sin(t)*(.7+Math.random()*.9)),e.r=.006+Math.random()*.011}let l=!1;for(let t=0;t<this.N;t++){let n=this.gotas[t];n.r>0&&(l=!0,n.v.y-=4.2*e,n.p.addScaledVector(n.v,e),n.p.y<-.12&&(n.r=0)),this.m.makeScale(n.r,n.r,n.r).setPosition(n.p),this.go.setMatrixAt(t,this.m)}this.go.visible=l,this.go.instanceMatrix.needsUpdate=!0}};function h4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?b:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ro(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _4=(e=0,t=0,n=0)=>new V(e,t,n),{sin:v4,cos:y4,PI:b4,max:x4,min:S4,random:Y}=Math,C4=(e,t,n)=>e+(t-e)*n,w4=(e,t,n)=>(n=S4(1,x4(0,(n-e)/(t-e))))*n*(3-2*n),T4=e=>new xi(e),E4=(e,t)=>new ud({color:e,...t}),e3=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new Cl(r);return i.colorSpace=_t,i.anisotropy=4,i},t3=(e,t,n=t)=>{let r=e.attributes.position,i=r.count,a=new Float32Array(i*3),o=T4(t),s=T4(n),c=T4(`#fff`);e.computeBoundingBox();let l=e.boundingBox.min.y,u=e.boundingBox.max.y;for(let e=0;e<i;e++)c.copy(o).lerp(s,(r.getY(e)-l)/(u-l||1)),a.set([c.r,c.g,c.b],e*3);return e.setAttribute(`color`,new ro(a,3)),e},n3=(e,t,n,r,i,a,o=12,s=9)=>t3(new Eu(1,o,s).scale(...[e].flat().length>1?e:[e,e,e]).translate(t,n,r),i,a),r3=class{constructor(e,t,n){let r=this.m=new hl(e,t,n);r.frustumCulled=!1,r.visible=!1;for(let e=0;e<n;e++)r.setColorAt(e,T4(`#fff`));this.L=Array.from({length:n},()=>({v:_4(),p:_4(),e:new xr,vida:0,r:0,largo:1,g:0,gira:0,aire:0})),this.i=0,this.M=new U,this.q=new _n,this.s=_4()}lanza(e,t,n,r,i,a,o,{r:s=.01,largo:c=1,g:l=3,vida:u=1,gira:d=0,aire:f=0}={}){let p=this.i=(this.i+1)%this.L.length,m=this.L[p];m.p.set(e,t,n),m.v.set(r,i,a),Object.assign(m,{r:s,largo:c,g:l,vida:u,toda:u,gira:d,aire:f}),m.e.set(d?Y()*6:0,d?Y()*6:0,0),this.m.setColorAt(p,o),this.m.instanceColor.needsUpdate=!0,this.m.visible=!0}avanza(e){if(!this.m.visible)return;let t=!1;this.L.forEach((n,r)=>{let i=0;n.vida>0&&(n.vida-=e,n.v.y-=n.g*e,n.aire&&n.v.multiplyScalar(Math.exp(-n.aire*e)),n.p.addScaledVector(n.v,e),n.p.y<-.06&&n.g>0&&(n.vida=0),n.gira&&(n.e.x+=n.gira*e,n.e.y+=n.gira*.7*e),i=n.vida>0?n.r*S4(1,n.vida/n.toda*4):0,t||=i>0),this.M.compose(n.p,this.q.setFromEuler(n.e),this.s.set(i,i*n.largo,i)),this.m.setMatrixAt(r,this.M)}),this.m.instanceMatrix.needsUpdate=!0,this.m.visible=t}},i3=class{constructor(e,t){let n=this.g=new mi,r=((e,t,n)=>e3(128,128,r=>{let i=r.createRadialGradient(4,64,6,10,60,118);i.addColorStop(0,e),i.addColorStop(.75,t),r.fillStyle=i,r.strokeStyle=n,r.lineWidth=8,r.lineJoin=`round`;let a=(...e)=>{r.beginPath(),r.moveTo(5,64),r.bezierCurveTo(...e[0]),r.bezierCurveTo(...e[1]),r.closePath(),r.fill(),r.stroke()};a([44,70,98,84,92,106],[84,130,34,120,5,68]),a([14,24,70,-8,112,10],[132,24,100,74,5,66]),r.fillStyle=`#ffffffe6`;for(let[e,t,n]of[[104,20,5],[108,34,4],[98,47,4],[82,104,4],[70,112,3.4]])r.beginPath(),r.arc(e,t,n,0,7),r.fill()}))(...e),i=this.mt=new ud({map:r,alphaTest:.5,side:2,emissive:`#ffffff`,emissiveMap:r,emissiveIntensity:.3}),a=new Tu(1,1).translate(.5,0,0);this.alas=[1,-1].map(e=>{let r=new mi,o=new _c(a,i);return o.scale.set(e*t*.5,t*.62,1),r.add(o),n.add(r),r});let o=E4(`#3b2a2a`),s=new _c(new Eu(1,8,6),o);s.scale.set(t*.035,t*.2,t*.035),n.add(s);for(let e of[1,-1]){let r=new _c(new nu(t*.008,t*.008,t*.2,4).translate(0,t*.1,0),o);r.position.y=t*.17,r.rotation.z=-e*.45,n.add(r)}n.visible=!1,this.p=_4(),this.f=Y()*9,this.v=0}vuela(e,t,n,r,i=1){this.v+=((n.x-this.g.position.x)/x4(t,.001)*.5-this.v)*.1,this.g.position.copy(n),this.g.quaternion.copy(r.quaternion),this.g.rotateZ(-x4(-.7,S4(.7,this.v*1.4))).rotateX(-.5);let a=.25+.95*(.5+.5*v4(e*21+this.f));this.alas[0].rotation.y=-a,this.alas[1].rotation.y=a,this.g.scale.setScalar(i)}},a3=[[`#fff0a8`,`#ffb52e`,`#7a3f10`],[`#d9f3ff`,`#4fb4f0`,`#173f73`],[`#ffe0ee`,`#ff7fb0`,`#7c1f4d`],[`#ecdfff`,`#a883f0`,`#40246f`],[`#e4ffd6`,`#74cf62`,`#235a26`]],o3=class{constructor(){let e=this.g=new mi,t=(...e)=>e3(256,256,t=>{let n=t.createRadialGradient(128,128,0,128,128,128);for(let[t,r]of e)n.addColorStop(t,r);t.fillStyle=n,t.fillRect(0,0,256,256)}),n=(t,n,r)=>{let i=new ys(new as({map:t,blending:2,transparent:!0,depthWrite:!1,depthTest:r,opacity:0}));return i.renderOrder=n,e.add(i),i};this.rayos=n(e3(512,512,e=>{e.translate(256,256);for(let t=0;t<16;t++){let n=t%2?.085:.15,r=t%4==0?256:t%2?190:225,i=e.createRadialGradient(0,0,20,0,0,r);i.addColorStop(0,`#fff3cfb0`),i.addColorStop(.5,`#ffdc8a50`),i.addColorStop(1,`#ffc65a00`),e.fillStyle=i,e.beginPath(),e.moveTo(0,0),e.arc(0,0,r,t*b4/8-n,t*b4/8+n),e.fill()}}),1,!0),this.atras=n(t([0,`#fff6d8`],[.25,`#ffdf96b0`],[.6,`#ffb95038`],[1,`#ff9a2e00`]),2,!0),this.velo=n(t([0,`#fff7e0a0`],[.35,`#ffe0a050`],[1,`#ffc46000`]),24,!1),this.anillo=n(t([0,`#fff0`],[.66,`#fff0`],[.84,`#fff2c8`],[.92,`#ffd98090`],[1,`#ffc85000`]),25,!1),this.chis=new r3(new wu(1),new Es({blending:2,transparent:!0,depthWrite:!1}),220),this.chis.m.renderOrder=23,e.add(this.chis.m),this.ORO=[`#ffe9a8`,`#ffffff`,`#ffc861`,`#fff3d0`].map(T4),this.ac=0,this.era=0,this.c=_4(),this.v=_4(),this.suave=matchMedia(`(prefers-reduced-motion: reduce)`).matches?.45:1}avanza(e,t,n,r,i,a){let o=n.halo>.004||n.estalla>0&&n.estalla<1||this.chis.m.visible||n.chispa>.01;if(this.g.visible=o,!o)return;let{talla:s,total:c}=i,l=this.c.set(0,a+c*.52,0),u=this.v.copy(r.position).sub(l).normalize(),d=n.estalla,f=d>0?w4(0,.12,d)*(1-w4(.12,.75,d)):0;for(this.rayos.position.copy(l).addScaledVector(u,-.42*s),this.rayos.scale.setScalar(c*(2+.35*n.halo+1.1*f)),this.rayos.material.rotation=t*.22,this.rayos.material.opacity=.85*n.halo,this.atras.position.copy(l).addScaledVector(u,-.36*s),this.atras.scale.setScalar(c*(1.55+.25*n.halo+f)),this.atras.material.opacity=S4(1,.9*n.halo+.6*f*this.suave),this.velo.position.copy(l),this.velo.scale.setScalar(c*(1.7+1.5*f)),this.velo.material.opacity=S4(.84,.34*n.halo+.66*f)*this.suave,this.anillo.position.copy(l),this.anillo.scale.setScalar(c*C4(.4,3.1,1-(1-d)**2.4)),this.anillo.material.opacity=d>0?.9*w4(0,.06,d)*(1-w4(.35,.95,d)):0,this.ac+=e*62*n.chispa;this.ac>1;){this.ac--;let e=Y()*6.283,t=(.16+.3*Math.sqrt(Y()))*s;this.chis.lanza(y4(e)*t,Y()*.1,v4(e)*t,-v4(e)*.16,.16+Y()*.3,y4(e)*.16,this.ORO[Math.floor(Y()*4)],{r:(.0045+Y()*.007)*s,largo:1.7,g:-.45,vida:1.5+Y(),gira:3})}if(d>0&&this.era===0)for(let e=0;e<130;e++){let t=Y()*6.283,n=Y()*1.7-.6,r=1/Math.hypot(1,n),i=(.8+Y()*1.5)*s;this.chis.lanza(y4(t)*r*.16,l.y+n*r*.2,v4(t)*r*.16,y4(t)*r*i,n*r*i,v4(t)*r*i,this.ORO[e%4],{r:(.005+Y()*.01)*s,largo:1.6,g:.35,vida:1.1+Y()*1.1,gira:5,aire:1.7})}this.era=d,this.chis.avanza(e)}},s3=class{constructor(e){this.m=e;let t=this.g=new mi;this.t=0,this.a=_4(),this.b=_4(),this.c=_4(),this.d=_4(),this.carne=function(){let e=new mi,t=[t3(new nu(.0125,.0125,.3,9).rotateZ(b4/2),`#e9d3ab`,`#fff6e2`)],n={m:{value:0}};for(let e of[1,-1])for(let n of[1,-1])t.push(n3(.019,e*.152,n*.014,0,`#e9d3ab`,`#fff9ec`));e.add(new _c(h4(t),E4(`#fff`,{vertexColors:!0})));let r=new _c(new Eu(1,40,26),E4(`#fff`,{side:2}));return r.scale.set(.098,.078,.078),r.material.onBeforeCompile=e=>{e.uniforms.m=n.m,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; uniform float m;
float boca( vec3 c, float r, float k ) { float d = length( vP - c ), a = atan( vP.y - c.y, vP.x - c.x ); return step( k, m ) * step( d, r + .05 * abs( sin( a * 5. ) ) ); }`).replace(`#include <map_fragment>`,`if ( boca( vec3( - .45, .75, .55 ), .62, 1. ) + boca( vec3( .50, .72, .55 ), .66, 2. ) + boca( vec3( .02, .30, .95 ), .80, 3. ) > .5 ) discard;
    float b = smoothstep( - .9, .9, vP.y + .35 * vP.x ); diffuseColor.rgb = gl_FrontFacing ? mix( vec3( .33, .075, .035 ), vec3( .66, .20, .085 ), b ) + .34 * smoothstep( .32, .0, length( vP.xy - vec2( - .38, .50 ) ) ) : vec3( .86, .46, .33 );`)},e.add(r),e.visible=!1,e.traverse(e=>{e.castShadow=e.isMesh}),{g:e,u:n,h:r}}(),t.add(this.carne.g),this.gotas=new r3(new Eu(1,7,5),E4(`#fff`,{emissive:`#335577`,emissiveIntensity:.35}),170),this.papel=new r3(new Tu(1,1),new ud({side:2,emissive:`#ffffff`,emissiveIntensity:.12}),110),t.add(this.gotas.m,this.papel.m),this.AZUL=[T4(`#8fd4ff`),T4(`#c9ecff`),T4(`#6fc0f7`)],this.FIESTA=[`#ff8a3c`,`#ffd23f`,`#5cc8f2`,`#f576a8`,`#8bd46a`,`#b08cf5`].map(T4),this.MIGA=[T4(`#b9512f`),T4(`#e59a72`)];let n=this.esp=new hl(new Eu(1,12,9),E4(`#ffffff`,{emissive:`#a9c6e6`,emissiveIntensity:.3}),118);n.frustumCulled=!1,n.visible=!1,n.castShadow=!0,t.add(n),this.M=new U;let r=[],i=(e,t,n)=>{let i=e.geometry.attributes.position,a=e.geometry.attributes.normal,o=e.geometry.userData.zona,s=11,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff;for(let s=0,l=0;s<t&&l<9e3;l++){let t=Math.floor(c()*i.count),l=_4().fromBufferAttribute(i,t);n(l,o[t],_4().fromBufferAttribute(a,t))&&!r.some(e=>e.P.distanceTo(l)<.05)&&(r.push({malla:e,i:t,P:l,r:.024+.026*c()**1.5,en:c()*.6,f:c()*6}),s++)}};i(e.cuerpo,74,(e,t,n)=>t!==`pie`&&t!==`cola`&&t!==`nariz`&&!(t===`oreja`&&n.z>.3)&&e.y>.13),i(e.cabeza,118-r.length,(e,t,n)=>!(n.z>.35&&e.y<.87&&Math.abs(e.x)<.19)&&e.y>.56),this.pega=r;let o=[[0,0,0,.085],[.085,-.012,.01,.062],[-.085,-.01,0,.066],[.04,.045,-.01,.058],[-.04,.04,.01,.06],[.145,-.028,0,.038],[-.145,-.026,0,.04]].map(([e,t,n,r])=>n3([r,r*.86,r],e,t,n,`#a9c3e6`,`#ffffff`,18,13));this.nube=new _c(h4(o),E4(`#fff`,{vertexColors:!0,emissive:`#dfeaff`,emissiveIntensity:.22})),this.nube.visible=!1,t.add(this.nube),this.ac=[0,0,0,0],this.kn=0;let s=e3(64,64,e=>{e.translate(32,32),e.fillStyle=`#fff`,e.shadowColor=`#ffe9a0`,e.shadowBlur=8,e.beginPath();for(let t=0;t<8;t++){let n=t*b4/4,r=t%2?6:27;e.lineTo(v4(n)*r,y4(n)*r)}e.fill(),e.fill()}),c=e3(96,96,e=>{let t=e.createRadialGradient(48,48,20,48,48,44);t.addColorStop(0,`#ffffff10`),t.addColorStop(.8,`#d9f1ff50`),t.addColorStop(1,`#ffffffd0`),e.fillStyle=t,e.beginPath(),e.arc(48,48,44,0,7),e.fill(),e.fillStyle=`#ffffffe8`,e.beginPath(),e.ellipse(32,30,11,7,-.7,0,7),e.fill()}),l=(e,n)=>Array.from({length:n},()=>{let n=new ys(new as({map:e,transparent:!0,depthWrite:!1}));return n.visible=!1,n.renderOrder=18,n.o={vida:0,v:_4(),e:1},t.add(n),n});this.brillos=l(s,14),this.pompas=l(c,12),this.pelota=function(){let e=e3(512,256,e=>{[`#ff8f2b`,`#fff7ea`,`#ff8f2b`,`#fff7ea`,`#ff8f2b`,`#fff7ea`].forEach((t,n)=>{e.fillStyle=t,e.fillRect(n*512/6,0,86,256)}),e.strokeStyle=`#3a221a`,e.lineWidth=7;for(let t=0;t<=6;t++){e.beginPath();for(let n=0;n<=256;n+=8)e.lineTo(t*512/6+9*v4(n/256*b4*2+t),n);e.stroke()}e.fillStyle=`#3a221a`,e.fillRect(0,0,512,24),e.fillRect(0,232,512,24)});e.wrapS=a;let t=new _c(new Eu(.082,36,24),new ud({map:e}));return t.castShadow=t.receiveShadow=!0,t.visible=!1,t}(),t.add(this.pelota),this.rueda=0,this.oro=new i3([`#fff8c9`,`#ffc62e`,`#a86508`],.125),this.oro.mt.emissiveIntensity=.55,t.add(this.oro.g),this.M5=a3.map(e=>{let n=new i3(e,.19);return t.add(n.g),n}),this.quien=null,this.puestos={}}prende(){this.luz||this.g.add((this.luz=new o3).g)}viste(e){this.puestos=e,this.pelota.visible=!!e.pelota,this.oro.g.visible=!!e.mariposa,e.corona&&(this.corona??=function(e){let t=new mi,n=e.h.lista.indexOf(e.h.por.cabeza),r=new _c(e.cabeza.geometry,new Es({side:2})),i=new yp,a=_4(0,.735,-.018),o=[],s=[];r.updateMatrixWorld();for(let e=0;e<13;e++){let t=e/13*2*b4,n=_4(v4(t)*y4(.93),v4(.93),y4(t)*y4(.93)).normalize();i.set(a.clone().addScaledVector(n,1),n.clone().negate());let c=i.intersectObject(r)[0];o.push(c?c.point.addScaledVector(n,.02):a.clone().addScaledVector(n,.24)),s.push(n)}let c=[t3(new ed(new pu(o,!0),78,.0085,6,!0),`#4d8a3c`,`#7fb552`)],l=new _n,u=new U;o.forEach((e,t)=>{let[n,r,i,a]=t%3==0?[`#ffb3c9`,`#ffd9e6`,`#ffd257`,1.12]:t%3==1?[`#f4ecff`,`#ffffff`,`#f7b92f`,1.28]:[`#c6b1ff`,`#e7dcff`,`#fff1a8`,1.02],o=[];for(let e=0;e<7;e++){let t=e/7*2*b4;o.push(n3([.0145,.0052,.0092],.0195,0,0,n,r,9,6).rotateZ(.22).rotateY(t))}o.push(n3([.0105,.0085,.0105],0,.004,0,i,`#fff3c0`,9,7)),l.setFromUnitVectors(_4(0,1,0),s[t].clone().add(_4(0,0,.25)).normalize()),c.push(h4(o).applyMatrix4(u.compose(e.clone().addScaledVector(s[t],.008),l,_4(a,a,a))))});for(let e=0;e<13;e++){let t=o[e].clone().lerp(o[(e+1)%13],.5),n=n3([.016,.0035,.0075],0,0,0,`#5c9c45`,`#9fd06a`,8,5);l.setFromUnitVectors(_4(0,1,0),s[e]),c.push(n.applyMatrix4(u.compose(t.addScaledVector(s[e],.006),l,_4(1,1,1))))}for(let e of c)for(let t in e.attributes)[`position`,`normal`,`color`].includes(t)||e.deleteAttribute(t);let d=new _c(h4(c),((e,t)=>(e.onBeforeCompile=e=>{e.uniforms.fulgor=t.fulgor,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vAlto; varying vec3 vP;`).replace(`#include <project_vertex>`,`#include <project_vertex>
`+ty+` vP = position * 1270.;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`+ny).replace(`#include <opaque_fragment>`,`enciende( outgoingLight, normal, vViewPosition, vP );
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`conLuz`,e))(E4(`#fff`,{vertexColors:!0}),e.u));d.castShadow=!0,t.add(d),t.applyMatrix4(e.h.inv[n]);let f=new mi;return f.add(t),e.h.por.cabeza.add(f),f}(this.m)),this.corona&&(this.corona.visible=!!e.corona)}suelta(e,t,n,r,i){let a=e.find(e=>e.o.vida<=0);a&&(a.position.copy(t),a.o.v.copy(n),Object.assign(a.o,{vida:i,toda:i,e:r}))}chispas(e,t=9,n=null){for(let r=0;r<t;r++){let i=r/t*2*b4+Y(),a=.35+Y()*.35;this.gotas.lanza(e.x,e.y,e.z,y4(i)*a,v4(i)*a+.2,(Y()-.3)*.5,n??this.FIESTA[r%6],{r:.009+Y()*.008,g:1.4,vida:.6,aire:1.5})}this.suelta(this.brillos,e,_4(0,.05,0),.16,.45)}empieza(e){this.quien=this.M5.map((e,t)=>({q:e,i:t,libre:!0,k:0,f:t*1.9+Y()*2,w:.75+.12*t})),this.tj=0,this.prisa=1}termina(){this.quien?.forEach(e=>{e.libre=!1})}atrapa(e,t,n,r=46){let i=null,a=r;for(let r of this.quien??[])if(r.libre){let[o,s]=n(r.q.g.position),c=Math.hypot(o-e,s-t);c<a&&(a=c,i=r)}return i?(i.libre=!1,this.prisa+=.13,this.chispas(i.q.g.position,14,T4(a3[i.i][1])),i):null}cerca(e){let t=null,n=9;for(let r of this.quien??[])if(r.libre){let i=r.q.g.position.distanceTo(e);i<n&&(n=i,t=r)}return t?.q.g.position??null}avanza(e,t,n,r,i){let a=this.t+=e,o=this.m,s=o.h.por,{talla:c,sube:l}=o.F,u=this.a.setFromMatrixColumn(r.matrixWorld,0).setY(0).normalize(),d=this.b.set(-u.z,0,u.x),f=this.c;this.corona?.scale.setScalar(o.F.cab);{let{g:e,u:n,h:r}=this.carne;if(e.visible=t.carne>.02,e.visible){let i=o.F.mano,a=s.mano_i.localToWorld(this.d.set(.034*i,-.03*i,0)),l=s.mano_d.localToWorld(f.set(.034*i,-.03*i,0)),u=_4().subVectors(a,l);e.position.addVectors(a,l).multiplyScalar(.5),e.quaternion.setFromUnitVectors(_4(1,0,0),u.normalize()),e.scale.setScalar(w4(0,1,t.carne)*1.04*c);let d=Math.round(t.mord);if(n.m.value=t.mord+.5|0,r.visible=d<4,d>(this.nm??0)&&d<5)for(let t=0;t<9;t++)this.gotas.lanza(e.position.x+(Y()-.5)*.08,e.position.y+.03,e.position.z+.05,(Y()-.5)*.5,.25+Y()*.4,.15+Y()*.4,this.MIGA[t%2],{r:.004+Y()*.005,g:3.4,vida:.8});this.nm=d}else this.nm=0}{let r=this.esp;if(r.visible=t.espuma>.01,r.visible)for(this.pega.forEach((e,n)=>{let i=w4(e.en,e.en+.4,t.espuma)*e.r*(1+.1*v4(a*5+e.f));e.malla.applyBoneTransform(e.i,f.copy(e.P)),f.applyMatrix4(e.malla.matrixWorld),this.M.makeScale(i*c,i*c,i*c).setPosition(f),r.setMatrixAt(n,this.M)}),r.instanceMatrix.needsUpdate=!0,this.ac[0]+=e*6*t.espuma;this.ac[0]>1;){this.ac[0]--;let e=this.pega[Math.floor(Y()*this.pega.length)];e.malla.applyBoneTransform(e.i,f.copy(e.P)),f.applyMatrix4(e.malla.matrixWorld),this.suelta(this.pompas,f,_4((Y()-.5)*.16,.14+Y()*.14,.06),.03+Y()*.045,1.6+Y())}for(this.kn+=(t.lluvia-this.kn)*(1-Math.exp(-e*7)),this.nube.visible=this.kn>.02,this.nube.visible&&(this.nube.position.set(n.x+u.x*.02*v4(a*2),n.y+.315+.01*v4(a*3),n.z),this.nube.scale.setScalar(w4(0,1,this.kn)*c),this.nube.rotation.y=Math.atan2(d.x,d.z)),this.ac[1]+=e*120*t.lluvia;this.ac[1]>1;){this.ac[1]--;let e=Y()*6.28,t=Math.sqrt(Y())*.2*c;this.gotas.lanza(n.x+y4(e)*t,n.y+.27,n.z+v4(e)*t,0,-1.5,0,this.AZUL[Math.floor(Y()*3)],{r:.0052+Y()*.003,largo:3.2,g:5,vida:1})}for(this.ac[2]+=e*85*t.salpica;this.ac[2]>1;){this.ac[2]--;let e=Y()*6.283,t=.28+Y()*.62,n=(t>.55?.24:.19)*c,r=.7+Y()*.9;this.gotas.lanza(y4(e)*n,t*l,v4(e)*n,y4(e)*r,.35+Y(),v4(e)*r,this.AZUL[Math.floor(Y()*3)],{r:.005+Y()*.008,g:4.2,vida:1.1})}for(this.ac[3]+=e*9*t.brillo;this.ac[3]>1;){this.ac[3]--;let e=Y()*6.28,t=.15+Y()*.78,n=(t>.55?.3:.22)*c;this.suelta(this.brillos,f.copy(u).multiplyScalar(y4(e)*n).addScaledVector(d,.22*c).setY(t*l),_4(0,.03,0),.06+Y()*.07,.6)}}for(let t of[...this.brillos,...this.pompas]){let n=t.o;if(n.vida<=0){t.visible=!1;continue}n.vida-=e;let r=1-x4(0,n.vida)/n.toda;t.visible=!0,t.position.addScaledVector(n.v,e);let i=n.toda>1.2,a=n.e*(i?w4(0,.15,r)*(1+.5*w4(.95,1,r)):v4(b4*r));t.scale.set(a,a,1),t.material.opacity=i?1-w4(.94,1,r):1,t.material.rotation=i?0:r*1.2}if(t.confeti>.5)for(this.fi=(this.fi??1)+e*95;this.fi>1;){this.fi--;let e=Y()<.5?-1:1;this.papel.lanza((u.x*e*.45+d.x*.1)*c,.12,(u.z*e*.45+d.z*.1)*c,-u.x*e*(.05+Y()*.55)+d.x*Y()*.3,(2+Y()*1.3)*Math.sqrt(l),-u.z*e*(.05+Y()*.55)+d.z*Y()*.3,this.FIESTA[Math.floor(Y()*6)],{r:.014+Y()*.012,largo:1.5,g:2.3,vida:2.6,gira:5+Y()*6,aire:1.1})}if(this.gotas.avanza(e),this.papel.avanza(e),(t.halo>0||t.chispa>0||this.luz)&&(this.prende(),this.luz.avanza(e,a,t,r,o.F,x4(0,t.sitio[1])/1270*c)),this.pelota.visible){let e=.395*c;this.rueda-=i/.082,this.pelota.position.set(e,.082-(e*e+.1*.1)/(2*n4)+.006*Math.abs(v4(a*9))*t.anda,.1),this.pelota.quaternion.setFromAxisAngle(this.d.set(-y4(b4/6),0,v4(b4/6)),this.rueda+.5)}if(this.oro.g.visible){let t=a*.55+.5*v4(a*.31),n=this.d.set(0,.74*l+.17*v4(a*.83)+.035*v4(a*2.9),0).addScaledVector(u,(.385*v4(t)+.03*v4(a*2.3))*c).addScaledVector(d,(.2+.24*y4(t))*c);this.oro.vuela(a,e,n,r),Y()<e*1.6&&this.suelta(this.brillos,n,_4(0,-.06,0),.035,.7)}if(this.quien){this.tj+=e*this.prisa;let t=0;for(let n of this.quien){n.k+=(+!!n.libre-n.k)*(1-Math.exp(-e*(n.libre?4:11)));let i=n.q.g;if(i.visible=n.k>.03,!i.visible)continue;t++;let o=this.tj*n.w+n.f,s=this.d.set(0,.56+.37*v4(o*.83+n.f*2)+.04*v4(o*3.7),0).addScaledVector(u,.335*v4(o*1.07)+.04*v4(o*3.1+n.f)).addScaledVector(d,.36+.13*v4(o*1.9+2)).multiplyScalar(c);n.q.vuela(a,e,s,r,n.k*(n.libre?1:1.5)*c)}!t&&!this.quien.some(e=>e.libre)&&(this.quien=null)}}},c3={camiseta:{nombre:`Camisetas`,precio:100,la:`la`},gorra:{nombre:`Gorras`,precio:200,la:`la`},pantalon:{nombre:`Pantalones`,precio:300,la:`lo`}},l3={coral:{nombre:`Coral`,c:`#e8543f`,par:`#9c2331`},mostaza:{nombre:`Mostaza`,c:`#efb424`,par:`#a85f14`},hoja:{nombre:`Verde hoja`,c:`#55a849`,par:`#216037`},turquesa:{nombre:`Turquesa`,c:`#1fada4`,par:`#0d5f70`},cielo:{nombre:`Azul cielo`,c:`#4a9ce0`,par:`#223f86`},noche:{nombre:`Azul noche`,c:`#314a8c`,par:`#161f4a`},uva:{nombre:`Uva`,c:`#8c57c4`,par:`#4b2585`},rosa:{nombre:`Rosa`,c:`#f0769f`,par:`#b52f68`}},u3={lisa:{tipo:`camiseta`,nombre:`Camiseta de algodón`,malla:`corta`,tejido:`punto`,color:`turquesa`},rayas:{tipo:`camiseta`,nombre:`Camiseta de rayas`,malla:`corta`,tejido:`punto`,dibujo:`rayas`,color:`noche`},estrella:{tipo:`camiseta`,nombre:`Camiseta de la estrella`,malla:`corta`,tejido:`punto`,sello:`estrella`,color:`uva`},lana:{tipo:`camiseta`,nombre:`Camiseta de lana`,malla:`larga`,tejido:`lana`,color:`coral`},huella:{tipo:`gorra`,nombre:`Gorra de la huella`,malla:`gorra`,tejido:`lona`,sello:`huella`,color:`cielo`},malla:{tipo:`gorra`,nombre:`Gorra de malla`,malla:`gorra`,tejido:`malla`,color:`coral`},cuadros:{tipo:`gorra`,nombre:`Gorra de cuadros`,malla:`gorra`,tejido:`lona`,dibujo:`cuadros`,color:`hoja`},pana:{tipo:`gorra`,nombre:`Gorra de pana`,malla:`gorra`,tejido:`pana`,color:`mostaza`},corto:{tipo:`pantalon`,nombre:`Pantalón corto`,malla:`corto`,tejido:`lona`,dibujo:`lunares`,color:`hoja`},vaquero:{tipo:`pantalon`,nombre:`Pantalón vaquero`,malla:`pantalon`,tejido:`vaquero`,sello:`bolsillos`,color:`cielo`},escoces:{tipo:`pantalon`,nombre:`Pantalón de cuadros`,malla:`pantalon`,tejido:`lona`,dibujo:`cuadros`,color:`coral`},canale:{tipo:`pantalon`,nombre:`Pantalón de pana`,malla:`pantalon`,tejido:`pana`,sello:`bolsillos`,color:`uva`}},d3=e=>c3[u3[e].tipo].precio,f3=256,p3=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},m3=(e,t=e)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},h3=(e,t)=>{let n=t>0?[255,250,238]:[24,10,26];return`#`+(e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)))(e).map((e,r)=>Math.round(e+(n[r]-e)*Math.abs(t)).toString(16).padStart(2,`0`)).join(``)},g3=`#fdf3df`,_3=(e,t)=>{for(let n of[-256,0,f3])for(let r of[-256,0,f3])e.save(),e.translate(n,r),t(e),e.restore()},v3={rayas(e,t){e.fillStyle=g3;for(let t=0;t<4;t++)e.fillRect(0,t*64+36,f3,28)},cuadros(e,t){let n=h3(t,-.62),r=g3;for(let t of[0,1])e.save(),t&&(e.translate(f3,0),e.rotate(Math.PI/2)),e.globalAlpha=.5,e.fillStyle=n,e.fillRect(0,22,f3,46),e.fillRect(0,150,f3,46),e.globalAlpha=.55,e.fillStyle=r,e.fillRect(0,107,f3,7),e.fillRect(0,236,f3,7),e.globalAlpha=.8,e.fillStyle=`#f0b83a`,e.fillRect(0,43,f3,4),e.fillRect(0,171,f3,4),e.restore()},lunares(e){e.fillStyle=g3,_3(e,()=>{for(let[t,n]of[[32,32],[96,96],[160,32],[224,96],[32,160],[96,224],[160,160],[224,224]])e.beginPath(),e.arc(t,n,13,0,7),e.fill()})}},y3=(e,t,n,r)=>{let i=f3/t,a=f3/n;e.lineCap=`round`;for(let o=0;o<=n;o++)for(let n=0;n<t;n++)for(let t of[-1,1]){let s=(n+.5)*i,c=o*a,l=()=>{e.beginPath(),e.moveTo(s+t*i*.4,c-a*.62),e.quadraticCurveTo(s+t*i*.34,c-a*.05,s+t*i*.1,c+a*.3),e.stroke()};e.strokeStyle=`rgba(20,6,26,${.34*r})`,e.lineWidth=i*.46,l(),e.strokeStyle=`rgba(255,248,232,${.36*r})`,e.lineWidth=i*.22,l()}},b3={punto(e){e.fillStyle=`rgba(20,6,26,.03)`,e.fillRect(0,0,f3,f3),y3(e,16,20,.58)},lana(e){e.fillStyle=`rgba(20,6,26,.08)`,e.fillRect(0,0,f3,f3),y3(e,9,12,.78);let t=p3(5);e.lineWidth=.8;for(let n=0;n<260;n++){let n=t()*f3,r=t()*f3,i=t()*6.28;e.strokeStyle=`rgba(255,248,232,${.12+t()*.16})`,_3(e,()=>{e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+Math.cos(i)*5,r+Math.sin(i)*5,n+Math.cos(i+.8)*11,r+Math.sin(i+.8)*11),e.stroke()})}},lona(e){let t=f3/40;for(let n=0;n<40;n++)for(let r=0;r<40;r++)e.fillStyle=(r+n)%2?`rgba(255,248,232,.17)`:`rgba(20,6,26,.20)`,e.fillRect(r*t+.5,n*t+.5,5.4,5.4);let n=p3(9);for(let r=0;r<120;r++){e.fillStyle=`rgba(${n()<.5?`20,6,26`:`255,248,232`},${.05+n()*.07})`;let r=n()<.5,i=Math.floor(n()*40)*t,a=n()*f3,o=20+n()*60;_3(e,()=>r?e.fillRect(i,a,t,o):e.fillRect(a,i,o,t))}},vaquero(e){let t=p3(3);for(let n=0;n<16;n++){let n=t()*f3,r=t()*f3,i=30+t()*50,a=e.createRadialGradient(0,0,0,0,0,i);a.addColorStop(0,`rgba(235,244,255,${.1+t()*.12})`),a.addColorStop(1,`rgba(235,244,255,0)`),_3(e,()=>{e.translate(n,r),e.fillStyle=a,e.fillRect(-i,-i,i*2,i*2)})}e.lineWidth=3.1;for(let t=-32;t<64;t++)e.strokeStyle=`rgba(12,16,48,.30)`,e.beginPath(),e.moveTo(t*8,0),e.lineTo(t*8+128,f3),e.stroke();e.lineWidth=1.7;for(let t=-32;t<64;t++)e.strokeStyle=`rgba(240,247,255,.30)`,e.beginPath(),e.moveTo(t*8+4,0),e.lineTo(t*8+132,f3),e.stroke();for(let n=0;n<520;n++){e.fillStyle=`rgba(${t()<.62?`240,247,255`:`12,16,48`},${.1+t()*.22})`;let n=t()*f3,r=t()*f3,i=5+t()*16;_3(e,()=>e.fillRect(n,r,1.5,i))}},pana(e){let t=f3/10;for(let n=0;n<10;n++){let r=e.createLinearGradient(n*t,0,(n+1)*t,0);r.addColorStop(0,`rgba(20,6,26,.62)`),r.addColorStop(.16,`rgba(20,6,26,.24)`),r.addColorStop(.42,`rgba(255,248,232,.30)`),r.addColorStop(.62,`rgba(255,248,232,.12)`),r.addColorStop(.86,`rgba(20,6,26,.26)`),r.addColorStop(1,`rgba(20,6,26,.62)`),e.fillStyle=r,e.fillRect(n*t,0,26.1,f3)}let n=p3(8);for(let r=0;r<900;r++){e.fillStyle=`rgba(${n()<.5?`255,248,232`:`20,6,26`},${.06+n()*.12})`;let r=Math.floor(n()*10)*t+t*(.2+n()*.6),i=n()*f3;_3(e,()=>e.fillRect(r,i,1.6,3+n()*5))}},malla(e){e.fillStyle=`rgba(255,248,232,.10)`,e.fillRect(0,0,f3,f3);let t=f3/16;for(let n=0;n<=16;n++)for(let r=0;r<=16;r++){let i=(r+n%2*.5)*t,a=n*t;e.fillStyle=`rgba(255,248,232,.34)`,e.beginPath(),e.arc(i,a+1.3,t*.37,0,7),e.fill(),e.fillStyle=`rgba(24,8,24,.72)`,e.beginPath(),e.arc(i,a,t*.31,0,7),e.fill()}}};function x3({tejido:e,dibujo:t},n){let[r,i]=m3(f3),a=l3[n].c;return i.fillStyle=e===`vaquero`?h3(a,-.16):a,i.fillRect(0,0,f3,f3),i.save(),v3[t]?.(i,a),i.restore(),b3[e](i),r}var S3=(e,t,n,r,i=-Math.PI/2)=>{e.beginPath();for(let a=0;a<10;a++){let o=i+a*Math.PI/5,s=a%2?r*.52:r;e.lineTo(t+Math.cos(o)*s,n+Math.sin(o)*s)}e.closePath()},C3=(e,t,n,r)=>{for(let[i,a,o,s]of[[0,.34,.52,.42],[-.66,-.1,.21,.28],[-.25,-.52,.22,.3],[.25,-.52,.22,.3],[.66,-.1,.21,.28]])e.beginPath(),e.ellipse(t+i*r,n+a*r,o*r,s*r,0,0,7),e.fill()},w3={estrella:{caja:[-78,104,78,260],pinta(e){let[t,n]=m3(256);return n.lineJoin=`round`,S3(n,128,134,104),n.lineWidth=16,n.strokeStyle=g3,n.stroke(),n.fillStyle=`#f7bd37`,n.fill(),n.save(),n.clip(),n.globalAlpha=.35,n.drawImage(x3({tejido:`lona`},`mostaza`),0,0),n.restore(),S3(n,128,134,84),n.setLineDash([9,7]),n.lineWidth=3.4,n.strokeStyle=`#b8761a`,n.stroke(),t}},huella:{caja:[-50,14,50,114],pinta(){let[e,t]=m3(256);return t.fillStyle=g3,t.beginPath(),t.arc(128,128,112,0,7),t.fill(),t.setLineDash([10,8]),t.lineWidth=4,t.strokeStyle=`#c9ab7c`,t.beginPath(),t.arc(128,128,99,0,7),t.stroke(),t.fillStyle=`#5a3322`,C3(t,128,128,78),e}},bolsillos:{caja:[360,-330,-360,0],pinta(e,t){let[n,r]=m3(1024,469),i=t?`#f3b65a`:h3(e,.55),a=1024/720,o=(e,t=3.2)=>{r.setLineDash([]),r.strokeStyle=`rgba(14,8,30,.42)`,r.lineWidth=t*2.2,r.save(),r.translate(0,2.2),r.beginPath(),e(),r.stroke(),r.restore(),r.setLineDash([11,7]),r.lineCap=`butt`,r.strokeStyle=i,r.lineWidth=t,r.beginPath(),e(),r.stroke()};r.scale(1,1);for(let e of[0,11])o(()=>{r.moveTo(74*a,40*a),r.quadraticCurveTo(92*a,(104+e)*a,176*a,(112+e)*a)});o(()=>{r.moveTo(1,38*a),r.lineTo(1,190*a)}),o(()=>{r.moveTo(24*a,38*a),r.lineTo(24*a,104*a),r.quadraticCurveTo(22*a,134*a,2,146*a)});for(let e of[0,9]){let t=508+e,n=648-e,i=66+e*.8,s=172-e;o(()=>{r.moveTo(t*a,i*a),r.lineTo(n*a,i*a),r.lineTo((n-4)*a,(s-26)*a),r.lineTo((t+n)/2*a,s*a),r.lineTo((t+4)*a,(s-26)*a),r.closePath()},2.8)}return n}}},T3=(e,t,n=80)=>{let[r,i]=m3(n),a=i.createPattern(x3(e,t),`repeat`);return a.setTransform(new DOMMatrix().scale(n/210)),i.beginPath(),i.arc(n/2,n/2,n/2-1,0,7),i.fillStyle=a,i.fill(),r},E3={corta:[[`M32 14C38 21 58 21 64 14L78 19 92 38 79 48 73 42V82C62 86 34 86 23 82V42L17 48 4 38 18 19Z`],`M32 14C38 21 58 21 64 14M23 42L25 27M73 42L71 27`],larga:[[`M32 14C38 21 58 21 64 14L77 19 93 68 80 73 72 45V82C62 86 34 86 24 82V45L16 73 3 68 19 19Z`],`M32 14C38 21 58 21 64 14M24 45L26 28M72 45L70 28M90 61L78 65M6 61L18 65`],pantalon:[[`M24 10H72L80 86C73 89 62 89 55 86L48 42 41 86C34 89 23 89 16 86Z`],`M23 19H73M48 19V42M27 20C29 29 25 33 21 35M69 20C67 29 71 33 75 35M17 78C25 81 34 81 42 78M54 78C62 81 71 81 79 78`],corto:[[`M22 20H74L84 66C75 70 62 70 54 67L48 48 42 67C34 70 21 70 12 66Z`],`M21 30H75M48 30V48M14 60C23 63 34 63 43 60M53 60C62 63 73 63 82 60`],gorra:[[`M12 58C10 30 28 16 46 16 66 16 80 32 80 56 90 58 96 66 92 72 78 64 62 62 44 64 32 65 20 64 12 58Z`],`M46 16C40 28 36 44 38 63M46 16C58 24 66 40 68 60M12 58C32 60 56 54 80 56`]};function e6(e,t,n=192){let[r,i]=m3(n),a=n/96,o=l3[t].c,[[s],c]=E3[e.malla],l=new Path2D(s),u=i.createPattern(x3(e,t),`repeat`);i.scale(a,a),e.tipo===`gorra`&&i.translate(-6,4),u.setTransform(new DOMMatrix().scale(.155)),i.fillStyle=u,i.fill(l),i.save(),i.clip(l),e.sello===`estrella`&&(i.lineJoin=`round`,S3(i,48,50,15),i.lineWidth=3,i.strokeStyle=g3,i.stroke(),i.fillStyle=`#f7bd37`,i.fill()),e.sello===`huella`&&(i.fillStyle=g3,i.beginPath(),i.arc(52,42,11,0,7),i.fill(),i.fillStyle=`#5a3322`,C3(i,52,42,7.6)),e.tejido===`malla`&&(i.fillStyle=g3,i.fill(new Path2D(`M46 16C58 24 66 40 68 60L38 63C36 44 40 28 46 16Z`))),e.tipo===`gorra`&&e.tejido!==`malla`&&(i.globalAlpha=.82,i.fillStyle=l3[t].par,i.fill(new Path2D(`M12 58C32 60 56 54 80 56 90 58 96 66 92 72 78 64 62 62 44 64 32 65 20 64 12 58Z`)),i.globalAlpha=1);let d=i.createLinearGradient(0,8,0,90);return d.addColorStop(0,`rgba(255,255,255,.16)`),d.addColorStop(1,`rgba(20,6,26,.22)`),i.fillStyle=d,i.fillRect(0,0,96,96),i.restore(),i.lineJoin=i.lineCap=`round`,i.lineWidth=1.5,i.strokeStyle=h3(o,-.45),i.stroke(new Path2D(c)),i.lineWidth=2.6,i.strokeStyle=h3(o,-.66),i.stroke(l),r}var t6=`./`,n6=new rl(new Uint8Array(4),1,1);n6.needsUpdate=!0;var r6=class e{static async crea(t){let[n,r]=await Promise.all([fetch(`${t6}${t.id}/ropa.json?v=1b9040a1`).then(e=>e.json()),fetch(`${t6}${t.id}/ropa.bin?v=1b9040a1`).then(e=>e.arrayBuffer())]);return new e(t,n,r)}constructor(e,t,n){this.m=e,this.D=t,this.b=n,this.geo={},this.lleva={},this.g=new mi,e.g.add(this.g),e.esconde(new Uint8Array(n,t.piel,t.n),new Uint8Array(n,t.pelo,t.n))}forma(e){if(this.geo[e])return this.geo[e];let{D:t,b:n}=this,r=t.prendas[e].map(e=>[t.trozos[e.replace(`-`,``)],e[0]===`-`]),i=r.reduce((e,[t])=>e+t.v,0),a=new Float32Array(i*3),o=new Int8Array(i*4),s=new Uint16Array(i*2),c=new Float32Array(i*2),l=new Uint8Array(i*4),u=new Uint8Array(i*4),d=new Uint8Array(i*4),f=new Uint16Array(r.reduce((e,[t])=>e+t.i,0)),p=this.m.h.D.huesos.map((e,t,n)=>e.n.endsWith(`_i`)?n.findIndex(t=>t.n===e.n.slice(0,-1)+`d`):t),m=0,h=0;for(let[e,t]of r){let r=new Int16Array(n,e.p,e.v*3),i=new Int8Array(n,e.r,e.v*3),g=new Int16Array(n,e.u,e.v*2),_=new Uint8Array(n,e.e,e.v*4),v=new Uint8Array(n,e.hi,e.v*4),y=new Uint8Array(n,e.hw,e.v*4),b=new Uint16Array(n,e.t,e.i),x=t?-1:1;s.set(new Uint16Array(n,e.b,e.v*2),m*2),l.set(_,m*4),d.set(y,m*4);for(let n=0;n<e.v;n++){let e=m+n;a[e*3]=x*r[n*3]/31750,a[e*3+1]=r[n*3+1]/31750,a[e*3+2]=r[n*3+2]/31750,o[e*4]=x*i[n*3],o[e*4+1]=i[n*3+1],o[e*4+2]=i[n*3+2],c[e*2]=g[n*2]/8,c[e*2+1]=g[n*2+1]/8;for(let r=0;r<4;r++)u[e*4+r]=t&&y[n*4+r]?p[v[n*4+r]]:v[n*4+r]}for(let n=0;n<e.i;n+=3)f[h+n]=b[n]+m,f[h+n+1]=b[n+(t?2:1)]+m,f[h+n+2]=b[n+(t?1:2)]+m;m+=e.v,h+=e.i}let g=new xo,_=(e,t,n,r)=>g.setAttribute(e,new ro(t,n,r));return _(`position`,a,3),_(`normal`,o,4,!0),_(`uv`,s,2,!0),_(`telaUv`,c,2),_(`borde`,l,4,!0),_(`skinIndex`,u,4),_(`skinWeight`,d,4,!0),g.setIndex(new ro(f,1)),this.geo[e]=g}pinta(e,t,n){let r=u3[t],i=l3[n].c,o=w3[r.sello],s=e.u,c=(e,t)=>{let n=new Cl(e);return n.colorSpace=_t,n.anisotropy=8,t&&(n.wrapS=n.wrapT=a),n.flipY=!t,n};e.mesh.material.map?.dispose(),s.selloT.value!==n6&&s.selloT.value.dispose(),e.mesh.material.map=c(x3(r,n),!0),s.selloT.value=o?c(o.pinta(i,r.tejido===`vaquero`)):n6,s.selloR.value.set(...o?.caja??[9e5,9e5,9e5+1,9e5+1]);let l=r.tejido===`vaquero`?h3(i,-.3):r.dibujo===`rayas`?h3(i,-.1):h3(i,-.26);s.ribete.value.set(r.tejido===`lana`?h3(i,-.2):l),s.hilo.value.set(r.tejido===`vaquero`?`#f3b65a`:h3(i,.5)),s.visera.value.set(r.tejido===`malla`?i:l3[n].par),s.frente.value.set(g3),s.quien.value.set(+(r.tipo===`gorra`),+(r.tejido===`malla`),+(r.tejido===`punto`||r.tejido===`lana`),+(r.tejido===`vaquero`)),e.id=t,e.color=n}pon(e){let t=0;for(let n of[`camiseta`,`pantalon`,`gorra`]){let[r,i]=e[n]??[],a=this.lleva[n];if(!r){a&&(a.mesh.visible=!1);continue}let{malla:o}=u3[r],s=this.forma(o);if(!a){let e={selloT:{value:n6},selloR:{value:new sr},ribete:{value:new xi},hilo:{value:new xi},visera:{value:new xi},frente:{value:new xi},quien:{value:new sr}},t=new tl(s,ay(new ud({map:n6}),{...this.m.u,...e}));t.bind(this.m.h.esq,new U),t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0,this.g.add(t),a=this.lleva[n]={mesh:t,u:e}}a.mesh.geometry=s,a.mesh.visible=!0,(a.id!==r||a.color!==i)&&this.pinta(a,r,i),t|=this.D.tipo[o]}this.bits=t,this.desnudo=!1,this.g.visible=!0,this.m.tapa(t)}quita(e){e!==this.desnudo&&(this.desnudo=e,this.g.visible=!e,this.m.tapa(e?0:this.bits??0))}},i6=Math.PI/180,a6=26,o6=1.06,s6=1.36,c6=.5,l6=class{constructor(e,{dpr:t=2}={}){let n=this.r=new x0({canvas:e,antialias:!0,powerPreference:`high-performance`});this.tope=t,this.nivel=0,n.setPixelRatio(Math.min(devicePixelRatio||1,t)),n.shadowMap.enabled=!0,n.shadowMap.type=1,this.e=new Ci,this.cam=new ep(a6,1,.1,30),this.cam.position.set(0,1.1,4.8);let r=this.oc=new av(this.cam,e);Object.assign(r,{enableDamping:!0,dampingFactor:.08,enablePan:!1,rotateSpeed:.7,zoomSpeed:.8,minPolarAngle:48*i6,maxPolarAngle:87*i6}),r.target.set(0,c6,0),this.t=performance.now(),this.cab=new V,this.alto=.86,this.pies=[new V,new V],e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.perdido?.()})}async abre(e=`tigre`){let[t,n,r]=await Promise.all([hy.crea(e,this.ext),l4.crea(),m4.crea()]);this.m=t,this.p=n,this.a=r,this.vida=new E2(t),this.c=new s3(t),this.e.add(t.g,n.g,r.g,this.c.g),r.techo=this.techo??1,this.r.setClearColor(`#cfe6ea`),this.avanza(1/60),await this.r.compileAsync(this.e,this.cam)}async viste(e){if(this.quiere=e,!this.telas&&!Object.keys(e).length)return;let t=await(this.telas??=r6.crea(this.m).catch(e=>{throw this.telas=null,e}));this.ropa=t,this.quiere===e&&t.pon(e)}prende(){return this.c.prende(),this.r.compileAsync(this.e,this.cam).catch(()=>{})}mide(e,t,n=0,r=0,i=0){this.tam=[e,t,n,r,i],this.van=null,this.r.setSize(e,t,!1),this.marco=0,this.encuadra()}deja(e,t,n=0,r=!1){this.entero=r||!!this.van&&this.entero,this.van=[e,t,n]}encuadra(){let[e,t,n,r,i]=this.tam;this.techo=1-2*n/t,this.a&&(this.a.techo=this.techo),this.marco||=this.m?.F.marco??1,this.p?.mide(this.m.F.total);let a=this.cam,o=Math.max(120,t-n-r),s=Math.max(120,e-i),c=Math.tan(a6/2*i6),l=this.marco*Math.max(o6/2/(c*s/t),s6/2/(c*o/t));a.aspect=e/t,a.setViewOffset(e,t,i/2,(r-n)/2,e,t),a.updateProjectionMatrix();let u=a.position.clone().sub(this.oc.target);this.d||u.set(0,Math.sin(8*i6),Math.cos(8*i6)),u.setLength(this.d?u.length()*l/this.d:l),a.position.copy(this.oc.target).add(u),this.d=l,this.oc.minDistance=l*.34,this.oc.maxDistance=l*1.35}cuesta(e=4){let t=this.r.getContext(),n=this.px??=new Uint8Array(4),r=()=>t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),i=1e9;this.dibuja(),r();for(let t=0;t<e;t++){let e=performance.now();this.dibuja(),r(),i=Math.min(i,performance.now()-e)}return this.ms=i}ajusta(e){let t=[1,.69,.46,.36],n=this.nivel,r=n;for(;r<3&&e*t[r]/t[n]>23;)r++;return r!==n&&this.calidad(r),r!==n}async calienta(){for(let e=0;e<4;e++)this.avanza(1/60),this.dibuja(),await new Promise(requestAnimationFrame);this.ajusta(this.cuesta(6))}ritmo(e){let t=this.g??={t:e,c:0,malas:0,quieto:e+1500};t.c++;let n=e-t.t;n<1e3||(this.fps=t.c*1e3/n,t.t=e,t.c=0,n>1800||(this.cifra?.(Math.round(this.fps)),e<t.quieto||this.fps>38?t.malas=0:++t.malas<2||(t.malas=0,t.quieto=e+(this.nivel<3&&this.ajusta(this.cuesta(3))?1500:9e3))))}calidad(e){this.nivel=e,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.tope)*[1,.85,.72,.6][e]),this.r.setSize(this.tam[0],this.tam[1],!1),this.m.cuanto([1,.8,.6,.4][e]),this.p.calidad(e)}avanza(e){let t=this.oc,n=this.cam,r=this.vida,i=this.m.h.por;if(t.update(),this.d&&Math.abs(this.m.F.marco-this.marco)>1e-4&&(this.marco+=(this.m.F.marco-this.marco)*(1-Math.exp(-e*.9)),this.encuadra()),this.van&&this.d){let r=1-Math.exp(-e*6),i=this.van.map((e,t)=>e-this.tam[t+2]),a=i.every(e=>Math.abs(e)<.5);if(i.forEach((e,t)=>{this.tam[t+2]+=a?e:e*r}),this.encuadra(),this.entero){let e=n.position.distanceTo(t.target);n.position.sub(t.target).setLength(e+(this.d-e)*r).add(t.target)}a&&(this.van=null)}if(this.d){let r=gn.smoothstep(n.position.distanceTo(t.target),this.d*.36,this.d*.95),i=((this.alto-.17)*(1-r)+c6*this.marco*r-t.target.y)*(1-Math.exp(-e*7));t.target.y+=i,n.position.y+=i,n.lookAt(t.target)}n.updateMatrixWorld(),r.foco=this.c.cerca(this.cab),r.avanza(e,n);let a=r.P,{F:o}=this.m,s=a.anda*2*g2.zancada/g2.apoyo*g2.paso/1270*o.pierna[0]*o.talla*e,c=Math.max(this.noche??a.noche,a.penumbra);this.nox=this.nox===void 0?c:this.nox+(c-this.nox)*(1-Math.exp(-e*3)),this.cab.setFromMatrixPosition(i.cabeza.matrixWorld),this.cab.y+=.15*o.cab*o.talla,this.alto+=(this.cab.y-this.alto)*(1-Math.exp(-e*3)),this.pies[0].setFromMatrixPosition(i.pie_i.matrixWorld),this.pies[1].setFromMatrixPosition(i.pie_d.matrixWorld),this.p.asp=n.aspect,this.p.avanza(e,s,this.nox,n,t.target,this.pies),this.a.avanza(e,a,this.cab,n,o),this.c.avanza(e,a,this.cab,n,s)}aPantalla=e=>{let t=this.vp.copy(e).project(this.cam);return[(t.x+1)/2*this.tam[0],(1-t.y)/2*this.tam[1]]};vp=new V;toca(e,t){let[n,r]=this.tam,i=this.rayo??=new yp,a=this.bola??=new uo;return i.setFromCamera(new B(e/n*2-1,1-t/r*2),this.cam),a.center.copy(this.cab),a.radius=.29,i.ray.intersectsSphere(a)?`cabeza`:(a.center.setFromMatrixPosition(this.m.h.por.pecho.matrixWorld).y-=.06,a.radius=.25*this.m.F.talla,i.ray.intersectsSphere(a)?`panza`:null)}dibuja(){this.r.render(this.e,this.cam)}despierta(){this.usado=performance.now()}marcha(){this.despierta();let e=t=>{if(requestAnimationFrame(e),this.pausa||!this.vida){this.t=t,this.g=null;return}let n=this.tapado||t-this.usado>4e4;if(n&&t-this.t<30)return;let r=Math.min(.05,(t-this.t)/1e3);this.t=t,n?this.g=null:this.ritmo(t),this.antes?.(r),this.avanza(r),this.dibuja()};requestAnimationFrame(e)}},u6={tigre:{nombre:`Tigre`,propio:`Rayas`,el:`el tigre`,o:`o`,meta:6e3,ritmo:1,duerme:[21,6],retratos:[[179,268],[187,318],[222,360]],tesoros:[{id:`pelota`,nombre:`Pelota de rayas`,veces:1,cuenta:`Rueda a su lado cuando camina.`},{id:`mariposa`,nombre:`Mariposa dorada`,veces:7,cuenta:`Lo acompaña a todas partes.`},{id:`corona`,nombre:`Corona de flores`,veces:21,cuenta:`Se la pone en la cabeza.`}]},siames:{nombre:`Siamés`,propio:`Moka`,el:`el siamés`,o:`o`,meta:6e3,ritmo:1,duerme:[21,6],retratos:[[158,273],[192,327],[237,360]],tesoros:[{id:`pelota`,nombre:`Pelota de rayas`,veces:1,cuenta:`Rueda a su lado cuando camina.`},{id:`mariposa`,nombre:`Mariposa dorada`,veces:7,cuenta:`Lo acompaña a todas partes.`},{id:`corona`,nombre:`Corona de flores`,veces:21,cuenta:`Se la pone en la cabeza.`}]},leon:{nombre:`León`,propio:`Leo`,el:`el león`,o:`o`,meta:6e3,ritmo:1,duerme:[21,6],retratos:[[166,274],[192,325],[237,360]],tesoros:[{id:`pelota`,nombre:`Pelota de rayas`,veces:1,cuenta:`Rueda a su lado cuando camina.`},{id:`mariposa`,nombre:`Mariposa dorada`,veces:7,cuenta:`Lo acompaña a todas partes.`},{id:`corona`,nombre:`Corona de flores`,veces:21,cuenta:`Se la pone en la cabeza.`}]},picozapato:{nombre:`Picozapato`,propio:`Pico`,el:`el picozapato`,o:`o`,meta:6e3,ritmo:1,duerme:[21,6],retratos:[[154,282],[155,318],[168,360]],tesoros:[{id:`pelota`,nombre:`Pelota de rayas`,veces:1,cuenta:`Rueda a su lado cuando camina.`},{id:`mariposa`,nombre:`Mariposa dorada`,veces:7,cuenta:`Lo acompaña a todas partes.`},{id:`corona`,nombre:`Corona de flores`,veces:21,cuenta:`Se la pone en la cabeza.`}]},gatonegro:{nombre:`Gata negra`,propio:`Gata negra`,el:`la gata negra`,o:`a`,meta:6e3,ritmo:1,duerme:[21,6],retratos:[[224,301],[244,337],[278,360]],tesoros:[{id:`pelota`,nombre:`Pelota de rayas`,veces:1,cuenta:`Rueda a su lado cuando camina.`},{id:`mariposa`,nombre:`Mariposa dorada`,veces:7,cuenta:`Lo acompaña a todas partes.`},{id:`corona`,nombre:`Corona de flores`,veces:21,cuenta:`Se la pone en la cabeza.`}]}},d6=Object.keys(u6).filter(e=>!u6[e].oculto),f6=e({ATRAPADA:()=>4,AVISO:()=>35,BAJA:()=>p6,CADA_MONEDA:()=>100,CARICIA:()=>20,COLOREA:()=>10,DIAS:()=>30,ETAPAS:()=>bb,HORA:()=>h6,JUEGOS:()=>3,MAX_PASOS:()=>m6,POR_META:()=>40,SUELO:()=>10,TOPE:()=>60,TOPE_DIA:()=>60,VELA:()=>g6,VERSION:()=>1,acabaJuego:()=>mb,acariciar:()=>db,acumulado:()=>yb,adorna:()=>s8,anota:()=>f8,asear:()=>ub,avance:()=>wb,avisoHambre:()=>ib,colorea:()=>a8,comer:()=>lb,compra:()=>c8,crece:()=>Eb,cuenta:()=>n8,deOtras:()=>_b,descansa:()=>hb,despierta:()=>cb,diaDe:()=>S6,dormida:()=>rb,empiezaJuego:()=>pb,esId:()=>h8,estado:()=>ab,estrena:()=>t8,etapaDe:()=>Cb,faltaPara:()=>i8,hereda:()=>e8,historial:()=>p8,hoy:()=>vb,leePasos:()=>d8,limpia:()=>w6,masDias:()=>C6,monedas:()=>r8,nivelDe:()=>Sb,nuevo:()=>E6,pasa:()=>nb,pasosDe:()=>xb,pone:()=>o8,porCrecer:()=>Tb,puesta:()=>u8,quedan:()=>fb,revisa:()=>g8,tine:()=>l8,vuelve:()=>gb}),p6={comida:3,aseo:1.8,animo:1.2},m6=1e5,h6=36e5,g6=h6/12,_6=e=>String(e).padStart(2,`0`),{min:v6,max:y6,round:b6,floor:x6}=Math,S6=e=>{let t=new Date(e);return`${t.getFullYear()}-${_6(t.getMonth()+1)}-${_6(t.getDate())}`},C6=(e,t)=>{let[n,r,i]=e.split(`-`).map(Number);return S6(+new Date(n,r-1,i+t,12))},w6=e=>typeof e==`string`?[...e.replace(/[\p{C}\s]+/gu,` `).trim()].slice(0,16).join(``).trim():``,T6=()=>Object.fromEntries(Object.keys(c3).map(e=>[e,null])),E6=({id:e,nombre:t,ahora:n,especie:r=`tigre`})=>({version:1,id:e,especie:r,nombre:w6(t)||u6[r].propio,nacio:S6(n),n:{comida:80,aseo:100,animo:50},visto:n,vela:n+6*g6,meta:u6[r].meta,duerme:[...u6[r].duerme],dias:[],antes:0,tesoros:{},puestos:{},nivel:1,etapa:0,gastado:0,ropa:{},llevas:T6(),juegos:{dia:S6(n),n:0},sonido:!1}),eb=([e,t],n)=>{let r=new Date(n),i=r.getHours()+r.getMinutes()/60;return e>t?i>=e||i<t:i>=e&&i<t},tb=(e,t)=>{let n=new Date(e);return n.setHours(t,0,0,0),+n<=e&&n.setDate(n.getDate()+1),+n};function nb(e,t){if(t>e.visto&&!e.descansa){let n=function(e,t,n){if(t-e>864e6)return 240;let r=0;for(let i=e;i<t;){let e=v6(t,tb(i,n[0]),tb(i,n[1]));r+=(e-i)*(eb(n,i)?.5:1),i=e}return r/h6}(e.visto,t,e.duerme)*u6[e.especie].ritmo;for(let t in p6)e.n[t]=y6(10,e.n[t]-p6[t]*n)}return e.visto=t,e}var rb=(e,t)=>eb(e.duerme,t)&&t>=e.vela;function ib(e,t){if(!e||e.descansa)return null;let n=t=>nb({...e,n:{...e.n}},t).n.comida<35,r=!n(t),i=t;if(r){let r=y6(t,e.visto),a=r+72*h6;for(;a-r>1;){let e=x6((r+a)/2);n(e)?a=e:r=e}i=a}let[a,o]=e.duerme;return rb(e,i)&&(i=tb(i,o)),{id:e.id,nombre:e.nombre,cuando:i,vela:e.vela,acuesta:a,levanta:o,sinHambre:r}}function ab(e,t){let{comida:n,aseo:r,animo:i}=e.n;return rb(e,t)?`duerme`:n<35?`hambre`:r<35?`sucio`:i<35?`aburrido`:eb(e.duerme,t)||eb(e.duerme,t+36e5)?`sueno`:i>60?`feliz`:`tranquilo`}var ob=(e,t)=>{nb(e,t),eb(e.duerme,t)&&(e.vela=y6(e.vela,t+g6))},sb=(e,t)=>{e.n.animo<60&&(e.n.animo=v6(60,e.n.animo+t))},cb=ob,lb=(e,t)=>{ob(e,t),e.n.comida=100},ub=(e,t)=>{ob(e,t),e.n.aseo=100},db=(e,t)=>{ob(e,t),sb(e,20)},fb=(e,t)=>3-(e.juegos.dia===S6(t)?e.juegos.n:0),pb=(e,t)=>fb(e,t)<1?!1:(ob(e,t),e.juegos={dia:S6(t),n:3-fb(e,t)+1},!0),mb=(e,t,n)=>{ob(e,t),sb(e,4*v6(5,y6(0,n)))},hb=(e,t)=>(nb(e,t),e.descansa=!0,e),gb=(e,t)=>(nb(e,t),delete e.descansa,e.desde=S6(t),ob(e,t),e),_b=(e,t)=>e.reduce((e,n)=>e+(n.dias.find(e=>e.dia===t)?.pasos??0),0),vb=(e,t)=>e.dias.find(e=>e.dia===S6(t))??{dia:S6(t),pasos:0,dado:0,mil:0,de:``},yb=e=>e.antes+e.dias.reduce((e,t)=>e+t.pasos,0),bb=[{id:`infante`,desde:1,pasos:2e3},{id:`adolescente`,desde:10,pasos:4e3},{id:`adulto`,desde:30,pasos:4e3}],xb=e=>{let t=0;return bb.forEach((n,r)=>{let i=v6(e,bb[r+1]?.desde??1/0);i>n.desde&&(t+=(i-n.desde)*n.pasos)}),t},Sb=e=>{let t=1;for(let[n,r]of bb.entries()){let i=x6((e-xb(r.desde))/r.pasos);if(i<0)break;t=v6(r.desde+i,bb[n+1]?.desde??1/0)}return t},Cb=e=>bb.findLastIndex(t=>e>=t.desde),wb=(e,t=0)=>{let n=y6(t,Sb(e)),r=xb(n),i=xb(n+1);return{nivel:n,lleva:y6(0,e-r),cuesta:i-r,faltan:i-e}},Tb=e=>e.nivel>0&&Cb(e.nivel)>e.etapa,Eb=e=>(Tb(e)&&e.etapa++,e.etapa),e8=(e,t)=>{if(e.nivel||!t?.nivel)return!1;for(let n of[`etapa`,`gastado`,`ropa`,`llevas`])e[n]=structuredClone(t[n]);return e.nivel=y6(t.nivel,Sb(yb(e))),e.llevas.gorra&&e.puestos.corona&&(e.puestos.corona=!1),!0},t8=e=>!e.nivel&&(e.nivel=Sb(yb(e)),!0),n8=(e,t=yb(e))=>{let n=x6(t/100)-e.gastado;return{monedas:y6(0,n),debe:y6(0,-n)}},r8=e=>n8(e).monedas,i8=(e,t)=>y6(0,(e.gastado+d3(t))*100-yb(e)),a8=e=>e.nivel>=10;function o8(e,t,n=!0){let r=u3[t].tipo;return n&&!Object.hasOwn(e.ropa,t)?!1:(e.llevas[r]=n?t:e.llevas[r]===t?null:e.llevas[r],n&&r===`gorra`&&e.puestos.corona&&(e.puestos.corona=!1),!0)}function s8(e,t,n){e.tesoros[t]&&(e.puestos[t]=n,t===`corona`&&n&&(e.llevas.gorra=null))}function c8(e,t,n){return!Object.hasOwn(u3,t)||Object.hasOwn(e.ropa,t)||r8(e)<d3(t)?!1:(e.gastado+=d3(t),e.ropa[t]=a8(e)&&Object.hasOwn(l3,n??``)?n:u3[t].color,o8(e,t))}function l8(e,t,n){return!a8(e)||!Object.hasOwn(e.ropa,t)||!Object.hasOwn(l3,n)?!1:(e.ropa[t]=n,!0)}var u8=e=>Object.fromEntries(Object.entries(e.llevas).filter(([,e])=>e).map(([t,n])=>[t,[n,e.ropa[n]]]));function d8(e){if(typeof e==`string`){let t=/^\D*?(\d[\d., \u00a0\u202f]*)/.exec(e);if(!t||/-\s*\d/.test(e))return null;let n=t[1].replace(/[ \u00a0\u202f]/g,``).replace(/[.,]+$/,``),r=y6(n.lastIndexOf(`.`),n.lastIndexOf(`,`));if(r>=0){let e=n.length-r-1,t=n[r],i=n.split(t).length>2;n=e===3&&(i||r<=3||/[.,]/.test(n.slice(0,r)))?n.replace(/[.,]/g,``):n.slice(0,r).replace(/[.,]/g,``)+`.`+n.slice(r+1)}e=Number(n)}return typeof e==`number`&&Number.isFinite(e)&&e>=0?v6(m6,b6(e)):null}function f8(e,t,n,r,i){let a=S6(i),o=[],s=d8(n);if(s===null||!m8(t)||t>a||t<e.nacio||t<=C6(a,-30))return o;nb(e,i);let c=e.dias.find(e=>e.dia===t);if(c||(c={dia:t,pasos:0,dado:0,mil:0,de:``},e.dias.push(c),e.dias.sort((e,t)=>e.dia<t.dia?-1:1)),c.pasos=s,c.de=r,t>=C6(a,-1)){let t=v6(60,40*s/e.meta);t>c.dado&&(e.n.animo=v6(100,e.n.animo+t-c.dado),c.dado=t)}let l=x6(s/1e3),u=s>=e.meta&&!c.meta;u&&(c.meta=!0),l>c.mil?(c.mil=l,t===a&&o.push({tipo:`millar`,pasos:l*1e3,meta:u})):u&&t===a&&o.push({tipo:`millar`,pasos:s,meta:!0});for(let t of u6[e.especie].tesoros)!e.tesoros[t.id]&&yb(e)>=t.veces*u6[e.especie].meta&&(e.tesoros[t.id]=a,e.puestos[t.id]=!(t.id===`corona`&&e.llevas.gorra),o.push({tipo:`tesoro`,id:t.id}));if(e.nivel){let t=Sb(yb(e));t>e.nivel?(e.nivel=t,o.push({tipo:`nivel`,nivel:t})):t<e.nivel&&r===`mano`&&(e.nivel=t,e.etapa=v6(e.etapa,Cb(t)))}for(;e.dias[0]?.dia<=C6(a,-30);)e.antes+=e.dias.shift().pasos;return o}var p8=(e,t,n=30)=>{let r=S6(t),i=new Map(e.dias.map(e=>[e.dia,e.pasos]));return Array.from({length:n},(t,a)=>{let o=C6(r,a-n+1);return{dia:o,pasos:i.get(o)??0,antes:o<e.nacio}})},m8=e=>typeof e==`string`&&/^20\d\d-\d\d-\d\d$/.test(e)&&C6(e,0)===e,h8=e=>typeof e==`string`&&/^[a-z2-7]{16}$/.test(e);function g8(e){let t=e=>{throw Error(e)},n=(e,n,r,i)=>typeof e==`number`&&e>=n&&e<=r?e:t(i),r=(e,r,i,a)=>Number.isInteger(e)?n(e,r,i,a):t(a),i=(e,n)=>m8(e)?e:t(n),a=(e,n)=>typeof e==`object`&&e&&!Array.isArray(e)?e:t(n);a(e,`no es una partida`),e.version!==1&&t(`version`),typeof e.especie==`string`&&Object.hasOwn(u6,e.especie)||t(`especie`),h8(e.id)||t(`id`);let o=w6(e.nombre);o&&o===e.nombre||t(`nombre`),a(e.n,`necesidades`),a(e.tesoros,`tesoros`),a(e.puestos,`puestos`),a(e.juegos,`juegos`),Array.isArray(e.duerme)&&e.duerme.length===2&&e.duerme[0]!==e.duerme[1]||t(`sueño`),(!Array.isArray(e.dias)||e.dias.length>32)&&t(`días`);let s=e.dias.map(e=>{a(e,`día`);let o={dia:i(e.dia,`día`),pasos:r(e.pasos,0,m6,`pasos`),dado:n(e.dado,0,60,`ánimo dado`),mil:r(e.mil,0,m6/1e3,`millares`),de:[``,`mano`,`iphone`,`android`,`otro`].includes(e.de)?e.de:t(`origen`)};return e.meta===!0&&(o.meta=!0),o});s.some((e,t)=>t&&e.dia<=s[t-1].dia)&&t(`días repetidos`);let c={},l={};for(let{id:t}of u6[e.especie].tesoros)Object.hasOwn(e.tesoros,t)&&(c[t]=i(e.tesoros[t],`tesoro`),l[t]=e.puestos[t]===!0);let u={},d=T6(),f=a(e.ropa??{},`ropa`),p=a(e.llevas??{},`lo puesto`);for(let e in u3)Object.hasOwn(f,e)&&(u[e]=typeof f[e]==`string`&&Object.hasOwn(l3,f[e])?f[e]:t(`color`));for(let e in d)typeof p[e]==`string`&&Object.hasOwn(u,p[e])&&u3[p[e]].tipo===e&&(d[e]=p[e]);return d.gorra&&l.corona&&(l.corona=!1),{version:1,id:e.id,especie:e.especie,nombre:o,nacio:i(e.nacio,`nacimiento`),n:Object.fromEntries(Object.keys(p6).map(t=>[t,n(e.n[t],10,100,t)])),visto:n(e.visto,0,41e11,`hora`),vela:n(e.vela,0,41e11,`vela`),meta:r(e.meta,500,5e4,`meta`),duerme:e.duerme.map(e=>r(e,0,23,`sueño`)),dias:s,antes:r(e.antes,0,1e9,`pasos de antes`),tesoros:c,puestos:l,nivel:r(e.nivel??0,0,1e6,`nivel`),etapa:r(e.etapa??0,0,bb.length-1,`edad`),gastado:r(e.gastado??0,0,1e8,`monedas`),ropa:u,llevas:d,juegos:{dia:i(e.juegos.dia,`juegos`),n:r(e.juegos.n,0,3,`juegos`)},sonido:((e,n)=>typeof e==`boolean`?e:t(n))(e.sonido,`sonido`),...Number.isFinite(e.guardado)&&{guardado:n(e.guardado,0,41e11,`guardado`)},...e.descansa===!0&&{descansa:!0},...e.desde!==void 0&&{desde:i(e.desde,`desde cuándo`)},...e.buzon!==void 0&&e.buzon!==e.id&&{buzon:h8(e.buzon)?e.buzon:t(`buzón`)}}}var _8=`walkpet_state_v1`,v8=`walkpet_mascotas_v1`,y8=`walkpet-3d`,b8=e=>{try{return g8(JSON.parse(e))}catch{return null}},x8=(e,t=_8)=>{let n=[],r=t=>{try{let n=JSON.parse(e.getItem(t));return typeof n==`object`&&n?n:null}catch{return null}};return{carga(){let n=null;try{n=e.getItem(t)}catch{return null}let r=n&&b8(n);if(r)return r;try{return n&&e.setItem(t+`_danada`,n),b8(e.getItem(t+`_antes`)??``)}catch{return null}},guarda(n){try{let r=e.getItem(t);return r&&b8(r)&&e.setItem(t+`_antes`,r),e.setItem(t,JSON.stringify(n)),!0}catch{return!1}},borra(){try{let n=e.getItem(t);n&&e.setItem(t+`_borrada`,n),e.removeItem(t),e.removeItem(t+`_antes`)}catch{}},descansan(){let i=r(`walkpet_mascotas_v1`)??r(`walkpet_mascotas_v1_antes`)??{},a=[],o=Array.isArray(i.dejadas)?i.dejadas.filter(h8):[];n=[];for(let e of Array.isArray(i.otras)?i.otras:[])try{let t=g8(e);a.some(e=>e.id===t.id)||a.push(t)}catch{n.push(e)}let s=null;try{s=b8(e.getItem(t+`_danada`)??``)}catch{}return s&&(!a.some(e=>e.id===s.id)&&!o.includes(s.id)&&a.push({...s,descansa:!0}),this.guardaDescansan(a,o)&&e.removeItem(t+`_danada`)),{otras:a,dejadas:o}},guardaDescansan(t,i=[]){try{return r(`walkpet_mascotas_v1`)&&e.setItem(v8+`_antes`,e.getItem(v8)),e.setItem(v8,JSON.stringify({otras:[...t,...n],dejadas:i.slice(-60)})),!0}catch{return!1}}}},S8=(e,t,n=[])=>JSON.stringify({juego:y8,fecha:t,partida:e,...n.length&&{otras:n}},null,1);function C8(e){if(typeof e!=`string`||!e.trim())return{error:`No hay nada que leer.`};if(e.length>2e5)return{error:`Es demasiado grande para ser una copia del juego.`};let t;try{t=JSON.parse(e.slice(e.indexOf(`{`),e.lastIndexOf(`}`)+1))}catch{return{error:`No es una copia de WalkPet, o está cortada.`}}if(typeof t!=`object`||!t||t.juego!==`walkpet-3d`)return{error:`No es una copia de WalkPet.`};try{let e=g8(t.partida),n=[];for(let r of Array.isArray(t.otras)?t.otras:[]){let t=g8(r);[e,...n].some(e=>e.id===t.id)||n.push(t)}return{partida:e,otras:n}}catch(e){return{error:e.message===`version`?`La copia es de otra versión del juego.`:e.message===`especie`?`La copia trae un animal que este juego todavía no conoce. Cierra el juego, ábrelo otra vez y vuelve a probar.`:`La copia está dañada. No se cambió nada.`}}}var w8=window.WalkPetAndroid,T8=`walkpet-base`,E8=new Set,ex=document.documentElement.style,tx=e=>[`arriba`,`derecha`,`abajo`,`izquierda`].forEach((t,n)=>ex.setProperty(`--m-`+t,e[n]+`px`)),nx=(e,t)=>new Promise(n=>{let r=e=>{clearTimeout(i),E8.delete(r),n(e)},i=setTimeout(()=>r(null),t);E8.add(r),e()}),X={hay:!!w8,permiso:``,existe:!0,google:``,hora:0,dias:{},alPermitir:null,alContar:null,alCopiar:null,alAtras:null,get cuenta(){return this.hay&&this.permiso===`si`},get version(){return w8?.version()},lee:()=>nx(()=>w8.pasos(),7e3),pide:()=>nx(()=>w8.permiso(),12e4),ajustes:()=>w8.ajustes(),copia:e=>w8.copiaTexto(e),envia:(e,t)=>w8.envia(e,t),recibido:()=>w8?.copia()??null,tieneAvisos:typeof w8?.avisos==`function`,alAvisar:null,avisoEstado:()=>JSON.parse(w8.avisos()),avisoCambia:(e,t)=>w8.avisosCambia(e,t),avisoMascota:e=>w8.avisosMascota(e?JSON.stringify(e):``),avisoPermiso:()=>w8.avisosPermiso(),avisoReloj:()=>w8.avisosReloj(),avisoPrueba:()=>w8.avisosPrueba(),barras(e,t){let n=`${e} ${t}`;w8&&n!==this.era&&(this.era=n,w8.barras?.(e,t))},sigueDesde(e,t){try{localStorage.setItem(T8,JSON.stringify({dia:e,pasos:Math.max(0,t-(this.dias[e]??0))}))}catch{}},async pasos(){let e=await this.lee();if(e?.permiso!==`si`)return null;let t=null;try{t=JSON.parse(localStorage.getItem(T8))}catch{}let n={...e.dias};return t&&n[t.dia]&&(n[t.dia]+=t.pasos),{bien:!0,sube:!0,dias:Object.fromEntries(Object.entries(n).map(([e,t])=>[e,{pasos:t,de:`mano`}]))}}};w8&&(tx(JSON.parse(w8.margenes())),window.alAndroid=(e,t)=>{if(e===`margenes`)tx(t);else if(e===`copia`)X.alCopiar?.();else if(e===`atras`)return!!X.alAtras?.();else if(e===`avisos`)X.alAvisar?.();else if(e===`pasos`){let e=X.permiso&&X.permiso!==`si`;if(Object.assign(X,{permiso:t.permiso,existe:t.permiso!==`si`||t.contador||!t.google||t.google===`si`,google:t.google,hora:t.hora,dias:t.dias}),e&&t.permiso===`si`&&X.alPermitir?.(),E8.size)for(let e of[...E8])e(t);else X.alContar?.()}});var rx={hay:!1,hora:0,ultimo:null,debe:!1,manda:async()=>null,guarda:async()=>null,pronto(){},trae:async()=>null,familia:async()=>null,pasos:async()=>X.hay?X.pasos():null,tigres:async()=>[],direccion:()=>``},ix=e=>440*2**((e-69)/12),{PI:ax,sin:ox,cos:sx,exp:cx,floor:lx,round:ux,max:dx,min:fx,abs:px}=Math,mx={c:72,d:74,e:76,f:77,g:79,a:81,b:83,C:84,D:86,E:88},hx=e=>e.split(`|`).map(e=>e.trim().split(/\s+/).map(e=>[mx[e[0]]??0,+e.slice(1)])),gx={a:hx(`g1.5 e.5 g1 a1 | g1 e2 _1 | a1.5 g.5 e1 c1 | d3 _1 | g1.5 e.5 g1 C1 | b1 a2 _1 | f1 a1 g1 d1 | c3 _1`),b:hx(`C1.5 a.5 f1 a1 | b1.5 g.5 e1 g1 | a1.5 f.5 d1 f1 | e3 _1 | C1.5 a.5 C1 D1 | b1 g1 e1 g1 | f1 a1 C1 a1 | g3 _1`)},_x={C:[48,43,60,64,67],Am:[45,52,60,64,67],FM:[41,48,60,64,69],F:[41,48,60,65,69],Gs:[43,50,60,65,69],G:[43,50,59,62,65],Dm:[50,45,60,65,69],Em:[52,47,59,62,67],A7:[45,52,61,64,67]},vx=Object.fromEntries(Object.entries({a:`C Am FM Gs C Am Dm,G C`,b:`F Em Dm C F Em,A7 Dm Gs,G`,i:`F C Dm Am F Em Dm Gs`}).map(([e,t])=>[e,t.split(` `).map(e=>e.split(`,`))])),yx={dia:[`a`,`a2`,`b`,`a`,`i`],noche:[`a`,`i`,`b`,`i`]},bx={a3:[86,91,93],a7:[88,91,96],b3:[84,88,91],b7:[86,91,95]};function xx(e,t=Math.random){let n=(e,n)=>e+(n-e)*t(),r=(t,n,r=1)=>e.createBuffer(r,lx(n*t),n),i=(t,n={})=>{let r=e[`create`+t]();for(let e in n)r[e]?.setValueAtTime?r[e].value=n[e]:r[e]=n[e];return r},a=(e,t,n,r)=>{let i=2*r*sx(n),a=r*r,o=e.length,s=t*r*ox(n),c=0;for(let t=1;t<o;t++){e[t]+=s;let n=i*s-a*c;c=s,s=n}},o=e=>{let n=24e3,i=ix(e),a=ux(n/i-.5),o=r(2.3,n),s=o.getChannelData(0),c=s.length,l=1-cx(-2*ax*fx(5e3,9*i)/n),u=10**(-3*a/(n*(e<56?2.4:1.7))),d=new Float32Array(a),f=ux(a*.23),p=0,m=0,h=0,g=0;for(let e=-a;e<a;e++)p+=l*(t()*2-1-p),m+=l*(p-m),e>=0&&(d[e]=m,h+=m/a);for(let e=0;e<a;e++)s[e]=d[e]-d[(e+a-f)%a];for(let e=a;e<c;e++)s[e]=u*.5*(s[e-a]+(e>a?s[e-a-1]:s[a-1]));for(let e=0;e<a*2;e++)g=dx(g,px(s[e]));let _=1/g;for(let e=0;e<c;e++)s[e]*=_;for(let e=0;e<60;e++)s[e]*=e/60;for(let e=1;e<2880;e++)s[c-e]*=e/2880;return{b:o,f:n/(a+.5)}},s=e=>{let n=32e3,i=ix(e),o=r(2.4,n),s=o.getChannelData(0),c=s.length,l=(620/i)**.4;for(let[e,t,r]of[[1,1,2.1],[2.002,.15,1],[3.01,.05,.5],[5.42,.075,.15],[8.93,.018,.06]])i*e<n*.45&&a(r<.3?s.subarray(0,n*r*2|0):s,t,2*ax*i*e/n,10**(-3/(n*r*l)));let u=0;for(let e=0;e<n*.006;e++)u+=.25*(t()*2-1-u),s[e]+=u*.22*(1-e/(n*.006));for(let e=1;e<4800;e++)s[c-e]*=e/4800;return{b:o,f:i}},c=()=>{let e=32e3,t=r(.17,e),n=t.getChannelData(0);for(let t=0;t<4;t++)for(let r=0,i=lx(e*.024);r<i;r++)n[lx(t*e*.037)+r]=ox(ax*r/i)**2*ox(2*ax*4350*r/e)*[.55,.9,1,.8][t];return{b:t,f:1}},l=new Map,u=(e,t)=>{let n=e===o?41+3*ux((t-41)/3):e===s?72+3*ux((t-72)/3):0,r=e.name+n;return l.has(r)||l.set(r,e(n)),l.get(r)},d=()=>{let t=_(r(1.9,e.sampleRate,2));return[()=>t(0),()=>t(1),()=>ne(),...[45,48,60,64,67,41,43,50,52,69].map(e=>()=>u(o,e)),...[79,76,81,72,84,86,74,88,91,96].map(e=>()=>u(s,e))]},f=null,p=i(`Gain`),m=i(`Gain`,{gain:0}),h=i(`Gain`,{gain:0}),g=i(`Convolver`),_=n=>r=>{let i=e.sampleRate,a=n.getChannelData(r),o=a.length,s=10**(-3/(1.75*i)),c=0,l=1,u=.68;for(let e=lx(i*.014);e<o;e++)e&127||(u=.62*cx(-e/i*1.5)+.06),c+=u*(t()*2-1-c),l*=s,a[e]=c*l;r&&(g.buffer=n)},v=new Map([[m,i(`Gain`)],[h,i(`Gain`)]]);for(let[e,t]of v)e.connect(p),t.connect(g);g.connect(p);let y=(e,t,n,r)=>{let a=i(`Gain`),o=i(`StereoPanner`,{pan:t}),s=i(`Gain`,{gain:n});return(r?a.connect(r):a).connect(o).connect(e),o.connect(s).connect(v.get(e)),a},b={bajo:y(m,-.12,.1),medio:y(m,-.34,.22),canto:y(m,.2,.34),chispa:y(m,.55,.6),colchon:y(m,0,.5,i(`BiquadFilter`,{type:`lowpass`,frequency:850,Q:.3})),izq:y(h,-.75,.55),cen:y(h,.1,.8),der:y(h,.8,.5),aire:y(h,0,0,i(`BiquadFilter`,{type:`bandpass`,frequency:520,Q:.45}))},x=(e,t,n,r,a,o=0,s=1)=>{let{b:l,f:d}=u(e,t),f=i(`BufferSource`,{buffer:l,playbackRate:e===c?s:ix(t)/d}),p=i(`Gain`,{gain:r});n=dx(0,n),f.connect(p).connect(a),f.start(n),o&&(p.gain.setValueAtTime(r,n+o),p.gain.setTargetAtTime(0,n+o,.07),f.stop(n+o+.5))},S=(e,t,n,r)=>{let a=i(`Gain`,{gain:0});a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(r,e+fx(1.1,t*.45)),a.gain.setValueAtTime(r,e+t*.8),a.gain.linearRampToValueAtTime(0,e+t+1),a.connect(b.colchon);let o=i(`Gain`,{gain:.3});o.connect(a);for(let r of n)for(let n of[0,-3,3]){let s=i(`Oscillator`,{type:`triangle`,frequency:ix(r),detune:n});s.connect(n?o:a),s.start(e),s.stop(e+t+1.05)}},C=!1,w=!1,T=0,E=0;function D(e,r,i){let a=C?1:60/92,c=C?.5:.6,l=r[0],u=vx[l][i].map(e=>_x[e]),d=C?.72:1,f=!C&&l===`a`,p=t=>{let r=lx(t),i=t-r;return e+(r+(i===.5?c:i))*a+n(-.007,.007)+.01},m=()=>n(.88,1.1)*d;if((u.length>1?u:[u[0],null]).forEach((e,n)=>{let r=e??u[0],i=e?r[0]:r[1],s=n*2;if(f){x(o,i,p(s),.3*m(),b.bajo,1.75*a);let e=.125*m();(n===0||t()<.8)&&r.slice(2).forEach((t,n)=>x(o,t,p(s+1)+n*.016,e*(1-n*.08),b.medio,.72*a)),n===1&&t()<.4&&x(o,r[4],p(3.5),.1*m(),b.medio,.4*a)}else[i,...e?[r[2],r[3],r[4]]:[r[3],r[4],r[3]]].forEach((t,r)=>x(o,t,p(s+r/2),(r?.105:n?.17:.24)*m(),r?b.medio:b.bajo,(e&&u.length>1?2:4)*a-(r/2+(u.length>1?0:s))*a))}),(!f||r===`a2`&&i>3)&&u.forEach((t,n)=>S(e+n*2*a,4*a/u.length,t.slice(2),.02*d)),gx[l]){let e=0;for(let[t,n]of gx[l][i]){if(t){let n=(e===0?.225:.19)*m()*(t>83?.85:1);x(s,t,p(e),n,b.canto),r===`a2`&&x(o,t-12,p(e)+.012,n*.42,b.medio)}e+=n}}let h=bx[l+i];if(h&&t()<.8&&h.forEach((e,t)=>x(s,e,p(1.5+t/2),(.05+.012*t)*d,b.chispa)),l===`i`)for(let e=1;e<8;e++)t()<.24&&x(s,u[0][2+lx(t()*3)]+24,p(e/2),n(.04,.075)*d,b.chispa);return 4*a}let O=0,ee=[0,0],k=0,A=null,j=(e,t,n,r)=>{let a=i(`Oscillator`),o=i(`Gain`,{gain:0}),s=e;o.gain.setValueAtTime(0,e);for(let[r,i,c,l,u=1]of t){let t=e+r;a.frequency.setValueAtTime(i,t),a.frequency.exponentialRampToValueAtTime(c,t+l),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(n*u,t+l*.35),o.gain.linearRampToValueAtTime(0,t+l),s=t+l}a.connect(o).connect(r),a.start(e),a.stop(s+.05)},M=[e=>Array.from({length:6+lx(t()*3)},(t,n)=>[n*(.125-n*.004),(4500-n*170)*e,(3700-n*130)*e,.07,.6+n*.05]).concat([[1.02,3200*e,5e3*e,.13],[1.17,5e3*e,3500*e,.1,.8]]),e=>Array.from({length:3+lx(t()*2)},(t,n)=>[[n*.3,4500*e,4350*e,.09,.8],[n*.3+.12,3350*e,3250*e,.12]]).flat(),e=>[[0,3950*e,3900*e,.27,.9],[.36,3300*e,3230*e,.36]],e=>Array.from({length:11+lx(t()*6)},(t,n)=>[n*.046,5100*e,4700*e,.028,.35+.5*ox(ax*fx(1,n/12))]),e=>{let r=0,i=3400;return Array.from({length:5+lx(t()*4)},()=>{let t=i,a=n(2700,4600),o=n(.05,.15),s=[r,t*e,a*e,o,n(.6,1)];return r+=o+n(.02,.06),i=a,s})}],N=e=>{let r=n(.9,1.12),i=lx(t()*M.length),a=n(.024,.052),o=t()<.5?[b.izq,b.der]:[b.der,b.izq];j(e,M[i](r),a,t()<.25?b.cen:o[0]),t()<.35&&j(e+n(1.3,1.9),M[i](r*n(.97,1.03)),a*.55,o[1])},te=e=>j(e,[[0,395,372,.34],[.62,380,372,.15,.7],[.84,392,352,.52]],.03,b.cen),ne=()=>{let e=r(7,22050),n=e.getChannelData(0),i=n.length,a=lx(11025),o=0,s=0;for(let e=0;e<i;e++){let r=t()*2-1;o+=.24*(r-o),s+=.04*(r-s),n[e]=o+s*2}for(let e=0;e<a;e++){let t=e/a;n[e]=n[e]*t+n[i-a+e]*(1-t)}A=[e,(i-a)/22050]},re=()=>{let[e,t]=A,n=i(`BufferSource`,{buffer:e,loop:!0,loopEnd:t});A=null;let r=i(`Gain`,{gain:.024});for(let[e,t]of[[.071,.013],[.117,.009]]){let n=i(`Oscillator`,{frequency:e}),a=i(`Gain`,{gain:t});n.connect(a).connect(r.gain),n.start()}n.connect(r).connect(b.aire),n.start()},ie=(t,n,r)=>{let i=e.currentTime;t.gain.cancelScheduledValues(i),t.gain.setTargetAtTime(n,i,r)},P={musica:!1,pradera:!1};return{salida:p,on:P,get compas(){return E},afina(){return f??=d(),f.shift()?.(),!f.length},pon(t,r){let i=e.currentTime;t&&!P.musica&&(T=dx(T,i+.15),E=0),r&&!P.pradera&&(O=dx(O,i+n(.8,2)),k=i+14,ee=[i+.4,i+.7],A&&re()),t!==P.musica&&(ie(m,t?.5:0,t?.5:.15),ie(v.get(m),t?.5:0,.3)),r!==P.pradera&&(ie(h,+!!r,t?.6:.2),ie(v.get(h),+!!r,.3)),P.musica=t,P.pradera=r},aparta(t){let n=e.currentTime,r=p.gain;r.cancelScheduledValues(n),r.setTargetAtTime(.55,n,.06),r.setTargetAtTime(1,n+t,.45)},cielo(e,t){e!==C&&(C=e,E=0,T+=.5),w=t},programa(r){let i=e.currentTime;if(P.musica)for(T<i&&(T=i+.1);T<r;){let e=yx[C?`noche`:`dia`],t=E++%(e.length*8);T+=D(T,e[t>>3],t&7)}if(P.pradera){for(O<i&&(O=i+1);O<r;)w||N(O),O+=n(3.2,9.5);for(;k<r;)w&&te(dx(k,i)),k+=n(24,46);ee.forEach((e,a)=>{for(e=dx(e,i);e<r;)w&&x(c,0,e,[.017,.01][a]*n(.8,1.1),[b.izq,b.der][a],0,[1,1.09][a]),e+=[.66,.83][a]*n(.98,1.03)+(t()<.07?n(.6,1.8):0);ee[a]=e})}}}}var Sx=null,Cx,wx,Tx=!1,Ex=!1,e5=null,t5=0,n5=!1,r5=!1,i5=()=>{if(!Sx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return!1;Sx=new e,Cx=Sx.createGain(),Cx.gain.value=1;let t=Sx.createDynamicsCompressor();Cx.connect(t).connect(Sx.destination),wx=Sx.createBuffer(1,Sx.sampleRate*2,Sx.sampleRate);let n=wx.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;(e5=xx(Sx)).salida.connect(Sx.destination)}return Sx.state!==`running`&&Sx.resume().catch(()=>{}),!0},a5=(e,t,n,r,i)=>{e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(i,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+r)},o5=(e,t,n,{v:r=.2,tipo:i=`sine`,a=.006,f2:o=0}={})=>{let s=Sx.currentTime+t,c=Sx.createOscillator(),l=Sx.createGain();c.type=i,c.frequency.setValueAtTime(e,s),o&&c.frequency.exponentialRampToValueAtTime(o,s+a+n),a5(l,s,a,n,r),c.connect(l).connect(Cx),c.start(s),c.stop(s+a+n+.05)},s5=(e,t,{f:n=1200,q:r=1,v:i=.2,tipo:a=`bandpass`,a:o=.005,f2:s=0}={})=>{let c=Sx.currentTime+e,l=Sx.createBufferSource(),u=Sx.createBiquadFilter(),d=Sx.createGain();l.buffer=wx,u.type=a,u.frequency.setValueAtTime(n,c),s&&u.frequency.exponentialRampToValueAtTime(s,c+o+t),u.Q.value=r,a5(d,c,o,t,i),l.connect(u).connect(d).connect(Cx),l.start(c,Math.random()*1.5),l.stop(c+o+t+.05)},c5=(e,t,n=.11)=>{o5(e,t,.9,{v:n}),o5(e*2.76,t,.35,{v:n*.28}),o5(e*2,t,.5,{v:n*.3})},l5=e=>523.25*2**(e/12),u5={toque:()=>o5(560,0,.07,{v:.1,f2:700}),ronroneo:()=>{for(let e=0;e<50;e++){let t=e/24,n=Math.sin(Math.PI*Math.min(1,t/2.1))*(.75+.25*Math.sin(t*5));s5(t,.026,{f:430,q:1.1,v:.55*n,a:.006}),s5(t,.03,{f:150,q:.7,tipo:`lowpass`,v:.4*n,a:.008}),o5(108,t,.026,{v:.12*n,tipo:`triangle`,a:.006})}},mordisco:()=>{s5(0,.05,{f:2100,q:.8,v:.52}),s5(.045,.06,{f:1300,q:.8,v:.46}),o5(340,0,.07,{v:.22,f2:180});for(let e of[.42,.7])s5(e,.05,{f:800,q:.9,v:.22})},rico:()=>{o5(330,0,.13,{v:.12,f2:415,tipo:`triangle`}),o5(415,.17,.24,{v:.12,f2:523,tipo:`triangle`})},burbujas:()=>{for(let e=0;e<16;e++){let t=380+Math.random()*700;o5(t,e*.11+Math.random()*.08,.05,{v:.055,f2:t*1.9})}},agua:()=>{s5(0,1.5,{f:2600,q:.35,v:.13,a:.25});for(let e=0;e<14;e++){let e=900+Math.random()*900;o5(e,Math.random()*1.5,.035,{v:.035,f2:e*1.5})}},sacude:()=>{for(let e=0;e<8;e++)s5(e*.096,.05,{f:620,q:.8,v:.15,a:.012})},brilla:()=>[12,16,19,24].forEach((e,t)=>c5(l5(e),t*.07,.055)),pisa:()=>{s5(0,.045,{f:700,q:.7,v:.16}),s5(0,.045,{f:300,q:.6,tipo:`lowpass`,v:.14})},millar:()=>[0,4,7].forEach((e,t)=>c5(l5(e),t*.13)),meta:()=>[0,4,7,12,7,12].forEach((e,t)=>c5(l5(e),t*.14)),tesoro:()=>{[0,5,9,12,17,21,24].forEach((e,t)=>c5(l5(e),t*.1,.09)),[5,9,12,17].forEach(e=>c5(l5(e),.82,.07))},atrapa:e=>{c5(l5([0,2,4,7,9][e-1]??12),0,.13),s5(0,.05,{f:4200,q:.6,v:.05})},fin:()=>{o5(392,0,.22,{v:.11,tipo:`triangle`}),o5(330,.2,.38,{v:.11,tipo:`triangle`})},bosteza:()=>{o5(420,0,.95,{v:.09,tipo:`triangle`,a:.35,f2:270}),s5(.1,1.1,{f:700,q:.5,v:.05,a:.4,f2:380})},risa:()=>{for(let e=0;e<6;e++)o5(560+e%2*90,e*.125,.07,{v:.09,tipo:`triangle`,f2:480})},moneda:()=>{o5(1318,0,.05,{v:.05,tipo:`triangle`}),o5(1976,.045,.2,{v:.065,tipo:`triangle`})},compra:()=>{s5(0,.05,{f:3800,q:.8,v:.2}),s5(.09,.07,{f:5200,q:.7,v:.16}),[16,21,24].forEach((e,t)=>c5(l5(e),.1+t*.09,.1))},viste:()=>{s5(0,.16,{f:900,q:.7,v:.2,a:.05,f2:2200}),s5(.17,.12,{f:1500,q:.7,v:.14,a:.03,f2:800}),o5(523,.2,.12,{v:.07,f2:660,tipo:`triangle`})},nivel:()=>{[0,4,7,12].forEach((e,t)=>c5(l5(e),t*.075,.09)),[4,7,12,16].forEach(e=>c5(l5(e),.36,.06))},crece:()=>{for(let[e,t]of[[-24,.6],[-12,.9],[-5,1.5],[0,2.2],[4,3],[7,3.8]])o5(l5(e),t,.9,{v:.05,a:5.75-t,tipo:e<0?`triangle`:`sine`});s5(1.1,.5,{f:450,q:.8,v:.09,a:4.6,f2:6e3});let e=[0,2,4,7,9];for(let t=0;t<26;t++){let n=Math.floor(t*15/26);o5(l5(e[n%5]+12*Math.floor(n/5)-5),1+4.6*(t/26)**.85,.26,{v:.022+.034*t/26})}for(let e of[-12,0,4,7,12,16,19])c5(l5(e),5.8,.055);s5(5.76,1.6,{f:3200,q:.4,v:.15,a:.03,f2:900}),o5(98,5.76,.8,{v:.16,f2:48});for(let t=0;t<13;t++)o5(l5(e[(14-t)%5]+12*Math.floor((14-t)/5)),6.25+t*.115,.22,{v:.034});[0,4,7,12].forEach((e,t)=>c5(l5(e),8.68+t*.11,.09)),[4,7,12,16].forEach(e=>c5(l5(e),9.16,.06))}},d5=()=>{Sx&&Sx.state===`running`&&!document.hidden&&e5.afina()&&(e5.cielo(n5,r5),e5.pon(Ex,Tx),e5.programa(Sx.currentTime+1.5))},f5=e=>{clearInterval(t5),t5=e?setInterval(d5,90):0},p5={ronroneo:2,burbujas:1.8,agua:1.6,sacude:.8,millar:1,meta:1.4,tesoro:1.7,bosteza:1.2,risa:.8,compra:.9,viste:.4,nivel:1.2,crece:9.6},m5={pon(e,t){if(Tx=!!e,Ex=!!t,Tx||Ex){try{navigator.audioSession&&(navigator.audioSession.type=`ambient`)}catch{}i5()&&!t5&&f5(!0)}else f5(!1),Sx?.suspend?.().catch(()=>{})},toque(){!Tx&&!Ex||Sx&&Sx.state===`running`||m5.pon(Tx,Ex)},cielo(e,t){n5=e,r5=t},suena(e,...t){if(Tx&&!document.hidden&&i5())try{u5[e]?.(...t),[`toque`,`pisa`,`moneda`].includes(e)||e5.aparta(p5[e]??.7)}catch{}},calla(){f5(!1),Sx?.suspend?.().catch(()=>{})},sigue(){m5.pon(Tx,Ex)},get estado(){return{contexto:Sx?.state??`nada`,efectos:Tx,musica:Ex,compas:e5?.compas??0}},get fondo(){return e5}},h5=navigator.userAgent,g5=/iPhone|iPad|iPod/.test(h5)||/Macintosh/.test(h5)&&navigator.maxTouchPoints>1,_5=/Android/.test(h5),v5=`walkpet-instalada`,y5=[5e3,3e4,12e4],b5=()=>{try{localStorage.setItem(v5,`si`)}catch{}},x5=()=>{try{return localStorage.getItem(v5)!==null}catch{return!1}},S5=(e,t=48)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,C5=e=>`<svg class="linea" viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,w5=(e,t,n)=>`<g stroke="${n}" stroke-width="2" stroke-linejoin="round"><path fill="${e}" d="M24 23C26 11 38 5 43 10.500 46 17 37 26 24 25.500zM24 23C22 11 10 5 5 10.500 2 17 11 26 24 25.500z"/><path fill="${t}" d="M24 26c8-2 14.500 3 12 9.500C33 42 25 36 24 28zM24 26c-8-2-14.500 3-12 9.500C15 42 23 36 24 28z"/></g><g fill="#fff"><circle cx="37" cy="14" r="2"/><circle cx="11" cy="14" r="2"/><circle cx="31.500" cy="33.500" r="1.600"/><circle cx="16.500" cy="33.500" r="1.600"/></g><path d="M24 17v18M24 17c-1-4-3-6-5.500-7M24 17c1-4 3-6 5.500-7" fill="none" stroke="#3b2430" stroke-width="2.600" stroke-linecap="round"/>`,T5=(e,t,n,r,i)=>`<g transform="translate(${e} ${t})">${[0,72,144,216,288].map(e=>`<circle cx="0" cy="${-n}" r="${n*.82}" transform="rotate(${e})" fill="${r}" stroke="#7d5a78" stroke-width=".9"/>`).join(``)}<circle r="${n*.72}" fill="${i}" stroke="#7d5a78" stroke-width=".9"/></g>`,E5={comer:S5(`<g stroke="#6b2f1c" stroke-width="2" stroke-linejoin="round"><path fill="#fff4df" d="M14 29.500l-5.800 3.400a3.500 3.500 0 1 0 1.600 5.700 3.500 3.500 0 1 0 6 1.300l4.200-5.400zM34 18.500l5.800-3.400a3.500 3.500 0 1 0-1.600-5.700 3.500 3.500 0 1 0-6-1.300L28 13.500z"/><ellipse cx="24" cy="24" rx="13.800" ry="11.400" transform="rotate(-38 24 24)" fill="#c9573a"/></g><path d="M16 22.500c.8-3.200 3.200-5.900 6.300-7.300" fill="none" stroke="#f3ab8b" stroke-width="3.200" stroke-linecap="round"/>`),asear:S5(`<g stroke="#83560f" stroke-width="2" stroke-linejoin="round"><path fill="#ffd54a" d="M10 31c0-6.500 5.500-8 10-7 6 1.400 13.500 1.500 20-5 3.500 11-2 21.500-15 21.500-9.500 0-15-4-15-9.500z"/><circle cx="18.500" cy="17" r="9.300" fill="#ffd54a"/><path fill="#ff8f3a" d="M10 15.500c-3.500-.8-6 .8-6.800 3 2.300 2.800 6 2.600 8 1z"/><path fill="#f8bd34" d="M23.500 30.500c4.500 2 9.500.8 11.500-3 1 5.500-3 8.500-7 8-2.500-.3-4-2-4.500-5z"/></g><circle cx="16" cy="15" r="1.900" fill="#3a2413"/><g fill="#dff5ff" stroke="#57a5d3" stroke-width="1.600"><circle cx="39.500" cy="9" r="3.600"/><circle cx="32" cy="13.500" r="2.100"/></g>`),jugar:S5(w5(`#ff9ac4`,`#c3a6fb`,`#6b2a55`)),oro:S5(w5(`#ffe07a`,`#ffc331`,`#8d5a08`)),pelota:S5(`<g stroke="#4a2a1c" stroke-width="2"><circle cx="24" cy="24" r="17.500" fill="#fff7ea"/><path fill="#ff9436" d="M24 6.500c-7 5-9.500 11-9.500 17.500S17 36.500 24 41.500c-10.500 0-17.500-8-17.500-17.500S13.500 6.500 24 6.500zM24 6.500c7 5 9.500 11 9.500 17.500S31 36.500 24 41.500c10.500 0 17.500-8 17.500-17.500S34.500 6.500 24 6.500z"/></g><path d="M12 17c1.500-3 3.500-5 6-6.300" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.600" stroke-linecap="round"/>`),corona:S5(`<ellipse cx="24" cy="26" rx="18" ry="9" fill="none" stroke="#5f9f45" stroke-width="3.600"/>${T5(8,22,3.6,`#ffc1d4`,`#ffd257`)}${T5(40,22,3.6,`#d5c4ff`,`#fff1a8`)}${T5(14.5,32,4.4,`#ffffff`,`#f7b92f`)}${T5(33.5,32,4.4,`#ffffff`,`#f7b92f`)}${T5(24,35,4.8,`#ffb3c9`,`#ffd257`)}`),moneda:S5(`<circle cx="24" cy="24" r="19.500" fill="#f3a81f" stroke="#8a5207" stroke-width="2.400"/><circle cx="24" cy="24" r="14.200" fill="#ffd761" stroke="#dc9318" stroke-width="1.600"/><g fill="#a5650c"><path d="M24 24.600c3.300 0 6 2.900 6 5.500 0 1.900-1.400 2.700-2.900 2.700-1.100 0-1.900-.5-3.100-.5s-2 .5-3.100.5c-1.500 0-2.900-.8-2.900-2.700 0-2.600 2.700-5.500 6-5.500z"/><ellipse cx="16.300" cy="23.400" rx="2" ry="2.700"/><ellipse cx="21" cy="18.500" rx="2" ry="2.900"/><ellipse cx="27" cy="18.500" rx="2" ry="2.900"/><ellipse cx="31.700" cy="23.400" rx="2" ry="2.700"/></g><path d="M9.800 18.500c1.500-4 4.300-7 8.200-8.500" fill="none" stroke="#fff3cd" stroke-width="2.600" stroke-linecap="round"/>`),estrella:S5(`<path d="M24 4.500l5.900 12.200 13.400 1.800-9.800 9.300 2.400 13.300L24 34.700l-11.900 6.400 2.400-13.300-9.800-9.300 13.400-1.800z" fill="#ffc62e" stroke="#8d5a08" stroke-width="2.400" stroke-linejoin="round"/><path d="M20.300 19.200l3.700-7.600" fill="none" stroke="#fff3c4" stroke-width="2.600" stroke-linecap="round"/>`),huella:C5(`<path d="M12 11.600c2.700 0 5 2.600 5 5.100 0 1.800-1.300 2.700-2.700 2.700-.9 0-1.500-.4-2.300-.4s-1.400.4-2.300.4c-1.400 0-2.700-.9-2.700-2.700 0-2.500 2.300-5.100 5-5.100z"/><ellipse cx="5.300" cy="11.200" rx="1.700" ry="2.300"/><ellipse cx="9.400" cy="6.900" rx="1.700" ry="2.500"/><ellipse cx="14.600" cy="6.900" rx="1.700" ry="2.500"/><ellipse cx="18.700" cy="11.200" rx="1.700" ry="2.300"/>`),mano:C5(`<path d="M9.300 12.800V5.600a1.600 1.600 0 0 1 3.200 0v5.200l4.400 1.100a2.100 2.100 0 0 1 1.600 2.400l-.6 3.500a3.700 3.700 0 0 1-3.600 3h-2.200a3.700 3.700 0 0 1-2.900-1.400l-3.500-4.500a1.500 1.500 0 0 1 2.300-1.900zM6.200 7.600a5 5 0 0 1 9.400-2.200"/>`),musica:C5(`<path d="M9 17.200V6.400l9.500-2.100v10.800"/><circle cx="6.700" cy="17.200" r="2.300"/><circle cx="16.200" cy="15.100" r="2.300"/>`),mudo:C5(`<path d="M9 17.200V6.400l9.500-2.100v10.800M4 4l16 16"/><circle cx="6.700" cy="17.200" r="2.300"/><circle cx="16.200" cy="15.100" r="2.300"/>`),ropa:C5(`<path d="M8.700 4.300L3.200 7.400l1.900 4.300 2.300-.9v8.700h9.200v-8.700l2.300.9 1.900-4.300-5.500-3.100c-.6 1.500-1.800 2.300-3.300 2.300s-2.700-.8-3.300-2.300z"/>`),crecer:C5(`<path d="M12 20v-8.300M12 11.700c0-3.700-2.600-6.200-7.200-6.200 0 4.100 2.600 6.200 7.200 6.200zM12 14.500c0-3.200 2.300-5.500 7.200-5.500 0 3.800-2.600 5.500-7.200 5.500zM8 20h8"/>`),candado:C5(`<rect x="5.500" y="10.800" width="13" height="9" rx="2.200"/><path d="M8.300 10.800V8a3.700 3.700 0 0 1 7.400 0v2.800M12 14.500v1.800"/>`),bien:C5(`<path d="M6 12.500l4 4 8-9"/>`),mascotas:C5(`<path d="M5.300 10.900V5l3.900 2.300a9.500 9.500 0 0 1 5.600 0L18.700 5v5.900c.5 1 .8 2.100.8 3.200 0 3.500-3.200 5.700-7.500 5.700s-7.500-2.200-7.500-5.700c0-1.100.3-2.200.8-3.200z"/><path d="M9.300 12.300v1M14.700 12.300v1M10.700 16c.7.8 1.900.8 2.600 0"/>`),campana:C5(`<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20a2 2 0 0 0 4 0"/>`),lapiz:C5(`<path d="M5 19l.9-4.100 9.600-9.600a2 2 0 0 1 2.800 0l.4.4a2 2 0 0 1 0 2.800L9.100 18.100zM13.600 7.200l3.200 3.200"/>`),menu:C5(`<path d="M5 7.500h14M5 12h14M5 16.500h14"/>`),cierra:C5(`<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>`),atras:C5(`<path d="M14.500 5.500L8 12l6.500 6.500"/>`),tesoros:C5(`<path d="M12 3.800l2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/>`),historial:C5(`<path d="M5 19.500v-6M10 19.500V8M15 19.500v-9M20 19.500V4.500"/>`),sueno:C5(`<path d="M19.300 14.600A8 8 0 1 1 9.800 4.500a6.500 6.500 0 0 0 9.500 10.100z"/>`),sonido:C5(`<path d="M4.500 9.800v4.400h3l4.500 3.800V6L7.500 9.800zM15.500 9.200c1.600 1.500 1.600 4.100 0 5.600M18 6.800c3 2.900 3 7.500 0 10.400"/>`),callado:C5(`<path d="M4.500 9.800v4.400h3l4.500 3.800V6L7.500 9.800zM16 9.700l4.500 4.600M20.500 9.700L16 14.300"/>`),copia:C5(`<path d="M7.500 17.500a4 4 0 0 1-.4-8 5.200 5.200 0 0 1 10-1.200 4.600 4.600 0 0 1-.1 9.200M12 12v8M9.300 17.500L12 20.200l2.700-2.700"/>`),instalar:C5(`<rect x="6.500" y="3" width="11" height="18" rx="2.500"/><path d="M12 7.500v6.500M9.500 11.700L12 14.200l2.500-2.500M10.500 18h3"/>`),info:C5(`<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 7.800v.1"/>`),tema:C5(`<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17A8.500 8.500 0 0 0 12 3.500z" fill="currentColor"/>`)},e7=e=>{let t=document.createElement(`template`);return t.innerHTML=E5[e],t.content.firstChild},Z=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)?r[e]=n:e===`clase`?r.className=n:e===`valor`?r.value=n:r.setAttribute(e,n===!0?``:n));return r.append(...n.flat(9).filter(e=>e!=null&&e!==!1)),r},t7=e=>String(Math.round(e)).replace(/\B(?=(\d{3})+$)/g,`.`),n7=e=>document.querySelector(e),r7={iphone:`el iPhone`,android:`el teléfono Android`,otro:`tu teléfono`},i7=(e,t)=>new Date(e+`T12:00`).toLocaleDateString(`es`,t?{weekday:`long`,day:`numeric`,month:`long`}:{day:`numeric`,month:`long`}),a7=e=>{let t=new Date(e);return`${t.getHours()}:${String(t.getMinutes()).padStart(2,`0`)}`},o7=(e,t)=>{let n=S6(e),r=S6(t);return n===r?`hoy a las ${a7(e)}`:n===C6(r,-1)?`ayer a las ${a7(e)}`:`el ${i7(n)}`},s7=(...e)=>Z(`p`,{},...e),c7=(...e)=>Z(`p`,{clase:`nota`},...e),l7=(e,t,n=``)=>Z(`button`,{type:`button`,clase:`b `+n,onclick:t},e),u7=e=>Z(`div`,{clase:`barra`},Z(`i`,{style:`width:${Math.min(100,Math.max(0,e*100)).toFixed(1)}%`})),d7=(e,t)=>`${t7(e)} ${t}${e===1?``:`s`}`,f7=(e,t)=>[`Infante`,`Adolescente`,`Adult`+u6[e.especie].o][t],p7=e=>Z(`dl`,{clase:`mini`},e.map(([e,t])=>[Z(`dt`,{},e),Z(`dd`,{},t)])),m7=({especie:e},t,n)=>{let[r,i]=u6[e].retratos[t];return Z(`img`,{src:`./${e}/edad-${t}.webp?v=1b9040a1`,alt:``,width:r,height:i,...n?{clase:n}:{style:`width:calc(${r}*var(--k))`}})},h7=e=>wb(yb(e),e.nivel).nivel,g7=e=>e.length>1?`${e.slice(0,-1).join(`, `)} ${/^h?[ií](?!e)/i.test(e.at(-1))?`e`:`y`} ${e.at(-1)}`:e[0]??``,_7=d6.length>1;Object.keys(u6).length;var v7=new Map,y7=(e,t,n)=>{let r=`${e.name} ${t} ${n}`;return v7.has(r)||v7.set(r,e(u3[t],n)),v7.get(r)},b7=(e,t)=>{let n=e.dataset.era??=e.textContent;e.textContent=t,clearTimeout(e.reloj),e.reloj=setTimeout(()=>{e.textContent=n},2200)},x7=e=>t=>{t.key===`Enter`&&(t.preventDefault(),e())},S7=e=>document.querySelector(e),C7=window.WP={salto:window.SALTO??0},w7=()=>Date.now()+C7.salto,T7=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),E7=(...e)=>m5.suena(...e),e9=(()=>{try{return localStorage.getItem(`x`),localStorage}catch{let e=new Map;return{getItem:t=>e.get(t)??null,setItem:(t,n)=>e.set(t,n),removeItem:t=>e.delete(t)}}})(),t9=x8(e9),Q=null,$=null,n9=``,r9=null,i9=0,a9=null,o9=[],s9=null,c9=!1,l9=[],u9=[],d9=[],f9=!1,p9=[],m9=(e,t)=>{let n=Q.nombre,r=u6[Q.especie].o,i=r===`a`?`la`:`lo`;return{duerme:`${n} duerme. Se despierta a las ${Q.duerme[1]}.`,hambre:`${n} tiene hambre.`,sucio:`${n} necesita un baño.`,aburrido:`${n} se aburre. Acaríci${i===`la`?`ala`:`alo`} o jueguen un rato.`,sueno:`${n} tiene sueño.`,tranquilo:`${n} está tranquil${r}. Si caminas, se pone feliz.`,feliz:`${n} está feliz.`}[e]},h9=e=>`${t7(e)} ${e===1?`moneda`:`monedas`}`,g9=`walkpet-saludo`,_9=e=>{if(!Q||!$?.m||$.m.id===Q.especie)return!1;try{sessionStorage.setItem(g9,e)}catch{}return location.reload(),!0},v9=0,y9=0,b9=e=>{i9=e,S7(`#pasos`).textContent=t7(e);let t=S7(`#avance`);t.setAttribute(`stroke-dasharray`,`${Math.min(100,e/Q.meta*100).toFixed(1)} 100`),t.style.opacity=+(e>0);let n=vb(Q,w7()).pasos,r=yb(Q)-Math.max(0,n-e),i=wb(r,e<n?0:Q.nivel),{monedas:a}=n8(Q,r),o=S7(`#monedas b`);S7(`#nivel b`).textContent=`Nivel ${i.nivel}`,S7(`#nivel i`).style.width=`${(i.lleva/i.cuesta*100).toFixed(1)}%`,r9?.pose===`camina`&&a>v9&&performance.now()-y9>300&&(y9=performance.now(),E7(`moneda`),o.classList.remove(`gana`),o.offsetWidth,o.classList.add(`gana`)),v9=a,o.textContent=t7(a)};function x9(){if(document.body.classList.toggle(`hay`,!!Q),!Q)return;let e=w7();nb(Q,e),S7(`#nombre`).textContent=Q.nombre,S7(`#meta`).textContent=`de ${t7(Q.meta)} pasos`,S7(`#ficha`).setAttribute(`aria-label`,`${Q.nombre}: ${t7(vb(Q,e).pasos)} pasos de ${t7(Q.meta)}. Abrir los pasos.`),r9?.pose!==`camina`&&b9(p9.length?i9:vb(Q,e).pasos),S7(`#nivel`).setAttribute(`aria-label`,`Nivel ${Q.nivel}. Faltan ${t7(wb(yb(Q),Q.nivel).faltan)} pasos para el siguiente. Ver cómo crece.`),S7(`#monedas`).setAttribute(`aria-label`,`${h9(r8(Q))}. Abrir la tienda.`);for(let[e,t,n,r]of[[`comer`,`comida`,`Comida`,`Comer`],[`asear`,`aseo`,`Aseo`,`Asear`],[`jugar`,`animo`,`Ánimo`,`Jugar`]]){let i=S7(`#`+e),a=Math.round(Q.n[t]);i.querySelector(`i`).style.width=a+`%`,i.dataset.n=a<35?`mal`:a<=60?`medio`:`bien`,i.setAttribute(`aria-label`,`${r}. ${n}: ${a} de 100`)}let t=S7(`#menu`),n=rC().length>0;t.hasAttribute(`data-nuevo`)!==n&&(t.toggleAttribute(`data-nuevo`,n),t.setAttribute(`aria-label`,n?`Menú. Hay una mascota nueva`:`Menú`)),a9&&performance.now()>a9.hasta&&(a9=null);let r=a9?.texto??m9(ab(Q,e),e);S7(`#dice`).textContent!==r&&(S7(`#dice`).textContent=r)}var S9=(e,t=3)=>{a9={texto:e,hasta:performance.now()+t*1e3},x9(),setTimeout(x9,t*1e3+40)},C9=`walkpet-ofrecida`,w9=`walkpet-musica`,T9=()=>!!Q&&(e9.getItem(w9)??(Q.sonido?`si`:`no`))===`si`,E9=()=>m5.pon(Q?.sonido,T9()),eS=0,tS=([[e,t],...n],r)=>{let i=S7(`#aviso`);i.textContent=e,i.classList.add(`ve`),t&&E7(t),clearTimeout(eS),eS=setTimeout(()=>{i.classList.remove(`ve`),n.length&&(eS=setTimeout(tS,240,n,r))},r*1e3)},nS=(e,t=2.8)=>tS([[e]],t),rS=()=>{let e=new Date(w7()),t=e.getHours()+e.getMinutes()/60,n=t>12?T7(17.9,18.8,t):1-T7(5.5,6.3,t);$.noche=n,xC(),m5.cielo(n>.5||!!Q&&rb(Q,w7()),n>.5);for(let e of document.querySelectorAll(`meta[name=theme-color]`))e.content=n>.5?`#2a2a63`:`#7cb9e4`},iS=e=>1-T7(30,60,e),aS={come:4.8,bano:7,caricia:2.6,cosquillas:2.4,celebra:3.6,niega:1.8,crece:9.4};function oS(e,{dur:t=aS[e],cuando:n=[],fin:r=null,cada:i=null,desde:a=0}={}){return r9={pose:e,dur:t,cuando:[...n],fin:r,cada:i,t:a},$.vida.pon(e,a,!0),!0}function sS(){if(!Q||r9||n9)return;let e=ab(Q,w7());$.vida.pon(e===`feliz`&&$.vida.t%27>14.4||c9&&(e===`duerme`||e===`sueno`)?`tranquilo`:e)}var cS=()=>{for(;!r9&&!n9&&!tw.abierta&&p9.length;)p9.shift()();!r9&&!n9&&(sS(),x9(),ew.app?.alDia())},lS=e=>{p9.push(e),cS()},uS=()=>!!n9||[`come`,`bano`,`crece`].includes(r9?.pose),dS=0;function fS(e){if(Q&&($.vida.mugreFin=r9?.pose===`bano`?r9.t<1.3?$.vida.mugre:0:iS(Q.n.aseo)),r9){for(r9.t+=e;r9.cuando[0]?.[0]<=r9.t;)r9.cuando.shift()[1]();if(r9.cada?.(Math.min(1,r9.t/r9.dur)),r9.t>=r9.dur){let e=r9.fin;r9=null,e?.(),cS()}}else(dS+=e)>1&&(dS=0,sS());n9&&function(e){s9.resta-=e,S7(`#reloj i`).style.transform=`scaleX(${Math.max(0,s9.resta/30)})`,(s9.van>=5||s9.resta<=0)&&lC()}(e)}var pS=e=>(e.guardado=Math.max(w7(),(e.guardado??0)+1),e);function mS(){X.tieneAvisos&&X.avisoMascota(ib(Q,w7()))}function hS(){pS(Q),t9.guarda(Q)||nS(`El teléfono no deja guardar`),mS(),rx.pronto(()=>Q,e=>{e?.vieja&&vC(e.partida)})}function gS(){if(!Q||uS())return;let e=w7();if(nb(Q,e),Q.n.comida>90&&!rb(Q,e))return S9(`${Q.nombre} ya comió. Está llen${u6[Q.especie].o}.`),oS(`niega`);lb(Q,e),hS();let t=()=>E7(`mordisco`);oS(`come`,{cuando:[[1,t],[1.95,t],[2.9,t],[3.95,()=>E7(`rico`)]],fin:()=>S9(`¡Qué rico!`,2.4)}),S9(`¡A comer!`,4.8)}function _S(){if(!Q||uS())return;let e=w7();if(nb(Q,e),Q.n.aseo>90&&!rb(Q,e))return S9(`${Q.nombre} ya está limpi${u6[Q.especie].o}.`),oS(`niega`);ub(Q,e),hS(),oS(`bano`,{cuando:[[.3,()=>E7(`burbujas`)],[.45,()=>bS(!0)],[1.9,()=>E7(`burbujas`)],[3.4,()=>E7(`agua`)],[5.2,()=>E7(`sacude`)],[6,()=>{E7(`brilla`),bS(!1)}]],fin:()=>S9(`¡Limpio y brillante!`,2.6)}),S9(`¡Al agua!`,7)}function vS(e){if(!Q||uS())return;let t=w7(),n=rb(Q,t),r=Q.n.animo;if(r9&&[`caricia`,`cosquillas`].includes(r9.pose)&&r9.t<.7)return;if(db(Q,t),hS(),navigator.vibrate?.(12),n)return E7(`bosteza`),oS(`sueno`,{desde:6.1,dur:9.1}),S9(`${Q.nombre} se despertó un rato.`);let i=e===`panza`;E7(i?`risa`:`ronroneo`),oS(i?`cosquillas`:`caricia`),r<60&&Q.n.animo>=60?S9(`${Q.nombre} está content${u6[Q.especie].o}. Para ponerse feliz, necesita que camines.`,4.5):x9()}var yS=()=>($.c.viste(Q?.puestos??{}),$.viste(Q?u8(Q):{}).catch(e=>console.warn(`sin ropa:`,e.message))),bS=e=>{if(!$.ropa?.bits)return;$.ropa.quita(e);let{F:t,h:n}=$.m,r=$.vp.setFromMatrixPosition(n.por.pecho.matrixWorld).clone();r.z+=.22*t.talla,$.c.chispas(r,12)},xS=()=>{let e=Q?.etapa??0;$.m.edad!==e&&($.m.crece(e),ow())};function SS(){if(!Q||!Tb(Q))return;let e=Q.etapa;rb(Q,w7())&&cb(Q,w7()),a9=null,document.body.dataset.modo=`crece`,$.deja(...iw()),E7(`crece`),navigator.vibrate?.(30),oS(`crece`,{cada:t=>$.m.crece(e+v2(t*aS.crece)),cuando:[[5.8,()=>navigator.vibrate?.([40,60,40])],[6.3,()=>{Eb(Q),hS()}]],fin:()=>{CS(),Tb(Q)&&p9.unshift(SS),oS(`celebra`,{fin:()=>tw.abre(`crecio`,e+1)})}})}var CS=()=>{delete document.body.dataset.modo,$.m.crece(Q.etapa),$.deja(...iw())},wS=async()=>{if(!Q.nivel){let{id:e}=Q,t=await rx.trae(e);if(Q?.id!==e)return;try{t?.partida&&e8(Q,g8(t.partida))&&(hS(),xS(),yS(),x9())}catch(e){console.error(`copia rechazada`,e.message)}}t8(Q)&&(hS(),lS(()=>tw.abre(`novedades`))),Tb(Q)&&($.prende(),lS(SS))},TS=Object.keys(u6),ES=`walkpet-conocidas`,eC=()=>[...l9].sort((e,t)=>(t.guardado??0)-(e.guardado??0))[0],tC=()=>[...Q?[Q]:[],...l9].sort((e,t)=>TS.indexOf(e.especie)-TS.indexOf(t.especie)||(e.nacio+e.id<t.nacio+t.id?-1:1)),nC=()=>d6.filter(e=>!tC().some(t=>t.especie===e)),rC=()=>{let e=(e9.getItem(ES)??``).split(` `);return nC().filter(t=>!e.includes(t))},iC=()=>(Q??l9[0],null),aC=(e,t)=>(t&&(e.buzon??e.id)!==t&&(e.buzon=t,e.desde=S6(w7()),pS(e)),e.buzon===e.id&&delete e.buzon,e);function oC(e){e=structuredClone(e);let t=w7(),n=iC(),r=Q&&Q.id!==e.id?pS(hb(structuredClone(Q),t)):null,i=l9.filter(t=>t.id!==e.id);r&&(i.push(r),e.sonido=r.sonido),e.descansa&&pS(gb(e,t)),aC(e,n);let a=i.length+u9.length>0;return a&&!t9.guardaDescansan([...i,e],u9)||!t9.guarda(e)?(nS(`El teléfono no deja guardar`),!1):(l9=i,u9=u9.filter(t=>t!==e.id),a&&t9.guardaDescansan(l9,u9),Q=e,mS(),r&&rx.manda(r,!0),rx.guarda(Q,!0),!0)}function sC(){if(!Q||uS())return;let e=w7();if(!pb(Q,e))return S9(`Hoy ya jugaron tres veces. Mañana, otra vez.`,3.4),oS(`niega`);hS(),r9=null,n9=`mariposas`,s9={resta:30,van:0},document.body.dataset.modo=n9,$.vida.pon(`juega`,0,!0),$.c.empieza(),cC(),nS(`¡Atrapa las cinco!`,2)}var cC=()=>{[...S7(`#cinco`).children].forEach((e,t)=>e.classList.toggle(`ya`,t<s9.van)),S7(`#cinco`).setAttribute(`aria-label`,`${s9.van} de 5 atrapadas`)};function lC(){let{van:e}=s9,t=w7();$.c.termina(),n9=``,delete document.body.dataset.modo,mb(Q,t,e),hS();let n=fb(Q,t),r=n?` Hoy pueden jugar ${n===1?`una vez`:n+` veces`} más.`:``;e===5?(E7(`meta`),oS(`celebra`),S9(`¡Las cinco!`+r,5)):(E7(`fin`),S9(e?`Atrapaste ${e} de 5.${r}`:`Se escaparon todas.${r}`,5),cS())}var uC=null,dC=()=>E7(`pisa`),fC=(e,t)=>{let n=Math.min(6.5,3.2+(t-e)/1500),r=r9?.pose===`camina`,i=r?r9.t:0,a=i+n;if(uC={era:r?uC.era:e,de:r?i9:e,a:t,t:i,dur:n},r){for(let e=r9.dur;e<a;e+=.29)r9.cuando.push([e,dC]);r9.dur=Math.max(r9.dur,a)}else oS(`camina`,{dur:n,cada:()=>b9(Math.round(uC.de+(uC.a-uC.de)*T7(.04,.92,(r9.t-uC.t)/uC.dur))),cuando:Array.from({length:Math.floor(n/.29)},(e,t)=>[t*.29,dC])});S9(`${t7(t-uC.era)} ${t-uC.era===1?`paso`:`pasos`} más.`,n)};function pC(e,t,n){let r=w7(),i=vb(Q,r).pasos,a=Q.etapa,o=f8(Q,e,t,n,r),s=vb(Q,r).pasos;hS(),Q.etapa<a&&xS(),Tb(Q)&&$.prende(),s>i&&!rb(Q,r)&&(r9?.pose===`camina`?fC(i,s):(i9=i,lS(()=>fC(i,s))));let c=o.filter(e=>e.tipo===`tesoro`),l=o.find(e=>e.tipo===`millar`),u=o.find(e=>e.tipo===`nivel`),d=[];l&&d.push(l.meta?[`¡Meta cumplida! ${t7(l.pasos)} pasos`,`meta`]:[`¡${t7(l.pasos)} pasos!`,`millar`]),u&&d.push([`¡Nivel ${u.nivel}!`,`nivel`]),d.length&&lS(()=>{tS(d,d.length>1?2.2:3.6),navigator.vibrate?.([20,60,20]),c.length||Tb(Q)||rb(Q,w7())||oS(`celebra`)});for(let e of c)lS(()=>{let t=()=>{yS(),tw.abre(`premio`,e.id)};E7(`tesoro`),rb(Q,w7())?t():oS(`celebra`,{fin:t})});Tb(Q)&&lS(SS),x9()}var mC=null,hC=()=>!X.hay||!Q||!$?.antes?Promise.resolve():mC??=gC().finally(()=>{mC=null,tw.refresca()});async function gC(){let{id:e}=Q,t=await rx.familia(iC());if(Q?.id!==e)return;if(t?.bien){let n=d9=t.partidas,r=n.find(t=>t.id===e),i=Q.guardado??0,a=!1;for(let t of n){let n=l9.find(e=>e.id===t.id);if(!(t.id===e||u9.includes(t.id)||!Object.hasOwn(u6,t.especie)||n&&(n.guardado??0)>=(t.guardado??0)))try{l9=[...l9.filter(e=>e!==n),g8(t)],a=!0}catch(e){console.error(`copia rechazada`,e.message)}}a&&t9.guardaDescansan(l9,u9);for(let e of l9)n.some(t=>t.id===e.id&&(t.guardado??0)>=(e.guardado??0))||rx.manda(e);r&&(r.guardado??0)>i?vC(r):!r||(r.guardado??0)<i?await rx.guarda(Q):rx.hora=Date.now()}let n=await rx.pasos(iC());if(!n?.bien||Q?.id!==e)return;let r=S6(w7());for(let[e,{pasos:t,de:i}]of Object.entries(n.dias).sort()){let a=Q.dias.find(t=>t.dia===e),o=Math.max(0,t-_b(l9,e));e>=Q.nacio&&e>=(Q.desde??``)&&e<=r&&e>C6(r,-30)&&(n.sube?o>(a?.pasos??0):a?.pasos!==o||a.de!==i)&&pC(e,o,i)}}var _C=()=>{E9(),r9?.pose===`crece`&&(r9=null,CS()),xS(),yS(),$.vida.mugre=iS(Q.n.aseo),p9.length=0,x9(),sS(),tw.refresca(),wS()};function vC(e){if(e?.id!==Q?.id)return!1;try{e=g8(e)}catch(e){return console.error(`copia rechazada`,e.message),!1}return e.descansa&&gb(e,w7()),Q=e,t9.guarda(Q),mS(),_C(),!0}var yC=e9.getItem(`walkpet-tema`)??`auto`,bC=()=>{yC===`auto`?delete document.documentElement.dataset.tema:document.documentElement.dataset.tema=yC};bC();var xC=()=>{let e=$.noche>.5;X.barras(e,tw.abierta?yC===`oscuro`||yC===`auto`&&matchMedia(`(prefers-color-scheme: dark)`).matches:e)},SC=()=>{let e=X.hay?X.cuenta?``:`permiso`:nw.seInstala&&!(nw.telefono===`iphone`||nw.telefono)?`instalar`:``;e&&setTimeout(()=>!tw.abierta&&!n9&&tw.abre(e,{nuevo:!0}),X.hay?5e3:9500)},CC=()=>{oS(`feliz`,{dur:7}),S9(`¡Hola! Soy ${Q.nombre}. Tócame la cabeza o la panza.`,9),l9.length||SC()},wC=()=>{oS(`feliz`,{dur:4.4}),S9(`¡${Q.nombre} te esperaba!`,4.4)},TC=()=>{let e=vb(Q,w7());X.sigueDesde(e.dia,e.pasos+_b(l9,e.dia))},EC=e=>{e(),hS(),x9(),sS()},ew={get j(){return Q},get tigres(){return o9},ahora:w7,suena:E7,get mias(){return tC()},get faltan(){return nC()},get nuevas(){return rC()},get buzon(){return iC()},get descansan(){return l9},conoce(){try{e9.setItem(ES,d6.join(` `))}catch{}x9()},get deOtras(){let{dia:e}=vb(Q,w7());return l9.map(t=>[t.nombre,_b([t],e)]).filter(([,e])=>e)},guardadas:e=>d9.filter(t=>t.especie===e&&u9.includes(t.id)),async cambia(e){let t=l9.find(t=>t.id===e);if(f9||!t)return;f9=!0,tw.cierra(),aw(`Despertando a ${t.nombre}…`),(rx.hay!==!1||X.hay)&&await Promise.race([hC().catch(e=>console.error(e)),new Promise(e=>setTimeout(e,2500))]);let n=oC(l9.find(t=>t.id===e)??t);n&&_9(`espera`)||(f9=!1,aw(``),n&&(_C(),wC()))},tapa(e,t=!1){$&&($.tapado=e&&!t,$.despierta(),xC(),(t||c9)&&$.deja(...iw(),!c9),t!==c9&&(c9=t,sS())),e||setTimeout(cS,0)},vestir:()=>yS(),prueba(e,t){let n=u3[e].tipo;$.c.viste(n===`gorra`?{...Q.puestos,corona:!1}:Q.puestos),$.viste({...u8(Q),[n]:[e,t]}).catch(e=>{console.warn(`sin ropa:`,e.message),nS(`La ropa no llegó. Prueba otra vez con conexión.`)})},compra(e,t){return c8(Q,e,t)?(hS(),yS(),E7(`compra`),navigator.vibrate?.(20),uS()||oS(`feliz`,{dur:4.4}),x9(),!0):!1},lleva(e,t){EC(()=>o8(Q,e,t)),yS(),E7(`viste`)},tine(e,t){EC(()=>l8(Q,e,t)),yS(),E7(`viste`)},tema(e){return e&&(yC={auto:`claro`,claro:`oscuro`,oscuro:`auto`}[yC],e9.setItem(`walkpet-tema`,yC),bC(),xC()),yC},get musica(){return T9()},ponMusica(e){e9.setItem(w9,e?`si`:`no`),E9()},sonido(e){T9()&&e9.setItem(w9,`si`),EC(()=>{Q.sonido=e}),E9(),E7(`rico`)},mano:e=>{let{dia:t}=vb(Q,w7());pC(t,Math.max(0,e-_b(l9,t)),`mano`),X.hay&&TC()},async permite(){let e=await X.pide();return e?.permiso===`si`&&hC(),e?.permiso??X.permiso},meta:e=>EC(()=>{Q.meta=Math.min(5e4,Math.max(500,e))}),dormir:(e,t)=>e!==t&&EC(()=>{Q.duerme=[e,t],Q.vela=0}),viste:(e,t)=>{EC(()=>s8(Q,e,t)),yS()},comprueba:()=>hC(),avisa:(e,t)=>nS(e,t),nace(e,t,n){let r=E6({id:Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>`abcdefghijklmnopqrstuvwxyz234567`[e&31]).join(``),nombre:e,ahora:w7(),especie:n});if(r.sonido=t,r.guardado=w7(),ew.conoce(),Q){let e=u6[Q.especie];return Q.meta!==e.meta&&(r.meta=Q.meta),String(Q.duerme)!==String(e.duerme)&&(r.duerme=[...Q.duerme]),!oC(r)||_9(`nace`)?void 0:(tw.cierra(),_C(),CC())}X.sigueDesde(``,0),Q=r,E9(),t9.guarda(Q),mS(),e9.setItem(C9,`si`),rx.guarda(Q,$.m.id!==n),_9(`nace`)||(tw.cierra(),xS(),yS(),i9=0,CC())},llama(e){let t=w6(e);return t?(EC(()=>{Q.nombre=t}),rb(Q,w7())||oS(`feliz`,{dur:4.4}),S9(`Ahora me llamo ${t}.`,6),!0):!1},async sigue(e){let t=await rx.trae(e),n=null;try{n=t?.bien&&g8(t.partida)}catch(e){console.error(`copia rechazada`,e.message)}if(!n||!oC(n))return o9=[],tw.refresca(),nS(`No se pudo traer. Prueba otra vez.`);_9(`espera`)||(tw.cierra(),_C(),wC(),hC())},toma({partida:e,otras:t=[]}){let n=!Q,r=w7();if(e.guardado=r,oC(e)){if(t.length){let e=iC(),n=t.map(e=>e.id);for(let n of t)n.descansa=!0,n.guardado=r,aC(n,e);l9=[...l9.filter(e=>!n.includes(e.id)),...t],u9=u9.filter(e=>!n.includes(e)),t9.guardaDescansan(l9,u9);for(let e of t)rx.manda(e,!0)}X.hay&&TC(),_9(`vuelve`)||(_C(),S9(`${Q.nombre} está de vuelta.`,4),n&&SC())}},reinicia(){rx.guarda(Q,!0),t9.borra();let{id:e,sonido:t}=Q,n=eC();if(Q=null,mS(),n&&(u9=[...u9,e],oC({...n,sonido:t})))return _9(`espera`)?void 0:(tw.cierra(),_C(),wC());x9(),E9(),r9=null,p9.length=0,$.vida.pon(`feliz`),$.vida.mugre=$.vida.mugreFin=0,xS(),yS(),tw.cierra(),setTimeout(async()=>{o9=await rx.tigres(),tw.abre(`bienvenida`)},0)}},tw=function(e){let t=n7(`#hoja`),n=n7(`#cuerpo`),r=[],i=!1,a=!0,o=``,s=!1,c=!1,l=!1,u=null,d=null,f=null,p=!1,m=d6[0],h={};X.hay&&addEventListener(`resize`,()=>requestAnimationFrame(()=>{let e=document.activeElement;if(!t.open||e?.id!==`como`||!n.contains(e))return;let r=Math.min(innerHeight,n.getBoundingClientRect().bottom),i=e.getBoundingClientRect().bottom-r;i>=0&&(n.scrollTop+=i+12)}));let g=n=>{t.open&&n!==l&&t.close(),l=n,document.body.toggleAttribute(`data-vista`,n),t.open||(n?t.show():t.showModal()),e.tapa(!0,n)},_=e=>{let[a,o]=r.at(-1),s=e?[...n.querySelectorAll(`button`)].indexOf(document.activeElement):-1;e||(u?.(),u=null);let[c,l,d={}]=C[a](o);i=!!d.fija,u=d.sale??null,n7(`#titulo`).textContent=c,n7(`#junto`).replaceChildren(...d.junto??[]),n.replaceChildren(...l.flat(9).filter(Boolean)),n7(`#vuelve`).hidden=r.length<2,n7(`#cierra`).hidden=i,t.dataset.hoja=a,g(!!d.vista),e?s>=0&&n.querySelectorAll(`button`)[s]?.focus({preventScroll:!0}):(d.alVer?.(),n.scrollTop=0,n7(`#titulo`).focus({preventScroll:!0}))},v={get abierta(){return t.open},get vista(){return t.open&&l?{lado:t.offsetHeight>innerHeight*.9,ancho:t.offsetWidth,alto:t.offsetHeight}:null},abre(e,t){r.push([e,t]),_()},cambia(e,t){r.pop(),v.abre(e,t)},vuelve(){r.pop(),r.length?_():v.cierra()},cierra(){r.length=0,c=!1,t.open&&t.close()},atras(){return!t.open||i&&r.length<2?!1:(v.vuelve(),!0)},refresca(){t.open&&r.length&&!n.contains(document.activeElement?.closest?.(`input,select,textarea`))&&![...n.querySelectorAll(`[role=alert]`)].some(e=>e.textContent)&&_(!0)}};n7(`#vuelve`).append(e7(`atras`)),n7(`#cierra`).append(e7(`cierra`)),n7(`#vuelve`).onclick=()=>v.vuelve(),n7(`#cierra`).onclick=()=>v.cierra(),t.addEventListener(`cancel`,e=>{e.target===t&&(e.preventDefault(),i||v.vuelve())}),t.addEventListener(`close`,()=>{if(!t.open){if(i&&r.length)return t.showModal();r.length=0,u?.(),u=null,l=!1,document.body.removeAttribute(`data-vista`),e.tapa(!1)}}),t.onclick=e=>{e.target===t&&!i&&!l&&v.cierra()},`closedBy`in t||addEventListener(`keydown`,e=>{e.key===`Escape`&&l&&t.open&&v.vuelve()});let y=async(e,t,n)=>{if(X.hay)return X.copia(e),b7(t,`Copiado`);try{await navigator.clipboard.writeText(e),b7(t,`Copiado`)}catch{let e=getSelection();e.removeAllRanges();let r=document.createRange();r.selectNodeContents(n),e.addRange(r),b7(t,`Mantén pulsado el texto y copia`)}},b=(...e)=>Z(`ol`,{clase:`pasos-guia`},e.map(e=>Z(`li`,{},e))),x=e=>b(`Abre esta página en Safari.`,`Toca Compartir, el cuadrado con una flecha hacia arriba. Si no lo ves, está dentro del botón de tres puntos o de tres rayas, junto a la dirección.`,`Baja por la lista y elige «Agregar a Inicio» o «Añadir a pantalla de inicio».`,`Si aparece «Abrir como app web», déjalo encendido. Después toca «Agregar» o «Añadir».`,e),S=e=>[Z(`a`,{clase:`b fuerte`,href:`./walkpet.apk`,download:`walkpet.apk`},`Descargar el juego`),b(`Toca «Descargar el juego». Si Chrome dice que el archivo puede ser dañino, toca «Descargar de todos modos».`,`Cuando termine, toca «Abrir». Si sale la lista de descargas, toca «walkpet.apk».`,`La primera vez, el teléfono pide permiso para instalar desde Chrome. Toca «Configuración» y enciende el interruptor. Si no sigue solo, vuelve atrás.`,`Toca «Instalar».`,`Si Google dice que lo bloqueó, toca «Más detalles» y después «Instalar de todos modos», que sale en letra pequeña. El botón grande no lo instala.`,e),c7(`Esos avisos salen con todo lo que no viene de la tienda de Google. WalkPet pide ver tus pasos y, si activas los avisos, permiso para mostrar notificaciones.`),c7(`En un Samsung, si no te deja, apaga un momento el «Bloqueador automático» en Ajustes, dentro de «Seguridad y privacidad».`)],C={bienvenida(){if(!s&&e.app.telefono===`iphone`&&!e.app.puesta)return[`¡Hola!`,[s7((_7?`Tu mascota`:`Este tigre`)+` quiere salir a caminar contigo. Primero ponlo en tu pantalla. El nombre se lo pones después, al abrirlo desde ahí.`),x(`Abre el juego desde su icono y ponle nombre allí.`),c7(`Si empiezas aquí, en el icono tendrás que empezar otra vez. Además, Safari puede borrar lo guardado si pasas días sin abrirlo.`),l7(`Empezar aquí, sin instalarlo`,()=>{s=!0,_()})],{fija:!0}];if(!s&&e.app.telefono===`android`&&!e.app.puesta)return[`¡Hola!`,[s7((_7?`Tu mascota`:`Este tigre`)+` quiere salir a caminar contigo. Instala el juego y tu teléfono contará los pasos por ti. El nombre se lo pones después, al abrirlo.`),S(`Toca «Abrir» y ponle nombre allí. Su icono queda en tu teléfono.`),l7(`Jugar aquí, sin instalarlo`,()=>{s=!0,_()})],{fija:!0}];e.tigres;let t=Z(`input`,{id:`como`,valor:o,oninput:()=>{o=t.value},maxlength:16,placeholder:`Escribe su nombre`,autocomplete:`off`,autocapitalize:`words`,enterkeyhint:`done`}),n=()=>{let n=t.value;o=``,e.nace(n,a,m)},r=Z(`button`,{type:`button`,clase:`b con`,onclick:()=>{a=!a,_(!0)}},e7(a?`sonido`:`callado`),a?`Con música y sonidos`:`Sin sonido`),i=[_7&&((e,t,n)=>Z(`div`,{clase:`animales`,role:`group`,"aria-label":`Elige tu mascota`},e.map(e=>Z(`button`,{type:`button`,"aria-pressed":String(e===t),onclick:()=>n(e)},m7({especie:e},0),u6[e].nombre))))(d6,m,t=>{m=t,e.suena(`toque`),_(!0)}),Z(`label`,{for:`como`},`¿Cómo se llama?`,t),c7(`Si no escribes nada, se llamará ${u6[m].propio}. Puedes cambiarlo cuando quieras.`),r,l7(`Empezar`,n,`fuerte`),l7(`Ya tengo ${_7?`una mascota`:`un tigre`}: traer su copia`,()=>v.abre(`traer`))];return t.onkeydown=x7(n),[`¡Hola!`,[s7((_7?`Elige quién sale a caminar contigo.`:`Este tigre quiere salir a caminar contigo.`)+` Si lo cuidas, está tranquilo. Si caminas, está feliz, crece y gana monedas para su ropa.`),i],{fija:!0}]},escoger(){let{j:t,mias:n,faltan:r}=e,i=e=>{o=``,v.abre(`nueva`,e)},a=(e,n,r,i,a,o)=>Z(`button`,{type:`button`,...e&&e===t&&{"aria-current":`true`},onclick:o},m7({especie:n},r),Z(`b`,{},i),Z(`small`,{},a));return[`Escoger mascota`,[Z(`div`,{clase:`mascotas`},n.map(n=>a(n,n.especie,n.etapa,n.nombre,`Nivel ${h7(n)}${n===t?` · contigo`:``}`,()=>{e.suena(`toque`),n===t?v.cierra():e.cambia(n.id)})),r.map(t=>a(null,t,0,u6[t].nombre,`Por conocer`,()=>{e.suena(`toque`),i(t)}))),c7(`Toca una y sale a caminar contigo. Las demás descansan: no les falta nada, y cada una guarda sus pasos, su nivel, sus monedas, su ropa y sus tesoros.`)],{alVer:()=>e.conoce()}]},nueva(t){let n=u6[t];e.guardadas(t);let r=Z(`input`,{id:`como`,valor:o,oninput:()=>{o=r.value},maxlength:16,placeholder:`Escribe su nombre`,autocomplete:`off`,autocapitalize:`words`,enterkeyhint:`done`}),i=()=>{let n=r.value;o=``,e.nace(n,e.j.sonido,t)};return r.onkeydown=x7(i),[`${n.o===`a`?`Una`:`Un`} ${n.nombre.toLowerCase()} nuev${n.o}`,[m7({especie:t},0,`crecido nueva`),!1,Z(`label`,{for:`como`},`¿Cómo se llama?`,r),c7(`Si no escribes nada, se llamará ${n.propio}.`),l7(`Empezar`,i,`fuerte`),c7(`${e.j.nombre} se queda descansando con todo lo suyo. Vuelve contigo cuando quieras, en «Escoger mascota».`)]]},nombre(){let t=Z(`input`,{id:`otro`,maxlength:16,placeholder:`Escribe el nombre nuevo`,autocomplete:`off`,autocapitalize:`words`,enterkeyhint:`done`}),n=Z(`p`,{role:`alert`}),r=()=>{if(e.llama(t.value))return v.cierra();n.textContent=`Escribe primero el nombre.`,t.focus()};return t.onkeydown=x7(r),[`Cambiar el nombre`,[Z(`label`,{for:`otro`},`Ahora se llama ${e.j.nombre}.`,t),n,l7(`Guardar el nombre`,r,`fuerte`)]]},juego(){let{j:t}=e;return[`Cómo se juega`,[p7([[`Tócale la cabeza`,`Ronronea`],[`Tócale la panza`,`Le dan cosquillas`],[`Tócalo dormido`,`Se despierta un rato`],[`Arrastra un dedo`,`Le das la vuelta`],[`Separa dos dedos`,`Lo ves de cerca`],[`Comer`,`Le quita el hambre`],[`Asear`,`Le quita el barro`],[`Jugar`,`Atrapan mariposas`],[`Toca su nombre`,`Apuntas tus pasos`],[`Cada 1.000 pasos`,`Camina y lo celebra`],[`Cada 100 pasos`,`Ganas una moneda`],[`Toca «Tienda»`,`Le compras ropa`],[`Niveles 10 y 30`,`Se llena de luz y crece`],[`Menú, «Nombre»`,`Se lo cambias`],...e.mias.length+e.faltan.length>1?[[`Menú, «Escoger mascota»`,`Sales con otra`]]:[]]),c7(`Cuidarlo deja tranquil${u6[t.especie].o} a ${t.nombre}. Caminar lo pone feliz.`)]]},menu(){let{j:t}=e,n=e.ahora(),r=u6[t.especie],i=(e,t,n,r)=>Z(`button`,{type:`button`,onclick:r},e7(e),Z(`span`,{},t),Z(`small`,{},n)),a=e=>()=>v.abre(e),o=e.mias.length,s=e.faltan.length;return[t.nombre,[Z(`div`,{clase:`fichas`},o+s>1&&i(`mascotas`,`Escoger mascota`,e.nuevas.length?`¡Hay una nueva!`:s?`Tienes ${o} de ${o+s}`:`Tienes ${o}`,a(`escoger`)),i(`lapiz`,`Nombre`,`Cambiarlo`,a(`nombre`)),i(`mano`,`Cómo se juega`,`Guía muy corta`,a(`juego`)),i(`huella`,`Pasos`,`${t7(vb(t,n).pasos)} hoy`,a(`pasos`)),X.tieneAvisos&&i(`campana`,`Avisos`,`Pasos y hambre`,a(`avisos`)),i(`crecer`,`Nivel ${t.nivel}`,f7(t,t.etapa),a(`crecer`)),i(`ropa`,`Tienda`,d7(r8(t),`moneda`),a(`tienda`)),i(`tesoros`,`Tesoros`,`${Object.keys(t.tesoros).length} de ${r.tesoros.length}`,a(`tesoros`)),i(`historial`,`Historial`,`30 días`,a(`historial`)),i(`sueno`,`Dormir`,`De ${t.duerme[0]} a ${t.duerme[1]} h`,a(`dormir`)),i(e.musica?`musica`:`mudo`,`Música`,e.musica?`Encendida`:`Apagada`,()=>{e.ponMusica(!e.musica),_(!0)}),i(t.sonido?`sonido`:`callado`,`Sonidos`,t.sonido?`Encendidos`:`Apagados`,()=>{e.sonido(!t.sonido),_(!0)}),i(`tema`,`Colores`,{auto:`Automáticos`,claro:`Claros`,oscuro:`Oscuros`}[e.tema()],()=>{e.tema(!0),_(!0)}),i(`copia`,`Mi progreso`,`Copia para llevar`,a(`progreso`)),!e.app.puesta&&i(`instalar`,`Instalar`,e.app.telefono===`android`?`Y que cuente tus pasos`:`En tu pantalla`,a(e.app.telefono===`android`?`aplicacion`:`instalar`)),i(`info`,`Acerca de`,`Quién hizo qué`,a(`acerca`)))]]},avisos(){let t=X.avisoEstado(),n=t.pasos||t.hambre,r=(e,n)=>Z(`button`,{type:`button`,clase:`b`,"aria-pressed":String(t[e]),onclick:()=>X.avisoCambia(e,!t[e])},`${n} · ${t[e]?`Sí`:`No`}`);return[`Avisos`,[r(`pasos`,`Avisos para caminar`),c7(`Los avisos usan los pasos del teléfono y una meta de 6.000. A las 10:00, 12:00, 15:00, 18:00, 20:00 y 22:00 verás un aviso si llevas más de un 30 % de atraso.`),t.pasos&&!X.cuenta&&l7(`Dar acceso a los pasos`,()=>v.abre(`permiso`)),r(`hambre`,`Avisos de hambre`),c7(`Tu mascota te avisa una vez cuando le entra hambre. Si está dormida, el aviso espera a que despierte.`),!t.permiso&&(n||t.prueba)&&l7(`Permitir notificaciones`,()=>X.avisoPermiso(),`fuerte`),t.permiso&&!t.exactos&&(n||t.prueba)&&[c7(`Para recibir los avisos a la hora prevista, permite «Alarmas y recordatorios» en Android.`),l7(`Permitir horarios exactos`,()=>X.avisoReloj())],t.prueba&&t.permiso&&l7(`Probar un aviso`,()=>{X.avisoPrueba(),v.cierra(),e.avisa(`Vuelve a la pantalla de inicio del teléfono. El aviso se programó para dentro de 10 segundos.`,6)})]]},crecer(){let{j:t}=e,n=wb(yb(t),t.nivel),r=bb[t.etapa+1];return[`Nivel ${n.nivel}`,[u7(n.lleva/n.cuesta),s7(`${n.faltan===1?`Falta`:`Faltan`} ${d7(n.faltan,`paso`)} para el nivel ${n.nivel+1}.`),Z(`div`,{clase:`edades`},bb.map((e,n)=>Z(`div`,{clase:n>t.etapa?`falta`:n===t.etapa?`es`:``},m7(t,n),Z(`div`,{style:`gap:0`},Z(`b`,{},f7(t,n)),Z(`span`,{},n===t.etapa?`Ahora`:`Nivel ${e.desde}`))))),s7(r?`En el nivel ${r.desde} se llenará de luz y se hará ${f7(t,t.etapa+1).toLowerCase()}. Faltan ${d7(Math.max(0,xb(r.desde)-yb(t)),`paso`)}.`:`${t.nombre} ya es ${f7(t,t.etapa).toLowerCase()}. Sigue subiendo de nivel y ganando monedas.`),p7([[`Subir un nivel`,`${t7(bb[0].pasos)} pasos`],[`Desde el nivel ${bb[1].desde}`,`${t7(bb[1].pasos)} pasos, y puedes cambiar los colores de su ropa`],[`Cada 100 pasos`,`Una moneda`]]),l7(`Ir a la tienda`,()=>v.abre(`tienda`))]]},crecio(t){let{j:n}=e;return[`¡${n.nombre} ya es ${f7(n,t).toLowerCase()}!`,[m7(n,t,`crecido`),s7(`Llegó al nivel ${bb[t].desde}: caminaron juntos ${t7(xb(bb[t].desde))} pasos.`),t===1?p7([[`Su ropa`,`Ya puedes cambiarle los colores`],[`Subir un nivel`,`Ahora son ${t7(bb[1].pasos)} pasos`],[`En el nivel ${bb[2].desde}`,`Se hará ${f7(n,2).toLowerCase()}`]]):c7(`Esta es su forma definitiva. Los niveles y las monedas siguen, sin límite.`),l7(`¡Qué bien!`,()=>v.cierra(),`fuerte`),l7(`Ir a la tienda`,()=>v.cambia(`tienda`))]]},novedades(){let{j:t}=e,n=r8(t);return[`${t.nombre} ahora crece`,[s7(`Lo que ya caminaron juntos también cuenta:`),Z(`div`,{clase:`tres`},[[`Pasos juntos`,yb(t)],[`Nivel`,t.nivel],[`Monedas`,n]].map(([e,t])=>Z(`div`,{},Z(`b`,{},t7(t)),Z(`span`,{},e)))),p7([[`Cada ${t7(bb[0].pasos)} pasos`,`Sube un nivel`],[`Niveles 10 y 30`,`Se llena de luz y crece`],[`Cada 100 pasos`,`Ganas una moneda`],[`En la tienda`,`Le compras ropa`]]),l7(`¡Qué bien!`,()=>v.cierra(),`fuerte`),l7(`Ver la tienda`,()=>v.cambia(`tienda`))]]},tienda(){let{j:t}=e;d??=Object.keys(c3).find(e=>t.llevas[e])??`camiseta`;let{monedas:n,debe:r}=n8(t),{la:i,precio:a}=c3[d],o=i[1],s=Object.keys(u3).filter(e=>u3[e].tipo===d),c=s.includes(f)?f:t.llevas[d]??s[0],l=a8(t),u=e=>Object.hasOwn(t.ropa,e),m=e=>u(e)?t.ropa[e]:l&&h[e]||u3[e].color,g=u3[c],v=u(c),y=t.llevas[d]===c,b=v?0:i8(t,c);return f=c,p?e.vestir():e.prueba(c,m(c)),[`Tienda`,[Z(`div`,{clase:`pestanas`,role:`group`,"aria-label":`Qué quieres ver`},Object.entries(c3).map(([t,n])=>Z(`button`,{type:`button`,"aria-pressed":String(t===d),"aria-label":`${n.nombre}, ${n.precio} monedas cada una`,onclick:()=>{d=t,f=null,p=!1,e.suena(`toque`),_(!0)}},n.nombre,Z(`small`,{},e7(`moneda`),n.precio)))),Z(`div`,{clase:`percha`,role:`group`,"aria-label":c3[d].nombre},s.map(n=>Z(`button`,{type:`button`,"aria-pressed":String(n===c),"aria-label":u3[n].nombre+(t.llevas[d]===n?`, puest${o}`:u(n)?`, ya es tuy${o}`:``),onclick:()=>{f=n,p=!1,e.suena(`viste`),_(!0)}},y7(e6,n,m(n)),u(n)&&Z(`i`,{},e7(`bien`))))),Z(`div`,{clase:`etiqueta`},Z(`h3`,{},g.nombre),c7(y?`L${o} lleva puest${o}.`:v?`Ya es tuy${o}.`:b?`Para comprar${i} ${b===1?`falta`:`faltan`} ${d7(b,`paso`)}.`:`Así le queda.`)),l?Z(`div`,{clase:`colores`,role:`group`,"aria-label":`Color`},Object.entries(l3).map(([t,n])=>Z(`button`,{type:`button`,"aria-pressed":String(t===m(c)),"aria-label":n.nombre,onclick:()=>{p=!1,v?e.tine(c,t):(h[c]=t,e.suena(`viste`)),_(!0)}},y7(T3,c,t)))):Z(`p`,{clase:`nota cerrado`},e7(`candado`),`Desde el nivel 10 podrás cambiar el color. Ahora va en el ${t.nivel}.`),v?l7(y?`Quitárse${i}`:`Ponérse${i}`,()=>{p=y,e.lleva(c,!y),_(!0)},y?``:`fuerte`):b?Z(`button`,{type:`button`,clase:`b falta`,disabled:!0},`Faltan ${d7(Math.ceil(b/100),`moneda`)}`):l7(`Comprar por ${a} monedas`,()=>{e.compra(c,m(c))&&_(!0)},`fuerte`),r>0&&c7(`Se corrigieron pasos a la baja: las primeras ${d7(r,`moneda`)} que ganes cubren lo ya gastado.`)],{vista:!0,sale:()=>{d=f=null,p=!1,e.vestir()},junto:[e7(`moneda`),Z(`span`,{"aria-label":d7(n,`moneda`)},t7(n))]}]},prueba(){return[``,[]]},pasos(){let{j:t,deOtras:n}=e,r=e.ahora(),i=vb(t,r),a=n.reduce((e,[,t])=>e+t,0),o=X.cuenta?X.existe&&!c:!1,s=rx.ultimo,l=s&&r-s.hora<1296e5,u=t.meta-i.pasos,d=Z(`input`,{id:`total`,inputmode:`numeric`,autocomplete:`off`,enterkeyhint:`done`,valor:i.pasos+a||``,placeholder:`Por ejemplo, 4520`}),f=Z(`p`,{role:`alert`,clase:`nota`}),p=e=>()=>{d.value=Math.min(m6,Math.max(0,(d8(d.value)??0)+e))},m=()=>{let t=d8(d.value);t===null?f.textContent=`Escribe solo el número, por ejemplo 4520.`:t<a?f.textContent=`Hoy ya caminaste ${t7(a)} con ${g7(n.map(([e])=>e))}. Escribe el total del día, que es más.`:(d.blur(),v.cierra(),e.mano(t))};d.onkeydown=x7(m);let h=n=>()=>{e.meta(t.meta+n),_(!0)},g=X.cuenta?``:X.hay?X.existe&&`permiso`:e.app.telefono===`android`&&`aplicacion`;return[`Pasos`,[Z(`div`,{},Z(`p`,{clase:`cifra`},t7(i.pasos)),c7(`pasos hoy`)),a>0&&c7(`Hoy también caminaste ${g7(n.map(([e,t])=>`${t7(t)} con ${e}`))}. Los que des ahora son para ${t.nombre}.`),u7(i.pasos/t.meta),s7(u>0?`Faltan ${t7(u)} para la meta de hoy.`:`¡Meta de hoy cumplida!`),c7(`Para el nivel ${t.nivel+1} ${wb(yb(t),t.nivel).faltan===1?`falta`:`faltan`} ${d7(wb(yb(t),t.nivel).faltan,`paso`)}.`),o&&X.cuenta?c7(`Los cuenta tu teléfono, aunque el juego esté cerrado. Última lectura: ${o7(X.hora,Date.now())}.`):o?c7(`Llegaron solos desde ${r7[i.de]}${s&&S6(s.hora)===i.dia?`, ${o7(s.hora,r)}`:``}.`):[l&&c7(`Hoy todavía no llega nada del teléfono. El último envío fue ${o7(s.hora,r)}.`),g&&[l7(`Que los cuente mi teléfono`,()=>v.abre(g),`fuerte`),Z(`h3`,{},`O escríbelos tú`)],Z(`label`,{for:`total`},`Escribe el total de hoy que marca tu teléfono`,d),Z(`div`,{clase:`fila`},l7(`−100`,p(-100)),l7(`+100`,p(100)),l7(`+500`,p(500))),f,l7(`Guardar los pasos`,m,g?``:`fuerte`),c7(`${e.app.telefono===`iphone`?`Lo ves en la app Salud. `:`Lo ves en la app de salud de tu teléfono. `}El número que guardes reemplaza al de antes.${a?` Los ${t7(a)} que ya caminaste sin ${t.nombre} se descuentan solos.`:``}`)],X.cuenta&&o&&l7(`Escribirlos a mano`,()=>{c=!0,_()}),!1,Z(`h3`,{},`Meta de cada día`),Z(`div`,{clase:`fila reparte`},Z(`button`,{type:`button`,clase:`b redondo`,"aria-label":`Bajar la meta`,onclick:h(-500),disabled:t.meta<=500},`−`),Z(`b`,{style:`font-size:1.375rem`},t7(t.meta)),Z(`button`,{type:`button`,clase:`b redondo`,"aria-label":`Subir la meta`,onclick:h(500),disabled:t.meta>=5e4},`+`))]]},permiso(t){let{j:n}=e,r=X.permiso===`nunca`;return[`¿Cuento tus pasos?`,[s7(`${n.nombre} se pone feliz cuando caminas. Para saberlo, el juego necesita ver los pasos que cuenta tu teléfono.`),r?[s7(`Android ya no lo pregunta otra vez. Se enciende así:`),b(`Toca «Abrir los ajustes».`,`Toca «Permisos» y después «Actividad física».`,`Elige «Permitir» y vuelve al juego.`),l7(`Abrir los ajustes`,()=>{v.cierra(),X.ajustes()},`fuerte`)]:[c7(`Android te va a preguntar si WalkPet puede ver tu actividad física. Toca «Permitir». Solo hay que hacerlo una vez.`),l7(`Continuar`,async()=>{v.cierra();let t=await e.permite();t===`si`&&X.existe?e.avisa(`Listo. ${n.nombre} ya camina contigo.`,4):e.avisa(t===`si`?`Este teléfono no cuenta pasos: se escriben a mano.`:`Sin permiso, los pasos se escriben a mano.`,4)},`fuerte`)],c7(`Los pasos se quedan en tu teléfono.`),t?.nuevo&&l7(`Ahora no`,()=>v.cierra())]]},aplicacion(){let{j:t}=e,n=Z(`p`,{role:`alert`,clase:`nota`}),r=()=>{setTimeout(()=>{document.hidden||(n.textContent=`No se abrió. Primero hay que instalarla, con los pasos de arriba.`)},1800),location.href=`intent://copia#Intent;scheme=walkpet;package=io.github.edviso.walkpet;S.copia=${encodeURIComponent(JSON.stringify(JSON.parse(S8(t,S6(e.ahora()),e.descansan))))};S.browser_fallback_url=${encodeURIComponent(new URL(`./#falta`,location.href).href)};end`};return[`Que los cuente tu teléfono`,[s7(`Una página del navegador no puede ver tus pasos. La aplicación sí: es el mismo juego, es gratis y se instala una sola vez.`),S(`Toca «Listo» y vuelve aquí para el último paso.`),Z(`h3`,{},`Por último, lleva a ${g7([t,...e.descansan].map(e=>e.nombre))}`),c7(`La aplicación se abre y te pregunta. Después puedes quitar de tu pantalla el icono de antes.`),l7(`Llevar a ${t.nombre} a la aplicación`,r),n,!e.app.puesta&&[c7(`¿Tu teléfono no te deja instalarla?`),l7(`Ponerlo en la pantalla sin contar pasos`,()=>v.abre(`instalar`))]]]},solos(){return[``,[]]},tesoros(){let{j:t}=e,n=u6[t.especie],r=yb(t);return[`Tesoros`,[s7(`Llevan ${t7(r)} pasos juntos.`),n.tesoros.map(i=>{let a=i.veces*n.meta,o=t.tesoros[i.id];return Z(`div`,{clase:`tesoro`+(o?``:` falta`)},e7(w[i.id]),Z(`h3`,{},i.nombre),o?c7(i.cuenta,` Ganada el ${i7(o)}.`):c7(`Se gana con ${t7(a)} pasos juntos. Faltan ${t7(a-r)}.`),o?l7(t.puestos[i.id]?`Guardarla`:`Ponérsela`,()=>{e.viste(i.id,!t.puestos[i.id]),_(!0)}):u7(r/a))})]]},historial(){let{j:t}=e,n=p8(t,e.ahora()),r=n.filter(e=>!e.antes),i=Math.max(t.meta*1.15,...n.map(e=>e.pasos)),a=Z(`p`,{clase:`centro`,role:`status`}),o=Z(`div`,{clase:`dias`,role:`img`,"aria-label":`Pasos de los últimos 30 días. El mejor día, ${t7(Math.max(...n.map(e=>e.pasos)))}.`},n.map(e=>Z(`i`,{clase:e.pasos>=t.meta?`meta`:``,style:`height:${(e.pasos/i*100).toFixed(1)}%`})),Z(`hr`,{style:`bottom:${(t.meta/i*100).toFixed(1)}%`})),s=[...o.querySelectorAll(`i`)],c=e=>{s.forEach((t,n)=>t.classList.toggle(`elegido`,n===e)),a.textContent=`${i7(n[e].dia,!0)}: ${n[e].antes?`aún no se conocían`:t7(n[e].pasos)+` pasos`}`},l=e=>{let t=o.getBoundingClientRect();c(Math.min(29,Math.max(0,Math.floor((e.clientX-t.left)/t.width*30))))};return o.onpointerdown=l,o.onpointermove=e=>(e.buttons||e.pointerType===`touch`)&&l(e),c(29),[`Últimos 30 días`,[o,a,Z(`div`,{clase:`tres`},[[`Mejor día`,Math.max(...n.map(e=>e.pasos))],[`Cada día`,r.reduce((e,t)=>e+t.pasos,0)/r.length],[`Días con meta`,n.filter(e=>e.pasos>=t.meta).length]].map(([e,t])=>Z(`div`,{},Z(`b`,{},t7(t)),Z(`span`,{},e)))),c7(`La línea de puntos es tu meta: ${t7(t.meta)}. Toca una barra para ver ese día.`)]]},dormir(){let{j:t}=e,n=(e,t,n,r)=>{let i=Z(`select`,{id:e,onchange:()=>r(+i.value)},Array.from({length:24},(e,r)=>Z(`option`,{value:r,selected:r===t,disabled:r===n},`${r}:00`)));return i},[r,i]=t.duerme;return[`Hora de dormir`,[Z(`label`,{for:`acuesta`},`Se acuesta a las`,n(`acuesta`,r,i,t=>{e.dormir(t,e.j.duerme[1]),document.activeElement.blur(),_(!0)})),Z(`label`,{for:`levanta`},`Se levanta a las`,n(`levanta`,i,r,t=>{e.dormir(e.j.duerme[0],t),document.activeElement.blur(),_(!0)})),c7(`Mientras duerme, el hambre y lo demás avanzan a la mitad. Si lo tocas, se despierta unos minutos.`)]]},progreso(){let{j:t}=e,n=e.ahora(),r=e.mias.length>1,i=S8(t,S6(n),e.descansan),a=r?`Tus mascotas se guardan`:`${t.nombre} se guarda`,o=Z(`p`,{clase:`dir`,style:`max-height:9em;overflow:auto`,hidden:!0},i),s=l7(`Copiar el texto`,()=>{o.hidden=!1,y(i,s,o)});return[`Mi progreso`,[s7(`${a} únicamente en este teléfono. Si borras el juego o cambias de teléfono, llévate antes una copia.`),r&&c7(`La copia las lleva a todas: ${g7(e.mias.map(e=>e.nombre))}.`),c7(`Para seguir en otro teléfono, envíate esta copia, por ejemplo por WhatsApp, y tráela desde el juego de allí. A partir de ese momento, cada teléfono sigue por su lado.`),Z(`h3`,{},`Copia para llevar`),Z(`div`,{clase:`fila`},l7(`Enviar archivo`,async()=>{if(X.hay)return X.envia(i,`walkpet-${S6(n)}.txt`);let e=new File([i],`walkpet-${S6(n)}.txt`,{type:`text/plain`});if(navigator.canShare?.({files:[e]}))try{return await navigator.share({files:[e],title:`WalkPet`})}catch(e){if(e.name===`AbortError`)return}let t=URL.createObjectURL(e);Z(`a`,{href:t,download:e.name}).click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}),s),o,l7(`Traer una copia`,()=>v.abre(`traer`)),Z(`h3`,{},r?`Dejar de tener a ${t.nombre}`:`Empezar de nuevo`),l7(r?`Borrar solo a ${t.nombre}`:`Borrar y empezar de nuevo`,()=>v.abre(`borrar`),`peligro`)]]},traer(){let t=Z(`p`,{role:`alert`,clase:`nota`}),n=e=>{let n=C8(e);n.error?t.textContent=n.error:v.abre(`resumen`,n)},r=Z(`input`,{id:`archivo`,type:`file`,accept:`.txt,.json,text/plain,application/json`,onchange:async()=>{let e=r.files[0];e&&(e.size>2e5?t.textContent=`Ese archivo es demasiado grande para ser una copia del juego.`:n(await e.text()))}}),i=Z(`textarea`,{id:`texto`,spellcheck:`false`,autocapitalize:`off`});return[`Traer una copia`,[Z(`label`,{for:`archivo`},`Elige el archivo`,r),Z(`label`,{for:`texto`},`O pega aquí el texto`,i),l7(`Leer el texto`,()=>n(i.value)),t],{fija:!e.j}]},resumen(t){let n=t.partida,r=[n,...t.otras],{j:i,mias:a}=e,o=a.filter(e=>r.some(t=>t.id===e.id)),s=i&&!o.includes(i);return[`¿Traer esta copia?`,[r.length>1?p7(r.map(e=>[e.nombre,`${u6[e.especie].nombre}, nivel ${h7(e)}, ${d7(yb(e),`paso`)}`])):Z(`div`,{clase:`tres`},[[`Nombre`,n.nombre],[`Pasos juntos`,t7(yb(n))],[`Nivel`,h7(n)]].map(([e,t])=>Z(`div`,{},Z(`b`,{},t),Z(`span`,{},e)))),!i&&s7(r.length>1?`Seguirán en este teléfono.`:`${n.nombre} seguirá en este teléfono.`),o.length>0&&s7(`${g7(o.map(e=>`${e.nombre} (${d7(yb(e),`paso`)})`))} ya ${o.length>1?`están`:`está`} en este teléfono: ${o.length>1?`quedarán como están`:`quedará como está`} en la copia.`),s&&s7(`${n.nombre} saldrá a caminar contigo. ${i.nombre} no se borra: se queda descansando con todo lo suyo.`),l7(`Sí, traerla`,()=>{v.cierra(),e.toma(t)},`fuerte`),l7(`No, dejar todo igual`,()=>v.vuelve())],{fija:!i}]},borrar(){let{j:t,descansan:n}=e;return[n.length?`¿Borrar a ${t.nombre}?`:`¿Empezar de nuevo?`,[s7(`Este teléfono olvidará a ${t.nombre}, sus pasos, su ropa y sus tesoros.${n.length?` ${g7(n.map(e=>e.nombre))} ${n.length>1?`no cambian`:`no cambia`}.`:``}`),c7(`Después no hay forma de recuperarlo si no guardas antes una copia.`),l7(`Guardar antes una copia`,()=>v.cambia(`progreso`)),l7(n.length?`Sí, borrar a ${t.nombre}`:`Sí, empezar de nuevo`,()=>v.cambia(`borrar2`),`peligro`),l7(`No`,()=>v.vuelve(),`fuerte`)]]},borrar2(){return[`¿Seguro?`,[s7(`Es la última pregunta.`),l7(`Borrar a ${e.j.nombre} de este teléfono`,()=>e.reinicia(),`peligro`),l7(`No, me quedo con él`,()=>v.vuelve(),`fuerte`)]]},instalar(t){let{app:n}=e,r=n.telefono===`iphone`,i=t?.nuevo?l7(`Después`,()=>v.cierra()):null,a={lista:`Ya se puede abrir sin conexión.`,guardando:`Guardando el juego en el teléfono para abrirlo sin conexión…`,falta:`Falta guardar una parte en el teléfono. Se intentará otra vez.`,no:``}[n.sinConexion];return[`Ponlo en tu pantalla`,[n.puesta?s7(`Ya está instalado. Lo abres desde su icono.`):[s7(`Tendrá su propio icono, se verá a pantalla completa y se abrirá sin conexión.`),n.ofrece?l7(`Instalar`,async()=>{await n.instalar(),v.cierra()},`fuerte`):r?x(`Abre el juego desde su icono. Allí empieza de cero: ponle nombre, o trae la copia que guardes en «Mi progreso».`):b(`Abre el menú de Chrome: los tres puntos, junto a la dirección.`,`Elige «Agregar a la pantalla principal» o «Instalar aplicación», y después «Instalar».`,`Abre el juego desde su icono. Todo seguirá igual.`)],a&&c7(a),i]]},acerca(){return[`Acerca de`,[s7((_7?`Los animales salieron de dibujos de la casa. Sus cuerpos`:`El tigre salió de un dibujo de la casa. Su cuerpo`)+` en 3D, la ropa, el planeta, los tesoros, la música y los sonidos se hicieron para este juego.`),s7(`El dibujo en 3D funciona con three.js, de sus autores, con licencia MIT. `,Z(`a`,{href:`./licencias.txt`,target:`_blank`,rel:`noopener`},`Leer las licencias`)),c7(`No tiene anuncios ni avisa a nadie de lo que haces: todo queda en tu teléfono.`),c7(`Versión ${e.app.version}.${X.hay?` Aplicación ${X.version}. Contador: ${X.permiso===`si`?X.google||`esperando`:`sin permiso`}${X.existe?``:`, este teléfono no cuenta pasos`}.`:``}`)]]},premio(t){let n=u6[e.j.especie],r=n.tesoros.find(e=>e.id===t);return[`¡Un tesoro!`,[Z(`div`,{clase:`premio centro`,style:`display:grid;gap:8px`},e7(w[t]),Z(`h3`,{style:`font-size:1.375rem`},r.nombre),s7(`Lo ganaron caminando juntos ${t7(r.veces*n.meta)} pasos. ${r.cuenta}`)),l7(`¡Qué bien!`,()=>v.cierra(),`fuerte`)]]}},w={pelota:`pelota`,mariposa:`oro`,corona:`corona`};return v}(ew),nw=ew.app=function({ocupado:e,cambio:t}){let n=matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0||!!window.WalkPetAndroid,r=isSecureContext?navigator.serviceWorker:void 0,i=null,a=r?`guardando`:`no`,o=!1,s=0,c=null,l=!!r?.controller,u=!1,d=!1;function f(){e()||d||(u?(d=!0,location.reload()):l&&i?.waiting?.postMessage(`entra`))}n&&b5(),addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),c=e,t()}),addEventListener(`appinstalled`,()=>{b5(),t()}),r?.addEventListener(`controllerchange`,()=>{let{controller:e}=r;if(!l||!e)return l=!!e,t();let n=()=>{e.state===`activated`&&(u=!0,f())};e.addEventListener(`statechange`,n),n()});let p=()=>{i?.active||(a=`falta`),s<y5.length&&setTimeout(h,y5[s++])};function m(e){let n=!1;e?.addEventListener(`statechange`,()=>{e.state===`installed`?n=!0:e.state===`redundant`&&!n&&p(),f(),t()})}async function h(){if(f(),!(!r||o||d)){o=!0;try{let e=await r.register(`sw.js`,{updateViaCache:`none`});e!==i&&(i=e,a=`guardando`,m(e.installing),e.addEventListener(`updatefound`,()=>m(e.installing)),n&&navigator.storage?.persist?.().catch(()=>{})),e.active&&await e.update()}catch(e){/Security|NotSupported/.test(e.name)?a=`no`:i?.active||p()}o=!1,f(),t()}}return document.addEventListener(`visibilitychange`,()=>{!document.hidden&&i&&h()}),{puesta:n,revisar:h,alDia:f,version:`1b9040a1`,telefono:g5?`iphone`:_5?`android`:null,get sinConexion(){return i?.active||l?`lista`:a},get ofrece(){return!!c},get seInstala(){return isSecureContext&&!n&&!!(c||g5||_5&&!x5())},async instalar(){if(!c)return!1;let e=c;return c=null,e.prompt(),(await e.userChoice).outcome===`accepted`&&b5(),t(),!0}}}({ocupado:()=>!!(f9||n9||r9||tw.abierta||!Q),cambio:()=>tw.refresca()});Object.defineProperties(C7,Object.getOwnPropertyDescriptors({get j(){return Q},get acto(){return r9?.pose??``},get modo(){return n9},get otras(){return l9},hojas:tw,nube:rx,sonido:m5,fuera:!0,contador:X,sincroniza:hC,llega:pC,pinta:x9,asienta:sS,cielo:rS,R:f6,app:nw,vestir:yS}));var rw=()=>{let e=X.recibido(),t=e&&C8(e);t?.partida?(n9&&lC(),tw.abre(`resumen`,t)):t&&nS(t.error)};X.alPermitir=()=>Q&&TC(),X.alContar=()=>hC(),X.alCopiar=()=>C7.listo&&rw(),X.alAtras=()=>n9?(lC(),!0):tw.atras(),X.alAvisar=()=>{S7(`#hoja`).dataset.hoja===`avisos`&&tw.refresca()};for(let[e,t]of[[`comer`,gS],[`asear`,_S],[`jugar`,sC]]){let n=S7(`#`+e);n.prepend(e7(e)),n.onclick=()=>{$?.despierta(),E7(`toque`),t()}}S7(`#ficha .aro`).append(e7(`huella`)),S7(`#menu`).append(e7(`menu`)),S7(`#menu`).onclick=()=>Q&&tw.abre(`menu`),S7(`#nivel`).prepend(e7(`estrella`)),S7(`#nivel`).onclick=()=>Q&&tw.abre(`crecer`),S7(`#monedas`).prepend(e7(`moneda`)),S7(`#monedas`).onclick=()=>Q&&tw.abre(`tienda`),S7(`#ficha`).onclick=()=>Q&&tw.abre(`pasos`),S7(`#salir`).onclick=()=>n9&&lC();for(let e=0;e<5;e++)S7(`#cinco`).append(e7(`jugar`));{let e=S7(`#lienzo`),t=null;e.addEventListener(`pointerdown`,e=>{$?.despierta(),t?t.varios=!0:(t={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,l:0},n9&&function(e,t){$.c.atrapa(e,t,$.aPantalla)&&(s9.van++,cC(),E7(`atrapa`,s9.van),navigator.vibrate?.(18))}(e.clientX,e.clientY))}),e.addEventListener(`pointermove`,e=>{t?.id===e.pointerId&&(t.l=Math.max(t.l,Math.hypot(e.clientX-t.x,e.clientY-t.y)))}),e.addEventListener(`pointerup`,e=>{if(t?.id!==e.pointerId)return;let n=t;if(t=null,n.varios||n9||n.l>=10||e.timeStamp-n.t>=300)return;let r=$?.toca(e.clientX,e.clientY);r&&vS(r)}),e.addEventListener(`pointercancel`,()=>{t=null}),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),vS(`cabeza`))})}addEventListener(`keydown`,e=>{e.key===`Tab`&&(document.body.dataset.teclado=``)}),addEventListener(`pointerdown`,()=>{delete document.body.dataset.teclado});function iw(){let e=tw.vista,t=parseFloat(getComputedStyle(S7(`#arriba`)).paddingTop);return e?e.lado?[t,12,e.ancho]:[t,e.alto,0]:document.body.dataset.modo===`crece`?[t+30,40,0]:[S7(`#arriba`).getBoundingClientRect().bottom+4,innerHeight-S7(`#panel`).getBoundingClientRect().top,0]}var aw=(e,t)=>{let n=S7(`#carga`);n.classList.toggle(`fuera`,!e),n.classList.toggle(`mal`,!!t),n.onclick=t?()=>location.reload():null,e&&(n.querySelector(`span`).textContent=e)},ow=()=>$?.mide(innerWidth,innerHeight,...iw()),sw=()=>{!document.hidden&&$?.vida&&(rS(),Q&&(x9(),sS()))};try{if($=C7.v=new l6(S7(`#lienzo`)),$.ext=`webp`,$.perdido=()=>aw(`El teléfono cerró la imagen para liberar memoria. Toca para volver.`,!0),new URLSearchParams(location.search).has(`medir`)){let e=document.createElement(`p`);e.style.cssText=`position:fixed;left:12px;top:45%;padding:4px 8px;border-radius:8px;background:#000a;color:#fff;font-size:.875rem;pointer-events:none`,document.body.append(e),$.cifra=t=>{e.textContent=`${t} por segundo · nivel ${$.nivel}`}}({otras:l9,dejadas:u9}=t9.descansan()),(Q=t9.carga())?(l9=l9.filter(e=>e.id!==Q.id),Q.descansa&&gb(Q,w7())):l9.length&&oC(eC()),mS();let e=Q?w7()-Q.visto:0,t=Q?null:rx.tigres(2500);Q&&x9(),Q&&Q.especie!==`tigre`&&(S7(`#carga span`).textContent=`Despertando a ${Q.nombre}…`),ow(),addEventListener(`resize`,ow),await $.abre(Q?.especie),rS(),Q&&($.vida.mugre=iS(Q.n.aseo),xS(),await yS(),sS(),$.vida.fun=1),await $.calienta(),$.antes=fS,$.marcha(),t&&(o9=await t),ow(),document.addEventListener(`visibilitychange`,()=>{$.pausa=document.hidden,document.hidden?(m5.calla(),Q&&rx.debe&&rx.guarda(Q,!0)):($.despierta(),sw(),m5.sigue(),hC())}),setInterval(sw,1e4),setInterval(()=>!document.hidden&&hC(),6e4);let n=(()=>{try{let e=sessionStorage.getItem(g9);return sessionStorage.removeItem(g9),e}catch{return null}})();Q?(n===`nace`?CC():n===`espera`?wC():(n||e>36e5&&!rb(Q,w7()))&&(oS(`feliz`,{dur:4.4}),S9(`¡${Q.nombre} te saluda!`,4.4)),hC()):(X.hay&&X.lee(),tw.abre(`bienvenida`));for(let e of[`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,()=>m5.toque(),{capture:!0,passive:!0});requestAnimationFrame(()=>requestAnimationFrame(()=>{aw(``),C7.listo=!0,Q&&wS(),rw(),Q&&!X.hay&&nw.telefono===`android`&&!e9.getItem(C9)&&(e9.setItem(C9,`si`),tw.abre(`aplicacion`)),setTimeout(E9,900),setTimeout(()=>nw.revisar(),1500)}))}catch(e){console.error(e),aw(`No se pudo abrir la imagen en 3D. Toca para volver a intentarlo.`,!0)}