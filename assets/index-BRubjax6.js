(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const eo={high:{tier:"high",maxDpr:1.75,particleBudgetRatio:1,enableCaustics:!0,enableAmbientParticles:!0,glowDetail:1},medium:{tier:"medium",maxDpr:1.35,particleBudgetRatio:.62,enableCaustics:!0,enableAmbientParticles:!0,glowDetail:.65},low:{tier:"low",maxDpr:1,particleBudgetRatio:.32,enableCaustics:!1,enableAmbientParticles:!1,glowDetail:.35}};class td{tier="high";frameAccum=0;timeAccum=0;lowStreak=0;highStreak=0;fps=60;onTierChanged;constructor(e){this.onTierChanged=e}getProfile(){return eo[this.tier]}getEffectiveDpr(e){const t=Math.max(1,e||1);return Math.min(t,eo[this.tier].maxDpr)}recordFrame(e){if(e<=0||e>.16||(this.frameAccum+=1,this.timeAccum+=e,this.timeAccum<1))return!1;this.fps=Math.round(this.frameAccum/this.timeAccum),this.frameAccum=0,this.timeAccum=0;let t=!1;return this.fps<36?(this.lowStreak+=1,this.highStreak=0,this.lowStreak>=2&&(this.lowStreak=0,this.tier==="high"?(this.tier="medium",t=!0):this.tier==="medium"&&(this.tier="low",t=!0))):this.fps>=56?(this.highStreak+=1,this.lowStreak=0,this.highStreak>=5&&(this.highStreak=0,this.tier==="low"?(this.tier="medium",t=!0):this.tier==="medium"&&(this.tier="high",t=!0))):(this.lowStreak=0,this.highStreak=0),t&&this.onTierChanged?.(eo[this.tier]),t}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vr="187",Eu=0,Tl=1,Tu=2,Sa=1,nd=2,Es=3,Ci=0,en=1,lt=2,ts=0,Rs=1,Ne=2,Al=3,Cl=4,Au=5,Qi=100,Cu=101,Ru=102,Iu=103,Pu=104,ku=200,Lu=201,Du=202,Nu=203,id=204,sd=205,Uu=206,Fu=207,Bu=208,Ou=209,zu=210,Hu=211,Gu=212,qu=213,$u=214,Wo=0,Vo=1,Xo=2,Ps=3,Yo=4,Ko=5,Zo=6,jo=7,ad=0,Wu=1,Vu=2,ei=0,od=1,rd=2,ld=3,Xr=4,cd=5,dd=6,ud=7,hd=300,os=301,ks=302,to=303,no=304,Ls=1e3,Qn=1001,Jo=1002,Gt=1003,Xu=1004,Ys=1005,Qt=1006,io=1007,fi=1008,rn=1009,fd=1010,pd=1011,Ds=1012,Yr=1013,$n=1014,On=1015,Wn=1016,Kr=1017,Zr=1018,rs=1020,md=35902,gd=35899,vd=1021,_d=1022,zn=1023,vi=1026,pi=1027,xd=1028,jr=1029,Ri=1030,Jr=1031,Qr=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Qo=35840,er=35841,tr=35842,nr=35843,ir=36196,sr=37492,ar=37496,or=37488,rr=37489,ka=37490,lr=37491,cr=37808,dr=37809,ur=37810,hr=37811,fr=37812,pr=37813,mr=37814,gr=37815,vr=37816,_r=37817,xr=37818,yr=37819,br=37820,Mr=37821,Sr=36492,wr=36494,Er=36495,Tr=36283,Ar=36284,La=36285,Cr=36286,Yu=3200,Rr=0,Ku=1,hi="",Pt="srgb",Da="srgb-linear",Na="linear",ht="srgb",so=7680,Zu=519,ju=512,Ju=513,Qu=514,yd=515,eh=516,th=517,bd=518,Md=519,Sd=35044,Rl="300 es",In=2e3,Ns=2001;function nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){const i=Ua("canvas");return i.style.display="block",i}const Il={};function Fa(...i){const e="THREE."+i.shift();console.log(e,...i)}function wd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=wd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=wd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ca(...i){const e=i.join(" ");e in Il||(Il[e]=!0,He(...i))}function sh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const ah={[Wo]:Wo,[Xo]:Zo,[Yo]:Yo,[Ps]:Ko,[Vo]:Vo,[Zo]:Xo,[jo]:jo,[Ko]:Ps};class Di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ao=Math.PI/180,Ir=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function rh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array)return i;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Td(i,e){if(e.constructor===Float32Array)return i;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}class Ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,r){let l=n[s+0],d=n[s+1],f=n[s+2],h=n[s+3],u=a[o+0],c=a[o+1],p=a[o+2],v=a[o+3];if(h!==v||l!==u||d!==c||f!==p){let m=l*u+d*c+f*p+h*v;m<0&&(u=-u,c=-c,p=-p,v=-v,m=-m);let g=1-r;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,r=Math.sin(r*_)/y,l=l*g+u*r,d=d*g+c*r,f=f*g+p*r,h=h*g+v*r}else{l=l*g+u*r,d=d*g+c*r,f=f*g+p*r,h=h*g+v*r;const _=1/Math.sqrt(l*l+d*d+f*f+h*h);l*=_,d*=_,f*=_,h*=_}}e[t]=l,e[t+1]=d,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,o){const r=n[s],l=n[s+1],d=n[s+2],f=n[s+3],h=a[o],u=a[o+1],c=a[o+2],p=a[o+3];return e[t]=r*p+f*h+l*c-d*u,e[t+1]=l*p+f*u+d*h-r*c,e[t+2]=d*p+f*c+r*u-l*h,e[t+3]=f*p-r*h-l*u-d*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,l=Math.sin,d=r(n/2),f=r(s/2),h=r(a/2),u=l(n/2),c=l(s/2),p=l(a/2);switch(o){case"XYZ":this._x=u*f*h+d*c*p,this._y=d*c*h-u*f*p,this._z=d*f*p+u*c*h,this._w=d*f*h-u*c*p;break;case"YXZ":this._x=u*f*h+d*c*p,this._y=d*c*h-u*f*p,this._z=d*f*p-u*c*h,this._w=d*f*h+u*c*p;break;case"ZXY":this._x=u*f*h-d*c*p,this._y=d*c*h+u*f*p,this._z=d*f*p+u*c*h,this._w=d*f*h-u*c*p;break;case"ZYX":this._x=u*f*h-d*c*p,this._y=d*c*h+u*f*p,this._z=d*f*p-u*c*h,this._w=d*f*h+u*c*p;break;case"YZX":this._x=u*f*h+d*c*p,this._y=d*c*h+u*f*p,this._z=d*f*p-u*c*h,this._w=d*f*h-u*c*p;break;case"XZY":this._x=u*f*h-d*c*p,this._y=d*c*h-u*f*p,this._z=d*f*p+u*c*h,this._w=d*f*h+u*c*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],r=t[5],l=t[9],d=t[2],f=t[6],h=t[10],u=n+r+h;if(u>0){const c=.5/Math.sqrt(u+1);this._w=.25/c,this._x=(f-l)*c,this._y=(a-d)*c,this._z=(o-s)*c}else if(n>r&&n>h){const c=2*Math.sqrt(1+n-r-h);this._w=(f-l)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(a+d)/c}else if(r>h){const c=2*Math.sqrt(1+r-n-h);this._w=(a-d)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(l+f)/c}else{const c=2*Math.sqrt(1+h-n-r);this._w=(o-s)/c,this._x=(a+d)/c,this._y=(l+f)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,o=e._w,r=t._x,l=t._y,d=t._z,f=t._w;return this._x=n*f+o*r+s*d-a*l,this._y=s*f+o*l+a*r-n*d,this._z=a*f+o*d+n*l-s*r,this._w=o*f-n*r-s*l-a*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,o=e._w,r=this.dot(e);r<0&&(n=-n,s=-s,a=-a,o=-o,r=-r);let l=1-t;if(r<.9995){const d=Math.acos(r),f=Math.sin(d);l=Math.sin(l*d)/f,t=Math.sin(t*d)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,r=e.z,l=e.w,d=2*(o*s-r*n),f=2*(r*t-a*s),h=2*(a*n-o*t);return this.x=t+l*d+o*h-r*f,this.y=n+l*f+r*d-a*h,this.z=s+l*h+a*f-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,o=t.x,r=t.y,l=t.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ro=new z,Pl=new hs;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,a,o,r,l,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,l,d)}set(e,t,n,s,a,o,r,l,d){const f=this.elements;return f[0]=e,f[1]=s,f[2]=r,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=o,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[3],l=n[6],d=n[1],f=n[4],h=n[7],u=n[2],c=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],x=s[7],M=s[2],w=s[5],b=s[8];return a[0]=o*v+r*_+l*M,a[3]=o*m+r*y+l*w,a[6]=o*g+r*x+l*b,a[1]=d*v+f*_+h*M,a[4]=d*m+f*y+h*w,a[7]=d*g+f*x+h*b,a[2]=u*v+c*_+p*M,a[5]=u*m+c*y+p*w,a[8]=u*g+c*x+p*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],d=e[7],f=e[8];return t*o*f-t*r*d-n*a*f+n*r*l+s*a*d-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],d=e[7],f=e[8],h=f*o-r*d,u=r*l-f*a,c=d*a-o*l,p=t*h+n*u+s*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(s*d-f*n)*v,e[2]=(r*n-s*o)*v,e[3]=u*v,e[4]=(f*t-s*l)*v,e[5]=(s*a-r*t)*v,e[6]=c*v,e[7]=(n*l-d*t)*v,e[8]=(o*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,r){const l=Math.cos(a),d=Math.sin(a);return this.set(n*l,n*d,-n*(l*o+d*r)+o+e,-s*d,s*l,-s*(-d*o+l*r)+r+t,0,0,1),this}scale(e,t){return Ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lo.makeScale(e,t)),this}rotate(e){return Ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return Ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new We,kl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lh(){const i={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===ht&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Da]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:kl,fromXYZ:Ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:kl,fromXYZ:Ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const nt=lh();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class ch{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Ua("canvas")),Ui.width=e.width,Ui.height=e.height;const s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ua("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=ti(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dh=0;class el{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(co(s[o].image)):a.push(co(s[o]))}else a=co(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let uh=0;const uo=new z;class Xt extends Di{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Qn,s=Qn,a=Qt,o=fi,r=zn,l=rn,d=Xt.DEFAULT_ANISOTROPY,f=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Ni(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=d,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=hd;Xt.DEFAULT_ANISOTROPY=1;class wt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,d=l[0],f=l[4],h=l[8],u=l[1],c=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(d+c+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(d+1)/2,x=(c+1)/2,M=(g+1)/2,w=(f+u)/4,b=(h+v)/4,S=(p+m)/4;return y>x&&y>M?y<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(y),s=w/n,a=b/n):x>M?x<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),n=w/s,a=S/s):M<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(M),n=b/a,s=S/a),this.set(n,s,a,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(u-f)/_,this.w=Math.acos((d+c+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hh extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Xt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new el(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends hh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ad extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fh extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class _t{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,a,o,r,l,d,f,h,u,c,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,l,d,f,h,u,c,p,v,m)}set(e,t,n,s,a,o,r,l,d,f,h,u,c,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=a,g[5]=o,g[9]=r,g[13]=l,g[2]=d,g[6]=f,g[10]=h,g[14]=u,g[3]=c,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),a=1/Fi.setFromMatrixColumn(e,1).length(),o=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),d=Math.sin(s),f=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=o*f,c=o*h,p=r*f,v=r*h;t[0]=l*f,t[4]=-l*h,t[8]=d,t[1]=c+p*d,t[5]=u-v*d,t[9]=-r*l,t[2]=v-u*d,t[6]=p+c*d,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,c=l*h,p=d*f,v=d*h;t[0]=u+v*r,t[4]=p*r-c,t[8]=o*d,t[1]=o*h,t[5]=o*f,t[9]=-r,t[2]=c*r-p,t[6]=v+u*r,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,c=l*h,p=d*f,v=d*h;t[0]=u-v*r,t[4]=-o*h,t[8]=p+c*r,t[1]=c+p*r,t[5]=o*f,t[9]=v-u*r,t[2]=-o*d,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,c=o*h,p=r*f,v=r*h;t[0]=l*f,t[4]=p*d-c,t[8]=u*d+v,t[1]=l*h,t[5]=v*d+u,t[9]=c*d-p,t[2]=-d,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,c=o*d,p=r*l,v=r*d;t[0]=l*f,t[4]=v-u*h,t[8]=p*h+c,t[1]=h,t[5]=o*f,t[9]=-r*f,t[2]=-d*f,t[6]=c*h+p,t[10]=u-v*h}else if(e.order==="XZY"){const u=o*l,c=o*d,p=r*l,v=r*d;t[0]=l*f,t[4]=-h,t[8]=d*f,t[1]=u*h+v,t[5]=o*f,t[9]=c*h-p,t[2]=p*h-c,t[6]=r*f,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ph,e,mh)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),Ks.crossVectors(nn,ri),s[0]=ri.x,s[4]=Ks.x,s[8]=nn.x,s[1]=ri.y,s[5]=Ks.y,s[9]=nn.y,s[2]=ri.z,s[6]=Ks.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[4],l=n[8],d=n[12],f=n[1],h=n[5],u=n[9],c=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],M=n[15],w=s[0],b=s[4],S=s[8],L=s[12],k=s[1],P=s[5],R=s[9],D=s[13],C=s[2],B=s[6],H=s[10],F=s[14],Z=s[3],$=s[7],Y=s[11],ee=s[15];return a[0]=o*w+r*k+l*C+d*Z,a[4]=o*b+r*P+l*B+d*$,a[8]=o*S+r*R+l*H+d*Y,a[12]=o*L+r*D+l*F+d*ee,a[1]=f*w+h*k+u*C+c*Z,a[5]=f*b+h*P+u*B+c*$,a[9]=f*S+h*R+u*H+c*Y,a[13]=f*L+h*D+u*F+c*ee,a[2]=p*w+v*k+m*C+g*Z,a[6]=p*b+v*P+m*B+g*$,a[10]=p*S+v*R+m*H+g*Y,a[14]=p*L+v*D+m*F+g*ee,a[3]=_*w+y*k+x*C+M*Z,a[7]=_*b+y*P+x*B+M*$,a[11]=_*S+y*R+x*H+M*Y,a[15]=_*L+y*D+x*F+M*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],r=e[5],l=e[9],d=e[13],f=e[2],h=e[6],u=e[10],c=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*c-d*u,y=r*c-d*h,x=r*u-l*h,M=o*c-d*f,w=o*u-l*f,b=o*h-r*f;return t*(v*_-m*y+g*x)-n*(p*_-m*M+g*w)+s*(p*y-v*M+g*b)-a*(p*x-v*w+m*b)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],o=e[5],r=e[9],l=e[2],d=e[6],f=e[10];return t*(o*f-r*d)-n*(a*f-r*l)+s*(a*d-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],d=e[7],f=e[8],h=e[9],u=e[10],c=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*r-n*o,y=t*l-s*o,x=t*d-a*o,M=n*l-s*r,w=n*d-a*r,b=s*d-a*l,S=f*v-h*p,L=f*m-u*p,k=f*g-c*p,P=h*m-u*v,R=h*g-c*v,D=u*g-c*m,C=_*D-y*R+x*P+M*k-w*L+b*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/C;return e[0]=(r*D-l*R+d*P)*B,e[1]=(s*R-n*D-a*P)*B,e[2]=(v*b-m*w+g*M)*B,e[3]=(u*w-h*b-c*M)*B,e[4]=(l*k-o*D-d*L)*B,e[5]=(t*D-s*k+a*L)*B,e[6]=(m*x-p*b-g*y)*B,e[7]=(f*b-u*x+c*y)*B,e[8]=(o*R-r*k+d*S)*B,e[9]=(n*k-t*R-a*S)*B,e[10]=(p*w-v*x+g*_)*B,e[11]=(h*x-f*w-c*_)*B,e[12]=(r*L-o*P-l*S)*B,e[13]=(t*P-n*L+s*S)*B,e[14]=(v*y-p*M-m*_)*B,e[15]=(f*M-h*y+u*_)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,r=e.y,l=e.z,d=a*o,f=a*r;return this.set(d*o+n,d*r-s*l,d*l+s*r,0,d*r+s*l,f*r+n,f*l-s*o,0,d*l-s*r,f*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,o=t._y,r=t._z,l=t._w,d=a+a,f=o+o,h=r+r,u=a*d,c=a*f,p=a*h,v=o*f,m=o*h,g=r*h,_=l*d,y=l*f,x=l*h,M=n.x,w=n.y,b=n.z;return s[0]=(1-(v+g))*M,s[1]=(c+x)*M,s[2]=(p-y)*M,s[3]=0,s[4]=(c-x)*w,s[5]=(1-(u+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+y)*b,s[9]=(m-_)*b,s[10]=(1-(u+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let o=Fi.set(s[0],s[1],s[2]).length();const r=Fi.set(s[4],s[5],s[6]).length(),l=Fi.set(s[8],s[9],s[10]).length();a<0&&(o=-o),Sn.copy(this);const d=1/o,f=1/r,h=1/l;return Sn.elements[0]*=d,Sn.elements[1]*=d,Sn.elements[2]*=d,Sn.elements[4]*=f,Sn.elements[5]*=f,Sn.elements[6]*=f,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=o,n.y=r,n.z=l,this}makePerspective(e,t,n,s,a,o,r=In,l=!1){const d=this.elements,f=2*a/(t-e),h=2*a/(n-s),u=(t+e)/(t-e),c=(n+s)/(n-s);let p,v;if(l)p=a/(o-a),v=o*a/(o-a);else if(r===In)p=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(r===Ns)p=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return d[0]=f,d[4]=0,d[8]=u,d[12]=0,d[1]=0,d[5]=h,d[9]=c,d[13]=0,d[2]=0,d[6]=0,d[10]=p,d[14]=v,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,a,o,r=In,l=!1){const d=this.elements,f=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),c=-(n+s)/(n-s);let p,v;if(l)p=1/(o-a),v=o/(o-a);else if(r===In)p=-2/(o-a),v=-(o+a)/(o-a);else if(r===Ns)p=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return d[0]=f,d[4]=0,d[8]=0,d[12]=u,d[1]=0,d[5]=h,d[9]=0,d[13]=c,d[2]=0,d[6]=0,d[10]=p,d[14]=v,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fi=new z,Sn=new _t,ph=new z(0,0,0),mh=new z(1,1,1),ri=new z,Ks=new z,nn=new z,Dl=new _t,Nl=new hs;class _i{constructor(e=0,t=0,n=0,s=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],o=s[4],r=s[8],l=s[1],d=s[5],f=s[9],h=s[2],u=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(it(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,c),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,c),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,c),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,c),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(r,c));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-f,c),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class tl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gh=0;const Ul=new z,Bi=new hs,Xn=new _t,Zs=new z,gs=new z,vh=new z,_h=new hs,Fl=new z(1,0,0),Bl=new z(0,1,0),Ol=new z(0,0,1),zl={type:"added"},xh={type:"removed"},Oi={type:"childadded",child:null},ho={type:"childremoved",child:null};class Bt extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new z,t=new _i,n=new hs,s=new z(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new We}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(gs,Zs,this.up):Xn.lookAt(Zs,gs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xh),ho.child=e,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,_h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let d=0,f=l.length;d<f;d++){const h=l[d];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,d=this.material.length;l<d;l++)r.push(a(e.materials,this.material[l]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),d=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),c=o(e.animations),p=o(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),d.length>0&&(n.textures=d),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),c.length>0&&(n.animations=c),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(r){const l=[];for(const d in r){const f=r[d];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new z(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class we extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yh={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(d,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=f.position.distanceTo(h.position),c=.02,p=.005;d.inputState.pinching&&u>c+p?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&u<=c-p&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(yh)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new we;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},js={h:0,s:0,l:0};function po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=oh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=po(o,a,e+1/3),this.g=po(o,a,e),this.b=po(o,a,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(a){a!==void 0&&parseFloat(a)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=Cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return nt.workingToColorSpace(Vt.copy(this),e),Math.round(it(Vt.r*255,0,255))*65536+Math.round(it(Vt.g*255,0,255))*256+Math.round(it(Vt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,a=Vt.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,d;const f=(r+o)/2;if(r===o)l=0,d=0;else{const h=o-r;switch(d=f<=.5?h/(o+r):h/(2-o-r),o){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=d,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Pt){nt.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(js);const n=oo(li.h,js.h,t),s=oo(li.s,js.s,t),a=oo(li.l,js.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Se;Se.NAMES=Cd;class gn{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new gn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bh extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new z,Yn=new z,mo=new z,Kn=new z,zi=new z,Hi=new z,Hl=new z,go=new z,vo=new z,_o=new z,xo=new wt,yo=new wt,bo=new wt;class yn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){wn.subVectors(s,t),Yn.subVectors(n,t),mo.subVectors(e,t);const o=wn.dot(wn),r=wn.dot(Yn),l=wn.dot(mo),d=Yn.dot(Yn),f=Yn.dot(mo),h=o*d-r*r;if(h===0)return a.set(0,0,0),null;const u=1/h,c=(d*l-r*f)*u,p=(o*f-r*l)*u;return a.set(1-c-p,p,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,a,o,r,l){return this.getBarycoord(e,t,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(r,Kn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,o){return xo.setScalar(0),yo.setScalar(0),bo.setScalar(0),xo.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xo,a.x),o.addScaledVector(yo,a.y),o.addScaledVector(bo,a.z),o}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Yn.subVectors(e,t),wn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let o,r;zi.subVectors(s,n),Hi.subVectors(a,n),go.subVectors(e,n);const l=zi.dot(go),d=Hi.dot(go);if(l<=0&&d<=0)return t.copy(n);vo.subVectors(e,s);const f=zi.dot(vo),h=Hi.dot(vo);if(f>=0&&h<=f)return t.copy(s);const u=l*h-f*d;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(zi,o);_o.subVectors(e,a);const c=zi.dot(_o),p=Hi.dot(_o);if(p>=0&&c<=p)return t.copy(a);const v=c*d-l*p;if(v<=0&&d>=0&&p<=0)return r=d/(d-p),t.copy(n).addScaledVector(Hi,r);const m=f*p-c*h;if(m<=0&&h-f>=0&&c-p>=0)return Hl.subVectors(a,s),r=(h-f)/(h-f+(c-p)),t.copy(s).addScaledVector(Hl,r);const g=1/(m+v+u);return o=v*g,r=u*g,t.copy(n).addScaledVector(zi,o).addScaledVector(Hi,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gs{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,En):En.fromBufferAttribute(a,o),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),Qs.subVectors(this.max,vs),Gi.subVectors(e.a,vs),qi.subVectors(e.b,vs),$i.subVectors(e.c,vs),ci.subVectors(qi,Gi),di.subVectors($i,qi),Si.subVectors(Gi,$i);let t=[0,-ci.z,ci.y,0,-di.z,di.y,0,-Si.z,Si.y,ci.z,0,-ci.x,di.z,0,-di.x,Si.z,0,-Si.x,-ci.y,ci.x,0,-di.y,di.x,0,-Si.y,Si.x,0];return!Mo(t,Gi,qi,$i,Qs)||(t=[1,0,0,0,1,0,0,0,1],!Mo(t,Gi,qi,$i,Qs))?!1:(ea.crossVectors(ci,di),t=[ea.x,ea.y,ea.z],Mo(t,Gi,qi,$i,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zn=[new z,new z,new z,new z,new z,new z,new z,new z],En=new z,Js=new Gs,Gi=new z,qi=new z,$i=new z,ci=new z,di=new z,Si=new z,vs=new z,Qs=new z,ea=new z,wi=new z;function Mo(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){wi.fromArray(i,a);const r=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=e.dot(wi),d=t.dot(wi),f=n.dot(wi);if(Math.max(-Math.max(l,d,f),Math.min(l,d,f))>r)return!1}return!0}const Tt=new z,ta=new Ge;let Mh=0;class mi extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Xa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Td(e,this.array)}}class Rd extends mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Id extends mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends mi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Sh=new Gs,_s=new z,So=new z;class nl{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Sh.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(So)),this.expandByPoint(_s.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wh=0;const pn=new _t,wo=new Bt,Wi=new z,sn=new Gs,xs=new Gs,Ft=new z;class tn extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?Id:Rd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new We().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return wo.lookAt(e),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];sn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];xs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(sn.min,xs.min),sn.expandByPoint(Ft),Ft.addVectors(sn.max,xs.max),sn.expandByPoint(Ft)):(sn.expandByPoint(xs.min),sn.expandByPoint(xs.max))}sn.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)Ft.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],l=this.morphTargetsRelative;for(let d=0,f=r.count;d<f;d++)Ft.fromBufferAttribute(r,d),l&&(Wi.fromBufferAttribute(e,d),Ft.add(Wi)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const r=[],l=[],d=new Uint8Array(n.count);for(let L=0;L<n.count;L++)r[L]=new z,l[L]=new z;const f=new z,h=new z,u=new z,c=new Ge,p=new Ge,v=new Ge,m=new z,g=new z;function _(L,k,P){d[L]=d[k]=d[P]=1,f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,P),c.fromBufferAttribute(a,L),p.fromBufferAttribute(a,k),v.fromBufferAttribute(a,P),h.sub(f),u.sub(f),p.sub(c),v.sub(c);const R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),r[L].add(m),r[k].add(m),r[P].add(m),l[L].add(g),l[k].add(g),l[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,k=y.length;L<k;++L){const P=y[L],R=P.start,D=P.count;for(let C=R,B=R+D;C<B;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const x=new z,M=new z,w=new z,b=new z;function S(L){w.fromBufferAttribute(s,L),b.copy(w);const k=r[L];x.copy(k),x.sub(w.multiplyScalar(w.dot(k))).normalize(),M.crossVectors(b,k);const R=M.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,R)}for(let L=0,k=n.count;L<k;++L)d[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,c=n.count;u<c;u++)n.setXYZ(u,0,0,0);const s=new z,a=new z,o=new z,r=new z,l=new z,d=new z,f=new z,h=new z;if(e)for(let u=0,c=e.count;u<c;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,a),h.subVectors(s,a),f.cross(h),r.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),d.fromBufferAttribute(n,m),r.add(f),l.add(f),d.add(f),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let u=0,c=t.count;u<c;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,a),h.subVectors(s,a),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(r,l){const d=r.array,f=r.itemSize,h=r.normalized,u=new d.constructor(l.length*f);let c=0,p=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?c=l[v]*r.data.stride+r.offset:c=l[v]*f;for(let g=0;g<f;g++)u[p++]=d[c++]}return new mi(u,f,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],d=e(l,n);t.setAttribute(r,d)}const a=this.morphAttributes;for(const r in a){const l=[],d=a[r];for(let f=0,h=d.length;f<h;f++){const u=d[f],c=e(u,n);l.push(c)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const d=o[r];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const d=n[l];e.data.attributes[l]=d.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],f=[];for(let h=0,u=d.length;h<u;h++){const c=d[h];f.push(c.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const d in s){const f=s[d];this.setAttribute(d,f.clone(t))}const a=e.morphAttributes;for(const d in a){const f=[],h=a[d];for(let u=0,c=h.length;u<c;u++)f.push(h[u].clone(t));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,f=o.length;d<f;d++){const h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Eh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sd,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Gl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Kt=new z;class Ba{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Xa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new mi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ba(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Td(e,this.data.array)}}const Eo=new z,Th=new z,Ah=new We;class Jn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Eo.subVectors(n,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Eo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ah.getNormalMatrix(e),s=this.coplanarPoint(Eo).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ch=0;class fs extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Rs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=id,this.blendDst=sd,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pn extends fs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vi;const ys=new z,Xi=new z,Yi=new z,Ki=new Ge,bs=new Ge,Pd=new _t,na=new z,Ms=new z,ia=new z,ql=new Ge,To=new Ge,$l=new Ge;class qn extends Bt{constructor(e=new Pn){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eh(t,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Ba(n,3,0,!1)),Vi.setAttribute("uv",new Ba(n,2,3,!1))}this.geometry=Vi,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),Pd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const o=this.center;sa(na.set(-.5,-.5,0),Yi,o,Xi,s,a),sa(Ms.set(.5,-.5,0),Yi,o,Xi,s,a),sa(ia.set(.5,.5,0),Yi,o,Xi,s,a),ql.set(0,0),To.set(1,0),$l.set(1,1);let r=e.ray.intersectTriangle(na,Ms,ia,!1,ys);if(r===null&&(sa(Ms.set(-.5,.5,0),Yi,o,Xi,s,a),To.set(0,1),r=e.ray.intersectTriangle(na,ia,Ms,!1,ys),r===null))return;const l=e.ray.origin.distanceTo(ys);l<e.near||l>e.far||t.push({distance:l,point:ys.clone(),uv:yn.getInterpolation(ys,na,Ms,ia,ql,To,$l,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function sa(i,e,t,n,s,a){Ki.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(bs.x=a*Ki.x-s*Ki.y,bs.y=s*Ki.x+a*Ki.y):bs.copy(Ki),i.copy(e),i.x+=bs.x,i.y+=bs.y,i.applyMatrix4(Pd)}const jn=new z,Ao=new z,aa=new z,oa=new z;class kd{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ao.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Ao);const a=e.distanceTo(t)*.5,o=-this.direction.dot(aa),r=oa.dot(this.direction),l=-oa.dot(aa),d=oa.lengthSq(),f=Math.abs(1-o*o);let h,u,c,p;if(f>0)if(h=o*l-r,u=o*r-l,p=a*f,h>=0)if(u>=-p)if(u<=p){const v=1/f;h*=v,u*=v,c=h*(h+o*u+2*r)+u*(o*h+u+2*l)+d}else u=a,h=Math.max(0,-(o*u+r)),c=-h*h+u*(u+2*l)+d;else u=-a,h=Math.max(0,-(o*u+r)),c=-h*h+u*(u+2*l)+d;else u<=-p?(h=Math.max(0,-(-o*a+r)),u=h>0?-a:Math.min(Math.max(-a,-l),a),c=-h*h+u*(u+2*l)+d):u<=p?(h=0,u=Math.min(Math.max(-a,-l),a),c=u*(u+2*l)+d):(h=Math.max(0,-(o*a+r)),u=h>0?a:Math.min(Math.max(-a,-l),a),c=-h*h+u*(u+2*l)+d);else u=o>0?-a:a,h=Math.max(0,-(o*u+r)),c=-h*h+u*(u+2*l)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ao).addScaledVector(aa,u),c}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,r,l;const d=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(n=(e.min.x-u.x)*d,s=(e.max.x-u.x)*d):(n=(e.max.x-u.x)*d,s=(e.min.x-u.x)*d),f>=0?(a=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(a=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),h>=0?(r=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(r=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,a){const o=this.origin,r=this.direction,l=r.x,d=r.y,f=r.z,h=e.x-o.x,u=e.y-o.y,c=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,x=Math.abs(l),M=Math.abs(d),w=Math.abs(f);let b,S,L,k,P,R,D,C,B,H,F,Z;if(x>=M&&x>=w?(L=l,R=h,B=p,Z=g,l>=0?(b=d,S=f,k=u,P=c,D=v,C=m,H=_,F=y):(b=f,S=d,k=c,P=u,D=m,C=v,H=y,F=_)):M>=w?(L=d,R=u,B=v,Z=_,d>=0?(b=f,S=l,k=c,P=h,D=m,C=p,H=y,F=g):(b=l,S=f,k=h,P=c,D=p,C=m,H=g,F=y)):(L=f,R=c,B=m,Z=y,f>=0?(b=l,S=d,k=h,P=u,D=p,C=v,H=g,F=_):(b=d,S=l,k=u,P=h,D=v,C=p,H=_,F=g)),L===0)return null;const $=b/L,Y=S/L,ee=1/L,Me=k-$*R,Pe=P-Y*R,K=D-$*B,ne=C-Y*B,me=H-$*Z,ve=F-Y*Z,re=me*ne-ve*K,Oe=Me*ve-Pe*me,bt=K*Pe-ne*Me;if(s){if(re<0||Oe<0||bt<0)return null}else if((re<0||Oe<0||bt<0)&&(re>0||Oe>0||bt>0))return null;const De=re+Oe+bt;if(De===0)return null;const st=ee*(re*R+Oe*B+bt*Z);return(De>0?st<0:st>0)?null:this.at(st/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wl=new _t,Ei=new kd,ra=new nl,Vl=new z,la=new z,ca=new z,da=new z,Co=new z,ua=new z,Xl=new z,ha=new z;class I extends Bt{constructor(e=new tn,t=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(a&&r){ua.set(0,0,0);for(let l=0,d=a.length;l<d;l++){const f=r[l],h=a[l];f!==0&&(Co.fromBufferAttribute(h,e),o?ua.addScaledVector(Co,f):ua.addScaledVector(Co.sub(t),f))}t.add(ua)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(a),Ei.copy(e.ray).recast(e.near),!(ra.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(ra,Vl)===null||Ei.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Wl.copy(a).invert(),Ei.copy(e.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,d=a.attributes.uv,f=a.attributes.uv1,h=a.attributes.normal,u=a.groups,c=a.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],_=Math.max(m.start,c.start),y=Math.min(r.count,Math.min(m.start+m.count,c.start+c.count));for(let x=_,M=y;x<M;x+=3){const w=r.getX(x),b=r.getX(x+1),S=r.getX(x+2);s=fa(this,g,e,n,d,f,h,w,b,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,c.start),v=Math.min(r.count,c.start+c.count);for(let m=p,g=v;m<g;m+=3){const _=r.getX(m),y=r.getX(m+1),x=r.getX(m+2);s=fa(this,o,e,n,d,f,h,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],_=Math.max(m.start,c.start),y=Math.min(l.count,Math.min(m.start+m.count,c.start+c.count));for(let x=_,M=y;x<M;x+=3){const w=x,b=x+1,S=x+2;s=fa(this,g,e,n,d,f,h,w,b,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,c.start),v=Math.min(l.count,c.start+c.count);for(let m=p,g=v;m<g;m+=3){const _=m,y=m+1,x=m+2;s=fa(this,o,e,n,d,f,h,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Rh(i,e,t,n,s,a,o,r){let l;if(e.side===en?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,e.side===Ci,r),l===null)return null;ha.copy(r),ha.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(ha);return d<t.near||d>t.far?null:{distance:d,point:ha.clone(),object:i}}function fa(i,e,t,n,s,a,o,r,l,d){i.getVertexPosition(r,la),i.getVertexPosition(l,ca),i.getVertexPosition(d,da);const f=Rh(i,e,t,n,la,ca,da,Xl);if(f){const h=new z;yn.getBarycoord(Xl,la,ca,da,h),s&&(f.uv=yn.getInterpolatedAttribute(s,r,l,d,h,new Ge)),a&&(f.uv1=yn.getInterpolatedAttribute(a,r,l,d,h,new Ge)),o&&(f.normal=yn.getInterpolatedAttribute(o,r,l,d,h,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:r,b:l,c:d,normal:new z,materialIndex:0};yn.getNormal(la,ca,da,u.normal),f.face=u,f.barycoord=h}return f}class Ih extends Xt{constructor(e=null,t=1,n=1,s,a,o,r,l,d=Gt,f=Gt,h,u){super(null,o,r,l,d,f,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ti=new nl,Ph=new Ge(.5,.5),pa=new z;class Us{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,a=new Jn,o=new Jn){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const s=this.planes,a=e.elements,o=a[0],r=a[1],l=a[2],d=a[3],f=a[4],h=a[5],u=a[6],c=a[7],p=a[8],v=a[9],m=a[10],g=a[11],_=a[12],y=a[13],x=a[14],M=a[15];if(s[0].setComponents(d-o,c-f,g-p,M-_).normalize(),s[1].setComponents(d+o,c+f,g+p,M+_).normalize(),s[2].setComponents(d+r,c+h,g+v,M+y).normalize(),s[3].setComponents(d-r,c-h,g-v,M-y).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(d-l,c-u,g-m,M-x).normalize();else if(s[4].setComponents(d-l,c-u,g-m,M-x).normalize(),t===In)s[5].setComponents(d+l,c+u,g+m,M+x).normalize();else if(t===Ns)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);const t=Ph.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yl=new _t;class il{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Yl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(Yl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new il().copy(this)}}class Ld extends Xt{constructor(e=[],t=os,n,s,a,o,r,l,d,f){super(e,t,n,s,a,o,r,l,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jt extends Xt{constructor(e,t,n,s,a,o,r,l,d){super(e,t,n,s,a,o,r,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls extends Xt{constructor(e,t,n=$n,s,a,o,r=Gt,l=Gt,d,f=vi,h=1){if(f!==vi&&f!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,a,o,r,l,f,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Dd extends ls{constructor(e,t=$n,n=os,s,a,o=Gt,r=Gt,l,d=vi){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,n,s,a,o,r,l,d),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Nd extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class je extends tn{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],d=[],f=[],h=[];let u=0,c=0;p("z","y","x",-1,-1,n,t,e,o,a,0),p("z","y","x",1,-1,n,t,-e,o,a,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function p(v,m,g,_,y,x,M,w,b,S,L){const k=x/b,P=M/S,R=x/2,D=M/2,C=w/2,B=b+1,H=S+1;let F=0,Z=0;const $=new z;for(let Y=0;Y<H;Y++){const ee=Y*P-D;for(let Me=0;Me<B;Me++){const Pe=Me*k-R;$[v]=Pe*_,$[m]=ee*y,$[g]=C,d.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=w>0?1:-1,f.push($.x,$.y,$.z),h.push(Me/b),h.push(1-Y/S),F+=1}}for(let Y=0;Y<S;Y++)for(let ee=0;ee<b;ee++){const Me=u+ee+B*Y,Pe=u+ee+B*(Y+1),K=u+(ee+1)+B*(Y+1),ne=u+(ee+1)+B*Y;l.push(Me,Pe,ne),l.push(Pe,K,ne),Z+=6}r.addGroup(c,Z,L),c+=Z,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Oa extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],o=[],r=[],l=[],d=new z,f=new Ge;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const c=n+h/t*s;d.x=e*Math.cos(c),d.y=e*Math.sin(c),o.push(d.x,d.y,d.z),r.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ee extends tn{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const d=this;s=Math.floor(s),a=Math.floor(a);const f=[],h=[],u=[],c=[];let p=0;const v=[],m=n/2;let g=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(c,2));function _(){const x=new z,M=new z;let w=0;const b=(t-e)/n;for(let S=0;S<=a;S++){const L=[],k=S/a,P=k*(t-e)+e;for(let R=0;R<=s;R++){const D=R/s,C=D*l+r,B=Math.sin(C),H=Math.cos(C);M.x=P*B,M.y=-k*n+m,M.z=P*H,h.push(M.x,M.y,M.z),x.set(B,b,H).normalize(),u.push(x.x,x.y,x.z),c.push(D,1-k),L.push(p++)}v.push(L)}for(let S=0;S<s;S++)for(let L=0;L<a;L++){const k=v[L][S],P=v[L+1][S],R=v[L+1][S+1],D=v[L][S+1];(e>0||L!==0)&&(f.push(k,P,D),w+=3),(t>0||L!==a-1)&&(f.push(P,R,D),w+=3)}d.addGroup(g,w,0),g+=w}function y(x){const M=p,w=new Ge,b=new z;let S=0;const L=x===!0?e:t,k=x===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,m*k,0),u.push(0,k,0),c.push(.5,.5),p++;const P=p;for(let R=0;R<=s;R++){const C=R/s*l+r,B=Math.cos(C),H=Math.sin(C);b.x=L*H,b.y=m*k,b.z=L*B,h.push(b.x,b.y,b.z),u.push(0,k,0),w.x=B*.5+.5,w.y=H*.5*k+.5,c.push(w.x,w.y),p++}for(let R=0;R<s;R++){const D=M+R,C=P+R;x===!0?f.push(C,C+1,D):f.push(C+1,C,D),S+=3}d.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ee(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ze extends Ee{constructor(e=1,t=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,e,t,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(e){return new ze(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ya extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],o=[];r(s),d(n),f(),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(a.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(_){const y=new z,x=new z,M=new z;for(let w=0;w<t.length;w+=3)c(t[w+0],y),c(t[w+1],x),c(t[w+2],M),l(y,x,M,_)}function l(_,y,x,M){const w=M+1,b=[];for(let S=0;S<=w;S++){b[S]=[];const L=_.clone().lerp(x,S/w),k=y.clone().lerp(x,S/w),P=w-S;for(let R=0;R<=P;R++)R===0&&S===w?b[S][R]=L:b[S][R]=L.clone().lerp(k,R/P)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){const k=Math.floor(L/2);L%2===0?(u(b[S][k+1]),u(b[S+1][k]),u(b[S][k])):(u(b[S][k+1]),u(b[S+1][k+1]),u(b[S+1][k]))}}function d(_){const y=new z;for(let x=0;x<a.length;x+=3)y.x=a[x+0],y.y=a[x+1],y.z=a[x+2],y.normalize().multiplyScalar(_),a[x+0]=y.x,a[x+1]=y.y,a[x+2]=y.z}function f(){const _=new z;for(let y=0;y<a.length;y+=3){_.x=a[y+0],_.y=a[y+1],_.z=a[y+2];const x=m(_)/2/Math.PI+.5,M=g(_)/Math.PI+.5;o.push(x,1-M)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){const y=o[_+0],x=o[_+2],M=o[_+4],w=Math.max(y,x,M),b=Math.min(y,x,M);w>.9&&b<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){a.push(_.x,_.y,_.z)}function c(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){const _=new z,y=new z,x=new z,M=new z,w=new Ge,b=new Ge,S=new Ge;for(let L=0,k=0;L<a.length;L+=9,k+=6){_.set(a[L+0],a[L+1],a[L+2]),y.set(a[L+3],a[L+4],a[L+5]),x.set(a[L+6],a[L+7],a[L+8]),w.set(o[k+0],o[k+1]),b.set(o[k+2],o[k+3]),S.set(o[k+4],o[k+5]),M.copy(_).add(y).add(x).divideScalar(3);const P=m(M);v(w,k+0,_,P),v(b,k+2,y,P),v(S,k+4,x,P)}}function v(_,y,x,M){M<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.vertices,e.indices,e.radius,e.detail)}}class Ht extends Ya{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ht(e.radius,e.detail)}}class At extends Ya{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new At(e.radius,e.detail)}}class Ze extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,o=t/2,r=Math.floor(n),l=Math.floor(s),d=r+1,f=l+1,h=e/r,u=t/l,c=[],p=[],v=[],m=[];for(let g=0;g<f;g++){const _=g*u-o;for(let y=0;y<d;y++){const x=y*h-a;p.push(x,-_,0),v.push(0,0,1),m.push(y/r),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<r;_++){const y=_+d*g,x=_+d*(g+1),M=_+1+d*(g+1),w=_+1+d*g;c.push(y,x,w),c.push(x,M,w)}this.setIndex(c),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ii extends tn{constructor(e=.5,t=1,n=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],d=[],f=[];let h=e;const u=(t-e)/s,c=new z,p=new Ge;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=a+m/n*o;c.x=h*Math.cos(g),c.y=h*Math.sin(g),l.push(c.x,c.y,c.z),d.push(0,0,1),p.x=(c.x/t+1)/2,p.y=(c.y/t+1)/2,f.push(p.x,p.y)}h+=u}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const _=g+m,y=_,x=_+n+1,M=_+n+2,w=_+1;r.push(y,x,w),r.push(x,M,w)}}this.setIndex(r),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dt extends tn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let d=0;const f=[],h=new z,u=new z,c=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],y=g/n,x=o+y*r,M=e*Math.cos(x),w=Math.sqrt(e*e-M*M);let b=0;g===0&&o===0?b=.5/t:g===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){const L=S/t,k=s+L*a;h.x=-w*Math.cos(k),h.y=M,h.z=w*Math.sin(k),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(L+b,1-y),_.push(d++)}f.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const y=f[g][_+1],x=f[g][_],M=f[g+1][_],w=f[g+1][_+1];(g!==0||o>0)&&c.push(y,x,w),(g!==n-1||l<Math.PI)&&c.push(x,M,w)}this.setIndex(c),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ln extends tn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,o=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:o,thetaLength:r},n=Math.floor(n),s=Math.floor(s);const l=[],d=[],f=[],h=[],u=new z,c=new z,p=new z;for(let v=0;v<=n;v++){const m=o+v/n*r;for(let g=0;g<=s;g++){const _=g/s*a;c.x=(e+t*Math.cos(m))*Math.cos(_),c.y=(e+t*Math.cos(m))*Math.sin(_),c.z=t*Math.sin(m),d.push(c.x,c.y,c.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(c,u).normalize(),f.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Kl(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kl(s[0])){const a=[];for(let o=0,r=s.length;o<r;o++)a[o]=s[o].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const s in n)e[s]=n[s]}return e}function Kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ud(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Lh={clone:cs,merge:Zt};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Nh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=kh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Uh extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class be extends fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fh extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bh extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sl extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Oh extends sl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ro=new _t,Zl=new z,jl=new z;class Fd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zl),jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,o=s?s.z/a.x:1,r=s?s.w/a.y:1,l=s?s.x/a.x:0,d=s?s.y/a.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+d,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*r,0,.5*r+d,0,0,.5,.5,0,0,0,1),t.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ma=new z,ga=new hs,Ln=new z;class Bd extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ma,ga,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ui=new z,Jl=new Ge,Ql=new Ge;class xn extends Bd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Ql),t.subVectors(Ql,Jl)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,d=o.fullHeight;a+=o.offsetX*s/l,t-=o.offsetY*n/d,s*=o.width/l,n*=o.height/d}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class zh extends Fd{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ts extends sl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Od extends Bd{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,o=n+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,o=a+d*this.view.width,r-=f*this.view.offsetY,l=r-f*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hh extends Fd{constructor(){super(new Od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gh extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Zi=-90,ji=1;class Pr extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Zi,ji,e,t);s.layers=this.layers,this.add(s);const a=new xn(Zi,ji,e,t);a.layers=this.layers,this.add(a);const o=new xn(Zi,ji,e,t);o.layers=this.layers,this.add(o);const r=new xn(Zi,ji,e,t);r.layers=this.layers,this.add(r);const l=new xn(Zi,ji,e,t);l.layers=this.layers,this.add(l);const d=new xn(Zi,ji,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,r,l]=t;for(const d of t)this.remove(d);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,d,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,u,c),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class qh extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const ec=new _t;class $h{constructor(e,t,n=0,s=1/0){this.ray=new kd(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ec.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ec),this}intersectObject(e,t=!0,n=[]){return kr(e,this,n,t),n.sort(tc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)kr(e[s],this,n,t);return n.sort(tc),n}}function tc(i,e){return i.distance-e.distance}function kr(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)kr(a[o],e,t,!0)}}function nc(i,e,t,n){const s=Wh(n);switch(t){case vd:return i*e;case xd:return i*e/s.components*s.byteLength;case jr:return i*e/s.components*s.byteLength;case Ri:return i*e*2/s.components*s.byteLength;case Jr:return i*e*2/s.components*s.byteLength;case _d:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Qr:return i*e*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case er:case nr:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case tr:return Math.max(i,8)*Math.max(e,8)/2;case ir:case sr:case or:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ar:case ka:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ur:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _r:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case br:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sr:case wr:case Er:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tr:case Ar:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case Cr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wh(i){switch(i){case rn:case fd:return{byteLength:1,components:1};case Ds:case pd:case Wn:return{byteLength:2,components:1};case Kr:case Zr:return{byteLength:2,components:4};case $n:case Yr:case On:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vr}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vr);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let i=null,e=!1,t=null,n=null;function s(a,o){n=i.requestAnimationFrame(s),t(a,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Vh(i){const e=new WeakMap;function t(r,l){const d=r.array,f=r.usage,h=d.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,d,f),r.onUploadCallback();let c;if(d instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)c=i.HALF_FLOAT;else if(d instanceof Uint16Array)r.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)c=i.SHORT;else if(d instanceof Uint32Array)c=i.UNSIGNED_INT;else if(d instanceof Int32Array)c=i.INT;else if(d instanceof Int8Array)c=i.BYTE;else if(d instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:c,bytesPerElement:d.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,d){const f=l.array,h=l.updateRanges;if(i.bindBuffer(d,r),h.length===0)i.bufferSubData(d,0,f);else{h.sort((c,p)=>c.start-p.start);let u=0;for(let c=1;c<h.length;c++){const p=h[u],v=h[c];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let c=0,p=h.length;c<p;c++){const v=h[c];i.bufferSubData(d,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(i.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=e.get(r);(!f||f.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const d=e.get(r);if(d===void 0)e.set(r,t(r,l));else if(d.version<r.version){if(d.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,r,l),d.version=r.version}}return{get:s,remove:a,update:o}}var Xh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yh=`#ifdef USE_ALPHAHASH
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
#endif`,Kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tf=`#ifdef USE_BATCHING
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
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Of=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Wf=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vf=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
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
#endif`,lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,ym=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Xh,alphahash_pars_fragment:Yh,alphamap_fragment:Kh,alphamap_pars_fragment:Zh,alphatest_fragment:jh,alphatest_pars_fragment:Jh,aomap_fragment:Qh,aomap_pars_fragment:ef,batching_pars_vertex:tf,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:rf,bumpmap_pars_fragment:lf,clipping_planes_fragment:cf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:uf,clipping_planes_vertex:hf,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:vf,defaultnormal_vertex:_f,displacementmap_pars_vertex:xf,displacementmap_vertex:yf,emissivemap_fragment:bf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:wf,envmap_fragment:Ef,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Af,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:Of,envmap_vertex:Rf,fog_vertex:If,fog_pars_vertex:Pf,fog_fragment:kf,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Nf,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Bf,lights_toon_fragment:zf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Gf,lights_phong_pars_fragment:qf,lights_physical_fragment:$f,lights_physical_pars_fragment:Wf,lights_fragment_begin:Vf,lights_fragment_maps:Xf,lights_fragment_end:Yf,lightprobes_pars_fragment:Kf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Qf,map_fragment:ep,map_pars_fragment:tp,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:rp,morphnormal_vertex:lp,morphtarget_pars_vertex:cp,morphtarget_vertex:dp,normal_fragment_begin:up,normal_fragment_maps:hp,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:yp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Ep,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Pp,shadowmask_pars_fragment:kp,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:Np,skinnormal_vertex:Up,specularmap_fragment:Fp,specularmap_pars_fragment:Bp,tonemapping_fragment:Op,tonemapping_pars_fragment:zp,transmission_fragment:Hp,transmission_pars_fragment:Gp,uv_pars_fragment:qp,uv_pars_vertex:$p,uv_vertex:Wp,worldpos_vertex:Vp,background_vert:Xp,background_frag:Yp,backgroundCube_vert:Kp,backgroundCube_frag:Zp,cube_vert:jp,cube_frag:Jp,depth_vert:Qp,depth_frag:em,distance_vert:tm,distance_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:rm,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:dm,meshmatcap_vert:um,meshmatcap_frag:hm,meshnormal_vert:fm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:vm,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:ym,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Em,sprite_frag:Tm},xe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Un={basic:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Zt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Zt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Zt([xe.points,xe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Zt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Zt([xe.common,xe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Zt([xe.sprite,xe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Zt([xe.common,xe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Zt([xe.lights,xe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Un.physical={uniforms:Zt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const va={r:0,b:0,g:0},Am=new _t,Hd=new We;Hd.set(-1,0,0,0,1,0,0,0,1);function Cm(i,e,t,n,s,a){const o=new Se(0);let r=s===!0?0:1,l,d,f=null,h=0,u=null;function c(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const x=_.backgroundBlurriness>0;y=e.get(y,x)}return y}function p(_){let y=!1;const x=c(_);x===null?m(o,r):x&&x.isColor&&(m(x,1),y=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,y){const x=c(y);x&&x.isCubeTexture?(d===void 0&&(d=new I(new je(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:cs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Hd),d.material.toneMapped=nt.getTransfer(x.colorSpace)!==ht,(f!==x||h!==x.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new I(new Ze(2,2),new Pi({name:"BackgroundMaterial",uniforms:cs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(va,Ud(i)),t.buffers.color.setClear(va.r,va.g,va.b,y,a)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),r=y,m(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(_){r=_,m(o,r)},render:p,addToRenderList:v,dispose:g}}function Rm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,o=!1;function r(P,R,D,C,B){let H=!1;const F=h(P,C,D,R);a!==F&&(a=F,d(a.object)),H=c(P,C,D,B),H&&p(P,C,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(P,R,D,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function d(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function h(P,R,D,C){const B=C.wireframe===!0;let H=n[R.id];H===void 0&&(H={},n[R.id]=H);const F=P.isInstancedMesh===!0?P.id:0;let Z=H[F];Z===void 0&&(Z={},H[F]=Z);let $=Z[D.id];$===void 0&&($={},Z[D.id]=$);let Y=$[B];return Y===void 0&&(Y=u(l()),$[B]=Y),Y}function u(P){const R=[],D=[],C=[];for(let B=0;B<t;B++)R[B]=0,D[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:C,object:P,attributes:{},index:null}}function c(P,R,D,C){const B=a.attributes,H=R.attributes;let F=0;const Z=D.getAttributes();for(const $ in Z)if(Z[$].location>=0){const ee=B[$];let Me=H[$];if(Me===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),ee===void 0||ee.attribute!==Me||Me&&ee.data!==Me.data)return!0;F++}return a.attributesNum!==F||a.index!==C}function p(P,R,D,C){const B={},H=R.attributes;let F=0;const Z=D.getAttributes();for(const $ in Z)if(Z[$].location>=0){let ee=H[$];ee===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));const Me={};Me.attribute=ee,ee&&ee.data&&(Me.data=ee.data),B[$]=Me,F++}a.attributes=B,a.attributesNum=F,a.index=C}function v(){const P=a.newAttributes;for(let R=0,D=P.length;R<D;R++)P[R]=0}function m(P){g(P,0)}function g(P,R){const D=a.newAttributes,C=a.enabledAttributes,B=a.attributeDivisors;D[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),B[P]!==R&&(i.vertexAttribDivisor(P,R),B[P]=R)}function _(){const P=a.newAttributes,R=a.enabledAttributes;for(let D=0,C=R.length;D<C;D++)R[D]!==P[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(P,R,D,C,B,H,F){F===!0?i.vertexAttribIPointer(P,R,D,B,H):i.vertexAttribPointer(P,R,D,C,B,H)}function x(P,R,D,C){v();const B=C.attributes,H=D.getAttributes(),F=R.defaultAttributeValues;for(const Z in H){const $=H[Z];if($.location>=0){let Y=B[Z];if(Y===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){const ee=Y.normalized,Me=Y.itemSize,Pe=e.get(Y);if(Pe===void 0)continue;const K=Pe.buffer,ne=Pe.type,me=Pe.bytesPerElement,ve=ne===i.INT||ne===i.UNSIGNED_INT||Y.gpuType===Yr;if(Y.isInterleavedBufferAttribute){const re=Y.data,Oe=re.isInterleavedBuffer===!0?re.stride:re.itemSize,bt=Y.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let De=0;De<$.locationSize;De++)g($.location+De,re.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let De=0;De<$.locationSize;De++)m($.location+De);i.bindBuffer(i.ARRAY_BUFFER,K);for(let De=0;De<$.locationSize;De++)y($.location+De,Me/$.locationSize,ne,ee,Oe*me,(bt+Me/$.locationSize*De)*me,ve)}else{if(Y.isInstancedBufferAttribute){for(let re=0;re<$.locationSize;re++)g($.location+re,Y.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<$.locationSize;re++)m($.location+re);i.bindBuffer(i.ARRAY_BUFFER,K);for(let re=0;re<$.locationSize;re++)y($.location+re,Me/$.locationSize,ne,ee,Me*me,Me/$.locationSize*re*me,ve)}}else if(F!==void 0){const ee=F[Z];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv($.location,ee);break;case 3:i.vertexAttrib3fv($.location,ee);break;case 4:i.vertexAttrib4fv($.location,ee);break;default:i.vertexAttrib1fv($.location,ee)}}}}_()}function M(){L();for(const P in n){const R=n[P];for(const D in R){const C=R[D];for(const B in C){const H=C[B];for(const F in H)f(H[F].object),delete H[F];delete C[B]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const R=n[P.id];for(const D in R){const C=R[D];for(const B in C){const H=C[B];for(const F in H)f(H[F].object),delete H[F];delete C[B]}}delete n[P.id]}function b(P){for(const R in n){const D=n[R];for(const C in D){const B=D[C];if(B[P.id]===void 0)continue;const H=B[P.id];for(const F in H)f(H[F].object),delete H[F];delete B[P.id]}}}function S(P){for(const R in n){const D=n[R],C=P.isInstancedMesh===!0?P.id:0,B=D[C];if(B!==void 0){for(const H in B){const F=B[H];for(const Z in F)f(F[Z].object),delete F[Z];delete B[H]}delete D[C],Object.keys(D).length===0&&delete n[R]}}}function L(){k(),o=!0,a!==s&&(a=s,d(a.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:L,resetDefaultState:k,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Im(i,e,t){let n;function s(l){n=l}function a(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,f){f!==0&&(i.drawArraysInstanced(n,l,d,f),t.update(d,n,f))}function r(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let u=0;for(let c=0;c<f;c++)u+=d[c];t.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r}function Pm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==zn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(b){const S=b===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==rn&&b!==On&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const f=l(d);f!==d&&(He("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:d,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:c,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,maxSamples:M,samples:w}}function km(i){const e=this;let t=null,n=0,s=!1,a=!1;const o=new Jn,r=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const c=h.length!==0||u||n!==0||s;return s=u,n=h.length,c},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,c){const p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||a&&!m)a?f(null):d();else{const _=a?0:n,y=_*4;let x=g.clippingState||null;l.value=x,x=f(p,u,y,c);for(let M=0;M!==y;++M)x[M]=t[M];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,c,p){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=c+v*4,_=u.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=c;y!==v;++y,x+=4)o.copy(h[y]).applyMatrix4(_,r),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class al extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ld(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),a=new Pi({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ts});a.uniforms.tEquirect.value=t;const o=new I(s,a),r=t.minFilter;return t.minFilter===fi&&(t.minFilter=Qt),new Pr(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}}const ic=256,Lm=3,Dm=20,Gd=256,qd=16,Nm=3,Um=new z,Fm=new Se;class za{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new I(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:o=256,position:r=Um}=a,l=this._renderer;this._setSize(o);const d=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,c=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Fm));const m=new Pr(n,s,f);return m.position.copy(r),m.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=c,l.autoClearStencil=p,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ic,rh(e))}_fromTexture(e,t){e.mapping===os||e.mapping===ks?this._setSize(e.image.length===0?ic:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=sc(e,!1,!1),n=Math.log2(e)-Lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===os||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ac()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bm(),this._integrationMaterial=Om());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/qd);for(let o=0;o<=n;o++){const r=za.lodToRoughness(o,n);if(o>n-Nm)a.roughness.value=r,this._renderCube(e,o,this._integrationMaterial);else{const l=r>0?Math.log2(t)+.5*Math.log2(6/(Gd*Math.pow(r,4)))+.5:0;s.roughness.value=r,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}}function sc(i,e,t){return new al(i,{minFilter:fi,generateMipmaps:e,type:Wn,colorSpace:Da,depthBuffer:t})}function qs(i,e,t){return new Pi({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:en,blending:ts,depthTest:!1,depthWrite:!1})}function Bm(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function Om(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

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
	`)}function zm(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dm}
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
	`)}function ac(){return qs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oc(){return qs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,c=!1){return u==null?null:c?o(u):a(u)}function a(u){if(u&&u.isTexture){const c=u.mapping;if(c===to||c===no)if(e.has(u)){const p=e.get(u).texture;return r(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new al(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",d),r(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const c=u.mapping,p=c===to||c===no,v=c===os||c===ks;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new za(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new za(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function r(u,c){return c===to?u.mapping=os:c===no&&(u.mapping=ks),u}function l(u){let c=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&c++;return c===p}function d(u){const c=u.target;c.removeEventListener("dispose",d);const p=e.get(c);p!==void 0&&(e.delete(c),p.dispose())}function f(u){const c=u.target;c.removeEventListener("dispose",f);const p=t.get(c);p!==void 0&&(t.delete(c),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Gm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ca("WebGLRenderer: "+n+" extension not supported."),s}}}function qm(i,e,t,n){const s={},a=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function r(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",r),delete s[p.id],o.unregister(p);const v=a.get(p);v&&(e.remove(v),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function d(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",r),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function f(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Id:Rd,x=new y(Math.ceil(_/3)*6,1),M=x.array;if(v!==null){const b=v.array;g=v.version;for(let S=0,L=0;S<_;S+=3){const k=b[S+0],P=b[S+1],R=b[S+2];M[L++]=k,M[L++]=P,M[L++]=P,M[L++]=R,M[L++]=R,M[L++]=k}}else{g=m.version;for(let b=0,S=0;b<_;b+=3){const L=b+0,k=b+1,P=b+2;M[S++]=L,M[S++]=k,M[S++]=k,M[S++]=P,M[S++]=P,M[S++]=L}}x.version=g;const w=a.get(p);w&&e.remove(w),a.set(p,x)}function u(p){const v=a.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return a.get(p)}function c(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:d,update:f,getWireframeAttribute:u,dispose:c}}function $m(i,e,t){let n;function s(h){n=h}let a,o;function r(h){a=h.type,o=h.bytesPerElement}function l(h,u){i.drawElements(n,u,a,h*o),t.update(u,n,1)}function d(h,u,c){c!==0&&(i.drawElementsInstanced(n,u,a,h*o,c),t.update(u,n,c))}function f(h,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,h,0,c);let v=0;for(let m=0;m<c;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=d,this.renderMultiDraw=f}function Wm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=r*(a/3);break;case i.LINES:t.lines+=r*(a/2);break;case i.LINE_STRIP:t.lines+=r*(a-1);break;case i.LINE_LOOP:t.lines+=r*a;break;case i.POINTS:t.points+=r*a;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,e,t){const n=new WeakMap,s=new wt;function a(o,r,l){const d=o.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(r);if(u===void 0||u.count!==h){let k=function(){S.dispose(),n.delete(r),r.removeEventListener("dispose",k)};var c=k;u!==void 0&&u.texture.dispose();const p=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let M=r.attributes.position.count*x,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*w*4*h),S=new Ad(b,M,w,h);S.type=On,S.needsUpdate=!0;const L=x*4;for(let P=0;P<h;P++){const R=g[P],D=_[P],C=y[P],B=M*w*4*P;for(let H=0;H<R.count;H++){const F=H*L;p===!0&&(s.fromBufferAttribute(R,H),b[B+F+0]=s.x,b[B+F+1]=s.y,b[B+F+2]=s.z,b[B+F+3]=0),v===!0&&(s.fromBufferAttribute(D,H),b[B+F+4]=s.x,b[B+F+5]=s.y,b[B+F+6]=s.z,b[B+F+7]=0),m===!0&&(s.fromBufferAttribute(C,H),b[B+F+8]=s.x,b[B+F+9]=s.y,b[B+F+10]=s.z,b[B+F+11]=C.itemSize===4?s.w:1)}}u={count:h,texture:S,size:new Ge(M,w)},n.set(r,u),r.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<d.length;m++)p+=d[m];const v=r.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",d)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Xm(i,e,t,n,s){let a=new WeakMap;function o(d){const f=s.render.frame,h=d.geometry,u=e.get(d,h);if(a.get(u)!==f&&(e.update(u),a.set(u,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),a.get(d)!==f&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,f))),d.isSkinnedMesh){const c=d.skeleton;a.get(c)!==f&&(c.update(),a.set(c,f))}return u}function r(){a=new WeakMap}function l(d){const f=d.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:r}}const Ym={[od]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ld]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[ud]:"NEUTRAL_TONE_MAPPING",[cd]:"CUSTOM_TONE_MAPPING"};function Km(i,e,t,n,s,a){const o=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,d=null;const f=new tn;f.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new pt([0,2,0,0,2,0],2));const h=new Uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new I(f,h),c=new Od(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,y=[],x=!1;this.setSize=function(M,w){o.setSize(M,w),r!==null&&r.setSize(M,w),l!==null&&l.setSize(M,w);for(let b=0;b<y.length;b++){const S=y[b];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){y=M,x=y.length>0&&y[0].isRenderPass===!0;const w=o.width,b=o.height;y.length>0&&r===null&&(r=new Gn(w,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(w,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&d===null&&(d=new ls(w,b),a===!0&&(d.format=pi,d.type=rs)),o.dispose(),o.depthTexture=S?d:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){const k=y[L];k.setSize&&k.setSize(w,b),S&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(d)}},this.begin=function(M,w){if(m||M.toneMapping===ei&&y.length===0)return!1;if(_=w,w!==null){const b=w.width,S=w.height;(o.width!==b||o.height!==S)&&this.setSize(b,S)}return x===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return x},this.end=function(M,w){M.toneMapping=g,m=!0;let b=o,S=r;for(let L=0;L<y.length;L++){const k=y[L];k.enabled!==!1&&(k.render(M,S,b,w),k.needsSwap!==!1&&(b=S,S=S===r?l:r))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,h.defines={},nt.getTransfer(p)===ht&&(h.defines.SRGB_TRANSFER="");const L=Ym[v];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(_),M.render(u,c),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const $d=new Xt,Wd=new ls(1,1),Vd=new Dd(1),Xd=new Ad,Yd=new fh,Kd=new Ld,rc=[],lc=[],cc=new Float32Array(16),dc=new Float32Array(9),uc=new Float32Array(4);function ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=rc[s];if(a===void 0&&(a=new Float32Array(s),rc[s]=a),e!==0){n.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,i[o].toArray(a,r)}return a}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=lc[e];t===void 0&&(t=new Int32Array(e),lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function e0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;uc.set(n),i.uniformMatrix2fv(this.addr,!1,uc),Lt(t,n)}}function t0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;dc.set(n),i.uniformMatrix3fv(this.addr,!1,dc),Lt(t,n)}}function n0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(kt(t,n))return;cc.set(n),i.uniformMatrix4fv(this.addr,!1,cc),Lt(t,n)}}function i0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function o0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function r0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function d0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Za(i){return i.version===0&&(i.compareFunction=Md,i.needsUpdate=!0),i}function u0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Za(Wd):a=$d,t.setTexture2D(e||a,s)}function h0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yd,s)}function f0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Za(Vd):a=Kd,t.setTextureCube(e||a,s)}function p0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xd,s)}function m0(i){switch(i){case 5126:return Zm;case 35664:return jm;case 35665:return Jm;case 35666:return Qm;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return r0;case 36294:return l0;case 36295:return c0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(i,e){i.uniform1fv(this.addr,e)}function v0(i,e){const t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function _0(i,e){const t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function x0(i,e){const t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function y0(i,e){const t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b0(i,e){const t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M0(i,e){const t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S0(i,e){i.uniform1iv(this.addr,e)}function w0(i,e){i.uniform2iv(this.addr,e)}function E0(i,e){i.uniform3iv(this.addr,e)}function T0(i,e){i.uniform4iv(this.addr,e)}function A0(i,e){i.uniform1uiv(this.addr,e)}function C0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function I0(i,e){i.uniform4uiv(this.addr,e)}function P0(i,e,t){const n=this.cache,s=e.length,a=Ka(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=Za(Wd):o=$d;for(let r=0;r!==s;++r)t.setTexture2D(e[r]||o,a[r])}function k0(i,e,t){const n=this.cache,s=e.length,a=Ka(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Yd,a[o])}function L0(i,e,t){const n=this.cache,s=e.length,a=Ka(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Za(Vd):o=Kd;for(let r=0;r!==s;++r)t.setTextureCube(e[r]||o,a[r])}function D0(i,e,t){const n=this.cache,s=e.length,a=Ka(t,s);kt(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xd,a[o])}function N0(i){switch(i){case 5126:return g0;case 35664:return v0;case 35665:return _0;case 35666:return x0;case 35674:return y0;case 35675:return b0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return w0;case 35668:case 35672:return E0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}class U0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m0(t.type)}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N0(t.type)}}class B0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(e,t[r.id],n)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function hc(i,e){i.seq.push(e),i.map[e.id]=e}function O0(i,e,t){const n=i.name,s=n.length;for(Io.lastIndex=0;;){const a=Io.exec(n),o=Io.lastIndex;let r=a[1];const l=a[2]==="]",d=a[3];if(l&&(r=r|0),d===void 0||d==="["&&o+2===s){hc(t,d===void 0?new U0(r,i,e):new F0(r,i,e));break}else{let h=t.map[r];h===void 0&&(h=new B0(r),hc(t,h)),t=h}}}class Ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const r=e.getActiveUniform(t,o),l=e.getUniformLocation(t,r.name);O0(r,l,this)}const s=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){const r=t[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function fc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const z0=37297;let H0=0;function G0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const pc=new We;function q0(i){nt._getMatrix(pc,nt.workingColorSpace,i);const e=`mat3( ${pc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+G0(i.getShaderSource(e),r)}else return a}function $0(i,e){const t=q0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const W0={[od]:"Linear",[rd]:"Reinhard",[ld]:"Cineon",[Xr]:"ACESFilmic",[dd]:"AgX",[ud]:"Neutral",[cd]:"Custom"};function V0(i,e){const t=W0[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new z;function X0(){nt.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function K0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:r}}return t}function As(i){return i!==""}function gc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lr(i){return i.replace(j0,J0)}function J0(i,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lr(t)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(Q0,eg)}function eg(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function xc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const tg={[Sa]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function ng(i){return tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ig={[ks]:"ENVMAP_MODE_REFRACTION"};function sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ig[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ag={[ad]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ag[i.combine]||"ENVMAP_BLENDING_NONE"}function rg(i,e,t,n){const s=i.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=ng(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=sg(t),h=og(t),u=Y0(t),c=K0(a),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(As).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(As).join(`
`),m.length>0&&(m+=`
`)):(v=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),m=[xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ei?V0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,$0("linearToOutputTexel",t.outputColorSpace),X0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),o=Lr(o),o=gc(o,t),o=vc(o,t),r=Lr(r),r=gc(r,t),r=vc(r,t),o=_c(o),r=_c(r),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+o,y=g+m+r,x=fc(s,s.VERTEX_SHADER,_),M=fc(s,s.FRAGMENT_SHADER,y);s.attachShader(p,x),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(k){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(M)||"",C=P.trim(),B=R.trim(),H=D.trim();let F=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,M);else{const $=mc(s,x,"vertex"),Y=mc(s,M,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+C+`
`+$+`
`+Y)}else C!==""?He("WebGLProgram: Program Info Log:",C):(B===""||H==="")&&(Z=!1);Z&&(k.diagnostics={runnable:F,programLog:C,vertexShader:{log:B,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(x),s.deleteShader(M),b=new Ra(s,p),S=Z0(s,p)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,z0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=M,this}let lg=0;class cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new dg(e),t.set(e,n)),n}}class dg{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}}function ug(i){return i===Ri||i===ka||i===La}function hg(i,e,t,n,s,a){const o=new tl,r=new cg,l=new Set,d=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,L,k,P,R){const D=k.fog,C=P.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,F=e.get(b.envMap||B,H),Z=u[b.type];let $=n.precision;b.precision!==null&&($=n.getMaxPrecision(b.precision),$!==b.precision&&He("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));const Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=Y!==void 0?Y.length:0;let Me=0;C.morphAttributes.position!==void 0&&(Me=1),C.morphAttributes.normal!==void 0&&(Me=2),C.morphAttributes.color!==void 0&&(Me=3);let Pe,K,ne,me;if(Z){const _e=Un[Z];Pe=_e.vertexShader,K=_e.fragmentShader}else{Pe=b.vertexShader,K=b.fragmentShader;const _e=r.getVertexShaderStage(b),ut=r.getFragmentShaderStage(b);r.update(b,_e,ut),ne=_e.id,me=ut.id}const ve=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,bt=P.isBatchedMesh===!0,De=!!b.map,st=!!b.matcap,at=!!F,Qe=at&&F.isPMREMTexture===!0,Ot=!!b.aoMap,Ct=!!b.lightMap,Jt=!!b.bumpMap&&b.wireframe===!1,Mt=!!b.normalMap,kn=!!b.displacementMap,Dt=!!b.emissiveMap,dn=!!b.metalnessMap,un=!!b.roughnessMap,hn=b.anisotropy>0,O=b.clearcoat>0,fn=b.diffuseRoughness>0,xt=b.dispersion>0,yt=b.retroreflectivity>0,ge=b.iridescence>0,Rt=b.sheen>0,Ue=b.transmission>0,qe=hn&&!!b.anisotropyMap,A=O&&!!b.clearcoatMap,E=O&&!!b.clearcoatNormalMap,q=O&&!!b.clearcoatRoughnessMap,ie=fn&&!!b.diffuseRoughnessMap,te=ge&&!!b.iridescenceMap,le=ge&&!!b.iridescenceThicknessMap,fe=Rt&&!!b.sheenColorMap,j=Rt&&!!b.sheenRoughnessMap,J=!!b.specularMap,de=!!b.specularColorMap,N=!!b.specularIntensityMap,Q=Ue&&!!b.transmissionMap,X=Ue&&!!b.thicknessMap,ue=!!b.gradientMap,oe=!!b.alphaMap,ce=b.alphaTest>0,ke=!!b.alphaHash,Ye=!!b.extensions;let ae=ei;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ae=i.toneMapping);const Le=Qe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ve={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:Pe,fragmentShader:K,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:bt,batchingColor:bt&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:De,matcap:st,envMap:at,envMapMode:at&&F.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Le.length-1:null,envMapSize:Qe?Le[0].width:null,aoMap:Ot,lightMap:Ct,bumpMap:Jt,normalMap:Mt,displacementMap:kn,emissiveMap:Dt,normalMapObjectSpace:Mt&&b.normalMapType===Ku,normalMapTangentSpace:Mt&&b.normalMapType===Rr,packedNormalMap:Mt&&b.normalMapType===Rr&&ug(b.normalMap.format),metalnessMap:dn,roughnessMap:un,anisotropy:hn,anisotropyMap:qe,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:fn,diffuseRoughnessMap:ie,dispersion:xt,retroreflection:yt,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:le,sheen:Rt,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:J,specularColorMap:de,specularIntensityMap:N,transmission:Ue,transmissionMap:Q,thicknessMap:X,gradientMap:ue,opaque:b.transparent===!1&&b.blending===Rs&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:ke,combine:b.combine,mapUv:De&&c(b.map.channel),aoMapUv:Ot&&c(b.aoMap.channel),lightMapUv:Ct&&c(b.lightMap.channel),bumpMapUv:Jt&&c(b.bumpMap.channel),normalMapUv:Mt&&c(b.normalMap.channel),displacementMapUv:kn&&c(b.displacementMap.channel),emissiveMapUv:Dt&&c(b.emissiveMap.channel),metalnessMapUv:dn&&c(b.metalnessMap.channel),roughnessMapUv:un&&c(b.roughnessMap.channel),anisotropyMapUv:qe&&c(b.anisotropyMap.channel),clearcoatMapUv:A&&c(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&c(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&c(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&c(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&c(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&c(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&c(b.sheenColorMap.channel),sheenRoughnessMapUv:j&&c(b.sheenRoughnessMap.channel),specularMapUv:J&&c(b.specularMap.channel),specularColorMapUv:de&&c(b.specularColorMap.channel),specularIntensityMapUv:N&&c(b.specularIntensityMap.channel),transmissionMapUv:Q&&c(b.transmissionMap.channel),thicknessMapUv:X&&c(b.thicknessMap.channel),alphaMapUv:oe&&c(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Mt||hn),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(De||oe),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&Mt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:De&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===lt,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function v(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(m(S,b),g(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function g(b,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function _(b){const S=u[b.type];let L;if(S){const k=Un[S];L=Lh.clone(k.uniforms)}else L=b.uniforms;return L}function y(b,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new rg(i,S,b,s),d.push(L),f.set(S,L)),L}function x(b){if(--b.usedTimes===0){const S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),f.delete(b.cacheKey),b.destroy()}}function M(b){r.remove(b)}function w(){r.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:x,releaseShaderCache:M,programs:d,dispose:w}}function fg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let c=0;return u.isInstancedMesh&&(c+=2),u.isSkinnedMesh&&(c+=1),c}function r(u,c,p,v,m,g){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:c,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=_):(_.id=u.id,_.object=u,_.geometry=c,_.material=p,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),e++,_}function l(u,c,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const y=r(u,c,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function d(u,c,p,v,m,g){const _=r(u,c,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function f(u,c){t.length>1&&t.sort(u||pg),n.length>1&&n.sort(c||yc),s.length>1&&s.sort(c||yc)}function h(){for(let u=e,c=i.length;u<c;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:d,finish:h,sort:f}}function mg(){let i=new WeakMap;function e(n,s){const a=i.get(n);let o;return a===void 0?(o=new bc,i.set(n,[o])):s>=a.length?(o=new bc,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Se};break;case"SpotLight":t={position:new z,direction:new z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function vg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _g=0;function xg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yg(i){const e=new gg,t=vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new z);const s=new z,a=new _t,o=new _t;function r(d){let f=0,h=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let c=0,p=0,v=0,m=0,g=0,_=0,y=0,x=0,M=0,w=0,b=0,S=0,L=0,k=0;d.sort(xg);for(let R=0,D=d.length;R<D;R++){const C=d[R],B=C.color,H=C.intensity,F=C.distance;let Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ri?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=B.r*H,h+=B.g*H,u+=B.b*H;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],H);k++}else if(C.isSunLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,ee=t.get(C);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=Z;const Me=Y.getViewportCount();for(let Pe=0;Pe<Me;Pe++)n.sunShadowMatrix[v+Pe]=Y.getMatrix(Pe),n.sunShadowCascade[v+Pe]=Y._cascadeData[Pe];v+=Me,p++}n.sun[c]=$,c++}else if(C.isDirectionalLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,ee=t.get(C);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=C.shadow.matrix,M++}n.directional[m]=$,m++}else if(C.isSpotLight){const $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(B).multiplyScalar(H),$.distance=F,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[_]=$;const Y=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,Y.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[_]=Y.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=Z,b++}_++}else if(C.isRectAreaLight){const $=e.get(C);$.color.copy(B).multiplyScalar(H),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=$,y++}else if(C.isPointLight){const $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const Y=C.shadow,ee=t.get(C);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=$,g++}else if(C.isHemisphereLight){const $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(H),$.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[x]=$,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const P=n.hash;(P.sunLength!==c||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==M||P.numPointShadows!==w||P.numSpotShadows!==b||P.numSpotMaps!==S||P.numLightProbes!==k)&&(n.sun.length=c,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=k,P.sunLength=c,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=M,P.numPointShadows=w,P.numSpotShadows=b,P.numSpotMaps=S,P.numLightProbes=k,n.version=_g++)}function l(d,f){let h=0,u=0,c=0,p=0,v=0,m=0;const g=f.matrixWorldInverse;for(let _=0,y=d.length;_<y;_++){const x=d[_];if(x.isSunLight){const M=n.sun[h];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),h++}else if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(x.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),o.identity(),a.copy(x.matrixWorld),a.premultiply(g),o.extractRotation(a),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const M=n.point[c];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),c++}else if(x.isHemisphereLight){const M=n.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:r,setupView:l,state:n}}function Mc(i){const e=new yg(i),t=[],n=[],s=[];function a(h){f.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function r(h){n.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function d(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:d,pushLight:o,pushShadow:r}}function bg(i){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let r;return o===void 0?(r=new Mc(i),e.set(s,[r])):a>=o.length?(r=new Mc(i),o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Eg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Sc=new _t,Ss=new z,Po=new z;function Tg(i,e,t){let n=new Us;const s=new Ge,a=new Ge,o=new wt,r=new Fh,l=new Bh,d={},f=t.maxTextureSize,h={[Ci]:en,[en]:Ci,[lt]:lt},u=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),c=u.clone();c.defines.HORIZONTAL_PASS=1;const p=new tn;p.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new I(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let g=this.type;this.render=function(w,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===nd&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);const L=i.getRenderTarget(),k=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ts),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=g!==this.type;D&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=w.length;C<B;C++){const H=w[C],F=H.shadow;if(F===void 0){He("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const Z=F.getFrameExtents();s.multiply(Z),a.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/Z.x),s.x=a.x*Z.x,F.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/Z.y),s.y=a.y*Z.y,F.mapSize.y=a.y));const $=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=$,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Es){if(H.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Gn(s.x,s.y,{format:Ri,type:Wn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new ls(s.x,s.y,On),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=vi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Gt,F.map.depthTexture.magFilter=Gt}else H.isPointLight?(F.map=new al(s.x),F.map.depthTexture=new Dd(s.x,$n)):(F.map=new Gn(s.x,s.y),F.map.depthTexture=new ls(s.x,s.y,$n)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=vi,this.type===Sa?(F.map.depthTexture.compareFunction=$?bd:yd,F.map.depthTexture.minFilter=Qt,F.map.depthTexture.magFilter=Qt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Gt,F.map.depthTexture.magFilter=Gt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,S);const ee=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let Me=0;Me<Y;Me++){const Pe=F.getCamera(Me);if(H.isPointLight){const K=F.camera,ne=F.matrix,me=H.distance||K.far;me!==K.far&&(K.far=me,K.updateProjectionMatrix()),Ss.setFromMatrixPosition(H.matrixWorld),K.position.copy(Ss),Po.copy(K.position),Po.add(wg[Me]),K.up.copy(Eg[Me]),K.lookAt(Po),K.updateMatrixWorld(),ne.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Sc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Sc,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(F.map),i.clear());const K=F.getViewport(Me);o.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),R.viewport(o)}n=F.getFrustum(Me),x(b,S,Pe,H,ee,this.type)}F.isPointLightShadow!==!0&&this.type===Es&&_(F,S),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,k,P)};function _(w,b){const S=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,c.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,c.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(s.x,s.y,{format:Ri,type:Wn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,S,u,v,null),c.uniforms.shadow_pass.value=w.mapPass.texture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,S,c,v,null)}function y(w,b,S,L){let k=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)k=P;else if(k=S.isPointLight===!0?l:r,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const R=k.uuid,D=b.uuid;let C=d[R];C===void 0&&(C={},d[R]=C);let B=C[D];B===void 0&&(B=k.clone(),C[D]=B,b.addEventListener("dispose",M)),k=B}if(k.visible=b.visible,k.wireframe=b.wireframe,L===Es?k.side=b.shadowSide!==null?b.shadowSide:b.side:k.side=b.shadowSide!==null?b.shadowSide:h[b.side],k.alphaMap=b.alphaMap,k.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,k.map=b.map,k.clipShadows=b.clipShadows,k.clippingPlanes=b.clippingPlanes,k.clipIntersection=b.clipIntersection,k.displacementMap=b.displacementMap,k.displacementScale=b.displacementScale,k.displacementBias=b.displacementBias,k.wireframeLinewidth=b.wireframeLinewidth,k.linewidth=b.linewidth,S.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const R=i.properties.get(k);R.light=S}return k}function x(w,b,S,L,k,P){if(w.visible===!1)return;if(w.layers.test(k)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Es)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const C=e.update(w),B=w.material;if(Array.isArray(B)){const H=C.groups;for(let F=0,Z=H.length;F<Z;F++){const $=H[F],Y=B[$.materialIndex];if(Y&&Y.visible){const ee=y(w,Y,L,P);w.onBeforeShadow(i,w,b,S,C,ee,$),i.renderBufferDirect(S,null,C,ee,w,$),w.onAfterShadow(i,w,b,S,C,ee,$)}}}else if(B.visible){const H=y(w,B,L,P);w.onBeforeShadow(i,w,b,S,C,H,null),i.renderBufferDirect(S,null,C,H,w,null),w.onAfterShadow(i,w,b,S,C,H,null)}}const D=w.children;for(let C=0,B=D.length;C<B;C++)x(D[C],b,S,L,k,P)}function M(w){w.target.removeEventListener("dispose",M);for(const S in d){const L=d[S],k=w.target.uuid;k in L&&(L[k].dispose(),delete L[k])}}}function Ag(i,e){function t(){let N=!1;const Q=new wt;let X=null;const ue=new wt(0,0,0,0);return{setMask:function(oe){X!==oe&&!N&&(i.colorMask(oe,oe,oe,oe),X=oe)},setLocked:function(oe){N=oe},setClear:function(oe,ce,ke,Ye,ae){ae===!0&&(oe*=Ye,ce*=Ye,ke*=Ye),Q.set(oe,ce,ke,Ye),ue.equals(Q)===!1&&(i.clearColor(oe,ce,ke,Ye),ue.copy(Q))},reset:function(){N=!1,X=null,ue.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,X=null,ue=null,oe=null;return{setReversed:function(ce){if(Q!==ce){const ke=e.get("EXT_clip_control");ce?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;const Ye=oe;oe=null,this.setClear(Ye)}},getReversed:function(){return Q},setTest:function(ce){ce?re(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(ce){X!==ce&&!N&&(i.depthMask(ce),X=ce)},setFunc:function(ce){if(Q&&(ce=ah[ce]),ue!==ce){switch(ce){case Wo:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ce}},setLocked:function(ce){N=ce},setClear:function(ce){oe!==ce&&(oe=ce,Q&&(ce=1-ce),i.clearDepth(ce))},reset:function(){N=!1,X=null,ue=null,oe=null,Q=!1}}}function s(){let N=!1,Q=null,X=null,ue=null,oe=null,ce=null,ke=null,Ye=null,ae=null;return{setTest:function(Le){N||(Le?re(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!N&&(i.stencilMask(Le),Q=Le)},setFunc:function(Le,Ve,_e){(X!==Le||ue!==Ve||oe!==_e)&&(i.stencilFunc(Le,Ve,_e),X=Le,ue=Ve,oe=_e)},setOp:function(Le,Ve,_e){(ce!==Le||ke!==Ve||Ye!==_e)&&(i.stencilOp(Le,Ve,_e),ce=Le,ke=Ve,Ye=_e)},setLocked:function(Le){N=Le},setClear:function(Le){ae!==Le&&(i.clearStencil(Le),ae=Le)},reset:function(){N=!1,Q=null,X=null,ue=null,oe=null,ce=null,ke=null,Ye=null,ae=null}}}const a=new t,o=new n,r=new s;let l={};const d=new WeakMap;let f={},h={},u={},c=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,x=null,M=null,w=null,b=null,S=new Se(0,0,0),L=0,k=!1,P=null,R=null,D=null,C=null,B=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Z=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec($)[1]),F=Z>=1):$.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=Z>=2);let Y=null,ee={};const Me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),K=new wt().fromArray(Me),ne=new wt().fromArray(Pe);function me(N,Q,X,ue){const oe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(N,ce),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<X;ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(Q+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ce}const ve={};ve[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),re(i.DEPTH_TEST),o.setFunc(Ps),Jt(!1),Mt(Tl),re(i.CULL_FACE),Ot(ts);function re(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Oe(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function bt(N,Q){return u[N]!==Q?(i.bindFramebuffer(N,Q),u[N]=Q,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function De(N,Q){let X=p,ue=!1;if(N){X=c.get(Q),X===void 0&&(X=[],c.set(Q,X));const oe=N.textures;if(X.length!==oe.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ke=oe.length;ce<ke;ce++)X[ce]=i.COLOR_ATTACHMENT0+ce;X.length=oe.length,ue=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ue=!0);ue&&i.drawBuffers(X)}function st(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const at={[Qi]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};at[Iu]=i.MIN,at[Pu]=i.MAX;const Qe={[ku]:i.ZERO,[Lu]:i.ONE,[Du]:i.SRC_COLOR,[id]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[sd]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Fu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(N,Q,X,ue,oe,ce,ke,Ye,ae,Le){if(N===ts){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),N!==Au){if(N!==g||Le!==k){if((_!==Qi||M!==Qi)&&(i.blendEquation(i.FUNC_ADD),_=Qi,M=Qi),Le)switch(N){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ne:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ne:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}y=null,x=null,w=null,b=null,S.set(0,0,0),L=0,g=N,k=Le}return}oe=oe||Q,ce=ce||X,ke=ke||ue,(Q!==_||oe!==M)&&(i.blendEquationSeparate(at[Q],at[oe]),_=Q,M=oe),(X!==y||ue!==x||ce!==w||ke!==b)&&(i.blendFuncSeparate(Qe[X],Qe[ue],Qe[ce],Qe[ke]),y=X,x=ue,w=ce,b=ke),(Ye.equals(S)===!1||ae!==L)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ae),S.copy(Ye),L=ae),g=N,k=!1}function Ct(N,Q){N.side===lt?Oe(i.CULL_FACE):re(i.CULL_FACE);let X=N.side===en;Q&&(X=!X),Jt(X),N.blending===Rs&&N.transparent===!1?Ot(ts):Ot(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),a.setMask(N.colorWrite);const ue=N.stencilWrite;r.setTest(ue),ue&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function Mt(N){N!==Eu?(re(i.CULL_FACE),N!==R&&(N===Tl?i.cullFace(i.BACK):N===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),R=N}function kn(N){N!==D&&(F&&i.lineWidth(N),D=N)}function Dt(N,Q,X){N?(re(i.POLYGON_OFFSET_FILL),(C!==Q||B!==X)&&(C=Q,B=X,o.getReversed()&&(Q=-Q,X=-X),i.polygonOffset(Q,X))):Oe(i.POLYGON_OFFSET_FILL)}function dn(N){N?re(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function un(N){N===void 0&&(N=i.TEXTURE0+H-1),Y!==N&&(i.activeTexture(N),Y=N)}function hn(N,Q,X){X===void 0&&(Y===null?X=i.TEXTURE0+H-1:X=Y);let ue=ee[X];ue===void 0&&(ue={type:void 0,texture:void 0},ee[X]=ue),(ue.type!==N||ue.texture!==Q)&&(Y!==X&&(i.activeTexture(X),Y=X),i.bindTexture(N,Q||ve[N]),ue.type=N,ue.texture=Q)}function O(){const N=ee[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function yt(){try{i.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function ge(){try{i.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function qe(){try{i.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function ie(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function te(N,Q){h[N]!==Q&&(i.pixelStorei(N,Q),h[N]=Q)}function le(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function fe(N){ne.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ne.copy(N))}function j(N,Q){let X=d.get(Q);X===void 0&&(X=new WeakMap,d.set(Q,X));let ue=X.get(N);ue===void 0&&(ue=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,ue,ue),X.set(N,ue))}function J(N,Q,X){const oe=d.get(Q).get(N);l[oe]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,X),l[oe]=X)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},Y=null,ee={},u={},l={},c=new WeakMap,p=[],v=null,m=!1,g=null,_=null,y=null,x=null,M=null,w=null,b=null,S=new Se(0,0,0),L=0,k=!1,P=null,R=null,D=null,C=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:re,disable:Oe,bindFramebuffer:bt,drawBuffers:De,useProgram:st,setBlending:Ot,setMaterial:Ct,setFlipSided:Jt,setCullFace:Mt,setLineWidth:kn,setPolygonOffset:Dt,setScissorTest:dn,activeTexture:un,bindTexture:hn,unbindTexture:O,compressedTexImage2D:fn,compressedTexImage3D:xt,texImage2D:E,texImage3D:q,pixelStorei:te,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:J,texStorage2D:qe,texStorage3D:A,texSubImage2D:yt,texSubImage3D:ge,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ue,scissor:le,viewport:fe,reset:de}}function Cg(i,e,t,n,s,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ge,f=new WeakMap,h=new Set;let u;const c=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,E){return m?new OffscreenCanvas(A,E):Ua("canvas")}function _(A,E,q){let ie=1;const te=qe(A);if((te.width>q||te.height>q)&&(ie=q/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const le=Math.floor(ie*te.width),fe=Math.floor(ie*te.height);u===void 0&&(u=g(le,fe));const j=E?g(le,fe):u;return j.width=le,j.height=fe,j.getContext("2d").drawImage(A,0,0,le,fe),He("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+fe+")."),j}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function y(A){return A.generateMipmaps}function x(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,E,q,ie,te,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),q===i.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),E===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),q===i.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),q===i.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){const J=le?Na:nt.getTransfer(te);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=J===ht?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),q===i.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(A,E){let q;return A?E===null||E===$n||E===rs?q=i.DEPTH24_STENCIL8:E===On?q=i.DEPTH32F_STENCIL8:E===Ds&&(q=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$n||E===rs?q=i.DEPTH_COMPONENT24:E===On?q=i.DEPTH_COMPONENT32F:E===Ds&&(q=i.DEPTH_COMPONENT16),q}function S(A,E){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function L(A){const E=new WeakRef(A);n.get(A).__ref=E,p.add(E),v.register(A,E,E)}function k(A){const E=n.get(A).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function P(A){D(A.target)}function R(A){C(A.target)}function D(A){A.removeEventListener("dispose",P),k(A),H(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&h.delete(A)}function C(A){A.removeEventListener("dispose",R),k(A),Z(A)}function B(){for(const A of p){const E=A.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):D(E))}p.clear(),h.clear()}function H(A){const E=n.get(A);if(E.__webglInit===void 0)return;const q=A.source,ie=c.get(q);if(ie){const te=ie[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(A),Object.keys(ie).length===0&&c.delete(q)}n.remove(A)}function F(A){const E=n.get(A);i.deleteTexture(E.__webglTexture);const q=A.source,ie=c.get(q);delete ie[E.__cacheKey],o.memory.textures--}function Z(A){const E=n.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();const q=A.depthTexture;if(q&&q.renderTarget===A&&D(q),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let le=0;le<E.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(E.__webglFramebuffer[te][le]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ie=A.textures;for(let te=0,le=ie.length;te<le;te++){const fe=n.get(ie[te]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ie[te])}n.remove(A)}let $=0;function Y(){$=0}function ee(){return $}function Me(A){$=A}function Pe(){const A=$;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function K(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function ne(A,E){const q=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){const ie=A.image;if(ie===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(q,A,E);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function me(A,E){const q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Ct(q,A,E);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function ve(A,E){const q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Ct(q,A,E);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function re(A,E){const q=n.get(A);if(A.version>0&&q.__version!==A.version){Jt(q,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}const Oe={[Ls]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},bt={[Gt]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[io]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},De={[ju]:i.NEVER,[Md]:i.ALWAYS,[Ju]:i.LESS,[yd]:i.LEQUAL,[Qu]:i.EQUAL,[bd]:i.GEQUAL,[eh]:i.GREATER,[th]:i.NOTEQUAL};function st(A,E){if(E.type===On&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===io||E.magFilter===Ys||E.magFilter===fi||E.minFilter===Qt||E.minFilter===io||E.minFilter===Ys||E.minFilter===fi)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Oe[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Oe[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Oe[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,bt[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,bt[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==Ys&&E.minFilter!==fi||E.type===On&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function at(A,E){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",P),L(E));const ie=E.source;let te=c.get(ie);te===void 0&&(te={},c.set(ie,te));const le=K(E);if(le!==A.__cacheKey){te[le]===void 0&&(te[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),te[le].usedTimes++;const fe=te[A.__cacheKey];fe!==void 0&&(te[A.__cacheKey].usedTimes--,fe.usedTimes===0&&F(E)),A.__cacheKey=le,A.__webglTexture=te[le].texture}return q}function Qe(A,E,q){return Math.floor(Math.floor(A/q)/E)}function Ot(A,E,q,ie){const le=A.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,ie,E.data);else{le.sort((N,Q)=>N.start-Q.start);let fe=0;for(let N=1;N<le.length;N++){const Q=le[fe],X=le[N],ue=Q.start+Q.count,oe=Qe(X.start,E.width,4),ce=Qe(Q.start,E.width,4);X.start<=ue+1&&oe===ce&&Qe(X.start+X.count-1,E.width,4)===oe?Q.count=Math.max(Q.count,X.start+X.count-Q.start):(++fe,le[fe]=X)}le.length=fe+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,Q=le.length;N<Q;N++){const X=le[N],ue=Math.floor(X.start/4),oe=Math.ceil(X.count/4),ce=ue%E.width,ke=Math.floor(ue/E.width),Ye=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,ce,ke,Ye,ae,q,ie,E.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function Ct(A,E,q){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);const te=at(A,E),le=E.source;t.bindTexture(ie,A.__webglTexture,i.TEXTURE0+q);const fe=n.get(le);if(le.version!==fe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ae=nt.getPrimaries(nt.workingColorSpace),Le=E.colorSpace===hi?null:nt.getPrimaries(E.colorSpace),Ve=E.colorSpace===hi||ae===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let J=_(E.image,!1,s.maxTextureSize);J=Ue(E,J);const de=a.convert(E.format,E.colorSpace),N=a.convert(E.type);let Q=w(E.internalFormat,de,N,E.normalized,E.colorSpace,E.isVideoTexture);st(ie,E);let X;const ue=E.mipmaps,oe=E.isVideoTexture!==!0,ce=fe.__version===void 0||te===!0,ke=le.dataReady,Ye=S(E,J);if(E.isDepthTexture)Q=b(E.format===pi,E.type),ce&&(oe?t.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,de,N,null));else if(E.isDataTexture)if(ue.length>0){oe&&ce&&t.texStorage2D(i.TEXTURE_2D,Ye,Q,ue[0].width,ue[0].height);for(let ae=0,Le=ue.length;ae<Le;ae++)X=ue[ae],oe?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,de,N,X.data):t.texImage2D(i.TEXTURE_2D,ae,Q,X.width,X.height,0,de,N,X.data);E.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(i.TEXTURE_2D,Ye,Q,J.width,J.height),ke&&Ot(E,J,de,N)):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,de,N,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Q,ue[0].width,ue[0].height,J.depth);for(let ae=0,Le=ue.length;ae<Le;ae++)if(X=ue[ae],E.format!==zn)if(de!==null)if(oe){if(ke)if(E.layerUpdates.size>0){const Ve=nc(X.width,X.height,E.format,E.type);for(const _e of E.layerUpdates){const ut=X.data.subarray(_e*Ve/X.data.BYTES_PER_ELEMENT,(_e+1)*Ve/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,_e,X.width,X.height,1,de,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,de,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Q,X.width,X.height,J.depth,0,X.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,de,N,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Q,X.width,X.height,J.depth,0,de,N,X.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(i.TEXTURE_2D,Ye,Q,ue[0].width,ue[0].height);for(let ae=0,Le=ue.length;ae<Le;ae++)X=ue[ae],E.format!==zn?de!==null?oe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Q,X.width,X.height,0,X.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,de,N,X.data):t.texImage2D(i.TEXTURE_2D,ae,Q,X.width,X.height,0,de,N,X.data)}else if(E.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Q,J.width,J.height,J.depth),ke)if(E.layerUpdates.size>0){const ae=nc(J.width,J.height,E.format,E.type);for(const Le of E.layerUpdates){const Ve=J.data.subarray(Le*ae/J.data.BYTES_PER_ELEMENT,(Le+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,J.width,J.height,1,de,N,Ve)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,N,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,de,N,J.data);else if(E.isData3DTexture)oe?(ce&&t.texStorage3D(i.TEXTURE_3D,Ye,Q,J.width,J.height,J.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,N,J.data)):t.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,de,N,J.data);else if(E.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(i.TEXTURE_2D,Ye,Q,J.width,J.height);else{let ae=J.width,Le=J.height;for(let Ve=0;Ve<Ye;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Q,ae,Le,0,de,N,null),ae>>=1,Le>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),h.add(E),ae.onpaint=Le=>{const Ve=Le.changedElements;for(const _e of h)Ve.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{const Ve=i.RGBA,_e=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,_e,ut,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&ce){const ae=qe(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Q,ae.width,ae.height)}for(let ae=0,Le=ue.length;ae<Le;ae++)X=ue[ae],oe?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,de,N,X):t.texImage2D(i.TEXTURE_2D,ae,Q,de,N,X);E.generateMipmaps=!1}else if(oe){if(ce){const ae=qe(J);t.texStorage2D(i.TEXTURE_2D,Ye,Q,ae.width,ae.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,N,J)}else t.texImage2D(i.TEXTURE_2D,0,Q,de,N,J);y(E)&&E.mipmapsAutoUpdate===!0&&x(ie),fe.__version=le.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Jt(A,E,q){if(E.image.length!==6)return;const ie=at(A,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+q);const le=n.get(te);if(te.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);const fe=nt.getPrimaries(nt.workingColorSpace),j=E.colorSpace===hi?null:nt.getPrimaries(E.colorSpace),J=E.colorSpace===hi||fe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const de=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let _e=0;_e<6;_e++)!de&&!N?Q[_e]=_(E.image[_e],!0,s.maxCubemapSize):Q[_e]=N?E.image[_e].image:E.image[_e],Q[_e]=Ue(E,Q[_e]);const X=Q[0],ue=a.convert(E.format,E.colorSpace),oe=a.convert(E.type);let ce=w(E.internalFormat,ue,oe,E.normalized,E.colorSpace);const ke=E.isVideoTexture!==!0,Ye=le.__version===void 0||ie===!0,ae=te.dataReady;let Le=S(E,X);st(i.TEXTURE_CUBE_MAP,E);let Ve;if(E.isDepthTexture){if(ce=b(E.format===pi,E.type),Ye)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,X.width,X.height,0,ue,oe,null)}else if(de){ke&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ce,X.width,X.height);for(let _e=0;_e<6;_e++){Ve=Q[_e].mipmaps;for(let ut=0;ut<Ve.length;ut++){const Nt=Ve[ut];E.format!==zn?ue!==null?ke?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut,0,0,Nt.width,Nt.height,ue,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut,ce,Nt.width,Nt.height,0,Nt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut,0,0,Nt.width,Nt.height,ue,oe,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut,ce,Nt.width,Nt.height,0,ue,oe,Nt.data)}}}else{if(Ve=E.mipmaps,ke&&Ye){Ve.length>0&&Le++;const _e=qe(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(N){ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Q[_e].width,Q[_e].height,ue,oe,Q[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Q[_e].width,Q[_e].height,0,ue,oe,Q[_e].data);for(let ut=0;ut<Ve.length;ut++){const ai=Ve[ut].image[_e].image;ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut+1,0,0,ai.width,ai.height,ue,oe,ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut+1,ce,ai.width,ai.height,0,ue,oe,ai.data)}}else{ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,oe,Q[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,ue,oe,Q[_e]);for(let ut=0;ut<Ve.length;ut++){const Nt=Ve[ut];ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut+1,0,0,ue,oe,Nt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ut+1,ce,ue,oe,Nt.image[_e])}}}y(E)&&E.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),le.__version=te.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Mt(A,E,q,ie,te,le){const fe=a.convert(q.format,q.colorSpace),j=a.convert(q.type),J=w(q.internalFormat,fe,j,q.normalized,q.colorSpace),de=n.get(E),N=n.get(q);if(N.__renderTarget=E,!de.__hasExternalTextures){const Q=Math.max(1,E.width>>le),X=Math.max(1,E.height>>le);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,le,J,Q,X,E.depth,0,fe,j,null):t.texImage2D(te,le,J,Q,X,0,fe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ge(E)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,N.__webglTexture,0,yt(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,N.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(A,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){const ie=E.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,le=b(E.stencilBuffer,te),fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(E)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(E),le,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(E),le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,A)}else{const ie=E.textures;for(let te=0;te<ie.length;te++){const le=ie[te],fe=a.convert(le.format,le.colorSpace),j=a.convert(le.type),J=w(le.internalFormat,fe,j,le.normalized,le.colorSpace);ge(E)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(E),J,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(E),J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,E,q){const ie=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(E.depthTexture);te.__renderTarget=E;const le=ie?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),ie?re(E.depthTexture,0):ne(E.depthTexture,0);const fe=te.__webglTexture,j=yt(E),J=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,de=E.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===vi)ge(E)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,J,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,de,J,fe,0);else if(E.depthTexture.format===pi)ge(E)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,J,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,de,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(A){const E=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const ie=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){const te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ie}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ie=0;ie<6;ie++)Dt(E.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Dt(E.__webglFramebuffer[0],A,0):Dt(E.__webglFramebuffer,A,0);else if(q){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),kn(E.__webglDepthbuffer[ie],A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),kn(E.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(A,E,q){const ie=n.get(A);E!==void 0&&Mt(ie.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&dn(A)}function hn(A){const E=A.texture,q=n.get(A),ie=n.get(E);A.addEventListener("dispose",R),L(A);const te=A.textures,le=A.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),le){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let J=0;J<E.mipmaps.length;J++)q.__webglFramebuffer[j][J]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(fe)for(let j=0,J=te.length;j<J;j++){const de=n.get(te[j]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ge(A)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){const J=te[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);const de=a.convert(J.format,J.colorSpace),N=a.convert(J.type),Q=w(J.internalFormat,de,N,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),X=yt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),kn(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),st(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Mt(q.__webglFramebuffer[j][J],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else Mt(q.__webglFramebuffer[j],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,J=te.length;j<J;j++){const de=te[j],N=n.get(de);let Q=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,N.__webglTexture),st(Q,de),Mt(q.__webglFramebuffer,A,de,i.COLOR_ATTACHMENT0+j,Q,0),y(de)&&x(Q)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),st(j,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Mt(q.__webglFramebuffer[J],A,E,i.COLOR_ATTACHMENT0,j,J);else Mt(q.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,j,0);y(E)?x(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&dn(A)}function O(A){const E=A.textures;for(let q=0,ie=E.length;q<ie;q++){const te=E[q];if(y(te)&&te.mipmapsAutoUpdate===!0){const le=M(A),fe=n.get(te).__webglTexture;t.bindTexture(le,fe),x(le),t.unbindTexture()}}}const fn=[];function xt(A){if(A.samples>0){if(ge(A)===!1){const E=A.textures,q=A.width,ie=A.height;let te=i.COLOR_BUFFER_BIT;const le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(A),j=E.length>1;if(j)for(let de=0;de<E.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<E.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const N=n.get(E[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,te,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&fn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<E.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const N=n.get(E[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function yt(A){return Math.min(s.maxSamples,A.samples)}function ge(A){const E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Rt(A){const E=o.render.frame;f.get(A)!==E&&(f.set(A,E),A.update())}function Ue(A,E){const q=A.colorSpace,ie=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Da&&q!==hi&&(nt.getTransfer(q)===ht?(ie!==zn||te!==rn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),E}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(d.width=A.naturalWidth||A.width,d.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(d.width=A.displayWidth,d.height=A.displayHeight):(d.width=A.width,d.height=A.height),d}this.allocateTextureUnit=Pe,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=Me,this.setTexture2D=ne,this.setTexture2DArray=me,this.setTexture3D=ve,this.setTextureCube=re,this.rebindTextures=un,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ge,this.dispose=B}function Rg(i,e){function t(n,s=hi){let a;const o=nt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Kr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fd)return i.BYTE;if(n===pd)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Yr)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===vd)return i.ALPHA;if(n===_d)return i.RGB;if(n===zn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===xd)return i.RED;if(n===jr)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Jr)return i.RG_INTEGER;if(n===Qr)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(o===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===er||n===tr||n===nr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Qo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===er)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ir||n===sr||n===ar||n===or||n===rr||n===ka||n===lr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ir||n===sr)return o===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ar)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===or)return a.COMPRESSED_R11_EAC;if(n===rr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return a.COMPRESSED_RG11_EAC;if(n===lr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cr||n===dr||n===ur||n===hr||n===fr||n===pr||n===mr||n===gr||n===vr||n===_r||n===xr||n===yr||n===br||n===Mr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===cr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ur)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_r)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===br)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mr)return o===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===wr||n===Er)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Sr)return o===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Er)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tr||n===Ar||n===La||n===Cr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Tr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ar)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`;class kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Nd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pi({vertexShader:Ig,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Di{constructor(e,t){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,d=null,f=null,h=null,u=null,c=null,p=null;const v=typeof XRWebGLBinding<"u",m=new kg,g={},_=t.getContextAttributes();let y=null,x=null;const M=[],w=[],b=new Ge;let S=null,L=null;const k=new xn;k.viewport=new wt;const P=new xn;P.viewport=new wt;const R=[k,P],D=new qh;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=M[K];return ne===void 0&&(ne=new fo,M[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=M[K];return ne===void 0&&(ne=new fo,M[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=M[K];return ne===void 0&&(ne=new fo,M[K]=ne),ne.getHandSpace()};function H(K){const ne=w.indexOf(K.inputSource);if(ne===-1)return;const me=M[ne];me!==void 0&&(me.update(K.inputSource,K.frame,d||o),me.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<M.length;K++){const ne=w[K];ne!==null&&(w[K]=null,M[K].disconnect(ne))}C=null,B=null,m.reset();for(const K in g)delete g[K];if(e.setRenderTarget(y),c=null,u=null,h=null,s=null,x=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),L!==null){const K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(K){d=K},this.getBaseLayer=function(){return u!==null?u:c},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ve=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?pi:vi,ve=_.stencil?rs:$n);const Oe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Gn(u.textureWidth,u.textureHeight,{format:zn,type:rn,depthTexture:new ls(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),x=new Gn(c.framebufferWidth,c.framebufferHeight,{format:zn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),d=null,o=await s.requestReferenceSpace(r),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let ne=0;ne<K.removed.length;ne++){const me=K.removed[ne],ve=w.indexOf(me);ve>=0&&(w[ve]=null,M[ve].disconnect(me))}for(let ne=0;ne<K.added.length;ne++){const me=K.added[ne];let ve=w.indexOf(me);if(ve===-1){for(let Oe=0;Oe<M.length;Oe++)if(Oe>=w.length){w.push(me),ve=Oe;break}else if(w[Oe]===null){w[Oe]=me,ve=Oe;break}if(ve===-1)break}const re=M[ve];re&&re.connect(me)}}function $(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ne=K.near,me=K.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),D.near=P.near=k.near=ne,D.far=P.far=k.far=me,(C!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,B=D.far),D.layers.mask=K.layers.mask|6,k.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;const ve=K.parent,re=D.cameras;$(D,ve);for(let Oe=0;Oe<re.length;Oe++)$(re[Oe],ve);D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,D,ve)};function Y(K,ne,me){me===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ir*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&c===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return g[K]};let ee=null;function Me(K,ne){if(f=ne.getViewerPose(d||o),p=ne,f!==null){const me=f.views;c!==null&&(e.setRenderTargetFramebuffer(x,c.framebuffer),e.setRenderTarget(x));let ve=!1;me.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let De=0;De<me.length;De++){const st=me[De];let at=null;if(c!==null)at=c.getViewport(st);else{const Ot=h.getViewSubImage(u,st);at=Ot.viewport,De===0&&(e.setRenderTargetTextures(x,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(x))}let Qe=R[De];Qe===void 0&&(Qe=new xn,Qe.layers.enable(De),Qe.viewport=new wt,R[De]=Qe),Qe.matrix.fromArray(st.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(st.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(at.x,at.y,at.width,at.height),De===0&&(D.matrix.copy(Qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(Qe)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const De=h.getDepthInformation(me[0]);De&&De.isValid&&De.texture&&m.init(De,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<me.length;De++){const st=me[De].camera;if(st){let at=g[st];at||(at=new Nd,g[st]=at);const Qe=h.getCameraImage(st);at.sourceTexture=Qe}}}}for(let me=0;me<M.length;me++){const ve=w[me],re=M[me];ve!==null&&re!==void 0&&re.update(ve,ne,d||o)}ee&&ee(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),p=null}const Pe=new zd;Pe.setAnimationLoop(Me),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}}const Dg=new _t,Zd=new We;Zd.set(-1,0,0,0,1,0,0,0,1);function Ng(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ud(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),h(m,g)):g.isMeshPhongMaterial?(a(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),u(m,g),g.isMeshPhysicalMaterial&&c(m,g,x)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&r(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?d(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function r(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function c(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,e,t,n){let s={},a={};function o(_,y){const x=y.program;n.uniformBlockBinding(_,x,s[_.id])}function r(_,y){let x=s[_.id];x===void 0&&(p(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",m));const M=y.program;n.updateUBOMapping(_,M);const w=e.render.frame;a[_.id]!==w&&(d(_),a[_.id]=w)}function l(_){const y=i.createBuffer(),x=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function d(_){const y=s[_.id],x=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,b=x.length;w<b;w++){const S=x[w];if(Array.isArray(S))for(let L=0,k=S.length;L<k;L++)f(S[L],w,L,M);else f(S,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,x,M){if(u(_,y,x,M)===!0){const w=_.__offset,b=_.value;if(Array.isArray(b)){let S=0;for(let L=0;L<b.length;L++){const k=b[L],P=v(k,!0);h(k,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function h(_,y,x){typeof _=="number"||typeof _=="boolean"?y[x]=_:_.isMatrix3?(y[x]=_.elements[0],y[x+1]=_.elements[1],y[x+2]=_.elements[2],y[x+3]=0,y[x+4]=_.elements[3],y[x+5]=_.elements[4],y[x+6]=_.elements[5],y[x+7]=0,y[x+8]=_.elements[6],y[x+9]=_.elements[7],y[x+10]=_.elements[8],y[x+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-x),x):_.toArray(y,x)}function u(_,y,x,M){const w=_.value,b=y+"_"+x;if(Array.isArray(w)){M[b]===void 0&&(M[b]=[]);const S=M[b];let L=!1;for(let k=0;k<w.length;k++)c(w[k],S,k)===!0&&(L=!0);return L}return c(w,M,b)}function c(_,y,x){if(y[x]===void 0)return typeof _=="number"||typeof _=="boolean"?y[x]=_:ArrayBuffer.isView(_)?y[x]=_.slice():y[x]=_.clone(),!0;{const M=y[x];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return y[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){const y=_.uniforms;let x=0;const M=16;for(let b=0,S=y.length;b<S;b++){const L=Array.isArray(y[b])?y[b]:[y[b]];for(let k=0,P=L.length;k<P;k++){const R=L[k],D=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(y[b])||Array.isArray(R.value);let B=x;for(let F=0,Z=D.length;F<Z;F++){const $=D[F],Y=v($,C),ee=x%M,Me=ee%Y.boundary,Pe=ee+Me;x+=Me,Pe!==0&&M-Pe<Y.storage&&(x+=M-Pe),F===0&&(B=x),x+=Y.storage}const H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((x-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}const w=x%M;return w>0&&(x+=M-w),_.__size=x,_.__cache={},this}function v(_,y){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(_){const y=_.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:o,update:r,dispose:g}}const Fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function Bg(){return Dn===null&&(Dn=new Ih(Fg,16,16,Ri,Wn),Dn.name="DFG_LUT",Dn.minFilter=Qt,Dn.magFilter=Qt,Dn.wrapS=Qn,Dn.wrapT=Qn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class Og{constructor(e={}){const{canvas:t=ih(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:c=rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=c,m=new Set([Qr,Jr,jr]),g=new Set([rn,$n,Ds,rs,Kr,Zr]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const b=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let P=!1,R=null,D=null,C=null,B=null;this._outputColorSpace=Pt;let H=0,F=0,Z=null,$=-1,Y=null;const ee=new wt,Me=new wt;let Pe=null;const K=new Se(0);let ne=0,me=t.width,ve=t.height,re=1,Oe=null,bt=null;const De=new wt(0,0,me,ve),st=new wt(0,0,me,ve);let at=!1;const Qe=new Us,Ot=new il;let Ct=!1,Jt=!1;const Mt=new _t,kn=new z,Dt=new wt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let un=!1;function hn(){return Z===null?re:1}let O=n;function fn(T,U){return t.getContext(T,U)}let xt,yt,ge,Rt,Ue,qe,A,E,q,ie,te,le,fe,j,J,de,N,Q,X,ue,oe,ce,ke;try{const T={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vr}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){const U="webgl2";if(O=fn(U,T),O===null)throw fn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),rt("WebGLRenderer: "+T.message),T}function Ye(){xt=new Gm(O),xt.init(),oe=new Rg(O,xt),yt=new Pm(O,xt,e,oe),ge=new Ag(O,xt),yt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),D=O.createFramebuffer(),C=O.createFramebuffer(),B=O.createFramebuffer(),Rt=new Wm(O),Ue=new fg,qe=new Cg(O,xt,ge,Ue,yt,oe,Rt),A=new Hm(k),E=new Vh(O),ce=new Rm(O,E),q=new qm(O,E,Rt,ce),ie=new Xm(O,q,E,ce,Rt),Q=new Vm(O,yt,qe),J=new km(Ue),te=new hg(k,A,xt,yt,ce,J),le=new Ng(k,Ue),fe=new mg,j=new bg(xt),N=new Cm(k,A,ge,ie,p,l),de=new Tg(k,ie,yt),ke=new Ug(O,Rt,yt,ge),X=new Im(O,xt,Rt),ue=new $m(O,xt,Rt),Rt.programs=te.programs,k.capabilities=yt,k.extensions=xt,k.properties=Ue,k.renderLists=fe,k.shadowMap=de,k.state=ge,k.info=Rt}v!==rn&&(L=new Km(v,t.width,t.height,r,s,a));const ae=new Lg(k,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(T){T!==void 0&&(re=T,this.setSize(me,ve,!1))},this.getSize=function(T){return T.set(me,ve)},this.setSize=function(T,U,V=!0){if(ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}me=T,ve=U,t.width=Math.floor(T*re),t.height=Math.floor(U*re),V===!0&&(t.style.width=T+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(me*re,ve*re).floor()},this.setDrawingBufferSize=function(T,U,V){me=T,ve=U,re=V,t.width=Math.floor(T*V),t.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===rn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,U,V,G){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,U,V,G),ge.viewport(ee.copy(De).multiplyScalar(hn()).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,U,V,G){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,U,V,G),ge.scissor(Me.copy(st).multiplyScalar(hn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){ge.setScissorTest(at=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,V=!0){let G=0;if(T){let W=!1;if(Z!==null){const pe=Z.texture.format;W=m.has(pe)}if(W){const pe=Z.texture.type,Te=g.has(pe),he=N.getClearColor(),ye=N.getClearAlpha(),Ie=he.r,$e=he.g,et=he.b;Te?(_[0]=Ie,_[1]=$e,_[2]=et,_[3]=ye,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Ie,y[1]=$e,y[2]=et,y[3]=ye,O.clearBufferiv(O.COLOR,0,y))}else G|=O.COLOR_BUFFER_BIT}U&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),N.dispose(),fe.dispose(),j.dispose(),qe.dispose(),Ue.dispose(),A.dispose(),ie.dispose(),q.dispose(),ce.dispose(),ke.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",gl),ae.removeEventListener("sessionend",vl),yi.stop()};function Le(T){T.preventDefault(),Fa("WebGLRenderer: Context Lost."),P=!0}function Ve(){Fa("WebGLRenderer: Context Restored."),P=!1;const T=Rt.autoReset,U=de.enabled,V=de.autoUpdate,G=de.needsUpdate,W=de.type;Ye(),Rt.autoReset=T,de.enabled=U,de.autoUpdate=V,de.needsUpdate=G,de.type=W}function _e(T){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){const U=T.target;U.removeEventListener("dispose",ut),Nt(U)}function Nt(T){ai(T),Ue.remove(T)}function ai(T){const U=Ue.get(T).programs;U!==void 0&&(U.forEach(function(V){te.releaseProgram(V)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,G,W,pe){U===null&&(U=dn);const Te=W.isMesh&&W.matrixWorld.determinantAffine()<0,he=Mu(T,U,V,G,W);ge.setMaterial(G,Te);let ye=V.index,Ie=1;if(G.wireframe===!0){if(ye=q.getWireframeAttribute(V),ye===void 0)return;Ie=2}const $e=V.drawRange,et=V.attributes.position;let Ae=$e.start*Ie,tt=($e.start+$e.count)*Ie;pe!==null&&(Ae=Math.max(Ae,pe.start*Ie),tt=Math.min(tt,(pe.start+pe.count)*Ie)),ye!==null?(Ae=Math.max(Ae,0),tt=Math.min(tt,ye.count)):et!=null&&(Ae=Math.max(Ae,0),tt=Math.min(tt,et.count));const Et=tt-Ae;if(Et<0||Et===1/0)return;ce.setup(W,G,he,V,ye);let mt,ft=X;if(ye!==null&&(mt=E.get(ye),ft=ue,ft.setIndex(mt)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*hn()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(W.isLine){let qt=G.linewidth;qt===void 0&&(qt=1),ge.setLineWidth(qt*hn()),W.isLineSegments?ft.setMode(O.LINES):W.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else W.isPoints?ft.setMode(O.POINTS):W.isSprite&&ft.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const qt=W._multiDrawStarts,Ce=W._multiDrawCounts,Yt=W._multiDrawCount,ct=ye?E.get(ye).bytesPerElement:1,bi=Ue.get(G).currentProgram.getUniforms();for(let $t=0;$t<Yt;$t++)bi.setValue(O,"_gl_DrawID",$t),ft.render(qt[$t]/ct,Ce[$t])}else if(W.isInstancedMesh)ft.renderInstances(Ae,Et,W.count);else if(V.isInstancedBufferGeometry){const qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,qt);ft.renderInstances(Ae,Et,Ce)}else ft.render(Ae,Et)};function ml(T,U,V,G){R!==null&&T.isNodeMaterial&&R.setObject(G,T),Ct===!0&&J.setState(T,V,!1),T.transparent===!0&&T.side===lt&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,ms(T,U,G),T.side=Ci,T.needsUpdate=!0,ms(T,U,G),T.side=lt):ms(T,U,G)}this.compile=function(T,U,V=null){V===null&&(V=T),R!==null&&R.renderStart(T,U,V),w=j.get(V),w.init(U),S.push(w),V.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==V&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),Jt=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,Jt),Ct===!0&&J.setGlobalState(this.clippingPlanes,U),R!==null&&de.render(w.state.shadowsArray,V,U);const G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pe=W.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){const he=pe[Te];ml(he,V,U,W),G.add(he)}else ml(pe,V,U,W),G.add(pe)}),w=S.pop(),R!==null&&R.renderEnd(),G},this.compileAsync=function(T,U,V=null){const G=this.compile(T,U,V);return new Promise(W=>{function pe(){if(G.forEach(function(Te){const ye=Ue.get(Te).currentProgram;(ye===void 0||ye.isReady())&&G.delete(Te)}),G.size===0){W(T);return}setTimeout(pe,10)}xt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ja=null;function yu(T){Ja&&Ja(T)}function gl(){yi.stop()}function vl(){yi.start()}const yi=new zd;yi.setAnimationLoop(yu),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(T){Ja=T,ae.setAnimationLoop(T),T===null?yi.stop():yi.start()},ae.addEventListener("sessionstart",gl),ae.addEventListener("sessionend",vl),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(T,U);const V=ae.enabled===!0&&ae.isPresenting===!0,G=L!==null&&(Z===null||V)&&L.begin(k,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(k,T,U,Z),w=j.get(T,S.length),w.init(U),w.state.textureUnits=qe.getTextureUnits(),S.push(w),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ot.setFromArrayCamera(U):Qe.setFromProjectionMatrix(Mt,In,U.reversedDepth),Jt=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,Jt),M=fe.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Te=k.xr.getDepthSensingMesh();Te!==null&&Qa(Te,U,-1/0,k.sortObjects)}Qa(T,U,0,k.sortObjects),M.finish(),R!==null&&R.updateLights(w.state.lightsArray),k.sortObjects===!0&&M.sort(Oe,bt),un=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,un&&N.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&J.beginShadows();const W=w.state.shadowsArray;if(de.render(W,T,U),Ct===!0&&J.endShadows(),(G&&L.hasRenderPass())===!1){const Te=M.opaque,he=M.transmissive;if(w.setupLights(),U.isArrayCamera){const ye=U.cameras;if(he.length>0)for(let Ie=0,$e=ye.length;Ie<$e;Ie++){const et=ye[Ie];xl(Te,he,T,et)}un&&N.render(T);for(let Ie=0,$e=ye.length;Ie<$e;Ie++){const et=ye[Ie];_l(M,T,et,et.viewport)}}else he.length>0&&xl(Te,he,T,U),un&&N.render(T),_l(M,T,U)}Z!==null&&F===0&&(qe.updateMultisampleRenderTarget(Z),qe.updateRenderTargetMipmap(Z)),G&&L.end(k),T.isScene===!0&&T.onAfterRender(k,T,U),ce.resetDefaultState(),$=-1,Y=null,S.pop(),S.length>0?(w=S[S.length-1],qe.setTextureUnits(w.state.textureUnits),Ct===!0&&J.setGlobalState(k.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,R!==null&&R.renderEnd()};function Qa(T,U,V,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const Te=U.isArrayCamera?Ot:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){G&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);const he=ie.update(T),ye=T.material;ye.visible&&M.push(T,he,ye,V,Dt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Te=U.isArrayCamera?Ot:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){const he=ie.update(T),ye=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Dt.copy(he.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){const Ie=he.groups;for(let $e=0,et=Ie.length;$e<et;$e++){const Ae=Ie[$e],tt=ye[Ae.materialIndex];tt&&tt.visible&&M.push(T,he,tt,V,Dt.z,Ae,U)}}else ye.visible&&M.push(T,he,ye,V,Dt.z,null,U)}}}const pe=T.children;for(let Te=0,he=pe.length;Te<he;Te++)Qa(pe[Te],U,V,G)}function _l(T,U,V,G){const{opaque:W,transmissive:pe,transparent:Te}=T;w.setupLightsView(V),Ct===!0&&J.setGlobalState(k.clippingPlanes,V),G&&ge.viewport(ee.copy(G)),W.length>0&&Vs(W,U,V),pe.length>0&&Vs(pe,U,V),Te.length>0&&Vs(Te,U,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function xl(T,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const Ae=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Gn(1,1,{generateMipmaps:!0,type:Ae?Wn:rn,minFilter:fi,samples:Math.max(4,yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const pe=w.state.transmissionRenderTarget[G.id],Te=G.viewport||ee;pe.setSize(Te.z*k.transmissionResolutionScale,Te.w*k.transmissionResolutionScale);const he=k.getRenderTarget(),ye=k.getActiveCubeFace(),Ie=k.getActiveMipmapLevel();k.setRenderTarget(pe),k.getClearColor(K),ne=k.getClearAlpha(),ne<1&&k.setClearColor(16777215,.5),k.clear(),un&&N.render(V);const $e=k.toneMapping;k.toneMapping=ei;const et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Ct===!0&&J.setGlobalState(k.clippingPlanes,G),Vs(T,V,G),qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let tt=0,Et=U.length;tt<Et;tt++){const mt=U[tt],{object:ft,geometry:qt,material:Ce,group:Yt}=mt;if(Ce.side===lt&&ft.layers.test(G.layers)){const ct=Ce.side;Ce.side=en,Ce.needsUpdate=!0,yl(ft,V,G,qt,Ce,Yt),Ce.side=ct,Ce.needsUpdate=!0,Ae=!0}}Ae===!0&&(qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe))}k.setRenderTarget(he,ye,Ie),k.setClearColor(K,ne),et!==void 0&&(G.viewport=et),k.toneMapping=$e}function Vs(T,U,V){const G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,pe=T.length;W<pe;W++){const Te=T[W],{object:he,geometry:ye,group:Ie}=Te;let $e=Te.material;$e.allowOverride===!0&&G!==null&&($e=G),he.layers.test(V.layers)&&yl(he,U,V,ye,$e,Ie)}}function yl(T,U,V,G,W,pe){R!==null&&W.isNodeMaterial&&R.setObject(T,W),T.onBeforeRender(k,U,V,G,W,pe),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(k,U,V,G,T,pe),W.transparent===!0&&W.side===lt&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,k.renderBufferDirect(V,U,G,W,T,pe),W.side=Ci,W.needsUpdate=!0,k.renderBufferDirect(V,U,G,W,T,pe),W.side=lt):k.renderBufferDirect(V,U,G,W,T,pe),T.onAfterRender(k,U,V,G,W,pe)}function bl(T){let U=0;for(const V of T)V.texture!==null&&U++;return U}function ms(T,U,V){U.isScene!==!0&&(U=dn);const G=Ue.get(T),W=w.state.lights,pe=w.state.shadowsArray,Te=W.state.version,he=te.getParameters(T,W.state,pe,U,V,w.state.lightProbeGridArray),ye=te.getProgramCacheKey(he);let Ie=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=A.get(T.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",ut),Ie=new Map,G.programs=Ie,G.programVariants=new Map);let et=Ie.get(ye);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Te)return Sl(T,he),et}else he.uniforms=te.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,V,he),T.onBeforeCompile(he,k),et=te.acquireProgram(he,ye),Ie.set(ye,et),G.uniforms=he.uniforms;const Ae=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=J.uniform),Sl(T,he),G.needsLights=wu(T),G.lightsStateVersion=Te,G.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.lightProbe.value=W.state.probe,Ae.sunLights.value=W.state.sun,Ae.sunLightShadows.value=W.state.sunShadow,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.sunShadowMatrix.value=W.state.sunShadowMatrix,Ae.sunShadowCascade.value=W.state.sunShadowCascade,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=bl(w.state.lightProbeGridArray),G.currentProgram=et,G.uniformsList=null,et}function bu(T,U,V,G,W){const pe=Ue.get(T),Te=pe.currentProgram.id+","+G+","+W;let he=pe.programVariants.get(Te);return he===void 0?(he=ms(T,U,V),pe.programVariants.set(Te,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=G,pe.toneMapping=W),he}function Ml(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Ra.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Sl(T,U){const V=Ue.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Mu(T,U,V,G,W){U.isScene!==!0&&(U=dn),qe.resetTextureUnits();const pe=U.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,he=Z===null?k.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:nt.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=A.get(G.envMap||Te,ye),$e=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,et=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,Et=!!V.morphAttributes.color;let mt=ei;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=k.toneMapping);const ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qt=ft!==void 0?ft.length:0,Ce=Ue.get(G),Yt=w.state.lights;if(Ct===!0&&(Jt===!0||T!==Y)){const St=T===Y&&G.id===$;J.setState(G,T,St)}let ct=!1,bi=!1;G.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Yt.state.version||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==Ie||G.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==$e||Ce.vertexTangents!==et||Ce.morphTargets!==Ae||Ce.morphNormals!==tt||Ce.morphColors!==Et||Ce.morphTargetsCount!==qt||Ce.numLightProbeGrids!==bl(w.state.lightProbeGridArray)?ct=!0:(Ce.outputColorSpace!==he||Ce.toneMapping!==mt)&&(bi=!0):(ct=!0,Ce.__version=G.version);let $t=Ce.currentProgram;(ct===!0||bi===!0)&&($t=bi===!0?bu(G,U,W,he,mt):ms(G,U,W),R&&G.isNodeMaterial&&R.onUpdateProgram(G,$t,Ce));let Xs=!1,oi=!1,Mi=!1;const ot=$t.getUniforms(),zt=Ce.uniforms;if(ge.useProgram($t.program)&&(Xs=!0,oi=!0,Mi=!0),G.id!==$&&($=G.id,oi=!0),Xs||Y!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ot.setValue(O,"projectionMatrix",T.projectionMatrix),ot.setValue(O,"viewMatrix",T.matrixWorldInverse);const Ut=ot.map.cameraPosition;Ut!==void 0&&Ut.setValue(O,kn.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&ot.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,oi=!0,Mi=!0)}if(Ce.needsLights&&(Yt.state.sunShadowMap.length>0&&ot.setValue(O,"sunShadowMap",Yt.state.sunShadowMap,qe),Yt.state.directionalShadowMap.length>0&&ot.setValue(O,"directionalShadowMap",Yt.state.directionalShadowMap,qe),Yt.state.spotShadowMap.length>0&&ot.setValue(O,"spotShadowMap",Yt.state.spotShadowMap,qe),Yt.state.pointShadowMap.length>0&&ot.setValue(O,"pointShadowMap",Yt.state.pointShadowMap,qe)),W.isSkinnedMesh){ot.setOptional(O,W,"bindMatrix"),ot.setOptional(O,W,"bindMatrixInverse");const St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(O,"boneTexture",St.boneTexture,qe))}W.isBatchedMesh&&(ot.setOptional(O,W,"batchingTexture"),ot.setValue(O,"batchingTexture",W._matricesTexture,qe),ot.setOptional(O,W,"batchingIdTexture"),ot.setValue(O,"batchingIdTexture",W._indirectTexture,qe),ot.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ot.setValue(O,"batchingColorTexture",W._colorsTexture,qe));const Mn=V.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Q.update(W,V,$t),(oi||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,ot.setValue(O,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(zt.envMapIntensity.value=U.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Bg()),oi){if(ot.setValue(O,"toneMappingExposure",k.toneMappingExposure),Ce.needsLights&&Su(zt,Mi),pe&&G.fog===!0&&le.refreshFogUniforms(zt,pe),le.refreshMaterialUniforms(zt,G,re,ve,w.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const St=x;let Ut=0;for(const Vn of w.state.lightProbeGridArray)Vn.texture!==null&&(St.textures[Ut]=Vn.texture,St.min[Ut]=Vn.boundingBox.min,St.max[Ut]=Vn.boundingBox.max,St.resolution[Ut]=Vn.resolution,Ut++);for(const Vn in St)St[Vn].length=Ut;zt.probesSH.value=St.textures,zt.probesMin.value=St.min,zt.probesMax.value=St.max,zt.probesResolution.value=St.resolution}Ra.upload(O,Ml(Ce),zt,qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ra.upload(O,Ml(Ce),zt,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(O,"center",W.center),ot.setValue(O,"modelViewMatrix",W.modelViewMatrix),ot.setValue(O,"normalMatrix",W.normalMatrix),ot.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const St=G.uniformsGroups;for(let Ut=0,Vn=St.length;Ut<Vn;Ut++){const El=St[Ut];ke.update(El,$t),ke.bind(El,$t)}}return $t}function Su(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function wu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,U,V){const G=Ue.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=U,Ue.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const V=Ue.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){Z=T,H=U,F=V;let G=null,W=!1,pe=!1;if(T){const he=Ue.get(T);if(he.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),ee.copy(T.viewport),Me.copy(T.scissor),Pe=T.scissorTest,ge.viewport(ee),ge.scissor(Me),ge.setScissorTest(Pe),$=-1;return}else if(he.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(he.__hasExternalTextures)qe.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const $e=T.depthTexture;if(he.__boundDepthTexture!==$e){if($e!==null&&Ue.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);const Ie=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?G=Ie[U][V]:G=Ie[U],W=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?G=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[V]:G=Ie,ee.copy(T.viewport),Me.copy(T.scissor),Pe=T.scissorTest}else ee.copy(De).multiplyScalar(re).floor(),Me.copy(st).multiplyScalar(re).floor(),Pe=at;if(V!==0&&(G=D),ge.bindFramebuffer(O.FRAMEBUFFER,G)&&ge.drawBuffers(T,G),ge.viewport(ee),ge.scissor(Me),ge.setScissorTest(Pe),W){const he=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,V)}else if(pe){const he=U;for(let ye=0;ye<T.textures.length;ye++){const Ie=Ue.get(T.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,Ie.__webglTexture,V,he)}}else if(T!==null&&V!==0){const he=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,V)}$=-1};function wl(T){const U=Ue.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=yt.textureFormatReadable(T.format),U.__typeReadable=yt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,V,G,W,pe,Te,he=0){if(!(T&&T.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye){ge.bindFramebuffer(O.FRAMEBUFFER,ye);try{const Ie=T.textures[he],$e=Ie.format,et=Ie.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);const Ae=wl(Ie);if(Ae.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&V>=0&&V<=T.height-W&&O.readPixels(U,V,G,W,oe.convert($e),oe.convert(et),pe)}finally{const Ie=Z!==null?Ue.get(Z).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,G,W,pe,Te,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=T.width-G&&V>=0&&V<=T.height-W){ge.bindFramebuffer(O.FRAMEBUFFER,ye);const Ie=T.textures[he],$e=Ie.format,et=Ie.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);const Ae=wl(Ie);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(U,V,G,W,oe.convert($e),oe.convert(et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Et=Z!==null?Ue.get(Z).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Et);const mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sh(O,mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tt),O.deleteSync(mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,V=0){const G=Math.pow(2,-V),W=Math.floor(T.image.width*G),pe=Math.floor(T.image.height*G),Te=U!==null?U.x:0,he=U!==null?U.y:0;qe.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Te,he,W,pe),ge.unbindTexture()},this.copyTextureToTexture=function(T,U,V=null,G=null,W=0,pe=0){let Te,he,ye,Ie,$e,et,Ae,tt,Et;const mt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(V!==null)Te=V.max.x-V.min.x,he=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Ie=V.min.x,$e=V.min.y,et=V.isBox3?V.min.z:0;else{const ot=Math.pow(2,-W);Te=Math.floor(mt.width*ot),he=Math.floor(mt.height*ot),T.isDataArrayTexture?ye=mt.depth:T.isData3DTexture?ye=Math.floor(mt.depth*ot):ye=1,Ie=0,$e=0,et=0}G!==null?(Ae=G.x,tt=G.y,Et=G.z):(Ae=0,tt=0,Et=0);const ft=oe.convert(U.format),qt=oe.convert(U.type);let Ce;U.isData3DTexture?(qe.setTexture3D(U,0),Ce=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qe.setTexture2DArray(U,0),Ce=O.TEXTURE_2D_ARRAY):(qe.setTexture2D(U,0),Ce=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Yt=ge.getParameter(O.UNPACK_ROW_LENGTH),ct=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),bi=ge.getParameter(O.UNPACK_SKIP_PIXELS),$t=ge.getParameter(O.UNPACK_SKIP_ROWS),Xs=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,mt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),ge.pixelStorei(O.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,et);const oi=T.isDataArrayTexture||T.isData3DTexture,Mi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const ot=Ue.get(T),zt=Ue.get(U),Mn=Ue.get(ot.__renderTarget),St=Ue.get(zt.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ut=0;Ut<ye;Ut++)oi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,W,et+Ut),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,pe,Et+Ut)),O.blitFramebuffer(Ie,$e,Ie+Te,$e+he,Ae,tt,Ae+Te,tt+he,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ue.has(T)){const ot=Ue.get(T),zt=Ue.get(U);ge.bindFramebuffer(O.READ_FRAMEBUFFER,C),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Mn=0;Mn<ye;Mn++)oi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ot.__webglTexture,W,et+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ot.__webglTexture,W),Mi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.__webglTexture,pe,Et+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zt.__webglTexture,pe),W!==0?O.blitFramebuffer(Ie,$e,Ie+Te,$e+he,Ae,tt,Ae+Te,tt+he,O.COLOR_BUFFER_BIT,O.NEAREST):Mi?O.copyTexSubImage3D(Ce,pe,Ae,tt,Et+Mn,Ie,$e,Te,he):O.copyTexSubImage2D(Ce,pe,Ae,tt,Ie,$e,Te,he);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Mi?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ce,pe,Ae,tt,Et,Te,he,ye,ft,qt,mt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,pe,Ae,tt,Et,Te,he,ye,ft,mt.data):O.texSubImage3D(Ce,pe,Ae,tt,Et,Te,he,ye,ft,qt,mt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ae,tt,Te,he,ft,qt,mt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ae,tt,mt.width,mt.height,ft,mt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ae,tt,Te,he,ft,qt,mt);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Yt),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,bi),ge.pixelStorei(O.UNPACK_SKIP_ROWS,$t),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,Xs),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),ge.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){H=0,F=0,Z=null,ge.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const gt={dk:{id:"dk",names:["劍士","騎士","神騎士"],hasSecondJob:!0,pointsPerLevel:5,hasCommand:!1,baseStats:{str:28,agi:20,vit:25,ene:10,cmd:0},baseHp:110,baseMp:20,hpPerLevel:2.5,mpPerLevel:.8,hpPerVit:3.5,mpPerEne:1,defaultSkills:["twisting_slash","death_stab","swell_life"],starterLearnedSkills:["twisting_slash"],starterSkillBookId:"book_swell_life",job2SkillBookId:"book_knight_combo",starterWeaponId:"wpn_dk_1",starterSetId:"dk_set_1",primaryColor:"#b91c1c",secondaryColor:"#d4af37",accentColor:"#fca5a5",wingStyle:"satan",description:"近戰鋼鐵壁壘，擅長迴旋斬與生命之光，高血量高物理爆發。"},dw:{id:"dw",names:["魔法師","魔導師","神導師"],hasSecondJob:!0,pointsPerLevel:5,hasCommand:!1,baseStats:{str:18,agi:18,vit:15,ene:30,cmd:0},baseHp:70,baseMp:60,hpPerLevel:1.5,mpPerLevel:2.4,hpPerVit:2.2,mpPerEne:2.5,defaultSkills:["evil_spirits","ice_storm","hellfire","soul_barrier"],starterLearnedSkills:["evil_spirits"],starterSkillBookId:"book_soul_barrier",job2SkillBookId:"book_nova_blast",starterWeaponId:"wpn_dw_1",starterSetId:"dw_set_1",primaryColor:"#1d4ed8",secondaryColor:"#60a5fa",accentColor:"#bae6fd",wingStyle:"angel",description:"掌控毀滅元素的法術大師，黑龍波全屏刷怪、冰風暴控場。"},fe:{id:"fe",names:["弓箭手","聖射手","神射手"],hasSecondJob:!0,pointsPerLevel:5,hasCommand:!1,baseStats:{str:22,agi:25,vit:20,ene:15,cmd:0},baseHp:85,baseMp:35,hpPerLevel:1.8,mpPerLevel:1.5,hpPerVit:2.5,mpPerEne:1.8,defaultSkills:["triple_shot","penetration","elf_heal","elf_atk_buff","elf_def_buff"],starterLearnedSkills:["triple_shot","elf_heal"],starterSkillBookId:"book_elf_atk_buff",job2SkillBookId:"book_ice_arrow",starterWeaponId:"wpn_fe_1",starterSetId:"fe_set_1",primaryColor:"#047857",secondaryColor:"#34d399",accentColor:"#fef08a",wingStyle:"fairy",description:"靈動的遠程射手與光之輔助，敏弓多重箭連發、智弓攻防治療三光加持。"},mg:{id:"mg",names:["魔劍士","魔劍士","劍聖"],hasSecondJob:!1,pointsPerLevel:7,hasCommand:!1,baseStats:{str:26,agi:26,vit:26,ene:26,cmd:0},baseHp:115,baseMp:55,hpPerLevel:2.2,mpPerLevel:1.8,hpPerVit:2.8,mpPerEne:2,defaultSkills:["power_slash","evil_spirits","twisting_slash","flame_strike"],starterLearnedSkills:["power_slash"],starterSkillBookId:"book_twisting_slash",starterWeaponId:"wpn_mg_1",starterSetId:"mg_set_1",primaryColor:"#6d28d9",secondaryColor:"#c084fc",accentColor:"#f59e0b",wingStyle:"darkness",description:"魔武雙修的傳奇職業，每級 7 點屬性，可走力魔玄月斬或智魔黑龍波，無二轉直衝三轉。"},dl:{id:"dl",names:["聖導師","聖導師","祭司領主"],hasSecondJob:!1,pointsPerLevel:7,hasCommand:!0,baseStats:{str:26,agi:20,vit:20,ene:15,cmd:25},baseHp:100,baseMp:45,hpPerLevel:2,mpPerLevel:1.7,hpPerVit:2.6,mpPerEne:1.8,defaultSkills:["fire_burst","earthshake","dl_crit_cmd"],starterLearnedSkills:["fire_burst"],starterSkillBookId:"book_dl_crit_cmd",starterWeaponId:"wpn_dl_1",starterSetId:"dl_set_1",primaryColor:"#a16207",secondaryColor:"#fbbf24",accentColor:"#fde68a",wingStyle:"cape",description:"統率戰場的王者職業，獨有統率屬性與致命聖印指揮技，每級 7 點屬性，無二轉直三轉。"}},zg=[gt.dk,gt.dw,gt.fe,gt.mg,gt.dl];function Ai(i,e){const t=gt[i];return t.names[e]??t.names[0]}const Rn=400;function jd(i){const e=Math.max(1,Math.min(Rn,Math.floor(i)));if(e>=Rn)return 0;const t=260+e*35+e*e*50+Math.pow(e,3)*1.15,n=e>150?Math.pow(e-150,2.25)*3.5:0;return Math.floor(t+n)}function Hg(i,e){const t=i-e;return t<=-35?.65:t<=-5?1.1:t<=10?1:t<=15?.75:t<=22?.45:t<=35?.2:.1}function Gg(i,e,t){if(e>=Rn)return 0;const n=Hg(e,t);return Math.max(1,Math.round(i*n))}function qg(i){return gt[i].pointsPerLevel}function ki(i,e){if(i.level>=Rn||e<=0)return{levelsGained:0,pointsGained:0,newLevel:i.level,reachedMaxNormal:i.level>=Rn};i.exp+=Math.floor(e);let t=0,n=0;const s=qg(i.classId);for(;i.level<Rn;){const a=jd(i.level);if(i.exp<a)break;i.exp-=a,i.level+=1,t+=1,i.freeStatPoints+=s,n+=s}return i.level>=Rn&&(i.level=Rn,i.exp=0),{levelsGained:t,pointsGained:n,newLevel:i.level,reachedMaxNormal:i.level>=Rn}}function $g(i,e,t){const n=Math.floor(t);return n<=0||i.freeStatPoints<n||e==="cmd"&&!gt[i.classId].hasCommand?!1:(i.stats[e]+=n,i.freeStatPoints-=n,!0)}function Jd(i){return i<=50?0:1e3}function Wg(i){const e=Jd(i.level);if(i.zen<e)return{ok:!1,reason:`金幣不足（需要 ${e} Zen）`};const t=gt[i.classId],n={...t.baseStats},s=(i.level-1)*t.pointsPerLevel,a=i.stats.str-n.str+(i.stats.agi-n.agi)+(i.stats.vit-n.vit)+(i.stats.ene-n.ene)+(i.stats.cmd-n.cmd)+i.freeStatPoints,o=Math.max(s,a);return i.zen-=e,i.stats=n,i.freeStatPoints=o,{ok:!0}}const Qd=[{id:"exc_rate_10",pool:"weapon",label:"卓越一擊機率 +10%",shortLabel:"卓擊+10%"},{id:"atk_lvl_20",pool:"weapon",label:"攻擊力 +等級/20",shortLabel:"攻+等/20"},{id:"atk_pct_2",pool:"weapon",label:"攻擊力 +2%",shortLabel:"攻+2%"},{id:"atk_spd_7",pool:"weapon",label:"攻擊速度 +7",shortLabel:"攻速+7"},{id:"kill_hp",pool:"weapon",label:"殺怪回復生命 (+最大HP/8)",shortLabel:"殺怪回血"},{id:"kill_mp",pool:"weapon",label:"殺怪回復魔法 (+最大MP/8)",shortLabel:"殺怪回魔"}],eu=[{id:"hp_pct_4",pool:"armor",label:"最大生命 +4%",shortLabel:"HP+4%"},{id:"mp_pct_4",pool:"armor",label:"最大魔法 +4%",shortLabel:"MP+4%"},{id:"dmg_dec_4",pool:"armor",label:"傷害減少 +4%",shortLabel:"減傷+4%"},{id:"reflect_5",pool:"armor",label:"傷害反射 +5%",shortLabel:"反射+5%"},{id:"def_rate_10",pool:"armor",label:"防禦成功率 +10%",shortLabel:"防率+10%"},{id:"zen_40",pool:"armor",label:"殺怪獲得金錢 +40%",shortLabel:"掉錢+40%"}],Vg=Object.fromEntries([...Qd,...eu].map(i=>[i.id,i])),Xg=Qd.map(i=>i.id),Yg=eu.map(i=>i.id);function Kg(i){return i>=3?"極稀有卓越":i===2?"稀有卓越":i===1?"卓越":"普通"}const It={};function Xe(i){It[i.id]=i}Xe({id:"jewel_bless",name:"祝福寶石",category:"jewel",tier:1,jewelType:"bless",req:{level:1},buyPrice:25e3,maxDurability:1,color:"#e879f9",accentColor:"#f5d0fe",iconType:"jewel_bless",description:"強化裝備 +1~+6（100% 成功）；+10~+15 合成爐強化必備材料。"});Xe({id:"jewel_soul",name:"靈魂寶石",category:"jewel",tier:2,jewelType:"soul",req:{level:1},buyPrice:45e3,maxDurability:1,color:"#c084fc",accentColor:"#e9d5ff",iconType:"jewel_soul",description:"強化裝備 +7~+9（基礎 50% / 幸運 75%，失敗降 1 階）；+10~+15 合成爐強化材料。"});Xe({id:"jewel_life",name:"生命寶石",category:"jewel",tier:2,jewelType:"life",req:{level:1},buyPrice:55e3,maxDurability:1,color:"#f43f5e",accentColor:"#fecdd3",iconType:"jewel_life",description:"為裝備提升「追加屬性」(+4/+8/+12/+16)，最高追 16。"});Xe({id:"jewel_chaos",name:"瑪雅寶石",category:"jewel",tier:3,jewelType:"chaos",req:{level:1},buyPrice:8e4,maxDurability:1,color:"#facc15",accentColor:"#fef08a",iconType:"jewel_chaos",description:"+10~+15 強化核心材料，亦為第二期瑪雅合成爐與翅膀合成關鍵寶石。"});Xe({id:"jewel_creation",name:"創造寶石",category:"jewel",tier:4,jewelType:"creation",req:{level:1},buyPrice:12e4,maxDurability:1,color:"#fb923c",accentColor:"#fed7aa",iconType:"jewel_creation",description:"蘊含創世之力的高階寶石，用於高階合成與未來果實/寵物培育。"});Xe({id:"pot_hp_small",name:"小型治療藥水",category:"potion",tier:1,potionType:"hp_small",restoreAmount:140,req:{level:1},buyPrice:60,maxDurability:1,color:"#ef4444",accentColor:"#fca5a5",iconType:"pot_hp",description:"立即回復 140 點生命值（至少 30% 最大 HP）。"});Xe({id:"pot_hp_large",name:"大型治療藥水",category:"potion",tier:2,potionType:"hp_large",restoreAmount:420,req:{level:1},buyPrice:240,maxDurability:1,color:"#dc2626",accentColor:"#fecaca",iconType:"pot_hp",description:"立即回復 420 點生命值（至少 45% 最大 HP）。"});Xe({id:"pot_mp_small",name:"小型魔力藥水",category:"potion",tier:1,potionType:"mp_small",restoreAmount:100,req:{level:1},buyPrice:70,maxDurability:1,color:"#3b82f6",accentColor:"#93c5fd",iconType:"pot_mp",description:"立即回復 100 點魔法值（至少 35% 最大 MP）。"});Xe({id:"pot_mp_large",name:"大型魔力藥水",category:"potion",tier:2,potionType:"mp_large",restoreAmount:320,req:{level:1},buyPrice:260,maxDurability:1,color:"#2563eb",accentColor:"#bfdbfe",iconType:"pot_mp",description:"立即回復 320 點魔法值（至少 50% 最大 MP）。"});Xe({id:"token_job2",name:"帝王之書殘頁",category:"quest",tier:3,questTokenFor:"job2",req:{level:1},buyPrice:0,maxDurability:1,color:"#f59e0b",accentColor:"#fde68a",iconType:"quest_token",description:"二轉轉職信物：收集 3 份後交給冰風谷祭司賽維娜完成二轉。"});Xe({id:"token_job3",name:"天魔神魂結晶",category:"quest",tier:6,questTokenFor:"job3",req:{level:1},buyPrice:0,maxDurability:1,color:"#a855f7",accentColor:"#e9d5ff",iconType:"quest_token",description:"三轉大師信物：收集 5 顆後交給冰風谷祭司賽維娜晉升三轉大師！"});const Zg=[{slot:"helm",suffix:"頭盔",defWeight:.85,priceMult:.9},{slot:"armor",suffix:"鎧甲",defWeight:1.25,priceMult:1.3},{slot:"pants",suffix:"護腿",defWeight:1.05,priceMult:1.1},{slot:"gloves",suffix:"護手",defWeight:.8,priceMult:.85},{slot:"boots",suffix:"戰靴",defWeight:.85,priceMult:.9}],jg=[{classId:"dk",tier:1,setId:"dk_set_1",setName:"皮革",reqLevel:1,reqStr:24,reqAgi:14,reqEne:0,baseDef:10,color:"#78350f",accent:"#d97706"},{classId:"dk",tier:2,setId:"dk_set_2",setName:"青銅",reqLevel:15,reqStr:55,reqAgi:25,reqEne:0,baseDef:18,color:"#92400e",accent:"#f59e0b"},{classId:"dk",tier:3,setId:"dk_set_3",setName:"鱗甲",reqLevel:35,reqStr:95,reqAgi:40,reqEne:0,baseDef:28,color:"#64748b",accent:"#cbd5e1"},{classId:"dk",tier:4,setId:"dk_set_4",setName:"黃金",reqLevel:60,reqStr:145,reqAgi:60,reqEne:0,baseDef:40,color:"#b45309",accent:"#fde047"},{classId:"dk",tier:5,setId:"dk_set_5",setName:"白金",reqLevel:95,reqStr:210,reqAgi:85,reqEne:0,baseDef:56,color:"#94a3b8",accent:"#f8fafc"},{classId:"dk",tier:6,setId:"dk_set_6",setName:"翡翠",reqLevel:140,reqStr:290,reqAgi:115,reqEne:0,baseDef:76,color:"#047857",accent:"#6ee7b7"},{classId:"dk",tier:7,setId:"dk_set_7",setName:"紅龍",reqLevel:210,reqStr:400,reqAgi:155,reqEne:0,baseDef:102,color:"#991b1b",accent:"#fbbf24"},{classId:"dk",tier:8,setId:"dk_set_8",setName:"黑龍王",reqLevel:300,reqStr:540,reqAgi:205,reqEne:0,baseDef:138,color:"#1e1b4b",accent:"#f97316"},{classId:"dw",tier:1,setId:"dw_set_1",setName:"革布",reqLevel:1,reqStr:14,reqAgi:12,reqEne:24,baseDef:7,color:"#334155",accent:"#94a3b8"},{classId:"dw",tier:2,setId:"dw_set_2",setName:"骷髏",reqLevel:18,reqStr:28,reqAgi:22,reqEne:62,baseDef:14,color:"#475569",accent:"#e2e8f0"},{classId:"dw",tier:3,setId:"dw_set_3",setName:"魔王",reqLevel:42,reqStr:46,reqAgi:35,reqEne:115,baseDef:24,color:"#312e81",accent:"#818cf8"},{classId:"dw",tier:4,setId:"dw_set_4",setName:"傳說",reqLevel:75,reqStr:68,reqAgi:50,reqEne:185,baseDef:36,color:"#1d4ed8",accent:"#60a5fa"},{classId:"dw",tier:5,setId:"dw_set_5",setName:"黑鳳凰",reqLevel:125,reqStr:95,reqAgi:70,reqEne:280,baseDef:54,color:"#1e293b",accent:"#38bdf8"},{classId:"dw",tier:6,setId:"dw_set_6",setName:"幻月",reqLevel:195,reqStr:125,reqAgi:95,reqEne:410,baseDef:78,color:"#5b21b6",accent:"#ddd6fe"},{classId:"dw",tier:7,setId:"dw_set_7",setName:"毀滅",reqLevel:285,reqStr:165,reqAgi:125,reqEne:560,baseDef:110,color:"#0f172a",accent:"#22d3ee"},{classId:"fe",tier:1,setId:"fe_set_1",setName:"藤甲",reqLevel:1,reqStr:16,reqAgi:22,reqEne:0,baseDef:8,color:"#166534",accent:"#86efac"},{classId:"fe",tier:2,setId:"fe_set_2",setName:"天蠶",reqLevel:18,reqStr:34,reqAgi:58,reqEne:0,baseDef:16,color:"#065f46",accent:"#6ee7b7"},{classId:"fe",tier:3,setId:"fe_set_3",setName:"風裝",reqLevel:42,reqStr:55,reqAgi:108,reqEne:0,baseDef:26,color:"#0e7490",accent:"#67e8f9"},{classId:"fe",tier:4,setId:"fe_set_4",setName:"精靈",reqLevel:75,reqStr:80,reqAgi:175,reqEne:0,baseDef:39,color:"#047857",accent:"#fde047"},{classId:"fe",tier:5,setId:"fe_set_5",setName:"女神",reqLevel:125,reqStr:115,reqAgi:265,reqEne:0,baseDef:58,color:"#be185d",accent:"#fbcfe8"},{classId:"fe",tier:6,setId:"fe_set_6",setName:"聖靈",reqLevel:195,reqStr:155,reqAgi:390,reqEne:0,baseDef:84,color:"#0369a1",accent:"#e0f2fe"},{classId:"fe",tier:7,setId:"fe_set_7",setName:"紅羽",reqLevel:285,reqStr:205,reqAgi:540,reqEne:0,baseDef:118,color:"#9f1239",accent:"#fda4af"},{classId:"mg",tier:1,setId:"mg_set_1",setName:"亞特蘭蒂斯",reqLevel:1,reqStr:24,reqAgi:20,reqEne:20,baseDef:12,color:"#0f766e",accent:"#5eead4"},{classId:"mg",tier:2,setId:"mg_set_2",setName:"暴風鋸齒",reqLevel:30,reqStr:75,reqAgi:55,reqEne:45,baseDef:25,color:"#4c1d95",accent:"#c084fc"},{classId:"mg",tier:3,setId:"mg_set_3",setName:"奔雷",reqLevel:70,reqStr:145,reqAgi:95,reqEne:85,baseDef:42,color:"#1e3a8a",accent:"#38bdf8"},{classId:"mg",tier:4,setId:"mg_set_4",setName:"凱文",reqLevel:125,reqStr:235,reqAgi:145,reqEne:130,baseDef:65,color:"#6b21a8",accent:"#f0abfc"},{classId:"mg",tier:5,setId:"mg_set_5",setName:"火神",reqLevel:200,reqStr:350,reqAgi:205,reqEne:190,baseDef:94,color:"#9a3412",accent:"#fb923c"},{classId:"mg",tier:6,setId:"mg_set_6",setName:"魔神",reqLevel:290,reqStr:490,reqAgi:280,reqEne:260,baseDef:132,color:"#18181b",accent:"#e879f9"},{classId:"dl",tier:1,setId:"dl_set_1",setName:"聖魂",reqLevel:1,reqStr:24,reqAgi:18,reqEne:12,baseDef:12,color:"#713f12",accent:"#facc15"},{classId:"dl",tier:2,setId:"dl_set_2",setName:"神聖",reqLevel:30,reqStr:72,reqAgi:48,reqEne:30,baseDef:25,color:"#854d0e",accent:"#fde047"},{classId:"dl",tier:3,setId:"dl_set_3",setName:"至尊",reqLevel:70,reqStr:140,reqAgi:88,reqEne:50,baseDef:43,color:"#581c87",accent:"#fbbf24"},{classId:"dl",tier:4,setId:"dl_set_4",setName:"黑暗",reqLevel:125,reqStr:230,reqAgi:135,reqEne:75,baseDef:66,color:"#27272a",accent:"#f59e0b"},{classId:"dl",tier:5,setId:"dl_set_5",setName:"王者",reqLevel:200,reqStr:345,reqAgi:195,reqEne:105,baseDef:96,color:"#7c2d12",accent:"#fef08a"},{classId:"dl",tier:6,setId:"dl_set_6",setName:"宙斯",reqLevel:290,reqStr:485,reqAgi:265,reqEne:140,baseDef:136,color:"#0c4a6e",accent:"#fcd34d"}];for(const i of jg)for(const e of Zg){const t=`${i.setId}_${e.slot}`;Xe({id:t,name:`${i.setName}${e.suffix}`,category:"armor",slot:e.slot,tier:i.tier,setId:i.setId,setName:`${i.setName}套裝`,classes:[i.classId],baseDef:Math.round(i.baseDef*e.defWeight),req:{level:i.reqLevel,str:i.reqStr>0?i.reqStr:void 0,agi:i.reqAgi>0?i.reqAgi:void 0,ene:i.reqEne>0?i.reqEne:void 0,classes:[i.classId]},buyPrice:Math.round((450+i.tier*i.tier*1200)*e.priceMult),maxDurability:45+i.tier*10,color:i.color,accentColor:i.accent,iconType:e.slot,description:`${i.setName}系列防具（第 ${i.tier} 階）。湊齊 2/4/5 件觸發套裝加成。`})}const Jg=[{id:"wpn_dk_1",name:"短劍",classId:"dk",tier:1,atkMin:14,atkMax:22,speed:24,weaponSkillId:"wpn_cyclone",reqLevel:1,reqStr:25,color:"#94a3b8",accent:"#f8fafc",iconType:"sword"},{id:"wpn_dk_2",name:"西洋劍",classId:"dk",tier:2,atkMin:28,atkMax:42,speed:28,weaponSkillId:"wpn_cyclone",reqLevel:16,reqStr:58,reqAgi:28,color:"#cbd5e1",accent:"#fbbf24",iconType:"sword"},{id:"wpn_dk_3",name:"水晶流星",classId:"dk",tier:3,atkMin:48,atkMax:70,speed:30,weaponSkillId:"wpn_cyclone",reqLevel:42,reqStr:112,reqAgi:48,color:"#38bdf8",accent:"#e0f2fe",iconType:"sword"},{id:"wpn_dk_4",name:"玄冰劍",classId:"dk",tier:4,atkMin:78,atkMax:112,speed:34,weaponSkillId:"wpn_cyclone",reqLevel:80,reqStr:185,reqAgi:78,color:"#0284c7",accent:"#bae6fd",iconType:"sword"},{id:"wpn_dk_5",name:"破壞之劍",classId:"dk",tier:5,atkMin:120,atkMax:168,speed:38,weaponSkillId:"wpn_cyclone",reqLevel:140,reqStr:295,reqAgi:120,color:"#b91c1c",accent:"#fcd34d",iconType:"sword"},{id:"wpn_dk_6",name:"屠龍刀",classId:"dk",tier:6,atkMin:175,atkMax:240,speed:42,weaponSkillId:"wpn_cyclone",reqLevel:220,reqStr:430,reqAgi:170,color:"#7f1d1d",accent:"#fb923c",iconType:"sword"},{id:"wpn_dk_7",name:"大天使之劍",classId:"dk",tier:7,atkMin:245,atkMax:335,speed:48,weaponSkillId:"wpn_cyclone",reqLevel:310,reqStr:560,reqAgi:220,color:"#f59e0b",accent:"#ffffff",iconType:"sword"},{id:"wpn_dw_1",name:"骷髏杖",classId:"dw",tier:1,atkMin:10,atkMax:16,magicPct:24,speed:22,reqLevel:1,reqEne:26,color:"#64748b",accent:"#93c5fd",iconType:"staff"},{id:"wpn_dw_2",name:"天使杖",classId:"dw",tier:2,atkMin:20,atkMax:30,magicPct:42,speed:25,reqLevel:18,reqEne:66,color:"#e2e8f0",accent:"#60a5fa",iconType:"staff"},{id:"wpn_dw_3",name:"雷杖",classId:"dw",tier:3,atkMin:34,atkMax:50,magicPct:64,speed:28,reqLevel:46,reqEne:125,color:"#3b82f6",accent:"#fde047",iconType:"staff"},{id:"wpn_dw_4",name:"傳說之杖",classId:"dw",tier:4,atkMin:56,atkMax:78,magicPct:92,speed:32,reqLevel:85,reqEne:205,color:"#1d4ed8",accent:"#7dd3fc",iconType:"staff"},{id:"wpn_dw_5",name:"復活之杖",classId:"dw",tier:5,atkMin:86,atkMax:118,magicPct:126,speed:36,reqLevel:145,reqEne:315,color:"#7c3aed",accent:"#ddd6fe",iconType:"staff"},{id:"wpn_dw_6",name:"毀滅之杖",classId:"dw",tier:6,atkMin:126,atkMax:170,magicPct:168,speed:40,reqLevel:225,reqEne:450,color:"#0f172a",accent:"#22d3ee",iconType:"staff"},{id:"wpn_dw_7",name:"大天使之杖",classId:"dw",tier:7,atkMin:180,atkMax:245,magicPct:220,speed:45,reqLevel:310,reqEne:590,color:"#38bdf8",accent:"#ffffff",iconType:"staff"},{id:"wpn_fe_1",name:"短弓",classId:"fe",tier:1,atkMin:13,atkMax:21,speed:28,weaponSkillId:"wpn_triple_shot",reqLevel:1,reqAgi:24,color:"#854d0e",accent:"#86efac",iconType:"bow"},{id:"wpn_fe_2",name:"精靈之弓",classId:"fe",tier:2,atkMin:26,atkMax:40,speed:32,weaponSkillId:"wpn_triple_shot",reqLevel:18,reqAgi:62,color:"#059669",accent:"#a7f3d0",iconType:"bow"},{id:"wpn_fe_3",name:"銀翼之弓",classId:"fe",tier:3,atkMin:46,atkMax:68,speed:36,weaponSkillId:"wpn_triple_shot",reqLevel:46,reqAgi:120,color:"#94a3b8",accent:"#e0f2fe",iconType:"bow"},{id:"wpn_fe_4",name:"黃金之虎",classId:"fe",tier:4,atkMin:74,atkMax:108,speed:40,weaponSkillId:"wpn_triple_shot",reqLevel:85,reqAgi:195,color:"#d97706",accent:"#fef08a",iconType:"bow"},{id:"wpn_fe_5",name:"聖者之弩",classId:"fe",tier:5,atkMin:114,atkMax:162,speed:44,weaponSkillId:"wpn_triple_shot",reqLevel:145,reqAgi:300,color:"#0284c7",accent:"#bae6fd",iconType:"bow"},{id:"wpn_fe_6",name:"追月神弩",classId:"fe",tier:6,atkMin:168,atkMax:234,speed:48,weaponSkillId:"wpn_triple_shot",reqLevel:225,reqAgi:440,color:"#be185d",accent:"#fbcfe8",iconType:"bow"},{id:"wpn_fe_7",name:"大天使之弩",classId:"fe",tier:7,atkMin:235,atkMax:325,speed:54,weaponSkillId:"wpn_triple_shot",reqLevel:310,reqAgi:575,color:"#10b981",accent:"#ffffff",iconType:"bow"},{id:"wpn_mg_1",name:"玄月魔劍",classId:"mg",tier:1,atkMin:16,atkMax:26,magicPct:26,speed:26,weaponSkillId:"wpn_power_slash",reqLevel:1,reqStr:25,reqEne:20,color:"#6d28d9",accent:"#d8b4fe",iconType:"greatsword"},{id:"wpn_mg_2",name:"雷神之劍",classId:"mg",tier:2,atkMin:36,atkMax:54,magicPct:50,speed:30,weaponSkillId:"wpn_power_slash",reqLevel:30,reqStr:80,reqAgi:48,color:"#2563eb",accent:"#7dd3fc",iconType:"greatsword"},{id:"wpn_mg_3",name:"奔雷劍",classId:"mg",tier:3,atkMin:66,atkMax:96,magicPct:82,speed:35,weaponSkillId:"wpn_power_slash",reqLevel:72,reqStr:155,reqAgi:90,color:"#4f46e5",accent:"#c084fc",iconType:"greatsword"},{id:"wpn_mg_4",name:"天雷劍",classId:"mg",tier:4,atkMin:108,atkMax:152,magicPct:120,speed:40,weaponSkillId:"wpn_power_slash",reqLevel:130,reqStr:250,reqAgi:140,color:"#7e22ce",accent:"#f0abfc",iconType:"greatsword"},{id:"wpn_mg_5",name:"幻月雷杖劍",classId:"mg",tier:5,atkMin:162,atkMax:226,magicPct:168,speed:45,weaponSkillId:"wpn_power_slash",reqLevel:210,reqStr:370,reqAgi:200,color:"#9a3412",accent:"#fb923c",iconType:"greatsword"},{id:"wpn_mg_6",name:"傲天魔神劍",classId:"mg",tier:6,atkMin:235,atkMax:328,magicPct:225,speed:50,weaponSkillId:"wpn_power_slash",reqLevel:300,reqStr:510,reqAgi:270,color:"#3b0764",accent:"#fde047",iconType:"greatsword"},{id:"wpn_dl_1",name:"戰鬥權杖",classId:"dl",tier:1,atkMin:16,atkMax:25,speed:25,weaponSkillId:"wpn_force_wave",reqLevel:1,reqStr:24,reqCmd:20,color:"#a16207",accent:"#fde047",iconType:"scepter"},{id:"wpn_dl_2",name:"聖師權杖",classId:"dl",tier:2,atkMin:35,atkMax:52,speed:29,weaponSkillId:"wpn_force_wave",reqLevel:30,reqStr:78,reqCmd:45,color:"#ca8a04",accent:"#fef08a",iconType:"scepter"},{id:"wpn_dl_3",name:"王者權杖",classId:"dl",tier:3,atkMin:64,atkMax:92,speed:34,weaponSkillId:"wpn_force_wave",reqLevel:72,reqStr:150,reqCmd:80,color:"#7e22ce",accent:"#fbbf24",iconType:"scepter"},{id:"wpn_dl_4",name:"至尊權杖",classId:"dl",tier:4,atkMin:105,atkMax:148,speed:39,weaponSkillId:"wpn_force_wave",reqLevel:130,reqStr:245,reqCmd:120,color:"#991b1b",accent:"#fcd34d",iconType:"scepter"},{id:"wpn_dl_5",name:"大天使權杖",classId:"dl",tier:5,atkMin:160,atkMax:224,speed:44,weaponSkillId:"wpn_force_wave",reqLevel:210,reqStr:365,reqCmd:170,color:"#f59e0b",accent:"#ffffff",iconType:"scepter"},{id:"wpn_dl_6",name:"神聖主宰權杖",classId:"dl",tier:6,atkMin:232,atkMax:322,speed:49,weaponSkillId:"wpn_force_wave",reqLevel:300,reqStr:500,reqCmd:230,color:"#0ea5e9",accent:"#fef08a",iconType:"scepter"}];for(const i of Jg)Xe({id:i.id,name:i.name,category:"weapon",slot:"mainHand",tier:i.tier,classes:[i.classId],baseAtkMin:i.atkMin,baseAtkMax:i.atkMax,baseMagicPct:i.magicPct,baseSpeed:i.speed,weaponSkillId:i.weaponSkillId,req:{level:i.reqLevel,str:i.reqStr,agi:i.reqAgi,ene:i.reqEne,cmd:i.reqCmd,classes:[i.classId]},buyPrice:Math.round(700+i.tier*i.tier*2200),maxDurability:60+i.tier*12,color:i.color,accentColor:i.accent,iconType:i.iconType,description:`${i.name}（第 ${i.tier} 階武器）。${i.weaponSkillId?"附帶武器技能時解鎖專屬戰技。":"魔導增幅專用。"}`});Xe({id:"shd_round",name:"圓盾",category:"armor",slot:"offHand",tier:1,baseDef:12,req:{level:1,str:20},buyPrice:900,maxDurability:50,color:"#78716c",accentColor:"#d6d3d1",iconType:"shield",description:"可靠的初階金屬圓盾，提供基礎防禦力。"});Xe({id:"shd_dragon",name:"龍之盾",category:"armor",slot:"offHand",tier:4,baseDef:42,req:{level:65,str:120},buyPrice:28e3,maxDurability:85,color:"#991b1b",accentColor:"#fbbf24",iconType:"shield",description:"刻有古龍紋章的重盾，大幅提升防禦能力。"});Xe({id:"shd_grand_soul",name:"傳說之盾",category:"armor",slot:"offHand",tier:5,baseDef:58,req:{level:110,ene:150},buyPrice:54e3,maxDurability:95,color:"#1d4ed8",accentColor:"#93c5fd",iconType:"shield",description:"法師與聖導偏愛的光輝魔盾，兼具防禦與魔力共鳴。"});Xe({id:"acc_neck_lightning",name:"雷之項鍊",category:"accessory",slot:"necklace",tier:2,baseAtkMin:4,baseAtkMax:8,req:{level:10},buyPrice:6500,maxDurability:60,color:"#eab308",accentColor:"#fef08a",iconType:"necklace",description:"蘊含雷電之力的項鍊，可隨機獲得武器池卓越詞條。"});Xe({id:"acc_ring_ice",name:"冰之戒指",category:"accessory",slot:"ring1",tier:2,baseDef:6,req:{level:10},buyPrice:5500,maxDurability:60,color:"#38bdf8",accentColor:"#e0f2fe",iconType:"ring",description:"散發寒霜光澤的戒指，可裝備於左右戒欄並帶有防具池卓越詞條。"});Xe({id:"acc_ring_poison",name:"毒之戒指",category:"accessory",slot:"ring2",tier:3,baseDef:10,req:{level:40},buyPrice:14e3,maxDurability:70,color:"#22c55e",accentColor:"#bbf7d0",iconType:"ring",description:"抗毒防禦戒指，可裝備於左右戒欄並帶有防具池卓越詞條。"});Xe({id:"wpn_chaos_axe",name:"瑪雅龍斧",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["dk","mg"],baseAtkMin:68,baseAtkMax:102,baseSpeed:36,weaponSkillId:"wpn_cyclone",req:{level:1,classes:["dk","mg"]},buyPrice:48e3,maxDurability:95,color:"#d97706",accentColor:"#fde047",iconType:"sword",description:"瑪雅合成爐鍛造的黃金龍斧，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"wpn_chaos_staff",name:"瑪雅雷杖",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["dw","mg"],baseAtkMin:46,baseAtkMax:72,baseMagicPct:86,baseSpeed:34,req:{level:1,classes:["dw","mg"]},buyPrice:48e3,maxDurability:95,color:"#0284c7",accentColor:"#fef08a",iconType:"staff",description:"蘊含瑪雅雷電之力的秘法杖，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"wpn_chaos_bow",name:"瑪雅神弓",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["fe"],baseAtkMin:64,baseAtkMax:96,baseSpeed:40,weaponSkillId:"wpn_triple_shot",req:{level:1,classes:["fe"]},buyPrice:48e3,maxDurability:95,color:"#059669",accentColor:"#fde047",iconType:"bow",description:"瑪雅古樹與星金鍛造的神弓，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"wpn_chaos_scepter",name:"瑪雅聖杖",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["dl"],baseAtkMin:66,baseAtkMax:98,baseSpeed:36,weaponSkillId:"wpn_force_wave",req:{level:1,classes:["dl"]},buyPrice:48e3,maxDurability:95,color:"#ca8a04",accentColor:"#ffffff",iconType:"scepter",description:"聖導師專屬瑪雅權杖，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"mat_loch_feather",name:"洛克之羽",category:"material",tier:4,req:{level:1},buyPrice:6e4,maxDurability:1,color:"#38bdf8",accentColor:"#e0f2fe",iconType:"feather",description:"散發天藍色神聖光輝的珍稀羽翎，瑪雅合成爐鍛造「二代翅膀」的關鍵觸媒。"});Xe({id:"mat_condor_feather",name:"神鷹之羽",category:"material",tier:6,req:{level:1},buyPrice:15e4,maxDurability:1,color:"#f59e0b",accentColor:"#fef08a",iconType:"feather_gold",description:"燃燒金焰的傳說神鷹羽翼，瑪雅合成爐鍛造「三代翅膀」的終極觸媒。"});Xe({id:"ticket_blood_castle",name:"透明披風 +1 (血色城堡 1 階)",category:"ticket",tier:1,ticketFor:"blood_castle",ticketTier:1,req:{level:1},buyPrice:2e4,maxDurability:1,color:"#f43f5e",accentColor:"#fecdd3",iconType:"ticket",description:"於瑪雅合成爐鍛造或打怪掉落的「透明披風 +1」，用於進入經典副本「血色城堡」1 階（Lv.1+）。"});Xe({id:"ticket_devil_square",name:"惡魔廣場通行證 +1",category:"ticket",tier:1,ticketFor:"devil_square",ticketTier:1,req:{level:1},buyPrice:2e4,maxDurability:1,color:"#a855f7",accentColor:"#e9d5ff",iconType:"ticket",description:"於瑪雅合成爐鍛造或打怪掉落的「惡魔廣場通行證 +1」，用於挑戰限時波次「惡魔廣場」1 階（Lv.1+）。"});const Qg=[{tier:2,reqLv:40,price:35e3},{tier:3,reqLv:80,price:65e3},{tier:4,reqLv:150,price:11e4},{tier:5,reqLv:240,price:18e4}];for(const i of Qg)Xe({id:`ticket_bc_${i.tier}`,name:`透明披風 +${i.tier} (血色城堡 ${i.tier} 階)`,category:"ticket",tier:i.tier,ticketFor:"blood_castle",ticketTier:i.tier,req:{level:i.reqLv},buyPrice:i.price,maxDurability:1,color:"#fb7185",accentColor:"#ffe4e6",iconType:"ticket",description:`血色城堡 ${i.tier} 階入場門票（建議 Lv.${i.reqLv}+），可於瑪雅合成爐鍛造或由怪物掉落。`}),Xe({id:`ticket_ds_${i.tier}`,name:`惡魔廣場通行證 +${i.tier}`,category:"ticket",tier:i.tier,ticketFor:"devil_square",ticketTier:i.tier,req:{level:i.reqLv},buyPrice:i.price,maxDurability:1,color:"#c084fc",accentColor:"#f3e8ff",iconType:"ticket",description:`惡魔廣場 ${i.tier} 階入場門票（建議 Lv.${i.reqLv}+），可於瑪雅合成爐鍛造或由怪物掉落。`});const ev=[{tier:1,gearDesc:"初階卓越裝備（1~2 詞條）與祝福／靈魂寶石",price:35e3},{tier:2,gearDesc:"中初階卓越裝備（1~3 詞條）與高階寶石",price:65e3},{tier:3,gearDesc:"中階卓越裝備（必定卓越＋機率幸運）與寶石／洛克之羽",price:11e4},{tier:4,gearDesc:"高階卓越裝備（高機率 2~3 詞條）與創造寶石／洛克之羽",price:18e4},{tier:5,gearDesc:"頂級卓越神裝（2~3 詞條＋高強化）與創造寶石／神鷹之羽",price:3e5}];for(const i of ev)Xe({id:`box_kundun_${i.tier}`,name:`昆頓寶盒 +${i.tier}`,category:"box",tier:i.tier+2,kundunBoxTier:i.tier,req:{level:1},buyPrice:i.price,maxDurability:1,color:"#facc15",accentColor:"#fef9c3",iconType:"kundun_box",description:`擊敗黃金怪或世界 BOSS 掉落的閃耀黃金寶盒！開啟必定獲得${i.gearDesc}。`});Xe({id:"quest_archangel_weapon",name:"大天使聖潔武器",category:"quest",tier:5,req:{level:1},buyPrice:0,maxDurability:1,color:"#fef08a",accentColor:"#ffffff",iconType:"archangel_weapon",description:"於血色城堡水晶雕像中取回的大天使聖物！請立即交回南側「大天使使者」完成副本結算。"});Xe({id:"wing_gen1_starter",name:"一代・奇蹟之翼",category:"wings",slot:"wings",tier:2,wingGen:1,baseDef:18,wingDmgPct:16,wingAbsorbPct:14,req:{level:1},buyPrice:35e3,maxDurability:120,color:"#38bdf8",accentColor:"#e0f2fe",iconType:"wings",description:"一代光羽之翼：增傷 +16%、吸收傷害 +14%，裝備即可飛入「天空之城」，亦可投入合成爐升級二代翅膀。"});const tv=[{id:"wing_gen1_satan",name:"一代・惡魔之翼",gen:1,classId:"dk",def:24,dmgPct:18,absorbPct:16,reqLevel:1,color:"#dc2626",accent:"#fca5a5",price:65e3},{id:"wing_gen1_heaven",name:"一代・天使之翼",gen:1,classId:"dw",def:22,dmgPct:18,absorbPct:16,reqLevel:1,color:"#38bdf8",accent:"#e0f2fe",price:65e3},{id:"wing_gen1_elf",name:"一代・精靈之翼",gen:1,classId:"fe",def:22,dmgPct:18,absorbPct:16,reqLevel:1,color:"#10b981",accent:"#a7f3d0",price:65e3},{id:"wing_gen1_darkness",name:"一代・暗黑魔翼",gen:1,classId:"mg",def:24,dmgPct:19,absorbPct:16,reqLevel:1,color:"#9333ea",accent:"#e9d5ff",price:65e3},{id:"wing_gen1_lord",name:"一代・王者披風",gen:1,classId:"dl",def:24,dmgPct:19,absorbPct:16,reqLevel:1,color:"#d97706",accent:"#fef08a",price:65e3},{id:"wing_gen2_dragon",name:"二代・飛龍之翼",gen:2,classId:"dk",def:52,dmgPct:32,absorbPct:28,reqLevel:80,color:"#ea580c",accent:"#fde047",price:22e4},{id:"wing_gen2_soul",name:"二代・魔魂之翼",gen:2,classId:"dw",def:48,dmgPct:32,absorbPct:28,reqLevel:80,color:"#2563eb",accent:"#7dd3fc",price:22e4},{id:"wing_gen2_spirit",name:"二代・聖靈之翼",gen:2,classId:"fe",def:48,dmgPct:32,absorbPct:28,reqLevel:80,color:"#059669",accent:"#fef08a",price:22e4},{id:"wing_gen2_darkness",name:"二代・暗黑之翼",gen:2,classId:"mg",def:52,dmgPct:33,absorbPct:28,reqLevel:80,color:"#7e22ce",accent:"#f0abfc",price:22e4},{id:"wing_gen2_lord",name:"二代・聖導披風",gen:2,classId:"dl",def:52,dmgPct:33,absorbPct:28,reqLevel:80,color:"#b45309",accent:"#fef08a",price:22e4},{id:"wing_gen3_storm",name:"三代・暴風之翼",gen:3,classId:"dk",def:92,dmgPct:48,absorbPct:42,reqLevel:150,color:"#f59e0b",accent:"#ffffff",price:68e4},{id:"wing_gen3_space",name:"三代・時空之翼",gen:3,classId:"dw",def:88,dmgPct:48,absorbPct:42,reqLevel:150,color:"#06b6d4",accent:"#e0f2fe",price:68e4},{id:"wing_gen3_illusion",name:"三代・幻影之翼",gen:3,classId:"fe",def:88,dmgPct:48,absorbPct:42,reqLevel:150,color:"#ec4899",accent:"#fef08a",price:68e4},{id:"wing_gen3_ruin",name:"三代・破滅之翼",gen:3,classId:"mg",def:92,dmgPct:50,absorbPct:42,reqLevel:150,color:"#a855f7",accent:"#fde047",price:68e4},{id:"wing_gen3_emperor",name:"三代・帝王披風",gen:3,classId:"dl",def:92,dmgPct:50,absorbPct:42,reqLevel:150,color:"#eab308",accent:"#ffffff",price:68e4}];for(const i of tv){const e=i.gen===1?3:i.gen===2?5:7;Xe({id:i.id,name:i.name,category:"wings",slot:"wings",tier:e,wingGen:i.gen,classes:[i.classId],baseDef:i.def,wingDmgPct:i.dmgPct,wingAbsorbPct:i.absorbPct,req:{level:i.reqLevel,classes:[i.classId]},buyPrice:i.price,maxDurability:140+i.gen*40,color:i.color,accentColor:i.accent,iconType:"wings",description:`${i.gen}代職業專屬神翼：增傷 +${i.dmgPct}%、傷害吸收 +${i.absorbPct}%，穿戴即解鎖「天空之城」與飛行姿態！`})}Xe({id:"wing_gen2_hero",name:"二代・飛龍神翼",category:"wings",slot:"wings",tier:5,wingGen:2,baseDef:48,wingDmgPct:32,wingAbsorbPct:28,req:{level:80},buyPrice:22e4,maxDurability:180,color:"#f59e0b",accentColor:"#fef08a",iconType:"wings",description:"二代進階神翼：增傷 +32%、吸收傷害 +28%，飛行解鎖天空之城。"});Xe({id:"pet_angel",name:"守護天使",category:"pet",slot:"pet",tier:3,petKind:"angel",petMode:"follow",petAbsorbPct:20,req:{level:1},buyPrice:6e4,maxDurability:255,color:"#fde047",accentColor:"#ffffff",iconType:"pet_angel",description:"隨侍身側的神聖守護天使：吸收 20% 傷害，不扣耐久、永不消失。"});Xe({id:"pet_imp",name:"小惡魔",category:"pet",slot:"pet",tier:3,petKind:"imp",petMode:"follow",petDmgPct:30,req:{level:1},buyPrice:6e4,maxDurability:255,color:"#ef4444",accentColor:"#fb923c",iconType:"pet_imp",description:"狂暴的火焰小惡魔夥伴：傷害 +30%，不扣耐久、永不消失。"});Xe({id:"pet_uniria",name:"彩雲獸",category:"pet",slot:"pet",tier:4,petKind:"uniria",petMode:"mount",petMoveSpeedBonus:55,req:{level:1},buyPrice:9e4,maxDurability:255,color:"#e0f2fe",accentColor:"#38bdf8",iconType:"pet_uniria",description:"踏雲疾馳的獨角聖獸坐騎：移動速度大幅提升 (+55)，不扣耐久、永不消失，亦可合成恐龍獸。"});Xe({id:"pet_dinorant",name:"恐龍獸",category:"pet",slot:"pet",tier:5,petKind:"dinorant",petMode:"mount",petDmgPct:15,petAbsorbPct:10,petMoveSpeedBonus:65,petCanFlyIcarus:!0,req:{level:1},buyPrice:18e4,maxDurability:255,color:"#10b981",accentColor:"#fde047",iconType:"pet_dinorant",description:"飛龍座騎恐龍獸：傷害 +15%、吸收 10% 傷害、移動 +65，且可直接飛往「天空之城」，不扣耐久、永不消失。"});Xe({id:"pet_fenrir",name:"炎狼獸",category:"pet",slot:"pet",tier:7,petKind:"fenrir",petMode:"mount",petDmgPct:20,petAbsorbPct:10,petMoveSpeedBonus:105,req:{level:1},buyPrice:45e4,maxDurability:255,color:"#dc2626",accentColor:"#facc15",iconType:"pet_fenrir",description:"奇蹟大陸最快王者坐騎「炎狼獸」：極速奔馳 (+105)、傷害 +20%、吸收 10%，不扣耐久、永不消失。"});Xe({id:"pet_angel_preview",name:"守護天使",category:"pet",slot:"pet",tier:3,petKind:"angel",petMode:"follow",petAbsorbPct:20,req:{level:1},buyPrice:6e4,maxDurability:255,color:"#fde047",accentColor:"#ffffff",iconType:"pet_angel",description:"隨侍身側的神聖守護天使：吸收 20% 傷害，不扣耐久、永不消失。"});const nv=[{id:"book_twisting_slash",name:"迴旋斬技能之石",skillId:"twisting_slash",classes:["dk","mg"],reqLevel:1,tier:1,color:"#f97316",desc:"點擊學習「迴旋斬」：高速旋風烈焰斬擊周圍所有敵人。"},{id:"book_swell_life",name:"生命之光技能之石",skillId:"swell_life",classes:["dk"],reqLevel:1,tier:1,color:"#ef4444",desc:"點擊學習「生命之光」：戰吼大幅提升最大生命值。"},{id:"book_death_stab",name:"襲風刺技能之石",skillId:"death_stab",classes:["dk"],reqLevel:15,tier:2,color:"#dc2626",desc:"點擊學習「襲風刺」：風暴穿刺造成爆發單體與近身傷害。"},{id:"book_rageful_blow",name:"雷霆裂閃技能之石",skillId:"rageful_blow",classes:["dk"],reqLevel:60,tier:4,color:"#f59e0b",desc:"點擊學習「雷霆裂閃」：躍擊大地引發金色雷霆大範圍衝擊波。"},{id:"book_knight_combo",name:"騎士連擊秘典",skillId:"knight_combo",classes:["dk"],reqLevel:150,tier:6,color:"#fde047",desc:"二轉騎士奧義書：學習「騎士連擊」，施放三段毀滅聖光爆裂！"},{id:"book_evil_spirits",name:"黑龍波魔法書",skillId:"evil_spirits",classes:["dw","mg"],reqLevel:1,tier:1,color:"#818cf8",desc:"點擊學習「黑龍波」：召喚暗黑魔龍大範圍橫掃全場。"},{id:"book_soul_barrier",name:"守護之魂魔法書",skillId:"soul_barrier",classes:["dw"],reqLevel:1,tier:1,color:"#38bdf8",desc:"點擊學習「守護之魂」：張開奧術護盾大幅吸收傷害。"},{id:"book_ice_storm",name:"冰風暴魔法書",skillId:"ice_storm",classes:["dw"],reqLevel:18,tier:2,color:"#0ea5e9",desc:"點擊學習「冰風暴」：降下漫天寒冰風暴重創範圍魔物。"},{id:"book_hellfire",name:"地獄火魔法書",skillId:"hellfire",classes:["dw"],reqLevel:35,tier:3,color:"#f97316",desc:"點擊學習「地獄火」：引爆周身煉獄火海焚盡魔物。"},{id:"book_nova_blast",name:"星辰一怒魔法書",skillId:"nova_blast",classes:["dw"],reqLevel:150,tier:6,color:"#60a5fa",desc:"二轉魔導師終極秘典：學習「星辰一怒」，釋放超新星大範圍轟炸！"},{id:"book_elf_atk_buff",name:"攻擊之光魔法書",skillId:"elf_atk_buff",classes:["fe"],reqLevel:1,tier:1,color:"#facc15",desc:"點擊學習「攻擊之光」：精靈祝福大幅強化攻擊力。"},{id:"book_elf_def_buff",name:"防禦之光魔法書",skillId:"elf_def_buff",classes:["fe"],reqLevel:8,tier:1,color:"#38bdf8",desc:"點擊學習「防禦之光」：精靈聖光強化護甲防禦。"},{id:"book_penetration",name:"穿透箭技能之石",skillId:"penetration",classes:["fe"],reqLevel:20,tier:2,color:"#34d399",desc:"點擊學習「穿透箭」：強力貫穿星辰神箭重創直線目標。"},{id:"book_ice_arrow",name:"冰封箭技能之石",skillId:"ice_arrow",classes:["fe"],reqLevel:80,tier:5,color:"#22d3ee",desc:"點擊學習「冰封箭」：射出極寒冰晶箭炸裂大範圍寒霜傷害！"},{id:"book_flame_strike",name:"天雷閃魔法書",skillId:"flame_strike",classes:["mg"],reqLevel:25,tier:3,color:"#a855f7",desc:"點擊學習「天雷閃」：魔武雷火斬擊造成巨額能量傷害。"},{id:"book_gigantic_storm",name:"閃電轟頂魔法書",skillId:"gigantic_storm",classes:["mg"],reqLevel:120,tier:6,color:"#e879f9",desc:"點擊學習「閃電轟頂」：召喚紫金雷暴覆蓋全場敵軍！"},{id:"book_dl_crit_cmd",name:"致命聖印卷軸",skillId:"dl_crit_cmd",classes:["dl"],reqLevel:1,tier:1,color:"#fbbf24",desc:"點擊學習「致命聖印」：聖導指揮技，大幅強化暴擊與爆發傷害。"},{id:"book_earthshake",name:"聖極衝擊卷軸",skillId:"earthshake",classes:["dl"],reqLevel:18,tier:2,color:"#eab308",desc:"點擊學習「聖極衝擊」：戰意震地釋放大範圍神聖衝擊波。"},{id:"book_fire_scream",name:"火舞旋風卷軸",skillId:"fire_scream",classes:["dl"],reqLevel:90,tier:5,color:"#f97316",desc:"點擊學習「火舞旋風」：召喚烈焰龍捲橫掃大片敵軍！"}];for(const i of nv)Xe({id:i.id,name:i.name,category:"skillbook",tier:i.tier,classes:i.classes,teachesSkillId:i.skillId,req:{level:i.reqLevel,classes:i.classes},buyPrice:4e3+i.tier*6500,maxDurability:1,color:i.color,accentColor:"#ffffff",iconType:"skillbook",description:`${i.desc}（需求：Lv.${i.reqLevel}，背包點擊即可學習）`});const wc=It;function Re(i){const e=It[i];if(!e)throw new Error(`Unknown item template: ${i}`);return e}function iv(i){return Object.values(It).filter(e=>e.category==="skillbook"&&e.classes?.includes(i))}function sv(i){const e=[It.pot_hp_small,It.pot_hp_large,It.pot_mp_small,It.pot_mp_large,It.jewel_bless,It.jewel_soul,It.jewel_life,It.jewel_chaos,It.jewel_creation,It.mat_loch_feather,It.shd_round,It.acc_neck_lightning,It.acc_ring_ice],t=Object.values(It).filter(n=>n.classes?.includes(i)&&(n.category==="weapon"||n.category==="armor")&&!n.isChaosWeapon&&n.tier<=3);return[...e,...t]}function av(i){const e=i<15?1:i<35?2:i<65?3:i<105?4:i<165?5:i<245?6:8,t=Math.max(1,e-2);return Object.values(It).filter(n=>(n.category==="weapon"||n.category==="armor"||n.category==="accessory")&&!n.isChaosWeapon&&n.tier>=t&&n.tier<=e)}let Ec=1;function ov(){return Ec+=1,`it_${Date.now().toString(36)}_${Ec.toString(36)}`}function Ha(i){const e=Re(i);return e.category==="weapon"||e.slot==="necklace"?"weapon":e.category==="armor"||e.slot==="ring1"||e.slot==="ring2"?"armor":null}function tu(i,e,t=Math.random){const n=i==="weapon"?[...Xg]:[...Yg];let s=e;if(s===void 0){const a=t();a<.62?s=1:a<.9?s=2:s=3}s=Math.max(1,Math.min(3,s));for(let a=n.length-1;a>0;a--){const o=Math.floor(t()*(a+1)),r=n[a];n[a]=n[o],n[o]=r}return n.slice(0,s)}function Be(i,e={}){const t=Re(i);return{uid:ov(),templateId:i,quantity:e.quantity??1,enhanceLevel:e.enhanceLevel??0,optionLevel:e.optionLevel??0,hasLuck:e.hasLuck??!1,hasSkill:e.hasSkill??!1,excellentAffixes:e.excellentAffixes??[],durability:t.maxDurability,maxDurability:t.maxDurability}}function rv(i){const e=Re(i.templateId);return e.category==="box"?{color:"#facc15",strength:2.6}:e.category==="quest"?{color:"#f59e0b",strength:2.4}:e.category==="material"?{color:"#38bdf8",strength:2.2}:e.category==="skillbook"?{color:"#06b6d4",strength:2}:e.category==="ticket"?{color:"#c084fc",strength:1.9}:e.category==="jewel"?{color:"#e879f9",strength:2}:i.excellentAffixes.length>0?{color:"#22c55e",strength:2.2}:i.enhanceLevel>=3||i.hasLuck?{color:"#38bdf8",strength:1.3}:e.category==="weapon"||e.category==="armor"||e.category==="accessory"?{color:"#94a3b8",strength:.7}:{color:"#ef4444",strength:0}}function lv(i,e,t,n=Math.random){const s=[],a=i.zenMin+Math.floor(n()*(i.zenMax-i.zenMin+1)),o=Math.max(1,Math.round(a*(1+t)));if(s.push({zen:o,beamColor:"#facc15",beamStrength:0,label:`${o.toLocaleString()} Zen`}),(i.isGolden||i.isWorldBoss)&&i.kundunBoxTier){const c=`box_kundun_${i.kundunBoxTier}`,p=Be(c),v=Re(c);if(s.push({item:p,beamColor:"#facc15",beamStrength:2.6,label:`🎁 ${v.name}`}),i.isWorldBoss){const m=i.kundunBoxTier>=5?"mat_condor_feather":i.kundunBoxTier>=4?"mat_loch_feather":"jewel_creation",g=Be(m),_=Re(m);s.push({item:g,beamColor:"#f59e0b",beamStrength:2.5,label:`👑 ${_.name}`})}}if(!i.isObjective&&n()<(i.isBoss?.35:.08)){const c=i.level>=220?5:i.level>=140?4:i.level>=75?3:i.level>=35?2:1,p=n()<.5,v=p?c===1?"ticket_blood_castle":`ticket_bc_${c}`:c===1?"ticket_devil_square":`ticket_ds_${c}`,m=Be(v),g=Re(v);s.push({item:m,beamColor:p?"#f43f5e":"#c084fc",beamStrength:1.9,label:`🎫 ${g.name}`})}const r=gt[e.classId],l=(e.classChange.questStage==="job2_active"||e.level>=150&&e.jobTier===0&&r.hasSecondJob)&&e.classChange.tokenCount<3,d=(e.classChange.questStage==="job3_active"||e.level>=400&&e.jobTier<2)&&e.classChange.tokenCount<5;if(l&&i.level>=25&&n()<(i.isBoss?.9:.4)){const c=Be("token_job2");s.push({item:c,beamColor:"#f59e0b",beamStrength:2.2,label:"帝王之書殘頁"})}else if(d&&i.level>=80&&n()<(i.isBoss?.9:.35)){const c=Be("token_job3");s.push({item:c,beamColor:"#a855f7",beamStrength:2.4,label:"天魔神魂結晶"})}if(i.level>=100&&n()<(i.isBoss?.45:.06)){const c=Be("mat_condor_feather");s.push({item:c,beamColor:"#f59e0b",beamStrength:2.3,label:"神鷹之羽"})}else if(i.level>=50&&n()<(i.isBoss?.45:.08)){const c=Be("mat_loch_feather");s.push({item:c,beamColor:"#38bdf8",beamStrength:2.2,label:"洛克之羽"})}const f=i.isBoss?.55:.14;if(n()<f){const c=iv(e.classId).filter(p=>p.req.level<=Math.max(25,i.level+25));if(c.length>0){const p=c.filter(_=>_.teachesSkillId&&!e.learnedSkills.includes(_.teachesSkillId)),v=p.length>0?p:c,m=v[Math.floor(n()*v.length)],g=Be(m.id);s.push({item:g,beamColor:"#06b6d4",beamStrength:2,label:`📖 ${m.name}`})}}if(n()<.22){const c=n()<.62,p=i.level>=35,v=c?p?"pot_hp_large":"pot_hp_small":p?"pot_mp_large":"pot_mp_small",m=Be(v,{quantity:1+Math.floor(n()*2)}),g=Re(v);s.push({item:m,beamColor:g.color,beamStrength:0,label:g.name})}const h=i.isBoss?.55:.09;if(n()<h){const c=n(),p=c<.36?"jewel_bless":c<.64?"jewel_soul":c<.82?"jewel_life":c<.95?"jewel_chaos":"jewel_creation",v=Be(p),m=Re(p);s.push({item:v,beamColor:"#e879f9",beamStrength:2.1,label:m.name})}const u=i.isBoss?.95:.26;if(n()<u){const c=av(i.level);if(c.length>0){const p=c.filter(B=>!B.classes||B.classes.includes(e.classId)),v=p.length>0&&n()<.68?p:c,m=v[Math.floor(n()*v.length)],g=Ha(m.id),_=i.isBoss?.68:.28,y=g!==null&&n()<_,x=y&&g?tu(g,void 0,n):[],M=n()<(y?.48:.3),w=!!m.weaponSkillId&&n()<(y?.72:.5),b=n(),S=b<.15?8:b<.4?4:0,L=n(),k=L<.08?3:L<.22?2:L<.42?1:0,P=Be(m.id,{enhanceLevel:k,optionLevel:S,hasLuck:M,hasSkill:w,excellentAffixes:x}),R=rv(P),D=x.length>0?"卓越 ":"",C=k>0?` +${k}`:"";s.push({item:P,beamColor:R.color,beamStrength:R.strength,label:`${D}${m.name}${C}`})}}return s}function Li(i){return Math.max(1,Math.min(3,i))*24}function vt(i,e){const t=Re(e.templateId);if(t.category==="jewel"||t.category==="potion"||t.category==="quest"||t.category==="material"||t.category==="skillbook"||t.category==="ticket"||t.category==="box"){const a=i.inventory.find(o=>o.templateId===e.templateId);if(a)return a.quantity+=e.quantity,!0}const s=Li(i.storagePagesUnlocked);return i.inventory.length>=s?!1:(i.inventory.push(e),!0)}function cv(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967295)}function Ji(i,e,t,n,s,a){const o=cv(i),r=[];let l=0;for(;r.length<n&&l<n*12;){l++;const d=110+o()*(e-220),f=110+o()*(t-220);let h=!1;for(const c of a){const p=d-c.x,v=f-c.y;if(p*p+v*v<c.r*c.r){h=!0;break}}if(h)continue;for(const c of r){const p=d-c.x,v=f-c.y;if(p*p+v*v<9025){h=!0;break}}if(h)continue;const u=s[Math.floor(o()*s.length)];r.push({x:Math.round(d),y:Math.round(f),radius:u==="house"?38:u==="pillar"||u==="statue"?24:20+Math.round(o()*10),kind:u,scale:.85+o()*.45,variant:Math.floor(o()*4)})}return r}const Tc=[{id:"lor_spider",name:"城南幼蛛點",x:1120,y:1220,radius:190,monsterIds:["spider","budge_dragon"],count:8},{id:"lor_dragon",name:"東郊幼龍林",x:1620,y:980,radius:210,monsterIds:["budge_dragon","bull_fighter"],count:9},{id:"lor_bull",name:"西荒蠻牛營",x:560,y:1180,radius:210,monsterIds:["bull_fighter"],count:8},{id:"lor_skel",name:"北門骷髏墓地",x:1100,y:420,radius:220,monsterIds:["skeleton_warrior","bull_fighter"],count:9}],Ac=[{id:"dev_yeti",name:"冰原雪人點",x:1580,y:1140,radius:220,monsterIds:["snow_yeti"],count:9},{id:"dev_elite",name:"雪人王巢穴",x:640,y:560,radius:220,monsterIds:["snow_yeti","elite_yeti"],count:9},{id:"dev_queen",name:"冰后王座",x:1680,y:460,radius:210,monsterIds:["elite_yeti","ice_queen"],count:6,isBossSpot:!0}],Cc=[{id:"dun_f1",name:"一層・毒牛迴廊",x:660,y:1260,radius:210,monsterIds:["poison_bull"],count:9},{id:"dun_f2",name:"二層・骷髏祭壇",x:1480,y:1020,radius:220,monsterIds:["poison_bull","dark_skeleton"],count:10},{id:"dun_f3",name:"三層・戈登深淵",x:1560,y:440,radius:220,monsterIds:["dark_skeleton","gorgon"],count:6,isBossSpot:!0}],Rc=[{id:"atl_baha",name:"珊瑚礁・巴哈姆特",x:1240,y:1260,radius:220,monsterIds:["bahamut"],count:9},{id:"atl_valk",name:"深海神殿・小銀弓",x:1680,y:920,radius:230,monsterIds:["bahamut","silver_valkyrie"],count:10},{id:"atl_hydra",name:"海魔希特拉海溝",x:680,y:560,radius:230,monsterIds:["silver_valkyrie","sea_hydra"],count:7,isBossSpot:!0},{id:"atl_nine",name:"九頭蛇王座",x:1580,y:400,radius:230,monsterIds:["sea_hydra","nine_head_hydra"],count:5,isBossSpot:!0}],Ic=[{id:"lt_low",name:"高塔下層・死騎走廊",x:1240,y:1240,radius:220,monsterIds:["death_knight"],count:9},{id:"lt_mid",name:"高塔中層・死靈大廳",x:660,y:740,radius:230,monsterIds:["death_knight","cursed_wizard"],count:10},{id:"lt_top",name:"七層・巴洛克殿堂",x:1620,y:440,radius:230,monsterIds:["cursed_wizard","balrog"],count:6,isBossSpot:!0}],Pc=[{id:"ica_blue",name:"雲端藍龍群島",x:1260,y:1200,radius:230,monsterIds:["drakan"],count:9},{id:"ica_red",name:"烈焰雲海・赤炎飛龍",x:660,y:660,radius:230,monsterIds:["drakan","red_drakan"],count:9},{id:"ica_phoenix",name:"天魔菲尼斯聖域",x:1620,y:440,radius:240,monsterIds:["red_drakan","phoenix_of_darkness"],count:6,isBossSpot:!0}],cn={lorencia:{id:"lorencia",name:"勇者大陸",subtitle:"Lorencia · 奇蹟起點 (Lv.1+)",biome:"grass_fortress",width:2200,height:1700,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:980,spawnY:920,safeZone:{x:980,y:920,radius:230},portals:[{id:"p_lor_devias",x:180,y:340,radius:46,targetMap:"devias",targetX:460,targetY:1320,label:"冰風谷 (Lv.15)"},{id:"p_lor_dungeon",x:1100,y:140,radius:46,targetMap:"dungeon",targetX:340,targetY:1380,label:"地下城 (Lv.20)"},{id:"p_lor_atlans",x:2020,y:1380,radius:46,targetMap:"atlans",targetX:420,targetY:1340,label:"亞特蘭蒂斯 (Lv.60)"}],npcs:[{id:"npc_hans",name:"鐵匠漢斯",title:"裝備修理 / 商店",role:"blacksmith",x:890,y:860,color:"#f97316"},{id:"npc_liam",name:"酒館利亞",title:"藥水 / 寶石商",role:"shop",x:1070,y:865,color:"#38bdf8"},{id:"npc_goblin",name:"瑪雅哥布林",title:"瑪雅合成爐 (翅膀/寵物/+15)",role:"chaos_goblin",x:980,y:805,color:"#facc15"}],spots:Tc,obstacles:Ji(101,2200,1700,54,["tree","rock","pillar","house"],[{x:980,y:920,r:280},{x:180,y:340,r:120},{x:1100,y:140,r:120},{x:2020,y:1380,r:120},...Tc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#2d4727",groundAlt:"#243a20",groundAccent:"#3d5e34",pathColor:"#6d5d4b",fogColor:"rgba(18, 32, 22, 0.22)",ambientTint:"rgba(255, 220, 150, 0.04)"}},devias:{id:"devias",name:"冰風谷",subtitle:"Devias · 轉職聖殿 (Lv.15+)",biome:"snow_village",width:2200,height:1700,walkReqLevel:15,warpReqLevel:15,warpCost:2e3,spawnX:520,spawnY:1240,safeZone:{x:520,y:1240,radius:240},portals:[{id:"p_dev_lor",x:220,y:1460,radius:46,targetMap:"lorencia",targetX:260,targetY:420,label:"返回勇者大陸"},{id:"p_dev_lt",x:2020,y:240,radius:46,targetMap:"losttower",targetX:420,targetY:1360,label:"失落之塔 (Lv.80)"}],npcs:[{id:"npc_sebina",name:"祭司賽維娜",title:"二轉 / 三轉轉職",role:"priestess",x:520,y:1130,color:"#a855f7"},{id:"npc_dev_shop",name:"冰原商人",title:"補給 / 修理",role:"shop",x:645,y:1205,color:"#38bdf8"}],spots:Ac,obstacles:Ji(202,2200,1700,56,["pine","rock","crystal","house"],[{x:520,y:1240,r:280},{x:220,y:1460,r:120},{x:2020,y:240,r:120},...Ac.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#9ec5d8",groundAlt:"#82b0c9",groundAccent:"#d6edf8",pathColor:"#667f92",fogColor:"rgba(186, 230, 253, 0.16)",ambientTint:"rgba(56, 189, 248, 0.08)"}},dungeon:{id:"dungeon",name:"地下城",subtitle:"Dungeon · 三層古墓 (Lv.20+)",biome:"dungeon_crypt",width:2200,height:1700,walkReqLevel:20,warpReqLevel:20,warpCost:3500,spawnX:380,spawnY:1340,safeZone:{x:380,y:1340,radius:190},portals:[{id:"p_dun_lor",x:220,y:1500,radius:46,targetMap:"lorencia",targetX:1100,targetY:260,label:"返回勇者大陸"}],npcs:[{id:"npc_dun_shop",name:"地城行商",title:"補給 / 修理",role:"shop",x:420,y:1270,color:"#f59e0b"}],spots:Cc,obstacles:Ji(303,2200,1700,58,["pillar","brazier","rock","statue"],[{x:380,y:1340,r:240},{x:220,y:1500,r:120},...Cc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#26232d",groundAlt:"#1c1923",groundAccent:"#393245",pathColor:"#4a3d52",fogColor:"rgba(15, 10, 22, 0.34)",ambientTint:"rgba(168, 85, 247, 0.06)"}},atlans:{id:"atlans",name:"亞特蘭蒂斯",subtitle:"Atlans · 深海遺跡 (Lv.60走 / Lv.70傳)",biome:"atlans_sea",width:2200,height:1700,walkReqLevel:60,warpReqLevel:70,warpCost:12e3,spawnX:460,spawnY:1300,safeZone:{x:460,y:1300,radius:220},portals:[{id:"p_atl_lor",x:220,y:1480,radius:46,targetMap:"lorencia",targetX:1900,targetY:1350,label:"返回勇者大陸"},{id:"p_atl_lt",x:2020,y:260,radius:46,targetMap:"losttower",targetX:460,targetY:1340,label:"失落之塔 (Lv.80)"}],npcs:[{id:"npc_atl_shop",name:"海神祭司",title:"深海補給 / 修理",role:"shop",x:520,y:1220,color:"#22d3ee"}],spots:Rc,obstacles:Ji(404,2200,1700,64,["coral","crystal","pillar","rock"],[{x:460,y:1300,r:260},{x:220,y:1480,r:120},{x:2020,y:260,r:120},...Rc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#0a3347",groundAlt:"#072738",groundAccent:"#135570",pathColor:"#1a6882",fogColor:"rgba(6, 52, 76, 0.28)",ambientTint:"rgba(34, 211, 238, 0.14)"}},losttower:{id:"losttower",name:"失落之塔",subtitle:"Lost Tower · 七層魔塔 (Lv.80+)",biome:"lost_tower",width:2200,height:1700,walkReqLevel:80,warpReqLevel:80,warpCost:22e3,spawnX:460,spawnY:1340,safeZone:{x:460,y:1340,radius:210},portals:[{id:"p_lt_dev",x:220,y:1480,radius:46,targetMap:"devias",targetX:1900,targetY:320,label:"返回冰風谷"},{id:"p_lt_ica",x:2e3,y:220,radius:46,targetMap:"icarus",targetX:440,targetY:1320,label:"天空之城 (需翅膀)"}],npcs:[{id:"npc_lt_shop",name:"守塔法師",title:"高塔補給 / 修理",role:"shop",x:520,y:1265,color:"#f43f5e"}],spots:Ic,obstacles:Ji(505,2200,1700,58,["pillar","brazier","statue","crystal"],[{x:460,y:1340,r:250},{x:220,y:1480,r:120},{x:2e3,y:220,r:120},...Ic.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#1d1c29",groundAlt:"#14131d",groundAccent:"#302b42",pathColor:"#45344f",fogColor:"rgba(18, 12, 28, 0.34)",ambientTint:"rgba(239, 68, 68, 0.08)"}},icarus:{id:"icarus",name:"天空之城",subtitle:"Icarus · 雲海聖域 (需裝備翅膀)",biome:"icarus_sky",width:2200,height:1700,walkReqLevel:120,warpReqLevel:120,warpCost:45e3,requiresWings:!0,spawnX:460,spawnY:1320,safeZone:{x:460,y:1320,radius:220},portals:[{id:"p_ica_lt",x:220,y:1480,radius:46,targetMap:"losttower",targetX:1880,targetY:320,label:"返回失落之塔"}],npcs:[{id:"npc_ica_shop",name:"雲端翼使",title:"聖域補給 / 修理",role:"shop",x:525,y:1245,color:"#fde047"}],spots:Pc,obstacles:Ji(606,2200,1700,50,["crystal","pillar","statue"],[{x:460,y:1320,r:260},{x:220,y:1480,r:120},...Pc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#1e3a5f",groundAlt:"#152a47",groundAccent:"#38bdf8",pathColor:"#60a5fa",fogColor:"rgba(56, 189, 248, 0.16)",ambientTint:"rgba(250, 204, 21, 0.09)"}},blood_castle:{id:"blood_castle",name:"血色城堡",subtitle:"Blood Castle · 破城門 → 清怪 → 碎雕像 → 交大天使武器",biome:"blood_castle",width:1200,height:1800,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:600,spawnY:1470,safeZone:{x:600,y:1570,radius:135},portals:[],npcs:[{id:"npc_archangel",name:"大天使使者",title:"交付大天使武器 / 血色城堡守護者",role:"archangel",x:600,y:1555,color:"#fef08a"}],spots:[],obstacles:[{x:430,y:1380,radius:22,kind:"brazier",scale:1.05,variant:0},{x:770,y:1380,radius:22,kind:"brazier",scale:1.05,variant:1},{x:430,y:1200,radius:22,kind:"pillar",scale:1.15,variant:2},{x:770,y:1200,radius:22,kind:"pillar",scale:1.15,variant:3},{x:430,y:1020,radius:24,kind:"brazier",scale:1.2,variant:0},{x:770,y:1020,radius:24,kind:"brazier",scale:1.2,variant:1},{x:420,y:840,radius:24,kind:"pillar",scale:1.2,variant:0},{x:780,y:840,radius:24,kind:"pillar",scale:1.2,variant:1},{x:420,y:640,radius:24,kind:"brazier",scale:1.15,variant:2},{x:780,y:640,radius:24,kind:"brazier",scale:1.15,variant:3},{x:440,y:420,radius:24,kind:"pillar",scale:1.25,variant:1},{x:760,y:420,radius:24,kind:"pillar",scale:1.25,variant:2}],palette:{groundBase:"#2a1216",groundAlt:"#1b0b0e",groundAccent:"#7f1d1d",pathColor:"#4a252a",fogColor:"rgba(55, 10, 18, 0.35)",ambientTint:"rgba(244, 63, 94, 0.14)"}},devil_square:{id:"devil_square",name:"惡魔廣場",subtitle:"Devil Square · 限時多波次激戰與積分排名",biome:"devil_square",width:1400,height:1400,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:700,spawnY:820,safeZone:{x:0,y:0,radius:0},portals:[],npcs:[],spots:[],obstacles:Array.from({length:8},(i,e)=>{const t=e/8*Math.PI*2+Math.PI/8;return{x:Math.round(700+Math.cos(t)*445),y:Math.round(700+Math.sin(t)*445),radius:26,kind:e%2===0?"brazier":"statue",scale:1.25,variant:e%4}}),palette:{groundBase:"#1d1024",groundAlt:"#120918",groundAccent:"#581c87",pathColor:"#3b1745",fogColor:"rgba(30, 8, 42, 0.36)",ambientTint:"rgba(168, 85, 247, 0.14)"}},chaos_castle:{id:"chaos_castle",name:"混沌城堡",subtitle:"Chaos Castle · 空中高台多方混戰與地板崩落縮圈（本機模擬）",biome:"chaos_castle",width:1400,height:1400,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:700,spawnY:840,safeZone:{x:0,y:0,radius:0},portals:[],npcs:[],spots:[],obstacles:[],palette:{groundBase:"#27171c",groundAlt:"#140a0e",groundAccent:"#991b1b",pathColor:"#4b232a",fogColor:"rgba(42, 8, 16, 0.42)",ambientTint:"rgba(249, 115, 22, 0.16)"}},illusion_temple:{id:"illusion_temple",name:"幻影寺院",subtitle:"Illusion Temple · 3v3 雙陣營本機模擬奪旗運送聖物",biome:"illusion_temple",width:1600,height:1100,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:320,spawnY:550,safeZone:{x:0,y:0,radius:0},portals:[],npcs:[],spots:[],obstacles:[{x:560,y:310,radius:24,kind:"pillar",scale:1.2,variant:0},{x:560,y:790,radius:24,kind:"pillar",scale:1.2,variant:1},{x:1040,y:310,radius:24,kind:"pillar",scale:1.2,variant:2},{x:1040,y:790,radius:24,kind:"pillar",scale:1.2,variant:3},{x:800,y:240,radius:22,kind:"crystal",scale:1.15,variant:0},{x:800,y:860,radius:22,kind:"crystal",scale:1.15,variant:1}],palette:{groundBase:"#112238",groundAlt:"#091424",groundAccent:"#1d4ed8",pathColor:"#1e3a5f",fogColor:"rgba(12, 24, 52, 0.34)",ambientTint:"rgba(56, 189, 248, 0.16)"}}},dv=["lorencia","devias","dungeon","atlans","losttower","icarus"];function kc(i){return cn[i]}function uv(){return{zen:!0,materials:!0,skillbooks:!0,normalEquip:!0,excellentEquip:!0,luckOptionEquip:!0,potions:!0}}function hv(){return{enabled:!1,mode:"on_pickup",bagThresholdPct:.8,sellNormalWhite:!0,sellLowTierEquip:!1,maxSellTier:2,sellNoLuckNoOptOnly:!0,protectRareItems:!0}}function nu(){return{autoHunt:!1,autoPotion:!0,hpThreshold:.65,mpThreshold:.35,autoLoot:!0,autoBuff:!0,lootFilter:uv(),autoSell:hv()}}function xa(i,e,t){return Math.max(e,Math.min(t,i))}function iu(i){const e=nu();if(!i||typeof i!="object")return e;const t=i.lootFilter&&typeof i.lootFilter=="object"?i.lootFilter:{},n=i.autoSell&&typeof i.autoSell=="object"?i.autoSell:{};return{autoHunt:typeof i.autoHunt=="boolean"?i.autoHunt:e.autoHunt,autoPotion:typeof i.autoPotion=="boolean"?i.autoPotion:e.autoPotion,hpThreshold:typeof i.hpThreshold=="number"&&Number.isFinite(i.hpThreshold)?xa(i.hpThreshold,.1,.9):e.hpThreshold,mpThreshold:typeof i.mpThreshold=="number"&&Number.isFinite(i.mpThreshold)?xa(i.mpThreshold,.1,.9):e.mpThreshold,autoLoot:typeof i.autoLoot=="boolean"?i.autoLoot:e.autoLoot,autoBuff:typeof i.autoBuff=="boolean"?i.autoBuff:e.autoBuff,lootFilter:{zen:typeof t.zen=="boolean"?t.zen:e.lootFilter.zen,materials:typeof t.materials=="boolean"?t.materials:e.lootFilter.materials,skillbooks:typeof t.skillbooks=="boolean"?t.skillbooks:e.lootFilter.skillbooks,normalEquip:typeof t.normalEquip=="boolean"?t.normalEquip:e.lootFilter.normalEquip,excellentEquip:typeof t.excellentEquip=="boolean"?t.excellentEquip:e.lootFilter.excellentEquip,luckOptionEquip:typeof t.luckOptionEquip=="boolean"?t.luckOptionEquip:e.lootFilter.luckOptionEquip,potions:typeof t.potions=="boolean"?t.potions:e.lootFilter.potions},autoSell:{enabled:typeof n.enabled=="boolean"?n.enabled:e.autoSell.enabled,mode:n.mode==="on_pickup"||n.mode==="bag_threshold"?n.mode:e.autoSell.mode,bagThresholdPct:typeof n.bagThresholdPct=="number"&&Number.isFinite(n.bagThresholdPct)?xa(n.bagThresholdPct,.5,.95):e.autoSell.bagThresholdPct,sellNormalWhite:typeof n.sellNormalWhite=="boolean"?n.sellNormalWhite:e.autoSell.sellNormalWhite,sellLowTierEquip:typeof n.sellLowTierEquip=="boolean"?n.sellLowTierEquip:e.autoSell.sellLowTierEquip,maxSellTier:typeof n.maxSellTier=="number"&&Number.isFinite(n.maxSellTier)?Math.round(xa(n.maxSellTier,1,5)):e.autoSell.maxSellTier,sellNoLuckNoOptOnly:typeof n.sellNoLuckNoOptOnly=="boolean"?n.sellNoLuckNoOptOnly:e.autoSell.sellNoLuckNoOptOnly,protectRareItems:typeof n.protectRareItems=="boolean"?n.protectRareItems:e.autoSell.protectRareItems}}}function ol(i){const e=Re(i.templateId);return e.category==="quest"?0:Math.max(20,Math.round(e.buyPrice*.35*(1+i.enhanceLevel*.2+i.excellentAffixes.length*.5)*Math.max(1,i.quantity)))}function fv(i){if(i.zen&&i.zen>0)return"zen";if(!i.item)return null;const e=i.item;if(e.templateId==="quest_archangel_weapon")return"special";switch(Re(e.templateId).category){case"jewel":case"material":case"box":case"quest":case"ticket":return"materials";case"skillbook":return"skillbooks";case"potion":return"potions";case"wings":case"pet":return"special";case"weapon":case"armor":case"accessory":return e.excellentAffixes.length>0?"excellentEquip":e.hasLuck||e.optionLevel>0?"luckOptionEquip":"normalEquip";default:return null}}function pv(i){return su(i)?i.excellentAffixes.length===0:!1}function ko(i,e){if(!e.autoLoot)return!1;const t=fv(i);return t?t==="special"?!0:i.item&&pv(i.item)?e.lootFilter.normalEquip?t==="luckOptionEquip"?!!e.lootFilter.luckOptionEquip:!0:!1:!!e.lootFilter[t]:!1}function mv(i){const e=Re(i.templateId);return!!(e.category==="jewel"||e.category==="material"||e.category==="skillbook"||e.category==="box"||e.category==="ticket"||e.category==="quest"||e.category==="potion"||e.category==="wings"||e.category==="pet"||e.isChaosWeapon)}function gv(i,e){if(mv(i))return!0;const t=Re(i.templateId);return!!(e.protectRareItems&&(i.excellentAffixes.length>0||t.tier>=6||i.enhanceLevel>=7))}function su(i){const e=Re(i.templateId);return e.category==="weapon"||e.category==="armor"||e.category==="accessory"}function Fs(i,e){if(!e.enabled||!su(i)||gv(i,e))return!1;const t=Re(i.templateId),n=i.excellentAffixes.length>0,s=i.hasLuck||i.optionLevel>0;return n?!1:e.sellNormalWhite&&!s?!0:e.sellLowTierEquip&&t.tier<=e.maxSellTier?!(e.sellNoLuckNoOptOnly&&s):!1}function vv(i){const e=Re(i.templateId);return e.category==="jewel"||e.category==="potion"||e.category==="quest"||e.category==="material"||e.category==="skillbook"||e.category==="ticket"||e.category==="box"}function _v(i,e=i.autoSettings.autoSell){if(!e.enabled)return!1;const t=Li(i.storagePagesUnlocked);return i.inventory.length/Math.max(1,t)>=e.bagThresholdPct}function Lc(i,e){if(e.zen&&e.zen>0)return!0;if(!e.item)return!1;const t=i.autoSettings.autoSell;if(t.enabled&&t.mode==="on_pickup"&&Fs(e.item,t)||vv(e.item)&&i.inventory.some(s=>s.templateId===e.item.templateId))return!0;const n=Li(i.storagePagesUnlocked);return!!(i.inventory.length<n||t.enabled&&t.mode==="bag_threshold"&&i.inventory.some(s=>Fs(s,t)))}function xv(i,e=i.autoSettings.autoSell){if(!e.enabled)return{soldCount:0,earnedZen:0,soldItemNames:[]};let t=0,n=0;const s=[];for(let a=i.inventory.length-1;a>=0;a--){const o=i.inventory[a];if(Fs(o,e)){const r=ol(o),l=Re(o.templateId);i.inventory.splice(a,1),n+=r,t+=1,s.push(l.name)}}return n>0&&(i.zen+=n),{soldCount:t,earnedZen:n,soldItemNames:s}}function yv(i,e){const t=[],n=e.req;return n.classes&&!n.classes.includes(i.classId)&&t.push("職業不符"),i.level<n.level&&t.push(`等級需 ${n.level}`),n.str&&i.stats.str<n.str&&t.push(`力量需 ${n.str}`),n.agi&&i.stats.agi<n.agi&&t.push(`敏捷需 ${n.agi}`),n.ene&&i.stats.ene<n.ene&&t.push(`智力需 ${n.ene}`),n.cmd&&i.stats.cmd<n.cmd&&t.push(`統率需 ${n.cmd}`),{met:t.length===0,missing:t}}function Ia(i,e){const t=[];return e.classes.includes(i.classId)||t.push("非本職業技能"),i.level<e.reqLevel&&t.push(`等級需 ${e.reqLevel}`),e.reqStr&&i.stats.str<e.reqStr&&t.push(`力量需 ${e.reqStr}`),e.reqAgi&&i.stats.agi<e.reqAgi&&t.push(`敏捷需 ${e.reqAgi}`),e.reqEne&&i.stats.ene<e.reqEne&&t.push(`智力需 ${e.reqEne}`),e.reqCmd&&i.stats.cmd<e.reqCmd&&t.push(`統率需 ${e.reqCmd}`),{met:t.length===0,missing:t}}function Dc(i,e){let t=0;for(let n=1;n<=i;n++)n<=9?t+=e?3:2:t+=e?4+(n-9)*2:3+(n-9);return t}function Bs(i){const e=Re(i.templateId),t=i.excellentAffixes.length>0?1.15:1,n=Dc(i.enhanceLevel,!0),s=Dc(i.enhanceLevel,!1),a=e.baseAtkMin?Math.round(e.baseAtkMin*t)+n+i.optionLevel:0,o=e.baseAtkMax?Math.round(e.baseAtkMax*t)+n+i.optionLevel:0,r=e.baseMagicPct?Math.round(e.baseMagicPct*t)+i.enhanceLevel*4+i.optionLevel:0,l=e.baseDef?Math.round(e.baseDef*t)+s+Math.round(i.optionLevel*.75):0;return{atkMin:a,atkMax:o,magicPct:r,defense:l}}function bv(i){const e=i.equipment.mainHand;return!e||!e.hasSkill?null:Re(e.templateId).weaponSkillId??null}function au(i){return!!i.equipment.wings}function ou(i){const e=i.equipment.pet;return e?Re(e.templateId):null}function rl(i){return au(i)?!0:!!ou(i)?.petCanFlyIcarus}function Dr(i,e=[]){const t=gt[i.classId],{str:n,agi:s,vit:a,ene:o,cmd:r}=i.stats,l=i.level;let d=0,f=0,h=0,u=0,c=0,p=0,v=20;switch(i.classId){case"dk":d=Math.floor(n/5.5),f=Math.floor(n/3.8),h=Math.floor(o/9),u=Math.floor(o/6),c=Math.floor(s/3),p=Math.floor(s/3),v+=Math.floor(s/14);break;case"dw":d=Math.floor(n/8),f=Math.floor(n/5.5),h=Math.floor(o/4.8),u=Math.floor(o/3.2),c=Math.floor(s/4),p=Math.floor(s/3),v+=Math.floor(s/16);break;case"fe":d=Math.floor(s/5.2+n/12),f=Math.floor(s/3.6+n/8),h=Math.floor(o/6),u=Math.floor(o/4),c=Math.floor(s/4.2),p=Math.floor(s/2.5),v+=Math.floor(s/12);break;case"mg":d=Math.floor(n/5.2+o/11),f=Math.floor(n/3.6+o/7.5),h=Math.floor(o/5),u=Math.floor(o/3.4),c=Math.floor(s/3.5),p=Math.floor(s/3),v+=Math.floor(s/13);break;case"dl":d=Math.floor(n/5.6+o/12+r/14),f=Math.floor(n/3.9+o/8+r/10),h=Math.floor(o/6+r/10),u=Math.floor(o/4+r/7),c=Math.floor(s/3.8),p=Math.floor(s/3),v+=Math.floor(s/14);break}let m=Math.round(t.baseHp+(l-1)*t.hpPerLevel+a*t.hpPerVit),g=Math.round(t.baseMp+(l-1)*t.mpPerLevel+o*t.mpPerEne);i.jobTier>=1&&(m=Math.round(m*1.12),d=Math.round(d*1.08),f=Math.round(f*1.08),h=Math.round(h*1.08),u=Math.round(u*1.08)),i.jobTier>=2&&(m=Math.round(m*1.18),d=Math.round(d*1.14),f=Math.round(f*1.14),h=Math.round(h*1.14),u=Math.round(u*1.14));let _=.05+(i.classId==="dl"?Math.min(.15,r*5e-4):0),y=.02,x=0,M=0,w=0,b=0,S=0,L=0,k=0,P=0,R=0,D=0,C=0,B=0,H=0,F=0,Z=0,$=0;const Y={},ee=Object.keys(i.equipment);for(const ne of ee){const me=i.equipment[ne];if(!me)continue;const ve=Re(me.templateId),re=Bs(me);d+=re.atkMin,f+=re.atkMax,$+=re.magicPct,c+=re.defense,ve.baseSpeed&&(v+=Math.floor(ve.baseSpeed*.4)),me.hasLuck&&(_+=.05),ve.wingDmgPct&&(C+=(ve.wingDmgPct+me.enhanceLevel*2)/100),ve.wingAbsorbPct&&(B+=(ve.wingAbsorbPct+me.enhanceLevel*1.5)/100),ve.petDmgPct&&(H+=ve.petDmgPct/100),ve.petAbsorbPct&&(F+=ve.petAbsorbPct/100),ve.petMoveSpeedBonus&&(Z+=ve.petMoveSpeedBonus),ve.setId&&ve.setName&&(Y[ve.setId]||(Y[ve.setId]={name:ve.setName,count:0}),Y[ve.setId].count+=1);for(const Oe of me.excellentAffixes)switch(Oe){case"exc_rate_10":y+=.1;break;case"atk_lvl_20":M+=Math.floor(l/20);break;case"atk_pct_2":x+=.02;break;case"atk_spd_7":v+=7;break;case"kill_hp":P+=1/8;break;case"kill_mp":R+=1/8;break;case"hp_pct_4":w+=.04;break;case"mp_pct_4":b+=.04;break;case"dmg_dec_4":S+=.04;break;case"reflect_5":L+=.05;break;case"def_rate_10":k+=.1;break;case"zen_40":D+=.4;break}}const Me=[];for(const ne of Object.values(Y))ne.count>=2&&(c+=14,Me.push(`${ne.name} (2件): 防禦 +14`)),ne.count>=4&&(x+=.08,w+=.08,Me.push(`${ne.name} (4件): 攻擊 +8%, 生命 +8%`)),ne.count>=5&&(y+=.06,S+=.06,Me.push(`${ne.name} (5件): 卓越一擊 +6%, 減傷 +6%`));if(i.masterBranches){const ne=i.masterBranches;ne.defense>0&&(c=Math.round(c*(1+ne.defense*.04)),w+=ne.defense*.03),ne.skill>0&&(_+=ne.skill*.02,y+=ne.skill*.015),ne.attack>0&&(x+=ne.attack*.04)}h=Math.round((h*(1+$/100)+M)*(1+x)),u=Math.round((u*(1+$/100)+M)*(1+x)),d=Math.round((d+M)*(1+x)),f=Math.round((f+M)*(1+x));for(const ne of e)if(!(ne.remaining<=0))switch(ne.type){case"atk":d+=Math.round(ne.value),f+=Math.round(ne.value*1.2),h+=Math.round(ne.value),u+=Math.round(ne.value*1.2);break;case"def":c+=Math.round(ne.value);break;case"life":w+=ne.value;break;case"barrier":S+=ne.value;break;case"crit":_+=ne.value,f+=Math.round(ne.value*180);break}m=Math.max(50,Math.round(m*(1+w))),g=Math.max(20,Math.round(g*(1+b))),p=Math.round(p*(1+k));const Pe=Math.min(2.6,Math.max(.85,.85+v*.015)),K=165+(au(i)?34:0)+Z+Math.min(30,s*.08);return{maxHp:m,maxMp:g,physAtkMin:Math.max(4,d),physAtkMax:Math.max(8,f),magicAtkMin:Math.max(4,h),magicAtkMax:Math.max(8,u),defense:Math.max(2,c),defenseRate:Math.max(5,p),attackSpeed:Pe,moveSpeed:K,critRate:Math.min(.75,_),excRate:Math.min(.75,y),damageReduction:Math.min(.75,S+B*.65+F),damageReflect:Math.min(.5,L),hpOnKillRatio:Math.min(.5,P),mpOnKillRatio:Math.min(.5,R),zenBonusRatio:D,wingDmgBonus:C,wingDmgAbsorb:B,petDmgBonus:H,petDmgAbsorb:F,petMoveSpeedBonus:Z,canFlyIcarus:rl(i),setBonusDesc:Me}}function Os(i,e=1){const t=Re(i.templateId),n=Bs(i),s=(n.atkMin+n.atkMax)*.5;let a=0;a+=s*4.2,a+=n.magicPct*3.6,a+=n.defense*3.4,t.baseSpeed&&(a+=t.baseSpeed*1.2),t.wingDmgPct&&(a+=(t.wingDmgPct+i.enhanceLevel*2)*6.5),t.wingAbsorbPct&&(a+=(t.wingAbsorbPct+i.enhanceLevel*1.5)*6),t.petDmgPct&&(a+=t.petDmgPct*6),t.petAbsorbPct&&(a+=t.petAbsorbPct*5.5),t.petMoveSpeedBonus&&(a+=t.petMoveSpeedBonus*1.8),i.hasLuck&&(a+=38),i.hasSkill&&(a+=22),a+=i.optionLevel*3.5,a+=i.enhanceLevel*8;for(const o of i.excellentAffixes)switch(o){case"exc_rate_10":a+=85;break;case"atk_lvl_20":a+=45+Math.floor(Math.max(1,e)/20)*4;break;case"atk_pct_2":a+=65;break;case"atk_spd_7":a+=60;break;case"dmg_dec_4":a+=75;break;case"hp_pct_4":case"def_rate_10":a+=65;break;case"reflect_5":a+=55;break;default:a+=48;break}return Math.round(a)}function Mv(i,e){const t=Re(e.templateId);if(!t.slot)return null;if(t.slot==="ring1"||t.slot==="ring2"){const n=i.equipment.ring1,s=i.equipment.ring2;if(n&&s){const a=Os(n,i.level),o=Os(s,i.level);return a<=o?"ring1":"ring2"}return n&&!s?"ring2":"ring1"}return t.slot}function mn(i,e=""){return i>0?`+${i}${e}`:i<0?`${i}${e}`:`0${e}`}function Sv(i,e,t,n=1){const s=Re(i.templateId),a=Bs(i),o=e?Re(e.templateId):null,r=e?Bs(e):{atkMin:0,atkMax:0,magicPct:0,defense:0},l=Os(i,n),d=e?Os(e,n):0,f=l-d,h=a.atkMin-r.atkMin,u=a.atkMax-r.atkMax,c=Math.round((a.atkMin+a.atkMax)/2-(r.atkMin+r.atkMax)/2),p=a.magicPct-r.magicPct,v=a.defense-r.defense,m=(i.hasLuck?5:0)-(e?.hasLuck?5:0),g=i.optionLevel-(e?.optionLevel??0),_=i.excellentAffixes.length-(e?.excellentAffixes.length??0),y=i.enhanceLevel-(e?.enhanceLevel??0),x=[];if(a.atkMax>0||r.atkMax>0){const D=h===u?mn(u):`${mn(h)}~${mn(u)}`;x.push({key:"atk",label:"攻擊力",candidateDisplay:`${a.atkMin}~${a.atkMax}`,equippedDisplay:e?`${r.atkMin}~${r.atkMax}`:"0",delta:c!==0?c:u,deltaText:D})}(a.magicPct>0||r.magicPct>0)&&x.push({key:"magic",label:"魔力增幅",candidateDisplay:`+${a.magicPct}%`,equippedDisplay:`+${r.magicPct}%`,delta:p,deltaText:mn(p,"%")}),(a.defense>0||r.defense>0)&&x.push({key:"defense",label:"防禦力",candidateDisplay:`+${a.defense}`,equippedDisplay:`+${r.defense}`,delta:v,deltaText:mn(v)});const M=s.wingDmgPct?s.wingDmgPct+i.enhanceLevel*2:0,w=o?.wingDmgPct&&e?o.wingDmgPct+e.enhanceLevel*2:0;if(M>0||w>0){const D=M-w;x.push({key:"wingDmg",label:"翅膀增傷",candidateDisplay:`+${M}%`,equippedDisplay:`+${w}%`,delta:D,deltaText:mn(D,"%")})}const b=s.wingAbsorbPct?s.wingAbsorbPct+Math.round(i.enhanceLevel*1.5):0,S=o?.wingAbsorbPct&&e?o.wingAbsorbPct+Math.round(e.enhanceLevel*1.5):0;if(b>0||S>0){const D=b-S;x.push({key:"wingAbs",label:"傷害吸收",candidateDisplay:`+${b}%`,equippedDisplay:`+${S}%`,delta:D,deltaText:mn(D,"%")})}const L=s.petDmgPct??0,k=o?.petDmgPct??0;if(L>0||k>0){const D=L-k;x.push({key:"petDmg",label:"寵物增傷",candidateDisplay:`+${L}%`,equippedDisplay:`+${k}%`,delta:D,deltaText:mn(D,"%")})}const P=s.petAbsorbPct??0,R=o?.petAbsorbPct??0;if(P>0||R>0){const D=P-R;x.push({key:"petAbs",label:"寵物減傷",candidateDisplay:`+${P}%`,equippedDisplay:`+${R}%`,delta:D,deltaText:mn(D,"%")})}return(s.category==="weapon"||s.category==="armor"||s.category==="accessory"||s.category==="wings")&&(x.push({key:"crit",label:"暴擊／幸運",candidateDisplay:i.hasLuck?"+5% (幸運)":"0%",equippedDisplay:e?.hasLuck?"+5% (幸運)":"0%",delta:m,deltaText:mn(m,"%")}),x.push({key:"option",label:"追加屬性",candidateDisplay:`+${i.optionLevel}`,equippedDisplay:`+${e?.optionLevel??0}`,delta:g,deltaText:mn(g)}),x.push({key:"excellent",label:"卓越詞條",candidateDisplay:`${i.excellentAffixes.length} 條`,equippedDisplay:`${e?.excellentAffixes.length??0} 條`,delta:_,deltaText:mn(_," 條")})),{slot:t,candidate:i,equipped:e,candidatePower:l,equippedPower:d,powerDelta:f,atkMinDelta:h,atkMaxDelta:u,atkAvgDelta:c,magicPctDelta:p,defenseDelta:v,critPctDelta:m,optionDelta:g,excellentCountDelta:_,enhanceDelta:y,metrics:x}}const wv="mu_miracle_save_v1",Ev=1,Tv=3e3;function Nc(i="dk",e){const t=gt[i],n=cn.lorencia,s=Be(t.starterWeaponId,{enhanceLevel:3,optionLevel:4,hasLuck:!0,hasSkill:!0,excellentAffixes:["exc_rate_10"]}),a=Be(`${t.starterSetId}_armor`,{enhanceLevel:3,optionLevel:4,hasLuck:!0,excellentAffixes:["hp_pct_4"]}),o=Be(`${t.starterSetId}_helm`,{enhanceLevel:3}),r=Be(`${t.starterSetId}_pants`,{enhanceLevel:2}),l=Be(`${t.starterSetId}_boots`,{enhanceLevel:2}),d=Be(`${t.starterSetId}_gloves`,{enhanceLevel:2}),f=Be("wing_gen1_starter",{enhanceLevel:5,hasLuck:!0}),h={name:e?.trim()||`${t.names[0]}勇者`,classId:i,jobTier:0,level:1,masterLevel:0,masterPoints:0,exp:0,zen:18e3,stats:{...t.baseStats},freeStatPoints:10,hp:t.baseHp,mp:t.baseMp,mapId:"lorencia",x:n.spawnX+120,y:n.spawnY+180,equipment:{mainHand:s,helm:o,armor:a,pants:r,gloves:d,boots:l,wings:f},inventory:[Be("pot_hp_small",{quantity:35}),Be("pot_mp_small",{quantity:35}),Be("jewel_bless",{quantity:8}),Be("jewel_soul",{quantity:5}),Be("jewel_life",{quantity:3}),Be("jewel_chaos",{quantity:3}),Be("jewel_creation",{quantity:1}),Be(t.starterSkillBookId,{quantity:1}),Be("ticket_blood_castle",{quantity:1}),Be("ticket_devil_square",{quantity:1}),Be("shd_round",{enhanceLevel:0,hasLuck:!0})],storagePagesUnlocked:1,learnedSkills:[...t.starterLearnedSkills],skillBar:[...t.starterLearnedSkills].slice(0,5),classChange:{questStage:"none",tokenCount:0,requiredTokens:0},masterBranches:{defense:0,skill:0,attack:0},autoSettings:nu(),killsTotal:0,playTimeSeconds:0},u=Dr(h);return h.hp=u.maxHp,h.mp=u.maxMp,h}function $s(i){return i==="blood_castle"||i==="devil_square"||i==="chaos_castle"||i==="illusion_temple"}function ru(){return{aiPartyMembers:[],guild:null,guildContribution:0,chaosCastleWins:0,illusionTempleWins:0,illusionTempleGoalsTotal:0,pkSim:{pkScore:0,simDuelCount:0,washKillsProgress:0},chatLog:[]}}function Av(i,e=Date.now(),t,n){const s=Array.from(new Set([...i.equipment.pet?[i.equipment.pet.templateId]:[],...i.inventory.filter(r=>r.templateId.startsWith("pet_")).map(r=>r.templateId)])),a=$s(i.mapId)?{...i,mapId:"lorencia",x:cn.lorencia.spawnX,y:cn.lorencia.spawnY}:i,o=n??ru();return{version:Ev,savedAt:e,player:a,extensions:{phase2:{chaosMachineUnlocked:!0,learnedSkillBooks:[...i.learnedSkills??[]],ownedPets:s,wingCraftHistory:0},phase3:t??{dailyQuestProgress:{},bloodCastleTierCleared:0,devilSquareBestScore:0},phase4:{...o,guildName:o.guild?.name??o.guildName,guildContribution:o.guild?.contribution??o.guildContribution??0}}}}function Cv(i){return JSON.stringify(i)}function Rv(i){if(!i)return null;try{const e=JSON.parse(i);if(!e||typeof e!="object"||typeof e.version!="number"||!e.player)return null;const t=e.player;return!t.classId||!gt[t.classId]?null:((!t.mapId||!cn[t.mapId]||$s(t.mapId))&&(t.mapId="lorencia",t.x=cn.lorencia.spawnX,t.y=cn.lorencia.spawnY),(typeof t.level!="number"||t.level<1)&&(t.level=1),t.level>400&&(t.level=400),(!t.stats||typeof t.stats.str!="number")&&(t.stats={...gt[t.classId].baseStats}),Array.isArray(t.inventory)||(t.inventory=[]),(!t.equipment||typeof t.equipment!="object")&&(t.equipment={}),(!Array.isArray(t.learnedSkills)||t.learnedSkills.length===0)&&(t.learnedSkills=[...gt[t.classId].starterLearnedSkills]),(!Array.isArray(t.skillBar)||t.skillBar.length===0)&&(t.skillBar=[...t.learnedSkills].slice(0,5)),t.masterBranches||(t.masterBranches={defense:0,skill:0,attack:0}),t.autoSettings=iu(t.autoSettings),t.classChange||(t.classChange={questStage:"none",tokenCount:0,requiredTokens:0}),typeof t.storagePagesUnlocked!="number"&&(t.storagePagesUnlocked=1),{version:e.version,savedAt:typeof e.savedAt=="number"?e.savedAt:Date.now(),player:t,extensions:e.extensions??{}})}catch{return null}}class Iv{dirty=!1;lastSavedAt;writeCount=0;storage;key;throttleMs;phase3Provider;phase4Provider;constructor(e,t=wv,n=Tv){this.storage=e,this.key=t,this.throttleMs=n,this.lastSavedAt=-n}setPhase3Provider(e){this.phase3Provider=e}setPhase4Provider(e){this.phase4Provider=e}markDirty(){this.dirty=!0}isDirty(){return this.dirty}getWriteCount(){return this.writeCount}tick(e,t=Date.now()){return!this.dirty||t-this.lastSavedAt<this.throttleMs?!1:this.flushNow(e,t)}flushNow(e,t=Date.now()){try{const n=Av(e,t,this.phase3Provider?.(),this.phase4Provider?.());return this.storage.setItem(this.key,Cv(n)),this.dirty=!1,this.lastSavedAt=t,this.writeCount+=1,!0}catch{return!1}}load(){try{return Rv(this.storage.getItem(this.key))}catch{return null}}clear(){try{this.storage.removeItem(this.key),this.dirty=!1}catch{}}}const Pv=1600,kv=1100,bn={x:250,y:550},xi={x:1350,y:550},Hn={x:800,y:550},Uc=88,Fc=58,Lv=3;function Dv(i,e,t,n,s){const a=Math.min(5,Math.max(1,Math.ceil(i.level/60))),o=Math.max(260,Math.round(e*.95+i.level*12)),r=Math.max(20,Math.round(16+i.level*2.5)),l=[{id:"blue_player",name:i.name,team:"blue",classId:i.classId,signatureSkillId:"twisting_slash",isPlayerControlled:!0,isSimulated:!1,x:320,y:550,spawnX:320,spawnY:550,facing:0,hp:e,maxHp:e,atk:r*1.15,moveSpeed:185,alive:!0,respawnTimer:0,moving:!1,animPhase:0,attackAnim:0,hitFlash:0,skillCd:0,kills:0,captures:0},{id:"blue_ai_1",name:"聖光騎士・艾德里安 [本機模擬]",team:"blue",classId:"dk",signatureSkillId:"twisting_slash",isPlayerControlled:!1,isSimulated:!0,x:360,y:430,spawnX:360,spawnY:430,facing:0,hp:Math.round(o*1.1),maxHp:Math.round(o*1.1),atk:r,moveSpeed:162,alive:!0,respawnTimer:0,moving:!1,animPhase:.8,attackAnim:0,hitFlash:0,skillCd:.6,kills:0,captures:0},{id:"blue_ai_2",name:"聖光智弓・菲奧娜 [本機模擬]",team:"blue",classId:"fe",signatureSkillId:"triple_shot",isPlayerControlled:!1,isSimulated:!0,x:360,y:670,spawnX:360,spawnY:670,facing:0,hp:o,maxHp:o,atk:r,moveSpeed:168,alive:!0,respawnTimer:0,moving:!1,animPhase:1.6,attackAnim:0,hitFlash:0,skillCd:.9,kills:0,captures:0},{id:"red_ai_1",name:"暗影魔劍・莫德雷德 [本機模擬]",team:"red",classId:"mg",signatureSkillId:"power_slash",isPlayerControlled:!1,isSimulated:!0,x:1240,y:550,spawnX:1240,spawnY:550,facing:Math.PI,hp:o,maxHp:o,atk:r*.94,moveSpeed:158,alive:!0,respawnTimer:0,moving:!1,animPhase:.4,attackAnim:0,hitFlash:0,skillCd:.7,kills:0,captures:0},{id:"red_ai_2",name:"暗影法師・維拉 [本機模擬]",team:"red",classId:"dw",signatureSkillId:"evil_spirits",isPlayerControlled:!1,isSimulated:!0,x:1220,y:430,spawnX:1220,spawnY:430,facing:Math.PI,hp:Math.round(o*.9),maxHp:Math.round(o*.9),atk:r*.95,moveSpeed:155,alive:!0,respawnTimer:0,moving:!1,animPhase:1.1,attackAnim:0,hitFlash:0,skillCd:1,kills:0,captures:0},{id:"red_ai_3",name:"暗影聖導・凱撒 [本機模擬]",team:"red",classId:"dl",signatureSkillId:"fire_burst",isPlayerControlled:!1,isSimulated:!0,x:1220,y:670,spawnX:1220,spawnY:670,facing:Math.PI,hp:Math.round(o*.95),maxHp:Math.round(o*.95),atk:r*.92,moveSpeed:156,alive:!0,respawnTimer:0,moving:!1,animPhase:1.9,attackAnim:0,hitFlash:0,skillCd:1.1,kills:0,captures:0}];return{tier:a,timeLimitSec:120,timeRemainingSec:120,elapsedSec:0,targetScore:Lv,blueScore:0,redScore:0,relic:{x:Hn.x,y:Hn.y,status:"pedestal",carrierId:null,carrierTeam:null,respawnTimer:0},fighters:l,returnMapId:$s(t)?"lorencia":t,returnX:n,returnY:s,settled:!1}}function Nv(i,e,t){const n={combatHits:[],matchEnded:!1};if(i.settled)return n;i.elapsedSec+=e,i.timeRemainingSec=Math.max(0,i.timeRemainingSec-e);const s=i.fighters.find(a=>a.id==="blue_player");s&&t&&!t.autoControlPlayer&&(s.x=t.x,s.y=t.y,s.hp=t.hp,s.maxHp=t.maxHp,s.facing=t.facing,s.alive=t.hp>0),i.relic.status==="respawning"&&(i.relic.respawnTimer-=e,i.relic.respawnTimer<=0&&(i.relic.status="pedestal",i.relic.x=Hn.x,i.relic.y=Hn.y,i.relic.carrierId=null,i.relic.carrierTeam=null));for(const a of i.fighters){if(a.hitFlash>0&&(a.hitFlash=Math.max(0,a.hitFlash-e)),a.attackAnim>0&&(a.attackAnim=Math.max(0,a.attackAnim-e)),a.skillCd>0&&(a.skillCd=Math.max(0,a.skillCd-e)),!a.alive){a.respawnTimer-=e,a.respawnTimer<=0&&(a.alive=!0,a.hp=a.maxHp,a.x=a.spawnX,a.y=a.spawnY);continue}(!a.isPlayerControlled||!!t?.autoControlPlayer)&&Uv(i,a,e,n)}if(i.relic.status==="pedestal"||i.relic.status==="dropped")for(const a of i.fighters){if(!a.alive)continue;const o=a.x-i.relic.x,r=a.y-i.relic.y;if(o*o+r*r<=Fc*Fc){i.relic.status="carried",i.relic.carrierId=a.id,i.relic.carrierTeam=a.team,n.pickedUpBy=a;break}}if(i.relic.status==="carried"&&i.relic.carrierId){const a=i.fighters.find(o=>o.id===i.relic.carrierId);if(!a||!a.alive)i.relic.status="dropped",i.relic.carrierId=null,i.relic.carrierTeam=null,n.droppedAt={x:i.relic.x,y:i.relic.y};else{i.relic.x=a.x,i.relic.y=a.y;const o=a.team==="blue"?bn:xi,r=a.x-o.x,l=a.y-o.y;r*r+l*l<=Uc*Uc&&(a.team==="blue"?i.blueScore+=1:i.redScore+=1,a.captures+=1,n.scoredTeam=a.team,n.scoredBy=a,i.relic.status="respawning",i.relic.carrierId=null,i.relic.carrierTeam=null,i.relic.x=Hn.x,i.relic.y=Hn.y,i.relic.respawnTimer=2)}}return(i.blueScore>=i.targetScore||i.redScore>=i.targetScore||i.timeRemainingSec<=0)&&(n.matchEnded=!0),n}function Uv(i,e,t,n){const s=i.relic.status==="carried"&&i.relic.carrierId===e.id,a=e.team==="blue"?bn:xi;let o=null,r=1/0,l=null;for(const m of i.fighters){if(!m.alive||m.team===e.team)continue;const g=Math.hypot(m.x-e.x,m.y-e.y);g<r&&(r=g,o=m),i.relic.status==="carried"&&i.relic.carrierId===m.id&&(l=m)}const d=e.classId==="fe"||e.classId==="dw"?195:88,f=l&&Math.hypot(l.x-e.x,l.y-e.y)<320?l:o;let h=Hn.x,u=Hn.y;if(s)h=a.x,u=a.y;else if(i.relic.status==="pedestal"||i.relic.status==="dropped")h=i.relic.x,u=i.relic.y;else if(i.relic.status==="carried"&&i.relic.carrierTeam===e.team){const m=i.fighters.find(g=>g.id===i.relic.carrierId);m&&(h=m.x+(e.team==="blue"?55:-55),u=m.y+(e.id.endsWith("1")?-48:48))}else l&&(h=l.x,u=l.y);if(f&&(!s||Math.hypot(f.x-e.x,f.y-e.y)<=d)&&Math.hypot(f.x-e.x,f.y-e.y)<=d&&e.skillCd<=0){e.skillCd=1.15,e.attackAnim=.28,e.facing=Math.atan2(f.y-e.y,f.x-e.x);const g=Math.max(8,Math.round(e.atk*(.9+e.animPhase%.3)));f.hp=Math.max(0,f.hp-g),f.hitFlash=.16;const _=f.hp<=0;_&&(f.alive=!1,f.respawnTimer=4,e.kills+=1,i.relic.status==="carried"&&i.relic.carrierId===f.id&&(i.relic.status="dropped",i.relic.carrierId=null,i.relic.carrierTeam=null,i.relic.x=f.x,i.relic.y=f.y,n.droppedAt={x:f.x,y:f.y})),n.combatHits.push({attacker:e,victim:f,damage:g,killed:_})}const c=h-e.x,p=u-e.y,v=Math.hypot(c,p);if(v>14){const m=e.moveSpeed*(s?.86:1);e.x=Math.max(90,Math.min(Pv-90,e.x+c/v*m*t)),e.y=Math.max(90,Math.min(kv-90,e.y+p/v*m*t)),e.facing=Math.atan2(p,c),e.moving=!0,e.animPhase+=t*9.5}else e.moving=!1,e.animPhase+=t*2.4}function Fv(i,e,t,n="blue_player"){const s=i.fighters.find(r=>r.id===e&&r.alive);if(!s)return{hit:!1,killed:!1,droppedRelic:!1};if(s.hp=Math.max(0,s.hp-Math.max(1,Math.round(t))),s.hitFlash=.16,s.hp>0)return{hit:!0,killed:!1,droppedRelic:!1};s.alive=!1,s.respawnTimer=4;const a=i.fighters.find(r=>r.id===n);a&&(a.kills+=1);let o=!1;return i.relic.status==="carried"&&i.relic.carrierId===s.id&&(i.relic.status="dropped",i.relic.carrierId=null,i.relic.carrierTeam=null,i.relic.x=s.x,i.relic.y=s.y,o=!0),{hit:!0,killed:!0,droppedRelic:o}}function Bv(i,e,t){if(i.settled&&i.result)return i.result;i.settled=!0;const n=i.blueScore>=i.redScore&&i.blueScore>0,s=i.blueScore===i.redScore,a=1+(i.tier-1)*.85,o=Math.round((n?7600:s?4600:3e3)*a+i.blueScore*1100),r=Math.round((n?25e3:s?15e3:1e4)*a+i.blueScore*2500),l=ki(e,o);e.zen+=r;const d=[],f=n?2+i.tier:1;if(vt(e,Be("jewel_soul",{quantity:f})),d.push(`靈魂寶石 ×${f}`),vt(e,Be("jewel_life",{quantity:n?2:1})),d.push(`生命寶石 ×${n?2:1}`),n){const c=`box_kundun_${i.tier}`;vt(e,Be(c,{quantity:1})),d.push(`🎁 昆頓寶盒 +${i.tier} ×1`),t.illusionTempleWins=(t.illusionTempleWins??0)+1}t.illusionTempleGoalsTotal=(t.illusionTempleGoalsTotal??0)+i.blueScore;const h=i.fighters.find(c=>c.id==="blue_player"),u={kind:"illusion_temple",tier:i.tier,victory:n,title:n?`🏆 幻影寺院 3v3 勝利！（聖光藍方 ${i.blueScore} : ${i.redScore} 暗影紅方）`:s?`⚖️ 幻影寺院 3v3 平手（${i.blueScore} : ${i.redScore}）`:`🏛️ 幻影寺院 3v3 結算（藍方 ${i.blueScore} : ${i.redScore} 紅方）`,subtitle:"3v3 本機模擬奪旗運送聖物對戰結束（獨立於混沌城堡之雙陣營活動）",expGained:o,zenGained:r,levelsGained:l.levelsGained,itemsGranted:d,elapsedSec:Math.round(i.elapsedSec),arenaStats:[{label:"藍方（友方 3 人）得分",value:`${i.blueScore} 分`},{label:"紅方（敵方 3 AI）得分",value:`${i.redScore} 分`},{label:"個人達陣 / 擊倒",value:`${h?.captures??0} 次運送 · ${h?.kills??0} 擊倒`},{label:"活動模式",value:"3v3 本機模擬奪旗運送聖物"}]};return i.result=u,u}const Nr=[{score:-2,label:"聖光英雄（深藍名）",shortTag:"英雄",nameColor:"#38bdf8",badgeColor:"#0284c7",ruleDesc:"討伐多名模擬紅名惡魔後的最高榮譽，名字閃耀純淨聖光藍。",guardBehavior:"城鎮衛兵致敬保護，交易免手續費展示。"},{score:-1,label:"正義守護（淺藍名）",shortTag:"義士",nameColor:"#7dd3fc",badgeColor:"#0369a1",ruleDesc:"協助維持大陸秩序的正義勇者狀態。",guardBehavior:"城鎮衛兵友善對待。"},{score:0,label:"良民（白名）",shortTag:"良民",nameColor:"#f8fafc",badgeColor:"#475569",ruleDesc:"奇蹟大陸標準中立狀態，無紅名懲罰。",guardBehavior:"正常自由進出所有安全區與商店。"},{score:1,label:"警戒（橘名）",shortTag:"警戒",nameColor:"#fb923c",badgeColor:"#c2410c",ruleDesc:"模擬切磋擊倒 1 名目標後的初階警戒狀態（每擊殺 5 隻魔物自動洗白 1 階）。",guardBehavior:"衛兵發出黃燈警告提示（本機模擬展示，不封鎖功能）。"},{score:2,label:"紅名魔頭（赤紅名）",shortTag:"紅名",nameColor:"#f87171",badgeColor:"#dc2626",ruleDesc:"經典 MU 紅名狀態！展示原版紅名懲罰規則：原版將被城鎮衛兵追擊且死亡掉落風險提升（單人模擬版零掉裝）。",guardBehavior:"衛兵警戒通緝展示（本機展示，不造成真掉裝懲罰）。"},{score:3,label:"深紅惡魔（血紅名）",shortTag:"惡魔",nameColor:"#ef4444",badgeColor:"#991b1b",ruleDesc:"最高階紅名展示！原版無法使用商店與傳送，需大量打怪洗紅或等待冷卻（本機模擬版可隨時一鍵洗白）。",guardBehavior:"全城通緝示範狀態（本機模擬展示，非真人 PK）。"}];function ni(i){const e=Math.max(-2,Math.min(3,Math.round(i)));return Nr.find(t=>t.score===e)??Nr[2]}function Ov(i){i.pkSim.pkScore=Math.min(3,(i.pkSim.pkScore??0)+1),i.pkSim.simDuelCount=(i.pkSim.simDuelCount??0)+1,i.pkSim.washKillsProgress=0;const e=ni(i.pkSim.pkScore);return{stage:e,message:`【本機模擬 PK 展示】惡名值 +1 → 目前狀態：${e.label}（非真人連線，零掉裝）`}}function zv(i){i.pkSim.pkScore=Math.max(-2,(i.pkSim.pkScore??0)-1),i.pkSim.washKillsProgress=0;const e=ni(i.pkSim.pkScore);return{stage:e,message:`【本機模擬 PK 展示】正義值提升 → 目前狀態：${e.label}`}}function Hv(i){return i.pkSim.pkScore=0,i.pkSim.washKillsProgress=0,{stage:ni(0),message:"【本機模擬 PK 展示】已完成洗紅，恢復「良民（白名）」狀態！"}}function Gv(i){return(i.pkSim.pkScore??0)<=0?{washed:!1,stage:ni(i.pkSim.pkScore??0)}:(i.pkSim.washKillsProgress=(i.pkSim.washKillsProgress??0)+1,i.pkSim.washKillsProgress>=5?(i.pkSim.washKillsProgress=0,i.pkSim.pkScore=Math.max(0,i.pkSim.pkScore-1),{washed:!0,stage:ni(i.pkSim.pkScore)}):{washed:!1,stage:ni(i.pkSim.pkScore)})}const qv=[{channel:"world",sender:"聖騎亞瑟",text:"勇者大陸五職滿編小隊經驗 +64%！歡迎點「👥社交」招募 AI 隊友一起刷怪！"},{channel:"event",sender:"系統活動公告",text:"混沌城堡空中高台多方混戰開放！小心外圈地板發光崩落縮圈，活到最後贏大獎！"},{channel:"event",sender:"系統活動公告",text:"幻影寺院 3v3 奪旗運送聖物熱戰中！搶奪中央聖物護送回藍方祭壇得分（與混沌城堡為不同活動）！"},{channel:"guild",sender:"智弓希爾芙",text:"公會每日與每週任務別忘了領獎，捐獻金幣可一起把公會升級拿經驗與金幣加成！"},{channel:"world",sender:"魔導梅林",text:"黃金怪入侵與世界 BOSS 冰霜巨魔／九頭蛇／魔王昆頓定時降臨，掉落昆頓寶盒！"},{channel:"party",sender:"魔劍凱恩",text:"隊伍裡帶上智弓希爾芙，自動幫全隊放治療之光、攻擊之光與防禦之光超穩！"}];function $v(i){return`【本機模擬・${{world:"世界",guild:"公會",party:"隊伍",event:"活動"}[i.channel]}】${i.sender}：${i.text}`}function lu(i,e,t,n,s,a=Date.now()){Array.isArray(i.chatLog)||(i.chatLog=[]);const o={id:`chat_${a}_${Math.random().toString(36).slice(2,6)}`,channel:e,sender:t,text:n,timestamp:a,isSimulated:s};return i.chatLog.push(o),i.chatLog.length>30&&i.chatLog.splice(0,i.chatLog.length-30),o}function Wv(i,e,t,n=Date.now()){const s=t.toLowerCase(),a=i.aiPartyMembers[0],o=i.guild?.members.find(d=>d.isSimulated),r=e==="party"&&a?`${a.name} [本機模擬]`:e==="guild"&&o?o.name:"智弓希爾芙 [本機模擬]";let l="收到！我們本機 AI 戰友已就位，隨時跟隨你刷怪衝等！";return s.includes("buff")||s.includes("治療")||s.includes("加血")?l="沒問題！進入戰鬥後我會自動施放治療之光、攻擊之光與防禦之光！":s.includes("混沌")||s.includes("縮圈")?l="混沌城堡外圈地板變紅發光時記得立刻往中心移動，避免墜落深淵喔！":s.includes("幻影")||s.includes("聖物")||s.includes("奪旗")?l="幻影寺院 3v3 記得先搶中央聖物，護送回左側藍色祭壇就能得分！":(s.includes("公會")||s.includes("攻城"))&&(l="本機單人版公會專注公會等級與每日／每週公會任務（羅蘭攻城略過真版）！"),lu(i,e,r,l,!0,n+1)}const Fn=700,Bn=700,vn=[480,380,280,185],Ur=[{ringIndex:0,warnAtSec:14,collapseAtSec:20,newSafeRadius:vn[1]},{ringIndex:1,warnAtSec:32,collapseAtSec:38,newSafeRadius:vn[2]},{ringIndex:2,warnAtSec:50,collapseAtSec:56,newSafeRadius:vn[3]}],Bc=[{id:"cc_ai_1",name:"混沌劍士・布萊克 [本機模擬]",classId:"dk",skillId:"twisting_slash"},{id:"cc_ai_2",name:"混沌法師・薩拉斯 [本機模擬]",classId:"dw",skillId:"evil_spirits"},{id:"cc_ai_3",name:"混沌聖弓・希薇亞 [本機模擬]",classId:"fe",skillId:"triple_shot"},{id:"cc_ai_4",name:"混沌魔劍・雷諾 [本機模擬]",classId:"mg",skillId:"power_slash"},{id:"cc_ai_5",name:"混沌聖導・馬庫斯 [本機模擬]",classId:"dl",skillId:"fire_burst"}];function Vv(i,e,t,n,s){const a=Math.min(5,Math.max(1,Math.ceil(i/60))),o=Math.max(240,Math.round(e*.85+i*12)),r=Math.max(18,Math.round(14+i*2.4)),l=Bc.map((d,f)=>{const h=f/Bc.length*Math.PI*2-Math.PI*.4,u=f%2===0?415:295;return{id:d.id,name:d.name,classId:d.classId,signatureSkillId:d.skillId,x:Math.round(Fn+Math.cos(h)*u),y:Math.round(Bn+Math.sin(h)*u),facing:h+Math.PI,hp:o,maxHp:o,atk:r,alive:!0,eliminatedByFall:!1,fallDepth:0,moving:!1,animPhase:f*1.2,attackAnim:0,hitFlash:0,skillCd:.7+f*.3,kills:0}});return{tier:a,timeLimitSec:90,timeRemainingSec:90,elapsedSec:0,safeRadius:vn[0],collapseStage:0,ringStates:["intact","intact","intact"],ringFallProgress:[0,0,0],warningRingIndex:null,aiFighters:l,playerKills:0,playerAbyssTickAccum:0,playerEliminated:!1,totalParticipants:1+l.length+6,returnMapId:$s(t)?"lorencia":t,returnX:n,returnY:s,settled:!1}}function Fr(i,e,t){const n=i-Fn,s=e-Bn;return n*n+s*s<=t*t}function Xv(i,e,t,n){const s={warningStartedRing:null,collapsedRing:null,fallenAiIds:[],playerOutsideSafeZone:!1,timeExpired:!1};if(i.settled)return s;i.elapsedSec+=e,i.timeRemainingSec=Math.max(0,i.timeRemainingSec-e);for(const a of Ur){const o=a.ringIndex;i.ringStates[o]==="intact"&&i.elapsedSec>=a.warnAtSec&&(i.ringStates[o]="warning",i.warningRingIndex=o,s.warningStartedRing=o),i.ringStates[o]==="warning"&&i.elapsedSec>=a.collapseAtSec&&(i.ringStates[o]="collapsed",i.safeRadius=Math.min(i.safeRadius,a.newSafeRadius),i.collapseStage=Math.max(i.collapseStage,o+1),i.warningRingIndex===o&&(i.warningRingIndex=null),s.collapsedRing=o)}for(let a=0;a<3;a++)i.ringStates[a]==="collapsed"&&i.ringFallProgress[a]<1&&(i.ringFallProgress[a]=Math.min(1,i.ringFallProgress[a]+e*.85));for(const a of i.aiFighters){if(!a.alive){a.eliminatedByFall&&a.fallDepth<14&&(a.fallDepth=Math.min(14,a.fallDepth+e*16));continue}Fr(a.x,a.y,i.safeRadius+6)||(a.alive=!1,a.hp=0,a.eliminatedByFall=!0,a.fallDepth=.2,s.fallenAiIds.push(a.id))}return s.playerOutsideSafeZone=!Fr(t,n,i.safeRadius+8),s.timeExpired=i.timeRemainingSec<=0,s}function Yv(i){if(i.warningRingIndex!==null){const t=Ur[i.warningRingIndex];return{phase:"warning",secondsLeft:Math.max(0,t.collapseAtSec-i.elapsedSec),ringLabel:`第 ${i.warningRingIndex+1} 圈外緣即將崩塌！`}}const e=Ur.find(t=>i.ringStates[t.ringIndex]==="intact");return e?{phase:"countdown",secondsLeft:Math.max(0,e.warnAtSec-i.elapsedSec),ringLabel:`下次縮圈預警（第 ${e.ringIndex+1} 圈）`}:{phase:"final",secondsLeft:i.timeRemainingSec,ringLabel:"最終核心決戰圈（不再縮圈）"}}function Kv(i,e,t,n,s){if(i.settled&&i.result)return i.result;i.settled=!0;const o=i.aiFighters.filter(v=>v.alive).length+n,r=s?1:Math.max(2,o+1),l=1+(i.tier-1)*.85,d=Math.round((s?7200:2400)*l+i.playerKills*650),f=Math.round((s?24e3:8500)*l+i.playerKills*1600),h=ki(e,d);e.zen+=f;const u=[],c=s?2+i.tier:1;if(vt(e,Be("jewel_bless",{quantity:c})),u.push(`祝福寶石 ×${c}`),vt(e,Be("jewel_soul",{quantity:Math.max(1,c-1)})),u.push(`靈魂寶石 ×${Math.max(1,c-1)}`),s){vt(e,Be("jewel_creation",{quantity:1})),u.push("創造寶石 ×1");const v=`box_kundun_${i.tier}`;vt(e,Be(v,{quantity:1})),u.push(`🎁 昆頓寶盒 +${i.tier} ×1`),t.chaosCastleWins=(t.chaosCastleWins??0)+1}(!t.chaosCastleBestRank||r<t.chaosCastleBestRank)&&(t.chaosCastleBestRank=r);const p={kind:"chaos_castle",tier:i.tier,victory:s,title:s?"👑 混沌城堡大逃殺制霸！最終生還者！":`💀 混沌城堡結算：第 ${r} 名`,subtitle:s?`成功挺過 ${i.collapseStage} 輪地板崩落縮圈並稱霸全場（本機模擬混戰）`:i.playerEliminated?"在縮圈混戰中遭淘汰或墜落深淵（本機模擬，無掉裝懲罰）":`限時結束，剩餘 ${o} 名對手存活（本機模擬）`,expGained:d,zenGained:f,levelsGained:h.levelsGained,itemsGranted:u,elapsedSec:Math.round(i.elapsedSec),playerRank:r,arenaStats:[{label:"最終名次",value:`第 ${r} 名`},{label:"擊殺數",value:`${i.playerKills} 擊殺`},{label:"地板崩落輪數",value:`${i.collapseStage} / 3 圈`},{label:"對手性質",value:"本機模擬 AI 玩家＋魔物"}]};return i.result=p,p}const Br=15,Lo=16,Or=4,cu={1:{targetLevel:1,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:500,requiresGoblinForge:!1,failPenalty:"none"},2:{targetLevel:2,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:1e3,requiresGoblinForge:!1,failPenalty:"none"},3:{targetLevel:3,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:1800,requiresGoblinForge:!1,failPenalty:"none"},4:{targetLevel:4,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:3e3,requiresGoblinForge:!1,failPenalty:"none"},5:{targetLevel:5,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:5e3,requiresGoblinForge:!1,failPenalty:"none"},6:{targetLevel:6,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:8e3,requiresGoblinForge:!1,failPenalty:"none"},7:{targetLevel:7,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{soul:1},zenCost:15e3,requiresGoblinForge:!1,failPenalty:"downgrade_1"},8:{targetLevel:8,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{soul:1},zenCost:22e3,requiresGoblinForge:!1,failPenalty:"downgrade_1"},9:{targetLevel:9,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{soul:1},zenCost:32e3,requiresGoblinForge:!1,failPenalty:"downgrade_1"},10:{targetLevel:10,baseSuccessRate:.55,luckBonus:.25,maxSuccessRate:.85,jewelsRequired:{bless:1,soul:1,chaos:1},zenCost:6e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},11:{targetLevel:11,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.8,jewelsRequired:{bless:2,soul:2,chaos:1},zenCost:1e5,requiresGoblinForge:!0,failPenalty:"downgrade_1"},12:{targetLevel:12,baseSuccessRate:.45,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{bless:3,soul:3,chaos:1},zenCost:16e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},13:{targetLevel:13,baseSuccessRate:.4,luckBonus:.25,maxSuccessRate:.7,jewelsRequired:{bless:4,soul:4,chaos:1},zenCost:25e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},14:{targetLevel:14,baseSuccessRate:.35,luckBonus:.25,maxSuccessRate:.65,jewelsRequired:{bless:5,soul:5,chaos:2},zenCost:38e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},15:{targetLevel:15,baseSuccessRate:.3,luckBonus:.25,maxSuccessRate:.6,jewelsRequired:{bless:6,soul:6,chaos:2},zenCost:55e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"}},Do=[{tier:0,label:"無光澤",minLevel:0,maxLevel:2,tintColor:"transparent",auraColor:"transparent",intensity:0,particleCount:0,ringCount:0},{tier:1,label:"暗紅光澤",minLevel:3,maxLevel:4,tintColor:"#7f1d1d",auraColor:"#b91c1c",intensity:.28,particleCount:0,ringCount:0},{tier:2,label:"暗藍光澤",minLevel:5,maxLevel:6,tintColor:"#1e3a8a",auraColor:"#2563eb",intensity:.38,particleCount:1,ringCount:0},{tier:3,label:"微光流轉",minLevel:7,maxLevel:8,tintColor:"#ca8a04",auraColor:"#fde047",intensity:.55,particleCount:3,ringCount:1},{tier:4,label:"強光耀世",minLevel:9,maxLevel:9,tintColor:"#f59e0b",auraColor:"#fef08a",intensity:.72,particleCount:5,ringCount:1},{tier:5,label:"烈焰流光",minLevel:10,maxLevel:11,tintColor:"#fb923c",auraColor:"#ffedd5",intensity:.84,particleCount:8,ringCount:2},{tier:6,label:"璀璨星芒",minLevel:12,maxLevel:13,tintColor:"#38bdf8",auraColor:"#e0f2fe",intensity:.93,particleCount:11,ringCount:2},{tier:7,label:"神聖極光",minLevel:14,maxLevel:15,tintColor:"#fcd34d",auraColor:"#ffffff",intensity:1,particleCount:15,ringCount:3}];function is(i){const e=Math.max(0,Math.min(Br,Math.floor(i)));for(let t=Do.length-1;t>=0;t--){const n=Do[t];if(e>=n.minLevel&&e<=n.maxLevel)return n}return Do[0]}function Je(i,e,t){let n=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967295}const Oc=new Map;let No=null,ya=null,Uo=null,Fo=null,Bo=null,Oo=null,ba=null,Ma=null,zo=null,Ho=null;function si(i,e,t){return i.wrapS=Ls,i.wrapT=Ls,i.repeat.set(e,t),i.anisotropy=4,i.needsUpdate=!0,i}function Zv(i){const e=Oc.get(i);if(e)return e;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const s=n.getContext("2d"),a=document.createElement("canvas");a.width=t,a.height=t;const o=a.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,t,t);const r=i.charCodeAt(0)*131+i.length*17;if(i==="grass_fortress"){s.fillStyle="#24351c",s.fillRect(0,0,t,t);for(let h=0;h<650;h++){const u=Je(h,1,r)*t,c=Je(h,2,r)*t,p=10+Je(h,3,r)*34,v=Je(h,4,r);s.fillStyle=v<.35?"rgba(48, 72, 34, 0.38)":v<.68?"rgba(28, 44, 21, 0.42)":"rgba(68, 56, 38, 0.28)";for(const m of[-t,0,t])for(const g of[-t,0,t])u+m+p<0||u+m-p>t||c+g+p<0||c+g-p>t||(s.beginPath(),s.arc(u+m,c+g,p,0,Math.PI*2),s.fill());o.fillStyle=v>.5?"rgba(175,175,175,0.22)":"rgba(85,85,85,0.22)",o.beginPath(),o.arc(u,c,p*.7,0,Math.PI*2),o.fill()}for(let h=0;h<1600;h++){const u=Je(h,9,r)*t,c=Je(h,10,r)*t,p=4+Je(h,11,r)*7;s.strokeStyle=h%3===0?"rgba(98, 134, 62, 0.5)":"rgba(42, 64, 28, 0.55)",s.lineWidth=1.1,s.beginPath(),s.moveTo(u,c),s.lineTo(u+(Je(h,12,r)-.5)*4,c-p),s.stroke(),o.fillStyle=h%2===0?"rgba(210,210,210,0.35)":"rgba(60,60,60,0.35)",o.fillRect(u,c,2,2)}}else if(i==="atlans_sea"){const h=s.createLinearGradient(0,0,t,t);h.addColorStop(0,"#07273a"),h.addColorStop(.5,"#0b384f"),h.addColorStop(1,"#062233"),s.fillStyle=h,s.fillRect(0,0,t,t);for(let c=0;c<t;c+=2)for(let p=0;p<t;p+=8){const v=Math.sin(p/t*Math.PI*6+Math.sin(c/t*Math.PI*4)*1.4)*.5+.5,m=Math.round(90+v*125);o.fillStyle=`rgb(${m},${m},${m})`,o.fillRect(p,c,8,2),v>.62?(s.fillStyle=`rgba(38, 136, 168, ${(v-.62)*.34})`,s.fillRect(p,c,8,2)):v<.32&&(s.fillStyle=`rgba(3, 18, 30, ${(.32-v)*.44})`,s.fillRect(p,c,8,2))}s.strokeStyle="rgba(72, 186, 214, 0.16)",s.lineWidth=2;const u=128;for(let c=0;c<t;c+=u)for(let p=0;p<t;p+=u)Je(c,p,r)>.45&&(s.strokeRect(c+6,p+6,u-12,u-12),o.strokeStyle="#383838",o.lineWidth=3,o.strokeRect(c+6,p+6,u-12,u-12))}else if(i==="snow_village"){s.fillStyle="#9bbad0",s.fillRect(0,0,t,t);for(let h=0;h<480;h++){const u=Je(h,1,r)*t,c=Je(h,2,r)*t,p=16+Je(h,3,r)*44;s.fillStyle=h%2===0?"rgba(232, 244, 252, 0.36)":"rgba(118, 160, 188, 0.30)",s.beginPath(),s.ellipse(u,c,p,p*.55,.2,0,Math.PI*2),s.fill()}}else if(i==="dungeon_crypt"||i==="lost_tower"){const h=i==="lost_tower";s.fillStyle=h?"#181424":"#1f1c26",s.fillRect(0,0,t,t);const u=64;for(let c=0;c<t;c+=u)for(let p=0;p<t;p+=u){const v=Je(p,c,r),m=h?`rgb(${28+Math.round(v*22)}, ${22+Math.round(v*18)}, ${44+Math.round(v*30)})`:`rgb(${36+Math.round(v*24)}, ${33+Math.round(v*20)}, ${42+Math.round(v*22)})`;s.fillStyle=m,s.fillRect(p+2,c+2,u-4,u-4),s.strokeStyle="#09070d",s.lineWidth=3,s.strokeRect(p+1,c+1,u-2,u-2),o.fillStyle=`rgb(${120+Math.round(v*75)},${120+Math.round(v*75)},${120+Math.round(v*75)})`,o.fillRect(p+3,c+3,u-6,u-6)}}else if(i==="blood_castle"){s.fillStyle="#241015",s.fillRect(0,0,t,t);const h=64;for(let u=0;u<t;u+=h)for(let c=0;c<t;c+=h){const p=Je(c,u,r);s.fillStyle=`rgb(${56+Math.round(p*26)}, ${24+Math.round(p*14)}, ${28+Math.round(p*14)})`,s.fillRect(c+2,u+2,h-4,h-4),s.strokeStyle="#140609",s.lineWidth=3,s.strokeRect(c+1,u+1,h-2,h-2),o.fillStyle=`rgb(${125+Math.round(p*75)},${125+Math.round(p*75)},${125+Math.round(p*75)})`,o.fillRect(c+3,u+3,h-6,h-6)}s.strokeStyle="rgba(225, 29, 72, 0.28)",s.lineWidth=2;for(let u=0;u<24;u++){const c=Je(u,7,r)*t,p=Je(u,8,r)*t;s.beginPath(),s.moveTo(c,p),s.lineTo(c+(Je(u,9,r)-.5)*90,p+(Je(u,10,r)-.5)*90),s.stroke()}}else if(i==="devil_square"){s.fillStyle="#140b1c",s.fillRect(0,0,t,t);const h=64;for(let u=0;u<t;u+=h)for(let c=0;c<t;c+=h){const p=Je(c,u,r);s.fillStyle=`rgb(${30+Math.round(p*22)}, ${16+Math.round(p*12)}, ${42+Math.round(p*26)})`,s.fillRect(c+2,u+2,h-4,h-4),s.strokeStyle="#09040d",s.lineWidth=3,s.strokeRect(c+1,u+1,h-2,h-2),o.fillStyle=`rgb(${115+Math.round(p*80)},${115+Math.round(p*80)},${115+Math.round(p*80)})`,o.fillRect(c+3,u+3,h-6,h-6)}s.strokeStyle="rgba(192, 132, 252, 0.30)",s.lineWidth=2;for(let u=0;u<32;u++){const c=Je(u,3,r)*t,p=Je(u,4,r)*t;s.beginPath(),s.moveTo(c,p),s.lineTo(c+(Je(u,5,r)-.5)*110,p+(Je(u,6,r)-.5)*110),s.stroke()}}else if(i==="chaos_castle"){s.fillStyle="#190c10",s.fillRect(0,0,t,t);const h=64;for(let u=0;u<t;u+=h)for(let c=0;c<t;c+=h){const p=Je(c,u,r);s.fillStyle=`rgb(${44+Math.round(p*26)}, ${22+Math.round(p*14)}, ${26+Math.round(p*14)})`,s.fillRect(c+2,u+2,h-4,h-4),s.strokeStyle="#0d0407",s.lineWidth=3,s.strokeRect(c+1,u+1,h-2,h-2),o.fillStyle=`rgb(${120+Math.round(p*80)},${120+Math.round(p*80)},${120+Math.round(p*80)})`,o.fillRect(c+3,u+3,h-6,h-6)}s.strokeStyle="rgba(249, 115, 22, 0.32)",s.lineWidth=2;for(let u=0;u<28;u++){const c=Je(u,11,r)*t,p=Je(u,12,r)*t;s.beginPath(),s.moveTo(c,p),s.lineTo(c+(Je(u,13,r)-.5)*100,p+(Je(u,14,r)-.5)*100),s.stroke()}}else if(i==="illusion_temple"){s.fillStyle="#0c1b2e",s.fillRect(0,0,t,t);const h=64;for(let u=0;u<t;u+=h)for(let c=0;c<t;c+=h){const p=Je(c,u,r);s.fillStyle=`rgb(${18+Math.round(p*18)}, ${38+Math.round(p*24)}, ${62+Math.round(p*30)})`,s.fillRect(c+2,u+2,h-4,h-4),s.strokeStyle="rgba(56, 189, 248, 0.22)",s.lineWidth=2,s.strokeRect(c+1,u+1,h-2,h-2),o.fillStyle=`rgb(${130+Math.round(p*65)},${130+Math.round(p*65)},${130+Math.round(p*65)})`,o.fillRect(c+3,u+3,h-6,h-6)}}else{s.fillStyle="#132a4f",s.fillRect(0,0,t,t);for(let h=0;h<240;h++){const u=Je(h,1,r)*t,c=Je(h,2,r)*t,p=24+Je(h,3,r)*65,v=s.createRadialGradient(u,c,2,u,c,p);v.addColorStop(0,"rgba(186, 230, 253, 0.25)"),v.addColorStop(1,"rgba(186, 230, 253, 0)"),s.fillStyle=v,s.beginPath(),s.arc(u,c,p,0,Math.PI*2),s.fill()}}const l=si(new jt(n),14,11);l.colorSpace=Pt;const d=si(new jt(a),14,11),f={map:l,bumpMap:d};return Oc.set(i,f),f}function du(){if(ba)return ba;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");t.fillStyle="#d4d4d8",t.fillRect(0,0,i,i),s.fillStyle="#909090",s.fillRect(0,0,i,i);for(let r=0;r<900;r++){const l=Je(r,1,31)*i,d=Je(r,2,31)*i,f=175+Math.round(Je(r,3,31)*70);t.fillStyle=`rgba(${f},${f},${f},0.35)`,t.fillRect(l,d,10,2),s.fillStyle=`rgba(${f},${f},${f},0.45)`,s.fillRect(l,d,8,2)}t.strokeStyle="rgba(40, 40, 50, 0.55)",t.lineWidth=4,t.strokeRect(8,8,i-16,i-16),t.beginPath(),t.moveTo(8,i/2),t.lineTo(i-8,i/2),t.stroke(),s.strokeStyle="#252525",s.lineWidth=5,s.strokeRect(8,8,i-16,i-16),s.beginPath(),s.moveTo(8,i/2),s.lineTo(i-8,i/2),s.stroke();for(let r=24;r<i;r+=48)t.fillStyle="#ffffff",t.beginPath(),t.arc(r,20,4,0,Math.PI*2),t.arc(r,i-20,4,0,Math.PI*2),t.fill(),s.fillStyle="#ffffff",s.beginPath(),s.arc(r,20,4.5,0,Math.PI*2),s.arc(r,i-20,4.5,0,Math.PI*2),s.fill();const a=si(new jt(e),1,1);a.colorSpace=Pt;const o=si(new jt(n),1,1);return ba={map:a,bumpMap:o},ba}function jv(){if(Ma)return Ma;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");t.fillStyle="#9ea8b0",t.fillRect(0,0,i,i),s.fillStyle="#303030",s.fillRect(0,0,i,i);const a=22,o=28;for(let d=0;d<=i/a+1;d++){const f=d%2*(o*.5);for(let h=-1;h<=i/o+1;h++){const u=h*o+f,c=d*a,p=155+Math.round(Je(h+20,d+20,55)*75),v=t.createRadialGradient(u,c-4,2,u,c,o*.6);v.addColorStop(0,`rgb(${Math.min(255,p+35)}, ${Math.min(255,p+40)}, ${Math.min(255,p+35)})`),v.addColorStop(.75,`rgb(${p}, ${p}, ${p})`),v.addColorStop(1,"#323a42"),t.fillStyle=v,t.beginPath(),t.arc(u,c,o*.54,0,Math.PI*2),t.fill();const m=s.createRadialGradient(u,c-3,2,u,c,o*.54);m.addColorStop(0,"#f5f5f5"),m.addColorStop(.7,"#a8a8a8"),m.addColorStop(1,"#181818"),s.fillStyle=m,s.beginPath(),s.arc(u,c,o*.54,0,Math.PI*2),s.fill()}}const r=si(new jt(e),2,2);r.colorSpace=Pt;const l=si(new jt(n),2,2);return Ma={map:r,bumpMap:l},Ma}function Jv(){if(zo)return zo;const i=128,e=256,t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");n.clearRect(0,0,i,e);const s=n.createLinearGradient(0,e,0,0);s.addColorStop(0,"rgba(13, 108, 102, 0.95)"),s.addColorStop(.55,"rgba(20, 184, 166, 0.88)"),s.addColorStop(1,"rgba(94, 234, 212, 0.55)"),n.fillStyle=s,n.beginPath(),n.moveTo(i*.48,e);for(let o=e;o>=8;o-=12){const r=1-o/e,l=Math.sin(r*Math.PI*3.2)*14,d=(1-r*.8)*28+Math.sin(r*24)*6;n.lineTo(i*.5+l-d,o)}n.lineTo(i*.5,4);for(let o=8;o<=e;o+=12){const r=1-o/e,l=Math.sin(r*Math.PI*3.2)*14,d=(1-r*.8)*28+Math.sin(r*24+1.5)*6;n.lineTo(i*.5+l+d,o)}n.closePath(),n.fill();const a=new jt(t);return a.colorSpace=Pt,zo=a,a}function Qv(){if(Ho)return Ho;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=i*.5,s=i*.5;for(let o=0;o<90;o++){const r=o/90,l=r*Math.PI*1.45,d=l+.08,f=Math.pow(r,1.4)*(1-Math.max(0,(r-.86)/.14));t.strokeStyle=`rgba(255, 255, 255, ${f*.9})`,t.lineWidth=4+r*22,t.beginPath(),t.arc(n,s,92,l,d),t.stroke(),t.strokeStyle=`rgba(255, 255, 255, ${f*.45})`,t.lineWidth=2+r*10,t.beginPath(),t.arc(n,s,74,l,d),t.stroke()}const a=new jt(e);return Ho=a,a}function e_(){if(No)return No;const i=512,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=i/2;t.clearRect(0,0,i,i);const a=t.createRadialGradient(n,s,20,n,s,i*.48);a.addColorStop(0,"#5a534c"),a.addColorStop(.7,"#3f3a36"),a.addColorStop(.92,"#2a2624"),a.addColorStop(1,"rgba(30,26,24,0)"),t.fillStyle=a,t.beginPath(),t.arc(n,s,i*.48,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(18, 15, 13, 0.65)",t.lineWidth=2.5;for(let r=46;r<i*.46;r+=34){t.beginPath(),t.arc(n,s,r,0,Math.PI*2),t.stroke();const l=Math.max(8,Math.round(r*Math.PI*2/36));for(let d=0;d<l;d++){const f=d/l*Math.PI*2+(r%68===0?.15:0);t.beginPath(),t.moveTo(n+Math.cos(f)*r,s+Math.sin(f)*r),t.lineTo(n+Math.cos(f)*(r+34),s+Math.sin(f)*(r+34)),t.stroke()}}t.strokeStyle="rgba(218, 175, 72, 0.65)",t.lineWidth=3,t.beginPath(),t.arc(n,s,i*.43,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,i*.24,0,Math.PI*2),t.stroke();for(let r=0;r<8;r++){const l=r*Math.PI/4;t.beginPath(),t.moveTo(n+Math.cos(l)*28,s+Math.sin(l)*28),t.lineTo(n+Math.cos(l)*(i*.42),s+Math.sin(l)*(i*.42)),t.stroke()}const o=new jt(e);return o.colorSpace=Pt,No=o,o}function t_(){if(ya)return ya;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");t.fillStyle="#2e2b29",t.fillRect(0,0,i,i),s.fillStyle="#202020",s.fillRect(0,0,i,i);const a=8,o=4,r=i/a,l=i/o;for(let h=0;h<a;h++){const u=h%2*(l*.5);for(let c=-1;c<=o;c++){const p=Je(c+10,h+10,77),v=c*l+u,m=h*r,g=64+Math.round(p*34);t.fillStyle=`rgb(${g+4}, ${g}, ${g-4})`,t.fillRect(v+2,m+2,l-4,r-4);const _=140+Math.round(p*75);s.fillStyle=`rgb(${_},${_},${_})`,s.fillRect(v+2,m+2,l-4,r-4)}}const d=si(new jt(e),2,2);d.colorSpace=Pt;const f=si(new jt(n),2,2);return ya={map:d,bumpMap:f},ya}function n_(){if(Uo)return Uo;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=[];for(let r=0;r<24;r++)n.push({x:Je(r,1,909)*i,y:Je(r,2,909)*i});const s=t.createImageData(i,i),a=s.data;for(let r=0;r<i;r++)for(let l=0;l<i;l++){let d=1e9,f=1e9;for(let p=0;p<n.length;p++){let v=Math.abs(l-n[p].x),m=Math.abs(r-n[p].y);v>i*.5&&(v=i-v),m>i*.5&&(m=i-m);const g=Math.sqrt(v*v+m*m);g<d?(f=d,d=g):g<f&&(f=g)}const h=Math.max(0,1-(f-d)/11),u=Math.pow(h,2.2),c=(r*i+l)*4;a[c]=Math.round(80*u),a[c+1]=Math.round(230*u),a[c+2]=Math.round(255*u),a[c+3]=Math.round(215*u)}t.putImageData(s,0,0);const o=si(new jt(e),12,9);return Uo=o,o}function gi(){if(Fo)return Fo;const i=128,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,255,255,0.75)"),n.addColorStop(.62,"rgba(255,255,255,0.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i);const s=new jt(e);return Fo=s,s}function on(){if(Bo)return Bo;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=128,s=128;t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=4,t.beginPath(),t.arc(n,s,112,0,Math.PI*2),t.stroke(),t.lineWidth=2,t.beginPath(),t.arc(n,s,92,0,Math.PI*2),t.stroke();for(let o=0;o<24;o++){const r=o/24*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(r)*94,s+Math.sin(r)*94),t.lineTo(n+Math.cos(r)*110,s+Math.sin(r)*110),t.stroke()}t.lineWidth=2.2,t.strokeStyle="rgba(255, 255, 255, 0.55)";for(let o=0;o<2;o++){t.beginPath();for(let r=0;r<=3;r++){const l=r/3*Math.PI*2+o*Math.PI/3,d=n+Math.cos(l)*86,f=s+Math.sin(l)*86;r===0?t.moveTo(d,f):t.lineTo(d,f)}t.stroke()}const a=new jt(e);return Bo=a,a}function zs(){if(Oo)return Oo;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=t.createLinearGradient(0,i*.5,i,i*.2);n.addColorStop(0,"rgba(255,255,255,0.96)"),n.addColorStop(.55,"rgba(220,240,255,0.84)"),n.addColorStop(1,"rgba(255,255,255,0.14)"),t.fillStyle=n;for(let a=0;a<7;a++){const o=i*(.94-a*.08),r=-.35+a*.14;t.save(),t.translate(14,i*.52),t.rotate(r),t.beginPath(),t.moveTo(0,-6),t.quadraticCurveTo(o*.55,-24,o,-2),t.quadraticCurveTo(o*.55,16,0,8),t.closePath(),t.fill(),t.restore()}const s=new jt(e);return Oo=s,s}function i_(i){switch(i){case"angel":return s_();case"imp":return a_();case"uniria":return o_();case"dinorant":return r_();case"fenrir":return l_()}}function s_(){const i=new we,e=new we;i.add(e);const t=new be({color:16710888,emissive:16436245,emissiveIntensity:.45,roughness:.25,metalness:.35}),n=new be({color:16638023,emissive:16096779,emissiveIntensity:1.4,metalness:.9,roughness:.15}),s=new Fe({color:16707722,map:zs(),transparent:!0,opacity:.9,blending:Ne,side:lt,depthWrite:!1}),a=new I(new ze(.14,.34,10),t);a.position.y=-.05;const o=new I(new dt(.105,10,10),t);o.position.y=.2;const r=new I(new ln(.11,.018,6,18),n);r.position.y=.35,r.rotation.x=Math.PI*.5,e.add(a,o,r);const l=new we,d=new we;l.position.set(-.06,.08,-.06),d.position.set(.06,.08,-.06);const f=new I(new Ze(.36,.28),s);f.position.set(-.18,.04,0),f.scale.x=-1,l.add(f);const h=new I(new Ze(.36,.28),s);h.position.set(.18,.04,0),d.add(h),e.add(l,d);const u=new qn(new Pn({map:gi(),color:16638023,transparent:!0,opacity:.72,blending:Ne,depthWrite:!1}));return u.scale.set(.92,.92,1),e.add(u),{group:i,kind:"angel",mode:"follow",riderHeight:0,animate:(c,p)=>{i.position.set(-.88+Math.cos(c*2.4)*.14,1.98+Math.sin(c*3.8)*.14,-.15+Math.sin(c*2.4)*.14),e.rotation.y=Math.sin(c*1.8)*.35;const v=Math.sin(c*(p?14:9))*.55;l.rotation.y=.35+v,d.rotation.y=-.35-v,r.rotation.z=c*2.2}}}function a_(){const i=new we,e=new we;i.add(e);const t=new be({color:14427686,emissive:10033947,emissiveIntensity:.75,roughness:.35,metalness:.25}),n=new be({color:1841431,roughness:.4,metalness:.6}),s=new Fe({color:16707722}),a=new be({color:8330525,emissive:15680580,emissiveIntensity:.75,side:lt,roughness:.4}),o=new I(new At(.14,1),t);o.scale.set(1,1.25,.9);const r=new I(new dt(.115,10,10),t);r.position.y=.21,e.add(o,r);for(const v of[-1,1]){const m=new I(new ze(.032,.16,6),n);m.position.set(v*.08,.33,.01),m.rotation.z=-v*.48;const g=new I(new dt(.022,6,6),s);g.position.set(v*.042,.22,.1),e.add(m,g)}const l=new I(new ze(.03,.28,5),t);l.position.set(0,-.14,-.14),l.rotation.x=-.85,e.add(l);const d=new we,f=new we;d.position.set(-.09,.09,-.07),f.position.set(.09,.09,-.07);const h=new Ze(.34,.24),u=new I(h,a);u.position.set(-.17,.03,0),u.rotation.z=.25,d.add(u);const c=new I(h,a);c.position.set(.17,.03,0),c.rotation.z=-.25,f.add(c),e.add(d,f);const p=new qn(new Pn({map:gi(),color:16347926,transparent:!0,opacity:.78,blending:Ne,depthWrite:!1}));return p.scale.set(.88,.88,1),e.add(p),{group:i,kind:"imp",mode:"follow",riderHeight:0,animate:(v,m)=>{i.position.set(.88+Math.sin(v*3.1)*.16,1.92+Math.cos(v*4.8)*.14,-.08+Math.cos(v*3.1)*.16),e.rotation.y=Math.cos(v*2.5)*.4;const g=Math.sin(v*(m?18:13))*.62;d.rotation.y=.28+g,f.rotation.y=-.28-g}}}function o_(){const i=new we,e=new we;i.add(e);const t=new be({color:14742270,emissive:165063,emissiveIntensity:.22,roughness:.32,metalness:.25}),n=new be({color:3718648,emissive:959977,emissiveIntensity:.7,roughness:.35}),s=new be({color:16638023,emissive:16096779,emissiveIntensity:.85,metalness:.88,roughness:.18}),a=new I(new je(.58,.52,1.38),t);a.position.set(0,.86,0),a.castShadow=!0,e.add(a);const o=new I(new je(.62,.1,.55),new be({color:1920728,metalness:.5,roughness:.4}));o.position.set(0,1.13,-.05),e.add(o);const r=new I(new Ee(.16,.22,.65,8),t);r.position.set(0,1.24,.62),r.rotation.x=.42,r.castShadow=!0,e.add(r);const l=new I(new je(.24,.24,.46),t);l.position.set(0,1.5,.86),l.rotation.x=.24,l.castShadow=!0,e.add(l);const d=new I(new ze(.05,.45,7),s);d.position.set(0,1.72,1.02),d.rotation.x=.72,e.add(d);const f=new I(new je(.1,.58,.18),n);f.position.set(0,1.32,.48),f.rotation.x=.42,e.add(f);const h=new I(new ze(.14,.68,7),n);h.position.set(0,.74,-.84),h.rotation.x=-.65,e.add(h);const u=[],c=[[-.22,.5],[.22,.5],[-.22,-.5],[.22,-.5]];for(const[v,m]of c){const g=new we;g.position.set(v,.68,m);const _=new I(new Ee(.085,.065,.68,7),t);_.position.y=-.34,_.castShadow=!0;const y=new I(new Ee(.075,.08,.1,7),s);y.position.y=-.65,g.add(_,y),e.add(g),u.push(g)}const p=new I(new Ze(2.1,2.1),new Fe({map:on(),color:8246268,transparent:!0,opacity:.48,blending:Ne,depthWrite:!1}));return p.rotation.x=-Math.PI*.5,p.position.y=.04,i.add(p),{group:i,kind:"uniria",mode:"mount",riderHeight:.82,animate:(v,m,g)=>{if(m){const _=Math.sin(g*1.15);u[0].rotation.x=_*.65,u[1].rotation.x=-_*.65,u[2].rotation.x=-_*.65,u[3].rotation.x=_*.65,e.position.y=Math.abs(Math.cos(g*1.15))*.12,h.rotation.x=-.85+Math.sin(v*10)*.18}else{for(const _ of u)_.rotation.x=0;e.position.y=Math.sin(v*2.8)*.03,h.rotation.x=-.65+Math.sin(v*3.5)*.1}p.rotation.z=v*1.5}}}function r_(){const i=new we,e=new we;i.add(e);const t=new be({color:366185,emissive:417606,emissiveIntensity:.35,roughness:.42,metalness:.45}),n=new be({color:16096779,emissive:11817737,emissiveIntensity:.35,metalness:.78,roughness:.26}),s=new be({color:1096065,emissive:292951,emissiveIntensity:.6,side:lt,transparent:!0,opacity:.9,map:zs(),alphaTest:.08}),a=new I(new Ht(.46,1),t);a.scale.set(.95,.78,1.55),a.position.set(0,.88,0),a.castShadow=!0,e.add(a);const o=new I(new je(.56,.12,.54),n);o.position.set(0,1.18,-.05),e.add(o);const r=new I(new Ee(.16,.24,.62,7),t);r.position.set(0,1.24,.62),r.rotation.x=.5,e.add(r);const l=new I(new je(.32,.26,.52),t);l.position.set(0,1.48,.92),l.castShadow=!0,e.add(l);for(const m of[-1,1]){const g=new I(new ze(.055,.32,5),n);g.position.set(m*.12,1.66,.78),g.rotation.x=-.55,g.rotation.z=-m*.3;const _=new I(new dt(.032,6,6),new Fe({color:16707722}));_.position.set(m*.14,1.53,1.08),e.add(g,_)}const d=new we;d.position.set(0,.85,-.68);const f=new I(new ze(.18,.95,6),t);f.rotation.x=-Math.PI*.56,f.position.set(0,-.06,-.45),d.add(f),e.add(d);const h=[];for(const m of[-1,1]){const g=new we;g.position.set(m*.32,.72,-.08);const _=new I(new Ee(.13,.09,.68,7),t);_.position.y=-.32,_.castShadow=!0;const y=new I(new je(.18,.12,.3),n);y.position.set(0,-.66,.06),g.add(_,y),e.add(g),h.push(g)}const u=new we,c=new we;u.position.set(-.34,1.08,.1),c.position.set(.34,1.08,.1);const p=new I(new Ze(1.45,.95),s);p.position.set(-.72,.2,-.1),p.scale.x=-1,u.add(p);const v=new I(new Ze(1.45,.95),s);return v.position.set(.72,.2,-.1),c.add(v),e.add(u,c),{group:i,kind:"dinorant",mode:"mount",riderHeight:.9,animate:(m,g,_,y)=>{const x=y?.38+Math.sin(m*4.2)*.14:g?Math.abs(Math.cos(_))*.12:Math.sin(m*3)*.06;e.position.y=x;const M=y?7.8:g?8.5:4.5,w=y?.42:.26,b=Math.sin(m*M)*w;if(u.rotation.z=.25+b,c.rotation.z=-.25-b,g&&!y){const S=Math.sin(_);h[0].rotation.x=S*.55,h[1].rotation.x=-S*.55}else h[0].rotation.x=y?.45:0,h[1].rotation.x=y?.45:0;d.rotation.y=Math.sin(m*5)*.22}}}function l_(){const i=new we,e=new we;i.add(e);const t=new be({color:10033947,emissive:8330525,emissiveIntensity:.42,roughness:.5,metalness:.25}),n=new be({color:2565930,metalness:.88,roughness:.22}),s=new be({color:16436245,emissive:14251782,emissiveIntensity:.55,metalness:.9,roughness:.18}),a=new Fe({color:16486972,transparent:!0,opacity:.9,blending:Ne,depthWrite:!1}),o=new I(new je(.68,.56,1.56),t);o.position.set(0,.86,0),o.castShadow=!0,e.add(o);const r=new I(new je(.74,.24,1.05),n);r.position.set(0,1.05,.04),e.add(r);const l=new I(new je(.76,.08,.65),s);l.position.set(0,1.18,-.04),e.add(l);const d=new I(new je(.42,.36,.56),n);d.position.set(0,1.24,.96),d.castShadow=!0,e.add(d);const f=new I(new je(.28,.2,.36),t);f.position.set(0,1.15,1.28),e.add(f);for(const v of[-1,1]){const m=new I(new ze(.06,.42,6),s);m.position.set(v*.22,1.46,.84),m.rotation.x=-.62,m.rotation.z=-v*.42;const g=new I(new dt(.04,6,6),a);g.position.set(v*.14,1.28,1.24),e.add(m,g)}for(let v=0;v<4;v++){const m=new I(new ze(.08,.38,5),a);m.position.set((v%2===0?-1:1)*.34,1.22,.56-Math.floor(v/2)*.35),m.rotation.z=(v%2===0?1:-1)*.4,m.rotation.x=-.3,e.add(m)}const h=new I(new ze(.16,.85,6),a);h.position.set(0,.96,-1.04),h.rotation.x=-.95,e.add(h);const u=[],c=[[-.28,.58],[.28,.58],[-.28,-.58],[.28,-.58]];for(const[v,m]of c){const g=new we;g.position.set(v,.68,m);const _=new I(new Ee(.11,.08,.68,7),t);_.position.y=-.34,_.castShadow=!0;const y=new I(new je(.18,.24,.22),s);y.position.set(0,-.56,.04),g.add(_,y),e.add(g),u.push(g)}const p=new I(new Ze(2.55,2.55),new Fe({map:on(),color:16347926,transparent:!0,opacity:.62,blending:Ne,depthWrite:!1}));return p.rotation.x=-Math.PI*.5,p.position.y=.05,i.add(p),{group:i,kind:"fenrir",mode:"mount",riderHeight:.92,animate:(v,m,g)=>{if(m){const _=Math.sin(g*1.45);u[0].rotation.x=_*.78,u[1].rotation.x=_*.72,u[2].rotation.x=-_*.78,u[3].rotation.x=-_*.72,e.position.y=Math.abs(Math.cos(g*1.45))*.14,e.rotation.x=Math.sin(g*1.45)*.07}else{for(const _ of u)_.rotation.x=0;e.position.y=Math.sin(v*3.2)*.035,e.rotation.x=0}h.rotation.y=Math.sin(v*8.5)*.24,p.rotation.z=-v*2.6}}}class zc{group=new we;bodyPivot=new we;torsoGroup=new we;headGroup=new we;leftArm=new we;rightArm=new we;leftLeg=new we;rightLeg=new we;weaponSocket=new we;shieldSocket=new we;wingsGroup=new we;leftWingPivot=new we;rightWingPivot=new we;auraGroup=new we;auraRings=[];auraMotes=[];petSlotGroup=new we;activePetRig=null;activePetKind=null;activeWingGen=0;wingHaloRing=null;heroLight=new Ts(16765562,0,8.5,1.6);armorMat;trimMat;capeMat;weaponMat;weaponGlowMat;wingMat;wingGlowMat;floorRuneMesh;buffRingMesh;lastAppearanceKey="";baseArmorEmissive=new Se(0);baseArmorEmissiveInt=0;constructor(){const e=du();this.armorMat=new be({color:9056276,map:e.map,bumpMap:e.bumpMap,bumpScale:.06,metalness:.72,roughness:.3,emissive:new Se(0),emissiveIntensity:0}),this.trimMat=new be({color:13938487,metalness:.86,roughness:.24,emissive:new Se(0),emissiveIntensity:0}),this.capeMat=new be({color:8330525,roughness:.72,metalness:.12,side:lt}),this.weaponMat=new be({color:14412542,metalness:.92,roughness:.16,emissive:new Se(0),emissiveIntensity:0}),this.weaponGlowMat=new be({color:16707722,emissive:new Se(16096779),emissiveIntensity:.8,metalness:.6,roughness:.2}),this.wingMat=new be({color:3718648,emissive:new Se(959977),emissiveIntensity:.7,transparent:!0,opacity:.86,map:zs(),alphaTest:.08,side:lt,roughness:.25,metalness:.4}),this.wingGlowMat=new Fe({color:12248829,map:zs(),transparent:!0,opacity:.55,blending:Ne,depthWrite:!1,side:lt});const t=new be({color:15120540,roughness:.55,metalness:.05}),n=new be({color:1711662,roughness:.78,metalness:.15});this.group.add(this.bodyPivot);const s=(_,y)=>{_.position.set(y,.92,0);const x=new I(new Ee(.115,.095,.44,8),n);x.position.y=-.22,x.castShadow=!0,_.add(x);const M=new I(new At(.105,1),this.trimMat);M.position.set(0,-.44,.05),M.scale.set(.95,1,.75),_.add(M);const w=new I(new Ee(.105,.085,.44,8),this.armorMat);w.position.y=-.66,w.castShadow=!0,_.add(w);const b=new I(new je(.19,.14,.3),this.armorMat);b.position.set(0,-.86,.05),b.castShadow=!0,_.add(b),this.bodyPivot.add(_)};s(this.leftLeg,-.17),s(this.rightLeg,.17);const a=new I(new Ee(.24,.27,.24,8),this.armorMat);a.position.y=.96,a.castShadow=!0,this.bodyPivot.add(a);const o=new I(new Ee(.26,.26,.09,10),this.trimMat);o.position.y=1.05,this.bodyPivot.add(o);for(const[_,y,x]of[[0,.22,0],[-.22,.06,-.5],[.22,.06,.5],[0,-.22,Math.PI]]){const M=new I(new je(.2,.34,.06),this.armorMat);M.position.set(_,.84,y),M.rotation.y=x,M.rotation.x=-.14,M.castShadow=!0,this.bodyPivot.add(M)}this.torsoGroup.position.set(0,1.08,0),this.bodyPivot.add(this.torsoGroup);const r=new I(new Ee(.32,.23,.58,8),this.armorMat);r.position.y=.29,r.scale.set(1.08,1,.78),r.castShadow=!0,this.torsoGroup.add(r);const l=new I(new At(.18,0),this.trimMat);l.position.set(0,.36,.21),l.scale.set(1.15,1.35,.38),this.torsoGroup.add(l);const d=new I(new At(.075,0),this.weaponGlowMat);d.position.set(0,.38,.27),this.torsoGroup.add(d);const f=new I(new Ze(.56,1.02,2,4),this.capeMat);f.position.set(0,.08,-.27),f.rotation.x=.16,f.castShadow=!0,this.torsoGroup.add(f),this.headGroup.position.set(0,.64,0),this.torsoGroup.add(this.headGroup);const h=new I(new Ee(.09,.11,.12,8),n);h.position.y=.04,this.headGroup.add(h);const u=new I(new dt(.175,12,10),t);u.position.y=.2,u.scale.set(.92,1.08,.96),u.castShadow=!0,this.headGroup.add(u);const c=new I(new dt(.195,12,10,0,Math.PI*2,0,Math.PI*.62),this.armorMat);c.position.y=.22,c.castShadow=!0,this.headGroup.add(c);const p=new I(new je(.24,.08,.14),this.trimMat);p.position.set(0,.24,.13),this.headGroup.add(p);for(const _ of[-1,1]){const y=new I(new ze(.045,.24,6),this.trimMat);y.position.set(_*.16,.36,-.02),y.rotation.z=-_*.55,y.rotation.x=-.25,this.headGroup.add(y)}const v=(_,y,x)=>{_.position.set(y*.4,.5,0);const M=new I(new dt(.19,10,8),this.armorMat);M.scale.set(1.18,.88,1.05),M.position.set(y*.04,.05,0),M.castShadow=!0,_.add(M);const w=new I(new ln(.16,.032,6,12),this.trimMat);w.position.set(y*.04,.02,0),w.rotation.x=Math.PI*.5,_.add(w);const b=new I(new ze(.045,.19,5),this.trimMat);b.position.set(y*.14,.19,0),b.rotation.z=-y*.65,_.add(b);const S=new I(new Ee(.09,.08,.34,8),n);S.position.y=-.17,S.castShadow=!0,_.add(S);const L=new I(new Ee(.095,.075,.34,8),this.armorMat);L.position.y=-.46,L.castShadow=!0,_.add(L),x.position.set(0,-.6,.1),_.add(x),this.torsoGroup.add(_)};v(this.leftArm,-1,this.shieldSocket),v(this.rightArm,1,this.weaponSocket),this.wingsGroup.position.set(0,.44,-.22),this.torsoGroup.add(this.wingsGroup),this.wingsGroup.add(this.leftWingPivot,this.rightWingPivot),this.rebuildWingGeometry(1);const m=new Ze(2.3,2.3);this.floorRuneMesh=new I(m,new Fe({map:on(),color:16638023,transparent:!0,opacity:0,blending:Ne,depthWrite:!1})),this.floorRuneMesh.rotation.x=-Math.PI*.5,this.floorRuneMesh.position.y=.04,this.group.add(this.floorRuneMesh),this.buffRingMesh=new I(new Ii(.92,1.05,32),new Fe({color:4906624,transparent:!0,opacity:0,blending:Ne,side:lt,depthWrite:!1})),this.buffRingMesh.rotation.x=-Math.PI*.5,this.buffRingMesh.position.y=.07,this.group.add(this.buffRingMesh),this.group.add(this.auraGroup);for(let _=0;_<3;_++){const y=new I(new ln(.88+_*.16,.025,6,36),new Fe({color:16638023,transparent:!0,opacity:.72,blending:Ne,depthWrite:!1}));y.position.y=1.05,y.visible=!1,this.auraRings.push(y),this.auraGroup.add(y)}const g=gi();for(let _=0;_<12;_++){const y=new qn(new Pn({map:g,color:16707722,transparent:!0,opacity:.9,blending:Ne,depthWrite:!1}));y.scale.set(.28,.28,1),y.visible=!1,this.auraMotes.push(y),this.auraGroup.add(y)}this.heroLight.position.set(0,1.5,.3),this.group.add(this.heroLight),this.group.add(this.petSlotGroup)}rebuildWingGeometry(e){if(this.activeWingGen!==e&&(this.activeWingGen=e,this.leftWingPivot.clear(),this.rightWingPivot.clear(),this.wingHaloRing&&(this.wingsGroup.remove(this.wingHaloRing),this.wingHaloRing=null),this.buildWingSide(this.leftWingPivot,-1,e),this.buildWingSide(this.rightWingPivot,1,e),e===3)){const t=new I(new ln(.95,.032,6,32),new Fe({color:16707722,transparent:!0,opacity:.72,blending:Ne,depthWrite:!1}));t.position.set(0,.38,-.18),this.wingsGroup.add(t),this.wingHaloRing=t}}buildWingSide(e,t,n){const s=n===3?1.55:n===2?1.32:1.08,a=new I(new Ee(.026,.044,s,6),this.trimMat);a.position.set(t*(s*.42),.32,-.06),a.rotation.z=-t*1.05,e.add(a);const o=n===3?1.85:n===2?1.62:1.35,r=n===3?1.45:n===2?1.25:1.05,l=new I(new Ze(o,r),this.wingMat);l.position.set(t*(o*.52),.38,-.08),l.scale.x=t,l.rotation.y=-t*.32,e.add(l);const d=new I(new Ze(o*1.08,r*1.08),this.wingGlowMat);d.position.set(t*(o*.55),.4,-.1),d.scale.x=t,d.rotation.y=-t*.32,e.add(d);const f=new I(new Ze(o*.72,r*.65),this.wingMat);if(f.position.set(t*(o*.36),-.18,-.06),f.scale.x=t,f.rotation.z=-t*.44,f.rotation.y=-t*.25,e.add(f),n>=2){const h=new I(new Ze(o*.88,r*.72),this.wingGlowMat);h.position.set(t*(o*.62),.12,-.12),h.scale.x=t,h.rotation.z=-t*.22,h.rotation.y=-t*.42,e.add(h);const u=new I(new At(.11,0),this.weaponGlowMat);u.position.set(t*(o*.88),.68,-.14),e.add(u)}if(n===3){const h=new I(new Ze(o*.95,r*.78),this.wingGlowMat);h.position.set(t*(o*.68),.82,-.14),h.scale.x=t,h.rotation.z=t*.28,h.rotation.y=-t*.36,e.add(h);const u=gi();for(let c=0;c<2;c++){const p=new qn(new Pn({map:u,color:16707722,transparent:!0,opacity:.88,blending:Ne,depthWrite:!1}));p.position.set(t*(1.1+c*.55),.85-c*.35,-.16),p.scale.set(.55,.55,1),e.add(p)}}}rebuildWeaponMesh(e){if(this.weaponSocket.clear(),e==="dw"){const t=new I(new Ee(.035,.042,1.75,8),this.trimMat);t.position.set(0,.42,.08),t.rotation.x=.22;const n=new I(new At(.18,1),this.weaponGlowMat);n.position.set(0,1.32,.27);const s=new qn(new Pn({map:gi(),color:3718648,blending:Ne,depthWrite:!1}));s.position.copy(n.position),s.scale.set(.85,.85,1),this.weaponSocket.add(t,n,s)}else if(e==="fe"){const t=new I(new ln(.58,.036,8,18,Math.PI*1.05),this.trimMat);t.position.set(0,.1,.22),t.rotation.y=Math.PI*.5,t.rotation.z=-Math.PI*.52;const n=new I(new Ee(.015,.015,.95,6),this.weaponGlowMat);n.position.set(0,.1,.36),n.rotation.x=Math.PI*.5,this.weaponSocket.add(t,n)}else if(e==="dl"){const t=new I(new Ee(.04,.045,1.15,8),this.trimMat);t.position.set(0,.35,.14),t.rotation.x=.45;const n=new I(new At(.22,0),this.weaponGlowMat);n.position.set(0,.88,.38),this.weaponSocket.add(t,n)}else{const n=e==="mg"?1.52:1.32,s=new I(new Ee(.032,.032,.32,8),this.trimMat),a=new I(new je(.46,.075,.09),this.trimMat);a.position.y=.16;const o=new I(new je(.14,n,.04),this.weaponMat);o.position.y=.18+n*.5,o.castShadow=!0;const r=new I(new ze(.098,.28,4),this.weaponMat);r.position.y=.18+n+.14,r.rotation.y=Math.PI*.25;const l=new I(new je(.045,n*.94,.055),this.weaponGlowMat);l.position.y=o.position.y;const d=new we;d.add(s,a,o,r,l),d.rotation.x=1.02,this.weaponSocket.add(d)}}rebuildShieldMesh(e,t,n){if(this.shieldSocket.clear(),!e)return;const s=new be({color:new Se(t),metalness:.82,roughness:.24}),a=new be({color:new Se(n),metalness:.9,roughness:.2}),o=new I(new Ee(.38,.24,.07,6),s);o.rotation.x=Math.PI*.5,o.scale.set(.82,1,1.25),o.position.set(-.08,.12,.08),o.castShadow=!0;const r=new I(new dt(.11,8,8),a);r.position.set(-.08,.12,.14),this.shieldSocket.add(o,r)}syncAppearance(e){const t=e.equipment.armor,n=e.equipment.mainHand,s=e.equipment.wings,a=e.equipment.offHand,o=Math.max(t?.enhanceLevel??0,n?.enhanceLevel??0,e.equipment.helm?.enhanceLevel??0),r=[e.classId,t?.templateId??"",n?.templateId??"",s?.templateId??"",a?.templateId??"",e.equipment.pet?.templateId??"",o,n?.enhanceLevel??0,s?.enhanceLevel??0].join("|");if(r===this.lastAppearanceKey)return;this.lastAppearanceKey=r;const l=gt[e.classId],d=t?Re(t.templateId):null,f=n?Re(n.templateId):null,h=s?Re(s.templateId):null,u=a?Re(a.templateId):null;this.armorMat.color.set(d?.color??l.primaryColor),this.trimMat.color.set(d?.accentColor??l.secondaryColor),this.capeMat.color.set(l.primaryColor),this.weaponMat.color.set(f?.accentColor??"#e2e8f0");const c=is(o),p=is(n?.enhanceLevel??0);if(c.intensity>0?(this.baseArmorEmissive.set(c.tintColor),this.baseArmorEmissiveInt=.14+c.intensity*.42,this.armorMat.emissive.copy(this.baseArmorEmissive),this.armorMat.emissiveIntensity=this.baseArmorEmissiveInt,this.armorMat.metalness=.74+c.intensity*.18,this.armorMat.roughness=Math.max(.16,.34-c.intensity*.16),this.trimMat.emissive.set(c.tintColor),this.trimMat.emissiveIntensity=.16+c.intensity*.45):(this.baseArmorEmissive.setHex(0),this.baseArmorEmissiveInt=0,this.armorMat.emissive.setHex(0),this.armorMat.emissiveIntensity=0,this.trimMat.emissive.setHex(0),this.trimMat.emissiveIntensity=0),p.intensity>0?(this.weaponMat.emissive.set(p.tintColor),this.weaponMat.emissiveIntensity=.22+p.intensity*.55,this.weaponGlowMat.color.set(p.auraColor),this.weaponGlowMat.emissive.set(p.tintColor),this.weaponGlowMat.emissiveIntensity=.6+p.intensity*.9):(this.weaponMat.emissive.setHex(0),this.weaponMat.emissiveIntensity=0,this.weaponGlowMat.color.set(l.accentColor),this.weaponGlowMat.emissive.set(l.secondaryColor),this.weaponGlowMat.emissiveIntensity=.55),this.rebuildWeaponMesh(e.classId),this.rebuildShieldMesh(!!u,u?.color??"#64748b",u?.accentColor??"#e2e8f0"),h){const y=h.wingGen??(h.tier>=7?3:h.tier>=5?2:1);this.rebuildWingGeometry(y),this.wingsGroup.visible=!0;const x=y===3?1.18:y===2?1.08:.96;this.wingsGroup.scale.setScalar(x),this.wingMat.color.set(h.color),this.wingMat.emissive.set(h.color),this.wingMat.emissiveIntensity=(y===3?.95:y===2?.78:.62)+(s?.enhanceLevel??0)*.08,this.wingGlowMat.color.set(h.accentColor),this.wingGlowMat.opacity=y===3?.75:y===2?.62:.48,this.wingHaloRing&&this.wingHaloRing.material.color.set(h.accentColor)}else this.wingsGroup.visible=!1;const v=this.floorRuneMesh.material;c.intensity>=.5?(v.color.set(c.auraColor),v.opacity=.35+c.intensity*.5):v.opacity=0;for(let y=0;y<this.auraRings.length;y++){const x=this.auraRings[y];x.visible=y<c.ringCount,x.material.color.set(y===0?c.auraColor:c.tintColor)}const m=Math.min(this.auraMotes.length,c.particleCount);for(let y=0;y<this.auraMotes.length;y++){const x=this.auraMotes[y];x.visible=y<m,x.material.color.set(y%2===0?c.auraColor:c.tintColor)}this.heroLight.color.set(c.auraColor==="transparent"?"#ffd27a":c.auraColor),this.heroLight.intensity=c.intensity>=.7?c.intensity*3.8:.65;const _=(e.equipment.pet?Re(e.equipment.pet.templateId):null)?.petKind??null;_!==this.activePetKind&&(this.petSlotGroup.clear(),this.activePetRig=null,this.activePetKind=_,_&&(this.activePetRig=i_(_),this.petSlotGroup.add(this.activePetRig.group)))}syncSimulatedHero(e){const t=`sim|${e.classId}|${e.enhanceLevel}|${e.hasWings?1:0}|${e.teamRingColor??""}|${e.armorTint??""}`;if(t===this.lastAppearanceKey)return;this.lastAppearanceKey=t;const n=gt[e.classId];this.armorMat.color.set(e.armorTint??n.primaryColor),this.trimMat.color.set(n.secondaryColor),this.capeMat.color.set(e.teamRingColor??n.primaryColor),this.weaponMat.color.set("#e2e8f0");const s=is(e.enhanceLevel);s.intensity>0?(this.baseArmorEmissive.set(s.tintColor),this.baseArmorEmissiveInt=.14+s.intensity*.34,this.armorMat.emissive.copy(this.baseArmorEmissive),this.armorMat.emissiveIntensity=this.baseArmorEmissiveInt,this.trimMat.emissive.set(s.tintColor),this.trimMat.emissiveIntensity=.16+s.intensity*.36):(this.baseArmorEmissive.setHex(0),this.baseArmorEmissiveInt=0,this.armorMat.emissive.setHex(0),this.armorMat.emissiveIntensity=0,this.trimMat.emissive.setHex(0),this.trimMat.emissiveIntensity=0),this.weaponGlowMat.color.set(n.accentColor),this.weaponGlowMat.emissive.set(n.secondaryColor),this.weaponGlowMat.emissiveIntensity=.65,this.rebuildWeaponMesh(e.classId),this.rebuildShieldMesh(e.classId==="dk",n.primaryColor,n.secondaryColor),e.hasWings?(this.rebuildWingGeometry(e.enhanceLevel>=11?2:1),this.wingsGroup.visible=!0,this.wingsGroup.scale.setScalar(.92),this.wingMat.color.set(n.secondaryColor),this.wingMat.emissive.set(n.primaryColor),this.wingMat.emissiveIntensity=.68,this.wingGlowMat.color.set(n.accentColor),this.wingGlowMat.opacity=.5):this.wingsGroup.visible=!1;const a=this.floorRuneMesh.material;e.teamRingColor?(a.color.set(e.teamRingColor),a.opacity=.72):(a.opacity=.32,a.color.set(n.secondaryColor));for(let o=0;o<this.auraRings.length;o++)this.auraRings[o].visible=!1;for(let o=0;o<this.auraMotes.length;o++)this.auraMotes[o].visible=!1;this.heroLight.intensity=0}animate(e,t,n,s,a,o,r=!1){a>0?(this.armorMat.emissive.setHex(15680580),this.armorMat.emissiveIntensity=.65):(this.armorMat.emissive.copy(this.baseArmorEmissive),this.armorMat.emissiveIntensity=this.baseArmorEmissiveInt);const l=this.activePetRig?.mode==="mount",d=this.wingsGroup.visible&&!l&&(r||t);if(l&&this.activePetRig){const h=this.activePetRig.kind==="dinorant"&&r?.38+Math.sin(e*4.2)*.14:t?Math.abs(Math.cos(n*1.2))*.12:Math.sin(e*3)*.03;this.bodyPivot.position.y=this.activePetRig.riderHeight+h,this.leftLeg.rotation.x=-.58,this.rightLeg.rotation.x=-.58,this.leftLeg.rotation.z=.28,this.rightLeg.rotation.z=-.28,this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.35,this.torsoGroup.rotation.x=t?.16:.04,this.torsoGroup.rotation.y=Math.sin(e*2.2)*.05}else if(d){const f=r?.56:.22,h=Math.sin(e*(r?3.8:5.2))*(r?.14:.07);this.bodyPivot.position.y=f+h,this.leftLeg.rotation.z=0,this.rightLeg.rotation.z=0,this.leftLeg.rotation.x=t?.42:.18+Math.sin(e*3.2)*.08,this.rightLeg.rotation.x=t?.28:.1-Math.sin(e*3.2)*.08,this.leftArm.rotation.x=t?.22:Math.sin(e*3)*.08,this.rightArm.rotation.x=-.24-Math.sin(e*3)*.08,this.torsoGroup.rotation.x=t?.24:.08,this.torsoGroup.rotation.y=Math.sin(e*1.8)*.06}else if(t){const f=Math.sin(n);this.leftLeg.rotation.z=0,this.rightLeg.rotation.z=0,this.leftLeg.rotation.x=f*.72,this.rightLeg.rotation.x=-f*.72,this.leftArm.rotation.x=-f*.52,this.rightArm.rotation.x=f*.45-.25,this.bodyPivot.position.y=Math.abs(Math.cos(n))*.09,this.torsoGroup.rotation.x=.14,this.torsoGroup.rotation.y=Math.sin(n)*.1}else{const f=Math.sin(e*3);this.leftLeg.rotation.z=0,this.rightLeg.rotation.z=0,this.leftLeg.rotation.x=0,this.rightLeg.rotation.x=0,this.leftArm.rotation.x=f*.06,this.rightArm.rotation.x=-.22-f*.06,this.bodyPivot.position.y=f*.03,this.torsoGroup.rotation.x=0,this.torsoGroup.rotation.y=Math.sin(e*1.4)*.05}if(s>0){const f=1-s/.28,h=Math.sin(f*Math.PI);this.rightArm.rotation.x=-1.65+h*2.45,this.rightArm.rotation.z=-.3+h*.55,this.torsoGroup.rotation.y=-.45+h*.95}else this.rightArm.rotation.z=0;if(this.wingsGroup.visible){const f=r?6.8:t?7.8:4.2,h=this.activeWingGen===3?.32:this.activeWingGen===2?.28:.22,u=Math.sin(e*f)*h;this.leftWingPivot.rotation.y=.24+u,this.rightWingPivot.rotation.y=-.24-u,this.wingHaloRing&&(this.wingHaloRing.rotation.z=e*1.6)}this.floorRuneMesh.rotation.z=e*1.2,this.buffRingMesh.material.opacity=o?.45+.25*Math.sin(e*5):0;for(let f=0;f<this.auraRings.length;f++){const h=this.auraRings[f];h.visible&&(h.rotation.x=Math.PI*.35+Math.sin(e*1.7+f*1.4)*.55,h.rotation.y=e*(f%2===0?2.4:-2.9)+f)}for(let f=0;f<this.auraMotes.length;f++){const h=this.auraMotes[f];if(!h.visible)continue;const u=e*2.8+f/this.auraMotes.length*Math.PI*2,c=.78+f%3*.16;h.position.set(Math.cos(u)*c,.5+(e*.9+f*.37)%1.65,Math.sin(u)*c)}this.activePetRig&&this.activePetRig.animate(e,t,n,r)}}function c_(i){const e=new we,t=du(),n=new be({color:new Se(i.color),map:t.map,bumpMap:t.bumpMap,bumpScale:.04,roughness:.55,metalness:.25}),s=new be({color:1974832,roughness:.72,metalness:.2}),a=new be({color:13938487,metalness:.85,roughness:.24}),o=new be({color:14988952,roughness:.55});for(const c of[-1,1]){const p=new I(new je(.16,.22,.26),s);p.position.set(c*.14,.11,.04),p.castShadow=!0,e.add(p)}const r=new I(new Ee(.24,.36,.86,10),n);r.position.y=.56,r.castShadow=!0,e.add(r);const l=new I(new Ee(.26,.26,.1,10),a);l.position.y=.98,e.add(l);const d=new I(new Ee(.3,.23,.58,10),n);d.position.y=1.28,d.scale.set(1.06,1,.8),d.castShadow=!0,e.add(d);const f=new I(new je(.56,1.15,.06),new be({color:1777454,roughness:.8}));f.position.set(0,.95,-.24),f.rotation.x=.1,f.castShadow=!0,e.add(f);for(const c of[-1,1]){const p=new I(new dt(.15,8,8),a);p.position.set(c*.34,1.48,0);const v=new I(new Ee(.08,.07,.52,8),n);v.position.set(c*.38,1.22,.06),v.rotation.z=c*.16,v.rotation.x=-.25,v.castShadow=!0;const m=new I(new dt(.075,8,8),o);m.position.set(c*.41,.96,.14),e.add(p,v,m)}const h=new I(new dt(.175,12,10),o);if(h.position.y=1.76,h.scale.set(.92,1.06,.96),h.castShadow=!0,e.add(h),i.role==="priestess"){const c=new I(new dt(.19,10,8,0,Math.PI*2,0,Math.PI*.65),new be({color:16707722,roughness:.45}));c.position.y=1.78;const p=new I(new ln(.17,.028,6,14),a);p.position.y=1.92,p.rotation.x=Math.PI*.5;const v=new I(new Ee(.032,.036,2.05,8),a);v.position.set(.42,1.05,.16);const m=new I(new At(.16,1),new be({color:15324671,emissive:11032055,emissiveIntensity:1.2}));m.position.set(.42,2.12,.16),e.add(c,p,v,m)}else if(i.role==="blacksmith"){const c=new I(new ze(.12,.2,6),s);c.position.set(0,1.62,.12),c.rotation.x=Math.PI;const p=new I(new Ee(.03,.03,.95,6),s);p.position.set(.44,1.18,.28),p.rotation.x=.75;const v=new I(new je(.18,.2,.36),a);v.position.set(.44,1.48,.56),e.add(c,p,v)}else if(i.role==="goblin_preview"||i.role==="chaos_goblin"){const c=new I(new ze(.22,.36,6),a);c.position.y=2.04;const p=new I(new Ht(.24,0),new be({color:16638023,emissive:16347926,emissiveIntensity:1.35}));p.position.set(.42,1.16,.24);const v=new I(new Ee(.36,.24,.55,8),new be({color:3868516,emissive:9647082,emissiveIntensity:.65,metalness:.75,roughness:.25}));v.position.set(-.68,.28,.32),e.add(c,p,v)}else{const c=new I(new dt(.205,10,8,0,Math.PI*2,0,Math.PI*.65),n);c.position.y=1.79;const p=new I(new At(.12,0),new be({color:16707722,emissive:3718648,emissiveIntensity:1.2}));p.position.set(.42,.98,.24),e.add(c,p)}const u=new I(new Ze(2.1,2.1),new Fe({map:on(),color:new Se(i.color),transparent:!0,opacity:.52,blending:Ne,depthWrite:!1}));return u.rotation.x=-Math.PI*.5,u.position.y=.05,u.name="npc_rune",e.add(u),e}const se=.036;function d_(i,e,t,n){switch(n.biome){case"atlans_sea":i.background=new Se(269614),i.fog=new gn(336696,.022),e.color.setHex(8246268),e.intensity=2,t.color.setHex(3718648),t.groundColor.setHex(468536),t.intensity=1.15;break;case"snow_village":i.background=new Se(1781831),i.fog=new gn(2045519,.014),e.color.setHex(14742270),e.intensity=2.2,t.color.setHex(12248829),t.groundColor.setHex(3359061),t.intensity=1.1;break;case"dungeon_crypt":i.background=new Se(854548),i.fog=new gn(1183004,.024),e.color.setHex(12891645),e.intensity=1.45,t.color.setHex(8141549),t.groundColor.setHex(1577760),t.intensity=.8;break;case"lost_tower":i.background=new Se(1116953),i.fog=new gn(1445152,.022),e.color.setHex(16557477),e.intensity=1.6,t.color.setHex(11032055),t.groundColor.setHex(1839128),t.intensity=.85;break;case"icarus_sky":i.background=new Se(860484),i.fog=new gn(1058896,.012),e.color.setHex(16707722),e.intensity=2.4,t.color.setHex(8246268),t.groundColor.setHex(1981023),t.intensity=1.2;break;case"blood_castle":i.background=new Se(1902348),i.fog=new gn(2623760,.018),e.color.setHex(16622767),e.intensity=2.05,t.color.setHex(16007006),t.groundColor.setHex(3017490),t.intensity=1;break;case"devil_square":i.background=new Se(1181212),i.fog=new gn(1771561,.019),e.color.setHex(15324671),e.intensity=1.95,t.color.setHex(12616956),t.groundColor.setHex(2624540),t.intensity=1.05;break;case"chaos_castle":i.background=new Se(1705739),i.fog=new gn(2492687,.017),e.color.setHex(16628340),e.intensity=2.15,t.color.setHex(16347926),t.groundColor.setHex(3868944),t.intensity=1.05;break;case"illusion_temple":i.background=new Se(529705),i.fog=new gn(794168,.015),e.color.setHex(14742270),e.intensity=2.2,t.color.setHex(3718648),t.groundColor.setHex(1516884),t.intensity=1.12;break;default:i.background=new Se(857364),i.fog=new gn(1121305,.015),e.color.setHex(16768936),e.intensity=2.15,t.color.setHex(8959128),t.groundColor.setHex(1779224),t.intensity=.95;break}}function u_(i){const e=new we,t=[],n=[],s=[],a=[],o=[],r=i.width*se,l=i.height*se,d=Zv(i.biome),f=new be({map:d.map,bumpMap:d.bumpMap,bumpScale:i.biome==="atlans_sea"?.24:.16,roughness:i.biome==="snow_village"?.62:i.biome==="atlans_sea"?.72:.86,metalness:i.biome==="icarus_sky"?.22:.06}),h=new I(new Ze(r,l,1,1),f);h.rotation.x=-Math.PI*.5,h.position.set(r*.5,i.biome==="chaos_castle"?-7.5:0,l*.5),h.receiveShadow=!0,e.add(h);const u=i.safeZone.x*se,c=i.safeZone.y*se,p=i.safeZone.radius*se,v=t_(),m=new be({map:v.map,bumpMap:v.bumpMap,bumpScale:.12,roughness:.82,metalness:.12,color:i.biome==="atlans_sea"?3902632:i.biome==="icarus_sky"?14870768:i.biome==="blood_castle"?7888998:i.biome==="devil_square"?5785958:10265519}),g=new be({color:i.biome==="atlans_sea"?3718648:i.biome==="devil_square"?12616956:13938487,metalness:.82,roughness:.25}),_=new Ee(.32,.38,2.6,8),y=new je(.86,.24,.86),x=gi();if(p>.5){const R=new I(new Oa(p*1.05,48),new be({map:e_(),transparent:!0,roughness:.78,metalness:.14,color:i.biome==="atlans_sea"?6211302:i.biome==="snow_village"?13362421:14077895}));if(R.rotation.x=-Math.PI*.5,R.position.set(u,.025,c),R.receiveShadow=!0,e.add(R),i.biome!=="blood_castle")for(let D=0;D<8;D++){if(D===2||D===0)continue;const C=D/8*Math.PI*2,B=u+Math.cos(C)*(p*.96),H=c+Math.sin(C)*(p*.96),F=new I(_,m);F.position.set(B,1.3,H),F.castShadow=!0,F.receiveShadow=!0,e.add(F);const Z=new I(y,g);Z.position.set(B,2.68,H),e.add(Z);const $=i.biome==="atlans_sea"?3718648:i.biome==="lost_tower"?16007006:16749099,Y=new qn(new Pn({map:x,color:$,blending:Ne,transparent:!0,opacity:.92,depthWrite:!1}));Y.position.set(B,3.05,H),Y.scale.set(1.15,1.45,1),e.add(Y);let ee;(D===1||D===5)&&(ee=new Ts($,4.2,16,1.6),ee.position.set(B,3.2,H),e.add(ee)),n.push({sprite:Y,light:ee,phase:D*1.3})}}if(i.biome==="blood_castle"){const R=600*se,D=1380*se,C=320*se,B=new Fe({color:10033947,transparent:!0,opacity:.58,blending:Ne,depthWrite:!1});for(const Y of[-1,1]){const ee=new I(new Ze(18,D+14),B);ee.rotation.x=-Math.PI*.5,ee.position.set(R+Y*(C*.5+9.2),.015,980*se),e.add(ee)}const H=new I(new Ze(C*.36,D),new be({color:8330525,emissive:4524554,emissiveIntensity:.45,roughness:.65}));H.rotation.x=-Math.PI*.5,H.position.set(R,.03,980*se),e.add(H);const F=new je(.65,1.1,D);for(const Y of[-1,1]){const ee=new I(F,m);ee.position.set(R+Y*(C*.5+.35),.55,980*se),ee.castShadow=!0,ee.receiveShadow=!0,e.add(ee)}const Z=new I(new Ee(3.8,4.4,.45,8),m);Z.position.set(600*se,.22,420*se),Z.receiveShadow=!0,e.add(Z);const $=new I(new Ze(7.6,7.6),new Fe({map:on(),color:3718648,transparent:!0,opacity:.62,blending:Ne,depthWrite:!1}));$.rotation.x=-Math.PI*.5,$.position.set(600*se,.48,420*se),e.add($),a.push($)}else if(i.biome==="devil_square"){const R=700*se,D=700*se,C=new I(new Ii(15.2,16.8,8),new be({color:8266446,emissive:5774471,emissiveIntensity:.65,roughness:.4}));C.rotation.x=-Math.PI*.5,C.position.set(R,.04,D),e.add(C);const B=new I(new Ee(3.1,3.8,.55,8),m);B.position.set(R,.27,D),B.receiveShadow=!0,e.add(B);const H=new I(new Ze(11.5,11.5),new Fe({map:on(),color:15680580,transparent:!0,opacity:.72,blending:Ne,depthWrite:!1}));H.rotation.x=-Math.PI*.5,H.position.set(R,.06,D),e.add(H),a.push(H);const F=new I(new At(.95,0),new be({color:16007006,emissive:15680580,emissiveIntensity:1.4,roughness:.15,metalness:.6}));F.position.set(R,2.15,D),e.add(F),t.push({obj:F,phase:.5,amp:.25});const Z=new Ts(16007006,6,22,1.5);Z.position.set(R,3.2,D),e.add(Z)}let M,w,b;if(i.biome==="chaos_castle"){const R=Fn*se,D=Bn*se;M=[];const C=new I(new Oa(28,32),new Fe({color:10033947,transparent:!0,opacity:.42,blending:Ne,depthWrite:!1}));C.rotation.x=-Math.PI*.5,C.position.set(R,-6.2,D),e.add(C);const B=vn[3]*se,H=new I(new Ee(B,B*.94,1.4,16),m);H.position.set(R,-.7,D),H.receiveShadow=!0,e.add(H);const F=new I(new Ze(B*1.7,B*1.7),new Fe({map:on(),color:16347926,transparent:!0,opacity:.55,blending:Ne,depthWrite:!1}));F.rotation.x=-Math.PI*.5,F.position.set(R,.04,D),e.add(F),a.push(F);const Z=[[vn[1]*se,vn[0]*se,0],[vn[2]*se,vn[1]*se,1],[vn[3]*se,vn[2]*se,2]];for(const[Y,ee,Me]of Z){const Pe=new we;Pe.position.set(R,0,D);const K=new be({map:v.map,bumpMap:v.bumpMap,bumpScale:.14,color:Me===0?7032662:Me===1?8084836:9071988,roughness:.78,metalness:.18,emissive:new Se(0),emissiveIntensity:0}),ne=12,me=(Y+ee)*.5,ve=ee-Y-.12,re=2*Math.PI*me/ne-.16,Oe=new je(re,1.05,ve),bt=[];for(let De=0;De<ne;De++){const st=De/ne*Math.PI*2,at=new I(Oe,K);at.position.set(Math.cos(st)*me,-.52,Math.sin(st)*me),at.rotation.y=-st+Math.PI*.5,at.receiveShadow=!0,at.castShadow=!0,Pe.add(at),bt.push({mesh:at,baseAngle:st})}e.add(Pe),M.push({ringIndex:Me,group:Pe,segments:bt,material:K})}w=new I(new Ii(.96,1.02,48),new Fe({color:16347926,transparent:!0,opacity:.85,side:lt,blending:Ne,depthWrite:!1})),w.rotation.x=-Math.PI*.5,w.position.set(R,.08,D),w.scale.setScalar(vn[0]*se),e.add(w);const $=new Ts(16347926,5.5,28,1.4);$.position.set(R,6.5,D),e.add($)}else if(i.biome==="illusion_temple"){const R=Hn.x*se,D=Hn.y*se,C=new I(new Ze(r*.48,l*.86),new Fe({color:165063,transparent:!0,opacity:.14,depthWrite:!1}));C.rotation.x=-Math.PI*.5,C.position.set(r*.25,.02,D),e.add(C);const B=new I(new Ze(r*.48,l*.86),new Fe({color:14427686,transparent:!0,opacity:.14,depthWrite:!1}));B.rotation.x=-Math.PI*.5,B.position.set(r*.75,.02,D),e.add(B);const H=new I(new Ze(.42,l*.88),new Fe({color:16638023,transparent:!0,opacity:.45,blending:Ne,depthWrite:!1}));H.rotation.x=-Math.PI*.5,H.position.set(R,.03,D),e.add(H);const F=(Pe,K,ne)=>{const me=new I(new Ee(2.8,3.3,.45,8),m);me.position.set(Pe,.22,K),me.receiveShadow=!0,e.add(me);const ve=new I(new At(.95,0),new be({color:ne,emissive:ne,emissiveIntensity:1.25,roughness:.2,metalness:.6}));ve.scale.set(.85,1.8,.85),ve.position.set(Pe,2.35,K),e.add(ve),t.push({obj:ve,phase:Pe,amp:.14});const re=new I(new Ze(7.2,7.2),new Fe({map:on(),color:ne,transparent:!0,opacity:.78,blending:Ne,depthWrite:!1}));re.rotation.x=-Math.PI*.5,re.position.set(Pe,.06,K),e.add(re),a.push(re);const Oe=new Ts(ne,5.2,18,1.5);Oe.position.set(Pe,3.4,K),e.add(Oe)};F(bn.x*se,bn.y*se,3718648),F(xi.x*se,xi.y*se,16007006);const Z=new I(new Ee(2.1,2.5,.36,8),g);Z.position.set(R,.18,D),e.add(Z);const $=new I(new Ze(6,6),new Fe({map:on(),color:16638023,transparent:!0,opacity:.65,blending:Ne,depthWrite:!1}));$.rotation.x=-Math.PI*.5,$.position.set(R,.05,D),e.add($),a.push($),b=new we;const Y=new I(new At(.55,0),new be({color:16707722,emissive:16096779,emissiveIntensity:1.6,metalness:.85,roughness:.12})),ee=new I(new ln(.85,.055,8,28),new Fe({color:16638023,transparent:!0,opacity:.9,blending:Ne,depthWrite:!1})),Me=new I(new Ee(.28,.45,7.5,12,1,!0),new Fe({color:16707722,transparent:!0,opacity:.42,blending:Ne,side:lt,depthWrite:!1}));Me.position.y=3.2,b.add(Y,ee,Me),b.position.set(R,1.6,D),e.add(b)}let S,L;if(i.biome==="atlans_sea"){const R=n_(),D=R.clone();D.needsUpdate=!0,D.repeat.set(9,7),S=new I(new Ze(r,l),new Fe({map:R,color:6809849,transparent:!0,opacity:.44,blending:Ne,depthWrite:!1})),S.rotation.x=-Math.PI*.5,S.position.set(r*.5,.04,l*.5),e.add(S),L=new I(new Ze(r,l),new Fe({map:D,color:2282478,transparent:!0,opacity:.28,blending:Ne,depthWrite:!1})),L.rotation.x=-Math.PI*.5,L.position.set(r*.5,.06,l*.5),e.add(L);const C=new Ee(1.1,3.2,18,10,1,!0),B=new Fe({color:6809849,transparent:!0,opacity:.085,blending:Ne,side:lt,depthWrite:!1}),H=[{x:u,z:c},...i.spots.map(F=>({x:F.x*se,z:F.y*se}))];for(const F of H){const Z=new I(C,B);Z.position.set(F.x-1.5,8.5,F.z-1.5),Z.rotation.z=-.28,Z.rotation.x=.16,e.add(Z),o.push(Z)}}const k=on();for(const R of i.spots){const D=new I(new Ze(R.radius*se*1.6,R.radius*se*1.6),new Fe({map:k,color:R.isBossSpot?16281969:16436245,transparent:!0,opacity:R.isBossSpot?.2:.08,blending:Ne,depthWrite:!1}));D.rotation.x=-Math.PI*.5,D.position.set(R.x*se,.03,R.y*se),e.add(D)}const P={stone:m,wood:new be({color:4532505,roughness:.9}),foliageDark:new be({color:1916960,roughness:.85}),foliageLight:new be({color:3105579,roughness:.82}),pine:new be({color:1986143,roughness:.8}),snow:new be({color:15398655,roughness:.55}),roof:new be({color:6035737,roughness:.72,metalness:.15}),windowGlow:new be({color:16707722,emissive:16096779,emissiveIntensity:1.5}),rock:new be({color:i.biome==="atlans_sea"?1461859:i.biome==="snow_village"?6583435:4937059,roughness:.88,metalness:.1}),crystal:new be({color:i.biome==="icarus_sky"?16638023:3718648,emissive:i.biome==="icarus_sky"?16096779:165063,emissiveIntensity:.85,roughness:.15,metalness:.4,transparent:!0,opacity:.88}),kelp:new be({color:1357990,map:Jv(),emissive:889992,emissiveIntensity:.28,roughness:.55,transparent:!0,alphaTest:.15,side:lt}),coralPalette:[new be({color:16007006,emissive:12456508,emissiveIntensity:.35,roughness:.55}),new be({color:16486972,emissive:12730636,emissiveIntensity:.32,roughness:.55}),new be({color:12616956,emissive:8266446,emissiveIntensity:.38,roughness:.55}),new be({color:3003583,emissive:1013358,emissiveIntensity:.4,roughness:.5})]};for(const R of i.obstacles)h_(R,e,P,t,n,x);for(const R of i.portals){const D=new we;D.position.set(R.x*se,0,R.y*se);const C=new I(new ln(1.35,.14,10,28),new be({color:3718648,emissive:165063,emissiveIntensity:1.2,metalness:.8,roughness:.2}));C.position.y=1.65,D.add(C);const B=new I(new Ee(1.18,1.18,3.1,18,1,!0),new Fe({color:6333946,transparent:!0,opacity:.36,blending:Ne,side:lt,depthWrite:!1}));B.position.y=1.55,D.add(B);const H=new I(new Ze(3.2,3.2),new Fe({map:k,color:3718648,transparent:!0,opacity:.78,blending:Ne,depthWrite:!1}));H.rotation.x=-Math.PI*.5,H.position.y=.05,D.add(H),e.add(D),s.push(D)}for(const R of i.npcs){const D=c_(R);D.position.set(R.x*se,0,R.y*se),D.rotation.y=.4,e.add(D);const C=D.getObjectByName("npc_rune");C&&a.push(C)}return{group:e,causticsLayer1:S,causticsLayer2:L,godRays:o,swayProps:t,flames:n,portals:s,npcRunes:a,chaosRings:M,chaosSafeRing:w,templeRelicGroup:b,dispose:()=>{e.traverse(R=>{R instanceof I&&R.geometry?.dispose()})}}}function h_(i,e,t,n,s,a){const o=i.x*se,r=i.y*se,l=i.scale,d=new we;switch(d.position.set(o,0,r),d.rotation.y=i.variant*1.47%(Math.PI*2),i.kind){case"house":{const f=2.6*l,h=2.4*l,u=new I(new je(f,h,f*.9),t.stone);u.position.y=h*.5,u.castShadow=!0,u.receiveShadow=!0,d.add(u);const c=new I(new ze(f*.85,2.1*l,4),t.roof);c.position.y=h+1.05*l,c.rotation.y=Math.PI*.25,c.castShadow=!0,d.add(c);const p=new I(new Ee(.45*l,.52*l,h*1.35,8),t.stone);p.position.set(f*.45,h*.67,f*.35),p.castShadow=!0,d.add(p);const v=new I(new ze(.58*l,1.15*l,8),t.roof);v.position.set(f*.45,h*1.35+.55*l,f*.35),d.add(v);for(const m of[-.55*l,.55*l]){const g=new I(new je(.36*l,.56*l,.08),t.windowGlow);g.position.set(m,h*.56,f*.46),d.add(g)}break}case"tree":{const f=new I(new Ee(.18*l,.32*l,1.9*l,7),t.wood);f.position.y=.95*l,f.castShadow=!0,d.add(f);const h=new we;h.position.y=2*l;const u=[[0,.45,0,1.05,!1],[-.65,.05,.3,.78,!0],[.62,.1,-.25,.82,!1],[.15,.95,.15,.72,!0]];for(const[c,p,v,m,g]of u){const _=new I(new Ht(m*l,1),g?t.foliageLight:t.foliageDark);_.position.set(c*l,p*l,v*l),_.castShadow=!0,h.add(_)}d.add(h),n.push({obj:h,phase:i.x*.05,amp:.045});break}case"pine":{const f=new I(new Ee(.14*l,.22*l,1.1*l,6),t.wood);f.position.y=.55*l,d.add(f);for(let h=0;h<3;h++){const u=(1.1+h*.85)*l,c=(1.15-h*.26)*l,p=new I(new ze(c,1.35*l,7),t.pine);p.position.y=u,p.castShadow=!0,d.add(p);const v=new I(new ze(c*.72,.65*l,7),t.snow);v.position.y=u+.36*l,d.add(v)}break}case"coral":{const f=t.coralPalette[i.variant%t.coralPalette.length],h=new I(new Ht(.72*l,1),t.rock);h.scale.set(1.25,.5,1.15),h.position.y=.22*l,d.add(h);for(let c=0;c<6;c++){const p=c/6*Math.PI*2+.3,v=(.65+c%3*.28)*l,m=new I(new ze(.14*l,v,6),f);m.position.set(Math.cos(p)*.34*l,.28*l+v*.42,Math.sin(p)*.34*l),m.rotation.z=-Math.cos(p)*.46,m.rotation.x=Math.sin(p)*.46,m.castShadow=!0,d.add(m);const g=new I(new Ht(.14*l,0),f);g.position.set(Math.cos(p)*.55*l,.28*l+v*.82,Math.sin(p)*.55*l),d.add(g)}const u=new we;for(let c=0;c<4;c++){const p=new I(new Ze(.72*l,(1.9+c%2*.55)*l),t.kelp);p.position.set((c-1.5)*.24*l,(.95+c%2*.25)*l,(c%2-.5)*.28*l),p.rotation.y=c*.85,u.add(p)}d.add(u),n.push({obj:u,phase:i.x*.04+i.y*.03,amp:.16});break}case"crystal":{for(let f=0;f<3;f++){const h=(1.4+(f===0?.9:0))*l,u=new I(new ze((.32-f*.06)*l,h,5),t.crystal);u.position.set((f-1)*.28*l,h*.45,f%2*.2*l),u.rotation.z=(f-1)*.26,u.castShadow=!0,d.add(u)}break}case"brazier":{const f=new I(new Ee(.42*l,.56*l,1.1*l,6),t.stone);f.position.y=.55*l,f.castShadow=!0,d.add(f);const h=new qn(new Pn({map:a,color:16739115,blending:Ne,transparent:!0,opacity:.92,depthWrite:!1}));h.position.y=1.45*l,h.scale.set(1.25*l,1.55*l,1),d.add(h),s.push({sprite:h,phase:i.x*.1});break}case"pillar":case"statue":{const f=(2.4+i.variant%2*.9)*l,h=new I(new Ee(.32*l,.4*l,f,8),t.stone);h.position.y=f*.5,h.castShadow=!0,h.receiveShadow=!0;const u=new I(new je(1*l,.32*l,1*l),t.stone);u.position.y=.16*l,d.add(h,u);break}default:{const f=new I(new Ht(.75*l,1),t.rock);f.scale.set(1.2,.78,1),f.position.y=.42*l,f.castShadow=!0,f.receiveShadow=!0;const h=new I(new Ht(.46*l,0),t.rock);h.position.set(.55*l,.25*l,.28*l),d.add(f,h);break}}e.add(d)}function f_(i){const e=new we,t=new we;e.add(t);const n=i.bodyStyle==="hydra"||i.bodyStyle==="bahamut"||i.bodyStyle==="dragon_bud"||i.bodyStyle==="drakan"||i.bodyStyle==="phoenix"||i.bodyStyle==="golden_dragon"||i.bodyStyle==="golden_lizard",s=n?jv():null,a=!!i.isGolden,o=new be({color:new Se(a?"#ffd700":i.colorPrimary),map:s?.map??null,bumpMap:s?.bumpMap??null,bumpScale:n?.12:0,roughness:a?.16:n?.3:i.isBoss?.36:.52,metalness:a?.92:i.bodyStyle==="death_knight"||i.bodyStyle==="skeleton"?.72:n?.38:.25,emissive:new Se(a?"#f59e0b":i.glowColor??"#000000"),emissiveIntensity:a?.42:i.isWorldBoss?.32:i.isBoss?.18:.05}),r=new be({color:new Se(a?"#fef08a":i.colorSecondary),roughness:a?.14:.3,metalness:a?.95:.62,emissive:new Se(a?"#fde047":i.glowColor??i.colorSecondary),emissiveIntensity:a?.65:i.isBoss?.38:.16}),l=new Fe({color:i.isBoss?16707722:16726832}),d={};let f=2;const h=new I(new Ii(.68,.84,28),new Fe({color:15680580,transparent:!0,opacity:.9,side:lt,depthWrite:!1}));if(h.rotation.x=-Math.PI*.5,h.position.y=.05,h.visible=!1,e.add(h),d.targetRing=h,i.isBoss){const u=new I(new Ze(3.8,3.8),new Fe({map:on(),color:new Se(i.glowColor??"#f97316"),transparent:!0,opacity:.62,blending:Ne,depthWrite:!1}));u.rotation.x=-Math.PI*.5,u.position.y=.04,e.add(u),d.bossRune=u}switch(i.bodyStyle){case"spider":{f=1.25;const u=new I(new dt(.46,12,10),o);u.position.set(0,.48,-.34),u.scale.set(.95,.82,1.28),u.castShadow=!0,t.add(u);const c=new I(new At(.24,0),r);c.position.set(0,.78,-.34),c.scale.set(.7,.35,1.3),t.add(c);const p=new I(new dt(.28,10,8),o);p.position.set(0,.42,.22),p.castShadow=!0,t.add(p);for(const m of[-1,1]){const g=new I(new dt(.055,6,6),l);g.position.set(m*.11,.49,.44);const _=new I(new ze(.04,.19,5),r);_.position.set(m*.09,.28,.48),_.rotation.x=2.6,t.add(g,_)}const v=[];for(let m of[-1,1])for(let g=0;g<4;g++){const _=new we;_.position.set(m*.24,.42,.18-g*.18),_.rotation.y=m*(.45-g*.32);const y=new I(new Ee(.04,.032,.56,6),o);y.position.set(m*.22,.14,0),y.rotation.z=-m*1.05,y.castShadow=!0;const x=new I(new Ee(.032,.015,.68,6),o);x.position.set(m*.56,-.14,0),x.rotation.z=m*.34,x.castShadow=!0,_.add(y,x),t.add(_),v.push(_)}d.legs=v;break}case"hydra":{const u=i.id==="nine_head_hydra"||i.id==="wb_hydra",c=i.isWorldBoss?1.48:u?1.25:1.08;f=4.2*c,t.scale.setScalar(c);const p=new I(new Ht(1.08,1),o);p.position.y=.72,p.scale.set(1.18,.85,1.05),p.castShadow=!0,t.add(p);for(let x=0;x<8;x++){const M=x/8*Math.PI*2,w=new I(new ze(.24,1.15,5),o);w.position.set(Math.cos(M)*1.15,.38,Math.sin(M)*1.05),w.rotation.z=-Math.cos(M)*1.12,w.rotation.x=Math.sin(M)*1.12,w.castShadow=!0,t.add(w);const b=new I(new ze(.11,.68,4),r);b.position.set(Math.cos(M)*.96,1.12,Math.sin(M)*.88),b.rotation.z=-Math.cos(M)*.62,b.rotation.x=Math.sin(M)*.62,t.add(b)}const v=u?5:3,m=[];for(let x=0;x<v;x++){const M=(x-(v-1)*.5)/Math.max(1,(v-1)*.5),w=x===Math.floor(v/2),b=new we;b.position.set(M*.78,1.24,w?.24:-.05),b.rotation.z=-M*.34,b.rotation.x=.22;const S=new I(new Ee(.24,.32,.95,8),o);S.position.y=.45,S.castShadow=!0,b.add(S);const L=new we;L.position.set(0,.88,0);const k=new I(new Ee(.18,.24,.88,8),o);k.position.y=.42,k.castShadow=!0;const P=new I(new ze(.12,.45,4),r);P.position.set(0,.42,-.22),P.rotation.x=-.9,L.add(k,P),b.add(L);const R=new we;R.position.set(0,.86,.08);const D=new I(new Ht(.26,1),o);D.position.set(0,.14,.08),D.scale.set(.95,.78,1.2),D.castShadow=!0;const C=new I(new ze(.21,.56,6),o);C.position.set(0,.12,.42),C.rotation.x=Math.PI*.5,C.scale.set(1,1,.65);const B=new I(new ze(.15,.48,5),o);B.position.set(0,-.06,.36),B.rotation.x=Math.PI*.58;const H=new I(new Ze(.75,.58),r);H.material=new be({color:new Se(i.colorSecondary),emissive:new Se(i.glowColor??i.colorSecondary),emissiveIntensity:.45,map:zs(),alphaTest:.1,transparent:!0,side:lt}),H.position.set(0,.2,-.14);const F=new I(new dt(.12,8,8),new Fe({color:u?3718648:16732754}));F.position.set(0,.03,.44),R.add(D,C,B,H,F);for(const Z of[-1,1]){const $=new I(new ze(.065,.46,5),r);$.position.set(Z*.2,.34,-.04),$.rotation.x=-.65,$.rotation.z=-Z*.35;const Y=new I(new dt(.06,6,6),l);Y.position.set(Z*.19,.22,.34),R.add($,Y)}L.add(R),t.add(b),m.push({base:b,mid:L,head:R,phase:x*1.35})}d.hydraNecks=m;const g=new we;g.position.set(0,2.75*c,.65);const _=new I(new Ee(.24,.34,1,10,1,!0),new Fe({color:u?2282478:15680580,transparent:!0,opacity:.72,blending:Ne,side:lt,depthWrite:!1}));_.rotation.x=Math.PI*.5,_.position.z=.5;const y=new I(new Ee(.1,.12,1,8,1,!0),new Fe({color:16777215,transparent:!0,opacity:.95,blending:Ne,depthWrite:!1}));y.rotation.x=Math.PI*.5,y.position.z=.5,g.add(_,y),g.visible=!1,e.add(g),d.beamGroup=g;break}case"valkyrie":{f=2.45;const u=new be({color:13363446,roughness:.42,metalness:.15}),c=[];let p=t,v=.96,m=0;for(let w=0;w<4;w++){const b=new we;b.position.set(0,w===0?v:-.34,w===0?m:-.14);const S=.24-w*.04,L=.2-w*.04,k=new I(new Ee(S,L,.42,8),o);if(k.position.y=-.18,k.rotation.x=.42,k.castShadow=!0,b.add(k),w===3){const P=new I(new ze(.46,.52,4),r);P.position.set(0,-.42,-.18),P.rotation.x=1.25,P.scale.set(1.25,1,.24),b.add(P)}p.add(b),p=b,c.push(b)}d.tailSegs=c;const g=new I(new Ee(.24,.18,.56,8),r);g.position.y=1.26,g.castShadow=!0,t.add(g);const _=new I(new dt(.17,10,8),u);_.position.y=1.72,t.add(_);const y=new I(new ze(.22,.36,5),r);y.position.set(0,1.92,-.05),y.rotation.x=-.35,t.add(y);const x=new we;x.position.set(.28,1.38,.16);const M=new I(new ln(.55,.032,6,16,Math.PI*1.05),r);M.rotation.y=Math.PI*.5,M.rotation.z=-Math.PI*.52,x.add(M),t.add(x),d.weaponArm=x;break}case"bahamut":{f=1.95;const u=new I(new dt(.52,12,10),o);u.position.set(0,.92,.05),u.scale.set(.86,.72,1.55),u.castShadow=!0,t.add(u);for(let v=0;v<4;v++){const m=new I(new ze(.12,.45-v*.05,4),r);m.position.set(0,1.32-v*.05,.35-v*.28),m.rotation.x=-.4,t.add(m)}const c=new we;c.position.set(0,.92,-.72);const p=new I(new ze(.42,.72,4),r);p.rotation.x=-Math.PI*.5,p.scale.set(.24,1,1.15),p.position.z=-.32,c.add(p),t.add(c),d.tailSegs=[c];for(const v of[-1,1]){const m=new I(new dt(.065,6,6),l);m.position.set(v*.26,1.02,.65),t.add(m)}break}case"dragon_bud":case"drakan":case"phoenix":case"golden_dragon":{const u=i.bodyStyle==="phoenix"?1.55:i.bodyStyle==="golden_dragon"?1.48:i.bodyStyle==="drakan"?1.25:.78;f=2.6*u,t.scale.setScalar(u);const c=new I(new Ee(.28,.34,.95,8),o);c.position.set(0,1.15,0),c.rotation.x=.75,c.castShadow=!0,t.add(c);const p=new I(new ze(.24,.56,6),o);p.position.set(0,1.62,.56),p.rotation.x=Math.PI*.48,t.add(p);for(const _ of[-1,1]){const y=new I(new dt(.055,6,6),l);y.position.set(_*.14,1.68,.66),t.add(y)}const v=_=>{const y=new we;y.position.set(_*.28,1.38,.1);const x=new I(new Ee(.035,.045,1.25,6),r);x.position.set(_*.56,.22,-.08),x.rotation.z=-_*1.18;const M=new I(new ze(.76,1.35,3),new be({color:new Se(i.colorSecondary),emissive:new Se(i.glowColor??i.colorSecondary),emissiveIntensity:i.bodyStyle==="phoenix"?1:.32,roughness:.35,side:lt}));return M.position.set(_*.68,.05,-.14),M.rotation.z=-_*1.45,M.scale.set(.95,1,.12),M.castShadow=!0,y.add(x,M),t.add(y),y};d.leftWing=v(-1),d.rightWing=v(1);const m=new we;m.position.set(0,.85,-.45);const g=new I(new ze(.14,1.1,6),o);g.rotation.x=-1.25,g.position.set(0,-.12,-.48),m.add(g),t.add(m),d.tailSegs=[m];break}case"bc_gate":{f=5.2;const u=new be({color:4470330,roughness:.85,metalness:.2}),c=new be({color:2565930,roughness:.32,metalness:.88,emissive:10033947,emissiveIntensity:.35});for(const g of[-1,1]){const _=new I(new je(1.8,4.8,1.8),u);_.position.set(g*4.5,2.4,0),_.castShadow=!0,_.receiveShadow=!0,t.add(_);const y=new I(new ze(1.3,1.8,4),c);y.position.set(g*4.5,5.5,0),y.rotation.y=Math.PI*.25,t.add(y)}const p=new I(new je(10.6,1.35,1.5),u);p.position.set(0,4.15,0),p.castShadow=!0,t.add(p);const v=new I(new je(7.2,3.6,.55),o);v.position.set(0,1.8,0),v.castShadow=!0,t.add(v);for(let g=-3;g<=3;g++){const _=new I(new je(.18,3.5,.72),c);_.position.set(g*1,1.8,0),t.add(_)}const m=new I(new ln(.95,.14,8,20),r);m.position.set(0,2,.38),t.add(m);break}case"bc_statue":{f=5;const u=new be({color:3718648,emissive:165063,emissiveIntensity:.95,roughness:.12,metalness:.45,transparent:!0,opacity:.86}),c=new be({color:16707722,emissive:16436245,emissiveIntensity:1.5,roughness:.12,metalness:.92}),p=new I(new Ee(1.4,1.75,.9,8),r);p.position.y=.45,t.add(p);const v=new I(new At(1.35,0),u);v.scale.set(.95,2.2,.95),v.position.y=2.65,v.castShadow=!0,t.add(v);const m=new I(new je(.22,2.1,.1),c);m.position.y=2.65;const g=new I(new je(.85,.16,.16),c);g.position.y=1.95,t.add(m,g);for(const _ of[-1,1]){const y=new I(new ze(.75,2.4,4),u);y.position.set(_*1.45,2.85,-.2),y.rotation.z=-_*.65,y.scale.set(.65,1,.25),t.add(y)}break}case"ice_golem":{f=2.65*1.78,t.scale.setScalar(1.78);const c=new be({color:8246268,emissive:959977,emissiveIntensity:.72,roughness:.15,metalness:.35}),p=[];for(const x of[-1,1]){const M=new we;M.position.set(x*.32,.92,0);const w=new I(new Ht(.32,0),o);w.scale.set(.75,1.45,.8),w.position.y=-.45,w.castShadow=!0,M.add(w),t.add(M),p.push(M)}d.legs=p;const v=new I(new Ht(.68,1),o);v.position.y=1.42,v.scale.set(1.22,1.15,.92),v.castShadow=!0,t.add(v);const m=new I(new At(.26,0),new Fe({color:14742270}));m.position.set(0,1.44,.56),t.add(m);for(const x of[-1,1]){const M=new I(new ze(.34,.95,5),c);M.position.set(x*.78,1.85,0),M.rotation.z=-x*.45,M.castShadow=!0,t.add(M)}const g=new I(new At(.32,0),c);g.position.y=2.12,t.add(g);for(const x of[-1,1]){const M=new I(new dt(.06,6,6),l);M.position.set(x*.12,2.14,.25),t.add(M)}const _=new we;_.position.set(0,2.4,.7);const y=new I(new Ee(.28,.42,1,10,1,!0),new Fe({color:3718648,transparent:!0,opacity:.78,blending:Ne,side:lt,depthWrite:!1}));y.rotation.x=Math.PI*.5,y.position.z=.5,_.add(y),_.visible=!1,e.add(_),d.beamGroup=_;break}case"kundun":{f=2.75*1.9,t.scale.setScalar(1.9);const c=new be({color:16436245,emissive:14251782,emissiveIntensity:.65,metalness:.9,roughness:.2}),p=new I(new ze(.62,1.45,8),o);p.position.y=.85,p.castShadow=!0,t.add(p);const v=new I(new Ee(.46,.34,.78,8),o);v.position.y=1.56,v.castShadow=!0,t.add(v);for(const S of[-1,1]){const L=new I(new Ht(.28,0),c);L.position.set(S*.56,1.84,0),t.add(L)}const m=new I(new Ht(.26,1),o);m.position.y=2.15,t.add(m);for(const S of[-1,1]){const L=new I(new ze(.08,.62,5),c);L.position.set(S*.24,2.46,0),L.rotation.z=-S*.55;const k=new I(new dt(.055,6,6),l);k.position.set(S*.1,2.18,.22),t.add(L,k)}const g=S=>{const L=new we;L.position.set(S*.36,1.72,-.22);const k=new I(new ze(.95,1.85,3),new be({color:8330525,emissive:15680580,emissiveIntensity:.55,roughness:.3,side:lt}));return k.position.set(S*.78,.12,-.14),k.rotation.z=-S*1.38,k.scale.set(1,1,.12),L.add(k),t.add(L),L};d.leftWing=g(-1),d.rightWing=g(1);const _=new we;_.position.set(.58,1.65,.12);const y=new I(new Ee(.045,.055,2.2,6),c);y.position.set(0,.1,.22),y.rotation.x=.35;const x=new I(new At(.22,0),new Fe({color:15680580}));x.position.set(0,1.15,.58),_.add(y,x),t.add(_),d.weaponArm=_;const M=new we;M.position.set(0,2.6,.75);const w=new I(new Ee(.32,.45,1,10,1,!0),new Fe({color:15680580,transparent:!0,opacity:.78,blending:Ne,side:lt,depthWrite:!1}));w.rotation.x=Math.PI*.5,w.position.z=.5;const b=new I(new Ee(.12,.16,1,8,1,!0),new Fe({color:16638023,transparent:!0,opacity:.95,blending:Ne,depthWrite:!1}));b.rotation.x=Math.PI*.5,b.position.z=.5,M.add(w,b),M.visible=!1,e.add(M),d.beamGroup=M;break}default:{const u=i.bodyStyle==="golden_titan"?1.56:i.bodyStyle==="golden_lizard"?1.48:i.bodyStyle==="golden_goblin"?1.18:i.isBoss?1.42:i.bodyStyle==="death_knight"||i.bodyStyle==="yeti"?1.15:.96;f=2.45*u,t.scale.setScalar(u);const c=[];for(const y of[-1,1]){const x=new we;x.position.set(y*.2,.85,0);const M=new I(new Ee(.12,.09,.82,7),o);M.position.y=-.41,M.castShadow=!0,x.add(M),t.add(x),c.push(x)}d.legs=c;const p=new I(new Ee(.38,.25,.72,8),o);p.position.y=1.24,p.scale.set(1.12,1,.82),p.castShadow=!0,t.add(p);for(const y of[-1,1]){const x=new I(new Ht(.22,0),r);x.position.set(y*.46,1.5,0),x.castShadow=!0,t.add(x)}const v=new I(new Ht(.22,1),o);v.position.y=1.82,v.castShadow=!0,t.add(v);for(const y of[-1,1]){const x=new I(new dt(.045,6,6),l);if(x.position.set(y*.09,1.85,.19),t.add(x),i.bodyStyle==="bull"||i.bodyStyle==="balrog"||i.bodyStyle==="gorgon"||i.bodyStyle==="death_knight"){const M=new I(new ze(.06,.38,5),r);M.position.set(y*.2,2.02,.04),M.rotation.z=-y*.55,M.rotation.x=.25,t.add(M)}}const m=new we;m.position.set(.48,1.44,.08);const g=new I(new Ee(.038,.042,1.35,6),r);g.position.set(0,-.15,.28),g.rotation.x=.95;const _=new I(new je(.18,.54,.06),r);_.position.set(0,.28,.72),_.rotation.x=.95,m.add(g,_),t.add(m),d.weaponArm=m;break}}if(i.isBoss||i.isGolden){const u=new qn(new Pn({map:gi(),color:new Se(i.isGolden?"#facc15":i.glowColor??"#f97316"),transparent:!0,opacity:i.isGolden?.65:i.isWorldBoss?.58:.42,blending:Ne,depthWrite:!1}));u.position.y=f*.48;const c=i.isWorldBoss?4.8:i.isGolden?4:3.2;u.scale.set(c,c,1),t.add(u)}return{group:e,body:t,primaryMat:o,secondaryMat:r,baseEmissiveHex:new Se(i.isGolden?"#f59e0b":i.glowColor??"#000000").getHex(),baseEmissiveInt:i.isGolden?.44:i.isWorldBoss?.34:i.isBoss?.28:.06,animParts:d,heightOffset:f}}function p_(i,e,t,n,s,a,o,r,l,d){if(i.animParts.targetRing&&(i.animParts.targetRing.visible=o&&a===0),i.animParts.bossRune&&(i.animParts.bossRune.rotation.z=-e*1.1),s>0?(i.primaryMat.emissive.setHex(16347926),i.primaryMat.emissiveIntensity=.72,i.body.position.z=-.18*(s/.16)):(i.primaryMat.emissive.setHex(i.baseEmissiveHex),i.primaryMat.emissiveIntensity=i.baseEmissiveInt,i.body.position.z=0),a>0){i.body.rotation.x=-a*1.45,i.body.position.y=-a*.45;const f=Math.max(.01,1-Math.max(0,(a-.55)/.45));i.body.scale.y=f,i.animParts.beamGroup&&(i.animParts.beamGroup.visible=!1);return}else i.body.rotation.x=0,i.body.position.y=0;if(i.animParts.legs){const f=n?.58:.08;for(let h=0;h<i.animParts.legs.length;h++)i.animParts.legs[h].rotation.x=Math.sin(t+h*Math.PI*.5)*f}if(i.animParts.leftWing&&i.animParts.rightWing){const f=Math.sin(e*8.5+t*.3)*.52;i.animParts.leftWing.rotation.z=f,i.animParts.rightWing.rotation.z=-f,i.body.position.y=.25+Math.sin(e*4.5)*.18}if(i.animParts.tailSegs)for(let f=0;f<i.animParts.tailSegs.length;f++)i.animParts.tailSegs[f].rotation.y=Math.sin(e*5.2-f*.8)*.28;if(i.animParts.hydraNecks)for(const f of i.animParts.hydraNecks)f.base.rotation.x=.22+Math.sin(e*2.6+f.phase)*.16,f.mid.rotation.x=Math.sin(e*3.2+f.phase)*.22,f.mid.rotation.z=Math.cos(e*2.4+f.phase)*.18,f.head.rotation.x=r>0?-.15:Math.sin(e*3.8+f.phase)*.14;if(i.animParts.weaponArm&&(i.animParts.weaponArm.rotation.x=n?Math.sin(t)*.45:Math.sin(e*2.5)*.12),i.animParts.beamGroup)if(r>0){const f=Math.max(1.2,Math.hypot(l,d));i.animParts.beamGroup.visible=!0,i.animParts.beamGroup.scale.set(.75+Math.sin(e*45)*.25,.75+Math.sin(e*45)*.25,f),i.animParts.beamGroup.rotation.set(.28,0,0)}else i.animParts.beamGroup.visible=!1}class m_{group=new we;dropMap=new Map;projectileMeshes=[];particleSprites=[];slashArcs=[];ringMeshes=[];pillarMeshes=[];shardMeshes=[];dropCrystalGeo=new At(.24,0);dropCoinGeo=new Ee(.22,.22,.08,10);dropBeamGeo=new Ee(.18,.32,6.2,10,1,!0);dropRuneGeo=new Ze(1.4,1.4);constructor(){const e=gi(),t=on(),n=new dt(.22,8,8),s=new dt(.14,6,6),a=new ln(.75,.11,6,16,Math.PI*.85),o=new ze(.11,.95,5);for(let u=0;u<60;u++){const c=new we,p=new Fe({color:16777215,transparent:!0,opacity:.95,blending:Ne,depthWrite:!1}),v=new I(n,p);v.name="orb";const m=new I(s,p);m.position.z=-.35,m.name="tail1";const g=new I(s,p);g.position.z=-.68,g.scale.setScalar(.7),g.name="tail2";const _=new I(a,p);_.rotation.x=Math.PI*.5,_.rotation.z=-Math.PI*.42,_.name="crescent";const y=new I(o,p);y.rotation.x=Math.PI*.5,y.name="arrow";const x=new qn(new Pn({map:e,color:16777215,blending:Ne,transparent:!0,opacity:.85,depthWrite:!1}));x.scale.set(.9,.9,1),x.name="glow",c.add(v,m,g,_,y,x),c.visible=!1,this.projectileMeshes.push(c),this.group.add(c)}for(let u=0;u<180;u++){const c=new qn(new Pn({map:e,color:16777215,transparent:!0,opacity:1,blending:Ne,depthWrite:!1}));c.visible=!1,this.particleSprites.push(c),this.group.add(c)}const r=Qv(),l=new Ze(2.4,2.4);for(let u=0;u<18;u++){const c=new I(l,new Fe({map:r,color:16347926,transparent:!0,opacity:.92,blending:Ne,side:lt,depthWrite:!1}));c.rotation.x=-Math.PI*.5,c.visible=!1,this.slashArcs.push(c),this.group.add(c)}const d=new Ze(2,2);for(let u=0;u<20;u++){const c=new I(d,new Fe({map:t,color:16638023,transparent:!0,opacity:.85,blending:Ne,depthWrite:!1}));c.rotation.x=-Math.PI*.5,c.visible=!1,this.ringMeshes.push(c),this.group.add(c)}const f=new Ee(.65,.85,7.5,16,1,!0);for(let u=0;u<8;u++){const c=new I(f,new Fe({color:16638023,transparent:!0,opacity:.55,blending:Ne,side:lt,depthWrite:!1}));c.visible=!1,this.pillarMeshes.push(c),this.group.add(c)}const h=new ze(.18,1.05,5);for(let u=0;u<28;u++){const c=new I(h,new Fe({color:8246268,transparent:!0,opacity:.9,blending:Ne,depthWrite:!1}));c.rotation.x=Math.PI,c.visible=!1,this.shardMeshes.push(c),this.group.add(c)}}sync(e){this.syncDrops(e.drops,e.worldTime),this.syncProjectiles(e),this.syncParticles(e)}syncDrops(e,t){const n=new Set,s=on();for(let a=0;a<e.length;a++){const o=e[a];n.add(o.id);let r=this.dropMap.get(o.id);if(!r){const l=new we,d=!!o.zen,f=new I(d?this.dropCoinGeo:this.dropCrystalGeo,new be({color:new Se(o.beamColor),emissive:new Se(o.beamColor),emissiveIntensity:d?.55:1.15,metalness:.85,roughness:.18}));f.position.y=.32,l.add(f);let h,u;o.beamStrength>.25&&(h=new I(this.dropBeamGeo,new Fe({color:new Se(o.beamColor),transparent:!0,opacity:Math.min(.62,.24+o.beamStrength*.18),blending:Ne,side:lt,depthWrite:!1})),h.position.y=3.1,h.scale.set(.65+o.beamStrength*.25,.6+o.beamStrength*.35,.65+o.beamStrength*.25),l.add(h),u=new I(this.dropRuneGeo,new Fe({map:s,color:new Se(o.beamColor),transparent:!0,opacity:.65,blending:Ne,depthWrite:!1})),u.rotation.x=-Math.PI*.5,u.position.y=.05,l.add(u)),l.position.set(o.x*se,0,o.y*se),this.group.add(l),r={group:l,crystal:f,beam:h,rune:u},this.dropMap.set(o.id,r)}if(r.crystal.rotation.y=t*2.6+o.id,r.crystal.position.y=.32+Math.sin(t*4.5+o.id)*.1,r.rune&&(r.rune.rotation.z=t*1.8),r.beam){const l=.85+.2*Math.sin(t*6+o.id);r.beam.material.opacity=Math.min(.65,.24+o.beamStrength*.18)*l}}for(const[a,o]of this.dropMap.entries())n.has(a)||(this.group.remove(o.group),this.dropMap.delete(a))}syncProjectiles(e){const t=e.projectiles.items;for(let n=0;n<this.projectileMeshes.length;n++){const s=t[n],a=this.projectileMeshes[n];if(!s||!s.active){a.visible=!1;continue}a.visible=!0,a.position.set(s.x*se,1.15,s.y*se),a.rotation.y=Math.PI*.5-s.angle;const o=a.getObjectByName("orb"),r=a.getObjectByName("tail1"),l=a.getObjectByName("tail2"),d=a.getObjectByName("crescent"),f=a.getObjectByName("arrow"),h=a.getObjectByName("glow");o.material.color.set(s.color),h.material.color.set(s.accentColor);const c=s.style==="crescent",p=s.style==="arrow",v=s.style==="evil_spirit";d.visible=c,f.visible=p,o.visible=!c&&!p,r.visible=v||s.style==="fire_chain",l.visible=v,v&&(r.position.x=Math.sin(s.age*24)*.18,l.position.x=Math.sin(s.age*24-1.2)*.24)}}syncParticles(e){const t=e.particles.items;let n=0,s=0,a=0,o=0,r=0;for(let l=0;l<t.length;l++){const d=t[l];if(!d.active)continue;const f=d.age/d.maxAge,h=d.size+(d.endSize-d.size)*f,u=d.x*se,c=d.y*se;if(d.kind==="slash_arc"&&s<this.slashArcs.length){const p=this.slashArcs[s++];p.visible=!0,p.position.set(u,1.05,c);const v=Math.max(.4,h*se);p.scale.set(v,v,1),p.rotation.z=d.angle;const m=p.material;m.color.set(d.color),m.opacity=Math.max(0,d.alpha*.92)}else if(d.kind==="ring"&&a<this.ringMeshes.length){const p=this.ringMeshes[a++];p.visible=!0,p.position.set(u,.08,c);const v=Math.max(.3,h*se);p.scale.set(v,v,1),p.rotation.z=d.age*3.2;const m=p.material;m.color.set(d.color),m.opacity=Math.max(0,d.alpha*.85)}else if(d.kind==="pillar"&&o<this.pillarMeshes.length){const p=this.pillarMeshes[o++];p.visible=!0,p.position.set(u,3.6,c);const v=Math.max(.4,h*se*.7);p.scale.set(v,1,v),p.rotation.y=d.age*3;const m=p.material;m.color.set(d.color),m.opacity=Math.max(0,d.alpha*.62)}else if(d.kind==="shard"&&r<this.shardMeshes.length){const p=this.shardMeshes[r++];p.visible=!0;const v=Math.max(.3,(1-f)*5.2);p.position.set(u,v,c);const m=p.material;m.color.set(d.color),m.opacity=Math.max(0,d.alpha*.92)}else if(n<this.particleSprites.length){const p=this.particleSprites[n++];p.visible=!0;const v=d.kind==="bubble"?.35+f*3.8:.95+(1-f)*.55;p.position.set(u,v,c);const m=Math.max(.14,h*se*2.4);p.scale.set(m,m,1);const g=p.material;g.color.set(d.color.startsWith("rgba")?"#a5f3fc":d.color),g.opacity=Math.max(0,d.alpha*(d.kind==="bubble"?.65:.92))}}for(let l=n;l<this.particleSprites.length;l++)this.particleSprites[l].visible=!1;for(let l=s;l<this.slashArcs.length;l++)this.slashArcs[l].visible=!1;for(let l=a;l<this.ringMeshes.length;l++)this.ringMeshes[l].visible=!1;for(let l=o;l<this.pillarMeshes.length;l++)this.pillarMeshes[l].visible=!1;for(let l=r;l<this.shardMeshes.length;l++)this.shardMeshes[l].visible=!1}clearDrops(){for(const e of this.dropMap.values())this.group.remove(e.group);this.dropMap.clear()}}class g_{renderer;scene=new bh;camera;dirLight=new Gh(16768936,2.15);hemiLight=new Oh(8959128,1779224,.95);heroRig=new zc;vfx=new m_;monsterRigs=new Map;simHeroRigs=new Map;moveMarker;raycaster=new $h;groundPlane=new Jn(new z(0,1,0),0);ndc=new Ge;hitPoint=new z;projVec=new z;env=null;currentMapId=null;constructor(e){this.renderer=new Og({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.toneMapping=Xr,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=nd,this.renderer.outputColorSpace=Pt,this.camera=new xn(40,390/844,.5,160),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(1024,1024),this.dirLight.shadow.camera.near=2,this.dirLight.shadow.camera.far=65;const t=20;this.dirLight.shadow.camera.left=-t,this.dirLight.shadow.camera.right=t,this.dirLight.shadow.camera.top=t,this.dirLight.shadow.camera.bottom=-t,this.dirLight.shadow.bias=-8e-4,this.scene.add(this.hemiLight),this.scene.add(this.dirLight),this.scene.add(this.dirLight.target),this.scene.add(this.heroRig.group),this.scene.add(this.vfx.group),this.moveMarker=new I(new Ii(.45,.62,24),new Fe({color:16638023,transparent:!0,opacity:.85,side:lt,blending:Ne,depthWrite:!1})),this.moveMarker.rotation.x=-Math.PI*.5,this.moveMarker.position.y=.06,this.moveMarker.visible=!1,this.scene.add(this.moveMarker)}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=Math.max(.2,e/Math.max(1,t)),this.camera.updateProjectionMatrix()}screenToWorld(e,t,n,s){return this.ndc.set(e/n*2-1,-(t/s)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPoint)?{x:this.hitPoint.x/se,y:this.hitPoint.z/se}:null}ensureMapScene(e){if(!(this.currentMapId===e.map.id&&this.env)){this.env&&(this.scene.remove(this.env.group),this.env.dispose());for(const t of this.monsterRigs.values())this.scene.remove(t.group);this.monsterRigs.clear(),this.vfx.clearDrops(),this.currentMapId=e.map.id,d_(this.scene,this.dirLight,this.hemiLight,e.map),this.env=u_(e.map),this.scene.add(this.env.group)}}render(e,t,n,s){this.ensureMapScene(s);const a=s.quality.getProfile();this.renderer.shadowMap.enabled=a.tier!=="low";const o=s.worldTime,r=s.player.x*se,l=s.player.y*se,d=s.cameraX*se,f=s.cameraY*se,h=n>t,u=h?10.5:12.2,c=h?15.8:14.2,p=h?13.8:13.2;if(this.camera.position.set(d+u,c,f+p),this.camera.lookAt(d,.95,f+(h?.8:.2)),this.dirLight.position.set(d+12,24,f+10),this.dirLight.target.position.set(d,0,f),this.dirLight.target.updateMatrixWorld(),this.heroRig.syncAppearance(s.player),this.heroRig.group.position.set(r,0,l),this.heroRig.group.rotation.y=Math.PI*.5-s.playerFacing,this.heroRig.animate(o,s.playerMoving,s.playerAnimPhase,s.playerAttackAnim,s.playerHitFlash,s.activeBuffs.length>0,s.map.id==="icarus"),s.moveTarget){this.moveMarker.visible=!0,this.moveMarker.position.set(s.moveTarget.x*se,.07,s.moveTarget.y*se);const y=.85+Math.sin(o*9)*.15;this.moveMarker.scale.setScalar(y)}else this.moveMarker.visible=!1;if(this.env){if(this.env.causticsLayer1&&this.env.causticsLayer2){const y=a.enableCaustics;if(this.env.causticsLayer1.visible=y,this.env.causticsLayer2.visible=y,y){const x=this.env.causticsLayer1.material,M=this.env.causticsLayer2.material;x.map&&(x.map.offset.x=o*.045%1,x.map.offset.y=o*.032%1),M.map&&(M.map.offset.x=-o*.035%1,M.map.offset.y=o*.048%1)}}for(let y=0;y<this.env.godRays.length;y++){const x=this.env.godRays[y];x.visible=a.enableCaustics,x.material.opacity=.075+Math.sin(o*1.4+y)*.025}for(let y=0;y<this.env.swayProps.length;y++){const x=this.env.swayProps[y];x.obj.rotation.z=Math.sin(o*2.2+x.phase)*x.amp}for(let y=0;y<this.env.flames.length;y++){const x=this.env.flames[y],M=.88+Math.sin(o*15+x.phase)*.14;x.sprite.scale.set(1.15*M,1.45*M,1),x.light&&(x.light.intensity=3.8*M)}for(let y=0;y<this.env.portals.length;y++){const x=this.env.portals[y];x.children[0].rotation.z=o*1.6,x.children[2].rotation.z=-o*1.4}for(let y=0;y<this.env.npcRunes.length;y++)this.env.npcRunes[y].rotation.z=o*.9;if(this.env.chaosRings&&s.chaosCastle){const y=s.chaosCastle,x=.5+.5*Math.sin(o*14);for(const M of this.env.chaosRings){const w=y.ringStates[M.ringIndex],b=y.ringFallProgress[M.ringIndex];if(w==="warning")M.material.emissive.setHex(15680580),M.material.emissiveIntensity=.45+x*1.15,M.group.position.y=Math.sin(o*32)*.04;else if(w==="collapsed"){M.material.emissive.setHex(10033947),M.material.emissiveIntensity=Math.max(0,.7*(1-b)),M.group.visible=b<.99,M.group.position.y=-b*b*11.5;for(let S=0;S<M.segments.length;S++){const L=M.segments[S];L.mesh.rotation.x=b*(S%2===0?.85:-.65)}}else M.material.emissive.setHex(0),M.material.emissiveIntensity=0,M.group.position.y=0,M.group.visible=!0}if(this.env.chaosSafeRing){this.env.chaosSafeRing.scale.setScalar(y.safeRadius*se);const M=this.env.chaosSafeRing.material;y.warningRingIndex!==null?(M.color.setHex(15680580),M.opacity=.55+x*.45):(M.color.setHex(16347926),M.opacity=.72)}}if(this.env.templeRelicGroup&&s.illusionTemple){const y=s.illusionTemple.relic;if(this.env.templeRelicGroup.visible=y.status!=="respawning",this.env.templeRelicGroup.visible){const x=y.status==="carried"?3.15:1.45+Math.sin(o*4)*.28;this.env.templeRelicGroup.position.set(y.x*se,x,y.y*se),this.env.templeRelicGroup.rotation.y=o*2.2}}}const v=new Set,m=y=>{v.add(y.id);let x=this.simHeroRigs.get(y.id);x||(x=new zc,this.simHeroRigs.set(y.id,x),this.scene.add(x.group)),x.group.visible=!0,x.syncSimulatedHero({classId:y.classId,enhanceLevel:y.enhanceLevel,hasWings:y.hasWings,teamRingColor:y.teamRingColor,armorTint:y.armorTint}),x.group.position.set(y.x*se,y.yOffset??0,y.y*se),x.group.rotation.y=Math.PI*.5-y.facing,x.animate(o,y.moving,y.animPhase,y.attackAnim,y.hitFlash,!1,s.map.id==="icarus")};for(const y of s.aiParty)m({id:`party_${y.id}`,classId:y.classId,enhanceLevel:y.enhanceVisual,hasWings:y.hasWings,teamRingColor:"#38bdf8",x:y.x,y:y.y,facing:y.facing,moving:y.moving,animPhase:y.animPhase,attackAnim:y.attackAnim,hitFlash:y.hitFlash});if(s.chaosCastle)for(const y of s.chaosCastle.aiFighters)!y.alive&&(!y.eliminatedByFall||y.fallDepth>=13)||m({id:`cc_${y.id}`,classId:y.classId,enhanceLevel:9,hasWings:!0,teamRingColor:"#f97316",x:y.x,y:y.y,yOffset:-y.fallDepth,facing:y.facing,moving:y.moving,animPhase:y.animPhase,attackAnim:y.attackAnim,hitFlash:y.hitFlash});if(s.illusionTemple)for(const y of s.illusionTemple.fighters)y.isPlayerControlled||!y.alive||m({id:`it_${y.id}`,classId:y.classId,enhanceLevel:9,hasWings:!0,teamRingColor:y.team==="blue"?"#38bdf8":"#ef4444",armorTint:y.team==="blue"?"#1d4ed8":"#b91c1c",x:y.x,y:y.y,facing:y.facing,moving:y.moving,animPhase:y.animPhase,attackAnim:y.attackAnim,hitFlash:y.hitFlash});for(const[y,x]of this.simHeroRigs)v.has(y)||(x.group.visible=!1);const g=980*980,_=new Set;for(let y=0;y<s.monsters.length;y++){const x=s.monsters[y];_.add(x.id);let M=this.monsterRigs.get(x.id);M||(M=f_(x.template),this.monsterRigs.set(x.id,M),this.scene.add(M.group));const w=x.x-s.cameraX,b=x.y-s.cameraY,S=(x.alive||x.deathAnim>0&&x.deathAnim<1)&&w*w+b*b<g;if(M.group.visible=S,!S)continue;M.group.position.set(x.x*se,0,x.y*se),M.group.rotation.y=Math.PI*.5-x.facing;const L=Math.hypot(x.vx,x.vy)>2,k=(x.beamTargetX-x.x)*se,P=(x.beamTargetY-x.y)*se;p_(M,o,x.animPhase,L,x.hitFlash,x.deathAnim,x.id===s.targetMonsterId,x.beamTimer,k,P)}if(this.monsterRigs.size>_.size)for(const[y,x]of this.monsterRigs)_.has(y)||(this.scene.remove(x.group),this.monsterRigs.delete(y));this.vfx.sync(s),this.renderer.render(this.scene,this.camera),e&&this.renderProjectedOverlay(e,t,n,s)}projectToScreen(e,t,n,s,a){if(this.projVec.set(e,t,n).project(this.camera),this.projVec.z<-1||this.projVec.z>1)return null;const o=(this.projVec.x*.5+.5)*s,r=(-this.projVec.y*.5+.5)*a;return o<-80||o>s+80||r<-60||r>a+60?null:{x:o,y:r}}renderProjectedOverlay(e,t,n,s){e.clearRect(0,0,t,n),e.textAlign="center";const a=s.player,o=ni(s.phase4.pkSim.pkScore),r=Math.max(a.equipment.armor?.enhanceLevel??0,a.equipment.mainHand?.enhanceLevel??0,a.equipment.helm?.enhanceLevel??0),l=this.projectToScreen(a.x*se,2.55,a.y*se,t,n);if(l){const f=r>=7?` [+${r}]`:"",h=o.score!==0?`[${o.shortTag}] `:"",u=s.phase4.guild?`<${s.phase4.guild.name}> `:"",c=`${h}${u}${a.name} Lv.${a.level}${f}`;e.font="bold 11.5px system-ui, sans-serif",e.lineWidth=3.2,e.strokeStyle="rgba(0, 0, 0, 0.9)",e.strokeText(c,l.x,l.y),e.fillStyle=o.score!==0?o.nameColor:r>=10?"#fde047":"#f8fafc",e.fillText(c,l.x,l.y)}for(const f of s.aiParty){const h=this.projectToScreen(f.x*se,2.55,f.y*se,t,n);if(!h)continue;e.font="bold 10.5px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0, 0, 0, 0.92)";const u=`[AI隊友] ${f.name}`;e.strokeText(u,h.x,h.y),e.fillStyle="#7dd3fc",e.fillText(u,h.x,h.y)}if(s.chaosCastle)for(const f of s.chaosCastle.aiFighters){if(!f.alive)continue;const h=this.projectToScreen(f.x*se,2.65,f.y*se,t,n);if(!h)continue;const u=Math.max(0,Math.min(1,f.hp/f.maxHp));e.fillStyle="rgba(4, 6, 12, 0.86)",e.fillRect(h.x-24,h.y,48,5),e.fillStyle="#f97316",e.fillRect(h.x-23,h.y+1,46*u,3),e.font="bold 10.5px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,0.92)",e.strokeText(f.name,h.x,h.y-5),e.fillStyle="#fdba74",e.fillText(f.name,h.x,h.y-5)}if(s.illusionTemple){const f=s.illusionTemple,h=(u,c,p,v)=>{const m=this.projectToScreen(u*se,3.6,c*se,t,n);m&&(e.font="bold 11.5px system-ui, sans-serif",e.lineWidth=3.2,e.strokeStyle="rgba(0,0,0,0.92)",e.strokeText(p,m.x,m.y),e.fillStyle=v,e.fillText(p,m.x,m.y))};if(h(bn.x,bn.y,`🛡️ 聖光藍方祭壇 (${f.blueScore}分)`,"#7dd3fc"),h(xi.x,xi.y,`🔥 暗影紅方祭壇 (${f.redScore}分)`,"#fda4af"),f.relic.status!=="respawning"){const u=this.projectToScreen(f.relic.x*se,f.relic.status==="carried"?4.1:2.5,f.relic.y*se,t,n);if(u){e.font="bold 12px system-ui, sans-serif",e.lineWidth=3.5,e.strokeStyle="rgba(0,0,0,0.95)";const c=f.relic.status==="carried"?"👑 持有聖物中！":"👑 黃金聖物（搶奪！）";e.strokeText(c,u.x,u.y),e.fillStyle="#fde047",e.fillText(c,u.x,u.y)}}for(const u of f.fighters){if(u.isPlayerControlled||!u.alive)continue;const c=this.projectToScreen(u.x*se,2.65,u.y*se,t,n);if(!c)continue;const p=Math.max(0,Math.min(1,u.hp/u.maxHp));e.fillStyle="rgba(4, 6, 12, 0.86)",e.fillRect(c.x-24,c.y,48,5),e.fillStyle=u.team==="blue"?"#38bdf8":"#ef4444",e.fillRect(c.x-23,c.y+1,46*p,3),e.font="bold 10.5px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,0.92)";const m=`${u.team==="blue"?"[藍方AI] ":"[紅方AI] "}${u.name.replace(" [本機模擬]","")}`;e.strokeText(m,c.x,c.y-5),e.fillStyle=u.team==="blue"?"#bae6fd":"#fecaca",e.fillText(m,c.x,c.y-5)}}for(const f of s.map.npcs){const h=this.projectToScreen(f.x*se,2.5,f.y*se,t,n);h&&(e.font="bold 11px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,0.9)",e.strokeText(f.name,h.x,h.y-12),e.fillStyle="#fef08a",e.fillText(f.name,h.x,h.y-12),e.font="10px system-ui, sans-serif",e.strokeText(f.title,h.x,h.y),e.fillStyle="#cbd5e1",e.fillText(f.title,h.x,h.y))}for(const f of s.map.portals){const h=this.projectToScreen(f.x*se,3.2,f.y*se,t,n);if(!h)continue;e.font="bold 11px system-ui, sans-serif";const u=e.measureText(f.label).width+14;e.fillStyle="rgba(6, 12, 24, 0.8)",e.strokeStyle="rgba(56, 189, 248, 0.75)",e.lineWidth=1,e.beginPath(),e.roundRect(h.x-u*.5,h.y-14,u,18,5),e.fill(),e.stroke(),e.fillStyle="#bae6fd",e.fillText(f.label,h.x,h.y-1)}for(let f=0;f<s.monsters.length;f++){const h=s.monsters[f];if(!h.alive)continue;const u=this.monsterRigs.get(h.id);if(!u||!u.group.visible)continue;const c=this.projectToScreen(h.x*se,u.heightOffset+.3,h.y*se,t,n);if(!c)continue;const p=h.id===s.targetMonsterId,v=!!(h.template.isBoss||h.template.isGolden||h.template.isWorldBoss||h.template.isObjective),m=p||v||h.aggroed,g=h.template.isWorldBoss||h.template.isObjective?88:h.template.isBoss?68:40,_=Math.max(0,Math.min(1,h.hp/h.maxHp));if(e.fillStyle="rgba(4, 6, 12, 0.86)",e.fillRect(c.x-g*.5,c.y,g,v?6:5),e.fillStyle=h.template.isGolden?"#facc15":h.template.isWorldBoss?"#f43f5e":h.template.isObjective==="bc_statue"?"#38bdf8":h.template.isBoss?"#f59e0b":"#ef4444",e.fillRect(c.x-g*.5+1,c.y+1,(g-2)*_,v?4:3),m){e.font=v?"bold 12px system-ui, sans-serif":"10.5px system-ui, sans-serif",e.lineWidth=3.2,e.strokeStyle="rgba(0,0,0,0.92)";const y=h.template.isWorldBoss?"☠ 世界BOSS ":h.template.isGolden?"★ ":h.template.isObjective==="bc_gate"?"🛡 ":h.template.isObjective==="bc_statue"?"💎 ":h.template.isBoss?"👑 ":"",x=h.invulnerable?" [封印中]":"",M=h.template.isObjective?"":` Lv.${h.template.level}`,w=`${y}${h.template.name}${M}${x}`;e.strokeText(w,c.x,c.y-6),e.fillStyle=h.template.isGolden?"#fef08a":h.template.isWorldBoss?"#fda4af":h.template.isObjective==="bc_statue"?"#7dd3fc":h.template.isBoss?"#fde047":"#f8fafc",e.fillText(w,c.x,c.y-6)}}for(let f=0;f<s.drops.length;f++){const h=s.drops[f],u=this.projectToScreen(h.x*se,.85,h.y*se,t,n);if(!u)continue;e.font=h.beamStrength>=2?"bold 11px system-ui, sans-serif":"10px system-ui, sans-serif";const c=e.measureText(h.label).width+10;e.fillStyle="rgba(6, 9, 18, 0.82)",e.beginPath(),e.roundRect(u.x-c*.5,u.y-11,c,16,4),e.fill(),e.fillStyle=h.item?.excellentAffixes.length?"#4ade80":h.beamStrength>=2?"#f5d0fe":h.zen?"#fde047":"#e2e8f0",e.fillText(h.label,u.x,u.y+1)}const d=s.floatingTexts.items;for(let f=0;f<d.length;f++){const h=d[f];if(!h.active)continue;const u=h.age/h.maxAge,c=u>.7?(1-u)/.3:1,p=1.65+u*1.45,v=this.projectToScreen(h.x*se,p,h.y*se,t,n);if(!v)continue;const m=Math.round(14.5*h.scale);e.save(),e.globalAlpha=Math.max(0,c),e.font=`900 ${m}px system-ui, sans-serif`,e.lineWidth=3.8,e.strokeStyle="#04060c";let g="#f8fafc";h.style==="excellent"?(g="#22c55e",e.shadowColor="#22c55e",e.shadowBlur=10):h.style==="crit"?(g="#facc15",e.shadowColor="#f59e0b",e.shadowBlur=8):h.style==="heal"?g="#4ade80":h.style==="exp"?g="#c084fc":h.style==="player_hit"?g="#f87171":h.style==="loot"?g="#fde047":h.style==="miss"&&(g="#94a3b8"),e.strokeText(h.text,v.x,v.y),e.fillStyle=g,e.fillText(h.text,v.x,v.y),e.restore()}}}const v_={spider:{id:"spider",name:"幼蛛",mapId:"lorencia",level:2,maxHp:68,atkMin:5,atkMax:9,defense:2,exp:28,zenMin:18,zenMax:42,moveSpeed:72,aggroRange:140,attackRange:44,attackCooldown:1.5,aggressive:!1,radius:16,bodyStyle:"spider",colorPrimary:"#4b5563",colorSecondary:"#a3e635"},budge_dragon:{id:"budge_dragon",name:"幼龍",mapId:"lorencia",level:5,maxHp:115,atkMin:9,atkMax:15,defense:5,exp:50,zenMin:35,zenMax:75,moveSpeed:84,aggroRange:165,attackRange:48,attackCooldown:1.35,aggressive:!1,radius:18,bodyStyle:"dragon_bud",colorPrimary:"#b91c1c",colorSecondary:"#fbbf24"},bull_fighter:{id:"bull_fighter",name:"蠻牛怪",mapId:"lorencia",level:10,maxHp:210,atkMin:16,atkMax:24,defense:10,exp:90,zenMin:65,zenMax:130,moveSpeed:86,aggroRange:180,attackRange:52,attackCooldown:1.35,aggressive:!0,radius:20,bodyStyle:"bull",colorPrimary:"#78350f",colorSecondary:"#f59e0b"},skeleton_warrior:{id:"skeleton_warrior",name:"骷髏戰士",mapId:"lorencia",level:15,maxHp:310,atkMin:24,atkMax:35,defense:16,exp:140,zenMin:105,zenMax:210,moveSpeed:90,aggroRange:195,attackRange:52,attackCooldown:1.25,aggressive:!0,radius:19,bodyStyle:"skeleton",colorPrimary:"#e2e8f0",colorSecondary:"#64748b"},snow_yeti:{id:"snow_yeti",name:"雪人",mapId:"devias",level:22,maxHp:490,atkMin:36,atkMax:52,defense:26,exp:242,zenMin:180,zenMax:340,moveSpeed:84,aggroRange:195,attackRange:54,attackCooldown:1.3,aggressive:!0,radius:22,bodyStyle:"yeti",colorPrimary:"#e0f2fe",colorSecondary:"#38bdf8"},elite_yeti:{id:"elite_yeti",name:"雪人王",mapId:"devias",level:32,maxHp:820,atkMin:56,atkMax:78,defense:40,exp:406,zenMin:310,zenMax:580,moveSpeed:88,aggroRange:210,attackRange:58,attackCooldown:1.25,aggressive:!0,radius:24,bodyStyle:"yeti",colorPrimary:"#bae6fd",colorSecondary:"#0284c7",glowColor:"#38bdf8"},ice_queen:{id:"ice_queen",name:"冰后",mapId:"devias",level:45,maxHp:1950,atkMin:86,atkMax:118,defense:62,exp:1131,zenMin:950,zenMax:1800,moveSpeed:92,aggroRange:240,attackRange:120,attackCooldown:1.35,aggressive:!0,isBoss:!0,radius:26,bodyStyle:"ice_queen",colorPrimary:"#0ea5e9",colorSecondary:"#f0f9ff",glowColor:"#7dd3fc"},poison_bull:{id:"poison_bull",name:"毒牛怪",mapId:"dungeon",level:36,maxHp:1020,atkMin:68,atkMax:94,defense:48,exp:530,zenMin:400,zenMax:720,moveSpeed:90,aggroRange:210,attackRange:55,attackCooldown:1.25,aggressive:!0,radius:22,bodyStyle:"bull",colorPrimary:"#166534",colorSecondary:"#4ade80"},dark_skeleton:{id:"dark_skeleton",name:"地下城骷髏騎士",mapId:"dungeon",level:48,maxHp:1580,atkMin:96,atkMax:132,defense:68,exp:819,zenMin:620,zenMax:1100,moveSpeed:94,aggroRange:220,attackRange:58,attackCooldown:1.2,aggressive:!0,radius:21,bodyStyle:"skeleton",colorPrimary:"#cbd5e1",colorSecondary:"#a855f7",glowColor:"#9333ea"},gorgon:{id:"gorgon",name:"戈登",mapId:"dungeon",level:65,maxHp:4200,atkMin:145,atkMax:195,defense:102,exp:2496,zenMin:1800,zenMax:3200,moveSpeed:94,aggroRange:250,attackRange:80,attackCooldown:1.25,aggressive:!0,isBoss:!0,radius:28,bodyStyle:"gorgon",colorPrimary:"#4c1d95",colorSecondary:"#f97316",glowColor:"#ef4444"},bahamut:{id:"bahamut",name:"巴哈姆特",mapId:"atlans",level:64,maxHp:2450,atkMin:135,atkMax:182,defense:95,exp:1443,zenMin:1050,zenMax:1850,moveSpeed:98,aggroRange:220,attackRange:58,attackCooldown:1.2,aggressive:!0,radius:22,bodyStyle:"bahamut",colorPrimary:"#0e7490",colorSecondary:"#22d3ee",glowColor:"#06b6d4"},silver_valkyrie:{id:"silver_valkyrie",name:"小銀弓",mapId:"atlans",level:78,maxHp:3450,atkMin:175,atkMax:235,defense:122,exp:2145,zenMin:1500,zenMax:2600,moveSpeed:102,aggroRange:240,attackRange:135,attackCooldown:1.18,aggressive:!0,radius:21,bodyStyle:"valkyrie",colorPrimary:"#38bdf8",colorSecondary:"#f8fafc",glowColor:"#7dd3fc"},sea_hydra:{id:"sea_hydra",name:"海魔希特拉",mapId:"atlans",level:98,maxHp:7800,atkMin:240,atkMax:320,defense:168,exp:5304,zenMin:3500,zenMax:6200,moveSpeed:92,aggroRange:260,attackRange:110,attackCooldown:1.2,aggressive:!0,isBoss:!0,radius:30,bodyStyle:"hydra",colorPrimary:"#0f766e",colorSecondary:"#2dd4bf",glowColor:"#34d399"},nine_head_hydra:{id:"nine_head_hydra",name:"九頭蛇",mapId:"atlans",level:118,maxHp:11200,atkMin:310,atkMax:410,defense:215,exp:7644,zenMin:5200,zenMax:8800,moveSpeed:94,aggroRange:275,attackRange:125,attackCooldown:1.15,aggressive:!0,isBoss:!0,radius:32,bodyStyle:"hydra",colorPrimary:"#1d4ed8",colorSecondary:"#67e8f9",glowColor:"#38bdf8"},death_knight:{id:"death_knight",name:"死亡騎士",mapId:"losttower",level:112,maxHp:6400,atkMin:285,atkMax:375,defense:205,exp:4368,zenMin:2800,zenMax:4900,moveSpeed:98,aggroRange:235,attackRange:64,attackCooldown:1.15,aggressive:!0,radius:24,bodyStyle:"death_knight",colorPrimary:"#1e1b4b",colorSecondary:"#ef4444",glowColor:"#dc2626"},cursed_wizard:{id:"cursed_wizard",name:"死靈巫師",mapId:"losttower",level:138,maxHp:8900,atkMin:360,atkMax:475,defense:255,exp:6552,zenMin:4200,zenMax:7200,moveSpeed:96,aggroRange:255,attackRange:150,attackCooldown:1.2,aggressive:!0,radius:23,bodyStyle:"skeleton",colorPrimary:"#581c87",colorSecondary:"#e879f9",glowColor:"#c084fc"},balrog:{id:"balrog",name:"魔王巴洛克",mapId:"losttower",level:175,maxHp:22e3,atkMin:490,atkMax:650,defense:340,exp:16770,zenMin:9800,zenMax:16500,moveSpeed:98,aggroRange:280,attackRange:95,attackCooldown:1.15,aggressive:!0,isBoss:!0,radius:32,bodyStyle:"balrog",colorPrimary:"#7f1d1d",colorSecondary:"#f97316",glowColor:"#fb923c"},drakan:{id:"drakan",name:"藍魔飛龍",mapId:"icarus",level:195,maxHp:18500,atkMin:560,atkMax:740,defense:390,exp:15210,zenMin:8600,zenMax:14500,moveSpeed:108,aggroRange:260,attackRange:130,attackCooldown:1.1,aggressive:!0,radius:26,bodyStyle:"drakan",colorPrimary:"#1d4ed8",colorSecondary:"#60a5fa",glowColor:"#38bdf8"},red_drakan:{id:"red_drakan",name:"赤炎飛龍",mapId:"icarus",level:275,maxHp:34e3,atkMin:860,atkMax:1120,defense:560,exp:32760,zenMin:16e3,zenMax:26e3,moveSpeed:112,aggroRange:270,attackRange:140,attackCooldown:1.08,aggressive:!0,radius:27,bodyStyle:"drakan",colorPrimary:"#b91c1c",colorSecondary:"#fbbf24",glowColor:"#f97316"},phoenix_of_darkness:{id:"phoenix_of_darkness",name:"天魔菲尼斯",mapId:"icarus",level:365,maxHp:68e3,atkMin:1320,atkMax:1720,defense:780,exp:76440,zenMin:35e3,zenMax:58e3,moveSpeed:115,aggroRange:300,attackRange:155,attackCooldown:1.05,aggressive:!0,isBoss:!0,radius:34,bodyStyle:"phoenix",colorPrimary:"#7c2d12",colorSecondary:"#fde047",glowColor:"#facc15"},golden_goblin:{id:"golden_goblin",name:"黃金哥布林",mapId:"lorencia",level:16,maxHp:580,atkMin:18,atkMax:28,defense:14,exp:530,zenMin:2200,zenMax:4200,moveSpeed:96,aggroRange:240,attackRange:54,attackCooldown:1.25,aggressive:!1,isBoss:!0,isGolden:!0,kundunBoxTier:1,radius:22,bodyStyle:"golden_goblin",colorPrimary:"#facc15",colorSecondary:"#fef08a",glowColor:"#f59e0b"},golden_titan:{id:"golden_titan",name:"黃金泰坦",mapId:"devias",level:48,maxHp:2800,atkMin:68,atkMax:98,defense:48,exp:1872,zenMin:5200,zenMax:8800,moveSpeed:88,aggroRange:250,attackRange:64,attackCooldown:1.28,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:2,radius:28,bodyStyle:"golden_titan",colorPrimary:"#eab308",colorSecondary:"#fef9c3",glowColor:"#fbbf24"},golden_dragon:{id:"golden_dragon",name:"黃金龍",mapId:"lorencia",level:85,maxHp:6400,atkMin:145,atkMax:205,defense:98,exp:4524,zenMin:9500,zenMax:16e3,moveSpeed:108,aggroRange:270,attackRange:120,attackCooldown:1.2,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:3,radius:30,bodyStyle:"golden_dragon",colorPrimary:"#f59e0b",colorSecondary:"#fef08a",glowColor:"#fde047"},golden_lizard_king:{id:"golden_lizard_king",name:"黃金蜥蜴王",mapId:"atlans",level:125,maxHp:13500,atkMin:265,atkMax:355,defense:175,exp:9750,zenMin:16e3,zenMax:26e3,moveSpeed:102,aggroRange:275,attackRange:125,attackCooldown:1.15,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:4,radius:30,bodyStyle:"golden_lizard",colorPrimary:"#d97706",colorSecondary:"#fde047",glowColor:"#facc15"},golden_tantalos:{id:"golden_tantalos",name:"黃金破壞騎士",mapId:"losttower",level:185,maxHp:28e3,atkMin:460,atkMax:610,defense:295,exp:20670,zenMin:28e3,zenMax:44e3,moveSpeed:104,aggroRange:290,attackRange:95,attackCooldown:1.12,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:5,radius:32,bodyStyle:"golden_titan",colorPrimary:"#ca8a04",colorSecondary:"#ffffff",glowColor:"#facc15"},wb_ice_golem:{id:"wb_ice_golem",name:"冰霜巨魔",mapId:"devias",level:60,maxHp:6800,atkMin:115,atkMax:160,defense:82,exp:7176,zenMin:18e3,zenMax:28e3,moveSpeed:84,aggroRange:300,attackRange:145,attackCooldown:1.25,aggressive:!0,isBoss:!0,isWorldBoss:!0,kundunBoxTier:2,radius:36,bodyStyle:"ice_golem",colorPrimary:"#0284c7",colorSecondary:"#e0f2fe",glowColor:"#38bdf8"},wb_hydra:{id:"wb_hydra",name:"深海霸主・九頭蛇",mapId:"atlans",level:130,maxHp:22e3,atkMin:310,atkMax:420,defense:210,exp:19110,zenMin:35e3,zenMax:55e3,moveSpeed:90,aggroRange:320,attackRange:165,attackCooldown:1.15,aggressive:!0,isBoss:!0,isWorldBoss:!0,kundunBoxTier:4,radius:38,bodyStyle:"hydra",colorPrimary:"#1e3a8a",colorSecondary:"#22d3ee",glowColor:"#38bdf8"},wb_kundun:{id:"wb_kundun",name:"魔王昆頓",mapId:"losttower",level:260,maxHp:62e3,atkMin:780,atkMax:1050,defense:480,exp:56160,zenMin:75e3,zenMax:12e4,moveSpeed:96,aggroRange:340,attackRange:180,attackCooldown:1.1,aggressive:!0,isBoss:!0,isWorldBoss:!0,kundunBoxTier:5,radius:40,bodyStyle:"kundun",colorPrimary:"#450a0a",colorSecondary:"#f59e0b",glowColor:"#ef4444"},bc_castle_gate:{id:"bc_castle_gate",name:"血色城門",mapId:"blood_castle",level:15,maxHp:950,atkMin:0,atkMax:0,defense:12,exp:273,zenMin:500,zenMax:800,moveSpeed:0,aggroRange:0,attackRange:0,attackCooldown:99,aggressive:!1,isBoss:!0,isObjective:"bc_gate",radius:46,bodyStyle:"bc_gate",colorPrimary:"#57534e",colorSecondary:"#f97316",glowColor:"#ef4444"},bc_crystal_statue:{id:"bc_crystal_statue",name:"水晶雕像",mapId:"blood_castle",level:20,maxHp:1150,atkMin:0,atkMax:0,defense:14,exp:468,zenMin:800,zenMax:1200,moveSpeed:0,aggroRange:0,attackRange:0,attackCooldown:99,aggressive:!1,isBoss:!0,isObjective:"bc_statue",radius:36,bodyStyle:"bc_statue",colorPrimary:"#38bdf8",colorSecondary:"#fef08a",glowColor:"#7dd3fc"},bc_skeleton_knight:{id:"bc_skeleton_knight",name:"血色骷髏騎士",mapId:"blood_castle",level:14,maxHp:210,atkMin:14,atkMax:22,defense:10,exp:129,zenMin:120,zenMax:220,moveSpeed:94,aggroRange:320,attackRange:54,attackCooldown:1.25,aggressive:!0,radius:20,bodyStyle:"death_knight",colorPrimary:"#7f1d1d",colorSecondary:"#fca5a5",glowColor:"#ef4444"},bc_magic_skeleton:{id:"bc_magic_skeleton",name:"血色骷髏法師",mapId:"blood_castle",level:16,maxHp:185,atkMin:16,atkMax:25,defense:8,exp:144,zenMin:140,zenMax:250,moveSpeed:90,aggroRange:340,attackRange:135,attackCooldown:1.35,aggressive:!0,radius:19,bodyStyle:"skeleton",colorPrimary:"#e2e8f0",colorSecondary:"#f43f5e",glowColor:"#fb7185"},ds_vanguard:{id:"ds_vanguard",name:"惡魔廣場先鋒",mapId:"devil_square",level:14,maxHp:190,atkMin:14,atkMax:22,defense:9,exp:121,zenMin:110,zenMax:210,moveSpeed:96,aggroRange:620,attackRange:54,attackCooldown:1.25,aggressive:!0,radius:20,bodyStyle:"bull",colorPrimary:"#7c2d12",colorSecondary:"#fb923c",glowColor:"#f97316"},ds_reaper:{id:"ds_reaper",name:"冥界死神騎士",mapId:"devil_square",level:18,maxHp:280,atkMin:19,atkMax:29,defense:13,exp:187,zenMin:180,zenMax:320,moveSpeed:102,aggroRange:650,attackRange:68,attackCooldown:1.2,aggressive:!0,radius:22,bodyStyle:"death_knight",colorPrimary:"#312e81",colorSecondary:"#c084fc",glowColor:"#a855f7"},ds_overlord:{id:"ds_overlord",name:"惡魔廣場領主",mapId:"devil_square",level:24,maxHp:1200,atkMin:30,atkMax:44,defense:20,exp:764,zenMin:900,zenMax:1600,moveSpeed:98,aggroRange:720,attackRange:115,attackCooldown:1.15,aggressive:!0,isBoss:!0,radius:30,bodyStyle:"balrog",colorPrimary:"#7f1d1d",colorSecondary:"#facc15",glowColor:"#ef4444"},cc_guard:{id:"cc_guard",name:"混沌近衛兵",mapId:"chaos_castle",level:20,maxHp:220,atkMin:14,atkMax:22,defense:11,exp:148,zenMin:150,zenMax:260,moveSpeed:98,aggroRange:560,attackRange:56,attackCooldown:1.25,aggressive:!0,radius:20,bodyStyle:"death_knight",colorPrimary:"#3f1d2e",colorSecondary:"#f97316",glowColor:"#ef4444"},cc_mage:{id:"cc_mage",name:"混沌咒術師",mapId:"chaos_castle",level:24,maxHp:195,atkMin:17,atkMax:26,defense:9,exp:172,zenMin:180,zenMax:300,moveSpeed:94,aggroRange:580,attackRange:145,attackCooldown:1.35,aggressive:!0,radius:19,bodyStyle:"skeleton",colorPrimary:"#4c1d95",colorSecondary:"#fb923c",glowColor:"#f59e0b"}};function Hc(i){const e=v_[i];if(!e)throw new Error(`Unknown monster template: ${i}`);return e}const Ga={basic_attack:{id:"basic_attack",name:"普通攻擊",classes:["dk","dw","fe","mg","dl"],mpCost:0,cooldown:.65,range:72,aoeRadius:0,dmgMultiplier:1,useMagic:!1,reqLevel:1,visual:"slash",color:"#e2e8f0",description:"基礎武器攻擊，不消耗魔法值。"},wpn_cyclone:{id:"wpn_cyclone",name:"地裂斬 (武器技)",classes:["dk","mg","dl"],isWeaponSkill:!0,mpCost:8,cooldown:1.2,range:90,aoeRadius:72,dmgMultiplier:1.55,useMagic:!1,reqLevel:1,visual:"cyclone",color:"#fb923c",description:"武器自帶專屬技：猛烈劈斬引發衝擊波，擊傷周圍敵人。"},wpn_triple_shot:{id:"wpn_triple_shot",name:"多重連射 (武器技)",classes:["fe"],isWeaponSkill:!0,mpCost:6,cooldown:.9,range:240,aoeRadius:55,dmgMultiplier:1.35,useMagic:!1,reqLevel:1,visual:"triple_shot",color:"#34d399",description:"弓弩專屬武器技：扇形齊射三支光箭穿透前方目標。"},wpn_power_slash:{id:"wpn_power_slash",name:"玄月斬 (武器技)",classes:["mg"],isWeaponSkill:!0,mpCost:12,cooldown:1.05,range:210,aoeRadius:85,dmgMultiplier:1.75,useMagic:!1,reqLevel:1,visual:"power_slash",color:"#c084fc",description:"魔劍士招牌武器技：斬出三道紫色月牙劍氣橫掃前方敵軍。"},wpn_force_wave:{id:"wpn_force_wave",name:"聖導衝擊 (武器技)",classes:["dl"],isWeaponSkill:!0,mpCost:10,cooldown:1.1,range:195,aoeRadius:70,dmgMultiplier:1.6,useMagic:!1,reqLevel:1,visual:"earthshake",color:"#fbbf24",description:"權杖專屬武器技：釋放金色聖光震波轟擊敵人。"},twisting_slash:{id:"twisting_slash",name:"迴旋斬",classes:["dk","mg"],bookItemId:"book_twisting_slash",mpCost:10,cooldown:1.1,range:100,aoeRadius:112,dmgMultiplier:1.7,useMagic:!1,reqLevel:1,reqStr:28,visual:"twisting_slash",color:"#f97316",description:"劍士招牌神技：高速旋轉揮舞武器形成烈焰刀風，重創周圍所有怪物。"},death_stab:{id:"death_stab",name:"襲風刺",classes:["dk"],bookItemId:"book_death_stab",mpCost:14,cooldown:1.5,range:135,aoeRadius:68,dmgMultiplier:2.25,useMagic:!1,reqLevel:15,visual:"death_stab",color:"#ef4444",description:"匯聚風暴之力突刺貫穿，對單體與近身敵人造成爆發傷害。"},swell_life:{id:"swell_life",name:"生命之光",classes:["dk"],bookItemId:"book_swell_life",isBuff:!0,buffType:"life",buffDuration:60,mpCost:22,cooldown:8,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!1,reqLevel:1,visual:"buff_life",color:"#ef4444",description:"戰吼激發潛能，大幅提升最大生命值持續 60 秒。"},rageful_blow:{id:"rageful_blow",name:"雷霆裂閃",classes:["dk"],bookItemId:"book_rageful_blow",mpCost:24,cooldown:2.4,range:120,aoeRadius:145,dmgMultiplier:2.65,useMagic:!1,reqLevel:60,visual:"rageful_blow",color:"#f59e0b",description:"劍士高階進階技：躍起猛劈大地引爆金色雷霆衝擊波，重創大範圍敵人。"},knight_combo:{id:"knight_combo",name:"騎士連擊",classes:["dk"],bookItemId:"book_knight_combo",reqJobTier:1,mpCost:30,cooldown:3,range:130,aoeRadius:155,dmgMultiplier:3.3,useMagic:!1,reqLevel:150,visual:"knight_combo",color:"#fbbf24",description:"二轉騎士專屬奧義：地裂＋迴旋＋襲風三段聖光連擊，引發毀滅性爆裂傷害！"},evil_spirits:{id:"evil_spirits",name:"黑龍波",classes:["dw","mg"],bookItemId:"book_evil_spirits",mpCost:14,cooldown:1.05,range:220,aoeRadius:165,dmgMultiplier:1.65,useMagic:!0,reqLevel:1,reqEne:26,visual:"evil_spirits",color:"#818cf8",description:"法師靈魂招牌技：召喚無數暗黑魔龍盤旋而出，大範圍橫掃全場。"},ice_storm:{id:"ice_storm",name:"冰風暴",classes:["dw"],bookItemId:"book_ice_storm",mpCost:22,cooldown:2.2,range:250,aoeRadius:135,dmgMultiplier:2.35,useMagic:!0,reqLevel:18,reqEne:55,visual:"ice_storm",color:"#38bdf8",description:"召喚漫天冰錐與寒霜風暴降臨目標區域，造成毀滅性冰系傷害。"},hellfire:{id:"hellfire",name:"地獄火",classes:["dw"],bookItemId:"book_hellfire",mpCost:28,cooldown:3,range:130,aoeRadius:150,dmgMultiplier:2.7,useMagic:!0,reqLevel:35,visual:"hellfire",color:"#f97316",description:"引爆周身煉獄火海，瞬間焚盡範圍內的一切魔物。"},soul_barrier:{id:"soul_barrier",name:"守護之魂",classes:["dw"],bookItemId:"book_soul_barrier",isBuff:!0,buffType:"barrier",buffDuration:60,mpCost:25,cooldown:8,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:1,visual:"buff_barrier",color:"#38bdf8",description:"張開奧術魔力護盾，額外吸收最高 25% 傷害持續 60 秒。"},nova_blast:{id:"nova_blast",name:"星辰一怒",classes:["dw"],bookItemId:"book_nova_blast",reqJobTier:1,mpCost:40,cooldown:3.6,range:180,aoeRadius:195,dmgMultiplier:3.45,useMagic:!0,reqLevel:150,visual:"nova_blast",color:"#60a5fa",description:"二轉魔導師終極秘法：凝聚星海爆裂，向四周釋放毀天滅地的超新星衝擊！"},triple_shot:{id:"triple_shot",name:"多重箭",classes:["fe"],mpCost:8,cooldown:.85,range:250,aoeRadius:90,dmgMultiplier:1.5,useMagic:!1,reqLevel:1,reqAgi:25,visual:"triple_shot",color:"#10b981",description:"弓箭手招牌技：同時射出多支光能箭矢，快速清掃前方敵人。"},penetration:{id:"penetration",name:"穿透箭",classes:["fe"],bookItemId:"book_penetration",mpCost:15,cooldown:1.7,range:280,aoeRadius:75,dmgMultiplier:2.25,useMagic:!1,reqLevel:20,visual:"penetration",color:"#6ee7b7",description:"凝聚星辰之力的強力貫穿箭，對直線上敵人造成高額暴擊潛力傷害。"},elf_heal:{id:"elf_heal",name:"治療之光",classes:["fe"],isHeal:!0,mpCost:16,cooldown:3.5,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:1,visual:"buff_heal",color:"#4ade80",description:"召喚精靈聖光瞬間回復大量生命值，智力越高回復越強。"},elf_atk_buff:{id:"elf_atk_buff",name:"攻擊之光",classes:["fe"],bookItemId:"book_elf_atk_buff",isBuff:!0,buffType:"atk",buffDuration:60,mpCost:18,cooldown:6,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:1,visual:"buff_atk",color:"#facc15",description:"祝福武器使攻擊力大幅提升（隨智力加成），持續 60 秒。"},elf_def_buff:{id:"elf_def_buff",name:"防禦之光",classes:["fe"],bookItemId:"book_elf_def_buff",isBuff:!0,buffType:"def",buffDuration:60,mpCost:18,cooldown:6,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:8,visual:"buff_def",color:"#38bdf8",description:"以精靈聖光強化護甲防禦力（隨智力加成），持續 60 秒。"},ice_arrow:{id:"ice_arrow",name:"冰封箭",classes:["fe"],bookItemId:"book_ice_arrow",mpCost:22,cooldown:2.2,range:280,aoeRadius:95,dmgMultiplier:2.9,useMagic:!1,reqLevel:80,visual:"ice_arrow",color:"#22d3ee",description:"聖射手進階秘技：射出極寒冰晶神箭，貫穿並炸裂大片寒霜衝擊！"},power_slash:{id:"power_slash",name:"玄月斬",classes:["mg"],mpCost:12,cooldown:.95,range:215,aoeRadius:100,dmgMultiplier:1.85,useMagic:!1,reqLevel:1,reqStr:26,visual:"power_slash",color:"#c084fc",description:"魔劍士招牌技：斬出貫穿戰場的玄月劍氣，兼具遠程與高物理倍率。"},flame_strike:{id:"flame_strike",name:"天雷閃",classes:["mg"],bookItemId:"book_flame_strike",mpCost:20,cooldown:2,range:175,aoeRadius:120,dmgMultiplier:2.35,useMagic:!0,reqLevel:25,visual:"flame_strike",color:"#a855f7",description:"降下魔武雷火斬擊，對目標周圍造成巨額魔法與能量傷害。"},gigantic_storm:{id:"gigantic_storm",name:"閃電轟頂",classes:["mg"],bookItemId:"book_gigantic_storm",mpCost:30,cooldown:2.8,range:220,aoeRadius:175,dmgMultiplier:3.1,useMagic:!0,reqLevel:120,visual:"gigantic_storm",color:"#e879f9",description:"魔劍士終極魔武技：召喚紫金雷霆風暴覆蓋全場，粉碎範圍內敵軍！"},fire_burst:{id:"fire_burst",name:"星雲火鏈",classes:["dl"],mpCost:14,cooldown:1,range:225,aoeRadius:115,dmgMultiplier:1.85,useMagic:!1,reqLevel:1,reqStr:26,visual:"fire_burst",color:"#fb923c",description:"聖導師核心輸出技：擲出熾熱火鏈引爆星雲，連鎖重創周遭魔物。"},earthshake:{id:"earthshake",name:"聖極衝擊",classes:["dl"],bookItemId:"book_earthshake",mpCost:20,cooldown:2.1,range:150,aoeRadius:145,dmgMultiplier:2.2,useMagic:!1,reqLevel:18,visual:"earthshake",color:"#facc15",description:"指揮戰意震裂大地，對大片範圍造成神聖衝擊波傷害。"},dl_crit_cmd:{id:"dl_crit_cmd",name:"致命聖印 (指揮技)",classes:["dl"],bookItemId:"book_dl_crit_cmd",isBuff:!0,buffType:"crit",buffDuration:60,mpCost:24,cooldown:8,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!1,reqLevel:1,visual:"buff_crit",color:"#fbbf24",description:"聖導師獨有指揮技：依統率與智力大幅提高致命一擊傷害與暴擊率，持續 60 秒。"},fire_scream:{id:"fire_scream",name:"火舞旋風",classes:["dl"],bookItemId:"book_fire_scream",mpCost:28,cooldown:2.4,range:240,aoeRadius:155,dmgMultiplier:3,useMagic:!1,reqLevel:90,visual:"fire_scream",color:"#f97316",description:"聖導師高階絕技：召喚烈焰火龍捲席捲戰場，造成毀滅性範圍火傷！"}};function _n(i){return Ga[i]??Ga.basic_attack}const ii=4,ds=[{id:"ai_dk_arthur",name:"聖騎亞瑟",classId:"dk",roleTag:"前排肉盾・迴旋斬",signatureSkillId:"twisting_slash",supportSkills:["swell_life"],enhanceVisual:9,hasWings:!0,description:"高血量前排劍士，主動衝鋒拉怪並施放烈焰迴旋斬與生命之光。"},{id:"ai_dw_merlin",name:"魔導梅林",classId:"dw",roleTag:"群攻法師・黑龍波",signatureSkillId:"evil_spirits",supportSkills:["soul_barrier"],enhanceVisual:9,hasWings:!0,description:"經典黑龍波與冰風暴清場專家，大範圍暗黑魔龍席捲刷怪點。"},{id:"ai_fe_sylph",name:"智弓希爾芙",classId:"fe",roleTag:"三光輔助・治/攻/防",signatureSkillId:"triple_shot",supportSkills:["elf_heal","elf_atk_buff","elf_def_buff"],enhanceVisual:9,hasWings:!0,description:"必帶輔助聖弓！定時為全隊施放治療之光、攻擊之光與防禦之光，並以多重箭支援火力。"},{id:"ai_mg_kain",name:"魔劍凱恩",classId:"mg",roleTag:"爆發輸出・玄月斬",signatureSkillId:"power_slash",enhanceVisual:11,hasWings:!0,description:"魔武雙修暴力輸出，連續斬出紫色玄月劍氣橫掃前方敵群。"},{id:"ai_dl_aurelius",name:"聖導奧瑞利",classId:"dl",roleTag:"團隊指揮・星雲火鏈",signatureSkillId:"fire_burst",supportSkills:["dl_crit_cmd"],enhanceVisual:11,hasWings:!0,description:"統率戰場的王者，施放致命聖印提高暴擊並以星雲火鏈轟擊魔物。"},{id:"ai_fe_lyra",name:"敏弓莉亞",classId:"fe",roleTag:"遠程穿透・冰封箭",signatureSkillId:"penetration",supportSkills:["elf_heal"],enhanceVisual:7,hasWings:!0,description:"高攻速敏弓遊俠，擅長遠程穿透箭精準點殺，緊急時提供治療支援。"},{id:"ai_dk_leon",name:"狂戰里昂",classId:"dk",roleTag:"狂暴近戰・雷霆裂閃",signatureSkillId:"rageful_blow",enhanceVisual:7,hasWings:!1,description:"剛猛狂戰士，擅長雷霆裂閃重擊群怪（與劍士同職業可測試同職搭配規則）。"}];function uu(i){return ds.find(e=>e.id===i)}const Gc={1:{pct:0,label:"單一職業（無額外搭配加成）"},2:{pct:6,label:"雙職業協同 (+6%)"},3:{pct:14,label:"三職業經典鐵三角 (+14%)"},4:{pct:22,label:"四職業全能小隊 (+22%)"},5:{pct:32,label:"五職業奇蹟黃金陣容 (+32%)"}};function hu(i,e){const t=e.slice(0,ii),n=[i,...t.map(f=>f.classId)],s=n.length,a=new Set(n).size,o=(s-1)*8,r=Gc[Math.min(5,Math.max(1,a))]??Gc[1],l=r.pct,d=o+l;return{partySize:s,distinctClassCount:a,sizeBonusPct:o,synergyBonusPct:l,totalBonusPct:d,multiplier:1+d/100,synergyLabel:r.label,classesInParty:n}}function __(i,e,t){const n=uu(e);return n?i.aiPartyMembers.some(s=>s.id===n.id)?{ok:!1,message:`${n.name} 已在隊伍中！`}:i.aiPartyMembers.length>=ii?{ok:!1,message:"5 人小隊已滿（最多招募 4 名本機 AI 隊友）！"}:(i.aiPartyMembers.push({id:n.id,name:n.name,classId:n.classId,level:Math.max(1,t),roleTag:n.roleTag}),{ok:!0,message:`已招募【本機 AI 模擬隊友】${n.name}（${gt[n.classId].names[0]}）加入小隊！`}):{ok:!1,message:"找不到指定的本機 AI 隊友候選人。"}}function x_(i,e){const t=i.aiPartyMembers.findIndex(s=>s.id===e);if(t===-1)return{ok:!1,message:"該名隊友不在目前隊伍中。"};const[n]=i.aiPartyMembers.splice(t,1);return{ok:!0,message:`已請離本機 AI 隊友「${n.name}」。`}}function y_(i,e,t){const n=new Set([e,...i.aiPartyMembers.map(o=>o.classId)]);let s=0;for(const o of ds){if(i.aiPartyMembers.length>=ii)break;n.has(o.classId)||i.aiPartyMembers.some(r=>r.id===o.id)||(i.aiPartyMembers.push({id:o.id,name:o.name,classId:o.classId,level:Math.max(1,t),roleTag:o.roleTag}),n.add(o.classId),s+=1)}for(const o of ds){if(i.aiPartyMembers.length>=ii)break;i.aiPartyMembers.some(r=>r.id===o.id)||(i.aiPartyMembers.push({id:o.id,name:o.name,classId:o.classId,level:Math.max(1,t),roleTag:o.roleTag}),s+=1)}const a=hu(e,i.aiPartyMembers);return{addedCount:s,message:s>0?`已自動組建 ${a.partySize} 人小隊（${a.distinctClassCount} 職業，經驗加成 +${a.totalBonusPct}%）【本機模擬】`:"5 人小隊已滿員！"}}function b_(i,e,t,n,s,a){const o=new Map(i.map(l=>[l.id,l])),r=[];for(let l=0;l<Math.min(ii,e.length);l++){const d=e[l];d.level=Math.max(1,s);const f=uu(d.id)??ds.find(m=>m.classId===d.classId)??ds[0],h=o.get(d.id),u=l/Math.max(1,Math.min(ii,e.length))*Math.PI*2+.6,c=t+Math.cos(u)*68,p=n+Math.sin(u)*68,v=Math.max(150,Math.round(a*(f.classId==="dk"?1.15:.92)));h?(h.level=d.level,h.maxHp=v,h.hp=Math.min(v,Math.max(h.hp,Math.round(v*.5))),h.formationIndex=l,r.push(h)):r.push({id:d.id,name:d.name,classId:d.classId,level:d.level,roleTag:d.roleTag??f.roleTag,signatureSkillId:f.signatureSkillId,supportSkills:f.supportSkills?[...f.supportSkills]:[],enhanceVisual:f.enhanceVisual,hasWings:f.hasWings,x:c,y:p,facing:Math.PI*.5,hp:v,maxHp:v,moving:!1,animPhase:l*1.1,attackAnim:0,hitFlash:0,skillCd:.4+l*.25,buffCd:1.2+l*.4,healCd:.8,formationIndex:l})}return r}const Nn=150,Tn=400,ss=3,as=5;function qa(i,e){let t=0;for(const n of i.inventory)n.templateId===e&&(t+=n.quantity);return t}function $a(i){const e=gt[i.classId];if(i.jobTier>=2)return{canAccept:!1,canComplete:!1,targetTier:null,targetName:null,reqLevel:Tn,tokensHave:0,tokensRequired:0,summary:`已完成三轉大師「${Ai(i.classId,2)}」！可於下方分配三分支大師天賦（剩餘大師點：${i.masterPoints}）。`};if(i.jobTier===0&&e.hasSecondJob){const a=e.names[1],o=qa(i,"token_job2"),r=Math.max(i.classChange.tokenCount,o);if(i.classChange.questStage==="job2_active"||i.level>=Nn&&o>0){const l=i.classChange.requiredTokens||ss,d=r>=l;return{canAccept:i.classChange.questStage!=="job2_active"&&!d&&i.level>=Nn,canComplete:d&&i.level>=Nn,targetTier:1,targetName:a,reqLevel:Nn,tokensHave:Math.min(l,r),tokensRequired:l,summary:d?`已集齊 ${Math.min(l,r)}/${l} 份「帝王之書殘頁」，可立即於祭司賽維娜完成二轉「${a}」！`:`二轉任務進行中：擊敗 Lv.25 以上怪物（地下城／冰風谷／亞特蘭蒂斯）收集「帝王之書殘頁」（${r}/${l}）。`}}return{canAccept:i.level>=Nn,canComplete:!1,targetTier:1,targetName:a,reqLevel:Nn,tokensHave:0,tokensRequired:ss,summary:i.level>=Nn?`已達 Lv.${Nn}，可在冰風谷祭司賽維娜接取二轉「${a}」任務！`:`二轉「${a}」需要等級 Lv.${Nn}（目前 Lv.${i.level}）。`}}const t=e.names[2],n=qa(i,"token_job3"),s=Math.max(i.classChange.tokenCount,n);if(i.classChange.questStage==="job3_active"||i.level>=Tn&&n>0){const a=i.classChange.requiredTokens||as,o=s>=a;return{canAccept:i.classChange.questStage!=="job3_active"&&!o&&i.level>=Tn,canComplete:o&&i.level>=Tn,targetTier:2,targetName:t,reqLevel:Tn,tokensHave:Math.min(a,s),tokensRequired:a,summary:o?`已集齊 ${Math.min(a,s)}/${a} 顆「天魔神魂結晶」，可立即晉升三轉大師「${t}」！`:`三轉大師任務進行中：擊敗 Lv.80 以上怪物（失落之塔／天空之城）收集「天魔神魂結晶」（${s}/${a}）。`}}return{canAccept:i.level>=Tn,canComplete:!1,targetTier:2,targetName:t,reqLevel:Tn,tokensHave:0,tokensRequired:as,summary:i.level>=Tn?`已達 Lv.${Tn}，可在冰風谷祭司賽維娜接取三轉大師「${t}」任務！`:`${e.hasSecondJob?"三轉大師":"無二轉直衝三轉大師"}「${t}」需要 Lv.${Tn}（目前 Lv.${i.level}）。`}}function M_(i){const e=$a(i);if(!e.canAccept||!e.targetTier)return{ok:!1,message:e.summary};if(e.targetTier===1){const n=qa(i,"token_job2");return i.classChange={questStage:"job2_active",tokenCount:Math.min(ss,n),requiredTokens:ss},{ok:!0,message:`已接取二轉任務：收集 ${ss} 份「帝王之書殘頁」！`}}const t=qa(i,"token_job3");return i.classChange={questStage:"job3_active",tokenCount:Math.min(as,t),requiredTokens:as},{ok:!0,message:`已接取三轉大師任務：收集 ${as} 顆「天魔神魂結晶」！`}}function S_(i,e){if(e==="token_job2"){const t=gt[i.classId];if(i.classChange.questStage==="job2_active"||i.level>=Nn&&i.jobTier===0&&t.hasSecondJob)return i.classChange.questStage!=="job2_active"&&(i.classChange={questStage:"job2_active",tokenCount:0,requiredTokens:ss}),i.classChange.tokenCount=Math.min(i.classChange.requiredTokens,i.classChange.tokenCount+1),!0}return e==="token_job3"&&(i.classChange.questStage==="job3_active"||i.level>=Tn&&i.jobTier<2)?(i.classChange.questStage!=="job3_active"&&(i.classChange={questStage:"job3_active",tokenCount:0,requiredTokens:as}),i.classChange.tokenCount=Math.min(i.classChange.requiredTokens,i.classChange.tokenCount+1),!0):!1}function w_(i){const e=$a(i);if(!e.canComplete||!e.targetTier||!e.targetName)return{ok:!1,message:e.summary};const t=gt[i.classId],n=e.targetTier===1?"token_job2":"token_job3";if(i.inventory=i.inventory.filter(s=>s.templateId!==n),e.targetTier===1){i.jobTier=1,i.freeStatPoints+=20,i.classChange={questStage:"job2_done",tokenCount:0,requiredTokens:0};let s="";if(t.job2SkillBookId){const a=Re(t.job2SkillBookId);vt(i,Be(t.job2SkillBookId)),s=`並贈送二轉奧義書【${a.name}】！`}return{ok:!0,message:`✨ 恭喜二轉成功！晉升為「${e.targetName}」，獲得 20 點屬性點${s}`}}return i.jobTier=2,i.freeStatPoints+=40,i.masterLevel=Math.max(1,i.masterLevel),i.masterPoints+=5,i.masterBranches||(i.masterBranches={defense:0,skill:0,attack:0}),i.classChange={questStage:"job3_done",tokenCount:0,requiredTokens:0},{ok:!0,message:`👑 恭喜三轉大師成功！晉升為「${e.targetName}」，解鎖三分支大師技能樹並獲贈 40 屬性點與 5 大師點！`}}function E_(i,e){return i.jobTier<2||i.masterPoints<=0?!1:(i.masterBranches||(i.masterBranches={defense:0,skill:0,attack:0}),i.masterBranches[e]+=1,i.masterPoints-=1,!0)}function T_(i,e,t,n=Math.random){const s=e.useMagic?i.magicAtkMin:i.physAtkMin,a=e.useMagic?i.magicAtkMax:i.physAtkMax,o=Math.max(0,(t.level-15)*.002),r=Math.min(.18,Math.max(.02,.03+o-i.defenseRate*2e-4));if(n()<r)return{amount:0,kind:"miss"};let l="normal",d;const f=n(),h=n();f<i.excRate?(l="excellent",d=a*1.48):h<i.critRate?(l="crit",d=a*1.22):d=s+n()*Math.max(1,a-s);const p=Math.max(d*.22,d-t.defense*.45)*Math.max(.5,e.dmgMultiplier)*(1+i.wingDmgBonus+i.petDmgBonus);return{amount:Math.max(1,Math.round(p)),kind:l}}function A_(i,e,t=Math.random){const n=Math.min(.45,Math.max(.04,e.defenseRate/(e.defenseRate+i.level*12+80)));if(t()<n)return{damage:0,reflected:0,dodged:!0};const s=i.atkMin+t()*Math.max(1,i.atkMax-i.atkMin),a=Math.max(s*.14,s-e.defense*.52),o=Math.max(1,Math.round(a*(1-e.damageReduction))),r=e.damageReflect>0?Math.max(1,Math.round(o*e.damageReflect)):0;return{damage:o,reflected:r,dodged:!1}}function C_(i,e){if(!e.isBuff||!e.buffType)return null;const t=i.stats.ene,n=i.stats.cmd,s=e.buffDuration??60;switch(e.buffType){case"atk":return{type:"atk",value:Math.round(14+t*.38),remaining:s,duration:s,sourceName:e.name};case"def":return{type:"def",value:Math.round(16+t*.34),remaining:s,duration:s,sourceName:e.name};case"life":return{type:"life",value:Math.min(.6,.18+i.stats.vit*.001+t*8e-4),remaining:s,duration:s,sourceName:e.name};case"barrier":return{type:"barrier",value:Math.min(.28,.12+t*5e-4),remaining:s,duration:s,sourceName:e.name};case"crit":return{type:"crit",value:Math.min(.25,.08+(n+t)*4e-4),remaining:s,duration:s,sourceName:e.name}}}function R_(i,e){return Math.round(e.maxHp*.28+i.stats.ene*1.45)}function ja(i=Date.now()){const e=typeof i=="number"?new Date(i):i,t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${s}`}function I_(i=Date.now()){const e=typeof i=="number"?new Date(i):new Date(i.getTime()),t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1,0,0,0,0);return Math.max(0,t.getTime()-e.getTime())}function P_(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const qc=[{title:"討伐奇蹟魔物",desc:"於開放世界或副本擊殺任意怪物，維持大陸和平。"},{title:"清理野外刷怪點",desc:"前往各地圖刷怪點獵殺魔物，累積戰鬥歷練。"},{title:"勇者試煉・獵殺",desc:"展現職業流派火力，擊敗指定數量的魔物。"}],$c=[{title:"世界熱點清剿",desc:"擊殺 1 隻黃金怪／世界 BOSS，或完成 1 次血色城堡／惡魔廣場！"},{title:"限時活動挑戰",desc:"參與黃金入侵、世界 BOSS 或血色城堡／惡魔廣場並取得勝利。"}],Wc=[{title:"收集戰利品與寶藏",desc:"拾取怪物掉落的金幣、裝備、寶石或開啟昆頓寶盒。"},{title:"奇蹟尋寶任務",desc:"探索世界並收集指定數量的戰利品掉落物。"}];function k_(i,e){const t=P_(i),n=Math.max(1,Math.min(12,1+Math.floor(e/35))),s=qc[t%qc.length],a=$c[(t>>>3)%$c.length],o=Wc[(t>>>6)%Wc.length],r=12+t%2*4,l=5+(t>>>2)%2*3;return[{id:`dq_kill_${i}`,category:"kill",title:s.title,description:`${s.desc}（目標：擊殺 ${r} 隻怪物）`,target:r,progress:0,claimed:!1,rewardExp:1800*n,rewardZen:8500*n,rewardItemId:"jewel_bless",rewardItemQty:2},{id:`dq_event_${i}`,category:"event",title:a.title,description:`${a.desc}（目標：完成 1 次世界熱點或副本活動）`,target:1,progress:0,claimed:!1,rewardExp:3200*n,rewardZen:15e3*n,rewardItemId:t%2===0?"ticket_blood_castle":"ticket_devil_square",rewardItemQty:1},{id:`dq_collect_${i}`,category:"collect",title:o.title,description:`${o.desc}（目標：拾取 ${l} 次掉落戰利品）`,target:l,progress:0,claimed:!1,rewardExp:1600*n,rewardZen:9e3*n,rewardItemId:"jewel_soul",rewardItemQty:2}]}function Hs(i,e,t=Date.now()){const n=ja(t),s=typeof t=="number"?t:t.getTime(),a=Array.isArray(i.dailyQuests)&&i.dailyQuests.length===3&&i.dailyQuests.some(o=>o.category==="kill")&&i.dailyQuests.some(o=>o.category==="event")&&i.dailyQuests.some(o=>o.category==="collect");if(i.dailyQuestsDate!==n||!a){const o=k_(n,e);i.dailyQuestsDate=n,i.dailyLastResetAt=s,i.dailyQuests=o,i.dailyQuestProgress={};for(const r of o)i.dailyQuestProgress[r.id]=0;return{didReset:!0,dateKey:n,quests:o}}return{didReset:!1,dateKey:n,quests:i.dailyQuests}}function An(i,e,t=1,n=1,s=Date.now()){Hs(i,n,s);const a=[],o=i.dailyQuests??[];for(const r of o){if(r.category!==e||r.claimed)continue;const l=r.progress;r.progress=Math.min(r.target,r.progress+Math.max(1,t)),i.dailyQuestProgress[r.id]=r.progress,l<r.target&&r.progress>=r.target&&a.push(r)}return a}function L_(i,e,t,n=Date.now()){Hs(e,i.level,n);const s=(e.dailyQuests??[]).find(r=>r.id===t);if(!s)return{ok:!1,message:"找不到該每日任務。",levelsGained:0};if(s.claimed)return{ok:!1,message:"此任務獎勵已領取過！",levelsGained:0};if(s.progress<s.target)return{ok:!1,message:`任務進度尚未完成（${s.progress}/${s.target}）。`,levelsGained:0};if(s.rewardItemId){const r=Be(s.rewardItemId,{quantity:s.rewardItemQty??1});if(!vt(i,r))return{ok:!1,message:"背包已滿，請先整理背包再領取獎勵！",levelsGained:0}}s.claimed=!0,i.zen+=s.rewardZen;const a=ki(i,s.rewardExp),o=s.rewardItemId?`、${Re(s.rewardItemId).name} ×${s.rewardItemQty??1}`:"";return{ok:!0,levelsGained:a.levelsGained,message:`🎉 領取每日任務【${s.title}】獎勵：+${s.rewardExp.toLocaleString()} EXP、+${s.rewardZen.toLocaleString()} Zen${o}！`}}function D_(i){return(i.dailyQuests??[]).filter(e=>!e.claimed&&e.progress>=e.target).length}class N_{hooks=[];register(e){this.hooks.some(t=>t.id===e.id)||this.hooks.push(e)}list(){return this.hooks}emitTick(e,t){for(let n=0;n<this.hooks.length;n++)this.hooks[n].onTick?.(e,t)}emitMonsterKilled(e,t,n){for(let s=0;s<this.hooks.length;s++)this.hooks[s].onMonsterKilled?.(e,t,n)}emitMapChanged(e,t,n){for(let s=0;s<this.hooks.length;s++)this.hooks[s].onMapChanged?.(e,t,n)}}const fu=10,Is=2e3,Cs=35,Vc=55,U_="依開發要件報告規範：羅蘭攻城戰（Castle Siege）為真人大型公會戰，單人網頁版略過真版，保留公會等級養成、本機模擬成員互動與每日／每週公會任務。",pu=[{id:"guild_miracle_knights",name:"奇蹟聖殿騎士團",motto:"守護勇者大陸榮耀，五職同心共戰昆頓！【本機模擬公會】",baseLevel:3,members:[{id:"gm_valen",name:"聖騎瓦倫",classId:"dk",levelOffset:12,rank:"會長",status:"勇者大陸掛機中 [本機模擬]",weeklyContribution:480},{id:"gm_aria",name:"冰霜艾莉亞",classId:"dw",levelOffset:8,rank:"副會長",status:"失落之塔刷寶中 [本機模擬]",weeklyContribution:390},{id:"gm_elena",name:"智弓艾蓮娜",classId:"fe",levelOffset:6,rank:"戰團長",status:"冰風谷支援中 [本機模擬]",weeklyContribution:340},{id:"gm_dante",name:"魔劍但丁",classId:"mg",levelOffset:9,rank:"精銳成員",status:"亞特蘭蒂斯探索中 [本機模擬]",weeklyContribution:275},{id:"gm_sol",name:"聖導索爾",classId:"dl",levelOffset:10,rank:"精銳成員",status:"血色城堡備戰中 [本機模擬]",weeklyContribution:310}]},{id:"guild_crimson_rose",name:"血色薔薇聯盟",motto:"血色城堡速通、混沌城堡制霸！【本機模擬公會】",baseLevel:2,members:[{id:"cr_rose",name:"緋紅蘿絲",classId:"fe",levelOffset:14,rank:"會長",status:"天空之城飛行中 [本機模擬]",weeklyContribution:520},{id:"cr_nero",name:"暗夜尼祿",classId:"mg",levelOffset:10,rank:"副會長",status:"混沌城堡備戰 [本機模擬]",weeklyContribution:360},{id:"cr_garen",name:"鐵壁加倫",classId:"dk",levelOffset:5,rank:"戰團長",status:"地下城討伐中 [本機模擬]",weeklyContribution:295},{id:"cr_vex",name:"星辰維克斯",classId:"dw",levelOffset:7,rank:"精銳成員",status:"惡魔廣場熱身 [本機模擬]",weeklyContribution:250}]},{id:"guild_icarus_wardens",name:"天空之城守護者",motto:"追尋三代神翼與卓越神器！【本機模擬公會】",baseLevel:4,members:[{id:"iw_zephyr",name:"天翼西風",classId:"dl",levelOffset:16,rank:"會長",status:"天空之城巡弋中 [本機模擬]",weeklyContribution:610},{id:"iw_seraph",name:"光羽瑟拉芬",classId:"fe",levelOffset:11,rank:"副會長",status:"瑪雅合成爐鍛造中 [本機模擬]",weeklyContribution:430},{id:"iw_drake",name:"龍騎德雷克",classId:"dk",levelOffset:8,rank:"戰團長",status:"黃金怪獵殺中 [本機模擬]",weeklyContribution:380},{id:"iw_luna",name:"月影露娜",classId:"dw",levelOffset:9,rank:"精銳成員",status:"幻影寺院組隊中 [本機模擬]",weeklyContribution:315}]}];function ll(i=Date.now()){const e=new Date(i),t=new Date(e.getFullYear(),0,1),n=Math.floor((e.getTime()-t.getTime())/864e5),s=Math.ceil((n+t.getDay()+1)/7);return`${e.getFullYear()}-W${String(s).padStart(2,"0")}`}function mu(i){return 120+(Math.max(1,Math.min(fu,Math.floor(i)))-1)*90}function gu(i){if(!i)return{expBonusPct:0,zenBonusPct:0,summary:"尚未加入公會"};const e=Math.min(15,i.level*1.5),t=Math.min(25,i.level*2.5);return{expBonusPct:e,zenBonusPct:t,summary:`公會 Lv.${i.level} 加成：打怪經驗 +${e}% ｜ 金幣掉落 +${t}%`}}function cl(i){return[{id:`gq_daily_kill_${i}`,period:"daily",kind:"kill",title:"每日公會討伐令",description:"與本機模擬公會戰友共同清剿 15 隻魔物。",target:15,progress:0,claimed:!1,rewardContribution:40,rewardGuildExp:65,rewardZen:3500,rewardItemId:"jewel_bless",rewardItemQty:1},{id:`gq_daily_donate_${i}`,period:"daily",kind:"donate",title:"每日公會金庫捐獻",description:"於公會頁面捐獻金幣 1 次，壯大公會建設。",target:1,progress:0,claimed:!1,rewardContribution:35,rewardGuildExp:55,rewardZen:2500,rewardItemId:"jewel_soul",rewardItemQty:1}]}function dl(i){return[{id:`gq_weekly_arena_${i}`,period:"weekly",kind:"arena",title:"每週競技榮耀挑戰",description:"完成 2 場混沌城堡或幻影寺院本機模擬競技活動。",target:2,progress:0,claimed:!1,rewardContribution:120,rewardGuildExp:180,rewardZen:12e3,rewardItemId:"box_kundun_2",rewardItemQty:1},{id:`gq_weekly_kill_${i}`,period:"weekly",kind:"kill",title:"每週公會遠征軍",description:"本週累積消滅 80 隻任意地圖魔物。",target:80,progress:0,claimed:!1,rewardContribution:150,rewardGuildExp:220,rewardZen:16e3,rewardItemId:"jewel_creation",rewardItemQty:1}]}function Ws(i,e=Date.now()){const t=ja(e),n=ll(e);let s=!1;return Array.isArray(i.quests)||(i.quests=[]),i.dailyQuestsDate!==t&&(i.dailyQuestsDate=t,i.quests=[...cl(t),...i.quests.filter(a=>a.period==="weekly")],s=!0),i.weeklyQuestsKey!==n&&(i.weeklyQuestsKey=n,i.quests=[...i.quests.filter(a=>a.period==="daily"),...dl(n)],s=!0),s}function F_(i,e,t,n="本機單人專屬榮耀公會，勇闖奇蹟大陸！",s=Date.now()){const a=t.trim();if(a.length<2||a.length>14)return{ok:!1,message:"公會名稱需為 2～14 個字元！"};const o=ja(s),r=ll(s),l=Math.max(1,e.level),d=[{id:"player_self",name:e.name,classId:e.classId,level:l,rank:"會長",status:"線上・公會創始會長",weeklyContribution:i.guildContribution||0,isPlayer:!0,isSimulated:!1},{id:"sim_gm_1",name:"副會長亞瑟 [本機模擬]",classId:"dk",level:l+4,rank:"副會長",status:"勇者大陸巡邏中 [本機模擬]",weeklyContribution:220,isPlayer:!1,isSimulated:!0},{id:"sim_gm_2",name:"星導梅林 [本機模擬]",classId:"dw",level:l+3,rank:"戰團長",status:"失落之塔刷怪中 [本機模擬]",weeklyContribution:195,isPlayer:!1,isSimulated:!0},{id:"sim_gm_3",name:"聖弓希爾芙 [本機模擬]",classId:"fe",level:l+2,rank:"精銳成員",status:"冰風谷聖殿祈福 [本機模擬]",weeklyContribution:170,isPlayer:!1,isSimulated:!0},{id:"sim_gm_4",name:"魔劍凱恩 [本機模擬]",classId:"mg",level:l+5,rank:"精銳成員",status:"亞特蘭蒂斯潛行中 [本機模擬]",weeklyContribution:155,isPlayer:!1,isSimulated:!0},{id:"sim_gm_5",name:"聖導奧瑞利 [本機模擬]",classId:"dl",level:l+6,rank:"精銳成員",status:"混沌城堡備戰中 [本機模擬]",weeklyContribution:185,isPlayer:!1,isSimulated:!0}],f={id:`custom_${s}`,name:a,motto:n.trim()||"本機模擬榮耀公會！",level:1,exp:0,contribution:i.guildContribution||0,joinedAt:s,isSimulated:!0,members:d,dailyQuestsDate:o,weeklyQuestsKey:r,quests:[...cl(o),...dl(r)]};return i.guild=f,i.guildName=f.name,{ok:!0,message:`🎉 成功建立公會【${f.name}】（含 5 名本機模擬 AI 成員）！`}}function B_(i,e,t,n=Date.now()){const s=pu.find(f=>f.id===t);if(!s)return{ok:!1,message:"找不到該本機模擬公會。"};const a=ja(n),o=ll(n),r=Math.max(1,e.level),l=[...s.members.map(f=>({id:f.id,name:`${f.name} [本機模擬]`,classId:f.classId,level:Math.min(400,r+f.levelOffset),rank:f.rank,status:f.status,weeklyContribution:f.weeklyContribution,isPlayer:!1,isSimulated:!0})),{id:"player_self",name:e.name,classId:e.classId,level:r,rank:"精銳成員",status:"線上・新晉精銳",weeklyContribution:i.guildContribution||0,isPlayer:!0,isSimulated:!1}],d={id:s.id,name:s.name,motto:s.motto,level:s.baseLevel,exp:0,contribution:i.guildContribution||0,joinedAt:n,isSimulated:!0,members:l,dailyQuestsDate:a,weeklyQuestsKey:o,quests:[...cl(a),...dl(o)]};return i.guild=d,i.guildName=d.name,{ok:!0,message:`🏰 已加入【本機模擬】公會「${d.name}」！`}}function O_(i){if(!i.guild)return{ok:!1,message:"目前尚未加入任何公會。"};const e=i.guild.name;return i.guild=null,i.guildName=void 0,{ok:!0,message:`已退出公會「${e}」。`}}function vu(i,e){let t=0;for(i.exp+=Math.max(0,Math.floor(e));i.level<fu;){const n=mu(i.level);if(i.exp<n)break;i.exp-=n,i.level+=1,t+=1}return t}function z_(i,e,t=Date.now()){const n=i.guild;if(!n)return{ok:!1,message:"請先建立或加入公會！",leveledUp:0};if(e.zen<Is)return{ok:!1,message:`金幣不足（每次捐獻需 ${Is.toLocaleString()} Zen）`,leveledUp:0};Ws(n,t),e.zen-=Is,n.contribution+=Cs,i.guildContribution=n.contribution;const s=n.members.find(o=>o.isPlayer);s&&(s.weeklyContribution+=Cs,s.level=e.level);const a=vu(n,Vc);return Pa(i,"donate",1,t),{ok:!0,leveledUp:a,message:a>0?`🎉 捐獻成功！公會提升至 Lv.${n.level}（貢獻 +${Cs}）！`:`💰 公會捐獻成功！獲得貢獻 +${Cs}、公會經驗 +${Vc}。`}}function Pa(i,e,t=1,n=Date.now()){const s=i.guild;if(!s||t<=0)return[];Ws(s,n);const a=[];for(const o of s.quests){if(o.kind!==e||o.claimed)continue;const r=o.progress>=o.target;o.progress=Math.min(o.target,o.progress+t),!r&&o.progress>=o.target&&a.push(o)}return a}function H_(i,e,t,n=Date.now()){const s=i.guild;if(!s)return{ok:!1,message:"尚未加入公會。",leveledUp:0};Ws(s,n);const a=s.quests.find(d=>d.id===t);if(!a)return{ok:!1,message:"找不到該公會任務。",leveledUp:0};if(a.claimed)return{ok:!1,message:"該公會任務獎勵已領取。",leveledUp:0};if(a.progress<a.target)return{ok:!1,message:`任務尚未完成（${a.progress}/${a.target}）`,leveledUp:0};a.claimed=!0,s.contribution+=a.rewardContribution,i.guildContribution=s.contribution;const o=s.members.find(d=>d.isPlayer);o&&(o.weeklyContribution+=a.rewardContribution,o.level=e.level);const r=vu(s,a.rewardGuildExp);e.zen+=a.rewardZen;let l="";if(a.rewardItemId){const d=a.rewardItemQty??1;vt(e,Be(a.rewardItemId,{quantity:d})),l=` + 任務寶物 ×${d}`}return{ok:!0,leveledUp:r,message:`🎁 已領取【${a.title}】獎勵：貢獻 +${a.rewardContribution}、Zen +${a.rewardZen.toLocaleString()}${l}${r>0?`（公會升至 Lv.${s.level}！）`:""}`}}function G_(i){const e=i.guild;return!e||!Array.isArray(e.quests)?0:e.quests.filter(t=>!t.claimed&&t.progress>=t.target).length}const Xc=[{id:"gi_lor_goblin_1",templateId:"golden_goblin",mapId:"lorencia",x:1180,y:1120,spotName:"勇者大陸・城南廣場外",boxTier:1},{id:"gi_lor_dragon_1",templateId:"golden_dragon",mapId:"lorencia",x:1540,y:910,spotName:"勇者大陸・東郊龍林",boxTier:3},{id:"gi_dev_titan_1",templateId:"golden_titan",mapId:"devias",x:1480,y:1080,spotName:"冰風谷・冰原高地",boxTier:2},{id:"gi_atl_lizard_1",templateId:"golden_lizard_king",mapId:"atlans",x:1320,y:1120,spotName:"亞特蘭蒂斯・珊瑚神殿",boxTier:4},{id:"gi_lt_tantalos_1",templateId:"golden_tantalos",mapId:"losttower",x:1320,y:1060,spotName:"失落之塔・中層大廳",boxTier:5}],Go=1200*1e3,q_=600*1e3,Cn=[{id:"wb_ice_golem",templateId:"wb_ice_golem",name:"冰霜巨魔",title:"極寒世界 BOSS",mapId:"devias",x:1220,y:860,respawnCycleMs:1800*1e3,recommendedLevel:50,boxTier:2,signatureSkillName:"極地冰暴衝擊波",lore:"盤踞冰風谷深處的遠古冰霜泰坦，揮動極寒冰核凍結整片戰場，擊殺必掉昆頓寶盒 +2 與高階寶石。"},{id:"wb_hydra",templateId:"wb_hydra",name:"深海霸主・九頭蛇",title:"深海世界 BOSS",mapId:"atlans",x:1180,y:780,respawnCycleMs:2700*1e3,recommendedLevel:110,boxTier:4,signatureSkillName:"深海毀滅雷射光束",lore:"亞特蘭蒂斯的傳說多頭海怪霸主，釋放高能水壓光束橫掃全場，擊殺必掉昆頓寶盒 +4 與洛克之羽。"},{id:"wb_kundun",templateId:"wb_kundun",name:"魔王昆頓",title:"終極暗黑世界 BOSS",mapId:"losttower",x:1180,y:720,respawnCycleMs:3600*1e3,recommendedLevel:220,boxTier:5,signatureSkillName:"暗黑煉獄魔光",lore:"奇蹟大陸的終極黑暗魔王！降臨失落之塔釋放毀滅魔光與地獄火雨，擊殺必掉昆頓寶盒 +5 與神鷹之羽。"}],zr=[{tier:1,label:"血色城堡 1 階",reqLevel:1,ticketId:"ticket_blood_castle",monsterLevel:14,statScale:1,rewardExp:4500,rewardZen:18e3,rewardJewels:2,rewardBoxTier:1,bcClearTarget:6,timeLimitSec:180},{tier:2,label:"血色城堡 2 階",reqLevel:40,ticketId:"ticket_bc_2",monsterLevel:48,statScale:3.2,rewardExp:22e3,rewardZen:42e3,rewardJewels:3,rewardBoxTier:2,bcClearTarget:7,timeLimitSec:180},{tier:3,label:"血色城堡 3 階",reqLevel:80,ticketId:"ticket_bc_3",monsterLevel:96,statScale:8.5,rewardExp:78e3,rewardZen:85e3,rewardJewels:4,rewardBoxTier:3,bcClearTarget:8,timeLimitSec:180},{tier:4,label:"血色城堡 4 階",reqLevel:150,ticketId:"ticket_bc_4",monsterLevel:170,statScale:20,rewardExp:21e4,rewardZen:165e3,rewardJewels:5,rewardBoxTier:4,bcClearTarget:9,timeLimitSec:180},{tier:5,label:"血色城堡 5 階",reqLevel:240,ticketId:"ticket_bc_5",monsterLevel:280,statScale:42,rewardExp:52e4,rewardZen:32e4,rewardJewels:6,rewardBoxTier:5,bcClearTarget:10,timeLimitSec:180}],Hr=[{tier:1,label:"惡魔廣場 1 階",reqLevel:1,ticketId:"ticket_devil_square",monsterLevel:14,statScale:1,rewardExp:5200,rewardZen:2e4,rewardJewels:2,rewardBoxTier:1,bcClearTarget:0,timeLimitSec:120},{tier:2,label:"惡魔廣場 2 階",reqLevel:40,ticketId:"ticket_ds_2",monsterLevel:50,statScale:3.3,rewardExp:26e3,rewardZen:48e3,rewardJewels:3,rewardBoxTier:2,bcClearTarget:0,timeLimitSec:120},{tier:3,label:"惡魔廣場 3 階",reqLevel:80,ticketId:"ticket_ds_3",monsterLevel:98,statScale:8.8,rewardExp:88e3,rewardZen:96e3,rewardJewels:4,rewardBoxTier:3,bcClearTarget:0,timeLimitSec:120},{tier:4,label:"惡魔廣場 4 階",reqLevel:150,ticketId:"ticket_ds_4",monsterLevel:175,statScale:21,rewardExp:24e4,rewardZen:185e3,rewardJewels:5,rewardBoxTier:4,bcClearTarget:0,timeLimitSec:120},{tier:5,label:"惡魔廣場 5 階",reqLevel:240,ticketId:"ticket_ds_5",monsterLevel:285,statScale:44,rewardExp:6e5,rewardZen:36e4,rewardJewels:6,rewardBoxTier:5,bcClearTarget:0,timeLimitSec:120}],Wa=[{id:"sim_ares",name:"聖騎士阿瑞斯",classLabel:"騎士",paceFactor:1.05},{id:"sim_lyra",name:"冰霜魔導師莉亞",classLabel:"魔導師",paceFactor:.92},{id:"sim_erin",name:"聖射手艾琳",classLabel:"聖射手",paceFactor:.78},{id:"sim_kain",name:"魔劍士凱恩",classLabel:"魔劍士",paceFactor:.62}];function ul(i){return zr.find(e=>e.tier===i)??zr[0]}function hl(i){return Hr.find(e=>e.tier===i)??Hr[0]}function Yc(i,e,t){const n=e==="blood_castle"?ul(t):hl(t);let s=0;for(const a of i.inventory)a.templateId===n.ticketId&&(s+=a.quantity);return s}function Kc(i,e,t,n){const s=e==="blood_castle"?ul(t):hl(t),a=Re(s.ticketId);if(i.level<s.reqLevel)return{ok:!1,reason:`進入「${s.label}」需達 Lv.${s.reqLevel}（目前 Lv.${i.level}）`,ticketName:a.name};const o=i.inventory.findIndex(r=>r.templateId===s.ticketId&&r.quantity>0);return o===-1?{ok:!1,reason:`缺少入場門票【${a.name}】（可於瑪雅合成爐合成或打怪掉落）`,ticketName:a.name}:(i.inventory[o].quantity-=1,i.inventory[o].quantity<=0&&i.inventory.splice(o,1),{ok:!0,ticketName:a.name})}function $_(i,e,t,n){const s=ul(i);return{tier:i,spec:s,stage:"break_gate",timeRemainingSec:s.timeLimitSec,elapsedSec:0,gateBroken:!1,courtyardKills:0,courtyardTarget:s.bcClearTarget,statueShattered:!1,hasArchangelWeapon:!1,weaponDelivered:!1,returnMapId:e==="blood_castle"||e==="devil_square"?"lorencia":e,returnX:t,returnY:n,settled:!1}}function W_(i){return i.stage!=="break_gate"||i.settled?!1:(i.gateBroken=!0,i.stage="clear_monsters",!0)}function V_(i){return i.stage!=="clear_monsters"||i.settled?{stageAdvanced:!1}:(i.courtyardKills=Math.min(i.courtyardTarget,i.courtyardKills+1),i.courtyardKills>=i.courtyardTarget?(i.stage="shatter_statue",{stageAdvanced:!0}):{stageAdvanced:!1})}function X_(i){return i.stage!=="shatter_statue"||i.settled?!1:(i.statueShattered=!0,i.stage="deliver_weapon",!0)}function Y_(i){return i.stage!=="deliver_weapon"||i.settled?!1:(i.hasArchangelWeapon=!0,!0)}function qo(i,e,t,n){if(i.settled&&i.result)return i.result;i.settled=!0;for(let c=e.inventory.length-1;c>=0;c--)e.inventory[c].templateId==="quest_archangel_weapon"&&e.inventory.splice(c,1);if(!n){i.stage="failed";const c={kind:"blood_castle",tier:i.tier,victory:!1,title:`${i.spec.label} 挑戰結束`,subtitle:"時間耗盡，未能於限時內交回大天使武器。",expGained:Math.round(i.spec.rewardExp*.2),zenGained:Math.round(i.spec.rewardZen*.25),levelsGained:0,itemsGranted:[],elapsedSec:Math.round(i.elapsedSec)},p=ki(e,c.expGained);return c.levelsGained=p.levelsGained,e.zen+=c.zenGained,i.result=c,c}i.weaponDelivered=!0,i.stage="completed";const s=Math.min(.35,i.timeRemainingSec/i.spec.timeLimitSec*.45),a=Math.round(i.spec.rewardExp*(1+s)),o=Math.round(i.spec.rewardZen*(1+s)),r=ki(e,a);e.zen+=o;const l=[],d=Math.max(1,Math.ceil(i.spec.rewardJewels*.5)),f=Math.max(1,Math.floor(i.spec.rewardJewels*.5));vt(e,Be("jewel_bless",{quantity:d})),l.push(`祝福寶石 ×${d}`),vt(e,Be("jewel_soul",{quantity:f})),l.push(`靈魂寶石 ×${f}`),vt(e,Be("jewel_chaos",{quantity:1})),l.push("瑪雅寶石 ×1");const h=`box_kundun_${i.spec.rewardBoxTier}`;vt(e,Be(h,{quantity:1})),l.push(`🎁 昆頓寶盒 +${i.spec.rewardBoxTier} ×1`),i.tier>t.bloodCastleTierCleared&&(t.bloodCastleTierCleared=i.tier);const u={kind:"blood_castle",tier:i.tier,victory:!0,title:`🏆 ${i.spec.label} 完美通關！`,subtitle:`已成功交回大天使武器（耗時 ${Math.round(i.elapsedSec)} 秒，速度加成 +${Math.round(s*100)}%）`,expGained:a,zenGained:o,levelsGained:r.levelsGained,itemsGranted:l,elapsedSec:Math.round(i.elapsedSec)};return i.result=u,u}function K_(i){switch(i.stage){case"break_gate":return{stepNumber:1,label:"階段 1/4：擊破血色城門",detail:"突破石橋防線並摧毀前方的「血色城門」！"};case"clear_monsters":return{stepNumber:2,label:`階段 2/4：肅清城內魔物 (${i.courtyardKills}/${i.courtyardTarget})`,detail:"消滅城內所有血色骷髏騎士與法師，解除水晶雕像封印！"};case"shatter_statue":return{stepNumber:3,label:"階段 3/4：擊碎水晶雕像",detail:"封印已解除！前往北側聖壇擊碎「水晶雕像」奪回大天使武器！"};case"deliver_weapon":return{stepNumber:4,label:i.hasArchangelWeapon?"階段 4/4：交回大天使武器":"階段 4/4：拾取大天使武器",detail:i.hasArchangelWeapon?"已取得大天使武器！請返回南側交給「大天使使者」結算豐厚獎勵！":"水晶雕像已碎裂！請拾取地上的黃金光柱「大天使聖潔武器」！"};case"completed":return{stepNumber:4,label:"通關完成！",detail:"大天使武器已成功交回！"};default:return{stepNumber:4,label:"挑戰結束",detail:"限時已結束，即將返回大陸。"}}}function Z_(i,e,t,n){const s=hl(i),a={};for(const o of Wa)a[o.id]=0;return{tier:i,spec:s,wave:1,maxWaves:4,waveTimerSec:0,timeRemainingSec:s.timeLimitSec,elapsedSec:0,score:0,kills:0,simScores:a,returnMapId:e==="blood_castle"||e==="devil_square"?"lorencia":e,returnX:t,returnY:n,settled:!1}}function j_(i,e){if(i.settled)return 0;i.kills+=1;const t=1+(i.tier-1)*.55,n=1+(i.wave-1)*.35,a=Math.round((e?650:120)*t*n);return i.score+=a,a}function J_(i,e,t){if(i.settled)return{shouldSpawnNextWave:!1,timeExpired:!1};i.elapsedSec+=e,i.waveTimerSec+=e,i.timeRemainingSec=Math.max(0,i.timeRemainingSec-e);const n=3200*(1+(i.tier-1)*.55),s=Math.min(1,i.elapsedSec/Math.max(1,i.spec.timeLimitSec));for(let l=0;l<Wa.length;l++){const d=Wa[l],f=1+Math.sin(s*Math.PI*4+l*1.1)*.06,h=Math.round(n*d.paceFactor*s*f);h>(i.simScores[d.id]??0)&&(i.simScores[d.id]=h)}let a=!1;const o=i.spec.timeLimitSec/i.maxWaves;i.wave<i.maxWaves&&(i.waveTimerSec>=o||t===0&&i.waveTimerSec>=4)&&(i.wave+=1,i.waveTimerSec=0,a=!0);const r=i.timeRemainingSec<=0;return{shouldSpawnNextWave:a,timeExpired:r}}function _u(i,e,t){const n=[{id:"player",name:e,classLabel:t,score:i.score,isPlayer:!0,isSimulated:!1,rank:1},...Wa.map(s=>({id:s.id,name:`${s.name} [本機模擬]`,classLabel:s.classLabel,score:i.simScores[s.id]??0,isPlayer:!1,isSimulated:!0,rank:1}))];n.sort((s,a)=>a.score!==s.score?a.score-s.score:s.isPlayer?-1:1);for(let s=0;s<n.length;s++)n[s].rank=s+1;return n}function Q_(i,e,t,n){if(i.settled&&i.result)return i.result;i.settled=!0;const s=_u(i,e.name,t),o=s.find(p=>p.isPlayer).rank,r=o===1?1.5:o===2?1.25:o===3?1.05:.85,l=Math.round(i.spec.rewardExp*r+i.score*.8),d=Math.round(i.spec.rewardZen*r+i.score*2),f=ki(e,l);e.zen+=d;const h=[],u=Math.max(1,Math.round(i.spec.rewardJewels*(o<=2?1.2:.8)));if(vt(e,Be("jewel_soul",{quantity:u})),h.push(`靈魂寶石 ×${u}`),vt(e,Be("jewel_bless",{quantity:Math.max(1,Math.floor(u*.7))})),h.push(`祝福寶石 ×${Math.max(1,Math.floor(u*.7))}`),o<=2){const p=`box_kundun_${i.spec.rewardBoxTier}`;vt(e,Be(p,{quantity:1})),h.push(`🎁 昆頓寶盒 +${i.spec.rewardBoxTier} ×1`)}i.score>n.devilSquareBestScore&&(n.devilSquareBestScore=i.score),(!n.devilSquareBestRank||o<n.devilSquareBestRank)&&(n.devilSquareBestRank=o);const c={kind:"devil_square",tier:i.tier,victory:o<=3,title:`🔥 ${i.spec.label} 結算：第 ${o} 名！`,subtitle:`總積分 ${i.score.toLocaleString()} 分 · 擊殺 ${i.kills} 隻魔物（含本機模擬玩家排名）`,expGained:l,zenGained:d,levelsGained:f.levelsGained,itemsGranted:h,elapsedSec:Math.round(i.elapsedSec),rankings:s,playerRank:o,playerScore:i.score};return i.result=c,c}function Va(i,e){if(e==="basic_attack")return!0;const t=Ga[e];return t?t.isWeaponSkill?!0:i.learnedSkills.includes(e):!1}function Gr(i,e){const t=Re(e.templateId);if(t.category!=="skillbook"||!t.teachesSkillId)return{canLearn:!1,alreadyLearned:!1,skill:null,reason:"非技能書物品"};const n=_n(t.teachesSkillId);return n.classes.includes(i.classId)?i.learnedSkills.includes(n.id)?{canLearn:!1,alreadyLearned:!0,skill:n,reason:`已習得「${n.name}」`}:i.level<n.reqLevel?{canLearn:!1,alreadyLearned:!1,skill:n,reason:`等級不足（需達 Lv.${n.reqLevel}，目前 Lv.${i.level}）`}:n.reqJobTier&&i.jobTier<n.reqJobTier?{canLearn:!1,alreadyLearned:!1,skill:n,reason:"需先完成二轉轉職（冰風谷祭司賽維娜）"}:{canLearn:!0,alreadyLearned:!1,skill:n}:{canLearn:!1,alreadyLearned:!1,skill:n,reason:"非本職業可用技能書"}}function ex(i,e){const t=i.inventory.findIndex(o=>o.uid===e);if(t===-1)return{ok:!1,message:"背包中找不到該技能書。"};const n=i.inventory[t],s=Gr(i,n);if(!s.canLearn||!s.skill)return{ok:!1,message:s.reason??"無法學習此技能書。"};n.quantity-=1,n.quantity<=0&&i.inventory.splice(t,1),i.learnedSkills.push(s.skill.id);let a=!1;return!i.skillBar.includes(s.skill.id)&&i.skillBar.length<5&&(i.skillBar.push(s.skill.id),a=!0),{ok:!0,skillId:s.skill.id,skillName:s.skill.name,autoSlotted:a,message:`📖 成功習得技能【${s.skill.name}】！${a?"（已自動配置至技能列）":"（可在角色技能頁配置至快捷列）"}`}}function tx(i){return Object.values(Ga).filter(e=>!e.isWeaponSkill&&e.id!=="basic_attack"&&e.classes.includes(i.classId))}function nx(i,e){if(!Va(i,e))return{ok:!1,message:"尚未學習此技能！"};const t=i.skillBar.indexOf(e);return t!==-1?i.skillBar.length<=1?{ok:!1,message:"技能列至少保留 1 個技能。"}:(i.skillBar.splice(t,1),{ok:!0,message:`已將「${_n(e).name}」移出快捷列。`}):(i.skillBar.length>=5?i.skillBar[4]=e:i.skillBar.push(e),{ok:!0,message:`已將「${_n(e).name}」配置至快捷列！`})}const Zc=900*1e3,jc=600*1e3;class ix{phase3;goldenHotspots=[];goldenInvasionActive=!1;constructor(e,t=Date.now()){this.phase3=e?{...e,dailyQuestProgress:{...e.dailyQuestProgress??{}},worldBossStates:{...e.worldBossStates??{}}}:{dailyQuestProgress:{},bloodCastleTierCleared:0,devilSquareBestScore:0,worldBossStates:{}},this.ensureSchedulesInitialized(t)}ensureSchedulesInitialized(e){this.phase3.goldenInvasionNextAt||(this.phase3.goldenInvasionNextAt=e+90*1e3),this.phase3.goldenInvasionEndsAt&&this.phase3.goldenInvasionEndsAt>e&&this.activateGoldenHotspots(this.phase3.goldenInvasionEndsAt),this.phase3.worldBossStates||(this.phase3.worldBossStates={});for(let t=0;t<Cn.length;t++){const n=Cn[t];if(!this.phase3.worldBossStates[n.id]){const a=t===0;this.phase3.worldBossStates[n.id]={bossId:n.id,active:a,nextSpawnAt:a?e:e+n.respawnCycleMs}}}this.syncWorldBossNextAt()}activateGoldenHotspots(e){this.goldenInvasionActive=!0,this.phase3.goldenInvasionEndsAt=e,this.goldenHotspots.length===0&&(this.goldenHotspots=Xc.map(t=>({blueprint:t,alive:!0})))}syncWorldBossNextAt(){let e=1/0;const t=this.phase3.worldBossStates??{};for(const n of Cn){const s=t[n.id];if(s){if(s.active){e=0;break}s.nextSpawnAt<e&&(e=s.nextSpawnAt)}}e<1/0&&(this.phase3.worldBossNextAt=e)}tick(e=Date.now()){const t=[];if(this.goldenInvasionActive){const s=this.phase3.goldenInvasionEndsAt??0,a=this.goldenHotspots.filter(o=>o.alive).length;(e>=s||a===0)&&(this.goldenInvasionActive=!1,this.goldenHotspots=[],this.phase3.goldenInvasionEndsAt=void 0,this.phase3.goldenInvasionNextAt=e+Go)}else this.phase3.goldenInvasionNextAt&&e>=this.phase3.goldenInvasionNextAt&&t.push(this.triggerGoldenInvasion(e));const n=this.phase3.worldBossStates??{};for(const s of Cn){const a=n[s.id];a&&!a.active&&e>=a.nextSpawnAt&&(a.active=!0,t.push({kind:"world_boss",title:`👑 世界 BOSS【${s.name}】已降臨！`,body:`${s.name}（Lv.${s.recommendedLevel}+）已現身，擊殺必掉昆頓寶盒 +${s.boxTier}！`,mapId:s.mapId}))}return this.syncWorldBossNextAt(),t}triggerGoldenInvasion(e=Date.now()){return this.goldenHotspots=Xc.map(t=>({blueprint:t,alive:!0})),this.goldenInvasionActive=!0,this.phase3.goldenInvasionEndsAt=e+q_,this.phase3.goldenInvasionNextAt=e+Go,{kind:"golden_invasion",title:"🐉 黃金怪入侵開始！",body:"黃金哥布林、黃金泰坦、黃金龍、黃金蜥蜴王已現身各大開放地圖，擊殺必掉昆頓寶盒！",mapId:"lorencia"}}triggerWorldBoss(e,t=Date.now()){const n=Cn.find(s=>s.id===e);return n?(this.phase3.worldBossStates||(this.phase3.worldBossStates={}),this.phase3.worldBossStates[e]={bossId:e,active:!0,nextSpawnAt:t},this.syncWorldBossNextAt(),{kind:"world_boss",title:`👑 世界 BOSS【${n.name}】強制降臨！`,body:`${n.name} 已於目標地圖甦醒，快前往挑戰奪取昆頓寶盒 +${n.boxTier}！`,mapId:n.mapId}):null}markGoldenKilled(e,t=Date.now()){const n=this.goldenHotspots.find(a=>a.blueprint.id===e);n&&n.alive&&(n.alive=!1,this.phase3.goldenKillsTotal=(this.phase3.goldenKillsTotal??0)+1),this.goldenHotspots.filter(a=>a.alive).length===0&&this.goldenInvasionActive&&(this.goldenInvasionActive=!1,this.phase3.goldenInvasionEndsAt=void 0,this.phase3.goldenInvasionNextAt=t+Go)}markWorldBossDefeated(e,t=Date.now()){const n=Cn.find(a=>a.id===e);if(!n)return null;this.phase3.worldBossStates||(this.phase3.worldBossStates={});const s={bossId:e,active:!1,lastDefeatedAt:t,nextSpawnAt:t+n.respawnCycleMs};return this.phase3.worldBossStates[e]=s,this.phase3.worldBossKillsTotal=(this.phase3.worldBossKillsTotal??0)+1,this.syncWorldBossNextAt(),s}getActiveGoldenForMap(e){return this.goldenInvasionActive?this.goldenHotspots.filter(t=>t.alive&&t.blueprint.mapId===e):[]}getActiveWorldBossesForMap(e){const t=this.phase3.worldBossStates??{};return Cn.filter(n=>n.mapId===e&&!!t[n.id]?.active)}getWorldBossState(e){return this.phase3.worldBossStates?.[e]}getHudSummary(e=Date.now()){const t=this.goldenHotspots.filter(p=>p.alive),n=Array.from(new Set(t.map(p=>p.blueprint.mapId))),s=this.goldenInvasionActive?Math.max(0,(this.phase3.goldenInvasionEndsAt??e)-e):0,a=this.goldenInvasionActive?0:Math.max(0,(this.phase3.goldenInvasionNextAt??e)-e),o=this.phase3.worldBossStates??{},r=Cn.filter(p=>!!o[p.id]?.active);let l=Cn[0],d=1/0,f=!1;if(r.length>0)l=r[0],d=0,f=!0;else for(const p of Cn){const v=o[p.id],m=Math.max(0,(v?.nextSpawnAt??e+p.respawnCycleMs)-e);m<d&&(d=m,l=p)}const h=e%Zc,u=h<jc,c=u?jc-h:Zc-h;return{goldenActive:this.goldenInvasionActive&&t.length>0,goldenRemainingAlive:t.length,goldenRemainingMs:s,goldenNextInMs:a,goldenActiveMaps:n,nextWorldBoss:{blueprint:l,active:f,inMs:Number.isFinite(d)?d:0},activeWorldBosses:r,dungeonNextOpenInMs:c,dungeonOpenNow:u}}}function an(i){const e=Math.max(0,Math.ceil(i/1e3)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),s=e%60;return t>0?`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}class sx{items;capacity;cursor=0;activeCount=0;constructor(e=300){this.capacity=e,this.items=new Array(e);for(let t=0;t<e;t++)this.items[t]={active:!1,kind:"spark",x:0,y:0,vx:0,vy:0,size:4,endSize:0,age:0,maxAge:.5,color:"#ffffff",secondaryColor:"#ffffff",alpha:1,angle:0,angularVel:0}}spawn(e,t,n,s,a,o,r,l,d,f="#ffffff",h=0,u=0,c=1){if(c<1&&e!=="ring"&&e!=="pillar"&&e!=="slash_arc"&&this.activeCount>=Math.floor(this.capacity*c))return;let p=this.items[this.cursor];for(let v=0;v<this.capacity;v++){const m=(this.cursor+v)%this.capacity;if(!this.items[m].active){p=this.items[m],this.cursor=(m+1)%this.capacity;break}}p.active?this.cursor=(this.cursor+1)%this.capacity:this.activeCount+=1,p.active=!0,p.kind=e,p.x=t,p.y=n,p.vx=s,p.vy=a,p.size=o,p.endSize=r,p.age=0,p.maxAge=l,p.color=d,p.secondaryColor=f,p.alpha=1,p.angle=h,p.angularVel=u}update(e){let t=0;for(let n=0;n<this.capacity;n++){const s=this.items[n];if(s.active){if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}s.x+=s.vx*e,s.y+=s.vy*e,s.angle+=s.angularVel*e,s.alpha=1-s.age/s.maxAge,t+=1}}this.activeCount=t}clear(){for(let e=0;e<this.capacity;e++)this.items[e].active=!1;this.activeCount=0}}class ax{items;capacity;cursor=0;activeCount=0;constructor(e=40){this.capacity=e,this.items=new Array(e);for(let t=0;t<e;t++)this.items[t]={active:!1,x:0,y:0,vy:-36,text:"",style:"normal",age:0,maxAge:.9,scale:1}}spawn(e,t,n,s){let a=this.items[this.cursor];for(let o=0;o<this.capacity;o++){const r=(this.cursor+o)%this.capacity;if(!this.items[r].active){a=this.items[r],this.cursor=(r+1)%this.capacity;break}}a.active?this.cursor=(this.cursor+1)%this.capacity:this.activeCount+=1,a.active=!0,a.x=e+(Math.random()-.5)*18,a.y=t,a.vy=s==="excellent"?-46:s==="exp"?-28:-38,a.text=n,a.style=s,a.age=0,a.maxAge=s==="excellent"?1.15:s==="loot"?1.25:.85,a.scale=s==="excellent"?1.28:s==="crit"?1.15:1}update(e){let t=0;for(let n=0;n<this.capacity;n++){const s=this.items[n];if(s.active){if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}s.y+=s.vy*e,s.vy*=Math.pow(.28,e),t+=1}}this.activeCount=t}clear(){for(let e=0;e<this.capacity;e++)this.items[e].active=!1;this.activeCount=0}}class ox{items;capacity;cursor=0;activeCount=0;constructor(e=60){this.capacity=e,this.items=new Array(e);for(let t=0;t<e;t++)this.items[t]={active:!1,fromPlayer:!0,style:"arrow",x:0,y:0,vx:0,vy:0,angle:0,age:0,maxAge:1,radius:14,color:"#ffffff",accentColor:"#ffffff",skillId:"basic_attack",piercing:!1,wobblePhase:0,wobbleAmp:0,damageOverride:0,hitCount:0}}spawn(e){let t=this.items[this.cursor];for(let n=0;n<this.capacity;n++){const s=(this.cursor+n)%this.capacity;if(!this.items[s].active){t=this.items[s],this.cursor=(s+1)%this.capacity;break}}t.active?this.cursor=(this.cursor+1)%this.capacity:this.activeCount+=1,t.active=!0,t.age=0,t.hitCount=0,t.fromPlayer=e.fromPlayer,t.style=e.style,t.x=e.x,t.y=e.y,t.vx=e.vx,t.vy=e.vy,t.angle=e.angle,t.maxAge=e.maxAge,t.radius=e.radius,t.color=e.color,t.accentColor=e.accentColor,t.skillId=e.skillId,t.piercing=e.piercing,t.wobblePhase=e.wobblePhase,t.wobbleAmp=e.wobbleAmp,t.damageOverride=e.damageOverride}clear(){for(let e=0;e<this.capacity;e++)this.items[e].active=!1;this.activeCount=0}}const rx=50,lx=420*420,cx=920*920;class dx{player;derived;map;monsters=[];drops=[];activeBuffs=[];skillCooldowns={};particles=new sx(300);floatingTexts=new ax(40);projectiles=new ox(60);quality;extensions=new N_;worldEvents;phase4;bloodCastle=null;devilSquare=null;aiParty=[];chaosCastle=null;illusionTemple=null;lastInstanceSummary=null;playerFacing=Math.PI*.5;playerAnimPhase=0;playerMoving=!1;playerAttackAnim=0;playerHitFlash=0;playerGlobalCd=0;moveTarget=null;targetMonsterId=null;pendingNpcId=null;joystickVec={x:0,y:0};cameraX=0;cameraY=0;worldTime=0;portalCooldown=0;hpPotCooldown=0;mpPotCooldown=0;regenAccum=0;autoPickedCount=0;autoSoldCount=0;autoSoldZen=0;nextMonsterId=1;nextDropId=1;saveManager;callbacks;ambientTimer=0;eventCheckAccum=0;dailyResetCheckAccum=0;playerStuckTimer=0;playerLastCheckX=0;playerLastCheckY=0;playerUnstuckTimer=0;playerUnstuckAngle=0;playerUnstuckSide=1;playerUnstuckConsecutive=0;unreachableMonsterUntil=new Map;pendingManualDropId=null;constructor(e,t,n={},s,a,o){this.player=e,this.player.autoSettings=iu(this.player.autoSettings),this.saveManager=t,this.callbacks=n,this.quality=s??new td,this.worldEvents=new ix(a),Hs(this.worldEvents.phase3,this.player.level);const r=ru();this.phase4=o?{...r,...o,aiPartyMembers:Array.isArray(o.aiPartyMembers)?o.aiPartyMembers.map(f=>({...f})):[],pkSim:{...r.pkSim,...o.pkSim??{}},chatLog:Array.isArray(o.chatLog)?[...o.chatLog]:[]}:r,this.phase4.guild&&(Ws(this.phase4.guild),this.phase4.guildContribution=this.phase4.guild.contribution),this.saveManager?.setPhase3Provider(()=>this.worldEvents.phase3),this.saveManager?.setPhase4Provider(()=>this.phase4),this.map=kc(e.mapId),this.derived=Dr(this.player,this.activeBuffs),this.player.hp=Math.min(this.derived.maxHp,Math.max(1,this.player.hp)),this.player.mp=Math.min(this.derived.maxMp,Math.max(0,this.player.mp));const l=this.resolveObstacleCollisions(this.player.x,this.player.y,16);this.player.x=l.x,this.player.y=l.y,this.playerLastCheckX=this.player.x,this.playerLastCheckY=this.player.y;const d=this.resolveObstacleCollisions(this.player.x,this.player.y,16);this.player.x=d.x,this.player.y=d.y,this.playerLastCheckX=this.player.x,this.playerLastCheckY=this.player.y,this.playerStuckTimer=0,this.playerUnstuckTimer=0,this.playerUnstuckConsecutive=0,this.unreachableMonsterUntil.clear(),this.pendingManualDropId=null,this.cameraX=this.player.x,this.cameraY=this.player.y,this.populateMapMonsters(),this.syncEventMonstersForCurrentMap(),this.syncAiParty(!0)}recomputeStats(){this.derived=Dr(this.player,this.activeBuffs),this.player.hp>this.derived.maxHp&&(this.player.hp=this.derived.maxHp),this.player.mp>this.derived.maxMp&&(this.player.mp=this.derived.maxMp)}markDirty(){this.saveManager?.markDirty(),this.callbacks.onPlayerMutated?.()}flushSave(){this.saveManager?.flushNow(this.player),this.callbacks.onPlayerMutated?.()}getActiveSkillSlots(){const e=[...this.player.skillBar],t=bv(this.player);return t&&!e.includes(t)&&(e.length<5?e.push(t):e[4]=t),e.slice(0,5)}populateMapMonsters(){this.monsters=[],this.drops=[],this.projectiles.clear(),this.particles.clear(),this.floatingTexts.clear();for(const e of this.map.spots)for(let t=0;t<e.count;t++){let n;e.isBossSpot&&t===0?n=e.monsterIds[e.monsterIds.length-1]:n=e.monsterIds[t%e.monsterIds.length];const s=Hc(n),a=t/Math.max(1,e.count)*Math.PI*2+t%3*.4,o=e.isBossSpot&&t===0?12:35+t*53%Math.max(40,e.radius-30),r=Math.max(90,Math.min(this.map.width-90,e.x+Math.cos(a)*o)),l=Math.max(90,Math.min(this.map.height-90,e.y+Math.sin(a)*o)),d=this.resolveObstacleCollisions(r,l,s.radius),f=d.x,h=d.y;this.monsters.push({id:this.nextMonsterId++,templateId:n,template:s,spot:e,x:f,y:h,homeX:f,homeY:h,vx:0,vy:0,facing:a,hp:s.maxHp,maxHp:s.maxHp,alive:!0,respawnTimer:0,aiTimer:Math.random()*.12,attackCooldown:.4+Math.random()*.6,hitFlash:0,deathAnim:0,beamTimer:0,beamTargetX:f,beamTargetY:h,patrolX:f,patrolY:h,patrolWait:1+Math.random()*2,aggroed:!1,sleeping:!1,stuckTimer:0,lastCheckX:f,lastCheckY:h,unstuckAngle:0,unstuckTimer:0,animPhase:Math.random()*Math.PI*2})}}canEnterMap(e,t){const n=cn[e];if(!n)return{ok:!1,reason:"未知地圖",cost:0};if(n.requiresWings&&!rl(this.player))return{ok:!1,reason:"進入「天空之城」必須裝備翅膀或恐龍獸！",cost:0};const s=t?n.warpReqLevel:n.walkReqLevel;if(this.player.level<s)return{ok:!1,reason:`${t?"傳送":"步行"}進入「${n.name}」需達 Lv.${s}（目前 Lv.${this.player.level}）`,cost:n.warpCost};const a=t?n.warpCost:0;return t&&this.player.zen<a?{ok:!1,reason:`傳送費用不足（需 ${a.toLocaleString()} Zen）`,cost:a}:{ok:!0,cost:a}}changeMap(e,t={}){const n=!!t.viaWarp;if(!t.bypassChecks){const a=this.canEnterMap(e,n);if(!a.ok)return this.callbacks.onToast?.(a.reason??"無法切換地圖","danger"),{ok:!1,reason:a.reason};n&&a.cost>0&&(this.player.zen-=a.cost)}const s=this.player.mapId;return this.map=kc(e),this.player.mapId=e,this.player.x=t.x??this.map.spawnX,this.player.y=t.y??this.map.spawnY,this.cameraX=this.player.x,this.cameraY=this.player.y,this.moveTarget=null,this.targetMonsterId=null,this.pendingNpcId=null,this.portalCooldown=1.6,e!=="blood_castle"&&(this.bloodCastle=null),e!=="devil_square"&&(this.devilSquare=null),e!=="chaos_castle"&&(this.chaosCastle=null),e!=="illusion_temple"&&(this.illusionTemple=null),this.populateMapMonsters(),this.syncEventMonstersForCurrentMap(),this.syncAiParty(!0),this.particles.spawn("ring",this.player.x,this.player.y,0,0,14,86,.65,"#38bdf8","#fde047"),this.extensions.emitMapChanged(s,e,{player:this.player,mapId:e,timestamp:Date.now()}),this.saveManager?.flushNow(this.player),this.callbacks.onMapChanged?.(this.map),this.callbacks.onPlayerMutated?.(),this.callbacks.onToast?.(`已抵達【${this.map.name}】${this.map.subtitle}`,"gold"),{ok:!0}}isInInstance(){return $s(this.map.id)}spawnDynamicMonster(e,t,n,s={}){const a=Hc(e),o=s.statScale??1,r=o===1&&s.levelOverride===void 0?a:{...a,level:s.levelOverride??a.level,maxHp:Math.max(10,Math.round(a.maxHp*o)),atkMin:Math.round(a.atkMin*Math.pow(o,.72)),atkMax:Math.round(a.atkMax*Math.pow(o,.72)),defense:Math.round(a.defense*Math.pow(o,.7)),exp:Math.round(a.exp*o),zenMin:Math.round(a.zenMin*o),zenMax:Math.round(a.zenMax*o)},l={id:`dyn_${this.nextMonsterId}`,name:r.name,x:t,y:n,radius:s.spotRadius??220,monsterIds:[e],count:1,isBossSpot:r.isBoss},d={id:this.nextMonsterId++,templateId:e,template:r,spot:l,x:t,y:n,homeX:t,homeY:n,vx:0,vy:0,facing:Math.PI*.5,hp:r.maxHp,maxHp:r.maxHp,alive:!0,respawnTimer:0,aiTimer:.04,attackCooldown:.5,hitFlash:0,deathAnim:0,beamTimer:0,beamTargetX:t,beamTargetY:n,patrolX:t,patrolY:n,patrolWait:1.5,aggroed:!!s.aggroed,sleeping:!1,stuckTimer:0,lastCheckX:t,lastCheckY:n,unstuckAngle:0,unstuckTimer:0,animPhase:Math.random()*Math.PI*2,eventTag:s.eventTag,noRespawn:s.noRespawn??!0,invulnerable:s.invulnerable??!1};return this.monsters.push(d),d}syncEventMonstersForCurrentMap(){if(this.isInInstance())return;if(this.worldEvents.goldenInvasionActive){const t=this.worldEvents.getActiveGoldenForMap(this.map.id);for(const n of t)this.monsters.some(a=>a.alive&&a.eventTag?.kind==="golden"&&a.eventTag.hotspotId===n.blueprint.id)||(this.spawnDynamicMonster(n.blueprint.templateId,n.blueprint.x,n.blueprint.y,{eventTag:{kind:"golden",hotspotId:n.blueprint.id},noRespawn:!0,spotRadius:190}),this.particles.spawn("pillar",n.blueprint.x,n.blueprint.y,0,0,34,66,1.1,"#facc15","#ffffff"))}else for(let t=this.monsters.length-1;t>=0;t--)this.monsters[t].eventTag?.kind==="golden"&&this.monsters.splice(t,1);const e=this.worldEvents.getActiveWorldBossesForMap(this.map.id);for(const t of e)this.monsters.some(s=>s.alive&&s.eventTag?.kind==="world_boss"&&s.eventTag.bossId===t.id)||(this.spawnDynamicMonster(t.templateId,t.x,t.y,{eventTag:{kind:"world_boss",bossId:t.id},noRespawn:!0,spotRadius:240}),this.particles.spawn("pillar",t.x,t.y,0,0,44,82,1.3,"#ef4444","#fde047"),this.particles.spawn("ring",t.x,t.y,0,0,20,140,.9,"#ef4444","#facc15"))}triggerGoldenInvasionNow(){const e=this.worldEvents.triggerGoldenInvasion(Date.now());return this.syncEventMonstersForCurrentMap(),this.callbacks.onAnnouncement?.(e),this.markDirty(),e}triggerWorldBossNow(e){const t=this.worldEvents.triggerWorldBoss(e,Date.now());return t?(this.syncEventMonstersForCurrentMap(),this.callbacks.onAnnouncement?.(t),this.markDirty(),t):null}navigateToHotspot(e,t,n,s=!1){if(this.map.id!==e){const a=this.changeMap(e,{viaWarp:!0,bypassChecks:s,x:Math.max(120,Math.min(cn[e].width-120,t-90)),y:Math.max(120,Math.min(cn[e].height-120,n+90))});if(!a.ok)return a}return this.setMoveTarget(t,n),{ok:!0}}enterBloodCastle(e=1,t={}){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};if(!t.bypassTicket){const l=Kc(this.player,"blood_castle",e);if(!l.ok)return this.callbacks.onToast?.(l.reason??"無法進入血色城堡","danger"),{ok:!1,reason:l.reason}}const n=this.map.id,s=this.player.x,a=this.player.y,o=$_(e,n,s,a);this.changeMap("blood_castle",{bypassChecks:!0}),this.bloodCastle=o,this.devilSquare=null,this.spawnDynamicMonster("bc_castle_gate",600,1020,{eventTag:{kind:"bc_gate"},statScale:o.spec.statScale,levelOverride:o.spec.monsterLevel,noRespawn:!0});const r=[[540,1260,"bc_skeleton_knight"],[660,1250,"bc_skeleton_knight"],[560,1140,"bc_magic_skeleton"],[640,1135,"bc_magic_skeleton"]];for(const[l,d,f]of r)this.spawnDynamicMonster(f,l,d,{eventTag:{kind:"bc_bridge"},statScale:o.spec.statScale,levelOverride:o.spec.monsterLevel,noRespawn:!0,spotRadius:160});return this.spawnDynamicMonster("bc_crystal_statue",600,420,{eventTag:{kind:"bc_statue"},statScale:o.spec.statScale,levelOverride:o.spec.monsterLevel+4,noRespawn:!0,invulnerable:!0}),this.callbacks.onAnnouncement?.({kind:"dungeon",title:`🏰 已進入【${o.spec.label}】`,body:"目標鏈：1.破血色城門 → 2.清城內魔物 → 3.碎水晶雕像 → 4.交回大天使武器！",mapId:"blood_castle"}),this.markDirty(),{ok:!0}}spawnBloodCastleCourtyardWave(){if(!this.bloodCastle)return;const e=this.bloodCastle.courtyardTarget;for(let t=0;t<e;t++){const n=t%3,s=Math.floor(t/3),a=505+n*95+s%2*18,o=870-s*115,r=t%2===0?"bc_skeleton_knight":"bc_magic_skeleton";this.spawnDynamicMonster(r,a,o,{eventTag:{kind:"bc_courtyard"},statScale:this.bloodCastle.spec.statScale,levelOverride:this.bloodCastle.spec.monsterLevel+2,noRespawn:!0,spotRadius:180,aggroed:!0}),this.particles.spawn("ring",a,o,0,0,10,46,.5,"#f43f5e","#fde047")}}deliverBloodCastleWeapon(){if(!this.bloodCastle||this.bloodCastle.settled)return!1;if(this.bloodCastle.stage!=="deliver_weapon"||!this.bloodCastle.hasArchangelWeapon)return this.callbacks.onToast?.("請先擊碎水晶雕像並拾取【大天使聖潔武器】！","info"),!1;const e=qo(this.bloodCastle,this.player,this.worldEvents.phase3,!0);this.lastInstanceSummary=e,e.levelsGained>0&&(this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp);const t=An(this.worldEvents.phase3,"event",1,this.player.level);for(const o of t)this.callbacks.onToast?.(`✅ 每日任務完成：【${o.title}】可前往領獎！`,"green");this.particles.spawn("pillar",this.player.x,this.player.y,0,0,48,86,1.3,"#fde047","#ffffff");const n=this.bloodCastle.returnMapId,s=this.bloodCastle.returnX,a=this.bloodCastle.returnY;return this.bloodCastle=null,this.changeMap(n,{bypassChecks:!0,x:s,y:a}),this.callbacks.onInstanceSettled?.(e),this.callbacks.onToast?.(e.title,"gold"),!0}enterDevilSquare(e=1,t={}){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};if(!t.bypassTicket){const r=Kc(this.player,"devil_square",e);if(!r.ok)return this.callbacks.onToast?.(r.reason??"無法進入惡魔廣場","danger"),{ok:!1,reason:r.reason}}const n=this.map.id,s=this.player.x,a=this.player.y,o=Z_(e,n,s,a);return this.changeMap("devil_square",{bypassChecks:!0}),this.devilSquare=o,this.bloodCastle=null,this.spawnDevilSquareWave(1),this.callbacks.onAnnouncement?.({kind:"dungeon",title:`🔥 已進入【${o.spec.label}】`,body:"限時多波次怪物湧入！瘋狂擊殺累積積分，挑戰【本機模擬】排名第一！",mapId:"devil_square"}),this.markDirty(),{ok:!0}}spawnDevilSquareWave(e){if(!this.devilSquare)return;const t=this.devilSquare.spec.statScale*(1+(e-1)*.22),n=this.devilSquare.spec.monsterLevel+(e-1)*3,s=e===4?7:6+e;for(let a=0;a<s;a++){const o=a/s*Math.PI*2+e*.4,r=a===0&&e===4?110:210+a%3*70,l=700+Math.cos(o)*r,d=700+Math.sin(o)*r,f=e===4&&a===0?"ds_overlord":e>=3||a%2===1?"ds_reaper":"ds_vanguard";this.spawnDynamicMonster(f,l,d,{eventTag:{kind:"ds_wave",wave:e},statScale:t,levelOverride:n,noRespawn:!0,spotRadius:420,aggroed:!0}),this.particles.spawn("ring",l,d,0,0,12,54,.55,"#c084fc","#ef4444")}this.callbacks.onToast?.(e===4?"👹 最終第 4 波：惡魔廣場領主率軍降臨！":`🔥 惡魔廣場第 ${e} 波魔物湧入！`,e===4?"danger":"gold")}finishDevilSquareNow(){if(!this.devilSquare||this.devilSquare.settled)return null;const e=this.devilSquare,t=Ai(this.player.classId,this.player.jobTier),n=Q_(e,this.player,t,this.worldEvents.phase3);this.lastInstanceSummary=n,n.levelsGained>0&&(this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp);const s=An(this.worldEvents.phase3,"event",1,this.player.level);for(const l of s)this.callbacks.onToast?.(`✅ 每日任務完成：【${l.title}】可前往領獎！`,"green");const a=e.returnMapId,o=e.returnX,r=e.returnY;return this.devilSquare=null,this.changeMap(a,{bypassChecks:!0,x:o,y:r}),this.callbacks.onInstanceSettled?.(n),n}exitInstance(){if(this.chaosCastle&&!this.chaosCastle.settled){this.finishChaosCastleNow(!1);return}if(this.illusionTemple&&!this.illusionTemple.settled){this.finishIllusionTempleNow();return}if(this.devilSquare&&!this.devilSquare.settled){this.finishDevilSquareNow();return}if(this.bloodCastle){const e=this.bloodCastle.returnMapId,t=this.bloodCastle.returnX,n=this.bloodCastle.returnY;qo(this.bloodCastle,this.player,this.worldEvents.phase3,!1),this.bloodCastle=null,this.changeMap(e,{bypassChecks:!0,x:t,y:n}),this.callbacks.onToast?.("已離開血色城堡，返回開放世界。","info")}}getPartyExpBonus(){return hu(this.player.classId,this.phase4.aiPartyMembers)}syncAiParty(e=!1){if(this.map.id==="chaos_castle"||this.map.id==="illusion_temple"){this.aiParty=[];return}this.aiParty=b_(e?[]:this.aiParty,this.phase4.aiPartyMembers,this.player.x,this.player.y,this.player.level,this.derived.maxHp)}recruitAiMember(e){const t=__(this.phase4,e,this.player.level);return t.ok&&(this.syncAiParty(!1),this.markDirty(),this.saveManager?.flushNow(this.player)),this.callbacks.onToast?.(t.message,t.ok?"gold":"danger"),t}dismissAiMember(e){const t=x_(this.phase4,e);return t.ok&&(this.syncAiParty(!1),this.markDirty(),this.saveManager?.flushNow(this.player)),this.callbacks.onToast?.(t.message,t.ok?"info":"danger"),t}autoFillAiParty(){const e=y_(this.phase4,this.player.classId,this.player.level);return this.syncAiParty(!1),this.markDirty(),this.saveManager?.flushNow(this.player),this.callbacks.onToast?.(e.message,"gold"),e}applyPartyBuffToPlayer(e,t,n,s,a){const o=this.activeBuffs.find(l=>l.type===e);o?(o.value=Math.max(o.value,t),o.remaining=n,o.duration=n,o.sourceName=s):this.activeBuffs.push({type:e,value:t,remaining:n,duration:n,sourceName:s}),this.recomputeStats();const r=this.quality.getProfile().particleBudgetRatio;this.particles.spawn("ring",this.player.x,this.player.y,0,0,12,62,.55,a,"#ffffff",0,0,r),this.floatingTexts.spawn(this.player.x,this.player.y-48,`${s}!`,"heal")}updateAiParty(e){if(this.aiParty.length===0)return;const t=this.quality.getProfile().particleBudgetRatio;for(let n=0;n<this.aiParty.length;n++){const s=this.aiParty[n];if(s.attackAnim>0&&(s.attackAnim=Math.max(0,s.attackAnim-e)),s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-e)),s.skillCd>0&&(s.skillCd=Math.max(0,s.skillCd-e)),s.buffCd>0&&(s.buffCd=Math.max(0,s.buffCd-e)),s.healCd>0&&(s.healCd=Math.max(0,s.healCd-e)),s.classId==="fe"){if(s.healCd<=0&&this.player.hp<this.derived.maxHp*.86){s.healCd=4.2,s.attackAnim=.25;const c=Math.max(35,Math.round(this.derived.maxHp*.24));this.player.hp=Math.min(this.derived.maxHp,this.player.hp+c),this.particles.spawn("pillar",this.player.x,this.player.y,0,0,28,48,.65,"#4ade80","#ffffff",0,0,t),this.floatingTexts.spawn(this.player.x,this.player.y-44,`+${c} 治療之光`,"heal")}if(s.buffCd<=0){s.buffCd=14;const c=this.activeBuffs.some(v=>v.type==="atk"&&v.remaining>10),p=this.activeBuffs.some(v=>v.type==="def"&&v.remaining>10);!c&&s.supportSkills.includes("elf_atk_buff")?(s.attackAnim=.24,this.applyPartyBuffToPlayer("atk",Math.round(18+this.player.level*1.4),45,"AI弓手・攻擊之光","#f97316")):!p&&s.supportSkills.includes("elf_def_buff")&&(s.attackAnim=.24,this.applyPartyBuffToPlayer("def",Math.round(16+this.player.level*1.2),45,"AI弓手・防禦之光","#38bdf8"))}}else s.buffCd<=0&&s.supportSkills.length>0&&(s.buffCd=24,s.classId==="dl"&&!this.activeBuffs.some(c=>c.type==="crit"&&c.remaining>8)?this.applyPartyBuffToPlayer("crit",.14,40,"AI聖導・致命聖印","#fbbf24"):s.classId==="dk"&&!this.activeBuffs.some(c=>c.type==="life"&&c.remaining>8)&&this.applyPartyBuffToPlayer("life",.22,40,"AI劍士・生命之光","#ef4444"));const a=Math.hypot(s.x-this.player.x,s.y-this.player.y),o=this.playerFacing+Math.PI+(n-(this.aiParty.length-1)*.5)*.78,r=this.player.x+Math.cos(o)*76,l=this.player.y+Math.sin(o)*76;a>440&&(s.x=r,s.y=l);let d=null;if(this.targetMonsterId!==null){const c=this.monsters.find(p=>p.id===this.targetMonsterId&&p.alive&&!p.invulnerable);c&&Math.hypot(c.x-this.player.x,c.y-this.player.y)<380&&(d=c)}d||(d=this.findNearestAliveMonster(this.player.x,this.player.y,310));const f=_n(s.signatureSkillId),h=Math.max(64,Math.min(220,f.range-12)),u=Math.max(155,this.derived.moveSpeed*.96);if(d){const c=d.x-s.x,p=d.y-s.y,v=Math.hypot(c,p);if(s.facing=Math.atan2(p,c),v>h+d.template.radius){const m=this.moveWithSlide(s.x,s.y,c/Math.max(1,v)*u*e,p/Math.max(1,v)*u*e,14);s.x=m.x,s.y=m.y,s.moving=!0,s.animPhase+=e*10}else if(s.moving=!1,s.animPhase+=e*2.6,s.skillCd<=0){s.skillCd=Math.max(1,f.cooldown*1.15),s.attackAnim=.28,this.spawnActorSkillVfx(s.x,s.y,d.x,d.y,s.facing,f);const m=Math.max(10,Math.round(((this.derived.physAtkMax+this.derived.magicAtkMax)*.26+this.player.level*2.2)*f.dmgMultiplier)),g=Math.max(68,f.aoeRadius)**2;for(const _ of this.monsters){if(!_.alive||_.invulnerable)continue;const y=_.x-d.x,x=_.y-d.y;if(_.id===d.id||y*y+x*x<=g){const M=Math.max(5,Math.round(m-_.template.defense*.35));if(_.hp-=M,_.hitFlash=.14,_.aggroed=!0,this.floatingTexts.spawn(_.x,_.y-_.template.radius-10,`${M}`,"normal"),_.hp<=0&&this.handleMonsterDeath(_),f.aoeRadius<=0)break}}}}else{const c=r-s.x,p=l-s.y,v=Math.hypot(c,p);if(v>18){const m=this.moveWithSlide(s.x,s.y,c/v*u*e,p/v*u*e,14);s.x=m.x,s.y=m.y,s.facing=Math.atan2(p,c),s.moving=!0,s.animPhase+=e*10}else s.moving=!1,s.animPhase+=e*2.4}}}enterChaosCastle(){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};const e=this.map.id,t=this.player.x,n=this.player.y,s=Vv(this.player.level,this.derived.maxHp,e,t,n);this.changeMap("chaos_castle",{bypassChecks:!0}),this.chaosCastle=s,this.illusionTemple=null,this.bloodCastle=null,this.devilSquare=null,this.aiParty=[],this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp;const a=Math.max(.8,1+(this.player.level-1)*.09);for(let o=0;o<6;o++){const r=o/6*Math.PI*2+.35,l=o%2===0?330:230,d=Math.round(Fn+Math.cos(r)*l),f=Math.round(Bn+Math.sin(r)*l);this.spawnDynamicMonster(o%2===0?"cc_guard":"cc_mage",d,f,{statScale:a,levelOverride:Math.max(10,this.player.level),noRespawn:!0,spotRadius:340,aggroed:!0})}return this.callbacks.onAnnouncement?.({kind:"dungeon",title:"💀【本機模擬】已進入混沌城堡（Chaos Castle）",body:"高台多方混戰開始！隨倒數外圈地板發光警示後崩落縮圈，請向中心收縮並成為最後生還者！",mapId:"chaos_castle"}),this.markDirty(),{ok:!0}}finishChaosCastleNow(e){if(!this.chaosCastle||this.chaosCastle.settled)return null;const t=this.chaosCastle,n=this.monsters.filter(f=>f.alive).length,s=t.aiFighters.filter(f=>f.alive).length,a=e!==void 0?e:!t.playerEliminated&&n===0&&s===0,o=Kv(t,this.player,this.phase4,n,a);this.lastInstanceSummary=o,this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,An(this.worldEvents.phase3,"event",1,this.player.level),Pa(this.phase4,"arena",1);const r=t.returnMapId,l=t.returnX,d=t.returnY;return this.chaosCastle=null,this.changeMap(r,{bypassChecks:!0,x:l,y:d}),this.callbacks.onInstanceSettled?.(o),this.callbacks.onToast?.(o.title,a?"gold":"info"),o}updateChaosCastle(e){const t=this.chaosCastle;if(!t||t.settled)return;const n=this.quality.getProfile().particleBudgetRatio,s=Xv(t,e,this.player.x,this.player.y);if(s.warningStartedRing!==null&&(this.callbacks.onAnnouncement?.({kind:"world_boss",title:`⚠️【本機模擬】混沌城堡第 ${s.warningStartedRing+1} 圈地板發光警示！`,body:"6 秒後外圈石板即將崩塌墜落深淵，請立即往高台中心撤離！",mapId:"chaos_castle"}),this.callbacks.onToast?.(`⚠️ 第 ${s.warningStartedRing+1} 圈外緣地板即將崩落！快向中心收縮！`,"danger")),s.collapsedRing!==null){this.particles.spawn("ring",Fn,Bn,0,0,t.safeRadius,t.safeRadius+90,.85,"#ef4444","#fde047",0,0,n),this.callbacks.onToast?.(`💥 第 ${s.collapsedRing+1} 圈地板崩塌墜落！安全半徑縮小！`,"gold");for(const r of this.monsters)r.alive&&(Fr(r.x,r.y,t.safeRadius+6)||(r.alive=!1,r.hp=0,r.deathAnim=.01,this.floatingTexts.spawn(r.x,r.y-28,"墜落淘汰！","crit")))}for(const r of s.fallenAiIds){const l=t.aiFighters.find(d=>d.id===r);l&&this.floatingTexts.spawn(l.x,l.y-28,`${l.name.split(" ")[0]} 墜落！`,"crit")}if(s.playerOutsideSafeZone){if(t.playerAbyssTickAccum+=e,t.playerAbyssTickAccum>=.45){t.playerAbyssTickAccum=0;const r=Math.max(15,Math.round(this.derived.maxHp*.18));if(this.player.hp=Math.max(0,this.player.hp-r),this.playerHitFlash=.2,this.floatingTexts.spawn(this.player.x,this.player.y-44,`深淵崩落 -${r}`,"player_hit"),this.player.hp<=0){t.playerEliminated=!0,this.finishChaosCastleNow(!1);return}}}else t.playerAbyssTickAccum=0;const a=t.warningRingIndex!==null?Math.max(140,t.safeRadius-125):t.safeRadius-35;for(const r of t.aiFighters){if(!r.alive)continue;r.attackAnim>0&&(r.attackAnim=Math.max(0,r.attackAnim-e)),r.hitFlash>0&&(r.hitFlash=Math.max(0,r.hitFlash-e)),r.skillCd>0&&(r.skillCd=Math.max(0,r.skillCd-e));const l=Math.hypot(r.x-Fn,r.y-Bn);if(l>a){const c=Fn-r.x,p=Bn-r.y,v=128;r.x+=c/Math.max(1,l)*v*e,r.y+=p/Math.max(1,l)*v*e,r.facing=Math.atan2(p,c),r.moving=!0,r.animPhase+=e*9.5;continue}let d=null;const f=Math.hypot(this.player.x-r.x,this.player.y-r.y);d={kind:"player",x:this.player.x,y:this.player.y,dist:f};for(const c of t.aiFighters){if(!c.alive||c.id===r.id)continue;const p=Math.hypot(c.x-r.x,c.y-r.y);p<d.dist*.92&&(d={kind:"ai",x:c.x,y:c.y,dist:p,ref:c})}for(const c of this.monsters){if(!c.alive)continue;const p=Math.hypot(c.x-r.x,c.y-r.y);p<d.dist*.95&&(d={kind:"monster",x:c.x,y:c.y,dist:p,ref:c})}const h=_n(r.signatureSkillId),u=r.classId==="dw"||r.classId==="fe"?185:86;if(d.dist>u){const c=d.x-r.x,p=d.y-r.y;r.x+=c/Math.max(1,d.dist)*124*e,r.y+=p/Math.max(1,d.dist)*124*e,r.facing=Math.atan2(p,c),r.moving=!0,r.animPhase+=e*9}else if(r.moving=!1,r.animPhase+=e*2.4,r.facing=Math.atan2(d.y-r.y,d.x-r.x),r.skillCd<=0){if(r.skillCd=1.45,r.attackAnim=.28,this.spawnActorSkillVfx(r.x,r.y,d.x,d.y,r.facing,h),d.kind==="player"){const c=Math.max(4,Math.round(r.atk*.55-this.derived.defense*.22));if(this.player.hp=Math.max(0,this.player.hp-c),this.playerHitFlash=.14,this.floatingTexts.spawn(this.player.x,this.player.y-42,`-${c}`,"player_hit"),this.player.hp<=0){t.playerEliminated=!0,this.finishChaosCastleNow(!1);return}}else if(d.kind==="ai"){const c=d.ref,p=Math.max(12,Math.round(r.atk*.85));c.hp=Math.max(0,c.hp-p),c.hitFlash=.14,c.hp<=0&&(c.alive=!1,r.kills+=1,this.floatingTexts.spawn(c.x,c.y-26,"淘汰！","crit"))}else if(d.kind==="monster"){const c=d.ref;c.hp-=Math.max(10,Math.round(r.atk*.9)),c.hitFlash=.14,c.hp<=0&&(c.alive=!1,c.deathAnim=.01,r.kills+=1)}}}t.aiFighters.filter(r=>r.alive).length+this.monsters.filter(r=>r.alive).length===0?this.finishChaosCastleNow(!0):s.timeExpired&&this.finishChaosCastleNow(!1)}enterIllusionTemple(){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};const e=this.map.id,t=this.player.x,n=this.player.y,s=Dv(this.player,this.derived.maxHp,e,t,n);return this.changeMap("illusion_temple",{bypassChecks:!0}),this.illusionTemple=s,this.chaosCastle=null,this.bloodCastle=null,this.devilSquare=null,this.aiParty=[],this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.callbacks.onAnnouncement?.({kind:"dungeon",title:"🏛️【本機模擬】已進入幻影寺院 3v3 奪旗戰（Illusion Temple）",body:"3v3 雙陣營奪旗運送聖物！搶奪中央黃金聖物並護送回左側「聖光藍方祭壇」先得 3 分獲勝！",mapId:"illusion_temple"}),this.markDirty(),{ok:!0}}finishIllusionTempleNow(){if(!this.illusionTemple||this.illusionTemple.settled)return null;const e=this.illusionTemple,t=Bv(e,this.player,this.phase4);this.lastInstanceSummary=t,this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,An(this.worldEvents.phase3,"event",1,this.player.level),Pa(this.phase4,"arena",1);const n=e.returnMapId,s=e.returnX,a=e.returnY;return this.illusionTemple=null,this.changeMap(n,{bypassChecks:!0,x:s,y:a}),this.callbacks.onInstanceSettled?.(t),this.callbacks.onToast?.(t.title,t.victory?"gold":"info"),t}updateIllusionTemple(e){const t=this.illusionTemple;if(!t||t.settled)return;const n=this.quality.getProfile().particleBudgetRatio,s=Nv(t,e,{x:this.player.x,y:this.player.y,hp:this.player.hp,maxHp:this.derived.maxHp,facing:this.playerFacing});if(s.pickedUpBy&&(this.particles.spawn("pillar",t.relic.x,t.relic.y,0,0,34,62,.85,"#fde047","#ffffff",0,0,n),this.callbacks.onToast?.(`👑 ${s.pickedUpBy.name} 奪得中央聖物！（${s.pickedUpBy.team==="blue"?"聖光藍方":"暗影紅方"}）`,s.pickedUpBy.team==="blue"?"gold":"danger")),s.droppedAt&&(this.particles.spawn("ring",s.droppedAt.x,s.droppedAt.y,0,0,14,72,.55,"#fde047","#f97316",0,0,n),this.callbacks.onToast?.("⚡ 聖物持有者倒地！聖物已掉落於戰場中！","info")),s.scoredTeam&&s.scoredBy){const a=s.scoredTeam==="blue"?bn.x:1350,o=bn.y;this.particles.spawn("pillar",a,o,0,0,52,92,1.2,s.scoredTeam==="blue"?"#38bdf8":"#ef4444","#fde047",0,0,n),this.callbacks.onAnnouncement?.({kind:"dungeon",title:`🏆【本機模擬】${s.scoredTeam==="blue"?"聖光藍方":"暗影紅方"} 成功運送聖物得分！`,body:`目前比數：藍方 ${t.blueScore} : ${t.redScore} 紅方（先達 ${t.targetScore} 分獲勝）`,mapId:"illusion_temple"})}for(const a of s.combatHits){const o=_n(a.attacker.signatureSkillId);if(this.spawnActorSkillVfx(a.attacker.x,a.attacker.y,a.victim.x,a.victim.y,a.attacker.facing,o),a.victim.id==="blue_player"){const r=Math.max(4,Math.round(a.damage*.55));this.player.hp=Math.max(0,this.player.hp-r),this.playerHitFlash=.14,this.floatingTexts.spawn(this.player.x,this.player.y-42,`-${r}`,"player_hit"),this.player.hp<=0&&(this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.player.x=320,this.player.y=550,this.moveTarget=null,t.relic.status==="carried"&&t.relic.carrierId==="blue_player"&&(t.relic.status="dropped",t.relic.carrierId=null,t.relic.carrierTeam=null),this.callbacks.onToast?.("重傷返回聖光藍方祭壇重整！","danger"))}else this.floatingTexts.spawn(a.victim.x,a.victim.y-28,`${a.damage}`,"normal")}s.matchEnded&&this.finishIllusionTempleNow()}spawnActorSkillVfx(e,t,n,s,a,o){const r=this.quality.getProfile().particleBudgetRatio;if(o.visual==="evil_spirits"){for(let l=0;l<3;l++){const d=a+(l-1)*.6;this.projectiles.spawn({fromPlayer:!0,style:"evil_spirit",x:e,y:t,vx:Math.cos(d)*230,vy:Math.sin(d)*230,angle:d,maxAge:.55,radius:14,color:"#6366f1",accentColor:"#c084fc",skillId:o.id,piercing:!0,wobblePhase:l,wobbleAmp:3.5,damageOverride:0})}return}if(o.visual==="triple_shot"||o.visual==="penetration"){for(const l of[-.2,0,.2]){const d=a+l;this.projectiles.spawn({fromPlayer:!0,style:"arrow",x:e,y:t,vx:Math.cos(d)*410,vy:Math.sin(d)*410,angle:d,maxAge:.52,radius:10,color:o.color,accentColor:"#fef08a",skillId:o.id,piercing:!1,wobblePhase:0,wobbleAmp:0,damageOverride:0})}return}if(o.visual==="power_slash"){this.projectiles.spawn({fromPlayer:!0,style:"crescent",x:e,y:t,vx:Math.cos(a)*330,vy:Math.sin(a)*330,angle:a,maxAge:.52,radius:20,color:"#a855f7",accentColor:"#f5d0fe",skillId:o.id,piercing:!0,wobblePhase:0,wobbleAmp:0,damageOverride:0});return}if(o.visual==="fire_burst"){this.projectiles.spawn({fromPlayer:!0,style:"fire_chain",x:e,y:t,vx:Math.cos(a)*340,vy:Math.sin(a)*340,angle:a,maxAge:.48,radius:16,color:"#fbbf24",accentColor:"#fef08a",skillId:o.id,piercing:!0,wobblePhase:0,wobbleAmp:1.8,damageOverride:0}),this.particles.spawn("ring",n,s,0,0,12,76,.45,"#f59e0b","#fef08a",0,0,r);return}this.particles.spawn("slash_arc",e,t,0,0,52,74,.36,o.color,"#ffffff",a,12,r),this.particles.spawn("ring",n,s,0,0,10,58,.38,o.color,"#ffffff",0,0,r)}setMoveTarget(e,t){this.moveTarget={x:Math.max(60,Math.min(this.map.width-60,e)),y:Math.max(60,Math.min(this.map.height-60,t))},this.pendingNpcId=null}handleWorldTap(e,t){for(const a of this.map.npcs){const o=e-a.x,r=t-a.y;if(o*o+r*r<=1444){const l=this.player.x-a.x,d=this.player.y-a.y;l*l+d*d<=13225?this.callbacks.onNpcInteract?.(a):(this.pendingNpcId=a.id,this.moveTarget={x:a.x,y:a.y+38});return}}let n=-1,s=1024;for(let a=0;a<this.drops.length;a++){const o=this.drops[a],r=e-o.x,l=t-o.y,d=r*r+l*l;d<=s&&(s=d,n=a)}if(n!==-1){const a=this.drops[n],o=this.player.x-a.x,r=this.player.y-a.y;o*o+r*r<=12100?(this.pendingManualDropId=null,this.pickupDrop(n,{fromAutoLoot:!1})):(this.pendingManualDropId=a.id,this.setMoveTarget(a.x,a.y));return}for(const a of this.monsters){if(!a.alive)continue;const o=e-a.x,r=t-a.y,l=a.template.radius+18;if(o*o+r*r<=l*l){this.targetMonsterId=a.id,this.pendingNpcId=null,this.moveTarget=null;return}}this.targetMonsterId=null,this.pendingManualDropId=null,this.setMoveTarget(e,t),this.particles.spawn("ring",e,t,0,0,6,26,.36,"#fde047","#ffffff")}drinkPotion(e){if(e==="hp"&&this.hpPotCooldown>0||e==="mp"&&this.mpPotCooldown>0)return!1;const t=e==="hp"?["pot_hp_large","pot_hp_small"]:["pot_mp_large","pot_mp_small"];for(const n of t){const s=this.player.inventory.findIndex(r=>r.templateId===n&&r.quantity>0);if(s===-1)continue;const a=this.player.inventory[s],o=Re(n);if(a.quantity-=1,a.quantity<=0&&this.player.inventory.splice(s,1),e==="hp"){const r=n==="pot_hp_large"?.45:.3,l=Math.max(o.restoreAmount??140,Math.round(this.derived.maxHp*r));this.player.hp=Math.min(this.derived.maxHp,this.player.hp+l),this.hpPotCooldown=.8,this.floatingTexts.spawn(this.player.x,this.player.y-40,`+${l} HP`,"heal"),this.particles.spawn("ring",this.player.x,this.player.y,0,0,10,44,.4,"#ef4444","#fca5a5")}else{const r=n==="pot_mp_large"?.5:.35,l=Math.max(o.restoreAmount??100,Math.round(this.derived.maxMp*r));this.player.mp=Math.min(this.derived.maxMp,this.player.mp+l),this.mpPotCooldown=.8,this.particles.spawn("ring",this.player.x,this.player.y,0,0,10,44,.4,"#3b82f6","#93c5fd")}return this.markDirty(),!0}return!1}castSkill(e){const t=_n(e);if(!Va(this.player,t.id))return this.callbacks.onToast?.(`尚未學習「${t.name}」，請先打怪掉落並使用對應技能書！`,"danger"),!1;const n=Ia(this.player,t);if(!n.met)return this.callbacks.onToast?.(`無法施放「${t.name}」：${n.missing.join("、")}`,"danger"),!1;if((this.skillCooldowns[t.id]??0)>0)return!1;if(this.player.mp<t.mpCost&&(this.player.autoSettings.autoPotion&&this.drinkPotion("mp"),this.player.mp<t.mpCost))return this.callbacks.onToast?.("魔力不足，請補充魔力藥水！","info"),!1;if(t.isHeal){this.player.mp-=t.mpCost,this.skillCooldowns[t.id]=t.cooldown;const u=R_(this.player,this.derived);return this.player.hp=Math.min(this.derived.maxHp,this.player.hp+u),this.floatingTexts.spawn(this.player.x,this.player.y-44,`+${u}`,"heal"),this.spawnSkillVfx(t,this.player.x,this.player.y,this.playerFacing),this.markDirty(),!0}if(t.isBuff){const u=C_(this.player,t);if(!u)return!1;this.player.mp-=t.mpCost,this.skillCooldowns[t.id]=t.cooldown;const c=this.activeBuffs.find(p=>p.type===u.type);return c?(c.value=u.value,c.remaining=u.duration,c.duration=u.duration):this.activeBuffs.push(u),this.recomputeStats(),this.floatingTexts.spawn(this.player.x,this.player.y-46,`${t.name}!`,"heal"),this.spawnSkillVfx(t,this.player.x,this.player.y,this.playerFacing),this.markDirty(),!0}const a=this.findTargetForSkill(t);a&&(this.playerFacing=Math.atan2(a.y-this.player.y,a.x-this.player.x),this.targetMonsterId=a.id),this.player.mp-=t.mpCost;const o=Math.max(.55,1/this.derived.attackSpeed);this.skillCooldowns[t.id]=Math.max(.28,t.cooldown*o),this.playerGlobalCd=Math.max(.2,.36*o),this.playerAttackAnim=.28;const r=a?a.x:this.player.x+Math.cos(this.playerFacing)*Math.min(150,t.range),l=a?a.y:this.player.y+Math.sin(this.playerFacing)*Math.min(150,t.range);if(this.spawnSkillVfx(t,r,l,this.playerFacing),t.aoeRadius>0){const u=t.visual==="twisting_slash"||t.visual==="evil_spirits"||t.visual==="hellfire"||t.visual==="earthshake"?this.player.x:r,c=t.visual==="twisting_slash"||t.visual==="evil_spirits"||t.visual==="hellfire"||t.visual==="earthshake"?this.player.y:l,p=t.aoeRadius*t.aoeRadius;let v=!1;for(const m of this.monsters){if(!m.alive)continue;const g=m.x-u,_=m.y-c;g*g+_*_<=p+m.template.radius*m.template.radius&&(this.applyPlayerHitToMonster(m,t),v=!0)}if(!v&&a&&a.alive){const m=a.x-this.player.x,g=a.y-this.player.y;m*m+g*g<=(t.range+40)*(t.range+40)&&this.applyPlayerHitToMonster(a,t)}}else if(a&&a.alive){const u=a.x-this.player.x,c=a.y-this.player.y;u*u+c*c<=(t.range+a.template.radius+20)**2&&this.applyPlayerHitToMonster(a,t)}const d=Math.max(t.range+45,t.aoeRadius+40),f=d*d,h=Math.max(18,Math.round(((t.useMagic?this.derived.magicAtkMax:this.derived.physAtkMax)*.92+this.player.level*2.5)*t.dmgMultiplier));if(this.chaosCastle&&!this.chaosCastle.settled)for(const u of this.chaosCastle.aiFighters){if(!u.alive)continue;const c=u.x-this.player.x,p=u.y-this.player.y;if(c*c+p*p<=f&&(u.hp=Math.max(0,u.hp-h),u.hitFlash=.16,this.floatingTexts.spawn(u.x,u.y-30,`${h}`,"crit"),u.hp<=0&&(u.alive=!1,this.chaosCastle.playerKills+=1,this.floatingTexts.spawn(u.x,u.y-46,"淘汰對手！","excellent")),t.aoeRadius<=0))break}if(this.illusionTemple&&!this.illusionTemple.settled)for(const u of this.illusionTemple.fighters){if(!u.alive||u.team!=="red")continue;const c=u.x-this.player.x,p=u.y-this.player.y;if(c*c+p*p<=f){const v=Fv(this.illusionTemple,u.id,h,"blue_player");if(v.hit&&(this.floatingTexts.spawn(u.x,u.y-30,`${h}`,"crit"),v.killed&&this.floatingTexts.spawn(u.x,u.y-46,v.droppedRelic?"奪回聖物！":"擊退紅方！","excellent")),t.aoeRadius<=0)break}}return this.markDirty(),!0}findTargetForSkill(e){if(this.targetMonsterId!==null){const t=this.monsters.find(n=>n.id===this.targetMonsterId&&n.alive);if(t){const n=t.x-this.player.x,s=t.y-this.player.y;if(n*n+s*s<=(e.range+160)**2)return t}}return this.findNearestAliveMonster(this.player.x,this.player.y,e.range+120)}findNearestAliveMonster(e,t,n,s=!1){let a=null,o=n*n,r=null,l=n*n;for(let d=0;d<this.monsters.length;d++){const f=this.monsters[d];if(!f.alive||f.invulnerable)continue;const h=f.x-e,u=f.y-t,c=h*h+u*u;if(!(c>=n*n)){if(s){const p=this.unreachableMonsterUntil.get(f.id);if(p!==void 0&&p>this.worldTime){c<l&&(l=c,r=f);continue}}c<o&&(o=c,a=f)}}return a??r}spawnSkillVfx(e,t,n,s){const a=this.quality.getProfile().particleBudgetRatio,o=this.player.x,r=this.player.y;switch(e.visual){case"twisting_slash":for(let l=0;l<3;l++)this.particles.spawn("slash_arc",o,r,0,0,64+l*18,88+l*18,.42,l===0?"#f97316":l===1?"#fde047":"#ef4444","#ffffff",s+l*Math.PI*2/3,13.5,a);for(let l=0;l<12;l++){const d=l/12*Math.PI*2;this.particles.spawn("spark",o+Math.cos(d)*38,r+Math.sin(d)*38,Math.cos(d+.9)*145,Math.sin(d+.9)*145,5,1,.38,"#fb923c","#fef08a",0,0,a)}break;case"evil_spirits":for(let l=0;l<6;l++){const d=s+l/6*Math.PI*2;this.projectiles.spawn({fromPlayer:!0,style:"evil_spirit",x:o+Math.cos(d)*16,y:r+Math.sin(d)*16,vx:Math.cos(d)*235,vy:Math.sin(d)*235,angle:d,maxAge:.72,radius:16,color:"#4338ca",accentColor:"#c084fc",skillId:e.id,piercing:!0,wobblePhase:l*1.1,wobbleAmp:4.5,damageOverride:0})}this.particles.spawn("ring",o,r,0,0,20,155,.55,"#6366f1","#c084fc",0,0,a);break;case"ice_storm":this.particles.spawn("ring",t,n,0,0,22,130,.72,"#38bdf8","#e0f2fe",0,0,a);for(let l=0;l<16;l++){const d=(Math.random()-.5)*140,f=(Math.random()-.5)*110;this.particles.spawn("shard",t+d,n+f-110,0,260+Math.random()*90,10,4,.46,"#7dd3fc","#ffffff",Math.PI*.5,0,a)}break;case"triple_shot":case"penetration":{const l=e.visual==="penetration"?[0]:[-.24,0,.24];for(const d of l){const f=s+d;this.projectiles.spawn({fromPlayer:!0,style:"arrow",x:o+Math.cos(f)*18,y:r+Math.sin(f)*18,vx:Math.cos(f)*440,vy:Math.sin(f)*440,angle:f,maxAge:.62,radius:12,color:e.color,accentColor:"#fef08a",skillId:e.id,piercing:e.visual==="penetration",wobblePhase:0,wobbleAmp:0,damageOverride:0})}break}case"power_slash":for(const l of[-.28,0,.28]){const d=s+l;this.projectiles.spawn({fromPlayer:!0,style:"crescent",x:o+Math.cos(d)*20,y:r+Math.sin(d)*20,vx:Math.cos(d)*340,vy:Math.sin(d)*340,angle:d,maxAge:.62,radius:22,color:"#a855f7",accentColor:"#f5d0fe",skillId:e.id,piercing:!0,wobblePhase:0,wobbleAmp:0,damageOverride:0})}break;case"fire_burst":case"flame_strike":this.projectiles.spawn({fromPlayer:!0,style:"fire_chain",x:o,y:r,vx:Math.cos(s)*360,vy:Math.sin(s)*360,angle:s,maxAge:.55,radius:18,color:e.color,accentColor:"#fef08a",skillId:e.id,piercing:!0,wobblePhase:0,wobbleAmp:2.2,damageOverride:0}),this.particles.spawn("ring",t,n,0,0,14,110,.52,e.color,"#fef08a",0,0,a);for(let l=0;l<12;l++){const d=l/12*Math.PI*2;this.particles.spawn("spark",t,n,Math.cos(d)*160,Math.sin(d)*160,6,1,.45,e.color,"#ffffff",0,0,a)}break;case"hellfire":case"earthshake":case"cyclone":case"rageful_blow":case"knight_combo":case"nova_blast":case"gigantic_storm":case"fire_scream":this.particles.spawn("pillar",o,r,0,0,34,64,.55,e.color,"#ffffff",0,0,a),this.particles.spawn("ring",o,r,0,0,18,e.aoeRadius||140,.62,e.color,"#fef08a",0,0,a);for(let l=0;l<16;l++){const d=l/16*Math.PI*2;this.particles.spawn("spark",o+Math.cos(d)*24,r+Math.sin(d)*24,Math.cos(d)*210,Math.sin(d)*210,7,1,.52,e.color,"#ffffff",0,0,a)}break;case"ice_arrow":this.projectiles.spawn({fromPlayer:!0,style:"arrow",x:o+Math.cos(s)*20,y:r+Math.sin(s)*20,vx:Math.cos(s)*480,vy:Math.sin(s)*480,angle:s,maxAge:.65,radius:16,color:"#22d3ee",accentColor:"#ffffff",skillId:e.id,piercing:!0,wobblePhase:0,wobbleAmp:0,damageOverride:0}),this.particles.spawn("ring",t,n,0,0,14,96,.52,"#38bdf8","#e0f2fe",0,0,a);break;case"buff_heal":case"buff_atk":case"buff_def":case"buff_life":case"buff_barrier":case"buff_crit":this.particles.spawn("pillar",o,r,0,0,34,52,.72,e.color,"#ffffff",0,0,a),this.particles.spawn("ring",o,r,0,0,12,68,.6,e.color,"#ffffff",0,0,a);for(let l=0;l<10;l++){const d=l/10*Math.PI*2;this.particles.spawn("glow",o+Math.cos(d)*26,r+Math.sin(d)*12,0,-95-Math.random()*40,5,1,.65,e.color,"#ffffff",0,0,a)}break;default:this.particles.spawn("slash_arc",o+Math.cos(s)*24,r+Math.sin(s)*24,0,0,36,46,.24,e.color,"#ffffff",s,8,a);break}}applyPlayerHitToMonster(e,t){if(e.invulnerable){this.floatingTexts.spawn(e.x,e.y-e.template.radius-12,"封印保護中","miss");return}const n=T_(this.derived,t,e.template);if(e.aggroed=!0,e.sleeping=!1,n.kind==="miss"){this.floatingTexts.spawn(e.x,e.y-e.template.radius-10,"MISS","miss");return}e.hp-=n.amount,e.hitFlash=.16;const s=n.kind==="excellent"?`卓越 ${n.amount}`:`${n.amount}`;this.floatingTexts.spawn(e.x,e.y-e.template.radius-12,s,n.kind);const a=this.quality.getProfile().particleBudgetRatio,o=n.kind==="excellent"?"#22c55e":n.kind==="crit"?"#facc15":t.color;for(let r=0;r<(n.kind==="excellent"?8:4);r++){const l=Math.random()*Math.PI*2,d=65+Math.random()*90;this.particles.spawn("spark",e.x,e.y-10,Math.cos(l)*d,Math.sin(l)*d,n.kind==="excellent"?5.5:4,1,.34,o,"#ffffff",0,0,a)}e.hp<=0&&this.handleMonsterDeath(e)}handleMonsterDeath(e){e.alive=!1,e.hp=0,e.aggroed=!1,e.deathAnim=.01,e.beamTimer=0,e.respawnTimer=e.noRespawn?999999:e.template.isBoss?18:6.5,this.targetMonsterId===e.id&&(this.targetMonsterId=null),this.player.killsTotal+=1,this.chaosCastle&&!this.chaosCastle.settled&&(this.chaosCastle.playerKills+=1);const t=Pa(this.phase4,"kill",1);for(const h of t)this.callbacks.onToast?.(`🏰 公會任務完成：【${h.title}】可前往公會領獎！`,"gold");const n=Gv(this.phase4);n.washed&&this.callbacks.onToast?.(`【本機模擬 PK】打怪洗紅成功 → ${n.stage.label}`,"green");const s=An(this.worldEvents.phase3,"kill",1,this.player.level);for(const h of s)this.callbacks.onToast?.(`✅ 每日任務完成：【${h.title}】可前往領獎！`,"green");if(e.eventTag?.kind==="golden"){this.worldEvents.markGoldenKilled(e.eventTag.hotspotId);const h=An(this.worldEvents.phase3,"event",1,this.player.level);for(const u of h)this.callbacks.onToast?.(`✅ 每日任務完成：【${u.title}】可前往領獎！`,"green");this.callbacks.onToast?.(`🐉 擊敗黃金怪【${e.template.name}】！掉落閃耀昆頓寶盒！`,"gold")}else if(e.eventTag?.kind==="world_boss"){this.worldEvents.markWorldBossDefeated(e.eventTag.bossId);const h=An(this.worldEvents.phase3,"event",1,this.player.level);for(const u of h)this.callbacks.onToast?.(`✅ 每日任務完成：【${u.title}】可前往領獎！`,"green");this.callbacks.onToast?.(`👑 討伐世界 BOSS【${e.template.name}】成功！已進入下次刷新倒數！`,"gold")}else if(e.eventTag?.kind==="bc_gate"&&this.bloodCastle)W_(this.bloodCastle)&&(this.particles.spawn("pillar",e.x,e.y,0,0,52,95,1.1,"#f97316","#fde047"),this.particles.spawn("ring",e.x,e.y,0,0,20,150,.85,"#ef4444","#ffffff"),this.spawnBloodCastleCourtyardWave(),this.callbacks.onToast?.(`⚔️ 血色城門已摧毀！階段 2/4：肅清城內 ${this.bloodCastle.courtyardTarget} 隻血色魔物！`,"gold"));else if(e.eventTag?.kind==="bc_courtyard"&&this.bloodCastle){const{stageAdvanced:h}=V_(this.bloodCastle);if(h){const u=this.monsters.find(c=>c.eventTag?.kind==="bc_statue"&&c.alive);u&&(u.invulnerable=!1,this.particles.spawn("pillar",u.x,u.y,0,0,44,86,1.2,"#38bdf8","#fef08a")),this.callbacks.onToast?.("💎 城內魔物已清剿！階段 3/4：前往北側擊碎「水晶雕像」！","gold")}}else if(e.eventTag?.kind==="bc_statue"&&this.bloodCastle){if(X_(this.bloodCastle)){this.particles.spawn("pillar",e.x,e.y,0,0,56,110,1.4,"#fef08a","#ffffff"),this.particles.spawn("ring",e.x,e.y,0,0,18,165,.95,"#38bdf8","#fde047");const h=Be("quest_archangel_weapon");this.drops.push({id:this.nextDropId++,x:e.x,y:e.y+34,item:h,beamColor:"#fef08a",beamStrength:2.8,label:"⚔️ 大天使聖潔武器",age:0,maxAge:180}),this.callbacks.onToast?.("✨ 水晶雕像已碎裂！階段 4/4：拾取「大天使聖潔武器」並交回南側大天使使者！","gold")}}else if(e.eventTag?.kind==="ds_wave"&&this.devilSquare){const h=j_(this.devilSquare,!!e.template.isBoss);h>0&&this.floatingTexts.spawn(e.x,e.y-44,`+${h} 分`,"crit")}if(this.derived.hpOnKillRatio>0){const h=Math.max(1,Math.round(this.derived.maxHp*this.derived.hpOnKillRatio));this.player.hp=Math.min(this.derived.maxHp,this.player.hp+h)}if(this.derived.mpOnKillRatio>0){const h=Math.max(1,Math.round(this.derived.maxMp*this.derived.mpOnKillRatio));this.player.mp=Math.min(this.derived.maxMp,this.player.mp+h)}const a=Gg(e.template.exp,this.player.level,e.template.level),o=this.getPartyExpBonus(),r=gu(this.phase4.guild),l=a>0?Math.max(1,Math.round(a*o.multiplier*(1+r.expBonusPct/100))):0;if(l>0){const h=ki(this.player,l);this.floatingTexts.spawn(e.x,e.y-26,`+${l} EXP`,"exp"),h.levelsGained>0&&(this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.particles.spawn("pillar",this.player.x,this.player.y,0,0,42,72,1,"#facc15","#ffffff"),this.particles.spawn("ring",this.player.x,this.player.y,0,0,16,110,.85,"#facc15","#fef08a"),this.callbacks.onToast?.(`升級！Lv.${h.newLevel}（獲得 +${h.pointsGained} 屬性點）`,"gold"),h.newLevel>=150&&this.player.jobTier===0?this.callbacks.onToast?.("✨ 已達 Lv.150！可前往冰風谷祭司賽維娜接取二轉任務！","gold"):h.newLevel>=400&&this.player.jobTier<2&&this.callbacks.onToast?.("👑 已達 Lv.400！可前往冰風谷祭司賽維娜晉升三轉大師！","gold"))}const d=lv(e.template,this.player,this.derived.zenBonusRatio);for(let h=0;h<d.length;h++){const u=d[h];this.drops.length>=rx&&this.drops.shift();const c=h/Math.max(1,d.length)*Math.PI*2+Math.random()*.5,p=16+h*14;this.drops.push({id:this.nextDropId++,x:Math.max(60,Math.min(this.map.width-60,e.x+Math.cos(c)*p)),y:Math.max(60,Math.min(this.map.height-60,e.y+Math.sin(c)*p)),zen:u.zen,item:u.item,beamColor:u.beamColor,beamStrength:u.beamStrength,label:u.label,age:0,maxAge:65}),u.beamStrength>=2&&this.callbacks.onToast?.(`✨ 掉落稀有戰利品：【${u.label}】`,u.item?.excellentAffixes.length?"green":"gold")}const f=this.quality.getProfile().particleBudgetRatio;this.particles.spawn("ring",e.x,e.y,0,0,10,e.template.radius*2.2,.45,e.template.colorSecondary,"#ffffff",0,0,f),this.extensions.emitMonsterKilled(e.templateId,e.template.level,{player:this.player,mapId:this.map.id,timestamp:Date.now()}),this.markDirty()}sweepInventoryAutoSell(e=!1){const t=e?{...this.player.autoSettings.autoSell,enabled:!0}:this.player.autoSettings.autoSell,n=xv(this.player,t);return n.soldCount>0&&(this.autoSoldCount+=n.soldCount,this.autoSoldZen+=n.earnedZen,this.floatingTexts.spawn(this.player.x,this.player.y-22,`💰 自動賣出 ${n.soldCount} 件 +${n.earnedZen.toLocaleString()} Zen`,"loot"),this.callbacks.onToast?.(`💰 已自動賣出 ${n.soldCount} 件符合規則裝備，獲得 ${n.earnedZen.toLocaleString()} Zen`,"gold"),this.markDirty()),n}pickupDrop(e,t={}){const n=this.drops[e];if(!n)return!1;const s=!!t.fromAutoLoot;if(s&&n.item?.templateId!=="quest_archangel_weapon"&&!ko(n,this.player.autoSettings))return!1;if(n.zen){this.player.zen+=n.zen,s&&(this.autoPickedCount+=1),this.floatingTexts.spawn(n.x,n.y-16,`+${n.zen} Zen`,"loot"),this.drops.splice(e,1);const a=An(this.worldEvents.phase3,"collect",1,this.player.level);for(const o of a)this.callbacks.onToast?.(`✅ 每日任務完成：【${o.title}】可前往領獎！`,"green");return this.markDirty(),!0}if(n.item){if(n.item.templateId==="quest_archangel_weapon"&&this.bloodCastle)return Y_(this.bloodCastle),vt(this.player,n.item),s&&(this.autoPickedCount+=1),this.floatingTexts.spawn(n.x,n.y-24,"⚔️ 獲得大天使武器！","loot"),this.drops.splice(e,1),this.callbacks.onToast?.("✨ 已取得【大天使聖潔武器】！請返回南側交回「大天使使者」完成通關！","gold"),this.player.autoSettings.autoHunt&&(this.moveTarget={x:600,y:1520}),this.markDirty(),!0;const a=this.player.autoSettings.autoSell;if(s&&a.enabled&&a.mode==="on_pickup"&&Fs(n.item,a)){const d=ol(n.item);this.player.zen+=d,this.autoPickedCount+=1,this.autoSoldCount+=1,this.autoSoldZen+=d,this.floatingTexts.spawn(n.x,n.y-18,`💰 自動賣出 +${d.toLocaleString()} Zen`,"loot"),this.drops.splice(e,1);const f=An(this.worldEvents.phase3,"collect",1,this.player.level);for(const h of f)this.callbacks.onToast?.(`✅ 每日任務完成：【${h.title}】可前往領獎！`,"green");return this.markDirty(),!0}Re(n.item.templateId).category==="quest"&&S_(this.player,n.item.templateId);let r=vt(this.player,n.item);if(!r&&s&&a.enabled&&a.mode==="bag_threshold"&&this.sweepInventoryAutoSell(!1).soldCount>0&&(r=vt(this.player,n.item)),!r)return s||this.callbacks.onToast?.("背包已滿！請先清理或擴充倉庫頁。","danger"),!1;s&&(this.autoPickedCount+=1),this.floatingTexts.spawn(n.x,n.y-16,`獲得 ${n.label}`,"loot"),this.drops.splice(e,1);const l=An(this.worldEvents.phase3,"collect",1,this.player.level);for(const d of l)this.callbacks.onToast?.(`✅ 每日任務完成：【${d.title}】可前往領獎！`,"green");return s&&a.enabled&&a.mode==="bag_threshold"&&_v(this.player,a)&&this.sweepInventoryAutoSell(!1),this.markDirty(),!0}return!1}update(e){const t=Math.min(.05,Math.max(1e-4,e));this.worldTime+=t,this.player.playTimeSeconds+=t,this.portalCooldown>0&&(this.portalCooldown=Math.max(0,this.portalCooldown-t)),this.hpPotCooldown>0&&(this.hpPotCooldown=Math.max(0,this.hpPotCooldown-t)),this.mpPotCooldown>0&&(this.mpPotCooldown=Math.max(0,this.mpPotCooldown-t)),this.playerGlobalCd>0&&(this.playerGlobalCd=Math.max(0,this.playerGlobalCd-t)),this.playerAttackAnim>0&&(this.playerAttackAnim=Math.max(0,this.playerAttackAnim-t)),this.playerHitFlash>0&&(this.playerHitFlash=Math.max(0,this.playerHitFlash-t));for(const a of Object.keys(this.skillCooldowns))this.skillCooldowns[a]>0&&(this.skillCooldowns[a]=Math.max(0,this.skillCooldowns[a]-t));let n=!1;for(let a=this.activeBuffs.length-1;a>=0;a--)this.activeBuffs[a].remaining-=t,this.activeBuffs[a].remaining<=0&&(this.activeBuffs.splice(a,1),n=!0);if(n&&this.recomputeStats(),this.regenAccum+=t,this.regenAccum>=.5){this.regenAccum-=.5;const a=this.isPointInSafeZone(this.player.x,this.player.y),o=Math.max(1,Math.round(this.derived.maxHp*(a?.05:.008))),r=Math.max(1,Math.round(this.derived.maxMp*(a?.07:.022)));this.player.hp<this.derived.maxHp&&(this.player.hp=Math.min(this.derived.maxHp,this.player.hp+o)),this.player.mp<this.derived.maxMp&&(this.player.mp=Math.min(this.derived.maxMp,this.player.mp+r))}if(this.player.autoSettings.autoPotion&&(this.player.hp/this.derived.maxHp<this.player.autoSettings.hpThreshold&&this.drinkPotion("hp"),this.player.mp/this.derived.maxMp<this.player.autoSettings.mpThreshold&&this.drinkPotion("mp")),this.updatePlayerMovementAndAutoHunt(t),this.portalCooldown<=0)for(const a of this.map.portals){const o=this.player.x-a.x,r=this.player.y-a.y;if(o*o+r*r<=a.radius*a.radius){this.portalCooldown=2,this.changeMap(a.targetMap,{viaWarp:!1,x:a.targetX,y:a.targetY});return}}if(this.pendingNpcId){const a=this.map.npcs.find(o=>o.id===this.pendingNpcId);if(a){const o=this.player.x-a.x,r=this.player.y-a.y;o*o+r*r<=11025&&(this.pendingNpcId=null,this.moveTarget=null,this.callbacks.onNpcInteract?.(a))}}this.updateMonsters(t),this.resolveEntitySeparations(),!this.chaosCastle&&!this.illusionTemple&&this.updateAiParty(t),this.updateProjectiles(t),this.particles.update(t),this.floatingTexts.update(t);for(let a=this.drops.length-1;a>=0;a--){const o=this.drops[a];if(o.age+=t,o.age>=o.maxAge){this.drops.splice(a,1);continue}const r=this.player.x-o.x,l=this.player.y-o.y,d=r*r+l*l;if(this.pendingManualDropId!==null&&o.id===this.pendingManualDropId&&d<=12100){this.pendingManualDropId=null,this.moveTarget=null,this.pickupDrop(a,{fromAutoLoot:!1});continue}if(o.item?.templateId==="quest_archangel_weapon"){d<=4096&&this.pickupDrop(a,{fromAutoLoot:!0});continue}this.player.autoSettings.autoLoot&&ko(o,this.player.autoSettings)&&Lc(this.player,o)&&d<=7744&&this.pickupDrop(a,{fromAutoLoot:!0})}this.quality.getProfile().enableAmbientParticles&&this.updateAmbientBiomeParticles(t);const s=1-Math.exp(-8.5*t);if(this.cameraX+=(this.player.x-this.cameraX)*s,this.cameraY+=(this.player.y-this.cameraY)*s,this.eventCheckAccum+=t,this.eventCheckAccum>=1){this.eventCheckAccum=0;const a=this.worldEvents.tick(Date.now());if(a.length>0){this.syncEventMonstersForCurrentMap();for(const o of a)this.callbacks.onAnnouncement?.(o),this.callbacks.onToast?.(o.title,o.kind==="world_boss"?"danger":"gold");this.markDirty()}else this.isInInstance()||this.syncEventMonstersForCurrentMap()}if(this.dailyResetCheckAccum+=t,this.dailyResetCheckAccum>=10&&(this.dailyResetCheckAccum=0,Hs(this.worldEvents.phase3,this.player.level,Date.now()).didReset&&(this.callbacks.onToast?.("🌙 午夜已過，每日任務已自動重置！","gold"),this.markDirty())),this.bloodCastle&&!this.bloodCastle.settled){if(this.bloodCastle.elapsedSec+=t,this.bloodCastle.timeRemainingSec=Math.max(0,this.bloodCastle.timeRemainingSec-t),this.bloodCastle.stage==="deliver_weapon"&&this.bloodCastle.hasArchangelWeapon){const a=this.map.npcs.find(o=>o.role==="archangel");if(a){const o=this.player.x-a.x,r=this.player.y-a.y;if(o*o+r*r<=13225){this.deliverBloodCastleWeapon();return}}}if(this.bloodCastle.timeRemainingSec<=0){const a=this.bloodCastle,o=qo(a,this.player,this.worldEvents.phase3,!1);this.lastInstanceSummary=o,this.bloodCastle=null,this.changeMap(a.returnMapId,{bypassChecks:!0,x:a.returnX,y:a.returnY}),this.callbacks.onInstanceSettled?.(o);return}}if(this.devilSquare&&!this.devilSquare.settled){const a=this.monsters.filter(l=>l.alive).length,{shouldSpawnNextWave:o,timeExpired:r}=J_(this.devilSquare,t,a);if(o&&this.spawnDevilSquareWave(this.devilSquare.wave),r||this.devilSquare.wave>=this.devilSquare.maxWaves&&a===0&&this.devilSquare.waveTimerSec>=2.5){this.finishDevilSquareNow();return}}this.chaosCastle&&!this.chaosCastle.settled&&(this.updateChaosCastle(t),!this.chaosCastle)||this.illusionTemple&&!this.illusionTemple.settled&&(this.updateIllusionTemple(t),!this.illusionTemple)||(this.extensions.emitTick(t,{player:this.player,mapId:this.map.id,timestamp:Date.now()}),this.saveManager?.tick(this.player))}updatePlayerMovementAndAutoHunt(e){let t=0,n=0,s=!1;const a=Math.hypot(this.joystickVec.x,this.joystickVec.y);if(a>.08){this.moveTarget=null,this.pendingNpcId=null,this.pendingManualDropId=null,this.playerUnstuckTimer=0,this.playerUnstuckConsecutive=0;const r=this.joystickVec.x/Math.max(1,a),l=this.joystickVec.y/Math.max(1,a);t=r*this.derived.moveSpeed,n=l*this.derived.moveSpeed}else if(this.moveTarget){const r=this.moveTarget.x-this.player.x,l=this.moveTarget.y-this.player.y,d=Math.hypot(r,l);d<=12?this.moveTarget=null:(t=r/d*this.derived.moveSpeed,n=l/d*this.derived.moveSpeed,s=!0)}else{this.player.autoSettings.autoHunt&&this.runAutoHuntBrain();const r=this.moveTarget;if(r){const l=r.x-this.player.x,d=r.y-this.player.y,f=Math.hypot(l,d);f<=12?this.moveTarget=null:(t=l/f*this.derived.moveSpeed,n=d/f*this.derived.moveSpeed,s=!0)}else if(this.targetMonsterId!==null){const l=this.monsters.find(d=>d.id===this.targetMonsterId&&d.alive);if(!l)this.targetMonsterId=null;else{const d=this.pickBestReadyAttackSkill(),f=Math.max(54,d.range-14),h=l.x-this.player.x,u=l.y-this.player.y,c=Math.hypot(h,u);c>f+l.template.radius?(t=h/c*this.derived.moveSpeed,n=u/c*this.derived.moveSpeed,s=!0):(this.playerUnstuckTimer=0,this.playerUnstuckConsecutive=0,this.playerGlobalCd<=0&&this.castSkill(d.id))}}}if(Math.hypot(t,n)>2){const r=Math.atan2(n,t);s?(this.playerStuckTimer+=e,this.playerStuckTimer>=.6&&(Math.hypot(this.player.x-this.playerLastCheckX,this.player.y-this.playerLastCheckY)<18?(this.playerUnstuckConsecutive+=1,this.playerUnstuckAngle=this.pickBestDetourAngle(this.player.x,this.player.y,r,16),this.playerUnstuckTimer=.78,this.playerUnstuckSide=this.playerUnstuckSide===1?-1:1,this.player.autoSettings.autoHunt&&this.playerUnstuckConsecutive>=2&&(this.targetMonsterId!==null&&(this.unreachableMonsterUntil.set(this.targetMonsterId,this.worldTime+6),this.targetMonsterId=null),this.moveTarget!==null&&(this.moveTarget=null))):this.playerUnstuckConsecutive=0,this.playerStuckTimer=0,this.playerLastCheckX=this.player.x,this.playerLastCheckY=this.player.y),this.playerUnstuckTimer>0&&(this.playerUnstuckTimer=Math.max(0,this.playerUnstuckTimer-e),t=Math.cos(this.playerUnstuckAngle)*this.derived.moveSpeed,n=Math.sin(this.playerUnstuckAngle)*this.derived.moveSpeed)):(this.playerStuckTimer=0,this.playerLastCheckX=this.player.x,this.playerLastCheckY=this.player.y),this.playerMoving=!0,this.playerFacing=Math.atan2(n,t),this.playerAnimPhase+=e*11;const l=this.moveWithSlide(this.player.x,this.player.y,t*e,n*e,16,this.playerUnstuckSide);this.player.x=l.x,this.player.y=l.y}else this.playerMoving=!1,this.playerAnimPhase+=e*2.8,this.playerStuckTimer=0,this.playerUnstuckTimer=0,this.playerLastCheckX=this.player.x,this.playerLastCheckY=this.player.y}runAutoHuntBrain(){if(this.player.autoSettings.autoBuff&&this.playerGlobalCd<=0)for(const t of this.getActiveSkillSlots()){const n=_n(t);if(n.isHeal&&this.player.hp/this.derived.maxHp<.72&&(this.skillCooldowns[t]??0)<=0&&this.castSkill(t)||n.isBuff&&n.buffType&&(this.skillCooldowns[t]??0)<=0&&!this.activeBuffs.some(a=>a.type===n.buffType&&a.remaining>6)&&Ia(this.player,n).met&&this.player.mp>=n.mpCost&&this.castSkill(t))return}if(this.player.autoSettings.autoLoot){let t=null,n=-1,s=360*360;for(const a of this.drops){if(!ko(a,this.player.autoSettings)||!Lc(this.player,a))continue;const o=(a.x-this.player.x)**2+(a.y-this.player.y)**2;if(o>=360*360||o<=2916)continue;const r=a.beamStrength>=1.2?2:1;(r>n||r===n&&o<s)&&(n=r,s=o,t=a)}if(t){this.moveTarget={x:t.x,y:t.y};return}}if(this.bloodCastle&&!this.bloodCastle.settled){if(this.bloodCastle.stage==="deliver_weapon"){if(this.bloodCastle.hasArchangelWeapon){this.moveTarget={x:600,y:1525};return}const t=this.drops.find(n=>n.item?.templateId==="quest_archangel_weapon");if(t){this.moveTarget={x:t.x,y:t.y};return}}else if(this.bloodCastle.stage==="shatter_statue"){const t=this.monsters.find(n=>n.eventTag?.kind==="bc_statue"&&n.alive&&!n.invulnerable);if(t){this.targetMonsterId=t.id;return}}else if(this.bloodCastle.stage==="break_gate"){const t=this.findNearestAliveMonster(this.player.x,this.player.y,450);if(t){this.targetMonsterId=t.id;return}this.moveTarget={x:600,y:1090};return}}if(this.chaosCastle&&!this.chaosCastle.settled){const t=this.chaosCastle.warningRingIndex!==null?Math.max(120,this.chaosCastle.safeRadius-125):this.chaosCastle.safeRadius-50;if(Math.hypot(this.player.x-Fn,this.player.y-Bn)>t){this.moveTarget={x:Fn,y:Bn};return}const s=this.chaosCastle.aiFighters.find(a=>a.alive);if(s){Math.hypot(s.x-this.player.x,s.y-this.player.y)>95?this.moveTarget={x:s.x,y:s.y}:this.playerGlobalCd<=0&&(this.playerFacing=Math.atan2(s.y-this.player.y,s.x-this.player.x),this.castSkill(this.pickBestReadyAttackSkill().id));return}}if(this.illusionTemple&&!this.illusionTemple.settled){const t=this.illusionTemple;if(t.relic.status==="carried"&&t.relic.carrierId==="blue_player"){this.moveTarget={x:bn.x,y:bn.y};return}if(t.relic.status==="pedestal"||t.relic.status==="dropped"){this.moveTarget={x:t.relic.x,y:t.relic.y};return}const n=t.fighters.find(s=>s.alive&&s.team==="red");if(n){Math.hypot(n.x-this.player.x,n.y-this.player.y)>95?this.moveTarget={x:n.x,y:n.y}:this.playerGlobalCd<=0&&(this.playerFacing=Math.atan2(n.y-this.player.y,n.x-this.player.x),this.castSkill(this.pickBestReadyAttackSkill().id));return}}if(!(this.targetMonsterId?this.monsters.find(t=>t.id===this.targetMonsterId&&t.alive):null)){const t=this.findNearestAliveMonster(this.player.x,this.player.y,850,!0);if(t)this.targetMonsterId=t.id;else if(this.map.spots.length>0){let n=this.map.spots[0],s=1/0;for(const a of this.map.spots){const o=(a.x-this.player.x)**2+(a.y-this.player.y)**2;o<s&&(s=o,n=a)}this.moveTarget={x:n.x,y:n.y}}}}pickBestReadyAttackSkill(){const e=this.getActiveSkillSlots();for(const t of e){const n=_n(t);if(!(n.isBuff||n.isHeal)&&Va(this.player,t)&&!((this.skillCooldowns[t]??0)>0)&&!(this.player.mp<n.mpCost)&&Ia(this.player,n).met)return n}return _n("basic_attack")}triggerChaosForgeVfx(e){const t=this.quality.getProfile().particleBudgetRatio,n=this.player.x,s=this.player.y,a=e?"#facc15":"#ef4444",o=e?"#c084fc":"#f97316";this.particles.spawn("pillar",n,s,0,0,38,72,.95,a,"#ffffff",0,0,t),this.particles.spawn("ring",n,s,0,0,14,125,.8,a,o,0,0,t),this.particles.spawn("ring",n,s,0,0,26,95,.65,o,"#ffffff",0,0,t);for(let r=0;r<18;r++){const l=r/18*Math.PI*2;this.particles.spawn("spark",n+Math.cos(l)*20,s+Math.sin(l)*20,Math.cos(l)*(120+r%3*45),Math.sin(l)*(120+r%3*45),6,1,.7,r%2===0?a:o,"#ffffff",0,0,t)}}updateMonsters(e){const t=this.isPointInSafeZone(this.player.x,this.player.y);for(let n=0;n<this.monsters.length;n++){const s=this.monsters[n];if(!s.alive){if(s.deathAnim>0&&s.deathAnim<1&&(s.deathAnim=Math.min(1,s.deathAnim+e*1.45)),s.noRespawn)continue;s.respawnTimer-=e,s.respawnTimer<=0&&(s.alive=!0,s.hp=s.maxHp,s.x=s.homeX,s.y=s.homeY,s.aggroed=!1,s.vx=0,s.vy=0,s.hitFlash=0,s.deathAnim=0,s.beamTimer=0);continue}if(s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-e)),s.beamTimer>0&&(s.beamTimer=Math.max(0,s.beamTimer-e)),s.attackCooldown>0&&(s.attackCooldown=Math.max(0,s.attackCooldown-e)),s.template.isObjective){s.vx=0,s.vy=0,s.sleeping=!1;continue}const a=this.player.x-s.x,o=this.player.y-s.y,r=a*a+o*o;if(r>cx){s.sleeping=!0,s.aggroed=!1;continue}s.sleeping=!1;const l=r<=lx?.04:.16;if(s.aiTimer-=e,s.aiTimer<=0&&(s.aiTimer=l,this.thinkMonster(s,a,o,r,t,l)),Math.hypot(s.vx,s.vy)>1){s.animPhase+=e*8.5;const f=this.moveWithSlide(s.x,s.y,s.vx*e,s.vy*e,s.template.radius);s.x=f.x,s.y=f.y}else s.animPhase+=e*2.2}}thinkMonster(e,t,n,s,a,o){const r=(e.x-e.homeX)**2+(e.y-e.homeY)**2;if((a||r>(e.spot.radius+320)**2)&&(e.aggroed=!1),!e.aggroed&&e.template.aggressive&&!a&&s<=e.template.aggroRange*e.template.aggroRange&&(e.aggroed=!0),e.aggroed){const h=Math.sqrt(s),u=e.template.attackRange+16;if(h<=u){e.vx=0,e.vy=0,e.facing=Math.atan2(n,t),e.attackCooldown<=0&&(e.attackCooldown=e.template.attackCooldown,this.executeMonsterAttack(e));return}if(e.stuckTimer+=o,e.stuckTimer>=.45&&((e.x-e.lastCheckX)**2+(e.y-e.lastCheckY)**2<25&&(e.unstuckAngle=Math.atan2(n,t)+(Math.random()<.5?1.15:-1.15),e.unstuckTimer=.65),e.lastCheckX=e.x,e.lastCheckY=e.y,e.stuckTimer=0),e.unstuckTimer>0)e.unstuckTimer-=o,e.facing=e.unstuckAngle,e.vx=Math.cos(e.unstuckAngle)*e.template.moveSpeed,e.vy=Math.sin(e.unstuckAngle)*e.template.moveSpeed;else{const c=t/Math.max(1,h),p=n/Math.max(1,h);e.facing=Math.atan2(p,c),e.vx=c*e.template.moveSpeed,e.vy=p*e.template.moveSpeed}return}const l=e.patrolX-e.x,d=e.patrolY-e.y,f=Math.hypot(l,d);if(f<=12){if(e.vx=0,e.vy=0,e.patrolWait-=o,e.patrolWait<=0){const h=Math.random()*Math.PI*2,u=Math.random()*(e.spot.radius*.72);e.patrolX=Math.max(80,Math.min(this.map.width-80,e.spot.x+Math.cos(h)*u)),e.patrolY=Math.max(80,Math.min(this.map.height-80,e.spot.y+Math.sin(h)*u)),e.patrolWait=1.6+Math.random()*2.5}}else{const h=e.template.moveSpeed*.45;e.facing=Math.atan2(d,l),e.vx=l/f*h,e.vy=d/f*h}}executeMonsterAttack(e){const t=A_(e.template,this.derived),n=this.quality.getProfile().particleBudgetRatio;if((e.template.bodyStyle==="hydra"||e.template.bodyStyle==="ice_queen"||e.template.bodyStyle==="phoenix"||e.template.bodyStyle==="ice_golem"||e.template.bodyStyle==="kundun")&&(e.beamTimer=.56,e.beamTargetX=this.player.x,e.beamTargetY=this.player.y,e.template.isWorldBoss)){const s=e.template.bodyStyle==="ice_golem"?"#38bdf8":e.template.bodyStyle==="kundun"?"#ef4444":"#22d3ee";this.particles.spawn("ring",e.x,e.y,0,0,20,155,.65,s,"#ffffff",0,0,n),e.template.bodyStyle==="kundun"&&this.particles.spawn("pillar",this.player.x,this.player.y,0,0,30,56,.55,"#ef4444","#f59e0b",0,0,n)}if(e.template.attackRange>80){const s=Math.atan2(this.player.y-e.y,this.player.x-e.x);this.projectiles.spawn({fromPlayer:!1,style:"monster_orb",x:e.x,y:e.y,vx:Math.cos(s)*280,vy:Math.sin(s)*280,angle:s,maxAge:.55,radius:10,color:e.template.glowColor??e.template.colorSecondary,accentColor:"#ffffff",skillId:"basic_attack",piercing:!1,wobblePhase:0,wobbleAmp:0,damageOverride:0})}if(t.dodged){this.floatingTexts.spawn(this.player.x,this.player.y-42,"MISS","miss");return}this.player.hp=Math.max(0,this.player.hp-t.damage),this.playerHitFlash=.16,this.floatingTexts.spawn(this.player.x,this.player.y-42,`-${t.damage}`,"player_hit"),t.reflected>0&&e.alive&&(e.hp-=t.reflected,this.floatingTexts.spawn(e.x,e.y-e.template.radius-8,`反 ${t.reflected}`,"crit"),e.hp<=0&&this.handleMonsterDeath(e)),this.player.hp<=0&&(this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.player.x=this.map.spawnX,this.player.y=this.map.spawnY,this.moveTarget=null,this.targetMonsterId=null,this.player.autoSettings.autoHunt=!1,this.callbacks.onToast?.(`重傷倒地！已送回「${this.map.name}」安全區回復狀態。`,"danger"),this.markDirty())}updateProjectiles(e){let t=0;for(let n=0;n<this.projectiles.capacity;n++){const s=this.projectiles.items[n];if(s.active){if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}if(s.wobbleAmp>0){const a=-Math.sin(s.angle),o=Math.cos(s.angle),r=Math.sin(s.age*16+s.wobblePhase)*s.wobbleAmp*26;s.x+=(s.vx+a*r)*e,s.y+=(s.vy+o*r)*e}else s.x+=s.vx*e,s.y+=s.vy*e;t+=1}}this.projectiles.activeCount=t}updateAmbientBiomeParticles(e){this.ambientTimer+=e;const t=this.map.biome==="atlans_sea"?.14:.24;if(this.ambientTimer<t)return;this.ambientTimer=0;const n=this.quality.getProfile().particleBudgetRatio,s=this.cameraX+(Math.random()-.5)*680,a=this.cameraY+(Math.random()-.5)*560;this.map.biome==="atlans_sea"?this.particles.spawn("bubble",s,a+120,(Math.random()-.5)*14,-35-Math.random()*28,3+Math.random()*4,5,2.2,"rgba(165, 243, 252, 0.72)","#ffffff",0,0,n):this.map.biome==="snow_village"?this.particles.spawn("glow",s,a-160,-18+Math.random()*12,48+Math.random()*24,3.2,2.2,2.4,"#f0f9ff","#bae6fd",0,0,n):this.map.biome==="icarus_sky"?this.particles.spawn("glow",s,a,14,-12,3.5,.5,1.9,"#fde047","#e0f2fe",0,0,n):this.map.biome==="lost_tower"||this.map.biome==="dungeon_crypt"||this.map.biome==="blood_castle"||this.map.biome==="devil_square"?this.particles.spawn("spark",s,a+80,(Math.random()-.5)*18,-34-Math.random()*20,3,.5,1.8,this.map.biome==="blood_castle"?"#f43f5e":this.map.biome==="devil_square"?"#c084fc":this.map.biome==="lost_tower"?"#f97316":"#a855f7","#fef08a",0,0,n):this.particles.spawn("glow",s,a,(Math.random()-.5)*16,-10-Math.random()*10,2.8,.6,2,"#fef08a","#bbf7d0",0,0,n)}getObstacleCollisionRadius(e){return e.kind==="house"?e.radius*Math.max(.82,Math.min(1.08,e.scale*.82)):e.radius*.72}clampToMapBounds(e,t,n=t){let s=Math.max(54,Math.min(this.map.width-54,e)),a=Math.max(54,Math.min(this.map.height-54,t));if(this.map.id==="blood_castle")s=Math.max(465,Math.min(735,s)),a=Math.max(330,Math.min(1630,a)),this.bloodCastle&&!this.bloodCastle.gateBroken&&n>=1040&&a<1072&&(a=1072);else if(this.map.id==="devil_square"){const o=s-700,r=a-700,l=Math.hypot(o,r);l>465&&(s=700+o/l*465,a=700+r/l*465)}return{x:s,y:a}}isPositionWalkable(e,t,n=16){const s=this.clampToMapBounds(e,t,t);if(Math.abs(s.x-e)>.5||Math.abs(s.y-t)>.5)return!1;const a=this.map.obstacles;for(let o=0;o<a.length;o++){const r=a[o],l=n+this.getObstacleCollisionRadius(r)-.5,d=e-r.x,f=t-r.y;if(d*d+f*f<l*l)return!1}return!0}resolveObstacleCollisions(e,t,n,s=t){let a=this.clampToMapBounds(e,t,s);const o=this.map.obstacles;for(let r=0;r<3;r++){let l=!1;for(let d=0;d<o.length;d++){const f=o[d],h=n+this.getObstacleCollisionRadius(f),u=a.x-f.x,c=a.y-f.y,p=u*u+c*c;if(p<h*h){if(p>1e-4){const v=Math.sqrt(p),m=h-v+.25;a.x+=u/v*m,a.y+=c/v*m}else a.x+=h+.5;l=!0}}if(a=this.clampToMapBounds(a.x,a.y,s),!l)break}return a}pickBestDetourAngle(e,t,n,s){const a=this.playerUnstuckSide,o=[a*.96,-a*.96,a*1.48,-a*1.48,a*2.15,-a*2.15,a*2.75,-a*2.75];let r=n+a*1.15,l=-1/0;for(const d of o){const f=n+d,h=Math.cos(f),u=Math.sin(f);let c=0;for(const v of[26,54,88])if(this.isPositionWalkable(e+h*v,t+u*v,s))c+=1;else break;const p=c*10-Math.abs(d)*.8;p>l&&(l=p,r=f)}return r}resolveEntitySeparations(){for(let t=0;t<this.monsters.length;t++){const n=this.monsters[t];if(!n.alive||n.sleeping||n.template.isObjective)continue;const s=16+n.template.radius*.78,a=this.player.x-n.x,o=this.player.y-n.y,r=a*a+o*o;if(r<s*s){const l=Math.sqrt(Math.max(1e-4,r)),d=r>1e-4?a/l:1,f=r>1e-4?o/l:0,h=s-l,u=this.resolveObstacleCollisions(this.player.x+d*h*.25,this.player.y+f*h*.25,16,this.player.y),c=this.resolveObstacleCollisions(n.x-d*h*.75,n.y-f*h*.75,n.template.radius,n.y);this.player.x=u.x,this.player.y=u.y,n.x=c.x,n.y=c.y}}}moveWithSlide(e,t,n,s,a,o=1){const r=Math.hypot(n,s);let l=this.clampToMapBounds(e+n,t+s,t);const d=this.map.obstacles;let f=null,h=0;for(let u=0;u<d.length;u++){const c=d[u],p=a+this.getObstacleCollisionRadius(c),v=l.x-c.x,m=l.y-c.y,g=v*v+m*m;if(g<p*p){const _=p-Math.sqrt(Math.max(1e-4,g));_>h&&(h=_,f=c)}}if(f&&r>.001){let u=e-f.x,c=t-f.y,p=Math.hypot(u,c);p<.001&&(u=l.x-f.x,c=l.y-f.y,p=Math.hypot(u,c)||1);const v=u/p,m=c/p,g=n*v+s*m;if(g<0){let _=n-g*v,y=s-g*m;const x=Math.hypot(_,y);if(x<r*.45){const M=-m*o,w=v*o,b=-M,S=-w,L=Math.max(24,a+10),k=this.isPositionWalkable(e+M*L,t+w*L,a),P=this.isPositionWalkable(e+b*L,t+S*L,a),R=k||!P;_=(R?M:b)*r*.92,y=(R?w:S)*r*.92}else{const M=Math.min(1,r*.94/x);_*=M,y*=M}l=this.clampToMapBounds(e+_,t+y,t)}}return this.resolveObstacleCollisions(l.x,l.y,a,t)}isPointInSafeZone(e,t){const n=this.map.safeZone,s=e-n.x,a=t-n.y;return s*s+a*a<=n.radius*n.radius}}function qr(i,e,t){const n=i.getContext("2d");if(!n)return;const s=i.width,a=i.height,o=e.map,r=s/o.width,l=a/o.height;n.fillStyle=o.palette.groundAlt,n.fillRect(0,0,s,a),n.fillStyle="rgba(250, 204, 21, 0.16)",n.strokeStyle="rgba(250, 204, 21, 0.55)",n.lineWidth=t?1.5:1,n.beginPath(),n.arc(o.safeZone.x*r,o.safeZone.y*l,o.safeZone.radius*r,0,Math.PI*2),n.fill(),n.stroke();for(const u of o.spots)n.fillStyle=u.isBossSpot?"rgba(239, 68, 68, 0.24)":"rgba(251, 146, 60, 0.14)",n.strokeStyle=u.isBossSpot?"rgba(248, 113, 113, 0.7)":"rgba(251, 191, 36, 0.35)",n.lineWidth=1,n.beginPath(),n.arc(u.x*r,u.y*l,u.radius*r,0,Math.PI*2),n.fill(),n.stroke(),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle=u.isBossSpot?"#fca5a5":"#fde68a",n.fillText(u.name,u.x*r,u.y*l-u.radius*l-3));for(const u of o.portals){const c=u.x*r,p=u.y*l;n.fillStyle="#38bdf8",n.beginPath(),n.moveTo(c,p-(t?6:4)),n.lineTo(c+(t?6:4),p),n.lineTo(c,p+(t?6:4)),n.lineTo(c-(t?6:4),p),n.closePath(),n.fill(),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#bae6fd",n.fillText(u.label,c,p+15))}for(const u of o.npcs){const c=u.x*r,p=u.y*l;n.fillStyle="#fde047",n.fillRect(c-(t?3.5:2),p-(t?3.5:2),t?7:4,t?7:4),t&&(n.font="10px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#fef08a",n.fillText(u.name,c,p-6))}const d=.65+.35*Math.sin(e.worldTime*7);for(let u=0;u<e.monsters.length;u++){const c=e.monsters[u];if(!c.alive)continue;const p=c.x*r,v=c.y*l;if(c.template.isGolden){n.strokeStyle=`rgba(250, 204, 21, ${d.toFixed(2)})`,n.lineWidth=t?2:1.3,n.beginPath(),n.arc(p,v,(t?9:5)*(.85+d*.25),0,Math.PI*2),n.stroke(),n.fillStyle="#fde047",n.beginPath(),n.arc(p,v,t?4.5:2.8,0,Math.PI*2),n.fill(),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#fef08a",n.fillText(`★ ${c.template.name}`,p,v-10));continue}if(c.template.isWorldBoss){n.strokeStyle=`rgba(244, 63, 94, ${d.toFixed(2)})`,n.lineWidth=t?2.2:1.5,n.beginPath(),n.arc(p,v,(t?11:6)*(.85+d*.25),0,Math.PI*2),n.stroke(),n.fillStyle="#fb7185",n.beginPath(),n.arc(p,v,t?5.2:3.2,0,Math.PI*2),n.fill(),t&&(n.font="bold 10.5px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#fda4af",n.fillText(`☠ ${c.template.name}`,p,v-12));continue}if(c.template.isObjective){n.fillStyle=c.template.isObjective==="bc_statue"?"#38bdf8":"#f97316";const m=t?8:5;n.fillRect(p-m*.5,v-m*.5,m,m),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle=c.template.isObjective==="bc_statue"?"#7dd3fc":"#fdba74",n.fillText(c.template.name,p,v-8));continue}n.fillStyle=c.template.isBoss?"#f97316":"#ef4444",n.beginPath(),n.arc(p,v,c.template.isBoss?t?4:2.5:t?2.2:1.4,0,Math.PI*2),n.fill()}if(e.chaosCastle){const u=e.chaosCastle;n.strokeStyle=u.warningRingIndex!==null?"#ef4444":"#f97316",n.fillStyle="rgba(249, 115, 22, 0.14)",n.lineWidth=t?2:1.3,n.beginPath(),n.arc(Fn*r,Bn*l,u.safeRadius*r,0,Math.PI*2),n.fill(),n.stroke();for(const c of u.aiFighters)c.alive&&(n.fillStyle="#fb923c",n.beginPath(),n.arc(c.x*r,c.y*l,t?4:2.5,0,Math.PI*2),n.fill())}if(e.illusionTemple){const u=e.illusionTemple;n.fillStyle="#38bdf8",n.fillRect(bn.x*r-5,bn.y*l-5,10,10),n.fillStyle="#ef4444",n.fillRect(xi.x*r-5,xi.y*l-5,10,10);for(const c of u.fighters)c.isPlayerControlled||!c.alive||(n.fillStyle=c.team==="blue"?"#60a5fa":"#f87171",n.beginPath(),n.arc(c.x*r,c.y*l,t?4.2:2.6,0,Math.PI*2),n.fill());u.relic.status!=="respawning"&&(n.fillStyle="#fde047",n.beginPath(),n.arc(u.relic.x*r,u.relic.y*l,t?5:3.2,0,Math.PI*2),n.fill())}for(const u of e.aiParty)n.fillStyle="#38bdf8",n.beginPath(),n.arc(u.x*r,u.y*l,t?3.8:2.4,0,Math.PI*2),n.fill();e.moveTarget&&(n.strokeStyle="rgba(250, 204, 21, 0.75)",n.lineWidth=t?1.8:1,n.setLineDash([4,3]),n.beginPath(),n.moveTo(e.player.x*r,e.player.y*l),n.lineTo(e.moveTarget.x*r,e.moveTarget.y*l),n.stroke(),n.setLineDash([]));const f=e.player.x*r,h=e.player.y*l;n.fillStyle="#4ade80",n.strokeStyle="#ffffff",n.lineWidth=t?2:1.3,n.beginPath(),n.arc(f,h,t?5:3.2,0,Math.PI*2),n.fill(),n.stroke()}const ux={dk:"wpn_chaos_axe",dw:"wpn_chaos_staff",fe:"wpn_chaos_bow",mg:"wpn_chaos_axe",dl:"wpn_chaos_scepter"},hx={dk:"wing_gen1_satan",dw:"wing_gen1_heaven",fe:"wing_gen1_elf",mg:"wing_gen1_darkness",dl:"wing_gen1_lord"},fx={dk:"wing_gen2_dragon",dw:"wing_gen2_soul",fe:"wing_gen2_spirit",mg:"wing_gen2_darkness",dl:"wing_gen2_lord"},px={dk:"wing_gen3_storm",dw:"wing_gen3_space",fe:"wing_gen3_illusion",mg:"wing_gen3_ruin",dl:"wing_gen3_emperor"},fl=[{id:"recipe_chaos_weapon",category:"chaos_weapon",name:"鍛造瑪雅武器",subtitle:"一代翅膀必備核心基底 · 依職業確定產出",description:"依目前職業固定產出專屬 +4 幸運瑪雅武器（瑪雅龍斧／瑪雅雷杖／瑪雅神弓／瑪雅聖杖）。",publicSuccessRate:.85,zenCost:15e3,jewelsRequired:{chaos:1,bless:1,soul:1},materialsRequired:[],resolveOutput:i=>({templateId:ux[i],enhanceLevel:4,optionLevel:4,hasLuck:!0,hasSkill:!0}),failPolicyText:"失敗僅消耗寶石與金幣（機率完全公開）。"},{id:"recipe_wing_gen1",category:"wings",name:"合成一代職業翅膀",subtitle:"瑪雅武器 → 一代翅膀 · 增傷+18% / 吸收+16%",description:"以任意瑪雅武器為核心鍛造本職業專屬一代翅膀，穿戴即解鎖「天空之城」與飛行姿態！",publicSuccessRate:.8,zenCost:3e4,jewelsRequired:{chaos:1,bless:2},materialsRequired:[{matchChaosWeapon:!0,label:"任一瑪雅武器 (背包)",qty:1,preserveOnFail:!0}],resolveOutput:i=>({templateId:hx[i],enhanceLevel:3,hasLuck:!0}),failPolicyText:"失敗僅消耗寶石與金幣，保留基底瑪雅武器！"},{id:"recipe_wing_gen2",category:"wings",name:"合成二代職業神翼",subtitle:"一代翅膀 + 洛克之羽 → 二代翅膀 · 增傷+32% / 吸收+28%",description:"將一代翅膀與洛克之羽融合，進化為更華麗的本職業專屬二代雙層光翼！",publicSuccessRate:.7,zenCost:8e4,jewelsRequired:{chaos:1,soul:2},materialsRequired:[{matchWingGen:1,label:"任一代翅膀 (背包或已裝備)",qty:1,preserveOnFail:!0},{templateId:"mat_loch_feather",label:"洛克之羽",qty:1,preserveOnFail:!1}],resolveOutput:i=>({templateId:fx[i],enhanceLevel:5,hasLuck:!0}),failPolicyText:"失敗僅消耗寶石、洛克之羽與金幣，保留一代翅膀！"},{id:"recipe_wing_gen3",category:"wings",name:"合成三代終極聖翼",subtitle:"二代翅膀 + 神鷹之羽 → 三代翅膀 · 增傷+48% / 吸收+42%",description:"注入神鷹之羽與創造寶石，鍛造三層極光神聖羽翼，展現奇蹟王者威儀！",publicSuccessRate:.6,zenCost:2e5,jewelsRequired:{chaos:2,creation:1},materialsRequired:[{matchWingGen:2,label:"任二代翅膀 (背包或已裝備)",qty:1,preserveOnFail:!0},{templateId:"mat_condor_feather",label:"神鷹之羽",qty:1,preserveOnFail:!1}],resolveOutput:i=>({templateId:px[i],enhanceLevel:7,hasLuck:!0}),failPolicyText:"失敗僅消耗寶石、神鷹之羽與金幣，保留二代翅膀！"},{id:"recipe_pet_angel",category:"pet",name:"召喚「守護天使」",subtitle:"隨身天使 · 吸收 20% 傷害 · 永恆不損",description:"合成隨侍身側的 3D 光耀守護天使，穩定吸收 20% 傷害，不扣耐久、永不消失。",publicSuccessRate:.9,zenCost:15e3,jewelsRequired:{chaos:1,bless:1},materialsRequired:[],resolveOutput:()=>({templateId:"pet_angel"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_pet_imp",category:"pet",name:"召喚「小惡魔」",subtitle:"隨身惡魔 · 傷害 +30% · 永恆不損",description:"合成熾焰跟隨夥伴小惡魔，全面提升 +30% 輸出傷害，不扣耐久、永不消失。",publicSuccessRate:.9,zenCost:15e3,jewelsRequired:{chaos:1,soul:1},materialsRequired:[],resolveOutput:()=>({templateId:"pet_imp"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_pet_uniria",category:"pet",name:"培育「彩雲獸」",subtitle:"獨角聖獸坐騎 · 移動大幅加速 (+55)",description:"培育潔白流光獨角坐騎彩雲獸，大幅提升跑圖效率，並可進一步融合為恐龍獸！",publicSuccessRate:.85,zenCost:25e3,jewelsRequired:{chaos:1,life:1},materialsRequired:[],resolveOutput:()=>({templateId:"pet_uniria"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_pet_dinorant",category:"pet",name:"進化「恐龍獸」",subtitle:"飛龍坐騎 · 傷害+15% / 吸收10% / 可飛天空之城",description:"以彩雲獸融合瑪雅之力進化成雙翼恐龍獸，即使未戴翅膀也能直飛天空之城！",publicSuccessRate:.8,zenCost:45e3,jewelsRequired:{chaos:1,bless:2},materialsRequired:[{templateId:"pet_uniria",label:"彩雲獸 (背包或已裝備)",qty:1,preserveOnFail:!0}],resolveOutput:()=>({templateId:"pet_dinorant"}),failPolicyText:"失敗僅消耗寶石與金幣，保留彩雲獸！"},{id:"recipe_pet_fenrir",category:"pet",name:"鍛造「炎狼獸」",subtitle:"奇蹟最快坐騎 (+105) · 傷害+20% / 吸收10%",description:"凝聚創造與瑪雅神火鍛造傳說座騎「炎狼獸」，全大陸最高移速與攻防雙加成！",publicSuccessRate:.75,zenCost:12e4,jewelsRequired:{chaos:2,creation:2,soul:2},materialsRequired:[],resolveOutput:()=>({templateId:"pet_fenrir"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc",category:"ticket",name:"合成「透明披風 +1」",subtitle:"血色城堡 1 階入場門票 (Lv.1+)",description:"以瑪雅與祝福寶石編織透明披風 +1，用於挑戰經典副本「血色城堡 1 階」。",publicSuccessRate:.9,zenCost:1e4,jewelsRequired:{chaos:1,bless:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_blood_castle"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_2",category:"ticket",name:"合成「透明披風 +2」",subtitle:"血色城堡 2 階入場門票 (Lv.40+)",description:"進階血色城堡 2 階門票，通關經驗與昆頓寶盒獎勵更豐厚。",publicSuccessRate:.88,zenCost:18e3,jewelsRequired:{chaos:1,bless:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_2"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_3",category:"ticket",name:"合成「透明披風 +3」",subtitle:"血色城堡 3 階入場門票 (Lv.80+)",description:"高階血色城堡 3 階門票，通關必得昆頓寶盒 +3 與大量寶石。",publicSuccessRate:.85,zenCost:32e3,jewelsRequired:{chaos:1,bless:2,soul:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_3"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_4",category:"ticket",name:"合成「透明披風 +4」",subtitle:"血色城堡 4 階入場門票 (Lv.150+)",description:"菁英血色城堡 4 階門票，通關必得昆頓寶盒 +4 與大量大師級經驗。",publicSuccessRate:.82,zenCost:55e3,jewelsRequired:{chaos:2,bless:2,soul:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_4"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_5",category:"ticket",name:"合成「透明披風 +5」",subtitle:"血色城堡 5 階終極門票 (Lv.240+)",description:"終極血色城堡 5 階門票，通關必得昆頓寶盒 +5 與最高階經驗獎勵！",publicSuccessRate:.8,zenCost:9e4,jewelsRequired:{chaos:2,bless:3,soul:2,creation:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_5"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds",category:"ticket",name:"合成「惡魔廣場通行證 +1」",subtitle:"惡魔廣場 1 階入場門票 (Lv.1+)",description:"以瑪雅與靈魂寶石鑄造通行證 +1，用於挑戰限時波次「惡魔廣場 1 階」。",publicSuccessRate:.9,zenCost:1e4,jewelsRequired:{chaos:1,soul:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_devil_square"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_2",category:"ticket",name:"合成「惡魔廣場通行證 +2」",subtitle:"惡魔廣場 2 階入場門票 (Lv.40+)",description:"進階惡魔廣場 2 階門票，高倍率擊殺計分與排名獎勵。",publicSuccessRate:.88,zenCost:18e3,jewelsRequired:{chaos:1,soul:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_2"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_3",category:"ticket",name:"合成「惡魔廣場通行證 +3」",subtitle:"惡魔廣場 3 階入場門票 (Lv.80+)",description:"高階惡魔廣場 3 階門票，奪冠必得昆頓寶盒 +3！",publicSuccessRate:.85,zenCost:32e3,jewelsRequired:{chaos:1,soul:2,bless:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_3"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_4",category:"ticket",name:"合成「惡魔廣場通行證 +4」",subtitle:"惡魔廣場 4 階入場門票 (Lv.150+)",description:"菁英惡魔廣場 4 階門票，奪冠必得昆頓寶盒 +4 與大量寶石！",publicSuccessRate:.82,zenCost:55e3,jewelsRequired:{chaos:2,soul:2,bless:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_4"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_5",category:"ticket",name:"合成「惡魔廣場通行證 +5」",subtitle:"惡魔廣場 5 階終極門票 (Lv.240+)",description:"終極惡魔廣場 5 階門票，最高波次挑戰與頂級冠軍神裝寶盒！",publicSuccessRate:.8,zenCost:9e4,jewelsRequired:{chaos:2,soul:3,bless:2,creation:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_5"}),failPolicyText:"失敗僅消耗寶石與金幣。"}];function mx(i){return fl.find(e=>e.id===i)}function us(i){const e={bless:0,soul:0,life:0,chaos:0,creation:0};for(const t of i.inventory){const n=Re(t.templateId);n.category==="jewel"&&n.jewelType&&(e[n.jewelType]+=t.quantity)}return e}function pl(i,e){const t=us(i);for(const[n,s]of Object.entries(e))if((t[n]??0)<s)return!1;for(const[n,s]of Object.entries(e)){let a=s;for(let o=i.inventory.length-1;o>=0&&a>0;o--){const r=i.inventory[o],l=Re(r.templateId);if(l.category==="jewel"&&l.jewelType===n){const d=Math.min(r.quantity,a);r.quantity-=d,a-=d,r.quantity<=0&&i.inventory.splice(o,1)}}}return!0}function gx(i,e){const t=e?i.luckBonus:0;return Math.min(i.maxSuccessRate,Number((i.baseSuccessRate+t).toFixed(4)))}function $r(i,e){const t=Re(e.templateId),n=e.enhanceLevel;if(t.category!=="weapon"&&t.category!=="armor"&&t.category!=="wings")return{canEnhance:!1,reason:"此物品無法強化",currentLevel:n,targetLevel:n,baseRate:0,luckBonus:0,finalRate:0,jewelsRequired:{},zenCost:0,requiresGoblinForge:!1,failPenaltyText:"無"};if(n>=Br)return{canEnhance:!1,reason:"已達最高強化 +15",currentLevel:n,targetLevel:Br,baseRate:0,luckBonus:0,finalRate:0,jewelsRequired:{},zenCost:0,requiresGoblinForge:!1,failPenaltyText:"無"};const s=n+1,a=cu[s],o=gx(a,e.hasLuck),r=us(i);let l;if(i.zen<a.zenCost)l=`金幣不足（需 ${a.zenCost.toLocaleString()} Zen）`;else for(const[f,h]of Object.entries(a.jewelsRequired))if((r[f]??0)<h){l=`${{bless:"祝福寶石",soul:"靈魂寶石",life:"生命寶石",chaos:"瑪雅寶石",creation:"創造寶石"}[f]}不足（需 ${h}）`;break}const d=a.failPenalty==="none"?"100% 成功（無失敗風險）":`失敗降 1 階（+${n} → +${Math.max(0,n-1)}，絕不爆裝）`;return{canEnhance:!l,reason:l,currentLevel:n,targetLevel:s,baseRate:a.baseSuccessRate,luckBonus:e.hasLuck?a.luckBonus:0,finalRate:o,jewelsRequired:a.jewelsRequired,zenCost:a.zenCost,requiresGoblinForge:a.requiresGoblinForge,failPenaltyText:d}}function Jc(i,e,t=Math.random){const n=$r(i,e);if(!n.canEnhance)return{executed:!1,success:!1,previousLevel:e.enhanceLevel,newLevel:e.enhanceLevel,finalRate:n.finalRate,message:n.reason??"無法強化"};const s=cu[n.targetLevel];i.zen-=s.zenCost,pl(i,s.jewelsRequired);const o=t()<n.finalRate,r=e.enhanceLevel;return o?(e.enhanceLevel=n.targetLevel,{executed:!0,success:!0,previousLevel:r,newLevel:e.enhanceLevel,finalRate:n.finalRate,message:`強化成功！裝備提升至 +${e.enhanceLevel}`}):(s.failPenalty==="downgrade_1"&&(e.enhanceLevel=Math.max(0,r-1)),{executed:!0,success:!1,previousLevel:r,newLevel:e.enhanceLevel,finalRate:n.finalRate,message:`強化失敗，裝備降階為 +${e.enhanceLevel}（未損毀）`})}function xu(i,e){const t=Re(e.templateId);if(t.category!=="weapon"&&t.category!=="armor"&&t.category!=="wings")return{canApply:!1,reason:"此物品無法追加",rate:0,nextOption:e.optionLevel};if(e.optionLevel>=Lo)return{canApply:!1,reason:"已達最高追加 +16",rate:0,nextOption:Lo};const n=us(i),s=e.hasLuck?.9:.75;return n.life<1?{canApply:!1,reason:"生命寶石不足",rate:s,nextOption:e.optionLevel+Or}:{canApply:!0,rate:s,nextOption:Math.min(Lo,e.optionLevel+Or)}}function vx(i,e,t=Math.random){const n=xu(i,e);return n.canApply?(pl(i,{life:1}),t()<n.rate?(e.optionLevel=n.nextOption,{executed:!0,success:!0,newOption:e.optionLevel,message:`生命寶石成功！追加屬性提升至 +${e.optionLevel}`}):(e.optionLevel=Math.max(0,e.optionLevel-Or),{executed:!0,success:!1,newOption:e.optionLevel,message:`生命寶石失敗，追加屬性降至 +${e.optionLevel}`})):{executed:!1,success:!1,newOption:e.optionLevel,message:n.reason??"無法使用生命寶石"}}const Qc={bless:"祝福寶石",soul:"靈魂寶石",life:"生命寶石",chaos:"瑪雅寶石",creation:"創造寶石"};function es(i,e){const t=Re(i.templateId);return e.templateId?i.templateId===e.templateId:e.matchChaosWeapon?!!t.isChaosWeapon:e.matchWingGen!==void 0?t.category==="wings"&&t.wingGen===e.matchWingGen:!1}function _x(i,e){let t=0;for(const n of i.inventory)es(n,e)&&(t+=n.quantity);return e.matchWingGen!==void 0&&i.equipment.wings&&es(i.equipment.wings,e)&&(t+=1),e.templateId==="pet_uniria"&&i.equipment.pet&&es(i.equipment.pet,e)&&(t+=1),e.matchChaosWeapon&&i.equipment.mainHand&&es(i.equipment.mainHand,e)&&(t+=1),t}function xx(i,e){let t=e.qty,n=null;for(let s=i.inventory.length-1;s>=0&&t>0;s--){const a=i.inventory[s];if(es(a,e)){const o=Math.min(a.quantity,t);a.quantity-=o,t-=o,a.quantity<=0&&i.inventory.splice(s,1)}}if(t>0){const s=["wings","pet","mainHand"];for(const a of s){if(t<=0)break;const o=i.equipment[a];o&&es(o,e)&&(delete i.equipment[a],n=a,t-=1)}}return{consumedSlot:n}}function Wr(i,e){const t=mx(e)??fl[0],n=t.resolveOutput(i.classId),s=Re(n.templateId),a=us(i),o=[];let r;for(const h of t.materialsRequired){const u=_x(i,h),c=u>=h.qty;o.push({label:h.label,have:u,needed:h.qty,met:c}),!c&&!r&&(r=`缺少「${h.label}」（${u}/${h.qty}）`)}for(const[h,u]of Object.entries(t.jewelsRequired)){const c=a[h]??0,p=c>=u;o.push({label:Qc[h],have:c,needed:u,met:p}),!p&&!r&&(r=`${Qc[h]}不足（${c}/${u}）`)}i.zen<t.zenCost&&!r&&(r=`金幣不足（需 ${t.zenCost.toLocaleString()} Zen）`);const l=Li(i.storagePagesUnlocked),f=(s.category==="jewel"||s.category==="potion"||s.category==="quest"||s.category==="material"||s.category==="ticket")&&i.inventory.some(h=>h.templateId===n.templateId);return i.inventory.length>=l&&!f&&!r&&(r="背包空間已滿，請先整理背包！"),{recipe:t,outputTemplateId:n.templateId,outputName:s.name,canCraft:!r,reason:r,publicSuccessRate:t.publicSuccessRate,zenCost:t.zenCost,materialRows:o}}function yx(i,e,t=Math.random){const n=Wr(i,e);if(!n.canCraft)return{executed:!1,success:!1,publicSuccessRate:n.publicSuccessRate,message:n.reason??"無法合成"};const s=n.recipe;i.zen-=s.zenCost,pl(i,s.jewelsRequired);const o=t()<s.publicSuccessRate;let r=null;for(const c of s.materialsRequired)if(o||!c.preserveOnFail){const p=xx(i,c);p.consumedSlot&&(r=p.consumedSlot)}if(!o)return{executed:!0,success:!1,publicSuccessRate:s.publicSuccessRate,message:`合成失敗（機率 ${Math.round(s.publicSuccessRate*100)}%）：${s.failPolicyText}`};const l=s.resolveOutput(i.classId),d=Be(l.templateId,{enhanceLevel:l.enhanceLevel??0,optionLevel:l.optionLevel??0,hasLuck:l.hasLuck??!1,hasSkill:l.hasSkill??!1}),f=Re(d.templateId);let h=!1;r&&f.slot===r&&i.level>=f.req.level?(i.equipment[r]=d,h=!0):vt(i,d);const u=d.enhanceLevel>0?` +${d.enhanceLevel}`:"";return{executed:!0,success:!0,publicSuccessRate:s.publicSuccessRate,craftedItem:d,autoEquipped:h,message:`✨ 合成成功！獲得【${f.name}${u}】${h?"（已自動裝備）":"（已放入背包）"}！`}}const bx={1:{minTier:1,maxTier:2},2:{minTier:2,maxTier:3},3:{minTier:3,maxTier:4},4:{minTier:4,maxTier:6},5:{minTier:5,maxTier:8}};function Mx(i,e){const t=bx[i],n=Object.values(wc).filter(a=>(a.category==="weapon"||a.category==="armor"||a.category==="accessory")&&!a.isChaosWeapon&&Ha(a.id)!==null&&a.tier>=t.minTier&&a.tier<=t.maxTier),s=n.filter(a=>!a.classes||a.classes.includes(e));return s.length>0?s:n.length>0?n:Object.values(wc).filter(a=>(a.category==="weapon"||a.category==="armor")&&!a.isChaosWeapon&&Ha(a.id)!==null)}function Sx(i,e,t=Math.random){const n=i.inventory.findIndex(R=>R.uid===e);if(n===-1)return{ok:!1,boxTier:1,rewards:[],zenBonus:0,message:"背包中找不到該昆頓寶盒。"};const s=i.inventory[n],a=Re(s.templateId);if(a.category!=="box"||!a.kundunBoxTier)return{ok:!1,boxTier:1,rewards:[],zenBonus:0,message:"此物品不是昆頓寶盒。"};const o=Li(i.storagePagesUnlocked);if(i.inventory.length-(s.quantity<=1?1:0)+2>o)return{ok:!1,boxTier:a.kundunBoxTier,rewards:[],zenBonus:0,message:"背包空間不足（至少需要 2 格空位才能開啟昆頓寶盒）！"};const l=a.kundunBoxTier;s.quantity-=1,s.quantity<=0&&i.inventory.splice(n,1);const d=[],f=Mx(l,i.classId),h=f[Math.floor(t()*f.length)],u=Ha(h.id)??"weapon";let c;l>=5?c=t()<.5?3:2:l>=3?c=t()<.28?3:t()<.72?2:1:c=t()<.14?3:t()<.45?2:1;const p=tu(u,c,t),v=Math.min(9,l+Math.floor(t()*3)),m=t()<.45+l*.08?l>=4?12:8:4,g=t()<.55+l*.08,_=!!h.weaponSkillId&&t()<.85,y=Be(h.id,{enhanceLevel:v,optionLevel:m,hasLuck:g,hasSkill:_,excellentAffixes:p});vt(i,y),d.push(y);let x,M=1;const w=t();l===5?(x=w<.45?"mat_condor_feather":w<.78?"jewel_creation":"jewel_soul",M=x==="jewel_soul"?2:1):l===4?(x=w<.4?"mat_loch_feather":w<.72?"jewel_creation":"jewel_bless",M=x==="jewel_bless"?2:1):l===3?x=w<.35?"mat_loch_feather":w<.68?"jewel_chaos":"jewel_soul":l===2?x=w<.4?"jewel_soul":w<.75?"jewel_life":"jewel_chaos":x=w<.5?"jewel_bless":w<.8?"jewel_soul":"jewel_chaos";const b=Be(x,{quantity:M});vt(i,b),d.push(b);const S=l*5e3+Math.floor(t()*(l*2500));i.zen+=S;const L=`卓越 ${h.name} +${v} (${p.length}詞條)`,P=`${Re(x).name} ×${M}`;return{ok:!0,boxTier:l,rewards:d,zenBonus:S,message:`✨ 開啟【昆頓寶盒 +${l}】獲得：${L}、${P}、${S.toLocaleString()} Zen！`}}const ws=[{slot:"mainHand",label:"主武器"},{slot:"offHand",label:"副手/盾"},{slot:"helm",label:"頭盔"},{slot:"armor",label:"鎧甲"},{slot:"pants",label:"護腿"},{slot:"gloves",label:"護手"},{slot:"boots",label:"戰靴"},{slot:"wings",label:"翅膀"},{slot:"pet",label:"寵物"},{slot:"necklace",label:"項鍊"},{slot:"ring1",label:"左戒"},{slot:"ring2",label:"右戒"}];class wx{activeModal=null;selectedItemUid=null;selectedCompareRingSlot=null;selectedBagPage=0;enhanceTargetUid=null;chaosTab="wings";eventsTab="hotspots";socialTab="party";autoConfigTab="loot_sell";chatChannel="world";instanceResult=null;lastKundunReveal=null;chaosForgeState="idle";chaosForgeMessage="放入固定配方材料，公開顯示機率與費用，開始瑪雅鍛造！";bigMinimapCanvas=null;host;world;cb;constructor(e,t,n){this.host=e,this.world=t,this.cb=n}openInstanceResult(e){this.instanceResult=e,this.open("instance_result")}open(e){this.activeModal=e,(e==="enhance"||e==="chaos_goblin")&&!this.enhanceTargetUid&&(this.enhanceTargetUid=this.world.player.equipment.mainHand?.uid??this.world.player.equipment.armor?.uid??null),e==="chaos_goblin"&&(this.chaosForgeState="idle"),this.render()}close(){this.activeModal=null,this.bigMinimapCanvas=null,this.host.innerHTML=""}render(){if(!this.activeModal){this.host.innerHTML="",this.bigMinimapCanvas=null;return}const e={character:"⚔️ 角色屬性、技能與轉職",inventory:"🎒 背包紙娃娃與擴充倉庫",enhance:"💎 寶石強化與追加系統",chaos_goblin:"🔥 瑪雅哥布林合成爐 (Chaos Goblin)",events:"🌟 世界熱點、副本與模擬競技場",social:"👥 本機模擬社交中心（AI組隊・公會・PK展示）",instance_result:"🏆 活動結算與獎勵領取",teleport:"🌀 奇蹟大陸傳送陣",shop:"🛒 城鎮商店與裝備修理",minimap:`🗺️ ${this.world.map.name} 全景小地圖（點擊尋路）`,priestess:"✨ 冰風谷祭司賽維娜 · 轉職聖殿",auto_config:"⚙️ 掛機拾取・自動賣出設定"},t=document.createElement("div");t.className="mu-modal-backdrop",t.addEventListener("click",l=>{l.target===t&&this.close()});const n=document.createElement("div");n.className="mu-modal";const s=document.createElement("div");s.className="mu-modal-header";const a=document.createElement("h3");a.className="mu-modal-title",a.textContent=e[this.activeModal];const o=document.createElement("button");o.className="mu-close-btn",o.textContent="✕",o.addEventListener("click",()=>this.close()),s.append(a,o);const r=document.createElement("div");switch(r.className="mu-modal-body",this.activeModal){case"character":this.renderCharacter(r);break;case"inventory":this.renderInventory(r);break;case"enhance":this.renderEnhance(r);break;case"chaos_goblin":this.renderChaosGoblin(r);break;case"events":this.renderEventsCenter(r);break;case"social":this.renderSocialHub(r);break;case"instance_result":this.renderInstanceResult(r);break;case"teleport":this.renderTeleport(r);break;case"shop":this.renderShop(r);break;case"minimap":this.renderBigMinimap(r);break;case"priestess":this.renderPriestess(r);break;case"auto_config":this.renderAutoConfig(r);break}n.append(s,r),t.append(n),this.host.innerHTML="",this.host.append(t)}renderCharacter(e){const t=this.world.player,n=this.world.derived,s=gt[t.classId],a=document.createElement("div");a.className="mu-section",a.innerHTML=`
      <div class="mu-section-title">
        <span>${t.name} · ${Ai(t.classId,t.jobTier)} (Lv.${t.level}/400)</span>
        <span style="color:#4ade80">剩餘點數：${t.freeStatPoints}</span>
      </div>
      <div class="mu-list-sub">每級獲得 ${s.pointsPerLevel} 點屬性 · 大師等級預留：Lv.${t.masterLevel}</div>
    `;const o=[{key:"str",label:"力量 STR",desc:"物理攻擊 / 裝備門檻"},{key:"agi",label:"敏捷 AGI",desc:"防禦 / 攻速 / 弓攻 / 防率"},{key:"vit",label:"體力 VIT",desc:"最大生命 HP"},{key:"ene",label:"智力 ENE",desc:"魔法攻擊 / MP / 智弓光環"}];s.hasCommand&&o.push({key:"cmd",label:"統率 CMD",desc:"聖導專屬・指揮技 / 暴擊"});for(const _ of o){const y=document.createElement("div");y.className="mu-stat-row",y.innerHTML=`
        <div>
          <strong>${_.label}</strong>：<span style="color:#fde047;font-weight:800">${t.stats[_.key]}</span>
          <div class="mu-list-sub">${_.desc}</div>
        </div>
      `;const x=document.createElement("div");x.className="mu-stat-btns";for(const M of[1,10]){const w=document.createElement("button");w.className="mu-btn sm",w.textContent=`+${M}`,w.disabled=t.freeStatPoints<M,w.addEventListener("click",()=>{$g(t,_.key,M)&&(this.world.recomputeStats(),this.world.markDirty(),this.render())}),x.append(w)}y.append(x),a.append(y)}const r=Jd(t.level),l=document.createElement("button");l.className="mu-btn secondary sm",l.textContent=r===0?"🔄 免費無懲罰洗點 (Lv.50 前免費)":`🔄 無懲罰洗點 (${r.toLocaleString()} Zen)`,l.addEventListener("click",()=>{const _=Wg(t);_.ok?(this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast("屬性點數已完整歸還，可自由重配流派！","green"),this.render()):this.cb.onToast(_.reason??"洗點失敗","danger")}),a.append(l),e.append(a);const d=document.createElement("div");d.className="mu-section",d.innerHTML=`
      <div class="mu-section-title"><span>實戰衍生屬性</span><span>擊殺：${t.killsTotal}</span></div>
      <div class="mu-derived-grid">
        <div class="mu-derived-cell"><span>物理攻擊</span><strong>${n.physAtkMin} ~ ${n.physAtkMax}</strong></div>
        <div class="mu-derived-cell"><span>魔法攻擊</span><strong>${n.magicAtkMin} ~ ${n.magicAtkMax}</strong></div>
        <div class="mu-derived-cell"><span>防禦力</span><strong>${n.defense}</strong></div>
        <div class="mu-derived-cell"><span>防禦成功率</span><strong>${n.defenseRate}</strong></div>
        <div class="mu-derived-cell"><span>攻擊速度</span><strong>${n.attackSpeed.toFixed(2)}x</strong></div>
        <div class="mu-derived-cell"><span>暴擊機率</span><strong style="color:#facc15">${Math.round(n.critRate*100)}%</strong></div>
        <div class="mu-derived-cell"><span>卓越一擊率</span><strong style="color:#4ade80">${Math.round(n.excRate*100)}%</strong></div>
        <div class="mu-derived-cell"><span>傷害減少</span><strong>${Math.round(n.damageReduction*100)}%</strong></div>
        <div class="mu-derived-cell"><span>傷害反射</span><strong>${Math.round(n.damageReflect*100)}%</strong></div>
        <div class="mu-derived-cell"><span>翅膀增傷/吸收</span><strong>+${Math.round(n.wingDmgBonus*100)}% / ${Math.round(n.wingDmgAbsorb*100)}%</strong></div>
        <div class="mu-derived-cell"><span>寵物增傷/吸收</span><strong style="color:#fde047">+${Math.round(n.petDmgBonus*100)}% / ${Math.round(n.petDmgAbsorb*100)}%</strong></div>
        <div class="mu-derived-cell"><span>移動 / 天空飛行</span><strong style="color:#38bdf8">${Math.round(n.moveSpeed)} · ${n.canFlyIcarus?"✓可飛":"✕無翼"}</strong></div>
      </div>
      ${n.setBonusDesc.length>0?`<div class="mu-exc-list">${n.setBonusDesc.map(_=>`★ ${_}`).join("<br>")}</div>`:'<div class="mu-list-sub">穿戴同系列防具 2/4/5 件可觸發套裝加成</div>'}
    `,e.append(d);const f=document.createElement("div");f.className="mu-section";const h=tx(t);f.innerHTML=`
      <div class="mu-section-title">
        <span>📖 職業技能與技能書習得</span>
        <span class="mu-list-sub">快捷列 ${t.skillBar.length}/5</span>
      </div>
      <div class="mu-list-sub">怪物掉落職業技能書，於背包點擊學習（門檻簡化為等級），習得後可自由配置至快捷列。</div>
    `;for(const _ of h){const y=Va(t,_.id),x=t.skillBar.includes(_.id),M=document.createElement("div");M.className="mu-list-row",M.innerHTML=`
        <div class="mu-list-info">
          <strong style="color:${y?_.color:"#64748b"}">${_.name} ${y?"":"(未習得)"}</strong>
          <span class="mu-list-sub">${_.description}</span>
          <span class="mu-list-sub">需求 Lv.${_.reqLevel}${_.reqJobTier?" · 需二轉":""} ｜ ${_.mpCost} MP ｜ 冷卻 ${_.cooldown}s</span>
        </div>
      `;const w=document.createElement("button");w.className=`mu-btn sm ${x?"success":"secondary"}`,w.textContent=y?x?"✓ 快捷列":"配置":"待打書",w.disabled=!y,w.addEventListener("click",()=>{const b=nx(t,_.id);this.world.markDirty(),this.cb.onToast(b.message,b.ok?"gold":"info"),this.cb.onRefresh(),this.render()}),M.append(w),f.append(M)}e.append(f);const u=document.createElement("div");u.className="mu-section";const c=$a(t);u.innerHTML=`
      <div class="mu-section-title"><span>轉職進度（二轉 Lv.150 / 三轉大師 Lv.400）</span></div>
      <div style="font-size:12px">${c.summary}</div>
    `;const p=document.createElement("div");p.className="mu-card-actions";const v=document.createElement("button");if(v.className="mu-btn sm",v.textContent="✨ 開啟祭司轉職介面",v.addEventListener("click",()=>this.open("priestess")),p.append(v),t.mapId!=="devias"&&t.level>=15){const _=document.createElement("button");_.className="mu-btn sm secondary",_.textContent="❄️ 前往冰風谷祭司",_.addEventListener("click",()=>{this.world.changeMap("devias",{viaWarp:!0,x:520,y:1185}).ok&&this.close()}),p.append(_)}u.append(p),t.jobTier>=2&&u.append(this.buildMasterTreeWidget()),e.append(u);const m=document.createElement("div");m.className="mu-section",m.innerHTML='<div class="mu-section-title"><span>切換 / 重開五大經典職業</span></div>';const g=document.createElement("div");g.className="mu-class-grid";for(const _ of zg){const y=document.createElement("div");y.className=`mu-class-card ${_.id===t.classId?"active":""}`,y.innerHTML=`
        <div>
          <strong style="color:${_.accentColor}">${_.names[0]}</strong>
          <span class="mu-list-sub"> (${_.pointsPerLevel}點/級${_.hasSecondJob?"":" · 無二轉直三轉"})</span>
          <div class="mu-list-sub">${_.description}</div>
        </div>
      `;const x=document.createElement("button");x.className="mu-btn sm secondary",x.textContent=_.id===t.classId?"目前職業":"選擇",x.disabled=_.id===t.classId,x.addEventListener("click",()=>{this.cb.onSwitchClass(_.id),this.render()}),y.append(x),g.append(y)}m.append(g),e.append(m)}renderInventory(e){const t=this.world.player,n=document.createElement("div");n.className="mu-section",n.innerHTML=`<div class="mu-section-title"><span>裝備紙娃娃（12 格）</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>`;const s=document.createElement("div");s.className="mu-paperdoll";for(const u of ws){const c=t.equipment[u.slot],p=document.createElement("div"),v=!!(c&&c.excellentAffixes.length>0);if(p.className=`mu-slot-box ${v?"excellent":""} ${c&&c.uid===this.selectedItemUid?"selected":""}`,c){const m=Re(c.templateId);p.innerHTML=`
          ${c.enhanceLevel>0?`<span class="mu-slot-enh">+${c.enhanceLevel}</span>`:""}
          <span class="mu-slot-tag">${u.label}</span>
          <span class="mu-slot-name ${v?"exc":""}">${m.name}</span>
        `,p.addEventListener("click",()=>{this.selectedItemUid=c.uid,this.selectedCompareRingSlot=null,this.render()})}else p.innerHTML=`<span class="mu-slot-tag">${u.label}</span><span class="mu-list-sub">空</span>`;s.append(p)}if(n.append(s),e.append(n),this.lastKundunReveal){const u=document.createElement("div");u.className="mu-kundun-reveal",u.textContent=this.lastKundunReveal,e.append(u)}const a=this.findItemByUid(this.selectedItemUid);a&&e.append(this.buildItemDetailCard(a.item,a.equippedSlot));const o=document.createElement("div");o.className="mu-section";const r=Li(t.storagePagesUnlocked);o.innerHTML=`
      <div class="mu-section-title">
        <span>背包與擴充倉庫（${t.inventory.length}/${r}）</span>
        <button class="mu-btn sm secondary" id="btn-bag-auto-cfg">⚙ 拾取／賣出設定</button>
      </div>
    `,o.querySelector("#btn-bag-auto-cfg")?.addEventListener("click",()=>{this.autoConfigTab="loot_sell",this.open("auto_config")});const l=document.createElement("div");l.className="mu-bag-tabs";for(let u=0;u<3;u++){const c=u<t.storagePagesUnlocked,p=document.createElement("button");if(p.className=`mu-btn sm ${this.selectedBagPage===u?"":"secondary"}`,c)p.textContent=u===0?"主背包":`擴充倉 ${u}`,p.addEventListener("click",()=>{this.selectedBagPage=u,this.render()});else{const v=u===1?15e3:4e4;p.textContent=`🔓 擴充倉 ${u} (${v.toLocaleString()} Zen)`,p.addEventListener("click",()=>{if(t.zen<v){this.cb.onToast(`金幣不足（需 ${v.toLocaleString()} Zen）`,"danger");return}t.zen-=v,t.storagePagesUnlocked=Math.min(3,t.storagePagesUnlocked+1),this.selectedBagPage=u,this.world.markDirty(),this.cb.onToast(`成功解鎖擴充倉庫第 ${u} 頁！`,"gold"),this.render()})}l.append(p)}o.append(l);const d=document.createElement("div");d.className="mu-bag-grid";const f=this.selectedBagPage*24,h=t.inventory.slice(f,f+24);for(let u=0;u<24;u++){const c=h[u],p=document.createElement("div");if(c){const v=Re(c.templateId),m=c.excellentAffixes.length>0,g=v.category==="jewel"?"jewel":v.category==="skillbook"?"skillbook":v.category==="pet"?"pet":v.category==="material"?"material":"";p.className=`mu-slot-box ${m?"excellent":""} ${g} ${c.uid===this.selectedItemUid?"selected":""}`,p.innerHTML=`
          ${c.enhanceLevel>0?`<span class="mu-slot-enh">+${c.enhanceLevel}</span>`:""}
          <span class="mu-slot-name ${m?"exc":""}">${v.category==="skillbook"?"📖":""}${v.name}</span>
          ${c.quantity>1?`<span class="mu-slot-qty">x${c.quantity}</span>`:""}
        `,p.addEventListener("click",()=>{this.selectedItemUid=c.uid,this.selectedCompareRingSlot=null,this.render()})}else p.className="mu-slot-box",p.innerHTML='<span class="mu-list-sub">·</span>';d.append(p)}o.append(d),e.append(o)}buildItemDetailCard(e,t){const n=this.world.player,s=Re(e.templateId),a=Bs(e),o=yv(n,s),r=e.excellentAffixes.length>0,l=is(e.enhanceLevel),d=document.createElement("div"),f=!t&&!!s.slot,h=s.slot==="ring1"||s.slot==="ring2";let u=null;f&&(h&&this.selectedCompareRingSlot?u=this.selectedCompareRingSlot:u=Mv(n,e));const c=u?n.equipment[u]??null:null,p=f&&u?Sv(e,c,u,n.level):null;d.className=p?"mu-compare-layout":"mu-compare-single";const v=document.createElement("div");v.className=`mu-item-card ${r?"exc":""}`;const m=`${r?"卓越 ":""}${s.name}${e.enhanceLevel>0?` +${e.enhanceLevel}`:""}`,g=[];if(a.atkMax>0&&g.push(`物理攻擊力：${a.atkMin} ~ ${a.atkMax}`),a.magicPct>0&&g.push(`魔力增幅：+${a.magicPct}%`),a.defense>0&&g.push(`防禦力：+${a.defense}`),s.wingDmgPct&&(g.push(`${s.wingGen?`${s.wingGen}代光翼｜`:""}翅膀增傷：+${s.wingDmgPct+e.enhanceLevel*2}% ｜ 傷害吸收：+${s.wingAbsorbPct+Math.round(e.enhanceLevel*1.5)}%`),g.push("飛行資格：穿戴即解鎖「天空之城」與 3D 飛行姿態")),s.category==="pet"){const x=[];s.petDmgPct&&x.push(`傷害 +${s.petDmgPct}%`),s.petAbsorbPct&&x.push(`吸收 ${s.petAbsorbPct}% 傷害`),s.petMoveSpeedBonus&&x.push(`移動速度 +${s.petMoveSpeedBonus}`),s.petCanFlyIcarus&&x.push("可飛往天空之城"),g.push(`型態：${s.petMode==="mount"?"騎乘坐騎 (3D 坐騎)":"跟隨夥伴 (3D 隨行)"}`),g.push(`加成：${x.join(" ｜ ")}`),g.push("耐久度：永恆不損（不扣耐久、不消失）")}if((s.category==="weapon"||s.category==="armor"||s.category==="wings")&&g.push(`耐久度：${e.durability}/${e.maxDurability} ｜ 發光階梯：${l.label}`),s.category==="skillbook"){const x=Gr(n,e);x.skill&&g.push(`解鎖技能：【${x.skill.name}】（門檻簡化為等級 Lv.${x.skill.reqLevel}）`)}const _=p?`<span class="mu-power-badge ${p.powerDelta>0?"up":p.powerDelta<0?"down":"flat"}">預估戰力 ${p.powerDelta>0?`▲ +${p.powerDelta}`:p.powerDelta<0?`▼ ${p.powerDelta}`:"— 持平"}</span>`:s.slot?`<span class="mu-power-badge flat">戰力 ${Os(e,n.level)}</span>`:"";v.innerHTML=`
      <div class="mu-item-card-head">
        <div class="mu-item-card-title ${r?"exc":""}">${m}</div>
        ${_}
      </div>
      <div class="mu-item-origin-tag">${t?"✓ 目前身上穿戴中":f?"🎒 背包裝備（點擊下方穿戴可替換）":"🎒 背包物品"}</div>
      <div class="mu-pill-row">
        ${r?`<span class="mu-pill exc">${Kg(e.excellentAffixes.length)} (${e.excellentAffixes.length}詞條)</span>`:""}
        ${e.hasSkill?'<span class="mu-pill skill">★ 武器技能</span>':""}
        ${e.hasLuck?'<span class="mu-pill luck">★ 幸運 (暴擊+5% / 強化+25%)</span>':""}
        ${e.optionLevel>0?`<span class="mu-pill opt">★ 追加 +${e.optionLevel}</span>`:""}
      </div>
      ${g.map(x=>`<div>${x}</div>`).join("")}
      ${r?`<div class="mu-exc-list">${e.excellentAffixes.map(x=>`◆ ${Vg[x]?.label??x}`).join("<br>")}</div>`:""}
      <div class="${o.met?"mu-req-met":"mu-req-fail"}">
        ${o.met?"✓ 屬性與等級需求已達成":`✕ 需求未達：${o.missing.join("、")}`}
      </div>
      <div class="mu-list-sub">${s.description}</div>
    `;const y=document.createElement("div");if(y.className="mu-card-actions",s.category==="box"&&!t){const x=document.createElement("button");x.className="mu-btn sm gold-btn",x.textContent=`🎁 開啟【${s.name}】`,x.addEventListener("click",()=>{const M=Sx(n,e.uid);M.ok&&(this.lastKundunReveal=M.message,this.selectedItemUid=M.rewards[0]?.uid??null,An(this.world.worldEvents.phase3,"collect",1,n.level),this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(M.message,M.ok?"gold":"danger"),this.render()}),y.append(x)}if(s.category==="ticket"&&s.ticketFor&&!t){const x=document.createElement("button");x.className="mu-btn sm",x.textContent=s.ticketFor==="blood_castle"?"🏰 前往血色城堡入口":"🔥 前往惡魔廣場入口",x.addEventListener("click",()=>{this.eventsTab=s.ticketFor==="blood_castle"?"blood_castle":"devil_square",this.open("events")}),y.append(x)}if(s.category==="skillbook"&&!t){const x=Gr(n,e),M=document.createElement("button");M.className="mu-btn sm success",M.textContent=x.canLearn?`📖 點擊學習「${x.skill?.name??"技能"}」`:x.reason??"無法學習",M.disabled=!x.canLearn,M.addEventListener("click",()=>{const w=ex(n,e.uid);w.ok&&(this.selectedItemUid=null,this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(w.message,w.ok?"green":"danger"),this.render()}),y.append(M)}if(s.slot){if(t){const x=document.createElement("button");x.className="mu-btn sm secondary",x.textContent="卸下裝備",x.addEventListener("click",()=>{vt(n,e)?(delete n.equipment[t],this.world.recomputeStats(),this.world.markDirty(),this.render()):this.cb.onToast("背包已滿！","danger")}),y.append(x)}else{const x=document.createElement("button");x.className="mu-btn sm success",x.textContent="穿戴裝備",x.disabled=!o.met,x.addEventListener("click",()=>{const M=u??(s.slot==="ring1"&&n.equipment.ring1&&!n.equipment.ring2?"ring2":s.slot),w=n.equipment[M],b=n.inventory.findIndex(S=>S.uid===e.uid);b!==-1&&(n.inventory.splice(b,1),n.equipment[M]=e,w&&n.inventory.push(w),this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(`已裝備「${m}」`,"gold"),this.render())}),y.append(x)}if(s.category==="weapon"||s.category==="armor"||s.category==="wings"){const x=document.createElement("button");x.className="mu-btn sm",x.textContent=e.enhanceLevel>=9?"🔥 合成爐強化 (+10~+15)":"💎 前往強化",x.addEventListener("click",()=>{this.enhanceTargetUid=e.uid,e.enhanceLevel>=9?(this.chaosTab="enhance_high",this.open("chaos_goblin")):this.open("enhance")}),y.append(x)}}if(!t&&s.category!=="quest"){const x=ol(e),M=document.createElement("button");M.className="mu-btn sm danger",M.textContent=`販售 (+${x.toLocaleString()} Zen)`,M.addEventListener("click",()=>{const w=n.inventory.findIndex(b=>b.uid===e.uid);w!==-1&&(n.inventory.splice(w,1),n.zen+=x,this.selectedItemUid=null,this.world.markDirty(),this.cb.onToast(`已售出，獲得 ${x.toLocaleString()} Zen`,"gold"),this.render())}),y.append(M)}if(v.append(y),d.append(v),p&&u){const x=document.createElement("div"),M=p.equipped,w=!!(M&&M.excellentAffixes.length>0);x.className=`mu-item-card mu-item-compare-card ${w?"exc":""}`;const b=ws.find(C=>C.slot===u)?.label??u,S=M?Re(M.templateId):null,L=M&&S?`${w?"卓越 ":""}${S.name}${M.enhanceLevel>0?` +${M.enhanceLevel}`:""}`:"目前欄位未裝備",k=p.metrics.map(C=>{const B=C.delta>0?"up":C.delta<0?"down":"flat",H=C.delta>0?"▲ ":C.delta<0?"▼ ":"— ";return`
            <div class="mu-cmp-row">
              <span class="mu-cmp-label">${C.label}</span>
              <span class="mu-cmp-vals">${C.equippedDisplay} → <strong>${C.candidateDisplay}</strong></span>
              <span class="mu-cmp-delta ${B}">${H}${C.deltaText}</span>
            </div>
          `}).join(""),P=p.powerDelta>0?"up":p.powerDelta<0?"down":"flat",R=p.powerDelta>0?"▲ ":p.powerDelta<0?"▼ ":"— ",D=p.powerDelta>0?`+${p.powerDelta}`:`${p.powerDelta}`;x.innerHTML=`
        <div class="mu-item-card-head">
          <div class="mu-cmp-header-title">⚖️ 身上裝備對比（${b}）</div>
          ${h?`<div class="mu-ring-toggle">
                  <button type="button" class="mu-btn sm ${u==="ring1"?"":"secondary"}" data-ring-slot="ring1">左戒${n.equipment.ring1?"":"(空)"}</button>
                  <button type="button" class="mu-btn sm ${u==="ring2"?"":"secondary"}" data-ring-slot="ring2">右戒${n.equipment.ring2?"":"(空)"}</button>
                </div>`:""}
        </div>
        <div class="mu-cmp-equipped-name ${w?"exc":""}">
          ${M?`已裝備：${L}`:`目前【${b}】為空，穿戴可直接提升戰力`}
        </div>
        ${M?`<div class="mu-pill-row">
                ${w?`<span class="mu-pill exc">卓越 (${M.excellentAffixes.length}詞條)</span>`:""}
                ${M.hasSkill?'<span class="mu-pill skill">武器技能</span>':""}
                ${M.hasLuck?'<span class="mu-pill luck">幸運</span>':""}
                ${M.optionLevel>0?`<span class="mu-pill opt">追加 +${M.optionLevel}</span>`:""}
              </div>`:""}
        <div class="mu-cmp-grid">
          ${k}
          <div class="mu-cmp-row total">
            <span class="mu-cmp-label">預估戰力</span>
            <span class="mu-cmp-vals">${p.equippedPower} → <strong>${p.candidatePower}</strong></span>
            <span class="mu-cmp-delta ${P}">${R}${D}</span>
          </div>
        </div>
      `,h&&x.querySelectorAll("[data-ring-slot]").forEach(C=>{C.addEventListener("click",()=>{const B=C.getAttribute("data-ring-slot");this.selectedCompareRingSlot=B,this.render()})}),d.append(x)}return d}renderEnhance(e){const t=this.world.player,n=us(t),s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title"><span>持有寶石</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>
      <div class="mu-jewel-strip">
        <span class="mu-jewel-chip">祝福：${n.bless}</span>
        <span class="mu-jewel-chip">靈魂：${n.soul}</span>
        <span class="mu-jewel-chip">生命：${n.life}</span>
        <span class="mu-jewel-chip">瑪雅：${n.chaos}</span>
        <span class="mu-jewel-chip">創造：${n.creation}</span>
      </div>
    `,e.append(s);const a=[];for(const x of ws){const M=t.equipment[x.slot];if(!M)continue;const w=Re(M.templateId);(w.category==="weapon"||w.category==="armor"||w.category==="wings")&&a.push({item:M,tag:`已裝·${x.label}`})}for(const x of t.inventory){const M=Re(x.templateId);(M.category==="weapon"||M.category==="armor"||M.category==="wings")&&a.push({item:x,tag:"背包"})}const o=document.createElement("div");o.className="mu-section",o.innerHTML='<div class="mu-section-title"><span>選擇欲強化裝備</span></div>';const r=document.createElement("div");r.className="mu-bag-grid";for(const x of a){const M=Re(x.item.templateId),w=x.item.excellentAffixes.length>0,b=document.createElement("div");b.className=`mu-slot-box ${w?"excellent":""} ${x.item.uid===this.enhanceTargetUid?"selected":""}`,b.innerHTML=`
        <span class="mu-slot-enh">+${x.item.enhanceLevel}</span>
        <span class="mu-slot-tag">${x.tag}</span>
        <span class="mu-slot-name ${w?"exc":""}">${M.name}</span>
      `,b.addEventListener("click",()=>{this.enhanceTargetUid=x.item.uid,this.render()}),r.append(b)}o.append(r),e.append(o);const l=this.findItemByUid(this.enhanceTargetUid);if(!l)return;const d=l.item,f=Re(d.templateId),h=$r(t,d),u=xu(t,d),c=is(d.enhanceLevel),p=is(h.targetLevel),v=document.createElement("div");v.className="mu-section";const m=Object.entries(h.jewelsRequired).map(([x,M])=>`${{bless:"祝福寶石",soul:"靈魂寶石",chaos:"瑪雅寶石"}[x]??x} x${M}`).join(" + ");v.innerHTML=`
      <div class="mu-section-title">
        <span>${f.name} +${d.enhanceLevel} → +${h.targetLevel}</span>
        <span style="color:#38bdf8">${h.requiresGoblinForge?"🔥 合成爐高階強化":"💎 寶石直接強化"}</span>
      </div>
      <div class="mu-glow-bar">
        <span class="mu-glow-dot" style="background:${c.auraColor==="transparent"?"#475569":c.auraColor}"></span>
        <span>發光階梯：<strong>${c.label}</strong> → <strong style="color:#fde047">${p.label}</strong></span>
      </div>
      <div class="mu-derived-grid">
        <div class="mu-derived-cell"><span>基礎成功率</span><strong>${Math.round(h.baseRate*100)}%</strong></div>
        <div class="mu-derived-cell"><span>幸運加成</span><strong style="color:#38bdf8">+${Math.round(h.luckBonus*100)}%</strong></div>
        <div class="mu-derived-cell"><span>公開最終機率</span><strong style="color:#4ade80">${Math.round(h.finalRate*100)}%</strong></div>
        <div class="mu-derived-cell"><span>所需金幣</span><strong class="mu-zen-txt">${h.zenCost.toLocaleString()} Zen</strong></div>
      </div>
      <div style="font-size:11.5px;color:#cbd5e1">材料需求：${m||"已滿級"}</div>
      <div style="font-size:11.5px;color:#fbbf24">失敗規則：${h.failPenaltyText}</div>
    `;const g=document.createElement("div");g.className="mu-card-actions";const _=document.createElement("button");_.className="mu-btn",_.textContent=h.canEnhance?`⚡ 執行強化 (+${d.enhanceLevel} → +${h.targetLevel})`:h.reason??"無法強化",_.disabled=!h.canEnhance,_.addEventListener("click",()=>{const x=Jc(t,d);this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(x.message,x.success?"gold":"danger"),this.render()});const y=document.createElement("button");if(y.className="mu-btn secondary",y.textContent=u.canApply?`❤️ 生命寶石追加 (+${d.optionLevel}→+${u.nextOption} · ${Math.round(u.rate*100)}%)`:`追加 +${d.optionLevel} (${u.reason})`,y.disabled=!u.canApply,y.addEventListener("click",()=>{const x=vx(t,d);this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(x.message,x.success?"green":"danger"),this.render()}),g.append(_,y),h.requiresGoblinForge){const x=document.createElement("button");x.className="mu-btn sm",x.textContent="🔥 開啟瑪雅哥布林合成爐 (+10~+15 動畫)",x.addEventListener("click",()=>{this.chaosTab="enhance_high",this.open("chaos_goblin")}),g.append(x)}v.append(g),e.append(v)}renderChaosGoblin(e){const t=this.world.player,n=us(t),s=t.inventory.filter(h=>h.templateId==="mat_loch_feather").reduce((h,u)=>h+u.quantity,0),a=t.inventory.filter(h=>h.templateId==="mat_condor_feather").reduce((h,u)=>h+u.quantity,0),o=document.createElement("div");o.className=`mu-chaos-chamber ${this.chaosForgeState}`,o.innerHTML=`
      <div class="mu-chaos-vortex">
        <div class="mu-chaos-ring"></div>
        <div class="mu-chaos-ring inner"></div>
        <div class="mu-chaos-core">${this.chaosForgeState==="forging"?"⚡":this.chaosForgeState==="success"?"✨":this.chaosForgeState==="fail"?"💥":"🔥"}</div>
      </div>
      <div style="min-width:0;flex:1">
        <div style="font-size:13px;font-weight:800;color:#fef08a">
          瑪雅哥布林合成爐 · ${this.chaosForgeState==="forging"?"能量融合鍛造中...":this.chaosForgeState==="success"?"鍛造成功！":this.chaosForgeState==="fail"?"鍛造失敗":"固定配方 (機率全公開)"}
        </div>
        <div style="font-size:11px;color:#cbd5e1;line-height:1.4;margin-top:2px">${this.chaosForgeMessage}</div>
      </div>
    `,e.append(o);const r=document.createElement("div");r.className="mu-section",r.innerHTML=`
      <div class="mu-section-title">
        <span>持有寶石與羽毛材料</span>
        <span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span>
      </div>
      <div class="mu-jewel-strip">
        <span class="mu-jewel-chip">瑪雅:${n.chaos}</span>
        <span class="mu-jewel-chip">祝福:${n.bless}</span>
        <span class="mu-jewel-chip">靈魂:${n.soul}</span>
        <span class="mu-jewel-chip">生命:${n.life}</span>
        <span class="mu-jewel-chip">創造:${n.creation}</span>
        <span class="mu-jewel-chip" style="border-color:#38bdf8;color:#bae6fd">洛克之羽:${s}</span>
        <span class="mu-jewel-chip" style="border-color:#f59e0b;color:#fef08a">神鷹之羽:${a}</span>
      </div>
    `,e.append(r);const l=[{id:"chaos_weapon",label:"⚔️瑪雅武"},{id:"wings",label:"✨翅膀鏈"},{id:"enhance_high",label:"🔥+10~15"},{id:"pet",label:"🐾五寵物"},{id:"ticket",label:"🎫門票"}],d=document.createElement("div");d.className="mu-chaos-tabs";for(const h of l){const u=document.createElement("button");u.className=`mu-chaos-tab ${this.chaosTab===h.id?"active":""}`,u.textContent=h.label,u.addEventListener("click",()=>{this.chaosForgeState!=="forging"&&(this.chaosTab=h.id,this.render())}),d.append(u)}if(e.append(d),this.chaosTab==="enhance_high"){this.renderChaosHighEnhanceTab(e);return}if(this.chaosTab==="wings"){const h=document.createElement("div");h.className="mu-wing-chain-bar",h.innerHTML=`
        <span>瑪雅武器</span><span>→</span><span>一代翼</span><span>→</span><span>洛克羽·二代</span><span>→</span><span>神鷹羽·三代</span>
      `,e.append(h)}const f=fl.filter(h=>h.category===this.chaosTab);for(const h of f){const u=Wr(t,h.id),c=Re(u.outputTemplateId),p=document.createElement("div");p.className="mu-recipe-card";const v=c.category==="wings"?`增傷 +${c.wingDmgPct}% ｜ 傷害吸收 +${c.wingAbsorbPct}% ｜ 解鎖天空之城`:c.category==="pet"?[c.petDmgPct?`傷害+${c.petDmgPct}%`:"",c.petAbsorbPct?`吸收${c.petAbsorbPct}%`:"",c.petMoveSpeedBonus?`移速+${c.petMoveSpeedBonus}`:"",c.petCanFlyIcarus?"可飛天空之城":"","永不損毀"].filter(Boolean).join(" ｜ "):c.description;p.innerHTML=`
        <div class="mu-section-title">
          <span>${h.name}</span>
          <span style="color:#4ade80">公開機率 ${Math.round(u.publicSuccessRate*100)}%</span>
        </div>
        <div class="mu-list-sub">${h.subtitle}</div>
        <div style="font-size:11.5px;color:#fef08a">
          產出（依職業確定）：<strong>${u.outputName}</strong>
        </div>
        <div style="font-size:11px;color:#93c5fd">${v}</div>
        <div class="mu-mat-list">
          ${u.materialRows.map(g=>`<span class="mu-mat-pill ${g.met?"met":"miss"}">${g.label} ${g.have}/${g.needed}</span>`).join("")}
          <span class="mu-mat-pill ${t.zen>=u.zenCost?"met":"miss"}">${u.zenCost.toLocaleString()} Zen</span>
        </div>
        <div class="mu-list-sub" style="color:#fbbf24">${h.failPolicyText}</div>
      `;const m=document.createElement("button");m.className="mu-btn sm",m.textContent=this.chaosForgeState==="forging"?"⚡ 鍛造動畫進行中...":u.canCraft?`🔥 開始合成（${Math.round(u.publicSuccessRate*100)}% · ${u.zenCost.toLocaleString()} Zen）`:u.reason??"材料不足",m.disabled=!u.canCraft||this.chaosForgeState==="forging",m.addEventListener("click",()=>this.runAnimatedChaosCraft(h.id)),p.append(m),e.append(p)}}renderChaosHighEnhanceTab(e){const t=this.world.player,n=[];for(const c of ws){const p=t.equipment[c.slot];if(!p)continue;const v=Re(p.templateId);(v.category==="weapon"||v.category==="armor"||v.category==="wings")&&n.push({item:p,tag:`已裝·${c.label}`})}for(const c of t.inventory){const p=Re(c.templateId);(p.category==="weapon"||p.category==="armor"||p.category==="wings")&&n.push({item:c,tag:"背包"})}const s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title"><span>選擇 +9 以上裝備進爐強化 (+10～+15)</span></div>
      <div class="mu-list-sub">維持失敗降 1 階規則（絕不爆裝），幸運屬性額外 +25% 成功率。</div>
    `;const a=document.createElement("div");a.className="mu-bag-grid";for(const c of n){const p=Re(c.item.templateId),v=c.item.excellentAffixes.length>0,m=document.createElement("div");m.className=`mu-slot-box ${v?"excellent":""} ${c.item.uid===this.enhanceTargetUid?"selected":""}`,m.innerHTML=`
        <span class="mu-slot-enh">+${c.item.enhanceLevel}</span>
        <span class="mu-slot-tag">${c.tag}</span>
        <span class="mu-slot-name ${v?"exc":""}">${p.name}</span>
      `,m.addEventListener("click",()=>{this.enhanceTargetUid=c.item.uid,this.render()}),a.append(m)}s.append(a),e.append(s);const o=this.findItemByUid(this.enhanceTargetUid);if(!o)return;const r=o.item,l=Re(r.templateId),d=$r(t,r),f=document.createElement("div");f.className="mu-recipe-card";const h=Object.entries(d.jewelsRequired).map(([c,p])=>`${{bless:"祝福",soul:"靈魂",chaos:"瑪雅"}[c]??c} x${p}`).join(" + ");f.innerHTML=`
      <div class="mu-section-title">
        <span>${l.name} +${r.enhanceLevel} → +${d.targetLevel}</span>
        <span style="color:#4ade80">公開機率 ${Math.round(d.finalRate*100)}%</span>
      </div>
      <div class="mu-list-sub">
        基礎 ${Math.round(d.baseRate*100)}% ${d.luckBonus>0?`+ 幸運 ${Math.round(d.luckBonus*100)}%`:"（無幸運）"} ｜ 材料：${h||"已滿級"} ｜ 費用：${d.zenCost.toLocaleString()} Zen
      </div>
      <div class="mu-list-sub" style="color:#fbbf24">${d.failPenaltyText}</div>
    `;const u=document.createElement("button");u.className="mu-btn sm",u.textContent=this.chaosForgeState==="forging"?"⚡ 強化鍛造中...":d.canEnhance?`🔥 進爐強化 (+${r.enhanceLevel} → +${d.targetLevel})`:d.reason??"無法強化",u.disabled=!d.canEnhance||this.chaosForgeState==="forging",u.addEventListener("click",()=>{this.chaosForgeState!=="forging"&&(this.chaosForgeState="forging",this.chaosForgeMessage=`正在為「${l.name}」注入瑪雅能量強化至 +${d.targetLevel}...`,this.render(),window.setTimeout(()=>{const c=Jc(t,r);this.chaosForgeState=c.success?"success":"fail",this.chaosForgeMessage=c.message,this.world.recomputeStats(),this.world.triggerChaosForgeVfx(c.success),this.world.markDirty(),this.cb.onToast(c.message,c.success?"gold":"danger"),this.cb.onRefresh(),this.activeModal==="chaos_goblin"&&this.render()},650))}),f.append(u),e.append(f)}runAnimatedChaosCraft(e){if(this.chaosForgeState==="forging")return;const t=this.world.player,n=Wr(t,e);if(!n.canCraft){this.cb.onToast(n.reason??"無法合成","danger");return}this.chaosForgeState="forging",this.chaosForgeMessage=`瑪雅爐運轉中：正在鍛造【${n.outputName}】（公開機率 ${Math.round(n.publicSuccessRate*100)}%）...`,this.render(),window.setTimeout(()=>{const s=yx(t,e);this.chaosForgeState=s.success?"success":"fail",this.chaosForgeMessage=s.message,this.world.recomputeStats(),this.world.triggerChaosForgeVfx(s.success),this.world.markDirty(),this.cb.onToast(s.message,s.success?"gold":"danger"),this.cb.onRefresh(),this.activeModal==="chaos_goblin"&&this.render()},650)}buildMasterTreeWidget(){const e=this.world.player,t=e.masterBranches??{defense:0,skill:0,attack:0},n=document.createElement("div");n.style.display="flex",n.style.flexDirection="column",n.style.gap="6px",n.innerHTML=`
      <div class="mu-section-title">
        <span>👑 三轉大師技能樹 (Lv.${e.masterLevel})</span>
        <span style="color:#c084fc">可用大師點：${e.masterPoints}</span>
      </div>
    `;const s=document.createElement("div");s.className="mu-master-grid";const a=[{key:"defense",title:"🛡️ 防禦分支",effect:"每點 防+4% / 血+3%"},{key:"skill",title:"✨ 技能分支",effect:"每點 暴+2% / 卓+1.5%"},{key:"attack",title:"⚔️ 攻擊分支",effect:"每點 攻+4%"}];for(const o of a){const r=document.createElement("div");r.className="mu-master-card",r.innerHTML=`
        <strong>${o.title}</strong>
        <span style="color:#fde047;font-size:13px;font-weight:800">Lv.${t[o.key]}</span>
        <span class="mu-list-sub">${o.effect}</span>
      `;const l=document.createElement("button");l.className="mu-btn sm",l.textContent="+1 點",l.disabled=e.masterPoints<=0,l.addEventListener("click",()=>{E_(e,o.key)&&(this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(`大師天賦「${o.title}」提升至 Lv.${e.masterBranches[o.key]}！`,"gold"),this.render())}),r.append(l),s.append(r)}return n.append(s),n}renderTeleport(e){const t=this.world.player,n=rl(t),s=ou(t),a=document.createElement("div");a.className="mu-section",a.innerHTML=`
      <div class="mu-section-title"><span>六大奇蹟地圖傳送</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>
      <div class="mu-list-sub">高等打低等怪將觸發經驗衰減，請隨等級推進前往高階地圖！</div>
    `;for(const o of dv){const r=cn[o],l=this.world.canEnterMap(o,!0),d=t.mapId===o,f=document.createElement("div");f.className="mu-list-row";const h=r.requiresWings?n?t.equipment.wings?" · ✓ 已裝備翅膀可飛行":` · ✓ 騎乘${s?.name??"恐龍獸"}可飛行`:" · ✕ 需裝備翅膀或恐龍獸":"";f.innerHTML=`
        <div class="mu-list-info">
          <strong>${r.name} ${d?"(目前所在)":""}</strong>
          <span class="mu-list-sub">${r.subtitle}</span>
          <span class="mu-list-sub">
            傳送門檻：Lv.${r.warpReqLevel} · 費用：${r.warpCost.toLocaleString()} Zen${h}
          </span>
        </div>
      `;const u=document.createElement("button");u.className=`mu-btn sm ${d?"secondary":""}`,u.textContent=d?"所在中":"傳送",u.disabled=d||!l.ok,u.addEventListener("click",()=>{this.world.changeMap(o,{viaWarp:!0}).ok&&this.close()}),f.append(u),a.append(f)}e.append(a)}renderShop(e){const t=this.world.player,n=document.createElement("div");n.className="mu-section",n.innerHTML=`<div class="mu-section-title"><span>鐵匠修理與快速清理</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>`;const s=document.createElement("div");s.className="mu-card-actions";const a=document.createElement("button");a.className="mu-btn sm success",a.textContent="🔧 一鍵全修裝備 (200 Zen)",a.addEventListener("click",()=>{if(t.zen<200){this.cb.onToast("金幣不足！","danger");return}t.zen-=200;for(const l of Object.values(t.equipment))l&&(l.durability=l.maxDurability);this.world.markDirty(),this.cb.onToast("全身裝備耐久度已完全修復！","green"),this.render()});const o=document.createElement("button");o.className="mu-btn sm secondary",o.textContent="💰 一鍵賣出非卓越普通裝備",o.addEventListener("click",()=>{let l=0,d=0;for(let f=t.inventory.length-1;f>=0;f--){const h=t.inventory[f],u=Re(h.templateId);(u.category==="weapon"||u.category==="armor")&&h.excellentAffixes.length===0&&h.enhanceLevel===0&&!h.hasLuck&&(l+=Math.max(30,Math.round(u.buyPrice*.35)),d+=1,t.inventory.splice(f,1))}d>0?(t.zen+=l,this.world.markDirty(),this.cb.onToast(`已售出 ${d} 件普通裝備，獲得 ${l.toLocaleString()} Zen`,"gold"),this.render()):this.cb.onToast("沒有可一鍵售出的普通白裝。","info")}),s.append(a,o),n.append(s),e.append(n);const r=document.createElement("div");r.className="mu-section",r.innerHTML='<div class="mu-section-title"><span>城鎮商店商品</span></div>';for(const l of sv(t.classId)){const d=document.createElement("div");d.className="mu-list-row",d.innerHTML=`
        <div class="mu-list-info">
          <strong>${l.name}</strong>
          <span class="mu-list-sub">${l.description}</span>
          <span class="mu-zen-txt" style="font-size:11px">${l.buyPrice.toLocaleString()} Zen</span>
        </div>
      `;const f=document.createElement("button");f.className="mu-btn sm",f.textContent=l.category==="potion"?"買 x10":"購買";const h=l.category==="potion"?10:1,u=l.buyPrice*h;f.disabled=t.zen<u,f.addEventListener("click",()=>{if(t.zen<u)return;const c=Be(l.id,{quantity:h,hasLuck:l.category==="wings"||l.category==="weapon",hasSkill:!!l.weaponSkillId});if(!vt(t,c)){this.cb.onToast("背包已滿！","danger");return}t.zen-=u,this.world.markDirty(),this.cb.onToast(`已購買 ${l.name}${h>1?` x${h}`:""}`,"gold"),this.render()}),d.append(f),r.append(d)}e.append(r)}renderBigMinimap(e){const t=document.createElement("div");t.className="mu-list-sub",t.textContent="點擊地圖任意位置即可自動尋路前往（綠點：自己｜紅點：怪物｜橘點：首領｜金方塊：NPC｜藍菱形：傳送門）";const n=document.createElement("canvas");n.className="mu-big-minimap",n.width=440,n.height=340,qr(n,this.world,!0),n.addEventListener("click",o=>{const r=n.getBoundingClientRect(),l=(o.clientX-r.left)/r.width,d=(o.clientY-r.top)/r.height,f=l*this.world.map.width,h=d*this.world.map.height;this.world.setMoveTarget(f,h),this.cb.onToast(`開始自動尋路至 (${Math.round(f)}, ${Math.round(h)})`,"info"),this.close()}),this.bigMinimapCanvas=n;const s=document.createElement("div");s.className="mu-section",s.innerHTML='<div class="mu-section-title"><span>快速前往刷怪點 (Spot)</span></div>';const a=document.createElement("div");a.className="mu-card-actions";for(const o of this.world.map.spots){const r=document.createElement("button");r.className=`mu-btn sm ${o.isBossSpot?"danger":"secondary"}`,r.textContent=`${o.isBossSpot?"👑 ":""}${o.name}`,r.addEventListener("click",()=>{this.world.setMoveTarget(o.x,o.y),this.cb.onToast(`前往刷怪點：${o.name}`,"gold"),this.close()}),a.append(r)}s.append(a),e.append(t,n,s)}renderPriestess(e){const t=this.world.player,n=$a(t),s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title">
        <span>目前職業：${Ai(t.classId,t.jobTier)} (Lv.${t.level})</span>
        ${n.tokensRequired>0?`<span style="color:#fde047">信物 ${n.tokensHave}/${n.tokensRequired}</span>`:""}
      </div>
      <div style="font-size:13px;line-height:1.5">${n.summary}</div>
      <div class="mu-list-sub">
        轉職規則：劍士/法師/弓箭手於 Lv.150 二轉（贈 +20 屬性點與二轉專屬奧義書）、Lv.400 三轉大師（贈 +40 屬性點與三分支大師技能樹）；魔劍士/聖導師無二轉，Lv.400 直接三轉大師。
      </div>
    `;const a=document.createElement("div");if(a.className="mu-card-actions",n.canAccept){const o=document.createElement("button");o.className="mu-btn",o.textContent=`📜 接取轉職任務（目標：${n.targetName}）`,o.addEventListener("click",()=>{const r=M_(t);this.world.markDirty(),this.cb.onToast(r.message,r.ok?"gold":"danger"),this.render()}),a.append(o)}if(n.canComplete){const o=document.createElement("button");o.className="mu-btn success",o.textContent=`✨ 交付信物完成轉職（晉升 ${n.targetName}）`,o.addEventListener("click",()=>{const r=w_(t);r.ok&&(this.world.recomputeStats(),this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(r.message,r.ok?"gold":"danger"),this.render()}),a.append(o)}s.append(a),t.jobTier>=2&&s.append(this.buildMasterTreeWidget()),e.append(s)}renderEventsCenter(e){const t=this.world.player,n=Date.now(),s=this.world.worldEvents,a=s.phase3;Hs(a,t.level,n);const o=document.createElement("div");o.className="mu-events-tabs";const r=[{id:"hotspots",label:"🐉 黃金/BOSS"},{id:"daily",label:"📜 每日任務"},{id:"blood_castle",label:"🏰 血色城堡"},{id:"devil_square",label:"🔥 惡魔廣場"},{id:"chaos_castle",label:"💀 混沌城堡"},{id:"illusion_temple",label:"🏛️ 幻影寺院"}];for(const h of r){const u=document.createElement("button");u.className=`mu-btn sm ${this.eventsTab===h.id?"":"secondary"}`,u.textContent=h.label,u.addEventListener("click",()=>{this.eventsTab=h.id,this.render()}),o.append(u)}if(e.append(o),this.eventsTab==="hotspots"){const h=s.getHudSummary(n),u=document.createElement("div");u.className="mu-section",u.innerHTML=`
        <div class="mu-section-title">
          <span>🐉 黃金怪入侵（Golden Invasion）</span>
          <span class="mu-zen-txt">${h.goldenActive?`進行中 · 剩餘 ${h.goldenRemainingAlive} 隻 (${an(h.goldenRemainingMs)})`:`下次倒數 ${an(h.goldenNextInMs)}`}</span>
        </div>
        <div class="mu-list-sub">
          定時於多個開放地圖刷新黃金哥布林／黃金泰坦／黃金龍／黃金蜥蜴王／黃金破壞騎士，擊殺必掉「昆頓寶盒 +1~+5」！
        </div>
      `;const c=document.createElement("div");c.className="mu-card-actions";const p=document.createElement("button");if(p.className="mu-btn sm gold-btn",p.textContent=h.goldenActive?"🔄 刷新新一輪黃金入侵":"⚡ 立即觸發黃金怪入侵",p.addEventListener("click",()=>{this.world.triggerGoldenInvasionNow(),this.cb.onRefresh(),this.render()}),c.append(p),u.append(c),s.goldenInvasionActive&&s.goldenHotspots.length>0)for(const m of s.goldenHotspots){const g=cn[m.blueprint.mapId].name,_=document.createElement("div");_.className="mu-list-row",_.innerHTML=`
            <div class="mu-list-info">
              <strong style="color:${m.alive?"#fde047":"#64748b"}">
                ★ ${m.blueprint.spotName} · 昆頓寶盒 +${m.blueprint.boxTier}
              </strong>
              <span class="mu-list-sub">地圖：${g} ｜ 狀態：${m.alive?"✨ 存活中（可獵殺）":"✓ 已擊殺"}</span>
            </div>
          `;const y=document.createElement("button");y.className=`mu-btn sm ${m.alive?"success":"secondary"}`,y.textContent=m.alive?"前往獵殺":"已清除",y.disabled=!m.alive,y.addEventListener("click",()=>{this.world.navigateToHotspot(m.blueprint.mapId,m.blueprint.x,m.blueprint.y).ok&&this.close()}),_.append(y),u.append(_)}e.append(u);const v=document.createElement("div");v.className="mu-section",v.innerHTML=`
        <div class="mu-section-title">
          <span>👑 世界 BOSS 定時刷新（30–60 分鐘標準週期）</span>
        </div>
        <div class="mu-list-sub">
          單人版支援自動週期倒數與手動立即召喚，擊殺必掉高階「昆頓寶盒」與創造寶石／合成羽毛！
        </div>
      `;for(const m of Cn){const g=s.getWorldBossState(m.id),_=!!g?.active,y=_?0:Math.max(0,(g?.nextSpawnAt??n)-n),x=Math.round(m.respawnCycleMs/6e4),M=cn[m.mapId].name,w=document.createElement("div");w.className="mu-list-row",w.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:${_?"#fda4af":"#f8fafc"}">
              ☠ ${m.name} <span class="mu-pill ${_?"danger":"opt"}">${_?"已降臨！":`倒數 ${an(y)}`}</span>
            </strong>
            <span class="mu-list-sub">地點：${M} ｜ 建議 Lv.${m.recommendedLevel}+ ｜ 週期 ${x} 分鐘 ｜ 絕招：${m.signatureSkillName}</span>
            <span class="mu-list-sub">必掉：🎁 昆頓寶盒 +${m.boxTier} ＋ 高階寶石／羽毛</span>
          </div>
        `;const b=document.createElement("div");if(b.style.display="flex",b.style.flexDirection="column",b.style.gap="4px",_){const S=document.createElement("button");S.className="mu-btn sm danger",S.textContent="前往討伐",S.addEventListener("click",()=>{this.world.navigateToHotspot(m.mapId,m.x,m.y).ok&&this.close()}),b.append(S)}else{const S=document.createElement("button");S.className="mu-btn sm gold-btn",S.textContent="立即召喚",S.addEventListener("click",()=>{this.world.triggerWorldBossNow(m.id),this.cb.onRefresh(),this.render()}),b.append(S)}w.append(b),v.append(w)}e.append(v);return}if(this.eventsTab==="daily"){const h=I_(n),u=document.createElement("div");u.className="mu-section",u.innerHTML=`
        <div class="mu-section-title">
          <span>📜 每日任務（三大類自動生成）</span>
          <span class="mu-zen-txt">🌙 午夜重置 ${an(h)}</span>
        </div>
        <div class="mu-list-sub">
          任務日期：${a.dailyQuestsDate??"-"}（跨午夜 00:00 自動重置並透過 LocalStorage 保存進度）
        </div>
      `;const c={kill:{text:"⚔️ 殺怪",color:"#f87171"},event:{text:"🌟 清活動",color:"#fbbf24"},collect:{text:"🎒 收集",color:"#38bdf8"}};for(const p of a.dailyQuests??[]){const v=c[p.category]??{text:p.category,color:"#cbd5e1"},m=Math.min(100,Math.round(p.progress/Math.max(1,p.target)*100)),g=p.progress>=p.target,_=p.rewardItemId?Re(p.rewardItemId).name:"",y=document.createElement("div");y.className="mu-dq-card",y.innerHTML=`
          <div class="mu-dq-head">
            <span class="mu-dq-cat" style="border-color:${v.color};color:${v.color}">${v.text}</span>
            <strong>${p.title}</strong>
            <span class="mu-dq-count">${p.progress}/${p.target}</span>
          </div>
          <div class="mu-list-sub">${p.description}</div>
          <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${m}%"></div></div>
          <div class="mu-dq-foot">
            <span class="mu-list-sub">獎勵：+${p.rewardExp.toLocaleString()} EXP · +${p.rewardZen.toLocaleString()} Zen${_?` · ${_}×${p.rewardItemQty??1}`:""}</span>
          </div>
        `;const x=document.createElement("button");x.className=`mu-btn sm ${p.claimed?"secondary":g?"success":"secondary"}`,x.textContent=p.claimed?"✓ 已領取":g?"🎁 領取獎勵":"進行中",x.disabled=p.claimed||!g,x.addEventListener("click",()=>{const M=L_(t,a,p.id,Date.now());M.ok&&(M.levelsGained>0&&this.world.recomputeStats(),this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(M.message,M.ok?"gold":"danger"),this.render()}),y.querySelector(".mu-dq-foot").append(x),u.append(y)}e.append(u);return}if(this.eventsTab==="blood_castle"){const h=document.createElement("div");h.className="mu-section",h.innerHTML=`
        <div class="mu-section-title">
          <span>🏰 血色城堡（原版四段目標鏈 3D 副本）</span>
          <span class="mu-zen-txt">最高通關：${a.bloodCastleTierCleared} 階</span>
        </div>
        <div class="mu-bc-chain">
          <span>① 破血色城門</span> → <span>② 清城內魔物</span> → <span>③ 碎水晶雕像</span> → <span>④ 交回大天使武器</span>
        </div>
        <div class="mu-list-sub">
          需持有對應階級「透明披風」（可由瑪雅合成爐鍛造或打怪掉落），限時內交回大天使武器即可領取大量經驗、寶石與昆頓寶盒！
        </div>
      `;const u=document.createElement("div");u.className="mu-card-actions";const c=document.createElement("button");c.className="mu-btn sm secondary",c.textContent="🔥 前往合成爐鍛造透明披風",c.addEventListener("click",()=>{this.chaosTab="ticket",this.open("chaos_goblin")}),u.append(c),h.append(u);for(const p of zr){const v=Yc(t,"blood_castle",p.tier),m=v>0&&t.level>=p.reqLevel&&!this.world.isInInstance(),g=document.createElement("div");g.className="mu-list-row",g.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:#fda4af">${p.label} <span class="mu-list-sub">(Lv.${p.reqLevel}+)</span></strong>
            <span class="mu-list-sub">門票：透明披風 +${p.tier}（持有 ${v} 張）</span>
            <span class="mu-list-sub">獎勵：${p.rewardExp.toLocaleString()} EXP · 寶石×${p.rewardJewels+1} · 🎁 昆頓寶盒 +${p.rewardBoxTier}</span>
          </div>
        `;const _=document.createElement("button");_.className=`mu-btn sm ${m?"danger":"secondary"}`,_.textContent=m?"⚔️ 進入副本":v<=0?"缺門票":`需 Lv.${p.reqLevel}`,_.disabled=!m,_.addEventListener("click",()=>{this.world.enterBloodCastle(p.tier).ok&&this.close()}),g.append(_),h.append(g)}e.append(h);return}if(this.eventsTab==="chaos_castle"){const h=this.world.phase4,u=document.createElement("div");u.className="mu-section",u.innerHTML=`
        <div class="mu-section-title">
          <span>💀 混沌城堡（Chaos Castle・簡化版）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-arena-banner chaos">
          <strong>🌋 空中高台多方混戰 ＋ 地板崩落縮圈機制</strong>
          <div class="mu-list-sub" style="margin-top:4px">
            • 單人混戰對抗 5 名【本機模擬】AI 勇者與 6 隻混沌魔物，彼此無陣營各自為戰！<br/>
            • 隨倒數外圈石板將發紅震動警示（6秒），接著實體崩塌墜落深淵，迫使向中心核心收縮！<br/>
            • 累積奪冠：<strong>${h.chaosCastleWins} 次</strong>${h.chaosCastleBestRank?` ｜ 最佳名次：第 ${h.chaosCastleBestRank} 名`:""}<br/>
            • 獎勵：大量經驗、祝福／靈魂／創造寶石、奪冠必掉 🎁 昆頓寶盒！
          </div>
        </div>
        <div class="mu-list-sub">
          ※ 與「幻影寺院 3v3 奪旗」為兩個完全獨立的競技活動，混沌城堡主打「個人大逃殺＋縮圈崩塌」。
        </div>
      `;const c=document.createElement("div");c.className="mu-card-actions";const p=document.createElement("button");p.className="mu-btn danger",p.id="btn-enter-chaos-castle",p.textContent=this.world.isInInstance()?"目前已在活動副本中":"💀 立即進入混沌城堡（免門票・本機模擬）",p.disabled=this.world.isInInstance(),p.addEventListener("click",()=>{this.world.enterChaosCastle().ok&&this.close()}),c.append(p),u.append(c),e.append(u);return}if(this.eventsTab==="illusion_temple"){const h=this.world.phase4,u=document.createElement("div");u.className="mu-section",u.innerHTML=`
        <div class="mu-section-title">
          <span>🏛️ 幻影寺院（Illusion Temple・簡化版）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-arena-banner temple">
          <strong>⚔️ 3v3 雙陣營奪旗運送聖物（聖光藍方 vs 暗影紅方）</strong>
          <div class="mu-list-sub" style="margin-top:4px">
            • 藍方（玩家＋2 名本機模擬友方 AI）對決紅方（3 名本機模擬敵方 AI），全場 3v3 團戰！<br/>
            • 搶奪中央祭壇的「👑 黃金聖物」並護送回左側「🛡️ 聖光藍方祭壇」即可得 1 分（先達 3 分勝利）！<br/>
            • 累積勝場：<strong>${h.illusionTempleWins} 勝</strong> ｜ 累積達陣得分：<strong>${h.illusionTempleGoalsTotal??0} 分</strong><br/>
            • 獎勵：大量經驗、靈魂／生命寶石、勝利必掉 🎁 昆頓寶盒！
          </div>
        </div>
        <div class="mu-list-sub">
          ※ 注意：幻影寺院為「3v3 雙陣營奪旗運送聖物」，與混沌城堡之「個人混戰縮圈」完全獨立！
        </div>
      `;const c=document.createElement("div");c.className="mu-card-actions";const p=document.createElement("button");p.className="mu-btn",p.id="btn-enter-illusion-temple",p.textContent=this.world.isInInstance()?"目前已在活動副本中":"🏛️ 立即進入幻影寺院 3v3（免門票・本機模擬）",p.disabled=this.world.isInInstance(),p.addEventListener("click",()=>{this.world.enterIllusionTemple().ok&&this.close()}),c.append(p),u.append(c),e.append(u);return}const l=document.createElement("div");l.className="mu-section",l.innerHTML=`
      <div class="mu-section-title">
        <span>🔥 惡魔廣場（限時多波次積分 3D 副本）</span>
        <span class="mu-zen-txt">最高紀錄：${a.devilSquareBestScore.toLocaleString()} 分${a.devilSquareBestRank?` (#${a.devilSquareBestRank})`:""}</span>
      </div>
      <div class="mu-list-sub">
        於 3D 惡魔祭壇抵禦 4 波湧入魔物並累積擊殺積分！結算與 AI 競爭者進行排名比拚（<strong>本機模擬排名，非真人連線</strong>），前兩名加贈昆頓寶盒！
      </div>
    `;const d=document.createElement("div");d.className="mu-card-actions";const f=document.createElement("button");f.className="mu-btn sm secondary",f.textContent="🔥 前往合成爐鍛造惡魔廣場通行證",f.addEventListener("click",()=>{this.chaosTab="ticket",this.open("chaos_goblin")}),d.append(f),l.append(d);for(const h of Hr){const u=Yc(t,"devil_square",h.tier),c=u>0&&t.level>=h.reqLevel&&!this.world.isInInstance(),p=document.createElement("div");p.className="mu-list-row",p.innerHTML=`
        <div class="mu-list-info">
          <strong style="color:#e9d5ff">${h.label} <span class="mu-list-sub">(Lv.${h.reqLevel}+)</span></strong>
          <span class="mu-list-sub">門票：惡魔廣場通行證 +${h.tier}（持有 ${u} 張）</span>
          <span class="mu-list-sub">獎勵：${h.rewardExp.toLocaleString()} EXP · 寶石 · 前二名 🎁 昆頓寶盒 +${h.rewardBoxTier}</span>
        </div>
      `;const v=document.createElement("button");v.className=`mu-btn sm ${c?"":"secondary"}`,v.textContent=c?"🔥 進入廣場":u<=0?"缺門票":`需 Lv.${h.reqLevel}`,v.disabled=!c,v.addEventListener("click",()=>{this.world.enterDevilSquare(h.tier).ok&&this.close()}),p.append(v),l.append(p)}e.append(l)}renderInstanceResult(e){const t=this.instanceResult??this.world.lastInstanceSummary;if(!t){e.innerHTML='<div class="mu-section">尚無副本結算紀錄。</div>';return}const n=document.createElement("div");if(n.className="mu-section",n.innerHTML=`
      <div class="mu-result-hero ${t.victory?"victory":"defeat"}">
        <div class="mu-result-title">${t.title}</div>
        <div class="mu-list-sub">${t.subtitle}</div>
      </div>
      <div class="mu-result-rewards">
        <div>✨ 獲得經驗：<strong>+${t.expGained.toLocaleString()} EXP</strong>${t.levelsGained>0?` (連升 ${t.levelsGained} 級！)`:""}</div>
        <div>🪙 獲得金幣：<strong>+${t.zenGained.toLocaleString()} Zen</strong></div>
        ${t.itemsGranted.length>0?`<div>🎁 獲得道具：<strong>${t.itemsGranted.join("、")}</strong></div>`:""}
      </div>
    `,t.arenaStats&&t.arenaStats.length>0){const r=document.createElement("div");r.className="mu-rank-table",r.innerHTML=`
        <div class="mu-section-title">
          <span>📊 競技活動戰績統計</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
      `;for(const l of t.arenaStats){const d=document.createElement("div");d.className="mu-rank-row",d.innerHTML=`<span>${l.label}</span><strong style="color:#fde047">${l.value}</strong>`,r.append(d)}n.append(r)}if(t.rankings&&t.rankings.length>0){const r=document.createElement("div");r.className="mu-rank-table",r.innerHTML=`
        <div class="mu-section-title">
          <span>🏅 惡魔廣場積分排行榜</span>
          <span class="mu-marquee-tag">【本機模擬排名】</span>
        </div>
      `;for(const l of t.rankings){const d=document.createElement("div");d.className=`mu-rank-row ${l.isPlayer?"me":""}`,d.innerHTML=`
          <span class="mu-rank-num">#${l.rank}</span>
          <span class="mu-rank-name">${l.name} <small>(${l.classLabel})</small></span>
          <strong class="mu-rank-score">${l.score.toLocaleString()} 分</strong>
        `,r.append(d)}n.append(r)}const s=document.createElement("div");s.className="mu-card-actions";const a=document.createElement("button");a.className="mu-btn sm gold-btn",a.textContent="🎒 開啟背包查看寶盒/獎勵",a.addEventListener("click",()=>this.open("inventory"));const o=document.createElement("button");o.className="mu-btn sm success",o.textContent="確認返回",o.addEventListener("click",()=>this.close()),s.append(a,o),n.append(s),e.append(n)}renderSocialHub(e){const t=this.world.phase4,n=document.createElement("div");n.className="mu-sim-disclaimer",n.innerHTML="<strong>🤖【本機模擬社交說明】</strong>本頁所有組隊隊友、公會成員、PK 紅名展示與聊天頻道皆為<strong>本機 AI 模擬</strong>，不假裝真人連線。",e.append(n);const s=document.createElement("div");s.className="mu-social-tabs";const a=[{id:"party",label:`🤝 AI組隊 (${1+t.aiPartyMembers.length}/5)`},{id:"guild",label:`🏰 公會${t.guild?` Lv.${t.guild.level}`:""}`},{id:"pk_chat",label:"⚔️ PK展示 / 聊天"}];for(const o of a){const r=document.createElement("button");r.className=`mu-btn sm ${this.socialTab===o.id?"":"secondary"}`,r.textContent=o.label,r.addEventListener("click",()=>{this.socialTab=o.id,this.render()}),s.append(r)}if(e.append(s),this.socialTab==="party"){this.renderSocialPartyTab(e);return}if(this.socialTab==="guild"){this.renderSocialGuildTab(e);return}this.renderSocialPkChatTab(e)}renderSocialPartyTab(e){const t=this.world.player,n=this.world.phase4,s=this.world.getPartyExpBonus(),a=document.createElement("div");a.className="mu-section",a.innerHTML=`
      <div class="mu-section-title">
        <span>🤝 5 人小隊狀態（本機 AI 模擬隊友）</span>
        <span style="color:#4ade80;font-weight:800">總經驗 +${s.totalBonusPct}%</span>
      </div>
      <div class="mu-synergy-box">
        <div>👥 隊伍人數：<strong>${s.partySize} / 5 人</strong>（人數加成 +${s.sizeBonusPct}%）</div>
        <div>✨ 職業搭配：<strong>${s.distinctClassCount} 種不同職業</strong>（${s.synergyLabel}）</div>
        <div class="mu-list-sub">
          ※ 已招募的 AI 隊友會直接現身於 3D 場景跟隨作戰、施放各職業招牌技，智弓隊友將自動施放治療／攻擊／防禦之光！
        </div>
      </div>
    `;const o=document.createElement("div");o.className="mu-card-actions";const r=document.createElement("button");r.className="mu-btn sm gold-btn",r.id="btn-autofill-party",r.textContent="⚡ 一鍵組滿五職業黃金小隊 (+64% EXP)",r.disabled=n.aiPartyMembers.length>=ii,r.addEventListener("click",()=>{this.world.autoFillAiParty(),this.cb.onRefresh(),this.render()}),o.append(r),a.append(o);const l=document.createElement("div");l.className="mu-list-row",l.innerHTML=`
      <div class="mu-list-info">
        <strong style="color:#4ade80">👑 ${t.name}（隊長・自己）</strong>
        <span class="mu-list-sub">職業：${Ai(t.classId,t.jobTier)} · Lv.${t.level}</span>
      </div>
      <span class="mu-pill exc">隊長</span>
    `,a.append(l);for(const f of n.aiPartyMembers){const h=gt[f.classId].names[0],u=document.createElement("div");u.className="mu-list-row",u.innerHTML=`
        <div class="mu-list-info">
          <strong style="color:#7dd3fc">${f.name} <span class="mu-marquee-tag">[本機模擬]</span></strong>
          <span class="mu-list-sub">${h} · Lv.${t.level} · ${f.roleTag??"AI 模擬隊友"}</span>
        </div>
      `;const c=document.createElement("button");c.className="mu-btn sm danger",c.textContent="請離",c.addEventListener("click",()=>{this.world.dismissAiMember(f.id),this.cb.onRefresh(),this.render()}),u.append(c),a.append(u)}e.append(a);const d=document.createElement("div");d.className="mu-section",d.innerHTML=`
      <div class="mu-section-title">
        <span>📋 招募本機 AI 模擬隊友（覆蓋五大職業）</span>
        <span class="mu-list-sub">${n.aiPartyMembers.length}/${ii} 名</span>
      </div>
    `;for(const f of ds){const h=n.aiPartyMembers.some(v=>v.id===f.id),u=gt[f.classId],c=document.createElement("div");c.className="mu-list-row",c.innerHTML=`
        <div class="mu-list-info">
          <strong>${f.name} <span class="mu-pill opt">${u.names[0]}</span> <span class="mu-list-sub">[本機模擬]</span></strong>
          <span class="mu-list-sub" style="color:#fde68a">${f.roleTag}</span>
          <span class="mu-list-sub">${f.description}</span>
        </div>
      `;const p=document.createElement("button");p.className=`mu-btn sm ${h?"secondary":"success"}`,p.textContent=h?"✓ 已入隊":"招募",p.disabled=h||n.aiPartyMembers.length>=ii,p.addEventListener("click",()=>{this.world.recruitAiMember(f.id),this.cb.onRefresh(),this.render()}),c.append(p),d.append(c)}e.append(d)}renderSocialGuildTab(e){const t=this.world.player,n=this.world.phase4;if(n.guild){const a=n.guild;Ws(a);const o=mu(a.level),r=Math.min(100,Math.round(a.exp/Math.max(1,o)*100)),l=gu(a),d=document.createElement("div");d.className="mu-section",d.innerHTML=`
        <div class="mu-section-title">
          <span>🏰 ${a.name} <span class="mu-pill exc">Lv.${a.level}</span></span>
          <span class="mu-zen-txt">個人貢獻：${a.contribution}</span>
        </div>
        <div class="mu-list-sub">${a.motto}</div>
        <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${r}%"></div></div>
        <div class="mu-list-sub">公會經驗：${a.exp}/${o} ｜ ${l.summary}</div>
      `;const f=document.createElement("div");f.className="mu-card-actions";const h=document.createElement("button");h.className="mu-btn sm gold-btn",h.id="btn-guild-donate",h.textContent=`💰 捐獻 ${Is.toLocaleString()} Zen (+${Cs} 貢獻)`,h.disabled=t.zen<Is,h.addEventListener("click",()=>{const v=z_(n,t);v.ok&&(this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(v.message,v.ok?"gold":"danger"),this.render()});const u=document.createElement("button");u.className="mu-btn sm secondary",u.textContent="退出公會",u.addEventListener("click",()=>{const v=O_(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(v.message,"info"),this.render()}),f.append(h,u),d.append(f),e.append(d);const c=document.createElement("div");c.className="mu-section",c.innerHTML=`
        <div class="mu-section-title">
          <span>📜 公會每日／每週任務</span>
          <span class="mu-list-sub">完成領取貢獻、金幣與寶石</span>
        </div>
      `;for(const v of a.quests){const m=Math.min(100,Math.round(v.progress/Math.max(1,v.target)*100)),g=v.progress>=v.target,_=v.rewardItemId?` · ${Re(v.rewardItemId).name}×${v.rewardItemQty??1}`:"",y=document.createElement("div");y.className="mu-dq-card",y.innerHTML=`
          <div class="mu-dq-head">
            <span class="mu-dq-cat" style="border-color:${v.period==="daily"?"#38bdf8":"#c084fc"};color:${v.period==="daily"?"#7dd3fc":"#e9d5ff"}">
              ${v.period==="daily"?"每日":"每週"}
            </span>
            <strong>${v.title}</strong>
            <span class="mu-dq-count">${v.progress}/${v.target}</span>
          </div>
          <div class="mu-list-sub">${v.description}</div>
          <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${m}%"></div></div>
          <div class="mu-dq-foot">
            <span class="mu-list-sub">獎勵：貢獻 +${v.rewardContribution} · +${v.rewardZen.toLocaleString()} Zen${_}</span>
          </div>
        `;const x=document.createElement("button");x.className=`mu-btn sm ${v.claimed?"secondary":g?"success":"secondary"}`,x.textContent=v.claimed?"✓ 已領取":g?"🎁 領獎":"進行中",x.disabled=v.claimed||!g,x.addEventListener("click",()=>{const M=H_(n,t,v.id);M.ok&&(this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(M.message,M.ok?"gold":"danger"),this.render()}),y.querySelector(".mu-dq-foot").append(x),c.append(y)}e.append(c);const p=document.createElement("div");p.className="mu-section",p.innerHTML=`
        <div class="mu-section-title">
          <span>👥 公會成員名單（${a.members.length} 人）</span>
          <span class="mu-marquee-tag">【本機模擬成員】</span>
        </div>
      `;for(const v of a.members){const m=document.createElement("div");m.className="mu-list-row",m.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:${v.isPlayer?"#4ade80":"#f8fafc"}">
              ${v.name} <span class="mu-pill opt">${v.rank}</span>
            </strong>
            <span class="mu-list-sub">${gt[v.classId].names[0]} Lv.${v.isPlayer?t.level:v.level} · ${v.status}</span>
          </div>
          <span class="mu-zen-txt" style="font-size:11px">週貢獻 ${v.weeklyContribution}</span>
        `,p.append(m)}e.append(p)}else{const a=document.createElement("div");a.className="mu-section",a.innerHTML=`
        <div class="mu-section-title">
          <span>🏰 建立專屬公會（含 5 名本機模擬 AI 成員）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-guild-form">
          <input id="inp-guild-name" class="mu-input" type="text" maxlength="14" placeholder="輸入公會名稱（例：奇蹟光輝）" value="奇蹟光輝" />
          <input id="inp-guild-motto" class="mu-input" type="text" maxlength="40" placeholder="公會宣言" value="五職齊心，征戰奇蹟大陸！" />
          <button class="mu-btn sm gold-btn" id="btn-create-guild">✨ 建立公會（免費）</button>
        </div>
      `,a.querySelector("#btn-create-guild").addEventListener("click",()=>{const r=a.querySelector("#inp-guild-name"),l=a.querySelector("#inp-guild-motto"),d=F_(n,t,r.value,l.value);d.ok&&(this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(d.message,d.ok?"gold":"danger"),this.render()}),e.append(a);const o=document.createElement("div");o.className="mu-section",o.innerHTML='<div class="mu-section-title"><span>📋 加入本機模擬公會</span></div>';for(const r of pu){const l=document.createElement("div");l.className="mu-list-row",l.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:#fde047">🏰 ${r.name} <span class="mu-pill opt">Lv.${r.baseLevel}</span></strong>
            <span class="mu-list-sub">${r.motto}</span>
            <span class="mu-list-sub">AI 模擬成員：${r.members.length} 人</span>
          </div>
        `;const d=document.createElement("button");d.className="mu-btn sm success",d.textContent="加入公會",d.addEventListener("click",()=>{const f=B_(n,t,r.id);f.ok&&(this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(f.message,f.ok?"gold":"danger"),this.render()}),l.append(d),o.append(l)}e.append(o)}const s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title">
        <span>⚔️ 羅蘭攻城戰（Castle Siege）規格說明</span>
        <span class="mu-pill opt">略過真版</span>
      </div>
      <div class="mu-list-sub">${U_}</div>
    `,e.append(s)}renderSocialPkChatTab(e){const t=this.world.player,n=this.world.phase4,s=ni(n.pkSim.pkScore),a=document.createElement("div");a.className="mu-section",a.innerHTML=`
      <div class="mu-section-title">
        <span>⚔️ 模擬 PK 紅名規則展示（不實作真連線 PK）</span>
        <span class="mu-marquee-tag">【本機模擬】</span>
      </div>
      <div class="mu-pk-preview">
        <div style="font-size:14px;font-weight:900;color:${s.nameColor}">
          ${s.score!==0?`[${s.shortTag}] `:""}${t.name}（目前：${s.label}）
        </div>
        <div class="mu-list-sub" style="margin-top:4px">${s.ruleDesc}</div>
        <div class="mu-list-sub">🛡️ 衛兵規則：${s.guardBehavior}</div>
        ${s.score>0?`<div class="mu-list-sub" style="color:#fde047">✨ 打怪洗紅進度：${n.pkSim.washKillsProgress}/5 隻魔物（每 5 殺自動降 1 階惡名）</div>`:""}
      </div>
    `;const o=document.createElement("div");o.className="mu-card-actions";const r=document.createElement("button");r.className="mu-btn sm danger",r.id="btn-sim-pk-red",r.textContent="🔴 模擬切磋 (+1 紅名展示)",r.addEventListener("click",()=>{const g=Ov(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(g.message,"danger"),this.render()});const l=document.createElement("button");l.className="mu-btn sm",l.textContent="🔵 模擬正義英雄 (藍名)",l.addEventListener("click",()=>{const g=zv(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(g.message,"info"),this.render()});const d=document.createElement("button");d.className="mu-btn sm success",d.textContent="⚪ 一鍵洗紅 (白名)",d.addEventListener("click",()=>{const g=Hv(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(g.message,"green"),this.render()}),o.append(r,l,d),a.append(o);const f=document.createElement("div");f.className="mu-pk-table";for(const g of Nr){const _=document.createElement("div");_.className=`mu-rank-row ${g.score===s.score?"me":""}`,_.innerHTML=`
        <strong style="color:${g.nameColor}">${g.label}</strong>
        <span class="mu-list-sub" style="text-align:right">惡名值 ${g.score}</span>
      `,f.append(_)}a.append(f),e.append(a);const h=document.createElement("div");h.className="mu-section",h.innerHTML=`
      <div class="mu-section-title">
        <span>💬 模擬聊天頻道（AI 戰友即時互動）</span>
        <span class="mu-marquee-tag">【本機模擬】</span>
      </div>
    `;const u=document.createElement("div");u.className="mu-card-actions";const c=[{id:"world",label:"世界"},{id:"guild",label:"公會"},{id:"party",label:"隊伍"}];for(const g of c){const _=document.createElement("button");_.className=`mu-btn sm ${this.chatChannel===g.id?"":"secondary"}`,_.textContent=`【本機模擬・${g.label}】`,_.addEventListener("click",()=>{this.chatChannel=g.id,this.render()}),u.append(_)}h.append(u);const p=document.createElement("div");p.className="mu-chat-feed";const v=n.chatLog??[];if(v.length===0)p.innerHTML='<div class="mu-list-sub">【本機模擬】輸入訊息測試與 AI 隊友／公會成員互動（例：幫我加 Buff、混沌城堡怎麼打）！</div>';else for(const g of v.slice(-8)){const _=document.createElement("div");_.className="mu-chat-line";const y=g.channel==="guild"?"公會":g.channel==="party"?"隊伍":"世界";_.innerHTML=`<span class="mu-marquee-tag">【本機模擬・${y}】</span><strong>${g.sender}：</strong><span>${g.text}</span>`,p.append(_)}h.append(p);const m=document.createElement("div");m.className="mu-chat-send",m.innerHTML=`
      <input id="inp-sim-chat" class="mu-input" type="text" maxlength="60" placeholder="輸入本機模擬聊天訊息..." />
      <button class="mu-btn sm" id="btn-sim-chat-send">發送</button>
    `,m.querySelector("#btn-sim-chat-send").addEventListener("click",()=>{const _=m.querySelector("#inp-sim-chat").value.trim();_&&(lu(n,this.chatChannel,t.name,_,!1),Wv(n,this.chatChannel,_),this.world.markDirty(),this.render())}),h.append(m),e.append(h)}renderAutoConfig(e){const t=this.world.player,n=t.autoSettings,s=n.lootFilter,a=n.autoSell,o=Li(t.storagePagesUnlocked),r=document.createElement("div");r.className="mu-auto-tabs";const l=document.createElement("button");l.id="tab-auto-loot-sell",l.className=`mu-btn sm ${this.autoConfigTab==="loot_sell"?"":"secondary"}`,l.textContent="💰 拾取／自動賣出",l.addEventListener("click",()=>{this.autoConfigTab="loot_sell",this.render()});const d=document.createElement("button");if(d.id="tab-auto-potions",d.className=`mu-btn sm ${this.autoConfigTab==="potions"?"":"secondary"}`,d.textContent="⚡ 喝藥與掛機輔助",d.addEventListener("click",()=>{this.autoConfigTab="potions",this.render()}),r.append(l,d),e.append(r),this.autoConfigTab==="loot_sell"){const _=document.createElement("div");_.className="mu-section",_.innerHTML=`
        <div class="mu-section-title">
          <span>🎒 自動拾取設定 (Auto-Pickup)</span>
          <div style="display:flex;gap:4px">
            <button class="mu-btn sm secondary" id="btn-loot-all">全選</button>
            <button class="mu-btn sm secondary" id="btn-loot-rare">僅撿稀有</button>
          </div>
        </div>
        <label class="mu-toggle-row master">
          <div>
            <strong>啟用自動拾取</strong>
            <div class="mu-list-sub">掛機中自動靠近並撿取符合下方勾選類別的地面戰利品</div>
          </div>
          <input id="cfg-autoloot" type="checkbox" ${n.autoLoot?"checked":""} />
        </label>
        <div class="mu-loot-list ${n.autoLoot?"":"dimmed"}" id="cfg-loot-categories">
          <label class="mu-toggle-row">
            <div>
              <span style="color:#fde047;font-weight:700">🪙 金幣（Zen）</span>
            </div>
            <input id="cfg-loot-zen" type="checkbox" ${s.zen?"checked":""} ${n.autoLoot?"":"disabled"} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#e879f9;font-weight:700">💎 寶石／羽毛／合成材料</span>
              <div class="mu-list-sub">祝福・靈魂・生命・瑪雅・創造・洛克／神鷹之羽・昆頓寶盒・轉職信物・門票</div>
            </div>
            <input id="cfg-loot-materials" type="checkbox" ${s.materials?"checked":""} ${n.autoLoot?"":"disabled"} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#22d3ee;font-weight:700">📖 技能書</span>
            </div>
            <input id="cfg-loot-skillbooks" type="checkbox" ${s.skillbooks?"checked":""} ${n.autoLoot?"":"disabled"} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#cbd5e1;font-weight:700">⚔️ 普通白裝（非卓越裝備）</span>
              <div class="mu-list-sub">關閉後所有無卓越詞條的普通裝備（含一般強化／幸運／追加）皆不自動拾取</div>
            </div>
            <input id="cfg-loot-normal" type="checkbox" ${s.normalEquip?"checked":""} ${n.autoLoot?"":"disabled"} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#4ade80;font-weight:700">✨ 卓越裝備（綠字詞條裝備）</span>
            </div>
            <input id="cfg-loot-excellent" type="checkbox" ${s.excellentEquip?"checked":""} ${n.autoLoot?"":"disabled"} />
          </label>
          <label class="mu-toggle-row ${s.normalEquip?"":"dimmed"}">
            <div>
              <span style="color:#38bdf8;font-weight:700">🍀 幸運／追加普通裝備</span>
              <div class="mu-list-sub">僅在勾選「普通白裝」時生效；取消普通白裝即一併忽略</div>
            </div>
            <input id="cfg-loot-luckopt" type="checkbox" ${s.normalEquip&&s.luckOptionEquip?"checked":""} ${n.autoLoot&&s.normalEquip?"":"disabled"} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#f87171;font-weight:700">❤ 藥水（紅水／藍水）</span>
            </div>
            <input id="cfg-loot-potions" type="checkbox" ${s.potions?"checked":""} ${n.autoLoot?"":"disabled"} />
          </label>
        </div>
      `,e.append(_);const y=(F,Z)=>{const $=_.querySelector(F);$.addEventListener("change",()=>{s[Z]=$.checked,this.world.flushSave(),this.cb.onRefresh()})},x=_.querySelector("#cfg-autoloot");x.addEventListener("change",()=>{n.autoLoot=x.checked,this.world.flushSave(),this.cb.onRefresh(),this.render()}),_.querySelector("#btn-loot-all").addEventListener("click",()=>{n.autoLoot=!0,s.zen=!0,s.materials=!0,s.skillbooks=!0,s.normalEquip=!0,s.excellentEquip=!0,s.luckOptionEquip=!0,s.potions=!0,this.world.flushSave(),this.cb.onToast("已啟用全部類別自動拾取","green"),this.render()}),_.querySelector("#btn-loot-rare").addEventListener("click",()=>{n.autoLoot=!0,s.zen=!0,s.materials=!0,s.skillbooks=!0,s.normalEquip=!1,s.excellentEquip=!0,s.luckOptionEquip=!1,s.potions=!1,this.world.flushSave(),this.cb.onToast("已套用「僅撿稀有與金幣」過濾規則（不撿任何白裝）","gold"),this.render()}),y("#cfg-loot-zen","zen"),y("#cfg-loot-materials","materials"),y("#cfg-loot-skillbooks","skillbooks");const M=_.querySelector("#cfg-loot-normal");M.addEventListener("change",()=>{s.normalEquip=M.checked,M.checked||(s.luckOptionEquip=!1),this.world.flushSave(),this.cb.onRefresh(),this.render()}),y("#cfg-loot-excellent","excellentEquip"),y("#cfg-loot-luckopt","luckOptionEquip"),y("#cfg-loot-potions","potions");const w=t.inventory.filter(F=>Fs(F,{...a,enabled:!0})).length,b=document.createElement("div");b.className="mu-section",b.innerHTML=`
        <div class="mu-section-title">
          <span>💰 自動賣出規則 (Auto-Sell)</span>
          <span class="mu-list-sub">背包 ${t.inventory.length}/${o}</span>
        </div>
        <label class="mu-toggle-row master">
          <div>
            <strong>啟用自動賣出（換成 Zen）</strong>
            <div class="mu-list-sub">掛機自動拾取時依規則將多餘裝備直接換成金幣</div>
          </div>
          <input id="cfg-autosell-enabled" type="checkbox" ${a.enabled?"checked":""} />
        </label>

        <div class="mu-mode-pills">
          <button class="mu-btn sm ${a.mode==="on_pickup"?"":"secondary"}" id="cfg-autosell-mode-pickup">⚡ 拾取後立即賣出</button>
          <button class="mu-btn sm ${a.mode==="bag_threshold"?"":"secondary"}" id="cfg-autosell-mode-bag">🎒 背包達門檻時賣出</button>
        </div>

        ${a.mode==="bag_threshold"?`<label style="font-size:11.5px;display:flex;flex-direction:column;gap:4px">
                <span>背包觸發自動賣出門檻：<strong id="cfg-autosell-bag-val">${Math.round(a.bagThresholdPct*100)}%</strong>（達 <span id="cfg-autosell-bag-slots">${Math.ceil(o*a.bagThresholdPct)}</span>/${o} 格觸發）</span>
                <input id="cfg-autosell-bag-pct" type="range" min="50" max="95" step="5" value="${Math.round(a.bagThresholdPct*100)}" style="width:100%" />
              </label>`:""}

        <div class="mu-loot-list">
          <label class="mu-toggle-row">
            <div>
              <strong>自動賣出普通白裝</strong>
              <div class="mu-list-sub">無卓越、無幸運、無追加屬性之一般裝備（非材料）</div>
            </div>
            <input id="cfg-autosell-white" type="checkbox" ${a.sellNormalWhite?"checked":""} />
          </label>

          <div class="mu-toggle-row">
            <div style="flex:1;min-width:0">
              <strong>自動賣出低階非卓越裝備</strong>
              <div class="mu-list-sub">階級 ≤ 指定門檻之非卓越武器／防具／飾品</div>
            </div>
            <select id="cfg-autosell-tier" class="mu-tier-select" aria-label="低階裝備門檻">
              ${[1,2,3,4,5].map(F=>`<option value="${F}" ${a.maxSellTier===F?"selected":""}>≤ 第 ${F} 階</option>`).join("")}
            </select>
            <input id="cfg-autosell-lowtier" type="checkbox" ${a.sellLowTierEquip?"checked":""} aria-label="自動賣出低階非卓越裝備" />
          </div>

          <label class="mu-toggle-row">
            <div>
              <span>僅賣出無幸運且無追加裝備</span>
              <div class="mu-list-sub">勾選後保留含「幸運」或「+追4~16」之低階裝備</div>
            </div>
            <input id="cfg-autosell-noluckopt" type="checkbox" ${a.sellNoLuckNoOptOnly?"checked":""} />
          </label>
        </div>

        <div class="mu-safety-shield">
          <label class="mu-toggle-row" style="background:transparent;border:none;padding:0">
            <div>
              <strong style="color:#86efac">🛡️ 安全保護鎖（預設保護）</strong>
              <div class="mu-list-sub" style="color:#bbf7d0">
                絕不自動賣出：卓越裝備、五種寶石、洛克／神鷹之羽、技能書、昆頓寶盒、活動門票、轉職信物、翅膀、寵物、瑪雅武器，以及高階(≥6階)／高強化(+7↑)裝備。
              </div>
            </div>
            <input id="cfg-autosell-protect" type="checkbox" ${a.protectRareItems?"checked":""} />
          </label>
        </div>

        <div class="mu-autosell-footer">
          <div class="mu-list-sub">
            本次自動賣出：<strong class="mu-zen-txt">${this.world.autoSoldCount} 件（+${this.world.autoSoldZen.toLocaleString()} Zen）</strong>
          </div>
          <button class="mu-btn sm ${w>0?"success":"secondary"}" id="btn-autosell-now">
            💰 立即清理背包 (${w}件)
          </button>
        </div>
      `,e.append(b);const S=b.querySelector("#cfg-autosell-enabled");S.addEventListener("change",()=>{a.enabled=S.checked,this.world.flushSave(),this.cb.onRefresh(),this.cb.onToast(a.enabled?"💰 自動賣出已啟動（安全保護鎖生效中）":"已關閉自動賣出",a.enabled?"gold":"info")}),b.querySelector("#cfg-autosell-mode-pickup").addEventListener("click",()=>{a.mode="on_pickup",this.world.flushSave(),this.render()}),b.querySelector("#cfg-autosell-mode-bag").addEventListener("click",()=>{a.mode="bag_threshold",this.world.flushSave(),this.render()});const L=b.querySelector("#cfg-autosell-bag-pct"),k=b.querySelector("#cfg-autosell-bag-val"),P=b.querySelector("#cfg-autosell-bag-slots");L?.addEventListener("input",()=>{a.bagThresholdPct=Number(L.value)/100,k&&(k.textContent=`${L.value}%`),P&&(P.textContent=String(Math.ceil(o*a.bagThresholdPct))),this.world.markDirty()}),L?.addEventListener("change",()=>{a.bagThresholdPct=Number(L.value)/100,this.world.flushSave()});const R=b.querySelector("#cfg-autosell-white");R.addEventListener("change",()=>{a.sellNormalWhite=R.checked,this.world.flushSave(),this.render()});const D=b.querySelector("#cfg-autosell-lowtier");D.addEventListener("change",()=>{a.sellLowTierEquip=D.checked,this.world.flushSave(),this.render()});const C=b.querySelector("#cfg-autosell-tier");C.addEventListener("change",()=>{a.maxSellTier=Number(C.value),this.world.flushSave(),this.render()});const B=b.querySelector("#cfg-autosell-noluckopt");B.addEventListener("change",()=>{a.sellNoLuckNoOptOnly=B.checked,this.world.flushSave(),this.render()});const H=b.querySelector("#cfg-autosell-protect");H.addEventListener("change",()=>{a.protectRareItems=H.checked,this.world.flushSave(),this.render()}),b.querySelector("#btn-autosell-now").addEventListener("click",()=>{this.world.sweepInventoryAutoSell(!0).soldCount===0?this.cb.onToast("背包內沒有符合自動賣出規則的裝備（稀有物已受安全保護）","info"):this.world.flushSave(),this.cb.onRefresh(),this.render()});return}const f=document.createElement("div");f.className="mu-section",f.innerHTML=`
      <div class="mu-section-title"><span>⚡ 自動喝藥與掛機輔助</span></div>
      <label class="mu-toggle-row master">
        <div>
          <strong>⚡ 自動掛機刷怪</strong>
          <div class="mu-list-sub">自動尋怪、施放技能並配合拾取／賣出規則掛機</div>
        </div>
        <input id="cfg-autohunt" type="checkbox" ${n.autoHunt?"checked":""} />
      </label>
      <label class="mu-toggle-row">
        <span>啟用自動喝藥</span>
        <input id="cfg-autopot" type="checkbox" ${n.autoPotion?"checked":""} />
      </label>
      <label style="font-size:12px">
        紅水自動觸發門檻：<strong id="cfg-hp-val">${Math.round(n.hpThreshold*100)}%</strong>
        <input id="cfg-hp-range" type="range" min="15" max="90" step="5" value="${Math.round(n.hpThreshold*100)}" style="width:100%" />
      </label>
      <label style="font-size:12px">
        藍水自動觸發門檻：<strong id="cfg-mp-val">${Math.round(n.mpThreshold*100)}%</strong>
        <input id="cfg-mp-range" type="range" min="15" max="90" step="5" value="${Math.round(n.mpThreshold*100)}" style="width:100%" />
      </label>
      <label class="mu-toggle-row">
        <span>掛機自動施放輔助 Buff / 治療</span>
        <input id="cfg-autobuff" type="checkbox" ${n.autoBuff?"checked":""} />
      </label>
    `,e.append(f);const h=f.querySelector("#cfg-autohunt"),u=f.querySelector("#cfg-hp-range"),c=f.querySelector("#cfg-mp-range"),p=f.querySelector("#cfg-hp-val"),v=f.querySelector("#cfg-mp-val"),m=f.querySelector("#cfg-autopot"),g=f.querySelector("#cfg-autobuff");h.addEventListener("change",()=>{n.autoHunt=h.checked,this.world.flushSave(),this.cb.onRefresh()}),u.addEventListener("input",()=>{n.hpThreshold=Number(u.value)/100,p.textContent=`${u.value}%`,this.world.markDirty()}),u.addEventListener("change",()=>{n.hpThreshold=Number(u.value)/100,this.world.flushSave()}),c.addEventListener("input",()=>{n.mpThreshold=Number(c.value)/100,v.textContent=`${c.value}%`,this.world.markDirty()}),c.addEventListener("change",()=>{n.mpThreshold=Number(c.value)/100,this.world.flushSave()}),m.addEventListener("change",()=>{n.autoPotion=m.checked,this.world.flushSave()}),g.addEventListener("change",()=>{n.autoBuff=g.checked,this.world.flushSave()})}findItemByUid(e){if(!e)return null;for(const n of ws){const s=this.world.player.equipment[n.slot];if(s&&s.uid===e)return{item:s,equippedSlot:n.slot}}const t=this.world.player.inventory.find(n=>n.uid===e);return t?{item:t,equippedSlot:null}:null}}const $o=qv.map($v);class ed{panels;root;world;toastHost;modalHost;heroNameEl;heroLvEl;heroClassEl;heroZenEl;fpsPillEl;mapTagEl;marqueeTextEl;miniCanvas;hpFillEl;hpTextEl;mpFillEl;mpTextEl;expFillEl;expTextEl;hpPotCountEl;mpPotCountEl;autoBtnEl;autoCfgBtnEl;statBadgeEl;eventBadgeEl;socialBadgeEl;partyChipEl;skillSlotEls=[];skillBarEl;cdGoldenEl;cdBossEl;cdDungeonEl;cdDailyEl;instanceBannerEl;announcementEl;announcementTimer=0;lastSkillKey="";lastInstanceBannerKey="";marqueeIndex=0;marqueeTimer=0;hudSyncTimer=0;constructor(e,t,n){this.root=e,this.world=t,this.root.innerHTML="";const s=document.createElement("div");s.className="mu-top-wrap",s.innerHTML=`
      <div class="mu-top-bar">
        <div class="mu-hero-chip" id="hud-hero-chip" role="button" aria-label="角色資訊">
          <div class="mu-hero-row">
            <span class="mu-lv-badge" id="hud-lv">Lv.1</span>
            <span id="hud-name">勇者</span>
          </div>
          <div class="mu-hero-sub">
            <span id="hud-class">劍士</span>
            <span class="mu-zen-txt" id="hud-zen">0 Zen</span>
          </div>
          <div class="mu-hero-party-tag" id="hud-party-chip">🤝 單人 · 點👥組隊+64%EXP</div>
        </div>
        <div class="mu-top-right">
          <button class="mu-minimap-btn" id="hud-minimap-btn" title="展開小地圖">
            <canvas id="hud-minimap-canvas" width="144" height="105"></canvas>
            <div class="mu-map-tag" id="hud-map-tag">勇者大陸</div>
          </button>
          <div class="mu-fps-pill" id="hud-fps">60 FPS · 高</div>
        </div>
      </div>
      <div class="mu-marquee" id="hud-marquee-bar" role="button" title="點擊開啟本機模擬聊天與PK展示">
        <span id="hud-marquee-text">${$o[0]}</span>
      </div>
      <div class="mu-event-countdown" id="hud-event-countdown" aria-label="活動倒數面板">
        <button class="mu-cd-chip" id="cd-golden" title="黃金怪入侵">🐉 黃金 --:--</button>
        <button class="mu-cd-chip" id="cd-boss" title="世界 BOSS">👑 BOSS --:--</button>
        <button class="mu-cd-chip" id="cd-dungeon" title="血色城堡 / 惡魔廣場">🏰 副本 可入場</button>
        <button class="mu-cd-chip" id="cd-daily" title="每日任務">📜 每日 0/3</button>
      </div>
      <div class="mu-instance-banner" id="hud-instance-banner" style="display:none"></div>
      <div class="mu-announcement-banner" id="hud-announcement" style="display:none"></div>
    `,this.toastHost=document.createElement("div"),this.toastHost.className="mu-toast-stack";const a=document.createElement("div");a.className="mu-bottom-hud",a.innerHTML=`
      <div class="mu-nav-strip">
        <button class="mu-nav-btn" id="nav-auto">⚡掛機</button>
        <button class="mu-nav-btn" id="nav-char">⚔角色<span class="mu-badge-dot" id="hud-stat-dot" style="display:none">0</span></button>
        <button class="mu-nav-btn" id="nav-inv">🎒背包</button>
        <button class="mu-nav-btn" id="nav-enh">💎強化</button>
        <button class="mu-nav-btn chaos" id="nav-chaos">🔥合成</button>
        <button class="mu-nav-btn event" id="nav-events">🌟活動<span class="mu-badge-dot" id="hud-event-dot" style="display:none">!</span></button>
        <button class="mu-nav-btn social" id="nav-social">👥社交<span class="mu-badge-dot" id="hud-social-dot" style="display:none">0</span></button>
        <button class="mu-nav-btn" id="nav-warp">🌀傳送</button>
        <button class="mu-nav-btn" id="nav-shop">🛒商店</button>
      </div>
      <div class="mu-orb-dock">
        <div class="mu-orb hp" id="orb-hp" title="點擊喝紅水">
          <div class="mu-orb-fill" id="orb-hp-fill" style="height:100%"></div>
          <div class="mu-orb-text">
            <span class="mu-orb-label">HP</span>
            <span id="orb-hp-text">100/100</span>
          </div>
        </div>

        <div class="mu-center-console">
          <div class="mu-pot-row">
            <button class="mu-pot-btn hp" id="btn-pot-hp"><span class="mu-pot-dot hp"></span>紅水 <span id="cnt-pot-hp">0</span></button>
            <button class="mu-pot-btn mp" id="btn-pot-mp"><span class="mu-pot-dot mp"></span>藍水 <span id="cnt-pot-mp">0</span></button>
            <button class="mu-pot-btn cfg" id="btn-auto-cfg" title="掛機拾取、自動賣出與喝藥設定">⚙ 掛機設定</button>
          </div>
          <div class="mu-skill-bar" id="hud-skill-bar"></div>
        </div>

        <div class="mu-orb mp" id="orb-mp" title="點擊喝藍水">
          <div class="mu-orb-fill" id="orb-mp-fill" style="height:100%"></div>
          <div class="mu-orb-text">
            <span class="mu-orb-label">MP</span>
            <span id="orb-mp-text">50/50</span>
          </div>
        </div>
      </div>
      <div class="mu-exp-bar">
        <div class="mu-exp-fill" id="hud-exp-fill" style="width:0%"></div>
        <div class="mu-exp-text" id="hud-exp-text">EXP 0%</div>
      </div>
    `,this.modalHost=document.createElement("div"),this.root.append(s,this.toastHost,a,this.modalHost),this.heroNameEl=s.querySelector("#hud-name"),this.heroLvEl=s.querySelector("#hud-lv"),this.heroClassEl=s.querySelector("#hud-class"),this.heroZenEl=s.querySelector("#hud-zen"),this.partyChipEl=s.querySelector("#hud-party-chip"),this.fpsPillEl=s.querySelector("#hud-fps"),this.mapTagEl=s.querySelector("#hud-map-tag"),this.marqueeTextEl=s.querySelector("#hud-marquee-text"),this.miniCanvas=s.querySelector("#hud-minimap-canvas"),this.cdGoldenEl=s.querySelector("#cd-golden"),this.cdBossEl=s.querySelector("#cd-boss"),this.cdDungeonEl=s.querySelector("#cd-dungeon"),this.cdDailyEl=s.querySelector("#cd-daily"),this.instanceBannerEl=s.querySelector("#hud-instance-banner"),this.announcementEl=s.querySelector("#hud-announcement"),this.hpFillEl=a.querySelector("#orb-hp-fill"),this.hpTextEl=a.querySelector("#orb-hp-text"),this.mpFillEl=a.querySelector("#orb-mp-fill"),this.mpTextEl=a.querySelector("#orb-mp-text"),this.expFillEl=a.querySelector("#hud-exp-fill"),this.expTextEl=a.querySelector("#hud-exp-text"),this.hpPotCountEl=a.querySelector("#cnt-pot-hp"),this.mpPotCountEl=a.querySelector("#cnt-pot-mp"),this.autoBtnEl=a.querySelector("#nav-auto"),this.autoCfgBtnEl=a.querySelector("#btn-auto-cfg"),this.statBadgeEl=a.querySelector("#hud-stat-dot"),this.eventBadgeEl=a.querySelector("#hud-event-dot"),this.socialBadgeEl=a.querySelector("#hud-social-dot"),this.skillBarEl=a.querySelector("#hud-skill-bar"),this.panels=new wx(this.modalHost,this.world,{onToast:(l,d)=>this.showToast(l,d),onSwitchClass:n,onRefresh:()=>this.syncNow()}),s.querySelector("#hud-hero-chip").addEventListener("click",()=>this.toggleModal("character")),s.querySelector("#hud-marquee-bar").addEventListener("click",()=>this.openSocialTab("pk_chat")),s.querySelector("#hud-minimap-btn").addEventListener("click",()=>this.toggleModal("minimap")),this.cdGoldenEl.addEventListener("click",()=>this.openEventsTab("hotspots")),this.cdBossEl.addEventListener("click",()=>this.openEventsTab("hotspots")),this.cdDungeonEl.addEventListener("click",()=>this.openEventsTab("blood_castle")),this.cdDailyEl.addEventListener("click",()=>this.openEventsTab("daily")),a.querySelector("#nav-char").addEventListener("click",()=>this.toggleModal("character")),a.querySelector("#nav-inv").addEventListener("click",()=>this.toggleModal("inventory")),a.querySelector("#nav-enh").addEventListener("click",()=>this.toggleModal("enhance")),a.querySelector("#nav-chaos").addEventListener("click",()=>this.toggleModal("chaos_goblin")),a.querySelector("#nav-events").addEventListener("click",()=>this.openEventsTab("hotspots")),a.querySelector("#nav-social").addEventListener("click",()=>this.openSocialTab("party")),a.querySelector("#nav-warp").addEventListener("click",()=>this.toggleModal("teleport")),a.querySelector("#nav-shop").addEventListener("click",()=>this.toggleModal("shop")),a.querySelector("#btn-auto-cfg").addEventListener("click",()=>this.toggleModal("auto_config")),this.autoBtnEl.addEventListener("click",()=>{this.world.player.autoSettings.autoHunt=!this.world.player.autoSettings.autoHunt,this.world.markDirty(),this.showToast(this.world.player.autoSettings.autoHunt?"⚡ 自動掛機刷怪已啟動！":"已暫停自動掛機",this.world.player.autoSettings.autoHunt?"green":"info"),this.syncNow()});const o=()=>{this.world.drinkPotion("hp")||this.showToast("沒有治療藥水或冷卻中！","info"),this.syncNow()},r=()=>{this.world.drinkPotion("mp")||this.showToast("沒有魔力藥水或冷卻中！","info"),this.syncNow()};a.querySelector("#orb-hp").addEventListener("click",o),a.querySelector("#btn-pot-hp").addEventListener("click",o),a.querySelector("#orb-mp").addEventListener("click",r),a.querySelector("#btn-pot-mp").addEventListener("click",r),this.syncNow()}openEventsTab(e){this.panels.eventsTab=e,this.panels.open("events")}openSocialTab(e){this.panels.socialTab=e,this.panels.open("social")}showAnnouncement(e){this.announcementEl.style.display="block",this.announcementEl.className=`mu-announcement-banner ${e.kind}`;const t=e.title.includes("本機模擬")?e.title:`【本機模擬】${e.title}`;this.announcementEl.innerHTML=`<strong>${t}</strong><span>${e.body}</span>`,this.announcementTimer=5.5}toggleModal(e){this.panels.activeModal===e?this.panels.close():this.panels.open(e)}showToast(e,t="info"){const n=document.createElement("div");for(n.className=`mu-toast ${t}`,n.textContent=e,this.toastHost.append(n);this.toastHost.children.length>3;)this.toastHost.firstElementChild?.remove();window.setTimeout(()=>n.remove(),2900)}update(e){this.marqueeTimer+=e,this.marqueeTimer>=7&&(this.marqueeTimer=0,this.marqueeIndex=(this.marqueeIndex+1)%$o.length,this.marqueeTextEl.textContent=$o[this.marqueeIndex]),this.announcementTimer>0&&(this.announcementTimer-=e,this.announcementTimer<=0&&(this.announcementEl.style.display="none")),this.hudSyncTimer+=e,this.hudSyncTimer>=.08&&(this.hudSyncTimer=0,this.syncNow())}syncNow(){const e=this.world.player,t=this.world.derived,n=ni(this.world.phase4.pkSim.pkScore),s=n.score!==0?`[${n.shortTag}] `:"";this.heroNameEl.textContent=`${s}${e.name}`,this.heroNameEl.style.color=n.nameColor,this.heroLvEl.textContent=`Lv.${e.level}`,this.heroClassEl.textContent=Ai(e.classId,e.jobTier),this.heroZenEl.textContent=`${e.zen.toLocaleString()} Zen`,this.mapTagEl.textContent=this.world.map.name;const a=this.world.getPartyExpBonus(),o=this.world.phase4.guild?` · 🏰${this.world.phase4.guild.name}`:"";this.partyChipEl.textContent=a.partySize>1?`🤝 ${a.partySize}人AI隊(${a.distinctClassCount}職 +${a.totalBonusPct}%EXP)${o}`:`🤝 單人${o||" · 社交組隊+64%EXP"}`;const r=G_(this.world.phase4);r>0?(this.socialBadgeEl.style.display="flex",this.socialBadgeEl.textContent=String(r)):a.partySize>1?(this.socialBadgeEl.style.display="flex",this.socialBadgeEl.textContent=String(a.partySize)):this.socialBadgeEl.style.display="none";const l=this.world.quality.getProfile().tier==="high"?"高":this.world.quality.getProfile().tier==="medium"?"中":"低";this.fpsPillEl.textContent=`${this.world.quality.fps} FPS · ${l}`;const d=Math.max(0,Math.min(100,e.hp/Math.max(1,t.maxHp)*100)),f=Math.max(0,Math.min(100,e.mp/Math.max(1,t.maxMp)*100));this.hpFillEl.style.height=`${d.toFixed(1)}%`,this.hpTextEl.textContent=`${Math.ceil(e.hp)}/${t.maxHp}`,this.mpFillEl.style.height=`${f.toFixed(1)}%`,this.mpTextEl.textContent=`${Math.ceil(e.mp)}/${t.maxMp}`;const h=jd(e.level),u=e.level>=Rn?100:Math.min(100,e.exp/Math.max(1,h)*100);this.expFillEl.style.width=`${u.toFixed(1)}%`,this.expTextEl.textContent=e.level>=Rn?`MAX Lv.400 (大師預留 Lv.${e.masterLevel})`:`EXP ${u.toFixed(1)}% (${e.exp.toLocaleString()}/${h.toLocaleString()})`;let c=0,p=0;for(let _=0;_<e.inventory.length;_++){const y=e.inventory[_];(y.templateId==="pot_hp_small"||y.templateId==="pot_hp_large")&&(c+=y.quantity),(y.templateId==="pot_mp_small"||y.templateId==="pot_mp_large")&&(p+=y.quantity)}this.hpPotCountEl.textContent=String(c),this.mpPotCountEl.textContent=String(p),this.autoBtnEl.classList.toggle("auto-on",e.autoSettings.autoHunt),this.autoBtnEl.textContent=e.autoSettings.autoHunt?"⚡掛機中":"⚡掛機";const v=!!e.autoSettings.autoSell?.enabled;this.autoCfgBtnEl.classList.toggle("sell-active",v),this.autoCfgBtnEl.textContent=v?"⚙ 拾取·賣":"⚙ 掛機設定",e.freeStatPoints>0?(this.statBadgeEl.style.display="flex",this.statBadgeEl.textContent=e.freeStatPoints>99?"99+":String(e.freeStatPoints)):this.statBadgeEl.style.display="none",this.syncEventCountdownAndInstanceBanner();const m=this.world.getActiveSkillSlots(),g=`${e.classId}:${m.join(",")}`;g!==this.lastSkillKey&&(this.lastSkillKey=g,this.rebuildSkillBar(m)),this.updateSkillCooldownOverlays(m),qr(this.miniCanvas,this.world,!1),this.panels.bigMinimapCanvas&&qr(this.panels.bigMinimapCanvas,this.world,!0)}syncEventCountdownAndInstanceBanner(){const e=Date.now(),t=this.world.worldEvents.getHudSummary(e),n=this.world.worldEvents.phase3,s=D_(n),a=n.dailyQuests?.length??3,o=(n.dailyQuests??[]).filter(l=>l.progress>=l.target).length;if(this.cdGoldenEl.classList.toggle("active-gold",t.goldenActive),this.cdGoldenEl.textContent=t.goldenActive?`🐉 黃金入侵 ${t.goldenRemainingAlive}隻 (${an(t.goldenRemainingMs)})`:`🐉 黃金 ${an(t.goldenNextInMs)}`,this.cdBossEl.classList.toggle("active-danger",t.nextWorldBoss.active),this.cdBossEl.textContent=t.nextWorldBoss.active?`👑 ${t.nextWorldBoss.blueprint.name} 已降臨!`:`👑 BOSS ${an(t.nextWorldBoss.inMs)}`,this.cdDungeonEl.classList.toggle("active-purple",t.dungeonOpenNow),this.cdDungeonEl.textContent=t.dungeonOpenNow?`🏰 副本開放 ${an(t.dungeonNextOpenInMs)}`:`🏰 下場 ${an(t.dungeonNextOpenInMs)}`,this.cdDailyEl.classList.toggle("active-green",s>0),this.cdDailyEl.textContent=s>0?`📜 每日可領 (${s})`:`📜 每日 ${o}/${a}`,s+(t.goldenActive?1:0)>0?(this.eventBadgeEl.style.display="flex",this.eventBadgeEl.textContent=s>0?String(s):"!"):this.eventBadgeEl.style.display="none",this.world.bloodCastle&&!this.world.bloodCastle.settled){const l=this.world.bloodCastle,d=K_(l),f=an(l.timeRemainingSec*1e3),h=`bc:${l.stage}:${l.courtyardKills}:${l.hasArchangelWeapon}:${f}`;h!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=h,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">🏰 ${l.spec.label} · ⏱ ${f}</div>
            <div class="mu-inst-step">${d.label}</div>
            <div class="mu-inst-detail">${d.detail}</div>
          </div>
          <div class="mu-inst-actions">
            ${l.stage==="deliver_weapon"&&l.hasArchangelWeapon?'<button class="mu-btn sm success" id="btn-bc-deliver">交回武器</button>':""}
            <button class="mu-btn sm secondary" id="btn-inst-exit">離開</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-bc-deliver")?.addEventListener("click",()=>{this.world.setMoveTarget(600,1525),this.world.deliverBloodCastleWeapon()}),this.instanceBannerEl.querySelector("#btn-inst-exit")?.addEventListener("click",()=>{this.world.exitInstance()}))}else if(this.world.devilSquare&&!this.world.devilSquare.settled){const l=this.world.devilSquare,d=an(l.timeRemainingSec*1e3),f=Ai(this.world.player.classId,this.world.player.jobTier),u=_u(l,this.world.player.name,f).find(p=>p.isPlayer)?.rank??1,c=`ds:${l.wave}:${l.score}:${u}:${d}`;c!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=c,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">🔥 ${l.spec.label} · 第 ${l.wave}/${l.maxWaves} 波 · ⏱ ${d}</div>
            <div class="mu-inst-step">積分：${l.score.toLocaleString()} 分 ｜ 擊殺：${l.kills} ｜ 目前第 ${u} 名 (本機模擬)</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm" id="btn-ds-settle">提前結算</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-ds-settle")?.addEventListener("click",()=>{this.world.finishDevilSquareNow()}))}else if(this.world.chaosCastle&&!this.world.chaosCastle.settled){const l=this.world.chaosCastle,d=an(l.timeRemainingSec*1e3),f=l.aiFighters.filter(p=>p.alive).length,h=this.world.monsters.filter(p=>p.alive).length,u=Yv(l),c=`cc:${f}:${h}:${l.collapseStage}:${u.phase}:${Math.ceil(u.secondsLeft)}:${d}`;c!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=c,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">💀 混沌城堡 (本機模擬) · ⏱ ${d} · 剩餘對手 ${f+h}</div>
            <div class="mu-inst-step" style="color:${u.phase==="warning"?"#fca5a5":"#fde047"}">
              ${u.phase==="warning"?"⚠️ ":"🧱 "}${u.ringLabel} (${Math.ceil(u.secondsLeft)}s)
            </div>
            <div class="mu-inst-detail">安全半徑 ${l.safeRadius} ｜ 崩落 ${l.collapseStage}/3 圈 ｜ 擊殺 ${l.playerKills}</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm secondary" id="btn-cc-exit">結算離開</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-cc-exit")?.addEventListener("click",()=>{this.world.exitInstance()}))}else if(this.world.illusionTemple&&!this.world.illusionTemple.settled){const l=this.world.illusionTemple,d=an(l.timeRemainingSec*1e3),f=l.relic.status==="carried"?l.relic.carrierId==="blue_player"?"👑 你正持有聖物！快護送回左側藍方祭壇得分！":l.relic.carrierTeam==="blue"?"🛡️ 聖光藍方隊友正運送聖物中！請掩護！":"⚠️ 暗影紅方奪走聖物！快攔截奪回！":l.relic.status==="respawning"?"✨ 聖物即將重新降臨中央祭壇...":"👑 黃金聖物待搶奪！衝往中央奪取！",h=`it:${l.blueScore}:${l.redScore}:${l.relic.status}:${l.relic.carrierId??""}:${d}`;h!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=h,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">🏛️ 幻影寺院 3v3 (本機模擬) · 藍 ${l.blueScore} : ${l.redScore} 紅 · ⏱ ${d}</div>
            <div class="mu-inst-step">${f}</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm" id="btn-it-settle">結算離開</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-it-settle")?.addEventListener("click",()=>{this.world.finishIllusionTempleNow()}))}else this.lastInstanceBannerKey!==""&&(this.lastInstanceBannerKey="",this.instanceBannerEl.style.display="none",this.instanceBannerEl.innerHTML="")}rebuildSkillBar(e){this.skillBarEl.innerHTML="",this.skillSlotEls=[];for(let t=0;t<5;t++){const n=e[t],s=document.createElement("button");if(s.className="mu-skill-slot",n){const a=_n(n);s.style.borderColor=a.color,s.innerHTML=`
          <span class="mu-skill-name">${a.name.replace(" (武器技)","").replace(" (指揮技)","")}</span>
          <span class="mu-skill-mp">${a.mpCost} MP</span>
          <div class="mu-skill-cd" style="display:none"></div>
        `,s.addEventListener("click",()=>{this.world.castSkill(n),this.syncNow()})}else s.classList.add("locked"),s.innerHTML='<span class="mu-skill-name">—</span>';this.skillSlotEls.push(s),this.skillBarEl.append(s)}}updateSkillCooldownOverlays(e){for(let t=0;t<e.length;t++){const n=e[t],s=this.skillSlotEls[t];if(!s||!n)continue;const a=_n(n),o=Ia(this.world.player,a);s.classList.toggle("locked",!o.met);const r=s.querySelector(".mu-skill-cd");if(!r)continue;const l=this.world.skillCooldowns[n]??0;l>.05?(r.style.display="flex",r.textContent=l.toFixed(1)):r.style.display="none"}}}function Ex(){const i=document.getElementById("game-canvas"),e=document.getElementById("overlay-canvas"),t=document.getElementById("ui-root");if(!i||!e||!t)throw new Error("Missing #game-canvas, #overlay-canvas or #ui-root");const n=e.getContext("2d"),s=new Iv(window.localStorage),a=s.load(),o=a?a.player:Nc("dk","奇蹟勇者");a||s.flushNow(o);let r=window.innerWidth,l=window.innerHeight,d=1;const f=new td(P=>{u(),c?.showToast(`畫質自動調整：${P.tier==="high"?"高畫質":P.tier==="medium"?"平衡流暢":"極速省電"}`,"info")}),h=new g_(i);function u(){r=window.innerWidth,l=window.innerHeight,d=f.getEffectiveDpr(window.devicePixelRatio||1),h.resize(r,l,d),e.width=Math.max(1,Math.round(r*d)),e.height=Math.max(1,Math.round(l*d)),e.style.width=`${r}px`,e.style.height=`${l}px`}let c,p=v(o,a?.extensions?.phase3,a?.extensions?.phase4);function v(P,R,D){return new dx(P,s,{onToast:(C,B)=>c?.showToast(C,B),onAnnouncement:C=>c?.showAnnouncement(C),onInstanceSettled:C=>{c?.panels.openInstanceResult(C),c?.syncNow()},onNpcInteract:C=>{C.role==="priestess"?c.panels.open("priestess"):C.role==="chaos_goblin"||C.role==="goblin_preview"?c.panels.open("chaos_goblin"):C.role==="archangel"?p.deliverBloodCastleWeapon()||c.showToast("請先破城門 → 清怪 → 碎水晶雕像並取回大天使武器！","gold"):c.panels.open("shop")},onMapChanged:()=>{c?.syncNow()}},f,R,D)}function m(P){const R=Nc(P);p=v(R),s.flushNow(p.player),c=new ed(t,p,m),g(),c.showToast(`已建立新職業角色：${R.name}！`,"gold")}c=new ed(t,p,m);function g(){window.__MU_APP__={world:p,hud:c,saveManager:s,warpTo:(P,R=!1)=>{p.changeMap(P,{viaWarp:!0,bypassChecks:R})}}}g(),u(),window.addEventListener("resize",u),window.addEventListener("beforeunload",()=>s.flushNow(p.player)),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&s.flushNow(p.player)});let _=!1,y=!1,x=0,M=0;i.addEventListener("pointerdown",P=>{c.panels.activeModal||(_=!0,y=!1,x=P.clientX,M=P.clientY,i.setPointerCapture(P.pointerId))}),i.addEventListener("pointermove",P=>{if(!_)return;const R=P.clientX-x,D=P.clientY-M;if(R*R+D*D>256){y=!0;const C=Math.hypot(R,D),B=R/C,H=D/C,F=.78,Z=.62;p.joystickVec.x=B*F-H*Z,p.joystickVec.y=B*Z+H*F}});const w=P=>{if(_&&(_=!1,p.joystickVec.x=0,p.joystickVec.y=0,!y)){const R=h.screenToWorld(P.clientX,P.clientY,r,l);R&&p.handleWorldTap(R.x,R.y)}};i.addEventListener("pointerup",w),i.addEventListener("pointercancel",w);const b=new Set,S=()=>{let P=0,R=0;if((b.has("KeyA")||b.has("ArrowLeft"))&&(P-=1),(b.has("KeyD")||b.has("ArrowRight"))&&(P+=1),(b.has("KeyW")||b.has("ArrowUp"))&&(R-=1),(b.has("KeyS")||b.has("ArrowDown"))&&(R+=1),P!==0||R!==0){const D=Math.hypot(P,R),C=P/D,B=R/D,H=.78,F=.62;p.joystickVec.x=C*H-B*F,p.joystickVec.y=C*F+B*H}else p.joystickVec.x=0,p.joystickVec.y=0};window.addEventListener("keydown",P=>{if(!(P.target instanceof HTMLInputElement||P.target instanceof HTMLTextAreaElement))if(b.add(P.code),S(),P.code>="Digit1"&&P.code<="Digit5"){const R=Number(P.code.replace("Digit",""))-1,D=p.getActiveSkillSlots();D[R]&&p.castSkill(D[R])}else P.code==="KeyQ"?p.drinkPotion("hp"):P.code==="KeyE"?p.drinkPotion("mp"):P.code==="KeyM"?c.toggleModal("minimap"):P.code==="Space"?(P.preventDefault(),p.player.autoSettings.autoHunt=!p.player.autoSettings.autoHunt,p.markDirty(),c.syncNow()):P.code==="Escape"&&c.panels.close()}),window.addEventListener("keyup",P=>{b.delete(P.code),S()});let L=performance.now();function k(P){const R=(P-L)/1e3;L=P,f.recordFrame(R),p.update(R),n&&n.setTransform(d,0,0,d,0,0),h.render(n,r,l,p),c.update(Math.min(.05,Math.max(.001,R))),requestAnimationFrame(k)}requestAnimationFrame(k)}Ex();
