(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Ka={high:{tier:"high",maxDpr:1.75,particleBudgetRatio:1,enableCaustics:!0,enableAmbientParticles:!0,glowDetail:1},medium:{tier:"medium",maxDpr:1.35,particleBudgetRatio:.62,enableCaustics:!0,enableAmbientParticles:!0,glowDetail:.65},low:{tier:"low",maxDpr:1,particleBudgetRatio:.32,enableCaustics:!1,enableAmbientParticles:!1,glowDetail:.35}};class Xc{tier="high";frameAccum=0;timeAccum=0;lowStreak=0;highStreak=0;fps=60;onTierChanged;constructor(e){this.onTierChanged=e}getProfile(){return Ka[this.tier]}getEffectiveDpr(e){const t=Math.max(1,e||1);return Math.min(t,Ka[this.tier].maxDpr)}recordFrame(e){if(e<=0||e>.16||(this.frameAccum+=1,this.timeAccum+=e,this.timeAccum<1))return!1;this.fps=Math.round(this.frameAccum/this.timeAccum),this.frameAccum=0,this.timeAccum=0;let t=!1;return this.fps<36?(this.lowStreak+=1,this.highStreak=0,this.lowStreak>=2&&(this.lowStreak=0,this.tier==="high"?(this.tier="medium",t=!0):this.tier==="medium"&&(this.tier="low",t=!0))):this.fps>=56?(this.highStreak+=1,this.lowStreak=0,this.highStreak>=5&&(this.highStreak=0,this.tier==="low"?(this.tier="medium",t=!0):this.tier==="medium"&&(this.tier="high",t=!0))):(this.lowStreak=0,this.highStreak=0),t&&this.onTierChanged?.(Ka[this.tier]),t}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zo="187",mh=0,xl=1,gh=2,va=1,Yc=2,Ms=3,Ai=0,en=1,lt=2,Qi=0,Ts=1,De=2,yl=3,bl=4,vh=5,ji=100,_h=101,xh=102,yh=103,bh=104,Mh=200,Sh=201,wh=202,Eh=203,Kc=204,Zc=205,Th=206,Ah=207,Ch=208,Rh=209,Ih=210,Ph=211,Lh=212,kh=213,Dh=214,Br=0,Or=1,zr=2,Cs=3,Hr=4,Gr=5,qr=6,Wr=7,jc=0,Nh=1,Uh=2,Qn=0,Jc=1,Qc=2,ed=3,Ho=4,td=5,nd=6,id=7,sd=300,ss=301,Rs=302,Za=303,ja=304,Is=1e3,Jn=1001,$r=1002,Gt=1003,Fh=1004,Gs=1005,Qt=1006,Ja=1007,ui=1008,on=1009,ad=1010,rd=1011,Ps=1012,Go=1013,qn=1014,Bn=1015,Wn=1016,qo=1017,Wo=1018,as=1020,od=35902,ld=35899,cd=1021,dd=1022,On=1023,gi=1026,fi=1027,hd=1028,$o=1029,Ci=1030,Vo=1031,Xo=1033,_a=33776,xa=33777,ya=33778,ba=33779,Vr=35840,Xr=35841,Yr=35842,Kr=35843,Zr=36196,jr=37492,Jr=37496,Qr=37488,eo=37489,Ta=37490,to=37491,no=37808,io=37809,so=37810,ao=37811,ro=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,vo=36492,_o=36494,xo=36495,yo=36283,bo=36284,Aa=36285,Mo=36286,Bh=3200,So=0,Oh=1,hi="",Pt="srgb",Ca="srgb-linear",Ra="linear",ut="srgb",Qa=7680,zh=519,Hh=512,Gh=513,qh=514,ud=515,Wh=516,$h=517,fd=518,pd=519,md=35044,Ml="300 es",Cn=2e3,Ls=2001;function Vh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xh(){const i=Ia("canvas");return i.style.display="block",i}const Sl={};function Pa(...i){const e="THREE."+i.shift();console.log(e,...i)}function gd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=gd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=gd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ma(...i){const e=i.join(" ");e in Sl||(Sl[e]=!0,He(...i))}function Yh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Kh={[Br]:Br,[zr]:qr,[Hr]:Hr,[Cs]:Gr,[Or]:Or,[qr]:zr,[Wr]:Wr,[Gr]:Cs};class Li{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],er=Math.PI/180,wo=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function tr(i,e,t){return(1-t)*i+t*e}function jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ha(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,e){if(e.constructor===Float32Array)return i;const t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _d(i,e){if(e.constructor===Float32Array)return i;const t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}class Ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ds{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],h=n[s+1],p=n[s+2],u=n[s+3],d=a[r+0],c=a[r+1],f=a[r+2],g=a[r+3];if(u!==g||l!==d||h!==c||p!==f){let m=l*d+h*c+p*f+u*g;m<0&&(d=-d,c=-c,f=-f,g=-g,m=-m);let v=1-o;if(m<.9995){const _=Math.acos(m),x=Math.sin(_);v=Math.sin(v*_)/x,o=Math.sin(o*_)/x,l=l*v+d*o,h=h*v+c*o,p=p*v+f*o,u=u*v+g*o}else{l=l*v+d*o,h=h*v+c*o,p=p*v+f*o,u=u*v+g*o;const _=1/Math.sqrt(l*l+h*h+p*p+u*u);l*=_,h*=_,p*=_,u*=_}}e[t]=l,e[t+1]=h,e[t+2]=p,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],h=n[s+2],p=n[s+3],u=a[r],d=a[r+1],c=a[r+2],f=a[r+3];return e[t]=o*f+p*u+l*c-h*d,e[t+1]=l*f+p*d+h*u-o*c,e[t+2]=h*f+p*c+o*d-l*u,e[t+3]=p*f-o*u-l*d-h*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(n/2),p=o(s/2),u=o(a/2),d=l(n/2),c=l(s/2),f=l(a/2);switch(r){case"XYZ":this._x=d*p*u+h*c*f,this._y=h*c*u-d*p*f,this._z=h*p*f+d*c*u,this._w=h*p*u-d*c*f;break;case"YXZ":this._x=d*p*u+h*c*f,this._y=h*c*u-d*p*f,this._z=h*p*f-d*c*u,this._w=h*p*u+d*c*f;break;case"ZXY":this._x=d*p*u-h*c*f,this._y=h*c*u+d*p*f,this._z=h*p*f+d*c*u,this._w=h*p*u-d*c*f;break;case"ZYX":this._x=d*p*u-h*c*f,this._y=h*c*u+d*p*f,this._z=h*p*f-d*c*u,this._w=h*p*u+d*c*f;break;case"YZX":this._x=d*p*u+h*c*f,this._y=h*c*u+d*p*f,this._z=h*p*f-d*c*u,this._w=h*p*u-d*c*f;break;case"XZY":this._x=d*p*u-h*c*f,this._y=h*c*u-d*p*f,this._z=h*p*f+d*c*u,this._w=h*p*u+d*c*f;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],p=t[6],u=t[10],d=n+o+u;if(d>0){const c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(p-l)*c,this._y=(a-h)*c,this._z=(r-s)*c}else if(n>o&&n>u){const c=2*Math.sqrt(1+n-o-u);this._w=(p-l)/c,this._x=.25*c,this._y=(s+r)/c,this._z=(a+h)/c}else if(o>u){const c=2*Math.sqrt(1+o-n-u);this._w=(a-h)/c,this._x=(s+r)/c,this._y=.25*c,this._z=(l+p)/c}else{const c=2*Math.sqrt(1+u-n-o);this._w=(r-s)/c,this._x=(a+h)/c,this._y=(l+p)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,p=t._w;return this._x=n*p+r*o+s*h-a*l,this._y=s*p+r*l+a*o-n*h,this._z=a*p+r*h+n*l-s*o,this._w=r*p-n*o-s*l-a*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),p=Math.sin(h);l=Math.sin(l*h)/p,t=Math.sin(t*h)/p,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*s-o*n),p=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+l*h+r*u-o*p,this.y=n+l*p+o*h-a*u,this.z=s+l*u+a*p-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nr.copy(this).projectOnVector(e),this.sub(nr)}reflect(e){return this.sub(nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nr=new z,wl=new ds;class $e{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h)}set(e,t,n,s,a,r,o,l,h){const p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=a,p[5]=l,p[6]=n,p[7]=r,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],p=n[4],u=n[7],d=n[2],c=n[5],f=n[8],g=s[0],m=s[3],v=s[6],_=s[1],x=s[4],y=s[7],M=s[2],E=s[5],b=s[8];return a[0]=r*g+o*_+l*M,a[3]=r*m+o*x+l*E,a[6]=r*v+o*y+l*b,a[1]=h*g+p*_+u*M,a[4]=h*m+p*x+u*E,a[7]=h*v+p*y+u*b,a[2]=d*g+c*_+f*M,a[5]=d*m+c*x+f*E,a[8]=d*v+c*y+f*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],p=e[8];return t*r*p-t*o*h-n*a*p+n*o*l+s*a*h-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],p=e[8],u=p*r-o*h,d=o*l-p*a,c=h*a-r*l,f=t*u+n*d+s*c;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/f;return e[0]=u*g,e[1]=(s*h-p*n)*g,e[2]=(o*n-s*r)*g,e[3]=d*g,e[4]=(p*t-s*l)*g,e[5]=(s*a-o*t)*g,e[6]=c*g,e[7]=(n*l-h*t)*g,e[8]=(r*t-n*a)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*r+h*o)+r+e,-s*h,s*l,-s*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ir.makeScale(e,t)),this}rotate(e){return Ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ir.makeRotation(-e)),this}translate(e,t){return Ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new $e,El=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){const i={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ut&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ut&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ca]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const nt=Jh();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class Qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Ia("canvas")),Di.width=e.width,Di.height=e.height;const s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ei(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eu=0;class Yo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(sr(s[r].image)):a.push(sr(s[r]))}else a=sr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let tu=0;const ar=new z;class Xt extends Li{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Jn,s=Jn,a=Qt,r=ui,o=On,l=on,h=Xt.DEFAULT_ANISOTROPY,p=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ki(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=sd;Xt.DEFAULT_ANISOTROPY=1;class wt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,h=l[0],p=l[4],u=l[8],d=l[1],c=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(p-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(p+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(h+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(h+1)/2,y=(c+1)/2,M=(v+1)/2,E=(p+d)/4,b=(u+g)/4,S=(f+m)/4;return x>y&&x>M?x<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(x),s=E/n,a=b/n):y>M?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=E/s,a=S/s):M<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(M),n=b/a,s=S/a),this.set(n,s,a,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-p)*(d-p));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-g)/_,this.z=(d-p)/_,this.w=Math.acos((h+c+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nu extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Xt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends nu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xd extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class iu extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,o,l,h,p,u,d,c,f,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h,p,u,d,c,f,g,m)}set(e,t,n,s,a,r,o,l,h,p,u,d,c,f,g,m){const v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=a,v[5]=r,v[9]=o,v[13]=l,v[2]=h,v[6]=p,v[10]=u,v[14]=d,v[3]=c,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),a=1/Ni.setFromMatrixColumn(e,1).length(),r=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),p=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*p,c=r*u,f=o*p,g=o*u;t[0]=l*p,t[4]=-l*u,t[8]=h,t[1]=c+f*h,t[5]=d-g*h,t[9]=-o*l,t[2]=g-d*h,t[6]=f+c*h,t[10]=r*l}else if(e.order==="YXZ"){const d=l*p,c=l*u,f=h*p,g=h*u;t[0]=d+g*o,t[4]=f*o-c,t[8]=r*h,t[1]=r*u,t[5]=r*p,t[9]=-o,t[2]=c*o-f,t[6]=g+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*p,c=l*u,f=h*p,g=h*u;t[0]=d-g*o,t[4]=-r*u,t[8]=f+c*o,t[1]=c+f*o,t[5]=r*p,t[9]=g-d*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*p,c=r*u,f=o*p,g=o*u;t[0]=l*p,t[4]=f*h-c,t[8]=d*h+g,t[1]=l*u,t[5]=g*h+d,t[9]=c*h-f,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,c=r*h,f=o*l,g=o*h;t[0]=l*p,t[4]=g-d*u,t[8]=f*u+c,t[1]=u,t[5]=r*p,t[9]=-o*p,t[2]=-h*p,t[6]=c*u+f,t[10]=d-g*u}else if(e.order==="XZY"){const d=r*l,c=r*h,f=o*l,g=o*h;t[0]=l*p,t[4]=-u,t[8]=h*p,t[1]=d*u+g,t[5]=r*p,t[9]=c*u-f,t[2]=f*u-c,t[6]=o*p,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(su,e,au)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ri.crossVectors(n,nn),ri.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ri.crossVectors(n,nn)),ri.normalize(),qs.crossVectors(nn,ri),s[0]=ri.x,s[4]=qs.x,s[8]=nn.x,s[1]=ri.y,s[5]=qs.y,s[9]=nn.y,s[2]=ri.z,s[6]=qs.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],p=n[1],u=n[5],d=n[9],c=n[13],f=n[2],g=n[6],m=n[10],v=n[14],_=n[3],x=n[7],y=n[11],M=n[15],E=s[0],b=s[4],S=s[8],k=s[12],L=s[1],P=s[5],R=s[9],N=s[13],I=s[2],B=s[6],G=s[10],F=s[14],j=s[3],$=s[7],Y=s[11],ee=s[15];return a[0]=r*E+o*L+l*I+h*j,a[4]=r*b+o*P+l*B+h*$,a[8]=r*S+o*R+l*G+h*Y,a[12]=r*k+o*N+l*F+h*ee,a[1]=p*E+u*L+d*I+c*j,a[5]=p*b+u*P+d*B+c*$,a[9]=p*S+u*R+d*G+c*Y,a[13]=p*k+u*N+d*F+c*ee,a[2]=f*E+g*L+m*I+v*j,a[6]=f*b+g*P+m*B+v*$,a[10]=f*S+g*R+m*G+v*Y,a[14]=f*k+g*N+m*F+v*ee,a[3]=_*E+x*L+y*I+M*j,a[7]=_*b+x*P+y*B+M*$,a[11]=_*S+x*R+y*G+M*Y,a[15]=_*k+x*N+y*F+M*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],p=e[2],u=e[6],d=e[10],c=e[14],f=e[3],g=e[7],m=e[11],v=e[15],_=l*c-h*d,x=o*c-h*u,y=o*d-l*u,M=r*c-h*p,E=r*d-l*p,b=r*u-o*p;return t*(g*_-m*x+v*y)-n*(f*_-m*M+v*E)+s*(f*x-g*M+v*b)-a*(f*y-g*E+m*b)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],h=e[6],p=e[10];return t*(r*p-o*h)-n*(a*p-o*l)+s*(a*h-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],p=e[8],u=e[9],d=e[10],c=e[11],f=e[12],g=e[13],m=e[14],v=e[15],_=t*o-n*r,x=t*l-s*r,y=t*h-a*r,M=n*l-s*o,E=n*h-a*o,b=s*h-a*l,S=p*g-u*f,k=p*m-d*f,L=p*v-c*f,P=u*m-d*g,R=u*v-c*g,N=d*v-c*m,I=_*N-x*R+y*P+M*L-E*k+b*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return e[0]=(o*N-l*R+h*P)*B,e[1]=(s*R-n*N-a*P)*B,e[2]=(g*b-m*E+v*M)*B,e[3]=(d*E-u*b-c*M)*B,e[4]=(l*L-r*N-h*k)*B,e[5]=(t*N-s*L+a*k)*B,e[6]=(m*y-f*b-v*x)*B,e[7]=(p*b-d*y+c*x)*B,e[8]=(r*R-o*L+h*S)*B,e[9]=(n*L-t*R-a*S)*B,e[10]=(f*E-g*y+v*_)*B,e[11]=(u*y-p*E-c*_)*B,e[12]=(o*k-r*P-l*S)*B,e[13]=(t*P-n*k+s*S)*B,e[14]=(g*x-f*M-m*_)*B,e[15]=(p*M-u*x+d*_)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,h=a*r,p=a*o;return this.set(h*r+n,h*o-s*l,h*l+s*o,0,h*o+s*l,p*o+n,p*l-s*r,0,h*l-s*o,p*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,p=r+r,u=o+o,d=a*h,c=a*p,f=a*u,g=r*p,m=r*u,v=o*u,_=l*h,x=l*p,y=l*u,M=n.x,E=n.y,b=n.z;return s[0]=(1-(g+v))*M,s[1]=(c+y)*M,s[2]=(f-x)*M,s[3]=0,s[4]=(c-y)*E,s[5]=(1-(d+v))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(f+x)*b,s[9]=(m-_)*b,s[10]=(1-(d+g))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Mn.copy(this);const h=1/r,p=1/o,u=1/l;return Mn.elements[0]*=h,Mn.elements[1]*=h,Mn.elements[2]*=h,Mn.elements[4]*=p,Mn.elements[5]*=p,Mn.elements[6]*=p,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=Cn,l=!1){const h=this.elements,p=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),c=(n+s)/(n-s);let f,g;if(l)f=a/(r-a),g=r*a/(r-a);else if(o===Cn)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Ls)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=c,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Cn,l=!1){const h=this.elements,p=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),c=-(n+s)/(n-s);let f,g;if(l)f=1/(r-a),g=r/(r-a);else if(o===Cn)f=-2/(r-a),g=-(r+a)/(r-a);else if(o===Ls)f=-1/(r-a),g=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=c,h[2]=0,h[6]=0,h[10]=f,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new z,Mn=new vt,su=new z(0,0,0),au=new z(1,1,1),ri=new z,qs=new z,nn=new z,Al=new vt,Cl=new ds;class vi{constructor(e=0,t=0,n=0,s=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],h=s[5],p=s[9],u=s[2],d=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,c),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-it(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,c),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-p,c),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class Ko{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ru=0;const Rl=new z,Ui=new ds,Vn=new vt,Ws=new z,ps=new z,ou=new z,lu=new ds,Il=new z(1,0,0),Pl=new z(0,1,0),Ll=new z(0,0,1),kl={type:"added"},cu={type:"removed"},Fi={type:"childadded",child:null},rr={type:"childremoved",child:null};class Bt extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new z,t=new vi,n=new ds,s=new z(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new $e}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Pl,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Rl.copy(e).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Pl,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ws.copy(e):Ws.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(ps,Ws,this.up):Vn.lookAt(Ws,ps,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Vn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cu),rr.child=e,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,ou),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,p=l.length;h<p;h++){const u=l[h];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),h=r(e.textures),p=r(e.images),u=r(e.shapes),d=r(e.skeletons),c=r(e.animations),f=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),c.length>0&&(n.animations=c),f.length>0&&(n.nodes=f)}return n.object=s,n;function r(o){const l=[];for(const h in o){const p=o[h];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new z(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class we extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const du={type:"move"};class or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),v=this._getHandJoint(h,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}const p=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=p.position.distanceTo(u.position),c=.02,f=.005;h.inputState.pinching&&d>c+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=c-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(du)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new we;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function lr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Zh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=lr(r,a,e+1/3),this.g=lr(r,a,e),this.b=lr(r,a,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(a){a!==void 0&&parseFloat(a)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return nt.workingToColorSpace(Vt.copy(this),e),Math.round(it(Vt.r*255,0,255))*65536+Math.round(it(Vt.g*255,0,255))*256+Math.round(it(Vt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,a=Vt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,h;const p=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=p<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=p,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Pt){nt.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL($s);const n=tr(oi.h,$s.h,t),s=tr(oi.s,$s.s,t),a=tr(oi.l,$s.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Se;Se.NAMES=yd;class mn{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new mn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hu extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Sn=new z,Xn=new z,cr=new z,Yn=new z,Bi=new z,Oi=new z,Dl=new z,dr=new z,hr=new z,ur=new z,fr=new wt,pr=new wt,mr=new wt;class xn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Sn.subVectors(s,t),Xn.subVectors(n,t),cr.subVectors(e,t);const r=Sn.dot(Sn),o=Sn.dot(Xn),l=Sn.dot(cr),h=Xn.dot(Xn),p=Xn.dot(cr),u=r*h-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,c=(h*l-o*p)*d,f=(r*p-o*l)*d;return a.set(1-c-f,f,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Yn.x),l.addScaledVector(r,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(fr,a.x),r.addScaledVector(pr,a.y),r.addScaledVector(mr,a.z),r}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Xn.subVectors(e,t),Sn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Sn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Bi.subVectors(s,n),Oi.subVectors(a,n),dr.subVectors(e,n);const l=Bi.dot(dr),h=Oi.dot(dr);if(l<=0&&h<=0)return t.copy(n);hr.subVectors(e,s);const p=Bi.dot(hr),u=Oi.dot(hr);if(p>=0&&u<=p)return t.copy(s);const d=l*u-p*h;if(d<=0&&l>=0&&p<=0&&l-p>0)return r=l/(l-p),t.copy(n).addScaledVector(Bi,r);ur.subVectors(e,a);const c=Bi.dot(ur),f=Oi.dot(ur);if(f>=0&&c<=f)return t.copy(a);const g=c*h-l*f;if(g<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(n).addScaledVector(Oi,o);const m=p*f-c*u;if(m<=0&&u-p>=0&&c-f>=0)return Dl.subVectors(a,s),o=(u-p)/(u-p+(c-f)),t.copy(s).addScaledVector(Dl,o);const v=1/(m+g+d);return r=g*v,o=d*v,t.copy(n).addScaledVector(Bi,r).addScaledVector(Oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Us{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,wn):wn.fromBufferAttribute(a,r),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),Xs.subVectors(this.max,ms),zi.subVectors(e.a,ms),Hi.subVectors(e.b,ms),Gi.subVectors(e.c,ms),li.subVectors(Hi,zi),ci.subVectors(Gi,Hi),Mi.subVectors(zi,Gi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Mi.z,Mi.y,li.z,0,-li.x,ci.z,0,-ci.x,Mi.z,0,-Mi.x,-li.y,li.x,0,-ci.y,ci.x,0,-Mi.y,Mi.x,0];return!gr(t,zi,Hi,Gi,Xs)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,zi,Hi,Gi,Xs))?!1:(Ys.crossVectors(li,ci),t=[Ys.x,Ys.y,Ys.z],gr(t,zi,Hi,Gi,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new z,new z,new z,new z,new z,new z,new z,new z],wn=new z,Vs=new Us,zi=new z,Hi=new z,Gi=new z,li=new z,ci=new z,Mi=new z,ms=new z,Xs=new z,Ys=new z,Si=new z;function gr(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Si.fromArray(i,a);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),h=t.dot(Si),p=n.dot(Si);if(Math.max(-Math.max(l,h,p),Math.min(l,h,p))>o)return!1}return!0}const Tt=new z,Ks=new Ge;let uu=0;class pi extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Ha(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.array)}}class bd extends pi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Md extends pi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends pi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fu=new Us,gs=new z,vr=new z;class Zo{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fu.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const t=gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(vr)),this.expandByPoint(gs.copy(e.center).sub(vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pu=0;const pn=new vt,_r=new Bt,qi=new z,sn=new Us,vs=new Us,Ft=new z;class tn extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vh(e)?Md:bd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new $e().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return _r.lookAt(e),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];sn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(sn.min,vs.min),sn.expandByPoint(Ft),Ft.addVectors(sn.max,vs.max),sn.expandByPoint(Ft)):(sn.expandByPoint(vs.min),sn.expandByPoint(vs.max))}sn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ft.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)Ft.fromBufferAttribute(o,h),l&&(qi.fromBufferAttribute(e,h),Ft.add(qi)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],h=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new z,l[k]=new z;const p=new z,u=new z,d=new z,c=new Ge,f=new Ge,g=new Ge,m=new z,v=new z;function _(k,L,P){h[k]=h[L]=h[P]=1,p.fromBufferAttribute(n,k),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,P),c.fromBufferAttribute(a,k),f.fromBufferAttribute(a,L),g.fromBufferAttribute(a,P),u.sub(p),d.sub(p),f.sub(c),g.sub(c);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),v.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[k].add(m),o[L].add(m),o[P].add(m),l[k].add(v),l[L].add(v),l[P].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let k=0,L=x.length;k<L;++k){const P=x[k],R=P.start,N=P.count;for(let I=R,B=R+N;I<B;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new z,M=new z,E=new z,b=new z;function S(k){E.fromBufferAttribute(s,k),b.copy(E);const L=o[k];y.copy(L),y.sub(E.multiplyScalar(E.dot(L))).normalize(),M.crossVectors(b,L);const R=M.dot(l[k])<0?-1:1;r.setXYZW(k,y.x,y.y,y.z,R)}for(let k=0,L=n.count;k<L;++k)h[k]&&S(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,c=n.count;d<c;d++)n.setXYZ(d,0,0,0);const s=new z,a=new z,r=new z,o=new z,l=new z,h=new z,p=new z,u=new z;if(e)for(let d=0,c=e.count;d<c;d+=3){const f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),p.subVectors(r,a),u.subVectors(s,a),p.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,m),o.add(p),l.add(p),h.add(p),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,c=t.count;d<c;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),p.subVectors(r,a),u.subVectors(s,a),p.cross(u),n.setXYZ(d+0,p.x,p.y,p.z),n.setXYZ(d+1,p.x,p.y,p.z),n.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){const h=o.array,p=o.itemSize,u=o.normalized,d=new h.constructor(l.length*p);let c=0,f=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?c=l[g]*o.data.stride+o.offset:c=l[g]*p;for(let v=0;v<p;v++)d[f++]=h[c++]}return new pi(d,p,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=e(l,n);t.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let p=0,u=h.length;p<u;p++){const d=h[p],c=e(d,n);l.push(c)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],p=[];for(let u=0,d=h.length;u<d;u++){const c=h[u];p.push(c.toJSON(e.data))}p.length>0&&(s[l]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const h in s){const p=s[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],u=a[h];for(let d=0,c=u.length;d<c;d++)p.push(u[d].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let h=0,p=r.length;h<p;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=md,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Nl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Kt=new z;class La{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ha(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new pi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new La(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.data.array)}}const xr=new z,gu=new z,vu=new $e;class jn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=xr.subVectors(n,t).cross(gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(xr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vu.getNormalMatrix(e),s=this.coplanarPoint(xr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _u=0;class hs extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Ts,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Zc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Rn extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Wi;const _s=new z,$i=new z,Vi=new z,Xi=new Ge,xs=new Ge,Sd=new vt,Zs=new z,ys=new z,js=new z,Ul=new Ge,yr=new Ge,Fl=new Ge;class Gn extends Bt{constructor(e=new Rn){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mu(t,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new La(n,3,0,!1)),Wi.setAttribute("uv",new La(n,2,3,!1))}this.geometry=Wi,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),Sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Vi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Js(Zs.set(-.5,-.5,0),Vi,r,$i,s,a),Js(ys.set(.5,-.5,0),Vi,r,$i,s,a),Js(js.set(.5,.5,0),Vi,r,$i,s,a),Ul.set(0,0),yr.set(1,0),Fl.set(1,1);let o=e.ray.intersectTriangle(Zs,ys,js,!1,_s);if(o===null&&(Js(ys.set(-.5,.5,0),Vi,r,$i,s,a),yr.set(0,1),o=e.ray.intersectTriangle(Zs,js,ys,!1,_s),o===null))return;const l=e.ray.origin.distanceTo(_s);l<e.near||l>e.far||t.push({distance:l,point:_s.clone(),uv:xn.getInterpolation(_s,Zs,ys,js,Ul,yr,Fl,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Js(i,e,t,n,s,a){Xi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xs.x=a*Xi.x-s*Xi.y,xs.y=s*Xi.x+a*Xi.y):xs.copy(Xi),i.copy(e),i.x+=xs.x,i.y+=xs.y,i.applyMatrix4(Sd)}const Zn=new z,br=new z,Qs=new z,ea=new z;class wd{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){br.copy(e).add(t).multiplyScalar(.5),Qs.copy(t).sub(e).normalize(),ea.copy(this.origin).sub(br);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Qs),o=ea.dot(this.direction),l=-ea.dot(Qs),h=ea.lengthSq(),p=Math.abs(1-r*r);let u,d,c,f;if(p>0)if(u=r*l-o,d=r*o-l,f=a*p,u>=0)if(d>=-f)if(d<=f){const g=1/p;u*=g,d*=g,c=u*(u+r*d+2*o)+d*(r*u+d+2*l)+h}else d=a,u=Math.max(0,-(r*d+o)),c=-u*u+d*(d+2*l)+h;else d=-a,u=Math.max(0,-(r*d+o)),c=-u*u+d*(d+2*l)+h;else d<=-f?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),c=-u*u+d*(d+2*l)+h):d<=f?(u=0,d=Math.min(Math.max(-a,-l),a),c=d*(d+2*l)+h):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),c=-u*u+d*(d+2*l)+h);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),c=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(br).addScaledVector(Qs,d),c}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const h=1/this.direction.x,p=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),p>=0?(a=(e.min.y-d.y)*p,r=(e.max.y-d.y)*p):(a=(e.max.y-d.y)*p,r=(e.min.y-d.y)*p),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,h=o.y,p=o.z,u=e.x-r.x,d=e.y-r.y,c=e.z-r.z,f=t.x-r.x,g=t.y-r.y,m=t.z-r.z,v=n.x-r.x,_=n.y-r.y,x=n.z-r.z,y=Math.abs(l),M=Math.abs(h),E=Math.abs(p);let b,S,k,L,P,R,N,I,B,G,F,j;if(y>=M&&y>=E?(k=l,R=u,B=f,j=v,l>=0?(b=h,S=p,L=d,P=c,N=g,I=m,G=_,F=x):(b=p,S=h,L=c,P=d,N=m,I=g,G=x,F=_)):M>=E?(k=h,R=d,B=g,j=_,h>=0?(b=p,S=l,L=c,P=u,N=m,I=f,G=x,F=v):(b=l,S=p,L=u,P=c,N=f,I=m,G=v,F=x)):(k=p,R=c,B=m,j=x,p>=0?(b=l,S=h,L=u,P=d,N=f,I=g,G=v,F=_):(b=h,S=l,L=d,P=u,N=g,I=f,G=_,F=v)),k===0)return null;const $=b/k,Y=S/k,ee=1/k,Me=L-$*R,Ie=P-Y*R,K=N-$*B,ne=I-Y*B,me=G-$*j,ve=F-Y*j,oe=me*ne-ve*K,Be=Me*ve-Ie*me,bt=K*Ie-ne*Me;if(s){if(oe<0||Be<0||bt<0)return null}else if((oe<0||Be<0||bt<0)&&(oe>0||Be>0||bt>0))return null;const ke=oe+Be+bt;if(ke===0)return null;const st=ee*(oe*R+Be*B+bt*j);return(ke>0?st<0:st>0)?null:this.at(st/ke,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bl=new vt,wi=new wd,ta=new Zo,Ol=new z,na=new z,ia=new z,sa=new z,Mr=new z,aa=new z,zl=new z,ra=new z;class C extends Bt{constructor(e=new tn,t=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){aa.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const p=o[l],u=a[l];p!==0&&(Mr.fromBufferAttribute(u,e),r?aa.addScaledVector(Mr,p):aa.addScaledVector(Mr.sub(t),p))}t.add(aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(a),wi.copy(e.ray).recast(e.near),!(ta.containsPoint(wi.origin)===!1&&(wi.intersectSphere(ta,Ol)===null||wi.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(Bl.copy(a).invert(),wi.copy(e.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,u=a.attributes.normal,d=a.groups,c=a.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){const m=d[f],v=r[m.materialIndex],_=Math.max(m.start,c.start),x=Math.min(o.count,Math.min(m.start+m.count,c.start+c.count));for(let y=_,M=x;y<M;y+=3){const E=o.getX(y),b=o.getX(y+1),S=o.getX(y+2);s=oa(this,v,e,n,h,p,u,E,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const f=Math.max(0,c.start),g=Math.min(o.count,c.start+c.count);for(let m=f,v=g;m<v;m+=3){const _=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=oa(this,r,e,n,h,p,u,_,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let f=0,g=d.length;f<g;f++){const m=d[f],v=r[m.materialIndex],_=Math.max(m.start,c.start),x=Math.min(l.count,Math.min(m.start+m.count,c.start+c.count));for(let y=_,M=x;y<M;y+=3){const E=y,b=y+1,S=y+2;s=oa(this,v,e,n,h,p,u,E,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const f=Math.max(0,c.start),g=Math.min(l.count,c.start+c.count);for(let m=f,v=g;m<v;m+=3){const _=m,x=m+1,y=m+2;s=oa(this,r,e,n,h,p,u,_,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xu(i,e,t,n,s,a,r,o){let l;if(e.side===en?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Ai,o),l===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(ra);return h<t.near||h>t.far?null:{distance:h,point:ra.clone(),object:i}}function oa(i,e,t,n,s,a,r,o,l,h){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(h,sa);const p=xu(i,e,t,n,na,ia,sa,zl);if(p){const u=new z;xn.getBarycoord(zl,na,ia,sa,u),s&&(p.uv=xn.getInterpolatedAttribute(s,o,l,h,u,new Ge)),a&&(p.uv1=xn.getInterpolatedAttribute(a,o,l,h,u,new Ge)),r&&(p.normal=xn.getInterpolatedAttribute(r,o,l,h,u,new z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new z,materialIndex:0};xn.getNormal(na,ia,sa,d.normal),p.face=d,p.barycoord=u}return p}class yu extends Xt{constructor(e=null,t=1,n=1,s,a,r,o,l,h=Gt,p=Gt,u,d){super(null,r,o,l,h,p,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ei=new Zo,bu=new Ge(.5,.5),la=new z;class ks{constructor(e=new jn,t=new jn,n=new jn,s=new jn,a=new jn,r=new jn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],h=a[3],p=a[4],u=a[5],d=a[6],c=a[7],f=a[8],g=a[9],m=a[10],v=a[11],_=a[12],x=a[13],y=a[14],M=a[15];if(s[0].setComponents(h-r,c-p,v-f,M-_).normalize(),s[1].setComponents(h+r,c+p,v+f,M+_).normalize(),s[2].setComponents(h+o,c+u,v+g,M+x).normalize(),s[3].setComponents(h-o,c-u,v-g,M-x).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(h-l,c-d,v-m,M-y).normalize();else if(s[4].setComponents(h-l,c-d,v-m,M-y).normalize(),t===Cn)s[5].setComponents(h+l,c+d,v+m,M+y).normalize();else if(t===Ls)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=bu.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hl=new vt;class jo{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Hl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(Hl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new jo().copy(this)}}class Ed extends Xt{constructor(e=[],t=ss,n,s,a,r,o,l,h,p){super(e,t,n,s,a,r,o,l,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jt extends Xt{constructor(e,t,n,s,a,r,o,l,h){super(e,t,n,s,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends Xt{constructor(e,t,n=qn,s,a,r,o=Gt,l=Gt,h,p=gi,u=1){if(p!==gi&&p!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,r,o,l,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Td extends rs{constructor(e,t=qn,n=ss,s,a,r=Gt,o=Gt,l,h=gi){const p={width:e,height:e,depth:1},u=[p,p,p,p,p,p];super(e,e,t,n,s,a,r,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ad extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class je extends tn{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],p=[],u=[];let d=0,c=0;f("z","y","x",-1,-1,n,t,e,r,a,0),f("z","y","x",1,-1,n,t,-e,r,a,1),f("x","z","y",1,1,e,n,t,s,r,2),f("x","z","y",1,-1,e,n,-t,s,r,3),f("x","y","z",1,-1,e,t,n,s,a,4),f("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(u,2));function f(g,m,v,_,x,y,M,E,b,S,k){const L=y/b,P=M/S,R=y/2,N=M/2,I=E/2,B=b+1,G=S+1;let F=0,j=0;const $=new z;for(let Y=0;Y<G;Y++){const ee=Y*P-N;for(let Me=0;Me<B;Me++){const Ie=Me*L-R;$[g]=Ie*_,$[m]=ee*x,$[v]=I,h.push($.x,$.y,$.z),$[g]=0,$[m]=0,$[v]=E>0?1:-1,p.push($.x,$.y,$.z),u.push(Me/b),u.push(1-Y/S),F+=1}}for(let Y=0;Y<S;Y++)for(let ee=0;ee<b;ee++){const Me=d+ee+B*Y,Ie=d+ee+B*(Y+1),K=d+(ee+1)+B*(Y+1),ne=d+(ee+1)+B*Y;l.push(Me,Ie,ne),l.push(Ie,K,ne),j+=6}o.addGroup(c,j,k),c+=j,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ka extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],h=new z,p=new Ge;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const c=n+u/t*s;h.x=e*Math.cos(c),h.y=e*Math.sin(c),r.push(h.x,h.y,h.z),o.push(0,0,1),p.x=(r[d]/e+1)/2,p.y=(r[d+1]/e+1)/2,l.push(p.x,p.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ee extends tn{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),a=Math.floor(a);const p=[],u=[],d=[],c=[];let f=0;const g=[],m=n/2;let v=0;_(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(p),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(c,2));function _(){const y=new z,M=new z;let E=0;const b=(t-e)/n;for(let S=0;S<=a;S++){const k=[],L=S/a,P=L*(t-e)+e;for(let R=0;R<=s;R++){const N=R/s,I=N*l+o,B=Math.sin(I),G=Math.cos(I);M.x=P*B,M.y=-L*n+m,M.z=P*G,u.push(M.x,M.y,M.z),y.set(B,b,G).normalize(),d.push(y.x,y.y,y.z),c.push(N,1-L),k.push(f++)}g.push(k)}for(let S=0;S<s;S++)for(let k=0;k<a;k++){const L=g[k][S],P=g[k+1][S],R=g[k+1][S+1],N=g[k][S+1];(e>0||k!==0)&&(p.push(L,P,N),E+=3),(t>0||k!==a-1)&&(p.push(P,R,N),E+=3)}h.addGroup(v,E,0),v+=E}function x(y){const M=f,E=new Ge,b=new z;let S=0;const k=y===!0?e:t,L=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*L,0),d.push(0,L,0),c.push(.5,.5),f++;const P=f;for(let R=0;R<=s;R++){const I=R/s*l+o,B=Math.cos(I),G=Math.sin(I);b.x=k*G,b.y=m*L,b.z=k*B,u.push(b.x,b.y,b.z),d.push(0,L,0),E.x=B*.5+.5,E.y=G*.5*L+.5,c.push(E.x,E.y),f++}for(let R=0;R<s;R++){const N=M+R,I=P+R;y===!0?p.push(I,I+1,N):p.push(I+1,I,N),S+=3}h.addGroup(v,S,y===!0?1:2),v+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ee(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ze extends Ee{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new ze(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ga extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),h(n),p(),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(a.slice(),3)),this.setAttribute("uv",new pt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new z,y=new z,M=new z;for(let E=0;E<t.length;E+=3)c(t[E+0],x),c(t[E+1],y),c(t[E+2],M),l(x,y,M,_)}function l(_,x,y,M){const E=M+1,b=[];for(let S=0;S<=E;S++){b[S]=[];const k=_.clone().lerp(y,S/E),L=x.clone().lerp(y,S/E),P=E-S;for(let R=0;R<=P;R++)R===0&&S===E?b[S][R]=k:b[S][R]=k.clone().lerp(L,R/P)}for(let S=0;S<E;S++)for(let k=0;k<2*(E-S)-1;k++){const L=Math.floor(k/2);k%2===0?(d(b[S][L+1]),d(b[S+1][L]),d(b[S][L])):(d(b[S][L+1]),d(b[S+1][L+1]),d(b[S+1][L]))}}function h(_){const x=new z;for(let y=0;y<a.length;y+=3)x.x=a[y+0],x.y=a[y+1],x.z=a[y+2],x.normalize().multiplyScalar(_),a[y+0]=x.x,a[y+1]=x.y,a[y+2]=x.z}function p(){const _=new z;for(let x=0;x<a.length;x+=3){_.x=a[x+0],_.y=a[x+1],_.z=a[x+2];const y=m(_)/2/Math.PI+.5,M=v(_)/Math.PI+.5;r.push(y,1-M)}f(),u()}function u(){for(let _=0;_<r.length;_+=6){const x=r[_+0],y=r[_+2],M=r[_+4],E=Math.max(x,y,M),b=Math.min(x,y,M);E>.9&&b<.1&&(x<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),M<.2&&(r[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function c(_,x){const y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function f(){const _=new z,x=new z,y=new z,M=new z,E=new Ge,b=new Ge,S=new Ge;for(let k=0,L=0;k<a.length;k+=9,L+=6){_.set(a[k+0],a[k+1],a[k+2]),x.set(a[k+3],a[k+4],a[k+5]),y.set(a[k+6],a[k+7],a[k+8]),E.set(r[L+0],r[L+1]),b.set(r[L+2],r[L+3]),S.set(r[L+4],r[L+5]),M.copy(_).add(x).add(y).divideScalar(3);const P=m(M);g(E,L+0,_,P),g(b,L+2,x,P),g(S,L+4,y,P)}}function g(_,x,y,M){M<0&&_.x===1&&(r[x]=_.x-1),y.x===0&&y.z===0&&(r[x]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function v(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.vertices,e.indices,e.radius,e.detail)}}class Ht extends Ga{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ht(e.radius,e.detail)}}class At extends Ga{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new At(e.radius,e.detail)}}class Ze extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,p=l+1,u=e/o,d=t/l,c=[],f=[],g=[],m=[];for(let v=0;v<p;v++){const _=v*d-r;for(let x=0;x<h;x++){const y=x*u-a;f.push(y,-_,0),g.push(0,0,1),m.push(x/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<o;_++){const x=_+h*v,y=_+h*(v+1),M=_+1+h*(v+1),E=_+1+h*v;c.push(x,y,E),c.push(y,M,E)}this.setIndex(c),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ri extends tn{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],h=[],p=[];let u=e;const d=(t-e)/s,c=new z,f=new Ge;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const v=a+m/n*r;c.x=u*Math.cos(v),c.y=u*Math.sin(v),l.push(c.x,c.y,c.z),h.push(0,0,1),f.x=(c.x/t+1)/2,f.y=(c.y/t+1)/2,p.push(f.x,f.y)}u+=d}for(let g=0;g<s;g++){const m=g*(n+1);for(let v=0;v<n;v++){const _=v+m,x=_,y=_+n+1,M=_+n+2,E=_+1;o.push(x,y,E),o.push(y,M,E)}}this.setIndex(o),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dt extends tn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let h=0;const p=[],u=new z,d=new z,c=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){const _=[],x=v/n,y=r+x*o,M=e*Math.cos(y),E=Math.sqrt(e*e-M*M);let b=0;v===0&&r===0?b=.5/t:v===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){const k=S/t,L=s+k*a;u.x=-E*Math.cos(L),u.y=M,u.z=E*Math.sin(L),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(k+b,1-x),_.push(h++)}p.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){const x=p[v][_+1],y=p[v][_],M=p[v+1][_],E=p[v+1][_+1];(v!==0||r>0)&&c.push(x,y,E),(v!==n-1||l<Math.PI)&&c.push(y,M,E)}this.setIndex(c),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ln extends tn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],h=[],p=[],u=[],d=new z,c=new z,f=new z;for(let g=0;g<=n;g++){const m=r+g/n*o;for(let v=0;v<=s;v++){const _=v/s*a;c.x=(e+t*Math.cos(m))*Math.cos(_),c.y=(e+t*Math.cos(m))*Math.sin(_),c.z=t*Math.sin(m),h.push(c.x,c.y,c.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(c,d).normalize(),p.push(f.x,f.y,f.z),u.push(v/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){const v=(s+1)*g+m-1,_=(s+1)*(g-1)+m-1,x=(s+1)*(g-1)+m,y=(s+1)*g+m;l.push(v,_,y),l.push(_,x,y)}this.setIndex(l),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function os(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Gl(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gl(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=os(i[t]);for(const s in n)e[s]=n[s]}return e}function Gl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Su={clone:os,merge:Zt};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Mu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Tu extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class be extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Au extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cu extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Jo extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ru extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Sr=new vt,ql=new z,Wl=new z;class Rd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sr,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,h=s?s.y/a.y:0;e.coordinateSystem===Ls||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Sr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ca=new z,da=new ds,Pn=new z;class Id extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,da,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,da,Pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ca,da,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,da,Pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const di=new z,$l=new Ge,Vl=new Ge;class _n extends Id{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,$l,Vl),t.subVectors(Vl,$l)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Iu extends Rd{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}}class Ss extends Jo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Pd extends Id{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pu extends Rd{constructor(){super(new Pd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lu extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Yi=-90,Ki=1;class Eo extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Yi,Ki,e,t);s.layers=this.layers,this.add(s);const a=new _n(Yi,Ki,e,t);a.layers=this.layers,this.add(a);const r=new _n(Yi,Ki,e,t);r.layers=this.layers,this.add(r);const o=new _n(Yi,Ki,e,t);o.layers=this.layers,this.add(o);const l=new _n(Yi,Ki,e,t);l.layers=this.layers,this.add(l);const h=new _n(Yi,Ki,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const h of t)this.remove(h);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,p]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(u,d,c),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class ku extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Xl=new vt;class Du{constructor(e,t,n=0,s=1/0){this.ray=new wd(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xl),this}intersectObject(e,t=!0,n=[]){return To(e,this,n,t),n.sort(Yl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)To(e[s],this,n,t);return n.sort(Yl),n}}function Yl(i,e){return i.distance-e.distance}function To(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)To(a[r],e,t,!0)}}function Kl(i,e,t,n){const s=Nu(n);switch(t){case cd:return i*e;case hd:return i*e/s.components*s.byteLength;case $o:return i*e/s.components*s.byteLength;case Ci:return i*e*2/s.components*s.byteLength;case Vo:return i*e*2/s.components*s.byteLength;case dd:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case Xo:return i*e*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xr:case Kr:return Math.max(i,16)*Math.max(e,8)/4;case Vr:case Yr:return Math.max(i,8)*Math.max(e,8)/2;case Zr:case jr:case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Ta:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case _o:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nu(i){switch(i){case on:case ad:return{byteLength:1,components:1};case Ps:case rd:case Wn:return{byteLength:2,components:1};case qo:case Wo:return{byteLength:2,components:4};case qn:case Go:case Bn:return{byteLength:4,components:1};case od:case ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ld(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Uu(i){const e=new WeakMap;function t(o,l){const h=o.array,p=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,p),o.onUploadCallback();let c;if(h instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)c=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=i.SHORT;else if(h instanceof Uint32Array)c=i.UNSIGNED_INT;else if(h instanceof Int32Array)c=i.INT;else if(h instanceof Int8Array)c=i.BYTE;else if(h instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const p=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,p);else{u.sort((c,f)=>c.start-f.start);let d=0;for(let c=1;c<u.length;c++){const f=u[d],g=u[c];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++d,u[d]=g)}u.length=d+1;for(let c=0,f=u.length;c<f;c++){const g=u[c];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:a,update:r}}var Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qu=`#ifdef USE_AOMAP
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
#endif`,Wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$u=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,ju=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Nf=`uniform sampler2D dfgLUT;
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
}`,Uf=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform float backgroundBlurriness;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,sm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,dm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Fu,alphahash_pars_fragment:Bu,alphamap_fragment:Ou,alphamap_pars_fragment:zu,alphatest_fragment:Hu,alphatest_pars_fragment:Gu,aomap_fragment:qu,aomap_pars_fragment:Wu,batching_pars_vertex:$u,batching_vertex:Vu,begin_vertex:Xu,beginnormal_vertex:Yu,bsdfs:Ku,iridescence_fragment:Zu,bumpmap_pars_fragment:ju,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:af,color_vertex:rf,common:of,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:df,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:vf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Rf,envmap_vertex:xf,fog_vertex:yf,fog_pars_vertex:bf,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Tf,lights_lambert_pars_fragment:Af,lights_pars_begin:Cf,lights_toon_fragment:If,lights_toon_pars_fragment:Pf,lights_phong_fragment:Lf,lights_phong_pars_fragment:kf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:Uf,lights_fragment_maps:Ff,lights_fragment_end:Bf,lightprobes_pars_fragment:Of,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:qf,map_fragment:Wf,map_pars_fragment:$f,map_particle_fragment:Vf,map_particle_pars_fragment:Xf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Zf,morphcolor_vertex:jf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:ep,normal_fragment_begin:tp,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:ap,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:dp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:bp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:wp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Ip,transmission_fragment:Pp,transmission_pars_fragment:Lp,uv_pars_fragment:kp,uv_pars_vertex:Dp,uv_vertex:Np,worldpos_vertex:Up,background_vert:Fp,background_frag:Bp,backgroundCube_vert:Op,backgroundCube_frag:zp,cube_vert:Hp,cube_frag:Gp,depth_vert:qp,depth_frag:Wp,distance_vert:$p,distance_frag:Vp,equirect_vert:Xp,equirect_frag:Yp,linedashed_vert:Kp,linedashed_frag:Zp,meshbasic_vert:jp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:em,meshmatcap_vert:tm,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:am,meshphong_frag:rm,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:dm,points_vert:hm,points_frag:um,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},xe={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Nn={basic:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Zt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Zt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Zt([xe.points,xe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Zt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Zt([xe.common,xe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Zt([xe.sprite,xe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Zt([xe.common,xe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Zt([xe.lights,xe.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nn.physical={uniforms:Zt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ha={r:0,b:0,g:0},vm=new vt,kd=new $e;kd.set(-1,0,0,0,1,0,0,0,1);function _m(i,e,t,n,s,a){const r=new Se(0);let o=s===!0?0:1,l,h,p=null,u=0,d=null;function c(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){const y=_.backgroundBlurriness>0;x=e.get(x,y)}return x}function f(_){let x=!1;const y=c(_);y===null?m(r,o):y&&y.isColor&&(m(y,1),x=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const y=c(x);y&&y.isCubeTexture?(h===void 0&&(h=new C(new je(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:os(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(kd),h.material.toneMapped=nt.getTransfer(y.colorSpace)!==ut,(p!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new C(new Ze(2,2),new Ii({name:"BackgroundMaterial",uniforms:os(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=nt.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,x){_.getRGB(ha,Cd(i)),t.buffers.color.setClear(ha.r,ha.g,ha.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,x=1){r.set(_),o=x,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(r,o)},render:f,addToRenderList:g,dispose:v}}function xm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(P,R,N,I,B){let G=!1;const F=u(P,I,N,R);a!==F&&(a=F,h(a.object)),G=c(P,I,N,B),G&&f(P,I,N,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,y(P,R,N,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function p(P){return i.deleteVertexArray(P)}function u(P,R,N,I){const B=I.wireframe===!0;let G=n[R.id];G===void 0&&(G={},n[R.id]=G);const F=P.isInstancedMesh===!0?P.id:0;let j=G[F];j===void 0&&(j={},G[F]=j);let $=j[N.id];$===void 0&&($={},j[N.id]=$);let Y=$[B];return Y===void 0&&(Y=d(l()),$[B]=Y),Y}function d(P){const R=[],N=[],I=[];for(let B=0;B<t;B++)R[B]=0,N[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:I,object:P,attributes:{},index:null}}function c(P,R,N,I){const B=a.attributes,G=R.attributes;let F=0;const j=N.getAttributes();for(const $ in j)if(j[$].location>=0){const ee=B[$];let Me=G[$];if(Me===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),ee===void 0||ee.attribute!==Me||Me&&ee.data!==Me.data)return!0;F++}return a.attributesNum!==F||a.index!==I}function f(P,R,N,I){const B={},G=R.attributes;let F=0;const j=N.getAttributes();for(const $ in j)if(j[$].location>=0){let ee=G[$];ee===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));const Me={};Me.attribute=ee,ee&&ee.data&&(Me.data=ee.data),B[$]=Me,F++}a.attributes=B,a.attributesNum=F,a.index=I}function g(){const P=a.newAttributes;for(let R=0,N=P.length;R<N;R++)P[R]=0}function m(P){v(P,0)}function v(P,R){const N=a.newAttributes,I=a.enabledAttributes,B=a.attributeDivisors;N[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),B[P]!==R&&(i.vertexAttribDivisor(P,R),B[P]=R)}function _(){const P=a.newAttributes,R=a.enabledAttributes;for(let N=0,I=R.length;N<I;N++)R[N]!==P[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function x(P,R,N,I,B,G,F){F===!0?i.vertexAttribIPointer(P,R,N,B,G):i.vertexAttribPointer(P,R,N,I,B,G)}function y(P,R,N,I){g();const B=I.attributes,G=N.getAttributes(),F=R.defaultAttributeValues;for(const j in G){const $=G[j];if($.location>=0){let Y=B[j];if(Y===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){const ee=Y.normalized,Me=Y.itemSize,Ie=e.get(Y);if(Ie===void 0)continue;const K=Ie.buffer,ne=Ie.type,me=Ie.bytesPerElement,ve=ne===i.INT||ne===i.UNSIGNED_INT||Y.gpuType===Go;if(Y.isInterleavedBufferAttribute){const oe=Y.data,Be=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,bt=Y.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let ke=0;ke<$.locationSize;ke++)v($.location+ke,oe.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ke=0;ke<$.locationSize;ke++)m($.location+ke);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ke=0;ke<$.locationSize;ke++)x($.location+ke,Me/$.locationSize,ne,ee,Be*me,(bt+Me/$.locationSize*ke)*me,ve)}else{if(Y.isInstancedBufferAttribute){for(let oe=0;oe<$.locationSize;oe++)v($.location+oe,Y.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<$.locationSize;oe++)m($.location+oe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let oe=0;oe<$.locationSize;oe++)x($.location+oe,Me/$.locationSize,ne,ee,Me*me,Me/$.locationSize*oe*me,ve)}}else if(F!==void 0){const ee=F[j];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv($.location,ee);break;case 3:i.vertexAttrib3fv($.location,ee);break;case 4:i.vertexAttrib4fv($.location,ee);break;default:i.vertexAttrib1fv($.location,ee)}}}}_()}function M(){k();for(const P in n){const R=n[P];for(const N in R){const I=R[N];for(const B in I){const G=I[B];for(const F in G)p(G[F].object),delete G[F];delete I[B]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;const R=n[P.id];for(const N in R){const I=R[N];for(const B in I){const G=I[B];for(const F in G)p(G[F].object),delete G[F];delete I[B]}}delete n[P.id]}function b(P){for(const R in n){const N=n[R];for(const I in N){const B=N[I];if(B[P.id]===void 0)continue;const G=B[P.id];for(const F in G)p(G[F].object),delete G[F];delete B[P.id]}}}function S(P){for(const R in n){const N=n[R],I=P.isInstancedMesh===!0?P.id:0,B=N[I];if(B!==void 0){for(const G in B){const F=B[G];for(const j in F)p(F[j].object),delete F[j];delete B[G]}delete N[I],Object.keys(N).length===0&&delete n[R]}}}function k(){L(),r=!0,a!==s&&(a=s,h(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function ym(i,e,t){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),t.update(h,n,p))}function o(l,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let d=0;for(let c=0;c<p;c++)d+=h[c];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function bm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==On&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const S=b===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==on&&b!==Bn&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=l(h);p!==h&&(He("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:c,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,maxSamples:M,samples:E}}function Mm(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new jn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const c=u.length!==0||d||n!==0||s;return s=d,n=u.length,c},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=p(u,d,0)},this.setState=function(u,d,c){const f=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,v=i.get(u);if(!s||f===null||f.length===0||a&&!m)a?p(null):h();else{const _=a?0:n,x=_*4;let y=v.clippingState||null;l.value=y,y=p(f,d,x,c);for(let M=0;M!==x;++M)y[M]=t[M];v.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(u,d,c,f){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,f!==!0||m===null){const v=c+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<v)&&(m=new Float32Array(v));for(let x=0,y=c;x!==g;++x,y+=4)r.copy(u[x]).applyMatrix4(_,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}class Qo extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ed(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),a=new Ii({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Qi});a.uniforms.tEquirect.value=t;const r=new C(s,a),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Qt),new Eo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const Zl=256,Sm=3,wm=20,Dd=256,Nd=16,Em=3,Tm=new z,Am=new Se;class Da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new C(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=Tm}=a,l=this._renderer;this._setSize(r);const h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,c=l.autoClearDepth,f=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Am));const m=new Eo(n,s,p);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=c,l.autoClearStencil=f,e.background=g,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zl,jh(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Rs?this._setSize(e.image.length===0?Zl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=jl(e,!1,!1),n=Math.log2(e)-Sm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ss||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=Rm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Nd);for(let r=0;r<=n;r++){const o=Da.lodToRoughness(r,n);if(r>n-Em)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Im());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}}function jl(i,e,t){return new Qo(i,{minFilter:ui,generateMipmaps:e,type:Wn,colorSpace:Ca,depthBuffer:t})}function Fs(i,e,t){return new Ii({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:en,blending:Qi,depthTest:!1,depthWrite:!1})}function Cm(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dd}u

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
	`)}function Rm(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nd}},`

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
	`)}function Im(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wm}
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
	`)}function Jl(){return Fs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ql(){return Fs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,c=!1){return d==null?null:c?r(d):a(d)}function a(d){if(d&&d.isTexture){const c=d.mapping;if(c===Za||c===ja)if(e.has(d)){const f=e.get(d).texture;return o(f,d.mapping)}else{const f=d.image;if(f&&f.height>0){const g=new Qo(f.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",h),o(g.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const c=d.mapping,f=c===Za||c===ja,g=c===ss||c===Rs;if(f||g){let m=t.get(d);const v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Da(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return f&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Da(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",p),m.texture):null}}}return d}function o(d,c){return c===Za?d.mapping=ss:c===ja&&(d.mapping=Rs),d}function l(d){let c=0;const f=6;for(let g=0;g<f;g++)d[g]!==void 0&&c++;return c===f}function h(d){const c=d.target;c.removeEventListener("dispose",h);const f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function p(d){const c=d.target;c.removeEventListener("dispose",p);const f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Lm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ma("WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],r.unregister(f);const g=a.get(f);g&&(e.remove(g),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),r.register(g,g.id,g),t.memory.geometries++),g}function p(f){const g=f.attributes;for(const m in g)e.update(g[m],i.ARRAY_BUFFER)}function u(f){const g=f.index,m=f.attributes.position;let v=0;if(m===void 0)return;const _=g!==null?g.array.length:m.array.length/3-1,x=m.count>=65535?Md:bd,y=new x(Math.ceil(_/3)*6,1),M=y.array;if(g!==null){const b=g.array;v=g.version;for(let S=0,k=0;S<_;S+=3){const L=b[S+0],P=b[S+1],R=b[S+2];M[k++]=L,M[k++]=P,M[k++]=P,M[k++]=R,M[k++]=R,M[k++]=L}}else{v=m.version;for(let b=0,S=0;b<_;b+=3){const k=b+0,L=b+1,P=b+2;M[S++]=k,M[S++]=L,M[S++]=L,M[S++]=P,M[S++]=P,M[S++]=k}}y.version=v;const E=a.get(f);E&&e.remove(E),a.set(f,y)}function d(f){const g=a.get(f);if(g){const m=f.index;m!==null&&g.version<m.version&&u(f)}else u(f);return a.get(f)}function c(){for(const f in s){const g=s[f].deref();g!==void 0&&l(g)}}return{get:h,update:p,getWireframeAttribute:d,dispose:c}}function Dm(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function h(u,d,c){c!==0&&(i.drawElementsInstanced(n,d,a,u*r,c),t.update(d,n,c))}function p(u,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,c);let g=0;for(let m=0;m<c;m++)g+=d[m];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=p}function Nm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:ot("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,e,t){const n=new WeakMap,s=new wt;function a(r,o,l){const h=r.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=p!==void 0?p.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let L=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",L)};var c=L;d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let M=o.attributes.position.count*y,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*E*4*u),S=new xd(b,M,E,u);S.type=Bn,S.needsUpdate=!0;const k=y*4;for(let P=0;P<u;P++){const R=v[P],N=_[P],I=x[P],B=M*E*4*P;for(let G=0;G<R.count;G++){const F=G*k;f===!0&&(s.fromBufferAttribute(R,G),b[B+F+0]=s.x,b[B+F+1]=s.y,b[B+F+2]=s.z,b[B+F+3]=0),g===!0&&(s.fromBufferAttribute(N,G),b[B+F+4]=s.x,b[B+F+5]=s.y,b[B+F+6]=s.z,b[B+F+7]=0),m===!0&&(s.fromBufferAttribute(I,G),b[B+F+8]=s.x,b[B+F+9]=s.y,b[B+F+10]=s.z,b[B+F+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new Ge(M,E)},n.set(o,d),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let m=0;m<h.length;m++)f+=h[m];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Fm(i,e,t,n,s){let a=new WeakMap;function r(h){const p=s.render.frame,u=h.geometry,d=e.get(h,u);if(a.get(d)!==p&&(e.update(d),a.set(d,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),a.set(h,p))),h.isSkinnedMesh){const c=h.skeleton;a.get(c)!==p&&(c.update(),a.set(c,p))}return d}function o(){a=new WeakMap}function l(h){const p=h.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:r,dispose:o}}const Bm={[Jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[nd]:"AGX_TONE_MAPPING",[id]:"NEUTRAL_TONE_MAPPING",[td]:"CUSTOM_TONE_MAPPING"};function Om(i,e,t,n,s,a){const r=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const p=new tn;p.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new pt([0,2,0,0,2,0],2));const u=new Tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new C(p,u),c=new Pd(-1,1,1,-1,0,1);let f=null,g=null,m=!1,v,_=null,x=[],y=!1;this.setSize=function(M,E){r.setSize(M,E),o!==null&&o.setSize(M,E),l!==null&&l.setSize(M,E);for(let b=0;b<x.length;b++){const S=x[b];S.setSize&&S.setSize(M,E)}},this.setEffects=function(M){x=M,y=x.length>0&&x[0].isRenderPass===!0;const E=r.width,b=r.height;x.length>0&&o===null&&(o=new Hn(E,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(E,b,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&x.some(k=>k.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&h===null&&(h=new rs(E,b),a===!0&&(h.format=fi,h.type=as)),r.dispose(),r.depthTexture=S?h:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let k=0;k<x.length;k++){const L=x[k];L.setSize&&L.setSize(E,b),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(M,E){if(m||M.toneMapping===Qn&&x.length===0)return!1;if(_=E,E!==null){const b=E.width,S=E.height;(r.width!==b||r.height!==S)&&this.setSize(b,S)}return y===!1&&M.setRenderTarget(r),v=M.toneMapping,M.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(M,E){M.toneMapping=v,m=!0;let b=r,S=o;for(let k=0;k<x.length;k++){const L=x[k];L.enabled!==!1&&(L.render(M,S,b,E),L.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,u.defines={},nt.getTransfer(f)===ut&&(u.defines.SRGB_TRANSFER="");const k=Bm[g];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(_),M.render(d,c),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),p.dispose(),u.dispose()}}const Ud=new Xt,Fd=new rs(1,1),Bd=new Td(1),Od=new xd,zd=new iu,Hd=new Ed,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function us(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=ec[s];if(a===void 0&&(a=new Float32Array(s),ec[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qa(i,e){let t=tc[e];t===void 0&&(t=new Int32Array(e),tc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Lt(t,n))return;sc.set(n),i.uniformMatrix2fv(this.addr,!1,sc),kt(t,n)}}function $m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Lt(t,n))return;ic.set(n),i.uniformMatrix3fv(this.addr,!1,ic),kt(t,n)}}function Vm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Lt(t,n))return;nc.set(n),i.uniformMatrix4fv(this.addr,!1,nc),kt(t,n)}}function Xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function jm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function e0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Wa(i){return i.version===0&&(i.compareFunction=pd,i.needsUpdate=!0),i}function t0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Wa(Fd):a=Ud,t.setTexture2D(e||a,s)}function n0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zd,s)}function i0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wa(Bd):a=Hd,t.setTextureCube(e||a,s)}function s0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Od,s)}function a0(i){switch(i){case 5126:return zm;case 35664:return Hm;case 35665:return Gm;case 35666:return qm;case 35674:return Wm;case 35675:return $m;case 35676:return Vm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return jm;case 36294:return Jm;case 36295:return Qm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function r0(i,e){i.uniform1fv(this.addr,e)}function o0(i,e){const t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){const t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function c0(i,e){const t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function d0(i,e){const t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h0(i,e){const t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u0(i,e){const t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function m0(i,e){i.uniform3iv(this.addr,e)}function g0(i,e){i.uniform4iv(this.addr,e)}function v0(i,e){i.uniform1uiv(this.addr,e)}function _0(i,e){i.uniform2uiv(this.addr,e)}function x0(i,e){i.uniform3uiv(this.addr,e)}function y0(i,e){i.uniform4uiv(this.addr,e)}function b0(i,e,t){const n=this.cache,s=e.length,a=qa(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Wa(Fd):r=Ud;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function M0(i,e,t){const n=this.cache,s=e.length,a=qa(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||zd,a[r])}function S0(i,e,t){const n=this.cache,s=e.length,a=qa(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wa(Bd):r=Hd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function w0(i,e,t){const n=this.cache,s=e.length,a=qa(t,s);Lt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Od,a[r])}function E0(i){switch(i){case 5126:return r0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return d0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return _0;case 36295:return x0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return w0}}class T0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a0(t.type)}}class A0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}}class C0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const wr=/(\w+)(\])?(\[|\.)?/g;function ac(i,e){i.seq.push(e),i.map[e.id]=e}function R0(i,e,t){const n=i.name,s=n.length;for(wr.lastIndex=0;;){const a=wr.exec(n),r=wr.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===s){ac(t,h===void 0?new T0(o,i,e):new A0(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new C0(o),ac(t,u)),t=u}}}class Sa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);R0(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function rc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const I0=37297;let P0=0;function L0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const oc=new $e;function k0(i){nt._getMatrix(oc,nt.workingColorSpace,i);const e=`mat3( ${oc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ra:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+L0(i.getShaderSource(e),o)}else return a}function D0(i,e){const t=k0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const N0={[Jc]:"Linear",[Qc]:"Reinhard",[ed]:"Cineon",[Ho]:"ACESFilmic",[nd]:"AgX",[id]:"Neutral",[td]:"Custom"};function U0(i,e){const t=N0[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ua=new z;function F0(){nt.getLuminanceCoefficients(ua);const i=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function O0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ws(i){return i!==""}function cc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(H0,G0)}function G0(i,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ao(t)}const q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(i){return i.replace(q0,W0)}function W0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function uc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const $0={[va]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function V0(i){return $0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const X0={[Rs]:"ENVMAP_MODE_REFRACTION"};function Y0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":X0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const K0={[jc]:"ENVMAP_BLENDING_MULTIPLY",[Nh]:"ENVMAP_BLENDING_MIX",[Uh]:"ENVMAP_BLENDING_ADD"};function Z0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K0[i.combine]||"ENVMAP_BLENDING_NONE"}function j0(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=V0(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Y0(t),u=Z0(t),d=B0(t),c=O0(a),f=s.createProgram();let g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ws).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ws).join(`
`),m.length>0&&(m+=`
`)):(g=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),m=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Qn?U0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),F0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),r=Ao(r),r=cc(r,t),r=dc(r,t),o=Ao(o),o=cc(o,t),o=dc(o,t),r=hc(r),o=hc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=v+g+r,x=v+m+o,y=rc(s,s.VERTEX_SHADER,_),M=rc(s,s.FRAGMENT_SHADER,x);s.attachShader(f,y),s.attachShader(f,M),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(L){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(f)||"",R=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(M)||"",I=P.trim(),B=R.trim(),G=N.trim();let F=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,M);else{const $=lc(s,y,"vertex"),Y=lc(s,M,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+$+`
`+Y)}else I!==""?He("WebGLProgram: Program Info Log:",I):(B===""||G==="")&&(j=!1);j&&(L.diagnostics={runnable:F,programLog:I,vertexShader:{log:B,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(y),s.deleteShader(M),b=new Sa(s,f),S=z0(s,f)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(f,I0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P0++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=M,this}let J0=0;class Q0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new eg(e),t.set(e,n)),n}}class eg{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}}function tg(i){return i===Ci||i===Ta||i===Aa}function ng(i,e,t,n,s,a){const r=new Ko,o=new Q0,l=new Set,h=[],p=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,S,k,L,P,R){const N=L.fog,I=P.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,F=e.get(b.envMap||B,G),j=d[b.type];let $=n.precision;b.precision!==null&&($=n.getMaxPrecision(b.precision),$!==b.precision&&He("WebGLProgram.getParameters:",b.precision,"not supported, using",$,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=Y!==void 0?Y.length:0;let Me=0;I.morphAttributes.position!==void 0&&(Me=1),I.morphAttributes.normal!==void 0&&(Me=2),I.morphAttributes.color!==void 0&&(Me=3);let Ie,K,ne,me;if(j){const _e=Nn[j];Ie=_e.vertexShader,K=_e.fragmentShader}else{Ie=b.vertexShader,K=b.fragmentShader;const _e=o.getVertexShaderStage(b),ht=o.getFragmentShaderStage(b);o.update(b,_e,ht),ne=_e.id,me=ht.id}const ve=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Be=P.isInstancedMesh===!0,bt=P.isBatchedMesh===!0,ke=!!b.map,st=!!b.matcap,at=!!F,Qe=at&&F.isPMREMTexture===!0,Ot=!!b.aoMap,Ct=!!b.lightMap,Jt=!!b.bumpMap&&b.wireframe===!1,Mt=!!b.normalMap,In=!!b.displacementMap,Dt=!!b.emissiveMap,dn=!!b.metalnessMap,hn=!!b.roughnessMap,un=b.anisotropy>0,O=b.clearcoat>0,fn=b.diffuseRoughness>0,_t=b.dispersion>0,xt=b.retroreflectivity>0,ge=b.iridescence>0,Rt=b.sheen>0,Ne=b.transmission>0,qe=un&&!!b.anisotropyMap,A=O&&!!b.clearcoatMap,w=O&&!!b.clearcoatNormalMap,q=O&&!!b.clearcoatRoughnessMap,ie=fn&&!!b.diffuseRoughnessMap,te=ge&&!!b.iridescenceMap,le=ge&&!!b.iridescenceThicknessMap,fe=Rt&&!!b.sheenColorMap,Z=Rt&&!!b.sheenRoughnessMap,J=!!b.specularMap,de=!!b.specularColorMap,D=!!b.specularIntensityMap,Q=Ne&&!!b.transmissionMap,X=Ne&&!!b.thicknessMap,he=!!b.gradientMap,re=!!b.alphaMap,ce=b.alphaTest>0,Pe=!!b.alphaHash,Ye=!!b.extensions;let ae=Qn;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ae=i.toneMapping);const Le=Qe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ve={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Ie,fragmentShader:K,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:$,batching:bt,batchingColor:bt&&P._colorsTexture!==null,instancing:Be,instancingColor:Be&&P.instanceColor!==null,instancingMorph:Be&&P.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:st,envMap:at,envMapMode:at&&F.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Le.length-1:null,envMapSize:Qe?Le[0].width:null,aoMap:Ot,lightMap:Ct,bumpMap:Jt,normalMap:Mt,displacementMap:In,emissiveMap:Dt,normalMapObjectSpace:Mt&&b.normalMapType===Oh,normalMapTangentSpace:Mt&&b.normalMapType===So,packedNormalMap:Mt&&b.normalMapType===So&&tg(b.normalMap.format),metalnessMap:dn,roughnessMap:hn,anisotropy:un,anisotropyMap:qe,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:fn,diffuseRoughnessMap:ie,dispersion:_t,retroreflection:xt,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:le,sheen:Rt,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:de,specularIntensityMap:D,transmission:Ne,transmissionMap:Q,thicknessMap:X,gradientMap:he,opaque:b.transparent===!1&&b.blending===Ts&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:Pe,combine:b.combine,mapUv:ke&&c(b.map.channel),aoMapUv:Ot&&c(b.aoMap.channel),lightMapUv:Ct&&c(b.lightMap.channel),bumpMapUv:Jt&&c(b.bumpMap.channel),normalMapUv:Mt&&c(b.normalMap.channel),displacementMapUv:In&&c(b.displacementMap.channel),emissiveMapUv:Dt&&c(b.emissiveMap.channel),metalnessMapUv:dn&&c(b.metalnessMap.channel),roughnessMapUv:hn&&c(b.roughnessMap.channel),anisotropyMapUv:qe&&c(b.anisotropyMap.channel),clearcoatMapUv:A&&c(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&c(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&c(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&c(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&c(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&c(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&c(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&c(b.sheenRoughnessMap.channel),specularMapUv:J&&c(b.specularMap.channel),specularColorMapUv:de&&c(b.specularColorMap.channel),specularIntensityMapUv:D&&c(b.specularIntensityMap.channel),transmissionMapUv:Q&&c(b.transmissionMap.channel),thicknessMapUv:X&&c(b.thicknessMap.channel),alphaMapUv:re&&c(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||un),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(ke||re),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===lt,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function g(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const k in b.defines)S.push(k),S.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(m(S,b),v(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function _(b){const S=d[b.type];let k;if(S){const L=Nn[S];k=Su.clone(L.uniforms)}else k=b.uniforms;return k}function x(b,S){let k=p.get(S);return k!==void 0?++k.usedTimes:(k=new j0(i,S,b,s),h.push(k),p.set(S,k)),k}function y(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),p.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:g,getUniforms:_,acquireProgram:x,releaseProgram:y,releaseShaderCache:M,programs:h,dispose:E}}function ig(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let c=0;return d.isInstancedMesh&&(c+=2),d.isSkinnedMesh&&(c+=1),c}function o(d,c,f,g,m,v){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:c,material:f,materialVariant:r(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:v},i[e]=_):(_.id=d.id,_.object=d,_.geometry=c,_.material=f,_.materialVariant=r(d),_.groupOrder=g,_.renderOrder=d.renderOrder,_.z=m,_.group=v),e++,_}function l(d,c,f,g,m,v,_){_.reversedDepth===!0&&(m=-m);const x=o(d,c,f,g,m,v);f.transmission>0?n.push(x):f.transparent===!0?s.push(x):t.push(x)}function h(d,c,f,g,m,v){const _=o(d,c,f,g,m,v);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function p(d,c){t.length>1&&t.sort(d||sg),n.length>1&&n.sort(c||fc),s.length>1&&s.sort(c||fc)}function u(){for(let d=e,c=i.length;d<c;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:h,finish:u,sort:p}}function ag(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new pc,i.set(n,[r])):s>=a.length?(r=new pc,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function rg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Se};break;case"SpotLight":t={position:new z,direction:new z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function og(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let lg=0;function cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dg(i){const e=new rg,t=og(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new z);const s=new z,a=new vt,r=new vt;function o(h){let p=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let c=0,f=0,g=0,m=0,v=0,_=0,x=0,y=0,M=0,E=0,b=0,S=0,k=0,L=0;h.sort(cg);for(let R=0,N=h.length;R<N;R++){const I=h[R],B=I.color,G=I.intensity,F=I.distance;let j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ci?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)p+=B.r*G,u+=B.g*G,d+=B.b*G;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],G);L++}else if(I.isSunLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[f]=ee,n.sunShadowMap[f]=j;const Me=Y.getViewportCount();for(let Ie=0;Ie<Me;Ie++)n.sunShadowMatrix[g+Ie]=Y.getMatrix(Ie),n.sunShadowCascade[g+Ie]=Y._cascadeData[Ie];g+=Me,f++}n.sun[c]=$,c++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=$,m++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(B).multiplyScalar(G),$.distance=F,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[_]=$;const Y=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Y.updateMatrices(I),I.castShadow&&k++),n.spotLightMatrix[_]=Y.matrix,I.castShadow){const ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=j,b++}_++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(B).multiplyScalar(G),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=$,x++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[v]=ee,n.pointShadowMap[v]=j,n.pointShadowMatrix[v]=I.shadow.matrix,E++}n.point[v]=$,v++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(G),$.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[y]=$,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.sunLength!==c||P.directionalLength!==m||P.pointLength!==v||P.spotLength!==_||P.rectAreaLength!==x||P.hemiLength!==y||P.numSunShadows!==f||P.numDirectionalShadows!==M||P.numPointShadows!==E||P.numSpotShadows!==b||P.numSpotMaps!==S||P.numLightProbes!==L)&&(n.sun.length=c,n.directional.length=m,n.spot.length=_,n.rectArea.length=x,n.point.length=v,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-k,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=L,P.sunLength=c,P.directionalLength=m,P.pointLength=v,P.spotLength=_,P.rectAreaLength=x,P.hemiLength=y,P.numSunShadows=f,P.numDirectionalShadows=M,P.numPointShadows=E,P.numSpotShadows=b,P.numSpotMaps=S,P.numLightProbes=L,n.version=lg++)}function l(h,p){let u=0,d=0,c=0,f=0,g=0,m=0;const v=p.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){const y=h[_];if(y.isSunLight){const M=n.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(v),u++}else if(y.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(v),r.identity(),a.copy(y.matrixWorld),a.premultiply(v),r.extractRotation(a),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const M=n.point[c];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(v),c++}else if(y.isHemisphereLight){const M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(v),m++}}}return{setup:o,setupView:l,state:n}}function mc(i){const e=new dg(i),t=[],n=[],s=[];function a(u){p.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){e.setupView(t,u)}const p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function hg(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new mc(i),e.set(s,[o])):a>=r.length?(o=new mc(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`,pg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],mg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],gc=new vt,bs=new z,Er=new z;function gg(i,e,t){let n=new ks;const s=new Ge,a=new Ge,r=new wt,o=new Au,l=new Cu,h={},p=t.maxTextureSize,u={[Ai]:en,[en]:Ai,[lt]:lt},d=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),c=d.clone();c.defines.HORIZONTAL_PASS=1;const f=new tn;f.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new C(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let v=this.type;this.render=function(E,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Yc&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);const k=i.getRenderTarget(),L=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Qi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const N=v!==this.type;N&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=E.length;I<B;I++){const G=E[I],F=G.shadow;if(F===void 0){He("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const j=F.getFrameExtents();s.multiply(j),a.copy(F.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/j.x),s.x=a.x*j.x,F.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/j.y),s.y=a.y*j.y,F.mapSize.y=a.y));const $=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=$,F.map===null||N===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ms){if(G.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Hn(s.x,s.y,{format:Ci,type:Wn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new rs(s.x,s.y,Bn),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=gi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Gt,F.map.depthTexture.magFilter=Gt}else G.isPointLight?(F.map=new Qo(s.x),F.map.depthTexture=new Td(s.x,qn)):(F.map=new Hn(s.x,s.y),F.map.depthTexture=new rs(s.x,s.y,qn)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=gi,this.type===va?(F.map.depthTexture.compareFunction=$?fd:ud,F.map.depthTexture.minFilter=Qt,F.map.depthTexture.magFilter=Qt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Gt,F.map.depthTexture.magFilter=Gt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,S);const ee=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let Me=0;Me<Y;Me++){const Ie=F.getCamera(Me);if(G.isPointLight){const K=F.camera,ne=F.matrix,me=G.distance||K.far;me!==K.far&&(K.far=me,K.updateProjectionMatrix()),bs.setFromMatrixPosition(G.matrixWorld),K.position.copy(bs),Er.copy(K.position),Er.add(pg[Me]),K.up.copy(mg[Me]),K.lookAt(Er),K.updateMatrixWorld(),ne.makeTranslation(-bs.x,-bs.y,-bs.z),gc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(gc,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(F.map),i.clear());const K=F.getViewport(Me);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),R.viewport(r)}n=F.getFrustum(Me),y(b,S,Ie,G,ee,this.type)}F.isPointLightShadow!==!0&&this.type===Ms&&_(F,S),F.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(k,L,P)};function _(E,b){const S=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,c.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(s.x,s.y,{format:Ci,type:Wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,S,d,g,null),c.uniforms.shadow_pass.value=E.mapPass.texture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,S,c,g,null)}function x(E,b,S,k){let L=null;const P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)L=P;else if(L=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const R=L.uuid,N=b.uuid;let I=h[R];I===void 0&&(I={},h[R]=I);let B=I[N];B===void 0&&(B=L.clone(),I[N]=B,b.addEventListener("dispose",M)),L=B}if(L.visible=b.visible,L.wireframe=b.wireframe,k===Ms?L.side=b.shadowSide!==null?b.shadowSide:b.side:L.side=b.shadowSide!==null?b.shadowSide:u[b.side],L.alphaMap=b.alphaMap,L.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,L.map=b.map,L.clipShadows=b.clipShadows,L.clippingPlanes=b.clippingPlanes,L.clipIntersection=b.clipIntersection,L.displacementMap=b.displacementMap,L.displacementScale=b.displacementScale,L.displacementBias=b.displacementBias,L.wireframeLinewidth=b.wireframeLinewidth,L.linewidth=b.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const R=i.properties.get(L);R.light=S}return L}function y(E,b,S,k,L,P){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Ms)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const I=e.update(E),B=E.material;if(Array.isArray(B)){const G=I.groups;for(let F=0,j=G.length;F<j;F++){const $=G[F],Y=B[$.materialIndex];if(Y&&Y.visible){const ee=x(E,Y,k,P);E.onBeforeShadow(i,E,b,S,I,ee,$),i.renderBufferDirect(S,null,I,ee,E,$),E.onAfterShadow(i,E,b,S,I,ee,$)}}}else if(B.visible){const G=x(E,B,k,P);E.onBeforeShadow(i,E,b,S,I,G,null),i.renderBufferDirect(S,null,I,G,E,null),E.onAfterShadow(i,E,b,S,I,G,null)}}const N=E.children;for(let I=0,B=N.length;I<B;I++)y(N[I],b,S,k,L,P)}function M(E){E.target.removeEventListener("dispose",M);for(const S in h){const k=h[S],L=E.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function vg(i,e){function t(){let D=!1;const Q=new wt;let X=null;const he=new wt(0,0,0,0);return{setMask:function(re){X!==re&&!D&&(i.colorMask(re,re,re,re),X=re)},setLocked:function(re){D=re},setClear:function(re,ce,Pe,Ye,ae){ae===!0&&(re*=Ye,ce*=Ye,Pe*=Ye),Q.set(re,ce,Pe,Ye),he.equals(Q)===!1&&(i.clearColor(re,ce,Pe,Ye),he.copy(Q))},reset:function(){D=!1,X=null,he.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,X=null,he=null,re=null;return{setReversed:function(ce){if(Q!==ce){const Pe=e.get("EXT_clip_control");ce?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;const Ye=re;re=null,this.setClear(Ye)}},getReversed:function(){return Q},setTest:function(ce){ce?oe(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(ce){X!==ce&&!D&&(i.depthMask(ce),X=ce)},setFunc:function(ce){if(Q&&(ce=Kh[ce]),he!==ce){switch(ce){case Br:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Hr:i.depthFunc(i.EQUAL);break;case Gr:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ce}},setLocked:function(ce){D=ce},setClear:function(ce){re!==ce&&(re=ce,Q&&(ce=1-ce),i.clearDepth(ce))},reset:function(){D=!1,X=null,he=null,re=null,Q=!1}}}function s(){let D=!1,Q=null,X=null,he=null,re=null,ce=null,Pe=null,Ye=null,ae=null;return{setTest:function(Le){D||(Le?oe(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Le){Q!==Le&&!D&&(i.stencilMask(Le),Q=Le)},setFunc:function(Le,Ve,_e){(X!==Le||he!==Ve||re!==_e)&&(i.stencilFunc(Le,Ve,_e),X=Le,he=Ve,re=_e)},setOp:function(Le,Ve,_e){(ce!==Le||Pe!==Ve||Ye!==_e)&&(i.stencilOp(Le,Ve,_e),ce=Le,Pe=Ve,Ye=_e)},setLocked:function(Le){D=Le},setClear:function(Le){ae!==Le&&(i.clearStencil(Le),ae=Le)},reset:function(){D=!1,Q=null,X=null,he=null,re=null,ce=null,Pe=null,Ye=null,ae=null}}}const a=new t,r=new n,o=new s;let l={};const h=new WeakMap;let p={},u={},d={},c=new WeakMap,f=[],g=null,m=!1,v=null,_=null,x=null,y=null,M=null,E=null,b=null,S=new Se(0,0,0),k=0,L=!1,P=null,R=null,N=null,I=null,B=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,j=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),F=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=j>=2);let Y=null,ee={};const Me=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),K=new wt().fromArray(Me),ne=new wt().fromArray(Ie);function me(D,Q,X,he){const re=new Uint8Array(4),ce=i.createTexture();i.bindTexture(D,ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<X;Pe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(Q+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ce}const ve={};ve[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),r.setFunc(Cs),Jt(!1),Mt(xl),oe(i.CULL_FACE),Ot(Qi);function oe(D){p[D]!==!0&&(i.enable(D),p[D]=!0)}function Be(D){p[D]!==!1&&(i.disable(D),p[D]=!1)}function bt(D,Q){return d[D]!==Q?(i.bindFramebuffer(D,Q),d[D]=Q,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Q),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function ke(D,Q){let X=f,he=!1;if(D){X=c.get(Q),X===void 0&&(X=[],c.set(Q,X));const re=D.textures;if(X.length!==re.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Pe=re.length;ce<Pe;ce++)X[ce]=i.COLOR_ATTACHMENT0+ce;X.length=re.length,he=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,he=!0);he&&i.drawBuffers(X)}function st(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const at={[ji]:i.FUNC_ADD,[_h]:i.FUNC_SUBTRACT,[xh]:i.FUNC_REVERSE_SUBTRACT};at[yh]=i.MIN,at[bh]=i.MAX;const Qe={[Mh]:i.ZERO,[Sh]:i.ONE,[wh]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Th]:i.DST_ALPHA,[Eh]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Ah]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(D,Q,X,he,re,ce,Pe,Ye,ae,Le){if(D===Qi){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),D!==vh){if(D!==v||Le!==L){if((_!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),_=ji,M=ji),Le)switch(D){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case De:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case De:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}x=null,y=null,E=null,b=null,S.set(0,0,0),k=0,v=D,L=Le}return}re=re||Q,ce=ce||X,Pe=Pe||he,(Q!==_||re!==M)&&(i.blendEquationSeparate(at[Q],at[re]),_=Q,M=re),(X!==x||he!==y||ce!==E||Pe!==b)&&(i.blendFuncSeparate(Qe[X],Qe[he],Qe[ce],Qe[Pe]),x=X,y=he,E=ce,b=Pe),(Ye.equals(S)===!1||ae!==k)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ae),S.copy(Ye),k=ae),v=D,L=!1}function Ct(D,Q){D.side===lt?Be(i.CULL_FACE):oe(i.CULL_FACE);let X=D.side===en;Q&&(X=!X),Jt(X),D.blending===Ts&&D.transparent===!1?Ot(Qi):Ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function Mt(D){D!==mh?(oe(i.CULL_FACE),D!==R&&(D===xl?i.cullFace(i.BACK):D===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),R=D}function In(D){D!==N&&(F&&i.lineWidth(D),N=D)}function Dt(D,Q,X){D?(oe(i.POLYGON_OFFSET_FILL),(I!==Q||B!==X)&&(I=Q,B=X,r.getReversed()&&(Q=-Q,X=-X),i.polygonOffset(Q,X))):Be(i.POLYGON_OFFSET_FILL)}function dn(D){D?oe(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function hn(D){D===void 0&&(D=i.TEXTURE0+G-1),Y!==D&&(i.activeTexture(D),Y=D)}function un(D,Q,X){X===void 0&&(Y===null?X=i.TEXTURE0+G-1:X=Y);let he=ee[X];he===void 0&&(he={type:void 0,texture:void 0},ee[X]=he),(he.type!==D||he.texture!==Q)&&(Y!==X&&(i.activeTexture(X),Y=X),i.bindTexture(D,Q||ve[D]),he.type=D,he.texture=Q)}function O(){const D=ee[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function xt(){try{i.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function ge(){try{i.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function qe(){try{i.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function w(){try{i.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function q(){try{i.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function ie(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function te(D,Q){u[D]!==Q&&(i.pixelStorei(D,Q),u[D]=Q)}function le(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function fe(D){ne.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function Z(D,Q){let X=h.get(Q);X===void 0&&(X=new WeakMap,h.set(Q,X));let he=X.get(D);he===void 0&&(he=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,he,he),X.set(D,he))}function J(D,Q,X){const re=h.get(Q).get(D);l[re]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,X),l[re]=X)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},u={},Y=null,ee={},d={},l={},c=new WeakMap,f=[],g=null,m=!1,v=null,_=null,x=null,y=null,M=null,E=null,b=null,S=new Se(0,0,0),k=0,L=!1,P=null,R=null,N=null,I=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:oe,disable:Be,bindFramebuffer:bt,drawBuffers:ke,useProgram:st,setBlending:Ot,setMaterial:Ct,setFlipSided:Jt,setCullFace:Mt,setLineWidth:In,setPolygonOffset:Dt,setScissorTest:dn,activeTexture:hn,bindTexture:un,unbindTexture:O,compressedTexImage2D:fn,compressedTexImage3D:_t,texImage2D:w,texImage3D:q,pixelStorei:te,getParameter:ie,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:qe,texStorage3D:A,texSubImage2D:xt,texSubImage3D:ge,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ne,scissor:le,viewport:fe,reset:de}}function _g(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,p=new WeakMap,u=new Set;let d;const c=new WeakMap,f=new Set,g=new FinalizationRegistry(A=>f.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,w){return m?new OffscreenCanvas(A,w):Ia("canvas")}function _(A,w,q){let ie=1;const te=qe(A);if((te.width>q||te.height>q)&&(ie=q/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const le=Math.floor(ie*te.width),fe=Math.floor(ie*te.height);d===void 0&&(d=v(le,fe));const Z=w?v(le,fe):d;return Z.width=le,Z.height=fe,Z.getContext("2d").drawImage(A,0,0,le,fe),He("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+fe+")."),Z}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function x(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,w,q,ie,te,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(q===i.FLOAT&&(Z=i.R32F),q===i.HALF_FLOAT&&(Z=i.R16F),q===i.UNSIGNED_BYTE&&(Z=i.R8),q===i.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),q===i.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.R8UI),q===i.UNSIGNED_SHORT&&(Z=i.R16UI),q===i.UNSIGNED_INT&&(Z=i.R32UI),q===i.BYTE&&(Z=i.R8I),q===i.SHORT&&(Z=i.R16I),q===i.INT&&(Z=i.R32I)),w===i.RG&&(q===i.FLOAT&&(Z=i.RG32F),q===i.HALF_FLOAT&&(Z=i.RG16F),q===i.UNSIGNED_BYTE&&(Z=i.RG8),q===i.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),q===i.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.RG8UI),q===i.UNSIGNED_SHORT&&(Z=i.RG16UI),q===i.UNSIGNED_INT&&(Z=i.RG32UI),q===i.BYTE&&(Z=i.RG8I),q===i.SHORT&&(Z=i.RG16I),q===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),q===i.UNSIGNED_INT&&(Z=i.RGB32UI),q===i.BYTE&&(Z=i.RGB8I),q===i.SHORT&&(Z=i.RGB16I),q===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),q===i.UNSIGNED_INT&&(Z=i.RGBA32UI),q===i.BYTE&&(Z=i.RGBA8I),q===i.SHORT&&(Z=i.RGBA16I),q===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),q===i.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){const J=le?Ra:nt.getTransfer(te);q===i.FLOAT&&(Z=i.RGBA32F),q===i.HALF_FLOAT&&(Z=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Z=J===ut?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),q===i.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(A,w){let q;return A?w===null||w===qn||w===as?q=i.DEPTH24_STENCIL8:w===Bn?q=i.DEPTH32F_STENCIL8:w===Ps&&(q=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===as?q=i.DEPTH_COMPONENT24:w===Bn?q=i.DEPTH_COMPONENT32F:w===Ps&&(q=i.DEPTH_COMPONENT16),q}function S(A,w){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==Gt&&A.minFilter!==Qt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function k(A){const w=new WeakRef(A);n.get(A).__ref=w,f.add(w),g.register(A,w,w)}function L(A){const w=n.get(A).__ref;w!==void 0&&(f.delete(w),g.unregister(w))}function P(A){N(A.target)}function R(A){I(A.target)}function N(A){A.removeEventListener("dispose",P),L(A),G(A),A.isVideoTexture&&p.delete(A),A.isHTMLTexture&&u.delete(A)}function I(A){A.removeEventListener("dispose",R),L(A),j(A)}function B(){for(const A of f){const w=A.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):N(w))}f.clear(),u.clear()}function G(A){const w=n.get(A);if(w.__webglInit===void 0)return;const q=A.source,ie=c.get(q);if(ie){const te=ie[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(A),Object.keys(ie).length===0&&c.delete(q)}n.remove(A)}function F(A){const w=n.get(A);i.deleteTexture(w.__webglTexture);const q=A.source,ie=c.get(q);delete ie[w.__cacheKey],r.memory.textures--}function j(A){const w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();const q=A.depthTexture;if(q&&q.renderTarget===A&&N(q),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let le=0;le<w.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[te][le]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ie=A.textures;for(let te=0,le=ie.length;te<le;te++){const fe=n.get(ie[te]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),r.memory.textures--),n.remove(ie[te])}n.remove(A)}let $=0;function Y(){$=0}function ee(){return $}function Me(A){$=A}function Ie(){const A=$;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function K(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function ne(A,w){const q=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){const ie=A.image;if(ie===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(q,A,w);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function me(A,w){const q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Ct(q,A,w);return}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function ve(A,w){const q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){Ct(q,A,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function oe(A,w){const q=n.get(A);if(A.version>0&&q.__version!==A.version){Jt(q,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}const Be={[Is]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},bt={[Gt]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ke={[Hh]:i.NEVER,[pd]:i.ALWAYS,[Gh]:i.LESS,[ud]:i.LEQUAL,[qh]:i.EQUAL,[fd]:i.GEQUAL,[Wh]:i.GREATER,[$h]:i.NOTEQUAL};function st(A,w){if(w.type===Bn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Qt||w.magFilter===Ja||w.magFilter===Gs||w.magFilter===ui||w.minFilter===Qt||w.minFilter===Ja||w.minFilter===Gs||w.minFilter===ui)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Be[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Be[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Be[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,bt[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,bt[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==Gs&&w.minFilter!==ui||w.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(A,w){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",P),k(w));const ie=w.source;let te=c.get(ie);te===void 0&&(te={},c.set(ie,te));const le=K(w);if(le!==A.__cacheKey){te[le]===void 0&&(te[le]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),te[le].usedTimes++;const fe=te[A.__cacheKey];fe!==void 0&&(te[A.__cacheKey].usedTimes--,fe.usedTimes===0&&F(w)),A.__cacheKey=le,A.__webglTexture=te[le].texture}return q}function Qe(A,w,q){return Math.floor(Math.floor(A/q)/w)}function Ot(A,w,q,ie){const le=A.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,ie,w.data);else{le.sort((D,Q)=>D.start-Q.start);let fe=0;for(let D=1;D<le.length;D++){const Q=le[fe],X=le[D],he=Q.start+Q.count,re=Qe(X.start,w.width,4),ce=Qe(Q.start,w.width,4);X.start<=he+1&&re===ce&&Qe(X.start+X.count-1,w.width,4)===re?Q.count=Math.max(Q.count,X.start+X.count-Q.start):(++fe,le[fe]=X)}le.length=fe+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let D=0,Q=le.length;D<Q;D++){const X=le[D],he=Math.floor(X.start/4),re=Math.ceil(X.count/4),ce=he%w.width,Pe=Math.floor(he/w.width),Ye=re,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,ce,Pe,Ye,ae,q,ie,w.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function Ct(A,w,q){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);const te=at(A,w),le=w.source;t.bindTexture(ie,A.__webglTexture,i.TEXTURE0+q);const fe=n.get(le);if(le.version!==fe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ae=nt.getPrimaries(nt.workingColorSpace),Le=w.colorSpace===hi?null:nt.getPrimaries(w.colorSpace),Ve=w.colorSpace===hi||ae===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=_(w.image,!1,s.maxTextureSize);J=Ne(w,J);const de=a.convert(w.format,w.colorSpace),D=a.convert(w.type);let Q=E(w.internalFormat,de,D,w.normalized,w.colorSpace,w.isVideoTexture);st(ie,w);let X;const he=w.mipmaps,re=w.isVideoTexture!==!0,ce=fe.__version===void 0||te===!0,Pe=le.dataReady,Ye=S(w,J);if(w.isDepthTexture)Q=b(w.format===fi,w.type),ce&&(re?t.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,de,D,null));else if(w.isDataTexture)if(he.length>0){re&&ce&&t.texStorage2D(i.TEXTURE_2D,Ye,Q,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)X=he[ae],re?Pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,de,D,X.data):t.texImage2D(i.TEXTURE_2D,ae,Q,X.width,X.height,0,de,D,X.data);w.generateMipmaps=!1}else re?(ce&&t.texStorage2D(i.TEXTURE_2D,Ye,Q,J.width,J.height),Pe&&Ot(w,J,de,D)):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,de,D,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Q,he[0].width,he[0].height,J.depth);for(let ae=0,Le=he.length;ae<Le;ae++)if(X=he[ae],w.format!==On)if(de!==null)if(re){if(Pe)if(w.layerUpdates.size>0){const Ve=Kl(X.width,X.height,w.format,w.type);for(const _e of w.layerUpdates){const ht=X.data.subarray(_e*Ve/X.data.BYTES_PER_ELEMENT,(_e+1)*Ve/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,_e,X.width,X.height,1,de,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,de,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Q,X.width,X.height,J.depth,0,X.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,de,D,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Q,X.width,X.height,J.depth,0,de,D,X.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{re&&ce&&t.texStorage2D(i.TEXTURE_2D,Ye,Q,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)X=he[ae],w.format!==On?de!==null?re?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Q,X.width,X.height,0,X.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,X.width,X.height,de,D,X.data):t.texImage2D(i.TEXTURE_2D,ae,Q,X.width,X.height,0,de,D,X.data)}else if(w.isDataArrayTexture)if(re){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Q,J.width,J.height,J.depth),Pe)if(w.layerUpdates.size>0){const ae=Kl(J.width,J.height,w.format,w.type);for(const Le of w.layerUpdates){const Ve=J.data.subarray(Le*ae/J.data.BYTES_PER_ELEMENT,(Le+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,J.width,J.height,1,de,D,Ve)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,D,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,de,D,J.data);else if(w.isData3DTexture)re?(ce&&t.texStorage3D(i.TEXTURE_3D,Ye,Q,J.width,J.height,J.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,D,J.data)):t.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,de,D,J.data);else if(w.isFramebufferTexture){if(ce)if(re)t.texStorage2D(i.TEXTURE_2D,Ye,Q,J.width,J.height);else{let ae=J.width,Le=J.height;for(let Ve=0;Ve<Ye;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Q,ae,Le,0,de,D,null),ae>>=1,Le>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),u.add(w),ae.onpaint=Le=>{const Ve=Le.changedElements;for(const _e of u)Ve.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{const Ve=i.RGBA,_e=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,_e,ht,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&ce){const ae=qe(he[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Q,ae.width,ae.height)}for(let ae=0,Le=he.length;ae<Le;ae++)X=he[ae],re?Pe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,de,D,X):t.texImage2D(i.TEXTURE_2D,ae,Q,de,D,X);w.generateMipmaps=!1}else if(re){if(ce){const ae=qe(J);t.texStorage2D(i.TEXTURE_2D,Ye,Q,ae.width,ae.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,D,J)}else t.texImage2D(i.TEXTURE_2D,0,Q,de,D,J);x(w)&&w.mipmapsAutoUpdate===!0&&y(ie),fe.__version=le.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Jt(A,w,q){if(w.image.length!==6)return;const ie=at(A,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+q);const le=n.get(te);if(te.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);const fe=nt.getPrimaries(nt.workingColorSpace),Z=w.colorSpace===hi?null:nt.getPrimaries(w.colorSpace),J=w.colorSpace===hi||fe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const de=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let _e=0;_e<6;_e++)!de&&!D?Q[_e]=_(w.image[_e],!0,s.maxCubemapSize):Q[_e]=D?w.image[_e].image:w.image[_e],Q[_e]=Ne(w,Q[_e]);const X=Q[0],he=a.convert(w.format,w.colorSpace),re=a.convert(w.type);let ce=E(w.internalFormat,he,re,w.normalized,w.colorSpace);const Pe=w.isVideoTexture!==!0,Ye=le.__version===void 0||ie===!0,ae=te.dataReady;let Le=S(w,X);st(i.TEXTURE_CUBE_MAP,w);let Ve;if(w.isDepthTexture){if(ce=b(w.format===fi,w.type),Ye)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,X.width,X.height,0,he,re,null)}else if(de){Pe&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ce,X.width,X.height);for(let _e=0;_e<6;_e++){Ve=Q[_e].mipmaps;for(let ht=0;ht<Ve.length;ht++){const Nt=Ve[ht];w.format!==On?he!==null?Pe?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,0,0,Nt.width,Nt.height,he,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,ce,Nt.width,Nt.height,0,Nt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,0,0,Nt.width,Nt.height,he,re,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht,ce,Nt.width,Nt.height,0,he,re,Nt.data)}}}else{if(Ve=w.mipmaps,Pe&&Ye){Ve.length>0&&Le++;const _e=qe(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Pe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Q[_e].width,Q[_e].height,he,re,Q[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,Q[_e].width,Q[_e].height,0,he,re,Q[_e].data);for(let ht=0;ht<Ve.length;ht++){const si=Ve[ht].image[_e].image;Pe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,0,0,si.width,si.height,he,re,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,ce,si.width,si.height,0,he,re,si.data)}}else{Pe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he,re,Q[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,he,re,Q[_e]);for(let ht=0;ht<Ve.length;ht++){const Nt=Ve[ht];Pe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,0,0,he,re,Nt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ht+1,ce,he,re,Nt.image[_e])}}}x(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),le.__version=te.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Mt(A,w,q,ie,te,le){const fe=a.convert(q.format,q.colorSpace),Z=a.convert(q.type),J=E(q.internalFormat,fe,Z,q.normalized,q.colorSpace),de=n.get(w),D=n.get(q);if(D.__renderTarget=w,!de.__hasExternalTextures){const Q=Math.max(1,w.width>>le),X=Math.max(1,w.height>>le);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,le,J,Q,X,w.depth,0,fe,Z,null):t.texImage2D(te,le,J,Q,X,0,fe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,D.__webglTexture,0,xt(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,D.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function In(A,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){const ie=w.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,le=b(w.stencilBuffer,te),fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(w),le,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(w),le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,le,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,A)}else{const ie=w.textures;for(let te=0;te<ie.length;te++){const le=ie[te],fe=a.convert(le.format,le.colorSpace),Z=a.convert(le.type),J=E(le.internalFormat,fe,Z,le.normalized,le.colorSpace);ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(w),J,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,w,q){const ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(w.depthTexture);te.__renderTarget=w;const le=ie?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||le.width!==w.width||le.height!==w.height)&&(le.width=w.width,le.height=w.height,w.depthTexture.needsUpdate=!0),ie?oe(w.depthTexture,0):ne(w.depthTexture,0);const fe=te.__webglTexture,Z=xt(w),J=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,de=w.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===gi)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,J,fe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,de,J,fe,0);else if(w.depthTexture.format===fi)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,J,fe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,de,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(A){const w=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const ie=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){const te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ie}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let ie=0;ie<6;ie++)Dt(w.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Dt(w.__webglFramebuffer[0],A,0):Dt(w.__webglFramebuffer,A,0);else if(q){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),In(w.__webglDepthbuffer[ie],A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),In(w.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(A,w,q){const ie=n.get(A);w!==void 0&&Mt(ie.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&dn(A)}function un(A){const w=A.texture,q=n.get(A),ie=n.get(w);A.addEventListener("dispose",R),k(A);const te=A.textures,le=A.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,r.memory.textures++),le){q.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){q.__webglFramebuffer[Z]=[];for(let J=0;J<w.mipmaps.length;J++)q.__webglFramebuffer[Z][J]=i.createFramebuffer()}else q.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)q.__webglFramebuffer[Z]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Z=0,J=te.length;Z<J;Z++){const de=n.get(te[Z]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&ge(A)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const J=te[Z];q.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Z]);const de=a.convert(J.format,J.colorSpace),D=a.convert(J.type),Q=E(J.internalFormat,de,D,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),X=xt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,q.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),In(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),st(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)Mt(q.__webglFramebuffer[Z][J],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Mt(q.__webglFramebuffer[Z],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,J=te.length;Z<J;Z++){const de=te[Z],D=n.get(de);let Q=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),st(Q,de),Mt(q.__webglFramebuffer,A,de,i.COLOR_ATTACHMENT0+Z,Q,0),x(de)&&y(Q)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ie.__webglTexture),st(Z,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)Mt(q.__webglFramebuffer[J],A,w,i.COLOR_ATTACHMENT0,Z,J);else Mt(q.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,Z,0);x(w)?y(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&dn(A)}function O(A){const w=A.textures;for(let q=0,ie=w.length;q<ie;q++){const te=w[q];if(x(te)&&te.mipmapsAutoUpdate===!0){const le=M(A),fe=n.get(te).__webglTexture;t.bindTexture(le,fe),y(le),t.unbindTexture()}}}const fn=[];function _t(A){if(A.samples>0){if(ge(A)===!1){const w=A.textures,q=A.width,ie=A.height;let te=i.COLOR_BUFFER_BIT;const le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(A),Z=w.length>1;if(Z)for(let de=0;de<w.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<w.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const D=n.get(w[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,te,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&fn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<w.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);const D=n.get(w[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function ge(A){const w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(A){const w=r.render.frame;p.get(A)!==w&&(p.set(A,w),A.update())}function Ne(A,w){const q=A.colorSpace,ie=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Ca&&q!==hi&&(nt.getTransfer(q)===ut?(ie!==On||te!==on)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",q)),w}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Ie,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=Me,this.setTexture2D=ne,this.setTexture2DArray=me,this.setTexture3D=ve,this.setTextureCube=oe,this.rebindTextures=hn,this.setupRenderTarget=un,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ge,this.dispose=B}function xg(i,e){function t(n,s=hi){let a;const r=nt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return i.BYTE;if(n===rd)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===dd)return i.RGB;if(n===On)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===hd)return i.RED;if(n===$o)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===_a||n===xa||n===ya||n===ba)if(r===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===_a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===_a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vr||n===Xr||n===Yr||n===Kr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Vr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zr||n===jr||n===Jr||n===Qr||n===eo||n===Ta||n===to)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Zr||n===jr)return r===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Jr)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qr)return a.COMPRESSED_R11_EAC;if(n===eo)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return a.COMPRESSED_RG11_EAC;if(n===to)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ao||n===ro||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===no)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===_o||n===xo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===vo)return r===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===bo||n===Aa||n===Mo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===yo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ii({vertexShader:yg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends Li{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,h=null,p=null,u=null,d=null,c=null,f=null;const g=typeof XRWebGLBinding<"u",m=new Mg,v={},_=t.getContextAttributes();let x=null,y=null;const M=[],E=[],b=new Ge;let S=null,k=null;const L=new _n;L.viewport=new wt;const P=new _n;P.viewport=new wt;const R=[L,P],N=new ku;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=M[K];return ne===void 0&&(ne=new or,M[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=M[K];return ne===void 0&&(ne=new or,M[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=M[K];return ne===void 0&&(ne=new or,M[K]=ne),ne.getHandSpace()};function G(K){const ne=E.indexOf(K.inputSource);if(ne===-1)return;const me=M[ne];me!==void 0&&(me.update(K.inputSource,K.frame,h||r),me.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",j);for(let K=0;K<M.length;K++){const ne=E[K];ne!==null&&(E[K]=null,M[K].disconnect(ne))}I=null,B=null,m.reset();for(const K in v)delete v[K];if(e.setRenderTarget(x),c=null,d=null,u=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),k!==null){const K=k.camera;K.fov=k.fov,K.zoom=k.zoom,K.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",F),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ve=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?fi:gi,ve=_.stencil?as:qn);const Be={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Hn(d.textureWidth,d.textureHeight,{format:On,type:on,depthTexture:new rs(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new Hn(c.framebufferWidth,c.framebufferHeight,{format:On,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(K){for(let ne=0;ne<K.removed.length;ne++){const me=K.removed[ne],ve=E.indexOf(me);ve>=0&&(E[ve]=null,M[ve].disconnect(me))}for(let ne=0;ne<K.added.length;ne++){const me=K.added[ne];let ve=E.indexOf(me);if(ve===-1){for(let Be=0;Be<M.length;Be++)if(Be>=E.length){E.push(me),ve=Be;break}else if(E[Be]===null){E[Be]=me,ve=Be;break}if(ve===-1)break}const oe=M[ve];oe&&oe.connect(me)}}function $(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ne=K.near,me=K.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),N.near=P.near=L.near=ne,N.far=P.far=L.far=me,(I!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,B=N.far),N.layers.mask=K.layers.mask|6,L.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const ve=K.parent,oe=N.cameras;$(N,ve);for(let Be=0;Be<oe.length;Be++)$(oe[Be],ve);N.projectionMatrix.copy(L.projectionMatrix),N.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&K.isPerspectiveCamera&&(k={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,N,ve)};function Y(K,ne,me){me===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=wo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return v[K]};let ee=null;function Me(K,ne){if(p=ne.getViewerPose(h||r),f=ne,p!==null){const me=p.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let ve=!1;me.length!==N.cameras.length&&(N.cameras.length=0,ve=!0);for(let ke=0;ke<me.length;ke++){const st=me[ke];let at=null;if(c!==null)at=c.getViewport(st);else{const Ot=u.getViewSubImage(d,st);at=Ot.viewport,ke===0&&(e.setRenderTargetTextures(y,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(y))}let Qe=R[ke];Qe===void 0&&(Qe=new _n,Qe.layers.enable(ke),Qe.viewport=new wt,R[ke]=Qe),Qe.matrix.fromArray(st.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(st.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(at.x,at.y,at.width,at.height),ke===0&&(N.matrix.copy(Qe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ve===!0&&N.cameras.push(Qe)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const ke=u.getDepthInformation(me[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(oe&&oe.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let ke=0;ke<me.length;ke++){const st=me[ke].camera;if(st){let at=v[st];at||(at=new Ad,v[st]=at);const Qe=u.getCameraImage(st);at.sourceTexture=Qe}}}}for(let me=0;me<M.length;me++){const ve=E[me],oe=M[me];ve!==null&&oe!==void 0&&oe.update(ve,ne,h||r)}ee&&ee(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),f=null}const Ie=new Ld;Ie.setAnimationLoop(Me),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}}const wg=new vt,Gd=new $e;Gd.set(-1,0,0,0,1,0,0,0,1);function Eg(i,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,Cd(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,_,x,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?a(m,v):v.isMeshLambertMaterial?(a(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(a(m,v),u(m,v)):v.isMeshPhongMaterial?(a(m,v),p(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(a(m,v),d(m,v),v.isMeshPhysicalMaterial&&c(m,v,y)):v.isMeshMatcapMaterial?(a(m,v),f(m,v)):v.isMeshDepthMaterial?a(m,v):v.isMeshDistanceMaterial?(a(m,v),g(m,v)):v.isMeshNormalMaterial?a(m,v):v.isLineBasicMaterial?(r(m,v),v.isLineDashedMaterial&&o(m,v)):v.isPointsMaterial?l(m,v,_,x):v.isSpriteMaterial?h(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===en&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===en&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);const _=e.get(v),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gd),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function r(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function o(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,_,x){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*_,m.scale.value=x*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function p(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function u(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function c(m,v,_){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===en&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,v){v.matcap&&(m.matcap.value=v.matcap)}function g(m,v){const _=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,e,t,n){let s={},a={};function r(_,x){const y=x.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,x){let y=s[_.id];y===void 0&&(f(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));const M=x.program;n.updateUBOMapping(_,M);const E=e.render.frame;a[_.id]!==E&&(h(_),a[_.id]=E)}function l(_){const x=i.createBuffer(),y=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function h(_){const x=s[_.id],y=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,b=y.length;E<b;E++){const S=y[E];if(Array.isArray(S))for(let k=0,L=S.length;k<L;k++)p(S[k],E,k,M);else p(S,E,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,x,y,M){if(d(_,x,y,M)===!0){const E=_.__offset,b=_.value;if(Array.isArray(b)){let S=0;for(let k=0;k<b.length;k++){const L=b[k],P=g(L,!0);u(L,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,x,y){typeof _=="number"||typeof _=="boolean"?x[y]=_:_.isMatrix3?(x[y]=_.elements[0],x[y+1]=_.elements[1],x[y+2]=_.elements[2],x[y+3]=0,x[y+4]=_.elements[3],x[y+5]=_.elements[4],x[y+6]=_.elements[5],x[y+7]=0,x[y+8]=_.elements[6],x[y+9]=_.elements[7],x[y+10]=_.elements[8],x[y+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-y),y):_.toArray(x,y)}function d(_,x,y,M){const E=_.value,b=x+"_"+y;if(Array.isArray(E)){M[b]===void 0&&(M[b]=[]);const S=M[b];let k=!1;for(let L=0;L<E.length;L++)c(E[L],S,L)===!0&&(k=!0);return k}return c(E,M,b)}function c(_,x,y){if(x[y]===void 0)return typeof _=="number"||typeof _=="boolean"?x[y]=_:ArrayBuffer.isView(_)?x[y]=_.slice():x[y]=_.clone(),!0;{const M=x[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return x[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function f(_){const x=_.uniforms;let y=0;const M=16;for(let b=0,S=x.length;b<S;b++){const k=Array.isArray(x[b])?x[b]:[x[b]];for(let L=0,P=k.length;L<P;L++){const R=k[L],N=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(x[b])||Array.isArray(R.value);let B=y;for(let F=0,j=N.length;F<j;F++){const $=N[F],Y=g($,I),ee=y%M,Me=ee%Y.boundary,Ie=ee+Me;y+=Me,Ie!==0&&M-Ie<Y.storage&&(y+=M-Ie),F===0&&(B=y),y+=Y.storage}const G=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new G((y-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}const E=y%M;return E>0&&(y+=M-E),_.__size=y,_.__cache={},this}function g(_,x){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){const x=_.target;x.removeEventListener("dispose",m),i.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function v(){for(const _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:v}}const Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function Cg(){return Ln===null&&(Ln=new yu(Ag,16,16,Ci,Wn),Ln.name="DFG_LUT",Ln.minFilter=Qt,Ln.magFilter=Qt,Ln.wrapS=Jn,Ln.wrapT=Jn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class Rg{constructor(e={}){const{canvas:t=Xh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:c=on}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=c,m=new Set([Xo,Vo,$o]),v=new Set([on,qn,Ps,as,qo,Wo]),_=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let M=null,E=null;const b=[],S=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let P=!1,R=null,N=null,I=null,B=null;this._outputColorSpace=Pt;let G=0,F=0,j=null,$=-1,Y=null;const ee=new wt,Me=new wt;let Ie=null;const K=new Se(0);let ne=0,me=t.width,ve=t.height,oe=1,Be=null,bt=null;const ke=new wt(0,0,me,ve),st=new wt(0,0,me,ve);let at=!1;const Qe=new ks,Ot=new jo;let Ct=!1,Jt=!1;const Mt=new vt,In=new z,Dt=new wt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let hn=!1;function un(){return j===null?oe:1}let O=n;function fn(T,U){return t.getContext(T,U)}let _t,xt,ge,Rt,Ne,qe,A,w,q,ie,te,le,fe,Z,J,de,D,Q,X,he,re,ce,Pe;try{const T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zo}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){const U="webgl2";if(O=fn(U,T),O===null)throw fn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ot("WebGLRenderer: "+T.message),T}function Ye(){_t=new Lm(O),_t.init(),re=new xg(O,_t),xt=new bm(O,_t,e,re),ge=new vg(O,_t),xt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),N=O.createFramebuffer(),I=O.createFramebuffer(),B=O.createFramebuffer(),Rt=new Nm(O),Ne=new ig,qe=new _g(O,_t,ge,Ne,xt,re,Rt),A=new Pm(L),w=new Uu(O),ce=new xm(O,w),q=new km(O,w,Rt,ce),ie=new Fm(O,q,w,ce,Rt),Q=new Um(O,xt,qe),J=new Mm(Ne),te=new ng(L,A,_t,xt,ce,J),le=new Eg(L,Ne),fe=new ag,Z=new hg(_t),D=new _m(L,A,ge,ie,f,l),de=new gg(L,ie,xt),Pe=new Tg(O,Rt,xt,ge),X=new ym(O,_t,Rt),he=new Dm(O,_t,Rt),Rt.programs=te.programs,L.capabilities=xt,L.extensions=_t,L.properties=Ne,L.renderLists=fe,L.shadowMap=de,L.state=ge,L.info=Rt}g!==on&&(k=new Om(g,t.width,t.height,o,s,a));const ae=new Sg(L,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=_t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=_t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(me,ve,!1))},this.getSize=function(T){return T.set(me,ve)},this.setSize=function(T,U,V=!0){if(ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}me=T,ve=U,t.width=Math.floor(T*oe),t.height=Math.floor(U*oe),V===!0&&(t.style.width=T+"px",t.style.height=U+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(me*oe,ve*oe).floor()},this.setDrawingBufferSize=function(T,U,V){me=T,ve=U,oe=V,t.width=Math.floor(T*V),t.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(g===on){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,U,V,H){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,U,V,H),ge.viewport(ee.copy(ke).multiplyScalar(un()).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,U,V,H){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,U,V,H),ge.scissor(Me.copy(st).multiplyScalar(un()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){ge.setScissorTest(at=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,V=!0){let H=0;if(T){let W=!1;if(j!==null){const pe=j.texture.format;W=m.has(pe)}if(W){const pe=j.texture.type,Te=v.has(pe),ue=D.getClearColor(),ye=D.getClearAlpha(),Re=ue.r,We=ue.g,et=ue.b;Te?(_[0]=Re,_[1]=We,_[2]=et,_[3]=ye,O.clearBufferuiv(O.COLOR,0,_)):(x[0]=Re,x[1]=We,x[2]=et,x[3]=ye,O.clearBufferiv(O.COLOR,0,x))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),fe.dispose(),Z.dispose(),qe.dispose(),Ne.dispose(),A.dispose(),ie.dispose(),q.dispose(),ce.dispose(),Pe.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",cl),ae.removeEventListener("sessionend",dl),xi.stop()};function Le(T){T.preventDefault(),Pa("WebGLRenderer: Context Lost."),P=!0}function Ve(){Pa("WebGLRenderer: Context Restored."),P=!1;const T=Rt.autoReset,U=de.enabled,V=de.autoUpdate,H=de.needsUpdate,W=de.type;Ye(),Rt.autoReset=T,de.enabled=U,de.autoUpdate=V,de.needsUpdate=H,de.type=W}function _e(T){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){const U=T.target;U.removeEventListener("dispose",ht),Nt(U)}function Nt(T){si(T),Ne.remove(T)}function si(T){const U=Ne.get(T).programs;U!==void 0&&(U.forEach(function(V){te.releaseProgram(V)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,H,W,pe){U===null&&(U=dn);const Te=W.isMesh&&W.matrixWorld.determinantAffine()<0,ue=uh(T,U,V,H,W);ge.setMaterial(H,Te);let ye=V.index,Re=1;if(H.wireframe===!0){if(ye=q.getWireframeAttribute(V),ye===void 0)return;Re=2}const We=V.drawRange,et=V.attributes.position;let Ae=We.start*Re,tt=(We.start+We.count)*Re;pe!==null&&(Ae=Math.max(Ae,pe.start*Re),tt=Math.min(tt,(pe.start+pe.count)*Re)),ye!==null?(Ae=Math.max(Ae,0),tt=Math.min(tt,ye.count)):et!=null&&(Ae=Math.max(Ae,0),tt=Math.min(tt,et.count));const Et=tt-Ae;if(Et<0||Et===1/0)return;ce.setup(W,H,ue,V,ye);let mt,ft=X;if(ye!==null&&(mt=w.get(ye),ft=he,ft.setIndex(mt)),W.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*un()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(W.isLine){let qt=H.linewidth;qt===void 0&&(qt=1),ge.setLineWidth(qt*un()),W.isLineSegments?ft.setMode(O.LINES):W.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else W.isPoints?ft.setMode(O.POINTS):W.isSprite&&ft.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ft.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const qt=W._multiDrawStarts,Ce=W._multiDrawCounts,Yt=W._multiDrawCount,ct=ye?w.get(ye).bytesPerElement:1,yi=Ne.get(H).currentProgram.getUniforms();for(let Wt=0;Wt<Yt;Wt++)yi.setValue(O,"_gl_DrawID",Wt),ft.render(qt[Wt]/ct,Ce[Wt])}else if(W.isInstancedMesh)ft.renderInstances(Ae,Et,W.count);else if(V.isInstancedBufferGeometry){const qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,qt);ft.renderInstances(Ae,Et,Ce)}else ft.render(Ae,Et)};function ll(T,U,V,H){R!==null&&T.isNodeMaterial&&R.setObject(H,T),Ct===!0&&J.setState(T,V,!1),T.transparent===!0&&T.side===lt&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,fs(T,U,H),T.side=Ai,T.needsUpdate=!0,fs(T,U,H),T.side=lt):fs(T,U,H)}this.compile=function(T,U,V=null){V===null&&(V=T),R!==null&&R.renderStart(T,U,V),E=Z.get(V),E.init(U),S.push(E),V.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==V&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Jt=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,Jt),Ct===!0&&J.setGlobalState(this.clippingPlanes,U),R!==null&&de.render(E.state.shadowsArray,V,U);const H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const pe=W.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){const ue=pe[Te];ll(ue,V,U,W),H.add(ue)}else ll(pe,V,U,W),H.add(pe)}),E=S.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(T,U,V=null){const H=this.compile(T,U,V);return new Promise(W=>{function pe(){if(H.forEach(function(Te){const ye=Ne.get(Te).currentProgram;(ye===void 0||ye.isReady())&&H.delete(Te)}),H.size===0){W(T);return}setTimeout(pe,10)}_t.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Xa=null;function dh(T){Xa&&Xa(T)}function cl(){xi.stop()}function dl(){xi.start()}const xi=new Ld;xi.setAnimationLoop(dh),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(T){Xa=T,ae.setAnimationLoop(T),T===null?xi.stop():xi.start()},ae.addEventListener("sessionstart",cl),ae.addEventListener("sessionend",dl),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(T,U);const V=ae.enabled===!0&&ae.isPresenting===!0,H=k!==null&&(j===null||V)&&k.begin(L,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,U,j),E=Z.get(T,S.length),E.init(U),E.state.textureUnits=qe.getTextureUnits(),S.push(E),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ot.setFromArrayCamera(U):Qe.setFromProjectionMatrix(Mt,Cn,U.reversedDepth),Jt=this.localClippingEnabled,Ct=J.init(this.clippingPlanes,Jt),M=fe.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Te=L.xr.getDepthSensingMesh();Te!==null&&Ya(Te,U,-1/0,L.sortObjects)}Ya(T,U,0,L.sortObjects),M.finish(),R!==null&&R.updateLights(E.state.lightsArray),L.sortObjects===!0&&M.sort(Be,bt),hn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,hn&&D.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&J.beginShadows();const W=E.state.shadowsArray;if(de.render(W,T,U),Ct===!0&&J.endShadows(),(H&&k.hasRenderPass())===!1){const Te=M.opaque,ue=M.transmissive;if(E.setupLights(),U.isArrayCamera){const ye=U.cameras;if(ue.length>0)for(let Re=0,We=ye.length;Re<We;Re++){const et=ye[Re];ul(Te,ue,T,et)}hn&&D.render(T);for(let Re=0,We=ye.length;Re<We;Re++){const et=ye[Re];hl(M,T,et,et.viewport)}}else ue.length>0&&ul(Te,ue,T,U),hn&&D.render(T),hl(M,T,U)}j!==null&&F===0&&(qe.updateMultisampleRenderTarget(j),qe.updateRenderTargetMipmap(j)),H&&k.end(L),T.isScene===!0&&T.onAfterRender(L,T,U),ce.resetDefaultState(),$=-1,Y=null,S.pop(),S.length>0?(E=S[S.length-1],qe.setTextureUnits(E.state.textureUnits),Ct===!0&&J.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,R!==null&&R.renderEnd()};function Ya(T,U,V,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Te=U.isArrayCamera?Ot:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){H&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);const ue=ie.update(T),ye=T.material;ye.visible&&M.push(T,ue,ye,V,Dt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Te=U.isArrayCamera?Ot:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){const ue=ie.update(T),ye=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Dt.copy(ue.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){const Re=ue.groups;for(let We=0,et=Re.length;We<et;We++){const Ae=Re[We],tt=ye[Ae.materialIndex];tt&&tt.visible&&M.push(T,ue,tt,V,Dt.z,Ae,U)}}else ye.visible&&M.push(T,ue,ye,V,Dt.z,null,U)}}}const pe=T.children;for(let Te=0,ue=pe.length;Te<ue;Te++)Ya(pe[Te],U,V,H)}function hl(T,U,V,H){const{opaque:W,transmissive:pe,transparent:Te}=T;E.setupLightsView(V),Ct===!0&&J.setGlobalState(L.clippingPlanes,V),H&&ge.viewport(ee.copy(H)),W.length>0&&zs(W,U,V),pe.length>0&&zs(pe,U,V),Te.length>0&&zs(Te,U,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ul(T,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Ae=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Hn(1,1,{generateMipmaps:!0,type:Ae?Wn:on,minFilter:ui,samples:Math.max(4,xt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const pe=E.state.transmissionRenderTarget[H.id],Te=H.viewport||ee;pe.setSize(Te.z*L.transmissionResolutionScale,Te.w*L.transmissionResolutionScale);const ue=L.getRenderTarget(),ye=L.getActiveCubeFace(),Re=L.getActiveMipmapLevel();L.setRenderTarget(pe),L.getClearColor(K),ne=L.getClearAlpha(),ne<1&&L.setClearColor(16777215,.5),L.clear(),hn&&D.render(V);const We=L.toneMapping;L.toneMapping=Qn;const et=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Ct===!0&&J.setGlobalState(L.clippingPlanes,H),zs(T,V,H),qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let tt=0,Et=U.length;tt<Et;tt++){const mt=U[tt],{object:ft,geometry:qt,material:Ce,group:Yt}=mt;if(Ce.side===lt&&ft.layers.test(H.layers)){const ct=Ce.side;Ce.side=en,Ce.needsUpdate=!0,fl(ft,V,H,qt,Ce,Yt),Ce.side=ct,Ce.needsUpdate=!0,Ae=!0}}Ae===!0&&(qe.updateMultisampleRenderTarget(pe),qe.updateRenderTargetMipmap(pe))}L.setRenderTarget(ue,ye,Re),L.setClearColor(K,ne),et!==void 0&&(H.viewport=et),L.toneMapping=We}function zs(T,U,V){const H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,pe=T.length;W<pe;W++){const Te=T[W],{object:ue,geometry:ye,group:Re}=Te;let We=Te.material;We.allowOverride===!0&&H!==null&&(We=H),ue.layers.test(V.layers)&&fl(ue,U,V,ye,We,Re)}}function fl(T,U,V,H,W,pe){R!==null&&W.isNodeMaterial&&R.setObject(T,W),T.onBeforeRender(L,U,V,H,W,pe),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(L,U,V,H,T,pe),W.transparent===!0&&W.side===lt&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,L.renderBufferDirect(V,U,H,W,T,pe),W.side=Ai,W.needsUpdate=!0,L.renderBufferDirect(V,U,H,W,T,pe),W.side=lt):L.renderBufferDirect(V,U,H,W,T,pe),T.onAfterRender(L,U,V,H,W,pe)}function pl(T){let U=0;for(const V of T)V.texture!==null&&U++;return U}function fs(T,U,V){U.isScene!==!0&&(U=dn);const H=Ne.get(T),W=E.state.lights,pe=E.state.shadowsArray,Te=W.state.version,ue=te.getParameters(T,W.state,pe,U,V,E.state.lightProbeGridArray),ye=te.getProgramCacheKey(ue);let Re=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const We=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=A.get(T.envMap||H.environment,We),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",ht),Re=new Map,H.programs=Re,H.programVariants=new Map);let et=Re.get(ye);if(et!==void 0){if(H.currentProgram===et&&H.lightsStateVersion===Te)return gl(T,ue),et}else ue.uniforms=te.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,V,ue),T.onBeforeCompile(ue,L),et=te.acquireProgram(ue,ye),Re.set(ye,et),H.uniforms=ue.uniforms;const Ae=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=J.uniform),gl(T,ue),H.needsLights=ph(T),H.lightsStateVersion=Te,H.needsLights&&(Ae.ambientLightColor.value=W.state.ambient,Ae.lightProbe.value=W.state.probe,Ae.sunLights.value=W.state.sun,Ae.sunLightShadows.value=W.state.sunShadow,Ae.directionalLights.value=W.state.directional,Ae.directionalLightShadows.value=W.state.directionalShadow,Ae.spotLights.value=W.state.spot,Ae.spotLightShadows.value=W.state.spotShadow,Ae.rectAreaLights.value=W.state.rectArea,Ae.ltc_1.value=W.state.rectAreaLTC1,Ae.ltc_2.value=W.state.rectAreaLTC2,Ae.pointLights.value=W.state.point,Ae.pointLightShadows.value=W.state.pointShadow,Ae.hemisphereLights.value=W.state.hemi,Ae.sunShadowMatrix.value=W.state.sunShadowMatrix,Ae.sunShadowCascade.value=W.state.sunShadowCascade,Ae.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ae.spotLightMatrix.value=W.state.spotLightMatrix,Ae.spotLightMap.value=W.state.spotLightMap,Ae.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=pl(E.state.lightProbeGridArray),H.currentProgram=et,H.uniformsList=null,et}function hh(T,U,V,H,W){const pe=Ne.get(T),Te=pe.currentProgram.id+","+H+","+W;let ue=pe.programVariants.get(Te);return ue===void 0?(ue=fs(T,U,V),pe.programVariants.set(Te,ue)):(pe.currentProgram=ue,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=W),ue}function ml(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Sa.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function gl(T,U){const V=Ne.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function uh(T,U,V,H,W){U.isScene!==!0&&(U=dn),qe.resetTextureUnits();const pe=U.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ue=j===null?L.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nt.workingColorSpace,ye=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Re=A.get(H.envMap||Te,ye),We=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,et=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!V.morphAttributes.position,tt=!!V.morphAttributes.normal,Et=!!V.morphAttributes.color;let mt=Qn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=L.toneMapping);const ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qt=ft!==void 0?ft.length:0,Ce=Ne.get(H),Yt=E.state.lights;if(Ct===!0&&(Jt===!0||T!==Y)){const St=T===Y&&H.id===$;J.setState(H,T,St)}let ct=!1,yi=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Yt.state.version||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==Re||H.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==We||Ce.vertexTangents!==et||Ce.morphTargets!==Ae||Ce.morphNormals!==tt||Ce.morphColors!==Et||Ce.morphTargetsCount!==qt||Ce.numLightProbeGrids!==pl(E.state.lightProbeGridArray)?ct=!0:(Ce.outputColorSpace!==ue||Ce.toneMapping!==mt)&&(yi=!0):(ct=!0,Ce.__version=H.version);let Wt=Ce.currentProgram;(ct===!0||yi===!0)&&(Wt=yi===!0?hh(H,U,W,ue,mt):fs(H,U,W),R&&H.isNodeMaterial&&R.onUpdateProgram(H,Wt,Ce));let Hs=!1,ai=!1,bi=!1;const rt=Wt.getUniforms(),zt=Ce.uniforms;if(ge.useProgram(Wt.program)&&(Hs=!0,ai=!0,bi=!0),H.id!==$&&($=H.id,ai=!0),Hs||Y!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(O,"projectionMatrix",T.projectionMatrix),rt.setValue(O,"viewMatrix",T.matrixWorldInverse);const Ut=rt.map.cameraPosition;Ut!==void 0&&Ut.setValue(O,In.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&rt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&rt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,ai=!0,bi=!0)}if(Ce.needsLights&&(Yt.state.sunShadowMap.length>0&&rt.setValue(O,"sunShadowMap",Yt.state.sunShadowMap,qe),Yt.state.directionalShadowMap.length>0&&rt.setValue(O,"directionalShadowMap",Yt.state.directionalShadowMap,qe),Yt.state.spotShadowMap.length>0&&rt.setValue(O,"spotShadowMap",Yt.state.spotShadowMap,qe),Yt.state.pointShadowMap.length>0&&rt.setValue(O,"pointShadowMap",Yt.state.pointShadowMap,qe)),W.isSkinnedMesh){rt.setOptional(O,W,"bindMatrix"),rt.setOptional(O,W,"bindMatrixInverse");const St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),rt.setValue(O,"boneTexture",St.boneTexture,qe))}W.isBatchedMesh&&(rt.setOptional(O,W,"batchingTexture"),rt.setValue(O,"batchingTexture",W._matricesTexture,qe),rt.setOptional(O,W,"batchingIdTexture"),rt.setValue(O,"batchingIdTexture",W._indirectTexture,qe),rt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&rt.setValue(O,"batchingColorTexture",W._colorsTexture,qe));const bn=V.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Q.update(W,V,Wt),(ai||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,rt.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(zt.envMapIntensity.value=U.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Cg()),ai){if(rt.setValue(O,"toneMappingExposure",L.toneMappingExposure),Ce.needsLights&&fh(zt,bi),pe&&H.fog===!0&&le.refreshFogUniforms(zt,pe),le.refreshMaterialUniforms(zt,H,oe,ve,E.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const St=y;let Ut=0;for(const $n of E.state.lightProbeGridArray)$n.texture!==null&&(St.textures[Ut]=$n.texture,St.min[Ut]=$n.boundingBox.min,St.max[Ut]=$n.boundingBox.max,St.resolution[Ut]=$n.resolution,Ut++);for(const $n in St)St[$n].length=Ut;zt.probesSH.value=St.textures,zt.probesMin.value=St.min,zt.probesMax.value=St.max,zt.probesResolution.value=St.resolution}Sa.upload(O,ml(Ce),zt,qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Sa.upload(O,ml(Ce),zt,qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&rt.setValue(O,"center",W.center),rt.setValue(O,"modelViewMatrix",W.modelViewMatrix),rt.setValue(O,"normalMatrix",W.normalMatrix),rt.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const St=H.uniformsGroups;for(let Ut=0,$n=St.length;Ut<$n;Ut++){const _l=St[Ut];Pe.update(_l,Wt),Pe.bind(_l,Wt)}}return Wt}function fh(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function ph(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,U,V){const H=Ne.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=U,Ne.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const V=Ne.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){j=T,G=U,F=V;let H=null,W=!1,pe=!1;if(T){const ue=Ne.get(T);if(ue.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),ee.copy(T.viewport),Me.copy(T.scissor),Ie=T.scissorTest,ge.viewport(ee),ge.scissor(Me),ge.setScissorTest(Ie),$=-1;return}else if(ue.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(ue.__hasExternalTextures)qe.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const We=T.depthTexture;if(ue.__boundDepthTexture!==We){if(We!==null&&Ne.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(pe=!0);const Re=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?H=Re[U][V]:H=Re[U],W=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?H=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?H=Re[V]:H=Re,ee.copy(T.viewport),Me.copy(T.scissor),Ie=T.scissorTest}else ee.copy(ke).multiplyScalar(oe).floor(),Me.copy(st).multiplyScalar(oe).floor(),Ie=at;if(V!==0&&(H=N),ge.bindFramebuffer(O.FRAMEBUFFER,H)&&ge.drawBuffers(T,H),ge.viewport(ee),ge.scissor(Me),ge.setScissorTest(Ie),W){const ue=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,V)}else if(pe){const ue=U;for(let ye=0;ye<T.textures.length;ye++){const Re=Ne.get(T.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,Re.__webglTexture,V,ue)}}else if(T!==null&&V!==0){const ue=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,V)}$=-1};function vl(T){const U=Ne.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=xt.textureFormatReadable(T.format),U.__typeReadable=xt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,V,H,W,pe,Te,ue=0){if(!(T&&T.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye){ge.bindFramebuffer(O.FRAMEBUFFER,ye);try{const Re=T.textures[ue],We=Re.format,et=Re.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);const Ae=vl(Re);if(Ae.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&V>=0&&V<=T.height-W&&O.readPixels(U,V,H,W,re.convert(We),re.convert(et),pe)}finally{const Re=j!==null?Ne.get(j).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,H,W,pe,Te,ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=T.width-H&&V>=0&&V<=T.height-W){ge.bindFramebuffer(O.FRAMEBUFFER,ye);const Re=T.textures[ue],We=Re.format,et=Re.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);const Ae=vl(Re);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(U,V,H,W,re.convert(We),re.convert(et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Et=j!==null?Ne.get(j).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Et);const mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Yh(O,mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tt),O.deleteSync(mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,V=0){const H=Math.pow(2,-V),W=Math.floor(T.image.width*H),pe=Math.floor(T.image.height*H),Te=U!==null?U.x:0,ue=U!==null?U.y:0;qe.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Te,ue,W,pe),ge.unbindTexture()},this.copyTextureToTexture=function(T,U,V=null,H=null,W=0,pe=0){let Te,ue,ye,Re,We,et,Ae,tt,Et;const mt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(V!==null)Te=V.max.x-V.min.x,ue=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,We=V.min.y,et=V.isBox3?V.min.z:0;else{const rt=Math.pow(2,-W);Te=Math.floor(mt.width*rt),ue=Math.floor(mt.height*rt),T.isDataArrayTexture?ye=mt.depth:T.isData3DTexture?ye=Math.floor(mt.depth*rt):ye=1,Re=0,We=0,et=0}H!==null?(Ae=H.x,tt=H.y,Et=H.z):(Ae=0,tt=0,Et=0);const ft=re.convert(U.format),qt=re.convert(U.type);let Ce;U.isData3DTexture?(qe.setTexture3D(U,0),Ce=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qe.setTexture2DArray(U,0),Ce=O.TEXTURE_2D_ARRAY):(qe.setTexture2D(U,0),Ce=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Yt=ge.getParameter(O.UNPACK_ROW_LENGTH),ct=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),yi=ge.getParameter(O.UNPACK_SKIP_PIXELS),Wt=ge.getParameter(O.UNPACK_SKIP_ROWS),Hs=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,mt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Re),ge.pixelStorei(O.UNPACK_SKIP_ROWS,We),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,et);const ai=T.isDataArrayTexture||T.isData3DTexture,bi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const rt=Ne.get(T),zt=Ne.get(U),bn=Ne.get(rt.__renderTarget),St=Ne.get(zt.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,bn.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ut=0;Ut<ye;Ut++)ai&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,W,et+Ut),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,pe,Et+Ut)),O.blitFramebuffer(Re,We,Re+Te,We+ue,Ae,tt,Ae+Te,tt+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ne.has(T)){const rt=Ne.get(T),zt=Ne.get(U);ge.bindFramebuffer(O.READ_FRAMEBUFFER,I),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let bn=0;bn<ye;bn++)ai?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rt.__webglTexture,W,et+bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rt.__webglTexture,W),bi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.__webglTexture,pe,Et+bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zt.__webglTexture,pe),W!==0?O.blitFramebuffer(Re,We,Re+Te,We+ue,Ae,tt,Ae+Te,tt+ue,O.COLOR_BUFFER_BIT,O.NEAREST):bi?O.copyTexSubImage3D(Ce,pe,Ae,tt,Et+bn,Re,We,Te,ue):O.copyTexSubImage2D(Ce,pe,Ae,tt,Re,We,Te,ue);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bi?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ce,pe,Ae,tt,Et,Te,ue,ye,ft,qt,mt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,pe,Ae,tt,Et,Te,ue,ye,ft,mt.data):O.texSubImage3D(Ce,pe,Ae,tt,Et,Te,ue,ye,ft,qt,mt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ae,tt,Te,ue,ft,qt,mt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ae,tt,mt.width,mt.height,ft,mt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ae,tt,Te,ue,ft,qt,mt);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Yt),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,yi),ge.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,Hs),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),ge.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){G=0,F=0,j=null,ge.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const gt={dk:{id:"dk",names:["劍士","騎士","神騎士"],hasSecondJob:!0,pointsPerLevel:5,hasCommand:!1,baseStats:{str:28,agi:20,vit:25,ene:10,cmd:0},baseHp:110,baseMp:20,hpPerLevel:2.5,mpPerLevel:.8,hpPerVit:3.5,mpPerEne:1,defaultSkills:["twisting_slash","death_stab","swell_life"],starterLearnedSkills:["twisting_slash"],starterSkillBookId:"book_swell_life",job2SkillBookId:"book_knight_combo",starterWeaponId:"wpn_dk_1",starterSetId:"dk_set_1",primaryColor:"#b91c1c",secondaryColor:"#d4af37",accentColor:"#fca5a5",wingStyle:"satan",description:"近戰鋼鐵壁壘，擅長迴旋斬與生命之光，高血量高物理爆發。"},dw:{id:"dw",names:["魔法師","魔導師","神導師"],hasSecondJob:!0,pointsPerLevel:5,hasCommand:!1,baseStats:{str:18,agi:18,vit:15,ene:30,cmd:0},baseHp:70,baseMp:60,hpPerLevel:1.5,mpPerLevel:2.4,hpPerVit:2.2,mpPerEne:2.5,defaultSkills:["evil_spirits","ice_storm","hellfire","soul_barrier"],starterLearnedSkills:["evil_spirits"],starterSkillBookId:"book_soul_barrier",job2SkillBookId:"book_nova_blast",starterWeaponId:"wpn_dw_1",starterSetId:"dw_set_1",primaryColor:"#1d4ed8",secondaryColor:"#60a5fa",accentColor:"#bae6fd",wingStyle:"angel",description:"掌控毀滅元素的法術大師，黑龍波全屏刷怪、冰風暴控場。"},fe:{id:"fe",names:["弓箭手","聖射手","神射手"],hasSecondJob:!0,pointsPerLevel:5,hasCommand:!1,baseStats:{str:22,agi:25,vit:20,ene:15,cmd:0},baseHp:85,baseMp:35,hpPerLevel:1.8,mpPerLevel:1.5,hpPerVit:2.5,mpPerEne:1.8,defaultSkills:["triple_shot","penetration","elf_heal","elf_atk_buff","elf_def_buff"],starterLearnedSkills:["triple_shot","elf_heal"],starterSkillBookId:"book_elf_atk_buff",job2SkillBookId:"book_ice_arrow",starterWeaponId:"wpn_fe_1",starterSetId:"fe_set_1",primaryColor:"#047857",secondaryColor:"#34d399",accentColor:"#fef08a",wingStyle:"fairy",description:"靈動的遠程射手與光之輔助，敏弓多重箭連發、智弓攻防治療三光加持。"},mg:{id:"mg",names:["魔劍士","魔劍士","劍聖"],hasSecondJob:!1,pointsPerLevel:7,hasCommand:!1,baseStats:{str:26,agi:26,vit:26,ene:26,cmd:0},baseHp:115,baseMp:55,hpPerLevel:2.2,mpPerLevel:1.8,hpPerVit:2.8,mpPerEne:2,defaultSkills:["power_slash","evil_spirits","twisting_slash","flame_strike"],starterLearnedSkills:["power_slash"],starterSkillBookId:"book_twisting_slash",starterWeaponId:"wpn_mg_1",starterSetId:"mg_set_1",primaryColor:"#6d28d9",secondaryColor:"#c084fc",accentColor:"#f59e0b",wingStyle:"darkness",description:"魔武雙修的傳奇職業，每級 7 點屬性，可走力魔玄月斬或智魔黑龍波，無二轉直衝三轉。"},dl:{id:"dl",names:["聖導師","聖導師","祭司領主"],hasSecondJob:!1,pointsPerLevel:7,hasCommand:!0,baseStats:{str:26,agi:20,vit:20,ene:15,cmd:25},baseHp:100,baseMp:45,hpPerLevel:2,mpPerLevel:1.7,hpPerVit:2.6,mpPerEne:1.8,defaultSkills:["fire_burst","earthshake","dl_crit_cmd"],starterLearnedSkills:["fire_burst"],starterSkillBookId:"book_dl_crit_cmd",starterWeaponId:"wpn_dl_1",starterSetId:"dl_set_1",primaryColor:"#a16207",secondaryColor:"#fbbf24",accentColor:"#fde68a",wingStyle:"cape",description:"統率戰場的王者職業，獨有統率屬性與致命聖印指揮技，每級 7 點屬性，無二轉直三轉。"}},Ig=[gt.dk,gt.dw,gt.fe,gt.mg,gt.dl];function Ti(i,e){const t=gt[i];return t.names[e]??t.names[0]}const An=400;function qd(i){const e=Math.max(1,Math.min(An,Math.floor(i)));return e>=An?0:Math.floor(100+e*e*22+Math.pow(e,3)*.45)}function Pg(i,e){const t=i-e;return t<=-35?.65:t<=-5?1.1:t<=10?1:t<=15?.75:t<=22?.45:t<=35?.2:.1}function Lg(i,e,t){if(e>=An)return 0;const n=Pg(e,t);return Math.max(1,Math.round(i*n))}function kg(i){return gt[i].pointsPerLevel}function Pi(i,e){if(i.level>=An||e<=0)return{levelsGained:0,pointsGained:0,newLevel:i.level,reachedMaxNormal:i.level>=An};i.exp+=Math.floor(e);let t=0,n=0;const s=kg(i.classId);for(;i.level<An;){const a=qd(i.level);if(i.exp<a)break;i.exp-=a,i.level+=1,t+=1,i.freeStatPoints+=s,n+=s}return i.level>=An&&(i.level=An,i.exp=0),{levelsGained:t,pointsGained:n,newLevel:i.level,reachedMaxNormal:i.level>=An}}function Dg(i,e,t){const n=Math.floor(t);return n<=0||i.freeStatPoints<n||e==="cmd"&&!gt[i.classId].hasCommand?!1:(i.stats[e]+=n,i.freeStatPoints-=n,!0)}function Wd(i){return i<=50?0:1e3}function Ng(i){const e=Wd(i.level);if(i.zen<e)return{ok:!1,reason:`金幣不足（需要 ${e} Zen）`};const t=gt[i.classId],n={...t.baseStats},s=(i.level-1)*t.pointsPerLevel,a=i.stats.str-n.str+(i.stats.agi-n.agi)+(i.stats.vit-n.vit)+(i.stats.ene-n.ene)+(i.stats.cmd-n.cmd)+i.freeStatPoints,r=Math.max(s,a);return i.zen-=e,i.stats=n,i.freeStatPoints=r,{ok:!0}}const $d=[{id:"exc_rate_10",pool:"weapon",label:"卓越一擊機率 +10%",shortLabel:"卓擊+10%"},{id:"atk_lvl_20",pool:"weapon",label:"攻擊力 +等級/20",shortLabel:"攻+等/20"},{id:"atk_pct_2",pool:"weapon",label:"攻擊力 +2%",shortLabel:"攻+2%"},{id:"atk_spd_7",pool:"weapon",label:"攻擊速度 +7",shortLabel:"攻速+7"},{id:"kill_hp",pool:"weapon",label:"殺怪回復生命 (+最大HP/8)",shortLabel:"殺怪回血"},{id:"kill_mp",pool:"weapon",label:"殺怪回復魔法 (+最大MP/8)",shortLabel:"殺怪回魔"}],Vd=[{id:"hp_pct_4",pool:"armor",label:"最大生命 +4%",shortLabel:"HP+4%"},{id:"mp_pct_4",pool:"armor",label:"最大魔法 +4%",shortLabel:"MP+4%"},{id:"dmg_dec_4",pool:"armor",label:"傷害減少 +4%",shortLabel:"減傷+4%"},{id:"reflect_5",pool:"armor",label:"傷害反射 +5%",shortLabel:"反射+5%"},{id:"def_rate_10",pool:"armor",label:"防禦成功率 +10%",shortLabel:"防率+10%"},{id:"zen_40",pool:"armor",label:"殺怪獲得金錢 +40%",shortLabel:"掉錢+40%"}],Ug=Object.fromEntries([...$d,...Vd].map(i=>[i.id,i])),Fg=$d.map(i=>i.id),Bg=Vd.map(i=>i.id);function Og(i){return i>=3?"極稀有卓越":i===2?"稀有卓越":i===1?"卓越":"普通"}const It={};function Xe(i){It[i.id]=i}Xe({id:"jewel_bless",name:"祝福寶石",category:"jewel",tier:1,jewelType:"bless",req:{level:1},buyPrice:25e3,maxDurability:1,color:"#e879f9",accentColor:"#f5d0fe",iconType:"jewel_bless",description:"強化裝備 +1~+6（100% 成功）；+10~+15 合成爐強化必備材料。"});Xe({id:"jewel_soul",name:"靈魂寶石",category:"jewel",tier:2,jewelType:"soul",req:{level:1},buyPrice:45e3,maxDurability:1,color:"#c084fc",accentColor:"#e9d5ff",iconType:"jewel_soul",description:"強化裝備 +7~+9（基礎 50% / 幸運 75%，失敗降 1 階）；+10~+15 合成爐強化材料。"});Xe({id:"jewel_life",name:"生命寶石",category:"jewel",tier:2,jewelType:"life",req:{level:1},buyPrice:55e3,maxDurability:1,color:"#f43f5e",accentColor:"#fecdd3",iconType:"jewel_life",description:"為裝備提升「追加屬性」(+4/+8/+12/+16)，最高追 16。"});Xe({id:"jewel_chaos",name:"瑪雅寶石",category:"jewel",tier:3,jewelType:"chaos",req:{level:1},buyPrice:8e4,maxDurability:1,color:"#facc15",accentColor:"#fef08a",iconType:"jewel_chaos",description:"+10~+15 強化核心材料，亦為第二期瑪雅合成爐與翅膀合成關鍵寶石。"});Xe({id:"jewel_creation",name:"創造寶石",category:"jewel",tier:4,jewelType:"creation",req:{level:1},buyPrice:12e4,maxDurability:1,color:"#fb923c",accentColor:"#fed7aa",iconType:"jewel_creation",description:"蘊含創世之力的高階寶石，用於高階合成與未來果實/寵物培育。"});Xe({id:"pot_hp_small",name:"小型治療藥水",category:"potion",tier:1,potionType:"hp_small",restoreAmount:140,req:{level:1},buyPrice:60,maxDurability:1,color:"#ef4444",accentColor:"#fca5a5",iconType:"pot_hp",description:"立即回復 140 點生命值（至少 30% 最大 HP）。"});Xe({id:"pot_hp_large",name:"大型治療藥水",category:"potion",tier:2,potionType:"hp_large",restoreAmount:420,req:{level:1},buyPrice:240,maxDurability:1,color:"#dc2626",accentColor:"#fecaca",iconType:"pot_hp",description:"立即回復 420 點生命值（至少 45% 最大 HP）。"});Xe({id:"pot_mp_small",name:"小型魔力藥水",category:"potion",tier:1,potionType:"mp_small",restoreAmount:100,req:{level:1},buyPrice:70,maxDurability:1,color:"#3b82f6",accentColor:"#93c5fd",iconType:"pot_mp",description:"立即回復 100 點魔法值（至少 35% 最大 MP）。"});Xe({id:"pot_mp_large",name:"大型魔力藥水",category:"potion",tier:2,potionType:"mp_large",restoreAmount:320,req:{level:1},buyPrice:260,maxDurability:1,color:"#2563eb",accentColor:"#bfdbfe",iconType:"pot_mp",description:"立即回復 320 點魔法值（至少 50% 最大 MP）。"});Xe({id:"token_job2",name:"帝王之書殘頁",category:"quest",tier:3,questTokenFor:"job2",req:{level:1},buyPrice:0,maxDurability:1,color:"#f59e0b",accentColor:"#fde68a",iconType:"quest_token",description:"二轉轉職信物：收集 3 份後交給冰風谷祭司賽維娜完成二轉。"});Xe({id:"token_job3",name:"天魔神魂結晶",category:"quest",tier:6,questTokenFor:"job3",req:{level:1},buyPrice:0,maxDurability:1,color:"#a855f7",accentColor:"#e9d5ff",iconType:"quest_token",description:"三轉大師信物：收集 5 顆後交給冰風谷祭司賽維娜晉升三轉大師！"});const zg=[{slot:"helm",suffix:"頭盔",defWeight:.85,priceMult:.9},{slot:"armor",suffix:"鎧甲",defWeight:1.25,priceMult:1.3},{slot:"pants",suffix:"護腿",defWeight:1.05,priceMult:1.1},{slot:"gloves",suffix:"護手",defWeight:.8,priceMult:.85},{slot:"boots",suffix:"戰靴",defWeight:.85,priceMult:.9}],Hg=[{classId:"dk",tier:1,setId:"dk_set_1",setName:"皮革",reqLevel:1,reqStr:24,reqAgi:14,reqEne:0,baseDef:10,color:"#78350f",accent:"#d97706"},{classId:"dk",tier:2,setId:"dk_set_2",setName:"青銅",reqLevel:15,reqStr:55,reqAgi:25,reqEne:0,baseDef:18,color:"#92400e",accent:"#f59e0b"},{classId:"dk",tier:3,setId:"dk_set_3",setName:"鱗甲",reqLevel:35,reqStr:95,reqAgi:40,reqEne:0,baseDef:28,color:"#64748b",accent:"#cbd5e1"},{classId:"dk",tier:4,setId:"dk_set_4",setName:"黃金",reqLevel:60,reqStr:145,reqAgi:60,reqEne:0,baseDef:40,color:"#b45309",accent:"#fde047"},{classId:"dk",tier:5,setId:"dk_set_5",setName:"白金",reqLevel:95,reqStr:210,reqAgi:85,reqEne:0,baseDef:56,color:"#94a3b8",accent:"#f8fafc"},{classId:"dk",tier:6,setId:"dk_set_6",setName:"翡翠",reqLevel:140,reqStr:290,reqAgi:115,reqEne:0,baseDef:76,color:"#047857",accent:"#6ee7b7"},{classId:"dk",tier:7,setId:"dk_set_7",setName:"紅龍",reqLevel:210,reqStr:400,reqAgi:155,reqEne:0,baseDef:102,color:"#991b1b",accent:"#fbbf24"},{classId:"dk",tier:8,setId:"dk_set_8",setName:"黑龍王",reqLevel:300,reqStr:540,reqAgi:205,reqEne:0,baseDef:138,color:"#1e1b4b",accent:"#f97316"},{classId:"dw",tier:1,setId:"dw_set_1",setName:"革布",reqLevel:1,reqStr:14,reqAgi:12,reqEne:24,baseDef:7,color:"#334155",accent:"#94a3b8"},{classId:"dw",tier:2,setId:"dw_set_2",setName:"骷髏",reqLevel:18,reqStr:28,reqAgi:22,reqEne:62,baseDef:14,color:"#475569",accent:"#e2e8f0"},{classId:"dw",tier:3,setId:"dw_set_3",setName:"魔王",reqLevel:42,reqStr:46,reqAgi:35,reqEne:115,baseDef:24,color:"#312e81",accent:"#818cf8"},{classId:"dw",tier:4,setId:"dw_set_4",setName:"傳說",reqLevel:75,reqStr:68,reqAgi:50,reqEne:185,baseDef:36,color:"#1d4ed8",accent:"#60a5fa"},{classId:"dw",tier:5,setId:"dw_set_5",setName:"黑鳳凰",reqLevel:125,reqStr:95,reqAgi:70,reqEne:280,baseDef:54,color:"#1e293b",accent:"#38bdf8"},{classId:"dw",tier:6,setId:"dw_set_6",setName:"幻月",reqLevel:195,reqStr:125,reqAgi:95,reqEne:410,baseDef:78,color:"#5b21b6",accent:"#ddd6fe"},{classId:"dw",tier:7,setId:"dw_set_7",setName:"毀滅",reqLevel:285,reqStr:165,reqAgi:125,reqEne:560,baseDef:110,color:"#0f172a",accent:"#22d3ee"},{classId:"fe",tier:1,setId:"fe_set_1",setName:"藤甲",reqLevel:1,reqStr:16,reqAgi:22,reqEne:0,baseDef:8,color:"#166534",accent:"#86efac"},{classId:"fe",tier:2,setId:"fe_set_2",setName:"天蠶",reqLevel:18,reqStr:34,reqAgi:58,reqEne:0,baseDef:16,color:"#065f46",accent:"#6ee7b7"},{classId:"fe",tier:3,setId:"fe_set_3",setName:"風裝",reqLevel:42,reqStr:55,reqAgi:108,reqEne:0,baseDef:26,color:"#0e7490",accent:"#67e8f9"},{classId:"fe",tier:4,setId:"fe_set_4",setName:"精靈",reqLevel:75,reqStr:80,reqAgi:175,reqEne:0,baseDef:39,color:"#047857",accent:"#fde047"},{classId:"fe",tier:5,setId:"fe_set_5",setName:"女神",reqLevel:125,reqStr:115,reqAgi:265,reqEne:0,baseDef:58,color:"#be185d",accent:"#fbcfe8"},{classId:"fe",tier:6,setId:"fe_set_6",setName:"聖靈",reqLevel:195,reqStr:155,reqAgi:390,reqEne:0,baseDef:84,color:"#0369a1",accent:"#e0f2fe"},{classId:"fe",tier:7,setId:"fe_set_7",setName:"紅羽",reqLevel:285,reqStr:205,reqAgi:540,reqEne:0,baseDef:118,color:"#9f1239",accent:"#fda4af"},{classId:"mg",tier:1,setId:"mg_set_1",setName:"亞特蘭蒂斯",reqLevel:1,reqStr:24,reqAgi:20,reqEne:20,baseDef:12,color:"#0f766e",accent:"#5eead4"},{classId:"mg",tier:2,setId:"mg_set_2",setName:"暴風鋸齒",reqLevel:30,reqStr:75,reqAgi:55,reqEne:45,baseDef:25,color:"#4c1d95",accent:"#c084fc"},{classId:"mg",tier:3,setId:"mg_set_3",setName:"奔雷",reqLevel:70,reqStr:145,reqAgi:95,reqEne:85,baseDef:42,color:"#1e3a8a",accent:"#38bdf8"},{classId:"mg",tier:4,setId:"mg_set_4",setName:"凱文",reqLevel:125,reqStr:235,reqAgi:145,reqEne:130,baseDef:65,color:"#6b21a8",accent:"#f0abfc"},{classId:"mg",tier:5,setId:"mg_set_5",setName:"火神",reqLevel:200,reqStr:350,reqAgi:205,reqEne:190,baseDef:94,color:"#9a3412",accent:"#fb923c"},{classId:"mg",tier:6,setId:"mg_set_6",setName:"魔神",reqLevel:290,reqStr:490,reqAgi:280,reqEne:260,baseDef:132,color:"#18181b",accent:"#e879f9"},{classId:"dl",tier:1,setId:"dl_set_1",setName:"聖魂",reqLevel:1,reqStr:24,reqAgi:18,reqEne:12,baseDef:12,color:"#713f12",accent:"#facc15"},{classId:"dl",tier:2,setId:"dl_set_2",setName:"神聖",reqLevel:30,reqStr:72,reqAgi:48,reqEne:30,baseDef:25,color:"#854d0e",accent:"#fde047"},{classId:"dl",tier:3,setId:"dl_set_3",setName:"至尊",reqLevel:70,reqStr:140,reqAgi:88,reqEne:50,baseDef:43,color:"#581c87",accent:"#fbbf24"},{classId:"dl",tier:4,setId:"dl_set_4",setName:"黑暗",reqLevel:125,reqStr:230,reqAgi:135,reqEne:75,baseDef:66,color:"#27272a",accent:"#f59e0b"},{classId:"dl",tier:5,setId:"dl_set_5",setName:"王者",reqLevel:200,reqStr:345,reqAgi:195,reqEne:105,baseDef:96,color:"#7c2d12",accent:"#fef08a"},{classId:"dl",tier:6,setId:"dl_set_6",setName:"宙斯",reqLevel:290,reqStr:485,reqAgi:265,reqEne:140,baseDef:136,color:"#0c4a6e",accent:"#fcd34d"}];for(const i of Hg)for(const e of zg){const t=`${i.setId}_${e.slot}`;Xe({id:t,name:`${i.setName}${e.suffix}`,category:"armor",slot:e.slot,tier:i.tier,setId:i.setId,setName:`${i.setName}套裝`,classes:[i.classId],baseDef:Math.round(i.baseDef*e.defWeight),req:{level:i.reqLevel,str:i.reqStr>0?i.reqStr:void 0,agi:i.reqAgi>0?i.reqAgi:void 0,ene:i.reqEne>0?i.reqEne:void 0,classes:[i.classId]},buyPrice:Math.round((450+i.tier*i.tier*1200)*e.priceMult),maxDurability:45+i.tier*10,color:i.color,accentColor:i.accent,iconType:e.slot,description:`${i.setName}系列防具（第 ${i.tier} 階）。湊齊 2/4/5 件觸發套裝加成。`})}const Gg=[{id:"wpn_dk_1",name:"短劍",classId:"dk",tier:1,atkMin:14,atkMax:22,speed:24,weaponSkillId:"wpn_cyclone",reqLevel:1,reqStr:25,color:"#94a3b8",accent:"#f8fafc",iconType:"sword"},{id:"wpn_dk_2",name:"西洋劍",classId:"dk",tier:2,atkMin:28,atkMax:42,speed:28,weaponSkillId:"wpn_cyclone",reqLevel:16,reqStr:58,reqAgi:28,color:"#cbd5e1",accent:"#fbbf24",iconType:"sword"},{id:"wpn_dk_3",name:"水晶流星",classId:"dk",tier:3,atkMin:48,atkMax:70,speed:30,weaponSkillId:"wpn_cyclone",reqLevel:42,reqStr:112,reqAgi:48,color:"#38bdf8",accent:"#e0f2fe",iconType:"sword"},{id:"wpn_dk_4",name:"玄冰劍",classId:"dk",tier:4,atkMin:78,atkMax:112,speed:34,weaponSkillId:"wpn_cyclone",reqLevel:80,reqStr:185,reqAgi:78,color:"#0284c7",accent:"#bae6fd",iconType:"sword"},{id:"wpn_dk_5",name:"破壞之劍",classId:"dk",tier:5,atkMin:120,atkMax:168,speed:38,weaponSkillId:"wpn_cyclone",reqLevel:140,reqStr:295,reqAgi:120,color:"#b91c1c",accent:"#fcd34d",iconType:"sword"},{id:"wpn_dk_6",name:"屠龍刀",classId:"dk",tier:6,atkMin:175,atkMax:240,speed:42,weaponSkillId:"wpn_cyclone",reqLevel:220,reqStr:430,reqAgi:170,color:"#7f1d1d",accent:"#fb923c",iconType:"sword"},{id:"wpn_dk_7",name:"大天使之劍",classId:"dk",tier:7,atkMin:245,atkMax:335,speed:48,weaponSkillId:"wpn_cyclone",reqLevel:310,reqStr:560,reqAgi:220,color:"#f59e0b",accent:"#ffffff",iconType:"sword"},{id:"wpn_dw_1",name:"骷髏杖",classId:"dw",tier:1,atkMin:10,atkMax:16,magicPct:24,speed:22,reqLevel:1,reqEne:26,color:"#64748b",accent:"#93c5fd",iconType:"staff"},{id:"wpn_dw_2",name:"天使杖",classId:"dw",tier:2,atkMin:20,atkMax:30,magicPct:42,speed:25,reqLevel:18,reqEne:66,color:"#e2e8f0",accent:"#60a5fa",iconType:"staff"},{id:"wpn_dw_3",name:"雷杖",classId:"dw",tier:3,atkMin:34,atkMax:50,magicPct:64,speed:28,reqLevel:46,reqEne:125,color:"#3b82f6",accent:"#fde047",iconType:"staff"},{id:"wpn_dw_4",name:"傳說之杖",classId:"dw",tier:4,atkMin:56,atkMax:78,magicPct:92,speed:32,reqLevel:85,reqEne:205,color:"#1d4ed8",accent:"#7dd3fc",iconType:"staff"},{id:"wpn_dw_5",name:"復活之杖",classId:"dw",tier:5,atkMin:86,atkMax:118,magicPct:126,speed:36,reqLevel:145,reqEne:315,color:"#7c3aed",accent:"#ddd6fe",iconType:"staff"},{id:"wpn_dw_6",name:"毀滅之杖",classId:"dw",tier:6,atkMin:126,atkMax:170,magicPct:168,speed:40,reqLevel:225,reqEne:450,color:"#0f172a",accent:"#22d3ee",iconType:"staff"},{id:"wpn_dw_7",name:"大天使之杖",classId:"dw",tier:7,atkMin:180,atkMax:245,magicPct:220,speed:45,reqLevel:310,reqEne:590,color:"#38bdf8",accent:"#ffffff",iconType:"staff"},{id:"wpn_fe_1",name:"短弓",classId:"fe",tier:1,atkMin:13,atkMax:21,speed:28,weaponSkillId:"wpn_triple_shot",reqLevel:1,reqAgi:24,color:"#854d0e",accent:"#86efac",iconType:"bow"},{id:"wpn_fe_2",name:"精靈之弓",classId:"fe",tier:2,atkMin:26,atkMax:40,speed:32,weaponSkillId:"wpn_triple_shot",reqLevel:18,reqAgi:62,color:"#059669",accent:"#a7f3d0",iconType:"bow"},{id:"wpn_fe_3",name:"銀翼之弓",classId:"fe",tier:3,atkMin:46,atkMax:68,speed:36,weaponSkillId:"wpn_triple_shot",reqLevel:46,reqAgi:120,color:"#94a3b8",accent:"#e0f2fe",iconType:"bow"},{id:"wpn_fe_4",name:"黃金之虎",classId:"fe",tier:4,atkMin:74,atkMax:108,speed:40,weaponSkillId:"wpn_triple_shot",reqLevel:85,reqAgi:195,color:"#d97706",accent:"#fef08a",iconType:"bow"},{id:"wpn_fe_5",name:"聖者之弩",classId:"fe",tier:5,atkMin:114,atkMax:162,speed:44,weaponSkillId:"wpn_triple_shot",reqLevel:145,reqAgi:300,color:"#0284c7",accent:"#bae6fd",iconType:"bow"},{id:"wpn_fe_6",name:"追月神弩",classId:"fe",tier:6,atkMin:168,atkMax:234,speed:48,weaponSkillId:"wpn_triple_shot",reqLevel:225,reqAgi:440,color:"#be185d",accent:"#fbcfe8",iconType:"bow"},{id:"wpn_fe_7",name:"大天使之弩",classId:"fe",tier:7,atkMin:235,atkMax:325,speed:54,weaponSkillId:"wpn_triple_shot",reqLevel:310,reqAgi:575,color:"#10b981",accent:"#ffffff",iconType:"bow"},{id:"wpn_mg_1",name:"玄月魔劍",classId:"mg",tier:1,atkMin:16,atkMax:26,magicPct:26,speed:26,weaponSkillId:"wpn_power_slash",reqLevel:1,reqStr:25,reqEne:20,color:"#6d28d9",accent:"#d8b4fe",iconType:"greatsword"},{id:"wpn_mg_2",name:"雷神之劍",classId:"mg",tier:2,atkMin:36,atkMax:54,magicPct:50,speed:30,weaponSkillId:"wpn_power_slash",reqLevel:30,reqStr:80,reqAgi:48,color:"#2563eb",accent:"#7dd3fc",iconType:"greatsword"},{id:"wpn_mg_3",name:"奔雷劍",classId:"mg",tier:3,atkMin:66,atkMax:96,magicPct:82,speed:35,weaponSkillId:"wpn_power_slash",reqLevel:72,reqStr:155,reqAgi:90,color:"#4f46e5",accent:"#c084fc",iconType:"greatsword"},{id:"wpn_mg_4",name:"天雷劍",classId:"mg",tier:4,atkMin:108,atkMax:152,magicPct:120,speed:40,weaponSkillId:"wpn_power_slash",reqLevel:130,reqStr:250,reqAgi:140,color:"#7e22ce",accent:"#f0abfc",iconType:"greatsword"},{id:"wpn_mg_5",name:"幻月雷杖劍",classId:"mg",tier:5,atkMin:162,atkMax:226,magicPct:168,speed:45,weaponSkillId:"wpn_power_slash",reqLevel:210,reqStr:370,reqAgi:200,color:"#9a3412",accent:"#fb923c",iconType:"greatsword"},{id:"wpn_mg_6",name:"傲天魔神劍",classId:"mg",tier:6,atkMin:235,atkMax:328,magicPct:225,speed:50,weaponSkillId:"wpn_power_slash",reqLevel:300,reqStr:510,reqAgi:270,color:"#3b0764",accent:"#fde047",iconType:"greatsword"},{id:"wpn_dl_1",name:"戰鬥權杖",classId:"dl",tier:1,atkMin:16,atkMax:25,speed:25,weaponSkillId:"wpn_force_wave",reqLevel:1,reqStr:24,reqCmd:20,color:"#a16207",accent:"#fde047",iconType:"scepter"},{id:"wpn_dl_2",name:"聖師權杖",classId:"dl",tier:2,atkMin:35,atkMax:52,speed:29,weaponSkillId:"wpn_force_wave",reqLevel:30,reqStr:78,reqCmd:45,color:"#ca8a04",accent:"#fef08a",iconType:"scepter"},{id:"wpn_dl_3",name:"王者權杖",classId:"dl",tier:3,atkMin:64,atkMax:92,speed:34,weaponSkillId:"wpn_force_wave",reqLevel:72,reqStr:150,reqCmd:80,color:"#7e22ce",accent:"#fbbf24",iconType:"scepter"},{id:"wpn_dl_4",name:"至尊權杖",classId:"dl",tier:4,atkMin:105,atkMax:148,speed:39,weaponSkillId:"wpn_force_wave",reqLevel:130,reqStr:245,reqCmd:120,color:"#991b1b",accent:"#fcd34d",iconType:"scepter"},{id:"wpn_dl_5",name:"大天使權杖",classId:"dl",tier:5,atkMin:160,atkMax:224,speed:44,weaponSkillId:"wpn_force_wave",reqLevel:210,reqStr:365,reqCmd:170,color:"#f59e0b",accent:"#ffffff",iconType:"scepter"},{id:"wpn_dl_6",name:"神聖主宰權杖",classId:"dl",tier:6,atkMin:232,atkMax:322,speed:49,weaponSkillId:"wpn_force_wave",reqLevel:300,reqStr:500,reqCmd:230,color:"#0ea5e9",accent:"#fef08a",iconType:"scepter"}];for(const i of Gg)Xe({id:i.id,name:i.name,category:"weapon",slot:"mainHand",tier:i.tier,classes:[i.classId],baseAtkMin:i.atkMin,baseAtkMax:i.atkMax,baseMagicPct:i.magicPct,baseSpeed:i.speed,weaponSkillId:i.weaponSkillId,req:{level:i.reqLevel,str:i.reqStr,agi:i.reqAgi,ene:i.reqEne,cmd:i.reqCmd,classes:[i.classId]},buyPrice:Math.round(700+i.tier*i.tier*2200),maxDurability:60+i.tier*12,color:i.color,accentColor:i.accent,iconType:i.iconType,description:`${i.name}（第 ${i.tier} 階武器）。${i.weaponSkillId?"附帶武器技能時解鎖專屬戰技。":"魔導增幅專用。"}`});Xe({id:"shd_round",name:"圓盾",category:"armor",slot:"offHand",tier:1,baseDef:12,req:{level:1,str:20},buyPrice:900,maxDurability:50,color:"#78716c",accentColor:"#d6d3d1",iconType:"shield",description:"可靠的初階金屬圓盾，提供基礎防禦力。"});Xe({id:"shd_dragon",name:"龍之盾",category:"armor",slot:"offHand",tier:4,baseDef:42,req:{level:65,str:120},buyPrice:28e3,maxDurability:85,color:"#991b1b",accentColor:"#fbbf24",iconType:"shield",description:"刻有古龍紋章的重盾，大幅提升防禦能力。"});Xe({id:"shd_grand_soul",name:"傳說之盾",category:"armor",slot:"offHand",tier:5,baseDef:58,req:{level:110,ene:150},buyPrice:54e3,maxDurability:95,color:"#1d4ed8",accentColor:"#93c5fd",iconType:"shield",description:"法師與聖導偏愛的光輝魔盾，兼具防禦與魔力共鳴。"});Xe({id:"acc_neck_lightning",name:"雷之項鍊",category:"accessory",slot:"necklace",tier:2,baseAtkMin:4,baseAtkMax:8,req:{level:10},buyPrice:6500,maxDurability:60,color:"#eab308",accentColor:"#fef08a",iconType:"necklace",description:"蘊含雷電之力的項鍊，可隨機獲得武器池卓越詞條。"});Xe({id:"acc_ring_ice",name:"冰之戒指",category:"accessory",slot:"ring1",tier:2,baseDef:6,req:{level:10},buyPrice:5500,maxDurability:60,color:"#38bdf8",accentColor:"#e0f2fe",iconType:"ring",description:"散發寒霜光澤的戒指，可裝備於左右戒欄並帶有防具池卓越詞條。"});Xe({id:"acc_ring_poison",name:"毒之戒指",category:"accessory",slot:"ring2",tier:3,baseDef:10,req:{level:40},buyPrice:14e3,maxDurability:70,color:"#22c55e",accentColor:"#bbf7d0",iconType:"ring",description:"抗毒防禦戒指，可裝備於左右戒欄並帶有防具池卓越詞條。"});Xe({id:"wpn_chaos_axe",name:"瑪雅龍斧",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["dk","mg"],baseAtkMin:68,baseAtkMax:102,baseSpeed:36,weaponSkillId:"wpn_cyclone",req:{level:1,classes:["dk","mg"]},buyPrice:48e3,maxDurability:95,color:"#d97706",accentColor:"#fde047",iconType:"sword",description:"瑪雅合成爐鍛造的黃金龍斧，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"wpn_chaos_staff",name:"瑪雅雷杖",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["dw","mg"],baseAtkMin:46,baseAtkMax:72,baseMagicPct:86,baseSpeed:34,req:{level:1,classes:["dw","mg"]},buyPrice:48e3,maxDurability:95,color:"#0284c7",accentColor:"#fef08a",iconType:"staff",description:"蘊含瑪雅雷電之力的秘法杖，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"wpn_chaos_bow",name:"瑪雅神弓",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["fe"],baseAtkMin:64,baseAtkMax:96,baseSpeed:40,weaponSkillId:"wpn_triple_shot",req:{level:1,classes:["fe"]},buyPrice:48e3,maxDurability:95,color:"#059669",accentColor:"#fde047",iconType:"bow",description:"瑪雅古樹與星金鍛造的神弓，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"wpn_chaos_scepter",name:"瑪雅聖杖",category:"weapon",slot:"mainHand",tier:4,isChaosWeapon:!0,classes:["dl"],baseAtkMin:66,baseAtkMax:98,baseSpeed:36,weaponSkillId:"wpn_force_wave",req:{level:1,classes:["dl"]},buyPrice:48e3,maxDurability:95,color:"#ca8a04",accentColor:"#ffffff",iconType:"scepter",description:"聖導師專屬瑪雅權杖，亦可作為「一代翅膀」合成的核心基底材料。"});Xe({id:"mat_loch_feather",name:"洛克之羽",category:"material",tier:4,req:{level:1},buyPrice:6e4,maxDurability:1,color:"#38bdf8",accentColor:"#e0f2fe",iconType:"feather",description:"散發天藍色神聖光輝的珍稀羽翎，瑪雅合成爐鍛造「二代翅膀」的關鍵觸媒。"});Xe({id:"mat_condor_feather",name:"神鷹之羽",category:"material",tier:6,req:{level:1},buyPrice:15e4,maxDurability:1,color:"#f59e0b",accentColor:"#fef08a",iconType:"feather_gold",description:"燃燒金焰的傳說神鷹羽翼，瑪雅合成爐鍛造「三代翅膀」的終極觸媒。"});Xe({id:"ticket_blood_castle",name:"透明披風 +1 (血色城堡 1 階)",category:"ticket",tier:1,ticketFor:"blood_castle",ticketTier:1,req:{level:1},buyPrice:2e4,maxDurability:1,color:"#f43f5e",accentColor:"#fecdd3",iconType:"ticket",description:"於瑪雅合成爐鍛造或打怪掉落的「透明披風 +1」，用於進入經典副本「血色城堡」1 階（Lv.1+）。"});Xe({id:"ticket_devil_square",name:"惡魔廣場通行證 +1",category:"ticket",tier:1,ticketFor:"devil_square",ticketTier:1,req:{level:1},buyPrice:2e4,maxDurability:1,color:"#a855f7",accentColor:"#e9d5ff",iconType:"ticket",description:"於瑪雅合成爐鍛造或打怪掉落的「惡魔廣場通行證 +1」，用於挑戰限時波次「惡魔廣場」1 階（Lv.1+）。"});const qg=[{tier:2,reqLv:40,price:35e3},{tier:3,reqLv:80,price:65e3},{tier:4,reqLv:150,price:11e4},{tier:5,reqLv:240,price:18e4}];for(const i of qg)Xe({id:`ticket_bc_${i.tier}`,name:`透明披風 +${i.tier} (血色城堡 ${i.tier} 階)`,category:"ticket",tier:i.tier,ticketFor:"blood_castle",ticketTier:i.tier,req:{level:i.reqLv},buyPrice:i.price,maxDurability:1,color:"#fb7185",accentColor:"#ffe4e6",iconType:"ticket",description:`血色城堡 ${i.tier} 階入場門票（建議 Lv.${i.reqLv}+），可於瑪雅合成爐鍛造或由怪物掉落。`}),Xe({id:`ticket_ds_${i.tier}`,name:`惡魔廣場通行證 +${i.tier}`,category:"ticket",tier:i.tier,ticketFor:"devil_square",ticketTier:i.tier,req:{level:i.reqLv},buyPrice:i.price,maxDurability:1,color:"#c084fc",accentColor:"#f3e8ff",iconType:"ticket",description:`惡魔廣場 ${i.tier} 階入場門票（建議 Lv.${i.reqLv}+），可於瑪雅合成爐鍛造或由怪物掉落。`});const Wg=[{tier:1,gearDesc:"初階卓越裝備（1~2 詞條）與祝福／靈魂寶石",price:35e3},{tier:2,gearDesc:"中初階卓越裝備（1~3 詞條）與高階寶石",price:65e3},{tier:3,gearDesc:"中階卓越裝備（必定卓越＋機率幸運）與寶石／洛克之羽",price:11e4},{tier:4,gearDesc:"高階卓越裝備（高機率 2~3 詞條）與創造寶石／洛克之羽",price:18e4},{tier:5,gearDesc:"頂級卓越神裝（2~3 詞條＋高強化）與創造寶石／神鷹之羽",price:3e5}];for(const i of Wg)Xe({id:`box_kundun_${i.tier}`,name:`昆頓寶盒 +${i.tier}`,category:"box",tier:i.tier+2,kundunBoxTier:i.tier,req:{level:1},buyPrice:i.price,maxDurability:1,color:"#facc15",accentColor:"#fef9c3",iconType:"kundun_box",description:`擊敗黃金怪或世界 BOSS 掉落的閃耀黃金寶盒！開啟必定獲得${i.gearDesc}。`});Xe({id:"quest_archangel_weapon",name:"大天使聖潔武器",category:"quest",tier:5,req:{level:1},buyPrice:0,maxDurability:1,color:"#fef08a",accentColor:"#ffffff",iconType:"archangel_weapon",description:"於血色城堡水晶雕像中取回的大天使聖物！請立即交回南側「大天使使者」完成副本結算。"});Xe({id:"wing_gen1_starter",name:"一代・奇蹟之翼",category:"wings",slot:"wings",tier:2,wingGen:1,baseDef:18,wingDmgPct:16,wingAbsorbPct:14,req:{level:1},buyPrice:35e3,maxDurability:120,color:"#38bdf8",accentColor:"#e0f2fe",iconType:"wings",description:"一代光羽之翼：增傷 +16%、吸收傷害 +14%，裝備即可飛入「天空之城」，亦可投入合成爐升級二代翅膀。"});const $g=[{id:"wing_gen1_satan",name:"一代・惡魔之翼",gen:1,classId:"dk",def:24,dmgPct:18,absorbPct:16,reqLevel:1,color:"#dc2626",accent:"#fca5a5",price:65e3},{id:"wing_gen1_heaven",name:"一代・天使之翼",gen:1,classId:"dw",def:22,dmgPct:18,absorbPct:16,reqLevel:1,color:"#38bdf8",accent:"#e0f2fe",price:65e3},{id:"wing_gen1_elf",name:"一代・精靈之翼",gen:1,classId:"fe",def:22,dmgPct:18,absorbPct:16,reqLevel:1,color:"#10b981",accent:"#a7f3d0",price:65e3},{id:"wing_gen1_darkness",name:"一代・暗黑魔翼",gen:1,classId:"mg",def:24,dmgPct:19,absorbPct:16,reqLevel:1,color:"#9333ea",accent:"#e9d5ff",price:65e3},{id:"wing_gen1_lord",name:"一代・王者披風",gen:1,classId:"dl",def:24,dmgPct:19,absorbPct:16,reqLevel:1,color:"#d97706",accent:"#fef08a",price:65e3},{id:"wing_gen2_dragon",name:"二代・飛龍之翼",gen:2,classId:"dk",def:52,dmgPct:32,absorbPct:28,reqLevel:80,color:"#ea580c",accent:"#fde047",price:22e4},{id:"wing_gen2_soul",name:"二代・魔魂之翼",gen:2,classId:"dw",def:48,dmgPct:32,absorbPct:28,reqLevel:80,color:"#2563eb",accent:"#7dd3fc",price:22e4},{id:"wing_gen2_spirit",name:"二代・聖靈之翼",gen:2,classId:"fe",def:48,dmgPct:32,absorbPct:28,reqLevel:80,color:"#059669",accent:"#fef08a",price:22e4},{id:"wing_gen2_darkness",name:"二代・暗黑之翼",gen:2,classId:"mg",def:52,dmgPct:33,absorbPct:28,reqLevel:80,color:"#7e22ce",accent:"#f0abfc",price:22e4},{id:"wing_gen2_lord",name:"二代・聖導披風",gen:2,classId:"dl",def:52,dmgPct:33,absorbPct:28,reqLevel:80,color:"#b45309",accent:"#fef08a",price:22e4},{id:"wing_gen3_storm",name:"三代・暴風之翼",gen:3,classId:"dk",def:92,dmgPct:48,absorbPct:42,reqLevel:150,color:"#f59e0b",accent:"#ffffff",price:68e4},{id:"wing_gen3_space",name:"三代・時空之翼",gen:3,classId:"dw",def:88,dmgPct:48,absorbPct:42,reqLevel:150,color:"#06b6d4",accent:"#e0f2fe",price:68e4},{id:"wing_gen3_illusion",name:"三代・幻影之翼",gen:3,classId:"fe",def:88,dmgPct:48,absorbPct:42,reqLevel:150,color:"#ec4899",accent:"#fef08a",price:68e4},{id:"wing_gen3_ruin",name:"三代・破滅之翼",gen:3,classId:"mg",def:92,dmgPct:50,absorbPct:42,reqLevel:150,color:"#a855f7",accent:"#fde047",price:68e4},{id:"wing_gen3_emperor",name:"三代・帝王披風",gen:3,classId:"dl",def:92,dmgPct:50,absorbPct:42,reqLevel:150,color:"#eab308",accent:"#ffffff",price:68e4}];for(const i of $g){const e=i.gen===1?3:i.gen===2?5:7;Xe({id:i.id,name:i.name,category:"wings",slot:"wings",tier:e,wingGen:i.gen,classes:[i.classId],baseDef:i.def,wingDmgPct:i.dmgPct,wingAbsorbPct:i.absorbPct,req:{level:i.reqLevel,classes:[i.classId]},buyPrice:i.price,maxDurability:140+i.gen*40,color:i.color,accentColor:i.accent,iconType:"wings",description:`${i.gen}代職業專屬神翼：增傷 +${i.dmgPct}%、傷害吸收 +${i.absorbPct}%，穿戴即解鎖「天空之城」與飛行姿態！`})}Xe({id:"wing_gen2_hero",name:"二代・飛龍神翼",category:"wings",slot:"wings",tier:5,wingGen:2,baseDef:48,wingDmgPct:32,wingAbsorbPct:28,req:{level:80},buyPrice:22e4,maxDurability:180,color:"#f59e0b",accentColor:"#fef08a",iconType:"wings",description:"二代進階神翼：增傷 +32%、吸收傷害 +28%，飛行解鎖天空之城。"});Xe({id:"pet_angel",name:"守護天使",category:"pet",slot:"pet",tier:3,petKind:"angel",petMode:"follow",petAbsorbPct:20,req:{level:1},buyPrice:6e4,maxDurability:255,color:"#fde047",accentColor:"#ffffff",iconType:"pet_angel",description:"隨侍身側的神聖守護天使：吸收 20% 傷害，不扣耐久、永不消失。"});Xe({id:"pet_imp",name:"小惡魔",category:"pet",slot:"pet",tier:3,petKind:"imp",petMode:"follow",petDmgPct:30,req:{level:1},buyPrice:6e4,maxDurability:255,color:"#ef4444",accentColor:"#fb923c",iconType:"pet_imp",description:"狂暴的火焰小惡魔夥伴：傷害 +30%，不扣耐久、永不消失。"});Xe({id:"pet_uniria",name:"彩雲獸",category:"pet",slot:"pet",tier:4,petKind:"uniria",petMode:"mount",petMoveSpeedBonus:55,req:{level:1},buyPrice:9e4,maxDurability:255,color:"#e0f2fe",accentColor:"#38bdf8",iconType:"pet_uniria",description:"踏雲疾馳的獨角聖獸坐騎：移動速度大幅提升 (+55)，不扣耐久、永不消失，亦可合成恐龍獸。"});Xe({id:"pet_dinorant",name:"恐龍獸",category:"pet",slot:"pet",tier:5,petKind:"dinorant",petMode:"mount",petDmgPct:15,petAbsorbPct:10,petMoveSpeedBonus:65,petCanFlyIcarus:!0,req:{level:1},buyPrice:18e4,maxDurability:255,color:"#10b981",accentColor:"#fde047",iconType:"pet_dinorant",description:"飛龍座騎恐龍獸：傷害 +15%、吸收 10% 傷害、移動 +65，且可直接飛往「天空之城」，不扣耐久、永不消失。"});Xe({id:"pet_fenrir",name:"炎狼獸",category:"pet",slot:"pet",tier:7,petKind:"fenrir",petMode:"mount",petDmgPct:20,petAbsorbPct:10,petMoveSpeedBonus:105,req:{level:1},buyPrice:45e4,maxDurability:255,color:"#dc2626",accentColor:"#facc15",iconType:"pet_fenrir",description:"奇蹟大陸最快王者坐騎「炎狼獸」：極速奔馳 (+105)、傷害 +20%、吸收 10%，不扣耐久、永不消失。"});Xe({id:"pet_angel_preview",name:"守護天使",category:"pet",slot:"pet",tier:3,petKind:"angel",petMode:"follow",petAbsorbPct:20,req:{level:1},buyPrice:6e4,maxDurability:255,color:"#fde047",accentColor:"#ffffff",iconType:"pet_angel",description:"隨侍身側的神聖守護天使：吸收 20% 傷害，不扣耐久、永不消失。"});const Vg=[{id:"book_twisting_slash",name:"迴旋斬技能之石",skillId:"twisting_slash",classes:["dk","mg"],reqLevel:1,tier:1,color:"#f97316",desc:"點擊學習「迴旋斬」：高速旋風烈焰斬擊周圍所有敵人。"},{id:"book_swell_life",name:"生命之光技能之石",skillId:"swell_life",classes:["dk"],reqLevel:1,tier:1,color:"#ef4444",desc:"點擊學習「生命之光」：戰吼大幅提升最大生命值。"},{id:"book_death_stab",name:"襲風刺技能之石",skillId:"death_stab",classes:["dk"],reqLevel:15,tier:2,color:"#dc2626",desc:"點擊學習「襲風刺」：風暴穿刺造成爆發單體與近身傷害。"},{id:"book_rageful_blow",name:"雷霆裂閃技能之石",skillId:"rageful_blow",classes:["dk"],reqLevel:60,tier:4,color:"#f59e0b",desc:"點擊學習「雷霆裂閃」：躍擊大地引發金色雷霆大範圍衝擊波。"},{id:"book_knight_combo",name:"騎士連擊秘典",skillId:"knight_combo",classes:["dk"],reqLevel:150,tier:6,color:"#fde047",desc:"二轉騎士奧義書：學習「騎士連擊」，施放三段毀滅聖光爆裂！"},{id:"book_evil_spirits",name:"黑龍波魔法書",skillId:"evil_spirits",classes:["dw","mg"],reqLevel:1,tier:1,color:"#818cf8",desc:"點擊學習「黑龍波」：召喚暗黑魔龍大範圍橫掃全場。"},{id:"book_soul_barrier",name:"守護之魂魔法書",skillId:"soul_barrier",classes:["dw"],reqLevel:1,tier:1,color:"#38bdf8",desc:"點擊學習「守護之魂」：張開奧術護盾大幅吸收傷害。"},{id:"book_ice_storm",name:"冰風暴魔法書",skillId:"ice_storm",classes:["dw"],reqLevel:18,tier:2,color:"#0ea5e9",desc:"點擊學習「冰風暴」：降下漫天寒冰風暴重創範圍魔物。"},{id:"book_hellfire",name:"地獄火魔法書",skillId:"hellfire",classes:["dw"],reqLevel:35,tier:3,color:"#f97316",desc:"點擊學習「地獄火」：引爆周身煉獄火海焚盡魔物。"},{id:"book_nova_blast",name:"星辰一怒魔法書",skillId:"nova_blast",classes:["dw"],reqLevel:150,tier:6,color:"#60a5fa",desc:"二轉魔導師終極秘典：學習「星辰一怒」，釋放超新星大範圍轟炸！"},{id:"book_elf_atk_buff",name:"攻擊之光魔法書",skillId:"elf_atk_buff",classes:["fe"],reqLevel:1,tier:1,color:"#facc15",desc:"點擊學習「攻擊之光」：精靈祝福大幅強化攻擊力。"},{id:"book_elf_def_buff",name:"防禦之光魔法書",skillId:"elf_def_buff",classes:["fe"],reqLevel:8,tier:1,color:"#38bdf8",desc:"點擊學習「防禦之光」：精靈聖光強化護甲防禦。"},{id:"book_penetration",name:"穿透箭技能之石",skillId:"penetration",classes:["fe"],reqLevel:20,tier:2,color:"#34d399",desc:"點擊學習「穿透箭」：強力貫穿星辰神箭重創直線目標。"},{id:"book_ice_arrow",name:"冰封箭技能之石",skillId:"ice_arrow",classes:["fe"],reqLevel:80,tier:5,color:"#22d3ee",desc:"點擊學習「冰封箭」：射出極寒冰晶箭炸裂大範圍寒霜傷害！"},{id:"book_flame_strike",name:"天雷閃魔法書",skillId:"flame_strike",classes:["mg"],reqLevel:25,tier:3,color:"#a855f7",desc:"點擊學習「天雷閃」：魔武雷火斬擊造成巨額能量傷害。"},{id:"book_gigantic_storm",name:"閃電轟頂魔法書",skillId:"gigantic_storm",classes:["mg"],reqLevel:120,tier:6,color:"#e879f9",desc:"點擊學習「閃電轟頂」：召喚紫金雷暴覆蓋全場敵軍！"},{id:"book_dl_crit_cmd",name:"致命聖印卷軸",skillId:"dl_crit_cmd",classes:["dl"],reqLevel:1,tier:1,color:"#fbbf24",desc:"點擊學習「致命聖印」：聖導指揮技，大幅強化暴擊與爆發傷害。"},{id:"book_earthshake",name:"聖極衝擊卷軸",skillId:"earthshake",classes:["dl"],reqLevel:18,tier:2,color:"#eab308",desc:"點擊學習「聖極衝擊」：戰意震地釋放大範圍神聖衝擊波。"},{id:"book_fire_scream",name:"火舞旋風卷軸",skillId:"fire_scream",classes:["dl"],reqLevel:90,tier:5,color:"#f97316",desc:"點擊學習「火舞旋風」：召喚烈焰龍捲橫掃大片敵軍！"}];for(const i of Vg)Xe({id:i.id,name:i.name,category:"skillbook",tier:i.tier,classes:i.classes,teachesSkillId:i.skillId,req:{level:i.reqLevel,classes:i.classes},buyPrice:4e3+i.tier*6500,maxDurability:1,color:i.color,accentColor:"#ffffff",iconType:"skillbook",description:`${i.desc}（需求：Lv.${i.reqLevel}，背包點擊即可學習）`});const vc=It;function Oe(i){const e=It[i];if(!e)throw new Error(`Unknown item template: ${i}`);return e}function Xg(i){return Object.values(It).filter(e=>e.category==="skillbook"&&e.classes?.includes(i))}function Yg(i){const e=[It.pot_hp_small,It.pot_hp_large,It.pot_mp_small,It.pot_mp_large,It.jewel_bless,It.jewel_soul,It.jewel_life,It.jewel_chaos,It.jewel_creation,It.mat_loch_feather,It.shd_round,It.acc_neck_lightning,It.acc_ring_ice],t=Object.values(It).filter(n=>n.classes?.includes(i)&&(n.category==="weapon"||n.category==="armor")&&!n.isChaosWeapon&&n.tier<=3);return[...e,...t]}function Kg(i){const e=i<15?1:i<35?2:i<65?3:i<105?4:i<165?5:i<245?6:8,t=Math.max(1,e-2);return Object.values(It).filter(n=>(n.category==="weapon"||n.category==="armor"||n.category==="accessory")&&!n.isChaosWeapon&&n.tier>=t&&n.tier<=e)}let _c=1;function Zg(){return _c+=1,`it_${Date.now().toString(36)}_${_c.toString(36)}`}function Na(i){const e=Oe(i);return e.category==="weapon"||e.slot==="necklace"?"weapon":e.category==="armor"||e.slot==="ring1"||e.slot==="ring2"?"armor":null}function Xd(i,e,t=Math.random){const n=i==="weapon"?[...Fg]:[...Bg];let s=e;if(s===void 0){const a=t();a<.62?s=1:a<.9?s=2:s=3}s=Math.max(1,Math.min(3,s));for(let a=n.length-1;a>0;a--){const r=Math.floor(t()*(a+1)),o=n[a];n[a]=n[r],n[r]=o}return n.slice(0,s)}function Fe(i,e={}){const t=Oe(i);return{uid:Zg(),templateId:i,quantity:e.quantity??1,enhanceLevel:e.enhanceLevel??0,optionLevel:e.optionLevel??0,hasLuck:e.hasLuck??!1,hasSkill:e.hasSkill??!1,excellentAffixes:e.excellentAffixes??[],durability:t.maxDurability,maxDurability:t.maxDurability}}function jg(i){const e=Oe(i.templateId);return e.category==="box"?{color:"#facc15",strength:2.6}:e.category==="quest"?{color:"#f59e0b",strength:2.4}:e.category==="material"?{color:"#38bdf8",strength:2.2}:e.category==="skillbook"?{color:"#06b6d4",strength:2}:e.category==="ticket"?{color:"#c084fc",strength:1.9}:e.category==="jewel"?{color:"#e879f9",strength:2}:i.excellentAffixes.length>0?{color:"#22c55e",strength:2.2}:i.enhanceLevel>=3||i.hasLuck?{color:"#38bdf8",strength:1.3}:e.category==="weapon"||e.category==="armor"||e.category==="accessory"?{color:"#94a3b8",strength:.7}:{color:"#ef4444",strength:0}}function Jg(i,e,t,n=Math.random){const s=[],a=i.zenMin+Math.floor(n()*(i.zenMax-i.zenMin+1)),r=Math.max(1,Math.round(a*(1+t)));if(s.push({zen:r,beamColor:"#facc15",beamStrength:0,label:`${r.toLocaleString()} Zen`}),(i.isGolden||i.isWorldBoss)&&i.kundunBoxTier){const c=`box_kundun_${i.kundunBoxTier}`,f=Fe(c),g=Oe(c);if(s.push({item:f,beamColor:"#facc15",beamStrength:2.6,label:`🎁 ${g.name}`}),i.isWorldBoss){const m=i.kundunBoxTier>=5?"mat_condor_feather":i.kundunBoxTier>=4?"mat_loch_feather":"jewel_creation",v=Fe(m),_=Oe(m);s.push({item:v,beamColor:"#f59e0b",beamStrength:2.5,label:`👑 ${_.name}`})}}if(!i.isObjective&&n()<(i.isBoss?.35:.08)){const c=i.level>=220?5:i.level>=140?4:i.level>=75?3:i.level>=35?2:1,f=n()<.5,g=f?c===1?"ticket_blood_castle":`ticket_bc_${c}`:c===1?"ticket_devil_square":`ticket_ds_${c}`,m=Fe(g),v=Oe(g);s.push({item:m,beamColor:f?"#f43f5e":"#c084fc",beamStrength:1.9,label:`🎫 ${v.name}`})}const o=gt[e.classId],l=(e.classChange.questStage==="job2_active"||e.level>=150&&e.jobTier===0&&o.hasSecondJob)&&e.classChange.tokenCount<3,h=(e.classChange.questStage==="job3_active"||e.level>=400&&e.jobTier<2)&&e.classChange.tokenCount<5;if(l&&i.level>=25&&n()<(i.isBoss?.9:.4)){const c=Fe("token_job2");s.push({item:c,beamColor:"#f59e0b",beamStrength:2.2,label:"帝王之書殘頁"})}else if(h&&i.level>=80&&n()<(i.isBoss?.9:.35)){const c=Fe("token_job3");s.push({item:c,beamColor:"#a855f7",beamStrength:2.4,label:"天魔神魂結晶"})}if(i.level>=100&&n()<(i.isBoss?.45:.06)){const c=Fe("mat_condor_feather");s.push({item:c,beamColor:"#f59e0b",beamStrength:2.3,label:"神鷹之羽"})}else if(i.level>=50&&n()<(i.isBoss?.45:.08)){const c=Fe("mat_loch_feather");s.push({item:c,beamColor:"#38bdf8",beamStrength:2.2,label:"洛克之羽"})}const p=i.isBoss?.55:.14;if(n()<p){const c=Xg(e.classId).filter(f=>f.req.level<=Math.max(25,i.level+25));if(c.length>0){const f=c.filter(_=>_.teachesSkillId&&!e.learnedSkills.includes(_.teachesSkillId)),g=f.length>0?f:c,m=g[Math.floor(n()*g.length)],v=Fe(m.id);s.push({item:v,beamColor:"#06b6d4",beamStrength:2,label:`📖 ${m.name}`})}}if(n()<.22){const c=n()<.62,f=i.level>=35,g=c?f?"pot_hp_large":"pot_hp_small":f?"pot_mp_large":"pot_mp_small",m=Fe(g,{quantity:1+Math.floor(n()*2)}),v=Oe(g);s.push({item:m,beamColor:v.color,beamStrength:0,label:v.name})}const u=i.isBoss?.55:.09;if(n()<u){const c=n(),f=c<.36?"jewel_bless":c<.64?"jewel_soul":c<.82?"jewel_life":c<.95?"jewel_chaos":"jewel_creation",g=Fe(f),m=Oe(f);s.push({item:g,beamColor:"#e879f9",beamStrength:2.1,label:m.name})}const d=i.isBoss?.95:.26;if(n()<d){const c=Kg(i.level);if(c.length>0){const f=c.filter(B=>!B.classes||B.classes.includes(e.classId)),g=f.length>0&&n()<.68?f:c,m=g[Math.floor(n()*g.length)],v=Na(m.id),_=i.isBoss?.68:.28,x=v!==null&&n()<_,y=x&&v?Xd(v,void 0,n):[],M=n()<(x?.48:.3),E=!!m.weaponSkillId&&n()<(x?.72:.5),b=n(),S=b<.15?8:b<.4?4:0,k=n(),L=k<.08?3:k<.22?2:k<.42?1:0,P=Fe(m.id,{enhanceLevel:L,optionLevel:S,hasLuck:M,hasSkill:E,excellentAffixes:y}),R=jg(P),N=y.length>0?"卓越 ":"",I=L>0?` +${L}`:"";s.push({item:P,beamColor:R.color,beamStrength:R.strength,label:`${N}${m.name}${I}`})}}return s}function $a(i){return Math.max(1,Math.min(3,i))*24}function yt(i,e){const t=Oe(e.templateId);if(t.category==="jewel"||t.category==="potion"||t.category==="quest"||t.category==="material"||t.category==="skillbook"||t.category==="ticket"||t.category==="box"){const a=i.inventory.find(r=>r.templateId===e.templateId);if(a)return a.quantity+=e.quantity,!0}const s=$a(i.storagePagesUnlocked);return i.inventory.length>=s?!1:(i.inventory.push(e),!0)}function Qg(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967295)}function Zi(i,e,t,n,s,a){const r=Qg(i),o=[];let l=0;for(;o.length<n&&l<n*12;){l++;const h=110+r()*(e-220),p=110+r()*(t-220);let u=!1;for(const c of a){const f=h-c.x,g=p-c.y;if(f*f+g*g<c.r*c.r){u=!0;break}}if(u)continue;for(const c of o){const f=h-c.x,g=p-c.y;if(f*f+g*g<9025){u=!0;break}}if(u)continue;const d=s[Math.floor(r()*s.length)];o.push({x:Math.round(h),y:Math.round(p),radius:d==="house"?38:d==="pillar"||d==="statue"?24:20+Math.round(r()*10),kind:d,scale:.85+r()*.45,variant:Math.floor(r()*4)})}return o}const xc=[{id:"lor_spider",name:"城南幼蛛點",x:1120,y:1220,radius:190,monsterIds:["spider","budge_dragon"],count:8},{id:"lor_dragon",name:"東郊幼龍林",x:1620,y:980,radius:210,monsterIds:["budge_dragon","bull_fighter"],count:9},{id:"lor_bull",name:"西荒蠻牛營",x:560,y:1180,radius:210,monsterIds:["bull_fighter"],count:8},{id:"lor_skel",name:"北門骷髏墓地",x:1100,y:420,radius:220,monsterIds:["skeleton_warrior","bull_fighter"],count:9}],yc=[{id:"dev_yeti",name:"冰原雪人點",x:1580,y:1140,radius:220,monsterIds:["snow_yeti"],count:9},{id:"dev_elite",name:"雪人王巢穴",x:640,y:560,radius:220,monsterIds:["snow_yeti","elite_yeti"],count:9},{id:"dev_queen",name:"冰后王座",x:1680,y:460,radius:210,monsterIds:["elite_yeti","ice_queen"],count:6,isBossSpot:!0}],bc=[{id:"dun_f1",name:"一層・毒牛迴廊",x:660,y:1260,radius:210,monsterIds:["poison_bull"],count:9},{id:"dun_f2",name:"二層・骷髏祭壇",x:1480,y:1020,radius:220,monsterIds:["poison_bull","dark_skeleton"],count:10},{id:"dun_f3",name:"三層・戈登深淵",x:1560,y:440,radius:220,monsterIds:["dark_skeleton","gorgon"],count:6,isBossSpot:!0}],Mc=[{id:"atl_baha",name:"珊瑚礁・巴哈姆特",x:1240,y:1260,radius:220,monsterIds:["bahamut"],count:9},{id:"atl_valk",name:"深海神殿・小銀弓",x:1680,y:920,radius:230,monsterIds:["bahamut","silver_valkyrie"],count:10},{id:"atl_hydra",name:"海魔希特拉海溝",x:680,y:560,radius:230,monsterIds:["silver_valkyrie","sea_hydra"],count:7,isBossSpot:!0},{id:"atl_nine",name:"九頭蛇王座",x:1580,y:400,radius:230,monsterIds:["sea_hydra","nine_head_hydra"],count:5,isBossSpot:!0}],Sc=[{id:"lt_low",name:"高塔下層・死騎走廊",x:1240,y:1240,radius:220,monsterIds:["death_knight"],count:9},{id:"lt_mid",name:"高塔中層・死靈大廳",x:660,y:740,radius:230,monsterIds:["death_knight","cursed_wizard"],count:10},{id:"lt_top",name:"七層・巴洛克殿堂",x:1620,y:440,radius:230,monsterIds:["cursed_wizard","balrog"],count:6,isBossSpot:!0}],wc=[{id:"ica_blue",name:"雲端藍龍群島",x:1260,y:1200,radius:230,monsterIds:["drakan"],count:9},{id:"ica_red",name:"烈焰雲海・赤炎飛龍",x:660,y:660,radius:230,monsterIds:["drakan","red_drakan"],count:9},{id:"ica_phoenix",name:"天魔菲尼斯聖域",x:1620,y:440,radius:240,monsterIds:["red_drakan","phoenix_of_darkness"],count:6,isBossSpot:!0}],cn={lorencia:{id:"lorencia",name:"勇者大陸",subtitle:"Lorencia · 奇蹟起點 (Lv.1+)",biome:"grass_fortress",width:2200,height:1700,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:980,spawnY:920,safeZone:{x:980,y:920,radius:230},portals:[{id:"p_lor_devias",x:180,y:340,radius:46,targetMap:"devias",targetX:460,targetY:1320,label:"冰風谷 (Lv.15)"},{id:"p_lor_dungeon",x:1100,y:140,radius:46,targetMap:"dungeon",targetX:340,targetY:1380,label:"地下城 (Lv.20)"},{id:"p_lor_atlans",x:2020,y:1380,radius:46,targetMap:"atlans",targetX:420,targetY:1340,label:"亞特蘭蒂斯 (Lv.60)"}],npcs:[{id:"npc_hans",name:"鐵匠漢斯",title:"裝備修理 / 商店",role:"blacksmith",x:890,y:860,color:"#f97316"},{id:"npc_liam",name:"酒館利亞",title:"藥水 / 寶石商",role:"shop",x:1070,y:865,color:"#38bdf8"},{id:"npc_goblin",name:"瑪雅哥布林",title:"瑪雅合成爐 (翅膀/寵物/+15)",role:"chaos_goblin",x:980,y:805,color:"#facc15"}],spots:xc,obstacles:Zi(101,2200,1700,54,["tree","rock","pillar","house"],[{x:980,y:920,r:280},{x:180,y:340,r:120},{x:1100,y:140,r:120},{x:2020,y:1380,r:120},...xc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#2d4727",groundAlt:"#243a20",groundAccent:"#3d5e34",pathColor:"#6d5d4b",fogColor:"rgba(18, 32, 22, 0.22)",ambientTint:"rgba(255, 220, 150, 0.04)"}},devias:{id:"devias",name:"冰風谷",subtitle:"Devias · 轉職聖殿 (Lv.15+)",biome:"snow_village",width:2200,height:1700,walkReqLevel:15,warpReqLevel:15,warpCost:2e3,spawnX:520,spawnY:1240,safeZone:{x:520,y:1240,radius:240},portals:[{id:"p_dev_lor",x:220,y:1460,radius:46,targetMap:"lorencia",targetX:260,targetY:420,label:"返回勇者大陸"},{id:"p_dev_lt",x:2020,y:240,radius:46,targetMap:"losttower",targetX:420,targetY:1360,label:"失落之塔 (Lv.80)"}],npcs:[{id:"npc_sebina",name:"祭司賽維娜",title:"二轉 / 三轉轉職",role:"priestess",x:520,y:1130,color:"#a855f7"},{id:"npc_dev_shop",name:"冰原商人",title:"補給 / 修理",role:"shop",x:645,y:1205,color:"#38bdf8"}],spots:yc,obstacles:Zi(202,2200,1700,56,["pine","rock","crystal","house"],[{x:520,y:1240,r:280},{x:220,y:1460,r:120},{x:2020,y:240,r:120},...yc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#9ec5d8",groundAlt:"#82b0c9",groundAccent:"#d6edf8",pathColor:"#667f92",fogColor:"rgba(186, 230, 253, 0.16)",ambientTint:"rgba(56, 189, 248, 0.08)"}},dungeon:{id:"dungeon",name:"地下城",subtitle:"Dungeon · 三層古墓 (Lv.20+)",biome:"dungeon_crypt",width:2200,height:1700,walkReqLevel:20,warpReqLevel:20,warpCost:3500,spawnX:380,spawnY:1340,safeZone:{x:380,y:1340,radius:190},portals:[{id:"p_dun_lor",x:220,y:1500,radius:46,targetMap:"lorencia",targetX:1100,targetY:260,label:"返回勇者大陸"}],npcs:[{id:"npc_dun_shop",name:"地城行商",title:"補給 / 修理",role:"shop",x:420,y:1270,color:"#f59e0b"}],spots:bc,obstacles:Zi(303,2200,1700,58,["pillar","brazier","rock","statue"],[{x:380,y:1340,r:240},{x:220,y:1500,r:120},...bc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#26232d",groundAlt:"#1c1923",groundAccent:"#393245",pathColor:"#4a3d52",fogColor:"rgba(15, 10, 22, 0.34)",ambientTint:"rgba(168, 85, 247, 0.06)"}},atlans:{id:"atlans",name:"亞特蘭蒂斯",subtitle:"Atlans · 深海遺跡 (Lv.60走 / Lv.70傳)",biome:"atlans_sea",width:2200,height:1700,walkReqLevel:60,warpReqLevel:70,warpCost:12e3,spawnX:460,spawnY:1300,safeZone:{x:460,y:1300,radius:220},portals:[{id:"p_atl_lor",x:220,y:1480,radius:46,targetMap:"lorencia",targetX:1900,targetY:1350,label:"返回勇者大陸"},{id:"p_atl_lt",x:2020,y:260,radius:46,targetMap:"losttower",targetX:460,targetY:1340,label:"失落之塔 (Lv.80)"}],npcs:[{id:"npc_atl_shop",name:"海神祭司",title:"深海補給 / 修理",role:"shop",x:520,y:1220,color:"#22d3ee"}],spots:Mc,obstacles:Zi(404,2200,1700,64,["coral","crystal","pillar","rock"],[{x:460,y:1300,r:260},{x:220,y:1480,r:120},{x:2020,y:260,r:120},...Mc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#0a3347",groundAlt:"#072738",groundAccent:"#135570",pathColor:"#1a6882",fogColor:"rgba(6, 52, 76, 0.28)",ambientTint:"rgba(34, 211, 238, 0.14)"}},losttower:{id:"losttower",name:"失落之塔",subtitle:"Lost Tower · 七層魔塔 (Lv.80+)",biome:"lost_tower",width:2200,height:1700,walkReqLevel:80,warpReqLevel:80,warpCost:22e3,spawnX:460,spawnY:1340,safeZone:{x:460,y:1340,radius:210},portals:[{id:"p_lt_dev",x:220,y:1480,radius:46,targetMap:"devias",targetX:1900,targetY:320,label:"返回冰風谷"},{id:"p_lt_ica",x:2e3,y:220,radius:46,targetMap:"icarus",targetX:440,targetY:1320,label:"天空之城 (需翅膀)"}],npcs:[{id:"npc_lt_shop",name:"守塔法師",title:"高塔補給 / 修理",role:"shop",x:520,y:1265,color:"#f43f5e"}],spots:Sc,obstacles:Zi(505,2200,1700,58,["pillar","brazier","statue","crystal"],[{x:460,y:1340,r:250},{x:220,y:1480,r:120},{x:2e3,y:220,r:120},...Sc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#1d1c29",groundAlt:"#14131d",groundAccent:"#302b42",pathColor:"#45344f",fogColor:"rgba(18, 12, 28, 0.34)",ambientTint:"rgba(239, 68, 68, 0.08)"}},icarus:{id:"icarus",name:"天空之城",subtitle:"Icarus · 雲海聖域 (需裝備翅膀)",biome:"icarus_sky",width:2200,height:1700,walkReqLevel:120,warpReqLevel:120,warpCost:45e3,requiresWings:!0,spawnX:460,spawnY:1320,safeZone:{x:460,y:1320,radius:220},portals:[{id:"p_ica_lt",x:220,y:1480,radius:46,targetMap:"losttower",targetX:1880,targetY:320,label:"返回失落之塔"}],npcs:[{id:"npc_ica_shop",name:"雲端翼使",title:"聖域補給 / 修理",role:"shop",x:525,y:1245,color:"#fde047"}],spots:wc,obstacles:Zi(606,2200,1700,50,["crystal","pillar","statue"],[{x:460,y:1320,r:260},{x:220,y:1480,r:120},...wc.map(i=>({x:i.x,y:i.y,r:i.radius*.72}))]),palette:{groundBase:"#1e3a5f",groundAlt:"#152a47",groundAccent:"#38bdf8",pathColor:"#60a5fa",fogColor:"rgba(56, 189, 248, 0.16)",ambientTint:"rgba(250, 204, 21, 0.09)"}},blood_castle:{id:"blood_castle",name:"血色城堡",subtitle:"Blood Castle · 破城門 → 清怪 → 碎雕像 → 交大天使武器",biome:"blood_castle",width:1200,height:1800,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:600,spawnY:1470,safeZone:{x:600,y:1570,radius:135},portals:[],npcs:[{id:"npc_archangel",name:"大天使使者",title:"交付大天使武器 / 血色城堡守護者",role:"archangel",x:600,y:1555,color:"#fef08a"}],spots:[],obstacles:[{x:430,y:1380,radius:22,kind:"brazier",scale:1.05,variant:0},{x:770,y:1380,radius:22,kind:"brazier",scale:1.05,variant:1},{x:430,y:1200,radius:22,kind:"pillar",scale:1.15,variant:2},{x:770,y:1200,radius:22,kind:"pillar",scale:1.15,variant:3},{x:430,y:1020,radius:24,kind:"brazier",scale:1.2,variant:0},{x:770,y:1020,radius:24,kind:"brazier",scale:1.2,variant:1},{x:420,y:840,radius:24,kind:"pillar",scale:1.2,variant:0},{x:780,y:840,radius:24,kind:"pillar",scale:1.2,variant:1},{x:420,y:640,radius:24,kind:"brazier",scale:1.15,variant:2},{x:780,y:640,radius:24,kind:"brazier",scale:1.15,variant:3},{x:440,y:420,radius:24,kind:"pillar",scale:1.25,variant:1},{x:760,y:420,radius:24,kind:"pillar",scale:1.25,variant:2}],palette:{groundBase:"#2a1216",groundAlt:"#1b0b0e",groundAccent:"#7f1d1d",pathColor:"#4a252a",fogColor:"rgba(55, 10, 18, 0.35)",ambientTint:"rgba(244, 63, 94, 0.14)"}},devil_square:{id:"devil_square",name:"惡魔廣場",subtitle:"Devil Square · 限時多波次激戰與積分排名",biome:"devil_square",width:1400,height:1400,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:700,spawnY:820,safeZone:{x:0,y:0,radius:0},portals:[],npcs:[],spots:[],obstacles:Array.from({length:8},(i,e)=>{const t=e/8*Math.PI*2+Math.PI/8;return{x:Math.round(700+Math.cos(t)*445),y:Math.round(700+Math.sin(t)*445),radius:26,kind:e%2===0?"brazier":"statue",scale:1.25,variant:e%4}}),palette:{groundBase:"#1d1024",groundAlt:"#120918",groundAccent:"#581c87",pathColor:"#3b1745",fogColor:"rgba(30, 8, 42, 0.36)",ambientTint:"rgba(168, 85, 247, 0.14)"}},chaos_castle:{id:"chaos_castle",name:"混沌城堡",subtitle:"Chaos Castle · 空中高台多方混戰與地板崩落縮圈（本機模擬）",biome:"chaos_castle",width:1400,height:1400,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:700,spawnY:840,safeZone:{x:0,y:0,radius:0},portals:[],npcs:[],spots:[],obstacles:[],palette:{groundBase:"#27171c",groundAlt:"#140a0e",groundAccent:"#991b1b",pathColor:"#4b232a",fogColor:"rgba(42, 8, 16, 0.42)",ambientTint:"rgba(249, 115, 22, 0.16)"}},illusion_temple:{id:"illusion_temple",name:"幻影寺院",subtitle:"Illusion Temple · 3v3 雙陣營本機模擬奪旗運送聖物",biome:"illusion_temple",width:1600,height:1100,walkReqLevel:1,warpReqLevel:1,warpCost:0,spawnX:320,spawnY:550,safeZone:{x:0,y:0,radius:0},portals:[],npcs:[],spots:[],obstacles:[{x:560,y:310,radius:24,kind:"pillar",scale:1.2,variant:0},{x:560,y:790,radius:24,kind:"pillar",scale:1.2,variant:1},{x:1040,y:310,radius:24,kind:"pillar",scale:1.2,variant:2},{x:1040,y:790,radius:24,kind:"pillar",scale:1.2,variant:3},{x:800,y:240,radius:22,kind:"crystal",scale:1.15,variant:0},{x:800,y:860,radius:22,kind:"crystal",scale:1.15,variant:1}],palette:{groundBase:"#112238",groundAlt:"#091424",groundAccent:"#1d4ed8",pathColor:"#1e3a5f",fogColor:"rgba(12, 24, 52, 0.34)",ambientTint:"rgba(56, 189, 248, 0.16)"}}},ev=["lorencia","devias","dungeon","atlans","losttower","icarus"];function Ec(i){return cn[i]}function tv(i,e){const t=[],n=e.req;return n.classes&&!n.classes.includes(i.classId)&&t.push("職業不符"),i.level<n.level&&t.push(`等級需 ${n.level}`),n.str&&i.stats.str<n.str&&t.push(`力量需 ${n.str}`),n.agi&&i.stats.agi<n.agi&&t.push(`敏捷需 ${n.agi}`),n.ene&&i.stats.ene<n.ene&&t.push(`智力需 ${n.ene}`),n.cmd&&i.stats.cmd<n.cmd&&t.push(`統率需 ${n.cmd}`),{met:t.length===0,missing:t}}function wa(i,e){const t=[];return e.classes.includes(i.classId)||t.push("非本職業技能"),i.level<e.reqLevel&&t.push(`等級需 ${e.reqLevel}`),e.reqStr&&i.stats.str<e.reqStr&&t.push(`力量需 ${e.reqStr}`),e.reqAgi&&i.stats.agi<e.reqAgi&&t.push(`敏捷需 ${e.reqAgi}`),e.reqEne&&i.stats.ene<e.reqEne&&t.push(`智力需 ${e.reqEne}`),e.reqCmd&&i.stats.cmd<e.reqCmd&&t.push(`統率需 ${e.reqCmd}`),{met:t.length===0,missing:t}}function Tc(i,e){let t=0;for(let n=1;n<=i;n++)n<=9?t+=e?3:2:t+=e?4+(n-9)*2:3+(n-9);return t}function Yd(i){const e=Oe(i.templateId),t=i.excellentAffixes.length>0?1.15:1,n=Tc(i.enhanceLevel,!0),s=Tc(i.enhanceLevel,!1),a=e.baseAtkMin?Math.round(e.baseAtkMin*t)+n+i.optionLevel:0,r=e.baseAtkMax?Math.round(e.baseAtkMax*t)+n+i.optionLevel:0,o=e.baseMagicPct?Math.round(e.baseMagicPct*t)+i.enhanceLevel*4+i.optionLevel:0,l=e.baseDef?Math.round(e.baseDef*t)+s+Math.round(i.optionLevel*.75):0;return{atkMin:a,atkMax:r,magicPct:o,defense:l}}function nv(i){const e=i.equipment.mainHand;return!e||!e.hasSkill?null:Oe(e.templateId).weaponSkillId??null}function Kd(i){return!!i.equipment.wings}function Zd(i){const e=i.equipment.pet;return e?Oe(e.templateId):null}function el(i){return Kd(i)?!0:!!Zd(i)?.petCanFlyIcarus}function Co(i,e=[]){const t=gt[i.classId],{str:n,agi:s,vit:a,ene:r,cmd:o}=i.stats,l=i.level;let h=0,p=0,u=0,d=0,c=0,f=0,g=20;switch(i.classId){case"dk":h=Math.floor(n/5.5),p=Math.floor(n/3.8),u=Math.floor(r/9),d=Math.floor(r/6),c=Math.floor(s/3),f=Math.floor(s/3),g+=Math.floor(s/14);break;case"dw":h=Math.floor(n/8),p=Math.floor(n/5.5),u=Math.floor(r/4.8),d=Math.floor(r/3.2),c=Math.floor(s/4),f=Math.floor(s/3),g+=Math.floor(s/16);break;case"fe":h=Math.floor(s/5.2+n/12),p=Math.floor(s/3.6+n/8),u=Math.floor(r/6),d=Math.floor(r/4),c=Math.floor(s/4.2),f=Math.floor(s/2.5),g+=Math.floor(s/12);break;case"mg":h=Math.floor(n/5.2+r/11),p=Math.floor(n/3.6+r/7.5),u=Math.floor(r/5),d=Math.floor(r/3.4),c=Math.floor(s/3.5),f=Math.floor(s/3),g+=Math.floor(s/13);break;case"dl":h=Math.floor(n/5.6+r/12+o/14),p=Math.floor(n/3.9+r/8+o/10),u=Math.floor(r/6+o/10),d=Math.floor(r/4+o/7),c=Math.floor(s/3.8),f=Math.floor(s/3),g+=Math.floor(s/14);break}let m=Math.round(t.baseHp+(l-1)*t.hpPerLevel+a*t.hpPerVit),v=Math.round(t.baseMp+(l-1)*t.mpPerLevel+r*t.mpPerEne);i.jobTier>=1&&(m=Math.round(m*1.12),h=Math.round(h*1.08),p=Math.round(p*1.08),u=Math.round(u*1.08),d=Math.round(d*1.08)),i.jobTier>=2&&(m=Math.round(m*1.18),h=Math.round(h*1.14),p=Math.round(p*1.14),u=Math.round(u*1.14),d=Math.round(d*1.14));let _=.05+(i.classId==="dl"?Math.min(.15,o*5e-4):0),x=.02,y=0,M=0,E=0,b=0,S=0,k=0,L=0,P=0,R=0,N=0,I=0,B=0,G=0,F=0,j=0,$=0;const Y={},ee=Object.keys(i.equipment);for(const ne of ee){const me=i.equipment[ne];if(!me)continue;const ve=Oe(me.templateId),oe=Yd(me);h+=oe.atkMin,p+=oe.atkMax,$+=oe.magicPct,c+=oe.defense,ve.baseSpeed&&(g+=Math.floor(ve.baseSpeed*.4)),me.hasLuck&&(_+=.05),ve.wingDmgPct&&(I+=(ve.wingDmgPct+me.enhanceLevel*2)/100),ve.wingAbsorbPct&&(B+=(ve.wingAbsorbPct+me.enhanceLevel*1.5)/100),ve.petDmgPct&&(G+=ve.petDmgPct/100),ve.petAbsorbPct&&(F+=ve.petAbsorbPct/100),ve.petMoveSpeedBonus&&(j+=ve.petMoveSpeedBonus),ve.setId&&ve.setName&&(Y[ve.setId]||(Y[ve.setId]={name:ve.setName,count:0}),Y[ve.setId].count+=1);for(const Be of me.excellentAffixes)switch(Be){case"exc_rate_10":x+=.1;break;case"atk_lvl_20":M+=Math.floor(l/20);break;case"atk_pct_2":y+=.02;break;case"atk_spd_7":g+=7;break;case"kill_hp":P+=1/8;break;case"kill_mp":R+=1/8;break;case"hp_pct_4":E+=.04;break;case"mp_pct_4":b+=.04;break;case"dmg_dec_4":S+=.04;break;case"reflect_5":k+=.05;break;case"def_rate_10":L+=.1;break;case"zen_40":N+=.4;break}}const Me=[];for(const ne of Object.values(Y))ne.count>=2&&(c+=14,Me.push(`${ne.name} (2件): 防禦 +14`)),ne.count>=4&&(y+=.08,E+=.08,Me.push(`${ne.name} (4件): 攻擊 +8%, 生命 +8%`)),ne.count>=5&&(x+=.06,S+=.06,Me.push(`${ne.name} (5件): 卓越一擊 +6%, 減傷 +6%`));if(i.masterBranches){const ne=i.masterBranches;ne.defense>0&&(c=Math.round(c*(1+ne.defense*.04)),E+=ne.defense*.03),ne.skill>0&&(_+=ne.skill*.02,x+=ne.skill*.015),ne.attack>0&&(y+=ne.attack*.04)}u=Math.round((u*(1+$/100)+M)*(1+y)),d=Math.round((d*(1+$/100)+M)*(1+y)),h=Math.round((h+M)*(1+y)),p=Math.round((p+M)*(1+y));for(const ne of e)if(!(ne.remaining<=0))switch(ne.type){case"atk":h+=Math.round(ne.value),p+=Math.round(ne.value*1.2),u+=Math.round(ne.value),d+=Math.round(ne.value*1.2);break;case"def":c+=Math.round(ne.value);break;case"life":E+=ne.value;break;case"barrier":S+=ne.value;break;case"crit":_+=ne.value,p+=Math.round(ne.value*180);break}m=Math.max(50,Math.round(m*(1+E))),v=Math.max(20,Math.round(v*(1+b))),f=Math.round(f*(1+L));const Ie=Math.min(2.6,Math.max(.85,.85+g*.015)),K=165+(Kd(i)?34:0)+j+Math.min(30,s*.08);return{maxHp:m,maxMp:v,physAtkMin:Math.max(4,h),physAtkMax:Math.max(8,p),magicAtkMin:Math.max(4,u),magicAtkMax:Math.max(8,d),defense:Math.max(2,c),defenseRate:Math.max(5,f),attackSpeed:Ie,moveSpeed:K,critRate:Math.min(.75,_),excRate:Math.min(.75,x),damageReduction:Math.min(.75,S+B*.65+F),damageReflect:Math.min(.5,k),hpOnKillRatio:Math.min(.5,P),mpOnKillRatio:Math.min(.5,R),zenBonusRatio:N,wingDmgBonus:I,wingDmgAbsorb:B,petDmgBonus:G,petDmgAbsorb:F,petMoveSpeedBonus:j,canFlyIcarus:el(i),setBonusDesc:Me}}const iv="mu_miracle_save_v1",sv=1,av=3e3;function Ac(i="dk",e){const t=gt[i],n=cn.lorencia,s=Fe(t.starterWeaponId,{enhanceLevel:3,optionLevel:4,hasLuck:!0,hasSkill:!0,excellentAffixes:["exc_rate_10"]}),a=Fe(`${t.starterSetId}_armor`,{enhanceLevel:3,optionLevel:4,hasLuck:!0,excellentAffixes:["hp_pct_4"]}),r=Fe(`${t.starterSetId}_helm`,{enhanceLevel:3}),o=Fe(`${t.starterSetId}_pants`,{enhanceLevel:2}),l=Fe(`${t.starterSetId}_boots`,{enhanceLevel:2}),h=Fe(`${t.starterSetId}_gloves`,{enhanceLevel:2}),p=Fe("wing_gen1_starter",{enhanceLevel:5,hasLuck:!0}),u={name:e?.trim()||`${t.names[0]}勇者`,classId:i,jobTier:0,level:1,masterLevel:0,masterPoints:0,exp:0,zen:18e3,stats:{...t.baseStats},freeStatPoints:10,hp:t.baseHp,mp:t.baseMp,mapId:"lorencia",x:n.spawnX+120,y:n.spawnY+180,equipment:{mainHand:s,helm:r,armor:a,pants:o,gloves:h,boots:l,wings:p},inventory:[Fe("pot_hp_small",{quantity:35}),Fe("pot_mp_small",{quantity:35}),Fe("jewel_bless",{quantity:8}),Fe("jewel_soul",{quantity:5}),Fe("jewel_life",{quantity:3}),Fe("jewel_chaos",{quantity:3}),Fe("jewel_creation",{quantity:1}),Fe(t.starterSkillBookId,{quantity:1}),Fe("ticket_blood_castle",{quantity:1}),Fe("ticket_devil_square",{quantity:1}),Fe("shd_round",{enhanceLevel:0,hasLuck:!0})],storagePagesUnlocked:1,learnedSkills:[...t.starterLearnedSkills],skillBar:[...t.starterLearnedSkills].slice(0,5),classChange:{questStage:"none",tokenCount:0,requiredTokens:0},masterBranches:{defense:0,skill:0,attack:0},autoSettings:{autoHunt:!1,autoPotion:!0,hpThreshold:.65,mpThreshold:.35,autoLoot:!0,autoBuff:!0},killsTotal:0,playTimeSeconds:0},d=Co(u);return u.hp=d.maxHp,u.mp=d.maxMp,u}function Bs(i){return i==="blood_castle"||i==="devil_square"||i==="chaos_castle"||i==="illusion_temple"}function jd(){return{aiPartyMembers:[],guild:null,guildContribution:0,chaosCastleWins:0,illusionTempleWins:0,illusionTempleGoalsTotal:0,pkSim:{pkScore:0,simDuelCount:0,washKillsProgress:0},chatLog:[]}}function rv(i,e=Date.now(),t,n){const s=Array.from(new Set([...i.equipment.pet?[i.equipment.pet.templateId]:[],...i.inventory.filter(o=>o.templateId.startsWith("pet_")).map(o=>o.templateId)])),a=Bs(i.mapId)?{...i,mapId:"lorencia",x:cn.lorencia.spawnX,y:cn.lorencia.spawnY}:i,r=n??jd();return{version:sv,savedAt:e,player:a,extensions:{phase2:{chaosMachineUnlocked:!0,learnedSkillBooks:[...i.learnedSkills??[]],ownedPets:s,wingCraftHistory:0},phase3:t??{dailyQuestProgress:{},bloodCastleTierCleared:0,devilSquareBestScore:0},phase4:{...r,guildName:r.guild?.name??r.guildName,guildContribution:r.guild?.contribution??r.guildContribution??0}}}}function ov(i){return JSON.stringify(i)}function lv(i){if(!i)return null;try{const e=JSON.parse(i);if(!e||typeof e!="object"||typeof e.version!="number"||!e.player)return null;const t=e.player;return!t.classId||!gt[t.classId]?null:((!t.mapId||!cn[t.mapId]||Bs(t.mapId))&&(t.mapId="lorencia",t.x=cn.lorencia.spawnX,t.y=cn.lorencia.spawnY),(typeof t.level!="number"||t.level<1)&&(t.level=1),t.level>400&&(t.level=400),(!t.stats||typeof t.stats.str!="number")&&(t.stats={...gt[t.classId].baseStats}),Array.isArray(t.inventory)||(t.inventory=[]),(!t.equipment||typeof t.equipment!="object")&&(t.equipment={}),(!Array.isArray(t.learnedSkills)||t.learnedSkills.length===0)&&(t.learnedSkills=[...gt[t.classId].starterLearnedSkills]),(!Array.isArray(t.skillBar)||t.skillBar.length===0)&&(t.skillBar=[...t.learnedSkills].slice(0,5)),t.masterBranches||(t.masterBranches={defense:0,skill:0,attack:0}),t.autoSettings||(t.autoSettings={autoHunt:!1,autoPotion:!0,hpThreshold:.65,mpThreshold:.35,autoLoot:!0,autoBuff:!0}),t.classChange||(t.classChange={questStage:"none",tokenCount:0,requiredTokens:0}),typeof t.storagePagesUnlocked!="number"&&(t.storagePagesUnlocked=1),{version:e.version,savedAt:typeof e.savedAt=="number"?e.savedAt:Date.now(),player:t,extensions:e.extensions??{}})}catch{return null}}class cv{dirty=!1;lastSavedAt;writeCount=0;storage;key;throttleMs;phase3Provider;phase4Provider;constructor(e,t=iv,n=av){this.storage=e,this.key=t,this.throttleMs=n,this.lastSavedAt=-n}setPhase3Provider(e){this.phase3Provider=e}setPhase4Provider(e){this.phase4Provider=e}markDirty(){this.dirty=!0}isDirty(){return this.dirty}getWriteCount(){return this.writeCount}tick(e,t=Date.now()){return!this.dirty||t-this.lastSavedAt<this.throttleMs?!1:this.flushNow(e,t)}flushNow(e,t=Date.now()){try{const n=rv(e,t,this.phase3Provider?.(),this.phase4Provider?.());return this.storage.setItem(this.key,ov(n)),this.dirty=!1,this.lastSavedAt=t,this.writeCount+=1,!0}catch{return!1}}load(){try{return lv(this.storage.getItem(this.key))}catch{return null}}clear(){try{this.storage.removeItem(this.key),this.dirty=!1}catch{}}}const dv=1600,hv=1100,yn={x:250,y:550},_i={x:1350,y:550},zn={x:800,y:550},Cc=88,Rc=58,uv=3;function fv(i,e,t,n,s){const a=Math.min(5,Math.max(1,Math.ceil(i.level/60))),r=Math.max(260,Math.round(e*.95+i.level*12)),o=Math.max(20,Math.round(16+i.level*2.5)),l=[{id:"blue_player",name:i.name,team:"blue",classId:i.classId,signatureSkillId:"twisting_slash",isPlayerControlled:!0,isSimulated:!1,x:320,y:550,spawnX:320,spawnY:550,facing:0,hp:e,maxHp:e,atk:o*1.15,moveSpeed:185,alive:!0,respawnTimer:0,moving:!1,animPhase:0,attackAnim:0,hitFlash:0,skillCd:0,kills:0,captures:0},{id:"blue_ai_1",name:"聖光騎士・艾德里安 [本機模擬]",team:"blue",classId:"dk",signatureSkillId:"twisting_slash",isPlayerControlled:!1,isSimulated:!0,x:360,y:430,spawnX:360,spawnY:430,facing:0,hp:Math.round(r*1.1),maxHp:Math.round(r*1.1),atk:o,moveSpeed:162,alive:!0,respawnTimer:0,moving:!1,animPhase:.8,attackAnim:0,hitFlash:0,skillCd:.6,kills:0,captures:0},{id:"blue_ai_2",name:"聖光智弓・菲奧娜 [本機模擬]",team:"blue",classId:"fe",signatureSkillId:"triple_shot",isPlayerControlled:!1,isSimulated:!0,x:360,y:670,spawnX:360,spawnY:670,facing:0,hp:r,maxHp:r,atk:o,moveSpeed:168,alive:!0,respawnTimer:0,moving:!1,animPhase:1.6,attackAnim:0,hitFlash:0,skillCd:.9,kills:0,captures:0},{id:"red_ai_1",name:"暗影魔劍・莫德雷德 [本機模擬]",team:"red",classId:"mg",signatureSkillId:"power_slash",isPlayerControlled:!1,isSimulated:!0,x:1240,y:550,spawnX:1240,spawnY:550,facing:Math.PI,hp:r,maxHp:r,atk:o*.94,moveSpeed:158,alive:!0,respawnTimer:0,moving:!1,animPhase:.4,attackAnim:0,hitFlash:0,skillCd:.7,kills:0,captures:0},{id:"red_ai_2",name:"暗影法師・維拉 [本機模擬]",team:"red",classId:"dw",signatureSkillId:"evil_spirits",isPlayerControlled:!1,isSimulated:!0,x:1220,y:430,spawnX:1220,spawnY:430,facing:Math.PI,hp:Math.round(r*.9),maxHp:Math.round(r*.9),atk:o*.95,moveSpeed:155,alive:!0,respawnTimer:0,moving:!1,animPhase:1.1,attackAnim:0,hitFlash:0,skillCd:1,kills:0,captures:0},{id:"red_ai_3",name:"暗影聖導・凱撒 [本機模擬]",team:"red",classId:"dl",signatureSkillId:"fire_burst",isPlayerControlled:!1,isSimulated:!0,x:1220,y:670,spawnX:1220,spawnY:670,facing:Math.PI,hp:Math.round(r*.95),maxHp:Math.round(r*.95),atk:o*.92,moveSpeed:156,alive:!0,respawnTimer:0,moving:!1,animPhase:1.9,attackAnim:0,hitFlash:0,skillCd:1.1,kills:0,captures:0}];return{tier:a,timeLimitSec:120,timeRemainingSec:120,elapsedSec:0,targetScore:uv,blueScore:0,redScore:0,relic:{x:zn.x,y:zn.y,status:"pedestal",carrierId:null,carrierTeam:null,respawnTimer:0},fighters:l,returnMapId:Bs(t)?"lorencia":t,returnX:n,returnY:s,settled:!1}}function pv(i,e,t){const n={combatHits:[],matchEnded:!1};if(i.settled)return n;i.elapsedSec+=e,i.timeRemainingSec=Math.max(0,i.timeRemainingSec-e);const s=i.fighters.find(a=>a.id==="blue_player");s&&t&&!t.autoControlPlayer&&(s.x=t.x,s.y=t.y,s.hp=t.hp,s.maxHp=t.maxHp,s.facing=t.facing,s.alive=t.hp>0),i.relic.status==="respawning"&&(i.relic.respawnTimer-=e,i.relic.respawnTimer<=0&&(i.relic.status="pedestal",i.relic.x=zn.x,i.relic.y=zn.y,i.relic.carrierId=null,i.relic.carrierTeam=null));for(const a of i.fighters){if(a.hitFlash>0&&(a.hitFlash=Math.max(0,a.hitFlash-e)),a.attackAnim>0&&(a.attackAnim=Math.max(0,a.attackAnim-e)),a.skillCd>0&&(a.skillCd=Math.max(0,a.skillCd-e)),!a.alive){a.respawnTimer-=e,a.respawnTimer<=0&&(a.alive=!0,a.hp=a.maxHp,a.x=a.spawnX,a.y=a.spawnY);continue}(!a.isPlayerControlled||!!t?.autoControlPlayer)&&mv(i,a,e,n)}if(i.relic.status==="pedestal"||i.relic.status==="dropped")for(const a of i.fighters){if(!a.alive)continue;const r=a.x-i.relic.x,o=a.y-i.relic.y;if(r*r+o*o<=Rc*Rc){i.relic.status="carried",i.relic.carrierId=a.id,i.relic.carrierTeam=a.team,n.pickedUpBy=a;break}}if(i.relic.status==="carried"&&i.relic.carrierId){const a=i.fighters.find(r=>r.id===i.relic.carrierId);if(!a||!a.alive)i.relic.status="dropped",i.relic.carrierId=null,i.relic.carrierTeam=null,n.droppedAt={x:i.relic.x,y:i.relic.y};else{i.relic.x=a.x,i.relic.y=a.y;const r=a.team==="blue"?yn:_i,o=a.x-r.x,l=a.y-r.y;o*o+l*l<=Cc*Cc&&(a.team==="blue"?i.blueScore+=1:i.redScore+=1,a.captures+=1,n.scoredTeam=a.team,n.scoredBy=a,i.relic.status="respawning",i.relic.carrierId=null,i.relic.carrierTeam=null,i.relic.x=zn.x,i.relic.y=zn.y,i.relic.respawnTimer=2)}}return(i.blueScore>=i.targetScore||i.redScore>=i.targetScore||i.timeRemainingSec<=0)&&(n.matchEnded=!0),n}function mv(i,e,t,n){const s=i.relic.status==="carried"&&i.relic.carrierId===e.id,a=e.team==="blue"?yn:_i;let r=null,o=1/0,l=null;for(const m of i.fighters){if(!m.alive||m.team===e.team)continue;const v=Math.hypot(m.x-e.x,m.y-e.y);v<o&&(o=v,r=m),i.relic.status==="carried"&&i.relic.carrierId===m.id&&(l=m)}const h=e.classId==="fe"||e.classId==="dw"?195:88,p=l&&Math.hypot(l.x-e.x,l.y-e.y)<320?l:r;let u=zn.x,d=zn.y;if(s)u=a.x,d=a.y;else if(i.relic.status==="pedestal"||i.relic.status==="dropped")u=i.relic.x,d=i.relic.y;else if(i.relic.status==="carried"&&i.relic.carrierTeam===e.team){const m=i.fighters.find(v=>v.id===i.relic.carrierId);m&&(u=m.x+(e.team==="blue"?55:-55),d=m.y+(e.id.endsWith("1")?-48:48))}else l&&(u=l.x,d=l.y);if(p&&(!s||Math.hypot(p.x-e.x,p.y-e.y)<=h)&&Math.hypot(p.x-e.x,p.y-e.y)<=h&&e.skillCd<=0){e.skillCd=1.15,e.attackAnim=.28,e.facing=Math.atan2(p.y-e.y,p.x-e.x);const v=Math.max(8,Math.round(e.atk*(.9+e.animPhase%.3)));p.hp=Math.max(0,p.hp-v),p.hitFlash=.16;const _=p.hp<=0;_&&(p.alive=!1,p.respawnTimer=4,e.kills+=1,i.relic.status==="carried"&&i.relic.carrierId===p.id&&(i.relic.status="dropped",i.relic.carrierId=null,i.relic.carrierTeam=null,i.relic.x=p.x,i.relic.y=p.y,n.droppedAt={x:p.x,y:p.y})),n.combatHits.push({attacker:e,victim:p,damage:v,killed:_})}const c=u-e.x,f=d-e.y,g=Math.hypot(c,f);if(g>14){const m=e.moveSpeed*(s?.86:1);e.x=Math.max(90,Math.min(dv-90,e.x+c/g*m*t)),e.y=Math.max(90,Math.min(hv-90,e.y+f/g*m*t)),e.facing=Math.atan2(f,c),e.moving=!0,e.animPhase+=t*9.5}else e.moving=!1,e.animPhase+=t*2.4}function gv(i,e,t,n="blue_player"){const s=i.fighters.find(o=>o.id===e&&o.alive);if(!s)return{hit:!1,killed:!1,droppedRelic:!1};if(s.hp=Math.max(0,s.hp-Math.max(1,Math.round(t))),s.hitFlash=.16,s.hp>0)return{hit:!0,killed:!1,droppedRelic:!1};s.alive=!1,s.respawnTimer=4;const a=i.fighters.find(o=>o.id===n);a&&(a.kills+=1);let r=!1;return i.relic.status==="carried"&&i.relic.carrierId===s.id&&(i.relic.status="dropped",i.relic.carrierId=null,i.relic.carrierTeam=null,i.relic.x=s.x,i.relic.y=s.y,r=!0),{hit:!0,killed:!0,droppedRelic:r}}function vv(i,e,t){if(i.settled&&i.result)return i.result;i.settled=!0;const n=i.blueScore>=i.redScore&&i.blueScore>0,s=i.blueScore===i.redScore,a=1+(i.tier-1)*.85,r=Math.round((n?7600:s?4600:3e3)*a+i.blueScore*1100),o=Math.round((n?25e3:s?15e3:1e4)*a+i.blueScore*2500),l=Pi(e,r);e.zen+=o;const h=[],p=n?2+i.tier:1;if(yt(e,Fe("jewel_soul",{quantity:p})),h.push(`靈魂寶石 ×${p}`),yt(e,Fe("jewel_life",{quantity:n?2:1})),h.push(`生命寶石 ×${n?2:1}`),n){const c=`box_kundun_${i.tier}`;yt(e,Fe(c,{quantity:1})),h.push(`🎁 昆頓寶盒 +${i.tier} ×1`),t.illusionTempleWins=(t.illusionTempleWins??0)+1}t.illusionTempleGoalsTotal=(t.illusionTempleGoalsTotal??0)+i.blueScore;const u=i.fighters.find(c=>c.id==="blue_player"),d={kind:"illusion_temple",tier:i.tier,victory:n,title:n?`🏆 幻影寺院 3v3 勝利！（聖光藍方 ${i.blueScore} : ${i.redScore} 暗影紅方）`:s?`⚖️ 幻影寺院 3v3 平手（${i.blueScore} : ${i.redScore}）`:`🏛️ 幻影寺院 3v3 結算（藍方 ${i.blueScore} : ${i.redScore} 紅方）`,subtitle:"3v3 本機模擬奪旗運送聖物對戰結束（獨立於混沌城堡之雙陣營活動）",expGained:r,zenGained:o,levelsGained:l.levelsGained,itemsGranted:h,elapsedSec:Math.round(i.elapsedSec),arenaStats:[{label:"藍方（友方 3 人）得分",value:`${i.blueScore} 分`},{label:"紅方（敵方 3 AI）得分",value:`${i.redScore} 分`},{label:"個人達陣 / 擊倒",value:`${u?.captures??0} 次運送 · ${u?.kills??0} 擊倒`},{label:"活動模式",value:"3v3 本機模擬奪旗運送聖物"}]};return i.result=d,d}const Ro=[{score:-2,label:"聖光英雄（深藍名）",shortTag:"英雄",nameColor:"#38bdf8",badgeColor:"#0284c7",ruleDesc:"討伐多名模擬紅名惡魔後的最高榮譽，名字閃耀純淨聖光藍。",guardBehavior:"城鎮衛兵致敬保護，交易免手續費展示。"},{score:-1,label:"正義守護（淺藍名）",shortTag:"義士",nameColor:"#7dd3fc",badgeColor:"#0369a1",ruleDesc:"協助維持大陸秩序的正義勇者狀態。",guardBehavior:"城鎮衛兵友善對待。"},{score:0,label:"良民（白名）",shortTag:"良民",nameColor:"#f8fafc",badgeColor:"#475569",ruleDesc:"奇蹟大陸標準中立狀態，無紅名懲罰。",guardBehavior:"正常自由進出所有安全區與商店。"},{score:1,label:"警戒（橘名）",shortTag:"警戒",nameColor:"#fb923c",badgeColor:"#c2410c",ruleDesc:"模擬切磋擊倒 1 名目標後的初階警戒狀態（每擊殺 5 隻魔物自動洗白 1 階）。",guardBehavior:"衛兵發出黃燈警告提示（本機模擬展示，不封鎖功能）。"},{score:2,label:"紅名魔頭（赤紅名）",shortTag:"紅名",nameColor:"#f87171",badgeColor:"#dc2626",ruleDesc:"經典 MU 紅名狀態！展示原版紅名懲罰規則：原版將被城鎮衛兵追擊且死亡掉落風險提升（單人模擬版零掉裝）。",guardBehavior:"衛兵警戒通緝展示（本機展示，不造成真掉裝懲罰）。"},{score:3,label:"深紅惡魔（血紅名）",shortTag:"惡魔",nameColor:"#ef4444",badgeColor:"#991b1b",ruleDesc:"最高階紅名展示！原版無法使用商店與傳送，需大量打怪洗紅或等待冷卻（本機模擬版可隨時一鍵洗白）。",guardBehavior:"全城通緝示範狀態（本機模擬展示，非真人 PK）。"}];function ti(i){const e=Math.max(-2,Math.min(3,Math.round(i)));return Ro.find(t=>t.score===e)??Ro[2]}function _v(i){i.pkSim.pkScore=Math.min(3,(i.pkSim.pkScore??0)+1),i.pkSim.simDuelCount=(i.pkSim.simDuelCount??0)+1,i.pkSim.washKillsProgress=0;const e=ti(i.pkSim.pkScore);return{stage:e,message:`【本機模擬 PK 展示】惡名值 +1 → 目前狀態：${e.label}（非真人連線，零掉裝）`}}function xv(i){i.pkSim.pkScore=Math.max(-2,(i.pkSim.pkScore??0)-1),i.pkSim.washKillsProgress=0;const e=ti(i.pkSim.pkScore);return{stage:e,message:`【本機模擬 PK 展示】正義值提升 → 目前狀態：${e.label}`}}function yv(i){return i.pkSim.pkScore=0,i.pkSim.washKillsProgress=0,{stage:ti(0),message:"【本機模擬 PK 展示】已完成洗紅，恢復「良民（白名）」狀態！"}}function bv(i){return(i.pkSim.pkScore??0)<=0?{washed:!1,stage:ti(i.pkSim.pkScore??0)}:(i.pkSim.washKillsProgress=(i.pkSim.washKillsProgress??0)+1,i.pkSim.washKillsProgress>=5?(i.pkSim.washKillsProgress=0,i.pkSim.pkScore=Math.max(0,i.pkSim.pkScore-1),{washed:!0,stage:ti(i.pkSim.pkScore)}):{washed:!1,stage:ti(i.pkSim.pkScore)})}const Mv=[{channel:"world",sender:"聖騎亞瑟",text:"勇者大陸五職滿編小隊經驗 +64%！歡迎點「👥社交」招募 AI 隊友一起刷怪！"},{channel:"event",sender:"系統活動公告",text:"混沌城堡空中高台多方混戰開放！小心外圈地板發光崩落縮圈，活到最後贏大獎！"},{channel:"event",sender:"系統活動公告",text:"幻影寺院 3v3 奪旗運送聖物熱戰中！搶奪中央聖物護送回藍方祭壇得分（與混沌城堡為不同活動）！"},{channel:"guild",sender:"智弓希爾芙",text:"公會每日與每週任務別忘了領獎，捐獻金幣可一起把公會升級拿經驗與金幣加成！"},{channel:"world",sender:"魔導梅林",text:"黃金怪入侵與世界 BOSS 冰霜巨魔／九頭蛇／魔王昆頓定時降臨，掉落昆頓寶盒！"},{channel:"party",sender:"魔劍凱恩",text:"隊伍裡帶上智弓希爾芙，自動幫全隊放治療之光、攻擊之光與防禦之光超穩！"}];function Sv(i){return`【本機模擬・${{world:"世界",guild:"公會",party:"隊伍",event:"活動"}[i.channel]}】${i.sender}：${i.text}`}function Jd(i,e,t,n,s,a=Date.now()){Array.isArray(i.chatLog)||(i.chatLog=[]);const r={id:`chat_${a}_${Math.random().toString(36).slice(2,6)}`,channel:e,sender:t,text:n,timestamp:a,isSimulated:s};return i.chatLog.push(r),i.chatLog.length>30&&i.chatLog.splice(0,i.chatLog.length-30),r}function wv(i,e,t,n=Date.now()){const s=t.toLowerCase(),a=i.aiPartyMembers[0],r=i.guild?.members.find(h=>h.isSimulated),o=e==="party"&&a?`${a.name} [本機模擬]`:e==="guild"&&r?r.name:"智弓希爾芙 [本機模擬]";let l="收到！我們本機 AI 戰友已就位，隨時跟隨你刷怪衝等！";return s.includes("buff")||s.includes("治療")||s.includes("加血")?l="沒問題！進入戰鬥後我會自動施放治療之光、攻擊之光與防禦之光！":s.includes("混沌")||s.includes("縮圈")?l="混沌城堡外圈地板變紅發光時記得立刻往中心移動，避免墜落深淵喔！":s.includes("幻影")||s.includes("聖物")||s.includes("奪旗")?l="幻影寺院 3v3 記得先搶中央聖物，護送回左側藍色祭壇就能得分！":(s.includes("公會")||s.includes("攻城"))&&(l="本機單人版公會專注公會等級與每日／每週公會任務（羅蘭攻城略過真版）！"),Jd(i,e,o,l,!0,n+1)}const Un=700,Fn=700,gn=[480,380,280,185],Io=[{ringIndex:0,warnAtSec:14,collapseAtSec:20,newSafeRadius:gn[1]},{ringIndex:1,warnAtSec:32,collapseAtSec:38,newSafeRadius:gn[2]},{ringIndex:2,warnAtSec:50,collapseAtSec:56,newSafeRadius:gn[3]}],Ic=[{id:"cc_ai_1",name:"混沌劍士・布萊克 [本機模擬]",classId:"dk",skillId:"twisting_slash"},{id:"cc_ai_2",name:"混沌法師・薩拉斯 [本機模擬]",classId:"dw",skillId:"evil_spirits"},{id:"cc_ai_3",name:"混沌聖弓・希薇亞 [本機模擬]",classId:"fe",skillId:"triple_shot"},{id:"cc_ai_4",name:"混沌魔劍・雷諾 [本機模擬]",classId:"mg",skillId:"power_slash"},{id:"cc_ai_5",name:"混沌聖導・馬庫斯 [本機模擬]",classId:"dl",skillId:"fire_burst"}];function Ev(i,e,t,n,s){const a=Math.min(5,Math.max(1,Math.ceil(i/60))),r=Math.max(240,Math.round(e*.85+i*12)),o=Math.max(18,Math.round(14+i*2.4)),l=Ic.map((h,p)=>{const u=p/Ic.length*Math.PI*2-Math.PI*.4,d=p%2===0?415:295;return{id:h.id,name:h.name,classId:h.classId,signatureSkillId:h.skillId,x:Math.round(Un+Math.cos(u)*d),y:Math.round(Fn+Math.sin(u)*d),facing:u+Math.PI,hp:r,maxHp:r,atk:o,alive:!0,eliminatedByFall:!1,fallDepth:0,moving:!1,animPhase:p*1.2,attackAnim:0,hitFlash:0,skillCd:.7+p*.3,kills:0}});return{tier:a,timeLimitSec:90,timeRemainingSec:90,elapsedSec:0,safeRadius:gn[0],collapseStage:0,ringStates:["intact","intact","intact"],ringFallProgress:[0,0,0],warningRingIndex:null,aiFighters:l,playerKills:0,playerAbyssTickAccum:0,playerEliminated:!1,totalParticipants:1+l.length+6,returnMapId:Bs(t)?"lorencia":t,returnX:n,returnY:s,settled:!1}}function Po(i,e,t){const n=i-Un,s=e-Fn;return n*n+s*s<=t*t}function Tv(i,e,t,n){const s={warningStartedRing:null,collapsedRing:null,fallenAiIds:[],playerOutsideSafeZone:!1,timeExpired:!1};if(i.settled)return s;i.elapsedSec+=e,i.timeRemainingSec=Math.max(0,i.timeRemainingSec-e);for(const a of Io){const r=a.ringIndex;i.ringStates[r]==="intact"&&i.elapsedSec>=a.warnAtSec&&(i.ringStates[r]="warning",i.warningRingIndex=r,s.warningStartedRing=r),i.ringStates[r]==="warning"&&i.elapsedSec>=a.collapseAtSec&&(i.ringStates[r]="collapsed",i.safeRadius=Math.min(i.safeRadius,a.newSafeRadius),i.collapseStage=Math.max(i.collapseStage,r+1),i.warningRingIndex===r&&(i.warningRingIndex=null),s.collapsedRing=r)}for(let a=0;a<3;a++)i.ringStates[a]==="collapsed"&&i.ringFallProgress[a]<1&&(i.ringFallProgress[a]=Math.min(1,i.ringFallProgress[a]+e*.85));for(const a of i.aiFighters){if(!a.alive){a.eliminatedByFall&&a.fallDepth<14&&(a.fallDepth=Math.min(14,a.fallDepth+e*16));continue}Po(a.x,a.y,i.safeRadius+6)||(a.alive=!1,a.hp=0,a.eliminatedByFall=!0,a.fallDepth=.2,s.fallenAiIds.push(a.id))}return s.playerOutsideSafeZone=!Po(t,n,i.safeRadius+8),s.timeExpired=i.timeRemainingSec<=0,s}function Av(i){if(i.warningRingIndex!==null){const t=Io[i.warningRingIndex];return{phase:"warning",secondsLeft:Math.max(0,t.collapseAtSec-i.elapsedSec),ringLabel:`第 ${i.warningRingIndex+1} 圈外緣即將崩塌！`}}const e=Io.find(t=>i.ringStates[t.ringIndex]==="intact");return e?{phase:"countdown",secondsLeft:Math.max(0,e.warnAtSec-i.elapsedSec),ringLabel:`下次縮圈預警（第 ${e.ringIndex+1} 圈）`}:{phase:"final",secondsLeft:i.timeRemainingSec,ringLabel:"最終核心決戰圈（不再縮圈）"}}function Cv(i,e,t,n,s){if(i.settled&&i.result)return i.result;i.settled=!0;const r=i.aiFighters.filter(g=>g.alive).length+n,o=s?1:Math.max(2,r+1),l=1+(i.tier-1)*.85,h=Math.round((s?7200:2400)*l+i.playerKills*650),p=Math.round((s?24e3:8500)*l+i.playerKills*1600),u=Pi(e,h);e.zen+=p;const d=[],c=s?2+i.tier:1;if(yt(e,Fe("jewel_bless",{quantity:c})),d.push(`祝福寶石 ×${c}`),yt(e,Fe("jewel_soul",{quantity:Math.max(1,c-1)})),d.push(`靈魂寶石 ×${Math.max(1,c-1)}`),s){yt(e,Fe("jewel_creation",{quantity:1})),d.push("創造寶石 ×1");const g=`box_kundun_${i.tier}`;yt(e,Fe(g,{quantity:1})),d.push(`🎁 昆頓寶盒 +${i.tier} ×1`),t.chaosCastleWins=(t.chaosCastleWins??0)+1}(!t.chaosCastleBestRank||o<t.chaosCastleBestRank)&&(t.chaosCastleBestRank=o);const f={kind:"chaos_castle",tier:i.tier,victory:s,title:s?"👑 混沌城堡大逃殺制霸！最終生還者！":`💀 混沌城堡結算：第 ${o} 名`,subtitle:s?`成功挺過 ${i.collapseStage} 輪地板崩落縮圈並稱霸全場（本機模擬混戰）`:i.playerEliminated?"在縮圈混戰中遭淘汰或墜落深淵（本機模擬，無掉裝懲罰）":`限時結束，剩餘 ${r} 名對手存活（本機模擬）`,expGained:h,zenGained:p,levelsGained:u.levelsGained,itemsGranted:d,elapsedSec:Math.round(i.elapsedSec),playerRank:o,arenaStats:[{label:"最終名次",value:`第 ${o} 名`},{label:"擊殺數",value:`${i.playerKills} 擊殺`},{label:"地板崩落輪數",value:`${i.collapseStage} / 3 圈`},{label:"對手性質",value:"本機模擬 AI 玩家＋魔物"}]};return i.result=f,f}const Lo=15,Tr=16,ko=4,Qd={1:{targetLevel:1,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:500,requiresGoblinForge:!1,failPenalty:"none"},2:{targetLevel:2,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:1e3,requiresGoblinForge:!1,failPenalty:"none"},3:{targetLevel:3,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:1800,requiresGoblinForge:!1,failPenalty:"none"},4:{targetLevel:4,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:3e3,requiresGoblinForge:!1,failPenalty:"none"},5:{targetLevel:5,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:5e3,requiresGoblinForge:!1,failPenalty:"none"},6:{targetLevel:6,baseSuccessRate:1,luckBonus:0,maxSuccessRate:1,jewelsRequired:{bless:1},zenCost:8e3,requiresGoblinForge:!1,failPenalty:"none"},7:{targetLevel:7,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{soul:1},zenCost:15e3,requiresGoblinForge:!1,failPenalty:"downgrade_1"},8:{targetLevel:8,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{soul:1},zenCost:22e3,requiresGoblinForge:!1,failPenalty:"downgrade_1"},9:{targetLevel:9,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{soul:1},zenCost:32e3,requiresGoblinForge:!1,failPenalty:"downgrade_1"},10:{targetLevel:10,baseSuccessRate:.55,luckBonus:.25,maxSuccessRate:.85,jewelsRequired:{bless:1,soul:1,chaos:1},zenCost:6e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},11:{targetLevel:11,baseSuccessRate:.5,luckBonus:.25,maxSuccessRate:.8,jewelsRequired:{bless:2,soul:2,chaos:1},zenCost:1e5,requiresGoblinForge:!0,failPenalty:"downgrade_1"},12:{targetLevel:12,baseSuccessRate:.45,luckBonus:.25,maxSuccessRate:.75,jewelsRequired:{bless:3,soul:3,chaos:1},zenCost:16e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},13:{targetLevel:13,baseSuccessRate:.4,luckBonus:.25,maxSuccessRate:.7,jewelsRequired:{bless:4,soul:4,chaos:1},zenCost:25e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},14:{targetLevel:14,baseSuccessRate:.35,luckBonus:.25,maxSuccessRate:.65,jewelsRequired:{bless:5,soul:5,chaos:2},zenCost:38e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"},15:{targetLevel:15,baseSuccessRate:.3,luckBonus:.25,maxSuccessRate:.6,jewelsRequired:{bless:6,soul:6,chaos:2},zenCost:55e4,requiresGoblinForge:!0,failPenalty:"downgrade_1"}},Ar=[{tier:0,label:"無光澤",minLevel:0,maxLevel:2,tintColor:"transparent",auraColor:"transparent",intensity:0,particleCount:0,ringCount:0},{tier:1,label:"暗紅光澤",minLevel:3,maxLevel:4,tintColor:"#7f1d1d",auraColor:"#b91c1c",intensity:.28,particleCount:0,ringCount:0},{tier:2,label:"暗藍光澤",minLevel:5,maxLevel:6,tintColor:"#1e3a8a",auraColor:"#2563eb",intensity:.38,particleCount:1,ringCount:0},{tier:3,label:"微光流轉",minLevel:7,maxLevel:8,tintColor:"#ca8a04",auraColor:"#fde047",intensity:.55,particleCount:3,ringCount:1},{tier:4,label:"強光耀世",minLevel:9,maxLevel:9,tintColor:"#f59e0b",auraColor:"#fef08a",intensity:.72,particleCount:5,ringCount:1},{tier:5,label:"烈焰流光",minLevel:10,maxLevel:11,tintColor:"#fb923c",auraColor:"#ffedd5",intensity:.84,particleCount:8,ringCount:2},{tier:6,label:"璀璨星芒",minLevel:12,maxLevel:13,tintColor:"#38bdf8",auraColor:"#e0f2fe",intensity:.93,particleCount:11,ringCount:2},{tier:7,label:"神聖極光",minLevel:14,maxLevel:15,tintColor:"#fcd34d",auraColor:"#ffffff",intensity:1,particleCount:15,ringCount:3}];function ts(i){const e=Math.max(0,Math.min(Lo,Math.floor(i)));for(let t=Ar.length-1;t>=0;t--){const n=Ar[t];if(e>=n.minLevel&&e<=n.maxLevel)return n}return Ar[0]}function Je(i,e,t){let n=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967295}const Pc=new Map;let Cr=null,fa=null,Rr=null,Ir=null,Pr=null,Lr=null,pa=null,ma=null,kr=null,Dr=null;function ii(i,e,t){return i.wrapS=Is,i.wrapT=Is,i.repeat.set(e,t),i.anisotropy=4,i.needsUpdate=!0,i}function Rv(i){const e=Pc.get(i);if(e)return e;const t=512,n=document.createElement("canvas");n.width=t,n.height=t;const s=n.getContext("2d"),a=document.createElement("canvas");a.width=t,a.height=t;const r=a.getContext("2d");r.fillStyle="#808080",r.fillRect(0,0,t,t);const o=i.charCodeAt(0)*131+i.length*17;if(i==="grass_fortress"){s.fillStyle="#24351c",s.fillRect(0,0,t,t);for(let u=0;u<650;u++){const d=Je(u,1,o)*t,c=Je(u,2,o)*t,f=10+Je(u,3,o)*34,g=Je(u,4,o);s.fillStyle=g<.35?"rgba(48, 72, 34, 0.38)":g<.68?"rgba(28, 44, 21, 0.42)":"rgba(68, 56, 38, 0.28)";for(const m of[-t,0,t])for(const v of[-t,0,t])d+m+f<0||d+m-f>t||c+v+f<0||c+v-f>t||(s.beginPath(),s.arc(d+m,c+v,f,0,Math.PI*2),s.fill());r.fillStyle=g>.5?"rgba(175,175,175,0.22)":"rgba(85,85,85,0.22)",r.beginPath(),r.arc(d,c,f*.7,0,Math.PI*2),r.fill()}for(let u=0;u<1600;u++){const d=Je(u,9,o)*t,c=Je(u,10,o)*t,f=4+Je(u,11,o)*7;s.strokeStyle=u%3===0?"rgba(98, 134, 62, 0.5)":"rgba(42, 64, 28, 0.55)",s.lineWidth=1.1,s.beginPath(),s.moveTo(d,c),s.lineTo(d+(Je(u,12,o)-.5)*4,c-f),s.stroke(),r.fillStyle=u%2===0?"rgba(210,210,210,0.35)":"rgba(60,60,60,0.35)",r.fillRect(d,c,2,2)}}else if(i==="atlans_sea"){const u=s.createLinearGradient(0,0,t,t);u.addColorStop(0,"#07273a"),u.addColorStop(.5,"#0b384f"),u.addColorStop(1,"#062233"),s.fillStyle=u,s.fillRect(0,0,t,t);for(let c=0;c<t;c+=2)for(let f=0;f<t;f+=8){const g=Math.sin(f/t*Math.PI*6+Math.sin(c/t*Math.PI*4)*1.4)*.5+.5,m=Math.round(90+g*125);r.fillStyle=`rgb(${m},${m},${m})`,r.fillRect(f,c,8,2),g>.62?(s.fillStyle=`rgba(38, 136, 168, ${(g-.62)*.34})`,s.fillRect(f,c,8,2)):g<.32&&(s.fillStyle=`rgba(3, 18, 30, ${(.32-g)*.44})`,s.fillRect(f,c,8,2))}s.strokeStyle="rgba(72, 186, 214, 0.16)",s.lineWidth=2;const d=128;for(let c=0;c<t;c+=d)for(let f=0;f<t;f+=d)Je(c,f,o)>.45&&(s.strokeRect(c+6,f+6,d-12,d-12),r.strokeStyle="#383838",r.lineWidth=3,r.strokeRect(c+6,f+6,d-12,d-12))}else if(i==="snow_village"){s.fillStyle="#9bbad0",s.fillRect(0,0,t,t);for(let u=0;u<480;u++){const d=Je(u,1,o)*t,c=Je(u,2,o)*t,f=16+Je(u,3,o)*44;s.fillStyle=u%2===0?"rgba(232, 244, 252, 0.36)":"rgba(118, 160, 188, 0.30)",s.beginPath(),s.ellipse(d,c,f,f*.55,.2,0,Math.PI*2),s.fill()}}else if(i==="dungeon_crypt"||i==="lost_tower"){const u=i==="lost_tower";s.fillStyle=u?"#181424":"#1f1c26",s.fillRect(0,0,t,t);const d=64;for(let c=0;c<t;c+=d)for(let f=0;f<t;f+=d){const g=Je(f,c,o),m=u?`rgb(${28+Math.round(g*22)}, ${22+Math.round(g*18)}, ${44+Math.round(g*30)})`:`rgb(${36+Math.round(g*24)}, ${33+Math.round(g*20)}, ${42+Math.round(g*22)})`;s.fillStyle=m,s.fillRect(f+2,c+2,d-4,d-4),s.strokeStyle="#09070d",s.lineWidth=3,s.strokeRect(f+1,c+1,d-2,d-2),r.fillStyle=`rgb(${120+Math.round(g*75)},${120+Math.round(g*75)},${120+Math.round(g*75)})`,r.fillRect(f+3,c+3,d-6,d-6)}}else if(i==="blood_castle"){s.fillStyle="#241015",s.fillRect(0,0,t,t);const u=64;for(let d=0;d<t;d+=u)for(let c=0;c<t;c+=u){const f=Je(c,d,o);s.fillStyle=`rgb(${56+Math.round(f*26)}, ${24+Math.round(f*14)}, ${28+Math.round(f*14)})`,s.fillRect(c+2,d+2,u-4,u-4),s.strokeStyle="#140609",s.lineWidth=3,s.strokeRect(c+1,d+1,u-2,u-2),r.fillStyle=`rgb(${125+Math.round(f*75)},${125+Math.round(f*75)},${125+Math.round(f*75)})`,r.fillRect(c+3,d+3,u-6,u-6)}s.strokeStyle="rgba(225, 29, 72, 0.28)",s.lineWidth=2;for(let d=0;d<24;d++){const c=Je(d,7,o)*t,f=Je(d,8,o)*t;s.beginPath(),s.moveTo(c,f),s.lineTo(c+(Je(d,9,o)-.5)*90,f+(Je(d,10,o)-.5)*90),s.stroke()}}else if(i==="devil_square"){s.fillStyle="#140b1c",s.fillRect(0,0,t,t);const u=64;for(let d=0;d<t;d+=u)for(let c=0;c<t;c+=u){const f=Je(c,d,o);s.fillStyle=`rgb(${30+Math.round(f*22)}, ${16+Math.round(f*12)}, ${42+Math.round(f*26)})`,s.fillRect(c+2,d+2,u-4,u-4),s.strokeStyle="#09040d",s.lineWidth=3,s.strokeRect(c+1,d+1,u-2,u-2),r.fillStyle=`rgb(${115+Math.round(f*80)},${115+Math.round(f*80)},${115+Math.round(f*80)})`,r.fillRect(c+3,d+3,u-6,u-6)}s.strokeStyle="rgba(192, 132, 252, 0.30)",s.lineWidth=2;for(let d=0;d<32;d++){const c=Je(d,3,o)*t,f=Je(d,4,o)*t;s.beginPath(),s.moveTo(c,f),s.lineTo(c+(Je(d,5,o)-.5)*110,f+(Je(d,6,o)-.5)*110),s.stroke()}}else if(i==="chaos_castle"){s.fillStyle="#190c10",s.fillRect(0,0,t,t);const u=64;for(let d=0;d<t;d+=u)for(let c=0;c<t;c+=u){const f=Je(c,d,o);s.fillStyle=`rgb(${44+Math.round(f*26)}, ${22+Math.round(f*14)}, ${26+Math.round(f*14)})`,s.fillRect(c+2,d+2,u-4,u-4),s.strokeStyle="#0d0407",s.lineWidth=3,s.strokeRect(c+1,d+1,u-2,u-2),r.fillStyle=`rgb(${120+Math.round(f*80)},${120+Math.round(f*80)},${120+Math.round(f*80)})`,r.fillRect(c+3,d+3,u-6,u-6)}s.strokeStyle="rgba(249, 115, 22, 0.32)",s.lineWidth=2;for(let d=0;d<28;d++){const c=Je(d,11,o)*t,f=Je(d,12,o)*t;s.beginPath(),s.moveTo(c,f),s.lineTo(c+(Je(d,13,o)-.5)*100,f+(Je(d,14,o)-.5)*100),s.stroke()}}else if(i==="illusion_temple"){s.fillStyle="#0c1b2e",s.fillRect(0,0,t,t);const u=64;for(let d=0;d<t;d+=u)for(let c=0;c<t;c+=u){const f=Je(c,d,o);s.fillStyle=`rgb(${18+Math.round(f*18)}, ${38+Math.round(f*24)}, ${62+Math.round(f*30)})`,s.fillRect(c+2,d+2,u-4,u-4),s.strokeStyle="rgba(56, 189, 248, 0.22)",s.lineWidth=2,s.strokeRect(c+1,d+1,u-2,u-2),r.fillStyle=`rgb(${130+Math.round(f*65)},${130+Math.round(f*65)},${130+Math.round(f*65)})`,r.fillRect(c+3,d+3,u-6,u-6)}}else{s.fillStyle="#132a4f",s.fillRect(0,0,t,t);for(let u=0;u<240;u++){const d=Je(u,1,o)*t,c=Je(u,2,o)*t,f=24+Je(u,3,o)*65,g=s.createRadialGradient(d,c,2,d,c,f);g.addColorStop(0,"rgba(186, 230, 253, 0.25)"),g.addColorStop(1,"rgba(186, 230, 253, 0)"),s.fillStyle=g,s.beginPath(),s.arc(d,c,f,0,Math.PI*2),s.fill()}}const l=ii(new jt(n),14,11);l.colorSpace=Pt;const h=ii(new jt(a),14,11),p={map:l,bumpMap:h};return Pc.set(i,p),p}function eh(){if(pa)return pa;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");t.fillStyle="#d4d4d8",t.fillRect(0,0,i,i),s.fillStyle="#909090",s.fillRect(0,0,i,i);for(let o=0;o<900;o++){const l=Je(o,1,31)*i,h=Je(o,2,31)*i,p=175+Math.round(Je(o,3,31)*70);t.fillStyle=`rgba(${p},${p},${p},0.35)`,t.fillRect(l,h,10,2),s.fillStyle=`rgba(${p},${p},${p},0.45)`,s.fillRect(l,h,8,2)}t.strokeStyle="rgba(40, 40, 50, 0.55)",t.lineWidth=4,t.strokeRect(8,8,i-16,i-16),t.beginPath(),t.moveTo(8,i/2),t.lineTo(i-8,i/2),t.stroke(),s.strokeStyle="#252525",s.lineWidth=5,s.strokeRect(8,8,i-16,i-16),s.beginPath(),s.moveTo(8,i/2),s.lineTo(i-8,i/2),s.stroke();for(let o=24;o<i;o+=48)t.fillStyle="#ffffff",t.beginPath(),t.arc(o,20,4,0,Math.PI*2),t.arc(o,i-20,4,0,Math.PI*2),t.fill(),s.fillStyle="#ffffff",s.beginPath(),s.arc(o,20,4.5,0,Math.PI*2),s.arc(o,i-20,4.5,0,Math.PI*2),s.fill();const a=ii(new jt(e),1,1);a.colorSpace=Pt;const r=ii(new jt(n),1,1);return pa={map:a,bumpMap:r},pa}function Iv(){if(ma)return ma;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");t.fillStyle="#9ea8b0",t.fillRect(0,0,i,i),s.fillStyle="#303030",s.fillRect(0,0,i,i);const a=22,r=28;for(let h=0;h<=i/a+1;h++){const p=h%2*(r*.5);for(let u=-1;u<=i/r+1;u++){const d=u*r+p,c=h*a,f=155+Math.round(Je(u+20,h+20,55)*75),g=t.createRadialGradient(d,c-4,2,d,c,r*.6);g.addColorStop(0,`rgb(${Math.min(255,f+35)}, ${Math.min(255,f+40)}, ${Math.min(255,f+35)})`),g.addColorStop(.75,`rgb(${f}, ${f}, ${f})`),g.addColorStop(1,"#323a42"),t.fillStyle=g,t.beginPath(),t.arc(d,c,r*.54,0,Math.PI*2),t.fill();const m=s.createRadialGradient(d,c-3,2,d,c,r*.54);m.addColorStop(0,"#f5f5f5"),m.addColorStop(.7,"#a8a8a8"),m.addColorStop(1,"#181818"),s.fillStyle=m,s.beginPath(),s.arc(d,c,r*.54,0,Math.PI*2),s.fill()}}const o=ii(new jt(e),2,2);o.colorSpace=Pt;const l=ii(new jt(n),2,2);return ma={map:o,bumpMap:l},ma}function Pv(){if(kr)return kr;const i=128,e=256,t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");n.clearRect(0,0,i,e);const s=n.createLinearGradient(0,e,0,0);s.addColorStop(0,"rgba(13, 108, 102, 0.95)"),s.addColorStop(.55,"rgba(20, 184, 166, 0.88)"),s.addColorStop(1,"rgba(94, 234, 212, 0.55)"),n.fillStyle=s,n.beginPath(),n.moveTo(i*.48,e);for(let r=e;r>=8;r-=12){const o=1-r/e,l=Math.sin(o*Math.PI*3.2)*14,h=(1-o*.8)*28+Math.sin(o*24)*6;n.lineTo(i*.5+l-h,r)}n.lineTo(i*.5,4);for(let r=8;r<=e;r+=12){const o=1-r/e,l=Math.sin(o*Math.PI*3.2)*14,h=(1-o*.8)*28+Math.sin(o*24+1.5)*6;n.lineTo(i*.5+l+h,r)}n.closePath(),n.fill();const a=new jt(t);return a.colorSpace=Pt,kr=a,a}function Lv(){if(Dr)return Dr;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=i*.5,s=i*.5;for(let r=0;r<90;r++){const o=r/90,l=o*Math.PI*1.45,h=l+.08,p=Math.pow(o,1.4)*(1-Math.max(0,(o-.86)/.14));t.strokeStyle=`rgba(255, 255, 255, ${p*.9})`,t.lineWidth=4+o*22,t.beginPath(),t.arc(n,s,92,l,h),t.stroke(),t.strokeStyle=`rgba(255, 255, 255, ${p*.45})`,t.lineWidth=2+o*10,t.beginPath(),t.arc(n,s,74,l,h),t.stroke()}const a=new jt(e);return Dr=a,a}function kv(){if(Cr)return Cr;const i=512,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=i/2;t.clearRect(0,0,i,i);const a=t.createRadialGradient(n,s,20,n,s,i*.48);a.addColorStop(0,"#5a534c"),a.addColorStop(.7,"#3f3a36"),a.addColorStop(.92,"#2a2624"),a.addColorStop(1,"rgba(30,26,24,0)"),t.fillStyle=a,t.beginPath(),t.arc(n,s,i*.48,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(18, 15, 13, 0.65)",t.lineWidth=2.5;for(let o=46;o<i*.46;o+=34){t.beginPath(),t.arc(n,s,o,0,Math.PI*2),t.stroke();const l=Math.max(8,Math.round(o*Math.PI*2/36));for(let h=0;h<l;h++){const p=h/l*Math.PI*2+(o%68===0?.15:0);t.beginPath(),t.moveTo(n+Math.cos(p)*o,s+Math.sin(p)*o),t.lineTo(n+Math.cos(p)*(o+34),s+Math.sin(p)*(o+34)),t.stroke()}}t.strokeStyle="rgba(218, 175, 72, 0.65)",t.lineWidth=3,t.beginPath(),t.arc(n,s,i*.43,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,i*.24,0,Math.PI*2),t.stroke();for(let o=0;o<8;o++){const l=o*Math.PI/4;t.beginPath(),t.moveTo(n+Math.cos(l)*28,s+Math.sin(l)*28),t.lineTo(n+Math.cos(l)*(i*.42),s+Math.sin(l)*(i*.42)),t.stroke()}const r=new jt(e);return r.colorSpace=Pt,Cr=r,r}function Dv(){if(fa)return fa;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");t.fillStyle="#2e2b29",t.fillRect(0,0,i,i),s.fillStyle="#202020",s.fillRect(0,0,i,i);const a=8,r=4,o=i/a,l=i/r;for(let u=0;u<a;u++){const d=u%2*(l*.5);for(let c=-1;c<=r;c++){const f=Je(c+10,u+10,77),g=c*l+d,m=u*o,v=64+Math.round(f*34);t.fillStyle=`rgb(${v+4}, ${v}, ${v-4})`,t.fillRect(g+2,m+2,l-4,o-4);const _=140+Math.round(f*75);s.fillStyle=`rgb(${_},${_},${_})`,s.fillRect(g+2,m+2,l-4,o-4)}}const h=ii(new jt(e),2,2);h.colorSpace=Pt;const p=ii(new jt(n),2,2);return fa={map:h,bumpMap:p},fa}function Nv(){if(Rr)return Rr;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=[];for(let o=0;o<24;o++)n.push({x:Je(o,1,909)*i,y:Je(o,2,909)*i});const s=t.createImageData(i,i),a=s.data;for(let o=0;o<i;o++)for(let l=0;l<i;l++){let h=1e9,p=1e9;for(let f=0;f<n.length;f++){let g=Math.abs(l-n[f].x),m=Math.abs(o-n[f].y);g>i*.5&&(g=i-g),m>i*.5&&(m=i-m);const v=Math.sqrt(g*g+m*m);v<h?(p=h,h=v):v<p&&(p=v)}const u=Math.max(0,1-(p-h)/11),d=Math.pow(u,2.2),c=(o*i+l)*4;a[c]=Math.round(80*d),a[c+1]=Math.round(230*d),a[c+2]=Math.round(255*d),a[c+3]=Math.round(215*d)}t.putImageData(s,0,0);const r=ii(new jt(e),12,9);return Rr=r,r}function mi(){if(Ir)return Ir;const i=128,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,255,255,0.75)"),n.addColorStop(.62,"rgba(255,255,255,0.22)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,i,i);const s=new jt(e);return Ir=s,s}function rn(){if(Pr)return Pr;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=128,s=128;t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=4,t.beginPath(),t.arc(n,s,112,0,Math.PI*2),t.stroke(),t.lineWidth=2,t.beginPath(),t.arc(n,s,92,0,Math.PI*2),t.stroke();for(let r=0;r<24;r++){const o=r/24*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(o)*94,s+Math.sin(o)*94),t.lineTo(n+Math.cos(o)*110,s+Math.sin(o)*110),t.stroke()}t.lineWidth=2.2,t.strokeStyle="rgba(255, 255, 255, 0.55)";for(let r=0;r<2;r++){t.beginPath();for(let o=0;o<=3;o++){const l=o/3*Math.PI*2+r*Math.PI/3,h=n+Math.cos(l)*86,p=s+Math.sin(l)*86;o===0?t.moveTo(h,p):t.lineTo(h,p)}t.stroke()}const a=new jt(e);return Pr=a,a}function Ds(){if(Lr)return Lr;const i=256,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=t.createLinearGradient(0,i*.5,i,i*.2);n.addColorStop(0,"rgba(255,255,255,0.96)"),n.addColorStop(.55,"rgba(220,240,255,0.84)"),n.addColorStop(1,"rgba(255,255,255,0.14)"),t.fillStyle=n;for(let a=0;a<7;a++){const r=i*(.94-a*.08),o=-.35+a*.14;t.save(),t.translate(14,i*.52),t.rotate(o),t.beginPath(),t.moveTo(0,-6),t.quadraticCurveTo(r*.55,-24,r,-2),t.quadraticCurveTo(r*.55,16,0,8),t.closePath(),t.fill(),t.restore()}const s=new jt(e);return Lr=s,s}function Uv(i){switch(i){case"angel":return Fv();case"imp":return Bv();case"uniria":return Ov();case"dinorant":return zv();case"fenrir":return Hv()}}function Fv(){const i=new we,e=new we;i.add(e);const t=new be({color:16710888,emissive:16436245,emissiveIntensity:.45,roughness:.25,metalness:.35}),n=new be({color:16638023,emissive:16096779,emissiveIntensity:1.4,metalness:.9,roughness:.15}),s=new Ue({color:16707722,map:Ds(),transparent:!0,opacity:.9,blending:De,side:lt,depthWrite:!1}),a=new C(new ze(.14,.34,10),t);a.position.y=-.05;const r=new C(new dt(.105,10,10),t);r.position.y=.2;const o=new C(new ln(.11,.018,6,18),n);o.position.y=.35,o.rotation.x=Math.PI*.5,e.add(a,r,o);const l=new we,h=new we;l.position.set(-.06,.08,-.06),h.position.set(.06,.08,-.06);const p=new C(new Ze(.36,.28),s);p.position.set(-.18,.04,0),p.scale.x=-1,l.add(p);const u=new C(new Ze(.36,.28),s);u.position.set(.18,.04,0),h.add(u),e.add(l,h);const d=new Gn(new Rn({map:mi(),color:16638023,transparent:!0,opacity:.72,blending:De,depthWrite:!1}));return d.scale.set(.92,.92,1),e.add(d),{group:i,kind:"angel",mode:"follow",riderHeight:0,animate:(c,f)=>{i.position.set(-.88+Math.cos(c*2.4)*.14,1.98+Math.sin(c*3.8)*.14,-.15+Math.sin(c*2.4)*.14),e.rotation.y=Math.sin(c*1.8)*.35;const g=Math.sin(c*(f?14:9))*.55;l.rotation.y=.35+g,h.rotation.y=-.35-g,o.rotation.z=c*2.2}}}function Bv(){const i=new we,e=new we;i.add(e);const t=new be({color:14427686,emissive:10033947,emissiveIntensity:.75,roughness:.35,metalness:.25}),n=new be({color:1841431,roughness:.4,metalness:.6}),s=new Ue({color:16707722}),a=new be({color:8330525,emissive:15680580,emissiveIntensity:.75,side:lt,roughness:.4}),r=new C(new At(.14,1),t);r.scale.set(1,1.25,.9);const o=new C(new dt(.115,10,10),t);o.position.y=.21,e.add(r,o);for(const g of[-1,1]){const m=new C(new ze(.032,.16,6),n);m.position.set(g*.08,.33,.01),m.rotation.z=-g*.48;const v=new C(new dt(.022,6,6),s);v.position.set(g*.042,.22,.1),e.add(m,v)}const l=new C(new ze(.03,.28,5),t);l.position.set(0,-.14,-.14),l.rotation.x=-.85,e.add(l);const h=new we,p=new we;h.position.set(-.09,.09,-.07),p.position.set(.09,.09,-.07);const u=new Ze(.34,.24),d=new C(u,a);d.position.set(-.17,.03,0),d.rotation.z=.25,h.add(d);const c=new C(u,a);c.position.set(.17,.03,0),c.rotation.z=-.25,p.add(c),e.add(h,p);const f=new Gn(new Rn({map:mi(),color:16347926,transparent:!0,opacity:.78,blending:De,depthWrite:!1}));return f.scale.set(.88,.88,1),e.add(f),{group:i,kind:"imp",mode:"follow",riderHeight:0,animate:(g,m)=>{i.position.set(.88+Math.sin(g*3.1)*.16,1.92+Math.cos(g*4.8)*.14,-.08+Math.cos(g*3.1)*.16),e.rotation.y=Math.cos(g*2.5)*.4;const v=Math.sin(g*(m?18:13))*.62;h.rotation.y=.28+v,p.rotation.y=-.28-v}}}function Ov(){const i=new we,e=new we;i.add(e);const t=new be({color:14742270,emissive:165063,emissiveIntensity:.22,roughness:.32,metalness:.25}),n=new be({color:3718648,emissive:959977,emissiveIntensity:.7,roughness:.35}),s=new be({color:16638023,emissive:16096779,emissiveIntensity:.85,metalness:.88,roughness:.18}),a=new C(new je(.58,.52,1.38),t);a.position.set(0,.86,0),a.castShadow=!0,e.add(a);const r=new C(new je(.62,.1,.55),new be({color:1920728,metalness:.5,roughness:.4}));r.position.set(0,1.13,-.05),e.add(r);const o=new C(new Ee(.16,.22,.65,8),t);o.position.set(0,1.24,.62),o.rotation.x=.42,o.castShadow=!0,e.add(o);const l=new C(new je(.24,.24,.46),t);l.position.set(0,1.5,.86),l.rotation.x=.24,l.castShadow=!0,e.add(l);const h=new C(new ze(.05,.45,7),s);h.position.set(0,1.72,1.02),h.rotation.x=.72,e.add(h);const p=new C(new je(.1,.58,.18),n);p.position.set(0,1.32,.48),p.rotation.x=.42,e.add(p);const u=new C(new ze(.14,.68,7),n);u.position.set(0,.74,-.84),u.rotation.x=-.65,e.add(u);const d=[],c=[[-.22,.5],[.22,.5],[-.22,-.5],[.22,-.5]];for(const[g,m]of c){const v=new we;v.position.set(g,.68,m);const _=new C(new Ee(.085,.065,.68,7),t);_.position.y=-.34,_.castShadow=!0;const x=new C(new Ee(.075,.08,.1,7),s);x.position.y=-.65,v.add(_,x),e.add(v),d.push(v)}const f=new C(new Ze(2.1,2.1),new Ue({map:rn(),color:8246268,transparent:!0,opacity:.48,blending:De,depthWrite:!1}));return f.rotation.x=-Math.PI*.5,f.position.y=.04,i.add(f),{group:i,kind:"uniria",mode:"mount",riderHeight:.82,animate:(g,m,v)=>{if(m){const _=Math.sin(v*1.15);d[0].rotation.x=_*.65,d[1].rotation.x=-_*.65,d[2].rotation.x=-_*.65,d[3].rotation.x=_*.65,e.position.y=Math.abs(Math.cos(v*1.15))*.12,u.rotation.x=-.85+Math.sin(g*10)*.18}else{for(const _ of d)_.rotation.x=0;e.position.y=Math.sin(g*2.8)*.03,u.rotation.x=-.65+Math.sin(g*3.5)*.1}f.rotation.z=g*1.5}}}function zv(){const i=new we,e=new we;i.add(e);const t=new be({color:366185,emissive:417606,emissiveIntensity:.35,roughness:.42,metalness:.45}),n=new be({color:16096779,emissive:11817737,emissiveIntensity:.35,metalness:.78,roughness:.26}),s=new be({color:1096065,emissive:292951,emissiveIntensity:.6,side:lt,transparent:!0,opacity:.9,map:Ds(),alphaTest:.08}),a=new C(new Ht(.46,1),t);a.scale.set(.95,.78,1.55),a.position.set(0,.88,0),a.castShadow=!0,e.add(a);const r=new C(new je(.56,.12,.54),n);r.position.set(0,1.18,-.05),e.add(r);const o=new C(new Ee(.16,.24,.62,7),t);o.position.set(0,1.24,.62),o.rotation.x=.5,e.add(o);const l=new C(new je(.32,.26,.52),t);l.position.set(0,1.48,.92),l.castShadow=!0,e.add(l);for(const m of[-1,1]){const v=new C(new ze(.055,.32,5),n);v.position.set(m*.12,1.66,.78),v.rotation.x=-.55,v.rotation.z=-m*.3;const _=new C(new dt(.032,6,6),new Ue({color:16707722}));_.position.set(m*.14,1.53,1.08),e.add(v,_)}const h=new we;h.position.set(0,.85,-.68);const p=new C(new ze(.18,.95,6),t);p.rotation.x=-Math.PI*.56,p.position.set(0,-.06,-.45),h.add(p),e.add(h);const u=[];for(const m of[-1,1]){const v=new we;v.position.set(m*.32,.72,-.08);const _=new C(new Ee(.13,.09,.68,7),t);_.position.y=-.32,_.castShadow=!0;const x=new C(new je(.18,.12,.3),n);x.position.set(0,-.66,.06),v.add(_,x),e.add(v),u.push(v)}const d=new we,c=new we;d.position.set(-.34,1.08,.1),c.position.set(.34,1.08,.1);const f=new C(new Ze(1.45,.95),s);f.position.set(-.72,.2,-.1),f.scale.x=-1,d.add(f);const g=new C(new Ze(1.45,.95),s);return g.position.set(.72,.2,-.1),c.add(g),e.add(d,c),{group:i,kind:"dinorant",mode:"mount",riderHeight:.9,animate:(m,v,_,x)=>{const y=x?.38+Math.sin(m*4.2)*.14:v?Math.abs(Math.cos(_))*.12:Math.sin(m*3)*.06;e.position.y=y;const M=x?7.8:v?8.5:4.5,E=x?.42:.26,b=Math.sin(m*M)*E;if(d.rotation.z=.25+b,c.rotation.z=-.25-b,v&&!x){const S=Math.sin(_);u[0].rotation.x=S*.55,u[1].rotation.x=-S*.55}else u[0].rotation.x=x?.45:0,u[1].rotation.x=x?.45:0;h.rotation.y=Math.sin(m*5)*.22}}}function Hv(){const i=new we,e=new we;i.add(e);const t=new be({color:10033947,emissive:8330525,emissiveIntensity:.42,roughness:.5,metalness:.25}),n=new be({color:2565930,metalness:.88,roughness:.22}),s=new be({color:16436245,emissive:14251782,emissiveIntensity:.55,metalness:.9,roughness:.18}),a=new Ue({color:16486972,transparent:!0,opacity:.9,blending:De,depthWrite:!1}),r=new C(new je(.68,.56,1.56),t);r.position.set(0,.86,0),r.castShadow=!0,e.add(r);const o=new C(new je(.74,.24,1.05),n);o.position.set(0,1.05,.04),e.add(o);const l=new C(new je(.76,.08,.65),s);l.position.set(0,1.18,-.04),e.add(l);const h=new C(new je(.42,.36,.56),n);h.position.set(0,1.24,.96),h.castShadow=!0,e.add(h);const p=new C(new je(.28,.2,.36),t);p.position.set(0,1.15,1.28),e.add(p);for(const g of[-1,1]){const m=new C(new ze(.06,.42,6),s);m.position.set(g*.22,1.46,.84),m.rotation.x=-.62,m.rotation.z=-g*.42;const v=new C(new dt(.04,6,6),a);v.position.set(g*.14,1.28,1.24),e.add(m,v)}for(let g=0;g<4;g++){const m=new C(new ze(.08,.38,5),a);m.position.set((g%2===0?-1:1)*.34,1.22,.56-Math.floor(g/2)*.35),m.rotation.z=(g%2===0?1:-1)*.4,m.rotation.x=-.3,e.add(m)}const u=new C(new ze(.16,.85,6),a);u.position.set(0,.96,-1.04),u.rotation.x=-.95,e.add(u);const d=[],c=[[-.28,.58],[.28,.58],[-.28,-.58],[.28,-.58]];for(const[g,m]of c){const v=new we;v.position.set(g,.68,m);const _=new C(new Ee(.11,.08,.68,7),t);_.position.y=-.34,_.castShadow=!0;const x=new C(new je(.18,.24,.22),s);x.position.set(0,-.56,.04),v.add(_,x),e.add(v),d.push(v)}const f=new C(new Ze(2.55,2.55),new Ue({map:rn(),color:16347926,transparent:!0,opacity:.62,blending:De,depthWrite:!1}));return f.rotation.x=-Math.PI*.5,f.position.y=.05,i.add(f),{group:i,kind:"fenrir",mode:"mount",riderHeight:.92,animate:(g,m,v)=>{if(m){const _=Math.sin(v*1.45);d[0].rotation.x=_*.78,d[1].rotation.x=_*.72,d[2].rotation.x=-_*.78,d[3].rotation.x=-_*.72,e.position.y=Math.abs(Math.cos(v*1.45))*.14,e.rotation.x=Math.sin(v*1.45)*.07}else{for(const _ of d)_.rotation.x=0;e.position.y=Math.sin(g*3.2)*.035,e.rotation.x=0}u.rotation.y=Math.sin(g*8.5)*.24,f.rotation.z=-g*2.6}}}class Lc{group=new we;bodyPivot=new we;torsoGroup=new we;headGroup=new we;leftArm=new we;rightArm=new we;leftLeg=new we;rightLeg=new we;weaponSocket=new we;shieldSocket=new we;wingsGroup=new we;leftWingPivot=new we;rightWingPivot=new we;auraGroup=new we;auraRings=[];auraMotes=[];petSlotGroup=new we;activePetRig=null;activePetKind=null;activeWingGen=0;wingHaloRing=null;heroLight=new Ss(16765562,0,8.5,1.6);armorMat;trimMat;capeMat;weaponMat;weaponGlowMat;wingMat;wingGlowMat;floorRuneMesh;buffRingMesh;lastAppearanceKey="";baseArmorEmissive=new Se(0);baseArmorEmissiveInt=0;constructor(){const e=eh();this.armorMat=new be({color:9056276,map:e.map,bumpMap:e.bumpMap,bumpScale:.06,metalness:.72,roughness:.3,emissive:new Se(0),emissiveIntensity:0}),this.trimMat=new be({color:13938487,metalness:.86,roughness:.24,emissive:new Se(0),emissiveIntensity:0}),this.capeMat=new be({color:8330525,roughness:.72,metalness:.12,side:lt}),this.weaponMat=new be({color:14412542,metalness:.92,roughness:.16,emissive:new Se(0),emissiveIntensity:0}),this.weaponGlowMat=new be({color:16707722,emissive:new Se(16096779),emissiveIntensity:.8,metalness:.6,roughness:.2}),this.wingMat=new be({color:3718648,emissive:new Se(959977),emissiveIntensity:.7,transparent:!0,opacity:.86,map:Ds(),alphaTest:.08,side:lt,roughness:.25,metalness:.4}),this.wingGlowMat=new Ue({color:12248829,map:Ds(),transparent:!0,opacity:.55,blending:De,depthWrite:!1,side:lt});const t=new be({color:15120540,roughness:.55,metalness:.05}),n=new be({color:1711662,roughness:.78,metalness:.15});this.group.add(this.bodyPivot);const s=(_,x)=>{_.position.set(x,.92,0);const y=new C(new Ee(.115,.095,.44,8),n);y.position.y=-.22,y.castShadow=!0,_.add(y);const M=new C(new At(.105,1),this.trimMat);M.position.set(0,-.44,.05),M.scale.set(.95,1,.75),_.add(M);const E=new C(new Ee(.105,.085,.44,8),this.armorMat);E.position.y=-.66,E.castShadow=!0,_.add(E);const b=new C(new je(.19,.14,.3),this.armorMat);b.position.set(0,-.86,.05),b.castShadow=!0,_.add(b),this.bodyPivot.add(_)};s(this.leftLeg,-.17),s(this.rightLeg,.17);const a=new C(new Ee(.24,.27,.24,8),this.armorMat);a.position.y=.96,a.castShadow=!0,this.bodyPivot.add(a);const r=new C(new Ee(.26,.26,.09,10),this.trimMat);r.position.y=1.05,this.bodyPivot.add(r);for(const[_,x,y]of[[0,.22,0],[-.22,.06,-.5],[.22,.06,.5],[0,-.22,Math.PI]]){const M=new C(new je(.2,.34,.06),this.armorMat);M.position.set(_,.84,x),M.rotation.y=y,M.rotation.x=-.14,M.castShadow=!0,this.bodyPivot.add(M)}this.torsoGroup.position.set(0,1.08,0),this.bodyPivot.add(this.torsoGroup);const o=new C(new Ee(.32,.23,.58,8),this.armorMat);o.position.y=.29,o.scale.set(1.08,1,.78),o.castShadow=!0,this.torsoGroup.add(o);const l=new C(new At(.18,0),this.trimMat);l.position.set(0,.36,.21),l.scale.set(1.15,1.35,.38),this.torsoGroup.add(l);const h=new C(new At(.075,0),this.weaponGlowMat);h.position.set(0,.38,.27),this.torsoGroup.add(h);const p=new C(new Ze(.56,1.02,2,4),this.capeMat);p.position.set(0,.08,-.27),p.rotation.x=.16,p.castShadow=!0,this.torsoGroup.add(p),this.headGroup.position.set(0,.64,0),this.torsoGroup.add(this.headGroup);const u=new C(new Ee(.09,.11,.12,8),n);u.position.y=.04,this.headGroup.add(u);const d=new C(new dt(.175,12,10),t);d.position.y=.2,d.scale.set(.92,1.08,.96),d.castShadow=!0,this.headGroup.add(d);const c=new C(new dt(.195,12,10,0,Math.PI*2,0,Math.PI*.62),this.armorMat);c.position.y=.22,c.castShadow=!0,this.headGroup.add(c);const f=new C(new je(.24,.08,.14),this.trimMat);f.position.set(0,.24,.13),this.headGroup.add(f);for(const _ of[-1,1]){const x=new C(new ze(.045,.24,6),this.trimMat);x.position.set(_*.16,.36,-.02),x.rotation.z=-_*.55,x.rotation.x=-.25,this.headGroup.add(x)}const g=(_,x,y)=>{_.position.set(x*.4,.5,0);const M=new C(new dt(.19,10,8),this.armorMat);M.scale.set(1.18,.88,1.05),M.position.set(x*.04,.05,0),M.castShadow=!0,_.add(M);const E=new C(new ln(.16,.032,6,12),this.trimMat);E.position.set(x*.04,.02,0),E.rotation.x=Math.PI*.5,_.add(E);const b=new C(new ze(.045,.19,5),this.trimMat);b.position.set(x*.14,.19,0),b.rotation.z=-x*.65,_.add(b);const S=new C(new Ee(.09,.08,.34,8),n);S.position.y=-.17,S.castShadow=!0,_.add(S);const k=new C(new Ee(.095,.075,.34,8),this.armorMat);k.position.y=-.46,k.castShadow=!0,_.add(k),y.position.set(0,-.6,.1),_.add(y),this.torsoGroup.add(_)};g(this.leftArm,-1,this.shieldSocket),g(this.rightArm,1,this.weaponSocket),this.wingsGroup.position.set(0,.44,-.22),this.torsoGroup.add(this.wingsGroup),this.wingsGroup.add(this.leftWingPivot,this.rightWingPivot),this.rebuildWingGeometry(1);const m=new Ze(2.3,2.3);this.floorRuneMesh=new C(m,new Ue({map:rn(),color:16638023,transparent:!0,opacity:0,blending:De,depthWrite:!1})),this.floorRuneMesh.rotation.x=-Math.PI*.5,this.floorRuneMesh.position.y=.04,this.group.add(this.floorRuneMesh),this.buffRingMesh=new C(new Ri(.92,1.05,32),new Ue({color:4906624,transparent:!0,opacity:0,blending:De,side:lt,depthWrite:!1})),this.buffRingMesh.rotation.x=-Math.PI*.5,this.buffRingMesh.position.y=.07,this.group.add(this.buffRingMesh),this.group.add(this.auraGroup);for(let _=0;_<3;_++){const x=new C(new ln(.88+_*.16,.025,6,36),new Ue({color:16638023,transparent:!0,opacity:.72,blending:De,depthWrite:!1}));x.position.y=1.05,x.visible=!1,this.auraRings.push(x),this.auraGroup.add(x)}const v=mi();for(let _=0;_<12;_++){const x=new Gn(new Rn({map:v,color:16707722,transparent:!0,opacity:.9,blending:De,depthWrite:!1}));x.scale.set(.28,.28,1),x.visible=!1,this.auraMotes.push(x),this.auraGroup.add(x)}this.heroLight.position.set(0,1.5,.3),this.group.add(this.heroLight),this.group.add(this.petSlotGroup)}rebuildWingGeometry(e){if(this.activeWingGen!==e&&(this.activeWingGen=e,this.leftWingPivot.clear(),this.rightWingPivot.clear(),this.wingHaloRing&&(this.wingsGroup.remove(this.wingHaloRing),this.wingHaloRing=null),this.buildWingSide(this.leftWingPivot,-1,e),this.buildWingSide(this.rightWingPivot,1,e),e===3)){const t=new C(new ln(.95,.032,6,32),new Ue({color:16707722,transparent:!0,opacity:.72,blending:De,depthWrite:!1}));t.position.set(0,.38,-.18),this.wingsGroup.add(t),this.wingHaloRing=t}}buildWingSide(e,t,n){const s=n===3?1.55:n===2?1.32:1.08,a=new C(new Ee(.026,.044,s,6),this.trimMat);a.position.set(t*(s*.42),.32,-.06),a.rotation.z=-t*1.05,e.add(a);const r=n===3?1.85:n===2?1.62:1.35,o=n===3?1.45:n===2?1.25:1.05,l=new C(new Ze(r,o),this.wingMat);l.position.set(t*(r*.52),.38,-.08),l.scale.x=t,l.rotation.y=-t*.32,e.add(l);const h=new C(new Ze(r*1.08,o*1.08),this.wingGlowMat);h.position.set(t*(r*.55),.4,-.1),h.scale.x=t,h.rotation.y=-t*.32,e.add(h);const p=new C(new Ze(r*.72,o*.65),this.wingMat);if(p.position.set(t*(r*.36),-.18,-.06),p.scale.x=t,p.rotation.z=-t*.44,p.rotation.y=-t*.25,e.add(p),n>=2){const u=new C(new Ze(r*.88,o*.72),this.wingGlowMat);u.position.set(t*(r*.62),.12,-.12),u.scale.x=t,u.rotation.z=-t*.22,u.rotation.y=-t*.42,e.add(u);const d=new C(new At(.11,0),this.weaponGlowMat);d.position.set(t*(r*.88),.68,-.14),e.add(d)}if(n===3){const u=new C(new Ze(r*.95,o*.78),this.wingGlowMat);u.position.set(t*(r*.68),.82,-.14),u.scale.x=t,u.rotation.z=t*.28,u.rotation.y=-t*.36,e.add(u);const d=mi();for(let c=0;c<2;c++){const f=new Gn(new Rn({map:d,color:16707722,transparent:!0,opacity:.88,blending:De,depthWrite:!1}));f.position.set(t*(1.1+c*.55),.85-c*.35,-.16),f.scale.set(.55,.55,1),e.add(f)}}}rebuildWeaponMesh(e){if(this.weaponSocket.clear(),e==="dw"){const t=new C(new Ee(.035,.042,1.75,8),this.trimMat);t.position.set(0,.42,.08),t.rotation.x=.22;const n=new C(new At(.18,1),this.weaponGlowMat);n.position.set(0,1.32,.27);const s=new Gn(new Rn({map:mi(),color:3718648,blending:De,depthWrite:!1}));s.position.copy(n.position),s.scale.set(.85,.85,1),this.weaponSocket.add(t,n,s)}else if(e==="fe"){const t=new C(new ln(.58,.036,8,18,Math.PI*1.05),this.trimMat);t.position.set(0,.1,.22),t.rotation.y=Math.PI*.5,t.rotation.z=-Math.PI*.52;const n=new C(new Ee(.015,.015,.95,6),this.weaponGlowMat);n.position.set(0,.1,.36),n.rotation.x=Math.PI*.5,this.weaponSocket.add(t,n)}else if(e==="dl"){const t=new C(new Ee(.04,.045,1.15,8),this.trimMat);t.position.set(0,.35,.14),t.rotation.x=.45;const n=new C(new At(.22,0),this.weaponGlowMat);n.position.set(0,.88,.38),this.weaponSocket.add(t,n)}else{const n=e==="mg"?1.52:1.32,s=new C(new Ee(.032,.032,.32,8),this.trimMat),a=new C(new je(.46,.075,.09),this.trimMat);a.position.y=.16;const r=new C(new je(.14,n,.04),this.weaponMat);r.position.y=.18+n*.5,r.castShadow=!0;const o=new C(new ze(.098,.28,4),this.weaponMat);o.position.y=.18+n+.14,o.rotation.y=Math.PI*.25;const l=new C(new je(.045,n*.94,.055),this.weaponGlowMat);l.position.y=r.position.y;const h=new we;h.add(s,a,r,o,l),h.rotation.x=1.02,this.weaponSocket.add(h)}}rebuildShieldMesh(e,t,n){if(this.shieldSocket.clear(),!e)return;const s=new be({color:new Se(t),metalness:.82,roughness:.24}),a=new be({color:new Se(n),metalness:.9,roughness:.2}),r=new C(new Ee(.38,.24,.07,6),s);r.rotation.x=Math.PI*.5,r.scale.set(.82,1,1.25),r.position.set(-.08,.12,.08),r.castShadow=!0;const o=new C(new dt(.11,8,8),a);o.position.set(-.08,.12,.14),this.shieldSocket.add(r,o)}syncAppearance(e){const t=e.equipment.armor,n=e.equipment.mainHand,s=e.equipment.wings,a=e.equipment.offHand,r=Math.max(t?.enhanceLevel??0,n?.enhanceLevel??0,e.equipment.helm?.enhanceLevel??0),o=[e.classId,t?.templateId??"",n?.templateId??"",s?.templateId??"",a?.templateId??"",e.equipment.pet?.templateId??"",r,n?.enhanceLevel??0,s?.enhanceLevel??0].join("|");if(o===this.lastAppearanceKey)return;this.lastAppearanceKey=o;const l=gt[e.classId],h=t?Oe(t.templateId):null,p=n?Oe(n.templateId):null,u=s?Oe(s.templateId):null,d=a?Oe(a.templateId):null;this.armorMat.color.set(h?.color??l.primaryColor),this.trimMat.color.set(h?.accentColor??l.secondaryColor),this.capeMat.color.set(l.primaryColor),this.weaponMat.color.set(p?.accentColor??"#e2e8f0");const c=ts(r),f=ts(n?.enhanceLevel??0);if(c.intensity>0?(this.baseArmorEmissive.set(c.tintColor),this.baseArmorEmissiveInt=.14+c.intensity*.42,this.armorMat.emissive.copy(this.baseArmorEmissive),this.armorMat.emissiveIntensity=this.baseArmorEmissiveInt,this.armorMat.metalness=.74+c.intensity*.18,this.armorMat.roughness=Math.max(.16,.34-c.intensity*.16),this.trimMat.emissive.set(c.tintColor),this.trimMat.emissiveIntensity=.16+c.intensity*.45):(this.baseArmorEmissive.setHex(0),this.baseArmorEmissiveInt=0,this.armorMat.emissive.setHex(0),this.armorMat.emissiveIntensity=0,this.trimMat.emissive.setHex(0),this.trimMat.emissiveIntensity=0),f.intensity>0?(this.weaponMat.emissive.set(f.tintColor),this.weaponMat.emissiveIntensity=.22+f.intensity*.55,this.weaponGlowMat.color.set(f.auraColor),this.weaponGlowMat.emissive.set(f.tintColor),this.weaponGlowMat.emissiveIntensity=.6+f.intensity*.9):(this.weaponMat.emissive.setHex(0),this.weaponMat.emissiveIntensity=0,this.weaponGlowMat.color.set(l.accentColor),this.weaponGlowMat.emissive.set(l.secondaryColor),this.weaponGlowMat.emissiveIntensity=.55),this.rebuildWeaponMesh(e.classId),this.rebuildShieldMesh(!!d,d?.color??"#64748b",d?.accentColor??"#e2e8f0"),u){const x=u.wingGen??(u.tier>=7?3:u.tier>=5?2:1);this.rebuildWingGeometry(x),this.wingsGroup.visible=!0;const y=x===3?1.18:x===2?1.08:.96;this.wingsGroup.scale.setScalar(y),this.wingMat.color.set(u.color),this.wingMat.emissive.set(u.color),this.wingMat.emissiveIntensity=(x===3?.95:x===2?.78:.62)+(s?.enhanceLevel??0)*.08,this.wingGlowMat.color.set(u.accentColor),this.wingGlowMat.opacity=x===3?.75:x===2?.62:.48,this.wingHaloRing&&this.wingHaloRing.material.color.set(u.accentColor)}else this.wingsGroup.visible=!1;const g=this.floorRuneMesh.material;c.intensity>=.5?(g.color.set(c.auraColor),g.opacity=.35+c.intensity*.5):g.opacity=0;for(let x=0;x<this.auraRings.length;x++){const y=this.auraRings[x];y.visible=x<c.ringCount,y.material.color.set(x===0?c.auraColor:c.tintColor)}const m=Math.min(this.auraMotes.length,c.particleCount);for(let x=0;x<this.auraMotes.length;x++){const y=this.auraMotes[x];y.visible=x<m,y.material.color.set(x%2===0?c.auraColor:c.tintColor)}this.heroLight.color.set(c.auraColor==="transparent"?"#ffd27a":c.auraColor),this.heroLight.intensity=c.intensity>=.7?c.intensity*3.8:.65;const _=(e.equipment.pet?Oe(e.equipment.pet.templateId):null)?.petKind??null;_!==this.activePetKind&&(this.petSlotGroup.clear(),this.activePetRig=null,this.activePetKind=_,_&&(this.activePetRig=Uv(_),this.petSlotGroup.add(this.activePetRig.group)))}syncSimulatedHero(e){const t=`sim|${e.classId}|${e.enhanceLevel}|${e.hasWings?1:0}|${e.teamRingColor??""}|${e.armorTint??""}`;if(t===this.lastAppearanceKey)return;this.lastAppearanceKey=t;const n=gt[e.classId];this.armorMat.color.set(e.armorTint??n.primaryColor),this.trimMat.color.set(n.secondaryColor),this.capeMat.color.set(e.teamRingColor??n.primaryColor),this.weaponMat.color.set("#e2e8f0");const s=ts(e.enhanceLevel);s.intensity>0?(this.baseArmorEmissive.set(s.tintColor),this.baseArmorEmissiveInt=.14+s.intensity*.34,this.armorMat.emissive.copy(this.baseArmorEmissive),this.armorMat.emissiveIntensity=this.baseArmorEmissiveInt,this.trimMat.emissive.set(s.tintColor),this.trimMat.emissiveIntensity=.16+s.intensity*.36):(this.baseArmorEmissive.setHex(0),this.baseArmorEmissiveInt=0,this.armorMat.emissive.setHex(0),this.armorMat.emissiveIntensity=0,this.trimMat.emissive.setHex(0),this.trimMat.emissiveIntensity=0),this.weaponGlowMat.color.set(n.accentColor),this.weaponGlowMat.emissive.set(n.secondaryColor),this.weaponGlowMat.emissiveIntensity=.65,this.rebuildWeaponMesh(e.classId),this.rebuildShieldMesh(e.classId==="dk",n.primaryColor,n.secondaryColor),e.hasWings?(this.rebuildWingGeometry(e.enhanceLevel>=11?2:1),this.wingsGroup.visible=!0,this.wingsGroup.scale.setScalar(.92),this.wingMat.color.set(n.secondaryColor),this.wingMat.emissive.set(n.primaryColor),this.wingMat.emissiveIntensity=.68,this.wingGlowMat.color.set(n.accentColor),this.wingGlowMat.opacity=.5):this.wingsGroup.visible=!1;const a=this.floorRuneMesh.material;e.teamRingColor?(a.color.set(e.teamRingColor),a.opacity=.72):(a.opacity=.32,a.color.set(n.secondaryColor));for(let r=0;r<this.auraRings.length;r++)this.auraRings[r].visible=!1;for(let r=0;r<this.auraMotes.length;r++)this.auraMotes[r].visible=!1;this.heroLight.intensity=0}animate(e,t,n,s,a,r,o=!1){a>0?(this.armorMat.emissive.setHex(15680580),this.armorMat.emissiveIntensity=.65):(this.armorMat.emissive.copy(this.baseArmorEmissive),this.armorMat.emissiveIntensity=this.baseArmorEmissiveInt);const l=this.activePetRig?.mode==="mount",h=this.wingsGroup.visible&&!l&&(o||t);if(l&&this.activePetRig){const u=this.activePetRig.kind==="dinorant"&&o?.38+Math.sin(e*4.2)*.14:t?Math.abs(Math.cos(n*1.2))*.12:Math.sin(e*3)*.03;this.bodyPivot.position.y=this.activePetRig.riderHeight+u,this.leftLeg.rotation.x=-.58,this.rightLeg.rotation.x=-.58,this.leftLeg.rotation.z=.28,this.rightLeg.rotation.z=-.28,this.leftArm.rotation.x=-.45,this.rightArm.rotation.x=-.35,this.torsoGroup.rotation.x=t?.16:.04,this.torsoGroup.rotation.y=Math.sin(e*2.2)*.05}else if(h){const p=o?.56:.22,u=Math.sin(e*(o?3.8:5.2))*(o?.14:.07);this.bodyPivot.position.y=p+u,this.leftLeg.rotation.z=0,this.rightLeg.rotation.z=0,this.leftLeg.rotation.x=t?.42:.18+Math.sin(e*3.2)*.08,this.rightLeg.rotation.x=t?.28:.1-Math.sin(e*3.2)*.08,this.leftArm.rotation.x=t?.22:Math.sin(e*3)*.08,this.rightArm.rotation.x=-.24-Math.sin(e*3)*.08,this.torsoGroup.rotation.x=t?.24:.08,this.torsoGroup.rotation.y=Math.sin(e*1.8)*.06}else if(t){const p=Math.sin(n);this.leftLeg.rotation.z=0,this.rightLeg.rotation.z=0,this.leftLeg.rotation.x=p*.72,this.rightLeg.rotation.x=-p*.72,this.leftArm.rotation.x=-p*.52,this.rightArm.rotation.x=p*.45-.25,this.bodyPivot.position.y=Math.abs(Math.cos(n))*.09,this.torsoGroup.rotation.x=.14,this.torsoGroup.rotation.y=Math.sin(n)*.1}else{const p=Math.sin(e*3);this.leftLeg.rotation.z=0,this.rightLeg.rotation.z=0,this.leftLeg.rotation.x=0,this.rightLeg.rotation.x=0,this.leftArm.rotation.x=p*.06,this.rightArm.rotation.x=-.22-p*.06,this.bodyPivot.position.y=p*.03,this.torsoGroup.rotation.x=0,this.torsoGroup.rotation.y=Math.sin(e*1.4)*.05}if(s>0){const p=1-s/.28,u=Math.sin(p*Math.PI);this.rightArm.rotation.x=-1.65+u*2.45,this.rightArm.rotation.z=-.3+u*.55,this.torsoGroup.rotation.y=-.45+u*.95}else this.rightArm.rotation.z=0;if(this.wingsGroup.visible){const p=o?6.8:t?7.8:4.2,u=this.activeWingGen===3?.32:this.activeWingGen===2?.28:.22,d=Math.sin(e*p)*u;this.leftWingPivot.rotation.y=.24+d,this.rightWingPivot.rotation.y=-.24-d,this.wingHaloRing&&(this.wingHaloRing.rotation.z=e*1.6)}this.floorRuneMesh.rotation.z=e*1.2,this.buffRingMesh.material.opacity=r?.45+.25*Math.sin(e*5):0;for(let p=0;p<this.auraRings.length;p++){const u=this.auraRings[p];u.visible&&(u.rotation.x=Math.PI*.35+Math.sin(e*1.7+p*1.4)*.55,u.rotation.y=e*(p%2===0?2.4:-2.9)+p)}for(let p=0;p<this.auraMotes.length;p++){const u=this.auraMotes[p];if(!u.visible)continue;const d=e*2.8+p/this.auraMotes.length*Math.PI*2,c=.78+p%3*.16;u.position.set(Math.cos(d)*c,.5+(e*.9+p*.37)%1.65,Math.sin(d)*c)}this.activePetRig&&this.activePetRig.animate(e,t,n,o)}}function Gv(i){const e=new we,t=eh(),n=new be({color:new Se(i.color),map:t.map,bumpMap:t.bumpMap,bumpScale:.04,roughness:.55,metalness:.25}),s=new be({color:1974832,roughness:.72,metalness:.2}),a=new be({color:13938487,metalness:.85,roughness:.24}),r=new be({color:14988952,roughness:.55});for(const c of[-1,1]){const f=new C(new je(.16,.22,.26),s);f.position.set(c*.14,.11,.04),f.castShadow=!0,e.add(f)}const o=new C(new Ee(.24,.36,.86,10),n);o.position.y=.56,o.castShadow=!0,e.add(o);const l=new C(new Ee(.26,.26,.1,10),a);l.position.y=.98,e.add(l);const h=new C(new Ee(.3,.23,.58,10),n);h.position.y=1.28,h.scale.set(1.06,1,.8),h.castShadow=!0,e.add(h);const p=new C(new je(.56,1.15,.06),new be({color:1777454,roughness:.8}));p.position.set(0,.95,-.24),p.rotation.x=.1,p.castShadow=!0,e.add(p);for(const c of[-1,1]){const f=new C(new dt(.15,8,8),a);f.position.set(c*.34,1.48,0);const g=new C(new Ee(.08,.07,.52,8),n);g.position.set(c*.38,1.22,.06),g.rotation.z=c*.16,g.rotation.x=-.25,g.castShadow=!0;const m=new C(new dt(.075,8,8),r);m.position.set(c*.41,.96,.14),e.add(f,g,m)}const u=new C(new dt(.175,12,10),r);if(u.position.y=1.76,u.scale.set(.92,1.06,.96),u.castShadow=!0,e.add(u),i.role==="priestess"){const c=new C(new dt(.19,10,8,0,Math.PI*2,0,Math.PI*.65),new be({color:16707722,roughness:.45}));c.position.y=1.78;const f=new C(new ln(.17,.028,6,14),a);f.position.y=1.92,f.rotation.x=Math.PI*.5;const g=new C(new Ee(.032,.036,2.05,8),a);g.position.set(.42,1.05,.16);const m=new C(new At(.16,1),new be({color:15324671,emissive:11032055,emissiveIntensity:1.2}));m.position.set(.42,2.12,.16),e.add(c,f,g,m)}else if(i.role==="blacksmith"){const c=new C(new ze(.12,.2,6),s);c.position.set(0,1.62,.12),c.rotation.x=Math.PI;const f=new C(new Ee(.03,.03,.95,6),s);f.position.set(.44,1.18,.28),f.rotation.x=.75;const g=new C(new je(.18,.2,.36),a);g.position.set(.44,1.48,.56),e.add(c,f,g)}else if(i.role==="goblin_preview"||i.role==="chaos_goblin"){const c=new C(new ze(.22,.36,6),a);c.position.y=2.04;const f=new C(new Ht(.24,0),new be({color:16638023,emissive:16347926,emissiveIntensity:1.35}));f.position.set(.42,1.16,.24);const g=new C(new Ee(.36,.24,.55,8),new be({color:3868516,emissive:9647082,emissiveIntensity:.65,metalness:.75,roughness:.25}));g.position.set(-.68,.28,.32),e.add(c,f,g)}else{const c=new C(new dt(.205,10,8,0,Math.PI*2,0,Math.PI*.65),n);c.position.y=1.79;const f=new C(new At(.12,0),new be({color:16707722,emissive:3718648,emissiveIntensity:1.2}));f.position.set(.42,.98,.24),e.add(c,f)}const d=new C(new Ze(2.1,2.1),new Ue({map:rn(),color:new Se(i.color),transparent:!0,opacity:.52,blending:De,depthWrite:!1}));return d.rotation.x=-Math.PI*.5,d.position.y=.05,d.name="npc_rune",e.add(d),e}const se=.036;function qv(i,e,t,n){switch(n.biome){case"atlans_sea":i.background=new Se(269614),i.fog=new mn(336696,.022),e.color.setHex(8246268),e.intensity=2,t.color.setHex(3718648),t.groundColor.setHex(468536),t.intensity=1.15;break;case"snow_village":i.background=new Se(1781831),i.fog=new mn(2045519,.014),e.color.setHex(14742270),e.intensity=2.2,t.color.setHex(12248829),t.groundColor.setHex(3359061),t.intensity=1.1;break;case"dungeon_crypt":i.background=new Se(854548),i.fog=new mn(1183004,.024),e.color.setHex(12891645),e.intensity=1.45,t.color.setHex(8141549),t.groundColor.setHex(1577760),t.intensity=.8;break;case"lost_tower":i.background=new Se(1116953),i.fog=new mn(1445152,.022),e.color.setHex(16557477),e.intensity=1.6,t.color.setHex(11032055),t.groundColor.setHex(1839128),t.intensity=.85;break;case"icarus_sky":i.background=new Se(860484),i.fog=new mn(1058896,.012),e.color.setHex(16707722),e.intensity=2.4,t.color.setHex(8246268),t.groundColor.setHex(1981023),t.intensity=1.2;break;case"blood_castle":i.background=new Se(1902348),i.fog=new mn(2623760,.018),e.color.setHex(16622767),e.intensity=2.05,t.color.setHex(16007006),t.groundColor.setHex(3017490),t.intensity=1;break;case"devil_square":i.background=new Se(1181212),i.fog=new mn(1771561,.019),e.color.setHex(15324671),e.intensity=1.95,t.color.setHex(12616956),t.groundColor.setHex(2624540),t.intensity=1.05;break;case"chaos_castle":i.background=new Se(1705739),i.fog=new mn(2492687,.017),e.color.setHex(16628340),e.intensity=2.15,t.color.setHex(16347926),t.groundColor.setHex(3868944),t.intensity=1.05;break;case"illusion_temple":i.background=new Se(529705),i.fog=new mn(794168,.015),e.color.setHex(14742270),e.intensity=2.2,t.color.setHex(3718648),t.groundColor.setHex(1516884),t.intensity=1.12;break;default:i.background=new Se(857364),i.fog=new mn(1121305,.015),e.color.setHex(16768936),e.intensity=2.15,t.color.setHex(8959128),t.groundColor.setHex(1779224),t.intensity=.95;break}}function Wv(i){const e=new we,t=[],n=[],s=[],a=[],r=[],o=i.width*se,l=i.height*se,h=Rv(i.biome),p=new be({map:h.map,bumpMap:h.bumpMap,bumpScale:i.biome==="atlans_sea"?.24:.16,roughness:i.biome==="snow_village"?.62:i.biome==="atlans_sea"?.72:.86,metalness:i.biome==="icarus_sky"?.22:.06}),u=new C(new Ze(o,l,1,1),p);u.rotation.x=-Math.PI*.5,u.position.set(o*.5,i.biome==="chaos_castle"?-7.5:0,l*.5),u.receiveShadow=!0,e.add(u);const d=i.safeZone.x*se,c=i.safeZone.y*se,f=i.safeZone.radius*se,g=Dv(),m=new be({map:g.map,bumpMap:g.bumpMap,bumpScale:.12,roughness:.82,metalness:.12,color:i.biome==="atlans_sea"?3902632:i.biome==="icarus_sky"?14870768:i.biome==="blood_castle"?7888998:i.biome==="devil_square"?5785958:10265519}),v=new be({color:i.biome==="atlans_sea"?3718648:i.biome==="devil_square"?12616956:13938487,metalness:.82,roughness:.25}),_=new Ee(.32,.38,2.6,8),x=new je(.86,.24,.86),y=mi();if(f>.5){const R=new C(new ka(f*1.05,48),new be({map:kv(),transparent:!0,roughness:.78,metalness:.14,color:i.biome==="atlans_sea"?6211302:i.biome==="snow_village"?13362421:14077895}));if(R.rotation.x=-Math.PI*.5,R.position.set(d,.025,c),R.receiveShadow=!0,e.add(R),i.biome!=="blood_castle")for(let N=0;N<8;N++){if(N===2||N===0)continue;const I=N/8*Math.PI*2,B=d+Math.cos(I)*(f*.96),G=c+Math.sin(I)*(f*.96),F=new C(_,m);F.position.set(B,1.3,G),F.castShadow=!0,F.receiveShadow=!0,e.add(F);const j=new C(x,v);j.position.set(B,2.68,G),e.add(j);const $=i.biome==="atlans_sea"?3718648:i.biome==="lost_tower"?16007006:16749099,Y=new Gn(new Rn({map:y,color:$,blending:De,transparent:!0,opacity:.92,depthWrite:!1}));Y.position.set(B,3.05,G),Y.scale.set(1.15,1.45,1),e.add(Y);let ee;(N===1||N===5)&&(ee=new Ss($,4.2,16,1.6),ee.position.set(B,3.2,G),e.add(ee)),n.push({sprite:Y,light:ee,phase:N*1.3})}}if(i.biome==="blood_castle"){const R=600*se,N=1380*se,I=320*se,B=new Ue({color:10033947,transparent:!0,opacity:.58,blending:De,depthWrite:!1});for(const Y of[-1,1]){const ee=new C(new Ze(18,N+14),B);ee.rotation.x=-Math.PI*.5,ee.position.set(R+Y*(I*.5+9.2),.015,980*se),e.add(ee)}const G=new C(new Ze(I*.36,N),new be({color:8330525,emissive:4524554,emissiveIntensity:.45,roughness:.65}));G.rotation.x=-Math.PI*.5,G.position.set(R,.03,980*se),e.add(G);const F=new je(.65,1.1,N);for(const Y of[-1,1]){const ee=new C(F,m);ee.position.set(R+Y*(I*.5+.35),.55,980*se),ee.castShadow=!0,ee.receiveShadow=!0,e.add(ee)}const j=new C(new Ee(3.8,4.4,.45,8),m);j.position.set(600*se,.22,420*se),j.receiveShadow=!0,e.add(j);const $=new C(new Ze(7.6,7.6),new Ue({map:rn(),color:3718648,transparent:!0,opacity:.62,blending:De,depthWrite:!1}));$.rotation.x=-Math.PI*.5,$.position.set(600*se,.48,420*se),e.add($),a.push($)}else if(i.biome==="devil_square"){const R=700*se,N=700*se,I=new C(new Ri(15.2,16.8,8),new be({color:8266446,emissive:5774471,emissiveIntensity:.65,roughness:.4}));I.rotation.x=-Math.PI*.5,I.position.set(R,.04,N),e.add(I);const B=new C(new Ee(3.1,3.8,.55,8),m);B.position.set(R,.27,N),B.receiveShadow=!0,e.add(B);const G=new C(new Ze(11.5,11.5),new Ue({map:rn(),color:15680580,transparent:!0,opacity:.72,blending:De,depthWrite:!1}));G.rotation.x=-Math.PI*.5,G.position.set(R,.06,N),e.add(G),a.push(G);const F=new C(new At(.95,0),new be({color:16007006,emissive:15680580,emissiveIntensity:1.4,roughness:.15,metalness:.6}));F.position.set(R,2.15,N),e.add(F),t.push({obj:F,phase:.5,amp:.25});const j=new Ss(16007006,6,22,1.5);j.position.set(R,3.2,N),e.add(j)}let M,E,b;if(i.biome==="chaos_castle"){const R=Un*se,N=Fn*se;M=[];const I=new C(new ka(28,32),new Ue({color:10033947,transparent:!0,opacity:.42,blending:De,depthWrite:!1}));I.rotation.x=-Math.PI*.5,I.position.set(R,-6.2,N),e.add(I);const B=gn[3]*se,G=new C(new Ee(B,B*.94,1.4,16),m);G.position.set(R,-.7,N),G.receiveShadow=!0,e.add(G);const F=new C(new Ze(B*1.7,B*1.7),new Ue({map:rn(),color:16347926,transparent:!0,opacity:.55,blending:De,depthWrite:!1}));F.rotation.x=-Math.PI*.5,F.position.set(R,.04,N),e.add(F),a.push(F);const j=[[gn[1]*se,gn[0]*se,0],[gn[2]*se,gn[1]*se,1],[gn[3]*se,gn[2]*se,2]];for(const[Y,ee,Me]of j){const Ie=new we;Ie.position.set(R,0,N);const K=new be({map:g.map,bumpMap:g.bumpMap,bumpScale:.14,color:Me===0?7032662:Me===1?8084836:9071988,roughness:.78,metalness:.18,emissive:new Se(0),emissiveIntensity:0}),ne=12,me=(Y+ee)*.5,ve=ee-Y-.12,oe=2*Math.PI*me/ne-.16,Be=new je(oe,1.05,ve),bt=[];for(let ke=0;ke<ne;ke++){const st=ke/ne*Math.PI*2,at=new C(Be,K);at.position.set(Math.cos(st)*me,-.52,Math.sin(st)*me),at.rotation.y=-st+Math.PI*.5,at.receiveShadow=!0,at.castShadow=!0,Ie.add(at),bt.push({mesh:at,baseAngle:st})}e.add(Ie),M.push({ringIndex:Me,group:Ie,segments:bt,material:K})}E=new C(new Ri(.96,1.02,48),new Ue({color:16347926,transparent:!0,opacity:.85,side:lt,blending:De,depthWrite:!1})),E.rotation.x=-Math.PI*.5,E.position.set(R,.08,N),E.scale.setScalar(gn[0]*se),e.add(E);const $=new Ss(16347926,5.5,28,1.4);$.position.set(R,6.5,N),e.add($)}else if(i.biome==="illusion_temple"){const R=zn.x*se,N=zn.y*se,I=new C(new Ze(o*.48,l*.86),new Ue({color:165063,transparent:!0,opacity:.14,depthWrite:!1}));I.rotation.x=-Math.PI*.5,I.position.set(o*.25,.02,N),e.add(I);const B=new C(new Ze(o*.48,l*.86),new Ue({color:14427686,transparent:!0,opacity:.14,depthWrite:!1}));B.rotation.x=-Math.PI*.5,B.position.set(o*.75,.02,N),e.add(B);const G=new C(new Ze(.42,l*.88),new Ue({color:16638023,transparent:!0,opacity:.45,blending:De,depthWrite:!1}));G.rotation.x=-Math.PI*.5,G.position.set(R,.03,N),e.add(G);const F=(Ie,K,ne)=>{const me=new C(new Ee(2.8,3.3,.45,8),m);me.position.set(Ie,.22,K),me.receiveShadow=!0,e.add(me);const ve=new C(new At(.95,0),new be({color:ne,emissive:ne,emissiveIntensity:1.25,roughness:.2,metalness:.6}));ve.scale.set(.85,1.8,.85),ve.position.set(Ie,2.35,K),e.add(ve),t.push({obj:ve,phase:Ie,amp:.14});const oe=new C(new Ze(7.2,7.2),new Ue({map:rn(),color:ne,transparent:!0,opacity:.78,blending:De,depthWrite:!1}));oe.rotation.x=-Math.PI*.5,oe.position.set(Ie,.06,K),e.add(oe),a.push(oe);const Be=new Ss(ne,5.2,18,1.5);Be.position.set(Ie,3.4,K),e.add(Be)};F(yn.x*se,yn.y*se,3718648),F(_i.x*se,_i.y*se,16007006);const j=new C(new Ee(2.1,2.5,.36,8),v);j.position.set(R,.18,N),e.add(j);const $=new C(new Ze(6,6),new Ue({map:rn(),color:16638023,transparent:!0,opacity:.65,blending:De,depthWrite:!1}));$.rotation.x=-Math.PI*.5,$.position.set(R,.05,N),e.add($),a.push($),b=new we;const Y=new C(new At(.55,0),new be({color:16707722,emissive:16096779,emissiveIntensity:1.6,metalness:.85,roughness:.12})),ee=new C(new ln(.85,.055,8,28),new Ue({color:16638023,transparent:!0,opacity:.9,blending:De,depthWrite:!1})),Me=new C(new Ee(.28,.45,7.5,12,1,!0),new Ue({color:16707722,transparent:!0,opacity:.42,blending:De,side:lt,depthWrite:!1}));Me.position.y=3.2,b.add(Y,ee,Me),b.position.set(R,1.6,N),e.add(b)}let S,k;if(i.biome==="atlans_sea"){const R=Nv(),N=R.clone();N.needsUpdate=!0,N.repeat.set(9,7),S=new C(new Ze(o,l),new Ue({map:R,color:6809849,transparent:!0,opacity:.44,blending:De,depthWrite:!1})),S.rotation.x=-Math.PI*.5,S.position.set(o*.5,.04,l*.5),e.add(S),k=new C(new Ze(o,l),new Ue({map:N,color:2282478,transparent:!0,opacity:.28,blending:De,depthWrite:!1})),k.rotation.x=-Math.PI*.5,k.position.set(o*.5,.06,l*.5),e.add(k);const I=new Ee(1.1,3.2,18,10,1,!0),B=new Ue({color:6809849,transparent:!0,opacity:.085,blending:De,side:lt,depthWrite:!1}),G=[{x:d,z:c},...i.spots.map(F=>({x:F.x*se,z:F.y*se}))];for(const F of G){const j=new C(I,B);j.position.set(F.x-1.5,8.5,F.z-1.5),j.rotation.z=-.28,j.rotation.x=.16,e.add(j),r.push(j)}}const L=rn();for(const R of i.spots){const N=new C(new Ze(R.radius*se*1.6,R.radius*se*1.6),new Ue({map:L,color:R.isBossSpot?16281969:16436245,transparent:!0,opacity:R.isBossSpot?.2:.08,blending:De,depthWrite:!1}));N.rotation.x=-Math.PI*.5,N.position.set(R.x*se,.03,R.y*se),e.add(N)}const P={stone:m,wood:new be({color:4532505,roughness:.9}),foliageDark:new be({color:1916960,roughness:.85}),foliageLight:new be({color:3105579,roughness:.82}),pine:new be({color:1986143,roughness:.8}),snow:new be({color:15398655,roughness:.55}),roof:new be({color:6035737,roughness:.72,metalness:.15}),windowGlow:new be({color:16707722,emissive:16096779,emissiveIntensity:1.5}),rock:new be({color:i.biome==="atlans_sea"?1461859:i.biome==="snow_village"?6583435:4937059,roughness:.88,metalness:.1}),crystal:new be({color:i.biome==="icarus_sky"?16638023:3718648,emissive:i.biome==="icarus_sky"?16096779:165063,emissiveIntensity:.85,roughness:.15,metalness:.4,transparent:!0,opacity:.88}),kelp:new be({color:1357990,map:Pv(),emissive:889992,emissiveIntensity:.28,roughness:.55,transparent:!0,alphaTest:.15,side:lt}),coralPalette:[new be({color:16007006,emissive:12456508,emissiveIntensity:.35,roughness:.55}),new be({color:16486972,emissive:12730636,emissiveIntensity:.32,roughness:.55}),new be({color:12616956,emissive:8266446,emissiveIntensity:.38,roughness:.55}),new be({color:3003583,emissive:1013358,emissiveIntensity:.4,roughness:.5})]};for(const R of i.obstacles)$v(R,e,P,t,n,y);for(const R of i.portals){const N=new we;N.position.set(R.x*se,0,R.y*se);const I=new C(new ln(1.35,.14,10,28),new be({color:3718648,emissive:165063,emissiveIntensity:1.2,metalness:.8,roughness:.2}));I.position.y=1.65,N.add(I);const B=new C(new Ee(1.18,1.18,3.1,18,1,!0),new Ue({color:6333946,transparent:!0,opacity:.36,blending:De,side:lt,depthWrite:!1}));B.position.y=1.55,N.add(B);const G=new C(new Ze(3.2,3.2),new Ue({map:L,color:3718648,transparent:!0,opacity:.78,blending:De,depthWrite:!1}));G.rotation.x=-Math.PI*.5,G.position.y=.05,N.add(G),e.add(N),s.push(N)}for(const R of i.npcs){const N=Gv(R);N.position.set(R.x*se,0,R.y*se),N.rotation.y=.4,e.add(N);const I=N.getObjectByName("npc_rune");I&&a.push(I)}return{group:e,causticsLayer1:S,causticsLayer2:k,godRays:r,swayProps:t,flames:n,portals:s,npcRunes:a,chaosRings:M,chaosSafeRing:E,templeRelicGroup:b,dispose:()=>{e.traverse(R=>{R instanceof C&&R.geometry?.dispose()})}}}function $v(i,e,t,n,s,a){const r=i.x*se,o=i.y*se,l=i.scale,h=new we;switch(h.position.set(r,0,o),h.rotation.y=i.variant*1.47%(Math.PI*2),i.kind){case"house":{const p=2.6*l,u=2.4*l,d=new C(new je(p,u,p*.9),t.stone);d.position.y=u*.5,d.castShadow=!0,d.receiveShadow=!0,h.add(d);const c=new C(new ze(p*.85,2.1*l,4),t.roof);c.position.y=u+1.05*l,c.rotation.y=Math.PI*.25,c.castShadow=!0,h.add(c);const f=new C(new Ee(.45*l,.52*l,u*1.35,8),t.stone);f.position.set(p*.45,u*.67,p*.35),f.castShadow=!0,h.add(f);const g=new C(new ze(.58*l,1.15*l,8),t.roof);g.position.set(p*.45,u*1.35+.55*l,p*.35),h.add(g);for(const m of[-.55*l,.55*l]){const v=new C(new je(.36*l,.56*l,.08),t.windowGlow);v.position.set(m,u*.56,p*.46),h.add(v)}break}case"tree":{const p=new C(new Ee(.18*l,.32*l,1.9*l,7),t.wood);p.position.y=.95*l,p.castShadow=!0,h.add(p);const u=new we;u.position.y=2*l;const d=[[0,.45,0,1.05,!1],[-.65,.05,.3,.78,!0],[.62,.1,-.25,.82,!1],[.15,.95,.15,.72,!0]];for(const[c,f,g,m,v]of d){const _=new C(new Ht(m*l,1),v?t.foliageLight:t.foliageDark);_.position.set(c*l,f*l,g*l),_.castShadow=!0,u.add(_)}h.add(u),n.push({obj:u,phase:i.x*.05,amp:.045});break}case"pine":{const p=new C(new Ee(.14*l,.22*l,1.1*l,6),t.wood);p.position.y=.55*l,h.add(p);for(let u=0;u<3;u++){const d=(1.1+u*.85)*l,c=(1.15-u*.26)*l,f=new C(new ze(c,1.35*l,7),t.pine);f.position.y=d,f.castShadow=!0,h.add(f);const g=new C(new ze(c*.72,.65*l,7),t.snow);g.position.y=d+.36*l,h.add(g)}break}case"coral":{const p=t.coralPalette[i.variant%t.coralPalette.length],u=new C(new Ht(.72*l,1),t.rock);u.scale.set(1.25,.5,1.15),u.position.y=.22*l,h.add(u);for(let c=0;c<6;c++){const f=c/6*Math.PI*2+.3,g=(.65+c%3*.28)*l,m=new C(new ze(.14*l,g,6),p);m.position.set(Math.cos(f)*.34*l,.28*l+g*.42,Math.sin(f)*.34*l),m.rotation.z=-Math.cos(f)*.46,m.rotation.x=Math.sin(f)*.46,m.castShadow=!0,h.add(m);const v=new C(new Ht(.14*l,0),p);v.position.set(Math.cos(f)*.55*l,.28*l+g*.82,Math.sin(f)*.55*l),h.add(v)}const d=new we;for(let c=0;c<4;c++){const f=new C(new Ze(.72*l,(1.9+c%2*.55)*l),t.kelp);f.position.set((c-1.5)*.24*l,(.95+c%2*.25)*l,(c%2-.5)*.28*l),f.rotation.y=c*.85,d.add(f)}h.add(d),n.push({obj:d,phase:i.x*.04+i.y*.03,amp:.16});break}case"crystal":{for(let p=0;p<3;p++){const u=(1.4+(p===0?.9:0))*l,d=new C(new ze((.32-p*.06)*l,u,5),t.crystal);d.position.set((p-1)*.28*l,u*.45,p%2*.2*l),d.rotation.z=(p-1)*.26,d.castShadow=!0,h.add(d)}break}case"brazier":{const p=new C(new Ee(.42*l,.56*l,1.1*l,6),t.stone);p.position.y=.55*l,p.castShadow=!0,h.add(p);const u=new Gn(new Rn({map:a,color:16739115,blending:De,transparent:!0,opacity:.92,depthWrite:!1}));u.position.y=1.45*l,u.scale.set(1.25*l,1.55*l,1),h.add(u),s.push({sprite:u,phase:i.x*.1});break}case"pillar":case"statue":{const p=(2.4+i.variant%2*.9)*l,u=new C(new Ee(.32*l,.4*l,p,8),t.stone);u.position.y=p*.5,u.castShadow=!0,u.receiveShadow=!0;const d=new C(new je(1*l,.32*l,1*l),t.stone);d.position.y=.16*l,h.add(u,d);break}default:{const p=new C(new Ht(.75*l,1),t.rock);p.scale.set(1.2,.78,1),p.position.y=.42*l,p.castShadow=!0,p.receiveShadow=!0;const u=new C(new Ht(.46*l,0),t.rock);u.position.set(.55*l,.25*l,.28*l),h.add(p,u);break}}e.add(h)}function Vv(i){const e=new we,t=new we;e.add(t);const n=i.bodyStyle==="hydra"||i.bodyStyle==="bahamut"||i.bodyStyle==="dragon_bud"||i.bodyStyle==="drakan"||i.bodyStyle==="phoenix"||i.bodyStyle==="golden_dragon"||i.bodyStyle==="golden_lizard",s=n?Iv():null,a=!!i.isGolden,r=new be({color:new Se(a?"#ffd700":i.colorPrimary),map:s?.map??null,bumpMap:s?.bumpMap??null,bumpScale:n?.12:0,roughness:a?.16:n?.3:i.isBoss?.36:.52,metalness:a?.92:i.bodyStyle==="death_knight"||i.bodyStyle==="skeleton"?.72:n?.38:.25,emissive:new Se(a?"#f59e0b":i.glowColor??"#000000"),emissiveIntensity:a?.42:i.isWorldBoss?.32:i.isBoss?.18:.05}),o=new be({color:new Se(a?"#fef08a":i.colorSecondary),roughness:a?.14:.3,metalness:a?.95:.62,emissive:new Se(a?"#fde047":i.glowColor??i.colorSecondary),emissiveIntensity:a?.65:i.isBoss?.38:.16}),l=new Ue({color:i.isBoss?16707722:16726832}),h={};let p=2;const u=new C(new Ri(.68,.84,28),new Ue({color:15680580,transparent:!0,opacity:.9,side:lt,depthWrite:!1}));if(u.rotation.x=-Math.PI*.5,u.position.y=.05,u.visible=!1,e.add(u),h.targetRing=u,i.isBoss){const d=new C(new Ze(3.8,3.8),new Ue({map:rn(),color:new Se(i.glowColor??"#f97316"),transparent:!0,opacity:.62,blending:De,depthWrite:!1}));d.rotation.x=-Math.PI*.5,d.position.y=.04,e.add(d),h.bossRune=d}switch(i.bodyStyle){case"spider":{p=1.25;const d=new C(new dt(.46,12,10),r);d.position.set(0,.48,-.34),d.scale.set(.95,.82,1.28),d.castShadow=!0,t.add(d);const c=new C(new At(.24,0),o);c.position.set(0,.78,-.34),c.scale.set(.7,.35,1.3),t.add(c);const f=new C(new dt(.28,10,8),r);f.position.set(0,.42,.22),f.castShadow=!0,t.add(f);for(const m of[-1,1]){const v=new C(new dt(.055,6,6),l);v.position.set(m*.11,.49,.44);const _=new C(new ze(.04,.19,5),o);_.position.set(m*.09,.28,.48),_.rotation.x=2.6,t.add(v,_)}const g=[];for(let m of[-1,1])for(let v=0;v<4;v++){const _=new we;_.position.set(m*.24,.42,.18-v*.18),_.rotation.y=m*(.45-v*.32);const x=new C(new Ee(.04,.032,.56,6),r);x.position.set(m*.22,.14,0),x.rotation.z=-m*1.05,x.castShadow=!0;const y=new C(new Ee(.032,.015,.68,6),r);y.position.set(m*.56,-.14,0),y.rotation.z=m*.34,y.castShadow=!0,_.add(x,y),t.add(_),g.push(_)}h.legs=g;break}case"hydra":{const d=i.id==="nine_head_hydra"||i.id==="wb_hydra",c=i.isWorldBoss?1.48:d?1.25:1.08;p=4.2*c,t.scale.setScalar(c);const f=new C(new Ht(1.08,1),r);f.position.y=.72,f.scale.set(1.18,.85,1.05),f.castShadow=!0,t.add(f);for(let y=0;y<8;y++){const M=y/8*Math.PI*2,E=new C(new ze(.24,1.15,5),r);E.position.set(Math.cos(M)*1.15,.38,Math.sin(M)*1.05),E.rotation.z=-Math.cos(M)*1.12,E.rotation.x=Math.sin(M)*1.12,E.castShadow=!0,t.add(E);const b=new C(new ze(.11,.68,4),o);b.position.set(Math.cos(M)*.96,1.12,Math.sin(M)*.88),b.rotation.z=-Math.cos(M)*.62,b.rotation.x=Math.sin(M)*.62,t.add(b)}const g=d?5:3,m=[];for(let y=0;y<g;y++){const M=(y-(g-1)*.5)/Math.max(1,(g-1)*.5),E=y===Math.floor(g/2),b=new we;b.position.set(M*.78,1.24,E?.24:-.05),b.rotation.z=-M*.34,b.rotation.x=.22;const S=new C(new Ee(.24,.32,.95,8),r);S.position.y=.45,S.castShadow=!0,b.add(S);const k=new we;k.position.set(0,.88,0);const L=new C(new Ee(.18,.24,.88,8),r);L.position.y=.42,L.castShadow=!0;const P=new C(new ze(.12,.45,4),o);P.position.set(0,.42,-.22),P.rotation.x=-.9,k.add(L,P),b.add(k);const R=new we;R.position.set(0,.86,.08);const N=new C(new Ht(.26,1),r);N.position.set(0,.14,.08),N.scale.set(.95,.78,1.2),N.castShadow=!0;const I=new C(new ze(.21,.56,6),r);I.position.set(0,.12,.42),I.rotation.x=Math.PI*.5,I.scale.set(1,1,.65);const B=new C(new ze(.15,.48,5),r);B.position.set(0,-.06,.36),B.rotation.x=Math.PI*.58;const G=new C(new Ze(.75,.58),o);G.material=new be({color:new Se(i.colorSecondary),emissive:new Se(i.glowColor??i.colorSecondary),emissiveIntensity:.45,map:Ds(),alphaTest:.1,transparent:!0,side:lt}),G.position.set(0,.2,-.14);const F=new C(new dt(.12,8,8),new Ue({color:d?3718648:16732754}));F.position.set(0,.03,.44),R.add(N,I,B,G,F);for(const j of[-1,1]){const $=new C(new ze(.065,.46,5),o);$.position.set(j*.2,.34,-.04),$.rotation.x=-.65,$.rotation.z=-j*.35;const Y=new C(new dt(.06,6,6),l);Y.position.set(j*.19,.22,.34),R.add($,Y)}k.add(R),t.add(b),m.push({base:b,mid:k,head:R,phase:y*1.35})}h.hydraNecks=m;const v=new we;v.position.set(0,2.75*c,.65);const _=new C(new Ee(.24,.34,1,10,1,!0),new Ue({color:d?2282478:15680580,transparent:!0,opacity:.72,blending:De,side:lt,depthWrite:!1}));_.rotation.x=Math.PI*.5,_.position.z=.5;const x=new C(new Ee(.1,.12,1,8,1,!0),new Ue({color:16777215,transparent:!0,opacity:.95,blending:De,depthWrite:!1}));x.rotation.x=Math.PI*.5,x.position.z=.5,v.add(_,x),v.visible=!1,e.add(v),h.beamGroup=v;break}case"valkyrie":{p=2.45;const d=new be({color:13363446,roughness:.42,metalness:.15}),c=[];let f=t,g=.96,m=0;for(let E=0;E<4;E++){const b=new we;b.position.set(0,E===0?g:-.34,E===0?m:-.14);const S=.24-E*.04,k=.2-E*.04,L=new C(new Ee(S,k,.42,8),r);if(L.position.y=-.18,L.rotation.x=.42,L.castShadow=!0,b.add(L),E===3){const P=new C(new ze(.46,.52,4),o);P.position.set(0,-.42,-.18),P.rotation.x=1.25,P.scale.set(1.25,1,.24),b.add(P)}f.add(b),f=b,c.push(b)}h.tailSegs=c;const v=new C(new Ee(.24,.18,.56,8),o);v.position.y=1.26,v.castShadow=!0,t.add(v);const _=new C(new dt(.17,10,8),d);_.position.y=1.72,t.add(_);const x=new C(new ze(.22,.36,5),o);x.position.set(0,1.92,-.05),x.rotation.x=-.35,t.add(x);const y=new we;y.position.set(.28,1.38,.16);const M=new C(new ln(.55,.032,6,16,Math.PI*1.05),o);M.rotation.y=Math.PI*.5,M.rotation.z=-Math.PI*.52,y.add(M),t.add(y),h.weaponArm=y;break}case"bahamut":{p=1.95;const d=new C(new dt(.52,12,10),r);d.position.set(0,.92,.05),d.scale.set(.86,.72,1.55),d.castShadow=!0,t.add(d);for(let g=0;g<4;g++){const m=new C(new ze(.12,.45-g*.05,4),o);m.position.set(0,1.32-g*.05,.35-g*.28),m.rotation.x=-.4,t.add(m)}const c=new we;c.position.set(0,.92,-.72);const f=new C(new ze(.42,.72,4),o);f.rotation.x=-Math.PI*.5,f.scale.set(.24,1,1.15),f.position.z=-.32,c.add(f),t.add(c),h.tailSegs=[c];for(const g of[-1,1]){const m=new C(new dt(.065,6,6),l);m.position.set(g*.26,1.02,.65),t.add(m)}break}case"dragon_bud":case"drakan":case"phoenix":case"golden_dragon":{const d=i.bodyStyle==="phoenix"?1.55:i.bodyStyle==="golden_dragon"?1.48:i.bodyStyle==="drakan"?1.25:.78;p=2.6*d,t.scale.setScalar(d);const c=new C(new Ee(.28,.34,.95,8),r);c.position.set(0,1.15,0),c.rotation.x=.75,c.castShadow=!0,t.add(c);const f=new C(new ze(.24,.56,6),r);f.position.set(0,1.62,.56),f.rotation.x=Math.PI*.48,t.add(f);for(const _ of[-1,1]){const x=new C(new dt(.055,6,6),l);x.position.set(_*.14,1.68,.66),t.add(x)}const g=_=>{const x=new we;x.position.set(_*.28,1.38,.1);const y=new C(new Ee(.035,.045,1.25,6),o);y.position.set(_*.56,.22,-.08),y.rotation.z=-_*1.18;const M=new C(new ze(.76,1.35,3),new be({color:new Se(i.colorSecondary),emissive:new Se(i.glowColor??i.colorSecondary),emissiveIntensity:i.bodyStyle==="phoenix"?1:.32,roughness:.35,side:lt}));return M.position.set(_*.68,.05,-.14),M.rotation.z=-_*1.45,M.scale.set(.95,1,.12),M.castShadow=!0,x.add(y,M),t.add(x),x};h.leftWing=g(-1),h.rightWing=g(1);const m=new we;m.position.set(0,.85,-.45);const v=new C(new ze(.14,1.1,6),r);v.rotation.x=-1.25,v.position.set(0,-.12,-.48),m.add(v),t.add(m),h.tailSegs=[m];break}case"bc_gate":{p=5.2;const d=new be({color:4470330,roughness:.85,metalness:.2}),c=new be({color:2565930,roughness:.32,metalness:.88,emissive:10033947,emissiveIntensity:.35});for(const v of[-1,1]){const _=new C(new je(1.8,4.8,1.8),d);_.position.set(v*4.5,2.4,0),_.castShadow=!0,_.receiveShadow=!0,t.add(_);const x=new C(new ze(1.3,1.8,4),c);x.position.set(v*4.5,5.5,0),x.rotation.y=Math.PI*.25,t.add(x)}const f=new C(new je(10.6,1.35,1.5),d);f.position.set(0,4.15,0),f.castShadow=!0,t.add(f);const g=new C(new je(7.2,3.6,.55),r);g.position.set(0,1.8,0),g.castShadow=!0,t.add(g);for(let v=-3;v<=3;v++){const _=new C(new je(.18,3.5,.72),c);_.position.set(v*1,1.8,0),t.add(_)}const m=new C(new ln(.95,.14,8,20),o);m.position.set(0,2,.38),t.add(m);break}case"bc_statue":{p=5;const d=new be({color:3718648,emissive:165063,emissiveIntensity:.95,roughness:.12,metalness:.45,transparent:!0,opacity:.86}),c=new be({color:16707722,emissive:16436245,emissiveIntensity:1.5,roughness:.12,metalness:.92}),f=new C(new Ee(1.4,1.75,.9,8),o);f.position.y=.45,t.add(f);const g=new C(new At(1.35,0),d);g.scale.set(.95,2.2,.95),g.position.y=2.65,g.castShadow=!0,t.add(g);const m=new C(new je(.22,2.1,.1),c);m.position.y=2.65;const v=new C(new je(.85,.16,.16),c);v.position.y=1.95,t.add(m,v);for(const _ of[-1,1]){const x=new C(new ze(.75,2.4,4),d);x.position.set(_*1.45,2.85,-.2),x.rotation.z=-_*.65,x.scale.set(.65,1,.25),t.add(x)}break}case"ice_golem":{p=2.65*1.78,t.scale.setScalar(1.78);const c=new be({color:8246268,emissive:959977,emissiveIntensity:.72,roughness:.15,metalness:.35}),f=[];for(const y of[-1,1]){const M=new we;M.position.set(y*.32,.92,0);const E=new C(new Ht(.32,0),r);E.scale.set(.75,1.45,.8),E.position.y=-.45,E.castShadow=!0,M.add(E),t.add(M),f.push(M)}h.legs=f;const g=new C(new Ht(.68,1),r);g.position.y=1.42,g.scale.set(1.22,1.15,.92),g.castShadow=!0,t.add(g);const m=new C(new At(.26,0),new Ue({color:14742270}));m.position.set(0,1.44,.56),t.add(m);for(const y of[-1,1]){const M=new C(new ze(.34,.95,5),c);M.position.set(y*.78,1.85,0),M.rotation.z=-y*.45,M.castShadow=!0,t.add(M)}const v=new C(new At(.32,0),c);v.position.y=2.12,t.add(v);for(const y of[-1,1]){const M=new C(new dt(.06,6,6),l);M.position.set(y*.12,2.14,.25),t.add(M)}const _=new we;_.position.set(0,2.4,.7);const x=new C(new Ee(.28,.42,1,10,1,!0),new Ue({color:3718648,transparent:!0,opacity:.78,blending:De,side:lt,depthWrite:!1}));x.rotation.x=Math.PI*.5,x.position.z=.5,_.add(x),_.visible=!1,e.add(_),h.beamGroup=_;break}case"kundun":{p=2.75*1.9,t.scale.setScalar(1.9);const c=new be({color:16436245,emissive:14251782,emissiveIntensity:.65,metalness:.9,roughness:.2}),f=new C(new ze(.62,1.45,8),r);f.position.y=.85,f.castShadow=!0,t.add(f);const g=new C(new Ee(.46,.34,.78,8),r);g.position.y=1.56,g.castShadow=!0,t.add(g);for(const S of[-1,1]){const k=new C(new Ht(.28,0),c);k.position.set(S*.56,1.84,0),t.add(k)}const m=new C(new Ht(.26,1),r);m.position.y=2.15,t.add(m);for(const S of[-1,1]){const k=new C(new ze(.08,.62,5),c);k.position.set(S*.24,2.46,0),k.rotation.z=-S*.55;const L=new C(new dt(.055,6,6),l);L.position.set(S*.1,2.18,.22),t.add(k,L)}const v=S=>{const k=new we;k.position.set(S*.36,1.72,-.22);const L=new C(new ze(.95,1.85,3),new be({color:8330525,emissive:15680580,emissiveIntensity:.55,roughness:.3,side:lt}));return L.position.set(S*.78,.12,-.14),L.rotation.z=-S*1.38,L.scale.set(1,1,.12),k.add(L),t.add(k),k};h.leftWing=v(-1),h.rightWing=v(1);const _=new we;_.position.set(.58,1.65,.12);const x=new C(new Ee(.045,.055,2.2,6),c);x.position.set(0,.1,.22),x.rotation.x=.35;const y=new C(new At(.22,0),new Ue({color:15680580}));y.position.set(0,1.15,.58),_.add(x,y),t.add(_),h.weaponArm=_;const M=new we;M.position.set(0,2.6,.75);const E=new C(new Ee(.32,.45,1,10,1,!0),new Ue({color:15680580,transparent:!0,opacity:.78,blending:De,side:lt,depthWrite:!1}));E.rotation.x=Math.PI*.5,E.position.z=.5;const b=new C(new Ee(.12,.16,1,8,1,!0),new Ue({color:16638023,transparent:!0,opacity:.95,blending:De,depthWrite:!1}));b.rotation.x=Math.PI*.5,b.position.z=.5,M.add(E,b),M.visible=!1,e.add(M),h.beamGroup=M;break}default:{const d=i.bodyStyle==="golden_titan"?1.56:i.bodyStyle==="golden_lizard"?1.48:i.bodyStyle==="golden_goblin"?1.18:i.isBoss?1.42:i.bodyStyle==="death_knight"||i.bodyStyle==="yeti"?1.15:.96;p=2.45*d,t.scale.setScalar(d);const c=[];for(const x of[-1,1]){const y=new we;y.position.set(x*.2,.85,0);const M=new C(new Ee(.12,.09,.82,7),r);M.position.y=-.41,M.castShadow=!0,y.add(M),t.add(y),c.push(y)}h.legs=c;const f=new C(new Ee(.38,.25,.72,8),r);f.position.y=1.24,f.scale.set(1.12,1,.82),f.castShadow=!0,t.add(f);for(const x of[-1,1]){const y=new C(new Ht(.22,0),o);y.position.set(x*.46,1.5,0),y.castShadow=!0,t.add(y)}const g=new C(new Ht(.22,1),r);g.position.y=1.82,g.castShadow=!0,t.add(g);for(const x of[-1,1]){const y=new C(new dt(.045,6,6),l);if(y.position.set(x*.09,1.85,.19),t.add(y),i.bodyStyle==="bull"||i.bodyStyle==="balrog"||i.bodyStyle==="gorgon"||i.bodyStyle==="death_knight"){const M=new C(new ze(.06,.38,5),o);M.position.set(x*.2,2.02,.04),M.rotation.z=-x*.55,M.rotation.x=.25,t.add(M)}}const m=new we;m.position.set(.48,1.44,.08);const v=new C(new Ee(.038,.042,1.35,6),o);v.position.set(0,-.15,.28),v.rotation.x=.95;const _=new C(new je(.18,.54,.06),o);_.position.set(0,.28,.72),_.rotation.x=.95,m.add(v,_),t.add(m),h.weaponArm=m;break}}if(i.isBoss||i.isGolden){const d=new Gn(new Rn({map:mi(),color:new Se(i.isGolden?"#facc15":i.glowColor??"#f97316"),transparent:!0,opacity:i.isGolden?.65:i.isWorldBoss?.58:.42,blending:De,depthWrite:!1}));d.position.y=p*.48;const c=i.isWorldBoss?4.8:i.isGolden?4:3.2;d.scale.set(c,c,1),t.add(d)}return{group:e,body:t,primaryMat:r,secondaryMat:o,baseEmissiveHex:new Se(i.isGolden?"#f59e0b":i.glowColor??"#000000").getHex(),baseEmissiveInt:i.isGolden?.44:i.isWorldBoss?.34:i.isBoss?.28:.06,animParts:h,heightOffset:p}}function Xv(i,e,t,n,s,a,r,o,l,h){if(i.animParts.targetRing&&(i.animParts.targetRing.visible=r&&a===0),i.animParts.bossRune&&(i.animParts.bossRune.rotation.z=-e*1.1),s>0?(i.primaryMat.emissive.setHex(16347926),i.primaryMat.emissiveIntensity=.72,i.body.position.z=-.18*(s/.16)):(i.primaryMat.emissive.setHex(i.baseEmissiveHex),i.primaryMat.emissiveIntensity=i.baseEmissiveInt,i.body.position.z=0),a>0){i.body.rotation.x=-a*1.45,i.body.position.y=-a*.45;const p=Math.max(.01,1-Math.max(0,(a-.55)/.45));i.body.scale.y=p,i.animParts.beamGroup&&(i.animParts.beamGroup.visible=!1);return}else i.body.rotation.x=0,i.body.position.y=0;if(i.animParts.legs){const p=n?.58:.08;for(let u=0;u<i.animParts.legs.length;u++)i.animParts.legs[u].rotation.x=Math.sin(t+u*Math.PI*.5)*p}if(i.animParts.leftWing&&i.animParts.rightWing){const p=Math.sin(e*8.5+t*.3)*.52;i.animParts.leftWing.rotation.z=p,i.animParts.rightWing.rotation.z=-p,i.body.position.y=.25+Math.sin(e*4.5)*.18}if(i.animParts.tailSegs)for(let p=0;p<i.animParts.tailSegs.length;p++)i.animParts.tailSegs[p].rotation.y=Math.sin(e*5.2-p*.8)*.28;if(i.animParts.hydraNecks)for(const p of i.animParts.hydraNecks)p.base.rotation.x=.22+Math.sin(e*2.6+p.phase)*.16,p.mid.rotation.x=Math.sin(e*3.2+p.phase)*.22,p.mid.rotation.z=Math.cos(e*2.4+p.phase)*.18,p.head.rotation.x=o>0?-.15:Math.sin(e*3.8+p.phase)*.14;if(i.animParts.weaponArm&&(i.animParts.weaponArm.rotation.x=n?Math.sin(t)*.45:Math.sin(e*2.5)*.12),i.animParts.beamGroup)if(o>0){const p=Math.max(1.2,Math.hypot(l,h));i.animParts.beamGroup.visible=!0,i.animParts.beamGroup.scale.set(.75+Math.sin(e*45)*.25,.75+Math.sin(e*45)*.25,p),i.animParts.beamGroup.rotation.set(.28,0,0)}else i.animParts.beamGroup.visible=!1}class Yv{group=new we;dropMap=new Map;projectileMeshes=[];particleSprites=[];slashArcs=[];ringMeshes=[];pillarMeshes=[];shardMeshes=[];dropCrystalGeo=new At(.24,0);dropCoinGeo=new Ee(.22,.22,.08,10);dropBeamGeo=new Ee(.18,.32,6.2,10,1,!0);dropRuneGeo=new Ze(1.4,1.4);constructor(){const e=mi(),t=rn(),n=new dt(.22,8,8),s=new dt(.14,6,6),a=new ln(.75,.11,6,16,Math.PI*.85),r=new ze(.11,.95,5);for(let d=0;d<60;d++){const c=new we,f=new Ue({color:16777215,transparent:!0,opacity:.95,blending:De,depthWrite:!1}),g=new C(n,f);g.name="orb";const m=new C(s,f);m.position.z=-.35,m.name="tail1";const v=new C(s,f);v.position.z=-.68,v.scale.setScalar(.7),v.name="tail2";const _=new C(a,f);_.rotation.x=Math.PI*.5,_.rotation.z=-Math.PI*.42,_.name="crescent";const x=new C(r,f);x.rotation.x=Math.PI*.5,x.name="arrow";const y=new Gn(new Rn({map:e,color:16777215,blending:De,transparent:!0,opacity:.85,depthWrite:!1}));y.scale.set(.9,.9,1),y.name="glow",c.add(g,m,v,_,x,y),c.visible=!1,this.projectileMeshes.push(c),this.group.add(c)}for(let d=0;d<180;d++){const c=new Gn(new Rn({map:e,color:16777215,transparent:!0,opacity:1,blending:De,depthWrite:!1}));c.visible=!1,this.particleSprites.push(c),this.group.add(c)}const o=Lv(),l=new Ze(2.4,2.4);for(let d=0;d<18;d++){const c=new C(l,new Ue({map:o,color:16347926,transparent:!0,opacity:.92,blending:De,side:lt,depthWrite:!1}));c.rotation.x=-Math.PI*.5,c.visible=!1,this.slashArcs.push(c),this.group.add(c)}const h=new Ze(2,2);for(let d=0;d<20;d++){const c=new C(h,new Ue({map:t,color:16638023,transparent:!0,opacity:.85,blending:De,depthWrite:!1}));c.rotation.x=-Math.PI*.5,c.visible=!1,this.ringMeshes.push(c),this.group.add(c)}const p=new Ee(.65,.85,7.5,16,1,!0);for(let d=0;d<8;d++){const c=new C(p,new Ue({color:16638023,transparent:!0,opacity:.55,blending:De,side:lt,depthWrite:!1}));c.visible=!1,this.pillarMeshes.push(c),this.group.add(c)}const u=new ze(.18,1.05,5);for(let d=0;d<28;d++){const c=new C(u,new Ue({color:8246268,transparent:!0,opacity:.9,blending:De,depthWrite:!1}));c.rotation.x=Math.PI,c.visible=!1,this.shardMeshes.push(c),this.group.add(c)}}sync(e){this.syncDrops(e.drops,e.worldTime),this.syncProjectiles(e),this.syncParticles(e)}syncDrops(e,t){const n=new Set,s=rn();for(let a=0;a<e.length;a++){const r=e[a];n.add(r.id);let o=this.dropMap.get(r.id);if(!o){const l=new we,h=!!r.zen,p=new C(h?this.dropCoinGeo:this.dropCrystalGeo,new be({color:new Se(r.beamColor),emissive:new Se(r.beamColor),emissiveIntensity:h?.55:1.15,metalness:.85,roughness:.18}));p.position.y=.32,l.add(p);let u,d;r.beamStrength>.25&&(u=new C(this.dropBeamGeo,new Ue({color:new Se(r.beamColor),transparent:!0,opacity:Math.min(.62,.24+r.beamStrength*.18),blending:De,side:lt,depthWrite:!1})),u.position.y=3.1,u.scale.set(.65+r.beamStrength*.25,.6+r.beamStrength*.35,.65+r.beamStrength*.25),l.add(u),d=new C(this.dropRuneGeo,new Ue({map:s,color:new Se(r.beamColor),transparent:!0,opacity:.65,blending:De,depthWrite:!1})),d.rotation.x=-Math.PI*.5,d.position.y=.05,l.add(d)),l.position.set(r.x*se,0,r.y*se),this.group.add(l),o={group:l,crystal:p,beam:u,rune:d},this.dropMap.set(r.id,o)}if(o.crystal.rotation.y=t*2.6+r.id,o.crystal.position.y=.32+Math.sin(t*4.5+r.id)*.1,o.rune&&(o.rune.rotation.z=t*1.8),o.beam){const l=.85+.2*Math.sin(t*6+r.id);o.beam.material.opacity=Math.min(.65,.24+r.beamStrength*.18)*l}}for(const[a,r]of this.dropMap.entries())n.has(a)||(this.group.remove(r.group),this.dropMap.delete(a))}syncProjectiles(e){const t=e.projectiles.items;for(let n=0;n<this.projectileMeshes.length;n++){const s=t[n],a=this.projectileMeshes[n];if(!s||!s.active){a.visible=!1;continue}a.visible=!0,a.position.set(s.x*se,1.15,s.y*se),a.rotation.y=Math.PI*.5-s.angle;const r=a.getObjectByName("orb"),o=a.getObjectByName("tail1"),l=a.getObjectByName("tail2"),h=a.getObjectByName("crescent"),p=a.getObjectByName("arrow"),u=a.getObjectByName("glow");r.material.color.set(s.color),u.material.color.set(s.accentColor);const c=s.style==="crescent",f=s.style==="arrow",g=s.style==="evil_spirit";h.visible=c,p.visible=f,r.visible=!c&&!f,o.visible=g||s.style==="fire_chain",l.visible=g,g&&(o.position.x=Math.sin(s.age*24)*.18,l.position.x=Math.sin(s.age*24-1.2)*.24)}}syncParticles(e){const t=e.particles.items;let n=0,s=0,a=0,r=0,o=0;for(let l=0;l<t.length;l++){const h=t[l];if(!h.active)continue;const p=h.age/h.maxAge,u=h.size+(h.endSize-h.size)*p,d=h.x*se,c=h.y*se;if(h.kind==="slash_arc"&&s<this.slashArcs.length){const f=this.slashArcs[s++];f.visible=!0,f.position.set(d,1.05,c);const g=Math.max(.4,u*se);f.scale.set(g,g,1),f.rotation.z=h.angle;const m=f.material;m.color.set(h.color),m.opacity=Math.max(0,h.alpha*.92)}else if(h.kind==="ring"&&a<this.ringMeshes.length){const f=this.ringMeshes[a++];f.visible=!0,f.position.set(d,.08,c);const g=Math.max(.3,u*se);f.scale.set(g,g,1),f.rotation.z=h.age*3.2;const m=f.material;m.color.set(h.color),m.opacity=Math.max(0,h.alpha*.85)}else if(h.kind==="pillar"&&r<this.pillarMeshes.length){const f=this.pillarMeshes[r++];f.visible=!0,f.position.set(d,3.6,c);const g=Math.max(.4,u*se*.7);f.scale.set(g,1,g),f.rotation.y=h.age*3;const m=f.material;m.color.set(h.color),m.opacity=Math.max(0,h.alpha*.62)}else if(h.kind==="shard"&&o<this.shardMeshes.length){const f=this.shardMeshes[o++];f.visible=!0;const g=Math.max(.3,(1-p)*5.2);f.position.set(d,g,c);const m=f.material;m.color.set(h.color),m.opacity=Math.max(0,h.alpha*.92)}else if(n<this.particleSprites.length){const f=this.particleSprites[n++];f.visible=!0;const g=h.kind==="bubble"?.35+p*3.8:.95+(1-p)*.55;f.position.set(d,g,c);const m=Math.max(.14,u*se*2.4);f.scale.set(m,m,1);const v=f.material;v.color.set(h.color.startsWith("rgba")?"#a5f3fc":h.color),v.opacity=Math.max(0,h.alpha*(h.kind==="bubble"?.65:.92))}}for(let l=n;l<this.particleSprites.length;l++)this.particleSprites[l].visible=!1;for(let l=s;l<this.slashArcs.length;l++)this.slashArcs[l].visible=!1;for(let l=a;l<this.ringMeshes.length;l++)this.ringMeshes[l].visible=!1;for(let l=r;l<this.pillarMeshes.length;l++)this.pillarMeshes[l].visible=!1;for(let l=o;l<this.shardMeshes.length;l++)this.shardMeshes[l].visible=!1}clearDrops(){for(const e of this.dropMap.values())this.group.remove(e.group);this.dropMap.clear()}}class Kv{renderer;scene=new hu;camera;dirLight=new Lu(16768936,2.15);hemiLight=new Ru(8959128,1779224,.95);heroRig=new Lc;vfx=new Yv;monsterRigs=new Map;simHeroRigs=new Map;moveMarker;raycaster=new Du;groundPlane=new jn(new z(0,1,0),0);ndc=new Ge;hitPoint=new z;projVec=new z;env=null;currentMapId=null;constructor(e){this.renderer=new Rg({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.toneMapping=Ho,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Yc,this.renderer.outputColorSpace=Pt,this.camera=new _n(40,390/844,.5,160),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(1024,1024),this.dirLight.shadow.camera.near=2,this.dirLight.shadow.camera.far=65;const t=20;this.dirLight.shadow.camera.left=-t,this.dirLight.shadow.camera.right=t,this.dirLight.shadow.camera.top=t,this.dirLight.shadow.camera.bottom=-t,this.dirLight.shadow.bias=-8e-4,this.scene.add(this.hemiLight),this.scene.add(this.dirLight),this.scene.add(this.dirLight.target),this.scene.add(this.heroRig.group),this.scene.add(this.vfx.group),this.moveMarker=new C(new Ri(.45,.62,24),new Ue({color:16638023,transparent:!0,opacity:.85,side:lt,blending:De,depthWrite:!1})),this.moveMarker.rotation.x=-Math.PI*.5,this.moveMarker.position.y=.06,this.moveMarker.visible=!1,this.scene.add(this.moveMarker)}resize(e,t,n){this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=Math.max(.2,e/Math.max(1,t)),this.camera.updateProjectionMatrix()}screenToWorld(e,t,n,s){return this.ndc.set(e/n*2-1,-(t/s)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPoint)?{x:this.hitPoint.x/se,y:this.hitPoint.z/se}:null}ensureMapScene(e){if(!(this.currentMapId===e.map.id&&this.env)){this.env&&(this.scene.remove(this.env.group),this.env.dispose());for(const t of this.monsterRigs.values())this.scene.remove(t.group);this.monsterRigs.clear(),this.vfx.clearDrops(),this.currentMapId=e.map.id,qv(this.scene,this.dirLight,this.hemiLight,e.map),this.env=Wv(e.map),this.scene.add(this.env.group)}}render(e,t,n,s){this.ensureMapScene(s);const a=s.quality.getProfile();this.renderer.shadowMap.enabled=a.tier!=="low";const r=s.worldTime,o=s.player.x*se,l=s.player.y*se,h=s.cameraX*se,p=s.cameraY*se,u=n>t,d=u?10.5:12.2,c=u?15.8:14.2,f=u?13.8:13.2;if(this.camera.position.set(h+d,c,p+f),this.camera.lookAt(h,.95,p+(u?.8:.2)),this.dirLight.position.set(h+12,24,p+10),this.dirLight.target.position.set(h,0,p),this.dirLight.target.updateMatrixWorld(),this.heroRig.syncAppearance(s.player),this.heroRig.group.position.set(o,0,l),this.heroRig.group.rotation.y=Math.PI*.5-s.playerFacing,this.heroRig.animate(r,s.playerMoving,s.playerAnimPhase,s.playerAttackAnim,s.playerHitFlash,s.activeBuffs.length>0,s.map.id==="icarus"),s.moveTarget){this.moveMarker.visible=!0,this.moveMarker.position.set(s.moveTarget.x*se,.07,s.moveTarget.y*se);const x=.85+Math.sin(r*9)*.15;this.moveMarker.scale.setScalar(x)}else this.moveMarker.visible=!1;if(this.env){if(this.env.causticsLayer1&&this.env.causticsLayer2){const x=a.enableCaustics;if(this.env.causticsLayer1.visible=x,this.env.causticsLayer2.visible=x,x){const y=this.env.causticsLayer1.material,M=this.env.causticsLayer2.material;y.map&&(y.map.offset.x=r*.045%1,y.map.offset.y=r*.032%1),M.map&&(M.map.offset.x=-r*.035%1,M.map.offset.y=r*.048%1)}}for(let x=0;x<this.env.godRays.length;x++){const y=this.env.godRays[x];y.visible=a.enableCaustics,y.material.opacity=.075+Math.sin(r*1.4+x)*.025}for(let x=0;x<this.env.swayProps.length;x++){const y=this.env.swayProps[x];y.obj.rotation.z=Math.sin(r*2.2+y.phase)*y.amp}for(let x=0;x<this.env.flames.length;x++){const y=this.env.flames[x],M=.88+Math.sin(r*15+y.phase)*.14;y.sprite.scale.set(1.15*M,1.45*M,1),y.light&&(y.light.intensity=3.8*M)}for(let x=0;x<this.env.portals.length;x++){const y=this.env.portals[x];y.children[0].rotation.z=r*1.6,y.children[2].rotation.z=-r*1.4}for(let x=0;x<this.env.npcRunes.length;x++)this.env.npcRunes[x].rotation.z=r*.9;if(this.env.chaosRings&&s.chaosCastle){const x=s.chaosCastle,y=.5+.5*Math.sin(r*14);for(const M of this.env.chaosRings){const E=x.ringStates[M.ringIndex],b=x.ringFallProgress[M.ringIndex];if(E==="warning")M.material.emissive.setHex(15680580),M.material.emissiveIntensity=.45+y*1.15,M.group.position.y=Math.sin(r*32)*.04;else if(E==="collapsed"){M.material.emissive.setHex(10033947),M.material.emissiveIntensity=Math.max(0,.7*(1-b)),M.group.visible=b<.99,M.group.position.y=-b*b*11.5;for(let S=0;S<M.segments.length;S++){const k=M.segments[S];k.mesh.rotation.x=b*(S%2===0?.85:-.65)}}else M.material.emissive.setHex(0),M.material.emissiveIntensity=0,M.group.position.y=0,M.group.visible=!0}if(this.env.chaosSafeRing){this.env.chaosSafeRing.scale.setScalar(x.safeRadius*se);const M=this.env.chaosSafeRing.material;x.warningRingIndex!==null?(M.color.setHex(15680580),M.opacity=.55+y*.45):(M.color.setHex(16347926),M.opacity=.72)}}if(this.env.templeRelicGroup&&s.illusionTemple){const x=s.illusionTemple.relic;if(this.env.templeRelicGroup.visible=x.status!=="respawning",this.env.templeRelicGroup.visible){const y=x.status==="carried"?3.15:1.45+Math.sin(r*4)*.28;this.env.templeRelicGroup.position.set(x.x*se,y,x.y*se),this.env.templeRelicGroup.rotation.y=r*2.2}}}const g=new Set,m=x=>{g.add(x.id);let y=this.simHeroRigs.get(x.id);y||(y=new Lc,this.simHeroRigs.set(x.id,y),this.scene.add(y.group)),y.group.visible=!0,y.syncSimulatedHero({classId:x.classId,enhanceLevel:x.enhanceLevel,hasWings:x.hasWings,teamRingColor:x.teamRingColor,armorTint:x.armorTint}),y.group.position.set(x.x*se,x.yOffset??0,x.y*se),y.group.rotation.y=Math.PI*.5-x.facing,y.animate(r,x.moving,x.animPhase,x.attackAnim,x.hitFlash,!1,s.map.id==="icarus")};for(const x of s.aiParty)m({id:`party_${x.id}`,classId:x.classId,enhanceLevel:x.enhanceVisual,hasWings:x.hasWings,teamRingColor:"#38bdf8",x:x.x,y:x.y,facing:x.facing,moving:x.moving,animPhase:x.animPhase,attackAnim:x.attackAnim,hitFlash:x.hitFlash});if(s.chaosCastle)for(const x of s.chaosCastle.aiFighters)!x.alive&&(!x.eliminatedByFall||x.fallDepth>=13)||m({id:`cc_${x.id}`,classId:x.classId,enhanceLevel:9,hasWings:!0,teamRingColor:"#f97316",x:x.x,y:x.y,yOffset:-x.fallDepth,facing:x.facing,moving:x.moving,animPhase:x.animPhase,attackAnim:x.attackAnim,hitFlash:x.hitFlash});if(s.illusionTemple)for(const x of s.illusionTemple.fighters)x.isPlayerControlled||!x.alive||m({id:`it_${x.id}`,classId:x.classId,enhanceLevel:9,hasWings:!0,teamRingColor:x.team==="blue"?"#38bdf8":"#ef4444",armorTint:x.team==="blue"?"#1d4ed8":"#b91c1c",x:x.x,y:x.y,facing:x.facing,moving:x.moving,animPhase:x.animPhase,attackAnim:x.attackAnim,hitFlash:x.hitFlash});for(const[x,y]of this.simHeroRigs)g.has(x)||(y.group.visible=!1);const v=980*980,_=new Set;for(let x=0;x<s.monsters.length;x++){const y=s.monsters[x];_.add(y.id);let M=this.monsterRigs.get(y.id);M||(M=Vv(y.template),this.monsterRigs.set(y.id,M),this.scene.add(M.group));const E=y.x-s.cameraX,b=y.y-s.cameraY,S=(y.alive||y.deathAnim>0&&y.deathAnim<1)&&E*E+b*b<v;if(M.group.visible=S,!S)continue;M.group.position.set(y.x*se,0,y.y*se),M.group.rotation.y=Math.PI*.5-y.facing;const k=Math.hypot(y.vx,y.vy)>2,L=(y.beamTargetX-y.x)*se,P=(y.beamTargetY-y.y)*se;Xv(M,r,y.animPhase,k,y.hitFlash,y.deathAnim,y.id===s.targetMonsterId,y.beamTimer,L,P)}if(this.monsterRigs.size>_.size)for(const[x,y]of this.monsterRigs)_.has(x)||(this.scene.remove(y.group),this.monsterRigs.delete(x));this.vfx.sync(s),this.renderer.render(this.scene,this.camera),e&&this.renderProjectedOverlay(e,t,n,s)}projectToScreen(e,t,n,s,a){if(this.projVec.set(e,t,n).project(this.camera),this.projVec.z<-1||this.projVec.z>1)return null;const r=(this.projVec.x*.5+.5)*s,o=(-this.projVec.y*.5+.5)*a;return r<-80||r>s+80||o<-60||o>a+60?null:{x:r,y:o}}renderProjectedOverlay(e,t,n,s){e.clearRect(0,0,t,n),e.textAlign="center";const a=s.player,r=ti(s.phase4.pkSim.pkScore),o=Math.max(a.equipment.armor?.enhanceLevel??0,a.equipment.mainHand?.enhanceLevel??0,a.equipment.helm?.enhanceLevel??0),l=this.projectToScreen(a.x*se,2.55,a.y*se,t,n);if(l){const p=o>=7?` [+${o}]`:"",u=r.score!==0?`[${r.shortTag}] `:"",d=s.phase4.guild?`<${s.phase4.guild.name}> `:"",c=`${u}${d}${a.name} Lv.${a.level}${p}`;e.font="bold 11.5px system-ui, sans-serif",e.lineWidth=3.2,e.strokeStyle="rgba(0, 0, 0, 0.9)",e.strokeText(c,l.x,l.y),e.fillStyle=r.score!==0?r.nameColor:o>=10?"#fde047":"#f8fafc",e.fillText(c,l.x,l.y)}for(const p of s.aiParty){const u=this.projectToScreen(p.x*se,2.55,p.y*se,t,n);if(!u)continue;e.font="bold 10.5px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0, 0, 0, 0.92)";const d=`[AI隊友] ${p.name}`;e.strokeText(d,u.x,u.y),e.fillStyle="#7dd3fc",e.fillText(d,u.x,u.y)}if(s.chaosCastle)for(const p of s.chaosCastle.aiFighters){if(!p.alive)continue;const u=this.projectToScreen(p.x*se,2.65,p.y*se,t,n);if(!u)continue;const d=Math.max(0,Math.min(1,p.hp/p.maxHp));e.fillStyle="rgba(4, 6, 12, 0.86)",e.fillRect(u.x-24,u.y,48,5),e.fillStyle="#f97316",e.fillRect(u.x-23,u.y+1,46*d,3),e.font="bold 10.5px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,0.92)",e.strokeText(p.name,u.x,u.y-5),e.fillStyle="#fdba74",e.fillText(p.name,u.x,u.y-5)}if(s.illusionTemple){const p=s.illusionTemple,u=(d,c,f,g)=>{const m=this.projectToScreen(d*se,3.6,c*se,t,n);m&&(e.font="bold 11.5px system-ui, sans-serif",e.lineWidth=3.2,e.strokeStyle="rgba(0,0,0,0.92)",e.strokeText(f,m.x,m.y),e.fillStyle=g,e.fillText(f,m.x,m.y))};if(u(yn.x,yn.y,`🛡️ 聖光藍方祭壇 (${p.blueScore}分)`,"#7dd3fc"),u(_i.x,_i.y,`🔥 暗影紅方祭壇 (${p.redScore}分)`,"#fda4af"),p.relic.status!=="respawning"){const d=this.projectToScreen(p.relic.x*se,p.relic.status==="carried"?4.1:2.5,p.relic.y*se,t,n);if(d){e.font="bold 12px system-ui, sans-serif",e.lineWidth=3.5,e.strokeStyle="rgba(0,0,0,0.95)";const c=p.relic.status==="carried"?"👑 持有聖物中！":"👑 黃金聖物（搶奪！）";e.strokeText(c,d.x,d.y),e.fillStyle="#fde047",e.fillText(c,d.x,d.y)}}for(const d of p.fighters){if(d.isPlayerControlled||!d.alive)continue;const c=this.projectToScreen(d.x*se,2.65,d.y*se,t,n);if(!c)continue;const f=Math.max(0,Math.min(1,d.hp/d.maxHp));e.fillStyle="rgba(4, 6, 12, 0.86)",e.fillRect(c.x-24,c.y,48,5),e.fillStyle=d.team==="blue"?"#38bdf8":"#ef4444",e.fillRect(c.x-23,c.y+1,46*f,3),e.font="bold 10.5px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,0.92)";const m=`${d.team==="blue"?"[藍方AI] ":"[紅方AI] "}${d.name.replace(" [本機模擬]","")}`;e.strokeText(m,c.x,c.y-5),e.fillStyle=d.team==="blue"?"#bae6fd":"#fecaca",e.fillText(m,c.x,c.y-5)}}for(const p of s.map.npcs){const u=this.projectToScreen(p.x*se,2.5,p.y*se,t,n);u&&(e.font="bold 11px system-ui, sans-serif",e.lineWidth=3,e.strokeStyle="rgba(0,0,0,0.9)",e.strokeText(p.name,u.x,u.y-12),e.fillStyle="#fef08a",e.fillText(p.name,u.x,u.y-12),e.font="10px system-ui, sans-serif",e.strokeText(p.title,u.x,u.y),e.fillStyle="#cbd5e1",e.fillText(p.title,u.x,u.y))}for(const p of s.map.portals){const u=this.projectToScreen(p.x*se,3.2,p.y*se,t,n);if(!u)continue;e.font="bold 11px system-ui, sans-serif";const d=e.measureText(p.label).width+14;e.fillStyle="rgba(6, 12, 24, 0.8)",e.strokeStyle="rgba(56, 189, 248, 0.75)",e.lineWidth=1,e.beginPath(),e.roundRect(u.x-d*.5,u.y-14,d,18,5),e.fill(),e.stroke(),e.fillStyle="#bae6fd",e.fillText(p.label,u.x,u.y-1)}for(let p=0;p<s.monsters.length;p++){const u=s.monsters[p];if(!u.alive)continue;const d=this.monsterRigs.get(u.id);if(!d||!d.group.visible)continue;const c=this.projectToScreen(u.x*se,d.heightOffset+.3,u.y*se,t,n);if(!c)continue;const f=u.id===s.targetMonsterId,g=!!(u.template.isBoss||u.template.isGolden||u.template.isWorldBoss||u.template.isObjective),m=f||g||u.aggroed,v=u.template.isWorldBoss||u.template.isObjective?88:u.template.isBoss?68:40,_=Math.max(0,Math.min(1,u.hp/u.maxHp));if(e.fillStyle="rgba(4, 6, 12, 0.86)",e.fillRect(c.x-v*.5,c.y,v,g?6:5),e.fillStyle=u.template.isGolden?"#facc15":u.template.isWorldBoss?"#f43f5e":u.template.isObjective==="bc_statue"?"#38bdf8":u.template.isBoss?"#f59e0b":"#ef4444",e.fillRect(c.x-v*.5+1,c.y+1,(v-2)*_,g?4:3),m){e.font=g?"bold 12px system-ui, sans-serif":"10.5px system-ui, sans-serif",e.lineWidth=3.2,e.strokeStyle="rgba(0,0,0,0.92)";const x=u.template.isWorldBoss?"☠ 世界BOSS ":u.template.isGolden?"★ ":u.template.isObjective==="bc_gate"?"🛡 ":u.template.isObjective==="bc_statue"?"💎 ":u.template.isBoss?"👑 ":"",y=u.invulnerable?" [封印中]":"",M=u.template.isObjective?"":` Lv.${u.template.level}`,E=`${x}${u.template.name}${M}${y}`;e.strokeText(E,c.x,c.y-6),e.fillStyle=u.template.isGolden?"#fef08a":u.template.isWorldBoss?"#fda4af":u.template.isObjective==="bc_statue"?"#7dd3fc":u.template.isBoss?"#fde047":"#f8fafc",e.fillText(E,c.x,c.y-6)}}for(let p=0;p<s.drops.length;p++){const u=s.drops[p],d=this.projectToScreen(u.x*se,.85,u.y*se,t,n);if(!d)continue;e.font=u.beamStrength>=2?"bold 11px system-ui, sans-serif":"10px system-ui, sans-serif";const c=e.measureText(u.label).width+10;e.fillStyle="rgba(6, 9, 18, 0.82)",e.beginPath(),e.roundRect(d.x-c*.5,d.y-11,c,16,4),e.fill(),e.fillStyle=u.item?.excellentAffixes.length?"#4ade80":u.beamStrength>=2?"#f5d0fe":u.zen?"#fde047":"#e2e8f0",e.fillText(u.label,d.x,d.y+1)}const h=s.floatingTexts.items;for(let p=0;p<h.length;p++){const u=h[p];if(!u.active)continue;const d=u.age/u.maxAge,c=d>.7?(1-d)/.3:1,f=1.65+d*1.45,g=this.projectToScreen(u.x*se,f,u.y*se,t,n);if(!g)continue;const m=Math.round(14.5*u.scale);e.save(),e.globalAlpha=Math.max(0,c),e.font=`900 ${m}px system-ui, sans-serif`,e.lineWidth=3.8,e.strokeStyle="#04060c";let v="#f8fafc";u.style==="excellent"?(v="#22c55e",e.shadowColor="#22c55e",e.shadowBlur=10):u.style==="crit"?(v="#facc15",e.shadowColor="#f59e0b",e.shadowBlur=8):u.style==="heal"?v="#4ade80":u.style==="exp"?v="#c084fc":u.style==="player_hit"?v="#f87171":u.style==="loot"?v="#fde047":u.style==="miss"&&(v="#94a3b8"),e.strokeText(u.text,g.x,g.y),e.fillStyle=v,e.fillText(u.text,g.x,g.y),e.restore()}}}const Zv={spider:{id:"spider",name:"幼蛛",mapId:"lorencia",level:2,maxHp:68,atkMin:5,atkMax:9,defense:2,exp:36,zenMin:18,zenMax:42,moveSpeed:72,aggroRange:140,attackRange:44,attackCooldown:1.5,aggressive:!1,radius:16,bodyStyle:"spider",colorPrimary:"#4b5563",colorSecondary:"#a3e635"},budge_dragon:{id:"budge_dragon",name:"幼龍",mapId:"lorencia",level:5,maxHp:115,atkMin:9,atkMax:15,defense:5,exp:64,zenMin:35,zenMax:75,moveSpeed:84,aggroRange:165,attackRange:48,attackCooldown:1.35,aggressive:!1,radius:18,bodyStyle:"dragon_bud",colorPrimary:"#b91c1c",colorSecondary:"#fbbf24"},bull_fighter:{id:"bull_fighter",name:"蠻牛怪",mapId:"lorencia",level:10,maxHp:210,atkMin:16,atkMax:24,defense:10,exp:115,zenMin:65,zenMax:130,moveSpeed:86,aggroRange:180,attackRange:52,attackCooldown:1.35,aggressive:!0,radius:20,bodyStyle:"bull",colorPrimary:"#78350f",colorSecondary:"#f59e0b"},skeleton_warrior:{id:"skeleton_warrior",name:"骷髏戰士",mapId:"lorencia",level:15,maxHp:310,atkMin:24,atkMax:35,defense:16,exp:180,zenMin:105,zenMax:210,moveSpeed:90,aggroRange:195,attackRange:52,attackCooldown:1.25,aggressive:!0,radius:19,bodyStyle:"skeleton",colorPrimary:"#e2e8f0",colorSecondary:"#64748b"},snow_yeti:{id:"snow_yeti",name:"雪人",mapId:"devias",level:22,maxHp:490,atkMin:36,atkMax:52,defense:26,exp:310,zenMin:180,zenMax:340,moveSpeed:84,aggroRange:195,attackRange:54,attackCooldown:1.3,aggressive:!0,radius:22,bodyStyle:"yeti",colorPrimary:"#e0f2fe",colorSecondary:"#38bdf8"},elite_yeti:{id:"elite_yeti",name:"雪人王",mapId:"devias",level:32,maxHp:820,atkMin:56,atkMax:78,defense:40,exp:520,zenMin:310,zenMax:580,moveSpeed:88,aggroRange:210,attackRange:58,attackCooldown:1.25,aggressive:!0,radius:24,bodyStyle:"yeti",colorPrimary:"#bae6fd",colorSecondary:"#0284c7",glowColor:"#38bdf8"},ice_queen:{id:"ice_queen",name:"冰后",mapId:"devias",level:45,maxHp:1950,atkMin:86,atkMax:118,defense:62,exp:1450,zenMin:950,zenMax:1800,moveSpeed:92,aggroRange:240,attackRange:120,attackCooldown:1.35,aggressive:!0,isBoss:!0,radius:26,bodyStyle:"ice_queen",colorPrimary:"#0ea5e9",colorSecondary:"#f0f9ff",glowColor:"#7dd3fc"},poison_bull:{id:"poison_bull",name:"毒牛怪",mapId:"dungeon",level:36,maxHp:1020,atkMin:68,atkMax:94,defense:48,exp:680,zenMin:400,zenMax:720,moveSpeed:90,aggroRange:210,attackRange:55,attackCooldown:1.25,aggressive:!0,radius:22,bodyStyle:"bull",colorPrimary:"#166534",colorSecondary:"#4ade80"},dark_skeleton:{id:"dark_skeleton",name:"地下城骷髏騎士",mapId:"dungeon",level:48,maxHp:1580,atkMin:96,atkMax:132,defense:68,exp:1050,zenMin:620,zenMax:1100,moveSpeed:94,aggroRange:220,attackRange:58,attackCooldown:1.2,aggressive:!0,radius:21,bodyStyle:"skeleton",colorPrimary:"#cbd5e1",colorSecondary:"#a855f7",glowColor:"#9333ea"},gorgon:{id:"gorgon",name:"戈登",mapId:"dungeon",level:65,maxHp:4200,atkMin:145,atkMax:195,defense:102,exp:3200,zenMin:1800,zenMax:3200,moveSpeed:94,aggroRange:250,attackRange:80,attackCooldown:1.25,aggressive:!0,isBoss:!0,radius:28,bodyStyle:"gorgon",colorPrimary:"#4c1d95",colorSecondary:"#f97316",glowColor:"#ef4444"},bahamut:{id:"bahamut",name:"巴哈姆特",mapId:"atlans",level:64,maxHp:2450,atkMin:135,atkMax:182,defense:95,exp:1850,zenMin:1050,zenMax:1850,moveSpeed:98,aggroRange:220,attackRange:58,attackCooldown:1.2,aggressive:!0,radius:22,bodyStyle:"bahamut",colorPrimary:"#0e7490",colorSecondary:"#22d3ee",glowColor:"#06b6d4"},silver_valkyrie:{id:"silver_valkyrie",name:"小銀弓",mapId:"atlans",level:78,maxHp:3450,atkMin:175,atkMax:235,defense:122,exp:2750,zenMin:1500,zenMax:2600,moveSpeed:102,aggroRange:240,attackRange:135,attackCooldown:1.18,aggressive:!0,radius:21,bodyStyle:"valkyrie",colorPrimary:"#38bdf8",colorSecondary:"#f8fafc",glowColor:"#7dd3fc"},sea_hydra:{id:"sea_hydra",name:"海魔希特拉",mapId:"atlans",level:98,maxHp:7800,atkMin:240,atkMax:320,defense:168,exp:6800,zenMin:3500,zenMax:6200,moveSpeed:92,aggroRange:260,attackRange:110,attackCooldown:1.2,aggressive:!0,isBoss:!0,radius:30,bodyStyle:"hydra",colorPrimary:"#0f766e",colorSecondary:"#2dd4bf",glowColor:"#34d399"},nine_head_hydra:{id:"nine_head_hydra",name:"九頭蛇",mapId:"atlans",level:118,maxHp:11200,atkMin:310,atkMax:410,defense:215,exp:9800,zenMin:5200,zenMax:8800,moveSpeed:94,aggroRange:275,attackRange:125,attackCooldown:1.15,aggressive:!0,isBoss:!0,radius:32,bodyStyle:"hydra",colorPrimary:"#1d4ed8",colorSecondary:"#67e8f9",glowColor:"#38bdf8"},death_knight:{id:"death_knight",name:"死亡騎士",mapId:"losttower",level:112,maxHp:6400,atkMin:285,atkMax:375,defense:205,exp:5600,zenMin:2800,zenMax:4900,moveSpeed:98,aggroRange:235,attackRange:64,attackCooldown:1.15,aggressive:!0,radius:24,bodyStyle:"death_knight",colorPrimary:"#1e1b4b",colorSecondary:"#ef4444",glowColor:"#dc2626"},cursed_wizard:{id:"cursed_wizard",name:"死靈巫師",mapId:"losttower",level:138,maxHp:8900,atkMin:360,atkMax:475,defense:255,exp:8400,zenMin:4200,zenMax:7200,moveSpeed:96,aggroRange:255,attackRange:150,attackCooldown:1.2,aggressive:!0,radius:23,bodyStyle:"skeleton",colorPrimary:"#581c87",colorSecondary:"#e879f9",glowColor:"#c084fc"},balrog:{id:"balrog",name:"魔王巴洛克",mapId:"losttower",level:175,maxHp:22e3,atkMin:490,atkMax:650,defense:340,exp:21500,zenMin:9800,zenMax:16500,moveSpeed:98,aggroRange:280,attackRange:95,attackCooldown:1.15,aggressive:!0,isBoss:!0,radius:32,bodyStyle:"balrog",colorPrimary:"#7f1d1d",colorSecondary:"#f97316",glowColor:"#fb923c"},drakan:{id:"drakan",name:"藍魔飛龍",mapId:"icarus",level:195,maxHp:18500,atkMin:560,atkMax:740,defense:390,exp:19500,zenMin:8600,zenMax:14500,moveSpeed:108,aggroRange:260,attackRange:130,attackCooldown:1.1,aggressive:!0,radius:26,bodyStyle:"drakan",colorPrimary:"#1d4ed8",colorSecondary:"#60a5fa",glowColor:"#38bdf8"},red_drakan:{id:"red_drakan",name:"赤炎飛龍",mapId:"icarus",level:275,maxHp:34e3,atkMin:860,atkMax:1120,defense:560,exp:42e3,zenMin:16e3,zenMax:26e3,moveSpeed:112,aggroRange:270,attackRange:140,attackCooldown:1.08,aggressive:!0,radius:27,bodyStyle:"drakan",colorPrimary:"#b91c1c",colorSecondary:"#fbbf24",glowColor:"#f97316"},phoenix_of_darkness:{id:"phoenix_of_darkness",name:"天魔菲尼斯",mapId:"icarus",level:365,maxHp:68e3,atkMin:1320,atkMax:1720,defense:780,exp:98e3,zenMin:35e3,zenMax:58e3,moveSpeed:115,aggroRange:300,attackRange:155,attackCooldown:1.05,aggressive:!0,isBoss:!0,radius:34,bodyStyle:"phoenix",colorPrimary:"#7c2d12",colorSecondary:"#fde047",glowColor:"#facc15"},golden_goblin:{id:"golden_goblin",name:"黃金哥布林",mapId:"lorencia",level:16,maxHp:580,atkMin:18,atkMax:28,defense:14,exp:680,zenMin:2200,zenMax:4200,moveSpeed:96,aggroRange:240,attackRange:54,attackCooldown:1.25,aggressive:!1,isBoss:!0,isGolden:!0,kundunBoxTier:1,radius:22,bodyStyle:"golden_goblin",colorPrimary:"#facc15",colorSecondary:"#fef08a",glowColor:"#f59e0b"},golden_titan:{id:"golden_titan",name:"黃金泰坦",mapId:"devias",level:48,maxHp:2800,atkMin:68,atkMax:98,defense:48,exp:2400,zenMin:5200,zenMax:8800,moveSpeed:88,aggroRange:250,attackRange:64,attackCooldown:1.28,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:2,radius:28,bodyStyle:"golden_titan",colorPrimary:"#eab308",colorSecondary:"#fef9c3",glowColor:"#fbbf24"},golden_dragon:{id:"golden_dragon",name:"黃金龍",mapId:"lorencia",level:85,maxHp:6400,atkMin:145,atkMax:205,defense:98,exp:5800,zenMin:9500,zenMax:16e3,moveSpeed:108,aggroRange:270,attackRange:120,attackCooldown:1.2,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:3,radius:30,bodyStyle:"golden_dragon",colorPrimary:"#f59e0b",colorSecondary:"#fef08a",glowColor:"#fde047"},golden_lizard_king:{id:"golden_lizard_king",name:"黃金蜥蜴王",mapId:"atlans",level:125,maxHp:13500,atkMin:265,atkMax:355,defense:175,exp:12500,zenMin:16e3,zenMax:26e3,moveSpeed:102,aggroRange:275,attackRange:125,attackCooldown:1.15,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:4,radius:30,bodyStyle:"golden_lizard",colorPrimary:"#d97706",colorSecondary:"#fde047",glowColor:"#facc15"},golden_tantalos:{id:"golden_tantalos",name:"黃金破壞騎士",mapId:"losttower",level:185,maxHp:28e3,atkMin:460,atkMax:610,defense:295,exp:26500,zenMin:28e3,zenMax:44e3,moveSpeed:104,aggroRange:290,attackRange:95,attackCooldown:1.12,aggressive:!0,isBoss:!0,isGolden:!0,kundunBoxTier:5,radius:32,bodyStyle:"golden_titan",colorPrimary:"#ca8a04",colorSecondary:"#ffffff",glowColor:"#facc15"},wb_ice_golem:{id:"wb_ice_golem",name:"冰霜巨魔",mapId:"devias",level:60,maxHp:6800,atkMin:115,atkMax:160,defense:82,exp:9200,zenMin:18e3,zenMax:28e3,moveSpeed:84,aggroRange:300,attackRange:145,attackCooldown:1.25,aggressive:!0,isBoss:!0,isWorldBoss:!0,kundunBoxTier:2,radius:36,bodyStyle:"ice_golem",colorPrimary:"#0284c7",colorSecondary:"#e0f2fe",glowColor:"#38bdf8"},wb_hydra:{id:"wb_hydra",name:"深海霸主・九頭蛇",mapId:"atlans",level:130,maxHp:22e3,atkMin:310,atkMax:420,defense:210,exp:24500,zenMin:35e3,zenMax:55e3,moveSpeed:90,aggroRange:320,attackRange:165,attackCooldown:1.15,aggressive:!0,isBoss:!0,isWorldBoss:!0,kundunBoxTier:4,radius:38,bodyStyle:"hydra",colorPrimary:"#1e3a8a",colorSecondary:"#22d3ee",glowColor:"#38bdf8"},wb_kundun:{id:"wb_kundun",name:"魔王昆頓",mapId:"losttower",level:260,maxHp:62e3,atkMin:780,atkMax:1050,defense:480,exp:72e3,zenMin:75e3,zenMax:12e4,moveSpeed:96,aggroRange:340,attackRange:180,attackCooldown:1.1,aggressive:!0,isBoss:!0,isWorldBoss:!0,kundunBoxTier:5,radius:40,bodyStyle:"kundun",colorPrimary:"#450a0a",colorSecondary:"#f59e0b",glowColor:"#ef4444"},bc_castle_gate:{id:"bc_castle_gate",name:"血色城門",mapId:"blood_castle",level:15,maxHp:950,atkMin:0,atkMax:0,defense:12,exp:350,zenMin:500,zenMax:800,moveSpeed:0,aggroRange:0,attackRange:0,attackCooldown:99,aggressive:!1,isBoss:!0,isObjective:"bc_gate",radius:46,bodyStyle:"bc_gate",colorPrimary:"#57534e",colorSecondary:"#f97316",glowColor:"#ef4444"},bc_crystal_statue:{id:"bc_crystal_statue",name:"水晶雕像",mapId:"blood_castle",level:20,maxHp:1150,atkMin:0,atkMax:0,defense:14,exp:600,zenMin:800,zenMax:1200,moveSpeed:0,aggroRange:0,attackRange:0,attackCooldown:99,aggressive:!1,isBoss:!0,isObjective:"bc_statue",radius:36,bodyStyle:"bc_statue",colorPrimary:"#38bdf8",colorSecondary:"#fef08a",glowColor:"#7dd3fc"},bc_skeleton_knight:{id:"bc_skeleton_knight",name:"血色骷髏騎士",mapId:"blood_castle",level:14,maxHp:210,atkMin:14,atkMax:22,defense:10,exp:165,zenMin:120,zenMax:220,moveSpeed:94,aggroRange:320,attackRange:54,attackCooldown:1.25,aggressive:!0,radius:20,bodyStyle:"death_knight",colorPrimary:"#7f1d1d",colorSecondary:"#fca5a5",glowColor:"#ef4444"},bc_magic_skeleton:{id:"bc_magic_skeleton",name:"血色骷髏法師",mapId:"blood_castle",level:16,maxHp:185,atkMin:16,atkMax:25,defense:8,exp:185,zenMin:140,zenMax:250,moveSpeed:90,aggroRange:340,attackRange:135,attackCooldown:1.35,aggressive:!0,radius:19,bodyStyle:"skeleton",colorPrimary:"#e2e8f0",colorSecondary:"#f43f5e",glowColor:"#fb7185"},ds_vanguard:{id:"ds_vanguard",name:"惡魔廣場先鋒",mapId:"devil_square",level:14,maxHp:190,atkMin:14,atkMax:22,defense:9,exp:155,zenMin:110,zenMax:210,moveSpeed:96,aggroRange:620,attackRange:54,attackCooldown:1.25,aggressive:!0,radius:20,bodyStyle:"bull",colorPrimary:"#7c2d12",colorSecondary:"#fb923c",glowColor:"#f97316"},ds_reaper:{id:"ds_reaper",name:"冥界死神騎士",mapId:"devil_square",level:18,maxHp:280,atkMin:19,atkMax:29,defense:13,exp:240,zenMin:180,zenMax:320,moveSpeed:102,aggroRange:650,attackRange:68,attackCooldown:1.2,aggressive:!0,radius:22,bodyStyle:"death_knight",colorPrimary:"#312e81",colorSecondary:"#c084fc",glowColor:"#a855f7"},ds_overlord:{id:"ds_overlord",name:"惡魔廣場領主",mapId:"devil_square",level:24,maxHp:1200,atkMin:30,atkMax:44,defense:20,exp:980,zenMin:900,zenMax:1600,moveSpeed:98,aggroRange:720,attackRange:115,attackCooldown:1.15,aggressive:!0,isBoss:!0,radius:30,bodyStyle:"balrog",colorPrimary:"#7f1d1d",colorSecondary:"#facc15",glowColor:"#ef4444"},cc_guard:{id:"cc_guard",name:"混沌近衛兵",mapId:"chaos_castle",level:20,maxHp:220,atkMin:14,atkMax:22,defense:11,exp:190,zenMin:150,zenMax:260,moveSpeed:98,aggroRange:560,attackRange:56,attackCooldown:1.25,aggressive:!0,radius:20,bodyStyle:"death_knight",colorPrimary:"#3f1d2e",colorSecondary:"#f97316",glowColor:"#ef4444"},cc_mage:{id:"cc_mage",name:"混沌咒術師",mapId:"chaos_castle",level:24,maxHp:195,atkMin:17,atkMax:26,defense:9,exp:220,zenMin:180,zenMax:300,moveSpeed:94,aggroRange:580,attackRange:145,attackCooldown:1.35,aggressive:!0,radius:19,bodyStyle:"skeleton",colorPrimary:"#4c1d95",colorSecondary:"#fb923c",glowColor:"#f59e0b"}};function kc(i){const e=Zv[i];if(!e)throw new Error(`Unknown monster template: ${i}`);return e}const Ua={basic_attack:{id:"basic_attack",name:"普通攻擊",classes:["dk","dw","fe","mg","dl"],mpCost:0,cooldown:.65,range:72,aoeRadius:0,dmgMultiplier:1,useMagic:!1,reqLevel:1,visual:"slash",color:"#e2e8f0",description:"基礎武器攻擊，不消耗魔法值。"},wpn_cyclone:{id:"wpn_cyclone",name:"地裂斬 (武器技)",classes:["dk","mg","dl"],isWeaponSkill:!0,mpCost:8,cooldown:1.2,range:90,aoeRadius:72,dmgMultiplier:1.55,useMagic:!1,reqLevel:1,visual:"cyclone",color:"#fb923c",description:"武器自帶專屬技：猛烈劈斬引發衝擊波，擊傷周圍敵人。"},wpn_triple_shot:{id:"wpn_triple_shot",name:"多重連射 (武器技)",classes:["fe"],isWeaponSkill:!0,mpCost:6,cooldown:.9,range:240,aoeRadius:55,dmgMultiplier:1.35,useMagic:!1,reqLevel:1,visual:"triple_shot",color:"#34d399",description:"弓弩專屬武器技：扇形齊射三支光箭穿透前方目標。"},wpn_power_slash:{id:"wpn_power_slash",name:"玄月斬 (武器技)",classes:["mg"],isWeaponSkill:!0,mpCost:12,cooldown:1.05,range:210,aoeRadius:85,dmgMultiplier:1.75,useMagic:!1,reqLevel:1,visual:"power_slash",color:"#c084fc",description:"魔劍士招牌武器技：斬出三道紫色月牙劍氣橫掃前方敵軍。"},wpn_force_wave:{id:"wpn_force_wave",name:"聖導衝擊 (武器技)",classes:["dl"],isWeaponSkill:!0,mpCost:10,cooldown:1.1,range:195,aoeRadius:70,dmgMultiplier:1.6,useMagic:!1,reqLevel:1,visual:"earthshake",color:"#fbbf24",description:"權杖專屬武器技：釋放金色聖光震波轟擊敵人。"},twisting_slash:{id:"twisting_slash",name:"迴旋斬",classes:["dk","mg"],bookItemId:"book_twisting_slash",mpCost:10,cooldown:1.1,range:100,aoeRadius:112,dmgMultiplier:1.7,useMagic:!1,reqLevel:1,reqStr:28,visual:"twisting_slash",color:"#f97316",description:"劍士招牌神技：高速旋轉揮舞武器形成烈焰刀風，重創周圍所有怪物。"},death_stab:{id:"death_stab",name:"襲風刺",classes:["dk"],bookItemId:"book_death_stab",mpCost:14,cooldown:1.5,range:135,aoeRadius:68,dmgMultiplier:2.25,useMagic:!1,reqLevel:15,visual:"death_stab",color:"#ef4444",description:"匯聚風暴之力突刺貫穿，對單體與近身敵人造成爆發傷害。"},swell_life:{id:"swell_life",name:"生命之光",classes:["dk"],bookItemId:"book_swell_life",isBuff:!0,buffType:"life",buffDuration:60,mpCost:22,cooldown:8,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!1,reqLevel:1,visual:"buff_life",color:"#ef4444",description:"戰吼激發潛能，大幅提升最大生命值持續 60 秒。"},rageful_blow:{id:"rageful_blow",name:"雷霆裂閃",classes:["dk"],bookItemId:"book_rageful_blow",mpCost:24,cooldown:2.4,range:120,aoeRadius:145,dmgMultiplier:2.65,useMagic:!1,reqLevel:60,visual:"rageful_blow",color:"#f59e0b",description:"劍士高階進階技：躍起猛劈大地引爆金色雷霆衝擊波，重創大範圍敵人。"},knight_combo:{id:"knight_combo",name:"騎士連擊",classes:["dk"],bookItemId:"book_knight_combo",reqJobTier:1,mpCost:30,cooldown:3,range:130,aoeRadius:155,dmgMultiplier:3.3,useMagic:!1,reqLevel:150,visual:"knight_combo",color:"#fbbf24",description:"二轉騎士專屬奧義：地裂＋迴旋＋襲風三段聖光連擊，引發毀滅性爆裂傷害！"},evil_spirits:{id:"evil_spirits",name:"黑龍波",classes:["dw","mg"],bookItemId:"book_evil_spirits",mpCost:14,cooldown:1.05,range:220,aoeRadius:165,dmgMultiplier:1.65,useMagic:!0,reqLevel:1,reqEne:26,visual:"evil_spirits",color:"#818cf8",description:"法師靈魂招牌技：召喚無數暗黑魔龍盤旋而出，大範圍橫掃全場。"},ice_storm:{id:"ice_storm",name:"冰風暴",classes:["dw"],bookItemId:"book_ice_storm",mpCost:22,cooldown:2.2,range:250,aoeRadius:135,dmgMultiplier:2.35,useMagic:!0,reqLevel:18,reqEne:55,visual:"ice_storm",color:"#38bdf8",description:"召喚漫天冰錐與寒霜風暴降臨目標區域，造成毀滅性冰系傷害。"},hellfire:{id:"hellfire",name:"地獄火",classes:["dw"],bookItemId:"book_hellfire",mpCost:28,cooldown:3,range:130,aoeRadius:150,dmgMultiplier:2.7,useMagic:!0,reqLevel:35,visual:"hellfire",color:"#f97316",description:"引爆周身煉獄火海，瞬間焚盡範圍內的一切魔物。"},soul_barrier:{id:"soul_barrier",name:"守護之魂",classes:["dw"],bookItemId:"book_soul_barrier",isBuff:!0,buffType:"barrier",buffDuration:60,mpCost:25,cooldown:8,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:1,visual:"buff_barrier",color:"#38bdf8",description:"張開奧術魔力護盾，額外吸收最高 25% 傷害持續 60 秒。"},nova_blast:{id:"nova_blast",name:"星辰一怒",classes:["dw"],bookItemId:"book_nova_blast",reqJobTier:1,mpCost:40,cooldown:3.6,range:180,aoeRadius:195,dmgMultiplier:3.45,useMagic:!0,reqLevel:150,visual:"nova_blast",color:"#60a5fa",description:"二轉魔導師終極秘法：凝聚星海爆裂，向四周釋放毀天滅地的超新星衝擊！"},triple_shot:{id:"triple_shot",name:"多重箭",classes:["fe"],mpCost:8,cooldown:.85,range:250,aoeRadius:90,dmgMultiplier:1.5,useMagic:!1,reqLevel:1,reqAgi:25,visual:"triple_shot",color:"#10b981",description:"弓箭手招牌技：同時射出多支光能箭矢，快速清掃前方敵人。"},penetration:{id:"penetration",name:"穿透箭",classes:["fe"],bookItemId:"book_penetration",mpCost:15,cooldown:1.7,range:280,aoeRadius:75,dmgMultiplier:2.25,useMagic:!1,reqLevel:20,visual:"penetration",color:"#6ee7b7",description:"凝聚星辰之力的強力貫穿箭，對直線上敵人造成高額暴擊潛力傷害。"},elf_heal:{id:"elf_heal",name:"治療之光",classes:["fe"],isHeal:!0,mpCost:16,cooldown:3.5,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:1,visual:"buff_heal",color:"#4ade80",description:"召喚精靈聖光瞬間回復大量生命值，智力越高回復越強。"},elf_atk_buff:{id:"elf_atk_buff",name:"攻擊之光",classes:["fe"],bookItemId:"book_elf_atk_buff",isBuff:!0,buffType:"atk",buffDuration:60,mpCost:18,cooldown:6,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:1,visual:"buff_atk",color:"#facc15",description:"祝福武器使攻擊力大幅提升（隨智力加成），持續 60 秒。"},elf_def_buff:{id:"elf_def_buff",name:"防禦之光",classes:["fe"],bookItemId:"book_elf_def_buff",isBuff:!0,buffType:"def",buffDuration:60,mpCost:18,cooldown:6,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!0,reqLevel:8,visual:"buff_def",color:"#38bdf8",description:"以精靈聖光強化護甲防禦力（隨智力加成），持續 60 秒。"},ice_arrow:{id:"ice_arrow",name:"冰封箭",classes:["fe"],bookItemId:"book_ice_arrow",mpCost:22,cooldown:2.2,range:280,aoeRadius:95,dmgMultiplier:2.9,useMagic:!1,reqLevel:80,visual:"ice_arrow",color:"#22d3ee",description:"聖射手進階秘技：射出極寒冰晶神箭，貫穿並炸裂大片寒霜衝擊！"},power_slash:{id:"power_slash",name:"玄月斬",classes:["mg"],mpCost:12,cooldown:.95,range:215,aoeRadius:100,dmgMultiplier:1.85,useMagic:!1,reqLevel:1,reqStr:26,visual:"power_slash",color:"#c084fc",description:"魔劍士招牌技：斬出貫穿戰場的玄月劍氣，兼具遠程與高物理倍率。"},flame_strike:{id:"flame_strike",name:"天雷閃",classes:["mg"],bookItemId:"book_flame_strike",mpCost:20,cooldown:2,range:175,aoeRadius:120,dmgMultiplier:2.35,useMagic:!0,reqLevel:25,visual:"flame_strike",color:"#a855f7",description:"降下魔武雷火斬擊，對目標周圍造成巨額魔法與能量傷害。"},gigantic_storm:{id:"gigantic_storm",name:"閃電轟頂",classes:["mg"],bookItemId:"book_gigantic_storm",mpCost:30,cooldown:2.8,range:220,aoeRadius:175,dmgMultiplier:3.1,useMagic:!0,reqLevel:120,visual:"gigantic_storm",color:"#e879f9",description:"魔劍士終極魔武技：召喚紫金雷霆風暴覆蓋全場，粉碎範圍內敵軍！"},fire_burst:{id:"fire_burst",name:"星雲火鏈",classes:["dl"],mpCost:14,cooldown:1,range:225,aoeRadius:115,dmgMultiplier:1.85,useMagic:!1,reqLevel:1,reqStr:26,visual:"fire_burst",color:"#fb923c",description:"聖導師核心輸出技：擲出熾熱火鏈引爆星雲，連鎖重創周遭魔物。"},earthshake:{id:"earthshake",name:"聖極衝擊",classes:["dl"],bookItemId:"book_earthshake",mpCost:20,cooldown:2.1,range:150,aoeRadius:145,dmgMultiplier:2.2,useMagic:!1,reqLevel:18,visual:"earthshake",color:"#facc15",description:"指揮戰意震裂大地，對大片範圍造成神聖衝擊波傷害。"},dl_crit_cmd:{id:"dl_crit_cmd",name:"致命聖印 (指揮技)",classes:["dl"],bookItemId:"book_dl_crit_cmd",isBuff:!0,buffType:"crit",buffDuration:60,mpCost:24,cooldown:8,range:0,aoeRadius:0,dmgMultiplier:0,useMagic:!1,reqLevel:1,visual:"buff_crit",color:"#fbbf24",description:"聖導師獨有指揮技：依統率與智力大幅提高致命一擊傷害與暴擊率，持續 60 秒。"},fire_scream:{id:"fire_scream",name:"火舞旋風",classes:["dl"],bookItemId:"book_fire_scream",mpCost:28,cooldown:2.4,range:240,aoeRadius:155,dmgMultiplier:3,useMagic:!1,reqLevel:90,visual:"fire_scream",color:"#f97316",description:"聖導師高階絕技：召喚烈焰火龍捲席捲戰場，造成毀滅性範圍火傷！"}};function vn(i){return Ua[i]??Ua.basic_attack}const ni=4,ls=[{id:"ai_dk_arthur",name:"聖騎亞瑟",classId:"dk",roleTag:"前排肉盾・迴旋斬",signatureSkillId:"twisting_slash",supportSkills:["swell_life"],enhanceVisual:9,hasWings:!0,description:"高血量前排劍士，主動衝鋒拉怪並施放烈焰迴旋斬與生命之光。"},{id:"ai_dw_merlin",name:"魔導梅林",classId:"dw",roleTag:"群攻法師・黑龍波",signatureSkillId:"evil_spirits",supportSkills:["soul_barrier"],enhanceVisual:9,hasWings:!0,description:"經典黑龍波與冰風暴清場專家，大範圍暗黑魔龍席捲刷怪點。"},{id:"ai_fe_sylph",name:"智弓希爾芙",classId:"fe",roleTag:"三光輔助・治/攻/防",signatureSkillId:"triple_shot",supportSkills:["elf_heal","elf_atk_buff","elf_def_buff"],enhanceVisual:9,hasWings:!0,description:"必帶輔助聖弓！定時為全隊施放治療之光、攻擊之光與防禦之光，並以多重箭支援火力。"},{id:"ai_mg_kain",name:"魔劍凱恩",classId:"mg",roleTag:"爆發輸出・玄月斬",signatureSkillId:"power_slash",enhanceVisual:11,hasWings:!0,description:"魔武雙修暴力輸出，連續斬出紫色玄月劍氣橫掃前方敵群。"},{id:"ai_dl_aurelius",name:"聖導奧瑞利",classId:"dl",roleTag:"團隊指揮・星雲火鏈",signatureSkillId:"fire_burst",supportSkills:["dl_crit_cmd"],enhanceVisual:11,hasWings:!0,description:"統率戰場的王者，施放致命聖印提高暴擊並以星雲火鏈轟擊魔物。"},{id:"ai_fe_lyra",name:"敏弓莉亞",classId:"fe",roleTag:"遠程穿透・冰封箭",signatureSkillId:"penetration",supportSkills:["elf_heal"],enhanceVisual:7,hasWings:!0,description:"高攻速敏弓遊俠，擅長遠程穿透箭精準點殺，緊急時提供治療支援。"},{id:"ai_dk_leon",name:"狂戰里昂",classId:"dk",roleTag:"狂暴近戰・雷霆裂閃",signatureSkillId:"rageful_blow",enhanceVisual:7,hasWings:!1,description:"剛猛狂戰士，擅長雷霆裂閃重擊群怪（與劍士同職業可測試同職搭配規則）。"}];function th(i){return ls.find(e=>e.id===i)}const Dc={1:{pct:0,label:"單一職業（無額外搭配加成）"},2:{pct:6,label:"雙職業協同 (+6%)"},3:{pct:14,label:"三職業經典鐵三角 (+14%)"},4:{pct:22,label:"四職業全能小隊 (+22%)"},5:{pct:32,label:"五職業奇蹟黃金陣容 (+32%)"}};function nh(i,e){const t=e.slice(0,ni),n=[i,...t.map(p=>p.classId)],s=n.length,a=new Set(n).size,r=(s-1)*8,o=Dc[Math.min(5,Math.max(1,a))]??Dc[1],l=o.pct,h=r+l;return{partySize:s,distinctClassCount:a,sizeBonusPct:r,synergyBonusPct:l,totalBonusPct:h,multiplier:1+h/100,synergyLabel:o.label,classesInParty:n}}function jv(i,e,t){const n=th(e);return n?i.aiPartyMembers.some(s=>s.id===n.id)?{ok:!1,message:`${n.name} 已在隊伍中！`}:i.aiPartyMembers.length>=ni?{ok:!1,message:"5 人小隊已滿（最多招募 4 名本機 AI 隊友）！"}:(i.aiPartyMembers.push({id:n.id,name:n.name,classId:n.classId,level:Math.max(1,t),roleTag:n.roleTag}),{ok:!0,message:`已招募【本機 AI 模擬隊友】${n.name}（${gt[n.classId].names[0]}）加入小隊！`}):{ok:!1,message:"找不到指定的本機 AI 隊友候選人。"}}function Jv(i,e){const t=i.aiPartyMembers.findIndex(s=>s.id===e);if(t===-1)return{ok:!1,message:"該名隊友不在目前隊伍中。"};const[n]=i.aiPartyMembers.splice(t,1);return{ok:!0,message:`已請離本機 AI 隊友「${n.name}」。`}}function Qv(i,e,t){const n=new Set([e,...i.aiPartyMembers.map(r=>r.classId)]);let s=0;for(const r of ls){if(i.aiPartyMembers.length>=ni)break;n.has(r.classId)||i.aiPartyMembers.some(o=>o.id===r.id)||(i.aiPartyMembers.push({id:r.id,name:r.name,classId:r.classId,level:Math.max(1,t),roleTag:r.roleTag}),n.add(r.classId),s+=1)}for(const r of ls){if(i.aiPartyMembers.length>=ni)break;i.aiPartyMembers.some(o=>o.id===r.id)||(i.aiPartyMembers.push({id:r.id,name:r.name,classId:r.classId,level:Math.max(1,t),roleTag:r.roleTag}),s+=1)}const a=nh(e,i.aiPartyMembers);return{addedCount:s,message:s>0?`已自動組建 ${a.partySize} 人小隊（${a.distinctClassCount} 職業，經驗加成 +${a.totalBonusPct}%）【本機模擬】`:"5 人小隊已滿員！"}}function e_(i,e,t,n,s,a){const r=new Map(i.map(l=>[l.id,l])),o=[];for(let l=0;l<Math.min(ni,e.length);l++){const h=e[l];h.level=Math.max(1,s);const p=th(h.id)??ls.find(m=>m.classId===h.classId)??ls[0],u=r.get(h.id),d=l/Math.max(1,Math.min(ni,e.length))*Math.PI*2+.6,c=t+Math.cos(d)*68,f=n+Math.sin(d)*68,g=Math.max(150,Math.round(a*(p.classId==="dk"?1.15:.92)));u?(u.level=h.level,u.maxHp=g,u.hp=Math.min(g,Math.max(u.hp,Math.round(g*.5))),u.formationIndex=l,o.push(u)):o.push({id:h.id,name:h.name,classId:h.classId,level:h.level,roleTag:h.roleTag??p.roleTag,signatureSkillId:p.signatureSkillId,supportSkills:p.supportSkills?[...p.supportSkills]:[],enhanceVisual:p.enhanceVisual,hasWings:p.hasWings,x:c,y:f,facing:Math.PI*.5,hp:g,maxHp:g,moving:!1,animPhase:l*1.1,attackAnim:0,hitFlash:0,skillCd:.4+l*.25,buffCd:1.2+l*.4,healCd:.8,formationIndex:l})}return o}const kn=150,En=400,ns=3,is=5;function Fa(i,e){let t=0;for(const n of i.inventory)n.templateId===e&&(t+=n.quantity);return t}function Ba(i){const e=gt[i.classId];if(i.jobTier>=2)return{canAccept:!1,canComplete:!1,targetTier:null,targetName:null,reqLevel:En,tokensHave:0,tokensRequired:0,summary:`已完成三轉大師「${Ti(i.classId,2)}」！可於下方分配三分支大師天賦（剩餘大師點：${i.masterPoints}）。`};if(i.jobTier===0&&e.hasSecondJob){const a=e.names[1],r=Fa(i,"token_job2"),o=Math.max(i.classChange.tokenCount,r);if(i.classChange.questStage==="job2_active"||i.level>=kn&&r>0){const l=i.classChange.requiredTokens||ns,h=o>=l;return{canAccept:i.classChange.questStage!=="job2_active"&&!h&&i.level>=kn,canComplete:h&&i.level>=kn,targetTier:1,targetName:a,reqLevel:kn,tokensHave:Math.min(l,o),tokensRequired:l,summary:h?`已集齊 ${Math.min(l,o)}/${l} 份「帝王之書殘頁」，可立即於祭司賽維娜完成二轉「${a}」！`:`二轉任務進行中：擊敗 Lv.25 以上怪物（地下城／冰風谷／亞特蘭蒂斯）收集「帝王之書殘頁」（${o}/${l}）。`}}return{canAccept:i.level>=kn,canComplete:!1,targetTier:1,targetName:a,reqLevel:kn,tokensHave:0,tokensRequired:ns,summary:i.level>=kn?`已達 Lv.${kn}，可在冰風谷祭司賽維娜接取二轉「${a}」任務！`:`二轉「${a}」需要等級 Lv.${kn}（目前 Lv.${i.level}）。`}}const t=e.names[2],n=Fa(i,"token_job3"),s=Math.max(i.classChange.tokenCount,n);if(i.classChange.questStage==="job3_active"||i.level>=En&&n>0){const a=i.classChange.requiredTokens||is,r=s>=a;return{canAccept:i.classChange.questStage!=="job3_active"&&!r&&i.level>=En,canComplete:r&&i.level>=En,targetTier:2,targetName:t,reqLevel:En,tokensHave:Math.min(a,s),tokensRequired:a,summary:r?`已集齊 ${Math.min(a,s)}/${a} 顆「天魔神魂結晶」，可立即晉升三轉大師「${t}」！`:`三轉大師任務進行中：擊敗 Lv.80 以上怪物（失落之塔／天空之城）收集「天魔神魂結晶」（${s}/${a}）。`}}return{canAccept:i.level>=En,canComplete:!1,targetTier:2,targetName:t,reqLevel:En,tokensHave:0,tokensRequired:is,summary:i.level>=En?`已達 Lv.${En}，可在冰風谷祭司賽維娜接取三轉大師「${t}」任務！`:`${e.hasSecondJob?"三轉大師":"無二轉直衝三轉大師"}「${t}」需要 Lv.${En}（目前 Lv.${i.level}）。`}}function t_(i){const e=Ba(i);if(!e.canAccept||!e.targetTier)return{ok:!1,message:e.summary};if(e.targetTier===1){const n=Fa(i,"token_job2");return i.classChange={questStage:"job2_active",tokenCount:Math.min(ns,n),requiredTokens:ns},{ok:!0,message:`已接取二轉任務：收集 ${ns} 份「帝王之書殘頁」！`}}const t=Fa(i,"token_job3");return i.classChange={questStage:"job3_active",tokenCount:Math.min(is,t),requiredTokens:is},{ok:!0,message:`已接取三轉大師任務：收集 ${is} 顆「天魔神魂結晶」！`}}function n_(i,e){if(e==="token_job2"){const t=gt[i.classId];if(i.classChange.questStage==="job2_active"||i.level>=kn&&i.jobTier===0&&t.hasSecondJob)return i.classChange.questStage!=="job2_active"&&(i.classChange={questStage:"job2_active",tokenCount:0,requiredTokens:ns}),i.classChange.tokenCount=Math.min(i.classChange.requiredTokens,i.classChange.tokenCount+1),!0}return e==="token_job3"&&(i.classChange.questStage==="job3_active"||i.level>=En&&i.jobTier<2)?(i.classChange.questStage!=="job3_active"&&(i.classChange={questStage:"job3_active",tokenCount:0,requiredTokens:is}),i.classChange.tokenCount=Math.min(i.classChange.requiredTokens,i.classChange.tokenCount+1),!0):!1}function i_(i){const e=Ba(i);if(!e.canComplete||!e.targetTier||!e.targetName)return{ok:!1,message:e.summary};const t=gt[i.classId],n=e.targetTier===1?"token_job2":"token_job3";if(i.inventory=i.inventory.filter(s=>s.templateId!==n),e.targetTier===1){i.jobTier=1,i.freeStatPoints+=20,i.classChange={questStage:"job2_done",tokenCount:0,requiredTokens:0};let s="";if(t.job2SkillBookId){const a=Oe(t.job2SkillBookId);yt(i,Fe(t.job2SkillBookId)),s=`並贈送二轉奧義書【${a.name}】！`}return{ok:!0,message:`✨ 恭喜二轉成功！晉升為「${e.targetName}」，獲得 20 點屬性點${s}`}}return i.jobTier=2,i.freeStatPoints+=40,i.masterLevel=Math.max(1,i.masterLevel),i.masterPoints+=5,i.masterBranches||(i.masterBranches={defense:0,skill:0,attack:0}),i.classChange={questStage:"job3_done",tokenCount:0,requiredTokens:0},{ok:!0,message:`👑 恭喜三轉大師成功！晉升為「${e.targetName}」，解鎖三分支大師技能樹並獲贈 40 屬性點與 5 大師點！`}}function s_(i,e){return i.jobTier<2||i.masterPoints<=0?!1:(i.masterBranches||(i.masterBranches={defense:0,skill:0,attack:0}),i.masterBranches[e]+=1,i.masterPoints-=1,!0)}function a_(i,e,t,n=Math.random){const s=e.useMagic?i.magicAtkMin:i.physAtkMin,a=e.useMagic?i.magicAtkMax:i.physAtkMax,r=Math.max(0,(t.level-15)*.002),o=Math.min(.18,Math.max(.02,.03+r-i.defenseRate*2e-4));if(n()<o)return{amount:0,kind:"miss"};let l="normal",h;const p=n(),u=n();p<i.excRate?(l="excellent",h=a*1.48):u<i.critRate?(l="crit",h=a*1.22):h=s+n()*Math.max(1,a-s);const f=Math.max(h*.22,h-t.defense*.45)*Math.max(.5,e.dmgMultiplier)*(1+i.wingDmgBonus+i.petDmgBonus);return{amount:Math.max(1,Math.round(f)),kind:l}}function r_(i,e,t=Math.random){const n=Math.min(.45,Math.max(.04,e.defenseRate/(e.defenseRate+i.level*12+80)));if(t()<n)return{damage:0,reflected:0,dodged:!0};const s=i.atkMin+t()*Math.max(1,i.atkMax-i.atkMin),a=Math.max(s*.14,s-e.defense*.52),r=Math.max(1,Math.round(a*(1-e.damageReduction))),o=e.damageReflect>0?Math.max(1,Math.round(r*e.damageReflect)):0;return{damage:r,reflected:o,dodged:!1}}function o_(i,e){if(!e.isBuff||!e.buffType)return null;const t=i.stats.ene,n=i.stats.cmd,s=e.buffDuration??60;switch(e.buffType){case"atk":return{type:"atk",value:Math.round(14+t*.38),remaining:s,duration:s,sourceName:e.name};case"def":return{type:"def",value:Math.round(16+t*.34),remaining:s,duration:s,sourceName:e.name};case"life":return{type:"life",value:Math.min(.6,.18+i.stats.vit*.001+t*8e-4),remaining:s,duration:s,sourceName:e.name};case"barrier":return{type:"barrier",value:Math.min(.28,.12+t*5e-4),remaining:s,duration:s,sourceName:e.name};case"crit":return{type:"crit",value:Math.min(.25,.08+(n+t)*4e-4),remaining:s,duration:s,sourceName:e.name}}}function l_(i,e){return Math.round(e.maxHp*.28+i.stats.ene*1.45)}function Va(i=Date.now()){const e=typeof i=="number"?new Date(i):i,t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${s}`}function c_(i=Date.now()){const e=typeof i=="number"?new Date(i):new Date(i.getTime()),t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1,0,0,0,0);return Math.max(0,t.getTime()-e.getTime())}function d_(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const Nc=[{title:"討伐奇蹟魔物",desc:"於開放世界或副本擊殺任意怪物，維持大陸和平。"},{title:"清理野外刷怪點",desc:"前往各地圖刷怪點獵殺魔物，累積戰鬥歷練。"},{title:"勇者試煉・獵殺",desc:"展現職業流派火力，擊敗指定數量的魔物。"}],Uc=[{title:"世界熱點清剿",desc:"擊殺 1 隻黃金怪／世界 BOSS，或完成 1 次血色城堡／惡魔廣場！"},{title:"限時活動挑戰",desc:"參與黃金入侵、世界 BOSS 或血色城堡／惡魔廣場並取得勝利。"}],Fc=[{title:"收集戰利品與寶藏",desc:"拾取怪物掉落的金幣、裝備、寶石或開啟昆頓寶盒。"},{title:"奇蹟尋寶任務",desc:"探索世界並收集指定數量的戰利品掉落物。"}];function h_(i,e){const t=d_(i),n=Math.max(1,Math.min(12,1+Math.floor(e/35))),s=Nc[t%Nc.length],a=Uc[(t>>>3)%Uc.length],r=Fc[(t>>>6)%Fc.length],o=12+t%2*4,l=5+(t>>>2)%2*3;return[{id:`dq_kill_${i}`,category:"kill",title:s.title,description:`${s.desc}（目標：擊殺 ${o} 隻怪物）`,target:o,progress:0,claimed:!1,rewardExp:1800*n,rewardZen:8500*n,rewardItemId:"jewel_bless",rewardItemQty:2},{id:`dq_event_${i}`,category:"event",title:a.title,description:`${a.desc}（目標：完成 1 次世界熱點或副本活動）`,target:1,progress:0,claimed:!1,rewardExp:3200*n,rewardZen:15e3*n,rewardItemId:t%2===0?"ticket_blood_castle":"ticket_devil_square",rewardItemQty:1},{id:`dq_collect_${i}`,category:"collect",title:r.title,description:`${r.desc}（目標：拾取 ${l} 次掉落戰利品）`,target:l,progress:0,claimed:!1,rewardExp:1600*n,rewardZen:9e3*n,rewardItemId:"jewel_soul",rewardItemQty:2}]}function Ns(i,e,t=Date.now()){const n=Va(t),s=typeof t=="number"?t:t.getTime(),a=Array.isArray(i.dailyQuests)&&i.dailyQuests.length===3&&i.dailyQuests.some(r=>r.category==="kill")&&i.dailyQuests.some(r=>r.category==="event")&&i.dailyQuests.some(r=>r.category==="collect");if(i.dailyQuestsDate!==n||!a){const r=h_(n,e);i.dailyQuestsDate=n,i.dailyLastResetAt=s,i.dailyQuests=r,i.dailyQuestProgress={};for(const o of r)i.dailyQuestProgress[o.id]=0;return{didReset:!0,dateKey:n,quests:r}}return{didReset:!1,dateKey:n,quests:i.dailyQuests}}function Dn(i,e,t=1,n=1,s=Date.now()){Ns(i,n,s);const a=[],r=i.dailyQuests??[];for(const o of r){if(o.category!==e||o.claimed)continue;const l=o.progress;o.progress=Math.min(o.target,o.progress+Math.max(1,t)),i.dailyQuestProgress[o.id]=o.progress,l<o.target&&o.progress>=o.target&&a.push(o)}return a}function u_(i,e,t,n=Date.now()){Ns(e,i.level,n);const s=(e.dailyQuests??[]).find(o=>o.id===t);if(!s)return{ok:!1,message:"找不到該每日任務。",levelsGained:0};if(s.claimed)return{ok:!1,message:"此任務獎勵已領取過！",levelsGained:0};if(s.progress<s.target)return{ok:!1,message:`任務進度尚未完成（${s.progress}/${s.target}）。`,levelsGained:0};if(s.rewardItemId){const o=Fe(s.rewardItemId,{quantity:s.rewardItemQty??1});if(!yt(i,o))return{ok:!1,message:"背包已滿，請先整理背包再領取獎勵！",levelsGained:0}}s.claimed=!0,i.zen+=s.rewardZen;const a=Pi(i,s.rewardExp),r=s.rewardItemId?`、${Oe(s.rewardItemId).name} ×${s.rewardItemQty??1}`:"";return{ok:!0,levelsGained:a.levelsGained,message:`🎉 領取每日任務【${s.title}】獎勵：+${s.rewardExp.toLocaleString()} EXP、+${s.rewardZen.toLocaleString()} Zen${r}！`}}function f_(i){return(i.dailyQuests??[]).filter(e=>!e.claimed&&e.progress>=e.target).length}class p_{hooks=[];register(e){this.hooks.some(t=>t.id===e.id)||this.hooks.push(e)}list(){return this.hooks}emitTick(e,t){for(let n=0;n<this.hooks.length;n++)this.hooks[n].onTick?.(e,t)}emitMonsterKilled(e,t,n){for(let s=0;s<this.hooks.length;s++)this.hooks[s].onMonsterKilled?.(e,t,n)}emitMapChanged(e,t,n){for(let s=0;s<this.hooks.length;s++)this.hooks[s].onMapChanged?.(e,t,n)}}const ih=10,As=2e3,Es=35,Bc=55,m_="依開發要件報告規範：羅蘭攻城戰（Castle Siege）為真人大型公會戰，單人網頁版略過真版，保留公會等級養成、本機模擬成員互動與每日／每週公會任務。",sh=[{id:"guild_miracle_knights",name:"奇蹟聖殿騎士團",motto:"守護勇者大陸榮耀，五職同心共戰昆頓！【本機模擬公會】",baseLevel:3,members:[{id:"gm_valen",name:"聖騎瓦倫",classId:"dk",levelOffset:12,rank:"會長",status:"勇者大陸掛機中 [本機模擬]",weeklyContribution:480},{id:"gm_aria",name:"冰霜艾莉亞",classId:"dw",levelOffset:8,rank:"副會長",status:"失落之塔刷寶中 [本機模擬]",weeklyContribution:390},{id:"gm_elena",name:"智弓艾蓮娜",classId:"fe",levelOffset:6,rank:"戰團長",status:"冰風谷支援中 [本機模擬]",weeklyContribution:340},{id:"gm_dante",name:"魔劍但丁",classId:"mg",levelOffset:9,rank:"精銳成員",status:"亞特蘭蒂斯探索中 [本機模擬]",weeklyContribution:275},{id:"gm_sol",name:"聖導索爾",classId:"dl",levelOffset:10,rank:"精銳成員",status:"血色城堡備戰中 [本機模擬]",weeklyContribution:310}]},{id:"guild_crimson_rose",name:"血色薔薇聯盟",motto:"血色城堡速通、混沌城堡制霸！【本機模擬公會】",baseLevel:2,members:[{id:"cr_rose",name:"緋紅蘿絲",classId:"fe",levelOffset:14,rank:"會長",status:"天空之城飛行中 [本機模擬]",weeklyContribution:520},{id:"cr_nero",name:"暗夜尼祿",classId:"mg",levelOffset:10,rank:"副會長",status:"混沌城堡備戰 [本機模擬]",weeklyContribution:360},{id:"cr_garen",name:"鐵壁加倫",classId:"dk",levelOffset:5,rank:"戰團長",status:"地下城討伐中 [本機模擬]",weeklyContribution:295},{id:"cr_vex",name:"星辰維克斯",classId:"dw",levelOffset:7,rank:"精銳成員",status:"惡魔廣場熱身 [本機模擬]",weeklyContribution:250}]},{id:"guild_icarus_wardens",name:"天空之城守護者",motto:"追尋三代神翼與卓越神器！【本機模擬公會】",baseLevel:4,members:[{id:"iw_zephyr",name:"天翼西風",classId:"dl",levelOffset:16,rank:"會長",status:"天空之城巡弋中 [本機模擬]",weeklyContribution:610},{id:"iw_seraph",name:"光羽瑟拉芬",classId:"fe",levelOffset:11,rank:"副會長",status:"瑪雅合成爐鍛造中 [本機模擬]",weeklyContribution:430},{id:"iw_drake",name:"龍騎德雷克",classId:"dk",levelOffset:8,rank:"戰團長",status:"黃金怪獵殺中 [本機模擬]",weeklyContribution:380},{id:"iw_luna",name:"月影露娜",classId:"dw",levelOffset:9,rank:"精銳成員",status:"幻影寺院組隊中 [本機模擬]",weeklyContribution:315}]}];function tl(i=Date.now()){const e=new Date(i),t=new Date(e.getFullYear(),0,1),n=Math.floor((e.getTime()-t.getTime())/864e5),s=Math.ceil((n+t.getDay()+1)/7);return`${e.getFullYear()}-W${String(s).padStart(2,"0")}`}function ah(i){return 120+(Math.max(1,Math.min(ih,Math.floor(i)))-1)*90}function rh(i){if(!i)return{expBonusPct:0,zenBonusPct:0,summary:"尚未加入公會"};const e=Math.min(15,i.level*1.5),t=Math.min(25,i.level*2.5);return{expBonusPct:e,zenBonusPct:t,summary:`公會 Lv.${i.level} 加成：打怪經驗 +${e}% ｜ 金幣掉落 +${t}%`}}function nl(i){return[{id:`gq_daily_kill_${i}`,period:"daily",kind:"kill",title:"每日公會討伐令",description:"與本機模擬公會戰友共同清剿 15 隻魔物。",target:15,progress:0,claimed:!1,rewardContribution:40,rewardGuildExp:65,rewardZen:3500,rewardItemId:"jewel_bless",rewardItemQty:1},{id:`gq_daily_donate_${i}`,period:"daily",kind:"donate",title:"每日公會金庫捐獻",description:"於公會頁面捐獻金幣 1 次，壯大公會建設。",target:1,progress:0,claimed:!1,rewardContribution:35,rewardGuildExp:55,rewardZen:2500,rewardItemId:"jewel_soul",rewardItemQty:1}]}function il(i){return[{id:`gq_weekly_arena_${i}`,period:"weekly",kind:"arena",title:"每週競技榮耀挑戰",description:"完成 2 場混沌城堡或幻影寺院本機模擬競技活動。",target:2,progress:0,claimed:!1,rewardContribution:120,rewardGuildExp:180,rewardZen:12e3,rewardItemId:"box_kundun_2",rewardItemQty:1},{id:`gq_weekly_kill_${i}`,period:"weekly",kind:"kill",title:"每週公會遠征軍",description:"本週累積消滅 80 隻任意地圖魔物。",target:80,progress:0,claimed:!1,rewardContribution:150,rewardGuildExp:220,rewardZen:16e3,rewardItemId:"jewel_creation",rewardItemQty:1}]}function Os(i,e=Date.now()){const t=Va(e),n=tl(e);let s=!1;return Array.isArray(i.quests)||(i.quests=[]),i.dailyQuestsDate!==t&&(i.dailyQuestsDate=t,i.quests=[...nl(t),...i.quests.filter(a=>a.period==="weekly")],s=!0),i.weeklyQuestsKey!==n&&(i.weeklyQuestsKey=n,i.quests=[...i.quests.filter(a=>a.period==="daily"),...il(n)],s=!0),s}function g_(i,e,t,n="本機單人專屬榮耀公會，勇闖奇蹟大陸！",s=Date.now()){const a=t.trim();if(a.length<2||a.length>14)return{ok:!1,message:"公會名稱需為 2～14 個字元！"};const r=Va(s),o=tl(s),l=Math.max(1,e.level),h=[{id:"player_self",name:e.name,classId:e.classId,level:l,rank:"會長",status:"線上・公會創始會長",weeklyContribution:i.guildContribution||0,isPlayer:!0,isSimulated:!1},{id:"sim_gm_1",name:"副會長亞瑟 [本機模擬]",classId:"dk",level:l+4,rank:"副會長",status:"勇者大陸巡邏中 [本機模擬]",weeklyContribution:220,isPlayer:!1,isSimulated:!0},{id:"sim_gm_2",name:"星導梅林 [本機模擬]",classId:"dw",level:l+3,rank:"戰團長",status:"失落之塔刷怪中 [本機模擬]",weeklyContribution:195,isPlayer:!1,isSimulated:!0},{id:"sim_gm_3",name:"聖弓希爾芙 [本機模擬]",classId:"fe",level:l+2,rank:"精銳成員",status:"冰風谷聖殿祈福 [本機模擬]",weeklyContribution:170,isPlayer:!1,isSimulated:!0},{id:"sim_gm_4",name:"魔劍凱恩 [本機模擬]",classId:"mg",level:l+5,rank:"精銳成員",status:"亞特蘭蒂斯潛行中 [本機模擬]",weeklyContribution:155,isPlayer:!1,isSimulated:!0},{id:"sim_gm_5",name:"聖導奧瑞利 [本機模擬]",classId:"dl",level:l+6,rank:"精銳成員",status:"混沌城堡備戰中 [本機模擬]",weeklyContribution:185,isPlayer:!1,isSimulated:!0}],p={id:`custom_${s}`,name:a,motto:n.trim()||"本機模擬榮耀公會！",level:1,exp:0,contribution:i.guildContribution||0,joinedAt:s,isSimulated:!0,members:h,dailyQuestsDate:r,weeklyQuestsKey:o,quests:[...nl(r),...il(o)]};return i.guild=p,i.guildName=p.name,{ok:!0,message:`🎉 成功建立公會【${p.name}】（含 5 名本機模擬 AI 成員）！`}}function v_(i,e,t,n=Date.now()){const s=sh.find(p=>p.id===t);if(!s)return{ok:!1,message:"找不到該本機模擬公會。"};const a=Va(n),r=tl(n),o=Math.max(1,e.level),l=[...s.members.map(p=>({id:p.id,name:`${p.name} [本機模擬]`,classId:p.classId,level:Math.min(400,o+p.levelOffset),rank:p.rank,status:p.status,weeklyContribution:p.weeklyContribution,isPlayer:!1,isSimulated:!0})),{id:"player_self",name:e.name,classId:e.classId,level:o,rank:"精銳成員",status:"線上・新晉精銳",weeklyContribution:i.guildContribution||0,isPlayer:!0,isSimulated:!1}],h={id:s.id,name:s.name,motto:s.motto,level:s.baseLevel,exp:0,contribution:i.guildContribution||0,joinedAt:n,isSimulated:!0,members:l,dailyQuestsDate:a,weeklyQuestsKey:r,quests:[...nl(a),...il(r)]};return i.guild=h,i.guildName=h.name,{ok:!0,message:`🏰 已加入【本機模擬】公會「${h.name}」！`}}function __(i){if(!i.guild)return{ok:!1,message:"目前尚未加入任何公會。"};const e=i.guild.name;return i.guild=null,i.guildName=void 0,{ok:!0,message:`已退出公會「${e}」。`}}function oh(i,e){let t=0;for(i.exp+=Math.max(0,Math.floor(e));i.level<ih;){const n=ah(i.level);if(i.exp<n)break;i.exp-=n,i.level+=1,t+=1}return t}function x_(i,e,t=Date.now()){const n=i.guild;if(!n)return{ok:!1,message:"請先建立或加入公會！",leveledUp:0};if(e.zen<As)return{ok:!1,message:`金幣不足（每次捐獻需 ${As.toLocaleString()} Zen）`,leveledUp:0};Os(n,t),e.zen-=As,n.contribution+=Es,i.guildContribution=n.contribution;const s=n.members.find(r=>r.isPlayer);s&&(s.weeklyContribution+=Es,s.level=e.level);const a=oh(n,Bc);return Ea(i,"donate",1,t),{ok:!0,leveledUp:a,message:a>0?`🎉 捐獻成功！公會提升至 Lv.${n.level}（貢獻 +${Es}）！`:`💰 公會捐獻成功！獲得貢獻 +${Es}、公會經驗 +${Bc}。`}}function Ea(i,e,t=1,n=Date.now()){const s=i.guild;if(!s||t<=0)return[];Os(s,n);const a=[];for(const r of s.quests){if(r.kind!==e||r.claimed)continue;const o=r.progress>=r.target;r.progress=Math.min(r.target,r.progress+t),!o&&r.progress>=r.target&&a.push(r)}return a}function y_(i,e,t,n=Date.now()){const s=i.guild;if(!s)return{ok:!1,message:"尚未加入公會。",leveledUp:0};Os(s,n);const a=s.quests.find(h=>h.id===t);if(!a)return{ok:!1,message:"找不到該公會任務。",leveledUp:0};if(a.claimed)return{ok:!1,message:"該公會任務獎勵已領取。",leveledUp:0};if(a.progress<a.target)return{ok:!1,message:`任務尚未完成（${a.progress}/${a.target}）`,leveledUp:0};a.claimed=!0,s.contribution+=a.rewardContribution,i.guildContribution=s.contribution;const r=s.members.find(h=>h.isPlayer);r&&(r.weeklyContribution+=a.rewardContribution,r.level=e.level);const o=oh(s,a.rewardGuildExp);e.zen+=a.rewardZen;let l="";if(a.rewardItemId){const h=a.rewardItemQty??1;yt(e,Fe(a.rewardItemId,{quantity:h})),l=` + 任務寶物 ×${h}`}return{ok:!0,leveledUp:o,message:`🎁 已領取【${a.title}】獎勵：貢獻 +${a.rewardContribution}、Zen +${a.rewardZen.toLocaleString()}${l}${o>0?`（公會升至 Lv.${s.level}！）`:""}`}}function b_(i){const e=i.guild;return!e||!Array.isArray(e.quests)?0:e.quests.filter(t=>!t.claimed&&t.progress>=t.target).length}const Oc=[{id:"gi_lor_goblin_1",templateId:"golden_goblin",mapId:"lorencia",x:1180,y:1120,spotName:"勇者大陸・城南廣場外",boxTier:1},{id:"gi_lor_dragon_1",templateId:"golden_dragon",mapId:"lorencia",x:1540,y:910,spotName:"勇者大陸・東郊龍林",boxTier:3},{id:"gi_dev_titan_1",templateId:"golden_titan",mapId:"devias",x:1480,y:1080,spotName:"冰風谷・冰原高地",boxTier:2},{id:"gi_atl_lizard_1",templateId:"golden_lizard_king",mapId:"atlans",x:1320,y:1120,spotName:"亞特蘭蒂斯・珊瑚神殿",boxTier:4},{id:"gi_lt_tantalos_1",templateId:"golden_tantalos",mapId:"losttower",x:1320,y:1060,spotName:"失落之塔・中層大廳",boxTier:5}],Nr=1200*1e3,M_=600*1e3,Tn=[{id:"wb_ice_golem",templateId:"wb_ice_golem",name:"冰霜巨魔",title:"極寒世界 BOSS",mapId:"devias",x:1220,y:860,respawnCycleMs:1800*1e3,recommendedLevel:50,boxTier:2,signatureSkillName:"極地冰暴衝擊波",lore:"盤踞冰風谷深處的遠古冰霜泰坦，揮動極寒冰核凍結整片戰場，擊殺必掉昆頓寶盒 +2 與高階寶石。"},{id:"wb_hydra",templateId:"wb_hydra",name:"深海霸主・九頭蛇",title:"深海世界 BOSS",mapId:"atlans",x:1180,y:780,respawnCycleMs:2700*1e3,recommendedLevel:110,boxTier:4,signatureSkillName:"深海毀滅雷射光束",lore:"亞特蘭蒂斯的傳說多頭海怪霸主，釋放高能水壓光束橫掃全場，擊殺必掉昆頓寶盒 +4 與洛克之羽。"},{id:"wb_kundun",templateId:"wb_kundun",name:"魔王昆頓",title:"終極暗黑世界 BOSS",mapId:"losttower",x:1180,y:720,respawnCycleMs:3600*1e3,recommendedLevel:220,boxTier:5,signatureSkillName:"暗黑煉獄魔光",lore:"奇蹟大陸的終極黑暗魔王！降臨失落之塔釋放毀滅魔光與地獄火雨，擊殺必掉昆頓寶盒 +5 與神鷹之羽。"}],Do=[{tier:1,label:"血色城堡 1 階",reqLevel:1,ticketId:"ticket_blood_castle",monsterLevel:14,statScale:1,rewardExp:4500,rewardZen:18e3,rewardJewels:2,rewardBoxTier:1,bcClearTarget:6,timeLimitSec:180},{tier:2,label:"血色城堡 2 階",reqLevel:40,ticketId:"ticket_bc_2",monsterLevel:48,statScale:3.2,rewardExp:22e3,rewardZen:42e3,rewardJewels:3,rewardBoxTier:2,bcClearTarget:7,timeLimitSec:180},{tier:3,label:"血色城堡 3 階",reqLevel:80,ticketId:"ticket_bc_3",monsterLevel:96,statScale:8.5,rewardExp:78e3,rewardZen:85e3,rewardJewels:4,rewardBoxTier:3,bcClearTarget:8,timeLimitSec:180},{tier:4,label:"血色城堡 4 階",reqLevel:150,ticketId:"ticket_bc_4",monsterLevel:170,statScale:20,rewardExp:21e4,rewardZen:165e3,rewardJewels:5,rewardBoxTier:4,bcClearTarget:9,timeLimitSec:180},{tier:5,label:"血色城堡 5 階",reqLevel:240,ticketId:"ticket_bc_5",monsterLevel:280,statScale:42,rewardExp:52e4,rewardZen:32e4,rewardJewels:6,rewardBoxTier:5,bcClearTarget:10,timeLimitSec:180}],No=[{tier:1,label:"惡魔廣場 1 階",reqLevel:1,ticketId:"ticket_devil_square",monsterLevel:14,statScale:1,rewardExp:5200,rewardZen:2e4,rewardJewels:2,rewardBoxTier:1,bcClearTarget:0,timeLimitSec:120},{tier:2,label:"惡魔廣場 2 階",reqLevel:40,ticketId:"ticket_ds_2",monsterLevel:50,statScale:3.3,rewardExp:26e3,rewardZen:48e3,rewardJewels:3,rewardBoxTier:2,bcClearTarget:0,timeLimitSec:120},{tier:3,label:"惡魔廣場 3 階",reqLevel:80,ticketId:"ticket_ds_3",monsterLevel:98,statScale:8.8,rewardExp:88e3,rewardZen:96e3,rewardJewels:4,rewardBoxTier:3,bcClearTarget:0,timeLimitSec:120},{tier:4,label:"惡魔廣場 4 階",reqLevel:150,ticketId:"ticket_ds_4",monsterLevel:175,statScale:21,rewardExp:24e4,rewardZen:185e3,rewardJewels:5,rewardBoxTier:4,bcClearTarget:0,timeLimitSec:120},{tier:5,label:"惡魔廣場 5 階",reqLevel:240,ticketId:"ticket_ds_5",monsterLevel:285,statScale:44,rewardExp:6e5,rewardZen:36e4,rewardJewels:6,rewardBoxTier:5,bcClearTarget:0,timeLimitSec:120}],Oa=[{id:"sim_ares",name:"聖騎士阿瑞斯",classLabel:"騎士",paceFactor:1.05},{id:"sim_lyra",name:"冰霜魔導師莉亞",classLabel:"魔導師",paceFactor:.92},{id:"sim_erin",name:"聖射手艾琳",classLabel:"聖射手",paceFactor:.78},{id:"sim_kain",name:"魔劍士凱恩",classLabel:"魔劍士",paceFactor:.62}];function sl(i){return Do.find(e=>e.tier===i)??Do[0]}function al(i){return No.find(e=>e.tier===i)??No[0]}function zc(i,e,t){const n=e==="blood_castle"?sl(t):al(t);let s=0;for(const a of i.inventory)a.templateId===n.ticketId&&(s+=a.quantity);return s}function Hc(i,e,t,n){const s=e==="blood_castle"?sl(t):al(t),a=Oe(s.ticketId);if(i.level<s.reqLevel)return{ok:!1,reason:`進入「${s.label}」需達 Lv.${s.reqLevel}（目前 Lv.${i.level}）`,ticketName:a.name};const r=i.inventory.findIndex(o=>o.templateId===s.ticketId&&o.quantity>0);return r===-1?{ok:!1,reason:`缺少入場門票【${a.name}】（可於瑪雅合成爐合成或打怪掉落）`,ticketName:a.name}:(i.inventory[r].quantity-=1,i.inventory[r].quantity<=0&&i.inventory.splice(r,1),{ok:!0,ticketName:a.name})}function S_(i,e,t,n){const s=sl(i);return{tier:i,spec:s,stage:"break_gate",timeRemainingSec:s.timeLimitSec,elapsedSec:0,gateBroken:!1,courtyardKills:0,courtyardTarget:s.bcClearTarget,statueShattered:!1,hasArchangelWeapon:!1,weaponDelivered:!1,returnMapId:e==="blood_castle"||e==="devil_square"?"lorencia":e,returnX:t,returnY:n,settled:!1}}function w_(i){return i.stage!=="break_gate"||i.settled?!1:(i.gateBroken=!0,i.stage="clear_monsters",!0)}function E_(i){return i.stage!=="clear_monsters"||i.settled?{stageAdvanced:!1}:(i.courtyardKills=Math.min(i.courtyardTarget,i.courtyardKills+1),i.courtyardKills>=i.courtyardTarget?(i.stage="shatter_statue",{stageAdvanced:!0}):{stageAdvanced:!1})}function T_(i){return i.stage!=="shatter_statue"||i.settled?!1:(i.statueShattered=!0,i.stage="deliver_weapon",!0)}function A_(i){return i.stage!=="deliver_weapon"||i.settled?!1:(i.hasArchangelWeapon=!0,!0)}function Ur(i,e,t,n){if(i.settled&&i.result)return i.result;i.settled=!0;for(let c=e.inventory.length-1;c>=0;c--)e.inventory[c].templateId==="quest_archangel_weapon"&&e.inventory.splice(c,1);if(!n){i.stage="failed";const c={kind:"blood_castle",tier:i.tier,victory:!1,title:`${i.spec.label} 挑戰結束`,subtitle:"時間耗盡，未能於限時內交回大天使武器。",expGained:Math.round(i.spec.rewardExp*.2),zenGained:Math.round(i.spec.rewardZen*.25),levelsGained:0,itemsGranted:[],elapsedSec:Math.round(i.elapsedSec)},f=Pi(e,c.expGained);return c.levelsGained=f.levelsGained,e.zen+=c.zenGained,i.result=c,c}i.weaponDelivered=!0,i.stage="completed";const s=Math.min(.35,i.timeRemainingSec/i.spec.timeLimitSec*.45),a=Math.round(i.spec.rewardExp*(1+s)),r=Math.round(i.spec.rewardZen*(1+s)),o=Pi(e,a);e.zen+=r;const l=[],h=Math.max(1,Math.ceil(i.spec.rewardJewels*.5)),p=Math.max(1,Math.floor(i.spec.rewardJewels*.5));yt(e,Fe("jewel_bless",{quantity:h})),l.push(`祝福寶石 ×${h}`),yt(e,Fe("jewel_soul",{quantity:p})),l.push(`靈魂寶石 ×${p}`),yt(e,Fe("jewel_chaos",{quantity:1})),l.push("瑪雅寶石 ×1");const u=`box_kundun_${i.spec.rewardBoxTier}`;yt(e,Fe(u,{quantity:1})),l.push(`🎁 昆頓寶盒 +${i.spec.rewardBoxTier} ×1`),i.tier>t.bloodCastleTierCleared&&(t.bloodCastleTierCleared=i.tier);const d={kind:"blood_castle",tier:i.tier,victory:!0,title:`🏆 ${i.spec.label} 完美通關！`,subtitle:`已成功交回大天使武器（耗時 ${Math.round(i.elapsedSec)} 秒，速度加成 +${Math.round(s*100)}%）`,expGained:a,zenGained:r,levelsGained:o.levelsGained,itemsGranted:l,elapsedSec:Math.round(i.elapsedSec)};return i.result=d,d}function C_(i){switch(i.stage){case"break_gate":return{stepNumber:1,label:"階段 1/4：擊破血色城門",detail:"突破石橋防線並摧毀前方的「血色城門」！"};case"clear_monsters":return{stepNumber:2,label:`階段 2/4：肅清城內魔物 (${i.courtyardKills}/${i.courtyardTarget})`,detail:"消滅城內所有血色骷髏騎士與法師，解除水晶雕像封印！"};case"shatter_statue":return{stepNumber:3,label:"階段 3/4：擊碎水晶雕像",detail:"封印已解除！前往北側聖壇擊碎「水晶雕像」奪回大天使武器！"};case"deliver_weapon":return{stepNumber:4,label:i.hasArchangelWeapon?"階段 4/4：交回大天使武器":"階段 4/4：拾取大天使武器",detail:i.hasArchangelWeapon?"已取得大天使武器！請返回南側交給「大天使使者」結算豐厚獎勵！":"水晶雕像已碎裂！請拾取地上的黃金光柱「大天使聖潔武器」！"};case"completed":return{stepNumber:4,label:"通關完成！",detail:"大天使武器已成功交回！"};default:return{stepNumber:4,label:"挑戰結束",detail:"限時已結束，即將返回大陸。"}}}function R_(i,e,t,n){const s=al(i),a={};for(const r of Oa)a[r.id]=0;return{tier:i,spec:s,wave:1,maxWaves:4,waveTimerSec:0,timeRemainingSec:s.timeLimitSec,elapsedSec:0,score:0,kills:0,simScores:a,returnMapId:e==="blood_castle"||e==="devil_square"?"lorencia":e,returnX:t,returnY:n,settled:!1}}function I_(i,e){if(i.settled)return 0;i.kills+=1;const t=1+(i.tier-1)*.55,n=1+(i.wave-1)*.35,a=Math.round((e?650:120)*t*n);return i.score+=a,a}function P_(i,e,t){if(i.settled)return{shouldSpawnNextWave:!1,timeExpired:!1};i.elapsedSec+=e,i.waveTimerSec+=e,i.timeRemainingSec=Math.max(0,i.timeRemainingSec-e);const n=3200*(1+(i.tier-1)*.55),s=Math.min(1,i.elapsedSec/Math.max(1,i.spec.timeLimitSec));for(let l=0;l<Oa.length;l++){const h=Oa[l],p=1+Math.sin(s*Math.PI*4+l*1.1)*.06,u=Math.round(n*h.paceFactor*s*p);u>(i.simScores[h.id]??0)&&(i.simScores[h.id]=u)}let a=!1;const r=i.spec.timeLimitSec/i.maxWaves;i.wave<i.maxWaves&&(i.waveTimerSec>=r||t===0&&i.waveTimerSec>=4)&&(i.wave+=1,i.waveTimerSec=0,a=!0);const o=i.timeRemainingSec<=0;return{shouldSpawnNextWave:a,timeExpired:o}}function lh(i,e,t){const n=[{id:"player",name:e,classLabel:t,score:i.score,isPlayer:!0,isSimulated:!1,rank:1},...Oa.map(s=>({id:s.id,name:`${s.name} [本機模擬]`,classLabel:s.classLabel,score:i.simScores[s.id]??0,isPlayer:!1,isSimulated:!0,rank:1}))];n.sort((s,a)=>a.score!==s.score?a.score-s.score:s.isPlayer?-1:1);for(let s=0;s<n.length;s++)n[s].rank=s+1;return n}function L_(i,e,t,n){if(i.settled&&i.result)return i.result;i.settled=!0;const s=lh(i,e.name,t),r=s.find(f=>f.isPlayer).rank,o=r===1?1.5:r===2?1.25:r===3?1.05:.85,l=Math.round(i.spec.rewardExp*o+i.score*.8),h=Math.round(i.spec.rewardZen*o+i.score*2),p=Pi(e,l);e.zen+=h;const u=[],d=Math.max(1,Math.round(i.spec.rewardJewels*(r<=2?1.2:.8)));if(yt(e,Fe("jewel_soul",{quantity:d})),u.push(`靈魂寶石 ×${d}`),yt(e,Fe("jewel_bless",{quantity:Math.max(1,Math.floor(d*.7))})),u.push(`祝福寶石 ×${Math.max(1,Math.floor(d*.7))}`),r<=2){const f=`box_kundun_${i.spec.rewardBoxTier}`;yt(e,Fe(f,{quantity:1})),u.push(`🎁 昆頓寶盒 +${i.spec.rewardBoxTier} ×1`)}i.score>n.devilSquareBestScore&&(n.devilSquareBestScore=i.score),(!n.devilSquareBestRank||r<n.devilSquareBestRank)&&(n.devilSquareBestRank=r);const c={kind:"devil_square",tier:i.tier,victory:r<=3,title:`🔥 ${i.spec.label} 結算：第 ${r} 名！`,subtitle:`總積分 ${i.score.toLocaleString()} 分 · 擊殺 ${i.kills} 隻魔物（含本機模擬玩家排名）`,expGained:l,zenGained:h,levelsGained:p.levelsGained,itemsGranted:u,elapsedSec:Math.round(i.elapsedSec),rankings:s,playerRank:r,playerScore:i.score};return i.result=c,c}function za(i,e){if(e==="basic_attack")return!0;const t=Ua[e];return t?t.isWeaponSkill?!0:i.learnedSkills.includes(e):!1}function Uo(i,e){const t=Oe(e.templateId);if(t.category!=="skillbook"||!t.teachesSkillId)return{canLearn:!1,alreadyLearned:!1,skill:null,reason:"非技能書物品"};const n=vn(t.teachesSkillId);return n.classes.includes(i.classId)?i.learnedSkills.includes(n.id)?{canLearn:!1,alreadyLearned:!0,skill:n,reason:`已習得「${n.name}」`}:i.level<n.reqLevel?{canLearn:!1,alreadyLearned:!1,skill:n,reason:`等級不足（需達 Lv.${n.reqLevel}，目前 Lv.${i.level}）`}:n.reqJobTier&&i.jobTier<n.reqJobTier?{canLearn:!1,alreadyLearned:!1,skill:n,reason:"需先完成二轉轉職（冰風谷祭司賽維娜）"}:{canLearn:!0,alreadyLearned:!1,skill:n}:{canLearn:!1,alreadyLearned:!1,skill:n,reason:"非本職業可用技能書"}}function k_(i,e){const t=i.inventory.findIndex(r=>r.uid===e);if(t===-1)return{ok:!1,message:"背包中找不到該技能書。"};const n=i.inventory[t],s=Uo(i,n);if(!s.canLearn||!s.skill)return{ok:!1,message:s.reason??"無法學習此技能書。"};n.quantity-=1,n.quantity<=0&&i.inventory.splice(t,1),i.learnedSkills.push(s.skill.id);let a=!1;return!i.skillBar.includes(s.skill.id)&&i.skillBar.length<5&&(i.skillBar.push(s.skill.id),a=!0),{ok:!0,skillId:s.skill.id,skillName:s.skill.name,autoSlotted:a,message:`📖 成功習得技能【${s.skill.name}】！${a?"（已自動配置至技能列）":"（可在角色技能頁配置至快捷列）"}`}}function D_(i){return Object.values(Ua).filter(e=>!e.isWeaponSkill&&e.id!=="basic_attack"&&e.classes.includes(i.classId))}function N_(i,e){if(!za(i,e))return{ok:!1,message:"尚未學習此技能！"};const t=i.skillBar.indexOf(e);return t!==-1?i.skillBar.length<=1?{ok:!1,message:"技能列至少保留 1 個技能。"}:(i.skillBar.splice(t,1),{ok:!0,message:`已將「${vn(e).name}」移出快捷列。`}):(i.skillBar.length>=5?i.skillBar[4]=e:i.skillBar.push(e),{ok:!0,message:`已將「${vn(e).name}」配置至快捷列！`})}const Gc=900*1e3,qc=600*1e3;class U_{phase3;goldenHotspots=[];goldenInvasionActive=!1;constructor(e,t=Date.now()){this.phase3=e?{...e,dailyQuestProgress:{...e.dailyQuestProgress??{}},worldBossStates:{...e.worldBossStates??{}}}:{dailyQuestProgress:{},bloodCastleTierCleared:0,devilSquareBestScore:0,worldBossStates:{}},this.ensureSchedulesInitialized(t)}ensureSchedulesInitialized(e){this.phase3.goldenInvasionNextAt||(this.phase3.goldenInvasionNextAt=e+90*1e3),this.phase3.goldenInvasionEndsAt&&this.phase3.goldenInvasionEndsAt>e&&this.activateGoldenHotspots(this.phase3.goldenInvasionEndsAt),this.phase3.worldBossStates||(this.phase3.worldBossStates={});for(let t=0;t<Tn.length;t++){const n=Tn[t];if(!this.phase3.worldBossStates[n.id]){const a=t===0;this.phase3.worldBossStates[n.id]={bossId:n.id,active:a,nextSpawnAt:a?e:e+n.respawnCycleMs}}}this.syncWorldBossNextAt()}activateGoldenHotspots(e){this.goldenInvasionActive=!0,this.phase3.goldenInvasionEndsAt=e,this.goldenHotspots.length===0&&(this.goldenHotspots=Oc.map(t=>({blueprint:t,alive:!0})))}syncWorldBossNextAt(){let e=1/0;const t=this.phase3.worldBossStates??{};for(const n of Tn){const s=t[n.id];if(s){if(s.active){e=0;break}s.nextSpawnAt<e&&(e=s.nextSpawnAt)}}e<1/0&&(this.phase3.worldBossNextAt=e)}tick(e=Date.now()){const t=[];if(this.goldenInvasionActive){const s=this.phase3.goldenInvasionEndsAt??0,a=this.goldenHotspots.filter(r=>r.alive).length;(e>=s||a===0)&&(this.goldenInvasionActive=!1,this.goldenHotspots=[],this.phase3.goldenInvasionEndsAt=void 0,this.phase3.goldenInvasionNextAt=e+Nr)}else this.phase3.goldenInvasionNextAt&&e>=this.phase3.goldenInvasionNextAt&&t.push(this.triggerGoldenInvasion(e));const n=this.phase3.worldBossStates??{};for(const s of Tn){const a=n[s.id];a&&!a.active&&e>=a.nextSpawnAt&&(a.active=!0,t.push({kind:"world_boss",title:`👑 世界 BOSS【${s.name}】已降臨！`,body:`${s.name}（Lv.${s.recommendedLevel}+）已現身，擊殺必掉昆頓寶盒 +${s.boxTier}！`,mapId:s.mapId}))}return this.syncWorldBossNextAt(),t}triggerGoldenInvasion(e=Date.now()){return this.goldenHotspots=Oc.map(t=>({blueprint:t,alive:!0})),this.goldenInvasionActive=!0,this.phase3.goldenInvasionEndsAt=e+M_,this.phase3.goldenInvasionNextAt=e+Nr,{kind:"golden_invasion",title:"🐉 黃金怪入侵開始！",body:"黃金哥布林、黃金泰坦、黃金龍、黃金蜥蜴王已現身各大開放地圖，擊殺必掉昆頓寶盒！",mapId:"lorencia"}}triggerWorldBoss(e,t=Date.now()){const n=Tn.find(s=>s.id===e);return n?(this.phase3.worldBossStates||(this.phase3.worldBossStates={}),this.phase3.worldBossStates[e]={bossId:e,active:!0,nextSpawnAt:t},this.syncWorldBossNextAt(),{kind:"world_boss",title:`👑 世界 BOSS【${n.name}】強制降臨！`,body:`${n.name} 已於目標地圖甦醒，快前往挑戰奪取昆頓寶盒 +${n.boxTier}！`,mapId:n.mapId}):null}markGoldenKilled(e,t=Date.now()){const n=this.goldenHotspots.find(a=>a.blueprint.id===e);n&&n.alive&&(n.alive=!1,this.phase3.goldenKillsTotal=(this.phase3.goldenKillsTotal??0)+1),this.goldenHotspots.filter(a=>a.alive).length===0&&this.goldenInvasionActive&&(this.goldenInvasionActive=!1,this.phase3.goldenInvasionEndsAt=void 0,this.phase3.goldenInvasionNextAt=t+Nr)}markWorldBossDefeated(e,t=Date.now()){const n=Tn.find(a=>a.id===e);if(!n)return null;this.phase3.worldBossStates||(this.phase3.worldBossStates={});const s={bossId:e,active:!1,lastDefeatedAt:t,nextSpawnAt:t+n.respawnCycleMs};return this.phase3.worldBossStates[e]=s,this.phase3.worldBossKillsTotal=(this.phase3.worldBossKillsTotal??0)+1,this.syncWorldBossNextAt(),s}getActiveGoldenForMap(e){return this.goldenInvasionActive?this.goldenHotspots.filter(t=>t.alive&&t.blueprint.mapId===e):[]}getActiveWorldBossesForMap(e){const t=this.phase3.worldBossStates??{};return Tn.filter(n=>n.mapId===e&&!!t[n.id]?.active)}getWorldBossState(e){return this.phase3.worldBossStates?.[e]}getHudSummary(e=Date.now()){const t=this.goldenHotspots.filter(f=>f.alive),n=Array.from(new Set(t.map(f=>f.blueprint.mapId))),s=this.goldenInvasionActive?Math.max(0,(this.phase3.goldenInvasionEndsAt??e)-e):0,a=this.goldenInvasionActive?0:Math.max(0,(this.phase3.goldenInvasionNextAt??e)-e),r=this.phase3.worldBossStates??{},o=Tn.filter(f=>!!r[f.id]?.active);let l=Tn[0],h=1/0,p=!1;if(o.length>0)l=o[0],h=0,p=!0;else for(const f of Tn){const g=r[f.id],m=Math.max(0,(g?.nextSpawnAt??e+f.respawnCycleMs)-e);m<h&&(h=m,l=f)}const u=e%Gc,d=u<qc,c=d?qc-u:Gc-u;return{goldenActive:this.goldenInvasionActive&&t.length>0,goldenRemainingAlive:t.length,goldenRemainingMs:s,goldenNextInMs:a,goldenActiveMaps:n,nextWorldBoss:{blueprint:l,active:p,inMs:Number.isFinite(h)?h:0},activeWorldBosses:o,dungeonNextOpenInMs:c,dungeonOpenNow:d}}}function an(i){const e=Math.max(0,Math.ceil(i/1e3)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),s=e%60;return t>0?`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}class F_{items;capacity;cursor=0;activeCount=0;constructor(e=300){this.capacity=e,this.items=new Array(e);for(let t=0;t<e;t++)this.items[t]={active:!1,kind:"spark",x:0,y:0,vx:0,vy:0,size:4,endSize:0,age:0,maxAge:.5,color:"#ffffff",secondaryColor:"#ffffff",alpha:1,angle:0,angularVel:0}}spawn(e,t,n,s,a,r,o,l,h,p="#ffffff",u=0,d=0,c=1){if(c<1&&e!=="ring"&&e!=="pillar"&&e!=="slash_arc"&&this.activeCount>=Math.floor(this.capacity*c))return;let f=this.items[this.cursor];for(let g=0;g<this.capacity;g++){const m=(this.cursor+g)%this.capacity;if(!this.items[m].active){f=this.items[m],this.cursor=(m+1)%this.capacity;break}}f.active?this.cursor=(this.cursor+1)%this.capacity:this.activeCount+=1,f.active=!0,f.kind=e,f.x=t,f.y=n,f.vx=s,f.vy=a,f.size=r,f.endSize=o,f.age=0,f.maxAge=l,f.color=h,f.secondaryColor=p,f.alpha=1,f.angle=u,f.angularVel=d}update(e){let t=0;for(let n=0;n<this.capacity;n++){const s=this.items[n];if(s.active){if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}s.x+=s.vx*e,s.y+=s.vy*e,s.angle+=s.angularVel*e,s.alpha=1-s.age/s.maxAge,t+=1}}this.activeCount=t}clear(){for(let e=0;e<this.capacity;e++)this.items[e].active=!1;this.activeCount=0}}class B_{items;capacity;cursor=0;activeCount=0;constructor(e=40){this.capacity=e,this.items=new Array(e);for(let t=0;t<e;t++)this.items[t]={active:!1,x:0,y:0,vy:-36,text:"",style:"normal",age:0,maxAge:.9,scale:1}}spawn(e,t,n,s){let a=this.items[this.cursor];for(let r=0;r<this.capacity;r++){const o=(this.cursor+r)%this.capacity;if(!this.items[o].active){a=this.items[o],this.cursor=(o+1)%this.capacity;break}}a.active?this.cursor=(this.cursor+1)%this.capacity:this.activeCount+=1,a.active=!0,a.x=e+(Math.random()-.5)*18,a.y=t,a.vy=s==="excellent"?-46:s==="exp"?-28:-38,a.text=n,a.style=s,a.age=0,a.maxAge=s==="excellent"?1.15:s==="loot"?1.25:.85,a.scale=s==="excellent"?1.28:s==="crit"?1.15:1}update(e){let t=0;for(let n=0;n<this.capacity;n++){const s=this.items[n];if(s.active){if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}s.y+=s.vy*e,s.vy*=Math.pow(.28,e),t+=1}}this.activeCount=t}clear(){for(let e=0;e<this.capacity;e++)this.items[e].active=!1;this.activeCount=0}}class O_{items;capacity;cursor=0;activeCount=0;constructor(e=60){this.capacity=e,this.items=new Array(e);for(let t=0;t<e;t++)this.items[t]={active:!1,fromPlayer:!0,style:"arrow",x:0,y:0,vx:0,vy:0,angle:0,age:0,maxAge:1,radius:14,color:"#ffffff",accentColor:"#ffffff",skillId:"basic_attack",piercing:!1,wobblePhase:0,wobbleAmp:0,damageOverride:0,hitCount:0}}spawn(e){let t=this.items[this.cursor];for(let n=0;n<this.capacity;n++){const s=(this.cursor+n)%this.capacity;if(!this.items[s].active){t=this.items[s],this.cursor=(s+1)%this.capacity;break}}t.active?this.cursor=(this.cursor+1)%this.capacity:this.activeCount+=1,t.active=!0,t.age=0,t.hitCount=0,t.fromPlayer=e.fromPlayer,t.style=e.style,t.x=e.x,t.y=e.y,t.vx=e.vx,t.vy=e.vy,t.angle=e.angle,t.maxAge=e.maxAge,t.radius=e.radius,t.color=e.color,t.accentColor=e.accentColor,t.skillId=e.skillId,t.piercing=e.piercing,t.wobblePhase=e.wobblePhase,t.wobbleAmp=e.wobbleAmp,t.damageOverride=e.damageOverride}clear(){for(let e=0;e<this.capacity;e++)this.items[e].active=!1;this.activeCount=0}}const z_=50,H_=420*420,G_=920*920;class q_{player;derived;map;monsters=[];drops=[];activeBuffs=[];skillCooldowns={};particles=new F_(300);floatingTexts=new B_(40);projectiles=new O_(60);quality;extensions=new p_;worldEvents;phase4;bloodCastle=null;devilSquare=null;aiParty=[];chaosCastle=null;illusionTemple=null;lastInstanceSummary=null;playerFacing=Math.PI*.5;playerAnimPhase=0;playerMoving=!1;playerAttackAnim=0;playerHitFlash=0;playerGlobalCd=0;moveTarget=null;targetMonsterId=null;pendingNpcId=null;joystickVec={x:0,y:0};cameraX=0;cameraY=0;worldTime=0;portalCooldown=0;hpPotCooldown=0;mpPotCooldown=0;regenAccum=0;nextMonsterId=1;nextDropId=1;saveManager;callbacks;ambientTimer=0;eventCheckAccum=0;dailyResetCheckAccum=0;constructor(e,t,n={},s,a,r){this.player=e,this.saveManager=t,this.callbacks=n,this.quality=s??new Xc,this.worldEvents=new U_(a),Ns(this.worldEvents.phase3,this.player.level);const o=jd();this.phase4=r?{...o,...r,aiPartyMembers:Array.isArray(r.aiPartyMembers)?r.aiPartyMembers.map(l=>({...l})):[],pkSim:{...o.pkSim,...r.pkSim??{}},chatLog:Array.isArray(r.chatLog)?[...r.chatLog]:[]}:o,this.phase4.guild&&(Os(this.phase4.guild),this.phase4.guildContribution=this.phase4.guild.contribution),this.saveManager?.setPhase3Provider(()=>this.worldEvents.phase3),this.saveManager?.setPhase4Provider(()=>this.phase4),this.map=Ec(e.mapId),this.derived=Co(this.player,this.activeBuffs),this.player.hp=Math.min(this.derived.maxHp,Math.max(1,this.player.hp)),this.player.mp=Math.min(this.derived.maxMp,Math.max(0,this.player.mp)),this.cameraX=this.player.x,this.cameraY=this.player.y,this.populateMapMonsters(),this.syncEventMonstersForCurrentMap(),this.syncAiParty(!0)}recomputeStats(){this.derived=Co(this.player,this.activeBuffs),this.player.hp>this.derived.maxHp&&(this.player.hp=this.derived.maxHp),this.player.mp>this.derived.maxMp&&(this.player.mp=this.derived.maxMp)}markDirty(){this.saveManager?.markDirty(),this.callbacks.onPlayerMutated?.()}getActiveSkillSlots(){const e=[...this.player.skillBar],t=nv(this.player);return t&&!e.includes(t)&&(e.length<5?e.push(t):e[4]=t),e.slice(0,5)}populateMapMonsters(){this.monsters=[],this.drops=[],this.projectiles.clear(),this.particles.clear(),this.floatingTexts.clear();for(const e of this.map.spots)for(let t=0;t<e.count;t++){let n;e.isBossSpot&&t===0?n=e.monsterIds[e.monsterIds.length-1]:n=e.monsterIds[t%e.monsterIds.length];const s=kc(n),a=t/Math.max(1,e.count)*Math.PI*2+t%3*.4,r=e.isBossSpot&&t===0?12:35+t*53%Math.max(40,e.radius-30),o=Math.max(90,Math.min(this.map.width-90,e.x+Math.cos(a)*r)),l=Math.max(90,Math.min(this.map.height-90,e.y+Math.sin(a)*r));this.monsters.push({id:this.nextMonsterId++,templateId:n,template:s,spot:e,x:o,y:l,homeX:o,homeY:l,vx:0,vy:0,facing:a,hp:s.maxHp,maxHp:s.maxHp,alive:!0,respawnTimer:0,aiTimer:Math.random()*.12,attackCooldown:.4+Math.random()*.6,hitFlash:0,deathAnim:0,beamTimer:0,beamTargetX:o,beamTargetY:l,patrolX:o,patrolY:l,patrolWait:1+Math.random()*2,aggroed:!1,sleeping:!1,stuckTimer:0,lastCheckX:o,lastCheckY:l,unstuckAngle:0,unstuckTimer:0,animPhase:Math.random()*Math.PI*2})}}canEnterMap(e,t){const n=cn[e];if(!n)return{ok:!1,reason:"未知地圖",cost:0};if(n.requiresWings&&!el(this.player))return{ok:!1,reason:"進入「天空之城」必須裝備翅膀或恐龍獸！",cost:0};const s=t?n.warpReqLevel:n.walkReqLevel;if(this.player.level<s)return{ok:!1,reason:`${t?"傳送":"步行"}進入「${n.name}」需達 Lv.${s}（目前 Lv.${this.player.level}）`,cost:n.warpCost};const a=t?n.warpCost:0;return t&&this.player.zen<a?{ok:!1,reason:`傳送費用不足（需 ${a.toLocaleString()} Zen）`,cost:a}:{ok:!0,cost:a}}changeMap(e,t={}){const n=!!t.viaWarp;if(!t.bypassChecks){const a=this.canEnterMap(e,n);if(!a.ok)return this.callbacks.onToast?.(a.reason??"無法切換地圖","danger"),{ok:!1,reason:a.reason};n&&a.cost>0&&(this.player.zen-=a.cost)}const s=this.player.mapId;return this.map=Ec(e),this.player.mapId=e,this.player.x=t.x??this.map.spawnX,this.player.y=t.y??this.map.spawnY,this.cameraX=this.player.x,this.cameraY=this.player.y,this.moveTarget=null,this.targetMonsterId=null,this.pendingNpcId=null,this.portalCooldown=1.6,e!=="blood_castle"&&(this.bloodCastle=null),e!=="devil_square"&&(this.devilSquare=null),e!=="chaos_castle"&&(this.chaosCastle=null),e!=="illusion_temple"&&(this.illusionTemple=null),this.populateMapMonsters(),this.syncEventMonstersForCurrentMap(),this.syncAiParty(!0),this.particles.spawn("ring",this.player.x,this.player.y,0,0,14,86,.65,"#38bdf8","#fde047"),this.extensions.emitMapChanged(s,e,{player:this.player,mapId:e,timestamp:Date.now()}),this.saveManager?.flushNow(this.player),this.callbacks.onMapChanged?.(this.map),this.callbacks.onPlayerMutated?.(),this.callbacks.onToast?.(`已抵達【${this.map.name}】${this.map.subtitle}`,"gold"),{ok:!0}}isInInstance(){return Bs(this.map.id)}spawnDynamicMonster(e,t,n,s={}){const a=kc(e),r=s.statScale??1,o=r===1&&s.levelOverride===void 0?a:{...a,level:s.levelOverride??a.level,maxHp:Math.max(10,Math.round(a.maxHp*r)),atkMin:Math.round(a.atkMin*Math.pow(r,.72)),atkMax:Math.round(a.atkMax*Math.pow(r,.72)),defense:Math.round(a.defense*Math.pow(r,.7)),exp:Math.round(a.exp*r),zenMin:Math.round(a.zenMin*r),zenMax:Math.round(a.zenMax*r)},l={id:`dyn_${this.nextMonsterId}`,name:o.name,x:t,y:n,radius:s.spotRadius??220,monsterIds:[e],count:1,isBossSpot:o.isBoss},h={id:this.nextMonsterId++,templateId:e,template:o,spot:l,x:t,y:n,homeX:t,homeY:n,vx:0,vy:0,facing:Math.PI*.5,hp:o.maxHp,maxHp:o.maxHp,alive:!0,respawnTimer:0,aiTimer:.04,attackCooldown:.5,hitFlash:0,deathAnim:0,beamTimer:0,beamTargetX:t,beamTargetY:n,patrolX:t,patrolY:n,patrolWait:1.5,aggroed:!!s.aggroed,sleeping:!1,stuckTimer:0,lastCheckX:t,lastCheckY:n,unstuckAngle:0,unstuckTimer:0,animPhase:Math.random()*Math.PI*2,eventTag:s.eventTag,noRespawn:s.noRespawn??!0,invulnerable:s.invulnerable??!1};return this.monsters.push(h),h}syncEventMonstersForCurrentMap(){if(this.isInInstance())return;if(this.worldEvents.goldenInvasionActive){const t=this.worldEvents.getActiveGoldenForMap(this.map.id);for(const n of t)this.monsters.some(a=>a.alive&&a.eventTag?.kind==="golden"&&a.eventTag.hotspotId===n.blueprint.id)||(this.spawnDynamicMonster(n.blueprint.templateId,n.blueprint.x,n.blueprint.y,{eventTag:{kind:"golden",hotspotId:n.blueprint.id},noRespawn:!0,spotRadius:190}),this.particles.spawn("pillar",n.blueprint.x,n.blueprint.y,0,0,34,66,1.1,"#facc15","#ffffff"))}else for(let t=this.monsters.length-1;t>=0;t--)this.monsters[t].eventTag?.kind==="golden"&&this.monsters.splice(t,1);const e=this.worldEvents.getActiveWorldBossesForMap(this.map.id);for(const t of e)this.monsters.some(s=>s.alive&&s.eventTag?.kind==="world_boss"&&s.eventTag.bossId===t.id)||(this.spawnDynamicMonster(t.templateId,t.x,t.y,{eventTag:{kind:"world_boss",bossId:t.id},noRespawn:!0,spotRadius:240}),this.particles.spawn("pillar",t.x,t.y,0,0,44,82,1.3,"#ef4444","#fde047"),this.particles.spawn("ring",t.x,t.y,0,0,20,140,.9,"#ef4444","#facc15"))}triggerGoldenInvasionNow(){const e=this.worldEvents.triggerGoldenInvasion(Date.now());return this.syncEventMonstersForCurrentMap(),this.callbacks.onAnnouncement?.(e),this.markDirty(),e}triggerWorldBossNow(e){const t=this.worldEvents.triggerWorldBoss(e,Date.now());return t?(this.syncEventMonstersForCurrentMap(),this.callbacks.onAnnouncement?.(t),this.markDirty(),t):null}navigateToHotspot(e,t,n,s=!1){if(this.map.id!==e){const a=this.changeMap(e,{viaWarp:!0,bypassChecks:s,x:Math.max(120,Math.min(cn[e].width-120,t-90)),y:Math.max(120,Math.min(cn[e].height-120,n+90))});if(!a.ok)return a}return this.setMoveTarget(t,n),{ok:!0}}enterBloodCastle(e=1,t={}){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};if(!t.bypassTicket){const l=Hc(this.player,"blood_castle",e);if(!l.ok)return this.callbacks.onToast?.(l.reason??"無法進入血色城堡","danger"),{ok:!1,reason:l.reason}}const n=this.map.id,s=this.player.x,a=this.player.y,r=S_(e,n,s,a);this.changeMap("blood_castle",{bypassChecks:!0}),this.bloodCastle=r,this.devilSquare=null,this.spawnDynamicMonster("bc_castle_gate",600,1020,{eventTag:{kind:"bc_gate"},statScale:r.spec.statScale,levelOverride:r.spec.monsterLevel,noRespawn:!0});const o=[[540,1260,"bc_skeleton_knight"],[660,1250,"bc_skeleton_knight"],[560,1140,"bc_magic_skeleton"],[640,1135,"bc_magic_skeleton"]];for(const[l,h,p]of o)this.spawnDynamicMonster(p,l,h,{eventTag:{kind:"bc_bridge"},statScale:r.spec.statScale,levelOverride:r.spec.monsterLevel,noRespawn:!0,spotRadius:160});return this.spawnDynamicMonster("bc_crystal_statue",600,420,{eventTag:{kind:"bc_statue"},statScale:r.spec.statScale,levelOverride:r.spec.monsterLevel+4,noRespawn:!0,invulnerable:!0}),this.callbacks.onAnnouncement?.({kind:"dungeon",title:`🏰 已進入【${r.spec.label}】`,body:"目標鏈：1.破血色城門 → 2.清城內魔物 → 3.碎水晶雕像 → 4.交回大天使武器！",mapId:"blood_castle"}),this.markDirty(),{ok:!0}}spawnBloodCastleCourtyardWave(){if(!this.bloodCastle)return;const e=this.bloodCastle.courtyardTarget;for(let t=0;t<e;t++){const n=t%3,s=Math.floor(t/3),a=505+n*95+s%2*18,r=870-s*115,o=t%2===0?"bc_skeleton_knight":"bc_magic_skeleton";this.spawnDynamicMonster(o,a,r,{eventTag:{kind:"bc_courtyard"},statScale:this.bloodCastle.spec.statScale,levelOverride:this.bloodCastle.spec.monsterLevel+2,noRespawn:!0,spotRadius:180,aggroed:!0}),this.particles.spawn("ring",a,r,0,0,10,46,.5,"#f43f5e","#fde047")}}deliverBloodCastleWeapon(){if(!this.bloodCastle||this.bloodCastle.settled)return!1;if(this.bloodCastle.stage!=="deliver_weapon"||!this.bloodCastle.hasArchangelWeapon)return this.callbacks.onToast?.("請先擊碎水晶雕像並拾取【大天使聖潔武器】！","info"),!1;const e=Ur(this.bloodCastle,this.player,this.worldEvents.phase3,!0);this.lastInstanceSummary=e,e.levelsGained>0&&(this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp);const t=Dn(this.worldEvents.phase3,"event",1,this.player.level);for(const r of t)this.callbacks.onToast?.(`✅ 每日任務完成：【${r.title}】可前往領獎！`,"green");this.particles.spawn("pillar",this.player.x,this.player.y,0,0,48,86,1.3,"#fde047","#ffffff");const n=this.bloodCastle.returnMapId,s=this.bloodCastle.returnX,a=this.bloodCastle.returnY;return this.bloodCastle=null,this.changeMap(n,{bypassChecks:!0,x:s,y:a}),this.callbacks.onInstanceSettled?.(e),this.callbacks.onToast?.(e.title,"gold"),!0}enterDevilSquare(e=1,t={}){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};if(!t.bypassTicket){const o=Hc(this.player,"devil_square",e);if(!o.ok)return this.callbacks.onToast?.(o.reason??"無法進入惡魔廣場","danger"),{ok:!1,reason:o.reason}}const n=this.map.id,s=this.player.x,a=this.player.y,r=R_(e,n,s,a);return this.changeMap("devil_square",{bypassChecks:!0}),this.devilSquare=r,this.bloodCastle=null,this.spawnDevilSquareWave(1),this.callbacks.onAnnouncement?.({kind:"dungeon",title:`🔥 已進入【${r.spec.label}】`,body:"限時多波次怪物湧入！瘋狂擊殺累積積分，挑戰【本機模擬】排名第一！",mapId:"devil_square"}),this.markDirty(),{ok:!0}}spawnDevilSquareWave(e){if(!this.devilSquare)return;const t=this.devilSquare.spec.statScale*(1+(e-1)*.22),n=this.devilSquare.spec.monsterLevel+(e-1)*3,s=e===4?7:6+e;for(let a=0;a<s;a++){const r=a/s*Math.PI*2+e*.4,o=a===0&&e===4?110:210+a%3*70,l=700+Math.cos(r)*o,h=700+Math.sin(r)*o,p=e===4&&a===0?"ds_overlord":e>=3||a%2===1?"ds_reaper":"ds_vanguard";this.spawnDynamicMonster(p,l,h,{eventTag:{kind:"ds_wave",wave:e},statScale:t,levelOverride:n,noRespawn:!0,spotRadius:420,aggroed:!0}),this.particles.spawn("ring",l,h,0,0,12,54,.55,"#c084fc","#ef4444")}this.callbacks.onToast?.(e===4?"👹 最終第 4 波：惡魔廣場領主率軍降臨！":`🔥 惡魔廣場第 ${e} 波魔物湧入！`,e===4?"danger":"gold")}finishDevilSquareNow(){if(!this.devilSquare||this.devilSquare.settled)return null;const e=this.devilSquare,t=Ti(this.player.classId,this.player.jobTier),n=L_(e,this.player,t,this.worldEvents.phase3);this.lastInstanceSummary=n,n.levelsGained>0&&(this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp);const s=Dn(this.worldEvents.phase3,"event",1,this.player.level);for(const l of s)this.callbacks.onToast?.(`✅ 每日任務完成：【${l.title}】可前往領獎！`,"green");const a=e.returnMapId,r=e.returnX,o=e.returnY;return this.devilSquare=null,this.changeMap(a,{bypassChecks:!0,x:r,y:o}),this.callbacks.onInstanceSettled?.(n),n}exitInstance(){if(this.chaosCastle&&!this.chaosCastle.settled){this.finishChaosCastleNow(!1);return}if(this.illusionTemple&&!this.illusionTemple.settled){this.finishIllusionTempleNow();return}if(this.devilSquare&&!this.devilSquare.settled){this.finishDevilSquareNow();return}if(this.bloodCastle){const e=this.bloodCastle.returnMapId,t=this.bloodCastle.returnX,n=this.bloodCastle.returnY;Ur(this.bloodCastle,this.player,this.worldEvents.phase3,!1),this.bloodCastle=null,this.changeMap(e,{bypassChecks:!0,x:t,y:n}),this.callbacks.onToast?.("已離開血色城堡，返回開放世界。","info")}}getPartyExpBonus(){return nh(this.player.classId,this.phase4.aiPartyMembers)}syncAiParty(e=!1){if(this.map.id==="chaos_castle"||this.map.id==="illusion_temple"){this.aiParty=[];return}this.aiParty=e_(e?[]:this.aiParty,this.phase4.aiPartyMembers,this.player.x,this.player.y,this.player.level,this.derived.maxHp)}recruitAiMember(e){const t=jv(this.phase4,e,this.player.level);return t.ok&&(this.syncAiParty(!1),this.markDirty(),this.saveManager?.flushNow(this.player)),this.callbacks.onToast?.(t.message,t.ok?"gold":"danger"),t}dismissAiMember(e){const t=Jv(this.phase4,e);return t.ok&&(this.syncAiParty(!1),this.markDirty(),this.saveManager?.flushNow(this.player)),this.callbacks.onToast?.(t.message,t.ok?"info":"danger"),t}autoFillAiParty(){const e=Qv(this.phase4,this.player.classId,this.player.level);return this.syncAiParty(!1),this.markDirty(),this.saveManager?.flushNow(this.player),this.callbacks.onToast?.(e.message,"gold"),e}applyPartyBuffToPlayer(e,t,n,s,a){const r=this.activeBuffs.find(l=>l.type===e);r?(r.value=Math.max(r.value,t),r.remaining=n,r.duration=n,r.sourceName=s):this.activeBuffs.push({type:e,value:t,remaining:n,duration:n,sourceName:s}),this.recomputeStats();const o=this.quality.getProfile().particleBudgetRatio;this.particles.spawn("ring",this.player.x,this.player.y,0,0,12,62,.55,a,"#ffffff",0,0,o),this.floatingTexts.spawn(this.player.x,this.player.y-48,`${s}!`,"heal")}updateAiParty(e){if(this.aiParty.length===0)return;const t=this.quality.getProfile().particleBudgetRatio;for(let n=0;n<this.aiParty.length;n++){const s=this.aiParty[n];if(s.attackAnim>0&&(s.attackAnim=Math.max(0,s.attackAnim-e)),s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-e)),s.skillCd>0&&(s.skillCd=Math.max(0,s.skillCd-e)),s.buffCd>0&&(s.buffCd=Math.max(0,s.buffCd-e)),s.healCd>0&&(s.healCd=Math.max(0,s.healCd-e)),s.classId==="fe"){if(s.healCd<=0&&this.player.hp<this.derived.maxHp*.86){s.healCd=4.2,s.attackAnim=.25;const c=Math.max(35,Math.round(this.derived.maxHp*.24));this.player.hp=Math.min(this.derived.maxHp,this.player.hp+c),this.particles.spawn("pillar",this.player.x,this.player.y,0,0,28,48,.65,"#4ade80","#ffffff",0,0,t),this.floatingTexts.spawn(this.player.x,this.player.y-44,`+${c} 治療之光`,"heal")}if(s.buffCd<=0){s.buffCd=14;const c=this.activeBuffs.some(g=>g.type==="atk"&&g.remaining>10),f=this.activeBuffs.some(g=>g.type==="def"&&g.remaining>10);!c&&s.supportSkills.includes("elf_atk_buff")?(s.attackAnim=.24,this.applyPartyBuffToPlayer("atk",Math.round(18+this.player.level*1.4),45,"AI弓手・攻擊之光","#f97316")):!f&&s.supportSkills.includes("elf_def_buff")&&(s.attackAnim=.24,this.applyPartyBuffToPlayer("def",Math.round(16+this.player.level*1.2),45,"AI弓手・防禦之光","#38bdf8"))}}else s.buffCd<=0&&s.supportSkills.length>0&&(s.buffCd=24,s.classId==="dl"&&!this.activeBuffs.some(c=>c.type==="crit"&&c.remaining>8)?this.applyPartyBuffToPlayer("crit",.14,40,"AI聖導・致命聖印","#fbbf24"):s.classId==="dk"&&!this.activeBuffs.some(c=>c.type==="life"&&c.remaining>8)&&this.applyPartyBuffToPlayer("life",.22,40,"AI劍士・生命之光","#ef4444"));const a=Math.hypot(s.x-this.player.x,s.y-this.player.y),r=this.playerFacing+Math.PI+(n-(this.aiParty.length-1)*.5)*.78,o=this.player.x+Math.cos(r)*76,l=this.player.y+Math.sin(r)*76;a>440&&(s.x=o,s.y=l);let h=null;if(this.targetMonsterId!==null){const c=this.monsters.find(f=>f.id===this.targetMonsterId&&f.alive&&!f.invulnerable);c&&Math.hypot(c.x-this.player.x,c.y-this.player.y)<380&&(h=c)}h||(h=this.findNearestAliveMonster(this.player.x,this.player.y,310));const p=vn(s.signatureSkillId),u=Math.max(64,Math.min(220,p.range-12)),d=Math.max(155,this.derived.moveSpeed*.96);if(h){const c=h.x-s.x,f=h.y-s.y,g=Math.hypot(c,f);if(s.facing=Math.atan2(f,c),g>u+h.template.radius){const m=this.moveWithSlide(s.x,s.y,c/Math.max(1,g)*d*e,f/Math.max(1,g)*d*e,14);s.x=m.x,s.y=m.y,s.moving=!0,s.animPhase+=e*10}else if(s.moving=!1,s.animPhase+=e*2.6,s.skillCd<=0){s.skillCd=Math.max(1,p.cooldown*1.15),s.attackAnim=.28,this.spawnActorSkillVfx(s.x,s.y,h.x,h.y,s.facing,p);const m=Math.max(10,Math.round(((this.derived.physAtkMax+this.derived.magicAtkMax)*.26+this.player.level*2.2)*p.dmgMultiplier)),v=Math.max(68,p.aoeRadius)**2;for(const _ of this.monsters){if(!_.alive||_.invulnerable)continue;const x=_.x-h.x,y=_.y-h.y;if(_.id===h.id||x*x+y*y<=v){const M=Math.max(5,Math.round(m-_.template.defense*.35));if(_.hp-=M,_.hitFlash=.14,_.aggroed=!0,this.floatingTexts.spawn(_.x,_.y-_.template.radius-10,`${M}`,"normal"),_.hp<=0&&this.handleMonsterDeath(_),p.aoeRadius<=0)break}}}}else{const c=o-s.x,f=l-s.y,g=Math.hypot(c,f);if(g>18){const m=this.moveWithSlide(s.x,s.y,c/g*d*e,f/g*d*e,14);s.x=m.x,s.y=m.y,s.facing=Math.atan2(f,c),s.moving=!0,s.animPhase+=e*10}else s.moving=!1,s.animPhase+=e*2.4}}}enterChaosCastle(){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};const e=this.map.id,t=this.player.x,n=this.player.y,s=Ev(this.player.level,this.derived.maxHp,e,t,n);this.changeMap("chaos_castle",{bypassChecks:!0}),this.chaosCastle=s,this.illusionTemple=null,this.bloodCastle=null,this.devilSquare=null,this.aiParty=[],this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp;const a=Math.max(.8,1+(this.player.level-1)*.09);for(let r=0;r<6;r++){const o=r/6*Math.PI*2+.35,l=r%2===0?330:230,h=Math.round(Un+Math.cos(o)*l),p=Math.round(Fn+Math.sin(o)*l);this.spawnDynamicMonster(r%2===0?"cc_guard":"cc_mage",h,p,{statScale:a,levelOverride:Math.max(10,this.player.level),noRespawn:!0,spotRadius:340,aggroed:!0})}return this.callbacks.onAnnouncement?.({kind:"dungeon",title:"💀【本機模擬】已進入混沌城堡（Chaos Castle）",body:"高台多方混戰開始！隨倒數外圈地板發光警示後崩落縮圈，請向中心收縮並成為最後生還者！",mapId:"chaos_castle"}),this.markDirty(),{ok:!0}}finishChaosCastleNow(e){if(!this.chaosCastle||this.chaosCastle.settled)return null;const t=this.chaosCastle,n=this.monsters.filter(p=>p.alive).length,s=t.aiFighters.filter(p=>p.alive).length,a=e!==void 0?e:!t.playerEliminated&&n===0&&s===0,r=Cv(t,this.player,this.phase4,n,a);this.lastInstanceSummary=r,this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,Dn(this.worldEvents.phase3,"event",1,this.player.level),Ea(this.phase4,"arena",1);const o=t.returnMapId,l=t.returnX,h=t.returnY;return this.chaosCastle=null,this.changeMap(o,{bypassChecks:!0,x:l,y:h}),this.callbacks.onInstanceSettled?.(r),this.callbacks.onToast?.(r.title,a?"gold":"info"),r}updateChaosCastle(e){const t=this.chaosCastle;if(!t||t.settled)return;const n=this.quality.getProfile().particleBudgetRatio,s=Tv(t,e,this.player.x,this.player.y);if(s.warningStartedRing!==null&&(this.callbacks.onAnnouncement?.({kind:"world_boss",title:`⚠️【本機模擬】混沌城堡第 ${s.warningStartedRing+1} 圈地板發光警示！`,body:"6 秒後外圈石板即將崩塌墜落深淵，請立即往高台中心撤離！",mapId:"chaos_castle"}),this.callbacks.onToast?.(`⚠️ 第 ${s.warningStartedRing+1} 圈外緣地板即將崩落！快向中心收縮！`,"danger")),s.collapsedRing!==null){this.particles.spawn("ring",Un,Fn,0,0,t.safeRadius,t.safeRadius+90,.85,"#ef4444","#fde047",0,0,n),this.callbacks.onToast?.(`💥 第 ${s.collapsedRing+1} 圈地板崩塌墜落！安全半徑縮小！`,"gold");for(const o of this.monsters)o.alive&&(Po(o.x,o.y,t.safeRadius+6)||(o.alive=!1,o.hp=0,o.deathAnim=.01,this.floatingTexts.spawn(o.x,o.y-28,"墜落淘汰！","crit")))}for(const o of s.fallenAiIds){const l=t.aiFighters.find(h=>h.id===o);l&&this.floatingTexts.spawn(l.x,l.y-28,`${l.name.split(" ")[0]} 墜落！`,"crit")}if(s.playerOutsideSafeZone){if(t.playerAbyssTickAccum+=e,t.playerAbyssTickAccum>=.45){t.playerAbyssTickAccum=0;const o=Math.max(15,Math.round(this.derived.maxHp*.18));if(this.player.hp=Math.max(0,this.player.hp-o),this.playerHitFlash=.2,this.floatingTexts.spawn(this.player.x,this.player.y-44,`深淵崩落 -${o}`,"player_hit"),this.player.hp<=0){t.playerEliminated=!0,this.finishChaosCastleNow(!1);return}}}else t.playerAbyssTickAccum=0;const a=t.warningRingIndex!==null?Math.max(140,t.safeRadius-125):t.safeRadius-35;for(const o of t.aiFighters){if(!o.alive)continue;o.attackAnim>0&&(o.attackAnim=Math.max(0,o.attackAnim-e)),o.hitFlash>0&&(o.hitFlash=Math.max(0,o.hitFlash-e)),o.skillCd>0&&(o.skillCd=Math.max(0,o.skillCd-e));const l=Math.hypot(o.x-Un,o.y-Fn);if(l>a){const c=Un-o.x,f=Fn-o.y,g=128;o.x+=c/Math.max(1,l)*g*e,o.y+=f/Math.max(1,l)*g*e,o.facing=Math.atan2(f,c),o.moving=!0,o.animPhase+=e*9.5;continue}let h=null;const p=Math.hypot(this.player.x-o.x,this.player.y-o.y);h={kind:"player",x:this.player.x,y:this.player.y,dist:p};for(const c of t.aiFighters){if(!c.alive||c.id===o.id)continue;const f=Math.hypot(c.x-o.x,c.y-o.y);f<h.dist*.92&&(h={kind:"ai",x:c.x,y:c.y,dist:f,ref:c})}for(const c of this.monsters){if(!c.alive)continue;const f=Math.hypot(c.x-o.x,c.y-o.y);f<h.dist*.95&&(h={kind:"monster",x:c.x,y:c.y,dist:f,ref:c})}const u=vn(o.signatureSkillId),d=o.classId==="dw"||o.classId==="fe"?185:86;if(h.dist>d){const c=h.x-o.x,f=h.y-o.y;o.x+=c/Math.max(1,h.dist)*124*e,o.y+=f/Math.max(1,h.dist)*124*e,o.facing=Math.atan2(f,c),o.moving=!0,o.animPhase+=e*9}else if(o.moving=!1,o.animPhase+=e*2.4,o.facing=Math.atan2(h.y-o.y,h.x-o.x),o.skillCd<=0){if(o.skillCd=1.45,o.attackAnim=.28,this.spawnActorSkillVfx(o.x,o.y,h.x,h.y,o.facing,u),h.kind==="player"){const c=Math.max(4,Math.round(o.atk*.55-this.derived.defense*.22));if(this.player.hp=Math.max(0,this.player.hp-c),this.playerHitFlash=.14,this.floatingTexts.spawn(this.player.x,this.player.y-42,`-${c}`,"player_hit"),this.player.hp<=0){t.playerEliminated=!0,this.finishChaosCastleNow(!1);return}}else if(h.kind==="ai"){const c=h.ref,f=Math.max(12,Math.round(o.atk*.85));c.hp=Math.max(0,c.hp-f),c.hitFlash=.14,c.hp<=0&&(c.alive=!1,o.kills+=1,this.floatingTexts.spawn(c.x,c.y-26,"淘汰！","crit"))}else if(h.kind==="monster"){const c=h.ref;c.hp-=Math.max(10,Math.round(o.atk*.9)),c.hitFlash=.14,c.hp<=0&&(c.alive=!1,c.deathAnim=.01,o.kills+=1)}}}t.aiFighters.filter(o=>o.alive).length+this.monsters.filter(o=>o.alive).length===0?this.finishChaosCastleNow(!0):s.timeExpired&&this.finishChaosCastleNow(!1)}enterIllusionTemple(){if(this.isInInstance())return{ok:!1,reason:"目前已在活動副本中！"};const e=this.map.id,t=this.player.x,n=this.player.y,s=fv(this.player,this.derived.maxHp,e,t,n);return this.changeMap("illusion_temple",{bypassChecks:!0}),this.illusionTemple=s,this.chaosCastle=null,this.bloodCastle=null,this.devilSquare=null,this.aiParty=[],this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.callbacks.onAnnouncement?.({kind:"dungeon",title:"🏛️【本機模擬】已進入幻影寺院 3v3 奪旗戰（Illusion Temple）",body:"3v3 雙陣營奪旗運送聖物！搶奪中央黃金聖物並護送回左側「聖光藍方祭壇」先得 3 分獲勝！",mapId:"illusion_temple"}),this.markDirty(),{ok:!0}}finishIllusionTempleNow(){if(!this.illusionTemple||this.illusionTemple.settled)return null;const e=this.illusionTemple,t=vv(e,this.player,this.phase4);this.lastInstanceSummary=t,this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,Dn(this.worldEvents.phase3,"event",1,this.player.level),Ea(this.phase4,"arena",1);const n=e.returnMapId,s=e.returnX,a=e.returnY;return this.illusionTemple=null,this.changeMap(n,{bypassChecks:!0,x:s,y:a}),this.callbacks.onInstanceSettled?.(t),this.callbacks.onToast?.(t.title,t.victory?"gold":"info"),t}updateIllusionTemple(e){const t=this.illusionTemple;if(!t||t.settled)return;const n=this.quality.getProfile().particleBudgetRatio,s=pv(t,e,{x:this.player.x,y:this.player.y,hp:this.player.hp,maxHp:this.derived.maxHp,facing:this.playerFacing});if(s.pickedUpBy&&(this.particles.spawn("pillar",t.relic.x,t.relic.y,0,0,34,62,.85,"#fde047","#ffffff",0,0,n),this.callbacks.onToast?.(`👑 ${s.pickedUpBy.name} 奪得中央聖物！（${s.pickedUpBy.team==="blue"?"聖光藍方":"暗影紅方"}）`,s.pickedUpBy.team==="blue"?"gold":"danger")),s.droppedAt&&(this.particles.spawn("ring",s.droppedAt.x,s.droppedAt.y,0,0,14,72,.55,"#fde047","#f97316",0,0,n),this.callbacks.onToast?.("⚡ 聖物持有者倒地！聖物已掉落於戰場中！","info")),s.scoredTeam&&s.scoredBy){const a=s.scoredTeam==="blue"?yn.x:1350,r=yn.y;this.particles.spawn("pillar",a,r,0,0,52,92,1.2,s.scoredTeam==="blue"?"#38bdf8":"#ef4444","#fde047",0,0,n),this.callbacks.onAnnouncement?.({kind:"dungeon",title:`🏆【本機模擬】${s.scoredTeam==="blue"?"聖光藍方":"暗影紅方"} 成功運送聖物得分！`,body:`目前比數：藍方 ${t.blueScore} : ${t.redScore} 紅方（先達 ${t.targetScore} 分獲勝）`,mapId:"illusion_temple"})}for(const a of s.combatHits){const r=vn(a.attacker.signatureSkillId);if(this.spawnActorSkillVfx(a.attacker.x,a.attacker.y,a.victim.x,a.victim.y,a.attacker.facing,r),a.victim.id==="blue_player"){const o=Math.max(4,Math.round(a.damage*.55));this.player.hp=Math.max(0,this.player.hp-o),this.playerHitFlash=.14,this.floatingTexts.spawn(this.player.x,this.player.y-42,`-${o}`,"player_hit"),this.player.hp<=0&&(this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.player.x=320,this.player.y=550,this.moveTarget=null,t.relic.status==="carried"&&t.relic.carrierId==="blue_player"&&(t.relic.status="dropped",t.relic.carrierId=null,t.relic.carrierTeam=null),this.callbacks.onToast?.("重傷返回聖光藍方祭壇重整！","danger"))}else this.floatingTexts.spawn(a.victim.x,a.victim.y-28,`${a.damage}`,"normal")}s.matchEnded&&this.finishIllusionTempleNow()}spawnActorSkillVfx(e,t,n,s,a,r){const o=this.quality.getProfile().particleBudgetRatio;if(r.visual==="evil_spirits"){for(let l=0;l<3;l++){const h=a+(l-1)*.6;this.projectiles.spawn({fromPlayer:!0,style:"evil_spirit",x:e,y:t,vx:Math.cos(h)*230,vy:Math.sin(h)*230,angle:h,maxAge:.55,radius:14,color:"#6366f1",accentColor:"#c084fc",skillId:r.id,piercing:!0,wobblePhase:l,wobbleAmp:3.5,damageOverride:0})}return}if(r.visual==="triple_shot"||r.visual==="penetration"){for(const l of[-.2,0,.2]){const h=a+l;this.projectiles.spawn({fromPlayer:!0,style:"arrow",x:e,y:t,vx:Math.cos(h)*410,vy:Math.sin(h)*410,angle:h,maxAge:.52,radius:10,color:r.color,accentColor:"#fef08a",skillId:r.id,piercing:!1,wobblePhase:0,wobbleAmp:0,damageOverride:0})}return}if(r.visual==="power_slash"){this.projectiles.spawn({fromPlayer:!0,style:"crescent",x:e,y:t,vx:Math.cos(a)*330,vy:Math.sin(a)*330,angle:a,maxAge:.52,radius:20,color:"#a855f7",accentColor:"#f5d0fe",skillId:r.id,piercing:!0,wobblePhase:0,wobbleAmp:0,damageOverride:0});return}if(r.visual==="fire_burst"){this.projectiles.spawn({fromPlayer:!0,style:"fire_chain",x:e,y:t,vx:Math.cos(a)*340,vy:Math.sin(a)*340,angle:a,maxAge:.48,radius:16,color:"#fbbf24",accentColor:"#fef08a",skillId:r.id,piercing:!0,wobblePhase:0,wobbleAmp:1.8,damageOverride:0}),this.particles.spawn("ring",n,s,0,0,12,76,.45,"#f59e0b","#fef08a",0,0,o);return}this.particles.spawn("slash_arc",e,t,0,0,52,74,.36,r.color,"#ffffff",a,12,o),this.particles.spawn("ring",n,s,0,0,10,58,.38,r.color,"#ffffff",0,0,o)}setMoveTarget(e,t){this.moveTarget={x:Math.max(60,Math.min(this.map.width-60,e)),y:Math.max(60,Math.min(this.map.height-60,t))},this.pendingNpcId=null}handleWorldTap(e,t){for(const n of this.map.npcs){const s=e-n.x,a=t-n.y;if(s*s+a*a<=1444){const r=this.player.x-n.x,o=this.player.y-n.y;r*r+o*o<=13225?this.callbacks.onNpcInteract?.(n):(this.pendingNpcId=n.id,this.moveTarget={x:n.x,y:n.y+38});return}}for(let n=this.drops.length-1;n>=0;n--){const s=this.drops[n],a=e-s.x,r=t-s.y;if(a*a+r*r<=1024){const o=this.player.x-s.x,l=this.player.y-s.y;o*o+l*l<=12100?this.pickupDrop(n):this.setMoveTarget(s.x,s.y);return}}for(const n of this.monsters){if(!n.alive)continue;const s=e-n.x,a=t-n.y,r=n.template.radius+18;if(s*s+a*a<=r*r){this.targetMonsterId=n.id,this.pendingNpcId=null,this.moveTarget=null;return}}this.targetMonsterId=null,this.setMoveTarget(e,t),this.particles.spawn("ring",e,t,0,0,6,26,.36,"#fde047","#ffffff")}drinkPotion(e){if(e==="hp"&&this.hpPotCooldown>0||e==="mp"&&this.mpPotCooldown>0)return!1;const t=e==="hp"?["pot_hp_large","pot_hp_small"]:["pot_mp_large","pot_mp_small"];for(const n of t){const s=this.player.inventory.findIndex(o=>o.templateId===n&&o.quantity>0);if(s===-1)continue;const a=this.player.inventory[s],r=Oe(n);if(a.quantity-=1,a.quantity<=0&&this.player.inventory.splice(s,1),e==="hp"){const o=n==="pot_hp_large"?.45:.3,l=Math.max(r.restoreAmount??140,Math.round(this.derived.maxHp*o));this.player.hp=Math.min(this.derived.maxHp,this.player.hp+l),this.hpPotCooldown=.8,this.floatingTexts.spawn(this.player.x,this.player.y-40,`+${l} HP`,"heal"),this.particles.spawn("ring",this.player.x,this.player.y,0,0,10,44,.4,"#ef4444","#fca5a5")}else{const o=n==="pot_mp_large"?.5:.35,l=Math.max(r.restoreAmount??100,Math.round(this.derived.maxMp*o));this.player.mp=Math.min(this.derived.maxMp,this.player.mp+l),this.mpPotCooldown=.8,this.particles.spawn("ring",this.player.x,this.player.y,0,0,10,44,.4,"#3b82f6","#93c5fd")}return this.markDirty(),!0}return!1}castSkill(e){const t=vn(e);if(!za(this.player,t.id))return this.callbacks.onToast?.(`尚未學習「${t.name}」，請先打怪掉落並使用對應技能書！`,"danger"),!1;const n=wa(this.player,t);if(!n.met)return this.callbacks.onToast?.(`無法施放「${t.name}」：${n.missing.join("、")}`,"danger"),!1;if((this.skillCooldowns[t.id]??0)>0)return!1;if(this.player.mp<t.mpCost&&(this.player.autoSettings.autoPotion&&this.drinkPotion("mp"),this.player.mp<t.mpCost))return this.callbacks.onToast?.("魔力不足，請補充魔力藥水！","info"),!1;if(t.isHeal){this.player.mp-=t.mpCost,this.skillCooldowns[t.id]=t.cooldown;const d=l_(this.player,this.derived);return this.player.hp=Math.min(this.derived.maxHp,this.player.hp+d),this.floatingTexts.spawn(this.player.x,this.player.y-44,`+${d}`,"heal"),this.spawnSkillVfx(t,this.player.x,this.player.y,this.playerFacing),this.markDirty(),!0}if(t.isBuff){const d=o_(this.player,t);if(!d)return!1;this.player.mp-=t.mpCost,this.skillCooldowns[t.id]=t.cooldown;const c=this.activeBuffs.find(f=>f.type===d.type);return c?(c.value=d.value,c.remaining=d.duration,c.duration=d.duration):this.activeBuffs.push(d),this.recomputeStats(),this.floatingTexts.spawn(this.player.x,this.player.y-46,`${t.name}!`,"heal"),this.spawnSkillVfx(t,this.player.x,this.player.y,this.playerFacing),this.markDirty(),!0}const a=this.findTargetForSkill(t);a&&(this.playerFacing=Math.atan2(a.y-this.player.y,a.x-this.player.x),this.targetMonsterId=a.id),this.player.mp-=t.mpCost;const r=Math.max(.55,1/this.derived.attackSpeed);this.skillCooldowns[t.id]=Math.max(.28,t.cooldown*r),this.playerGlobalCd=Math.max(.2,.36*r),this.playerAttackAnim=.28;const o=a?a.x:this.player.x+Math.cos(this.playerFacing)*Math.min(150,t.range),l=a?a.y:this.player.y+Math.sin(this.playerFacing)*Math.min(150,t.range);if(this.spawnSkillVfx(t,o,l,this.playerFacing),t.aoeRadius>0){const d=t.visual==="twisting_slash"||t.visual==="evil_spirits"||t.visual==="hellfire"||t.visual==="earthshake"?this.player.x:o,c=t.visual==="twisting_slash"||t.visual==="evil_spirits"||t.visual==="hellfire"||t.visual==="earthshake"?this.player.y:l,f=t.aoeRadius*t.aoeRadius;let g=!1;for(const m of this.monsters){if(!m.alive)continue;const v=m.x-d,_=m.y-c;v*v+_*_<=f+m.template.radius*m.template.radius&&(this.applyPlayerHitToMonster(m,t),g=!0)}if(!g&&a&&a.alive){const m=a.x-this.player.x,v=a.y-this.player.y;m*m+v*v<=(t.range+40)*(t.range+40)&&this.applyPlayerHitToMonster(a,t)}}else if(a&&a.alive){const d=a.x-this.player.x,c=a.y-this.player.y;d*d+c*c<=(t.range+a.template.radius+20)**2&&this.applyPlayerHitToMonster(a,t)}const h=Math.max(t.range+45,t.aoeRadius+40),p=h*h,u=Math.max(18,Math.round(((t.useMagic?this.derived.magicAtkMax:this.derived.physAtkMax)*.92+this.player.level*2.5)*t.dmgMultiplier));if(this.chaosCastle&&!this.chaosCastle.settled)for(const d of this.chaosCastle.aiFighters){if(!d.alive)continue;const c=d.x-this.player.x,f=d.y-this.player.y;if(c*c+f*f<=p&&(d.hp=Math.max(0,d.hp-u),d.hitFlash=.16,this.floatingTexts.spawn(d.x,d.y-30,`${u}`,"crit"),d.hp<=0&&(d.alive=!1,this.chaosCastle.playerKills+=1,this.floatingTexts.spawn(d.x,d.y-46,"淘汰對手！","excellent")),t.aoeRadius<=0))break}if(this.illusionTemple&&!this.illusionTemple.settled)for(const d of this.illusionTemple.fighters){if(!d.alive||d.team!=="red")continue;const c=d.x-this.player.x,f=d.y-this.player.y;if(c*c+f*f<=p){const g=gv(this.illusionTemple,d.id,u,"blue_player");if(g.hit&&(this.floatingTexts.spawn(d.x,d.y-30,`${u}`,"crit"),g.killed&&this.floatingTexts.spawn(d.x,d.y-46,g.droppedRelic?"奪回聖物！":"擊退紅方！","excellent")),t.aoeRadius<=0)break}}return this.markDirty(),!0}findTargetForSkill(e){if(this.targetMonsterId!==null){const t=this.monsters.find(n=>n.id===this.targetMonsterId&&n.alive);if(t){const n=t.x-this.player.x,s=t.y-this.player.y;if(n*n+s*s<=(e.range+160)**2)return t}}return this.findNearestAliveMonster(this.player.x,this.player.y,e.range+120)}findNearestAliveMonster(e,t,n){let s=null,a=n*n;for(let r=0;r<this.monsters.length;r++){const o=this.monsters[r];if(!o.alive||o.invulnerable)continue;const l=o.x-e,h=o.y-t,p=l*l+h*h;p<a&&(a=p,s=o)}return s}spawnSkillVfx(e,t,n,s){const a=this.quality.getProfile().particleBudgetRatio,r=this.player.x,o=this.player.y;switch(e.visual){case"twisting_slash":for(let l=0;l<3;l++)this.particles.spawn("slash_arc",r,o,0,0,64+l*18,88+l*18,.42,l===0?"#f97316":l===1?"#fde047":"#ef4444","#ffffff",s+l*Math.PI*2/3,13.5,a);for(let l=0;l<12;l++){const h=l/12*Math.PI*2;this.particles.spawn("spark",r+Math.cos(h)*38,o+Math.sin(h)*38,Math.cos(h+.9)*145,Math.sin(h+.9)*145,5,1,.38,"#fb923c","#fef08a",0,0,a)}break;case"evil_spirits":for(let l=0;l<6;l++){const h=s+l/6*Math.PI*2;this.projectiles.spawn({fromPlayer:!0,style:"evil_spirit",x:r+Math.cos(h)*16,y:o+Math.sin(h)*16,vx:Math.cos(h)*235,vy:Math.sin(h)*235,angle:h,maxAge:.72,radius:16,color:"#4338ca",accentColor:"#c084fc",skillId:e.id,piercing:!0,wobblePhase:l*1.1,wobbleAmp:4.5,damageOverride:0})}this.particles.spawn("ring",r,o,0,0,20,155,.55,"#6366f1","#c084fc",0,0,a);break;case"ice_storm":this.particles.spawn("ring",t,n,0,0,22,130,.72,"#38bdf8","#e0f2fe",0,0,a);for(let l=0;l<16;l++){const h=(Math.random()-.5)*140,p=(Math.random()-.5)*110;this.particles.spawn("shard",t+h,n+p-110,0,260+Math.random()*90,10,4,.46,"#7dd3fc","#ffffff",Math.PI*.5,0,a)}break;case"triple_shot":case"penetration":{const l=e.visual==="penetration"?[0]:[-.24,0,.24];for(const h of l){const p=s+h;this.projectiles.spawn({fromPlayer:!0,style:"arrow",x:r+Math.cos(p)*18,y:o+Math.sin(p)*18,vx:Math.cos(p)*440,vy:Math.sin(p)*440,angle:p,maxAge:.62,radius:12,color:e.color,accentColor:"#fef08a",skillId:e.id,piercing:e.visual==="penetration",wobblePhase:0,wobbleAmp:0,damageOverride:0})}break}case"power_slash":for(const l of[-.28,0,.28]){const h=s+l;this.projectiles.spawn({fromPlayer:!0,style:"crescent",x:r+Math.cos(h)*20,y:o+Math.sin(h)*20,vx:Math.cos(h)*340,vy:Math.sin(h)*340,angle:h,maxAge:.62,radius:22,color:"#a855f7",accentColor:"#f5d0fe",skillId:e.id,piercing:!0,wobblePhase:0,wobbleAmp:0,damageOverride:0})}break;case"fire_burst":case"flame_strike":this.projectiles.spawn({fromPlayer:!0,style:"fire_chain",x:r,y:o,vx:Math.cos(s)*360,vy:Math.sin(s)*360,angle:s,maxAge:.55,radius:18,color:e.color,accentColor:"#fef08a",skillId:e.id,piercing:!0,wobblePhase:0,wobbleAmp:2.2,damageOverride:0}),this.particles.spawn("ring",t,n,0,0,14,110,.52,e.color,"#fef08a",0,0,a);for(let l=0;l<12;l++){const h=l/12*Math.PI*2;this.particles.spawn("spark",t,n,Math.cos(h)*160,Math.sin(h)*160,6,1,.45,e.color,"#ffffff",0,0,a)}break;case"hellfire":case"earthshake":case"cyclone":case"rageful_blow":case"knight_combo":case"nova_blast":case"gigantic_storm":case"fire_scream":this.particles.spawn("pillar",r,o,0,0,34,64,.55,e.color,"#ffffff",0,0,a),this.particles.spawn("ring",r,o,0,0,18,e.aoeRadius||140,.62,e.color,"#fef08a",0,0,a);for(let l=0;l<16;l++){const h=l/16*Math.PI*2;this.particles.spawn("spark",r+Math.cos(h)*24,o+Math.sin(h)*24,Math.cos(h)*210,Math.sin(h)*210,7,1,.52,e.color,"#ffffff",0,0,a)}break;case"ice_arrow":this.projectiles.spawn({fromPlayer:!0,style:"arrow",x:r+Math.cos(s)*20,y:o+Math.sin(s)*20,vx:Math.cos(s)*480,vy:Math.sin(s)*480,angle:s,maxAge:.65,radius:16,color:"#22d3ee",accentColor:"#ffffff",skillId:e.id,piercing:!0,wobblePhase:0,wobbleAmp:0,damageOverride:0}),this.particles.spawn("ring",t,n,0,0,14,96,.52,"#38bdf8","#e0f2fe",0,0,a);break;case"buff_heal":case"buff_atk":case"buff_def":case"buff_life":case"buff_barrier":case"buff_crit":this.particles.spawn("pillar",r,o,0,0,34,52,.72,e.color,"#ffffff",0,0,a),this.particles.spawn("ring",r,o,0,0,12,68,.6,e.color,"#ffffff",0,0,a);for(let l=0;l<10;l++){const h=l/10*Math.PI*2;this.particles.spawn("glow",r+Math.cos(h)*26,o+Math.sin(h)*12,0,-95-Math.random()*40,5,1,.65,e.color,"#ffffff",0,0,a)}break;default:this.particles.spawn("slash_arc",r+Math.cos(s)*24,o+Math.sin(s)*24,0,0,36,46,.24,e.color,"#ffffff",s,8,a);break}}applyPlayerHitToMonster(e,t){if(e.invulnerable){this.floatingTexts.spawn(e.x,e.y-e.template.radius-12,"封印保護中","miss");return}const n=a_(this.derived,t,e.template);if(e.aggroed=!0,e.sleeping=!1,n.kind==="miss"){this.floatingTexts.spawn(e.x,e.y-e.template.radius-10,"MISS","miss");return}e.hp-=n.amount,e.hitFlash=.16;const s=n.kind==="excellent"?`卓越 ${n.amount}`:`${n.amount}`;this.floatingTexts.spawn(e.x,e.y-e.template.radius-12,s,n.kind);const a=this.quality.getProfile().particleBudgetRatio,r=n.kind==="excellent"?"#22c55e":n.kind==="crit"?"#facc15":t.color;for(let o=0;o<(n.kind==="excellent"?8:4);o++){const l=Math.random()*Math.PI*2,h=65+Math.random()*90;this.particles.spawn("spark",e.x,e.y-10,Math.cos(l)*h,Math.sin(l)*h,n.kind==="excellent"?5.5:4,1,.34,r,"#ffffff",0,0,a)}e.hp<=0&&this.handleMonsterDeath(e)}handleMonsterDeath(e){e.alive=!1,e.hp=0,e.aggroed=!1,e.deathAnim=.01,e.beamTimer=0,e.respawnTimer=e.noRespawn?999999:e.template.isBoss?18:6.5,this.targetMonsterId===e.id&&(this.targetMonsterId=null),this.player.killsTotal+=1,this.chaosCastle&&!this.chaosCastle.settled&&(this.chaosCastle.playerKills+=1);const t=Ea(this.phase4,"kill",1);for(const u of t)this.callbacks.onToast?.(`🏰 公會任務完成：【${u.title}】可前往公會領獎！`,"gold");const n=bv(this.phase4);n.washed&&this.callbacks.onToast?.(`【本機模擬 PK】打怪洗紅成功 → ${n.stage.label}`,"green");const s=Dn(this.worldEvents.phase3,"kill",1,this.player.level);for(const u of s)this.callbacks.onToast?.(`✅ 每日任務完成：【${u.title}】可前往領獎！`,"green");if(e.eventTag?.kind==="golden"){this.worldEvents.markGoldenKilled(e.eventTag.hotspotId);const u=Dn(this.worldEvents.phase3,"event",1,this.player.level);for(const d of u)this.callbacks.onToast?.(`✅ 每日任務完成：【${d.title}】可前往領獎！`,"green");this.callbacks.onToast?.(`🐉 擊敗黃金怪【${e.template.name}】！掉落閃耀昆頓寶盒！`,"gold")}else if(e.eventTag?.kind==="world_boss"){this.worldEvents.markWorldBossDefeated(e.eventTag.bossId);const u=Dn(this.worldEvents.phase3,"event",1,this.player.level);for(const d of u)this.callbacks.onToast?.(`✅ 每日任務完成：【${d.title}】可前往領獎！`,"green");this.callbacks.onToast?.(`👑 討伐世界 BOSS【${e.template.name}】成功！已進入下次刷新倒數！`,"gold")}else if(e.eventTag?.kind==="bc_gate"&&this.bloodCastle)w_(this.bloodCastle)&&(this.particles.spawn("pillar",e.x,e.y,0,0,52,95,1.1,"#f97316","#fde047"),this.particles.spawn("ring",e.x,e.y,0,0,20,150,.85,"#ef4444","#ffffff"),this.spawnBloodCastleCourtyardWave(),this.callbacks.onToast?.(`⚔️ 血色城門已摧毀！階段 2/4：肅清城內 ${this.bloodCastle.courtyardTarget} 隻血色魔物！`,"gold"));else if(e.eventTag?.kind==="bc_courtyard"&&this.bloodCastle){const{stageAdvanced:u}=E_(this.bloodCastle);if(u){const d=this.monsters.find(c=>c.eventTag?.kind==="bc_statue"&&c.alive);d&&(d.invulnerable=!1,this.particles.spawn("pillar",d.x,d.y,0,0,44,86,1.2,"#38bdf8","#fef08a")),this.callbacks.onToast?.("💎 城內魔物已清剿！階段 3/4：前往北側擊碎「水晶雕像」！","gold")}}else if(e.eventTag?.kind==="bc_statue"&&this.bloodCastle){if(T_(this.bloodCastle)){this.particles.spawn("pillar",e.x,e.y,0,0,56,110,1.4,"#fef08a","#ffffff"),this.particles.spawn("ring",e.x,e.y,0,0,18,165,.95,"#38bdf8","#fde047");const u=Fe("quest_archangel_weapon");this.drops.push({id:this.nextDropId++,x:e.x,y:e.y+34,item:u,beamColor:"#fef08a",beamStrength:2.8,label:"⚔️ 大天使聖潔武器",age:0,maxAge:180}),this.callbacks.onToast?.("✨ 水晶雕像已碎裂！階段 4/4：拾取「大天使聖潔武器」並交回南側大天使使者！","gold")}}else if(e.eventTag?.kind==="ds_wave"&&this.devilSquare){const u=I_(this.devilSquare,!!e.template.isBoss);u>0&&this.floatingTexts.spawn(e.x,e.y-44,`+${u} 分`,"crit")}if(this.derived.hpOnKillRatio>0){const u=Math.max(1,Math.round(this.derived.maxHp*this.derived.hpOnKillRatio));this.player.hp=Math.min(this.derived.maxHp,this.player.hp+u)}if(this.derived.mpOnKillRatio>0){const u=Math.max(1,Math.round(this.derived.maxMp*this.derived.mpOnKillRatio));this.player.mp=Math.min(this.derived.maxMp,this.player.mp+u)}const a=Lg(e.template.exp,this.player.level,e.template.level),r=this.getPartyExpBonus(),o=rh(this.phase4.guild),l=a>0?Math.max(1,Math.round(a*r.multiplier*(1+o.expBonusPct/100))):0;if(l>0){const u=Pi(this.player,l);this.floatingTexts.spawn(e.x,e.y-26,`+${l} EXP`,"exp"),u.levelsGained>0&&(this.recomputeStats(),this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.particles.spawn("pillar",this.player.x,this.player.y,0,0,42,72,1,"#facc15","#ffffff"),this.particles.spawn("ring",this.player.x,this.player.y,0,0,16,110,.85,"#facc15","#fef08a"),this.callbacks.onToast?.(`升級！Lv.${u.newLevel}（獲得 +${u.pointsGained} 屬性點）`,"gold"),u.newLevel>=150&&this.player.jobTier===0?this.callbacks.onToast?.("✨ 已達 Lv.150！可前往冰風谷祭司賽維娜接取二轉任務！","gold"):u.newLevel>=400&&this.player.jobTier<2&&this.callbacks.onToast?.("👑 已達 Lv.400！可前往冰風谷祭司賽維娜晉升三轉大師！","gold"))}const h=Jg(e.template,this.player,this.derived.zenBonusRatio);for(let u=0;u<h.length;u++){const d=h[u];this.drops.length>=z_&&this.drops.shift();const c=u/Math.max(1,h.length)*Math.PI*2+Math.random()*.5,f=16+u*14;this.drops.push({id:this.nextDropId++,x:Math.max(60,Math.min(this.map.width-60,e.x+Math.cos(c)*f)),y:Math.max(60,Math.min(this.map.height-60,e.y+Math.sin(c)*f)),zen:d.zen,item:d.item,beamColor:d.beamColor,beamStrength:d.beamStrength,label:d.label,age:0,maxAge:65}),d.beamStrength>=2&&this.callbacks.onToast?.(`✨ 掉落稀有戰利品：【${d.label}】`,d.item?.excellentAffixes.length?"green":"gold")}const p=this.quality.getProfile().particleBudgetRatio;this.particles.spawn("ring",e.x,e.y,0,0,10,e.template.radius*2.2,.45,e.template.colorSecondary,"#ffffff",0,0,p),this.extensions.emitMonsterKilled(e.templateId,e.template.level,{player:this.player,mapId:this.map.id,timestamp:Date.now()}),this.markDirty()}pickupDrop(e){const t=this.drops[e];if(!t)return!1;if(t.zen){this.player.zen+=t.zen,this.floatingTexts.spawn(t.x,t.y-16,`+${t.zen} Zen`,"loot"),this.drops.splice(e,1);const n=Dn(this.worldEvents.phase3,"collect",1,this.player.level);for(const s of n)this.callbacks.onToast?.(`✅ 每日任務完成：【${s.title}】可前往領獎！`,"green");return this.markDirty(),!0}if(t.item){if(t.item.templateId==="quest_archangel_weapon"&&this.bloodCastle)return A_(this.bloodCastle),yt(this.player,t.item),this.floatingTexts.spawn(t.x,t.y-24,"⚔️ 獲得大天使武器！","loot"),this.drops.splice(e,1),this.callbacks.onToast?.("✨ 已取得【大天使聖潔武器】！請返回南側交回「大天使使者」完成通關！","gold"),this.player.autoSettings.autoHunt&&(this.moveTarget={x:600,y:1520}),this.markDirty(),!0;if(Oe(t.item.templateId).category==="quest"&&n_(this.player,t.item.templateId),!yt(this.player,t.item))return this.callbacks.onToast?.("背包已滿！請先清理或擴充倉庫頁。","danger"),!1;this.floatingTexts.spawn(t.x,t.y-16,`獲得 ${t.label}`,"loot"),this.drops.splice(e,1);const a=Dn(this.worldEvents.phase3,"collect",1,this.player.level);for(const r of a)this.callbacks.onToast?.(`✅ 每日任務完成：【${r.title}】可前往領獎！`,"green");return this.markDirty(),!0}return!1}update(e){const t=Math.min(.05,Math.max(1e-4,e));this.worldTime+=t,this.player.playTimeSeconds+=t,this.portalCooldown>0&&(this.portalCooldown=Math.max(0,this.portalCooldown-t)),this.hpPotCooldown>0&&(this.hpPotCooldown=Math.max(0,this.hpPotCooldown-t)),this.mpPotCooldown>0&&(this.mpPotCooldown=Math.max(0,this.mpPotCooldown-t)),this.playerGlobalCd>0&&(this.playerGlobalCd=Math.max(0,this.playerGlobalCd-t)),this.playerAttackAnim>0&&(this.playerAttackAnim=Math.max(0,this.playerAttackAnim-t)),this.playerHitFlash>0&&(this.playerHitFlash=Math.max(0,this.playerHitFlash-t));for(const a of Object.keys(this.skillCooldowns))this.skillCooldowns[a]>0&&(this.skillCooldowns[a]=Math.max(0,this.skillCooldowns[a]-t));let n=!1;for(let a=this.activeBuffs.length-1;a>=0;a--)this.activeBuffs[a].remaining-=t,this.activeBuffs[a].remaining<=0&&(this.activeBuffs.splice(a,1),n=!0);if(n&&this.recomputeStats(),this.regenAccum+=t,this.regenAccum>=.5){this.regenAccum-=.5;const a=this.isPointInSafeZone(this.player.x,this.player.y),r=Math.max(1,Math.round(this.derived.maxHp*(a?.05:.008))),o=Math.max(1,Math.round(this.derived.maxMp*(a?.07:.022)));this.player.hp<this.derived.maxHp&&(this.player.hp=Math.min(this.derived.maxHp,this.player.hp+r)),this.player.mp<this.derived.maxMp&&(this.player.mp=Math.min(this.derived.maxMp,this.player.mp+o))}if(this.player.autoSettings.autoPotion&&(this.player.hp/this.derived.maxHp<this.player.autoSettings.hpThreshold&&this.drinkPotion("hp"),this.player.mp/this.derived.maxMp<this.player.autoSettings.mpThreshold&&this.drinkPotion("mp")),this.updatePlayerMovementAndAutoHunt(t),this.portalCooldown<=0)for(const a of this.map.portals){const r=this.player.x-a.x,o=this.player.y-a.y;if(r*r+o*o<=a.radius*a.radius){this.portalCooldown=2,this.changeMap(a.targetMap,{viaWarp:!1,x:a.targetX,y:a.targetY});return}}if(this.pendingNpcId){const a=this.map.npcs.find(r=>r.id===this.pendingNpcId);if(a){const r=this.player.x-a.x,o=this.player.y-a.y;r*r+o*o<=11025&&(this.pendingNpcId=null,this.moveTarget=null,this.callbacks.onNpcInteract?.(a))}}this.updateMonsters(t),!this.chaosCastle&&!this.illusionTemple&&this.updateAiParty(t),this.updateProjectiles(t),this.particles.update(t),this.floatingTexts.update(t);for(let a=this.drops.length-1;a>=0;a--){const r=this.drops[a];if(r.age+=t,r.age>=r.maxAge){this.drops.splice(a,1);continue}const o=this.player.x-r.x,l=this.player.y-r.y,h=this.player.autoSettings.autoLoot?78:34;o*o+l*l<=h*h&&this.pickupDrop(a)}this.quality.getProfile().enableAmbientParticles&&this.updateAmbientBiomeParticles(t);const s=1-Math.exp(-8.5*t);if(this.cameraX+=(this.player.x-this.cameraX)*s,this.cameraY+=(this.player.y-this.cameraY)*s,this.eventCheckAccum+=t,this.eventCheckAccum>=1){this.eventCheckAccum=0;const a=this.worldEvents.tick(Date.now());if(a.length>0){this.syncEventMonstersForCurrentMap();for(const r of a)this.callbacks.onAnnouncement?.(r),this.callbacks.onToast?.(r.title,r.kind==="world_boss"?"danger":"gold");this.markDirty()}else this.isInInstance()||this.syncEventMonstersForCurrentMap()}if(this.dailyResetCheckAccum+=t,this.dailyResetCheckAccum>=10&&(this.dailyResetCheckAccum=0,Ns(this.worldEvents.phase3,this.player.level,Date.now()).didReset&&(this.callbacks.onToast?.("🌙 午夜已過，每日任務已自動重置！","gold"),this.markDirty())),this.bloodCastle&&!this.bloodCastle.settled){if(this.bloodCastle.elapsedSec+=t,this.bloodCastle.timeRemainingSec=Math.max(0,this.bloodCastle.timeRemainingSec-t),this.bloodCastle.stage==="deliver_weapon"&&this.bloodCastle.hasArchangelWeapon){const a=this.map.npcs.find(r=>r.role==="archangel");if(a){const r=this.player.x-a.x,o=this.player.y-a.y;if(r*r+o*o<=13225){this.deliverBloodCastleWeapon();return}}}if(this.bloodCastle.timeRemainingSec<=0){const a=this.bloodCastle,r=Ur(a,this.player,this.worldEvents.phase3,!1);this.lastInstanceSummary=r,this.bloodCastle=null,this.changeMap(a.returnMapId,{bypassChecks:!0,x:a.returnX,y:a.returnY}),this.callbacks.onInstanceSettled?.(r);return}}if(this.devilSquare&&!this.devilSquare.settled){const a=this.monsters.filter(l=>l.alive).length,{shouldSpawnNextWave:r,timeExpired:o}=P_(this.devilSquare,t,a);if(r&&this.spawnDevilSquareWave(this.devilSquare.wave),o||this.devilSquare.wave>=this.devilSquare.maxWaves&&a===0&&this.devilSquare.waveTimerSec>=2.5){this.finishDevilSquareNow();return}}this.chaosCastle&&!this.chaosCastle.settled&&(this.updateChaosCastle(t),!this.chaosCastle)||this.illusionTemple&&!this.illusionTemple.settled&&(this.updateIllusionTemple(t),!this.illusionTemple)||(this.extensions.emitTick(t,{player:this.player,mapId:this.map.id,timestamp:Date.now()}),this.saveManager?.tick(this.player))}updatePlayerMovementAndAutoHunt(e){let t=0,n=0;const s=Math.hypot(this.joystickVec.x,this.joystickVec.y);if(s>.08){this.moveTarget=null,this.pendingNpcId=null;const r=this.joystickVec.x/Math.max(1,s),o=this.joystickVec.y/Math.max(1,s);t=r*this.derived.moveSpeed,n=o*this.derived.moveSpeed}else if(this.moveTarget){const r=this.moveTarget.x-this.player.x,o=this.moveTarget.y-this.player.y,l=Math.hypot(r,o);l<=10?this.moveTarget=null:(t=r/l*this.derived.moveSpeed,n=o/l*this.derived.moveSpeed)}else if(this.player.autoSettings.autoHunt&&this.runAutoHuntBrain(),this.targetMonsterId!==null){const r=this.monsters.find(o=>o.id===this.targetMonsterId&&o.alive);if(!r)this.targetMonsterId=null;else{const o=this.pickBestReadyAttackSkill(),l=Math.max(54,o.range-14),h=r.x-this.player.x,p=r.y-this.player.y,u=Math.hypot(h,p);u>l+r.template.radius?(t=h/u*this.derived.moveSpeed,n=p/u*this.derived.moveSpeed):this.playerGlobalCd<=0&&this.castSkill(o.id)}}if(Math.hypot(t,n)>2){this.playerMoving=!0,this.playerFacing=Math.atan2(n,t),this.playerAnimPhase+=e*11;const r=this.moveWithSlide(this.player.x,this.player.y,t*e,n*e,16);this.player.x=r.x,this.player.y=r.y}else this.playerMoving=!1,this.playerAnimPhase+=e*2.8}runAutoHuntBrain(){if(this.player.autoSettings.autoBuff&&this.playerGlobalCd<=0)for(const t of this.getActiveSkillSlots()){const n=vn(t);if(n.isHeal&&this.player.hp/this.derived.maxHp<.72&&(this.skillCooldowns[t]??0)<=0&&this.castSkill(t)||n.isBuff&&n.buffType&&(this.skillCooldowns[t]??0)<=0&&!this.activeBuffs.some(a=>a.type===n.buffType&&a.remaining>6)&&wa(this.player,n).met&&this.player.mp>=n.mpCost&&this.castSkill(t))return}if(this.player.autoSettings.autoLoot){for(const t of this.drops)if(t.beamStrength>=1.2){const n=(t.x-this.player.x)**2+(t.y-this.player.y)**2;if(n<340*340&&n>4225){this.moveTarget={x:t.x,y:t.y};return}}}if(this.bloodCastle&&!this.bloodCastle.settled){if(this.bloodCastle.stage==="deliver_weapon"){if(this.bloodCastle.hasArchangelWeapon){this.moveTarget={x:600,y:1525};return}const t=this.drops.find(n=>n.item?.templateId==="quest_archangel_weapon");if(t){this.moveTarget={x:t.x,y:t.y};return}}else if(this.bloodCastle.stage==="shatter_statue"){const t=this.monsters.find(n=>n.eventTag?.kind==="bc_statue"&&n.alive&&!n.invulnerable);if(t){this.targetMonsterId=t.id;return}}else if(this.bloodCastle.stage==="break_gate"){const t=this.findNearestAliveMonster(this.player.x,this.player.y,450);if(t){this.targetMonsterId=t.id;return}this.moveTarget={x:600,y:1090};return}}if(this.chaosCastle&&!this.chaosCastle.settled){const t=this.chaosCastle.warningRingIndex!==null?Math.max(120,this.chaosCastle.safeRadius-125):this.chaosCastle.safeRadius-50;if(Math.hypot(this.player.x-Un,this.player.y-Fn)>t){this.moveTarget={x:Un,y:Fn};return}const s=this.chaosCastle.aiFighters.find(a=>a.alive);if(s){Math.hypot(s.x-this.player.x,s.y-this.player.y)>95?this.moveTarget={x:s.x,y:s.y}:this.playerGlobalCd<=0&&(this.playerFacing=Math.atan2(s.y-this.player.y,s.x-this.player.x),this.castSkill(this.pickBestReadyAttackSkill().id));return}}if(this.illusionTemple&&!this.illusionTemple.settled){const t=this.illusionTemple;if(t.relic.status==="carried"&&t.relic.carrierId==="blue_player"){this.moveTarget={x:yn.x,y:yn.y};return}if(t.relic.status==="pedestal"||t.relic.status==="dropped"){this.moveTarget={x:t.relic.x,y:t.relic.y};return}const n=t.fighters.find(s=>s.alive&&s.team==="red");if(n){Math.hypot(n.x-this.player.x,n.y-this.player.y)>95?this.moveTarget={x:n.x,y:n.y}:this.playerGlobalCd<=0&&(this.playerFacing=Math.atan2(n.y-this.player.y,n.x-this.player.x),this.castSkill(this.pickBestReadyAttackSkill().id));return}}if(!(this.targetMonsterId?this.monsters.find(t=>t.id===this.targetMonsterId&&t.alive):null)){const t=this.findNearestAliveMonster(this.player.x,this.player.y,850);if(t)this.targetMonsterId=t.id;else if(this.map.spots.length>0){let n=this.map.spots[0],s=1/0;for(const a of this.map.spots){const r=(a.x-this.player.x)**2+(a.y-this.player.y)**2;r<s&&(s=r,n=a)}this.moveTarget={x:n.x,y:n.y}}}}pickBestReadyAttackSkill(){const e=this.getActiveSkillSlots();for(const t of e){const n=vn(t);if(!(n.isBuff||n.isHeal)&&za(this.player,t)&&!((this.skillCooldowns[t]??0)>0)&&!(this.player.mp<n.mpCost)&&wa(this.player,n).met)return n}return vn("basic_attack")}triggerChaosForgeVfx(e){const t=this.quality.getProfile().particleBudgetRatio,n=this.player.x,s=this.player.y,a=e?"#facc15":"#ef4444",r=e?"#c084fc":"#f97316";this.particles.spawn("pillar",n,s,0,0,38,72,.95,a,"#ffffff",0,0,t),this.particles.spawn("ring",n,s,0,0,14,125,.8,a,r,0,0,t),this.particles.spawn("ring",n,s,0,0,26,95,.65,r,"#ffffff",0,0,t);for(let o=0;o<18;o++){const l=o/18*Math.PI*2;this.particles.spawn("spark",n+Math.cos(l)*20,s+Math.sin(l)*20,Math.cos(l)*(120+o%3*45),Math.sin(l)*(120+o%3*45),6,1,.7,o%2===0?a:r,"#ffffff",0,0,t)}}updateMonsters(e){const t=this.isPointInSafeZone(this.player.x,this.player.y);for(let n=0;n<this.monsters.length;n++){const s=this.monsters[n];if(!s.alive){if(s.deathAnim>0&&s.deathAnim<1&&(s.deathAnim=Math.min(1,s.deathAnim+e*1.45)),s.noRespawn)continue;s.respawnTimer-=e,s.respawnTimer<=0&&(s.alive=!0,s.hp=s.maxHp,s.x=s.homeX,s.y=s.homeY,s.aggroed=!1,s.vx=0,s.vy=0,s.hitFlash=0,s.deathAnim=0,s.beamTimer=0);continue}if(s.hitFlash>0&&(s.hitFlash=Math.max(0,s.hitFlash-e)),s.beamTimer>0&&(s.beamTimer=Math.max(0,s.beamTimer-e)),s.attackCooldown>0&&(s.attackCooldown=Math.max(0,s.attackCooldown-e)),s.template.isObjective){s.vx=0,s.vy=0,s.sleeping=!1;continue}const a=this.player.x-s.x,r=this.player.y-s.y,o=a*a+r*r;if(o>G_){s.sleeping=!0,s.aggroed=!1;continue}s.sleeping=!1;const l=o<=H_?.04:.16;if(s.aiTimer-=e,s.aiTimer<=0&&(s.aiTimer=l,this.thinkMonster(s,a,r,o,t,l)),Math.hypot(s.vx,s.vy)>1){s.animPhase+=e*8.5;const p=this.moveWithSlide(s.x,s.y,s.vx*e,s.vy*e,s.template.radius);s.x=p.x,s.y=p.y}else s.animPhase+=e*2.2}}thinkMonster(e,t,n,s,a,r){const o=(e.x-e.homeX)**2+(e.y-e.homeY)**2;if((a||o>(e.spot.radius+320)**2)&&(e.aggroed=!1),!e.aggroed&&e.template.aggressive&&!a&&s<=e.template.aggroRange*e.template.aggroRange&&(e.aggroed=!0),e.aggroed){const u=Math.sqrt(s),d=e.template.attackRange+16;if(u<=d){e.vx=0,e.vy=0,e.facing=Math.atan2(n,t),e.attackCooldown<=0&&(e.attackCooldown=e.template.attackCooldown,this.executeMonsterAttack(e));return}if(e.stuckTimer+=r,e.stuckTimer>=.45&&((e.x-e.lastCheckX)**2+(e.y-e.lastCheckY)**2<25&&(e.unstuckAngle=Math.atan2(n,t)+(Math.random()<.5?1.15:-1.15),e.unstuckTimer=.65),e.lastCheckX=e.x,e.lastCheckY=e.y,e.stuckTimer=0),e.unstuckTimer>0)e.unstuckTimer-=r,e.facing=e.unstuckAngle,e.vx=Math.cos(e.unstuckAngle)*e.template.moveSpeed,e.vy=Math.sin(e.unstuckAngle)*e.template.moveSpeed;else{const c=t/Math.max(1,u),f=n/Math.max(1,u);e.facing=Math.atan2(f,c),e.vx=c*e.template.moveSpeed,e.vy=f*e.template.moveSpeed}return}const l=e.patrolX-e.x,h=e.patrolY-e.y,p=Math.hypot(l,h);if(p<=12){if(e.vx=0,e.vy=0,e.patrolWait-=r,e.patrolWait<=0){const u=Math.random()*Math.PI*2,d=Math.random()*(e.spot.radius*.72);e.patrolX=Math.max(80,Math.min(this.map.width-80,e.spot.x+Math.cos(u)*d)),e.patrolY=Math.max(80,Math.min(this.map.height-80,e.spot.y+Math.sin(u)*d)),e.patrolWait=1.6+Math.random()*2.5}}else{const u=e.template.moveSpeed*.45;e.facing=Math.atan2(h,l),e.vx=l/p*u,e.vy=h/p*u}}executeMonsterAttack(e){const t=r_(e.template,this.derived),n=this.quality.getProfile().particleBudgetRatio;if((e.template.bodyStyle==="hydra"||e.template.bodyStyle==="ice_queen"||e.template.bodyStyle==="phoenix"||e.template.bodyStyle==="ice_golem"||e.template.bodyStyle==="kundun")&&(e.beamTimer=.56,e.beamTargetX=this.player.x,e.beamTargetY=this.player.y,e.template.isWorldBoss)){const s=e.template.bodyStyle==="ice_golem"?"#38bdf8":e.template.bodyStyle==="kundun"?"#ef4444":"#22d3ee";this.particles.spawn("ring",e.x,e.y,0,0,20,155,.65,s,"#ffffff",0,0,n),e.template.bodyStyle==="kundun"&&this.particles.spawn("pillar",this.player.x,this.player.y,0,0,30,56,.55,"#ef4444","#f59e0b",0,0,n)}if(e.template.attackRange>80){const s=Math.atan2(this.player.y-e.y,this.player.x-e.x);this.projectiles.spawn({fromPlayer:!1,style:"monster_orb",x:e.x,y:e.y,vx:Math.cos(s)*280,vy:Math.sin(s)*280,angle:s,maxAge:.55,radius:10,color:e.template.glowColor??e.template.colorSecondary,accentColor:"#ffffff",skillId:"basic_attack",piercing:!1,wobblePhase:0,wobbleAmp:0,damageOverride:0})}if(t.dodged){this.floatingTexts.spawn(this.player.x,this.player.y-42,"MISS","miss");return}this.player.hp=Math.max(0,this.player.hp-t.damage),this.playerHitFlash=.16,this.floatingTexts.spawn(this.player.x,this.player.y-42,`-${t.damage}`,"player_hit"),t.reflected>0&&e.alive&&(e.hp-=t.reflected,this.floatingTexts.spawn(e.x,e.y-e.template.radius-8,`反 ${t.reflected}`,"crit"),e.hp<=0&&this.handleMonsterDeath(e)),this.player.hp<=0&&(this.player.hp=this.derived.maxHp,this.player.mp=this.derived.maxMp,this.player.x=this.map.spawnX,this.player.y=this.map.spawnY,this.moveTarget=null,this.targetMonsterId=null,this.player.autoSettings.autoHunt=!1,this.callbacks.onToast?.(`重傷倒地！已送回「${this.map.name}」安全區回復狀態。`,"danger"),this.markDirty())}updateProjectiles(e){let t=0;for(let n=0;n<this.projectiles.capacity;n++){const s=this.projectiles.items[n];if(s.active){if(s.age+=e,s.age>=s.maxAge){s.active=!1;continue}if(s.wobbleAmp>0){const a=-Math.sin(s.angle),r=Math.cos(s.angle),o=Math.sin(s.age*16+s.wobblePhase)*s.wobbleAmp*26;s.x+=(s.vx+a*o)*e,s.y+=(s.vy+r*o)*e}else s.x+=s.vx*e,s.y+=s.vy*e;t+=1}}this.projectiles.activeCount=t}updateAmbientBiomeParticles(e){this.ambientTimer+=e;const t=this.map.biome==="atlans_sea"?.14:.24;if(this.ambientTimer<t)return;this.ambientTimer=0;const n=this.quality.getProfile().particleBudgetRatio,s=this.cameraX+(Math.random()-.5)*680,a=this.cameraY+(Math.random()-.5)*560;this.map.biome==="atlans_sea"?this.particles.spawn("bubble",s,a+120,(Math.random()-.5)*14,-35-Math.random()*28,3+Math.random()*4,5,2.2,"rgba(165, 243, 252, 0.72)","#ffffff",0,0,n):this.map.biome==="snow_village"?this.particles.spawn("glow",s,a-160,-18+Math.random()*12,48+Math.random()*24,3.2,2.2,2.4,"#f0f9ff","#bae6fd",0,0,n):this.map.biome==="icarus_sky"?this.particles.spawn("glow",s,a,14,-12,3.5,.5,1.9,"#fde047","#e0f2fe",0,0,n):this.map.biome==="lost_tower"||this.map.biome==="dungeon_crypt"||this.map.biome==="blood_castle"||this.map.biome==="devil_square"?this.particles.spawn("spark",s,a+80,(Math.random()-.5)*18,-34-Math.random()*20,3,.5,1.8,this.map.biome==="blood_castle"?"#f43f5e":this.map.biome==="devil_square"?"#c084fc":this.map.biome==="lost_tower"?"#f97316":"#a855f7","#fef08a",0,0,n):this.particles.spawn("glow",s,a,(Math.random()-.5)*16,-10-Math.random()*10,2.8,.6,2,"#fef08a","#bbf7d0",0,0,n)}moveWithSlide(e,t,n,s,a){let r=Math.max(54,Math.min(this.map.width-54,e+n)),o=Math.max(54,Math.min(this.map.height-54,t+s));if(this.map.id==="blood_castle")r=Math.max(465,Math.min(735,r)),o=Math.max(330,Math.min(1630,o)),this.bloodCastle&&!this.bloodCastle.gateBroken&&t>=1040&&o<1072&&(o=1072);else if(this.map.id==="devil_square"){const h=r-700,p=o-700,u=Math.hypot(h,p);u>465&&(r=700+h/u*465,o=700+p/u*465)}const l=this.map.obstacles;for(let h=0;h<l.length;h++){const p=l[h],u=a+p.radius*.72,d=r-p.x,c=o-p.y,f=d*d+c*c;if(f<u*u&&f>1e-4){const g=Math.sqrt(f),m=u-g;r+=d/g*m,o+=c/g*m}}return{x:r,y:o}}isPointInSafeZone(e,t){const n=this.map.safeZone,s=e-n.x,a=t-n.y;return s*s+a*a<=n.radius*n.radius}}function Fo(i,e,t){const n=i.getContext("2d");if(!n)return;const s=i.width,a=i.height,r=e.map,o=s/r.width,l=a/r.height;n.fillStyle=r.palette.groundAlt,n.fillRect(0,0,s,a),n.fillStyle="rgba(250, 204, 21, 0.16)",n.strokeStyle="rgba(250, 204, 21, 0.55)",n.lineWidth=t?1.5:1,n.beginPath(),n.arc(r.safeZone.x*o,r.safeZone.y*l,r.safeZone.radius*o,0,Math.PI*2),n.fill(),n.stroke();for(const d of r.spots)n.fillStyle=d.isBossSpot?"rgba(239, 68, 68, 0.24)":"rgba(251, 146, 60, 0.14)",n.strokeStyle=d.isBossSpot?"rgba(248, 113, 113, 0.7)":"rgba(251, 191, 36, 0.35)",n.lineWidth=1,n.beginPath(),n.arc(d.x*o,d.y*l,d.radius*o,0,Math.PI*2),n.fill(),n.stroke(),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle=d.isBossSpot?"#fca5a5":"#fde68a",n.fillText(d.name,d.x*o,d.y*l-d.radius*l-3));for(const d of r.portals){const c=d.x*o,f=d.y*l;n.fillStyle="#38bdf8",n.beginPath(),n.moveTo(c,f-(t?6:4)),n.lineTo(c+(t?6:4),f),n.lineTo(c,f+(t?6:4)),n.lineTo(c-(t?6:4),f),n.closePath(),n.fill(),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#bae6fd",n.fillText(d.label,c,f+15))}for(const d of r.npcs){const c=d.x*o,f=d.y*l;n.fillStyle="#fde047",n.fillRect(c-(t?3.5:2),f-(t?3.5:2),t?7:4,t?7:4),t&&(n.font="10px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#fef08a",n.fillText(d.name,c,f-6))}const h=.65+.35*Math.sin(e.worldTime*7);for(let d=0;d<e.monsters.length;d++){const c=e.monsters[d];if(!c.alive)continue;const f=c.x*o,g=c.y*l;if(c.template.isGolden){n.strokeStyle=`rgba(250, 204, 21, ${h.toFixed(2)})`,n.lineWidth=t?2:1.3,n.beginPath(),n.arc(f,g,(t?9:5)*(.85+h*.25),0,Math.PI*2),n.stroke(),n.fillStyle="#fde047",n.beginPath(),n.arc(f,g,t?4.5:2.8,0,Math.PI*2),n.fill(),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#fef08a",n.fillText(`★ ${c.template.name}`,f,g-10));continue}if(c.template.isWorldBoss){n.strokeStyle=`rgba(244, 63, 94, ${h.toFixed(2)})`,n.lineWidth=t?2.2:1.5,n.beginPath(),n.arc(f,g,(t?11:6)*(.85+h*.25),0,Math.PI*2),n.stroke(),n.fillStyle="#fb7185",n.beginPath(),n.arc(f,g,t?5.2:3.2,0,Math.PI*2),n.fill(),t&&(n.font="bold 10.5px system-ui, sans-serif",n.textAlign="center",n.fillStyle="#fda4af",n.fillText(`☠ ${c.template.name}`,f,g-12));continue}if(c.template.isObjective){n.fillStyle=c.template.isObjective==="bc_statue"?"#38bdf8":"#f97316";const m=t?8:5;n.fillRect(f-m*.5,g-m*.5,m,m),t&&(n.font="bold 10px system-ui, sans-serif",n.textAlign="center",n.fillStyle=c.template.isObjective==="bc_statue"?"#7dd3fc":"#fdba74",n.fillText(c.template.name,f,g-8));continue}n.fillStyle=c.template.isBoss?"#f97316":"#ef4444",n.beginPath(),n.arc(f,g,c.template.isBoss?t?4:2.5:t?2.2:1.4,0,Math.PI*2),n.fill()}if(e.chaosCastle){const d=e.chaosCastle;n.strokeStyle=d.warningRingIndex!==null?"#ef4444":"#f97316",n.fillStyle="rgba(249, 115, 22, 0.14)",n.lineWidth=t?2:1.3,n.beginPath(),n.arc(Un*o,Fn*l,d.safeRadius*o,0,Math.PI*2),n.fill(),n.stroke();for(const c of d.aiFighters)c.alive&&(n.fillStyle="#fb923c",n.beginPath(),n.arc(c.x*o,c.y*l,t?4:2.5,0,Math.PI*2),n.fill())}if(e.illusionTemple){const d=e.illusionTemple;n.fillStyle="#38bdf8",n.fillRect(yn.x*o-5,yn.y*l-5,10,10),n.fillStyle="#ef4444",n.fillRect(_i.x*o-5,_i.y*l-5,10,10);for(const c of d.fighters)c.isPlayerControlled||!c.alive||(n.fillStyle=c.team==="blue"?"#60a5fa":"#f87171",n.beginPath(),n.arc(c.x*o,c.y*l,t?4.2:2.6,0,Math.PI*2),n.fill());d.relic.status!=="respawning"&&(n.fillStyle="#fde047",n.beginPath(),n.arc(d.relic.x*o,d.relic.y*l,t?5:3.2,0,Math.PI*2),n.fill())}for(const d of e.aiParty)n.fillStyle="#38bdf8",n.beginPath(),n.arc(d.x*o,d.y*l,t?3.8:2.4,0,Math.PI*2),n.fill();e.moveTarget&&(n.strokeStyle="rgba(250, 204, 21, 0.75)",n.lineWidth=t?1.8:1,n.setLineDash([4,3]),n.beginPath(),n.moveTo(e.player.x*o,e.player.y*l),n.lineTo(e.moveTarget.x*o,e.moveTarget.y*l),n.stroke(),n.setLineDash([]));const p=e.player.x*o,u=e.player.y*l;n.fillStyle="#4ade80",n.strokeStyle="#ffffff",n.lineWidth=t?2:1.3,n.beginPath(),n.arc(p,u,t?5:3.2,0,Math.PI*2),n.fill(),n.stroke()}const W_={dk:"wpn_chaos_axe",dw:"wpn_chaos_staff",fe:"wpn_chaos_bow",mg:"wpn_chaos_axe",dl:"wpn_chaos_scepter"},$_={dk:"wing_gen1_satan",dw:"wing_gen1_heaven",fe:"wing_gen1_elf",mg:"wing_gen1_darkness",dl:"wing_gen1_lord"},V_={dk:"wing_gen2_dragon",dw:"wing_gen2_soul",fe:"wing_gen2_spirit",mg:"wing_gen2_darkness",dl:"wing_gen2_lord"},X_={dk:"wing_gen3_storm",dw:"wing_gen3_space",fe:"wing_gen3_illusion",mg:"wing_gen3_ruin",dl:"wing_gen3_emperor"},rl=[{id:"recipe_chaos_weapon",category:"chaos_weapon",name:"鍛造瑪雅武器",subtitle:"一代翅膀必備核心基底 · 依職業確定產出",description:"依目前職業固定產出專屬 +4 幸運瑪雅武器（瑪雅龍斧／瑪雅雷杖／瑪雅神弓／瑪雅聖杖）。",publicSuccessRate:.85,zenCost:15e3,jewelsRequired:{chaos:1,bless:1,soul:1},materialsRequired:[],resolveOutput:i=>({templateId:W_[i],enhanceLevel:4,optionLevel:4,hasLuck:!0,hasSkill:!0}),failPolicyText:"失敗僅消耗寶石與金幣（機率完全公開）。"},{id:"recipe_wing_gen1",category:"wings",name:"合成一代職業翅膀",subtitle:"瑪雅武器 → 一代翅膀 · 增傷+18% / 吸收+16%",description:"以任意瑪雅武器為核心鍛造本職業專屬一代翅膀，穿戴即解鎖「天空之城」與飛行姿態！",publicSuccessRate:.8,zenCost:3e4,jewelsRequired:{chaos:1,bless:2},materialsRequired:[{matchChaosWeapon:!0,label:"任一瑪雅武器 (背包)",qty:1,preserveOnFail:!0}],resolveOutput:i=>({templateId:$_[i],enhanceLevel:3,hasLuck:!0}),failPolicyText:"失敗僅消耗寶石與金幣，保留基底瑪雅武器！"},{id:"recipe_wing_gen2",category:"wings",name:"合成二代職業神翼",subtitle:"一代翅膀 + 洛克之羽 → 二代翅膀 · 增傷+32% / 吸收+28%",description:"將一代翅膀與洛克之羽融合，進化為更華麗的本職業專屬二代雙層光翼！",publicSuccessRate:.7,zenCost:8e4,jewelsRequired:{chaos:1,soul:2},materialsRequired:[{matchWingGen:1,label:"任一代翅膀 (背包或已裝備)",qty:1,preserveOnFail:!0},{templateId:"mat_loch_feather",label:"洛克之羽",qty:1,preserveOnFail:!1}],resolveOutput:i=>({templateId:V_[i],enhanceLevel:5,hasLuck:!0}),failPolicyText:"失敗僅消耗寶石、洛克之羽與金幣，保留一代翅膀！"},{id:"recipe_wing_gen3",category:"wings",name:"合成三代終極聖翼",subtitle:"二代翅膀 + 神鷹之羽 → 三代翅膀 · 增傷+48% / 吸收+42%",description:"注入神鷹之羽與創造寶石，鍛造三層極光神聖羽翼，展現奇蹟王者威儀！",publicSuccessRate:.6,zenCost:2e5,jewelsRequired:{chaos:2,creation:1},materialsRequired:[{matchWingGen:2,label:"任二代翅膀 (背包或已裝備)",qty:1,preserveOnFail:!0},{templateId:"mat_condor_feather",label:"神鷹之羽",qty:1,preserveOnFail:!1}],resolveOutput:i=>({templateId:X_[i],enhanceLevel:7,hasLuck:!0}),failPolicyText:"失敗僅消耗寶石、神鷹之羽與金幣，保留二代翅膀！"},{id:"recipe_pet_angel",category:"pet",name:"召喚「守護天使」",subtitle:"隨身天使 · 吸收 20% 傷害 · 永恆不損",description:"合成隨侍身側的 3D 光耀守護天使，穩定吸收 20% 傷害，不扣耐久、永不消失。",publicSuccessRate:.9,zenCost:15e3,jewelsRequired:{chaos:1,bless:1},materialsRequired:[],resolveOutput:()=>({templateId:"pet_angel"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_pet_imp",category:"pet",name:"召喚「小惡魔」",subtitle:"隨身惡魔 · 傷害 +30% · 永恆不損",description:"合成熾焰跟隨夥伴小惡魔，全面提升 +30% 輸出傷害，不扣耐久、永不消失。",publicSuccessRate:.9,zenCost:15e3,jewelsRequired:{chaos:1,soul:1},materialsRequired:[],resolveOutput:()=>({templateId:"pet_imp"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_pet_uniria",category:"pet",name:"培育「彩雲獸」",subtitle:"獨角聖獸坐騎 · 移動大幅加速 (+55)",description:"培育潔白流光獨角坐騎彩雲獸，大幅提升跑圖效率，並可進一步融合為恐龍獸！",publicSuccessRate:.85,zenCost:25e3,jewelsRequired:{chaos:1,life:1},materialsRequired:[],resolveOutput:()=>({templateId:"pet_uniria"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_pet_dinorant",category:"pet",name:"進化「恐龍獸」",subtitle:"飛龍坐騎 · 傷害+15% / 吸收10% / 可飛天空之城",description:"以彩雲獸融合瑪雅之力進化成雙翼恐龍獸，即使未戴翅膀也能直飛天空之城！",publicSuccessRate:.8,zenCost:45e3,jewelsRequired:{chaos:1,bless:2},materialsRequired:[{templateId:"pet_uniria",label:"彩雲獸 (背包或已裝備)",qty:1,preserveOnFail:!0}],resolveOutput:()=>({templateId:"pet_dinorant"}),failPolicyText:"失敗僅消耗寶石與金幣，保留彩雲獸！"},{id:"recipe_pet_fenrir",category:"pet",name:"鍛造「炎狼獸」",subtitle:"奇蹟最快坐騎 (+105) · 傷害+20% / 吸收10%",description:"凝聚創造與瑪雅神火鍛造傳說座騎「炎狼獸」，全大陸最高移速與攻防雙加成！",publicSuccessRate:.75,zenCost:12e4,jewelsRequired:{chaos:2,creation:2,soul:2},materialsRequired:[],resolveOutput:()=>({templateId:"pet_fenrir"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc",category:"ticket",name:"合成「透明披風 +1」",subtitle:"血色城堡 1 階入場門票 (Lv.1+)",description:"以瑪雅與祝福寶石編織透明披風 +1，用於挑戰經典副本「血色城堡 1 階」。",publicSuccessRate:.9,zenCost:1e4,jewelsRequired:{chaos:1,bless:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_blood_castle"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_2",category:"ticket",name:"合成「透明披風 +2」",subtitle:"血色城堡 2 階入場門票 (Lv.40+)",description:"進階血色城堡 2 階門票，通關經驗與昆頓寶盒獎勵更豐厚。",publicSuccessRate:.88,zenCost:18e3,jewelsRequired:{chaos:1,bless:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_2"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_3",category:"ticket",name:"合成「透明披風 +3」",subtitle:"血色城堡 3 階入場門票 (Lv.80+)",description:"高階血色城堡 3 階門票，通關必得昆頓寶盒 +3 與大量寶石。",publicSuccessRate:.85,zenCost:32e3,jewelsRequired:{chaos:1,bless:2,soul:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_3"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_4",category:"ticket",name:"合成「透明披風 +4」",subtitle:"血色城堡 4 階入場門票 (Lv.150+)",description:"菁英血色城堡 4 階門票，通關必得昆頓寶盒 +4 與大量大師級經驗。",publicSuccessRate:.82,zenCost:55e3,jewelsRequired:{chaos:2,bless:2,soul:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_4"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_bc_5",category:"ticket",name:"合成「透明披風 +5」",subtitle:"血色城堡 5 階終極門票 (Lv.240+)",description:"終極血色城堡 5 階門票，通關必得昆頓寶盒 +5 與最高階經驗獎勵！",publicSuccessRate:.8,zenCost:9e4,jewelsRequired:{chaos:2,bless:3,soul:2,creation:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_bc_5"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds",category:"ticket",name:"合成「惡魔廣場通行證 +1」",subtitle:"惡魔廣場 1 階入場門票 (Lv.1+)",description:"以瑪雅與靈魂寶石鑄造通行證 +1，用於挑戰限時波次「惡魔廣場 1 階」。",publicSuccessRate:.9,zenCost:1e4,jewelsRequired:{chaos:1,soul:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_devil_square"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_2",category:"ticket",name:"合成「惡魔廣場通行證 +2」",subtitle:"惡魔廣場 2 階入場門票 (Lv.40+)",description:"進階惡魔廣場 2 階門票，高倍率擊殺計分與排名獎勵。",publicSuccessRate:.88,zenCost:18e3,jewelsRequired:{chaos:1,soul:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_2"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_3",category:"ticket",name:"合成「惡魔廣場通行證 +3」",subtitle:"惡魔廣場 3 階入場門票 (Lv.80+)",description:"高階惡魔廣場 3 階門票，奪冠必得昆頓寶盒 +3！",publicSuccessRate:.85,zenCost:32e3,jewelsRequired:{chaos:1,soul:2,bless:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_3"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_4",category:"ticket",name:"合成「惡魔廣場通行證 +4」",subtitle:"惡魔廣場 4 階入場門票 (Lv.150+)",description:"菁英惡魔廣場 4 階門票，奪冠必得昆頓寶盒 +4 與大量寶石！",publicSuccessRate:.82,zenCost:55e3,jewelsRequired:{chaos:2,soul:2,bless:2},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_4"}),failPolicyText:"失敗僅消耗寶石與金幣。"},{id:"recipe_ticket_ds_5",category:"ticket",name:"合成「惡魔廣場通行證 +5」",subtitle:"惡魔廣場 5 階終極門票 (Lv.240+)",description:"終極惡魔廣場 5 階門票，最高波次挑戰與頂級冠軍神裝寶盒！",publicSuccessRate:.8,zenCost:9e4,jewelsRequired:{chaos:2,soul:3,bless:2,creation:1},materialsRequired:[],resolveOutput:()=>({templateId:"ticket_ds_5"}),failPolicyText:"失敗僅消耗寶石與金幣。"}];function Y_(i){return rl.find(e=>e.id===i)}function cs(i){const e={bless:0,soul:0,life:0,chaos:0,creation:0};for(const t of i.inventory){const n=Oe(t.templateId);n.category==="jewel"&&n.jewelType&&(e[n.jewelType]+=t.quantity)}return e}function ol(i,e){const t=cs(i);for(const[n,s]of Object.entries(e))if((t[n]??0)<s)return!1;for(const[n,s]of Object.entries(e)){let a=s;for(let r=i.inventory.length-1;r>=0&&a>0;r--){const o=i.inventory[r],l=Oe(o.templateId);if(l.category==="jewel"&&l.jewelType===n){const h=Math.min(o.quantity,a);o.quantity-=h,a-=h,o.quantity<=0&&i.inventory.splice(r,1)}}}return!0}function K_(i,e){const t=e?i.luckBonus:0;return Math.min(i.maxSuccessRate,Number((i.baseSuccessRate+t).toFixed(4)))}function Bo(i,e){const t=Oe(e.templateId),n=e.enhanceLevel;if(t.category!=="weapon"&&t.category!=="armor"&&t.category!=="wings")return{canEnhance:!1,reason:"此物品無法強化",currentLevel:n,targetLevel:n,baseRate:0,luckBonus:0,finalRate:0,jewelsRequired:{},zenCost:0,requiresGoblinForge:!1,failPenaltyText:"無"};if(n>=Lo)return{canEnhance:!1,reason:"已達最高強化 +15",currentLevel:n,targetLevel:Lo,baseRate:0,luckBonus:0,finalRate:0,jewelsRequired:{},zenCost:0,requiresGoblinForge:!1,failPenaltyText:"無"};const s=n+1,a=Qd[s],r=K_(a,e.hasLuck),o=cs(i);let l;if(i.zen<a.zenCost)l=`金幣不足（需 ${a.zenCost.toLocaleString()} Zen）`;else for(const[p,u]of Object.entries(a.jewelsRequired))if((o[p]??0)<u){l=`${{bless:"祝福寶石",soul:"靈魂寶石",life:"生命寶石",chaos:"瑪雅寶石",creation:"創造寶石"}[p]}不足（需 ${u}）`;break}const h=a.failPenalty==="none"?"100% 成功（無失敗風險）":`失敗降 1 階（+${n} → +${Math.max(0,n-1)}，絕不爆裝）`;return{canEnhance:!l,reason:l,currentLevel:n,targetLevel:s,baseRate:a.baseSuccessRate,luckBonus:e.hasLuck?a.luckBonus:0,finalRate:r,jewelsRequired:a.jewelsRequired,zenCost:a.zenCost,requiresGoblinForge:a.requiresGoblinForge,failPenaltyText:h}}function Wc(i,e,t=Math.random){const n=Bo(i,e);if(!n.canEnhance)return{executed:!1,success:!1,previousLevel:e.enhanceLevel,newLevel:e.enhanceLevel,finalRate:n.finalRate,message:n.reason??"無法強化"};const s=Qd[n.targetLevel];i.zen-=s.zenCost,ol(i,s.jewelsRequired);const r=t()<n.finalRate,o=e.enhanceLevel;return r?(e.enhanceLevel=n.targetLevel,{executed:!0,success:!0,previousLevel:o,newLevel:e.enhanceLevel,finalRate:n.finalRate,message:`強化成功！裝備提升至 +${e.enhanceLevel}`}):(s.failPenalty==="downgrade_1"&&(e.enhanceLevel=Math.max(0,o-1)),{executed:!0,success:!1,previousLevel:o,newLevel:e.enhanceLevel,finalRate:n.finalRate,message:`強化失敗，裝備降階為 +${e.enhanceLevel}（未損毀）`})}function ch(i,e){const t=Oe(e.templateId);if(t.category!=="weapon"&&t.category!=="armor"&&t.category!=="wings")return{canApply:!1,reason:"此物品無法追加",rate:0,nextOption:e.optionLevel};if(e.optionLevel>=Tr)return{canApply:!1,reason:"已達最高追加 +16",rate:0,nextOption:Tr};const n=cs(i),s=e.hasLuck?.9:.75;return n.life<1?{canApply:!1,reason:"生命寶石不足",rate:s,nextOption:e.optionLevel+ko}:{canApply:!0,rate:s,nextOption:Math.min(Tr,e.optionLevel+ko)}}function Z_(i,e,t=Math.random){const n=ch(i,e);return n.canApply?(ol(i,{life:1}),t()<n.rate?(e.optionLevel=n.nextOption,{executed:!0,success:!0,newOption:e.optionLevel,message:`生命寶石成功！追加屬性提升至 +${e.optionLevel}`}):(e.optionLevel=Math.max(0,e.optionLevel-ko),{executed:!0,success:!1,newOption:e.optionLevel,message:`生命寶石失敗，追加屬性降至 +${e.optionLevel}`})):{executed:!1,success:!1,newOption:e.optionLevel,message:n.reason??"無法使用生命寶石"}}const $c={bless:"祝福寶石",soul:"靈魂寶石",life:"生命寶石",chaos:"瑪雅寶石",creation:"創造寶石"};function Ji(i,e){const t=Oe(i.templateId);return e.templateId?i.templateId===e.templateId:e.matchChaosWeapon?!!t.isChaosWeapon:e.matchWingGen!==void 0?t.category==="wings"&&t.wingGen===e.matchWingGen:!1}function j_(i,e){let t=0;for(const n of i.inventory)Ji(n,e)&&(t+=n.quantity);return e.matchWingGen!==void 0&&i.equipment.wings&&Ji(i.equipment.wings,e)&&(t+=1),e.templateId==="pet_uniria"&&i.equipment.pet&&Ji(i.equipment.pet,e)&&(t+=1),e.matchChaosWeapon&&i.equipment.mainHand&&Ji(i.equipment.mainHand,e)&&(t+=1),t}function J_(i,e){let t=e.qty,n=null;for(let s=i.inventory.length-1;s>=0&&t>0;s--){const a=i.inventory[s];if(Ji(a,e)){const r=Math.min(a.quantity,t);a.quantity-=r,t-=r,a.quantity<=0&&i.inventory.splice(s,1)}}if(t>0){const s=["wings","pet","mainHand"];for(const a of s){if(t<=0)break;const r=i.equipment[a];r&&Ji(r,e)&&(delete i.equipment[a],n=a,t-=1)}}return{consumedSlot:n}}function Oo(i,e){const t=Y_(e)??rl[0],n=t.resolveOutput(i.classId),s=Oe(n.templateId),a=cs(i),r=[];let o;for(const u of t.materialsRequired){const d=j_(i,u),c=d>=u.qty;r.push({label:u.label,have:d,needed:u.qty,met:c}),!c&&!o&&(o=`缺少「${u.label}」（${d}/${u.qty}）`)}for(const[u,d]of Object.entries(t.jewelsRequired)){const c=a[u]??0,f=c>=d;r.push({label:$c[u],have:c,needed:d,met:f}),!f&&!o&&(o=`${$c[u]}不足（${c}/${d}）`)}i.zen<t.zenCost&&!o&&(o=`金幣不足（需 ${t.zenCost.toLocaleString()} Zen）`);const l=$a(i.storagePagesUnlocked),p=(s.category==="jewel"||s.category==="potion"||s.category==="quest"||s.category==="material"||s.category==="ticket")&&i.inventory.some(u=>u.templateId===n.templateId);return i.inventory.length>=l&&!p&&!o&&(o="背包空間已滿，請先整理背包！"),{recipe:t,outputTemplateId:n.templateId,outputName:s.name,canCraft:!o,reason:o,publicSuccessRate:t.publicSuccessRate,zenCost:t.zenCost,materialRows:r}}function Q_(i,e,t=Math.random){const n=Oo(i,e);if(!n.canCraft)return{executed:!1,success:!1,publicSuccessRate:n.publicSuccessRate,message:n.reason??"無法合成"};const s=n.recipe;i.zen-=s.zenCost,ol(i,s.jewelsRequired);const r=t()<s.publicSuccessRate;let o=null;for(const c of s.materialsRequired)if(r||!c.preserveOnFail){const f=J_(i,c);f.consumedSlot&&(o=f.consumedSlot)}if(!r)return{executed:!0,success:!1,publicSuccessRate:s.publicSuccessRate,message:`合成失敗（機率 ${Math.round(s.publicSuccessRate*100)}%）：${s.failPolicyText}`};const l=s.resolveOutput(i.classId),h=Fe(l.templateId,{enhanceLevel:l.enhanceLevel??0,optionLevel:l.optionLevel??0,hasLuck:l.hasLuck??!1,hasSkill:l.hasSkill??!1}),p=Oe(h.templateId);let u=!1;o&&p.slot===o&&i.level>=p.req.level?(i.equipment[o]=h,u=!0):yt(i,h);const d=h.enhanceLevel>0?` +${h.enhanceLevel}`:"";return{executed:!0,success:!0,publicSuccessRate:s.publicSuccessRate,craftedItem:h,autoEquipped:u,message:`✨ 合成成功！獲得【${p.name}${d}】${u?"（已自動裝備）":"（已放入背包）"}！`}}const ex={1:{minTier:1,maxTier:2},2:{minTier:2,maxTier:3},3:{minTier:3,maxTier:4},4:{minTier:4,maxTier:6},5:{minTier:5,maxTier:8}};function tx(i,e){const t=ex[i],n=Object.values(vc).filter(a=>(a.category==="weapon"||a.category==="armor"||a.category==="accessory")&&!a.isChaosWeapon&&Na(a.id)!==null&&a.tier>=t.minTier&&a.tier<=t.maxTier),s=n.filter(a=>!a.classes||a.classes.includes(e));return s.length>0?s:n.length>0?n:Object.values(vc).filter(a=>(a.category==="weapon"||a.category==="armor")&&!a.isChaosWeapon&&Na(a.id)!==null)}function nx(i,e,t=Math.random){const n=i.inventory.findIndex(R=>R.uid===e);if(n===-1)return{ok:!1,boxTier:1,rewards:[],zenBonus:0,message:"背包中找不到該昆頓寶盒。"};const s=i.inventory[n],a=Oe(s.templateId);if(a.category!=="box"||!a.kundunBoxTier)return{ok:!1,boxTier:1,rewards:[],zenBonus:0,message:"此物品不是昆頓寶盒。"};const r=$a(i.storagePagesUnlocked);if(i.inventory.length-(s.quantity<=1?1:0)+2>r)return{ok:!1,boxTier:a.kundunBoxTier,rewards:[],zenBonus:0,message:"背包空間不足（至少需要 2 格空位才能開啟昆頓寶盒）！"};const l=a.kundunBoxTier;s.quantity-=1,s.quantity<=0&&i.inventory.splice(n,1);const h=[],p=tx(l,i.classId),u=p[Math.floor(t()*p.length)],d=Na(u.id)??"weapon";let c;l>=5?c=t()<.5?3:2:l>=3?c=t()<.28?3:t()<.72?2:1:c=t()<.14?3:t()<.45?2:1;const f=Xd(d,c,t),g=Math.min(9,l+Math.floor(t()*3)),m=t()<.45+l*.08?l>=4?12:8:4,v=t()<.55+l*.08,_=!!u.weaponSkillId&&t()<.85,x=Fe(u.id,{enhanceLevel:g,optionLevel:m,hasLuck:v,hasSkill:_,excellentAffixes:f});yt(i,x),h.push(x);let y,M=1;const E=t();l===5?(y=E<.45?"mat_condor_feather":E<.78?"jewel_creation":"jewel_soul",M=y==="jewel_soul"?2:1):l===4?(y=E<.4?"mat_loch_feather":E<.72?"jewel_creation":"jewel_bless",M=y==="jewel_bless"?2:1):l===3?y=E<.35?"mat_loch_feather":E<.68?"jewel_chaos":"jewel_soul":l===2?y=E<.4?"jewel_soul":E<.75?"jewel_life":"jewel_chaos":y=E<.5?"jewel_bless":E<.8?"jewel_soul":"jewel_chaos";const b=Fe(y,{quantity:M});yt(i,b),h.push(b);const S=l*5e3+Math.floor(t()*(l*2500));i.zen+=S;const k=`卓越 ${u.name} +${g} (${f.length}詞條)`,P=`${Oe(y).name} ×${M}`;return{ok:!0,boxTier:l,rewards:h,zenBonus:S,message:`✨ 開啟【昆頓寶盒 +${l}】獲得：${k}、${P}、${S.toLocaleString()} Zen！`}}const ga=[{slot:"mainHand",label:"主武器"},{slot:"offHand",label:"副手/盾"},{slot:"helm",label:"頭盔"},{slot:"armor",label:"鎧甲"},{slot:"pants",label:"護腿"},{slot:"gloves",label:"護手"},{slot:"boots",label:"戰靴"},{slot:"wings",label:"翅膀"},{slot:"pet",label:"寵物"},{slot:"necklace",label:"項鍊"},{slot:"ring1",label:"左戒"},{slot:"ring2",label:"右戒"}];class ix{activeModal=null;selectedItemUid=null;selectedBagPage=0;enhanceTargetUid=null;chaosTab="wings";eventsTab="hotspots";socialTab="party";chatChannel="world";instanceResult=null;lastKundunReveal=null;chaosForgeState="idle";chaosForgeMessage="放入固定配方材料，公開顯示機率與費用，開始瑪雅鍛造！";bigMinimapCanvas=null;host;world;cb;constructor(e,t,n){this.host=e,this.world=t,this.cb=n}openInstanceResult(e){this.instanceResult=e,this.open("instance_result")}open(e){this.activeModal=e,(e==="enhance"||e==="chaos_goblin")&&!this.enhanceTargetUid&&(this.enhanceTargetUid=this.world.player.equipment.mainHand?.uid??this.world.player.equipment.armor?.uid??null),e==="chaos_goblin"&&(this.chaosForgeState="idle"),this.render()}close(){this.activeModal=null,this.bigMinimapCanvas=null,this.host.innerHTML=""}render(){if(!this.activeModal){this.host.innerHTML="",this.bigMinimapCanvas=null;return}const e={character:"⚔️ 角色屬性、技能與轉職",inventory:"🎒 背包紙娃娃與擴充倉庫",enhance:"💎 寶石強化與追加系統",chaos_goblin:"🔥 瑪雅哥布林合成爐 (Chaos Goblin)",events:"🌟 世界熱點、副本與模擬競技場",social:"👥 本機模擬社交中心（AI組隊・公會・PK展示）",instance_result:"🏆 活動結算與獎勵領取",teleport:"🌀 奇蹟大陸傳送陣",shop:"🛒 城鎮商店與裝備修理",minimap:`🗺️ ${this.world.map.name} 全景小地圖（點擊尋路）`,priestess:"✨ 冰風谷祭司賽維娜 · 轉職聖殿",auto_config:"⚙️ 掛機與自動喝藥設定"},t=document.createElement("div");t.className="mu-modal-backdrop",t.addEventListener("click",l=>{l.target===t&&this.close()});const n=document.createElement("div");n.className="mu-modal";const s=document.createElement("div");s.className="mu-modal-header";const a=document.createElement("h3");a.className="mu-modal-title",a.textContent=e[this.activeModal];const r=document.createElement("button");r.className="mu-close-btn",r.textContent="✕",r.addEventListener("click",()=>this.close()),s.append(a,r);const o=document.createElement("div");switch(o.className="mu-modal-body",this.activeModal){case"character":this.renderCharacter(o);break;case"inventory":this.renderInventory(o);break;case"enhance":this.renderEnhance(o);break;case"chaos_goblin":this.renderChaosGoblin(o);break;case"events":this.renderEventsCenter(o);break;case"social":this.renderSocialHub(o);break;case"instance_result":this.renderInstanceResult(o);break;case"teleport":this.renderTeleport(o);break;case"shop":this.renderShop(o);break;case"minimap":this.renderBigMinimap(o);break;case"priestess":this.renderPriestess(o);break;case"auto_config":this.renderAutoConfig(o);break}n.append(s,o),t.append(n),this.host.innerHTML="",this.host.append(t)}renderCharacter(e){const t=this.world.player,n=this.world.derived,s=gt[t.classId],a=document.createElement("div");a.className="mu-section",a.innerHTML=`
      <div class="mu-section-title">
        <span>${t.name} · ${Ti(t.classId,t.jobTier)} (Lv.${t.level}/400)</span>
        <span style="color:#4ade80">剩餘點數：${t.freeStatPoints}</span>
      </div>
      <div class="mu-list-sub">每級獲得 ${s.pointsPerLevel} 點屬性 · 大師等級預留：Lv.${t.masterLevel}</div>
    `;const r=[{key:"str",label:"力量 STR",desc:"物理攻擊 / 裝備門檻"},{key:"agi",label:"敏捷 AGI",desc:"防禦 / 攻速 / 弓攻 / 防率"},{key:"vit",label:"體力 VIT",desc:"最大生命 HP"},{key:"ene",label:"智力 ENE",desc:"魔法攻擊 / MP / 智弓光環"}];s.hasCommand&&r.push({key:"cmd",label:"統率 CMD",desc:"聖導專屬・指揮技 / 暴擊"});for(const _ of r){const x=document.createElement("div");x.className="mu-stat-row",x.innerHTML=`
        <div>
          <strong>${_.label}</strong>：<span style="color:#fde047;font-weight:800">${t.stats[_.key]}</span>
          <div class="mu-list-sub">${_.desc}</div>
        </div>
      `;const y=document.createElement("div");y.className="mu-stat-btns";for(const M of[1,10]){const E=document.createElement("button");E.className="mu-btn sm",E.textContent=`+${M}`,E.disabled=t.freeStatPoints<M,E.addEventListener("click",()=>{Dg(t,_.key,M)&&(this.world.recomputeStats(),this.world.markDirty(),this.render())}),y.append(E)}x.append(y),a.append(x)}const o=Wd(t.level),l=document.createElement("button");l.className="mu-btn secondary sm",l.textContent=o===0?"🔄 免費無懲罰洗點 (Lv.50 前免費)":`🔄 無懲罰洗點 (${o.toLocaleString()} Zen)`,l.addEventListener("click",()=>{const _=Ng(t);_.ok?(this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast("屬性點數已完整歸還，可自由重配流派！","green"),this.render()):this.cb.onToast(_.reason??"洗點失敗","danger")}),a.append(l),e.append(a);const h=document.createElement("div");h.className="mu-section",h.innerHTML=`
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
    `,e.append(h);const p=document.createElement("div");p.className="mu-section";const u=D_(t);p.innerHTML=`
      <div class="mu-section-title">
        <span>📖 職業技能與技能書習得</span>
        <span class="mu-list-sub">快捷列 ${t.skillBar.length}/5</span>
      </div>
      <div class="mu-list-sub">怪物掉落職業技能書，於背包點擊學習（門檻簡化為等級），習得後可自由配置至快捷列。</div>
    `;for(const _ of u){const x=za(t,_.id),y=t.skillBar.includes(_.id),M=document.createElement("div");M.className="mu-list-row",M.innerHTML=`
        <div class="mu-list-info">
          <strong style="color:${x?_.color:"#64748b"}">${_.name} ${x?"":"(未習得)"}</strong>
          <span class="mu-list-sub">${_.description}</span>
          <span class="mu-list-sub">需求 Lv.${_.reqLevel}${_.reqJobTier?" · 需二轉":""} ｜ ${_.mpCost} MP ｜ 冷卻 ${_.cooldown}s</span>
        </div>
      `;const E=document.createElement("button");E.className=`mu-btn sm ${y?"success":"secondary"}`,E.textContent=x?y?"✓ 快捷列":"配置":"待打書",E.disabled=!x,E.addEventListener("click",()=>{const b=N_(t,_.id);this.world.markDirty(),this.cb.onToast(b.message,b.ok?"gold":"info"),this.cb.onRefresh(),this.render()}),M.append(E),p.append(M)}e.append(p);const d=document.createElement("div");d.className="mu-section";const c=Ba(t);d.innerHTML=`
      <div class="mu-section-title"><span>轉職進度（二轉 Lv.150 / 三轉大師 Lv.400）</span></div>
      <div style="font-size:12px">${c.summary}</div>
    `;const f=document.createElement("div");f.className="mu-card-actions";const g=document.createElement("button");if(g.className="mu-btn sm",g.textContent="✨ 開啟祭司轉職介面",g.addEventListener("click",()=>this.open("priestess")),f.append(g),t.mapId!=="devias"&&t.level>=15){const _=document.createElement("button");_.className="mu-btn sm secondary",_.textContent="❄️ 前往冰風谷祭司",_.addEventListener("click",()=>{this.world.changeMap("devias",{viaWarp:!0,x:520,y:1185}).ok&&this.close()}),f.append(_)}d.append(f),t.jobTier>=2&&d.append(this.buildMasterTreeWidget()),e.append(d);const m=document.createElement("div");m.className="mu-section",m.innerHTML='<div class="mu-section-title"><span>切換 / 重開五大經典職業</span></div>';const v=document.createElement("div");v.className="mu-class-grid";for(const _ of Ig){const x=document.createElement("div");x.className=`mu-class-card ${_.id===t.classId?"active":""}`,x.innerHTML=`
        <div>
          <strong style="color:${_.accentColor}">${_.names[0]}</strong>
          <span class="mu-list-sub"> (${_.pointsPerLevel}點/級${_.hasSecondJob?"":" · 無二轉直三轉"})</span>
          <div class="mu-list-sub">${_.description}</div>
        </div>
      `;const y=document.createElement("button");y.className="mu-btn sm secondary",y.textContent=_.id===t.classId?"目前職業":"選擇",y.disabled=_.id===t.classId,y.addEventListener("click",()=>{this.cb.onSwitchClass(_.id),this.render()}),x.append(y),v.append(x)}m.append(v),e.append(m)}renderInventory(e){const t=this.world.player,n=document.createElement("div");n.className="mu-section",n.innerHTML=`<div class="mu-section-title"><span>裝備紙娃娃（12 格）</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>`;const s=document.createElement("div");s.className="mu-paperdoll";for(const d of ga){const c=t.equipment[d.slot],f=document.createElement("div"),g=!!(c&&c.excellentAffixes.length>0);if(f.className=`mu-slot-box ${g?"excellent":""} ${c&&c.uid===this.selectedItemUid?"selected":""}`,c){const m=Oe(c.templateId);f.innerHTML=`
          ${c.enhanceLevel>0?`<span class="mu-slot-enh">+${c.enhanceLevel}</span>`:""}
          <span class="mu-slot-tag">${d.label}</span>
          <span class="mu-slot-name ${g?"exc":""}">${m.name}</span>
        `,f.addEventListener("click",()=>{this.selectedItemUid=c.uid,this.render()})}else f.innerHTML=`<span class="mu-slot-tag">${d.label}</span><span class="mu-list-sub">空</span>`;s.append(f)}if(n.append(s),e.append(n),this.lastKundunReveal){const d=document.createElement("div");d.className="mu-kundun-reveal",d.textContent=this.lastKundunReveal,e.append(d)}const a=this.findItemByUid(this.selectedItemUid);a&&e.append(this.buildItemDetailCard(a.item,a.equippedSlot));const r=document.createElement("div");r.className="mu-section";const o=$a(t.storagePagesUnlocked);r.innerHTML=`
      <div class="mu-section-title">
        <span>背包與擴充倉庫（${t.inventory.length}/${o}）</span>
      </div>
    `;const l=document.createElement("div");l.className="mu-bag-tabs";for(let d=0;d<3;d++){const c=d<t.storagePagesUnlocked,f=document.createElement("button");if(f.className=`mu-btn sm ${this.selectedBagPage===d?"":"secondary"}`,c)f.textContent=d===0?"主背包":`擴充倉 ${d}`,f.addEventListener("click",()=>{this.selectedBagPage=d,this.render()});else{const g=d===1?15e3:4e4;f.textContent=`🔓 擴充倉 ${d} (${g.toLocaleString()} Zen)`,f.addEventListener("click",()=>{if(t.zen<g){this.cb.onToast(`金幣不足（需 ${g.toLocaleString()} Zen）`,"danger");return}t.zen-=g,t.storagePagesUnlocked=Math.min(3,t.storagePagesUnlocked+1),this.selectedBagPage=d,this.world.markDirty(),this.cb.onToast(`成功解鎖擴充倉庫第 ${d} 頁！`,"gold"),this.render()})}l.append(f)}r.append(l);const h=document.createElement("div");h.className="mu-bag-grid";const p=this.selectedBagPage*24,u=t.inventory.slice(p,p+24);for(let d=0;d<24;d++){const c=u[d],f=document.createElement("div");if(c){const g=Oe(c.templateId),m=c.excellentAffixes.length>0,v=g.category==="jewel"?"jewel":g.category==="skillbook"?"skillbook":g.category==="pet"?"pet":g.category==="material"?"material":"";f.className=`mu-slot-box ${m?"excellent":""} ${v} ${c.uid===this.selectedItemUid?"selected":""}`,f.innerHTML=`
          ${c.enhanceLevel>0?`<span class="mu-slot-enh">+${c.enhanceLevel}</span>`:""}
          <span class="mu-slot-name ${m?"exc":""}">${g.category==="skillbook"?"📖":""}${g.name}</span>
          ${c.quantity>1?`<span class="mu-slot-qty">x${c.quantity}</span>`:""}
        `,f.addEventListener("click",()=>{this.selectedItemUid=c.uid,this.render()})}else f.className="mu-slot-box",f.innerHTML='<span class="mu-list-sub">·</span>';h.append(f)}r.append(h),e.append(r)}buildItemDetailCard(e,t){const n=this.world.player,s=Oe(e.templateId),a=Yd(e),r=tv(n,s),o=e.excellentAffixes.length>0,l=ts(e.enhanceLevel),h=document.createElement("div");h.className=`mu-item-card ${o?"exc":""}`;const p=`${o?"卓越 ":""}${s.name}${e.enhanceLevel>0?` +${e.enhanceLevel}`:""}`,u=[];if(a.atkMax>0&&u.push(`物理攻擊力：${a.atkMin} ~ ${a.atkMax}`),a.magicPct>0&&u.push(`魔力增幅：+${a.magicPct}%`),a.defense>0&&u.push(`防禦力：+${a.defense}`),s.wingDmgPct&&(u.push(`${s.wingGen?`${s.wingGen}代光翼｜`:""}翅膀增傷：+${s.wingDmgPct+e.enhanceLevel*2}% ｜ 傷害吸收：+${s.wingAbsorbPct+Math.round(e.enhanceLevel*1.5)}%`),u.push("飛行資格：穿戴即解鎖「天空之城」與 3D 飛行姿態")),s.category==="pet"){const c=[];s.petDmgPct&&c.push(`傷害 +${s.petDmgPct}%`),s.petAbsorbPct&&c.push(`吸收 ${s.petAbsorbPct}% 傷害`),s.petMoveSpeedBonus&&c.push(`移動速度 +${s.petMoveSpeedBonus}`),s.petCanFlyIcarus&&c.push("可飛往天空之城"),u.push(`型態：${s.petMode==="mount"?"騎乘坐騎 (3D 坐騎)":"跟隨夥伴 (3D 隨行)"}`),u.push(`加成：${c.join(" ｜ ")}`),u.push("耐久度：永恆不損（不扣耐久、不消失）")}if((s.category==="weapon"||s.category==="armor"||s.category==="wings")&&u.push(`耐久度：${e.durability}/${e.maxDurability} ｜ 發光階梯：${l.label}`),s.category==="skillbook"){const c=Uo(n,e);c.skill&&u.push(`解鎖技能：【${c.skill.name}】（門檻簡化為等級 Lv.${c.skill.reqLevel}）`)}h.innerHTML=`
      <div class="mu-item-card-title ${o?"exc":""}">${p}</div>
      <div class="mu-pill-row">
        ${o?`<span class="mu-pill exc">${Og(e.excellentAffixes.length)} (${e.excellentAffixes.length}詞條)</span>`:""}
        ${e.hasSkill?'<span class="mu-pill skill">★ 武器技能</span>':""}
        ${e.hasLuck?'<span class="mu-pill luck">★ 幸運 (暴擊+5% / 強化+25%)</span>':""}
        ${e.optionLevel>0?`<span class="mu-pill opt">★ 追加 +${e.optionLevel}</span>`:""}
      </div>
      ${u.map(c=>`<div>${c}</div>`).join("")}
      ${o?`<div class="mu-exc-list">${e.excellentAffixes.map(c=>`◆ ${Ug[c]?.label??c}`).join("<br>")}</div>`:""}
      <div class="${r.met?"mu-req-met":"mu-req-fail"}">
        ${r.met?"✓ 屬性與等級需求已達成":`✕ 需求未達：${r.missing.join("、")}`}
      </div>
      <div class="mu-list-sub">${s.description}</div>
    `;const d=document.createElement("div");if(d.className="mu-card-actions",s.category==="box"&&!t){const c=document.createElement("button");c.className="mu-btn sm gold-btn",c.textContent=`🎁 開啟【${s.name}】`,c.addEventListener("click",()=>{const f=nx(n,e.uid);f.ok&&(this.lastKundunReveal=f.message,this.selectedItemUid=f.rewards[0]?.uid??null,Dn(this.world.worldEvents.phase3,"collect",1,n.level),this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(f.message,f.ok?"gold":"danger"),this.render()}),d.append(c)}if(s.category==="ticket"&&s.ticketFor&&!t){const c=document.createElement("button");c.className="mu-btn sm",c.textContent=s.ticketFor==="blood_castle"?"🏰 前往血色城堡入口":"🔥 前往惡魔廣場入口",c.addEventListener("click",()=>{this.eventsTab=s.ticketFor==="blood_castle"?"blood_castle":"devil_square",this.open("events")}),d.append(c)}if(s.category==="skillbook"&&!t){const c=Uo(n,e),f=document.createElement("button");f.className="mu-btn sm success",f.textContent=c.canLearn?`📖 點擊學習「${c.skill?.name??"技能"}」`:c.reason??"無法學習",f.disabled=!c.canLearn,f.addEventListener("click",()=>{const g=k_(n,e.uid);g.ok&&(this.selectedItemUid=null,this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(g.message,g.ok?"green":"danger"),this.render()}),d.append(f)}if(s.slot){if(t){const c=document.createElement("button");c.className="mu-btn sm secondary",c.textContent="卸下裝備",c.addEventListener("click",()=>{yt(n,e)?(delete n.equipment[t],this.world.recomputeStats(),this.world.markDirty(),this.render()):this.cb.onToast("背包已滿！","danger")}),d.append(c)}else{const c=document.createElement("button");c.className="mu-btn sm success",c.textContent="穿戴裝備",c.disabled=!r.met,c.addEventListener("click",()=>{const f=s.slot==="ring1"&&n.equipment.ring1&&!n.equipment.ring2?"ring2":s.slot,g=n.equipment[f],m=n.inventory.findIndex(v=>v.uid===e.uid);m!==-1&&(n.inventory.splice(m,1),n.equipment[f]=e,g&&n.inventory.push(g),this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(`已裝備「${p}」`,"gold"),this.render())}),d.append(c)}if(s.category==="weapon"||s.category==="armor"||s.category==="wings"){const c=document.createElement("button");c.className="mu-btn sm",c.textContent=e.enhanceLevel>=9?"🔥 合成爐強化 (+10~+15)":"💎 前往強化",c.addEventListener("click",()=>{this.enhanceTargetUid=e.uid,e.enhanceLevel>=9?(this.chaosTab="enhance_high",this.open("chaos_goblin")):this.open("enhance")}),d.append(c)}}if(!t&&s.category!=="quest"){const c=Math.max(20,Math.round(s.buyPrice*.35*(1+e.enhanceLevel*.2+e.excellentAffixes.length*.5)*e.quantity)),f=document.createElement("button");f.className="mu-btn sm danger",f.textContent=`販售 (+${c.toLocaleString()} Zen)`,f.addEventListener("click",()=>{const g=n.inventory.findIndex(m=>m.uid===e.uid);g!==-1&&(n.inventory.splice(g,1),n.zen+=c,this.selectedItemUid=null,this.world.markDirty(),this.cb.onToast(`已售出，獲得 ${c.toLocaleString()} Zen`,"gold"),this.render())}),d.append(f)}return h.append(d),h}renderEnhance(e){const t=this.world.player,n=cs(t),s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title"><span>持有寶石</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>
      <div class="mu-jewel-strip">
        <span class="mu-jewel-chip">祝福：${n.bless}</span>
        <span class="mu-jewel-chip">靈魂：${n.soul}</span>
        <span class="mu-jewel-chip">生命：${n.life}</span>
        <span class="mu-jewel-chip">瑪雅：${n.chaos}</span>
        <span class="mu-jewel-chip">創造：${n.creation}</span>
      </div>
    `,e.append(s);const a=[];for(const y of ga){const M=t.equipment[y.slot];if(!M)continue;const E=Oe(M.templateId);(E.category==="weapon"||E.category==="armor"||E.category==="wings")&&a.push({item:M,tag:`已裝·${y.label}`})}for(const y of t.inventory){const M=Oe(y.templateId);(M.category==="weapon"||M.category==="armor"||M.category==="wings")&&a.push({item:y,tag:"背包"})}const r=document.createElement("div");r.className="mu-section",r.innerHTML='<div class="mu-section-title"><span>選擇欲強化裝備</span></div>';const o=document.createElement("div");o.className="mu-bag-grid";for(const y of a){const M=Oe(y.item.templateId),E=y.item.excellentAffixes.length>0,b=document.createElement("div");b.className=`mu-slot-box ${E?"excellent":""} ${y.item.uid===this.enhanceTargetUid?"selected":""}`,b.innerHTML=`
        <span class="mu-slot-enh">+${y.item.enhanceLevel}</span>
        <span class="mu-slot-tag">${y.tag}</span>
        <span class="mu-slot-name ${E?"exc":""}">${M.name}</span>
      `,b.addEventListener("click",()=>{this.enhanceTargetUid=y.item.uid,this.render()}),o.append(b)}r.append(o),e.append(r);const l=this.findItemByUid(this.enhanceTargetUid);if(!l)return;const h=l.item,p=Oe(h.templateId),u=Bo(t,h),d=ch(t,h),c=ts(h.enhanceLevel),f=ts(u.targetLevel),g=document.createElement("div");g.className="mu-section";const m=Object.entries(u.jewelsRequired).map(([y,M])=>`${{bless:"祝福寶石",soul:"靈魂寶石",chaos:"瑪雅寶石"}[y]??y} x${M}`).join(" + ");g.innerHTML=`
      <div class="mu-section-title">
        <span>${p.name} +${h.enhanceLevel} → +${u.targetLevel}</span>
        <span style="color:#38bdf8">${u.requiresGoblinForge?"🔥 合成爐高階強化":"💎 寶石直接強化"}</span>
      </div>
      <div class="mu-glow-bar">
        <span class="mu-glow-dot" style="background:${c.auraColor==="transparent"?"#475569":c.auraColor}"></span>
        <span>發光階梯：<strong>${c.label}</strong> → <strong style="color:#fde047">${f.label}</strong></span>
      </div>
      <div class="mu-derived-grid">
        <div class="mu-derived-cell"><span>基礎成功率</span><strong>${Math.round(u.baseRate*100)}%</strong></div>
        <div class="mu-derived-cell"><span>幸運加成</span><strong style="color:#38bdf8">+${Math.round(u.luckBonus*100)}%</strong></div>
        <div class="mu-derived-cell"><span>公開最終機率</span><strong style="color:#4ade80">${Math.round(u.finalRate*100)}%</strong></div>
        <div class="mu-derived-cell"><span>所需金幣</span><strong class="mu-zen-txt">${u.zenCost.toLocaleString()} Zen</strong></div>
      </div>
      <div style="font-size:11.5px;color:#cbd5e1">材料需求：${m||"已滿級"}</div>
      <div style="font-size:11.5px;color:#fbbf24">失敗規則：${u.failPenaltyText}</div>
    `;const v=document.createElement("div");v.className="mu-card-actions";const _=document.createElement("button");_.className="mu-btn",_.textContent=u.canEnhance?`⚡ 執行強化 (+${h.enhanceLevel} → +${u.targetLevel})`:u.reason??"無法強化",_.disabled=!u.canEnhance,_.addEventListener("click",()=>{const y=Wc(t,h);this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(y.message,y.success?"gold":"danger"),this.render()});const x=document.createElement("button");if(x.className="mu-btn secondary",x.textContent=d.canApply?`❤️ 生命寶石追加 (+${h.optionLevel}→+${d.nextOption} · ${Math.round(d.rate*100)}%)`:`追加 +${h.optionLevel} (${d.reason})`,x.disabled=!d.canApply,x.addEventListener("click",()=>{const y=Z_(t,h);this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(y.message,y.success?"green":"danger"),this.render()}),v.append(_,x),u.requiresGoblinForge){const y=document.createElement("button");y.className="mu-btn sm",y.textContent="🔥 開啟瑪雅哥布林合成爐 (+10~+15 動畫)",y.addEventListener("click",()=>{this.chaosTab="enhance_high",this.open("chaos_goblin")}),v.append(y)}g.append(v),e.append(g)}renderChaosGoblin(e){const t=this.world.player,n=cs(t),s=t.inventory.filter(u=>u.templateId==="mat_loch_feather").reduce((u,d)=>u+d.quantity,0),a=t.inventory.filter(u=>u.templateId==="mat_condor_feather").reduce((u,d)=>u+d.quantity,0),r=document.createElement("div");r.className=`mu-chaos-chamber ${this.chaosForgeState}`,r.innerHTML=`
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
    `,e.append(r);const o=document.createElement("div");o.className="mu-section",o.innerHTML=`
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
    `,e.append(o);const l=[{id:"chaos_weapon",label:"⚔️瑪雅武"},{id:"wings",label:"✨翅膀鏈"},{id:"enhance_high",label:"🔥+10~15"},{id:"pet",label:"🐾五寵物"},{id:"ticket",label:"🎫門票"}],h=document.createElement("div");h.className="mu-chaos-tabs";for(const u of l){const d=document.createElement("button");d.className=`mu-chaos-tab ${this.chaosTab===u.id?"active":""}`,d.textContent=u.label,d.addEventListener("click",()=>{this.chaosForgeState!=="forging"&&(this.chaosTab=u.id,this.render())}),h.append(d)}if(e.append(h),this.chaosTab==="enhance_high"){this.renderChaosHighEnhanceTab(e);return}if(this.chaosTab==="wings"){const u=document.createElement("div");u.className="mu-wing-chain-bar",u.innerHTML=`
        <span>瑪雅武器</span><span>→</span><span>一代翼</span><span>→</span><span>洛克羽·二代</span><span>→</span><span>神鷹羽·三代</span>
      `,e.append(u)}const p=rl.filter(u=>u.category===this.chaosTab);for(const u of p){const d=Oo(t,u.id),c=Oe(d.outputTemplateId),f=document.createElement("div");f.className="mu-recipe-card";const g=c.category==="wings"?`增傷 +${c.wingDmgPct}% ｜ 傷害吸收 +${c.wingAbsorbPct}% ｜ 解鎖天空之城`:c.category==="pet"?[c.petDmgPct?`傷害+${c.petDmgPct}%`:"",c.petAbsorbPct?`吸收${c.petAbsorbPct}%`:"",c.petMoveSpeedBonus?`移速+${c.petMoveSpeedBonus}`:"",c.petCanFlyIcarus?"可飛天空之城":"","永不損毀"].filter(Boolean).join(" ｜ "):c.description;f.innerHTML=`
        <div class="mu-section-title">
          <span>${u.name}</span>
          <span style="color:#4ade80">公開機率 ${Math.round(d.publicSuccessRate*100)}%</span>
        </div>
        <div class="mu-list-sub">${u.subtitle}</div>
        <div style="font-size:11.5px;color:#fef08a">
          產出（依職業確定）：<strong>${d.outputName}</strong>
        </div>
        <div style="font-size:11px;color:#93c5fd">${g}</div>
        <div class="mu-mat-list">
          ${d.materialRows.map(v=>`<span class="mu-mat-pill ${v.met?"met":"miss"}">${v.label} ${v.have}/${v.needed}</span>`).join("")}
          <span class="mu-mat-pill ${t.zen>=d.zenCost?"met":"miss"}">${d.zenCost.toLocaleString()} Zen</span>
        </div>
        <div class="mu-list-sub" style="color:#fbbf24">${u.failPolicyText}</div>
      `;const m=document.createElement("button");m.className="mu-btn sm",m.textContent=this.chaosForgeState==="forging"?"⚡ 鍛造動畫進行中...":d.canCraft?`🔥 開始合成（${Math.round(d.publicSuccessRate*100)}% · ${d.zenCost.toLocaleString()} Zen）`:d.reason??"材料不足",m.disabled=!d.canCraft||this.chaosForgeState==="forging",m.addEventListener("click",()=>this.runAnimatedChaosCraft(u.id)),f.append(m),e.append(f)}}renderChaosHighEnhanceTab(e){const t=this.world.player,n=[];for(const c of ga){const f=t.equipment[c.slot];if(!f)continue;const g=Oe(f.templateId);(g.category==="weapon"||g.category==="armor"||g.category==="wings")&&n.push({item:f,tag:`已裝·${c.label}`})}for(const c of t.inventory){const f=Oe(c.templateId);(f.category==="weapon"||f.category==="armor"||f.category==="wings")&&n.push({item:c,tag:"背包"})}const s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title"><span>選擇 +9 以上裝備進爐強化 (+10～+15)</span></div>
      <div class="mu-list-sub">維持失敗降 1 階規則（絕不爆裝），幸運屬性額外 +25% 成功率。</div>
    `;const a=document.createElement("div");a.className="mu-bag-grid";for(const c of n){const f=Oe(c.item.templateId),g=c.item.excellentAffixes.length>0,m=document.createElement("div");m.className=`mu-slot-box ${g?"excellent":""} ${c.item.uid===this.enhanceTargetUid?"selected":""}`,m.innerHTML=`
        <span class="mu-slot-enh">+${c.item.enhanceLevel}</span>
        <span class="mu-slot-tag">${c.tag}</span>
        <span class="mu-slot-name ${g?"exc":""}">${f.name}</span>
      `,m.addEventListener("click",()=>{this.enhanceTargetUid=c.item.uid,this.render()}),a.append(m)}s.append(a),e.append(s);const r=this.findItemByUid(this.enhanceTargetUid);if(!r)return;const o=r.item,l=Oe(o.templateId),h=Bo(t,o),p=document.createElement("div");p.className="mu-recipe-card";const u=Object.entries(h.jewelsRequired).map(([c,f])=>`${{bless:"祝福",soul:"靈魂",chaos:"瑪雅"}[c]??c} x${f}`).join(" + ");p.innerHTML=`
      <div class="mu-section-title">
        <span>${l.name} +${o.enhanceLevel} → +${h.targetLevel}</span>
        <span style="color:#4ade80">公開機率 ${Math.round(h.finalRate*100)}%</span>
      </div>
      <div class="mu-list-sub">
        基礎 ${Math.round(h.baseRate*100)}% ${h.luckBonus>0?`+ 幸運 ${Math.round(h.luckBonus*100)}%`:"（無幸運）"} ｜ 材料：${u||"已滿級"} ｜ 費用：${h.zenCost.toLocaleString()} Zen
      </div>
      <div class="mu-list-sub" style="color:#fbbf24">${h.failPenaltyText}</div>
    `;const d=document.createElement("button");d.className="mu-btn sm",d.textContent=this.chaosForgeState==="forging"?"⚡ 強化鍛造中...":h.canEnhance?`🔥 進爐強化 (+${o.enhanceLevel} → +${h.targetLevel})`:h.reason??"無法強化",d.disabled=!h.canEnhance||this.chaosForgeState==="forging",d.addEventListener("click",()=>{this.chaosForgeState!=="forging"&&(this.chaosForgeState="forging",this.chaosForgeMessage=`正在為「${l.name}」注入瑪雅能量強化至 +${h.targetLevel}...`,this.render(),window.setTimeout(()=>{const c=Wc(t,o);this.chaosForgeState=c.success?"success":"fail",this.chaosForgeMessage=c.message,this.world.recomputeStats(),this.world.triggerChaosForgeVfx(c.success),this.world.markDirty(),this.cb.onToast(c.message,c.success?"gold":"danger"),this.cb.onRefresh(),this.activeModal==="chaos_goblin"&&this.render()},650))}),p.append(d),e.append(p)}runAnimatedChaosCraft(e){if(this.chaosForgeState==="forging")return;const t=this.world.player,n=Oo(t,e);if(!n.canCraft){this.cb.onToast(n.reason??"無法合成","danger");return}this.chaosForgeState="forging",this.chaosForgeMessage=`瑪雅爐運轉中：正在鍛造【${n.outputName}】（公開機率 ${Math.round(n.publicSuccessRate*100)}%）...`,this.render(),window.setTimeout(()=>{const s=Q_(t,e);this.chaosForgeState=s.success?"success":"fail",this.chaosForgeMessage=s.message,this.world.recomputeStats(),this.world.triggerChaosForgeVfx(s.success),this.world.markDirty(),this.cb.onToast(s.message,s.success?"gold":"danger"),this.cb.onRefresh(),this.activeModal==="chaos_goblin"&&this.render()},650)}buildMasterTreeWidget(){const e=this.world.player,t=e.masterBranches??{defense:0,skill:0,attack:0},n=document.createElement("div");n.style.display="flex",n.style.flexDirection="column",n.style.gap="6px",n.innerHTML=`
      <div class="mu-section-title">
        <span>👑 三轉大師技能樹 (Lv.${e.masterLevel})</span>
        <span style="color:#c084fc">可用大師點：${e.masterPoints}</span>
      </div>
    `;const s=document.createElement("div");s.className="mu-master-grid";const a=[{key:"defense",title:"🛡️ 防禦分支",effect:"每點 防+4% / 血+3%"},{key:"skill",title:"✨ 技能分支",effect:"每點 暴+2% / 卓+1.5%"},{key:"attack",title:"⚔️ 攻擊分支",effect:"每點 攻+4%"}];for(const r of a){const o=document.createElement("div");o.className="mu-master-card",o.innerHTML=`
        <strong>${r.title}</strong>
        <span style="color:#fde047;font-size:13px;font-weight:800">Lv.${t[r.key]}</span>
        <span class="mu-list-sub">${r.effect}</span>
      `;const l=document.createElement("button");l.className="mu-btn sm",l.textContent="+1 點",l.disabled=e.masterPoints<=0,l.addEventListener("click",()=>{s_(e,r.key)&&(this.world.recomputeStats(),this.world.markDirty(),this.cb.onToast(`大師天賦「${r.title}」提升至 Lv.${e.masterBranches[r.key]}！`,"gold"),this.render())}),o.append(l),s.append(o)}return n.append(s),n}renderTeleport(e){const t=this.world.player,n=el(t),s=Zd(t),a=document.createElement("div");a.className="mu-section",a.innerHTML=`
      <div class="mu-section-title"><span>六大奇蹟地圖傳送</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>
      <div class="mu-list-sub">高等打低等怪將觸發經驗衰減，請隨等級推進前往高階地圖！</div>
    `;for(const r of ev){const o=cn[r],l=this.world.canEnterMap(r,!0),h=t.mapId===r,p=document.createElement("div");p.className="mu-list-row";const u=o.requiresWings?n?t.equipment.wings?" · ✓ 已裝備翅膀可飛行":` · ✓ 騎乘${s?.name??"恐龍獸"}可飛行`:" · ✕ 需裝備翅膀或恐龍獸":"";p.innerHTML=`
        <div class="mu-list-info">
          <strong>${o.name} ${h?"(目前所在)":""}</strong>
          <span class="mu-list-sub">${o.subtitle}</span>
          <span class="mu-list-sub">
            傳送門檻：Lv.${o.warpReqLevel} · 費用：${o.warpCost.toLocaleString()} Zen${u}
          </span>
        </div>
      `;const d=document.createElement("button");d.className=`mu-btn sm ${h?"secondary":""}`,d.textContent=h?"所在中":"傳送",d.disabled=h||!l.ok,d.addEventListener("click",()=>{this.world.changeMap(r,{viaWarp:!0}).ok&&this.close()}),p.append(d),a.append(p)}e.append(a)}renderShop(e){const t=this.world.player,n=document.createElement("div");n.className="mu-section",n.innerHTML=`<div class="mu-section-title"><span>鐵匠修理與快速清理</span><span class="mu-zen-txt">${t.zen.toLocaleString()} Zen</span></div>`;const s=document.createElement("div");s.className="mu-card-actions";const a=document.createElement("button");a.className="mu-btn sm success",a.textContent="🔧 一鍵全修裝備 (200 Zen)",a.addEventListener("click",()=>{if(t.zen<200){this.cb.onToast("金幣不足！","danger");return}t.zen-=200;for(const l of Object.values(t.equipment))l&&(l.durability=l.maxDurability);this.world.markDirty(),this.cb.onToast("全身裝備耐久度已完全修復！","green"),this.render()});const r=document.createElement("button");r.className="mu-btn sm secondary",r.textContent="💰 一鍵賣出非卓越普通裝備",r.addEventListener("click",()=>{let l=0,h=0;for(let p=t.inventory.length-1;p>=0;p--){const u=t.inventory[p],d=Oe(u.templateId);(d.category==="weapon"||d.category==="armor")&&u.excellentAffixes.length===0&&u.enhanceLevel===0&&!u.hasLuck&&(l+=Math.max(30,Math.round(d.buyPrice*.35)),h+=1,t.inventory.splice(p,1))}h>0?(t.zen+=l,this.world.markDirty(),this.cb.onToast(`已售出 ${h} 件普通裝備，獲得 ${l.toLocaleString()} Zen`,"gold"),this.render()):this.cb.onToast("沒有可一鍵售出的普通白裝。","info")}),s.append(a,r),n.append(s),e.append(n);const o=document.createElement("div");o.className="mu-section",o.innerHTML='<div class="mu-section-title"><span>城鎮商店商品</span></div>';for(const l of Yg(t.classId)){const h=document.createElement("div");h.className="mu-list-row",h.innerHTML=`
        <div class="mu-list-info">
          <strong>${l.name}</strong>
          <span class="mu-list-sub">${l.description}</span>
          <span class="mu-zen-txt" style="font-size:11px">${l.buyPrice.toLocaleString()} Zen</span>
        </div>
      `;const p=document.createElement("button");p.className="mu-btn sm",p.textContent=l.category==="potion"?"買 x10":"購買";const u=l.category==="potion"?10:1,d=l.buyPrice*u;p.disabled=t.zen<d,p.addEventListener("click",()=>{if(t.zen<d)return;const c=Fe(l.id,{quantity:u,hasLuck:l.category==="wings"||l.category==="weapon",hasSkill:!!l.weaponSkillId});if(!yt(t,c)){this.cb.onToast("背包已滿！","danger");return}t.zen-=d,this.world.markDirty(),this.cb.onToast(`已購買 ${l.name}${u>1?` x${u}`:""}`,"gold"),this.render()}),h.append(p),o.append(h)}e.append(o)}renderBigMinimap(e){const t=document.createElement("div");t.className="mu-list-sub",t.textContent="點擊地圖任意位置即可自動尋路前往（綠點：自己｜紅點：怪物｜橘點：首領｜金方塊：NPC｜藍菱形：傳送門）";const n=document.createElement("canvas");n.className="mu-big-minimap",n.width=440,n.height=340,Fo(n,this.world,!0),n.addEventListener("click",r=>{const o=n.getBoundingClientRect(),l=(r.clientX-o.left)/o.width,h=(r.clientY-o.top)/o.height,p=l*this.world.map.width,u=h*this.world.map.height;this.world.setMoveTarget(p,u),this.cb.onToast(`開始自動尋路至 (${Math.round(p)}, ${Math.round(u)})`,"info"),this.close()}),this.bigMinimapCanvas=n;const s=document.createElement("div");s.className="mu-section",s.innerHTML='<div class="mu-section-title"><span>快速前往刷怪點 (Spot)</span></div>';const a=document.createElement("div");a.className="mu-card-actions";for(const r of this.world.map.spots){const o=document.createElement("button");o.className=`mu-btn sm ${r.isBossSpot?"danger":"secondary"}`,o.textContent=`${r.isBossSpot?"👑 ":""}${r.name}`,o.addEventListener("click",()=>{this.world.setMoveTarget(r.x,r.y),this.cb.onToast(`前往刷怪點：${r.name}`,"gold"),this.close()}),a.append(o)}s.append(a),e.append(t,n,s)}renderPriestess(e){const t=this.world.player,n=Ba(t),s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title">
        <span>目前職業：${Ti(t.classId,t.jobTier)} (Lv.${t.level})</span>
        ${n.tokensRequired>0?`<span style="color:#fde047">信物 ${n.tokensHave}/${n.tokensRequired}</span>`:""}
      </div>
      <div style="font-size:13px;line-height:1.5">${n.summary}</div>
      <div class="mu-list-sub">
        轉職規則：劍士/法師/弓箭手於 Lv.150 二轉（贈 +20 屬性點與二轉專屬奧義書）、Lv.400 三轉大師（贈 +40 屬性點與三分支大師技能樹）；魔劍士/聖導師無二轉，Lv.400 直接三轉大師。
      </div>
    `;const a=document.createElement("div");if(a.className="mu-card-actions",n.canAccept){const r=document.createElement("button");r.className="mu-btn",r.textContent=`📜 接取轉職任務（目標：${n.targetName}）`,r.addEventListener("click",()=>{const o=t_(t);this.world.markDirty(),this.cb.onToast(o.message,o.ok?"gold":"danger"),this.render()}),a.append(r)}if(n.canComplete){const r=document.createElement("button");r.className="mu-btn success",r.textContent=`✨ 交付信物完成轉職（晉升 ${n.targetName}）`,r.addEventListener("click",()=>{const o=i_(t);o.ok&&(this.world.recomputeStats(),this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(o.message,o.ok?"gold":"danger"),this.render()}),a.append(r)}s.append(a),t.jobTier>=2&&s.append(this.buildMasterTreeWidget()),e.append(s)}renderEventsCenter(e){const t=this.world.player,n=Date.now(),s=this.world.worldEvents,a=s.phase3;Ns(a,t.level,n);const r=document.createElement("div");r.className="mu-events-tabs";const o=[{id:"hotspots",label:"🐉 黃金/BOSS"},{id:"daily",label:"📜 每日任務"},{id:"blood_castle",label:"🏰 血色城堡"},{id:"devil_square",label:"🔥 惡魔廣場"},{id:"chaos_castle",label:"💀 混沌城堡"},{id:"illusion_temple",label:"🏛️ 幻影寺院"}];for(const u of o){const d=document.createElement("button");d.className=`mu-btn sm ${this.eventsTab===u.id?"":"secondary"}`,d.textContent=u.label,d.addEventListener("click",()=>{this.eventsTab=u.id,this.render()}),r.append(d)}if(e.append(r),this.eventsTab==="hotspots"){const u=s.getHudSummary(n),d=document.createElement("div");d.className="mu-section",d.innerHTML=`
        <div class="mu-section-title">
          <span>🐉 黃金怪入侵（Golden Invasion）</span>
          <span class="mu-zen-txt">${u.goldenActive?`進行中 · 剩餘 ${u.goldenRemainingAlive} 隻 (${an(u.goldenRemainingMs)})`:`下次倒數 ${an(u.goldenNextInMs)}`}</span>
        </div>
        <div class="mu-list-sub">
          定時於多個開放地圖刷新黃金哥布林／黃金泰坦／黃金龍／黃金蜥蜴王／黃金破壞騎士，擊殺必掉「昆頓寶盒 +1~+5」！
        </div>
      `;const c=document.createElement("div");c.className="mu-card-actions";const f=document.createElement("button");if(f.className="mu-btn sm gold-btn",f.textContent=u.goldenActive?"🔄 刷新新一輪黃金入侵":"⚡ 立即觸發黃金怪入侵",f.addEventListener("click",()=>{this.world.triggerGoldenInvasionNow(),this.cb.onRefresh(),this.render()}),c.append(f),d.append(c),s.goldenInvasionActive&&s.goldenHotspots.length>0)for(const m of s.goldenHotspots){const v=cn[m.blueprint.mapId].name,_=document.createElement("div");_.className="mu-list-row",_.innerHTML=`
            <div class="mu-list-info">
              <strong style="color:${m.alive?"#fde047":"#64748b"}">
                ★ ${m.blueprint.spotName} · 昆頓寶盒 +${m.blueprint.boxTier}
              </strong>
              <span class="mu-list-sub">地圖：${v} ｜ 狀態：${m.alive?"✨ 存活中（可獵殺）":"✓ 已擊殺"}</span>
            </div>
          `;const x=document.createElement("button");x.className=`mu-btn sm ${m.alive?"success":"secondary"}`,x.textContent=m.alive?"前往獵殺":"已清除",x.disabled=!m.alive,x.addEventListener("click",()=>{this.world.navigateToHotspot(m.blueprint.mapId,m.blueprint.x,m.blueprint.y).ok&&this.close()}),_.append(x),d.append(_)}e.append(d);const g=document.createElement("div");g.className="mu-section",g.innerHTML=`
        <div class="mu-section-title">
          <span>👑 世界 BOSS 定時刷新（30–60 分鐘標準週期）</span>
        </div>
        <div class="mu-list-sub">
          單人版支援自動週期倒數與手動立即召喚，擊殺必掉高階「昆頓寶盒」與創造寶石／合成羽毛！
        </div>
      `;for(const m of Tn){const v=s.getWorldBossState(m.id),_=!!v?.active,x=_?0:Math.max(0,(v?.nextSpawnAt??n)-n),y=Math.round(m.respawnCycleMs/6e4),M=cn[m.mapId].name,E=document.createElement("div");E.className="mu-list-row",E.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:${_?"#fda4af":"#f8fafc"}">
              ☠ ${m.name} <span class="mu-pill ${_?"danger":"opt"}">${_?"已降臨！":`倒數 ${an(x)}`}</span>
            </strong>
            <span class="mu-list-sub">地點：${M} ｜ 建議 Lv.${m.recommendedLevel}+ ｜ 週期 ${y} 分鐘 ｜ 絕招：${m.signatureSkillName}</span>
            <span class="mu-list-sub">必掉：🎁 昆頓寶盒 +${m.boxTier} ＋ 高階寶石／羽毛</span>
          </div>
        `;const b=document.createElement("div");if(b.style.display="flex",b.style.flexDirection="column",b.style.gap="4px",_){const S=document.createElement("button");S.className="mu-btn sm danger",S.textContent="前往討伐",S.addEventListener("click",()=>{this.world.navigateToHotspot(m.mapId,m.x,m.y).ok&&this.close()}),b.append(S)}else{const S=document.createElement("button");S.className="mu-btn sm gold-btn",S.textContent="立即召喚",S.addEventListener("click",()=>{this.world.triggerWorldBossNow(m.id),this.cb.onRefresh(),this.render()}),b.append(S)}E.append(b),g.append(E)}e.append(g);return}if(this.eventsTab==="daily"){const u=c_(n),d=document.createElement("div");d.className="mu-section",d.innerHTML=`
        <div class="mu-section-title">
          <span>📜 每日任務（三大類自動生成）</span>
          <span class="mu-zen-txt">🌙 午夜重置 ${an(u)}</span>
        </div>
        <div class="mu-list-sub">
          任務日期：${a.dailyQuestsDate??"-"}（跨午夜 00:00 自動重置並透過 LocalStorage 保存進度）
        </div>
      `;const c={kill:{text:"⚔️ 殺怪",color:"#f87171"},event:{text:"🌟 清活動",color:"#fbbf24"},collect:{text:"🎒 收集",color:"#38bdf8"}};for(const f of a.dailyQuests??[]){const g=c[f.category]??{text:f.category,color:"#cbd5e1"},m=Math.min(100,Math.round(f.progress/Math.max(1,f.target)*100)),v=f.progress>=f.target,_=f.rewardItemId?Oe(f.rewardItemId).name:"",x=document.createElement("div");x.className="mu-dq-card",x.innerHTML=`
          <div class="mu-dq-head">
            <span class="mu-dq-cat" style="border-color:${g.color};color:${g.color}">${g.text}</span>
            <strong>${f.title}</strong>
            <span class="mu-dq-count">${f.progress}/${f.target}</span>
          </div>
          <div class="mu-list-sub">${f.description}</div>
          <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${m}%"></div></div>
          <div class="mu-dq-foot">
            <span class="mu-list-sub">獎勵：+${f.rewardExp.toLocaleString()} EXP · +${f.rewardZen.toLocaleString()} Zen${_?` · ${_}×${f.rewardItemQty??1}`:""}</span>
          </div>
        `;const y=document.createElement("button");y.className=`mu-btn sm ${f.claimed?"secondary":v?"success":"secondary"}`,y.textContent=f.claimed?"✓ 已領取":v?"🎁 領取獎勵":"進行中",y.disabled=f.claimed||!v,y.addEventListener("click",()=>{const M=u_(t,a,f.id,Date.now());M.ok&&(M.levelsGained>0&&this.world.recomputeStats(),this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(M.message,M.ok?"gold":"danger"),this.render()}),x.querySelector(".mu-dq-foot").append(y),d.append(x)}e.append(d);return}if(this.eventsTab==="blood_castle"){const u=document.createElement("div");u.className="mu-section",u.innerHTML=`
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
      `;const d=document.createElement("div");d.className="mu-card-actions";const c=document.createElement("button");c.className="mu-btn sm secondary",c.textContent="🔥 前往合成爐鍛造透明披風",c.addEventListener("click",()=>{this.chaosTab="ticket",this.open("chaos_goblin")}),d.append(c),u.append(d);for(const f of Do){const g=zc(t,"blood_castle",f.tier),m=g>0&&t.level>=f.reqLevel&&!this.world.isInInstance(),v=document.createElement("div");v.className="mu-list-row",v.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:#fda4af">${f.label} <span class="mu-list-sub">(Lv.${f.reqLevel}+)</span></strong>
            <span class="mu-list-sub">門票：透明披風 +${f.tier}（持有 ${g} 張）</span>
            <span class="mu-list-sub">獎勵：${f.rewardExp.toLocaleString()} EXP · 寶石×${f.rewardJewels+1} · 🎁 昆頓寶盒 +${f.rewardBoxTier}</span>
          </div>
        `;const _=document.createElement("button");_.className=`mu-btn sm ${m?"danger":"secondary"}`,_.textContent=m?"⚔️ 進入副本":g<=0?"缺門票":`需 Lv.${f.reqLevel}`,_.disabled=!m,_.addEventListener("click",()=>{this.world.enterBloodCastle(f.tier).ok&&this.close()}),v.append(_),u.append(v)}e.append(u);return}if(this.eventsTab==="chaos_castle"){const u=this.world.phase4,d=document.createElement("div");d.className="mu-section",d.innerHTML=`
        <div class="mu-section-title">
          <span>💀 混沌城堡（Chaos Castle・簡化版）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-arena-banner chaos">
          <strong>🌋 空中高台多方混戰 ＋ 地板崩落縮圈機制</strong>
          <div class="mu-list-sub" style="margin-top:4px">
            • 單人混戰對抗 5 名【本機模擬】AI 勇者與 6 隻混沌魔物，彼此無陣營各自為戰！<br/>
            • 隨倒數外圈石板將發紅震動警示（6秒），接著實體崩塌墜落深淵，迫使向中心核心收縮！<br/>
            • 累積奪冠：<strong>${u.chaosCastleWins} 次</strong>${u.chaosCastleBestRank?` ｜ 最佳名次：第 ${u.chaosCastleBestRank} 名`:""}<br/>
            • 獎勵：大量經驗、祝福／靈魂／創造寶石、奪冠必掉 🎁 昆頓寶盒！
          </div>
        </div>
        <div class="mu-list-sub">
          ※ 與「幻影寺院 3v3 奪旗」為兩個完全獨立的競技活動，混沌城堡主打「個人大逃殺＋縮圈崩塌」。
        </div>
      `;const c=document.createElement("div");c.className="mu-card-actions";const f=document.createElement("button");f.className="mu-btn danger",f.id="btn-enter-chaos-castle",f.textContent=this.world.isInInstance()?"目前已在活動副本中":"💀 立即進入混沌城堡（免門票・本機模擬）",f.disabled=this.world.isInInstance(),f.addEventListener("click",()=>{this.world.enterChaosCastle().ok&&this.close()}),c.append(f),d.append(c),e.append(d);return}if(this.eventsTab==="illusion_temple"){const u=this.world.phase4,d=document.createElement("div");d.className="mu-section",d.innerHTML=`
        <div class="mu-section-title">
          <span>🏛️ 幻影寺院（Illusion Temple・簡化版）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-arena-banner temple">
          <strong>⚔️ 3v3 雙陣營奪旗運送聖物（聖光藍方 vs 暗影紅方）</strong>
          <div class="mu-list-sub" style="margin-top:4px">
            • 藍方（玩家＋2 名本機模擬友方 AI）對決紅方（3 名本機模擬敵方 AI），全場 3v3 團戰！<br/>
            • 搶奪中央祭壇的「👑 黃金聖物」並護送回左側「🛡️ 聖光藍方祭壇」即可得 1 分（先達 3 分勝利）！<br/>
            • 累積勝場：<strong>${u.illusionTempleWins} 勝</strong> ｜ 累積達陣得分：<strong>${u.illusionTempleGoalsTotal??0} 分</strong><br/>
            • 獎勵：大量經驗、靈魂／生命寶石、勝利必掉 🎁 昆頓寶盒！
          </div>
        </div>
        <div class="mu-list-sub">
          ※ 注意：幻影寺院為「3v3 雙陣營奪旗運送聖物」，與混沌城堡之「個人混戰縮圈」完全獨立！
        </div>
      `;const c=document.createElement("div");c.className="mu-card-actions";const f=document.createElement("button");f.className="mu-btn",f.id="btn-enter-illusion-temple",f.textContent=this.world.isInInstance()?"目前已在活動副本中":"🏛️ 立即進入幻影寺院 3v3（免門票・本機模擬）",f.disabled=this.world.isInInstance(),f.addEventListener("click",()=>{this.world.enterIllusionTemple().ok&&this.close()}),c.append(f),d.append(c),e.append(d);return}const l=document.createElement("div");l.className="mu-section",l.innerHTML=`
      <div class="mu-section-title">
        <span>🔥 惡魔廣場（限時多波次積分 3D 副本）</span>
        <span class="mu-zen-txt">最高紀錄：${a.devilSquareBestScore.toLocaleString()} 分${a.devilSquareBestRank?` (#${a.devilSquareBestRank})`:""}</span>
      </div>
      <div class="mu-list-sub">
        於 3D 惡魔祭壇抵禦 4 波湧入魔物並累積擊殺積分！結算與 AI 競爭者進行排名比拚（<strong>本機模擬排名，非真人連線</strong>），前兩名加贈昆頓寶盒！
      </div>
    `;const h=document.createElement("div");h.className="mu-card-actions";const p=document.createElement("button");p.className="mu-btn sm secondary",p.textContent="🔥 前往合成爐鍛造惡魔廣場通行證",p.addEventListener("click",()=>{this.chaosTab="ticket",this.open("chaos_goblin")}),h.append(p),l.append(h);for(const u of No){const d=zc(t,"devil_square",u.tier),c=d>0&&t.level>=u.reqLevel&&!this.world.isInInstance(),f=document.createElement("div");f.className="mu-list-row",f.innerHTML=`
        <div class="mu-list-info">
          <strong style="color:#e9d5ff">${u.label} <span class="mu-list-sub">(Lv.${u.reqLevel}+)</span></strong>
          <span class="mu-list-sub">門票：惡魔廣場通行證 +${u.tier}（持有 ${d} 張）</span>
          <span class="mu-list-sub">獎勵：${u.rewardExp.toLocaleString()} EXP · 寶石 · 前二名 🎁 昆頓寶盒 +${u.rewardBoxTier}</span>
        </div>
      `;const g=document.createElement("button");g.className=`mu-btn sm ${c?"":"secondary"}`,g.textContent=c?"🔥 進入廣場":d<=0?"缺門票":`需 Lv.${u.reqLevel}`,g.disabled=!c,g.addEventListener("click",()=>{this.world.enterDevilSquare(u.tier).ok&&this.close()}),f.append(g),l.append(f)}e.append(l)}renderInstanceResult(e){const t=this.instanceResult??this.world.lastInstanceSummary;if(!t){e.innerHTML='<div class="mu-section">尚無副本結算紀錄。</div>';return}const n=document.createElement("div");if(n.className="mu-section",n.innerHTML=`
      <div class="mu-result-hero ${t.victory?"victory":"defeat"}">
        <div class="mu-result-title">${t.title}</div>
        <div class="mu-list-sub">${t.subtitle}</div>
      </div>
      <div class="mu-result-rewards">
        <div>✨ 獲得經驗：<strong>+${t.expGained.toLocaleString()} EXP</strong>${t.levelsGained>0?` (連升 ${t.levelsGained} 級！)`:""}</div>
        <div>🪙 獲得金幣：<strong>+${t.zenGained.toLocaleString()} Zen</strong></div>
        ${t.itemsGranted.length>0?`<div>🎁 獲得道具：<strong>${t.itemsGranted.join("、")}</strong></div>`:""}
      </div>
    `,t.arenaStats&&t.arenaStats.length>0){const o=document.createElement("div");o.className="mu-rank-table",o.innerHTML=`
        <div class="mu-section-title">
          <span>📊 競技活動戰績統計</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
      `;for(const l of t.arenaStats){const h=document.createElement("div");h.className="mu-rank-row",h.innerHTML=`<span>${l.label}</span><strong style="color:#fde047">${l.value}</strong>`,o.append(h)}n.append(o)}if(t.rankings&&t.rankings.length>0){const o=document.createElement("div");o.className="mu-rank-table",o.innerHTML=`
        <div class="mu-section-title">
          <span>🏅 惡魔廣場積分排行榜</span>
          <span class="mu-marquee-tag">【本機模擬排名】</span>
        </div>
      `;for(const l of t.rankings){const h=document.createElement("div");h.className=`mu-rank-row ${l.isPlayer?"me":""}`,h.innerHTML=`
          <span class="mu-rank-num">#${l.rank}</span>
          <span class="mu-rank-name">${l.name} <small>(${l.classLabel})</small></span>
          <strong class="mu-rank-score">${l.score.toLocaleString()} 分</strong>
        `,o.append(h)}n.append(o)}const s=document.createElement("div");s.className="mu-card-actions";const a=document.createElement("button");a.className="mu-btn sm gold-btn",a.textContent="🎒 開啟背包查看寶盒/獎勵",a.addEventListener("click",()=>this.open("inventory"));const r=document.createElement("button");r.className="mu-btn sm success",r.textContent="確認返回",r.addEventListener("click",()=>this.close()),s.append(a,r),n.append(s),e.append(n)}renderSocialHub(e){const t=this.world.phase4,n=document.createElement("div");n.className="mu-sim-disclaimer",n.innerHTML="<strong>🤖【本機模擬社交說明】</strong>本頁所有組隊隊友、公會成員、PK 紅名展示與聊天頻道皆為<strong>本機 AI 模擬</strong>，不假裝真人連線。",e.append(n);const s=document.createElement("div");s.className="mu-social-tabs";const a=[{id:"party",label:`🤝 AI組隊 (${1+t.aiPartyMembers.length}/5)`},{id:"guild",label:`🏰 公會${t.guild?` Lv.${t.guild.level}`:""}`},{id:"pk_chat",label:"⚔️ PK展示 / 聊天"}];for(const r of a){const o=document.createElement("button");o.className=`mu-btn sm ${this.socialTab===r.id?"":"secondary"}`,o.textContent=r.label,o.addEventListener("click",()=>{this.socialTab=r.id,this.render()}),s.append(o)}if(e.append(s),this.socialTab==="party"){this.renderSocialPartyTab(e);return}if(this.socialTab==="guild"){this.renderSocialGuildTab(e);return}this.renderSocialPkChatTab(e)}renderSocialPartyTab(e){const t=this.world.player,n=this.world.phase4,s=this.world.getPartyExpBonus(),a=document.createElement("div");a.className="mu-section",a.innerHTML=`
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
    `;const r=document.createElement("div");r.className="mu-card-actions";const o=document.createElement("button");o.className="mu-btn sm gold-btn",o.id="btn-autofill-party",o.textContent="⚡ 一鍵組滿五職業黃金小隊 (+64% EXP)",o.disabled=n.aiPartyMembers.length>=ni,o.addEventListener("click",()=>{this.world.autoFillAiParty(),this.cb.onRefresh(),this.render()}),r.append(o),a.append(r);const l=document.createElement("div");l.className="mu-list-row",l.innerHTML=`
      <div class="mu-list-info">
        <strong style="color:#4ade80">👑 ${t.name}（隊長・自己）</strong>
        <span class="mu-list-sub">職業：${Ti(t.classId,t.jobTier)} · Lv.${t.level}</span>
      </div>
      <span class="mu-pill exc">隊長</span>
    `,a.append(l);for(const p of n.aiPartyMembers){const u=gt[p.classId].names[0],d=document.createElement("div");d.className="mu-list-row",d.innerHTML=`
        <div class="mu-list-info">
          <strong style="color:#7dd3fc">${p.name} <span class="mu-marquee-tag">[本機模擬]</span></strong>
          <span class="mu-list-sub">${u} · Lv.${t.level} · ${p.roleTag??"AI 模擬隊友"}</span>
        </div>
      `;const c=document.createElement("button");c.className="mu-btn sm danger",c.textContent="請離",c.addEventListener("click",()=>{this.world.dismissAiMember(p.id),this.cb.onRefresh(),this.render()}),d.append(c),a.append(d)}e.append(a);const h=document.createElement("div");h.className="mu-section",h.innerHTML=`
      <div class="mu-section-title">
        <span>📋 招募本機 AI 模擬隊友（覆蓋五大職業）</span>
        <span class="mu-list-sub">${n.aiPartyMembers.length}/${ni} 名</span>
      </div>
    `;for(const p of ls){const u=n.aiPartyMembers.some(g=>g.id===p.id),d=gt[p.classId],c=document.createElement("div");c.className="mu-list-row",c.innerHTML=`
        <div class="mu-list-info">
          <strong>${p.name} <span class="mu-pill opt">${d.names[0]}</span> <span class="mu-list-sub">[本機模擬]</span></strong>
          <span class="mu-list-sub" style="color:#fde68a">${p.roleTag}</span>
          <span class="mu-list-sub">${p.description}</span>
        </div>
      `;const f=document.createElement("button");f.className=`mu-btn sm ${u?"secondary":"success"}`,f.textContent=u?"✓ 已入隊":"招募",f.disabled=u||n.aiPartyMembers.length>=ni,f.addEventListener("click",()=>{this.world.recruitAiMember(p.id),this.cb.onRefresh(),this.render()}),c.append(f),h.append(c)}e.append(h)}renderSocialGuildTab(e){const t=this.world.player,n=this.world.phase4;if(n.guild){const a=n.guild;Os(a);const r=ah(a.level),o=Math.min(100,Math.round(a.exp/Math.max(1,r)*100)),l=rh(a),h=document.createElement("div");h.className="mu-section",h.innerHTML=`
        <div class="mu-section-title">
          <span>🏰 ${a.name} <span class="mu-pill exc">Lv.${a.level}</span></span>
          <span class="mu-zen-txt">個人貢獻：${a.contribution}</span>
        </div>
        <div class="mu-list-sub">${a.motto}</div>
        <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${o}%"></div></div>
        <div class="mu-list-sub">公會經驗：${a.exp}/${r} ｜ ${l.summary}</div>
      `;const p=document.createElement("div");p.className="mu-card-actions";const u=document.createElement("button");u.className="mu-btn sm gold-btn",u.id="btn-guild-donate",u.textContent=`💰 捐獻 ${As.toLocaleString()} Zen (+${Es} 貢獻)`,u.disabled=t.zen<As,u.addEventListener("click",()=>{const g=x_(n,t);g.ok&&(this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(g.message,g.ok?"gold":"danger"),this.render()});const d=document.createElement("button");d.className="mu-btn sm secondary",d.textContent="退出公會",d.addEventListener("click",()=>{const g=__(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(g.message,"info"),this.render()}),p.append(u,d),h.append(p),e.append(h);const c=document.createElement("div");c.className="mu-section",c.innerHTML=`
        <div class="mu-section-title">
          <span>📜 公會每日／每週任務</span>
          <span class="mu-list-sub">完成領取貢獻、金幣與寶石</span>
        </div>
      `;for(const g of a.quests){const m=Math.min(100,Math.round(g.progress/Math.max(1,g.target)*100)),v=g.progress>=g.target,_=g.rewardItemId?` · ${Oe(g.rewardItemId).name}×${g.rewardItemQty??1}`:"",x=document.createElement("div");x.className="mu-dq-card",x.innerHTML=`
          <div class="mu-dq-head">
            <span class="mu-dq-cat" style="border-color:${g.period==="daily"?"#38bdf8":"#c084fc"};color:${g.period==="daily"?"#7dd3fc":"#e9d5ff"}">
              ${g.period==="daily"?"每日":"每週"}
            </span>
            <strong>${g.title}</strong>
            <span class="mu-dq-count">${g.progress}/${g.target}</span>
          </div>
          <div class="mu-list-sub">${g.description}</div>
          <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${m}%"></div></div>
          <div class="mu-dq-foot">
            <span class="mu-list-sub">獎勵：貢獻 +${g.rewardContribution} · +${g.rewardZen.toLocaleString()} Zen${_}</span>
          </div>
        `;const y=document.createElement("button");y.className=`mu-btn sm ${g.claimed?"secondary":v?"success":"secondary"}`,y.textContent=g.claimed?"✓ 已領取":v?"🎁 領獎":"進行中",y.disabled=g.claimed||!v,y.addEventListener("click",()=>{const M=y_(n,t,g.id);M.ok&&(this.world.triggerChaosForgeVfx(!0),this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(M.message,M.ok?"gold":"danger"),this.render()}),x.querySelector(".mu-dq-foot").append(y),c.append(x)}e.append(c);const f=document.createElement("div");f.className="mu-section",f.innerHTML=`
        <div class="mu-section-title">
          <span>👥 公會成員名單（${a.members.length} 人）</span>
          <span class="mu-marquee-tag">【本機模擬成員】</span>
        </div>
      `;for(const g of a.members){const m=document.createElement("div");m.className="mu-list-row",m.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:${g.isPlayer?"#4ade80":"#f8fafc"}">
              ${g.name} <span class="mu-pill opt">${g.rank}</span>
            </strong>
            <span class="mu-list-sub">${gt[g.classId].names[0]} Lv.${g.isPlayer?t.level:g.level} · ${g.status}</span>
          </div>
          <span class="mu-zen-txt" style="font-size:11px">週貢獻 ${g.weeklyContribution}</span>
        `,f.append(m)}e.append(f)}else{const a=document.createElement("div");a.className="mu-section",a.innerHTML=`
        <div class="mu-section-title">
          <span>🏰 建立專屬公會（含 5 名本機模擬 AI 成員）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-guild-form">
          <input id="inp-guild-name" class="mu-input" type="text" maxlength="14" placeholder="輸入公會名稱（例：奇蹟光輝）" value="奇蹟光輝" />
          <input id="inp-guild-motto" class="mu-input" type="text" maxlength="40" placeholder="公會宣言" value="五職齊心，征戰奇蹟大陸！" />
          <button class="mu-btn sm gold-btn" id="btn-create-guild">✨ 建立公會（免費）</button>
        </div>
      `,a.querySelector("#btn-create-guild").addEventListener("click",()=>{const o=a.querySelector("#inp-guild-name"),l=a.querySelector("#inp-guild-motto"),h=g_(n,t,o.value,l.value);h.ok&&(this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(h.message,h.ok?"gold":"danger"),this.render()}),e.append(a);const r=document.createElement("div");r.className="mu-section",r.innerHTML='<div class="mu-section-title"><span>📋 加入本機模擬公會</span></div>';for(const o of sh){const l=document.createElement("div");l.className="mu-list-row",l.innerHTML=`
          <div class="mu-list-info">
            <strong style="color:#fde047">🏰 ${o.name} <span class="mu-pill opt">Lv.${o.baseLevel}</span></strong>
            <span class="mu-list-sub">${o.motto}</span>
            <span class="mu-list-sub">AI 模擬成員：${o.members.length} 人</span>
          </div>
        `;const h=document.createElement("button");h.className="mu-btn sm success",h.textContent="加入公會",h.addEventListener("click",()=>{const p=v_(n,t,o.id);p.ok&&(this.world.markDirty(),this.cb.onRefresh()),this.cb.onToast(p.message,p.ok?"gold":"danger"),this.render()}),l.append(h),r.append(l)}e.append(r)}const s=document.createElement("div");s.className="mu-section",s.innerHTML=`
      <div class="mu-section-title">
        <span>⚔️ 羅蘭攻城戰（Castle Siege）規格說明</span>
        <span class="mu-pill opt">略過真版</span>
      </div>
      <div class="mu-list-sub">${m_}</div>
    `,e.append(s)}renderSocialPkChatTab(e){const t=this.world.player,n=this.world.phase4,s=ti(n.pkSim.pkScore),a=document.createElement("div");a.className="mu-section",a.innerHTML=`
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
    `;const r=document.createElement("div");r.className="mu-card-actions";const o=document.createElement("button");o.className="mu-btn sm danger",o.id="btn-sim-pk-red",o.textContent="🔴 模擬切磋 (+1 紅名展示)",o.addEventListener("click",()=>{const v=_v(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(v.message,"danger"),this.render()});const l=document.createElement("button");l.className="mu-btn sm",l.textContent="🔵 模擬正義英雄 (藍名)",l.addEventListener("click",()=>{const v=xv(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(v.message,"info"),this.render()});const h=document.createElement("button");h.className="mu-btn sm success",h.textContent="⚪ 一鍵洗紅 (白名)",h.addEventListener("click",()=>{const v=yv(n);this.world.markDirty(),this.cb.onRefresh(),this.cb.onToast(v.message,"green"),this.render()}),r.append(o,l,h),a.append(r);const p=document.createElement("div");p.className="mu-pk-table";for(const v of Ro){const _=document.createElement("div");_.className=`mu-rank-row ${v.score===s.score?"me":""}`,_.innerHTML=`
        <strong style="color:${v.nameColor}">${v.label}</strong>
        <span class="mu-list-sub" style="text-align:right">惡名值 ${v.score}</span>
      `,p.append(_)}a.append(p),e.append(a);const u=document.createElement("div");u.className="mu-section",u.innerHTML=`
      <div class="mu-section-title">
        <span>💬 模擬聊天頻道（AI 戰友即時互動）</span>
        <span class="mu-marquee-tag">【本機模擬】</span>
      </div>
    `;const d=document.createElement("div");d.className="mu-card-actions";const c=[{id:"world",label:"世界"},{id:"guild",label:"公會"},{id:"party",label:"隊伍"}];for(const v of c){const _=document.createElement("button");_.className=`mu-btn sm ${this.chatChannel===v.id?"":"secondary"}`,_.textContent=`【本機模擬・${v.label}】`,_.addEventListener("click",()=>{this.chatChannel=v.id,this.render()}),d.append(_)}u.append(d);const f=document.createElement("div");f.className="mu-chat-feed";const g=n.chatLog??[];if(g.length===0)f.innerHTML='<div class="mu-list-sub">【本機模擬】輸入訊息測試與 AI 隊友／公會成員互動（例：幫我加 Buff、混沌城堡怎麼打）！</div>';else for(const v of g.slice(-8)){const _=document.createElement("div");_.className="mu-chat-line";const x=v.channel==="guild"?"公會":v.channel==="party"?"隊伍":"世界";_.innerHTML=`<span class="mu-marquee-tag">【本機模擬・${x}】</span><strong>${v.sender}：</strong><span>${v.text}</span>`,f.append(_)}u.append(f);const m=document.createElement("div");m.className="mu-chat-send",m.innerHTML=`
      <input id="inp-sim-chat" class="mu-input" type="text" maxlength="60" placeholder="輸入本機模擬聊天訊息..." />
      <button class="mu-btn sm" id="btn-sim-chat-send">發送</button>
    `,m.querySelector("#btn-sim-chat-send").addEventListener("click",()=>{const _=m.querySelector("#inp-sim-chat").value.trim();_&&(Jd(n,this.chatChannel,t.name,_,!1),wv(n,this.chatChannel,_),this.world.markDirty(),this.render())}),u.append(m),e.append(u)}renderAutoConfig(e){const t=this.world.player.autoSettings,n=document.createElement("div");n.className="mu-section",n.innerHTML=`
      <div class="mu-section-title"><span>自動喝藥與掛機設定</span></div>
      <label style="font-size:12.5px;display:flex;justify-content:space-between;align-items:center">
        <span>啟用自動喝藥</span>
        <input id="cfg-autopot" type="checkbox" ${t.autoPotion?"checked":""} />
      </label>
      <label style="font-size:12px">
        紅水自動觸發門檻：<strong id="cfg-hp-val">${Math.round(t.hpThreshold*100)}%</strong>
        <input id="cfg-hp-range" type="range" min="15" max="90" step="5" value="${Math.round(t.hpThreshold*100)}" style="width:100%" />
      </label>
      <label style="font-size:12px">
        藍水自動觸發門檻：<strong id="cfg-mp-val">${Math.round(t.mpThreshold*100)}%</strong>
        <input id="cfg-mp-range" type="range" min="15" max="90" step="5" value="${Math.round(t.mpThreshold*100)}" style="width:100%" />
      </label>
      <label style="font-size:12.5px;display:flex;justify-content:space-between;align-items:center">
        <span>自動拾取附近戰利品與金幣</span>
        <input id="cfg-autoloot" type="checkbox" ${t.autoLoot?"checked":""} />
      </label>
      <label style="font-size:12.5px;display:flex;justify-content:space-between;align-items:center">
        <span>掛機自動施放輔助 Buff / 治療</span>
        <input id="cfg-autobuff" type="checkbox" ${t.autoBuff?"checked":""} />
      </label>
    `,e.append(n);const s=n.querySelector("#cfg-hp-range"),a=n.querySelector("#cfg-mp-range"),r=n.querySelector("#cfg-hp-val"),o=n.querySelector("#cfg-mp-val"),l=n.querySelector("#cfg-autopot"),h=n.querySelector("#cfg-autoloot"),p=n.querySelector("#cfg-autobuff");s.addEventListener("input",()=>{t.hpThreshold=Number(s.value)/100,r.textContent=`${s.value}%`,this.world.markDirty()}),a.addEventListener("input",()=>{t.mpThreshold=Number(a.value)/100,o.textContent=`${a.value}%`,this.world.markDirty()}),l.addEventListener("change",()=>{t.autoPotion=l.checked,this.world.markDirty()}),h.addEventListener("change",()=>{t.autoLoot=h.checked,this.world.markDirty()}),p.addEventListener("change",()=>{t.autoBuff=p.checked,this.world.markDirty()})}findItemByUid(e){if(!e)return null;for(const n of ga){const s=this.world.player.equipment[n.slot];if(s&&s.uid===e)return{item:s,equippedSlot:n.slot}}const t=this.world.player.inventory.find(n=>n.uid===e);return t?{item:t,equippedSlot:null}:null}}const Fr=Mv.map(Sv);class Vc{panels;root;world;toastHost;modalHost;heroNameEl;heroLvEl;heroClassEl;heroZenEl;fpsPillEl;mapTagEl;marqueeTextEl;miniCanvas;hpFillEl;hpTextEl;mpFillEl;mpTextEl;expFillEl;expTextEl;hpPotCountEl;mpPotCountEl;autoBtnEl;statBadgeEl;eventBadgeEl;socialBadgeEl;partyChipEl;skillSlotEls=[];skillBarEl;cdGoldenEl;cdBossEl;cdDungeonEl;cdDailyEl;instanceBannerEl;announcementEl;announcementTimer=0;lastSkillKey="";lastInstanceBannerKey="";marqueeIndex=0;marqueeTimer=0;hudSyncTimer=0;constructor(e,t,n){this.root=e,this.world=t,this.root.innerHTML="";const s=document.createElement("div");s.className="mu-top-wrap",s.innerHTML=`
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
        <span id="hud-marquee-text">${Fr[0]}</span>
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
            <button class="mu-pot-btn cfg" id="btn-auto-cfg">⚙ 喝藥</button>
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
    `,this.modalHost=document.createElement("div"),this.root.append(s,this.toastHost,a,this.modalHost),this.heroNameEl=s.querySelector("#hud-name"),this.heroLvEl=s.querySelector("#hud-lv"),this.heroClassEl=s.querySelector("#hud-class"),this.heroZenEl=s.querySelector("#hud-zen"),this.partyChipEl=s.querySelector("#hud-party-chip"),this.fpsPillEl=s.querySelector("#hud-fps"),this.mapTagEl=s.querySelector("#hud-map-tag"),this.marqueeTextEl=s.querySelector("#hud-marquee-text"),this.miniCanvas=s.querySelector("#hud-minimap-canvas"),this.cdGoldenEl=s.querySelector("#cd-golden"),this.cdBossEl=s.querySelector("#cd-boss"),this.cdDungeonEl=s.querySelector("#cd-dungeon"),this.cdDailyEl=s.querySelector("#cd-daily"),this.instanceBannerEl=s.querySelector("#hud-instance-banner"),this.announcementEl=s.querySelector("#hud-announcement"),this.hpFillEl=a.querySelector("#orb-hp-fill"),this.hpTextEl=a.querySelector("#orb-hp-text"),this.mpFillEl=a.querySelector("#orb-mp-fill"),this.mpTextEl=a.querySelector("#orb-mp-text"),this.expFillEl=a.querySelector("#hud-exp-fill"),this.expTextEl=a.querySelector("#hud-exp-text"),this.hpPotCountEl=a.querySelector("#cnt-pot-hp"),this.mpPotCountEl=a.querySelector("#cnt-pot-mp"),this.autoBtnEl=a.querySelector("#nav-auto"),this.statBadgeEl=a.querySelector("#hud-stat-dot"),this.eventBadgeEl=a.querySelector("#hud-event-dot"),this.socialBadgeEl=a.querySelector("#hud-social-dot"),this.skillBarEl=a.querySelector("#hud-skill-bar"),this.panels=new ix(this.modalHost,this.world,{onToast:(l,h)=>this.showToast(l,h),onSwitchClass:n,onRefresh:()=>this.syncNow()}),s.querySelector("#hud-hero-chip").addEventListener("click",()=>this.toggleModal("character")),s.querySelector("#hud-marquee-bar").addEventListener("click",()=>this.openSocialTab("pk_chat")),s.querySelector("#hud-minimap-btn").addEventListener("click",()=>this.toggleModal("minimap")),this.cdGoldenEl.addEventListener("click",()=>this.openEventsTab("hotspots")),this.cdBossEl.addEventListener("click",()=>this.openEventsTab("hotspots")),this.cdDungeonEl.addEventListener("click",()=>this.openEventsTab("blood_castle")),this.cdDailyEl.addEventListener("click",()=>this.openEventsTab("daily")),a.querySelector("#nav-char").addEventListener("click",()=>this.toggleModal("character")),a.querySelector("#nav-inv").addEventListener("click",()=>this.toggleModal("inventory")),a.querySelector("#nav-enh").addEventListener("click",()=>this.toggleModal("enhance")),a.querySelector("#nav-chaos").addEventListener("click",()=>this.toggleModal("chaos_goblin")),a.querySelector("#nav-events").addEventListener("click",()=>this.openEventsTab("hotspots")),a.querySelector("#nav-social").addEventListener("click",()=>this.openSocialTab("party")),a.querySelector("#nav-warp").addEventListener("click",()=>this.toggleModal("teleport")),a.querySelector("#nav-shop").addEventListener("click",()=>this.toggleModal("shop")),a.querySelector("#btn-auto-cfg").addEventListener("click",()=>this.toggleModal("auto_config")),this.autoBtnEl.addEventListener("click",()=>{this.world.player.autoSettings.autoHunt=!this.world.player.autoSettings.autoHunt,this.world.markDirty(),this.showToast(this.world.player.autoSettings.autoHunt?"⚡ 自動掛機刷怪已啟動！":"已暫停自動掛機",this.world.player.autoSettings.autoHunt?"green":"info"),this.syncNow()});const r=()=>{this.world.drinkPotion("hp")||this.showToast("沒有治療藥水或冷卻中！","info"),this.syncNow()},o=()=>{this.world.drinkPotion("mp")||this.showToast("沒有魔力藥水或冷卻中！","info"),this.syncNow()};a.querySelector("#orb-hp").addEventListener("click",r),a.querySelector("#btn-pot-hp").addEventListener("click",r),a.querySelector("#orb-mp").addEventListener("click",o),a.querySelector("#btn-pot-mp").addEventListener("click",o),this.syncNow()}openEventsTab(e){this.panels.eventsTab=e,this.panels.open("events")}openSocialTab(e){this.panels.socialTab=e,this.panels.open("social")}showAnnouncement(e){this.announcementEl.style.display="block",this.announcementEl.className=`mu-announcement-banner ${e.kind}`;const t=e.title.includes("本機模擬")?e.title:`【本機模擬】${e.title}`;this.announcementEl.innerHTML=`<strong>${t}</strong><span>${e.body}</span>`,this.announcementTimer=5.5}toggleModal(e){this.panels.activeModal===e?this.panels.close():this.panels.open(e)}showToast(e,t="info"){const n=document.createElement("div");for(n.className=`mu-toast ${t}`,n.textContent=e,this.toastHost.append(n);this.toastHost.children.length>3;)this.toastHost.firstElementChild?.remove();window.setTimeout(()=>n.remove(),2900)}update(e){this.marqueeTimer+=e,this.marqueeTimer>=7&&(this.marqueeTimer=0,this.marqueeIndex=(this.marqueeIndex+1)%Fr.length,this.marqueeTextEl.textContent=Fr[this.marqueeIndex]),this.announcementTimer>0&&(this.announcementTimer-=e,this.announcementTimer<=0&&(this.announcementEl.style.display="none")),this.hudSyncTimer+=e,this.hudSyncTimer>=.08&&(this.hudSyncTimer=0,this.syncNow())}syncNow(){const e=this.world.player,t=this.world.derived,n=ti(this.world.phase4.pkSim.pkScore),s=n.score!==0?`[${n.shortTag}] `:"";this.heroNameEl.textContent=`${s}${e.name}`,this.heroNameEl.style.color=n.nameColor,this.heroLvEl.textContent=`Lv.${e.level}`,this.heroClassEl.textContent=Ti(e.classId,e.jobTier),this.heroZenEl.textContent=`${e.zen.toLocaleString()} Zen`,this.mapTagEl.textContent=this.world.map.name;const a=this.world.getPartyExpBonus(),r=this.world.phase4.guild?` · 🏰${this.world.phase4.guild.name}`:"";this.partyChipEl.textContent=a.partySize>1?`🤝 ${a.partySize}人AI隊(${a.distinctClassCount}職 +${a.totalBonusPct}%EXP)${r}`:`🤝 單人${r||" · 社交組隊+64%EXP"}`;const o=b_(this.world.phase4);o>0?(this.socialBadgeEl.style.display="flex",this.socialBadgeEl.textContent=String(o)):a.partySize>1?(this.socialBadgeEl.style.display="flex",this.socialBadgeEl.textContent=String(a.partySize)):this.socialBadgeEl.style.display="none";const l=this.world.quality.getProfile().tier==="high"?"高":this.world.quality.getProfile().tier==="medium"?"中":"低";this.fpsPillEl.textContent=`${this.world.quality.fps} FPS · ${l}`;const h=Math.max(0,Math.min(100,e.hp/Math.max(1,t.maxHp)*100)),p=Math.max(0,Math.min(100,e.mp/Math.max(1,t.maxMp)*100));this.hpFillEl.style.height=`${h.toFixed(1)}%`,this.hpTextEl.textContent=`${Math.ceil(e.hp)}/${t.maxHp}`,this.mpFillEl.style.height=`${p.toFixed(1)}%`,this.mpTextEl.textContent=`${Math.ceil(e.mp)}/${t.maxMp}`;const u=qd(e.level),d=e.level>=An?100:Math.min(100,e.exp/Math.max(1,u)*100);this.expFillEl.style.width=`${d.toFixed(1)}%`,this.expTextEl.textContent=e.level>=An?`MAX Lv.400 (大師預留 Lv.${e.masterLevel})`:`EXP ${d.toFixed(1)}% (${e.exp.toLocaleString()}/${u.toLocaleString()})`;let c=0,f=0;for(let v=0;v<e.inventory.length;v++){const _=e.inventory[v];(_.templateId==="pot_hp_small"||_.templateId==="pot_hp_large")&&(c+=_.quantity),(_.templateId==="pot_mp_small"||_.templateId==="pot_mp_large")&&(f+=_.quantity)}this.hpPotCountEl.textContent=String(c),this.mpPotCountEl.textContent=String(f),this.autoBtnEl.classList.toggle("auto-on",e.autoSettings.autoHunt),this.autoBtnEl.textContent=e.autoSettings.autoHunt?"⚡掛機中":"⚡掛機",e.freeStatPoints>0?(this.statBadgeEl.style.display="flex",this.statBadgeEl.textContent=e.freeStatPoints>99?"99+":String(e.freeStatPoints)):this.statBadgeEl.style.display="none",this.syncEventCountdownAndInstanceBanner();const g=this.world.getActiveSkillSlots(),m=`${e.classId}:${g.join(",")}`;m!==this.lastSkillKey&&(this.lastSkillKey=m,this.rebuildSkillBar(g)),this.updateSkillCooldownOverlays(g),Fo(this.miniCanvas,this.world,!1),this.panels.bigMinimapCanvas&&Fo(this.panels.bigMinimapCanvas,this.world,!0)}syncEventCountdownAndInstanceBanner(){const e=Date.now(),t=this.world.worldEvents.getHudSummary(e),n=this.world.worldEvents.phase3,s=f_(n),a=n.dailyQuests?.length??3,r=(n.dailyQuests??[]).filter(l=>l.progress>=l.target).length;if(this.cdGoldenEl.classList.toggle("active-gold",t.goldenActive),this.cdGoldenEl.textContent=t.goldenActive?`🐉 黃金入侵 ${t.goldenRemainingAlive}隻 (${an(t.goldenRemainingMs)})`:`🐉 黃金 ${an(t.goldenNextInMs)}`,this.cdBossEl.classList.toggle("active-danger",t.nextWorldBoss.active),this.cdBossEl.textContent=t.nextWorldBoss.active?`👑 ${t.nextWorldBoss.blueprint.name} 已降臨!`:`👑 BOSS ${an(t.nextWorldBoss.inMs)}`,this.cdDungeonEl.classList.toggle("active-purple",t.dungeonOpenNow),this.cdDungeonEl.textContent=t.dungeonOpenNow?`🏰 副本開放 ${an(t.dungeonNextOpenInMs)}`:`🏰 下場 ${an(t.dungeonNextOpenInMs)}`,this.cdDailyEl.classList.toggle("active-green",s>0),this.cdDailyEl.textContent=s>0?`📜 每日可領 (${s})`:`📜 每日 ${r}/${a}`,s+(t.goldenActive?1:0)>0?(this.eventBadgeEl.style.display="flex",this.eventBadgeEl.textContent=s>0?String(s):"!"):this.eventBadgeEl.style.display="none",this.world.bloodCastle&&!this.world.bloodCastle.settled){const l=this.world.bloodCastle,h=C_(l),p=an(l.timeRemainingSec*1e3),u=`bc:${l.stage}:${l.courtyardKills}:${l.hasArchangelWeapon}:${p}`;u!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=u,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">🏰 ${l.spec.label} · ⏱ ${p}</div>
            <div class="mu-inst-step">${h.label}</div>
            <div class="mu-inst-detail">${h.detail}</div>
          </div>
          <div class="mu-inst-actions">
            ${l.stage==="deliver_weapon"&&l.hasArchangelWeapon?'<button class="mu-btn sm success" id="btn-bc-deliver">交回武器</button>':""}
            <button class="mu-btn sm secondary" id="btn-inst-exit">離開</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-bc-deliver")?.addEventListener("click",()=>{this.world.setMoveTarget(600,1525),this.world.deliverBloodCastleWeapon()}),this.instanceBannerEl.querySelector("#btn-inst-exit")?.addEventListener("click",()=>{this.world.exitInstance()}))}else if(this.world.devilSquare&&!this.world.devilSquare.settled){const l=this.world.devilSquare,h=an(l.timeRemainingSec*1e3),p=Ti(this.world.player.classId,this.world.player.jobTier),d=lh(l,this.world.player.name,p).find(f=>f.isPlayer)?.rank??1,c=`ds:${l.wave}:${l.score}:${d}:${h}`;c!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=c,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">🔥 ${l.spec.label} · 第 ${l.wave}/${l.maxWaves} 波 · ⏱ ${h}</div>
            <div class="mu-inst-step">積分：${l.score.toLocaleString()} 分 ｜ 擊殺：${l.kills} ｜ 目前第 ${d} 名 (本機模擬)</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm" id="btn-ds-settle">提前結算</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-ds-settle")?.addEventListener("click",()=>{this.world.finishDevilSquareNow()}))}else if(this.world.chaosCastle&&!this.world.chaosCastle.settled){const l=this.world.chaosCastle,h=an(l.timeRemainingSec*1e3),p=l.aiFighters.filter(f=>f.alive).length,u=this.world.monsters.filter(f=>f.alive).length,d=Av(l),c=`cc:${p}:${u}:${l.collapseStage}:${d.phase}:${Math.ceil(d.secondsLeft)}:${h}`;c!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=c,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">💀 混沌城堡 (本機模擬) · ⏱ ${h} · 剩餘對手 ${p+u}</div>
            <div class="mu-inst-step" style="color:${d.phase==="warning"?"#fca5a5":"#fde047"}">
              ${d.phase==="warning"?"⚠️ ":"🧱 "}${d.ringLabel} (${Math.ceil(d.secondsLeft)}s)
            </div>
            <div class="mu-inst-detail">安全半徑 ${l.safeRadius} ｜ 崩落 ${l.collapseStage}/3 圈 ｜ 擊殺 ${l.playerKills}</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm secondary" id="btn-cc-exit">結算離開</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-cc-exit")?.addEventListener("click",()=>{this.world.exitInstance()}))}else if(this.world.illusionTemple&&!this.world.illusionTemple.settled){const l=this.world.illusionTemple,h=an(l.timeRemainingSec*1e3),p=l.relic.status==="carried"?l.relic.carrierId==="blue_player"?"👑 你正持有聖物！快護送回左側藍方祭壇得分！":l.relic.carrierTeam==="blue"?"🛡️ 聖光藍方隊友正運送聖物中！請掩護！":"⚠️ 暗影紅方奪走聖物！快攔截奪回！":l.relic.status==="respawning"?"✨ 聖物即將重新降臨中央祭壇...":"👑 黃金聖物待搶奪！衝往中央奪取！",u=`it:${l.blueScore}:${l.redScore}:${l.relic.status}:${l.relic.carrierId??""}:${h}`;u!==this.lastInstanceBannerKey&&(this.lastInstanceBannerKey=u,this.instanceBannerEl.style.display="flex",this.instanceBannerEl.innerHTML=`
          <div class="mu-inst-info">
            <div class="mu-inst-title">🏛️ 幻影寺院 3v3 (本機模擬) · 藍 ${l.blueScore} : ${l.redScore} 紅 · ⏱ ${h}</div>
            <div class="mu-inst-step">${p}</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm" id="btn-it-settle">結算離開</button>
          </div>
        `,this.instanceBannerEl.querySelector("#btn-it-settle")?.addEventListener("click",()=>{this.world.finishIllusionTempleNow()}))}else this.lastInstanceBannerKey!==""&&(this.lastInstanceBannerKey="",this.instanceBannerEl.style.display="none",this.instanceBannerEl.innerHTML="")}rebuildSkillBar(e){this.skillBarEl.innerHTML="",this.skillSlotEls=[];for(let t=0;t<5;t++){const n=e[t],s=document.createElement("button");if(s.className="mu-skill-slot",n){const a=vn(n);s.style.borderColor=a.color,s.innerHTML=`
          <span class="mu-skill-name">${a.name.replace(" (武器技)","").replace(" (指揮技)","")}</span>
          <span class="mu-skill-mp">${a.mpCost} MP</span>
          <div class="mu-skill-cd" style="display:none"></div>
        `,s.addEventListener("click",()=>{this.world.castSkill(n),this.syncNow()})}else s.classList.add("locked"),s.innerHTML='<span class="mu-skill-name">—</span>';this.skillSlotEls.push(s),this.skillBarEl.append(s)}}updateSkillCooldownOverlays(e){for(let t=0;t<e.length;t++){const n=e[t],s=this.skillSlotEls[t];if(!s||!n)continue;const a=vn(n),r=wa(this.world.player,a);s.classList.toggle("locked",!r.met);const o=s.querySelector(".mu-skill-cd");if(!o)continue;const l=this.world.skillCooldowns[n]??0;l>.05?(o.style.display="flex",o.textContent=l.toFixed(1)):o.style.display="none"}}}function sx(){const i=document.getElementById("game-canvas"),e=document.getElementById("overlay-canvas"),t=document.getElementById("ui-root");if(!i||!e||!t)throw new Error("Missing #game-canvas, #overlay-canvas or #ui-root");const n=e.getContext("2d"),s=new cv(window.localStorage),a=s.load(),r=a?a.player:Ac("dk","奇蹟勇者");a||s.flushNow(r);let o=window.innerWidth,l=window.innerHeight,h=1;const p=new Xc(P=>{d(),c?.showToast(`畫質自動調整：${P.tier==="high"?"高畫質":P.tier==="medium"?"平衡流暢":"極速省電"}`,"info")}),u=new Kv(i);function d(){o=window.innerWidth,l=window.innerHeight,h=p.getEffectiveDpr(window.devicePixelRatio||1),u.resize(o,l,h),e.width=Math.max(1,Math.round(o*h)),e.height=Math.max(1,Math.round(l*h)),e.style.width=`${o}px`,e.style.height=`${l}px`}let c,f=g(r,a?.extensions?.phase3,a?.extensions?.phase4);function g(P,R,N){return new q_(P,s,{onToast:(I,B)=>c?.showToast(I,B),onAnnouncement:I=>c?.showAnnouncement(I),onInstanceSettled:I=>{c?.panels.openInstanceResult(I),c?.syncNow()},onNpcInteract:I=>{I.role==="priestess"?c.panels.open("priestess"):I.role==="chaos_goblin"||I.role==="goblin_preview"?c.panels.open("chaos_goblin"):I.role==="archangel"?f.deliverBloodCastleWeapon()||c.showToast("請先破城門 → 清怪 → 碎水晶雕像並取回大天使武器！","gold"):c.panels.open("shop")},onMapChanged:()=>{c?.syncNow()}},p,R,N)}function m(P){const R=Ac(P);f=g(R),s.flushNow(f.player),c=new Vc(t,f,m),v(),c.showToast(`已建立新職業角色：${R.name}！`,"gold")}c=new Vc(t,f,m);function v(){window.__MU_APP__={world:f,hud:c,saveManager:s,warpTo:(P,R=!1)=>{f.changeMap(P,{viaWarp:!0,bypassChecks:R})}}}v(),d(),window.addEventListener("resize",d),window.addEventListener("beforeunload",()=>s.flushNow(f.player)),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&s.flushNow(f.player)});let _=!1,x=!1,y=0,M=0;i.addEventListener("pointerdown",P=>{c.panels.activeModal||(_=!0,x=!1,y=P.clientX,M=P.clientY,i.setPointerCapture(P.pointerId))}),i.addEventListener("pointermove",P=>{if(!_)return;const R=P.clientX-y,N=P.clientY-M;if(R*R+N*N>256){x=!0;const I=Math.hypot(R,N),B=R/I,G=N/I,F=.78,j=.62;f.joystickVec.x=B*F-G*j,f.joystickVec.y=B*j+G*F}});const E=P=>{if(_&&(_=!1,f.joystickVec.x=0,f.joystickVec.y=0,!x)){const R=u.screenToWorld(P.clientX,P.clientY,o,l);R&&f.handleWorldTap(R.x,R.y)}};i.addEventListener("pointerup",E),i.addEventListener("pointercancel",E);const b=new Set,S=()=>{let P=0,R=0;if((b.has("KeyA")||b.has("ArrowLeft"))&&(P-=1),(b.has("KeyD")||b.has("ArrowRight"))&&(P+=1),(b.has("KeyW")||b.has("ArrowUp"))&&(R-=1),(b.has("KeyS")||b.has("ArrowDown"))&&(R+=1),P!==0||R!==0){const N=Math.hypot(P,R),I=P/N,B=R/N,G=.78,F=.62;f.joystickVec.x=I*G-B*F,f.joystickVec.y=I*F+B*G}else f.joystickVec.x=0,f.joystickVec.y=0};window.addEventListener("keydown",P=>{if(!(P.target instanceof HTMLInputElement||P.target instanceof HTMLTextAreaElement))if(b.add(P.code),S(),P.code>="Digit1"&&P.code<="Digit5"){const R=Number(P.code.replace("Digit",""))-1,N=f.getActiveSkillSlots();N[R]&&f.castSkill(N[R])}else P.code==="KeyQ"?f.drinkPotion("hp"):P.code==="KeyE"?f.drinkPotion("mp"):P.code==="KeyM"?c.toggleModal("minimap"):P.code==="Space"?(P.preventDefault(),f.player.autoSettings.autoHunt=!f.player.autoSettings.autoHunt,f.markDirty(),c.syncNow()):P.code==="Escape"&&c.panels.close()}),window.addEventListener("keyup",P=>{b.delete(P.code),S()});let k=performance.now();function L(P){const R=(P-k)/1e3;k=P,p.recordFrame(R),f.update(R),n&&n.setTransform(h,0,0,h,0,0),u.render(n,o,l,f),c.update(Math.min(.05,Math.max(.001,R))),requestAnimationFrame(L)}requestAnimationFrame(L)}sx();
