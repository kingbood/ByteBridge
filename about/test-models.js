/*! Three.js The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE. */
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var lh=0,Cl=1,ch=2;var wl=1,hh=2,Pn=3,qn=0,Wt=1,kn=2,Qn=0,Pi=1,Ul=2,Bl=3,Pl=4,fh=5,ui=100,uh=101,dh=102,ph=103,mh=104,gh=200,Sh=201,xh=202,_h=203,da=204,pa=205,vh=206,yh=207,Mh=208,Th=209,Ah=210,bh=211,Eh=212,Rh=213,Ih=214,Fa=0,Va=1,Xa=2,ki=3,za=4,Ha=5,Wa=6,qa=7,kl=0,Ch=1,wh=2,ei=0,Uh=1,Bh=2,Ph=3,kh=4,Oh=5,Gh=6,Nh=7;var Ol=300,Xi=301,zi=302,Ya=303,Za=304,Rr=306,ma=1e3,fi=1001,ga=1002,hn=1003,Lh=1004;var Ir=1005;var Mn=1006,Ja=1007;var Si=1008;var Rn=1009,Gl=1010,Nl=1011,As=1012,Ka=1013,xi=1014,On=1015,bs=1016,$a=1017,ja=1018,Es=1020,Ll=35902,Dl=35899,Fl=1021,Vl=1022,dn=1023,gs=1026,Rs=1027,Xl=1028,Qa=1029,zl=1030,eo=1031;var to=1033,Cr=33776,wr=33777,Ur=33778,Br=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37808,ho=37809,fo=37810,uo=37811,po=37812,mo=37813,go=37814,So=37815,xo=37816,_o=37817,vo=37818,yo=37819,Mo=37820,To=37821,Ao=36492,bo=36494,Eo=36495,Ro=36283,Io=36284,Co=36285,wo=36286;var $s=2300,Sa=2301,ua=2302,ml=2400,gl=2401,Sl=2402;var Dh=3200,Fh=3201;var Hl=0,Vh=1,ti="",Mt="srgb",Oi="srgb-linear",js="linear",tt="srgb";var Bi=7680;var xl=519,Xh=512,zh=513,Hh=514,Wl=515,Wh=516,qh=517,Yh=518,Zh=519,_l=35044;var ql="300 es",yn=2e3,Qs=2001;var Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,Ys=Math.PI/180,Ss=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function df(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pf(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function mf(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function gf(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function Sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _f(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vf(i,e){return i+Math.random()*(e-i)}function yf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(Oc=i);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tf(i){return i*Ys}function Af(i){return i*Ss}function bf(i){return(i&i-1)===0&&i!==0}function Ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function If(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pr={DEG2RAD:Ys,RAD2DEG:Ss,generateUUID:Hi,clamp:Ze,euclideanModulo:Yl,mapLinear:df,inverseLerp:pf,lerp:Zs,damp:mf,pingpong:gf,smoothstep:Sf,smootherstep:xf,randInt:_f,randFloat:vf,randFloatSpread:yf,seededRandom:Mf,degToRad:Tf,radToDeg:Af,isPowerOfTwo:bf,ceilPowerOfTwo:Ef,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:If,normalize:Ht,denormalize:ps},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],S=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=S;return}if(f!==S||c!==u||l!==p||h!==g){let m=1-o,d=c*u+l*p+h*g+f*S,E=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let U=Math.sqrt(_),P=Math.atan2(U,d*E);m=Math.sin(m*P)/U,o=Math.sin(o*P)/U}let x=o*E;if(c=c*m+u*x,l=l*m+p*x,h=h*m+g*x,f=f*m+S*x,m===1-o){let U=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=U,l*=U,h*=U,f*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-o*p,e[t+2]=l*g+h*p+o*u-c*f,e[t+3]=h*g-o*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ho=new W,Gc=new Zn,Xe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],S=s[0],m=s[3],d=s[6],E=s[1],_=s[4],x=s[7],U=s[2],P=s[5],D=s[8];return r[0]=a*S+o*E+c*U,r[3]=a*m+o*_+c*P,r[6]=a*d+o*x+c*D,r[1]=l*S+h*E+f*U,r[4]=l*m+h*_+f*P,r[7]=l*d+h*x+f*D,r[2]=u*S+p*E+g*U,r[5]=u*m+p*_+g*P,r[8]=u*d+p*x+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=f*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Xe;function Zl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jh(){let i=er("canvas");return i.style.display="block",i}var Nc={};function xs(i){i in Nc||(Nc[i]=!0,console.warn(i))}function Kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let i={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var je=Cf();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=er("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wf=0,_s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uf=0,Yo=new W,Jt=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Mn,a=Si,o=dn,c=Rn,l=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Hi(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ma:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ma:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Ol;Jt.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],S=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(p+1)/2,U=(d+1)/2,P=(h+u)/4,D=(f+S)/4,k=(g+m)/4;return _>x&&_>U?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=P/n,r=D/n):x>U?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=P/s,r=k/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=D/r,s=k/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-S)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Hr.subVectors(this.max,Xs),is.subVectors(e.a,Xs),ss.subVectors(e.b,Xs),rs.subVectors(e.c,Xs),si.subVectors(ss,is),ri.subVectors(rs,ss),Ii.subVectors(is,rs);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ii.z,Ii.y,si.z,0,-si.x,ri.z,0,-ri.x,Ii.z,0,-Ii.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ii.y,Ii.x,0];return!Zo(t,is,ss,rs,Hr)||(t=[1,0,0,0,1,0,0,0,1],!Zo(t,is,ss,rs,Hr))?!1:(Wr.crossVectors(si,ri),t=[Wr.x,Wr.y,Wr.z],Zo(t,is,ss,rs,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new W,new W,new W,new W,new W,new W,new W,new W],xn=new W,zr=new fn,is=new W,ss=new W,rs=new W,si=new W,ri=new W,Ii=new W,Xs=new W,Hr=new W,Wr=new W,Ci=new W;function Zo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Bf=new fn,zs=new W,Jo=new W,Gi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Jo)),this.expandByPoint(zs.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fn=new W,Ko=new W,qr=new W,ai=new W,$o=new W,Yr=new W,jo=new W,nr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ko.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=ai.dot(this.direction),c=-ai.dot(qr),l=ai.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let S=1/h;f*=S,u*=S,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ko).addScaledVector(qr,u),p}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){$o.subVectors(t,e),Yr.subVectors(n,e),jo.crossVectors($o,Yr);let a=this.direction.dot(jo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,e);let c=o*this.direction.dot(Yr.crossVectors(ai,Yr));if(c<0)return null;let l=o*this.direction.dot($o.cross(ai));if(l<0||c+l>a)return null;let h=-o*ai.dot(jo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,r,a,o,c,l,h,f,u,p,g,S,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,p,g,S,m)}set(e,t,n,s,r,a,o,c,l,h,f,u,p,g,S,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,S=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,S=l*f;t[0]=u+S*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,S=l*f;t[0]=u-S*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,S=o*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+S,t[1]=c*f,t[5]=S*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,g=o*c,S=o*l;t[0]=c*h,t[4]=S-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-S*f}else if(e.order==="XZY"){let u=a*c,p=a*l,g=o*c,S=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+S,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=S*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,kf)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),oi.crossVectors(n,tn),oi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),oi.crossVectors(n,tn)),oi.normalize(),Zr.crossVectors(tn,oi),s[0]=oi.x,s[4]=Zr.x,s[8]=tn.x,s[1]=oi.y,s[5]=Zr.y,s[9]=tn.y,s[2]=oi.z,s[6]=Zr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],S=n[6],m=n[10],d=n[14],E=n[3],_=n[7],x=n[11],U=n[15],P=s[0],D=s[4],k=s[8],R=s[12],y=s[1],O=s[5],V=s[9],X=s[13],Q=s[2],Z=s[6],$=s[10],K=s[14],H=s[3],fe=s[7],ce=s[11],_e=s[15];return r[0]=a*P+o*y+c*Q+l*H,r[4]=a*D+o*O+c*Z+l*fe,r[8]=a*k+o*V+c*$+l*ce,r[12]=a*R+o*X+c*K+l*_e,r[1]=h*P+f*y+u*Q+p*H,r[5]=h*D+f*O+u*Z+p*fe,r[9]=h*k+f*V+u*$+p*ce,r[13]=h*R+f*X+u*K+p*_e,r[2]=g*P+S*y+m*Q+d*H,r[6]=g*D+S*O+m*Z+d*fe,r[10]=g*k+S*V+m*$+d*ce,r[14]=g*R+S*X+m*K+d*_e,r[3]=E*P+_*y+x*Q+U*H,r[7]=E*D+_*O+x*Z+U*fe,r[11]=E*k+_*V+x*$+U*ce,r[15]=E*R+_*X+x*K+U*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],S=e[7],m=e[11],d=e[15];return g*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*p-n*c*p)+S*(+t*c*p-t*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+t*l*f-t*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],S=e[13],m=e[14],d=e[15],E=f*m*l-S*u*l+S*c*p-o*m*p-f*c*d+o*u*d,_=g*u*l-h*m*l-g*c*p+a*m*p+h*c*d-a*u*d,x=h*S*l-g*f*l+g*o*p-a*S*p-h*o*d+a*f*d,U=g*f*c-h*S*c-g*o*u+a*S*u+h*o*m-a*f*m,P=t*E+n*_+s*x+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=E*D,e[1]=(S*u*r-f*m*r-S*s*p+n*m*p+f*s*d-n*u*d)*D,e[2]=(o*m*r-S*c*r+S*s*l-n*m*l-o*s*d+n*c*d)*D,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*p-n*c*p)*D,e[4]=_*D,e[5]=(h*m*r-g*u*r+g*s*p-t*m*p-h*s*d+t*u*d)*D,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*d-t*c*d)*D,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*p+t*c*p)*D,e[8]=x*D,e[9]=(g*f*r-h*S*r-g*n*p+t*S*p+h*n*d-t*f*d)*D,e[10]=(a*S*r-g*o*r+g*n*l-t*S*l-a*n*d+t*o*d)*D,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*p-t*o*p)*D,e[12]=U*D,e[13]=(h*S*s-g*f*s+g*n*u-t*S*u-h*n*m+t*f*m)*D,e[14]=(g*o*s-a*S*s-g*n*c+t*S*c+a*n*m-t*o*m)*D,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,g=r*f,S=a*h,m=a*f,d=o*f,E=c*l,_=c*h,x=c*f,U=n.x,P=n.y,D=n.z;return s[0]=(1-(S+d))*U,s[1]=(p+x)*U,s[2]=(g-_)*U,s[3]=0,s[4]=(p-x)*P,s[5]=(1-(u+d))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(g+_)*D,s[9]=(m-E)*D,s[10]=(1-(u+S))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);let l=1/r,h=1/a,f=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=yn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,S;if(c)g=r/(a-r),S=a*r/(a-r);else if(o===yn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,S;if(c)g=1/(a-r),S=a/(a-r);else if(o===yn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new W,_n=new rt,Pf=new W(0,0,0),kf=new W(1,1,1),oi=new W,Zr=new W,tn=new W,Fc=new rt,Vc=new Zn,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Of=0,Xc=new W,os=new Zn,Vn=new rt,Jr=new W,Hs=new W,Gf=new W,Nf=new Zn,zc=new W(1,0,0),Hc=new W(0,1,0),Wc=new W(0,0,1),qc={type:"added"},Lf={type:"removed"},ls={type:"childadded",child:null},Qo={type:"childremoved",child:null},kt=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Tn,n=new Zn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Xe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Wc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Hs,Jr,this.up):Vn.lookAt(Jr,Hs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Vn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qc),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lf),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qc),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new W(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new W,Xn=new W,el=new W,zn=new W,cs=new W,hs=new W,Yc=new W,tl=new W,nl=new W,il=new W,sl=new xt,rl=new xt,al=new xt,hi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Xn.subVectors(n,t),el.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(Xn),c=vn.dot(el),l=Xn.dot(Xn),h=Xn.dot(el),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),al.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Xn.subVectors(e,t),vn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),vn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),tl.subVectors(e,n);let c=cs.dot(tl),l=hs.dot(tl);if(c<=0&&l<=0)return t.copy(n);nl.subVectors(e,s);let h=cs.dot(nl),f=hs.dot(nl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(cs,a);il.subVectors(e,r);let p=cs.dot(il),g=hs.dot(il);if(g>=0&&p<=g)return t.copy(r);let S=p*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(hs,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Yc.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(Yc,o);let d=1/(m+S+u);return a=S*d,o=u*d,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Yl(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ol(a,r,e+1/3),this.g=ol(a,r,e),this.b=ol(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=$h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return je.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Mt){je.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Kr);let n=Zs(li.h,Kr.h,t),s=Zs(li.s,Kr.s,t),r=Zs(li.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Fe;Fe.NAMES=$h;var Df=0,Jn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Pi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},An=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new W,$r=new ue,Ff=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ps(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var sr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vf=0,cn=new rt,ll=new kt,fs=new W,nn=new fn,Ws=new fn,Ut=new W,at=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zl(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(nn.min,Ws.min),nn.expandByPoint(Ut),Ut.addVectors(nn.max,Ws.max),nn.expandByPoint(Ut)):(nn.expandByPoint(Ws.min),nn.expandByPoint(Ws.max))}nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ut.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(e,l),Ut.add(fs)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<n.count;k++)o[k]=new W,c[k]=new W;let l=new W,h=new W,f=new W,u=new ue,p=new ue,g=new ue,S=new W,m=new W;function d(k,R,y){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,k),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,y),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(O),o[k].add(S),o[R].add(S),o[y].add(S),c[k].add(m),c[R].add(m),c[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let k=0,R=E.length;k<R;++k){let y=E[k],O=y.start,V=y.count;for(let X=O,Q=O+V;X<Q;X+=3)d(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let _=new W,x=new W,U=new W,P=new W;function D(k){U.fromBufferAttribute(s,k),P.copy(U);let R=o[k];_.copy(R),_.sub(U.multiplyScalar(U.dot(R))).normalize(),x.crossVectors(P,R);let O=x.dot(c[k])<0?-1:1;a.setXYZW(k,_.x,_.y,_.z,O)}for(let k=0,R=E.length;k<R;++k){let y=E[k],O=y.start,V=y.count;for(let X=O,Q=O+V;X<Q;X+=3)D(e.getX(X+0)),D(e.getX(X+1)),D(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,h=new W,f=new W;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new Et(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zc=new rt,wi=new nr,jr=new Gi,Jc=new W,Qr=new W,ea=new W,ta=new W,cl=new W,na=new W,Kc=new W,ia=new W,At=class extends kt{constructor(e=new at,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(cl.fromBufferAttribute(f,e),a?na.addScaledVector(cl,h):na.addScaledVector(cl.sub(t),h))}t.add(na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(jr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(jr,Jc)===null||wi.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&(Zc.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,U=_;x<U;x+=3){let P=o.getX(x),D=o.getX(x+1),k=o.getX(x+2);s=sa(this,d,e,n,l,h,f,P,D,k),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){let E=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=sa(this,a,e,n,l,h,f,E,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],d=a[m.materialIndex],E=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,U=_;x<U;x+=3){let P=x,D=x+1,k=x+2;s=sa(this,d,e,n,l,h,f,P,D,k),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let m=g,d=S;m<d;m+=3){let E=m,_=m+1,x=m+2;s=sa(this,a,e,n,l,h,f,E,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,a,o){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===qn,o),c===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Qr),i.getVertexPosition(c,ea),i.getVertexPosition(l,ta);let h=Xf(i,e,t,n,Qr,ea,ta,Kc);if(h){let f=new W;hi.getBarycoord(Kc,Qr,ea,ta,f),s&&(h.uv=hi.getInterpolatedAttribute(s,o,c,l,f,new ue)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,c,l,f,new ue)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,c,l,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new W,materialIndex:0};hi.getNormal(Qr,ea,ta,u.normal),h.face=u,h.barycoord=f}return h}var un=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function g(S,m,d,E,_,x,U,P,D,k,R){let y=x/D,O=U/k,V=x/2,X=U/2,Q=P/2,Z=D+1,$=k+1,K=0,H=0,fe=new W;for(let ce=0;ce<$;ce++){let _e=ce*O-X;for(let Te=0;Te<Z;Te++){let me=Te*y-V;fe[S]=me*E,fe[m]=_e*_,fe[d]=Q,l.push(fe.x,fe.y,fe.z),fe[S]=0,fe[m]=0,fe[d]=P>0?1:-1,h.push(fe.x,fe.y,fe.z),f.push(Te/D),f.push(1-ce/k),K+=1}}for(let ce=0;ce<k;ce++)for(let _e=0;_e<D;_e++){let Te=u+_e+Z*ce,me=u+_e+Z*(ce+1),C=u+(_e+1)+Z*(ce+1),b=u+(_e+1)+Z*ce;c.push(Te,me,b),c.push(me,C,b),H+=6}o.addGroup(p,H,R),p+=H,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function zf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var jh={clone:Wi,merge:Ft},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=new W,$c=new ue,jc=new ue,bt=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,$c,jc),t.subVectors(jc,$c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},us=-90,ds=1,ya=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bt(us,ds,e,t);s.layers=this.layers,this.add(s);let r=new bt(us,ds,e,t);r.layers=this.layers,this.add(r);let a=new bt(us,ds,e,t);a.layers=this.layers,this.add(a);let o=new bt(us,ds,e,t);o.layers=this.layers,this.add(o);let c=new bt(us,ds,e,t);c.layers=this.layers,this.add(c);let l=new bt(us,ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},or=class extends Jt{constructor(e=[],t=Xi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Qn});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=Mn),new ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Zt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),d=this._getHandJoint(l,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var di=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hl=new W,Yf=new W,Zf=new Xe,Un=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hl.subVectors(n,t).cross(Yf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zf.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Gi,Jf=new ue(.5,.5),ra=new W,ys=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],S=r[9],m=r[10],d=r[11],E=r[12],_=r[13],x=r[14],U=r[15];if(s[0].setComponents(l-a,p-h,d-g,U-E).normalize(),s[1].setComponents(l+a,p+h,d+g,U+E).normalize(),s[2].setComponents(l+o,p+f,d+S,U+_).normalize(),s[3].setComponents(l-o,p-f,d-S,U-_).normalize(),n)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,p-u,d-m,U-x).normalize();else if(s[4].setComponents(l-c,p-u,d-m,U-x).normalize(),t===yn)s[5].setComponents(l+c,p+u,d+m,U+x).normalize();else if(t===Qs)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Jf.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ta=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qc=new rt,vl=new nr,aa=new Gi,oa=new W,lr=class extends kt{constructor(e=new at,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Qc.copy(s).invert(),vl.copy(e.ray).applyMatrix4(Qc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,S=p;g<S;g++){let m=l.getX(g);oa.fromBufferAttribute(f,m),eh(oa,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,S=p;g<S;g++)oa.fromBufferAttribute(f,g),eh(oa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eh(i,e,t,n,s,r,a){let o=vl.distanceSqToPoint(i);if(o<t){let c=new W;vl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Kn=class extends Jt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cr=class extends Jt{constructor(e,t,n=xi,s,r,a,o=hn,c=hn,l,h=gs,f=1){if(h!==gs&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Dt=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,S=[],m=n/2,d=0;E(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function E(){let x=new W,U=new W,P=0,D=(t-e)/n;for(let k=0;k<=r;k++){let R=[],y=k/r,O=y*(t-e)+e;for(let V=0;V<=s;V++){let X=V/s,Q=X*c+o,Z=Math.sin(Q),$=Math.cos(Q);U.x=O*Z,U.y=-y*n+m,U.z=O*$,f.push(U.x,U.y,U.z),x.set(Z,D,$).normalize(),u.push(x.x,x.y,x.z),p.push(X,1-y),R.push(g++)}S.push(R)}for(let k=0;k<s;k++)for(let R=0;R<r;R++){let y=S[R][k],O=S[R+1][k],V=S[R+1][k+1],X=S[R][k+1];(e>0||R!==0)&&(h.push(y,O,X),P+=3),(t>0||R!==r-1)&&(h.push(O,V,X),P+=3)}l.addGroup(d,P,0),d+=P}function _(x){let U=g,P=new ue,D=new W,k=0,R=x===!0?e:t,y=x===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;let O=g;for(let V=0;V<=s;V++){let Q=V/s*c+o,Z=Math.cos(Q),$=Math.sin(Q);D.x=R*$,D.y=m*y,D.z=R*Z,f.push(D.x,D.y,D.z),u.push(0,y,0),P.x=Z*.5+.5,P.y=$*.5*y+.5,p.push(P.x,P.y),g++}for(let V=0;V<s;V++){let X=U+V,Q=O+V;x===!0?h.push(Q,Q+1,X):h.push(Q+1,Q,X),k+=3}l.addGroup(d,k,x===!0?1:2),d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],a=[],o=new W,c=new rt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ze(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ms=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends Ms{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var la=new W,fl=new Kl,ul=new Kl,dl=new Kl,pi=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),l=la);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),fl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,S,m),ul.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,S,m),dl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ul.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),dl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(fl.calc(c),ul.calc(c),dl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function th(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Kf(i,e){let t=1-i;return t*t*e}function $f(i,e){return 2*(1-i)*i*e}function jf(i,e){return i*i*e}function Js(i,e,t,n){return Kf(i,e)+$f(i,t)+jf(i,n)}function Qf(i,e){let t=1-i;return t*t*t*e}function eu(i,e){let t=1-i;return 3*t*t*i*e}function tu(i,e){return 3*(1-i)*i*i*e}function nu(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return Qf(i,e)+eu(i,t)+tu(i,n)+nu(i,s)}var fr=class extends rn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends rn{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y),Ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ur=class extends rn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends rn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends rn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends rn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y),Js(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(th(o,c.x,l.x,h.x,f.x),th(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:pi,CubicBezierCurve:fr,CubicBezierCurve3:ba,EllipseCurve:Ms,LineCurve:ur,LineCurve3:Ea,QuadraticBezierCurve:dr,QuadraticBezierCurve3:pr,SplineCurve:mr}),Ia=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ra[s.type]().fromJSON(s))}return this}},$t=class extends Ia{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ur(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new dr(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fr(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ms(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends $t{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $t().fromJSON(s))}return this}};function iu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=lu(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let p=i[u],g=i[u+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>f&&(f=g)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return gr(r,a,t,o,c,l,0),a}function Qh(i,e,t,n,s){let r;if(s===_u(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=nh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nh(a/n|0,i[a],i[a+1],r);return r&&Ts(r,r.next)&&(xr(r),r=r.next),r}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||St(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&du(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ru(i,n,s,r):su(i)){e.push(c.i,i.i,l.i),xr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=au(Ni(i),e),gr(i,e,t,n,s,r,2)):a===2&&ou(i,e,t,n,s,r):gr(Ni(i),e,t,n,s,r,1);break}}}function su(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&qs(s,o,r,c,a,l,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ru(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,c,l),g=Math.min(h,f,u),S=Math.max(o,c,l),m=Math.max(h,f,u),d=yl(p,g,e,t,n),E=yl(S,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=d&&x&&x.z<=E;){if(_.x>=p&&_.x<=S&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&qs(o,h,c,f,l,u,_.x,_.y)&&St(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&qs(o,h,c,f,l,u,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=S&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&qs(o,h,c,f,l,u,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=E;){if(x.x>=p&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&qs(o,h,c,f,l,u,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function au(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ts(n,s)&&t0(n,t,t.next,s)&&Sr(n,s)&&Sr(s,n)&&(e.push(n.i,t.i,s.i),xr(t),xr(t.next),t=i=s),t=t.next}while(t!==i);return Ni(t)}function ou(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gu(a,o)){let c=n0(a,o);a=Ni(a,a.next),c=Ni(c,c.next),gr(a,e,t,n,s,r,0),gr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lu(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Qh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(mu(l))}s.sort(cu);for(let r=0;r<s.length;r++)t=hu(s[r],t);return t}function cu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hu(i,e){let t=fu(i,e);if(!t)return e;let n=n0(t,i);return Ni(n,n.next),Ni(t,t.next)}function fu(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&e0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Sr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&uu(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function uu(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function du(i,e,t,n){let s=i;do s.z===0&&(s.z=yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pu(s)}function pu(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function e0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&e0(i,e,t,n,s,r,a,o)}function gu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Su(i,e)&&(Sr(i,e)&&Sr(e,i)&&xu(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Ts(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function t0(i,e,t,n){let s=ha(St(i,e,t)),r=ha(St(i,e,n)),a=ha(St(t,n,i)),o=ha(St(t,n,e));return!!(s!==r&&a!==o||s===0&&ca(i,t,e)||r===0&&ca(i,n,e)||a===0&&ca(t,i,n)||o===0&&ca(t,e,n))}function ca(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ha(i){return i>0?1:i<0?-1:0}function Su(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&t0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function xu(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function n0(i,e){let t=Ml(i.i,i.x,i.y),n=Ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nh(i,e,t,n){let s=Ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _u(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tl=class{static triangulate(e,t,n=2){return iu(e,t,n)}},sn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ih(e),sh(n,e);let a=e.length;t.forEach(ih);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,sh(n,t[c]);let o=Tl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ih(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $n=class i extends at{constructor(e=new Lt([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:vu,_,x=!1,U,P,D,k;d&&(_=d.getSpacedPoints(h),x=!0,u=!1,U=d.computeFrenetFrames(h,!1),P=new W,D=new W,k=new W),u||(m=0,p=0,g=0,S=0);let R=o.extractPoints(l),y=R.shape,O=R.holes;if(!sn.isClockWise(y)){y=y.reverse();for(let z=0,A=O.length;z<A;z++){let G=O[z];sn.isClockWise(G)&&(O[z]=G.reverse())}}function X(z){let G=10000000000000001e-36,F=z[0];for(let L=1;L<=z.length;L++){let I=L%z.length,ie=z[I],ge=ie.x-F.x,Ie=ie.y-F.y,N=ge*ge+Ie*Ie,M=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(F.x),Math.abs(F.y)),ee=G*M*M;if(N<=ee){z.splice(I,1),L--;continue}F=ie}}X(y),O.forEach(X);let Q=O.length,Z=y;for(let z=0;z<Q;z++){let A=O[z];y=y.concat(A)}function $(z,A,G){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(A,G)}let K=y.length;function H(z,A,G){let F,L,I,ie=z.x-A.x,ge=z.y-A.y,Ie=G.x-z.x,N=G.y-z.y,M=ie*ie+ge*ge,ee=ie*N-ge*Ie;if(Math.abs(ee)>Number.EPSILON){let se=Math.sqrt(M),pe=Math.sqrt(Ie*Ie+N*N),le=A.x-ge/se,Ue=A.y+ie/se,ye=G.x-N/pe,Be=G.y+Ie/pe,Pe=((ye-le)*N-(Be-Ue)*Ie)/(ie*N-ge*Ie);F=le+ie*Pe-z.x,L=Ue+ge*Pe-z.y;let Se=F*F+L*L;if(Se<=2)return new ue(F,L);I=Math.sqrt(Se/2)}else{let se=!1;ie>Number.EPSILON?Ie>Number.EPSILON&&(se=!0):ie<-Number.EPSILON?Ie<-Number.EPSILON&&(se=!0):Math.sign(ge)===Math.sign(N)&&(se=!0),se?(F=-ge,L=ie,I=Math.sqrt(M)):(F=ie,L=ge,I=Math.sqrt(M/2))}return new ue(F/I,L/I)}let fe=[];for(let z=0,A=Z.length,G=A-1,F=z+1;z<A;z++,G++,F++)G===A&&(G=0),F===A&&(F=0),fe[z]=H(Z[z],Z[G],Z[F]);let ce=[],_e,Te=fe.concat();for(let z=0,A=Q;z<A;z++){let G=O[z];_e=[];for(let F=0,L=G.length,I=L-1,ie=F+1;F<L;F++,I++,ie++)I===L&&(I=0),ie===L&&(ie=0),_e[F]=H(G[F],G[I],G[ie]);ce.push(_e),Te=Te.concat(_e)}let me;if(m===0)me=sn.triangulateShape(Z,O);else{let z=[],A=[];for(let G=0;G<m;G++){let F=G/m,L=p*Math.cos(F*Math.PI/2),I=g*Math.sin(F*Math.PI/2)+S;for(let ie=0,ge=Z.length;ie<ge;ie++){let Ie=$(Z[ie],fe[ie],I);re(Ie.x,Ie.y,-L),F===0&&z.push(Ie)}for(let ie=0,ge=Q;ie<ge;ie++){let Ie=O[ie];_e=ce[ie];let N=[];for(let M=0,ee=Ie.length;M<ee;M++){let se=$(Ie[M],_e[M],I);re(se.x,se.y,-L),F===0&&N.push(se)}F===0&&A.push(N)}}me=sn.triangulateShape(z,A)}let C=me.length,b=g+S;for(let z=0;z<K;z++){let A=u?$(y[z],Te[z],b):y[z];x?(D.copy(U.normals[0]).multiplyScalar(A.x),P.copy(U.binormals[0]).multiplyScalar(A.y),k.copy(_[0]).add(D).add(P),re(k.x,k.y,k.z)):re(A.x,A.y,0)}for(let z=1;z<=h;z++)for(let A=0;A<K;A++){let G=u?$(y[A],Te[A],b):y[A];x?(D.copy(U.normals[z]).multiplyScalar(G.x),P.copy(U.binormals[z]).multiplyScalar(G.y),k.copy(_[z]).add(D).add(P),re(k.x,k.y,k.z)):re(G.x,G.y,f/h*z)}for(let z=m-1;z>=0;z--){let A=z/m,G=p*Math.cos(A*Math.PI/2),F=g*Math.sin(A*Math.PI/2)+S;for(let L=0,I=Z.length;L<I;L++){let ie=$(Z[L],fe[L],F);re(ie.x,ie.y,f+G)}for(let L=0,I=O.length;L<I;L++){let ie=O[L];_e=ce[L];for(let ge=0,Ie=ie.length;ge<Ie;ge++){let N=$(ie[ge],_e[ge],F);x?re(N.x,N.y+_[h-1].y,_[h-1].x+G):re(N.x,N.y,f+G)}}}v(),T();function v(){let z=s.length/3;if(u){let A=0,G=K*A;for(let F=0;F<C;F++){let L=me[F];Y(L[2]+G,L[1]+G,L[0]+G)}A=h+m*2,G=K*A;for(let F=0;F<C;F++){let L=me[F];Y(L[0]+G,L[1]+G,L[2]+G)}}else{for(let A=0;A<C;A++){let G=me[A];Y(G[2],G[1],G[0])}for(let A=0;A<C;A++){let G=me[A];Y(G[0]+K*h,G[1]+K*h,G[2]+K*h)}}n.addGroup(z,s.length/3-z,0)}function T(){let z=s.length/3,A=0;q(Z,A),A+=Z.length;for(let G=0,F=O.length;G<F;G++){let L=O[G];q(L,A),A+=L.length}n.addGroup(z,s.length/3-z,1)}function q(z,A){let G=z.length;for(;--G>=0;){let F=G,L=G-1;L<0&&(L=z.length-1);for(let I=0,ie=h+m*2;I<ie;I++){let ge=K*I,Ie=K*(I+1),N=A+F+ge,M=A+L+ge,ee=A+L+Ie,se=A+F+Ie;j(N,M,ee,se)}}}function re(z,A,G){c.push(z),c.push(A),c.push(G)}function Y(z,A,G){he(z),he(A),he(G);let F=s.length/3,L=E.generateTopUV(n,s,F-3,F-2,F-1);w(L[0]),w(L[1]),w(L[2])}function j(z,A,G,F){he(z),he(A),he(F),he(A),he(G),he(F);let L=s.length/3,I=E.generateSideWallUV(n,s,L-6,L-3,L-2,L-1);w(I[0]),w(I[1]),w(I[3]),w(I[1]),w(I[2]),w(I[3])}function he(z){s.push(c[z*3+0]),s.push(c[z*3+1]),s.push(c[z*3+2])}function w(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yu(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ra[s.type]().fromJSON(s)),new i(n,e.options)}},vu={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-f),new ue(u,1-g),new ue(S,1-d)]:[new ue(o,1-c),new ue(h,1-f),new ue(p,1-g),new ue(m,1-d)]}};function yu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,p=[],g=[],S=[],m=[];for(let d=0;d<h;d++){let E=d*u-a;for(let _=0;_<l;_++){let x=_*f-r;g.push(x,-E,0),S.push(0,0,1),m.push(_/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<o;E++){let _=E+l*d,x=E+l*(d+1),U=E+1+l*(d+1),P=E+1+l*d;p.push(_,x,P),p.push(x,U,P)}this.setIndex(p),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class i extends at{constructor(e=new Lt([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function l(h){let f=s.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;sn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let E=g[m];sn.isClockWise(E)===!0&&(g[m]=E.reverse())}let S=sn.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let E=g[m];p=p.concat(E)}for(let m=0,d=p.length;m<d;m++){let E=p[m];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let m=0,d=S.length;m<d;m++){let E=S[m],_=E[0]+f,x=E[1]+f,U=E[2]+f;n.push(_,x,U),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mu(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Mu(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var vr=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new W,f=new W,u=new W;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let S=g/s*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let S=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,E=(s+1)*p+g;a.push(S,m,E),a.push(m,d,E)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Li=class i extends at{constructor(e=new pr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,c=new W,l=new ue,h=new W,f=[],u=[],p=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function S(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),E(),d()}function m(_){h=e.getPointAt(_/t,h);let x=a.normals[_],U=a.binormals[_];for(let P=0;P<=s;P++){let D=P/s*Math.PI*2,k=Math.sin(D),R=-Math.cos(D);c.x=R*x.x+k*U.x,c.y=R*x.y+k*U.y,c.z=R*x.z+k*U.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function d(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let U=(s+1)*(_-1)+(x-1),P=(s+1)*_+(x-1),D=(s+1)*_+x,k=(s+1)*(_-1)+x;g.push(U,P,k),g.push(P,D,k)}}function E(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ra[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yr=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ca=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=e,o=2*t-n;break;case Sl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gl:a=e,c=2*n-t;break;case Sl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,d=-u*m+2*u*S-u*g,E=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*g+1,_=(-1-p)*m+(1.5+p)*S+.5*g,x=p*m-p*S;for(let U=0;U!==o;++U)r[U]=d*a[h+U]+E*a[l+U]+_*a[c+U]+x*a[f+U];return r}},Ba=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Pa=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Tu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let S=t[f+g];if(S!==t[u+g]||S!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Sa;var mi=class extends an{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=$s;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var Oa=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="number";var Ga=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mr=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends an{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=$s;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="vector";var Al={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},La=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},i0=new La,Fi=class{constructor(e){this.manager=e!==void 0?e:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hn={},bl=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Al.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:s});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Hn[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,S=0,m=new ReadableStream({start(d){E();function E(){f.read().then(({done:_,value:x})=>{if(_)d.close();else{S+=x.byteLength;let U=new ProgressEvent("progress",{lengthComputable:g,loaded:S,total:p});for(let P=0,D=h.length;P<D;P++){let k=h[P];k.onProgress&&k.onProgress(U)}d.enqueue(x),E()}},_=>{d.error(_)})}}});return new Response(m)}else throw new bl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Al.add(`file:${e}`,l);let h=Hn[e];delete Hn[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Hn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Hn[e];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vi=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pl=new rt,rh=new W,ah=new W,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var br=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends El{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Da=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $l="\\[\\]\\.:\\/",Au=new RegExp("["+$l+"]","g"),jl="[^"+$l+"]",bu="[^"+$l.replace("\\.","")+"]",Eu=/((?:WC+[\/:])*)/.source.replace("WC",jl),Ru=/(WCOD+)?/.source.replace("WCOD",bu),Iu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Cu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),wu=new RegExp("^"+Eu+Ru+Iu+Cu+"$"),Uu=["material","materials","bones","map"],Il=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Au,"")}static parseTrackName(e){let t=wu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Il;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);var oh=new ue,Er=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var En=class{constructor(){this.type="ShapePath",this.color=new Fe,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new $t,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(d){let E=[];for(let _=0,x=d.length;_<x;_++){let U=d[_],P=new Lt;P.curves=U.curves,E.push(P)}return E}function n(d,E){let _=E.length,x=!1;for(let U=_-1,P=0;P<_;U=P++){let D=E[U],k=E[P],R=k.x-D.x,y=k.y-D.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(D=E[P],R=-R,k=E[U],y=-y),d.y<D.y||d.y>k.y)continue;if(d.y===D.y){if(d.x===D.x)return!0}else{let O=y*(d.x-D.x)-R*(d.y-D.y);if(O===0)return!0;if(O<0)continue;x=!x}}else{if(d.y!==D.y)continue;if(k.x<=d.x&&d.x<=D.x||D.x<=d.x&&d.x<=k.x)return!0}}return x}let s=sn.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c,l=[];if(r.length===1)return o=r[0],c=new Lt,c.curves=o.curves,l.push(c),l;let h=!s(r[0].getPoints());h=e?!h:h;let f=[],u=[],p=[],g=0,S;u[g]=void 0,p[g]=[];for(let d=0,E=r.length;d<E;d++)o=r[d],S=o.getPoints(),a=s(S),a=e?!a:a,a?(!h&&u[g]&&g++,u[g]={s:new Lt,p:S},u[g].s.curves=o.curves,h&&g++,p[g]=[]):p[g].push({h:o,p:S[0]});if(!u[0])return t(r);if(u.length>1){let d=!1,E=0;for(let _=0,x=u.length;_<x;_++)f[_]=[];for(let _=0,x=u.length;_<x;_++){let U=p[_];for(let P=0;P<U.length;P++){let D=U[P],k=!0;for(let R=0;R<u.length;R++)n(D.p,u[R].p)&&(_!==R&&E++,k?(k=!1,f[R].push(D)):d=!0);k&&f[_].push(D)}}E>0&&d===!1&&(p=f)}let m;for(let d=0,E=u.length;d<E;d++){c=u[d].s,l.push(c),m=p[d];for(let _=0,x=m.length;_<x;_++)c.holes.push(m[_].h)}return l}};function Ql(i,e,t,n){let s=Bu(n);switch(t){case Fl:return i*e;case Xl:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case eo:return i*e*2/s.components*s.byteLength;case Vl:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case to:return i*e*4/s.components*s.byteLength;case Cr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(e,8)/4;case no:case so:return Math.max(i,8)*Math.max(e,8)/2;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ao:case bo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ro:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bu(i){switch(i){case Rn:case Gl:return{byteLength:1,components:1};case As:case Nl:case bs:return{byteLength:2,components:1};case $a:case ja:return{byteLength:2,components:4};case xi:case Ka:case On:return{byteLength:4,components:1};case Ll:case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function R0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fu(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],S=f[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,f[u]=S)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let S=f[p];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yu=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ed=`#ifdef USE_IRIDESCENCE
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
#endif`,td=`#ifdef USE_BUMPMAP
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ud=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Pd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Dd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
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
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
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
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
}`,Wp=`uniform samplerCube tCube;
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,o1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,u1=`#define TOON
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
}`,d1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,S1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,x1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Vu,alphahash_pars_fragment:Xu,alphamap_fragment:zu,alphamap_pars_fragment:Hu,alphatest_fragment:Wu,alphatest_pars_fragment:qu,aomap_fragment:Yu,aomap_pars_fragment:Zu,batching_pars_vertex:Ju,batching_vertex:Ku,begin_vertex:$u,beginnormal_vertex:ju,bsdfs:Qu,iridescence_fragment:ed,bumpmap_pars_fragment:td,clipping_planes_fragment:nd,clipping_planes_pars_fragment:id,clipping_planes_pars_vertex:sd,clipping_planes_vertex:rd,color_fragment:ad,color_pars_fragment:od,color_pars_vertex:ld,color_vertex:cd,common:hd,cube_uv_reflection_fragment:fd,defaultnormal_vertex:ud,displacementmap_pars_vertex:dd,displacementmap_vertex:pd,emissivemap_fragment:md,emissivemap_pars_fragment:gd,colorspace_fragment:Sd,colorspace_pars_fragment:xd,envmap_fragment:_d,envmap_common_pars_fragment:vd,envmap_pars_fragment:yd,envmap_pars_vertex:Md,envmap_physical_pars_fragment:Pd,envmap_vertex:Td,fog_vertex:Ad,fog_pars_vertex:bd,fog_fragment:Ed,fog_pars_fragment:Rd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Cd,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Ud,lights_pars_begin:Bd,lights_toon_fragment:kd,lights_toon_pars_fragment:Od,lights_phong_fragment:Gd,lights_phong_pars_fragment:Nd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Dd,lights_fragment_begin:Fd,lights_fragment_maps:Vd,lights_fragment_end:Xd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Hd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:qd,map_fragment:Yd,map_pars_fragment:Zd,map_particle_fragment:Jd,map_particle_pars_fragment:Kd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:jd,morphinstance_vertex:Qd,morphcolor_vertex:ep,morphnormal_vertex:tp,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:ap,normal_pars_vertex:op,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:gp,project_vertex:Sp,dithering_fragment:xp,dithering_pars_fragment:_p,roughnessmap_fragment:vp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ap,shadowmask_pars_fragment:bp,skinbase_vertex:Ep,skinning_pars_vertex:Rp,skinning_vertex:Ip,skinnormal_vertex:Cp,specularmap_fragment:wp,specularmap_pars_fragment:Up,tonemapping_fragment:Bp,tonemapping_pars_fragment:Pp,transmission_fragment:kp,transmission_pars_fragment:Op,uv_pars_fragment:Gp,uv_pars_vertex:Np,uv_vertex:Lp,worldpos_vertex:Dp,background_vert:Fp,background_frag:Vp,backgroundCube_vert:Xp,backgroundCube_frag:zp,cube_vert:Hp,cube_frag:Wp,depth_vert:qp,depth_frag:Yp,distanceRGBA_vert:Zp,distanceRGBA_frag:Jp,equirect_vert:Kp,equirect_frag:$p,linedashed_vert:jp,linedashed_frag:Qp,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:a1,meshnormal_frag:o1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:h1,meshphysical_frag:f1,meshtoon_vert:u1,meshtoon_frag:d1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:S1,sprite_vert:x1,sprite_frag:_1},be={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Gn={basic:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ft([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ft([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ft([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ft([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ft([be.points,be.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ft([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ft([be.common,be.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ft([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ft([be.sprite,be.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ft([be.common,be.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ft([be.lights,be.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Gn.physical={uniforms:Ft([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Uo={r:0,b:0,g:0},qi=new Tn,v1=new rt;function y1(i,e,t,n,s,r,a){let o=new Fe(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function S(_){let x=!1,U=g(_);U===null?d(o,c):U&&U.isColor&&(d(U,1),x=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let U=g(x);U&&(U.isCubeTexture||U.mapping===Rr)?(h===void 0&&(h=new At(new un(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Wi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,D,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(x.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(qi)),h.material.toneMapped=je.getTransfer(U.colorSpace)!==tt,(f!==U||u!==U.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=U,u=U.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(l===void 0&&(l=new At(new bn(2,2),new Kt({name:"BackgroundMaterial",uniforms:Wi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=U,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=je.getTransfer(U.colorSpace)!==tt,U.matrixAutoUpdate===!0&&U.updateMatrix(),l.material.uniforms.uvTransform.value.copy(U.matrix),(f!==U||u!==U.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=U,u=U.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(Uo,Jl(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,x,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(o,c)},render:S,addToRenderList:m,dispose:E}}function M1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,O,V,X,Q){let Z=!1,$=f(X,V,O);r!==$&&(r=$,l(r.object)),Z=p(y,X,V,Q),Z&&g(y,X,V,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(y,O,V,X),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,O,V){let X=V.wireframe===!0,Q=n[y.id];Q===void 0&&(Q={},n[y.id]=Q);let Z=Q[O.id];Z===void 0&&(Z={},Q[O.id]=Z);let $=Z[X];return $===void 0&&($=u(c()),Z[X]=$),$}function u(y){let O=[],V=[],X=[];for(let Q=0;Q<t;Q++)O[Q]=0,V[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:X,object:y,attributes:{},index:null}}function p(y,O,V,X){let Q=r.attributes,Z=O.attributes,$=0,K=V.getAttributes();for(let H in K)if(K[H].location>=0){let ce=Q[H],_e=Z[H];if(_e===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),ce===void 0||ce.attribute!==_e||_e&&ce.data!==_e.data)return!0;$++}return r.attributesNum!==$||r.index!==X}function g(y,O,V,X){let Q={},Z=O.attributes,$=0,K=V.getAttributes();for(let H in K)if(K[H].location>=0){let ce=Z[H];ce===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor));let _e={};_e.attribute=ce,ce&&ce.data&&(_e.data=ce.data),Q[H]=_e,$++}r.attributes=Q,r.attributesNum=$,r.index=X}function S(){let y=r.newAttributes;for(let O=0,V=y.length;O<V;O++)y[O]=0}function m(y){d(y,0)}function d(y,O){let V=r.newAttributes,X=r.enabledAttributes,Q=r.attributeDivisors;V[y]=1,X[y]===0&&(i.enableVertexAttribArray(y),X[y]=1),Q[y]!==O&&(i.vertexAttribDivisor(y,O),Q[y]=O)}function E(){let y=r.newAttributes,O=r.enabledAttributes;for(let V=0,X=O.length;V<X;V++)O[V]!==y[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function _(y,O,V,X,Q,Z,$){$===!0?i.vertexAttribIPointer(y,O,V,Q,Z):i.vertexAttribPointer(y,O,V,X,Q,Z)}function x(y,O,V,X){S();let Q=X.attributes,Z=V.getAttributes(),$=O.defaultAttributeValues;for(let K in Z){let H=Z[K];if(H.location>=0){let fe=Q[K];if(fe===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor)),fe!==void 0){let ce=fe.normalized,_e=fe.itemSize,Te=e.get(fe);if(Te===void 0)continue;let me=Te.buffer,C=Te.type,b=Te.bytesPerElement,v=C===i.INT||C===i.UNSIGNED_INT||fe.gpuType===Ka;if(fe.isInterleavedBufferAttribute){let T=fe.data,q=T.stride,re=fe.offset;if(T.isInstancedInterleavedBuffer){for(let Y=0;Y<H.locationSize;Y++)d(H.location+Y,T.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let Y=0;Y<H.locationSize;Y++)m(H.location+Y);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Y=0;Y<H.locationSize;Y++)_(H.location+Y,_e/H.locationSize,C,ce,q*b,(re+_e/H.locationSize*Y)*b,v)}else{if(fe.isInstancedBufferAttribute){for(let T=0;T<H.locationSize;T++)d(H.location+T,fe.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let T=0;T<H.locationSize;T++)m(H.location+T);i.bindBuffer(i.ARRAY_BUFFER,me);for(let T=0;T<H.locationSize;T++)_(H.location+T,_e/H.locationSize,C,ce,_e*b,_e/H.locationSize*T*b,v)}}else if($!==void 0){let ce=$[K];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(H.location,ce);break;case 3:i.vertexAttrib3fv(H.location,ce);break;case 4:i.vertexAttrib4fv(H.location,ce);break;default:i.vertexAttrib1fv(H.location,ce)}}}}E()}function U(){k();for(let y in n){let O=n[y];for(let V in O){let X=O[V];for(let Q in X)h(X[Q].object),delete X[Q];delete O[V]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;let O=n[y.id];for(let V in O){let X=O[V];for(let Q in X)h(X[Q].object),delete X[Q];delete O[V]}delete n[y.id]}function D(y){for(let O in n){let V=n[O];if(V[y.id]===void 0)continue;let X=V[y.id];for(let Q in X)h(X[Q].object),delete X[Q];delete V[y.id]}}function k(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:R,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function T1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let S=0;S<f;S++)g+=h[S]*u[S];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function A1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==dn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let k=D===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Rn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==On&&!k)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:U,maxSamples:P}}function b1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Un,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,_=E*4,x=d.clippingState||null;c.value=x,x=h(g,u,_,p);for(let U=0;U!==_;++U)x[U]=t[U];d.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=c.value,g!==!0||m===null){let d=p+S*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==S;++_,x+=4)a.copy(f[_]).applyMatrix4(E,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function E1(i){let e=new WeakMap;function t(a,o){return o===Ya?a.mapping=Xi:o===Za&&(a.mapping=zi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ya||o===Za)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ma(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Cs=4,s0=[.125,.215,.35,.446,.526,.582],Ji=20,ec=new br,r0=new Fe,tc=null,nc=0,ic=0,sc=!1,Zi=(1+Math.sqrt(5))/2,Is=1/Zi,a0=[new W(-Zi,Is,0),new W(Zi,Is,0),new W(-Is,0,Zi),new W(Is,0,Zi),new W(0,Zi,-Is),new W(0,Zi,Is),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],R1=new W,ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=R1}=r;tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:bs,format:dn,colorSpace:Oi,depthBuffer:!1},s=o0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(r)),this._blurMaterial=C1(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,s,r){let c=new bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(r0),f.toneMapping=ei,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let S=new An({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new At(new un,S),d=!1,E=e.background;E?E.isColor&&(S.color.copy(E),e.background=null,d=!0):(S.color.copy(r0),d=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let U=this._cubeSize;Bo(s,x*U,_>2?U:0,U,U),f.setRenderTarget(s),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xi||e.mapping===zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=l0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Bo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=a0[(s-r-1)%a0.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new At(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ji-1),S=r/g,m=isFinite(r)?1+Math.floor(h*S):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let d=[],E=0;for(let D=0;D<Ji;++D){let k=D/S,R=Math.exp(-k*k/2);d.push(R),D===0?E+=R:D<m&&(E+=2*R)}for(let D=0;D<d.length;D++)d[D]=d[D]/E;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let x=this._sizeLods[s],U=3*x*(s>_-Cs?s-_+Cs:0),P=4*(this._cubeSize-x);Bo(t,U,P,3*x,2*x),c.setRenderTarget(t),c.render(f,ec)}};function I1(i){let e=[],t=[],n=[],s=i,r=i-Cs+1+s0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Cs?c=s0[a-i+Cs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,S=3,m=2,d=1,E=new Float32Array(S*g*p),_=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let P=0;P<p;P++){let D=P%3*2/3-1,k=P>2?0:-1,R=[D,k,0,D+2/3,k,0,D+2/3,k+1,0,D,k,0,D+2/3,k+1,0,D,k+1,0];E.set(R,S*g*P),_.set(u,m*g*P);let y=[P,P,P,P,P,P];x.set(y,d*g*P)}let U=new at;U.setAttribute("position",new Et(E,S)),U.setAttribute("uv",new Et(_,m)),U.setAttribute("faceIndex",new Et(x,d)),e.push(U),s>Cs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function o0(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function C1(i,e,t){let n=new Float32Array(Ji),s=new W(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function l0(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function c0(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ya||c===Za,h=c===Xi||c===zi;if(l||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new ko(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new ko(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function U1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B1(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,g=f.attributes.position,S=0;if(p!==null){let E=p.array;S=p.version;for(let _=0,x=E.length;_<x;_+=3){let U=E[_+0],P=E[_+1],D=E[_+2];u.push(U,P,P,D,D,U)}}else if(g!==void 0){let E=g.array;S=g.version;for(let _=0,x=E.length/3-1;_<x;_+=3){let U=_+0,P=_+1,D=_+2;u.push(U,P,P,D,D,U)}}else return;let m=new(Zl(u)?rr:sr)(u,1);m.version=S;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function P1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(u,p,g,S){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],S[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,S,0,g);let d=0;for(let E=0;E<g;E++)d+=p[E]*S[E];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function k1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O1(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),S===!0&&(_=3);let x=o.attributes.position.count*_,U=1;x>e.maxTextureSize&&(U=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let P=new Float32Array(x*U*4*f),D=new tr(P,x,U,f);D.type=On,D.needsUpdate=!0;let k=_*4;for(let y=0;y<f;y++){let O=m[y],V=d[y],X=E[y],Q=x*U*4*y;for(let Z=0;Z<O.count;Z++){let $=Z*k;p===!0&&(s.fromBufferAttribute(O,Z),P[Q+$+0]=s.x,P[Q+$+1]=s.y,P[Q+$+2]=s.z,P[Q+$+3]=0),g===!0&&(s.fromBufferAttribute(V,Z),P[Q+$+4]=s.x,P[Q+$+5]=s.y,P[Q+$+6]=s.z,P[Q+$+7]=0),S===!0&&(s.fromBufferAttribute(X,Z),P[Q+$+8]=s.x,P[Q+$+9]=s.y,P[Q+$+10]=s.z,P[Q+$+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:D,size:new ue(x,U)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function G1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var I0=new Jt,h0=new cr(1,1),C0=new tr,w0=new va,U0=new or,f0=[],u0=[],d0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=f0[s];if(r===void 0&&(r=new Float32Array(s),f0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oo(i,e){let t=u0[e];t===void 0&&(t=new Int32Array(e),u0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function V1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;m0.set(n),i.uniformMatrix2fv(this.addr,!1,m0),It(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;p0.set(n),i.uniformMatrix3fv(this.addr,!1,p0),It(t,n)}}function z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;d0.set(n),i.uniformMatrix4fv(this.addr,!1,d0),It(t,n)}}function H1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function j1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(h0.compareFunction=Wl,r=h0):r=I0,t.setTexture2D(e||r,s)}function Q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||w0,s)}function em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||U0,s)}function tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||C0,s)}function nm(i){switch(i){case 5126:return N1;case 35664:return L1;case 35665:return D1;case 35666:return F1;case 35674:return V1;case 35675:return X1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return W1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return Z1;case 36294:return J1;case 36295:return K1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return tm}}function im(i,e){i.uniform1fv(this.addr,e)}function sm(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function rm(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function am(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function om(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lm(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cm(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hm(i,e){i.uniform1iv(this.addr,e)}function fm(i,e){i.uniform2iv(this.addr,e)}function um(i,e){i.uniform3iv(this.addr,e)}function dm(i,e){i.uniform4iv(this.addr,e)}function pm(i,e){i.uniform1uiv(this.addr,e)}function mm(i,e){i.uniform2uiv(this.addr,e)}function gm(i,e){i.uniform3uiv(this.addr,e)}function Sm(i,e){i.uniform4uiv(this.addr,e)}function xm(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||I0,r[a])}function _m(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||w0,r[a])}function vm(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||U0,r[a])}function ym(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||C0,r[a])}function Mm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return am;case 35674:return om;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return fm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return ym}}var ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nm(t.type)}},oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mm(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function g0(i,e){i.seq.push(e),i.map[e.id]=e}function Tm(i,e,t){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),a=rc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){g0(t,l===void 0?new ac(o,i,e):new oc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new lc(o),g0(t,f)),t=f}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Tm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function S0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Am=37297,bm=0;function Em(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var x0=new Xe;function Rm(i){je._getMatrix(x0,je.workingColorSpace,i);let e=`mat3( ${x0.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Em(i.getShaderSource(e),o)}else return r}function Im(i,e){let t=Rm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cm(i,e){let t;switch(e){case Uh:t="Linear";break;case Bh:t="Reinhard";break;case Ph:t="Cineon";break;case kh:t="ACESFilmic";break;case Gh:t="AgX";break;case Nh:t="Neutral";break;case Oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Po=new W;function wm(){je.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Bm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kr(i){return i!==""}function v0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function y0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var km=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(km,Gm)}var Om=new Map;function Gm(i,e){let t=Ye[e];if(t===void 0){let n=Om.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cc(t)}var Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(Nm,Lm)}function Lm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Dm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case zi:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zi&&(e="ENVMAP_MODE_REFRACTION"),e}function Xm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ch:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function zm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Dm(t),l=Fm(t),h=Vm(t),f=Xm(t),u=zm(t),p=Um(t),g=Bm(r),S=s.createProgram(),m,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),d.length>0&&(d+=`
`)):(m=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),d=[T0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ei?Cm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Im("linearToOutputTexel",t.outputColorSpace),wm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=cc(a),a=v0(a,t),a=y0(a,t),o=cc(o),o=v0(o,t),o=y0(o,t),a=M0(a),o=M0(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=E+m+a,x=E+d+o,U=S0(s,s.VERTEX_SHADER,_),P=S0(s,s.FRAGMENT_SHADER,x);s.attachShader(S,U),s.attachShader(S,P),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function D(O){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(S)||"",X=s.getShaderInfoLog(U)||"",Q=s.getShaderInfoLog(P)||"",Z=V.trim(),$=X.trim(),K=Q.trim(),H=!0,fe=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,U,P);else{let ce=_0(s,U,"vertex"),_e=_0(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+ce+`
`+_e)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):($===""||K==="")&&(fe=!1);fe&&(O.diagnostics={runnable:H,programLog:Z,vertexShader:{log:$,prefix:m},fragmentShader:{log:K,prefix:d}})}s.deleteShader(U),s.deleteShader(P),k=new ws(s,S),R=Pm(s,S)}let k;this.getUniforms=function(){return k===void 0&&D(this),k};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(S,Am)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=U,this.fragmentShader=P,this}var Wm=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=Wm++,this.code=e,this.usedTimes=0}};function qm(i,e,t,n,s,r,a){let o=new ir,c=new hc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(R){return l.add(R),R===0?"uv":`uv${R}`}function m(R,y,O,V,X){let Q=V.fog,Z=X.geometry,$=R.isMeshStandardMaterial?V.environment:null,K=(R.isMeshStandardMaterial?t:e).get(R.envMap||$),H=K&&K.mapping===Rr?K.image.height:null,fe=g[R.type];R.precision!==null&&(p=s.getMaxPrecision(R.precision),p!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",p,"instead."));let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=ce!==void 0?ce.length:0,Te=0;Z.morphAttributes.position!==void 0&&(Te=1),Z.morphAttributes.normal!==void 0&&(Te=2),Z.morphAttributes.color!==void 0&&(Te=3);let me,C,b,v;if(fe){let et=Gn[fe];me=et.vertexShader,C=et.fragmentShader}else me=R.vertexShader,C=R.fragmentShader,c.update(R),b=c.getVertexShaderID(R),v=c.getFragmentShaderID(R);let T=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),re=X.isInstancedMesh===!0,Y=X.isBatchedMesh===!0,j=!!R.map,he=!!R.matcap,w=!!K,z=!!R.aoMap,A=!!R.lightMap,G=!!R.bumpMap,F=!!R.normalMap,L=!!R.displacementMap,I=!!R.emissiveMap,ie=!!R.metalnessMap,ge=!!R.roughnessMap,Ie=R.anisotropy>0,N=R.clearcoat>0,M=R.dispersion>0,ee=R.iridescence>0,se=R.sheen>0,pe=R.transmission>0,le=Ie&&!!R.anisotropyMap,Ue=N&&!!R.clearcoatMap,ye=N&&!!R.clearcoatNormalMap,Be=N&&!!R.clearcoatRoughnessMap,Pe=ee&&!!R.iridescenceMap,Se=ee&&!!R.iridescenceThicknessMap,Ee=se&&!!R.sheenColorMap,ze=se&&!!R.sheenRoughnessMap,Ne=!!R.specularMap,Re=!!R.specularColorMap,qe=!!R.specularIntensityMap,J=pe&&!!R.transmissionMap,Me=pe&&!!R.thicknessMap,Ae=!!R.gradientMap,ke=!!R.alphaMap,xe=R.alphaTest>0,de=!!R.alphaHash,Ge=!!R.extensions,We=ei;R.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(We=i.toneMapping);let st={shaderID:fe,shaderType:R.type,shaderName:R.name,vertexShader:me,fragmentShader:C,defines:R.defines,customVertexShaderID:b,customFragmentShaderID:v,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:p,batching:Y,batchingColor:Y&&X._colorsTexture!==null,instancing:re,instancingColor:re&&X.instanceColor!==null,instancingMorph:re&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:T===null?i.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Oi,alphaToCoverage:!!R.alphaToCoverage,map:j,matcap:he,envMap:w,envMapMode:w&&K.mapping,envMapCubeUVHeight:H,aoMap:z,lightMap:A,bumpMap:G,normalMap:F,displacementMap:u&&L,emissiveMap:I,normalMapObjectSpace:F&&R.normalMapType===Vh,normalMapTangentSpace:F&&R.normalMapType===Hl,metalnessMap:ie,roughnessMap:ge,anisotropy:Ie,anisotropyMap:le,clearcoat:N,clearcoatMap:Ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Be,dispersion:M,iridescence:ee,iridescenceMap:Pe,iridescenceThicknessMap:Se,sheen:se,sheenColorMap:Ee,sheenRoughnessMap:ze,specularMap:Ne,specularColorMap:Re,specularIntensityMap:qe,transmission:pe,transmissionMap:J,thicknessMap:Me,gradientMap:Ae,opaque:R.transparent===!1&&R.blending===Pi&&R.alphaToCoverage===!1,alphaMap:ke,alphaTest:xe,alphaHash:de,combine:R.combine,mapUv:j&&S(R.map.channel),aoMapUv:z&&S(R.aoMap.channel),lightMapUv:A&&S(R.lightMap.channel),bumpMapUv:G&&S(R.bumpMap.channel),normalMapUv:F&&S(R.normalMap.channel),displacementMapUv:L&&S(R.displacementMap.channel),emissiveMapUv:I&&S(R.emissiveMap.channel),metalnessMapUv:ie&&S(R.metalnessMap.channel),roughnessMapUv:ge&&S(R.roughnessMap.channel),anisotropyMapUv:le&&S(R.anisotropyMap.channel),clearcoatMapUv:Ue&&S(R.clearcoatMap.channel),clearcoatNormalMapUv:ye&&S(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&S(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&S(R.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&S(R.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&S(R.sheenColorMap.channel),sheenRoughnessMapUv:ze&&S(R.sheenRoughnessMap.channel),specularMapUv:Ne&&S(R.specularMap.channel),specularColorMapUv:Re&&S(R.specularColorMap.channel),specularIntensityMapUv:qe&&S(R.specularIntensityMap.channel),transmissionMapUv:J&&S(R.transmissionMap.channel),thicknessMapUv:Me&&S(R.thicknessMap.channel),alphaMapUv:ke&&S(R.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(F||Ie),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Z.attributes.uv&&(j||ke),fog:!!Q,useFog:R.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:X.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:j&&R.map.isVideoTexture===!0&&je.getTransfer(R.map.colorSpace)===tt,decodeVideoTextureEmissive:I&&R.emissiveMap.isVideoTexture===!0&&je.getTransfer(R.emissiveMap.colorSpace)===tt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===kn,flipSided:R.side===Wt,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ge&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&R.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function d(R){let y=[];if(R.shaderID?y.push(R.shaderID):(y.push(R.customVertexShaderID),y.push(R.customFragmentShaderID)),R.defines!==void 0)for(let O in R.defines)y.push(O),y.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(E(y,R),_(y,R),y.push(i.outputColorSpace)),y.push(R.customProgramCacheKey),y.join()}function E(R,y){R.push(y.precision),R.push(y.outputColorSpace),R.push(y.envMapMode),R.push(y.envMapCubeUVHeight),R.push(y.mapUv),R.push(y.alphaMapUv),R.push(y.lightMapUv),R.push(y.aoMapUv),R.push(y.bumpMapUv),R.push(y.normalMapUv),R.push(y.displacementMapUv),R.push(y.emissiveMapUv),R.push(y.metalnessMapUv),R.push(y.roughnessMapUv),R.push(y.anisotropyMapUv),R.push(y.clearcoatMapUv),R.push(y.clearcoatNormalMapUv),R.push(y.clearcoatRoughnessMapUv),R.push(y.iridescenceMapUv),R.push(y.iridescenceThicknessMapUv),R.push(y.sheenColorMapUv),R.push(y.sheenRoughnessMapUv),R.push(y.specularMapUv),R.push(y.specularColorMapUv),R.push(y.specularIntensityMapUv),R.push(y.transmissionMapUv),R.push(y.thicknessMapUv),R.push(y.combine),R.push(y.fogExp2),R.push(y.sizeAttenuation),R.push(y.morphTargetsCount),R.push(y.morphAttributeCount),R.push(y.numDirLights),R.push(y.numPointLights),R.push(y.numSpotLights),R.push(y.numSpotLightMaps),R.push(y.numHemiLights),R.push(y.numRectAreaLights),R.push(y.numDirLightShadows),R.push(y.numPointLightShadows),R.push(y.numSpotLightShadows),R.push(y.numSpotLightShadowsWithMaps),R.push(y.numLightProbes),R.push(y.shadowMapType),R.push(y.toneMapping),R.push(y.numClippingPlanes),R.push(y.numClipIntersection),R.push(y.depthPacking)}function _(R,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),R.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),R.push(o.mask)}function x(R){let y=g[R.type],O;if(y){let V=Gn[y];O=jh.clone(V.uniforms)}else O=R.uniforms;return O}function U(R,y){let O;for(let V=0,X=h.length;V<X;V++){let Q=h[V];if(Q.cacheKey===y){O=Q,++O.usedTimes;break}}return O===void 0&&(O=new Hm(i,y,R,r),h.push(O)),O}function P(R){if(--R.usedTimes===0){let y=h.indexOf(R);h[y]=h[h.length-1],h.pop(),R.destroy()}}function D(R){c.remove(R)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:U,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:k}}function Ym(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function A0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function b0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,p,g,S,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:S,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=S,d.group=m),e++,d}function o(f,u,p,g,S,m){let d=a(f,u,p,g,S,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(f,u,p,g,S,m){let d=a(f,u,p,g,S,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(f,u){t.length>1&&t.sort(f||Zm),n.length>1&&n.sort(u||A0),s.length>1&&s.sort(u||A0)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Jm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new b0,i.set(n,[a])):s>=r.length?(a=new b0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Km(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Fe};break;case"SpotLight":t={position:new W,direction:new W,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function $m(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jm=0;function Qm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e2(i){let e=new Km,t=$m(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new rt,a=new rt;function o(l){let h=0,f=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,g=0,S=0,m=0,d=0,E=0,_=0,x=0,U=0,P=0,D=0;l.sort(Qm);for(let R=0,y=l.length;R<y;R++){let O=l[R],V=O.color,X=O.intensity,Q=O.distance,Z=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=V.r*X,f+=V.g*X,u+=V.b*X;else if(O.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(O.sh.coefficients[$],X);D++}else if(O.isDirectionalLight){let $=e.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,H=t.get(O);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=O.shadow.matrix,E++}n.directional[p]=$,p++}else if(O.isSpotLight){let $=e.get(O);$.position.setFromMatrixPosition(O.matrixWorld),$.color.copy(V).multiplyScalar(X),$.distance=Q,$.coneCos=Math.cos(O.angle),$.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),$.decay=O.decay,n.spot[S]=$;let K=O.shadow;if(O.map&&(n.spotLightMap[U]=O.map,U++,K.updateMatrices(O),O.castShadow&&P++),n.spotLightMatrix[S]=K.matrix,O.castShadow){let H=t.get(O);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[S]=H,n.spotShadowMap[S]=Z,x++}S++}else if(O.isRectAreaLight){let $=e.get(O);$.color.copy(V).multiplyScalar(X),$.halfWidth.set(O.width*.5,0,0),$.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=$,m++}else if(O.isPointLight){let $=e.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),$.distance=O.distance,$.decay=O.decay,O.castShadow){let K=O.shadow,H=t.get(O);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=O.shadow.matrix,_++}n.point[g]=$,g++}else if(O.isHemisphereLight){let $=e.get(O);$.skyColor.copy(O.color).multiplyScalar(X),$.groundColor.copy(O.groundColor).multiplyScalar(X),n.hemi[d]=$,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let k=n.hash;(k.directionalLength!==p||k.pointLength!==g||k.spotLength!==S||k.rectAreaLength!==m||k.hemiLength!==d||k.numDirectionalShadows!==E||k.numPointShadows!==_||k.numSpotShadows!==x||k.numSpotMaps!==U||k.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+U-P,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=D,k.directionalLength=p,k.pointLength=g,k.spotLength=S,k.rectAreaLength=m,k.hemiLength=d,k.numDirectionalShadows=E,k.numPointShadows=_,k.numSpotShadows=x,k.numSpotMaps=U,k.numLightProbes=D,n.version=jm++)}function c(l,h){let f=0,u=0,p=0,g=0,S=0,m=h.matrixWorldInverse;for(let d=0,E=l.length;d<E;d++){let _=l[d];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let x=n.hemi[S];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),S++}}}return{setup:o,setupView:c,state:n}}function E0(i){let e=new e2(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function t2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new E0(i),e.set(s,[o])):r>=a.length?(o=new E0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s2(i,e,t){let n=new ys,s=new ue,r=new ue,a=new xt,o=new Ca({depthPacking:Fh}),c=new wa,l={},h=t.maxTextureSize,f={[qn]:Wt,[Wt]:qn,[kn]:kn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:n2,fragmentShader:i2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new At(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let d=this.type;this.render=function(P,D,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let R=i.getRenderTarget(),y=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Qn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let X=d!==Pn&&this.type===Pn,Q=d===Pn&&this.type!==Pn;for(let Z=0,$=P.length;Z<$;Z++){let K=P[Z],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let fe=H.getFrameExtents();if(s.multiply(fe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,H.mapSize.y=r.y)),H.map===null||X===!0||Q===!0){let _e=this.type!==Pn?{minFilter:hn,magFilter:hn}:{};H.map!==null&&H.map.dispose(),H.map=new Bn(s.x,s.y,_e),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ce=H.getViewportCount();for(let _e=0;_e<ce;_e++){let Te=H.getViewport(_e);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),V.viewport(a),H.updateMatrices(K,_e),n=H.getFrustum(),x(D,k,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Pn&&E(H,k),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(R,y,O)};function E(P,D){let k=e.update(S);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Bn(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(D,null,k,u,S,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(D,null,k,p,S,null)}function _(P,D,k,R){let y=null,O=k.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(O!==void 0)y=O;else if(y=k.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let V=y.uuid,X=D.uuid,Q=l[V];Q===void 0&&(Q={},l[V]=Q);let Z=Q[X];Z===void 0&&(Z=y.clone(),Q[X]=Z,D.addEventListener("dispose",U)),y=Z}if(y.visible=D.visible,y.wireframe=D.wireframe,R===Pn?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:f[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=k}return y}function x(P,D,k,R,y){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Pn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld);let X=e.update(P),Q=P.material;if(Array.isArray(Q)){let Z=X.groups;for(let $=0,K=Z.length;$<K;$++){let H=Z[$],fe=Q[H.materialIndex];if(fe&&fe.visible){let ce=_(P,fe,R,y);P.onBeforeShadow(i,P,D,k,X,ce,H),i.renderBufferDirect(k,null,X,ce,P,H),P.onAfterShadow(i,P,D,k,X,ce,H)}}}else if(Q.visible){let Z=_(P,Q,R,y);P.onBeforeShadow(i,P,D,k,X,Z,null),i.renderBufferDirect(k,null,X,Z,P,null),P.onAfterShadow(i,P,D,k,X,Z,null)}}let V=P.children;for(let X=0,Q=V.length;X<Q;X++)x(V[X],D,k,R,y)}function U(P){P.target.removeEventListener("dispose",U);for(let k in l){let R=l[k],y=P.target.uuid;y in R&&(R[y].dispose(),delete R[y])}}}var r2={[Fa]:Va,[Xa]:Wa,[za]:qa,[ki]:Ha,[Va]:Fa,[Wa]:Xa,[qa]:za,[Ha]:ki};function a2(i,e){function t(){let J=!1,Me=new xt,Ae=null,ke=new xt(0,0,0,0);return{setMask:function(xe){Ae!==xe&&!J&&(i.colorMask(xe,xe,xe,xe),Ae=xe)},setLocked:function(xe){J=xe},setClear:function(xe,de,Ge,We,st){st===!0&&(xe*=We,de*=We,Ge*=We),Me.set(xe,de,Ge,We),ke.equals(Me)===!1&&(i.clearColor(xe,de,Ge,We),ke.copy(Me))},reset:function(){J=!1,Ae=null,ke.set(-1,0,0,0)}}}function n(){let J=!1,Me=!1,Ae=null,ke=null,xe=null;return{setReversed:function(de){if(Me!==de){let Ge=e.get("EXT_clip_control");de?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Me=de;let We=xe;xe=null,this.setClear(We)}},getReversed:function(){return Me},setTest:function(de){de?T(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(de){Ae!==de&&!J&&(i.depthMask(de),Ae=de)},setFunc:function(de){if(Me&&(de=r2[de]),ke!==de){switch(de){case Fa:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=de}},setLocked:function(de){J=de},setClear:function(de){xe!==de&&(Me&&(de=1-de),i.clearDepth(de),xe=de)},reset:function(){J=!1,Ae=null,ke=null,xe=null,Me=!1}}}function s(){let J=!1,Me=null,Ae=null,ke=null,xe=null,de=null,Ge=null,We=null,st=null;return{setTest:function(et){J||(et?T(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(et){Me!==et&&!J&&(i.stencilMask(et),Me=et)},setFunc:function(et,Ln,wn){(Ae!==et||ke!==Ln||xe!==wn)&&(i.stencilFunc(et,Ln,wn),Ae=et,ke=Ln,xe=wn)},setOp:function(et,Ln,wn){(de!==et||Ge!==Ln||We!==wn)&&(i.stencilOp(et,Ln,wn),de=et,Ge=Ln,We=wn)},setLocked:function(et){J=et},setClear:function(et){st!==et&&(i.clearStencil(et),st=et)},reset:function(){J=!1,Me=null,Ae=null,ke=null,xe=null,de=null,Ge=null,We=null,st=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,S=!1,m=null,d=null,E=null,_=null,x=null,U=null,P=null,D=new Fe(0,0,0),k=0,R=!1,y=null,O=null,V=null,X=null,Q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),$=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),$=K>=2);let fe=null,ce={},_e=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),me=new xt().fromArray(_e),C=new xt().fromArray(Te);function b(J,Me,Ae,ke){let xe=new Uint8Array(4),de=i.createTexture();i.bindTexture(J,de),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Ae;Ge++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Me+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return de}let v={};v[i.TEXTURE_2D]=b(i.TEXTURE_2D,i.TEXTURE_2D,1),v[i.TEXTURE_CUBE_MAP]=b(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),v[i.TEXTURE_2D_ARRAY]=b(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),v[i.TEXTURE_3D]=b(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),T(i.DEPTH_TEST),a.setFunc(ki),G(!1),F(Cl),T(i.CULL_FACE),z(Qn);function T(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function q(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function re(J,Me){return f[J]!==Me?(i.bindFramebuffer(J,Me),f[J]=Me,J===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Me),J===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Y(J,Me){let Ae=p,ke=!1;if(J){Ae=u.get(Me),Ae===void 0&&(Ae=[],u.set(Me,Ae));let xe=J.textures;if(Ae.length!==xe.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ge=xe.length;de<Ge;de++)Ae[de]=i.COLOR_ATTACHMENT0+de;Ae.length=xe.length,ke=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Ae)}function j(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let he={[ui]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};he[ph]=i.MIN,he[mh]=i.MAX;let w={[gh]:i.ZERO,[Sh]:i.ONE,[xh]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[Mh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[yh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ih]:i.ONE_MINUS_CONSTANT_ALPHA};function z(J,Me,Ae,ke,xe,de,Ge,We,st,et){if(J===Qn){S===!0&&(q(i.BLEND),S=!1);return}if(S===!1&&(T(i.BLEND),S=!0),J!==fh){if(J!==m||et!==R){if((d!==ui||x!==ui)&&(i.blendEquation(i.FUNC_ADD),d=ui,x=ui),et)switch(J){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}E=null,_=null,U=null,P=null,D.set(0,0,0),k=0,m=J,R=et}return}xe=xe||Me,de=de||Ae,Ge=Ge||ke,(Me!==d||xe!==x)&&(i.blendEquationSeparate(he[Me],he[xe]),d=Me,x=xe),(Ae!==E||ke!==_||de!==U||Ge!==P)&&(i.blendFuncSeparate(w[Ae],w[ke],w[de],w[Ge]),E=Ae,_=ke,U=de,P=Ge),(We.equals(D)===!1||st!==k)&&(i.blendColor(We.r,We.g,We.b,st),D.copy(We),k=st),m=J,R=!1}function A(J,Me){J.side===kn?q(i.CULL_FACE):T(i.CULL_FACE);let Ae=J.side===Wt;Me&&(Ae=!Ae),G(Ae),J.blending===Pi&&J.transparent===!1?z(Qn):z(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let ke=J.stencilWrite;o.setTest(ke),ke&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),I(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?T(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(J){y!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),y=J)}function F(J){J!==lh?(T(i.CULL_FACE),J!==O&&(J===Cl?i.cullFace(i.BACK):J===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),O=J}function L(J){J!==V&&($&&i.lineWidth(J),V=J)}function I(J,Me,Ae){J?(T(i.POLYGON_OFFSET_FILL),(X!==Me||Q!==Ae)&&(i.polygonOffset(Me,Ae),X=Me,Q=Ae)):q(i.POLYGON_OFFSET_FILL)}function ie(J){J?T(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function ge(J){J===void 0&&(J=i.TEXTURE0+Z-1),fe!==J&&(i.activeTexture(J),fe=J)}function Ie(J,Me,Ae){Ae===void 0&&(fe===null?Ae=i.TEXTURE0+Z-1:Ae=fe);let ke=ce[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},ce[Ae]=ke),(ke.type!==J||ke.texture!==Me)&&(fe!==Ae&&(i.activeTexture(Ae),fe=Ae),i.bindTexture(J,Me||v[J]),ke.type=J,ke.texture=Me)}function N(){let J=ce[fe];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function se(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ye(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Be(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Pe(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Se(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ee(J){me.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),me.copy(J))}function ze(J){C.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),C.copy(J))}function Ne(J,Me){let Ae=l.get(Me);Ae===void 0&&(Ae=new WeakMap,l.set(Me,Ae));let ke=Ae.get(J);ke===void 0&&(ke=i.getUniformBlockIndex(Me,J.name),Ae.set(J,ke))}function Re(J,Me){let ke=l.get(Me).get(J);c.get(Me)!==ke&&(i.uniformBlockBinding(Me,ke,J.__bindingPointIndex),c.set(Me,ke))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,ce={},f={},u=new WeakMap,p=[],g=null,S=!1,m=null,d=null,E=null,_=null,x=null,U=null,P=null,D=new Fe(0,0,0),k=0,R=!1,y=null,O=null,V=null,X=null,Q=null,me.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:T,disable:q,bindFramebuffer:re,drawBuffers:Y,useProgram:j,setBlending:z,setMaterial:A,setFlipSided:G,setCullFace:F,setLineWidth:L,setPolygonOffset:I,setScissorTest:ie,activeTexture:ge,bindTexture:Ie,unbindTexture:N,compressedTexImage2D:M,compressedTexImage3D:ee,texImage2D:Pe,texImage3D:Se,updateUBOMapping:Ne,uniformBlockBinding:Re,texStorage2D:ye,texStorage3D:Be,texSubImage2D:se,texSubImage3D:pe,compressedTexSubImage2D:le,compressedTexSubImage3D:Ue,scissor:Ee,viewport:ze,reset:qe}}function o2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,M){return p?new OffscreenCanvas(N,M):er("canvas")}function S(N,M,ee){let se=1,pe=Ie(N);if((pe.width>ee||pe.height>ee)&&(se=ee/Math.max(pe.width,pe.height)),se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let le=Math.floor(se*pe.width),Ue=Math.floor(se*pe.height);f===void 0&&(f=g(le,Ue));let ye=M?g(le,Ue):f;return ye.width=le,ye.height=Ue,ye.getContext("2d").drawImage(N,0,0,le,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+le+"x"+Ue+")."),ye}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,M,ee,se,pe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let le=M;if(M===i.RED&&(ee===i.FLOAT&&(le=i.R32F),ee===i.HALF_FLOAT&&(le=i.R16F),ee===i.UNSIGNED_BYTE&&(le=i.R8)),M===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.R8UI),ee===i.UNSIGNED_SHORT&&(le=i.R16UI),ee===i.UNSIGNED_INT&&(le=i.R32UI),ee===i.BYTE&&(le=i.R8I),ee===i.SHORT&&(le=i.R16I),ee===i.INT&&(le=i.R32I)),M===i.RG&&(ee===i.FLOAT&&(le=i.RG32F),ee===i.HALF_FLOAT&&(le=i.RG16F),ee===i.UNSIGNED_BYTE&&(le=i.RG8)),M===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RG8UI),ee===i.UNSIGNED_SHORT&&(le=i.RG16UI),ee===i.UNSIGNED_INT&&(le=i.RG32UI),ee===i.BYTE&&(le=i.RG8I),ee===i.SHORT&&(le=i.RG16I),ee===i.INT&&(le=i.RG32I)),M===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(le=i.RGB16UI),ee===i.UNSIGNED_INT&&(le=i.RGB32UI),ee===i.BYTE&&(le=i.RGB8I),ee===i.SHORT&&(le=i.RGB16I),ee===i.INT&&(le=i.RGB32I)),M===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),ee===i.UNSIGNED_INT&&(le=i.RGBA32UI),ee===i.BYTE&&(le=i.RGBA8I),ee===i.SHORT&&(le=i.RGBA16I),ee===i.INT&&(le=i.RGBA32I)),M===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),M===i.RGBA){let Ue=pe?js:je.getTransfer(se);ee===i.FLOAT&&(le=i.RGBA32F),ee===i.HALF_FLOAT&&(le=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(le=Ue===tt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(N,M){let ee;return N?M===null||M===xi||M===Es?ee=i.DEPTH24_STENCIL8:M===On?ee=i.DEPTH32F_STENCIL8:M===As&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xi||M===Es?ee=i.DEPTH_COMPONENT24:M===On?ee=i.DEPTH_COMPONENT32F:M===As&&(ee=i.DEPTH_COMPONENT16),ee}function U(N,M){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==hn&&N.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function P(N){let M=N.target;M.removeEventListener("dispose",P),k(M),M.isVideoTexture&&h.delete(M)}function D(N){let M=N.target;M.removeEventListener("dispose",D),y(M)}function k(N){let M=n.get(N);if(M.__webglInit===void 0)return;let ee=N.source,se=u.get(ee);if(se){let pe=se[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&R(N),Object.keys(se).length===0&&u.delete(ee)}n.remove(N)}function R(N){let M=n.get(N);i.deleteTexture(M.__webglTexture);let ee=N.source,se=u.get(ee);delete se[M.__cacheKey],a.memory.textures--}function y(N){let M=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let pe=0;pe<M.__webglFramebuffer[se].length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[se][pe]);else i.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)i.deleteFramebuffer(M.__webglFramebuffer[se]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ee=N.textures;for(let se=0,pe=ee.length;se<pe;se++){let le=n.get(ee[se]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ee[se])}n.remove(N)}let O=0;function V(){O=0}function X(){let N=O;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),O+=1,N}function Q(N){let M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function Z(N,M){let ee=n.get(N);if(N.isVideoTexture&&ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ee.__version!==N.version){let se=N.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{v(ee,N,M);return}}else N.isExternalTexture&&(ee.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+M)}function $(N,M){let ee=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){v(ee,N,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+M)}function K(N,M){let ee=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){v(ee,N,M);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+M)}function H(N,M){let ee=n.get(N);if(N.version>0&&ee.__version!==N.version){T(ee,N,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+M)}let fe={[ma]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},ce={[hn]:i.NEAREST,[Lh]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},_e={[Xh]:i.NEVER,[Zh]:i.ALWAYS,[zh]:i.LESS,[Wl]:i.LEQUAL,[Hh]:i.EQUAL,[Yh]:i.GEQUAL,[Wh]:i.GREATER,[qh]:i.NOTEQUAL};function Te(N,M){if(M.type===On&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===Ja||M.magFilter===Ir||M.magFilter===Si||M.minFilter===Mn||M.minFilter===Ja||M.minFilter===Ir||M.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,fe[M.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,fe[M.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,fe[M.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ce[M.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,_e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==Ir&&M.minFilter!==Si||M.type===On&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function me(N,M){let ee=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",P));let se=M.source,pe=u.get(se);pe===void 0&&(pe={},u.set(se,pe));let le=Q(M);if(le!==N.__cacheKey){pe[le]===void 0&&(pe[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),pe[le].usedTimes++;let Ue=pe[N.__cacheKey];Ue!==void 0&&(pe[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&R(M)),N.__cacheKey=le,N.__webglTexture=pe[le].texture}return ee}function C(N,M,ee){return Math.floor(Math.floor(N/ee)/M)}function b(N,M,ee,se){let le=N.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ee,se,M.data);else{le.sort((Se,Ee)=>Se.start-Ee.start);let Ue=0;for(let Se=1;Se<le.length;Se++){let Ee=le[Ue],ze=le[Se],Ne=Ee.start+Ee.count,Re=C(ze.start,M.width,4),qe=C(Ee.start,M.width,4);ze.start<=Ne+1&&Re===qe&&C(ze.start+ze.count-1,M.width,4)===Re?Ee.count=Math.max(Ee.count,ze.start+ze.count-Ee.start):(++Ue,le[Ue]=ze)}le.length=Ue+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Se=0,Ee=le.length;Se<Ee;Se++){let ze=le[Se],Ne=Math.floor(ze.start/4),Re=Math.ceil(ze.count/4),qe=Ne%M.width,J=Math.floor(Ne/M.width),Me=Re,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,qe,J,Me,Ae,ee,se,M.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function v(N,M,ee){let se=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=i.TEXTURE_3D);let pe=me(N,M),le=M.source;t.bindTexture(se,N.__webglTexture,i.TEXTURE0+ee);let Ue=n.get(le);if(le.version!==Ue.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let ye=je.getPrimaries(je.workingColorSpace),Be=M.colorSpace===ti?null:je.getPrimaries(M.colorSpace),Pe=M.colorSpace===ti||ye===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Se=S(M.image,!1,s.maxTextureSize);Se=ge(M,Se);let Ee=r.convert(M.format,M.colorSpace),ze=r.convert(M.type),Ne=_(M.internalFormat,Ee,ze,M.colorSpace,M.isVideoTexture);Te(se,M);let Re,qe=M.mipmaps,J=M.isVideoTexture!==!0,Me=Ue.__version===void 0||pe===!0,Ae=le.dataReady,ke=U(M,Se);if(M.isDepthTexture)Ne=x(M.format===Rs,M.type),Me&&(J?t.texStorage2D(i.TEXTURE_2D,1,Ne,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Ne,Se.width,Se.height,0,Ee,ze,null));else if(M.isDataTexture)if(qe.length>0){J&&Me&&t.texStorage2D(i.TEXTURE_2D,ke,Ne,qe[0].width,qe[0].height);for(let xe=0,de=qe.length;xe<de;xe++)Re=qe[xe],J?Ae&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ee,ze,Re.data):t.texImage2D(i.TEXTURE_2D,xe,Ne,Re.width,Re.height,0,Ee,ze,Re.data);M.generateMipmaps=!1}else J?(Me&&t.texStorage2D(i.TEXTURE_2D,ke,Ne,Se.width,Se.height),Ae&&b(M,Se,Ee,ze)):t.texImage2D(i.TEXTURE_2D,0,Ne,Se.width,Se.height,0,Ee,ze,Se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){J&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Ne,qe[0].width,qe[0].height,Se.depth);for(let xe=0,de=qe.length;xe<de;xe++)if(Re=qe[xe],M.format!==dn)if(Ee!==null)if(J){if(Ae)if(M.layerUpdates.size>0){let Ge=Ql(Re.width,Re.height,M.format,M.type);for(let We of M.layerUpdates){let st=Re.data.subarray(We*Ge/Re.data.BYTES_PER_ELEMENT,(We+1)*Ge/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,We,Re.width,Re.height,1,Ee,st)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,Se.depth,Ee,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Ne,Re.width,Re.height,Se.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,Se.depth,Ee,ze,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Ne,Re.width,Re.height,Se.depth,0,Ee,ze,Re.data)}else{J&&Me&&t.texStorage2D(i.TEXTURE_2D,ke,Ne,qe[0].width,qe[0].height);for(let xe=0,de=qe.length;xe<de;xe++)Re=qe[xe],M.format!==dn?Ee!==null?J?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ee,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Ne,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Ae&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ee,ze,Re.data):t.texImage2D(i.TEXTURE_2D,xe,Ne,Re.width,Re.height,0,Ee,ze,Re.data)}else if(M.isDataArrayTexture)if(J){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,Ne,Se.width,Se.height,Se.depth),Ae)if(M.layerUpdates.size>0){let xe=Ql(Se.width,Se.height,M.format,M.type);for(let de of M.layerUpdates){let Ge=Se.data.subarray(de*xe/Se.data.BYTES_PER_ELEMENT,(de+1)*xe/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Se.width,Se.height,1,Ee,ze,Ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ee,ze,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,Se.width,Se.height,Se.depth,0,Ee,ze,Se.data);else if(M.isData3DTexture)J?(Me&&t.texStorage3D(i.TEXTURE_3D,ke,Ne,Se.width,Se.height,Se.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ee,ze,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,Se.width,Se.height,Se.depth,0,Ee,ze,Se.data);else if(M.isFramebufferTexture){if(Me)if(J)t.texStorage2D(i.TEXTURE_2D,ke,Ne,Se.width,Se.height);else{let xe=Se.width,de=Se.height;for(let Ge=0;Ge<ke;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,Ne,xe,de,0,Ee,ze,null),xe>>=1,de>>=1}}else if(qe.length>0){if(J&&Me){let xe=Ie(qe[0]);t.texStorage2D(i.TEXTURE_2D,ke,Ne,xe.width,xe.height)}for(let xe=0,de=qe.length;xe<de;xe++)Re=qe[xe],J?Ae&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ee,ze,Re):t.texImage2D(i.TEXTURE_2D,xe,Ne,Ee,ze,Re);M.generateMipmaps=!1}else if(J){if(Me){let xe=Ie(Se);t.texStorage2D(i.TEXTURE_2D,ke,Ne,xe.width,xe.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,ze,Se)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Ee,ze,Se);m(M)&&d(se),Ue.__version=le.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function T(N,M,ee){if(M.image.length!==6)return;let se=me(N,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ee);let le=n.get(pe);if(pe.version!==le.__version||se===!0){t.activeTexture(i.TEXTURE0+ee);let Ue=je.getPrimaries(je.workingColorSpace),ye=M.colorSpace===ti?null:je.getPrimaries(M.colorSpace),Be=M.colorSpace===ti||Ue===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,Se=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let de=0;de<6;de++)!Pe&&!Se?Ee[de]=S(M.image[de],!0,s.maxCubemapSize):Ee[de]=Se?M.image[de].image:M.image[de],Ee[de]=ge(M,Ee[de]);let ze=Ee[0],Ne=r.convert(M.format,M.colorSpace),Re=r.convert(M.type),qe=_(M.internalFormat,Ne,Re,M.colorSpace),J=M.isVideoTexture!==!0,Me=le.__version===void 0||se===!0,Ae=pe.dataReady,ke=U(M,ze);Te(i.TEXTURE_CUBE_MAP,M);let xe;if(Pe){J&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,qe,ze.width,ze.height);for(let de=0;de<6;de++){xe=Ee[de].mipmaps;for(let Ge=0;Ge<xe.length;Ge++){let We=xe[Ge];M.format!==dn?Ne!==null?J?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,0,0,We.width,We.height,Ne,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,qe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,0,0,We.width,We.height,Ne,Re,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,qe,We.width,We.height,0,Ne,Re,We.data)}}}else{if(xe=M.mipmaps,J&&Me){xe.length>0&&ke++;let de=Ie(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,qe,de.width,de.height)}for(let de=0;de<6;de++)if(Se){J?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ee[de].width,Ee[de].height,Ne,Re,Ee[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,qe,Ee[de].width,Ee[de].height,0,Ne,Re,Ee[de].data);for(let Ge=0;Ge<xe.length;Ge++){let st=xe[Ge].image[de].image;J?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,0,0,st.width,st.height,Ne,Re,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,qe,st.width,st.height,0,Ne,Re,st.data)}}else{J?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ne,Re,Ee[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,qe,Ne,Re,Ee[de]);for(let Ge=0;Ge<xe.length;Ge++){let We=xe[Ge];J?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,0,0,Ne,Re,We.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,qe,Ne,Re,We.image[de])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),le.__version=pe.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function q(N,M,ee,se,pe,le){let Ue=r.convert(ee.format,ee.colorSpace),ye=r.convert(ee.type),Be=_(ee.internalFormat,Ue,ye,ee.colorSpace),Pe=n.get(M),Se=n.get(ee);if(Se.__renderTarget=M,!Pe.__hasExternalTextures){let Ee=Math.max(1,M.width>>le),ze=Math.max(1,M.height>>le);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,le,Be,Ee,ze,M.depth,0,Ue,ye,null):t.texImage2D(pe,le,Be,Ee,ze,0,Ue,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),I(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,pe,Se.__webglTexture,0,L(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,pe,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(N,M,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,N),M.depthBuffer){let se=M.depthTexture,pe=se&&se.isDepthTexture?se.type:null,le=x(M.stencilBuffer,pe),Ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=L(M);I(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,le,M.width,M.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,N)}else{let se=M.textures;for(let pe=0;pe<se.length;pe++){let le=se[pe],Ue=r.convert(le.format,le.colorSpace),ye=r.convert(le.type),Be=_(le.internalFormat,Ue,ye,le.colorSpace),Pe=L(M);ee&&I(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Be,M.width,M.height):I(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(N,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(M.depthTexture);se.__renderTarget=M,(!se.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let pe=se.__webglTexture,le=L(M);if(M.depthTexture.format===gs)I(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(M.depthTexture.format===Rs)I(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function j(N){let M=n.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){let se=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",pe)};se.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=se}if(N.depthTexture&&!M.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let se=N.texture.mipmaps;se&&se.length>0?Y(M.__webglFramebuffer[0],N):Y(M.__webglFramebuffer,N)}else if(ee){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=i.createRenderbuffer(),re(M.__webglDepthbuffer[se],N,!1);else{let pe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,le)}}else{let se=N.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),re(M.__webglDepthbuffer,N,!1);else{let pe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(N,M,ee){let se=n.get(N);M!==void 0&&q(se.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&j(N)}function w(N){let M=N.texture,ee=n.get(N),se=n.get(M);N.addEventListener("dispose",D);let pe=N.textures,le=N.isWebGLCubeRenderTarget===!0,Ue=pe.length>1;if(Ue||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=M.version,a.memory.textures++),le){ee.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){ee.__webglFramebuffer[ye]=[];for(let Be=0;Be<M.mipmaps.length;Be++)ee.__webglFramebuffer[ye][Be]=i.createFramebuffer()}else ee.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)ee.__webglFramebuffer[ye]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ye=0,Be=pe.length;ye<Be;ye++){let Pe=n.get(pe[ye]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&I(N)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ye=0;ye<pe.length;ye++){let Be=pe[ye];ee.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ye]);let Pe=r.convert(Be.format,Be.colorSpace),Se=r.convert(Be.type),Ee=_(Be.internalFormat,Pe,Se,Be.colorSpace,N.isXRRenderTarget===!0),ze=L(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ee,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),re(ee.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Te(i.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)q(ee.__webglFramebuffer[ye][Be],N,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be);else q(ee.__webglFramebuffer[ye],N,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(M)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ye=0,Be=pe.length;ye<Be;ye++){let Pe=pe[ye],Se=n.get(Pe),Ee=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ee=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Se.__webglTexture),Te(Ee,Pe),q(ee.__webglFramebuffer,N,Pe,i.COLOR_ATTACHMENT0+ye,Ee,0),m(Pe)&&d(Ee)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ye=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,se.__webglTexture),Te(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)q(ee.__webglFramebuffer[Be],N,M,i.COLOR_ATTACHMENT0,ye,Be);else q(ee.__webglFramebuffer,N,M,i.COLOR_ATTACHMENT0,ye,0);m(M)&&d(ye),t.unbindTexture()}N.depthBuffer&&j(N)}function z(N){let M=N.textures;for(let ee=0,se=M.length;ee<se;ee++){let pe=M[ee];if(m(pe)){let le=E(N),Ue=n.get(pe).__webglTexture;t.bindTexture(le,Ue),d(le),t.unbindTexture()}}}let A=[],G=[];function F(N){if(N.samples>0){if(I(N)===!1){let M=N.textures,ee=N.width,se=N.height,pe=i.COLOR_BUFFER_BIT,le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(N),ye=M.length>1;if(ye)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Be=N.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let Se=n.get(M[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,ee,se,0,0,ee,se,pe,i.NEAREST),c===!0&&(A.length=0,G.length=0,A.push(i.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(A.push(le),G.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,A))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Pe]);let Se=n.get(M[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let M=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function L(N){return Math.min(s.maxSamples,N.samples)}function I(N){let M=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ie(N){let M=a.render.frame;h.get(N)!==M&&(h.set(N,M),N.update())}function ge(N,M){let ee=N.colorSpace,se=N.format,pe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ee!==Oi&&ee!==ti&&(je.getTransfer(ee)===tt?(se!==dn||pe!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),M}function Ie(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=he,this.setupRenderTarget=w,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=q,this.useMultisampledRTT=I}function l2(i,e){function t(n,s=ti){let r,a=je.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return i.BYTE;if(n===Nl)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===dn)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===zl)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===Cr||n===wr||n===Ur||n===Br)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===co||n===ho||n===fo||n===uo||n===po||n===mo||n===go||n===So||n===xo||n===_o||n===vo||n===yo||n===Mo||n===To)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===bo||n===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Io||n===Co||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:c2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new uc,d={},E=t.getContextAttributes(),_=null,x=null,U=[],P=[],D=new ue,k=null,R=new bt;R.viewport=new xt;let y=new bt;y.viewport=new xt;let O=[R,y],V=new Da,X=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(v){let T=U[v];return T===void 0&&(T=new vs,U[v]=T),T.getTargetRaySpace()},this.getControllerGrip=function(v){let T=U[v];return T===void 0&&(T=new vs,U[v]=T),T.getGripSpace()},this.getHand=function(v){let T=U[v];return T===void 0&&(T=new vs,U[v]=T),T.getHandSpace()};function Z(v){let T=P.indexOf(v.inputSource);if(T===-1)return;let q=U[T];q!==void 0&&(q.update(v.inputSource,v.frame,l||a),q.dispatchEvent({type:v.type,data:v.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",K);for(let v=0;v<U.length;v++){let T=P[v];T!==null&&(P[v]=null,U[v].disconnect(T))}X=null,Q=null,m.reset();for(let v in d)delete d[v];e.setRenderTarget(_),p=null,u=null,f=null,s=null,x=null,b.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(v){r=v,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(v){o=v,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(v){l=v},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(v){if(s=v,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(D),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,re=null,Y=null;E.depth&&(Y=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=E.stencil?Rs:gs,re=E.stencil?Es:xi);let j={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(j),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Bn(u.textureWidth,u.textureHeight,{format:dn,type:Rn,depthTexture:new cr(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Bn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),b.setContext(s),b.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(v){for(let T=0;T<v.removed.length;T++){let q=v.removed[T],re=P.indexOf(q);re>=0&&(P[re]=null,U[re].disconnect(q))}for(let T=0;T<v.added.length;T++){let q=v.added[T],re=P.indexOf(q);if(re===-1){for(let j=0;j<U.length;j++)if(j>=P.length){P.push(q),re=j;break}else if(P[j]===null){P[j]=q,re=j;break}if(re===-1)break}let Y=U[re];Y&&Y.connect(q)}}let H=new W,fe=new W;function ce(v,T,q){H.setFromMatrixPosition(T.matrixWorld),fe.setFromMatrixPosition(q.matrixWorld);let re=H.distanceTo(fe),Y=T.projectionMatrix.elements,j=q.projectionMatrix.elements,he=Y[14]/(Y[10]-1),w=Y[14]/(Y[10]+1),z=(Y[9]+1)/Y[5],A=(Y[9]-1)/Y[5],G=(Y[8]-1)/Y[0],F=(j[8]+1)/j[0],L=he*G,I=he*F,ie=re/(-G+F),ge=ie*-G;if(T.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.translateX(ge),v.translateZ(ie),v.matrixWorld.compose(v.position,v.quaternion,v.scale),v.matrixWorldInverse.copy(v.matrixWorld).invert(),Y[10]===-1)v.projectionMatrix.copy(T.projectionMatrix),v.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let Ie=he+ie,N=w+ie,M=L-ge,ee=I+(re-ge),se=z*w/N*Ie,pe=A*w/N*Ie;v.projectionMatrix.makePerspective(M,ee,se,pe,Ie,N),v.projectionMatrixInverse.copy(v.projectionMatrix).invert()}}function _e(v,T){T===null?v.matrixWorld.copy(v.matrix):v.matrixWorld.multiplyMatrices(T.matrixWorld,v.matrix),v.matrixWorldInverse.copy(v.matrixWorld).invert()}this.updateCamera=function(v){if(s===null)return;let T=v.near,q=v.far;m.texture!==null&&(m.depthNear>0&&(T=m.depthNear),m.depthFar>0&&(q=m.depthFar)),V.near=y.near=R.near=T,V.far=y.far=R.far=q,(X!==V.near||Q!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),X=V.near,Q=V.far),V.layers.mask=v.layers.mask|6,R.layers.mask=V.layers.mask&3,y.layers.mask=V.layers.mask&5;let re=v.parent,Y=V.cameras;_e(V,re);for(let j=0;j<Y.length;j++)_e(Y[j],re);Y.length===2?ce(V,R,y):V.projectionMatrix.copy(R.projectionMatrix),Te(v,V,re)};function Te(v,T,q){q===null?v.matrix.copy(T.matrixWorld):(v.matrix.copy(q.matrixWorld),v.matrix.invert(),v.matrix.multiply(T.matrixWorld)),v.matrix.decompose(v.position,v.quaternion,v.scale),v.updateMatrixWorld(!0),v.projectionMatrix.copy(T.projectionMatrix),v.projectionMatrixInverse.copy(T.projectionMatrixInverse),v.isPerspectiveCamera&&(v.fov=Ss*2*Math.atan(1/v.projectionMatrix.elements[5]),v.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(v){c=v,u!==null&&(u.fixedFoveation=v),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=v)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(v){return d[v]};let me=null;function C(v,T){if(h=T.getViewerPose(l||a),g=T,h!==null){let q=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let re=!1;q.length!==V.cameras.length&&(V.cameras.length=0,re=!0);for(let w=0;w<q.length;w++){let z=q[w],A=null;if(p!==null)A=p.getViewport(z);else{let F=f.getViewSubImage(u,z);A=F.viewport,w===0&&(e.setRenderTargetTextures(x,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(x))}let G=O[w];G===void 0&&(G=new bt,G.layers.enable(w),G.viewport=new xt,O[w]=G),G.matrix.fromArray(z.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(z.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(A.x,A.y,A.width,A.height),w===0&&(V.matrix.copy(G.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),re===!0&&V.cameras.push(G)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let w=f.getDepthInformation(q[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(Y&&Y.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let w=0;w<q.length;w++){let z=q[w].camera;if(z){let A=d[z];A||(A=new hr,d[z]=A);let G=f.getCameraImage(z);A.sourceTexture=G}}}}for(let q=0;q<U.length;q++){let re=P[q],Y=U[q];re!==null&&Y!==void 0&&Y.update(re,T,l||a)}me&&me(v,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),g=null}let b=new R0;b.setAnimationLoop(C),this.setAnimationLoop=function(v){me=v},this.dispose=function(){}}},Yi=new Tn,f2=new rt;function u2(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Jl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,E,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Wt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Wt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=e.get(d),_=E.envMap,x=E.envMapRotation;_&&(m.envMap.value=_,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(Yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let E=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d2(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let x=_.program;n.uniformBlockBinding(E,x)}function l(E,_){let x=s[E.id];x===void 0&&(g(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",m));let U=_.program;n.updateUBOMapping(E,U);let P=e.render.frame;r[E.id]!==P&&(u(E),r[E.id]=P)}function h(E){let _=f();E.__bindingPointIndex=_;let x=i.createBuffer(),U=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let _=s[E.id],x=E.uniforms,U=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let P=0,D=x.length;P<D;P++){let k=Array.isArray(x[P])?x[P]:[x[P]];for(let R=0,y=k.length;R<y;R++){let O=k[R];if(p(O,P,R,U)===!0){let V=O.__offset,X=Array.isArray(O.value)?O.value:[O.value],Q=0;for(let Z=0;Z<X.length;Z++){let $=X[Z],K=S($);typeof $=="number"||typeof $=="boolean"?(O.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,V+Q,O.__data)):$.isMatrix3?(O.__data[0]=$.elements[0],O.__data[1]=$.elements[1],O.__data[2]=$.elements[2],O.__data[3]=0,O.__data[4]=$.elements[3],O.__data[5]=$.elements[4],O.__data[6]=$.elements[5],O.__data[7]=0,O.__data[8]=$.elements[6],O.__data[9]=$.elements[7],O.__data[10]=$.elements[8],O.__data[11]=0):($.toArray(O.__data,Q),Q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,_,x,U){let P=E.value,D=_+"_"+x;if(U[D]===void 0)return typeof P=="number"||typeof P=="boolean"?U[D]=P:U[D]=P.clone(),!0;{let k=U[D];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return U[D]=P,!0}else if(k.equals(P)===!1)return k.copy(P),!0}return!1}function g(E){let _=E.uniforms,x=0,U=16;for(let D=0,k=_.length;D<k;D++){let R=Array.isArray(_[D])?_[D]:[_[D]];for(let y=0,O=R.length;y<O;y++){let V=R[y],X=Array.isArray(V.value)?V.value:[V.value];for(let Q=0,Z=X.length;Q<Z;Q++){let $=X[Q],K=S($),H=x%U,fe=H%K.boundary,ce=H+fe;x+=fe,ce!==0&&U-ce<K.storage&&(x+=U-ce),V.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=K.storage}}}let P=x%U;return P>0&&(x+=U-P),E.__size=x,E.__cache={},this}function S(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Us=class{constructor(e={}){let{canvas:t=Jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),S=new Int32Array(4),m=null,d=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,U=!1;this._outputColorSpace=Mt;let P=0,D=0,k=null,R=-1,y=null,O=new xt,V=new xt,X=null,Q=new Fe(0),Z=0,$=t.width,K=t.height,H=1,fe=null,ce=null,_e=new xt(0,0,$,K),Te=new xt(0,0,$,K),me=!1,C=new ys,b=!1,v=!1,T=new rt,q=new W,re=new xt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function he(){return k===null?H:1}let w=n;function z(B,te){return t.getContext(B,te)}try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",xe,!1),w===null){let te="webgl2";if(w=z(te,B),w===null)throw z(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let A,G,F,L,I,ie,ge,Ie,N,M,ee,se,pe,le,Ue,ye,Be,Pe,Se,Ee,ze,Ne,Re,qe;function J(){A=new U1(w),A.init(),Ne=new l2(w,A),G=new A1(w,A,e,Ne),F=new a2(w,A),G.reversedDepthBuffer&&u&&F.buffers.depth.setReversed(!0),L=new k1(w),I=new Ym,ie=new o2(w,A,F,I,G,Ne,L),ge=new E1(x),Ie=new w1(x),N=new Fu(w),Re=new M1(w,N),M=new B1(w,N,L,Re),ee=new G1(w,M,N,L),Se=new O1(w,G,ie),ye=new b1(I),se=new qm(x,ge,Ie,A,G,Re,ye),pe=new u2(x,I),le=new Jm,Ue=new t2(A),Pe=new y1(x,ge,Ie,F,ee,p,c),Be=new s2(x,ee,G),qe=new d2(w,L,G,F),Ee=new T1(w,A,L),ze=new P1(w,A,L),L.programs=se.programs,x.capabilities=G,x.extensions=A,x.properties=I,x.renderLists=le,x.shadowMap=Be,x.state=F,x.info=L}J();let Me=new dc(x,w);this.xr=Me,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let B=A.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=A.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(B){B!==void 0&&(H=B,this.setSize($,K,!1))},this.getSize=function(B){return B.set($,K)},this.setSize=function(B,te,ae=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=B,K=te,t.width=Math.floor(B*H),t.height=Math.floor(te*H),ae===!0&&(t.style.width=B+"px",t.style.height=te+"px"),this.setViewport(0,0,B,te)},this.getDrawingBufferSize=function(B){return B.set($*H,K*H).floor()},this.setDrawingBufferSize=function(B,te,ae){$=B,K=te,H=ae,t.width=Math.floor(B*ae),t.height=Math.floor(te*ae),this.setViewport(0,0,B,te)},this.getCurrentViewport=function(B){return B.copy(O)},this.getViewport=function(B){return B.copy(_e)},this.setViewport=function(B,te,ae,oe){B.isVector4?_e.set(B.x,B.y,B.z,B.w):_e.set(B,te,ae,oe),F.viewport(O.copy(_e).multiplyScalar(H).round())},this.getScissor=function(B){return B.copy(Te)},this.setScissor=function(B,te,ae,oe){B.isVector4?Te.set(B.x,B.y,B.z,B.w):Te.set(B,te,ae,oe),F.scissor(V.copy(Te).multiplyScalar(H).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(B){F.setScissorTest(me=B)},this.setOpaqueSort=function(B){fe=B},this.setTransparentSort=function(B){ce=B},this.getClearColor=function(B){return B.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(B=!0,te=!0,ae=!0){let oe=0;if(B){let ne=!1;if(k!==null){let ve=k.texture.format;ne=ve===to||ve===eo||ve===Qa}if(ne){let ve=k.texture.type,Ce=ve===Rn||ve===xi||ve===As||ve===Es||ve===$a||ve===ja,Oe=Pe.getClearColor(),we=Pe.getClearAlpha(),Ve=Oe.r,He=Oe.g,Le=Oe.b;Ce?(g[0]=Ve,g[1]=He,g[2]=Le,g[3]=we,w.clearBufferuiv(w.COLOR,0,g)):(S[0]=Ve,S[1]=He,S[2]=Le,S[3]=we,w.clearBufferiv(w.COLOR,0,S))}else oe|=w.COLOR_BUFFER_BIT}te&&(oe|=w.DEPTH_BUFFER_BIT),ae&&(oe|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Pe.dispose(),le.dispose(),Ue.dispose(),I.dispose(),ge.dispose(),Ie.dispose(),ee.dispose(),Re.dispose(),qe.dispose(),se.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",wn),Me.removeEventListener("sessionend",Cc),Ei.stop()};function Ae(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let B=L.autoReset,te=Be.enabled,ae=Be.autoUpdate,oe=Be.needsUpdate,ne=Be.type;J(),L.autoReset=B,Be.enabled=te,Be.autoUpdate=ae,Be.needsUpdate=oe,Be.type=ne}function xe(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function de(B){let te=B.target;te.removeEventListener("dispose",de),Ge(te)}function Ge(B){We(B),I.remove(B)}function We(B){let te=I.get(B).programs;te!==void 0&&(te.forEach(function(ae){se.releaseProgram(ae)}),B.isShaderMaterial&&se.releaseShaderCache(B))}this.renderBufferDirect=function(B,te,ae,oe,ne,ve){te===null&&(te=Y);let Ce=ne.isMesh&&ne.matrixWorld.determinant()<0,Oe=of(B,te,ae,oe,ne);F.setMaterial(oe,Ce);let we=ae.index,Ve=1;if(oe.wireframe===!0){if(we=M.getWireframeAttribute(ae),we===void 0)return;Ve=2}let He=ae.drawRange,Le=ae.attributes.position,Je=He.start*Ve,nt=(He.start+He.count)*Ve;ve!==null&&(Je=Math.max(Je,ve.start*Ve),nt=Math.min(nt,(ve.start+ve.count)*Ve)),we!==null?(Je=Math.max(Je,0),nt=Math.min(nt,we.count)):Le!=null&&(Je=Math.max(Je,0),nt=Math.min(nt,Le.count));let vt=nt-Je;if(vt<0||vt===1/0)return;Re.setup(ne,oe,Oe,ae,we);let ht,it=Ee;if(we!==null&&(ht=N.get(we),it=ze,it.setIndex(ht)),ne.isMesh)oe.wireframe===!0?(F.setLineWidth(oe.wireframeLinewidth*he()),it.setMode(w.LINES)):it.setMode(w.TRIANGLES);else if(ne.isLine){let De=oe.linewidth;De===void 0&&(De=1),F.setLineWidth(De*he()),ne.isLineSegments?it.setMode(w.LINES):ne.isLineLoop?it.setMode(w.LINE_LOOP):it.setMode(w.LINE_STRIP)}else ne.isPoints?it.setMode(w.POINTS):ne.isSprite&&it.setMode(w.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))it.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let De=ne._multiDrawStarts,mt=ne._multiDrawCounts,Qe=ne._multiDrawCount,Qt=we?N.get(we).bytesPerElement:1,ts=I.get(oe).currentProgram.getUniforms();for(let en=0;en<Qe;en++)ts.setValue(w,"_gl_DrawID",en),it.render(De[en]/Qt,mt[en])}else if(ne.isInstancedMesh)it.renderInstances(Je,vt,ne.count);else if(ae.isInstancedBufferGeometry){let De=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,mt=Math.min(ae.instanceCount,De);it.renderInstances(Je,vt,mt)}else it.render(Je,vt)};function st(B,te,ae){B.transparent===!0&&B.side===kn&&B.forceSinglePass===!1?(B.side=Wt,B.needsUpdate=!0,Xr(B,te,ae),B.side=qn,B.needsUpdate=!0,Xr(B,te,ae),B.side=kn):Xr(B,te,ae)}this.compile=function(B,te,ae=null){ae===null&&(ae=B),d=Ue.get(ae),d.init(te),_.push(d),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(d.pushLight(ne),ne.castShadow&&d.pushShadow(ne))}),B!==ae&&B.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(d.pushLight(ne),ne.castShadow&&d.pushShadow(ne))}),d.setupLights();let oe=new Set;return B.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let ve=ne.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let Oe=ve[Ce];st(Oe,ae,ne),oe.add(Oe)}else st(ve,ae,ne),oe.add(ve)}),d=_.pop(),oe},this.compileAsync=function(B,te,ae=null){let oe=this.compile(B,te,ae);return new Promise(ne=>{function ve(){if(oe.forEach(function(Ce){I.get(Ce).currentProgram.isReady()&&oe.delete(Ce)}),oe.size===0){ne(B);return}setTimeout(ve,10)}A.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let et=null;function Ln(B){et&&et(B)}function wn(){Ei.stop()}function Cc(){Ei.start()}let Ei=new R0;Ei.setAnimationLoop(Ln),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(B){et=B,Me.setAnimationLoop(B),B===null?Ei.stop():Ei.start()},Me.addEventListener("sessionstart",wn),Me.addEventListener("sessionend",Cc),this.render=function(B,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(te),te=Me.getCamera()),B.isScene===!0&&B.onBeforeRender(x,B,te,k),d=Ue.get(B,_.length),d.init(te),_.push(d),T.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),C.setFromProjectionMatrix(T,yn,te.reversedDepth),v=this.localClippingEnabled,b=ye.init(this.clippingPlanes,v),m=le.get(B,E.length),m.init(),E.push(m),Me.enabled===!0&&Me.isPresenting===!0){let ve=x.xr.getDepthSensingMesh();ve!==null&&Xo(ve,te,-1/0,x.sortObjects)}Xo(B,te,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(fe,ce),j=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,j&&Pe.addToRenderList(m,B),this.info.render.frame++,b===!0&&ye.beginShadows();let ae=d.state.shadowsArray;Be.render(ae,B,te),b===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,ne=m.transmissive;if(d.setupLights(),te.isArrayCamera){let ve=te.cameras;if(ne.length>0)for(let Ce=0,Oe=ve.length;Ce<Oe;Ce++){let we=ve[Ce];Uc(oe,ne,B,we)}j&&Pe.render(B);for(let Ce=0,Oe=ve.length;Ce<Oe;Ce++){let we=ve[Ce];wc(m,B,we,we.viewport)}}else ne.length>0&&Uc(oe,ne,B,te),j&&Pe.render(B),wc(m,B,te);k!==null&&D===0&&(ie.updateMultisampleRenderTarget(k),ie.updateRenderTargetMipmap(k)),B.isScene===!0&&B.onAfterRender(x,B,te),Re.resetDefaultState(),R=-1,y=null,_.pop(),_.length>0?(d=_[_.length-1],b===!0&&ye.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Xo(B,te,ae,oe){if(B.visible===!1)return;if(B.layers.test(te.layers)){if(B.isGroup)ae=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(te);else if(B.isLight)d.pushLight(B),B.castShadow&&d.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||C.intersectsSprite(B)){oe&&re.setFromMatrixPosition(B.matrixWorld).applyMatrix4(T);let Ce=ee.update(B),Oe=B.material;Oe.visible&&m.push(B,Ce,Oe,ae,re.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||C.intersectsObject(B))){let Ce=ee.update(B),Oe=B.material;if(oe&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),re.copy(B.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),re.copy(Ce.boundingSphere.center)),re.applyMatrix4(B.matrixWorld).applyMatrix4(T)),Array.isArray(Oe)){let we=Ce.groups;for(let Ve=0,He=we.length;Ve<He;Ve++){let Le=we[Ve],Je=Oe[Le.materialIndex];Je&&Je.visible&&m.push(B,Ce,Je,ae,re.z,Le)}}else Oe.visible&&m.push(B,Ce,Oe,ae,re.z,null)}}let ve=B.children;for(let Ce=0,Oe=ve.length;Ce<Oe;Ce++)Xo(ve[Ce],te,ae,oe)}function wc(B,te,ae,oe){let ne=B.opaque,ve=B.transmissive,Ce=B.transparent;d.setupLightsView(ae),b===!0&&ye.setGlobalState(x.clippingPlanes,ae),oe&&F.viewport(O.copy(oe)),ne.length>0&&Vr(ne,te,ae),ve.length>0&&Vr(ve,te,ae),Ce.length>0&&Vr(Ce,te,ae),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Uc(B,te,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[oe.id]===void 0&&(d.state.transmissionRenderTarget[oe.id]=new Bn(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?bs:Rn,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ve=d.state.transmissionRenderTarget[oe.id],Ce=oe.viewport||O;ve.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);let Oe=x.getRenderTarget(),we=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(Q),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),j&&Pe.render(ae);let He=x.toneMapping;x.toneMapping=ei;let Le=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),d.setupLightsView(oe),b===!0&&ye.setGlobalState(x.clippingPlanes,oe),Vr(B,ae,oe),ie.updateMultisampleRenderTarget(ve),ie.updateRenderTargetMipmap(ve),A.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let nt=0,vt=te.length;nt<vt;nt++){let ht=te[nt],it=ht.object,De=ht.geometry,mt=ht.material,Qe=ht.group;if(mt.side===kn&&it.layers.test(oe.layers)){let Qt=mt.side;mt.side=Wt,mt.needsUpdate=!0,Bc(it,ae,oe,De,mt,Qe),mt.side=Qt,mt.needsUpdate=!0,Je=!0}}Je===!0&&(ie.updateMultisampleRenderTarget(ve),ie.updateRenderTargetMipmap(ve))}x.setRenderTarget(Oe,we,Ve),x.setClearColor(Q,Z),Le!==void 0&&(oe.viewport=Le),x.toneMapping=He}function Vr(B,te,ae){let oe=te.isScene===!0?te.overrideMaterial:null;for(let ne=0,ve=B.length;ne<ve;ne++){let Ce=B[ne],Oe=Ce.object,we=Ce.geometry,Ve=Ce.group,He=Ce.material;He.allowOverride===!0&&oe!==null&&(He=oe),Oe.layers.test(ae.layers)&&Bc(Oe,te,ae,we,He,Ve)}}function Bc(B,te,ae,oe,ne,ve){B.onBeforeRender(x,te,ae,oe,ne,ve),B.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ne.onBeforeRender(x,te,ae,oe,B,ve),ne.transparent===!0&&ne.side===kn&&ne.forceSinglePass===!1?(ne.side=Wt,ne.needsUpdate=!0,x.renderBufferDirect(ae,te,oe,ne,B,ve),ne.side=qn,ne.needsUpdate=!0,x.renderBufferDirect(ae,te,oe,ne,B,ve),ne.side=kn):x.renderBufferDirect(ae,te,oe,ne,B,ve),B.onAfterRender(x,te,ae,oe,ne,ve)}function Xr(B,te,ae){te.isScene!==!0&&(te=Y);let oe=I.get(B),ne=d.state.lights,ve=d.state.shadowsArray,Ce=ne.state.version,Oe=se.getParameters(B,ne.state,ve,te,ae),we=se.getProgramCacheKey(Oe),Ve=oe.programs;oe.environment=B.isMeshStandardMaterial?te.environment:null,oe.fog=te.fog,oe.envMap=(B.isMeshStandardMaterial?Ie:ge).get(B.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&B.envMap===null?te.environmentRotation:B.envMapRotation,Ve===void 0&&(B.addEventListener("dispose",de),Ve=new Map,oe.programs=Ve);let He=Ve.get(we);if(He!==void 0){if(oe.currentProgram===He&&oe.lightsStateVersion===Ce)return kc(B,Oe),He}else Oe.uniforms=se.getUniforms(B),B.onBeforeCompile(Oe,x),He=se.acquireProgram(Oe,we),Ve.set(we,He),oe.uniforms=Oe.uniforms;let Le=oe.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Le.clippingPlanes=ye.uniform),kc(B,Oe),oe.needsLights=cf(B),oe.lightsStateVersion=Ce,oe.needsLights&&(Le.ambientLightColor.value=ne.state.ambient,Le.lightProbe.value=ne.state.probe,Le.directionalLights.value=ne.state.directional,Le.directionalLightShadows.value=ne.state.directionalShadow,Le.spotLights.value=ne.state.spot,Le.spotLightShadows.value=ne.state.spotShadow,Le.rectAreaLights.value=ne.state.rectArea,Le.ltc_1.value=ne.state.rectAreaLTC1,Le.ltc_2.value=ne.state.rectAreaLTC2,Le.pointLights.value=ne.state.point,Le.pointLightShadows.value=ne.state.pointShadow,Le.hemisphereLights.value=ne.state.hemi,Le.directionalShadowMap.value=ne.state.directionalShadowMap,Le.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Le.spotShadowMap.value=ne.state.spotShadowMap,Le.spotLightMatrix.value=ne.state.spotLightMatrix,Le.spotLightMap.value=ne.state.spotLightMap,Le.pointShadowMap.value=ne.state.pointShadowMap,Le.pointShadowMatrix.value=ne.state.pointShadowMatrix),oe.currentProgram=He,oe.uniformsList=null,He}function Pc(B){if(B.uniformsList===null){let te=B.currentProgram.getUniforms();B.uniformsList=ws.seqWithValue(te.seq,B.uniforms)}return B.uniformsList}function kc(B,te){let ae=I.get(B);ae.outputColorSpace=te.outputColorSpace,ae.batching=te.batching,ae.batchingColor=te.batchingColor,ae.instancing=te.instancing,ae.instancingColor=te.instancingColor,ae.instancingMorph=te.instancingMorph,ae.skinning=te.skinning,ae.morphTargets=te.morphTargets,ae.morphNormals=te.morphNormals,ae.morphColors=te.morphColors,ae.morphTargetsCount=te.morphTargetsCount,ae.numClippingPlanes=te.numClippingPlanes,ae.numIntersection=te.numClipIntersection,ae.vertexAlphas=te.vertexAlphas,ae.vertexTangents=te.vertexTangents,ae.toneMapping=te.toneMapping}function of(B,te,ae,oe,ne){te.isScene!==!0&&(te=Y),ie.resetTextureUnits();let ve=te.fog,Ce=oe.isMeshStandardMaterial?te.environment:null,Oe=k===null?x.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Oi,we=(oe.isMeshStandardMaterial?Ie:ge).get(oe.envMap||Ce),Ve=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,He=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Le=!!ae.morphAttributes.position,Je=!!ae.morphAttributes.normal,nt=!!ae.morphAttributes.color,vt=ei;oe.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=x.toneMapping);let ht=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,it=ht!==void 0?ht.length:0,De=I.get(oe),mt=d.state.lights;if(b===!0&&(v===!0||B!==y)){let zt=B===y&&oe.id===R;ye.setState(oe,B,zt)}let Qe=!1;oe.version===De.__version?(De.needsLights&&De.lightsStateVersion!==mt.state.version||De.outputColorSpace!==Oe||ne.isBatchedMesh&&De.batching===!1||!ne.isBatchedMesh&&De.batching===!0||ne.isBatchedMesh&&De.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&De.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&De.instancing===!1||!ne.isInstancedMesh&&De.instancing===!0||ne.isSkinnedMesh&&De.skinning===!1||!ne.isSkinnedMesh&&De.skinning===!0||ne.isInstancedMesh&&De.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&De.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&De.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&De.instancingMorph===!1&&ne.morphTexture!==null||De.envMap!==we||oe.fog===!0&&De.fog!==ve||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ye.numPlanes||De.numIntersection!==ye.numIntersection)||De.vertexAlphas!==Ve||De.vertexTangents!==He||De.morphTargets!==Le||De.morphNormals!==Je||De.morphColors!==nt||De.toneMapping!==vt||De.morphTargetsCount!==it)&&(Qe=!0):(Qe=!0,De.__version=oe.version);let Qt=De.currentProgram;Qe===!0&&(Qt=Xr(oe,te,ne));let ts=!1,en=!1,Vs=!1,gt=Qt.getUniforms(),on=De.uniforms;if(F.useProgram(Qt.program)&&(ts=!0,en=!0,Vs=!0),oe.id!==R&&(R=oe.id,en=!0),ts||y!==B){F.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),gt.setValue(w,"projectionMatrix",B.projectionMatrix),gt.setValue(w,"viewMatrix",B.matrixWorldInverse);let Yt=gt.map.cameraPosition;Yt!==void 0&&Yt.setValue(w,q.setFromMatrixPosition(B.matrixWorld)),G.logarithmicDepthBuffer&&gt.setValue(w,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&gt.setValue(w,"isOrthographic",B.isOrthographicCamera===!0),y!==B&&(y=B,en=!0,Vs=!0)}if(ne.isSkinnedMesh){gt.setOptional(w,ne,"bindMatrix"),gt.setOptional(w,ne,"bindMatrixInverse");let zt=ne.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),gt.setValue(w,"boneTexture",zt.boneTexture,ie))}ne.isBatchedMesh&&(gt.setOptional(w,ne,"batchingTexture"),gt.setValue(w,"batchingTexture",ne._matricesTexture,ie),gt.setOptional(w,ne,"batchingIdTexture"),gt.setValue(w,"batchingIdTexture",ne._indirectTexture,ie),gt.setOptional(w,ne,"batchingColorTexture"),ne._colorsTexture!==null&&gt.setValue(w,"batchingColorTexture",ne._colorsTexture,ie));let ln=ae.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Se.update(ne,ae,Qt),(en||De.receiveShadow!==ne.receiveShadow)&&(De.receiveShadow=ne.receiveShadow,gt.setValue(w,"receiveShadow",ne.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(on.envMap.value=we,on.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&te.environment!==null&&(on.envMapIntensity.value=te.environmentIntensity),en&&(gt.setValue(w,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&lf(on,Vs),ve&&oe.fog===!0&&pe.refreshFogUniforms(on,ve),pe.refreshMaterialUniforms(on,oe,H,K,d.state.transmissionRenderTarget[B.id]),ws.upload(w,Pc(De),on,ie)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ws.upload(w,Pc(De),on,ie),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&gt.setValue(w,"center",ne.center),gt.setValue(w,"modelViewMatrix",ne.modelViewMatrix),gt.setValue(w,"normalMatrix",ne.normalMatrix),gt.setValue(w,"modelMatrix",ne.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let zt=oe.uniformsGroups;for(let Yt=0,zo=zt.length;Yt<zo;Yt++){let Ri=zt[Yt];qe.update(Ri,Qt),qe.bind(Ri,Qt)}}return Qt}function lf(B,te){B.ambientLightColor.needsUpdate=te,B.lightProbe.needsUpdate=te,B.directionalLights.needsUpdate=te,B.directionalLightShadows.needsUpdate=te,B.pointLights.needsUpdate=te,B.pointLightShadows.needsUpdate=te,B.spotLights.needsUpdate=te,B.spotLightShadows.needsUpdate=te,B.rectAreaLights.needsUpdate=te,B.hemisphereLights.needsUpdate=te}function cf(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(B,te,ae){let oe=I.get(B);oe.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),I.get(B.texture).__webglTexture=te,I.get(B.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ae,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,te){let ae=I.get(B);ae.__webglFramebuffer=te,ae.__useDefaultFramebuffer=te===void 0};let hf=w.createFramebuffer();this.setRenderTarget=function(B,te=0,ae=0){k=B,P=te,D=ae;let oe=!0,ne=null,ve=!1,Ce=!1;if(B){let we=I.get(B);if(we.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(w.FRAMEBUFFER,null),oe=!1;else if(we.__webglFramebuffer===void 0)ie.setupRenderTarget(B);else if(we.__hasExternalTextures)ie.rebindTextures(B,I.get(B.texture).__webglTexture,I.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Le=B.depthTexture;if(we.__boundDepthTexture!==Le){if(Le!==null&&I.has(Le)&&(B.width!==Le.image.width||B.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(B)}}let Ve=B.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);let He=I.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(He[te])?ne=He[te][ae]:ne=He[te],ve=!0):B.samples>0&&ie.useMultisampledRTT(B)===!1?ne=I.get(B).__webglMultisampledFramebuffer:Array.isArray(He)?ne=He[ae]:ne=He,O.copy(B.viewport),V.copy(B.scissor),X=B.scissorTest}else O.copy(_e).multiplyScalar(H).floor(),V.copy(Te).multiplyScalar(H).floor(),X=me;if(ae!==0&&(ne=hf),F.bindFramebuffer(w.FRAMEBUFFER,ne)&&oe&&F.drawBuffers(B,ne),F.viewport(O),F.scissor(V),F.setScissorTest(X),ve){let we=I.get(B.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+te,we.__webglTexture,ae)}else if(Ce){let we=te;for(let Ve=0;Ve<B.textures.length;Ve++){let He=I.get(B.textures[Ve]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ve,He.__webglTexture,ae,we)}}else if(B!==null&&ae!==0){let we=I.get(B.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,we.__webglTexture,ae)}R=-1},this.readRenderTargetPixels=function(B,te,ae,oe,ne,ve,Ce,Oe=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=I.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),we){F.bindFramebuffer(w.FRAMEBUFFER,we);try{let Ve=B.textures[Oe],He=Ve.format,Le=Ve.type;if(!G.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=B.width-oe&&ae>=0&&ae<=B.height-ne&&(B.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Oe),w.readPixels(te,ae,oe,ne,Ne.convert(He),Ne.convert(Le),ve))}finally{let Ve=k!==null?I.get(k).__webglFramebuffer:null;F.bindFramebuffer(w.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(B,te,ae,oe,ne,ve,Ce,Oe=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=I.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),we)if(te>=0&&te<=B.width-oe&&ae>=0&&ae<=B.height-ne){F.bindFramebuffer(w.FRAMEBUFFER,we);let Ve=B.textures[Oe],He=Ve.format,Le=Ve.type;if(!G.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Je),w.bufferData(w.PIXEL_PACK_BUFFER,ve.byteLength,w.STREAM_READ),B.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Oe),w.readPixels(te,ae,oe,ne,Ne.convert(He),Ne.convert(Le),0);let nt=k!==null?I.get(k).__webglFramebuffer:null;F.bindFramebuffer(w.FRAMEBUFFER,nt);let vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Kh(w,vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Je),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ve),w.deleteBuffer(Je),w.deleteSync(vt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,te=null,ae=0){let oe=Math.pow(2,-ae),ne=Math.floor(B.image.width*oe),ve=Math.floor(B.image.height*oe),Ce=te!==null?te.x:0,Oe=te!==null?te.y:0;ie.setTexture2D(B,0),w.copyTexSubImage2D(w.TEXTURE_2D,ae,0,0,Ce,Oe,ne,ve),F.unbindTexture()};let ff=w.createFramebuffer(),uf=w.createFramebuffer();this.copyTextureToTexture=function(B,te,ae=null,oe=null,ne=0,ve=null){ve===null&&(ne!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=ne,ne=0):ve=0);let Ce,Oe,we,Ve,He,Le,Je,nt,vt,ht=B.isCompressedTexture?B.mipmaps[ve]:B.image;if(ae!==null)Ce=ae.max.x-ae.min.x,Oe=ae.max.y-ae.min.y,we=ae.isBox3?ae.max.z-ae.min.z:1,Ve=ae.min.x,He=ae.min.y,Le=ae.isBox3?ae.min.z:0;else{let ln=Math.pow(2,-ne);Ce=Math.floor(ht.width*ln),Oe=Math.floor(ht.height*ln),B.isDataArrayTexture?we=ht.depth:B.isData3DTexture?we=Math.floor(ht.depth*ln):we=1,Ve=0,He=0,Le=0}oe!==null?(Je=oe.x,nt=oe.y,vt=oe.z):(Je=0,nt=0,vt=0);let it=Ne.convert(te.format),De=Ne.convert(te.type),mt;te.isData3DTexture?(ie.setTexture3D(te,0),mt=w.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(ie.setTexture2DArray(te,0),mt=w.TEXTURE_2D_ARRAY):(ie.setTexture2D(te,0),mt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,te.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,te.unpackAlignment);let Qe=w.getParameter(w.UNPACK_ROW_LENGTH),Qt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),ts=w.getParameter(w.UNPACK_SKIP_PIXELS),en=w.getParameter(w.UNPACK_SKIP_ROWS),Vs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ht.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ht.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ve),w.pixelStorei(w.UNPACK_SKIP_ROWS,He),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Le);let gt=B.isDataArrayTexture||B.isData3DTexture,on=te.isDataArrayTexture||te.isData3DTexture;if(B.isDepthTexture){let ln=I.get(B),zt=I.get(te),Yt=I.get(ln.__renderTarget),zo=I.get(zt.__renderTarget);F.bindFramebuffer(w.READ_FRAMEBUFFER,Yt.__webglFramebuffer),F.bindFramebuffer(w.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Ri=0;Ri<we;Ri++)gt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,I.get(B).__webglTexture,ne,Le+Ri),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,I.get(te).__webglTexture,ve,vt+Ri)),w.blitFramebuffer(Ve,He,Ce,Oe,Je,nt,Ce,Oe,w.DEPTH_BUFFER_BIT,w.NEAREST);F.bindFramebuffer(w.READ_FRAMEBUFFER,null),F.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(ne!==0||B.isRenderTargetTexture||I.has(B)){let ln=I.get(B),zt=I.get(te);F.bindFramebuffer(w.READ_FRAMEBUFFER,ff),F.bindFramebuffer(w.DRAW_FRAMEBUFFER,uf);for(let Yt=0;Yt<we;Yt++)gt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ln.__webglTexture,ne,Le+Yt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ln.__webglTexture,ne),on?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,zt.__webglTexture,ve,vt+Yt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,zt.__webglTexture,ve),ne!==0?w.blitFramebuffer(Ve,He,Ce,Oe,Je,nt,Ce,Oe,w.COLOR_BUFFER_BIT,w.NEAREST):on?w.copyTexSubImage3D(mt,ve,Je,nt,vt+Yt,Ve,He,Ce,Oe):w.copyTexSubImage2D(mt,ve,Je,nt,Ve,He,Ce,Oe);F.bindFramebuffer(w.READ_FRAMEBUFFER,null),F.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else on?B.isDataTexture||B.isData3DTexture?w.texSubImage3D(mt,ve,Je,nt,vt,Ce,Oe,we,it,De,ht.data):te.isCompressedArrayTexture?w.compressedTexSubImage3D(mt,ve,Je,nt,vt,Ce,Oe,we,it,ht.data):w.texSubImage3D(mt,ve,Je,nt,vt,Ce,Oe,we,it,De,ht):B.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ve,Je,nt,Ce,Oe,it,De,ht.data):B.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ve,Je,nt,ht.width,ht.height,it,ht.data):w.texSubImage2D(w.TEXTURE_2D,ve,Je,nt,Ce,Oe,it,De,ht);w.pixelStorei(w.UNPACK_ROW_LENGTH,Qe),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Qt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ts),w.pixelStorei(w.UNPACK_SKIP_ROWS,en),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Vs),ve===0&&te.generateMipmaps&&w.generateMipmap(mt),F.unbindTexture()},this.initRenderTarget=function(B){I.get(B).__webglFramebuffer===void 0&&ie.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ie.setTextureCube(B,0):B.isData3DTexture?ie.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ie.setTexture2DArray(B,0):ie.setTexture2D(B,0),F.unbindTexture()},this.resetState=function(){P=0,D=0,k=null,F.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var mc={msi:"M16.362 10.042c-1.044.56-2.193 1.05-3.7 1.142a4.26 4.26 0 0 1-2.321-.556c-.155-.09-.51-.26-.503-.457.011-.242.582-.303.816-.306 5.262-.178 6.29-2.472 6.286-2.563 0-.083-.09.011-.09.011-1.38 1.777-4.937 1.973-4.937 1.973-.877.121-1.761-.08-2.215-.529a.794.794 0 0 1-.215-.39c-.102.122-.17.25-.291.379-.114.128-.458.499-.484.06-.019-.325.076-.393.2-.586a5.178 5.178 0 0 1 .193-.276c.374-.49.684-.997 1.123-1.402.037-.038.11-.075.09-.11a6.221 6.221 0 0 0-3.624 4.166 6.508 6.508 0 0 0-.23 1.72c0 .62.082 1.209.21 1.75.258 1.073.56 1.817 1.033 2.66.155-.211.219-.491.306-.752.098-.276.166-.642.302-.87.321-.528 2.079-.396 1.599-.763a3.613 3.613 0 0 1-.397-.359 7.083 7.083 0 0 1-.673-.831c-.412-.582-.756-1.285-.79-2.2.469 1.21 1.18 2.222 2.313 2.774.378.182.813.378 1.323.367-1.341-.253-2.162-1.285-2.717-2.374-.087-.17-.208-.332-.25-.476a.4.4 0 0 1-.011-.189c.076-.336.484-.17.726-.083a8.489 8.489 0 0 0 3.602.438 6.678 6.678 0 0 0 1.874-.476c.545-.227 1.04-.518 1.452-.896m-2.34 2.657a8.001 8.001 0 0 1-2.4-.189 3.969 3.969 0 0 1-1.754-.865c-.181-.166-.295-.469-.597-.397-.026.22.151.378.272.514a3.507 3.507 0 0 0 1.573.896c.835.257 2.003.283 2.906.038M11.35 10.22c-.178 0-.771-.098-.786.098-.012.121.245.212.381.25.53.136 1.255.086 1.784.037a8.515 8.515 0 0 0 2.098-.465c.99-.362 1.795-.88 2.457-1.55.181-.18.162-.234-.034-.067a6.365 6.365 0 0 1-1.769 1.032c-1.172.472-2.517.665-4.131.665m6.576-6.717c.136.034.299.027.37.068.133.08.133.273.224.431-.54.091-.718-.302-.972-.585.091.007.227.052.378.086M7.325 16.57c-.393-.613-2.39-3.19-.832-6.989 2.128-5.178 7.88-3.772 8.421-3.557.064-.434.257-.884.764-.994a1.712 1.712 0 0 1 .612 0c-.522.193-1.077.427-1.05.976.022.49.52.835.936.91 0 0 .33.072.567-.075a.019.019 0 0 0 .016-.012c.064-.037.12-.075.204-.105a.979.979 0 0 1 .529-.023c.049.011.143.09.227.087.052 0 .136-.076.211-.087.2-.038.397.072.582.147.125.053.465.099.488.273.011.12-.178.264-.28.34a1.765 1.765 0 0 1-.423.23c.56-.045 1.682-.48 1.512.246-.015.076-.057.14-.042.178.578-.197.76-.685.673-1.372-.076.022-.14.17-.2.215v-.004c0-.196.01-.491-.125-.612.068.359-.121.53-.382.654a6.176 6.176 0 0 0-.695-.975c-.027.113-.012.26-.046.37a.518.518 0 0 0-.438-.351c-.129-.02-.272.022-.427 0-.2-.034-.431-.174-.446-.325-.027-.25.423-.367.65-.428.049.163.117.295.17.45a1.693 1.693 0 0 1 .964-.43c.102 0 .329.037.363.113.079.162-.129.355-.19.427-.037.038-.098.08-.079.102.39-.102.567-.355.84-.544.143.189.196.59.173.858.31-.303.318-.824.291-1.376a1.761 1.761 0 0 1 .749.597 1.943 1.943 0 0 0-.68-.756c-.1-.064-.228-.094-.303-.166-.068-.068-.151-.303-.242-.322-.113-.022-.265.11-.397.118-.238.019-.367-.144-.416-.378-.578.158-.8-.197-.937-.632-.023-.075-.023-.18-.06-.264-.042-.106-.273-.212-.394-.257a1.092 1.092 0 0 0-.548-.068c-.17.026-.294.113-.491.12-.476.027-.971-.18-1.357-.37A8.289 8.289 0 0 1 12.896.113c-.03-.038-.053-.094-.11-.113.125.385.348.707.556 1.005.639.915 1.47 1.58 2.283 2.215a1.308 1.308 0 0 1-.805-.208 4.165 4.165 0 0 1-.65-.416c-.85.726-2.548.81-3.916 1.134.567-.019 1.417.163 1.916.246h-.015c-2.389.094-4.449.794-5.877 2.147.37-.136.706-.306 1.118-.405-.59.537-1.171 1.096-1.644 1.75-.468.647-.967 1.33-.986 2.404.287-.28.578-.642.979-.847a13.108 13.108 0 0 0-.85 2.268c-.197.718-.492 1.913-.02 2.582.03-.238.03-.51.19-.624.28.661.76 1.996 2.26 3.319m5.68-14.095c.114.102.333.273.465.265.208 0 .314-.189.458-.272-.719-.321-1.388-.786-2.034-1.168.098.151.227.28.355.435.239.272.477.506.756.74m-8.05 5.16c.075.155 0 .366.011.517.234-.635.688-1.134 1.119-1.572.023-.026.087-.08.049-.072-.227.11-.355.314-.665.34-.174-.196-.174-.793.06-.922.288.087.477-.162.446-.427-.056-.423-.578-.707-.816-.877.125.159.367.303.423.537.02.083.015.242-.075.268-.133.038-.208-.11-.34-.09-.114.018-.167.219-.19.359a2.76 2.76 0 0 0-.03.529c0 .087.034.219-.03.283-.08-.038-.098-.136-.132-.215-.125-.276-.34-.647-.254-1.013.057-.023.163.007.2-.03.02-.227-.143-.443-.29-.586a.983.983 0 0 0-.926-.227c.211.038.68.068.684.302 0 .087-.102.212-.129.28-.166.408.023.93.22 1.194.113.152.28.295.181.575-.128-.008-.246-.09-.363-.155-.166-.095-.34-.185-.423-.329-.083-.162-.09-.325-.204-.446-.284-.321-.896-.544-1.342-.272.378-.011.73.011.877.26a1.119 1.119 0 0 1 .12.454c.008.068-.01.16.023.208.057.098.235.083.34.144.14.08.227.298.382.435a1.02 1.02 0 0 0 .133.102c.242.143.816.196.937.446m3.046 10.057c-.578.306-.914.907-.986 1.67.113-.302.43-.46.767-.615.216-.099.601-.197.662-.397.053-.155.037-.405-.038-.507-.083-.113-.227-.147-.405-.15m1.406 2.683a1.708 1.708 0 0 0-.907 1.38c.117-.28.424-.398.734-.53.189-.076.517-.162.578-.317.045-.125.045-.326-.023-.416-.064-.095-.283-.167-.382-.121m1.701 1.625c-.321.287-.506.88-.476 1.444.08-.321.325-.446.605-.631.162-.102.491-.261.552-.42a.469.469 0 0 0-.118-.461c-.181-.151-.453-.026-.567.072m2.627.567c-.313.276-.415.831-.34 1.432.076-.302.238-.45.454-.635.128-.113.332-.264.374-.42.068-.256-.208-.51-.491-.377m.544-6.085c.174.022.34.113.476.158.011-.049-.05-.071-.08-.098-.385-.329-1.277-.196-1.473.208.034.072.155.076.173.162.016.091-.117.223-.185.295-.177.193-.344.303-.544.439-.098.068-.185.181-.302.17.06-.238.189-.333.29-.537.076-.136.25-.499.152-.646-.057-.095-.355-.046-.4-.151-.039-.087.03-.197.079-.25.14-.151.43-.234.687-.287-.393 0-1.103.132-1.27.457-.113.22-.015.53.231.556.095.306-.151.684-.333.824a.344.344 0 0 1-.15.083c-.303.038-.22-.31-.296-.53-.026-.075-.075-.139-.12-.2-.084.783.086 1.554.264 2.17-.019-.215.015-.43.151-.495.31-.151.726.075 1.089.098.378.019.597-.212.858-.22.136 0 .234.092.359.061.087-.022.159-.181.234-.28a1.017 1.017 0 0 1 .265-.256c.359-.208.73.075.967.208-.211-.39-.914-.688-1.451-.428-.113.053-.204.193-.336.265-.205.121-.48.087-.745.076-.09-.008-.189.019-.26-.042.067-.34.392-.351.634-.499.348-.208.68-.525.718-1.02 0-.068-.026-.163.027-.227.049-.068.174-.076.29-.06m3.138 5.204c-.136-.17-.446-.125-.488.087-.038.215.151.438.284.574a1.126 1.126 0 0 0 .514.36c.011 0 .019.018.022 0a1.01 1.01 0 0 1-.215-.477c-.038-.211-.026-.43-.12-.548m.585-9.343c.359.026.847.14.979.348-.087-.284-.631-1.867-3.156-1.758.503.151 1.077.321 1.512.597.132.08.325.204.302.405-.026.223-.446.434-.748.457-.325.023-.575-.128-.764-.227.321.409.847.715 1.591.635-.018-.094-.143-.204-.09-.347.038-.099.2-.125.374-.114m2.086 6.04c-.098.023-.219.163-.208.302.02.19.254.28.465.265a1.175 1.175 0 0 0 .718-.291c-.396.102-.672-.34-.975-.276m.34-.922c.235-.34.31-.896.393-1.414.042-.276.08-.529.16-.733.09-.22.241-.393.294-.616.05-.216-.038-.37-.113-.548-.174-.4-.348-.798-.673-1.002-.386-.245-.987-.177-1.535-.132a18.282 18.282 0 0 0-.767.076 5.216 5.216 0 0 1-.794.064c-1.096-.02-1.727-.548-1.848-1.542 0 0 0-.012-.011-.008-.151.99.408 1.576 1.21 1.75.064.136.21.257.162.446-.053.227-.424.234-.684.2a1.425 1.425 0 0 1-.658-.28 3.383 3.383 0 0 1-.854-1 2.699 2.699 0 0 0 2.721 1.836c.48-.034.919-.14 1.3-.287-.555 0-1.292.019-1.451-.367a.503.503 0 0 1 .06-.438c.47.056.889-.046 1.282-.068a2.744 2.744 0 0 1 .96.117 1.22 1.22 0 0 1 .642.438c.272.4.303.987.204 1.561a7.181 7.181 0 0 1-.453 1.41c-.37.922-1.111 2.317-1.697 2.835-.703.593-1.584.937-2.608 1.202a6.66 6.66 0 0 1-1.323.208c-1.054.045-1.901-.102-2.46-.598a2.445 2.445 0 0 1-.605-.914 6.474 6.474 0 0 1-.363-3.04c-.038-.007-.064.035-.083.046-.03.03-.057.065-.09.091-.371.333-1.146.813-1.834.488a.635.635 0 0 1-.314-.288c-.189-.363.095-.676.314-.846.162-.125.382-.284.654-.216.162.038.416.246.416.416 0 .098-.223.28-.394.28-.177 0-.29-.144-.377-.227-.016-.027-.046-.087-.087-.06-.19.83.986.8 1.39.404.348-.34.48-1.062.163-1.52-.189-.264-.54-.366-.93-.31-.347.053-.812.152-1.028.314-.302.235-.34.726-.46 1.111a3.651 3.651 0 0 1-.454.972c-.027.038-.072.064-.065.11.465.03.862.15 1.002.487a.907.907 0 0 1 .038.465c-.065.302-.238.555-.102.915.226.597 1.092.71 1.36 1.254.114.223.091.537.235.756.177.269.597.238.986.303.22.045.439.09.605.192.321.19.332.632.718.768.23.075.43-.038.624-.091.15-.042.31-.064.453-.09.337-.054.582.026.9.12a1.406 1.406 0 0 0 .895 0c.257-.098.443-.276.643-.438.408-.325.809-.631 1.353-.805.552-.174 1.21-.261 1.512-.643a2.124 2.124 0 0 0 .302-.839c.14-.631.344-1.202.639-1.652.151-.226.37-.4.525-.623m1.24-4.12c-.087.117-.28.132-.408.212-.027.46.476-.02.408-.216m.19 2.192c-.186.121-.553-.064-.711.095-.084.605.653.159.729-.068 0-.015 0-.03-.023-.027",dell:"M17.963 14.6V9.324h1.222v4.204h2.14v1.07h-3.362zm-9.784-3.288l2.98-2.292c.281.228.56.458.841.687l-2.827 2.14.611.535 2.827-2.216c.281.228.56.458.841.688a295.83 295.83 0 0 1-2.827 2.216l.61.536 2.83-2.295-.001-1.986h1.223v4.204h2.216v1.07h-3.362v-1.987c-.995.763-1.987 1.529-2.981 2.292l-2.981-2.292c-.144.729-.653 1.36-1.312 1.694-.285.147-.597.24-.915.276-.183.022-.367.017-.551.017H3.516V9.325H5.69a2.544 2.544 0 0 1 1.563.557c.454.36.778.872.927 1.43m-3.516-.917v3.21l.953-.001a1.377 1.377 0 0 0 1.036-.523 1.74 1.74 0 0 0 .182-1.889 1.494 1.494 0 0 0-.976-.766c-.166-.04-.338-.03-.507-.032h-.688zM11.82 0h.337a11.94 11.94 0 0 1 5.405 1.373 12.101 12.101 0 0 1 4.126 3.557A11.93 11.93 0 0 1 24 11.82v.36a11.963 11.963 0 0 1-3.236 8.033A11.967 11.967 0 0 1 12.182 24h-.361a11.993 11.993 0 0 1-4.145-.806 12.04 12.04 0 0 1-4.274-2.836A12.057 12.057 0 0 1 .576 15.67 12.006 12.006 0 0 1 0 12.181v-.361a11.924 11.924 0 0 1 1.992-6.396 12.211 12.211 0 0 1 4.71-4.172A11.875 11.875 0 0 1 11.82 0m-.153 1.23a10.724 10.724 0 0 0-6.43 2.375 10.78 10.78 0 0 0-3.319 4.573 10.858 10.858 0 0 0 .193 8.12 10.788 10.788 0 0 0 3.546 4.421 10.698 10.698 0 0 0 4.786 1.946c1.456.209 2.955.124 4.376-.26a10.756 10.756 0 0 0 5.075-3.062 10.742 10.742 0 0 0 2.686-5.28 10.915 10.915 0 0 0-.122-4.682 10.77 10.77 0 0 0-7.098-7.626 10.78 10.78 0 0 0-3.693-.525z",acer:"M23.943 9.364c-.085-.113-.17-.198-.595-.226-.113 0-.453-.029-1.048-.029-1.56 0-2.636.482-3.175 1.417.142-.935-.765-1.417-2.749-1.417-2.324 0-3.798.935-4.393 2.834-.226.709-.226 1.276-.056 1.73h-.567c-.425.027-.992.056-1.36.056-.85 0-1.39-.142-1.588-.425-.17-.255-.17-.737.057-1.446.368-1.162 1.247-1.672 2.664-1.672.737 0 1.445.085 1.445.085.085 0 .142-.113.142-.198l-.028-.085-.057-.397c-.028-.255-.227-.397-.567-.453-.311-.029-.567-.029-.907-.029h-.028c-1.842 0-3.146.624-3.854 1.814.255-1.219-.596-1.814-2.551-1.814-1.105 0-1.9.029-2.353.085-.368.057-.595.199-.68.454l-.17.51c-.028.085.029.142.142.142.085 0 .425-.057.992-.086a24.816 24.816 0 0 1 1.672-.085c1.077 0 1.559.284 1.389.822-.029.114-.114.199-.255.227-1.02.17-1.842.284-2.438.369-1.7.226-2.692.736-2.947 1.587-.369 1.162.538 1.728 2.72 1.728 1.078 0 2.013-.056 2.75-.198.425-.085.652-.17.737-.453l.396-1.304c-.028 1.304.85 1.955 2.721 1.955.794 0 1.559-.028 1.927-.085.369-.056.567-.141.652-.425l.085-.396c.397.623 1.276.935 2.608.935 1.417 0 2.239-.029 2.465-.114a.523.523 0 0 0 .369-.311l.028-.085.17-.539c.029-.085-.028-.142-.142-.142l-.906.057c-.596.029-1.077.057-1.418.057-.651 0-1.076-.057-1.332-.142-.368-.142-.538-.397-.51-.822l2.863-.368c1.275-.17 2.154-.567 2.579-1.19l-.992 3.315c-.028.057 0 .114.028.142.029.028.085.057.199.057h1.19c.198 0 .283-.114.312-.199l1.048-3.656c.142-.481.567-.708 1.36-.708.71 0 1.22 0 1.56.028h.028c.057 0 .17-.028.255-.17l.17-.51c0-.085 0-.17-.057-.227zM4.841 13.73c-.368.057-.907.085-1.587.085-1.219 0-1.729-.255-1.587-.737.113-.34.425-.567.935-.624l2.75-.368zm12.669-2.95c-.114.369-.652.624-1.616.766l-2.295.311.056-.198c.199-.624.454-1.02.794-1.247.34-.227.907-.34 1.7-.34 1.05.028 1.503.255 1.36.708Z",asus:"M23.904 10.788V9.522h-4.656c-.972 0-1.41.6-1.482 1.182v.018-1.2h-1.368v1.266h1.362zm-6.144.456l-1.368-.078v1.458c0 .456-.228.594-1.02.594H14.28c-.654 0-.93-.186-.93-.594v-1.596l-1.386-.102v1.812h-.03c-.078-.528-.276-1.14-1.596-1.23L6 11.22c0 .666.474 1.062 1.218 1.14l3.024.306c.24.018.414.09.414.288 0 .216-.18.24-.456.24H5.946V11.22l-1.386-.09v3.348h5.646c1.26 0 1.662-.654 1.722-1.2h.03c.156.864.912 1.2 2.19 1.2h1.41c1.494 0 2.202-.456 2.202-1.524zm4.398.258l-4.338-.258c0 .666.438 1.11 1.182 1.17l3.09.24c.24.018.384.078.384.276 0 .186-.168.258-.516.258h-4.212v1.29h4.302c1.356 0 1.95-.474 1.95-1.554 0-.972-.534-1.338-1.842-1.422zm-10.194-1.98h1.386v1.266h-1.386zM3.798 11.07l-1.506-.15L0 14.478h1.686zm7.914-1.548h-4.23c-.984 0-1.416.612-1.518 1.2v-1.2H3.618c-.33 0-.486.102-.642.33l-.648.936h9.384Z",hp:"M12.0069 24h-.3572l2.459-6.7453h3.3796c.5907 0 1.2364-.4533 1.4424-1.0166l2.6652-7.3085c.4396-1.1952-.2473-2.1706-1.525-2.1706h-4.6983l-3.929 10.798-2.2255 6.127C3.929 22.434 0 17.6806 0 12.007 0 6.498 3.7092 1.8546 8.7647.4396L6.4705 6.759 2.6514 17.2547h2.5415L8.4488 8.339h1.9095l-3.2558 8.9158H9.644l3.0223-8.3251c.4396-1.1952-.2473-2.1706-1.525-2.1706h-2.143l2.459-6.7453C11.636 0 11.8145 0 11.9931 0 18.6285 0 24 5.3715 24 12.007c.0137 6.6216-5.3578 11.993-11.9931 11.993zM19.2742 8.325h-1.9096l-2.6789 7.336h1.9096l2.6789-7.336z",lenovo:"M21.044 12.288c0 .5-.343.867-.815.867-.464 0-.827-.38-.827-.867 0-.51.343-.868.815-.868.464 0 .827.381.827.868zm-14.305-.92a.787.787 0 0 0-.651.307.991.991 0 0 0-.172.738l1.479-.614a.708.708 0 0 0-.656-.43zm6.963.052c-.472 0-.816.358-.816.868 0 .486.364.867.828.867.472 0 .815-.368.815-.867 0-.487-.363-.868-.827-.868zM24 7.997v8.006H0V7.997h24zM5.01 13.05H3.088V9.825H2.23v4.003h2.78v-.777zm1.137-.094l2.163-.897a1.667 1.667 0 0 0-.37-.86c-.284-.33-.704-.505-1.216-.505-.931 0-1.633.686-1.633 1.593 0 .93.704 1.593 1.726 1.593.572 0 1.158-.272 1.432-.589l-.535-.411c-.357.264-.56.326-.885.326-.292 0-.52-.09-.682-.25zm5.57-1.039c0-.709-.507-1.223-1.252-1.223a1.28 1.28 0 0 0-1.005.494v-.442h-.846v3.081h.846v-1.753c0-.316.245-.651.698-.651.35 0 .712.243.712.651v1.753h.847v-1.91zm3.647.37c0-.904-.725-1.593-1.65-1.593-.933 0-1.663.7-1.663 1.593 0 .903.726 1.592 1.651 1.592.932 0 1.662-.7 1.662-1.592zm2.066 1.54l1.268-3.081h-.967l-.765 2.099-.765-2.1h-.966l1.268 3.081h.927zm4.449-1.54c0-.904-.725-1.593-1.65-1.593-.932 0-1.662.7-1.662 1.593 0 .903.725 1.592 1.65 1.592.932 0 1.662-.7 1.662-1.592z"};function Ps(i,e,t,n,s,r,a,o,c=1024){let l=document.createElement("canvas");l.width=c,l.height=Math.round(c*r/s);let h=l.getContext("2d");h.scale(c/s,l.height/r),o(h,s,r);let f=new Kn(l);f.colorSpace=Mt,f.anisotropy=4;let u=new At(new bn(s,r),new An({map:f,transparent:!0,depthWrite:!1}));a==="top"?u.rotation.x=-Math.PI/2:a==="back"?u.rotation.y=Math.PI:a==="left"?u.rotation.y=-Math.PI/2:a==="right"&&(u.rotation.y=Math.PI/2),u.position.set(e,t,n),i.add(u)}function Bt(i,e,t,n,s,r,a="bold"){i.fillStyle=r,i.font=a+" "+s+"px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function Or(i,e,t,n,s,r){i.save(),i.translate(t,n),i.scale(s/24,s/24),i.translate(-12,-12),i.fillStyle=r,i.fill(new Path2D(mc[e])),i.restore()}function $i(i,e,t,...n){i.beginPath(),i.strokeStyle=e,i.lineWidth=t;for(let s=0;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function _t(i,e,t,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()}function In(i,e,...t){i.beginPath();for(let n=0;n<t.length;n+=2)i.lineTo(t[n],t[n+1]);i.closePath(),i.fillStyle=e,i.fill()}function B0(i,e,t,n){let s=i.design,r=i.tint,a=t/2,o=n/2,l=["alu","sky","frost"].includes(i.finish)||i.features.includes("silverlid")?"#515966":"#cdd0d6";if(["spin","zen"].includes(s))for(let h=2;h<t;h+=1.3)e.beginPath(),e.arc(a,o,h,0,Math.PI*2),e.strokeStyle="#6b748333",e.lineWidth=.25,e.stroke();if(["think","carbon"].includes(s))e.save(),e.translate(41,25),e.rotate(-.29),Bt(e,"ThinkPad",0,0,12,l,"italic bold"),_t(e,-15.5,-5.7,2.7,2.7,1.35,"#ff2445"),e.restore(),s==="carbon"&&Bt(e,"X1",t-23,20,14,"#de3544","italic 900");else if(i.maker==="lenovo"){if(_t(e,t-16,n-49,10,42,1,"#646774"),e.save(),e.translate(t-11,n-28),e.rotate(-Math.PI/2),Or(e,"lenovo",0,0,34,"white"),e.restore(),s==="legionY")for(let h=0;h<3;h++)e.save(),e.translate(a,o),e.rotate(h*2.0944),In(e,"#36c1e6",-4,0,0,34,4,0,0,-5),e.restore();if(["loq","legion"].includes(s)&&(e.save(),e.translate(20,40),e.rotate(-Math.PI/2),Bt(e,s.toUpperCase(),0,0,14,l,"900"),e.restore()),s==="gaming")for(let h of[1,-1])e.save(),e.translate(a,o),e.scale(h,1),In(e,"#11121b55",a,-o,a,o,a-9,o,a-36,-o),e.restore()}else if(s.startsWith("tuf")){for(let h of[-1,1]){if(e.save(),e.translate(a,o),e.scale(h,1),In(e,"#10131c41",a,-o,48,0,a,o),$i(e,s==="tuf1"?r:"#ffffff38",1,a-5,-o+4,53,0,a-5,o-4),s==="tuf4")for(let f=0;f<13;f++)$i(e,"#00000026",.8,a-45+f*3,-o,a-45+f*3,o);(s==="tuf3"||s==="tuf4")&&In(e,"#11161d",2,-11,28,-11,18,0,11,0,11,8,2,14,2,-4,17,-4,18,-6,2,-6),e.restore()}["tuf1","tuf2"].includes(s)&&Or(e,"asus",a,o,55,"#e13334")}else if(s==="rog"){for(let h=0;h<t;h+=3)$i(e,"#0e111750",.65,h,0,0,h*.63);e.save(),e.translate(t*.76,n*.33),e.rotate(-.25),In(e,l,-35,7,-9,-10,36,-13,15,4,24,-7,-7,-4),In(e,l,-32,9,13,-4,-1,12,-21,14,-10,9,0,8,-2,4),e.restore()}else if(s==="zephyrus"){for(let h=6;h<n-10;h+=3)for(let f=h*1.45;f<t-7;f+=3)_t(e,f,h,.9,.9,.45,"#6c7484");_t(e,12,n-23,59,13,1,"#8e949d"),Bt(e,"REPUBLIC OF GAMERS",42,n-16,3,"#151921")}else if(s==="vivo")_t(e,t-83,o-14,79,28,2,"#b7b9c3"),Bt(e,"ASUS Vivobook",t-45,o,6,"#676b75");else if(s==="omen"){for(let h of[-1,1])$i(e,r,.65,0,o-h*o,t,o+h*o);In(e,r,a-14,45,a,29,a+14,45,a,62),Bt(e,"OMEN",a,73,6,r)}else if(s==="victus")In(e,l,a-24,o-12,a-10,o-12,a,o+1,a+10,o-12,a+24,o-12,a,o+19),Bt(e,"VICTUS",a,o+27,4,l);else if(s==="predator"){for(let h of[-1,1])e.save(),e.translate(a,o),e.scale(h,1),In(e,l,1,-7,11,-4,19,-16,15,5,8,4,3,17),e.restore();Bt(e,"PREDATOR",a,o+24,6,l)}else if(s.startsWith("nitro")){for(let h of[-1,1])for(let f=0;f<3;f++)$i(e,f===1?"#942a38":"#416294",.65,a+h*(a-26-f*4),0,a+h*(a-26-f*4),o*.6,a+h*(a-71-f*4),o,a+h*(a-71-f*4),n);Or(e,"acer",a,s==="nitro2"?20:o,45,"#838894")}else if(s==="huawei")Bt(e,"H U A W E I",a,o,11,"#424956");else if(s==="elite2")for(let h=0;h<4;h++)$i(e,l,4,a-9+h*10,o-22,a-24+h*10,o+[22,6,22,6][h]);else if(s==="modern")Bt(e,"MSI",a,o*.62,18,l,"italic 900");else{let h=s==="aspire"&&i.name.includes("E1"),f=s==="pavilion"||s==="g3"?r:s==="dragon"?"#d50926":s==="katana"?"#444953":l;Or(e,i.maker,h?50:a,i.maker==="msi"?n*.28:o,i.maker==="acer"||i.maker==="asus"?53:38,f)}}function P0(i,e,t,n){let s=i.features.includes("game"),r=i.tint,a=e.createLinearGradient(0,0,t,n);a.addColorStop(0,s?"#080811":"#10182d"),a.addColorStop(.85,r),a.addColorStop(1,"#111728"),e.fillStyle=a,e.fillRect(0,0,t,n);let o=i.design.split("").reduce((c,l)=>c+l.charCodeAt(0),0)%4;for(let c=0;c<48;c++){let l=c/48;e.beginPath(),e.moveTo(-2,n*(.35+l*.48)),s?(e.lineTo(t*.37,n*(.1+l*.6)),e.lineTo(t*.57,n*(.66+l*.28)),e.lineTo(t,n*l*.38)):e.bezierCurveTo(t*.32,n*(o*.6-l),t*.56,n*(1.9-o*.5+l*.3),t,n*(.1+l*.7)),e.strokeStyle=c%4?"#08122b44":"#e4faff73",e.lineWidth=c%4?5:1,e.stroke()}if(s){let c={legionY:"LEGION",legion:"LEGION",loq:"LOQ",rog:"ROG",zephyrus:"ZEPHYRUS",nitro:"NITRO",nitro2:"NITRO",gaming:"IdeaPad Gaming",dragon:"MSI",katana:"KATANA",pavilion:"PAVILION",g3:"G3"}[i.design]||(i.design.startsWith("tuf")?"TUF GAMING":i.design.toUpperCase());e.shadowBlur=15,e.shadowColor="#080812",Bt(e,c,t/2,n*.46,62,"#fff","italic 900"),e.shadowBlur=0}else mc[i.maker]?Or(e,i.maker,t*.16,n*.23,i.maker==="dell"||i.maker==="hp"?103:159,"#fff"):Bt(e,"HUAWEI",t*.22,n*.24,46,"white");Bt(e,"ByteBridge",t/2,n-36,22,"#ffffffcd")}function gc(i,e,t,n,s){let r=i.ports[s];if(r==="-")return;let a={A:14,B:14,C:9,H:15,E:15,J:5,P:6,D:17,N:9,K:18,S:26,M:14,L:6,V:29,X:43},o=5,c=[...r].reduce((f,u)=>f+a[u]+o,-o),l=s===2?(t-c)/2:10;s===1&&(e.translate(t,0),e.scale(-1,1));let h=n*.48;for(let f of r){let u=a[f],p="#050609",g="#9ba2a9";if(f==="X")for(let S=0;S<12;S++)_t(e,l+S*3.5,h-n*.31,2.4,n*.62,.3,p);else if(f==="J"||f==="P")_t(e,l-.5,h-u/2-.5,u+1,u+1,u/2+.5,g),_t(e,l,h-u/2,u,u,u/2,p),f==="P"&&_t(e,l+2,h-1,2,2,1,"#e7bf69");else if(f==="H"||f==="V"){let S=f==="H"?2.4:3.7;if(In(e,g,l,h-S,l+u,h-S,l+u-2,h+S,l+2,h+S),In(e,p,l+.7,h-S+.5,l+u-.7,h-S+.5,l+u-2.4,h+S-.5,l+2.4,h+S-.5),_t(e,l+2,h-.5,u-4,.9,.1,"#948565"),f==="V")for(let m=0;m<5;m++)for(let d=-1;d<=1;d++)_t(e,l+5+4*m,h+1.6*d,.85,.85,.4,g)}else if(f==="E"){_t(e,l,h-4,u,8,.35,p),_t(e,l+4,h+3,u-8,3,.4,p);for(let S=0;S<8;S++)_t(e,l+2+S*1.45,h-3.4,.62,2,0,"#e2ab47")}else{let S=f==="C"?3.4:"SMKL".includes(f)?2.4:5.2,m=f==="C"?1.7:.4;_t(e,l-.45,h-S/2-.45,u+.9,S+.9,m+.45,g),_t(e,l,h-S/2,u,S,m,p),f==="C"?_t(e,l+1,h-.45,u-2,.9,.4,"#aaa"):"ABDN".includes(f)&&_t(e,l+.85,h-1.6,u-1.7,1.8,.15,f==="B"?"#327fd1":"#a0a5aa")}l+=u+o}}function k0(i,e,t,n,s,r,a,o,c){let l=U=>i.features.includes(U),h=l("num"),f=l("game"),u=l("pale"),p=Math.min((n-(l("sides")?36:20))/(h?19.5:15),19.2),g=Math.min(19,(s-(r+s/2)-82-(l("grill")?9:0))/6),S=-p*(h?9.75:7.5),m=r+(l("grill")?34:24),d=["Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Ins Del","~ 1 2 3 4 5 6 7 8 9 0 - = Back:2","Tab:1.5 Q W E R T Y U I O P [ ] |:1.5","Caps:1.8 A S D F G H J K L ; \u2019 Enter:2.2","Shift:2.3 Z X C V B N M , . / Shift:2.7","Ctrl:1.25 Fn Win Alt:1.25 _:4.5 Alt Ctrl \u2190 \u2191 \u2193 \u2192"],E=["Home End PgUp PgDn","Num / \xD7 \u2212","7 8 9 +","4 5 6 _","1 2 3 Ent","0:2 . _"],_=[],x=-2*S;e(f?592400:4409169,0,.1,m+g*2.5,x+2,.28,g*6+1,.12);for(let U=0;U<6;U++)for(let P of h?[0,1]:[0]){let D=P?S+15.5*p:S;for(let k of(P?E:d)[U].split(" ")){let[R,y]=k.split(":"),O=+y||1,V=O*p-2,X=D+O*p/2;if(D+=O*p,P&&R==="_")continue;let Q=P&&["Ent","+"].includes(R),Z=g*(Q?2:1)-(U===0?5:2),$=m+g*(U+(Q?.5:0)),K=l("rgb"),H=Math.floor((X-S)*4/x),fe=K?["#b377ff","#51afff","#6bedae","#ffc575"][H]:i.tint,ce=f&&["W","A","S","D"].includes(R),_e=ce&&i.design.startsWith("tuf")&&["tuf3","tuf4"].includes(i.design),Te=f&&!u;Te&&e(new Fe(fe).getHex(),X,.55,$,V+(ce?1.6:.6),.5,Z+(ce?1.6:.6),.23),e(_e?14867402:u?13093844:l("point")?2171690:1381917,X,1.45,$,V,1.8,Z,.89),R!=="_"&&_.push([R,X+n/2,$+s/2,_e||u?"#252931":Te?fe:"#e4e6ec"])}}return Ps(t,0,2.45,0,n,s,"top",U=>{for(let[k,R,y,O]of _)Bt(U,k,R,y,k.length===1?4.7:3.15,O);if(l("point")&&(U.save(),U.translate(n-40,s-22),U.rotate(-.27),Bt(U,"ThinkPad",0,0,9,"#bbc3cf","italic bold"),_t(U,-12,-4,2,2,1,"#f5284c"),U.restore()),f||i.design==="zen"||i.design==="huawei"){let k=n-21,R=m+s/2-13;_t(U,k-6,R-4,12,8,2,"#26282c"),Bt(U,"\u23FB",k,R,5,f?i.tint:"#fafafa")}if(l("buttons")&&l("point"))for(let k of[-1,1])$i(U,"#ee2436",.9,n/2+15*k,m+s/2+g*5.7,n/2+48*k,m+s/2+g*5.7);let P=16,D=s-27;_t(U,P,D,15,16,.7,i.name.includes("ACH")||i.name.includes("FA506")?"#913820":"#155699"),Bt(U,i.name.includes("ACH")||i.name.includes("FA506")?"RYZEN":"intel",P+7.5,D+8,3.8,"#fff"),f&&(_t(U,P+18,D,17,16,.7,"#191a1d"),_t(U,P+18,D+12,17,4,0,"#83ba24"),Bt(U,"GEFORCE",P+26.5,D+6,3,"#fafafa"))},1536),l("point")&&e(15207729,0,3,m+g*3.5,6,5,6,2),{start:m,step:g}}var Gr=new W;function pn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Gr.copy(e),Gr[n]=0,Gr.normalize();let l=.5*a/(a+o),h=1-Gr.angleTo(i)/c;return Math.sign(Gr[t])===1?h*l:o/(a+o)+l+l*(1-h)}var ks=class i extends un{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new W,l=new W,h=new W(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,S=new W,m=.5/a;for(let d=0,E=0;d<f.length;d+=3,E+=2)switch(c.fromArray(f,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[d+0]=h.x*Math.sign(c.x)+l.x*r,f[d+1]=h.y*Math.sign(c.y)+l.y*r,f[d+2]=h.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/g)){case 0:S.set(1,0,0),p[E+0]=pn(S,l,"z","y",r,n),p[E+1]=1-pn(S,l,"y","z",r,t);break;case 1:S.set(-1,0,0),p[E+0]=1-pn(S,l,"z","y",r,n),p[E+1]=1-pn(S,l,"y","z",r,t);break;case 2:S.set(0,1,0),p[E+0]=1-pn(S,l,"x","z",r,e),p[E+1]=pn(S,l,"z","x",r,n);break;case 3:S.set(0,-1,0),p[E+0]=1-pn(S,l,"x","z",r,e),p[E+1]=1-pn(S,l,"z","x",r,n);break;case 4:S.set(0,0,1),p[E+0]=1-pn(S,l,"x","y",r,e),p[E+1]=1-pn(S,l,"y","x",r,t);break;case 5:S.set(0,0,-1),p[E+0]=pn(S,l,"x","y",r,e),p[E+1]=1-pn(S,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Go(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new at,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=O0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let S=0;S<a[h].length;++S)p.push(a[h][S][u]);let g=O0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function O0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Et(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<t;g++){let S=h.getComponent(u,g);o.setComponent(u+f,g,S)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Sc=[{maker:"lenovo",name:"ThinkPad T480",aliases:["20l5","20l6"],size:[336.6,232.5,19.95],color:"black",shape:[77,10,0,101,14,0],features:["point","buttons"],reference:"https://laptopmedia.com/series/lenovo-thinkpad-t480/",ports:["CCBJ","LEHBJS","-"],finish:"ink",tint:"#345680",design:"think"},{maker:"lenovo",name:"ThinkPad T480s",aliases:["20l7","20l8"],size:[331,227,18.45],color:"black",shape:[79,9,0,100,11,0],features:["point","buttons"],reference:"https://laptopmedia.com/series/lenovo-thinkpad-t480s/",ports:["CBJE","LCBHS","-"],finish:"ink",tint:"#4772ac",design:"think"},{maker:"lenovo",name:"ThinkPad T490",aliases:["20n2","20n3"],size:[329,227,17.9],color:"black",shape:[78,9,0,100,9,0],features:["point","buttons"],reference:"https://laptopmedia.com/series/lenovo-thinkpad-t490-t495/",ports:["CCKBHJ","LEB","-"],finish:"ink",tint:"#5478a1",design:"think"},{maker:"lenovo",name:"ThinkPad T14 Gen 1",aliases:["20s0","20s1"],size:[329,227,17.9],color:"black",shape:[78,9,0,100,9,0],features:["point","buttons","grill"],reference:"https://laptopmedia.com/series/lenovo-thinkpad-t14-gen-1-intel/",ports:["CCKBHJ","LEB","-"],finish:"ink",tint:"#334a75",design:"think"},{maker:"lenovo",name:"ThinkPad X1 Carbon Gen 9",aliases:["20xw","20xx"],size:[315,221.6,14.9],color:"black",shape:[76,9,0,110,6,0],features:["point","buttons","tall","sides"],reference:"https://laptopmedia.com/series/lenovo-thinkpad-x1-carbon-9th-gen-2021/",ports:["CCBH","LBJ","-"],finish:"carbon",tint:"#b12843",design:"carbon"},{maker:"lenovo",name:"IdeaPad 3 15IIL05",aliases:["81we"],size:[362.2,253.4,19.9],color:"blue",shape:[80,13,-32,105,8,0],features:["num"],reference:"https://laptopmedia.com/series/lenovo-ideapad-3-15/",ports:["PHBBA","SJ","-"],finish:"navy",tint:"#957ab8",design:"lenovo"},{maker:"lenovo",name:"IdeaPad Gaming 3 15ACH6",aliases:["82k2"],size:[359.6,251.9,24.2],color:"black",shape:[82,12,-31,110,7,6],features:["num","game","cyan"],reference:"https://laptopmedia.com/series/lenovo-ideapad-gaming-3-15-2021/",ports:["PEHBCJ","B","-"],finish:"graphite",tint:"#34aed4",design:"gaming"},{maker:"lenovo",name:"Legion 5 15ACH6H",aliases:["82ju"],size:[362.56,260.61,25.75],color:"black",shape:[79,11,-30,105,6,23],features:["num","game","grill"],reference:"https://laptopmedia.com/series/lenovo-legion-5-15-2021/",ports:["CJ","B","ECBBHBP"],finish:"ink",tint:"#a153ff",design:"legion"},{maker:"lenovo",name:"Legion 5 Pro 16ACH6H",aliases:["82jq"],size:[356,264.2,26.85],color:"white",shape:[80,10,-32,120,6,24],features:["num","game","tall","cyan"],reference:"https://laptopmedia.com/series/lenovo-legion-5-pro-16/",ports:["CJ","B","ECBBHBP"],finish:"frost",tint:"#944cff",design:"legionY"},{maker:"lenovo",name:"LOQ 15IRH8",aliases:["82xv"],size:[359.6,264.8,25.2],color:"gray",shape:[74,10,-33,120,6,25],features:["num","game","cyan","grill"],reference:"https://laptopmedia.com/series/lenovo-loq-15i-15-intel-2023/",ports:["CJ","A","EBBHP"],finish:"slate",tint:"#39beff",design:"loq"},{maker:"asus",name:"X550VB",aliases:[],size:[380,251,32],color:"silver",shape:[78,12,-34,104,18,0],features:["num","optical"],reference:"https://laptopmedia.com/series/asus-x550vb/",ports:["PXVEHBA","JS","-"],finish:"alu",tint:"#3289de",design:"spin"},{maker:"asus",name:"X555L",aliases:[],size:[382,256,26],color:"silver",shape:[0,70,-31,106,18,0],features:["num","optical","darklid"],reference:"https://laptopmedia.com/series/asus-x555/",ports:["PXVEHBB","JAS","-"],finish:"charcoal",tint:"#d45164",design:"spin"},{maker:"asus",name:"TUF Gaming FX504",aliases:["fx504"],size:[384,262,25.1],color:"black",shape:[76,12,-32,104,17,0],features:["num","game","red"],reference:"https://laptopmedia.com/series/asus-tuf-gaming-fx504/",ports:["PEHABBJ","L","-"],finish:"ink",tint:"#ff3838",design:"tuf1"},{maker:"asus",name:"TUF Gaming FX505",aliases:["fx505"],size:[360,262,25.8],color:"black",shape:[78,13,-31,104,7,0],features:["num","game","red"],reference:"https://laptopmedia.com/series/asus-tuf-gaming-fx505/",ports:["PEHABBJ","L","-"],finish:"carbon",tint:"#ef2935",design:"tuf2"},{maker:"asus",name:"TUF Gaming A15 FA506",aliases:["fa506"],size:[359.8,256,24.9],color:"gray",shape:[72,16,-34,108,7,0],features:["num","game","amber","buttons"],reference:"https://laptopmedia.com/series/asus-tuf-gaming-a15-fa506/",ports:["PEHBBCJ","LA","-"],finish:"graphite",tint:"#f79323",design:"tuf3"},{maker:"asus",name:"TUF Gaming F15 FX507",aliases:["fx507"],size:[354,251,24.9],color:"gray",shape:[75,13,-31,130,6,4],features:["num","game","amber"],reference:"https://laptopmedia.com/series/asus-tuf-gaming-f15-fx507/",ports:["PXEHCCBJ","LB","-"],finish:"graphite",tint:"#e4b62f",design:"tuf4"},{maker:"asus",name:"ROG Zephyrus G14 GA401",aliases:["ga401"],size:[324,222,19.9],color:"gray",shape:[0,74,0,105,7,0],features:["game","sides","nocam","pale"],reference:"https://laptopmedia.com/series/asus-rog-zephyrus-g14-ga401/",ports:["PXHCJ","XCBB","-"],finish:"frost",tint:"#a57ebc",design:"zephyrus"},{maker:"asus",name:"ROG Strix G15 G513",aliases:["g513"],size:[354,259,27.2],color:"black",shape:[75,12,-24,130,6,21],features:["game","rgb","nocam"],reference:"https://laptopmedia.com/series/asus-rog-strix-g15-g513-2022/",ports:["XBAJ","X","BCCHEP"],finish:"carbon",tint:"#c835fa",design:"rog"},{maker:"asus",name:"VivoBook 15 X1504",aliases:["x1504"],size:[359.7,232.5,17.9],color:"silver",shape:[0,74,-24,130,7,0],features:["num","pale"],reference:"https://laptopmedia.com/series/asus-vivobook-15-x1504/",ports:["AJ","PHBBC","-"],finish:"alu",tint:"#28addd",design:"vivo"},{maker:"asus",name:"ZenBook 14 UX433",aliases:["ux433"],size:[319,199,15.9],color:"white",shape:[0,80,0,105,5,0],features:["pale","gold"],reference:"https://laptopmedia.com/series/asus-zenbook-14-ux433/",ports:["PBHC","AMJ","-"],finish:"frost",tint:"#458ae0",design:"zen"},{maker:"acer",name:"Aspire E1-572G",aliases:[],size:[382,256,25],color:"black",shape:[78,12,-33,105,18,0],features:["num","optical"],reference:"https://laptopmedia.com/series/acer-aspire-e1-572g/",ports:["PXEVHB","AJA","-"],finish:"ink",tint:"#93c648",design:"aspire"},{maker:"acer",name:"Aspire 3 A315-56",aliases:["a31556"],size:[363.4,247.5,19.9],color:"black",shape:[76,11,-32,105,9,0],features:["num"],reference:"https://laptopmedia.com/series/acer-aspire-3-a315-56/",ports:["PXHBB","AJ","-"],finish:"carbon",tint:"#b8e539",design:"aspire"},{maker:"acer",name:"Aspire 3 A315-58",aliases:["a31558"],size:[363.4,238.4,19.9],color:"silver",shape:[76,12,-31,106,9,0],features:["num"],reference:"https://laptopmedia.com/series/acer-aspire-3-a315-58/",ports:["PEHBB","AJ","-"],finish:"alu",tint:"#42be85",design:"aspire"},{maker:"acer",name:"Aspire 5 A515-51G",aliases:["a51551g"],size:[382,263,22],color:"black",shape:[0,78,-34,106,17,0],features:["num","optical"],reference:"https://laptopmedia.com/series/acer-aspire-5-a515-51-a515-51g/",ports:["LECHBS","PAAJ","-"],finish:"ink",tint:"#72b62d",design:"aspire"},{maker:"acer",name:"Aspire 5 A515-57",aliases:["a51557"],size:[362.9,237.8,17.9],color:"gray",shape:[0,77,-35,126,7,0],features:["num"],reference:"https://laptopmedia.com/series/acer-aspire-5-a515-57/",ports:["PECHBB","LBJ","-"],finish:"slate",tint:"#8baddb",design:"aspire"},{maker:"acer",name:"Nitro 5 AN515-54",aliases:["an51554"],size:[363,255,25.9],color:"black",shape:[0,58,-33,106,8,10],features:["num","game","red"],reference:"https://laptopmedia.com/series/acer-nitro-5-an515-54/",ports:["LECHB","PAAJ","-"],finish:"ink",tint:"#ef2c41",design:"nitro"},{maker:"acer",name:"Nitro 5 AN515-58",aliases:["an51558"],size:[360.4,271.1,26.9],color:"black",shape:[78,12,-33,111,7,18],features:["num","game","red","grill","rgb"],reference:"https://laptopmedia.com/series/acer-nitro-5-an515-58/",ports:["LEXBJ","XBB","PHC"],finish:"carbon",tint:"#e9406a",design:"nitro2"},{maker:"acer",name:"Predator Helios 300 PH315-55",aliases:["ph31555"],size:[359.4,276.4,25.9],color:"black",shape:[76,12,-34,110,7,21],features:["num","game","rgb","grill"],reference:"https://laptopmedia.com/series/acer-predator-helios-300-ph315-55/",ports:["LEXBJ","XBB","PCHN"],finish:"ink",tint:"#34aafa",design:"predator"},{maker:"hp",name:"EliteBook 840 G3",aliases:[],size:[338,237,19],color:"silver",shape:[0,65,0,100,14,0],features:["point","buttons","grill"],reference:"https://laptopmedia.com/series/hp-elitebook-840-g3/",ports:["LXVB","PCEKBDJ","-"],finish:"alu",tint:"#5184c6",design:"elite"},{maker:"hp",name:"EliteBook 840 G5",aliases:[],size:[326,234,17.9],color:"silver",shape:[77,10,0,110,9,0],features:["point","buttons","grill"],reference:"https://laptopmedia.com/series/hp-elitebook-840-g5/",ports:["LBXS","PHCEKBJ","-"],finish:"alu",tint:"#e3aa4d",design:"elite2"},{maker:"hp",name:"EliteBook 840 G9",aliases:[],size:[316,224,19.2],color:"silver",shape:[0,74,0,120,6,0],features:["tall","grill"],reference:"https://laptopmedia.com/series/hp-elitebook-840-g9/",ports:["HCC","BJ","-"],finish:"alu",tint:"#397ad7",design:"elite2"},{maker:"hp",name:"Pavilion Gaming 15-ec0000",aliases:["15ec0","15ec1"],size:[360,257,23.5],color:"black",shape:[0,49,-28,115,7,7],features:["num","game","green","grill"],reference:"https://laptopmedia.com/series/hp-pavilion-gaming-15-15-ec0000-ec1000/",ports:["PBH","SCEBJ","-"],finish:"ink",tint:"#7aca33",design:"pavilion"},{maker:"hp",name:"Pavilion Gaming 15-dk0000",aliases:["15dk0","15dk1"],size:[360,256,23.4],color:"black",shape:[0,51,-30,116,7,9],features:["num","game","green","grill"],reference:"https://laptopmedia.com/series/hp-pavilion-gaming-15-15-dk0000-dk1000/",ports:["HBCES","PBAJ","-"],finish:"ink",tint:"#62d262",design:"pavilion"},{maker:"hp",name:"OMEN 15-dc0000",aliases:["15dc0"],size:[360,263,26],color:"black",shape:[0,47,-30,103,8,11],features:["num","game","red","buttons","rgb"],reference:"https://laptopmedia.com/series/hp-omen-15-2018-15-dc0000/",ports:["XBJ","XBS","EHBNCP"],finish:"carbon",tint:"#e93934",design:"omen"},{maker:"hp",name:"Victus 15-fa0000",aliases:["15fa0","15fb0"],size:[357.88,255.01,23.5],color:"gray",shape:[0,69,-32,125,7,6],features:["num","game","grill"],reference:"https://laptopmedia.com/series/hp-victus-15-15-fa0000-fb0000/",ports:["PEHBJS","BCX","-"],finish:"navy",tint:"#87acf1",design:"victus"},{maker:"hp",name:"Pavilion 15-eg3000",aliases:["15eg3"],size:[360.17,233.93,18],color:"silver",shape:[0,78,-31,115,6,0],features:["num","pale"],reference:"https://laptopmedia.com/series/hp-pavilion-15-15-eg3000/",ports:["BJ","PHCB","-"],finish:"frost",tint:"#9bbfeb",design:"hp"},{maker:"dell",name:"Inspiron 15 3567",aliases:["inspiron3567"],size:[380,260,23.65],color:"black",shape:[77,12,-33,105,18,0],features:["num","optical"],reference:"https://laptopmedia.com/series/dell-inspiron-15-3567/",ports:["PEHBB","AJS","-"],finish:"ink",tint:"#208fea",design:"inspiron"},{maker:"dell",name:"Inspiron 15 3580",aliases:["inspiron3580"],size:[380,258,20.7],color:"black",shape:[78,11,-32,105,16,0],features:["num"],reference:"https://laptopmedia.com/series/dell-inspiron-15-3580/",ports:["PEHBB","ASJ","-"],finish:"graphite",tint:"#257ad8",design:"inspiron"},{maker:"dell",name:"Inspiron 15 3520",aliases:["inspiron3520"],size:[358.5,235.56,18.99],color:"silver",shape:[80,10,-32,115,7,0],features:["num"],reference:"https://laptopmedia.com/series/dell-inspiron-15-3520/",ports:["PHBB","AJS","-"],finish:"alu",tint:"#a45e46",design:"inspiron"},{maker:"dell",name:"G3 15 3590",aliases:["g33590"],size:[365.5,254,23.1],color:"black",shape:[0,54,-30,105,8,9],features:["num","game","cyan"],reference:"https://laptopmedia.com/series/dell-g3-15-3590/",ports:["PCHBE","LAAJS","-"],finish:"carbon",tint:"#2299ff",design:"g3"},{maker:"dell",name:"XPS 13 9360",aliases:[],size:[304,200,15],color:"black",shape:[0,80,0,105,5,0],features:["silverlid","chin"],reference:"https://laptopmedia.com/series/dell-xps-13-9360/",ports:["PCBJ","LBS","-"],finish:"carbon",tint:"#4681c8",design:"xps"},{maker:"dell",name:"XPS 13 9300",aliases:[],size:[296,199,14.8],color:"black",shape:[0,83,0,112,4,0],features:["silverlid","tall"],reference:"https://laptopmedia.com/series/dell-xps-13-9300/",ports:["CM","CJ","-"],finish:"ink",tint:"#bf9062",design:"xps"},{maker:"dell",name:"XPS 13 9315",aliases:[],size:[295.4,199.4,13.99],color:"blue",shape:[0,83,0,112,4,0],features:["tall","pale"],reference:"https://laptopmedia.com/series/dell-xps-13-9315/",ports:["C","C","-"],finish:"sky",tint:"#79b9fd",design:"xps"},{maker:"msi",name:"GF63 8RC",aliases:["gf638"],size:[359,254,21.7],color:"black",shape:[76,10,0,105,7,5],features:["game","red"],reference:"https://laptopmedia.com/series/msi-gf63-8rx/",ports:["PXB","LEBBCJJ","H"],finish:"carbon",tint:"#f22734",design:"dragon"},{maker:"msi",name:"Thin GF63 12VE",aliases:["gf6312v"],size:[359,254,21.7],color:"black",shape:[75,11,0,105,7,6],features:["game","red"],reference:"https://laptopmedia.com/series/msi-thin-gf63-12vx/",ports:["PXB","LEBBCJJ","H"],finish:"carbon",tint:"#d02139",design:"dragon"},{maker:"msi",name:"Katana GF66 11UC",aliases:["gf6611"],size:[359,259,24.9],color:"black",shape:[77,12,-30,105,7,7],features:["num","game","red"],reference:"https://laptopmedia.com/series/msi-katana-gf66/",ports:["PXBA","EHBCJ","-"],finish:"ink",tint:"#f3313a",design:"katana"},{maker:"msi",name:"Modern 14 C12M",aliases:[],size:[319.9,223,19.35],color:"gray",shape:[0,77,0,105,7,0],features:[],reference:"https://laptopmedia.com/series/msi-modern-14-c12mx/",ports:["PHCBJ","AAM","-"],finish:"alu",tint:"#876aca",design:"modern"},{maker:"huawei",name:"MateBook D 14 2021",aliases:["nblkwax9x"],size:[322.5,214.8,15.9],color:"silver",shape:[0,70,0,120,6,0],features:["nocam"],reference:"https://laptopmedia.com/series/huawei-matebook-d-14-2021/",ports:["CBH","AJ","-"],finish:"alu",tint:"#df73bd",design:"huawei"},{maker:"huawei",name:"MateBook D 15 2021",aliases:["bohwax9x"],size:[357.8,229.9,16.9],color:"silver",shape:[0,72,0,120,6,0],features:["nocam"],reference:"https://laptopmedia.com/series/huawei-matebook-d-15-2021/",ports:["CBH","AAJ","-"],finish:"alu",tint:"#46bddd",design:"huawei"},{maker:"huawei",name:"MateBook D 16",aliases:["rlef"],size:[356.7,248.7,18.4],color:"gray",shape:[0,73,-30,120,6,0],features:["num","tall"],reference:"https://laptopmedia.com/series/huawei-matebook-d-16/",ports:["CCHJ","BA","-"],finish:"slate",tint:"#427ed0",design:"huawei"}];var ji=i=>String(i||"").toLowerCase().replace(/[^a-z0-9]/g,""),g2=["ideapadgaming","paviliongaming","aspire5","aspire3","thinkpadx1","thinkpadt","thinkpad","legion","ideapad","loq","tuf","rog","zephyrus","strix","vivobook","zenbook","aspire","nitro","predator","elitebook","pavilion","victus","omen","inspiron","xps","katana","gf63","modern","matebook"],S2=/gaming|legion|loq|tuf|rog|zephyrus|strix|nitro|predator|victus|omen|katana|gf6|geforce(?:rtx|gtx)|radeonrx/,x2=/zenbook|swift|xps|carbon|matebook|elitebook|ultrabook|spectre|yoga|gram|bookpro/,_2=i=>{let e=i.match(/(?:^|[^0-9])(13|14|15|16|17)(?:[.,]([0-9]))?(?![0-9])/);return e?+(e[1]+"."+(e[2]||{13:3,15:6,17:3}[e[1]]||0)):null};function G0(i,{maker:e,model:t,family:n,display:s={},gpu:r}={}){let a=ji(e),o=[ji(t),ji(n)],c=x=>a.includes(x.maker)||x.maker==="hp"&&a.includes("hewlettpackard")||x.maker==="msi"&&a.includes("microstar"),l=i.filter(x=>c(x)&&o.some(U=>U===ji(x.name)||U===x.maker+ji(x.name)||x.aliases.some(P=>x.maker==="lenovo"?U.startsWith(P):U.includes(P))));if(l.length===1)return l[0];let h=o.join(" "),f=g2.filter(x=>h.includes(x)),u=s?.diagonal||_2([t,n].join(" ")),p=s?.ratio,g=S2.test(h+" "+ji(r)),S=!g&&x2.test(h),m=u||(S?14:15.6),d=m*25.4*Math.cos(Math.atan(1/(p||1.77))),E,_=-1/0;for(let x of i){let U=ji(x.name),P=x.features,[D,k,R]=x.size,y=P.includes("tall")?1.6:16/9,O=(D-2*x.shape[4])*Math.hypot(1,1/y)/25.4,V=f.some(Z=>U.includes(Z)),X=(c(x)?42:0)+(V?36:0);X-=Math.abs(O-m)*(u?11:4)+Math.abs(D-d-19)/6,p&&(X-=Math.abs(p-y)*45+Math.abs(k-d/p-38)/6),g!==P.includes("game")&&(X-=g?32:22),S&&(X-=Math.max(0,R-16)*2),u&&P.includes("num")!==u>=15.3&&(X-=6);let Q=x.name.toLowerCase().split(/[^a-z0-9]+/);for(let Z of Q.filter($=>$.length>=4&&/[0-9]/.test($)))h.includes(Z)?X+=20:h.includes(Z.slice(0,3))&&(X+=10);X>_&&(_=X,E=x)}return E||i[0]}var v2=i=>G0(Sc,i),N0={ink:2631985,alu:12764877,frost:15330290,graphite:4606292,carbon:2105641,navy:4609395,sky:9610938,slate:6646388,charcoal:4999755,silver:12764877,white:14804463,black:2631986,blue:4807029,gray:6448753};function L0(i){let[e,t,n]=i.size,[s,r,a,o,c,l]=i.shape,h=me=>i.features.includes(me),f=N0[i.finish],u=1053210,p=10792380,g=n*.72,S=-t/2+l+6,m=h("red")?16724038:h("green")?8646464:h("amber")?16755753:h("cyan")?5426943:h("gold")?15317884:p,d=new Zt,E=new Zt;d.add(E),E.position.set(0,0,S),E.rotation.x=-.31;let _=new Map;function x(me,C,b,v,T,q,re,Y=0,j=d){let he=Y?new ks(T,q,re,1,Y):new un(T,q,re).toNonIndexed();he.translate(C,b,v),_.has(j)||_.set(j,new Map);let w=_.get(j);w.has(me)||w.set(me,[]),w.get(me).push(he)}x(f,0,-g/2,0,e,g,t,i.design==="xps"?5:h("game")?2:3.5),x(h("game")?u:p,0,-g*.77,0,e+.08,.45,t+.08,.2);for(let me of[-1,1])Ps(d,me*(e/2+.18),-g/2,0,t,g,me===-1?"left":"right",(C,b,v)=>gc(i,C,b,v,me===-1?0:1));if(i.ports[2]!=="-"&&Ps(d,0,-g/2,-t/2-.2,e,g,"back",(me,C,b)=>gc(i,me,C,b,2)),["legion","legionY","loq"].includes(i.design))for(let me of[-1,1])x(i.design==="loq"?2725826:u,me*e*.372,-g*.82,-t/2,76,2,2);x(u,0,-g,0,e-6,1,t-6,1);for(let me of[-1,1]){for(let C of[-1,1])x(u,me*e*.34,-g-1.6,C*t*.4,48,2,6,1);for(let C=0;C<17;C++)x(u,me*(e*.14+C*4),-g-1,-t*.2,1,1,h("game")?47:23);if(h("game"))for(let C=0;C<18;C++)x(u,me*(e*.27+C*4),-g*.5,-t/2,2,g*.58,1);if(h("sides"))for(let C=0;C<27;C++)x(u,me*(e/2-9),.25,C*3-63,9,.5,1)}if(h("optical")&&x(u,e/2,-g*.48,35,.6,7,103),h("grill"))for(let me=-48;me<=48;me++)x(u,me*e/115,.25,S+16,1,.5,9);if(i.design==="rog")for(let me=0;me<12;me++)x(new Fe().setHSL(me/12,.9,.55).getHex(),(me-5.5)*e/13,-g*.6,t/2,e/13,2,1);for(let me of s?[-1,1]:[0])x(h("red")?m:u,me*s*e/200,1,S,e*r/100,7,10,3);let U=e-c*2,P=U/(h("tall")?1.6:16/9),D=h("nocam")?5:Math.max(7,c*.8),k=Math.max(P+D+10,t-l-7),R=n*.28,y=h("silverlid")?N0.silver:h("darklid")?u:i.design==="spin"?5395552:f,O=(me,C,b,v,T,q,re,Y=0)=>x(me,C,b,v,T,q,re,Y,E);O(y,0,k/2,-R/2,e,k,R,3),O(u,0,k/2,.1,e-2,k-2,.6),h("nocam")||O(4345442,0,h("chin")?6:k-D/2,.7,3,3,1,1),Ps(E,0,k/2,-R-.15,e,k,"back",(me,C,b)=>B0(i,me,C,b));let V=k-D-P,X={think:"ThinkPad",carbon:"ThinkPad",legion:"LEGION",legionY:"LEGION",zephyrus:"ROG ZEPHYRUS",rog:"ROG STRIX",nitro:"acer",nitro2:"acer",omen:"OMEN",victus:"V",zen:"ASUS ZenBook",predator:"PREDATOR",vivo:"ASUS Vivobook"}[i.design]||i.maker.toUpperCase();V>=7&&Ps(E,0,V/2,.67,82,V,"front",(me,C,b)=>{me.textAlign="center",me.textBaseline="middle",me.font="bold "+Math.min(b*.57,6)+"px Arial",me.fillStyle="#b8bcc3",me.fillText(X,C/2,b/2)},384);let Q=new bn(U,P),Z=document.createElement("canvas");Z.width=768,Z.height=h("tall")?480:432,P0(i,Z.getContext("2d"),Z.width,Z.height);let $=new Kn(Z);$.colorSpace=Mt;let K=new At(Q,new An({map:$}));K.position.set(0,k-D-P/2,.7),E.add(K);let{start:H,step:fe}=k0(i,x,d,e,t,S,g,u,m),ce=t/2-8,_e=ce-(H+5.6*fe)-(h("buttons")?11:0),Te=Math.min(o*.63,_e);if(x(["nitro","zen","g3"].includes(i.design)?new Fe(i.tint).getHex():u,a,.3,ce-Te/2,o,.7,Te,1),x(f,a,.75,ce-Te/2,o-2,.4,Te-2),h("buttons"))for(let me=-1;me<=1;me++)x(u,a+me*o/3,1,ce-Te-6,o/3-1,2,9,1);for(let[me,C]of _)for(let[b,v]of C)me.add(new At(Go(v),new yr({color:b,roughness:.55,metalness:.25}))),v.forEach(T=>T.dispose());return d}function y2(i){let e=new Us({canvas:i,alpha:!0,antialias:!0}),t=new di,n=new bt(36,1,1,3e3),s=new jn(16775935,2.35);s.position.set(-2,4,3);let r=new jn(13493247,2);r.position.set(1,1,-1),t.add(s,r,new Vi(16777215,9873103,2));let a,o,c=-.48,l=.38,h="front";function f(){if(!a||!i.clientWidth)return;let g=i.clientWidth,S=i.clientHeight;e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(g,S,!1),n.aspect=g/S,n.position.z=Math.max(720,885/n.aspect);let m=h==="left"||h==="right",d=m?Math.min(1,(n.zoom-1)*1.6):0;a.position.y=h==="front"?24:h==="keys"?-15:m?13+d*88:0,n.updateProjectionMatrix(),a.rotation.set(l,c,0,"XYZ"),e.render(t,n)}function u(){a?.traverse(g=>{g.geometry?.dispose(),g.material?.map?.dispose(),g.material?.dispose()}),a&&t.remove(a),a=null,e.clear()}i.onpointerdown=g=>{i.setPointerCapture(g.pointerId),o=g},i.onlostpointercapture=()=>o=null,i.onpointermove=g=>{o&&(h="orbit",c+=(g.clientX-o.clientX)*.013,l=Math.max(-1.5,Math.min(1.5,l+(g.clientY-o.clientY)*.012)),o=g,f())},new ResizeObserver(f).observe(i);let p=g=>{if(h="front",c=-.48,l=.38,n.zoom=1,u(),g){let S=L0(g);a=new Zt,S.position.copy(new fn().setFromObject(S,!0).getCenter(new W)).negate(),a.add(S),t.add(a),f()}};return p.view=g=>{let S={front:[-.48,.38,1],lid:[Math.PI,.19,1.14],left:[Math.PI/2,.08,1.17],right:[-Math.PI/2,.08,1.17],keys:[0,1.48,1.18]}[g];S&&(h=g,[c,l,n.zoom]=S,f())},p.zoom=g=>{n.zoom=Math.max(.65,Math.min(2.4,n.zoom*g)),f()},i.onwheel=g=>{a&&(g.preventDefault(),p.zoom(g.deltaY<0?1.12:1/1.12))},i.ondblclick=()=>p.view("front"),p}window.Laptop3D={models:Sc,identify:v2,viewer:y2,build:L0};var D0=[["AMD","5700 XT","50th Anniversary",8,272,"Gold / Black",1980,!1],["AMD","6700 XT","100-438385",12,267,"Black / Silver",2581,!1],["AMD","6750 XT","100-438412",12,267,"Black / Silver",2600,!1],["AMD","6800","100-438378",16,267,"Black / Silver",2105,!1],["AMD","6800 XT","100-438370",16,267,"Black / Silver",2250,!1],["AMD","6800 XT","Midnight Black",16,267,"Black",2250,!1],["AMD","6900 XT","100-438373",16,267,"Black / Silver",2250,!1],["AMD","6950 XT","100-435415",16,270,"Black / Gray",2310,!1],["AMD","6950 XT","Radeon RX 6950 XT",16,267,"Black",2310,!1],["AMD","7600","100-300000120",8,204,"Black",2655,!1],["AMD","7800 XT","100-300000082",16,267,"Black",2430,!1],["AMD","7900 XT","100-300000071",20,276,"Black",2400,!1],["AMD","7900 XTX","100-300000053",24,287,"Black",2500,!1],["AMD","7900 XTX","100-300000069",24,287,"Black",2500,!1],["ASRock","5500 XT","Challenger D OC",4,241,"Black / Yellow",1845,!1],["ASRock","5500 XT","Challenger D OC",8,241,"Black / Yellow",1845,!1],["ASRock","5500 XT","Challenger ITX",8,190,"Black",1845,!1],["ASRock","5500 XT","Radeon RX 5500 XT Phantom Gaming D 8G OC",8,241,"Silver / Red",1845,!1],["ASRock","5600 XT","Challenger D OC",6,240,"Black / Silver",1620,!1],["ASRock","5600 XT","Challenger Pro OC",6,280,"Black",1750,!1],["ASRock","5600 XT","Phantom Gaming D OC",6,240,"Black / Red",1620,!1],["ASRock","5600 XT","Phantom Gaming D OC",6,291,"Black / Red",1620,!1],["ASRock","5700","Challenger D OC",8,281,"Black / Yellow",1725,!1],["ASRock","5700","Challenger D OC",8,281,"Black / Yellow",1750,!1],["ASRock","5700","RX5700 Phantom Gaming D 8G OC",8,287,"Black / Red",1750,!1],["ASRock","5700","Radeon RX 5700 8G",8,281,"",1765,!1],["ASRock","5700 XT","Challenger D OC",8,281,"Black / Yellow",1905,!1],["ASRock","5700 XT","Challenger Pro OC",8,291,"Black / Gray",1905,!1],["ASRock","5700 XT","RX 5700 XT Phantom Gaming D 8G OC",8,287,"Black / Red",1945,!1],["ASRock","5700 XT","RX5700 XT 8G",8,285,"Silver / Black",1905,!1],["ASRock","5700 XT","Radeon RX 5700 XT 8G",8,285,"Silver",1905,!1],["ASRock","5700 XT","Taichi X OC+",8,324,"Black / Gold",2025,!1],["ASRock","6400","Challenger ITX",4,162,"Black / Silver",null,!1],["ASRock","6500 XT","Phantom Gaming",8,240,"Black",2825,!1],["ASRock","6500 XT","Phantom Gaming D OC",4,240,"Black",2820,!1],["ASRock","6500 XT","RX6500XT CLI 4G:",4,179,"Black",2815,!1],["ASRock","6600","Challenger",8,269,"White",2491,!1],["ASRock","6600","Challenger D",8,269,"Black",null,!1],["ASRock","6600","Challenger ITX",8,179,"Black",2491,!1],["ASRock","6600 XT","Challenger D OC",8,269,"Black",null,!1],["ASRock","6600 XT","Challenger ITX",8,179,"Black",null,!1],["ASRock","6600 XT","Challenger Pro OC",8,303,"Black",null,!1],["ASRock","6600 XT","Phantom Gaming D OC",8,305,"Black",null,!1],["ASRock","6650 XT","Challenger D OC",8,269,"Black / Black",2669,!1],["ASRock","6650 XT","Phantom Gaming D OC",8,305,"Black",2694,!1],["ASRock","6650 XT","Steel Legend OC",8,303,"White",2669,!1],["ASRock","6700 XT","Challenger D OC",12,269,"Black",2615,!1],["ASRock","6700 XT","Radeon RX6700XT 12G",12,267,"Silver / Black",2581,!1],["ASRock","6700 XT","Radeon RX6700XT CLD 12G",12,269,"Black",2581,!1],["ASRock","6700 XT","Radeon RX6700XT CLP 12GO",12,303,"Black",2620,!1],["ASRock","6700 XT","Radeon RX6700XT PGD 12GO",12,305,"Silver / Black",2622,!1],["ASRock","6750 XT","Challenger Pro OC",12,303,"Black",2618,!1],["ASRock","6750 XT","Phantom Gaming D OC",12,305,"Silver / Black",2623,!1],["ASRock","6800","Challenger Pro OC",16,303,"Black / Silver",null,!1],["ASRock","6800","Phantom Gaming D OC",16,305,"Black / Silver",null,!1],["ASRock","6800","Radeon RX 6800 16G",16,267,"Black / Silver",2105,!1],["ASRock","6800 XT","Phantom Gaming D OC",16,330,"Black / Silver",null,!1],["ASRock","6800 XT","Phantom Gaming OC",16,330,"Black / Red",2310,!1],["ASRock","6800 XT","Radeon RX 6800 XT 16G",16,267,"Black / Silver",2250,!1],["ASRock","6800 XT","Taichi X OC",16,330,"Black",null,!1],["ASRock","6900 XT","OC Formula",16,332,"Silver / Black",2475,!1],["ASRock","6900 XT","Phantom Gaming D OC",16,330,"Black / Silver",2340,!1],["ASRock","6900 XT","RX6900XT 16G",16,267,"Black / Silver",2250,!1],["ASRock","6950 XT","OC Formula",16,332,"Green / Black",2495,!1],["ASRock","6950 XT","Phantom Gaming OC",16,330,"Silver / Black",2324,!1],["ASRock","7600","Challenger OC",8,269,"Black",2695,!1],["ASRock","7600","Phantom Gaming OC",8,305,"Black",2755,!1],["ASRock","7600","Steel Legend OC",8,303,"White",2725,!1],["ASRock","7600 XT","Challenger OC",16,267,"Black",2799,!1],["ASRock","7600 XT","Steel Legend OC",16,304,"White / Silver",2810,!1],["ASRock","7700 XT","Challenger OC",12,266,"Black",2584,!1],["ASRock","7700 XT","Phantom Gaming OC",12,328,"Black",2599,!1],["ASRock","7700 XT","Steel Legend OC",12,304,"White",2599,!1],["ASRock","7800 XT","Challenger OC",16,267,"Black",2475,!1],["ASRock","7800 XT","Phantom Gaming OC",16,328,"Black",2565,!1],["ASRock","7800 XT","Steel Legend OC",16,304,"White",2520,!1],["ASRock","7900 GRE","Challenger OC",16,269,"Black",2293,!1],["ASRock","7900 GRE","Steel Legend OC",16,304,"White",2333,!1],["ASRock","7900 XT","Creator",20,312,"Black / Silver",2395,!1],["ASRock","7900 XT","Phantom Gaming OC",20,330,"Black",2450,!1],["ASRock","7900 XT","Phantom Gaming OC",20,330,"White",2450,!1],["ASRock","7900 XT","Radeon RX 7900 XT 20GB",20,276,"Black",2400,!1],["ASRock","7900 XT","Taichi OC",20,345,"Black",2560,!1],["ASRock","7900 XTX","Creator",24,312,"Black / Silver",2500,!1],["ASRock","7900 XTX","Phantom Gaming OC",24,330,"Black",2615,!1],["ASRock","7900 XTX","Radeon RX 7900 XTX 24GB",24,287,"Black",2500,!1],["ASRock","7900 XTX","Taichi OC",24,345,"Black",2680,!1],["ASRock","7900 XTX","Taichi OC",24,345,"White",2680,!1],["ASRock","9060 XT","Challenger OC",16,249,"Black / Silver",3290,!1],["ASRock","9060 XT","Challenger OC",8,249,"Black / Silver",3290,!1],["ASRock","9060 XT","Steel Legend OC",16,298,"White / Gray",3320,!1],["ASRock","9060 XT","Steel Legend OC",8,298,"White / Gray",3320,!1],["ASRock","9070","Challenger",16,290,"Black / Silver",2520,!1],["ASRock","9070","Steel Legend OC",16,298,"White / Gray",2700,!1],["ASRock","9070 XT","Steel Legend",16,298,"White / Gray",2970,!1],["ASRock","9070 XT","Steel Legend Dark",16,298,"Black / Gray",2970,!1],["ASRock","9070 XT","Taichi OC",16,330,"Black",3100,!1],["ASUS","2060","ASUS TUF Gaming GeForce RTX 2060 6GB Edition 4K VR Ready HDMI 2.0b DP 1.4 Auto Extreme Graphics Card (TUF-RTX2060-O6G-GAMING)",6,204,"Black / Gray",1740,!1],["ASUS","2060","DUAL",6,270,"Black / Silver",1680,!1],["ASUS","2060","DUAL Advanced",6,270,"Black / Silver",1680,!1],["ASUS","2060","DUAL EVO",12,242,"Black",1680,!1],["ASUS","2060","DUAL EVO",6,242,"Black",1710,!1],["ASUS","2060","DUAL EVO Advanced",6,242,"Black",1725,!1],["ASUS","2060","DUAL EVO OC",6,242,"Black",1785,!1],["ASUS","2060","DUAL MINI OC",6,197,"Black",1750,!1],["ASUS","2060","DUAL OC",6,270,"Black / Silver",1785,!1],["ASUS","2060","Phoenix Fan",6,177,"Black / White",1710,!1],["ASUS","2060","STRIX GAMING",6,300,"Black",1680,!1],["ASUS","2060","STRIX GAMING Advanced",6,300,"",1759,!1],["ASUS","2060","STRIX GAMING OC",6,300,"Black",1860,!1],["ASUS","2060","Turbo",6,268,"Black / Silver",1710,!1],["ASUS","2060 SUPER","DUAL EVO",8,267,"Black",1680,!1],["ASUS","2060 SUPER","DUAL EVO Advanced",8,267,"Black",1695,!1],["ASUS","2060 SUPER","DUAL EVO OC",8,267,"Black",1725,!1],["ASUS","2060 SUPER","DUAL EVO OC V2",8,242,"Black",1725,!1],["ASUS","2060 SUPER","STRIX GAMING Advanced",8,301,"Black",1710,!1],["ASUS","2060 SUPER","STRIX GAMING OC",8,301,"Black",1860,!1],["ASUS","2060 SUPER","Turbo EVO",8,268,"Black",1680,!1],["ASUS","2070","DUAL",8,268,"Black / White",1650,!1],["ASUS","2070","DUAL Advanced",8,268,"Black / White",1665,!1],["ASUS","2070","DUAL EVO",8,267,"Black",1650,!1],["ASUS","2070","DUAL EVO OC",8,267,"Black",1740,!1],["ASUS","2070","DUAL EVO OC V2",8,242,"Black",1740,!1],["ASUS","2070","DUAL MINI OC",8,197,"Black",1680,!1],["ASUS","2070","DUAL OC",8,268,"Black / White",1740,!1],["ASUS","2070","STRIX GAMING",8,300,"Black",1650,!1],["ASUS","2070","STRIX GAMING Advanced",8,300,"Black",1680,!1],["ASUS","2070","STRIX GAMING OC",8,305,"Black",1845,!1],["ASUS","2070","Turbo",8,268,"Black / Silver",1650,!1],["ASUS","2070","Turbo EVO",8,268,"Black / Silver",1650,!1],["ASUS","2070 SUPER","DUAL EVO",8,267,"Black",1800,!1],["ASUS","2070 SUPER","DUAL EVO Advanced",8,267,"Black",1815,!1],["ASUS","2070 SUPER","DUAL EVO OC",8,267,"Black",1845,!1],["ASUS","2070 SUPER","STRIX GAMING",8,300,"Black",1800,!1],["ASUS","2070 SUPER","STRIX GAMING Advanced",8,300,"Black",1830,!1],["ASUS","2070 SUPER","STRIX GAMING OC",8,300,"Black",1935,!1],["ASUS","2070 SUPER","Turbo EVO",8,268,"Black",1800,!1],["ASUS","2080","DUAL",8,268,"Black / White",null,!1],["ASUS","2080","DUAL",8,268,"Black",null,!1],["ASUS","2080","DUAL Advanced",8,268,"Black / White",null,!1],["ASUS","2080","DUAL EVO",8,267,"Black",1740,!1],["ASUS","2080","DUAL EVO OC",8,267,"Black",1830,!1],["ASUS","2080","STRIX GAMING",8,300,"Black",null,!1],["ASUS","2080","STRIX GAMING Advanced",8,300,"Black",null,!1],["ASUS","2080","STRIX GAMING OC",8,298,"",1890,!1],["ASUS","2080","Turbo",8,268,"Black",null,!1],["ASUS","2080","Turbo EVO",8,268,"Black",1740,!1],["ASUS","2080 SUPER","DUAL EVO",8,267,"Black",1845,!1],["ASUS","2080 SUPER","DUAL EVO OC",8,267,"Black",1860,!1],["ASUS","2080 SUPER","STRIX GAMING",8,300,"Black",1845,!1],["ASUS","2080 SUPER","STRIX GAMING Advanced",8,300,"Black",1860,!1],["ASUS","2080 SUPER","STRIX GAMING OC",8,300,"Black",1890,!1],["ASUS","2080 SUPER","STRIX GAMING OC",8,305,"White",1890,!1],["ASUS","2080 SUPER","Turbo EVO",8,268,"Black / Silver",1845,!1],["ASUS","2080 Ti","DUAL",11,268,"Black / White",1560,!1],["ASUS","2080 Ti","DUAL Advanced",11,268,"Black / White",1560,!1],["ASUS","2080 Ti","DUAL OC",11,268,"Black",null,!1],["ASUS","2080 Ti","MATRIX",11,310,"Black / Silver",1815,!1],["ASUS","2080 Ti","STRIX Black Ops 4 Edition",11,305,"Black",1665,!1],["ASUS","2080 Ti","STRIX GAMING",11,305,"Black",1560,!1],["ASUS","2080 Ti","STRIX GAMING Advanced",11,305,"Black",null,!1],["ASUS","2080 Ti","STRIX GAMING OC",11,305,"Black",1665,!1],["ASUS","2080 Ti","STRIX GAMING OC",11,305,"White",1770,!1],["ASUS","2080 Ti","Turbo",11,269,"Black",null,!1],["ASUS","3050","DUAL",6,201,"Black",1500,!1],["ASUS","3050","DUAL",8,200,"Black",1807,!1],["ASUS","3050","DUAL OC",6,201,"Black",1537,!1],["ASUS","3050","DUAL OC",8,200,"Black",1852,!1],["ASUS","3050","DUAL OC V2",8,200,"Black",1852,!1],["ASUS","3050","LP BRK",6,182,"Black",1500,!1],["ASUS","3050","LP BRK OC",6,182,"Black",1537,!1],["ASUS","3050","Phoenix",8,177,"Black",1807,!1],["ASUS","3050","Phoenix V2",8,178,"Black",1807,!1],["ASUS","3050","ROG STRIX GAMING OC",8,300,"Black / Silver",1890,!1],["ASUS","3050","ROG-STRIX-RTX3050-8G-GAMING",8,300,"Black / Silver",null,!1],["ASUS","3050","TUF GAMING OC",8,272,"Black",1875,!1],["ASUS","3060","DUAL",12,200,"Black",null,!1],["ASUS","3060","DUAL",8,200,"Black",1807,!1],["ASUS","3060","DUAL",8,200,"White",1807,!1],["ASUS","3060","DUAL OC",12,200,"Black",null,!1],["ASUS","3060","DUAL OC",12,200,"White",1867,!1],["ASUS","3060","DUAL OC",8,200,"Black",1867,!1],["ASUS","3060","DUAL OC",8,200,"White",1867,!1],["ASUS","3060","DUAL V2",12,200,"Black",1807,!1],["ASUS","3060","Dual GeForce RTX 3060 V2 OC Edition",12,200,"Black",1867,!1],["ASUS","3060","KO OC V2",12,275,"Black / Silver",1882,!1],["ASUS","3060","Phoenix",12,177,"Black",1807,!1],["ASUS","3060","Phoenix GeForce RTX 3060 V2",12,177,"Black",1807,!1],["ASUS","3060","ROG STRIX GAMING",12,300,"Black / Silver",null,!1],["ASUS","3060","ROG STRIX GAMING OC",12,300,"Black / Silver",null,!1],["ASUS","3060","ROG STRIX GAMING OC V2",12,300,"Black / Silver",1912,!1],["ASUS","3060","TUF GAMING OC",12,301,"Black",null,!1],["ASUS","3060","TUF GAMING OC V2",12,301,"Black",1882,!1],["ASUS","3060","TUF GAMING V2",12,301,"Black",1807,!1],["ASUS","3060","TUF-RTX3060-O12G-DEMONSLAYER",12,301,"Orange / Black",1882,!1],["ASUS","3060 Ti","DUAL",8,230,"Black",1695,!1],["ASUS","3060 Ti","DUAL",8,230,"White",1695,!1],["ASUS","3060 Ti","DUAL",8,269,"Black / Silver",1695,!1],["ASUS","3060 Ti","DUAL MINI OC",8,200,"Black",1710,!1],["ASUS","3060 Ti","DUAL MINI OC V2",8,200,"Black",1710,!0],["ASUS","3060 Ti","DUAL MINI V2",8,200,"Black",1695,!0],["ASUS","3060 Ti","DUAL OC",8,230,"Black",1710,!1],["ASUS","3060 Ti","DUAL OC",8,230,"White",1710,!1],["ASUS","3060 Ti","DUAL OC",8,269,"Black / Silver",1740,!1],["ASUS","3060 Ti","DUAL OC V2",8,269,"Black / Silver",1740,!0],["ASUS","3060 Ti","DUAL V2",8,269,"Black / Silver",1695,!0],["ASUS","3060 Ti","KO",8,275,"Black / Silver",1695,!1],["ASUS","3060 Ti","KO GAMING OC V2",8,275,"Silver / Black",1785,!0],["ASUS","3060 Ti","KO GAMING V2",8,275,"Silver / Black",1695,!0],["ASUS","3060 Ti","KO OC",8,275,"Black / Silver",1785,!1],["ASUS","3060 Ti","ROG STRIX GAMING OC",8,318,"Black / Gray",1890,!1],["ASUS","3060 Ti","ROG STRIX GAMING OC V2",8,318,"Black / Silver",1890,!0],["ASUS","3060 Ti","ROG STRIX GAMING V2",8,318,"Black",1695,!0],["ASUS","3060 Ti","TUF GAMING",8,301,"Black",1695,!1],["ASUS","3060 Ti","TUF GAMING",8,302,"Black",1695,!1],["ASUS","3060 Ti","TUF GAMING OC",8,301,"Black",1785,!1],["ASUS","3060 Ti","TUF GAMING OC",8,302,"Black",1785,!1],["ASUS","3060 Ti","TUF GAMING OC V2",8,301,"Black",1785,!0],["ASUS","3060 Ti","TUF GAMING V2",8,301,"Black",1695,!0],["ASUS","3070","DUAL",8,267,"Black",1755,!1],["ASUS","3070","DUAL OC",8,267,"Black",null,!1],["ASUS","3070","DUAL OC V2",8,267,"Black",1800,!0],["ASUS","3070","DUAL V2",8,267,"Black / Silver",1755,!0],["ASUS","3070","KO GAMING OC V2",8,275,"Black / Silver",1845,!0],["ASUS","3070","KO Gaming OC",8,275,"Black / Silver",1845,!1],["ASUS","3070","Noctua",8,310,"Brown / Black",1755,!0],["ASUS","3070","Noctua OC",8,310,"Brown / Black",1845,!0],["ASUS","3070","ROG STRIX GAMING OC",8,318,"Black",1905,!1],["ASUS","3070","ROG STRIX GAMING OC V2",8,318,"Black / Silver",1935,!0],["ASUS","3070","ROG STRIX WHITE OC V2",8,318,"White",1935,!0],["ASUS","3070","STRIX GAMING",8,318,"Black",1755,!1],["ASUS","3070","STRIX OC",8,318,"White",1935,!1],["ASUS","3070","TUF GAMING",8,300,"Black",1755,!1],["ASUS","3070","TUF GAMING OC",8,300,"Black",1845,!1],["ASUS","3070","TUF GAMING OC V2",8,300,"Black",1845,!0],["ASUS","3070","TUF GAMING V2",8,300,"Black",1755,!0],["ASUS","3070","Turbo",8,269,"Black",1755,!1],["ASUS","3070 Ti","ROG STRIX GAMING",8,318,"Black / Silver",null,!1],["ASUS","3070 Ti","ROG STRIX GAMING OC",8,318,"Black / Silver",null,!1],["ASUS","3070 Ti","TUF GAMING",8,300,"Black / Silver",1800,!1],["ASUS","3070 Ti","TUF GAMING OC",8,300,"Black / Silver",1815,!1],["ASUS","3070 Ti","TUF GAMING OC V2",8,300,"Black",1815,!1],["ASUS","3070 Ti","TUF GAMING V2",8,300,"Black",1800,!1],["ASUS","3080","Noctua OC",10,306,"Brown",1815,!0],["ASUS","3080","ROG STRIX GAMING OC",12,318,"Black / Silver",1890,!0],["ASUS","3080","ROG STRIX GAMING OC V2",10,318,"Black",1935,!0],["ASUS","3080","ROG STRIX GAMING V2",10,318,"Black",1740,!0],["ASUS","3080","ROG STRIX OC EVA",12,318,"Purple / Green",1890,!0],["ASUS","3080","ROG STRIX WHITE OC",10,318,"White",1935,!1],["ASUS","3080","ROG STRIX WHITE OC V2",10,318,"White",1740,!0],["ASUS","3080","ROG STRIX WHITE OC V2",10,318,"White",1935,!0],["ASUS","3080","ROG-STRIX-RTX3080-12G-GAMING",12,318,"Black / Silver",1740,!0],["ASUS","3080","ROG-STRIX-RTX3080-O10G-GUNDAM",10,318,"White / Silver",1935,!1],["ASUS","3080","STRIX GAMING",10,318,"Black",1740,!1],["ASUS","3080","STRIX GAMING OC",10,318,"Black",1935,!1],["ASUS","3080","TUF GAMING",10,300,"Black",1740,!1],["ASUS","3080","TUF GAMING",12,300,"Black / Silver",1740,!0],["ASUS","3080","TUF GAMING OC",10,300,"Black",null,!1],["ASUS","3080","TUF GAMING OC",12,300,"Black / Silver",1815,!0],["ASUS","3080","TUF GAMING OC V2",10,300,"Black",1815,!0],["ASUS","3080","Turbo",10,268,"Black / Silver",1740,!1],["ASUS","3080 Ti","ROG STRIX GAMING",12,318,"Black / Silver",1695,!1],["ASUS","3080 Ti","ROG STRIX GAMING OC",12,318,"Black / Silver",1845,!1],["ASUS","3080 Ti","ROG STRIX LC GAMING",12,293,"Black / Silver",1695,!1],["ASUS","3080 Ti","ROG STRIX LC GAMING OC",12,293,"Black / Silver",1860,!1],["ASUS","3080 Ti","TUF GAMING",12,300,"Black",1695,!1],["ASUS","3080 Ti","TUF GAMING OC",12,300,"Black",1695,!1],["ASUS","3090","ROG STRIX GUNDAM EDITION",24,318,"White",1890,!1],["ASUS","3090","ROG STRIX OC EVA",24,318,"Purple / Green",1890,!1],["ASUS","3090","ROG STRIX WHITE OC",24,318,"White / Black",1890,!1],["ASUS","3090","STRIX GAMING",24,318,"Black",1725,!1],["ASUS","3090","STRIX GAMING OC",24,318,"Black",1890,!1],["ASUS","3090","TUF GAMING",24,300,"Black",1725,!1],["ASUS","3090","TUF GAMING OC",24,300,"Black",null,!1],["ASUS","3090","Turbo",24,268,"Black",1725,!1],["ASUS","3090 Ti","STRIX LC GAMING",24,293,"Silver / Black",1890,!1],["ASUS","3090 Ti","STRIX LC GAMING OC",24,293,"Silver / Black",1980,!1],["ASUS","3090 Ti","TUF GAMING",24,326,"Black",1890,!1],["ASUS","3090 Ti","TUF GAMING OC",24,326,"Black",1950,!1],["ASUS","4060","DUAL",8,227,"Black",2490,!1],["ASUS","4060","DUAL",8,227,"White / Translucent Black",2490,!1],["ASUS","4060","DUAL EVO",8,227,"Black",2490,!1],["ASUS","4060","DUAL EVO OC",8,227,"Black",2535,!1],["ASUS","4060","DUAL OC",8,227,"Black",2535,!1],["ASUS","4060","DUAL OC",8,227,"White",2535,!1],["ASUS","4060","DUAL OC V2",8,202,"Black",2535,!1],["ASUS","4060","LP BRK",8,188,"Black",2490,!1],["ASUS","4060","LP BRK OC",8,188,"Black",2520,!1],["ASUS","4060","ProArt",8,300,"Black / Gold",2490,!1],["ASUS","4060","ProArt OC",8,300,"Black / Gold",2580,!1],["ASUS","4060","ROG STRIX",8,311,"Black",2490,!1],["ASUS","4060","ROG STRIX OC",8,311,"Black",2700,!1],["ASUS","4060 Ti","DUAL",8,227,"Black",2565,!1],["ASUS","4060 Ti","DUAL",8,227,"White",2565,!1],["ASUS","4060 Ti","DUAL Advanced",16,227,"Black",2580,!1],["ASUS","4060 Ti","DUAL EVO",16,227,"Black",2565,!1],["ASUS","4060 Ti","DUAL EVO",8,227,"Black",2565,!1],["ASUS","4060 Ti","DUAL EVO OC",16,227,"Black",2625,!1],["ASUS","4060 Ti","DUAL EVO OC",8,227,"Black",2595,!1],["ASUS","4060 Ti","DUAL OC",16,227,"Black",2625,!1],["ASUS","4060 Ti","DUAL OC",8,227,"Black",2595,!1],["ASUS","4060 Ti","DUAL OC",8,227,"White",2595,!1],["ASUS","4060 Ti","DUAL OC V2",8,202,"Black",2595,!1],["ASUS","4060 Ti","Dual SSD",8,227,"Black",2565,!1],["ASUS","4060 Ti","PRIME",8,269,"Black",2565,!1],["ASUS","4060 Ti","PRIME OC",8,269,"Black",2610,!1],["ASUS","4060 Ti","ProArt",16,300,"Black / Gold",2565,!1],["ASUS","4060 Ti","ProArt Advanced",16,300,"Black / Gold",2580,!1],["ASUS","4060 Ti","ProArt OC",16,300,"Black / Gold",2685,!1],["ASUS","4060 Ti","ROG STRIX GAMING",16,311,"Black / Red",2565,!1],["ASUS","4060 Ti","ROG STRIX GAMING",8,311,"Black / Red",2565,!1],["ASUS","4060 Ti","ROG STRIX GAMING Advanced",16,311,"Black / Red",2580,!1],["ASUS","4060 Ti","ROG STRIX GAMING OC",16,311,"Black / Red",2745,!1],["ASUS","4060 Ti","ROG STRIX OC",8,311,"Black",2715,!1],["ASUS","4060 Ti","TUF GAMING",8,300,"Black",2565,!1],["ASUS","4060 Ti","TUF GAMING OC",8,300,"Black",2655,!1],["ASUS","4070","DUAL",12,267,"Black",2505,!1],["ASUS","4070","DUAL",12,267,"White",2505,!1],["ASUS","4070","DUAL EVO",12,227,"Black",2505,!1],["ASUS","4070","DUAL EVO OC",12,227,"Black",2550,!1],["ASUS","4070","DUAL EVO OC",12,227,"White",2550,!1],["ASUS","4070","DUAL OC",12,267,"Black",2550,!1],["ASUS","4070","DUAL OC",12,267,"White",2550,!1],["ASUS","4070","PRIME",12,269,"Black",2505,!1],["ASUS","4070","ProArt",12,300,"Black",2505,!1],["ASUS","4070","ProArt OC",12,300,"Black",2565,!1],["ASUS","4070","ROG STRIX GAMING OC",12,339,"Black / Red",2640,!1],["ASUS","4070","STRIX GAMING",12,339,"Black",2505,!1],["ASUS","4070","TUF GAMING",12,301,"Black",2505,!1],["ASUS","4070","TUF GAMING OC",12,301,"Black",2580,!1],["ASUS","4070","Turbo",12,269,"Black",2475,!1],["ASUS","4070 SUPER","DUAL",12,267,"Black",2505,!1],["ASUS","4070 SUPER","DUAL",12,267,"White",2505,!1],["ASUS","4070 SUPER","DUAL EVO",12,227,"Black",2505,!1],["ASUS","4070 SUPER","DUAL EVO OC",12,227,"Black",2550,!1],["ASUS","4070 SUPER","DUAL EVO OC",12,227,"White",2550,!1],["ASUS","4070 SUPER","DUAL OC",12,267,"Black",2550,!1],["ASUS","4070 SUPER","DUAL OC",12,267,"White",2550,!1],["ASUS","4070 SUPER","PRIME",12,269,"Black",2505,!1],["ASUS","4070 SUPER","PRIME OC",12,269,"Black",2550,!1],["ASUS","4070 SUPER","ProArt",12,300,"Black / Gold",2505,!1],["ASUS","4070 SUPER","ProArt OC",12,300,"Black / Gold",2565,!1],["ASUS","4070 SUPER","ROG STRIX GAMING",12,339,"Black",2505,!1],["ASUS","4070 SUPER","ROG STRIX GAMING OC",12,339,"Black",2670,!1],["ASUS","4070 SUPER","TUF GAMING",12,301,"Black",2505,!1],["ASUS","4070 SUPER","TUF GAMING OC",12,301,"Black",2595,!1],["ASUS","4070 Ti","ProArt",12,300,"Black",2640,!1],["ASUS","4070 Ti","ProArt OC",12,300,"Black / Gold",2760,!1],["ASUS","4070 Ti","ROG STRIX GAMING",12,336,"Black",2640,!1],["ASUS","4070 Ti","ROG STRIX GAMING OC",12,336,"Black",2790,!1],["ASUS","4070 Ti","TUF GAMING",12,305,"Black",2640,!1],["ASUS","4070 Ti","TUF GAMING OC",12,305,"Black",2760,!1],["ASUS","4070 Ti","TUF GAMING OC",12,305,"White",2760,!1],["ASUS","4070 Ti","TUF Gaming BTF",16,305,"White",2640,!1],["ASUS","4070 Ti","TUF Gaming BTF OC",16,305,"White",2670,!1],["ASUS","4070 Ti SUPER","DUAL",16,267,"Black",2640,!1],["ASUS","4070 Ti SUPER","DUAL OC",16,267,"Black",2655,!1],["ASUS","4070 Ti SUPER","PRIME",16,300,"Black",2640,!1],["ASUS","4070 Ti SUPER","PRIME OC",16,300,"Black",2655,!1],["ASUS","4070 Ti SUPER","ProArt",16,300,"Black / Gold",2640,!1],["ASUS","4070 Ti SUPER","ProArt OC",16,300,"Black / Gold",2670,!1],["ASUS","4070 Ti SUPER","ROG STRIX GAMING",16,336,"Black",2640,!1],["ASUS","4070 Ti SUPER","ROG STRIX GAMING OC",16,336,"Black",2700,!1],["ASUS","4070 Ti SUPER","TUF GAMING",16,305,"Black",2640,!1],["ASUS","4070 Ti SUPER","TUF GAMING OC",16,305,"Black",2670,!1],["ASUS","4070 Ti SUPER","TUF GAMING OC",16,305,"White",2670,!1],["ASUS","4070 Ti SUPER","TUF Gaming OG OC",16,326,"Black",2670,!1],["ASUS","4080","Noctua OC",16,310,"Brown / Beige",2625,!1],["ASUS","4080","ProArt",16,300,"Black",2535,!1],["ASUS","4080","ProArt OC",16,300,"Black / Gold",2625,!1],["ASUS","4080","ROG STRIX GAMING",16,358,"Black",2535,!1],["ASUS","4080","ROG STRIX GAMING",16,358,"White",2535,!1],["ASUS","4080","ROG STRIX GAMING OC",16,358,"Black / Red",2655,!1],["ASUS","4080","ROG STRIX GAMING OC",16,358,"White",2655,!1],["ASUS","4080","TUF GAMING",16,348,"Black",2535,!1],["ASUS","4080","TUF GAMING OC",16,348,"Black",2625,!1],["ASUS","4080 SUPER","Noctua OC",16,310,"Brown / Black",2640,!1],["ASUS","4080 SUPER","ProArt",16,300,"Black / Gold",2580,!1],["ASUS","4080 SUPER","ProArt OC",16,300,"Black / Gold",2640,!1],["ASUS","4080 SUPER","ROG STRIX GAMING",16,358,"Black",2580,!1],["ASUS","4080 SUPER","ROG STRIX GAMING",16,358,"White",2580,!1],["ASUS","4080 SUPER","ROG STRIX GAMING OC",16,358,"Black",2670,!1],["ASUS","4080 SUPER","ROG STRIX GAMING OC",16,358,"White",2670,!1],["ASUS","4080 SUPER","TUF GAMING",16,348,"Black",2580,!1],["ASUS","4080 SUPER","TUF GAMING OC",16,348,"Black",2640,!1],["ASUS","4090","ROG Matrix Platinum",24,286,"Black / Silver",2700,!1],["ASUS","4090","ROG STRIX BTF GAMING",24,358,"Black",2550,!1],["ASUS","4090","ROG STRIX BTF GAMING OC",24,358,"Black",2640,!1],["ASUS","4090","ROG STRIX GAMING",24,358,"Black",2550,!1],["ASUS","4090","ROG STRIX GAMING",24,358,"White",2550,!1],["ASUS","4090","ROG STRIX GAMING OC",24,358,"Black",2640,!1],["ASUS","4090","ROG STRIX GAMING OC",24,358,"White",2640,!1],["ASUS","4090","ROG STRIX LC GAMING",24,293,"Black / Silver",2550,!1],["ASUS","4090","ROG STRIX LC GAMING OC",24,293,"Black / Silver",2640,!1],["ASUS","4090","ROG STRIX OC EVA-02",24,358,"Red / Black",2640,!1],["ASUS","4090","TUF GAMING",24,348,"Black",2550,!1],["ASUS","4090","TUF GAMING OC",24,348,"Black",2595,!1],["ASUS","4090","TUF Gaming OG",24,326,"Black",2550,!1],["ASUS","4090","TUF Gaming OG OC",24,326,"Black",2595,!1],["ASUS","5050","DUAL",8,203,"Black",2602,!1],["ASUS","5050","DUAL OC",8,203,"Black",2677,!1],["ASUS","5050","PRIME",8,268,"Black",2602,!1],["ASUS","5050","PRIME OC",8,268,"Black",2707,!1],["ASUS","5060","DUAL",8,228,"Black",2527,!1],["ASUS","5060","DUAL OC",8,228,"Black",2565,!1],["ASUS","5060","PRIME",8,268,"Black",2527,!1],["ASUS","5060","PRIME OC",8,268,"Black",2595,!1],["ASUS","5060","TUF GAMING",8,302,"Black",2527,!1],["ASUS","5060","TUF GAMING OC",8,302,"Black",2677,!1],["ASUS","5060 Ti","DUAL",16,229,"Black / Silver",2602,!1],["ASUS","5060 Ti","DUAL",8,229,"Black / Silver",2602,!1],["ASUS","5060 Ti","DUAL OC",16,229,"Black / Silver",2632,!1],["ASUS","5060 Ti","DUAL OC",8,229,"Black / Silver",2632,!1],["ASUS","5060 Ti","PRIME",16,304,"Black",2602,!1],["ASUS","5060 Ti","PRIME",8,304,"Black",2602,!1],["ASUS","5060 Ti","PRIME OC",16,304,"Black",2647,!1],["ASUS","5060 Ti","PRIME OC",8,304,"Black",2647,!1],["ASUS","5060 Ti","TUF GAMING",16,302,"Black / Silver",2602,!1],["ASUS","5060 Ti","TUF GAMING",8,302,"Black / Silver",2602,!1],["ASUS","5060 Ti","TUF GAMING OC",16,302,"Black / Silver",2692,!1],["ASUS","5060 Ti","TUF GAMING OC",8,302,"Black / Silver",2692,!1],["ASUS","5070","DUAL",12,249,"Black / Silver",2542,!1],["ASUS","5070","DUAL OC",12,249,"Black / Silver",2572,!1],["ASUS","5070","PRIME",12,306,"Black / White",null,!1],["ASUS","5070","PRIME OC",12,304,"White / Silver",2587,!1],["ASUS","5070","PRIME OC",12,306,"Black / White",null,!1],["ASUS","5070","TUF GAMING",12,329,"Black / Silver",null,!1],["ASUS","5070","TUF GAMING OC",12,329,"Black / Silver",null,!1],["ASUS","5070 Ti","PRIME",16,306,"Black / White",2482,!1],["ASUS","5070 Ti","PRIME OC",16,306,"Black / White",2527,!1],["ASUS","5070 Ti","ROG STRIX GAMING",16,332,"Black / Silver",2482,!1],["ASUS","5070 Ti","ROG STRIX GAMING OC",16,332,"Black / Silver",2625,!1],["ASUS","5070 Ti","TUF GAMING",16,329,"Black / Silver",2482,!1],["ASUS","5070 Ti","TUF GAMING OC",16,329,"Black / Silver",2610,!1],["ASUS","5070 Ti","TUF GAMING OC",16,329,"White / Silver",2610,!1],["ASUS","5070 Ti","TUF Gaming BTF",16,329,"White / Silver",2482,!1],["ASUS","5070 Ti","TUF Gaming BTF OC",16,329,"White / Silver",2610,!1],["ASUS","5080","PRIME",16,306,"Black / White",null,!1],["ASUS","5080","PRIME OC",16,306,"Black / White",null,!1],["ASUS","5080","ROG Astral",16,358,"Black / Silver",null,!1],["ASUS","5080","ROG Astral",16,358,"White",2670,!1],["ASUS","5080","ROG Astral Dhahab CORE OC",16,358,"Gold / Blue",2790,!1],["ASUS","5080","ROG Astral OC",16,358,"Black / Silver",null,!1],["ASUS","5080","ROG Astral OC",16,358,"White",2790,!1],["ASUS","5080","ROG Astral OC HATSUNE MIKU EDITION",16,358,"Turquoise / Pink",2790,!1],["ASUS","5080","TUF GAMING",16,348,"Black / Silver",null,!1],["ASUS","5080","TUF GAMING OC",16,348,"Black / Silver",null,!1],["ASUS","5090","ROG Astral",32,358,"Black / Silver",null,!1],["ASUS","5090","ROG Astral",32,358,"White",2467,!1],["ASUS","5090","ROG Astral BTF",32,358,"Black / Silver",null,!1],["ASUS","5090","ROG Astral BTF OC",32,358,"Black / Silver",2610,!1],["ASUS","5090","ROG Astral Dhahab OC",32,358,"Gold / Black",2610,!1],["ASUS","5090","ROG Astral LC",32,288,"Black / Silver",null,!1],["ASUS","5090","ROG Astral LC OC",32,288,"Black / Silver",2610,!1],["ASUS","5090","ROG Astral OC",32,358,"Black / Silver",2610,!1],["ASUS","5090","ROG Astral OC",32,358,"White",2610,!1],["ASUS","5090","TUF GAMING",32,348,"Black / Silver",null,!1],["ASUS","5090","TUF GAMING OC",32,348,"Black / Silver",null,!1],["ASUS","5500 XT","DUAL EVO OC",8,242,"Black",1865,!1],["ASUS","5500 XT","STRIX GAMING OC",8,280,"Black",1865,!1],["ASUS","5600 XT","DUAL EVO TOP",6,283,"Black",1770,!1],["ASUS","5600 XT","STRIX GAMING OC",6,304,"Black",1770,!1],["ASUS","5600 XT","TUF Gaming X3 EVO OC",6,283,"Black / Silver",1770,!1],["ASUS","5700","DUAL EVO OC",8,271,"Black",1750,!1],["ASUS","5700","RX5700-8G",8,270,"Silver",1725,!1],["ASUS","5700","STRIX GAMING OC",8,305,"Black",1750,!1],["ASUS","5700","TUF Gaming X3 OC",8,269,"Black",1750,!1],["ASUS","5700 XT","RX5700XT-8G",8,270,"Silver",1905,!1],["ASUS","5700 XT","STRIX GAMING OC",8,305,"Black",2035,!1],["ASUS","5700 XT","TUF Gaming X3 EVO OC",8,283,"Black",1980,!1],["ASUS","5700 XT","TUF Gaming X3 OC",8,269,"Black",1980,!1],["ASUS","6400","DUAL",4,201,"Black",null,!1],["ASUS","6400","Phoenix",4,196,"Black",null,!1],["ASUS","6500 XT","DUAL OC",4,201,"Black",2820,!1],["ASUS","6500 XT","DUAL OC V2",4,201,"Black",2820,!1],["ASUS","6500 XT","TUF GAMING OC",4,250,"Black",2825,!1],["ASUS","6600","DUAL",8,243,"Black / Silver",2491,!1],["ASUS","6600","DUAL V2",8,243,"Black",2491,!1],["ASUS","6600","Dual V3",8,219,"Black",2491,!1],["ASUS","6600 XT","DUAL OC",8,243,"Black / White",2607,!1],["ASUS","6600 XT","ROG STRIX GAMING OC",8,243,"Black / Gray",2607,!1],["ASUS","6650 XT","DUAL",8,243,"Black / Silver",2689,!1],["ASUS","6650 XT","ROG STRIX GAMING OC",8,281,"Black / Gray",2694,!1],["ASUS","6650 XT","ROG STRIX GAMING OC V2",8,243,"Black / Silver",2694,!1],["ASUS","6700 XT","DUAL",12,295,"Black",null,!1],["ASUS","6700 XT","DUAL OC",12,295,"Black / Silver",2622,!1],["ASUS","6700 XT","ROG STRIX GAMING OC",12,322,"Black / Silver",null,!1],["ASUS","6700 XT","RX6700XT-12G",12,267,"Black / Silver",2581,!1],["ASUS","6700 XT","TUF GAMING OC",12,322,"Black",null,!1],["ASUS","6750 XT","DUAL OC",12,295,"Black / Silver",2618,!1],["ASUS","6750 XT","ROG STRIX GAMING OC",12,322,"Black / Gray",2623,!1],["ASUS","6800","RX6800-16G",16,267,"Blue / Silver",2105,!1],["ASUS","6800","STRIX GAMING OC",16,320,"Silver / Black",2190,!1],["ASUS","6800","TUF GAMING OC",16,310,"Black",2190,!1],["ASUS","6800 XT","RX6800XT-16G",16,267,"Black / Silver",2250,!1],["ASUS","6800 XT","STRIX LC GAMING OC",16,277,"Black / Silver",2360,!1],["ASUS","6800 XT","TUF-RX6800XT-O16G-GAMING",16,320,"Black",2340,!1],["ASUS","6900 XT","ROG-STRIX-LC-RX6900XT-T16G-GAMING",16,277,"Black / Silver",2525,!1],["ASUS","6900 XT","RX6900XT-16G",16,267,"Silver / Black",null,!1],["ASUS","6900 XT","STRIX LC GAMING OC",16,277,"Black / Gray",2365,!1],["ASUS","6900 XT","TUF GAMING OC",16,320,"Black",2340,!1],["ASUS","6900 XT","TUF Gaming TOP",16,320,"Black / Black",2390,!1],["ASUS","6950 XT","ROG STRIX LC GAMING OC",16,277,"Silver / Black",2565,!1],["ASUS","6950 XT","TUF GAMING OC",16,320,"Black",2324,!1],["ASUS","7600","DUAL EVO OC",8,229,"Black",2715,!1],["ASUS","7600","DUAL OC",8,245,"Black",2745,!1],["ASUS","7600","DUAL OC V2",8,245,"Black",2715,!1],["ASUS","7600","ROG STRIX OC",8,281,"Black / Silver",2755,!1],["ASUS","7600 XT","DUAL OC",16,227,"Black",2801,!1],["ASUS","7600 XT","TUF GAMING OC",16,300,"Black",2830,!1],["ASUS","7700 XT","DUAL OC",12,280,"Black",2599,!1],["ASUS","7700 XT","TUF GAMING OC",12,320,"Black",2599,!1],["ASUS","7800 XT","DUAL OC",16,280,"Black",2520,!1],["ASUS","7800 XT","TUF GAMING OC",16,320,"Black",2565,!1],["ASUS","7800 XT","TUF GAMING OC",16,320,"White",2565,!1],["ASUS","7900 GRE","DUAL OC",16,280,"Black",2366,!1],["ASUS","7900 GRE","TUF GAMING OC",16,320,"Black",2391,!1],["ASUS","7900 XT","DUAL OC",20,323,"Black",2535,!1],["ASUS","7900 XT","TUF GAMING",20,353,"Black",null,!1],["ASUS","7900 XT","TUF GAMING OC",20,353,"Black",null,!1],["ASUS","7900 XT","rx7900xt-20g",20,276,"Black",2400,!1],["ASUS","7900 XTX","DUAL OC",24,323,"Black",2615,!1],["ASUS","7900 XTX","TUF GAMING",24,353,"Black",null,!1],["ASUS","7900 XTX","TUF GAMING OC",24,353,"Black",2615,!1],["ASUS","7900 XTX","rx7900xtx-24g",24,287,"Black",2500,!1],["ASUS","9060 XT","DUAL",8,202,"Black",null,!1],["ASUS","9060 XT","PRIME OC",16,304,"Black",null,!1],["ASUS","9060 XT","PRIME OC",8,304,"Black",null,!1],["ASUS","9060 XT","TUF GAMING OC",16,304,"Black / Silver",null,!1],["ASUS","9070","PRIME OC",16,312,"Black",2610,!1],["ASUS","9070","TUF GAMING OC",16,330,"Black / Silver",2670,!1],["ASUS","9070 XT","PRIME",16,312,"Black",2990,!1],["ASUS","9070 XT","PRIME OC",16,312,"Black",3030,!1],["ASUS","9070 XT","TUF GAMING OC",16,330,"Black / Silver",3080,!1],["Gigabyte","2060","AORUS XTREME",6,290,"Black / Orange",1845,!1],["Gigabyte","2060","D6 Rev 2.0",6,226,"Black / Gray",1680,!1],["Gigabyte","2060","D6 Rev 2.0",6,226,"Black",1680,!1],["Gigabyte","2060","GAMING OC",6,280,"Black",1680,!1],["Gigabyte","2060","GAMING OC PRO",6,280,"Black / Silver",1830,!1],["Gigabyte","2060","GAMING OC PRO",6,280,"Black",1830,!1],["Gigabyte","2060","GAMING OC PRO Rev 2.0",6,280,"Black / Gray",1830,!1],["Gigabyte","2060","GeForce RTX 2060 GAMING OC PRO WHITE 6G",6,280,"White / Black",1830,!1],["Gigabyte","2060","MINI ITX OC",6,170,"Black / Silver",1695,!1],["Gigabyte","2060","MINI ITX OC",6,170,"Black",1695,!1],["Gigabyte","2060","MINI ITX OC Rev 2.0",6,170,"Black / Gray",1695,!1],["Gigabyte","2060","MINI ITX Rev 2.0",6,170,"Black / Gray",1680,!1],["Gigabyte","2060","OC",6,226,"Black",1755,!1],["Gigabyte","2060","OC Rev 2.0",6,226,"Black / Gray",1755,!1],["Gigabyte","2060","WINDFORCE",6,265,"Black / Silver",1680,!1],["Gigabyte","2060","WINDFORCE",6,265,"Black",1770,!1],["Gigabyte","2060","WINDFORCE OC",12,265,"Black / Gray",null,!1],["Gigabyte","2060","WINDFORCE OC",6,265,"Black",1770,!1],["Gigabyte","2060","WINDFORCE OC Rev 2.0",6,265,"Black / Gray",1770,!1],["Gigabyte","2060","WINDFORCE Rev 2.0",6,265,"Black / Gray",1680,!1],["Gigabyte","2060","XTREME Rev 2.0",6,290,"Black",1845,!1],["Gigabyte","2060 SUPER","AORUS",8,290,"Black",1845,!1],["Gigabyte","2060 SUPER","GAMING OC",8,280,"Black",1815,!1],["Gigabyte","2060 SUPER","GAMING OC 3X",8,280,"Black / Silver",1710,!1],["Gigabyte","2060 SUPER","GAMING OC 3X",8,280,"Black",1710,!1],["Gigabyte","2060 SUPER","GAMING OC 3X WHITE",8,280,"White / Black",1710,!1],["Gigabyte","2060 SUPER","GAMING OC 3X WHITE",8,280,"White / Black",1815,!1],["Gigabyte","2060 SUPER","GAMING OC WHITE",8,280,"White / Black",1815,!1],["Gigabyte","2060 SUPER","GV-N206SGAMING-8GD",8,280,"Black",1650,!1],["Gigabyte","2060 SUPER","WINDFORCE OC",8,265,"Black / Silver",1680,!1],["Gigabyte","2060 SUPER","WINDFORCE OC",8,265,"Black",1680,!1],["Gigabyte","2070","AORUS",8,290,"Black / Silver",1770,!1],["Gigabyte","2070","GAMING 8G",8,280,"Black / Silver",null,!1],["Gigabyte","2070","GAMING OC",8,280,"Black / Gray",1740,!1],["Gigabyte","2070","GAMING OC",8,280,"White / Black",1740,!1],["Gigabyte","2070","MINI ITX",8,170,"Black / Silver",1620,!1],["Gigabyte","2070","WINDFORCE",8,280,"Black / Silver",null,!1],["Gigabyte","2070","WINDFORCE 2X",8,265,"Black",1620,!1],["Gigabyte","2070","XTREME",8,290,"Black / Silver",1815,!1],["Gigabyte","2070 SUPER","AORUS",8,290,"Black",1905,!1],["Gigabyte","2070 SUPER","GAMING OC",8,286,"Black",1815,!1],["Gigabyte","2070 SUPER","GAMING OC 3X",8,286,"Black",1815,!1],["Gigabyte","2070 SUPER","GAMING OC 3X",8,286,"White",1815,!1],["Gigabyte","2070 SUPER","GAMING OC WHITE",8,286,"White",1815,!1],["Gigabyte","2070 SUPER","WINDFORCE",8,280,"Black",1770,!1],["Gigabyte","2070 SUPER","WINDFORCE OC",8,280,"Black",1785,!1],["Gigabyte","2070 SUPER","WINDFORCE OC 3X",8,280,"Black",1785,!1],["Gigabyte","2080","AORUS",8,290,"Black / Silver",1890,!1],["Gigabyte","2080","AORUS XTREME",8,290,"Black",1890,!1],["Gigabyte","2080","AORUS XTREME WATERFORCE",8,290,"Black / Silver",1890,!1],["Gigabyte","2080","GAMING OC",8,286,"Black",null,!1],["Gigabyte","2080","GAMING OC WHITE",8,286,"White / Black",1830,!1],["Gigabyte","2080","TURBO",8,272,"Black / Silver",null,!1],["Gigabyte","2080","TURBO OC",8,272,"Black",1785,!1],["Gigabyte","2080","WINDFORCE",8,280,"Black",null,!1],["Gigabyte","2080","WINDFORCE OC",8,281,"Black",null,!1],["Gigabyte","2080 SUPER","AORUS",8,290,"Black",1860,!1],["Gigabyte","2080 SUPER","AORUS WATERFORCE",8,290,"Black",1860,!1],["Gigabyte","2080 SUPER","GAMING OC",8,286,"Black / Silver",1845,!1],["Gigabyte","2080 SUPER","GAMING OC",8,286,"Black",1845,!1],["Gigabyte","2080 SUPER","GAMING OC",8,286,"White",1845,!1],["Gigabyte","2080 SUPER","TURBO",8,272,"Black",1815,!1],["Gigabyte","2080 SUPER","WINDFORCE OC",8,287,"Black",1830,!1],["Gigabyte","2080 Ti","AORUS",11,290,"Black",1695,!1],["Gigabyte","2080 Ti","AORUS XTREME",11,290,"Black",1770,!1],["Gigabyte","2080 Ti","AORUS XTREME WATERFORCE",11,290,"Black / Silver",1770,!1],["Gigabyte","2080 Ti","GAMING OC",11,286,"",null,!1],["Gigabyte","2080 Ti","TURBO",11,267,"Black",1545,!1],["Gigabyte","2080 Ti","TURBO",11,272,"Black / Silver",1545,!1],["Gigabyte","2080 Ti","TURBO OC Rev 2.0",11,267,"Black",1620,!1],["Gigabyte","2080 Ti","WINDFORCE",11,280,"Black",null,!1],["Gigabyte","2080 Ti","WINDFORCE OC",11,281,"Black",null,!1],["Gigabyte","3050","AORUS ELITE",8,296,"Black",1860,!1],["Gigabyte","3050","EAGLE",8,213,"Black",1777,!1],["Gigabyte","3050","EAGLE OC",6,192,"Black",1500,!1],["Gigabyte","3050","EAGLE OC",8,213,"Black",1792,!1],["Gigabyte","3050","GAMING OC",8,282,"Black",null,!1],["Gigabyte","3050","OC Low Profile",6,181,"Black",1477,!1],["Gigabyte","3050","WINDFORCE OC",6,191,"Black / Gray",1477,!1],["Gigabyte","3050","WINDFORCE OC",8,244,"Black / Silver",1792,!1],["Gigabyte","3060","AORUS ELITE",12,296,"Black",1867,!1],["Gigabyte","3060","EAGLE",12,242,"Black",1777,!1],["Gigabyte","3060","EAGLE OC",12,242,"Black",1807,!1],["Gigabyte","3060","EAGLE OC Rev 2.0",12,242,"Black",1807,!1],["Gigabyte","3060","GAMING OC",12,282,"Black / Silver",1837,!1],["Gigabyte","3060","GAMING OC",8,198,"Black / Silver",1807,!1],["Gigabyte","3060","GAMING OC Rev 2.0",12,282,"Black / Gray",1837,!1],["Gigabyte","3060","VISION OC Rev 2.0",12,280,"Silver / Black",1837,!1],["Gigabyte","3060","Vision OC",12,280,"Silver / White",1837,!1],["Gigabyte","3060","WINDFORCE OC",12,198,"Black",1792,!1],["Gigabyte","3060","WINDFORCE OC Rev 2.0",12,198,"Black",1792,!1],["Gigabyte","3060 Ti","AORUS ELITE",8,296,"Black",1785,!1],["Gigabyte","3060 Ti","AORUS ELITE Rev 2.0",8,296,"Black",1785,!0],["Gigabyte","3060 Ti","AORUS MASTER",8,290,"Black",1800,!1],["Gigabyte","3060 Ti","EAGLE",8,242,"Black",1665,!1],["Gigabyte","3060 Ti","EAGLE OC",8,242,"Black",1695,!1],["Gigabyte","3060 Ti","EAGLE OC",8,282,"Black / Silver",1680,!1],["Gigabyte","3060 Ti","EAGLE Rev 2.0",8,242,"Black",1665,!0],["Gigabyte","3060 Ti","GAMING OC",8,282,"Black / Silver",1740,!1],["Gigabyte","3060 Ti","GAMING OC D6X",8,286,"Black / Silver",1755,!1],["Gigabyte","3060 Ti","GAMING OC PRO",8,286,"Black / Silver",1770,!1],["Gigabyte","3060 Ti","GAMING OC PRO Rev 2.0",8,281,"Black",1770,!0],["Gigabyte","3060 Ti","GAMING OC PRO Rev 3.0",8,281,"Black",1770,!0],["Gigabyte","3060 Ti","GAMING OC Rev 2.0",8,282,"Black",1740,!0],["Gigabyte","3060 Ti","GAMING PRO",8,286,"Black",1665,!1],["Gigabyte","3060 Ti","GAMING PRO Rev 2.0",8,281,"Black",1665,!0],["Gigabyte","3060 Ti","VISION OC Rev 2.0",8,281,"Silver / White",1755,!0],["Gigabyte","3060 Ti","Vision OC",8,281,"Silver / White",1755,!1],["Gigabyte","3060 Ti","WINDFORCE OC",8,198,"Black / Silver",1680,!0],["Gigabyte","3070","AORUS MASTER",8,290,"Black",1845,!1],["Gigabyte","3070","AORUS MASTER Rev 2.0",8,290,"Black",1845,!0],["Gigabyte","3070","EAGLE",8,282,"Black / Silver",1725,!1],["Gigabyte","3070","EAGLE OC",8,282,"Black / Silver",1770,!1],["Gigabyte","3070","EAGLE OC Rev 2.0",8,282,"Black",1770,!0],["Gigabyte","3070","EAGLE Rev 2.0",8,282,"Black",1725,!0],["Gigabyte","3070","GAMING OC",8,286,"Black / Silver",1815,!1],["Gigabyte","3070","GAMING OC Rev 2.0",8,286,"Black",1815,!0],["Gigabyte","3070","VISION OC Rev 2.0",8,286,"Silver / White",1815,!0],["Gigabyte","3070","Vision OC",8,286,"Silver",1815,!1],["Gigabyte","3070 Ti","AORUS MASTER",8,324,"Black",1875,!1],["Gigabyte","3070 Ti","EAGLE",8,283,"Black",1770,!1],["Gigabyte","3070 Ti","EAGLE OC",8,283,"Black",1800,!1],["Gigabyte","3070 Ti","GAMING OC",8,320,"Black / Silver",1830,!1],["Gigabyte","3070 Ti","Vision OC",8,320,"White / Silver",1830,!1],["Gigabyte","3080","AORUS MASTER",10,319,"Black",null,!1],["Gigabyte","3080","AORUS MASTER",12,319,"Black",1830,!0],["Gigabyte","3080","AORUS MASTER Rev 2.0",10,319,"Black",1845,!0],["Gigabyte","3080","AORUS XTREME",10,319,"Black / Silver",1905,!1],["Gigabyte","3080","AORUS XTREME WATERFORCE",10,252,"Black / Silver",1845,!1],["Gigabyte","3080","AORUS XTREME WATERFORCE",12,252,"Black",1830,!0],["Gigabyte","3080","EAGLE",10,320,"Black",null,!1],["Gigabyte","3080","EAGLE",12,320,"Black",1710,!0],["Gigabyte","3080","EAGLE OC",10,320,"Black",1755,!1],["Gigabyte","3080","EAGLE OC Rev 2.0",10,320,"Black",1755,!0],["Gigabyte","3080","EAGLE OC Rev 2.0",10,320,"Black",null,!0],["Gigabyte","3080","GAMING OC",10,320,"Black / Gray",1800,!1],["Gigabyte","3080","GAMING OC",12,320,"Black / Silver",1755,!0],["Gigabyte","3080","GAMING OC Rev 2.0",10,320,"Black / Gray",1800,!0],["Gigabyte","3080","TURBO",10,267,"Black / Silver",null,!1],["Gigabyte","3080","VISION OC Rev 2.0",10,320,"Silver / Black",1800,!0],["Gigabyte","3080","Vision OC",10,320,"Silver / White",1800,!1],["Gigabyte","3080 Ti","AORUS MASTER",12,320,"Black",1770,!1],["Gigabyte","3080 Ti","AORUS XTREME",12,320,"Black",1770,!1],["Gigabyte","3080 Ti","AORUS XTREME WATERFORCE",12,252,"Black",1770,!1],["Gigabyte","3080 Ti","EAGLE",12,320,"Black",1770,!1],["Gigabyte","3080 Ti","EAGLE OC",12,320,"Black",1770,!1],["Gigabyte","3080 Ti","GAMING OC",12,320,"Black / Silver",1770,!1],["Gigabyte","3080 Ti","Vision OC",12,320,"White / Silver",1770,!1],["Gigabyte","3090","AORUS MASTER",24,319,"Black",1785,!1],["Gigabyte","3090","AORUS XTREME",24,319,"Black",1860,!1],["Gigabyte","3090","AORUS XTREME WATERFORCE",24,252,"Black",1785,!1],["Gigabyte","3090","EAGLE",24,320,"Black",1695,!1],["Gigabyte","3090","EAGLE OC",24,320,"Black",1725,!1],["Gigabyte","3090","GAMING OC",24,320,"Black / Gray",1755,!1],["Gigabyte","3090","TURBO",24,267,"Black",1695,!1],["Gigabyte","3090","Vision OC",24,320,"Silver / White",1755,!1],["Gigabyte","3090 Ti","AORUS XTREME WATERFORCE",24,238,"Black",1935,!1],["Gigabyte","3090 Ti","GAMING",24,331,"Black",1860,!1],["Gigabyte","3090 Ti","GAMING OC",24,331,"Black",1905,!1],["Gigabyte","4060","AERO OC",8,281,"White",null,!1],["Gigabyte","4060","AORUS ELITE",8,299,"Black / Silver",null,!1],["Gigabyte","4060","EAGLE OC",8,272,"Black",null,!1],["Gigabyte","4060","EAGLE OC ICE",8,272,"White",2505,!1],["Gigabyte","4060","GAMING OC",8,281,"Black",null,!1],["Gigabyte","4060","OC Low Profile",8,182,"Black",2475,!1],["Gigabyte","4060","WINDFORCE OC",8,192,"Black",null,!1],["Gigabyte","4060 Ti","AERO OC",16,281,"White / Silver",2595,!1],["Gigabyte","4060 Ti","AERO OC",8,281,"White / Silver",null,!1],["Gigabyte","4060 Ti","AORUS ELITE",8,301,"Black",null,!1],["Gigabyte","4060 Ti","EAGLE",8,272,"Black",null,!1],["Gigabyte","4060 Ti","EAGLE OC",8,272,"Black",null,!1],["Gigabyte","4060 Ti","EAGLE OC ICE",8,272,"White",2550,!1],["Gigabyte","4060 Ti","GAMING OC",16,281,"Black",2595,!1],["Gigabyte","4060 Ti","GAMING OC",8,281,"Black",null,!1],["Gigabyte","4060 Ti","WINDFORCE OC",16,201,"Black / Silver",2565,!1],["Gigabyte","4060 Ti","WINDFORCE OC",8,201,"Black / Silver",2550,!1],["Gigabyte","4070","AERO OC",12,300,"White / Silver",2565,!1],["Gigabyte","4070","AORUS MASTER",12,342,"Black",2595,!1],["Gigabyte","4070","EAGLE OC",12,261,"Black",2505,!1],["Gigabyte","4070","GAMING OC",12,300,"Black",2565,!1],["Gigabyte","4070","GAMING OC V2",12,300,"Black",2565,!1],["Gigabyte","4070","WINDFORCE 2X OC",12,201,"Black / Silver",2490,!1],["Gigabyte","4070","WINDFORCE OC",12,261,"Black",2490,!1],["Gigabyte","4070","WINDFORCE OC V2",12,261,"Black",2490,!1],["Gigabyte","4070 SUPER","AERO OC",12,300,"White / Silver",2565,!1],["Gigabyte","4070 SUPER","AORUS MASTER",12,342,"Black",2655,!1],["Gigabyte","4070 SUPER","EAGLE OC",12,261,"Black",2535,!1],["Gigabyte","4070 SUPER","EAGLE OC ICE",12,261,"White",2535,!1],["Gigabyte","4070 SUPER","GAMING OC",12,300,"Black",2565,!1],["Gigabyte","4070 SUPER","WINDFORCE OC",12,261,"Black",2505,!1],["Gigabyte","4070 Ti","AERO OC",12,336,"White / Silver",2640,!1],["Gigabyte","4070 Ti","AERO OC V2",12,300,"White / Silver",2640,!1],["Gigabyte","4070 Ti","AORUS ELITE",12,342,"Black",2655,!1],["Gigabyte","4070 Ti","AORUS MASTER",12,342,"Black",2670,!1],["Gigabyte","4070 Ti","AORUS XTREME WATERFORCE",12,252,"Black",2700,!1],["Gigabyte","4070 Ti","EAGLE",12,301,"Black",2610,!1],["Gigabyte","4070 Ti","EAGLE OC",12,301,"Black",2625,!1],["Gigabyte","4070 Ti","EAGLE OC Rev 2.0",12,261,"Black",2625,!1],["Gigabyte","4070 Ti","GAMING OC",12,336,"Black",2640,!1],["Gigabyte","4070 Ti","GAMING OC V2",12,300,"Black",2640,!1],["Gigabyte","4070 Ti","WINDFORCE OC",12,261,"Black / Silver",2625,!1],["Gigabyte","4070 Ti SUPER","AERO OC",16,300,"White / Silver",2655,!1],["Gigabyte","4070 Ti SUPER","AI TOP",16,260,"Black",2610,!1],["Gigabyte","4070 Ti SUPER","AORUS MASTER",16,342,"Black",2670,!1],["Gigabyte","4070 Ti SUPER","EAGLE OC",16,261,"Black",2640,!1],["Gigabyte","4070 Ti SUPER","EAGLE OC ICE",16,261,"White",2640,!1],["Gigabyte","4070 Ti SUPER","GAMING OC",16,300,"Black",2655,!1],["Gigabyte","4070 Ti SUPER","WINDFORCE",16,261,"Black",2610,!1],["Gigabyte","4070 Ti SUPER","WINDFORCE MAX OC",16,331,"Black",2655,!1],["Gigabyte","4070 Ti SUPER","WINDFORCE OC",16,261,"Black",2625,!1],["Gigabyte","4080","AERO OC",16,342,"White",2535,!1],["Gigabyte","4080","AORUS MASTER",16,357,"Black",2550,!1],["Gigabyte","4080","AORUS XTREME WATERFORCE",16,236,"Black",2565,!1],["Gigabyte","4080","EAGLE",16,342,"Black",2505,!1],["Gigabyte","4080","EAGLE OC",16,342,"Black",2520,!1],["Gigabyte","4080","GAMING OC",16,342,"Black",2535,!1],["Gigabyte","4080","WINDFORCE",16,330,"Black / Silver",2505,!1],["Gigabyte","4080 SUPER","AERO OC",16,342,"White / Silver",2595,!1],["Gigabyte","4080 SUPER","AORUS MASTER",16,357,"Black",2625,!1],["Gigabyte","4080 SUPER","AORUS XTREME ICE",16,357,"White / Gold",2700,!1],["Gigabyte","4080 SUPER","GAMING OC",16,342,"Black",2595,!1],["Gigabyte","4080 SUPER","WINDFORCE",16,330,"Black",2550,!1],["Gigabyte","4080 SUPER","WINDFORCE V2",16,330,"Black",2550,!1],["Gigabyte","4090","AERO OC",24,342,"Silver / White",2535,!1],["Gigabyte","4090","AORUS MASTER",24,358,"Black",null,!1],["Gigabyte","4090","AORUS XTREME WATERFORCE",24,238,"Black",null,!1],["Gigabyte","4090","GAMING",24,340,"Black",2520,!1],["Gigabyte","4090","GAMING OC",24,340,"Black",null,!1],["Gigabyte","4090","WINDFORCE",24,331,"Black",2520,!1],["Gigabyte","4090","WINDFORCE V2",24,331,"Black",2520,!1],["Gigabyte","5050","GAMING OC",8,280,"Black",2632,!1],["Gigabyte","5050","OC Low Profile",8,182,"Black",2587,!1],["Gigabyte","5050","WINDFORCE OC",8,199,"Black",2587,!1],["Gigabyte","5060","AERO OC",8,281,"Silver",null,!1],["Gigabyte","5060","AORUS ELITE",8,329,"Black",null,!1],["Gigabyte","5060","EAGLE OC",8,208,"Black",null,!1],["Gigabyte","5060","EAGLE OC ICE",8,208,"White",null,!1],["Gigabyte","5060","GAMING OC",8,281,"Black",null,!1],["Gigabyte","5060","OC Low Profile",8,182,"Black",null,!1],["Gigabyte","5060","WINDFORCE",8,199,"Black",null,!1],["Gigabyte","5060","WINDFORCE OC",8,199,"Black",null,!1],["Gigabyte","5060 Ti","AERO OC",16,281,"White / Silver",2647,!1],["Gigabyte","5060 Ti","AERO OC",8,281,"White / Silver",2647,!1],["Gigabyte","5060 Ti","AORUS ELITE",16,329,"Black",2722,!1],["Gigabyte","5060 Ti","EAGLE OC",16,215,"Black",2617,!1],["Gigabyte","5060 Ti","EAGLE OC",16,215,"White / Silver",2617,!1],["Gigabyte","5060 Ti","EAGLE OC",8,215,"Black",2617,!1],["Gigabyte","5060 Ti","EAGLE OC",8,215,"White / Silver",2617,!1],["Gigabyte","5060 Ti","GAMING OC",16,281,"Black",2647,!1],["Gigabyte","5060 Ti","GAMING OC",8,281,"Black",2647,!1],["Gigabyte","5060 Ti","WINDFORCE",16,208,"Black",2572,!1],["Gigabyte","5060 Ti","WINDFORCE",8,208,"Black",2572,!1],["Gigabyte","5060 Ti","WINDFORCE OC",16,208,"Black",2587,!1],["Gigabyte","5060 Ti","WINDFORCE OC",8,208,"Black",2587,!1],["Gigabyte","5070","AERO OC",12,324,"Black",2625,!1],["Gigabyte","5070","AORUS MASTER",12,317,"Black",2715,!1],["Gigabyte","5070","EAGLE OC SFF",12,290,"Black",2586,!1],["Gigabyte","5070","EAGLE OC SFF",12,290,"White",2587,!1],["Gigabyte","5070","GAMING OC",12,327,"Black",2625,!1],["Gigabyte","5070","WINDFORCE OC SFF",12,282,"Black",2542,!1],["Gigabyte","5070","WINDFORCE SFF",12,282,"Black",2512,!1],["Gigabyte","5070 Ti","AERO OC",16,340,"White / Silver",null,!1],["Gigabyte","5070 Ti","AORUS MASTER",16,360,"Black",null,!1],["Gigabyte","5070 Ti","EAGLE OC ICE SFF",16,304,"White / Silver",null,!1],["Gigabyte","5070 Ti","EAGLE OC SFF",16,304,"Black",null,!1],["Gigabyte","5070 Ti","GAMING OC",16,340,"Black",null,!1],["Gigabyte","5070 Ti","WINDFORCE OC SFF",16,304,"Black",null,!1],["Gigabyte","5070 Ti","WINDFORCE SFF",16,304,"Black",null,!1],["Gigabyte","5080","AERO OC SFF",16,304,"White / Silver",null,!1],["Gigabyte","5080","AORUS MASTER",16,360,"Black",null,!1],["Gigabyte","5080","AORUS MASTER ICE",16,360,"White / Silver",null,!1],["Gigabyte","5080","AORUS XTREME WATERFORCE",16,220,"Black",2805,!1],["Gigabyte","5080","GAMING OC",16,340,"Black",null,!1],["Gigabyte","5080","WINDFORCE OC SFF",16,304,"Black",null,!1],["Gigabyte","5080","WINDFORCE SFF",16,304,"Black",null,!1],["Gigabyte","5090","AORUS MASTER",32,360,"Black",2655,!1],["Gigabyte","5090","AORUS MASTER",32,360,"White",2655,!1],["Gigabyte","5090","AORUS XTREME WATERFORCE",32,246,"Black",2655,!1],["Gigabyte","5090","GAMING OC",32,342,"Black",2550,!1],["Gigabyte","5090","WINDFORCE",32,342,"Black",2407,!1],["Gigabyte","5090","WINDFORCE OC",32,342,"Black",2467,!1],["Gigabyte","5500 XT","D6",4,225,"Black",1845,!1],["Gigabyte","5500 XT","D6",8,225,"Black",1845,!1],["Gigabyte","5500 XT","GAMING OC",4,281,"Black / Gray",1845,!1],["Gigabyte","5500 XT","GAMING OC",8,281,"Black / Gray",1845,!1],["Gigabyte","5500 XT","OC",4,225,"Black / Gray",1845,!1],["Gigabyte","5500 XT","OC",8,225,"Black / Gray",1845,!1],["Gigabyte","5600 XT","GAMING OC",6,280,"Black / Silver",1620,!1],["Gigabyte","5600 XT","WINDFORCE OC",6,228,"Black / Silver",1620,!1],["Gigabyte","5600 XT","WINDFORCE OC Rev 2.0",6,228,"Black / Silver",1620,!1],["Gigabyte","5700","GAMING OC",8,280,"Black / Gray",1750,!1],["Gigabyte","5700","GV-R57-8GD-B",8,270,"Silver",1725,!1],["Gigabyte","5700 XT","AORUS",8,290,"Black",2010,!1],["Gigabyte","5700 XT","GAMING",8,280,"",1905,!1],["Gigabyte","5700 XT","GAMING OC",8,280,"Black",1905,!1],["Gigabyte","5700 XT","GV-R57XT-8GD-B",8,270,"Silver",1905,!1],["Gigabyte","5700 XT","GV-R57XTGAMING OC-8GD REV2.0",8,280,"Black / Gray",1795,!1],["Gigabyte","6400","D6 LP",4,182,"Black",null,!1],["Gigabyte","6400","EAGLE",4,192,"Black / Silver",null,!1],["Gigabyte","6500 XT","EAGLE",4,192,"Black",2815,!1],["Gigabyte","6500 XT","GAMING OC",4,282,"Black / Gray",2825,!1],["Gigabyte","6600","EAGLE",8,282,"Black / Silver",2491,!1],["Gigabyte","6600 XT","EAGLE",8,282,"Black / Silver",2589,!1],["Gigabyte","6600 XT","GAMING OC",8,282,"Black / Silver",2593,!1],["Gigabyte","6600 XT","GAMING OC PRO",8,282,"Black / Silver",2607,!1],["Gigabyte","6650 XT","EAGLE",8,282,"Black / Silver",2635,!1],["Gigabyte","6650 XT","GAMING OC",8,282,"Black / Gray",2694,!1],["Gigabyte","6700 XT","AORUS ELITE",12,296,"Black",null,!1],["Gigabyte","6700 XT","EAGLE",12,282,"Black",null,!1],["Gigabyte","6700 XT","GAMING OC",12,281,"Black / Silver",null,!1],["Gigabyte","6700 XT","GV-R67XT-12GD-B",12,267,"Black / Silver",null,!1],["Gigabyte","6750 XT","AORUS ELITE",12,296,"Black / Gray",2623,!1],["Gigabyte","6750 XT","GAMING OC",12,281,"Black / Gray",2623,!1],["Gigabyte","6800","AORUS MASTER",16,324,"Black",2190,!1],["Gigabyte","6800","GAMING OC",16,286,"Silver / Black",2155,!1],["Gigabyte","6800","GV-R68-16GC-B",16,267,"Black / Silver",2105,!1],["Gigabyte","6800 XT","AORUS MASTER",16,324,"Black",2310,!1],["Gigabyte","6800 XT","AORUS MASTER TYPE C",16,324,"Black",2310,!1],["Gigabyte","6800 XT","GAMING",16,286,"Black",2250,!1],["Gigabyte","6800 XT","GAMING OC",16,286,"Black / Silver",2285,!1],["Gigabyte","6800 XT","GV-R68XT-16GC-B",16,267,"Black / Silver",2250,!1],["Gigabyte","6900 XT","AORUS MASTER",16,322,"Black / Silver",2365,!1],["Gigabyte","6900 XT","AORUS MASTER Rev 2.0",16,322,"Black",2335,!1],["Gigabyte","6900 XT","GAMING OC",16,286,"Black / Silver",2285,!1],["Gigabyte","6900 XT","GV-R69XT-16GC-B",16,267,"Black / Silver",2250,!1],["Gigabyte","6950 XT","GAMING OC",16,332,"Black",2324,!1],["Gigabyte","7600","GAMING OC",8,282,"Black / Silver",2755,!1],["Gigabyte","7600 XT","GAMING OC",16,281,"Black / Gray",2810,!1],["Gigabyte","7700 XT","GAMING OC",12,302,"Black",2599,!1],["Gigabyte","7800 XT","GAMING OC",16,302,"Black",2565,!1],["Gigabyte","7900 GRE","GAMING OC",16,302,"Black",2391,!1],["Gigabyte","7900 XT","GAMING OC",20,331,"Black",2535,!1],["Gigabyte","7900 XT","GV-R79XT-20GC-B",20,276,"Black",2400,!1],["Gigabyte","7900 XTX","AORUS ELITE",24,335,"Black / Silver",2680,!1],["Gigabyte","7900 XTX","GAMING OC",24,331,"Black",2525,!1],["Gigabyte","7900 XTX","GV-R79XTX-24GC-B",24,287,"Black",2500,!1],["Gigabyte","9060 XT","GAMING",16,281,"Black",null,!1],["Gigabyte","9060 XT","GAMING",8,281,"Black",null,!1],["Gigabyte","9060 XT","GAMING OC",16,281,"Black",null,!1],["Gigabyte","9060 XT","GAMING OC",8,281,"Black",null,!1],["Gigabyte","9070","GAMING OC",16,288,"Black",2700,!1],["Gigabyte","9070 XT","AORUS ELITE",16,339,"Black",3100,!1],["Gigabyte","9070 XT","GAMING OC",16,288,"Black",3060,!1],["Gigabyte","9070 XT","GV-R9070XTGAMING-16GD",16,288,"Black",2970,!1],["KFA2","2060","26NRL7HPX7OK",6,228,"Black",1710,!1],["KFA2","2060","60NRJ7DSX1PK",6,268,"Black",1680,!1],["KFA2","2060 SUPER","(1-Click OC)",8,230,"Silver / Black",1680,!1],["KFA2","2060 SUPER","EX",8,295,"Black",1665,!1],["KFA2","2070","EX",8,295,"Black",1620,!1],["KFA2","2070","OC",8,283,"Black",1815,!1],["KFA2","2070 SUPER","EX",8,295,"Black",1830,!1],["KFA2","2070 SUPER","Work The Frames Edition",8,328,"Black",1830,!1],["KFA2","2080","OC",8,288,"Black",1785,!1],["KFA2","2080 SUPER","EX",8,285,"Black",1860,!1],["KFA2","2080 SUPER","Work The Frames Edition",8,314,"Black",1860,!1],["KFA2","3050","EX (1-Click OC)",6,209,"Black / Silver",1485,!1],["KFA2","3060","(1-Click OC)",12,258,"Black",1792,!1],["KFA2","3060","EX (1-Click OC)",12,299,"Black",1822,!1],["KFA2","3060 Ti","(1-Click OC)",8,242,"Black",1680,!1],["KFA2","3060 Ti","(1-Click OC)",8,256,"Black",1680,!1],["KFA2","3060 Ti","EX (1-Click OC)",8,299,"Black / Gray",1710,!1],["KFA2","3060 Ti","EX White (1-Click OC)",8,299,"White / Gray",1710,!1],["KFA2","3070","(1-Click OC)",8,254,"Black",1740,!1],["KFA2","3070","(1-Click OC)",8,254,"Black",1740,!0],["KFA2","3070","EX",8,299,"Black",1785,!1],["KFA2","3070","EX",8,299,"White / Black",1785,!1],["KFA2","3070","EX (1-Click OC)",8,299,"Black / Gray",1785,!1],["KFA2","3070","EX (1-Click OC)",8,299,"Black",1785,!0],["KFA2","3070","EX Gamer",8,330,"Black",1785,!1],["KFA2","3070","EX Gamer",8,330,"White / Black",1785,!1],["KFA2","3070","EX Gamer (1-Click OC)",8,330,"Black",1785,!0],["KFA2","3070","EX White (1-Click OC)",8,299,"White / Gray",1785,!0],["KFA2","3070","EX White (1-Click OC)",8,330,"White",1785,!0],["KFA2","3070","SG",8,329,"Black",1740,!1],["KFA2","3070","SG (1-Click OC)",8,329,"Black",1740,!0],["KFA2","3070 Ti","(1-Click OC)",8,254,"Black",1785,!1],["KFA2","3070 Ti","EX (1-Click OC)",8,299,"Black",1815,!1],["KFA2","3070 Ti","EXG (1-Click OC)",8,330,"Black",1845,!1],["KFA2","3070 Ti","SG (1-Click OC)",8,329,"Black",1815,!1],["KFA2","3080","EX Gamer",10,330,"Black",1770,!1],["KFA2","3080","EX Gamer (1-Click OC)",12,316,"Black",1770,!0],["KFA2","3080","EX Gamer (1-Click OC)",12,316,"White / Gray",1770,!0],["KFA2","3080","SG",10,329,"Black",1725,!1],["KFA2","3080","SG (1-Click OC)",10,317,"Black / Clear",1725,!0],["KFA2","3080","SG (1-Click OC)",12,317,"Black",1755,!0],["KFA2","3080 Ti","EXG (1-Click OC)",12,330,"Black",1725,!1],["KFA2","3080 Ti","SG (1-Click OC)",12,329,"Black",1710,!1],["KFA2","3090","EX Gamer",24,330,"Black",1755,!1],["KFA2","3090","SG",24,329,"Black",1710,!1],["KFA2","3090 Ti","EX Gamer (1-Click OC)",24,322,"Black",1905,!1],["KFA2","3090 Ti","EX Gamer ST (1-Click OC)",24,322,"Black",1860,!1],["KFA2","4060","1-Click OC 2X",8,237,"Black",2490,!1],["KFA2","4060","EX (1-Click OC)",8,251,"Black",2580,!1],["KFA2","4060","EX (1-Click OC)",8,251,"White",2580,!1],["KFA2","4060 Ti","(1-Click OC)",8,237,"Black",2565,!1],["KFA2","4060 Ti","EX",8,251,"Black",2655,!1],["KFA2","4060 Ti","EX",8,251,"White",2655,!1],["KFA2","4070","1-Click OC 2X",12,238,"Black",2490,!1],["KFA2","4070","EX Gamer",12,323,"Black",2550,!1],["KFA2","4070","EX Gamer (1-Click OC)",12,323,"Pink",2550,!1],["KFA2","4070","EX Gamer (1-Click OC)",12,336,"White",2580,!1],["KFA2","4070","EX Gamer White",12,323,"White",2550,!1],["KFA2","4070 SUPER","1-Click OC 2X",12,238,"Black",2490,!1],["KFA2","4070 SUPER","EX Gamer (1-Click OC)",12,323,"Black",2580,!1],["KFA2","4070 Ti","EX Gamer (1-Click OC)",12,323,"Black",2685,!1],["KFA2","4070 Ti","EX Gamer White",12,320,"White",2625,!1],["KFA2","4070 Ti","SG (1-Click OC)",12,320,"Black",2685,!1],["KFA2","4070 Ti","ST (1-Click OC)",12,336,"Black",2625,!1],["KFA2","4070 Ti SUPER","EX Gamer (1-Click OC)",16,323,"Black",2655,!1],["KFA2","4070 Ti SUPER","EX Gamer (1-Click OC)",16,323,"White",2655,!1],["KFA2","4070 Ti SUPER","SG (1-Click OC)",16,323,"Black",2670,!1],["KFA2","4080","SG (1-Click OC)",16,352,"Black",2580,!1],["KFA2","4080","ST (1-Click OC)",16,352,"Black",2520,!1],["KFA2","4080 SUPER","SG (1-Click OC)",16,336,"Black",2625,!1],["KFA2","4090","HOF",24,360,"White",2610,!1],["KFA2","4090","ST (1-Click OC)",24,352,"Black",2535,!1],["KFA2","4090","ST V2 (1-Click OC)",24,352,"Black",2535,!1],["KFA2","5050","(1-Click OC)",8,222,"Black",2602,!1],["KFA2","5050","(1-Click OC)",8,222,"White",2602,!1],["KFA2","5070","(1-Click OC)",12,240,"White",2542,!1],["KFA2","5080","(1-Click OC)",16,303,"Black",2640,!1],["MSI","2060","AERO ITX",6,175,"Black / White",1680,!1],["MSI","2060","AERO ITX OC",6,175,"Black / White",1710,!1],["MSI","2060","GAMING",6,247,"Silver / Black",1680,!1],["MSI","2060","GAMING Z",6,247,"Black / Gray",1830,!1],["MSI","2060","GeForce RTX 2060 VENTUS GP 12G OC",12,231,"Gray / Black",1695,!1],["MSI","2060","GeForce RTX 2060 VENTUS GP OC",6,231,"Gray / Black",1710,!1],["MSI","2060","VENTUS",6,226,"Black / Silver",1680,!1],["MSI","2060","VENTUS OC",6,226,"Silver / Black",1710,!1],["MSI","2060","VENTUS XS OC",6,205,"Silver / Black",1710,!1],["MSI","2060 SUPER","AERO ITX",8,174,"Black / White",1650,!1],["MSI","2060 SUPER","ARMOR",8,250,"Black / White",1650,!1],["MSI","2060 SUPER","ARMOR OC",8,250,"Black / White",1680,!1],["MSI","2060 SUPER","GAMING",8,248,"Black / Silver",1650,!1],["MSI","2060 SUPER","GAMING X",8,248,"Black / Silver",1695,!1],["MSI","2060 SUPER","VENTUS",8,231,"Black / Silver",1650,!1],["MSI","2060 SUPER","VENTUS GP OC",8,232,"Silver / Black",1665,!1],["MSI","2060 SUPER","VENTUS OC",8,231,"Black / Silver",1665,!1],["MSI","2070","AERO",8,268,"Black / Green",1620,!1],["MSI","2070","AERO ITX",8,174,"Black / White",1620,!1],["MSI","2070","ARMOR",8,309,"Black / Silver",1620,!1],["MSI","2070","ARMOR",8,309,"Black / Silver",1740,!1],["MSI","2070","ARMOR OCV1",8,295,"Black / White",1710,!1],["MSI","2070","DUKE",8,314,"Silver / Black",1755,!1],["MSI","2070","DUKE OC",8,314,"Black / Silver",1710,!1],["MSI","2070","GAMING",8,307,"Black",1620,!1],["MSI","2070","GAMING Z",8,307,"Black",1830,!1],["MSI","2070","GeForce RTX 2070 GAMING 8G",8,307,"Black",1620,!1],["MSI","2070","GeForce RTX 2070 GAMING X 8G",8,307,"Black",1710,!1],["MSI","2070","MSI RTX 2070 Ventus 8G Video Card",8,226,"Silver / Black",1620,!1],["MSI","2070","TRI FROZR",8,304,"Black",1620,!1],["MSI","2070","VENTUS GP",8,232,"Silver / Black",1620,!1],["MSI","2070 SUPER","ARMOR OC",8,297,"Black / White",1785,!1],["MSI","2070 SUPER","GAMING TRIO",8,328,"Black",1770,!1],["MSI","2070 SUPER","GAMING X",8,297,"Black",1800,!1],["MSI","2070 SUPER","GAMING X TRIO",8,328,"Black",1800,!1],["MSI","2070 SUPER","GAMING Z TRIO",8,328,"Black / Silver",1815,!1],["MSI","2070 SUPER","GeForce RTX 2070 SUPER VENTUS GP OC",8,258,"Silver / Black",1785,!1],["MSI","2070 SUPER","VENTUS",8,257,"Black / Silver",1770,!1],["MSI","2070 SUPER","VENTUS OC",8,257,"Black / Silver",1785,!1],["MSI","2080","AERO",8,268,"Black / Green",1710,!1],["MSI","2080","DUKE",8,314,"Black",1845,!1],["MSI","2080","GAMING TRIO",8,327,"",1800,!1],["MSI","2080","GAMING X TRIO",8,327,"Black",1860,!1],["MSI","2080","SEA HAWK X",8,268,"Black / Silver",1860,!1],["MSI","2080","VENTUS",8,268,"Silver / Black",1710,!1],["MSI","2080","VENTUS GP",8,255,"Silver / Black",null,!1],["MSI","2080","VENTUS OC",8,268,"Silver / Black",1800,!1],["MSI","2080 SUPER","AERO",8,265,"Black",1815,!1],["MSI","2080 SUPER","GAMING TRIO",8,328,"Silver / Black",1815,!1],["MSI","2080 SUPER","GAMING X TRIO",8,328,"Silver / Black",1845,!1],["MSI","2080 SUPER","SEA HAWK X",8,268,"Black / Silver",1845,!1],["MSI","2080 SUPER","VENTUS",8,268,"Silver / Black",1815,!1],["MSI","2080 SUPER","VENTUS OC",8,268,"Silver / Black",1830,!1],["MSI","2080 SUPER","VENTUS XS OC",8,257,"Silver / Black",1830,!1],["MSI","2080 Ti","AERO",11,268,"Black",1545,!1],["MSI","2080 Ti","DUKE",11,314,"Black",1665,!1],["MSI","2080 Ti","GAMING TRIO",11,327,"Black / Silver",1635,!1],["MSI","2080 Ti","GAMING X TRIO",11,327,"Black",1755,!1],["MSI","2080 Ti","GeForce RTX 2080 TI VENTUS 11G OC",11,268,"Silver / Black",1635,!1],["MSI","2080 Ti","GeForce RTX 2080 Ti LIGHTNING Z",11,328,"Black / Gold",1770,!1],["MSI","2080 Ti","GeForce RTX 2080 Ti SEA HAWK X",11,268,"Black / Silver",1755,!1],["MSI","2080 Ti","GeForce RTX 2080 Ti VENTUS 11G OCV1",11,268,"Silver / Black",1575,!1],["MSI","2080 Ti","LIGHTNING",11,328,"Gold / Black",1575,!1],["MSI","2080 Ti","VENTUS",11,268,"Silver / Black",1545,!1],["MSI","2080 Ti","VENTUS GP",11,268,"Silver / Black",1545,!1],["MSI","2080 Ti","VENTUS GP OC",11,268,"Silver / Black",1635,!1],["MSI","3050","AERO ITX",8,172,"Black / Silver",null,!1],["MSI","3050","AERO ITX OC",8,172,"Black / Silver",null,!1],["MSI","3050","GAMING",6,205,"Black",1470,!1],["MSI","3050","GAMING",8,278,"Black",null,!1],["MSI","3050","GAMING X",6,205,"Black",1507,!1],["MSI","3050","GAMING X",8,278,"Black",null,!1],["MSI","3050","LP",6,174,"Black",1470,!1],["MSI","3050","LP OC",6,174,"Black",1492,!1],["MSI","3050","VENTUS 2X",6,189,"Black",1470,!1],["MSI","3050","VENTUS 2X",8,235,"Black",null,!1],["MSI","3050","VENTUS 2X OC",6,189,"Black",1492,!1],["MSI","3050","VENTUS 2X OC",8,235,"Black",null,!1],["MSI","3050","VENTUS 2X OCV1",8,236,"Black / Gray",1807,!1],["MSI","3050","VENTUS 2X XS OC",8,205,"Black / Gray",1807,!1],["MSI","3060","AERO ITX OC",12,172,"Black / Silver",1792,!1],["MSI","3060","GAMING",12,276,"Black",1777,!1],["MSI","3060","GAMING X TRIO",12,323,"Black",1852,!1],["MSI","3060","GeForce RTX 3060 Gaming X12G",12,276,"Black / Silver",1837,!1],["MSI","3060","GeForce RTX 3060 Ventus 2X 12G",12,235,"Black",1777,!1],["MSI","3060","GeForce RTX 3060 Ventus 2X 12G OC",12,235,"Black",1807,!1],["MSI","3060","RTX 3060 Ventus 3X 12G OC",12,316,"Black",1807,!1],["MSI","3060","VENTUS 2X OC",8,235,"Black",1807,!1],["MSI","3060 Ti","AERO ITX",8,172,"Black / Silver",1665,!0],["MSI","3060 Ti","AERO ITX",8,172,"Black / White",1665,!1],["MSI","3060 Ti","AERO ITX OC",8,172,"Black / Silver",1695,!0],["MSI","3060 Ti","GAMING",8,278,"Black / Gray",1710,!0],["MSI","3060 Ti","GAMING TRIO",8,323,"Black / Silver",1755,!1],["MSI","3060 Ti","GAMING TRIO PLUS",8,323,"Black / Gray",1755,!0],["MSI","3060 Ti","GAMING X",8,278,"Black / Gray",1770,!0],["MSI","3060 Ti","GAMING X TRIO",8,323,"Black / Silver",1830,!1],["MSI","3060 Ti","GAMING X TRIO 8GD6X",8,323,"Black",1845,!1],["MSI","3060 Ti","GAMING Z TRIO",8,323,"Black / Gray",1845,!0],["MSI","3060 Ti","GeForce RTX 3060 Ti GAMING X",8,278,"Black / Silver",1770,!1],["MSI","3060 Ti","TWIN FAN",8,230,"Black / Silver",1665,!1],["MSI","3060 Ti","TWIN FAN",8,230,"Black",1665,!0],["MSI","3060 Ti","TWIN FAN OC",8,230,"Black / Silver",1695,!1],["MSI","3060 Ti","TWIN FAN OC",8,230,"Black",1695,!0],["MSI","3060 Ti","VENTUS 2X",8,232,"Black / Silver",1665,!1],["MSI","3060 Ti","VENTUS 2X 8GD6X",8,232,"Black / Silver",1665,!1],["MSI","3060 Ti","VENTUS 2X 8GD6X OC",8,232,"Black",1695,!1],["MSI","3060 Ti","VENTUS 2X OC",8,232,"Black / Silver",1695,!1],["MSI","3060 Ti","VENTUS 2X OCV1",8,235,"Black / Gray",1695,!0],["MSI","3060 Ti","VENTUS 2X V1",8,235,"Black / Gray",1665,!0],["MSI","3060 Ti","VENTUS 3X",8,316,"Black / Gray",1665,!0],["MSI","3060 Ti","VENTUS 3X",8,316,"Black / Silver",1665,!1],["MSI","3060 Ti","VENTUS 3X 8GD6X",8,305,"Black / Silver",1665,!1],["MSI","3060 Ti","VENTUS 3X 8GD6X OC",8,305,"Black",1695,!1],["MSI","3060 Ti","VENTUS 3X OC",8,316,"Black / Gray",1695,!0],["MSI","3060 Ti","VENTUS 3X OC",8,316,"Black / Silver",1695,!1],["MSI","3070","GAMING TRIO",8,323,"Black",1770,!1],["MSI","3070","GAMING TRIO PLUS",8,323,"Black",1770,!0],["MSI","3070","GAMING Z TRIO",8,323,"Black / Silver",1845,!0],["MSI","3070","GAMING Z TRIO",8,323,"Black",1845,!0],["MSI","3070","GeForce RTX 3070 LHR 8GB SUPRIM x GODZILLA",8,335,"Red / Black",1920,!0],["MSI","3070","GeForce RTX 3070 SUPRIM 8G",8,335,"Black / Silver",1845,!1],["MSI","3070","GeForce RTX 3070 SUPRIM X 8G",8,335,"Black / Silver",1920,!1],["MSI","3070","GeForce RTX 3070 Suprim X 8G LHR",8,335,"Black / Silver",1920,!0],["MSI","3070","GeForce RTX 3070 VENTUS 3X",8,305,"Black / Silver",1725,!1],["MSI","3070","GeForce RTX 3070 VENTUS 3X OC",8,305,"Black / Silver",1755,!1],["MSI","3070","GeForce RTX 3070 Ventus 3X 8G LHR",8,305,"Black",1725,!0],["MSI","3070","GeForce RTX 3070 Ventus 3X 8G OC LHR",8,305,"Black",1755,!0],["MSI","3070","RTX 3070 GAMING X TRIO",8,323,"Black / Silver",1830,!1],["MSI","3070","VENTUS 2X",8,232,"Black / Silver",1725,!1],["MSI","3070","VENTUS 2X OC",8,232,"Black / Silver",1755,!1],["MSI","3070","VENTUS 2X OC",8,232,"Black",1725,!0],["MSI","3070","VENTUS 2X OC",8,232,"Black",1755,!0],["MSI","3070 Ti","GAMING TRIO",8,323,"Black / Silver",1800,!1],["MSI","3070 Ti","GAMING X TRIO",8,323,"Black / Silver",1830,!1],["MSI","3070 Ti","SUPRIM",8,335,"Black / Silver",1845,!1],["MSI","3070 Ti","SUPRIM X",8,335,"Black / Silver",1875,!1],["MSI","3070 Ti","VENTUS 3X",8,316,"Black / Silver",1770,!1],["MSI","3070 Ti","VENTUS 3X OC",8,316,"Black / Silver",1800,!1],["MSI","3080","GAMING TRIO PLUS",10,323,"Black",1755,!0],["MSI","3080","GAMING TRIO PLUS",12,323,"Black / Gray",1755,!0],["MSI","3080","GAMING Z TRIO",10,323,"Black",1830,!0],["MSI","3080","GAMING Z TRIO",12,323,"Black / Gray",1815,!0],["MSI","3080","GeForce RTX 3080 GAMING TRIO 10G",10,323,"Black",null,!1],["MSI","3080","GeForce RTX 3080 GAMING X TRIO 10G",10,323,"Black",null,!1],["MSI","3080","GeForce RTX 3080 RTX 3080 SUPRIM X 10G",10,336,"Black / Silver",1920,!1],["MSI","3080","GeForce RTX 3080 SEA HAWK X 10G LHR",10,271,"Black / Silver",1785,!0],["MSI","3080","GeForce RTX 3080 SUPRIM 10G",10,336,"Black / Silver",1830,!1],["MSI","3080","GeForce RTX 3080 VENTUS 3X 10G",10,305,"Black",null,!1],["MSI","3080","GeForce RTX 3080 VENTUS 3X 10G OC",10,305,"Black",null,!1],["MSI","3080","SEA HAWK",10,271,"Black",1740,!0],["MSI","3080","SUPRIM",12,336,"Silver / Black",1830,!0],["MSI","3080","SUPRIM SE",10,336,"Black / Silver",1770,!0],["MSI","3080","SUPRIM X",10,336,"Black / Silver",1920,!0],["MSI","3080","SUPRIM X",12,336,"Silver / Black",1905,!0],["MSI","3080","VENTUS 3X",10,305,"Black",1710,!0],["MSI","3080","VENTUS 3X OC",10,305,"Black",1740,!0],["MSI","3080","VENTUS 3X OC LHR",10,305,"Black",1740,!0],["MSI","3080","VENTUS 3X PLUS",10,305,"Black",1710,!0],["MSI","3080","VENTUS 3X PLUS",12,305,"Black / Gray",1710,!0],["MSI","3080","VENTUS 3X PLUS OC",10,305,"Black",1740,!0],["MSI","3080","VENTUS 3X PLUS OC",12,305,"Black / Gray",1740,!0],["MSI","3080 Ti","GAMING TRIO",12,324,"Black / Silver",1695,!1],["MSI","3080 Ti","GAMING X TRIO",12,324,"Black / Silver",1770,!1],["MSI","3080 Ti","SUPRIM",12,336,"Black / Silver",1785,!1],["MSI","3080 Ti","SUPRIM X",12,336,"Black / Silver",1845,!1],["MSI","3080 Ti","VENTUS 3X",12,305,"Black / Silver",1665,!1],["MSI","3080 Ti","VENTUS 3X OC",12,305,"Black / Silver",1695,!1],["MSI","3090","GeForce RTX 3090 GAMING TRIO 24G",24,335,"Black",null,!1],["MSI","3090","GeForce RTX 3090 GAMING X TRIO 24G",24,335,"Black",null,!1],["MSI","3090","GeForce RTX 3090 SUPRIM 24G",24,336,"Black / Silver",1815,!1],["MSI","3090","GeForce RTX 3090 VENTUS 3X 24G",24,305,"Black",null,!1],["MSI","3090","GeForce RTX 3090 VENTUS 3X 24G OC",24,305,"Black",null,!1],["MSI","3090","RTX 3090 SUPRIM X 24G",24,336,"Silver",1875,!1],["MSI","3090 Ti","BLACK TRIO",24,325,"Black",1860,!1],["MSI","3090 Ti","GeForce RTX 3090 TI GAMING X TRIO 24G",24,325,"Black",1920,!1],["MSI","3090 Ti","GeForce RTX 3090 TI SUPRIM X 24G",24,338,"Silver / Black",1965,!1],["MSI","3090 Ti","GeForce RTX 3090 Ti GAMING TRIO 24G",24,325,"Black",1860,!1],["MSI","3090 Ti","GeForce RTX 3090 Ti SUPRIM 24G",24,338,"Silver / Black",1935,!1],["MSI","3090 Ti","SUPRIM SE",24,338,"Black",1875,!1],["MSI","4060","GAMING",8,247,"Black",2475,!1],["MSI","4060","GAMING X",8,247,"Black",2610,!1],["MSI","4060","Gaming X NV Edition",8,247,"",2610,!1],["MSI","4060","Gaming X NV Edition",8,247,"Green / Black",2610,!1],["MSI","4060","VENTUS 2X BLACK",8,199,"Black",2475,!1],["MSI","4060","VENTUS 2X BLACK OC",8,199,"Black",2505,!1],["MSI","4060","VENTUS 2X OC",8,199,"White / Silver",2505,!1],["MSI","4060 Ti","GAMING",8,247,"Black",null,!1],["MSI","4060 Ti","GAMING SLIM",16,307,"Black",2550,!1],["MSI","4060 Ti","GAMING SLIM",16,307,"White",2550,!1],["MSI","4060 Ti","GAMING TRIO",8,338,"Black",null,!1],["MSI","4060 Ti","GAMING X",16,247,"Black",2655,!1],["MSI","4060 Ti","GAMING X",8,247,"Black",null,!1],["MSI","4060 Ti","GAMING X SLIM",16,307,"Black",2685,!1],["MSI","4060 Ti","GAMING X SLIM",16,307,"White",2685,!1],["MSI","4060 Ti","GAMING X TRIO",8,338,"Black",null,!1],["MSI","4060 Ti","RTX 4060 Ti 8G GAMING SLIM MONSTER HUNTER EDITION",8,307,"Red / Black",2550,!1],["MSI","4060 Ti","VENTUS 2X BLACK",8,199,"Black",null,!1],["MSI","4060 Ti","VENTUS 2X BLACK OC",16,199,"Black",2625,!1],["MSI","4060 Ti","VENTUS 2X BLACK OC",8,199,"Black",null,!1],["MSI","4060 Ti","VENTUS 3X",8,308,"Black",null,!1],["MSI","4060 Ti","VENTUS 3X OC",16,308,"Silver / Black",2625,!1],["MSI","4060 Ti","VENTUS 3X OC",8,308,"Black",null,!1],["MSI","4070","GAMING SLIM",12,307,"Black",2490,!1],["MSI","4070","GAMING SLIM",12,307,"White",2490,!1],["MSI","4070","GAMING TRIO",12,338,"Black / Gray",null,!1],["MSI","4070","GAMING X SLIM",12,307,"Black / Gray",2625,!1],["MSI","4070","GAMING X SLIM",12,307,"White",2625,!1],["MSI","4070","GAMING X TRIO",12,338,"Black / Gray",null,!1],["MSI","4070","VENTUS 2X",12,242,"Silver / Black",2490,!1],["MSI","4070","VENTUS 2X E",12,245,"Silver / Black",2490,!1],["MSI","4070","VENTUS 2X E OC",12,245,"Silver / Black",2520,!1],["MSI","4070","VENTUS 2X OC",12,242,"Silver / Black",2520,!1],["MSI","4070","VENTUS 2X OC",12,242,"White / Silver",2520,!1],["MSI","4070","VENTUS 3X",12,308,"Silver / Black",null,!1],["MSI","4070","VENTUS 3X E",12,308,"Silver / Black",2490,!1],["MSI","4070","VENTUS 3X E OC",12,308,"Silver / Black",2520,!1],["MSI","4070","VENTUS 3X E1 OC",12,308,"Silver / Black",2520,!1],["MSI","4070","VENTUS 3X OC",12,308,"Silver / Black",null,!1],["MSI","4070 SUPER","GAMING SLIM MLG",12,307,"Black / Red",2490,!1],["MSI","4070 SUPER","GAMING X SLIM",12,307,"Black",2655,!1],["MSI","4070 SUPER","GAMING X SLIM",12,307,"White",2655,!1],["MSI","4070 SUPER","GAMING X SLIM MLG",12,307,"Black / Red",2655,!1],["MSI","4070 SUPER","VENTUS 2X OC",12,242,"Black",2520,!1],["MSI","4070 SUPER","VENTUS 2X OC",12,242,"White",2520,!1],["MSI","4070 SUPER","VENTUS 3X OC",12,308,"Black / Silver",2520,!1],["MSI","4070 Ti","GAMING SLIM",12,307,"Black",2625,!1],["MSI","4070 Ti","GAMING SLIM",12,307,"White",2625,!1],["MSI","4070 Ti","GAMING TRIO",12,337,"Black",2625,!1],["MSI","4070 Ti","GAMING TRIO",12,337,"White",2625,!1],["MSI","4070 Ti","GAMING X SLIM",12,307,"Black",2745,!1],["MSI","4070 Ti","GAMING X SLIM",12,307,"White",2745,!1],["MSI","4070 Ti","GAMING X TRIO",12,337,"Black",2760,!1],["MSI","4070 Ti","GAMING X TRIO",12,337,"White / Silver",2760,!1],["MSI","4070 Ti","SUPRIM",12,338,"Black / Silver",2760,!1],["MSI","4070 Ti","SUPRIM X",12,338,"Black / Silver",2790,!1],["MSI","4070 Ti","VENTUS 2X OC",12,242,"Silver / Black",2655,!1],["MSI","4070 Ti","VENTUS 2X OC",12,242,"White / Silver",2655,!1],["MSI","4070 Ti","VENTUS 3X",12,308,"Silver / Black",2625,!1],["MSI","4070 Ti","VENTUS 3X E",12,308,"Silver / Black",2625,!1],["MSI","4070 Ti","VENTUS 3X E OC",12,308,"Silver / Black",2655,!1],["MSI","4070 Ti","VENTUS 3X OC",12,308,"Silver / Black",2655,!1],["MSI","4070 Ti SUPER","AERO",16,263,"Black",2610,!1],["MSI","4070 Ti SUPER","EXPERT",16,312,"Silver",2685,!1],["MSI","4070 Ti SUPER","GAMING X SLIM",16,307,"Black / Silver",2685,!1],["MSI","4070 Ti SUPER","GAMING X SLIM",16,307,"White / Silver",2685,!1],["MSI","4070 Ti SUPER","GAMING X TRIO",16,337,"White / Silver",2685,!1],["MSI","4070 Ti SUPER","RTX 4070 Ti SUPER 16G VENTUS 3X BLACK OC",16,322,"",2655,!1],["MSI","4070 Ti SUPER","SHADOW 3X OC",16,308,"Black",2655,!1],["MSI","4070 Ti SUPER","SLIM STALKER 2 EDITION",16,307,"Green / Orange",2625,!1],["MSI","4070 Ti SUPER","VENTUS 2X",16,242,"Silver / Black",2625,!1],["MSI","4070 Ti SUPER","VENTUS 2X OC",16,242,"Black / Silver",2655,!1],["MSI","4070 Ti SUPER","VENTUS 2X OC",16,242,"White / Silver",2655,!1],["MSI","4070 Ti SUPER","VENTUS 3X",16,308,"Silver / Black",2625,!1],["MSI","4070 Ti SUPER","VENTUS 3X OC",16,308,"Black / Silver",2655,!1],["MSI","4080","GAMING TRIO",16,337,"Black",2520,!1],["MSI","4080","GAMING X SLIM",16,322,"White / Silver",2610,!1],["MSI","4080","GAMING X TRIO",16,337,"Black",2610,!1],["MSI","4080","GAMING X TRIO",16,337,"White",2610,!1],["MSI","4080","SUPRIM",16,336,"Black",2610,!1],["MSI","4080","SUPRIM X",16,336,"Black",2640,!1],["MSI","4080","VENTUS 3X",16,322,"Black",2520,!1],["MSI","4080","VENTUS 3X E",16,322,"Silver / Black",2520,!1],["MSI","4080","VENTUS 3X E OC",16,322,"Silver / Black",2550,!1],["MSI","4080","VENTUS 3X OC",16,322,"Black",null,!1],["MSI","4080 SUPER","EXPERT",16,312,"Copper / Black",2625,!1],["MSI","4080 SUPER","GAMING X SLIM",16,322,"Black",2625,!1],["MSI","4080 SUPER","GAMING X SLIM",16,322,"White",2625,!1],["MSI","4080 SUPER","GAMING X TRIO",16,337,"Black",2625,!1],["MSI","4080 SUPER","SUPRIM X",16,336,"Silver / Black",2655,!1],["MSI","4080 SUPER","VENTUS 3X OC",16,322,"Black",2595,!1],["MSI","4090","GAMING TRIO",24,337,"Black",null,!1],["MSI","4090","GAMING X SLIM",24,322,"Black",2610,!1],["MSI","4090","GAMING X TRIO",24,337,"Black",null,!1],["MSI","4090","RTX 4090 GAMING SLIM 24G",24,322,"Black",2535,!1],["MSI","4090","RTX 4090 GAMING X TRIO CLASSIC 24G",24,337,"Black",2610,!1],["MSI","4090","RTX 4090 VENTUS 3X 24G OC",24,322,"Silver / Black",2565,!1],["MSI","4090","SUPRIM",24,336,"Black / Silver",2610,!1],["MSI","4090","SUPRIM LIQUID",24,280,"Black / Silver",2610,!1],["MSI","4090","SUPRIM LIQUID X",24,280,"Black / Silver",null,!1],["MSI","4090","SUPRIM X",24,336,"Black / Silver",null,!1],["MSI","4090","VENTUS 3X E",24,322,"Silver / Black",2535,!1],["MSI","4090","VENTUS 3X E OC",24,322,"Silver / Black",2565,!1],["MSI","5050","GAMING",8,202,"Black",2587,!1],["MSI","5050","GAMING OC",8,202,"Black",2647,!1],["MSI","5050","SHADOW 2X",8,197,"Black",2587,!1],["MSI","5050","SHADOW 2X OC",8,197,"Black",2617,!1],["MSI","5050","VENTUS 2X",8,197,"Silver / Black",2587,!1],["MSI","5050","VENTUS 2X OC",8,197,"Silver / Black",2617,!1],["MSI","5060","GAMING",8,248,"Black",2512,!1],["MSI","5060","GAMING OC",8,248,"Black",2640,!1],["MSI","5060","GAMING TRIO",8,300,"Black",2512,!1],["MSI","5060","GAMING TRIO",8,300,"White",2512,!1],["MSI","5060","GAMING TRIO OC",8,300,"Black",2640,!1],["MSI","5060","GAMING TRIO OC",8,300,"White",2640,!1],["MSI","5060","INSPIRE 2X",8,204,"Gold / Black",2512,!1],["MSI","5060","INSPIRE 2X OC",8,204,"Gold / Black",2550,!1],["MSI","5060","SHADOW 2X",8,197,"Black",2512,!1],["MSI","5060","SHADOW 2X OC",8,197,"Black / Silver",2535,!1],["MSI","5060","VENTUS 2X",8,197,"Silver / Black",2512,!1],["MSI","5060","VENTUS 2X",8,197,"White",2512,!1],["MSI","5060","VENTUS 2X OC",8,197,"Silver / Black",2535,!1],["MSI","5060","VENTUS 2X OC",8,197,"White",2535,!1],["MSI","5060","VENTUS 3X OC",8,303,"Silver / Black",2550,!1],["MSI","5060 Ti","GAMING",16,247,"Black",null,!1],["MSI","5060 Ti","GAMING",8,247,"Black",null,!1],["MSI","5060 Ti","GAMING OC",16,247,"Black",null,!1],["MSI","5060 Ti","GAMING OC",8,247,"Black",null,!1],["MSI","5060 Ti","GAMING TRIO",16,300,"Black",2587,!1],["MSI","5060 Ti","GAMING TRIO",16,300,"White",2587,!1],["MSI","5060 Ti","GAMING TRIO",8,300,"Black",2587,!1],["MSI","5060 Ti","GAMING TRIO",8,300,"White",2587,!1],["MSI","5060 Ti","GAMING TRIO OC",16,300,"Black",2662,!1],["MSI","5060 Ti","GAMING TRIO OC",16,300,"White",2662,!1],["MSI","5060 Ti","GAMING TRIO OC",8,300,"Black",2662,!1],["MSI","5060 Ti","GAMING TRIO OC",8,300,"White",2662,!1],["MSI","5060 Ti","RTX 5060 Ti 16G INSPIRE 2X",16,204,"Gold / Black",2587,!1],["MSI","5060 Ti","RTX 5060 Ti 16G INSPIRE 2X OC",16,204,"Gold / Black",2632,!1],["MSI","5060 Ti","RTX 5060 Ti 8G INSPIRE 2X",8,204,"Gold / Black",2587,!1],["MSI","5060 Ti","RTX 5060 Ti 8G INSPIRE 2X OC",8,204,"Gold / Black",2632,!1],["MSI","5060 Ti","VANGUARD OC",16,337,"Black",2662,!1],["MSI","5060 Ti","VANGUARD SOC",16,337,"Black",2707,!1],["MSI","5060 Ti","VENTUS 2X PLUS",16,227,"Black / Gray",2587,!1],["MSI","5060 Ti","VENTUS 2X PLUS",8,227,"Black / Gray",2587,!1],["MSI","5060 Ti","VENTUS 2X PLUS OC",16,227,"Black / Gray",2617,!1],["MSI","5060 Ti","VENTUS 2X PLUS OC",8,227,"Black / Gray",2617,!1],["MSI","5060 Ti","VENTUS 3X",16,306,"Silver / Black",2586,!1],["MSI","5060 Ti","VENTUS 3X",8,306,"Silver / Black",2587,!1],["MSI","5060 Ti","VENTUS 3X OC",16,306,"Silver / Black",2617,!1],["MSI","5060 Ti","VENTUS 3X OC",8,306,"Silver / Black",2617,!1],["MSI","5070","GAMING TRIO",12,338,"Black",2527,!1],["MSI","5070","GAMING TRIO",12,338,"White",2527,!1],["MSI","5070","GAMING TRIO OC",12,338,"Black",null,!1],["MSI","5070","GAMING TRIO OC WHITE",12,338,"White",null,!1],["MSI","5070","INSPIRE 3X",12,288,"Gold / Black",2527,!1],["MSI","5070","INSPIRE 3X OC",12,288,"Gold / Black",2557,!1],["MSI","5070","INSPIRE 3X OC",12,288,"Gold / Black",null,!1],["MSI","5070","SHADOW 2X",12,231,"Black",null,!1],["MSI","5070","SHADOW 2X OC",12,231,"Black",null,!1],["MSI","5070","SHADOW 3X",12,303,"Black",null,!1],["MSI","5070","SHADOW 3X OC",12,303,"Black",2557,!1],["MSI","5070","VANGUARD OC",12,337,"Black",2625,!1],["MSI","5070","VANGUARD SOC",12,337,"Black",null,!1],["MSI","5070","VANGUARD SOC LAUNCH EDITION",12,337,"Black",null,!1],["MSI","5070","VENTUS 2X",12,236,"Gray / Black",2527,!1],["MSI","5070","VENTUS 2X",12,236,"White",2527,!1],["MSI","5070","VENTUS 2X OC",12,236,"Silver / Black",2557,!1],["MSI","5070","VENTUS 2X OC",12,236,"White",2557,!1],["MSI","5070","VENTUS 3X",12,302,"Gray / Black",2527,!1],["MSI","5070","VENTUS 3X OC",12,302,"Gray / Black",null,!1],["MSI","5070","VENTUS 3X OC",12,302,"Silver / Black",2557,!1],["MSI","5070 Ti","GAMING TRIO",16,338,"White",2467,!1],["MSI","5070 Ti","GAMING TRIO OC",16,338,"Black",2580,!1],["MSI","5070 Ti","GAMING TRIO OC",16,338,"White",2580,!1],["MSI","5070 Ti","GAMING TRIO OC PLUS",16,338,"Black",2580,!1],["MSI","5070 Ti","GAMING TRIO PLUS",16,338,"Black",2467,!1],["MSI","5070 Ti","INSPIRE 3X OC PLUS",16,288,"Gold / Black",2497,!1],["MSI","5070 Ti","INSPIRE 3X PLUS",16,288,"Gold / Black",2467,!1],["MSI","5070 Ti","SHADOW 3X",16,303,"Black",2467,!1],["MSI","5070 Ti","SHADOW 3X OC",16,303,"Black",2497,!1],["MSI","5070 Ti","VANGUARD OC",16,357,"Black",2580,!1],["MSI","5070 Ti","VANGUARD SOC",16,357,"Black / Silver",2602,!1],["MSI","5070 Ti","VANGUARD SOC LAUNCH EDITION",16,357,"Black / Silver",2602,!1],["MSI","5070 Ti","VENTUS 3X",16,303,"Gray / Black",2467,!1],["MSI","5070 Ti","VENTUS 3X",16,303,"Silver / Black",2467,!1],["MSI","5070 Ti","VENTUS 3X OC",16,303,"Silver / Black",2497,!1],["MSI","5080","GAMING TRIO OC",16,338,"Black / Silver",null,!1],["MSI","5080","GAMING TRIO OC",16,338,"White / Silver",null,!1],["MSI","5080","INSPIRE 3X OC",16,288,"Gold / Black",2655,!1],["MSI","5080","SHADOW 3X",16,303,"Black",2625,!1],["MSI","5080","SHADOW 3X OC",16,303,"Black",2655,!1],["MSI","5080","SUPRIM LIQUID SOC",16,280,"Black / Silver",null,!1],["MSI","5080","SUPRIM SOC",16,359,"Black / Silver",null,!1],["MSI","5080","VANGUARD SOC",16,357,"Black / Silver",null,!1],["MSI","5080","VANGUARD SOC LAUNCH EDITION",16,357,"Black / Silver",null,!1],["MSI","5080","VENTUS 3X OC",16,303,"Silver / Black",2655,!1],["MSI","5080","VENTUS 3X OC",16,303,"White",2655,!1],["MSI","5080","VENTUS 3X OC PLUS",16,303,"Silver / Black",null,!1],["MSI","5090","GAMING TRIO OC",32,359,"Black / Silver",null,!1],["MSI","5090","SUPRIM LIQUID SOC",32,280,"Black / Silver",null,!1],["MSI","5090","SUPRIM SOC",32,359,"Black / Silver",null,!1],["MSI","5090","VANGUARD SOC",32,357,"Black / Silver",null,!1],["MSI","5090","VANGUARD SOC LAUNCH EDITION",32,357,"Black / Silver",null,!1],["MSI","5090","VENTUS 3X OC",32,325,"Silver / Black",null,!1],["MSI","5500 XT","Radeon RX 5500 XT GAMING 4G",4,247,"Black / Red",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT GAMING 8G",8,247,"Black / Red",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT GAMING X 4G",4,247,"Black / Red",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT GAMING X 8G",8,247,"Black / Red",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT MECH 4G",4,215,"Black",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT MECH 4G OC",4,215,"Black",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT MECH 8G",8,215,"Black",1845,!1],["MSI","5500 XT","Radeon RX 5500 XT MECH 8G OC",8,215,"Black",1845,!1],["MSI","5600 XT","GAMING",6,297,"Black / Silver",1600,!1],["MSI","5600 XT","GAMING X",6,297,"Black / Silver",1620,!1],["MSI","5600 XT","MECH",6,231,"Black / Silver",1560,!1],["MSI","5600 XT","MECH OC",6,231,"Black / Silver",1600,!1],["MSI","5600 XT","Radeon RX 5600 XT GAMING MX",6,297,"Black / Silver",1620,!1],["MSI","5700","EVOKE",8,254,"Gold",1650,!1],["MSI","5700","EVOKE OC",8,254,"Gold",1700,!1],["MSI","5700","GAMING X",8,297,"Black / Silver",1750,!1],["MSI","5700","MECH",8,232,"Black",1725,!1],["MSI","5700","MECH OC",8,232,"Black",1750,!1],["MSI","5700","RX 5700 8G",8,270,"Silver / Black",1725,!1],["MSI","5700","Radeon RX 5700 8G",8,270,"Silver",1725,!1],["MSI","5700","Radeon RX 5700 GAMING",8,297,"Silver / Black",1725,!1],["MSI","5700 XT","EVOKE",8,254,"Gold",1905,!1],["MSI","5700 XT","EVOKE OC",8,254,"Gold",1945,!1],["MSI","5700 XT","GAMING",8,297,"Black / Silver",1905,!1],["MSI","5700 XT","GAMING X",8,297,"Silver / Black",1980,!1],["MSI","5700 XT","MECH",8,232,"Black",1905,!1],["MSI","5700 XT","MECH OC",8,232,"Black",1925,!1],["MSI","5700 XT","RX 5700 XT 8G",8,270,"Silver / Black",1905,!1],["MSI","5700 XT","Radeon RX 5700 XT 8G",8,270,"Silver",1905,!1],["MSI","5700 XT","Radeon RX 5700 XT GAMING",8,297,"Silver / Black",1905,!1],["MSI","6400","AERO ITX",4,172,"Black / Gray",null,!1],["MSI","6500 XT","MECH 2X",4,172,"Black / Silver",2815,!1],["MSI","6500 XT","MECH 2X OC",4,172,"Black / Silver",2825,!1],["MSI","6600","ARMOR",8,238,"Black / White",2491,!1],["MSI","6600","Radeon RX 6600 ARMOR 8G V1",8,238,"Black / Silver",2491,!1],["MSI","6600","Radeon RX 6600 MECH 2X 8G",8,235,"Black / Silver",2491,!1],["MSI","6600 XT","GAMING X",8,277,"Black / Silver",2607,!1],["MSI","6600 XT","RX 6600 XT MECH 2X 8G OC",8,235,"Black / Silver",2602,!1],["MSI","6600 XT","Radeon RX 6600 XT MECH 2X 8G OCV1",8,215,"Black / Silver",2602,!1],["MSI","6600 XT","Radeon RX 6600 XT MECH 2X 8G V1",8,215,"Black / Silver",2589,!1],["MSI","6650 XT","GAMING",8,278,"Silver / Black",2635,!1],["MSI","6650 XT","GAMING X",8,278,"Silver / Black",2694,!1],["MSI","6650 XT","MECH 2X",8,235,"Silver / Black",null,!1],["MSI","6650 XT","MECH 2X OC",8,235,"Silver / Black",null,!1],["MSI","6700 XT","GAMING",12,279,"Black / Silver",null,!1],["MSI","6700 XT","GAMING X",12,279,"Black / Silver",null,!1],["MSI","6700 XT","MECH 2X",12,247,"Black / Silver",null,!1],["MSI","6700 XT","MECH 2X OC",12,247,"Black / Silver",null,!1],["MSI","6700 XT","Radeon RX 6700 XT 12G",12,267,"Black / Silver",null,!1],["MSI","6750 XT","GAMING TRIO",12,327,"Silver / Black",2600,!1],["MSI","6750 XT","GAMING X TRIO",12,327,"Silver / Black",2623,!1],["MSI","6750 XT","MECH 2X",12,249,"Silver / Black",2600,!1],["MSI","6750 XT","MECH 2X OC",12,249,"Silver / Black",2618,!1],["MSI","6750 XT","MECH 2X V1",12,249,"Black / Silver",2600,!1],["MSI","6800","GAMING TRIO",16,324,"Black / Silver",2105,!1],["MSI","6800","GAMING Z TRIO",16,324,"Silver / Black",2155,!1],["MSI","6800","GAMING Z TRIO V1",16,324,"Black / Silver",2155,!1],["MSI","6800","Radeon RX 6800 16G",16,267,"Black / Silver",2105,!1],["MSI","6800","Radeon RX 6800 GAMING X TRIO 16G",16,324,"Black / Silver",2155,!1],["MSI","6800 XT","GAMING Z TRIO",16,324,"Black / Silver",2310,!1],["MSI","6800 XT","Radeon RX 6800 XT Gaming X Trio 16G",16,324,"Silver / Black",2285,!1],["MSI","6800 XT","Radeon RX 6800XT 16G",16,267,"Black / Silver",2250,!1],["MSI","6900 XT","RX 6900 XT 16G",16,267,"Black / Silver",null,!1],["MSI","6900 XT","Radeon RX 6900 XT GAMING X TRIO 16G",16,324,"Silver / Black",2340,!1],["MSI","6900 XT","Radeon RX 6900 XT GAMING Z TRIO 16G",16,324,"Silver / Black",2425,!1],["MSI","6950 XT","GAMING TRIO",16,325,"Silver / Black",2324,!1],["MSI","6950 XT","GAMING X TRIO",16,325,"Silver / Black",2454,!1],["MSI","7600","MECH 2X CLASSIC",8,235,"Black / Silver",2655,!1],["MSI","7600","MECH 2X CLASSIC OC",8,235,"Black / Silver",2695,!1],["MSI","7900 XT","GAMING TRIO CLASSIC",20,325,"Black / Silver",2400,!1],["MSI","7900 XTX","GAMING TRIO CLASSIC",24,325,"Black / Silver",2500,!1],["NVIDIA","2060","Founders Edition",6,229,"Silver / Black",1680,!1],["NVIDIA","2060 SUPER","Founders Edition",8,229,"Silver",1650,!1],["NVIDIA","2070","Founders Edition",8,229,"Silver / Black",1710,!1],["NVIDIA","2070 SUPER","Founders Edition",8,267,"Silver",1770,!1],["NVIDIA","2080","Founders Edition",8,267,"Black / Silver",1800,!1],["NVIDIA","2080 SUPER","Founders Edition",8,267,"Silver",1815,!1],["NVIDIA","2080 Ti","Founders Edition",11,267,"",1635,!1],["NVIDIA","3060 Ti","Founders Edition",8,242,"Black / Silver",1670,!1],["NVIDIA","3070","Founders Edition",8,242,"Black",1730,!1],["NVIDIA","3070 Ti","Founders Edition",8,267,"Black",1770,!1],["NVIDIA","3080","Founders Edition",10,285,"Black",1710,!1],["NVIDIA","3080 Ti","Founders Edition",12,285,"Silver / Black",1670,!1],["NVIDIA","3090","Founders Edition",24,313,"Black / Silver",1695,!1],["NVIDIA","3090 Ti","Founders Edition",24,313,"Silver / Black",1860,!1],["NVIDIA","4060 Ti","Founders Edition",8,244,"Black / Silver",2540,!1],["NVIDIA","4070","Founders Edition",12,244,"Black / Silver",2480,!1],["NVIDIA","4070 SUPER","Founders Edition",12,244,"Black / Silver",2480,!1],["NVIDIA","4080","Founders Edition",16,304,"Black / Silver",2510,!1],["NVIDIA","4080 SUPER","Founders Edition",16,304,"Black",2550,!1],["NVIDIA","4090","Founders Edition",24,304,"Black / Silver",2520,!1],["NVIDIA","5070","Founders Edition",12,242,"Black / Gray",2510,!1],["NVIDIA","5080","Founders Edition",16,304,"Black / Gray",2620,!1],["NVIDIA","5090","Founders Edition",32,304,"Black / Silver",2407,!1],["Palit","2060","GamingPro",6,235,"Black",1680,!1],["Palit","2060","GamingPro OC",6,235,"Black",1830,!1],["Palit","2060","StormX",6,168,"Black",1680,!1],["Palit","2060","StormX OC",6,168,"Black",1725,!1],["Palit","2060 SUPER","JetStream",8,292,"Silver / Black",1830,!1],["Palit","2070","Dual",8,235,"Black",1620,!1],["Palit","2070","JetStream",8,292,"White / Black",1620,!1],["Palit","2070 SUPER","GameRock",8,292,"Silver / Black",1770,!1],["Palit","2070 SUPER","GameRock Premium",8,292,"Black / Silver",1830,!1],["Palit","2070 SUPER","GamingPro",8,288,"Black",null,!1],["Palit","2070 SUPER","JetStream",8,292,"Silver / Black",1815,!1],["Palit","2080","GamingPro",8,292,"Black / Red",1710,!1],["Palit","2080","GamingPro OC",8,292,"Black / Red",1815,!1],["Palit","2080","Super JetStream",8,292,"Black / Silver",1860,!1],["Palit","2080 SUPER","GP OC",8,288,"Black",1845,!1],["Palit","2080 SUPER","GameRock",8,292,"Black / Silver",1815,!1],["Palit","2080 SUPER","WGRP",8,292,"White",1860,!1],["Palit","2080 SUPER","White GameRock",8,292,"White",1830,!1],["Palit","2080 Ti","Dual",11,292,"Black / Gold",1545,!1],["Palit","2080 Ti","GamingPro",11,292,"Black / Gold",1575,!1],["Palit","2080 Ti","GamingPro OC",11,292,"Black / Gold",1650,!1],["Palit","2080 Ti","X",11,269,"Black / Gray",1545,!1],["Palit","3050","Dual",8,245,"Black",1777,!1],["Palit","3050","Dual OC",8,245,"Black",1822,!1],["Palit","3050","KalmX",6,166,"Silver / Black",1470,!1],["Palit","3050","StormX",6,162,"Black",1470,!1],["Palit","3050","StormX",8,170,"Black",1777,!1],["Palit","3050","StormX OC",6,162,"Black",1492,!1],["Palit","3050","StormX OC",8,170,"Black",1807,!1],["Palit","3060","Dual",12,245,"Black",null,!1],["Palit","3060","Dual OC",12,245,"Black",null,!1],["Palit","3060","StormX",12,170,"Black",null,!1],["Palit","3060","StormX OC",12,170,"Black",null,!1],["Palit","3060 Ti","Dual",8,247,"Black",1665,!0],["Palit","3060 Ti","Dual OC",8,247,"Black",1695,!0],["Palit","3060 Ti","GamingPro",8,294,"Black / Silver",1665,!0],["Palit","3060 Ti","GamingPro OC",8,294,"Black / Silver",1800,!0],["Palit","3070","GameRock",8,304,"Silver / Black",null,!0],["Palit","3070","GameRock OC",8,304,"Silver / Black",null,!0],["Palit","3070","GamingPro",8,294,"Black / Silver",1725,!0],["Palit","3070","GamingPro OC",8,294,"Black / Silver",1770,!0],["Palit","3070","GamingPro OC",8,294,"Black",1770,!1],["Palit","3070","JetStream",8,294,"Black / Silver",1725,!0],["Palit","3070","JetStream OC",8,294,"Black / Silver",1815,!0],["Palit","3070 Ti","GameRock",8,304,"Silver",1770,!1],["Palit","3070 Ti","GameRock OC",8,304,"Silver",1845,!1],["Palit","3070 Ti","GamingPro",8,294,"Black / Silver",1770,!1],["Palit","3080","GameRock",10,304,"Black",1755,!1],["Palit","3080","GameRock",12,304,"Silver",1710,!0],["Palit","3080","GameRock OC",10,304,"Black",1860,!1],["Palit","3080","GameRock OC",12,304,"Silver",1815,!0],["Palit","3080","GamingPro",10,294,"Black / Silver",1710,!1],["Palit","3080","GamingPro",12,294,"Silver / Black",1710,!0],["Palit","3080","GamingPro OC",10,294,"Black / Silver",1740,!1],["Palit","3080","GamingPro OC",12,294,"Silver / Black",1740,!0],["Palit","3080 Ti","GameRock",12,304,"Silver",1665,!1],["Palit","3080 Ti","GameRock OC",12,304,"Silver",1725,!1],["Palit","3080 Ti","GamingPro",12,294,"Black / Silver",1665,!1],["Palit","3090","GameRock",24,304,"Silver / Black",null,!1],["Palit","3090","GamingPro",24,294,"Black / Silver",1695,!1],["Palit","3090","GamingPro OC",24,294,"Black / Silver",1725,!1],["Palit","3090","GamingPro OC",24,304,"Silver / Black",null,!1],["Palit","3090 Ti","GameRock",24,314,"Silver / Black",1860,!1],["Palit","3090 Ti","GameRock OC",24,314,"Silver / Black",1890,!1],["Palit","4060","Dual",8,250,"Black",2460,!1],["Palit","4060","Dual OC",8,250,"Black",2670,!1],["Palit","4060","StormX",8,170,"Black",2460,!1],["Palit","4060 Ti","Dual",8,250,"Black",2535,!1],["Palit","4060 Ti","Dual OC",8,250,"Black",2685,!1],["Palit","4060 Ti","JetStream",16,250,"Black",2535,!1],["Palit","4060 Ti","JetStream OC",16,250,"Black",2595,!1],["Palit","4060 Ti","StormX",8,170,"Black",2535,!1],["Palit","4060 Ti","StormX OC",8,170,"Black",2670,!1],["Palit","4070","Dual",12,269,"Black",2475,!1],["Palit","4070","Dual OC",12,269,"Black",2550,!1],["Palit","4070","GamingPro",12,329,"Black / Silver",2475,!1],["Palit","4070","GamingPro OC",12,329,"Black / Silver",2595,!1],["Palit","4070","JetStream",12,329,"Black",2475,!1],["Palit","4070 SUPER","Dual",12,269,"Black",2475,!1],["Palit","4070 SUPER","Dual OC",12,269,"Black",2550,!1],["Palit","4070 SUPER","JetStream OC",12,329,"Black",2640,!1],["Palit","4070 Ti","GameRock",12,329,"Silver",2610,!1],["Palit","4070 Ti","GameRock Classic",12,314,"Silver",2610,!1],["Palit","4070 Ti","GameRock Classic OC",12,314,"Silver",2760,!1],["Palit","4070 Ti","GameRock OC",12,329,"Silver",2775,!1],["Palit","4070 Ti","GameRock Premium",12,329,"Silver",2790,!1],["Palit","4070 Ti","GamingPro",12,329,"Black / Silver",2610,!1],["Palit","4070 Ti","GamingPro OC",12,329,"Black / Silver",2760,!1],["Palit","4070 Ti","JetStream",12,329,"Black",2610,!1],["Palit","4070 Ti SUPER","GamingPro",16,329,"Black",2610,!1],["Palit","4070 Ti SUPER","GamingPro OC",16,329,"Black / Silver",2670,!1],["Palit","4070 Ti SUPER","GamingPro OC",16,329,"White / Silver",2670,!1],["Palit","4070 Ti SUPER","JetStream OC",16,329,"Black",2640,!1],["Palit","4080","GameRock",16,329,"Black",2505,!1],["Palit","4080","GameRock OC",16,329,"Black",2640,!1],["Palit","4080","GameRock OmniBlack",16,329,"Black",2505,!1],["Palit","4080","GamingPro",16,329,"Silver / Black",2505,!1],["Palit","4080","JetStream",16,329,"Black",2505,!1],["Palit","4080 SUPER","GamingPro",16,329,"Black / Silver",2550,!1],["Palit","4080 SUPER","GamingPro OC",16,329,"Black / Silver",2610,!1],["Palit","4080 SUPER","JetStream OC",16,329,"Black",2580,!1],["Palit","4090","GameRock",24,329,"Silver / Black",2520,!1],["Palit","4090","GameRock OC",24,329,"Silver / Black",2610,!1],["Palit","4090","GameRock OmniBlack",24,329,"Black / Gray",2520,!1],["Palit","5050","Dual",8,262,"Black",2572,!1],["Palit","5050","Dual OC",8,262,"Black",2647,!1],["Palit","5060","Dual",8,262,"",2497,!1],["Palit","5060","Dual OC",8,262,"",2535,!1],["Palit","5060","Infinity 3",8,292,"",2497,!1],["Palit","5060","Infinity 3 OC",8,292,"",2580,!1],["Palit","5060 Ti","Infinity 3 OC",16,292,"Black",2662,!1],["Palit","5060 Ti","Infinity 3 OC",8,292,"Black",2662,!1],["Palit","5070","GamingPro",12,332,"Black",2512,!1],["Palit","5070","GamingPro OC",12,332,"Black",2572,!1],["Palit","5070","Infinity 3",12,292,"Black",2512,!1],["Palit","5070 Ti","GameRock",16,332,"Black",2452,!1],["Palit","5070 Ti","GameRock OC",16,332,"Black",2512,!1],["Palit","5070 Ti","GamingPro",16,332,"Black",2452,!1],["Palit","5070 Ti","GamingPro OC",16,332,"Black",2482,!1],["Palit","5080","GameRock",16,332,"Black",2617,!1],["Palit","5080","GameRock OC",16,332,"Black",2730,!1],["Palit","5080","GamingPro",16,332,"Black",2617,!1],["Palit","5080","GamingPro OC",16,332,"Black",2700,!1],["Palit","5090","GameRock",32,332,"Black",null,!1],["Palit","5090","GameRock OC",32,332,"Black",null,!1],["Sapphire","5500 XT","NITRO+ SE",8,257,"Black",1845,!1],["Sapphire","5500 XT","PULSE",4,233,"Black",1845,!1],["Sapphire","5500 XT","PULSE",8,233,"Black",1845,!1],["Sapphire","5600 XT","PULSE",6,254,"Black / Red",1750,!1],["Sapphire","5600 XT","PULSE BE",6,230,"Black / Red",1620,!1],["Sapphire","5700","21294-01-20G",8,268,"Silver",1725,!1],["Sapphire","5700","21294-01-40G",8,268,"Silver",1725,!1],["Sapphire","5700","PULSE",8,254,"Black / Red",1750,!1],["Sapphire","5700 XT","21293-01-40G",8,272,"Silver",1905,!1],["Sapphire","5700 XT","NITRO+",8,306,"Black / Silver",2010,!1],["Sapphire","5700 XT","NITRO+ SE",8,306,"Black / Silver",2035,!1],["Sapphire","5700 XT","PULSE",8,254,"Black / Red",1925,!1],["Sapphire","5700 XT","PULSE BE",8,254,"Black / Gray",1925,!1],["Sapphire","6400","PULSE Low Profile",4,170,"Black / Red",null,!1],["Sapphire","6500 XT","PULSE",4,194,"Black / Red",2825,!1],["Sapphire","6500 XT","PULSE ITX PURE",4,152,"White",2825,!1],["Sapphire","6500 XT","PULSE OC",8,194,"Black / Red",2855,!1],["Sapphire","6600","11304-05-10G",8,193,"Black / Red",2491,!1],["Sapphire","6600","PULSE",8,193,"Black / Red",2491,!1],["Sapphire","6600","PULSE LITE EDITION",8,193,"Black",2491,!1],["Sapphire","6600 XT","NITRO+",8,240,"Black / Silver",2607,!1],["Sapphire","6600 XT","PULSE",8,240,"Black / Red",2593,!1],["Sapphire","6650 XT","NITRO+",8,260,"Silver / Black",2694,!1],["Sapphire","6650 XT","PULSE",8,240,"Red / Black",2635,!1],["Sapphire","6700","11321-03-20G",10,242,"Black / Silver",2495,!1],["Sapphire","6700","PULSE",10,260,"Black / Red",2495,!1],["Sapphire","6700 XT","21306-01-20G",12,267,"Black / Silver",2581,!1],["Sapphire","6700 XT","NITRO+",12,310,"Silver / Black",2622,!1],["Sapphire","6700 XT","PULSE",12,260,"Black",2581,!1],["Sapphire","6750 XT","NITRO+",12,310,"Silver / Black",2623,!1],["Sapphire","6750 XT","PULSE",12,280,"Red / Black",2618,!1],["Sapphire","6800","21305-01-20G",16,267,"Black / Silver",2105,!1],["Sapphire","6800","NITRO+",16,310,"Black / Silver",null,!1],["Sapphire","6800","PULSE",16,303,"Black / Red",null,!1],["Sapphire","6800 XT","21304-01-20g",16,267,"Black / Silver",2250,!1],["Sapphire","6800 XT","NITRO+",16,310,"Black / Silver",null,!1],["Sapphire","6800 XT","NITRO+ SE",16,310,"Black / Silver",null,!1],["Sapphire","6800 XT","PULSE",16,313,"Black / Red",null,!1],["Sapphire","6900 XT","21308-01-20G",16,300,"Black / Silver",null,!1],["Sapphire","6900 XT","NITRO+",16,310,"Black / Silver",2285,!1],["Sapphire","6900 XT","NITRO+ SE",16,310,"Black / White",2365,!1],["Sapphire","6900 XT","TOXIC Limited Edition",16,270,"Black",2600,!1],["Sapphire","6900 XT","Toxic",16,320,"Silver / Yellow",2500,!1],["Sapphire","6900 XT","Toxic Extreme Edition",16,270,"Black",2525,!1],["Sapphire","6950 XT","NITRO+",16,320,"Silver / Black",2324,!1],["Sapphire","6950 XT","NITRO+ PURE",16,320,"White / Black",2435,!1],["Sapphire","6950 XT","TOXIC Limited Edition",16,270,"Silver / Black",2532,!1],["Sapphire","7600","PULSE",8,240,"Black / Red",2755,!1],["Sapphire","7600 XT","PULSE",16,250,"Black / Red",2810,!1],["Sapphire","7700 XT","NITRO+",12,320,"Black",null,!1],["Sapphire","7700 XT","PULSE",12,280,"Black / Red",2544,!1],["Sapphire","7700 XT","PURE",12,320,"White",2584,!1],["Sapphire","7700 XT","PURE Frostpunk 2 Edition",12,320,"White",2584,!1],["Sapphire","7800 XT","21330-01-20G",16,267,"Black",2430,!1],["Sapphire","7800 XT","NITRO+",16,320,"Black",null,!1],["Sapphire","7800 XT","PULSE",16,280,"Black / Red",null,!1],["Sapphire","7800 XT","PURE",16,320,"White",2475,!1],["Sapphire","7900 GRE","NITRO+",16,320,"Black",2391,!1],["Sapphire","7900 GRE","PULSE",16,320,"Black / Red",2290,!1],["Sapphire","7900 GRE","PURE",16,320,"White",2333,!1],["Sapphire","7900 XT","21323-01-20G",20,276,"Black",2400,!1],["Sapphire","7900 XT","NITRO+",20,320,"Silver / Black",2560,!1],["Sapphire","7900 XT","PULSE",20,313,"Black / Red",2450,!1],["Sapphire","7900 XTX","21322-01-20G",24,276,"Black",2500,!1],["Sapphire","7900 XTX","NITRO+",24,320,"Silver / Black",2680,!1],["Sapphire","7900 XTX","PULSE",24,313,"Black / Red",2525,!1],["Sapphire","9060 XT","NITRO+",16,300,"Black",3320,!1],["Sapphire","9060 XT","PULSE",16,240,"Black",3290,!1],["Sapphire","9060 XT","PULSE",8,240,"Black",3290,!1],["Sapphire","9060 XT","PURE",16,240,"Black",3290,!1],["Sapphire","9070","NITRO+",16,331,"Black",2700,!1],["Sapphire","9070","PULSE",16,280,"Black",2520,!1],["Sapphire","9070","PURE",16,320,"White",2700,!1],["Sapphire","9070 XT","NITRO+",16,331,"Black",3060,!1],["Sapphire","9070 XT","PULSE",16,320,"Black",2970,!1],["Sapphire","9070 XT","PURE",16,320,"White",3010,!1]];function F0(){let i=new Set;return D0.map(([e,t,n,s,r,a,o,c])=>{let l=parseInt(t,10)>=5500?"RX":"RTX",h=E=>E.test(n.toUpperCase()),p=[e,l,t,n,s+" GB",c?"LHR":""].filter(Boolean).join(" ");for(let E of[a,r&&r+" mm",o&&o+" MHz"]){if(!i.has(p))break;E&&(p+=" \xB7 "+E)}i.add(p);let g=p.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""),S=e==="NVIDIA"?"founders":h(/LIQUID|WATER|HYDRO|SEA HAWK|AQUA/)?"water":h(/TURBO|BLOWER|AERO 8G|AERO 11G/)||e==="AMD"&&t==="5700 XT"?"blower":h(/TUF/)?"tuf":h(/STRIX/)?"strix":h(/ASTRAL/)?"astral":h(/GAMEROCK/)?"rock":h(/JETSTREAM/)?"jet":h(/VENTUS/)?"ventus":h(/PULSE/)?"pulse":h(/NITRO/)?"nitro":h(/MECH/)?"mech":h(/DUAL/)&&e==="ASUS"?"dual":h(/STEEL LEGEND/)?"legend":h(/CHALLENGER/)?"challenger":h(/AORUS/)?"aorus":e.toLowerCase(),m=h(/STORMX|PHOENIX|ITX|AERO ITX|SOLO/)||S==="blower"||r&&r<184?1:h(/2X|DUAL|TWIN|CHALLENGER D/)?2:h(/3X|TRIO|INFINITY 3|TRIPLE|EX GAMER|ASTRAL|GAMEROCK/)||r>=282?3:2;S==="founders"&&(m=2),S==="jet"&&t.startsWith("2")&&(m=2),S==="water"&&(m=h(/WATERFORCE WB|AQUA|HYDRO/)?0:1),e==="AMD"&&S!=="blower"&&(m=/^(67[05]0 XT|6700|7800 XT|7600)$/.test(t)?2:3),S==="challenger"&&t==="6600"&&(m=2),S==="astral"&&(m=3);let d=/White|Snow|Ice|PURE|Steel Legend/i.test(n+" "+a);return{id:g,name:p,kind:"gpu",maker:e,chip:t,line:n,prefix:l,gb:s,mm:r,paint:a,boost:o,housing:S,count:m,snow:d,blades:S==="blower"?38:e==="MSI"&&t.startsWith("3")?14:e==="Palit"||e==="Sapphire"?9:11,thick:r>=324?1.32:r>=295?1.12:r<218?.76:1}})}var V0={"1E03":"2080 TI","1E04":"2080 TI","1E07":"2080 TI","1E81":"2080 SUPER","1E82":"2080","1E84":"2070 SUPER","1E87":"2080","1E89":"2060","1EC2":"2070 SUPER","1EC7":"2070 SUPER","1F02":"2070","1F03":"2060","1F06":"2060 SUPER","1F07":"2070","1F08":"2060","1F42":"2060 SUPER","1F47":"2060 SUPER","2203":"3090 TI","2204":"3090","2205":"3080 TI","2206":"3080","2207":"3070 TI","2208":"3080 TI","220A":"3080","2216":"3080","2414":"3060 TI","2482":"3070 TI","2484":"3070","2486":"3060 TI","2487":"3060","2488":"3070","2489":"3060 TI","248C":"3070 TI","248D":"3070","248E":"3060 TI","24C7":"3060","24C8":"3070","24C9":"3060 TI","2501":"3060","2503":"3060","2504":"3060","2508":"3050","2509":"3060","2544":"3060","2582":"3050","2583":"3050","2584":"3050","25A9":"2050","25AD":"2050","25ED":"2050","2682":"4090 TI","2684":"4090","2685":"4090","2687":"4080","2689":"4070 TI SUPER","2702":"4080 SUPER","2703":"4080 SUPER","2704":"4080","2705":"4070 TI SUPER","2709":"4070","2782":"4070 TI","2783":"4070 SUPER","2786":"4070","2788":"4060 TI","2803":"4060 TI","2805":"4060 TI","2808":"4060","2882":"4060","2B85":"5090","2B87":"5090","2B8C":"5090","2C02":"5080","2C05":"5070 TI","2C09":"5070","2D04":"5060 TI","2D05":"5060","2D83":"5050","2F02":"5070 SUPER","2F04":"5070","2F06":"5060"};var X0=i=>i.startsWith("1")?"GTX":/^[67]/.test(i)?"RX":"RTX",Ot=(i,e,t,n,s,r,a={})=>({id:i,kind:"gpu",name:e+" "+t+" "+X0(n)+" "+n,prefix:X0(n),maker:e,chip:n,housing:s,count:r,...a}),xc=[Ot("jet2060s","Palit","JetStream","2060 SUPER","jet",2,{blades:9}),Ot("dual4060","ASUS","Dual","4060","dual",2),Ot("tuf4060ti","ASUS","TUF Gaming","4060 Ti","tuf",3),Ot("tuf4070","ASUS","TUF Gaming","4070","tuf",3,{thick:1.13}),Ot("tuf3070","ASUS","TUF Gaming","3070","tuf30",3,{blades:11}),Ot("ventus3060","MSI","Ventus 2X","3060","ventus",2,{blades:14}),Ot("ventus3060ti","MSI","Ventus 2X","3060 Ti","ventus",2,{blades:14,thick:1.12}),Ot("ventus4060","MSI","Ventus 2X Black","4060","black",2,{blades:9}),Ot("gaming3060","Gigabyte","Gaming OC","3060","gaming",3,{blades:11}),Ot("ventus3090","MSI","Ventus 3X","3090","ventus",3,{blades:14,thick:1.26}),Ot("xs1660s","MSI","Ventus XS","1660 SUPER","xs",2,{blades:14}),Ot("xs1650","MSI","Ventus XS","1650","xs",2,{blades:14}),Ot("mech6600","MSI","Mech 2X","6600","mech",2,{blades:14}),Ot("mech6600xt","MSI","Mech 2X","6600 XT","mech",2,{blades:14}),Ot("pulse6600","Sapphire","Pulse","6600","pulse",2,{blades:9}),Ot("pulse6600xt","Sapphire","Pulse","6600 XT","pulse",2,{blades:9}),Ot("pulse7600","Sapphire","Pulse","7600","pulse",2,{blades:9}),...[["1200","i5-10400F","i5-10400","i5-11400F","i3-10100F"],["1700","i5-12400F","i5-12400","i5-13400F","i5-14400F","i3-12100F"],["AM4","5 3600","5 5600","5 5600X","7 5700X","7 5800X3D"],["AM5","5 7500F","5 7600","7 7700","7 7800X3D"]].flatMap(([i,...e])=>e.map(t=>({id:t.replace(/[- ]/g,"").toLowerCase(),kind:"cpu",name:(i.startsWith("AM")?"AMD Ryzen ":"Intel Core ")+t,socket:i,code:t}))),{id:"beast",kind:"ram",name:"Kingston FURY Beast DDR4",match:/\bKF4\d{2}C\d{2}BB(?:1|K\d|1K\d)?\/\d+\b/i},{id:"nv3",kind:"ssd",name:"Kingston NV3 \xB7 M.2 2280",match:/\bSNV3S(?:\/)?(?:500G|1000G|2000G|4000G|1T|2T|4T)\b/i},{id:"a400",kind:"ssd",name:"Kingston A400 \xB7 SATA 2.5\u2033",match:/\bSA400S37\/?(?:120|240|480|960|1920)G\b/i},{id:"barracuda",kind:"hdd",name:"Seagate BarraCuda \xB7 3.5\u2033",match:/\bST(?:1000DM010|2000DM008|4000DM004|8000DM004)\b/i},{id:"b550m",kind:"mb",name:"MSI B550M PRO-VDH WIFI",match:/\bB550M PRO-VDH WIFI(?: \(MS-7C95\))?$/i}];xc.push(...F0());var A2=new Map(xc.filter(i=>i.kind==="gpu").map(i=>[i.name.toUpperCase(),i])),b2={"731F":/^(56|57)/,7340:/^55/,"73A5":/^6950/,"73AF":/^6900/,"73BF":/^6[89]/,"73DF":/^67/,"73EF":/^6650/,"73FF":/^6600/,"743F":/^6[45]/,"744C":/^7900/,"747E":/^7[78]/,7480:/^7600/,7550:/^9070/,7590:/^9060/},E2={1849:"ASRock",1043:"ASUS",1462:"MSI",1458:"Gigabyte",1569:"Palit","1DA2":"Sapphire"},z0={...V0,"1F06":"2060 SUPER","1F42":"2060 SUPER","1F47":"2060 SUPER",2882:"4060",2808:"4060",2803:"4060 TI",2805:"4060 TI",2788:"4060 TI",2503:"3060",2504:"3060",2487:"3060",2509:"3060",2486:"3060 TI",2489:"3060 TI","248E":"3060 TI",2484:"3070",2488:"3070","248D":"3070",2786:"4070","21C4":"1660 SUPER","1F82":"1650",2204:"3090"},R2={"1002:73FF:50221462":"mech6600","1002:73FF:50211462":"mech6600xt","1002:73FF:448E1DA2":"pulse6600xt","10DE:2204:38811462":"ventus3090"},I2={jet:/JETSTREAM/,dual:/\bDUAL\b/,tuf:/\bTUF\b/,tuf30:/\bTUF\b/,black:/VENTUS 2X BLACK/,ventus:/VENTUS [23]X/,gaming:/GAMING OC/,xs:/VENTUS XS/,mech:/MECH 2X/,pulse:/PULSE/};function H0(i,{model:e="",facts:t={},vendor:n=""}={}){let s=String(e).toUpperCase().replace(/\(R\)|\(TM\)|™|®/g,"").replace(/\s+/g," ").trim(),r=xc.filter(l=>l.kind===i),a={item:null,options:[],source:"generic"};if(i==="gpu"){if(/LAPTOP|MOBILE|MAX.Q|NOTEBOOK|\d{4}M\b/.test(s))return a;let l=/VEN_([0-9A-F]{4})&DEV_([0-9A-F]{4})(?:&SUBSYS_([0-9A-F]{4})([0-9A-F]{4}))?/.exec(String(t["PCI ID"]).toUpperCase()),h=l&&R2[l[1]+":"+l[2]+":"+l[3]+l[4]],f=r.find(x=>x.id===h),u=A2.get(s),p=s.match(/(RTX|GTX|RX)[ -]?(\d{4})\s*(TI SUPER|TI|SUPER|XTX|XT|GRE)?\b/),g=u?u.chip.toUpperCase():p?[p[2],p[3]].filter(Boolean).join(" "):f?.chip.toUpperCase()||l&&z0[l[2]];if(!g||f&&g!==f.chip.toUpperCase())return a;if(l){if(l[1]==="1002"){if(!b2[l[2]]?.test(g))return a}else if(l[1]!=="10DE"||z0[l[2]]!==g)return a}let S=u?.maker||r.find(x=>!["AMD","NVIDIA"].includes(x.maker)&&(s+" "+n).toUpperCase().includes(x.maker.toUpperCase()))?.maker,m=E2[l?.[4]];if(S&&m&&S!==m)return a;let d=r.filter(x=>x.chip.toUpperCase()===g&&(!p||x.prefix===p[1])&&(!(m||S)||x.maker===(m||S)));if(f&&d.includes(f))return{item:f,options:d,source:"pci"};if(u&&d.includes(u))return{item:u,options:d,source:"series"};let E=d.find(x=>!x.line&&I2[x.housing]?.test(s));if(E&&(m||S))return{item:E,options:d,source:"series"};if(/\b(TUF|DUAL|VENTUS|STRIX|GAMING|JETSTREAM|AERO|EAGLE|WINDFORCE|PULSE|NITRO|MECH|PHOENIX|STORMX)\b/.test(s))return a;let _=d.find(x=>!x.line)||d.find(x=>x.housing!=="water");return(S||m)&&_?{item:_,options:d,source:"example"}:{...a,options:d}}if(i==="cpu"){let l=s.match(/\bI[3579][ -]\d{4,5}[A-Z]*\b/)?.[0]?.replace(" ","-")||s.match(/RYZEN ([3579] \d{4}[A-Z0-9]*)\b/)?.[1],h=r.find(f=>f.code.toUpperCase()===l);return h?{item:h,options:[],source:"model"}:a}let o=Object.entries(t).filter(([l])=>/^Модуль \d+$/.test(l)).map(([,l])=>l),c=r.find(l=>i==="ram"?o.length&&o.every(h=>l.match.test(h)):l.match.test(s));return c?{item:c,options:[],source:"series"}:a}var ni={radius:1e3,faces:[0,6,1,1,6,7,1,7,2,2,7,8,2,8,3,3,8,9,3,9,4,4,9,10,4,10,5,5,10,11,6,12,7,7,12,13,7,13,8,8,13,14,8,14,9,9,14,15,9,15,10,10,15,16,10,16,11,11,16,17,12,18,13,13,18,19,13,19,14,14,19,20,14,20,15,15,20,21,15,21,16,16,21,22,16,22,17,17,22,23,18,24,19,19,24,25,19,25,20,20,25,26,20,26,21,21,26,27,21,27,22,22,27,28,22,28,23,23,28,29,24,30,25,25,30,31,25,31,26,26,31,32,26,32,27,27,32,33,27,33,28,28,33,34,28,34,29,29,34,35],reverseFaces:[0,1,6,1,7,6,1,2,7,2,8,7,2,3,8,3,9,8,3,4,9,4,10,9,4,5,10,5,11,10,6,7,12,7,13,12,7,8,13,8,14,13,8,9,14,9,15,14,9,10,15,10,16,15,10,11,16,11,17,16,12,13,18,13,19,18,13,14,19,14,20,19,14,15,20,15,21,20,15,16,21,16,22,21,16,17,22,17,23,22,18,19,24,19,25,24,19,20,25,20,26,25,20,21,26,21,27,26,21,22,27,22,28,27,22,23,28,23,29,28,24,25,30,25,31,30,25,26,31,26,32,31,26,27,32,27,33,32,27,28,33,28,34,33,28,29,34,29,35,34],blades:{jet2060s:[235,-1,-14,235,11,14,229,51,60,207,112,106,172,161,108,149,182,94,420,3,-14,420,22,12,410,90,59,374,191,103,319,274,103,282,311,83,597,56,-16,595,81,10,575,169,55,521,298,96,443,404,95,393,452,74,749,179,-23,742,208,3,706,306,47,622,452,87,518,568,83,454,617,56,828,346,-34,815,376,-6,762,476,32,647,620,70,518,724,62,439,761,38,837,497,-49,825,538,-24,759,626,18,615,757,54,458,831,47,369,841,17],dual4060:[245,-1,-14,245,9,14,241,43,60,225,97,106,200,142,108,183,163,94,420,2,-14,420,18,12,414,73,59,389,157,103,352,229,103,327,264,83,599,38,-16,597,59,10,586,130,55,550,241,96,498,334,95,465,379,74,760,121,-23,756,145,3,734,229,47,683,356,87,612,463,83,568,514,56,868,237,-34,861,262,-6,831,352,32,759,482,70,668,590,62,602,640,38,909,342,-49,913,379,-24,870,465,18,776,589,54,664,684,47,592,712,17],tuf4060ti:[241,0,-14,241,10,13,237,44,61,221,96,107,196,140,109,179,161,94,420,3,-14,420,19,12,414,74,60,389,158,104,351,230,104,326,265,83,599,40,-16,597,61,10,585,133,56,549,244,97,497,336,95,463,382,74,759,129,-23,755,153,3,732,237,48,678,363,88,607,470,84,562,521,56,863,251,-34,855,277,-6,824,365,33,750,494,71,656,601,63,591,652,38,896,364,-49,900,398,-24,858,483,19,760,608,55,647,697,48,574,726,17],tuf4070:[246,0,-14,246,10,13,242,45,61,226,98,107,200,143,109,183,164,94,420,3,-14,420,19,12,414,74,60,389,158,104,351,230,104,326,265,83,599,41,-16,597,62,10,584,134,56,548,245,97,496,337,95,462,383,74,759,131,-23,754,155,3,731,239,48,678,365,88,605,472,84,560,523,56,862,253,-34,854,279,-6,823,367,33,748,497,71,654,603,63,590,653,38,894,368,-49,900,399,-24,860,485,19,762,610,55,646,702,48,570,729,17],ventus3060:[240,0,-14,240,7,14,237,34,60,228,76,106,212,112,108,202,130,94,420,3,-14,420,15,12,416,58,59,401,126,103,377,186,103,361,216,83,598,46,-16,597,62,10,588,119,55,563,206,96,530,284,95,506,322,74,756,148,-23,752,167,3,734,232,47,694,332,87,643,419,83,610,459,56,852,285,-34,846,305,-6,818,373,32,762,476,70,691,560,62,640,603,38,877,415,-49,875,442,-24,844,509,18,770,599,54,672,665,47,603,693,17],ventus3060Narrow:[240,0,-14,240,6,10,238,29,55,231,66,100,219,97,103,211,114,89,420,3,-14,420,13,8,417,51,54,405,109,97,388,162,98,376,188,78,598,46,-16,597,60,6,590,108,50,571,184,90,544,252,89,527,286,69,756,148,-23,753,164,-1,740,221,42,706,306,81,662,383,77,636,419,51,852,285,-34,847,302,-10,825,360,27,780,450,64,719,521,56,675,561,33,877,415,-49,876,440,-28,849,497,13,786,574,48,703,633,41,645,651,12],ventus4060:[240,0,-14,240,12,14,234,53,60,211,114,106,174,165,108,152,186,94,420,3,-14,420,22,12,411,89,59,375,190,103,320,272,103,283,310,83,598,43,-16,596,68,10,579,156,55,527,286,96,451,395,95,403,444,74,758,137,-23,752,167,3,722,267,47,647,417,87,549,539,83,486,591,56,860,267,-34,850,298,-6,804,397,32,706,555,70,584,670,62,512,718,38,887,383,-49,890,423,-24,831,526,18,707,671,54,566,762,47,475,784,17],pulse6600:[246,-1,-14,246,11,15,240,53,62,217,116,108,179,169,108,155,191,94,420,4,-14,420,23,13,410,91,61,373,193,105,317,275,103,280,313,83,597,62,-16,594,87,11,574,174,57,518,303,98,440,408,95,388,457,74,744,197,-23,736,226,4,698,322,49,611,468,89,504,580,83,439,629,56,812,377,-34,797,409,-5,742,504,34,622,644,72,487,741,62,405,781,38,803,541,-49,788,583,-23,723,670,20,568,791,56,410,855,47,318,863,17]},machining:{vertices:[100,0,0,97,0,0,96.6,25.9,0,93.7,25.1,0,86.6,50,0,84,48.5,0,70.7,70.7,0,68.6,68.6,0,50,86.6,0,48.5,84,0,25.9,96.6,0,25.1,93.7,0,0,100,0,0,97,0,-25.9,96.6,0,-25.1,93.7,0,-50,86.6,0,-48.5,84,0,-70.7,70.7,0,-68.6,68.6,0,-86.6,50,0,-84,48.5,0,-96.6,25.9,0,-93.7,25.1,0,-100,0,0,-97,0,0,-96.6,-25.9,0,-93.7,-25.1,0,-86.6,-50,0,-84,-48.5,0,-70.7,-70.7,0,-68.6,-68.6,0,-50,-86.6,0,-48.5,-84,0,-25.9,-96.6,0,-25.1,-93.7,0,0,-100,0,0,-97,0,25.9,-96.6,0,25.1,-93.7,0,50,-86.6,0,48.5,-84,0,70.7,-70.7,0,68.6,-68.6,0,86.6,-50,0,84,-48.5,0,96.6,-25.9,0,93.7,-25.1,0],faces:[0,2,1,1,2,3,2,4,3,3,4,5,4,6,5,5,6,7,6,8,7,7,8,9,8,10,9,9,10,11,10,12,11,11,12,13,12,14,13,13,14,15,14,16,15,15,16,17,16,18,17,17,18,19,18,20,19,19,20,21,20,22,21,21,22,23,22,24,23,23,24,25,24,26,25,25,26,27,26,28,27,27,28,29,28,30,29,29,30,31,30,32,31,31,32,33,32,34,33,33,34,35,34,36,35,35,36,37,36,38,37,37,38,39,38,40,39,39,40,41,40,42,41,41,42,43,42,44,43,43,44,45,44,46,45,45,46,47,46,0,47,47,0,1]}};var Ct=592655,dt=2369068,Pt=3948615,mn=6515058,$e=9673637,ot=15133163,No=14067015,Lo=13004597,_i=14955044,qt=Math.PI,_c=2*qt,q0={jet2060s:[292,114,59.6,[81,213],47,9,287,226,122],dual4060:[227,106,49.6,[60,168],45,11,177,159,104],tuf4060ti:[300,117,62.4,[52,149,246],46,11,217,211,118],tuf4070:[301,118,63,[52,150,248],46,11,219,211,118],ventus3060:[235,110,42,[60,176],50,14,183,166,112],ventus4060:[199,105,41,[51,148],46,9,152,145,82],pulse6600:[193,107,40,[49,144],44,9,176,154,96]};function w2(i){if(Object.hasOwn(q0,i.id))return i.id;if(!(!i.line||i.snow))return{"ASUS 4060 DUAL 227":"dual4060","ASUS 4060 Ti TUF GAMING 300":"tuf4060ti","ASUS 4070 TUF GAMING 301":"tuf4070","Palit 2060 SUPER JetStream 292":"jet2060s","Sapphire 6600 PULSE 193":"pulse6600","MSI 3060 GeForce RTX 3060 Ventus 2X 12G 235":"ventus3060","MSI 4060 VENTUS 2X BLACK 199":"ventus4060"}[[i.maker,i.chip,i.line.replace(/ OC$/,""),i.mm].join(" ")]}var ii=(i,e,t,n,s=0)=>s?[[i+s,e],[i+t-s,e],[i+t,e+s],[i+t,e+n-s],[i+t-s,e+n],[i+s,e+n],[i,e+n-s],[i,e+s]]:[[i,e],[i+t,e],[i+t,e+n],[i,e+n],[i,e+n]],Do=(i,e,t,n,s,r=20)=>Array.from({length:r+1},(a,o)=>{let c=(n+(s-n)*o/r)*qt/180;return[i+t*Math.cos(c),e+t*Math.sin(c)]}),W0=i=>new $t(i.map(([e,t])=>new ue(e,t)));function vc(i,e,t,n=0){let s=new Lt(W0(i).getPoints());return s.holes=e.map(W0),new $n(s,{depth:t,bevelEnabled:n>0,bevelSegments:1,bevelSize:n,bevelThickness:n})}function yc(i,e,t,n=!1){let s=new at;return s.setAttribute("position",new Ke(i,3)),s.setIndex(e),s.scale(t,n?-t:t,t),s.computeVertexNormals(),s}function Y0(i,e,t){let n=w2(t);if(!n)return!1;let[s,r,a,o,c,l,h,f,u]=q0[n],p=n==="jet2060s",g=n==="dual4060",S=n.startsWith("tuf"),m=n==="tuf4060ti",d=n==="ventus3060",E=n==="ventus4060",_=d||E,x=n==="pulse6600",U=vi(),{part:P,poly:D,box:k,disc:R,ring:y}=U,O=Math.min(6.56/s,3.04/r),V=r/2+(p?-5:g?1:0),X=a-6,Q=a-16,Z=(A,G,F,L,I,ie,ge=ot,Ie="front",N=0,M=null)=>i.label(A,(G-s/2)*O,(F-r/2)*O,(L-a/2)*O,I*O,ie*O,ge,Ie,N,M),$=(A,G,F=a-1,L=.75,I=.15)=>D(A,G,0,0,F,L,I);function K(A,G,F,L=a-.28){for(let I=1;I<F.length;I++){let[ie,ge]=F[I-1],[Ie,N]=F[I];k(A,(ie+Ie)/2,(ge+N)/2,L,Math.hypot(Ie-ie,N-ge)+.12,G,.16,0,Math.atan2(N-ge,Ie-ie))}}function H(A,G,F){P(new Li(new pi(F.map(L=>new W(...L))),F.length===4?10:21,G,7,!1),A)}function fe(A,G,F,L=1,I=2.2){R(Ct,A,G,F,I+.8,.38,10),R($e,A,G,F+L*.27,I,.5,10);for(let ie of[.35,.35+qt/2])k(Ct,A,G,F+L*.55,I*1.35,I*.26,.16,0,ie)}k(1448735,h/2+1,r/2,4,h-2,r-6,1.7);for(let[A,G]of[[35,10],[47,69]]){k(3156770,A+G/2,-3,4,G,14,1.65);for(let F=0;F<G;F++)for(let L of[3.11,4.89])k(No,A+F+.5,-6.8,L,.77,F===G-1?4.7:5.8,.15)}$(2696993,[[118,1],[118,-8],[128,-8],[131,-4],[125,-4],[125,1]],3.2,1.6,0),k($e,u,V,7,48,48,4);for(let A=0;A<(p?9:6);A++){let G=14+A*(r-28)/(p?8:5);k(Pt,u-43,G,8,10,8,6),k(Ct,u-54,G,6,6,7,2),P(new Dt(3,3,7,8),$e,u-64,G,8,qt/2),R(dt,u-64,G,11.6,2.4,.15,8)}let ce=_||p;for(let A=0;A<(p?5:3);A++){let G=r-6-A*6.4,F=s-7-A*6.3;H(x||p?Lo:$e,2.67,[[12,G,10],[u-34,G,10],[u,V+6*A,9],[F-18,V+6*A,10],[F,V+8*A,13],[F-3,G-6,Q-4],[F-21,G,Q-4],[s*.59,G,Q-4]])}if(ce)for(let A=5;A<r-4;A+=1.78)k(A%7<2?Pt:mn,s/2,A,(Q+12)/2,s-13,.31,Q-12);else for(let A=6;A<s-5;A+=1.82){let G=Math.abs(A-f)<(p?21:12)?17:0;k(A%8<3?Pt:mn,A,(r-G)/2,(Q+12)/2,.32,r-8-G,Q-12)}for(let A of o){for(let G of[0,qt/3,2*qt/3])k(dt,A,V,Q+1,2*c+2,3.2,2,0,G+.15);R(Ct,A,V,Q+3,c*.29,4,20)}function _e(A,G){let F=G*4.2+1.6;k(dt,A,r-9,11,F,15,11,.5),k(Ct,A,r-1.6,11,F-.55,.5,10);for(let L=0;L<2;L++)for(let I=0;I<G;I++){let ie=A+(I-(G-1)/2)*4.2,ge=9+L*4.2;k(Ct,ie,r-1.2,ge,3.6,.68,3.6),k(No,ie,r-.75,ge,.79,.53,.79),k(Pt,ie+2,r-1.2,ge,.51,.84,4.1)}k(Pt,A,r-4,17,6,3,2)}_e(f,4),p&&_e(f+17,3);let Te=p?55:38,me=p?["DP","DP","HDMI","DP"]:["HDMI","DP","DP","DP"],C=[],b=(r-100)/2;if(me.forEach((A,G)=>{let F=b+16+G*21,L=A==="HDMI",I=L?14.3:16.5,ie=L?[[5,-7],[10,-7],[12,-5],[12,5],[10,7],[5,7]]:[[5,-8],[10,-8],[12,-6],[12,8],[5,8]];C.push(ie.map(([ge,Ie])=>[ge,Ie+F])),k($e,5.7,F,8.5,10,I+1,8),k(Ct,.59,F,8.5,.4,I,7.3),k(Pt,.34,F,8.3,.28,I-3,1.35);for(let ge=0;ge<16;ge++)k(No,.14,F+(ge-7.5)*(I-4)/16,8.3,.16,.3,.85)}),_||p)for(let A=0;A<(p?10:5);A++)for(let G=0;G<18;G++)C.push(Do(16+A*3.85,b+8+G*4.5+A%2*2.25,1.86,0,300,5));else for(let A=0;A<8;A++){let G=b+6+A*10.4;for(let F=0;F<2;F++){let L=15+10*F;C.push([[L,G],[L+9,G],[L+11,G+7],[L+2,G+7]])}}P(vc(ii(1,b,Te,100,2),C,1.25),$e,1,0,0,0,-qt/2),k($e,-5,b+99,Te/2+1,12,1.4,Te);for(let A of[8,Te-7])k($e,.32,b-4,A,1.28,10,9,.48);let v=[],T=p||S||x;T&&v.push(ii(u-12,V-12,24,24,2)),S&&v.push(ii(s-68,13,51,r-31,1)),g&&v.push(ii(190,7,23,r-17,6)),d&&v.push([[185,58],[229,7],[185,7]],[[229,84],[229,29],[208,76]],[[185,103],[201,78],[185,86]]),E&&v.push([[158,14],[164,7],[173,7],[158,24]],[[158,33],[181,7],[189,7],[158,43]],[[174,40],[191,21],[191,32],[174,51]],[[164,82],[191,51],[191,62],[169,86],[164,86]],[[179,93],[191,79],[191,90],[188,93]]),x&&v.push(ii(174,19,12,70,3),ii(141,26,20,7,2),ii(141,72,20,7,2));let q=[[3,4],[7,1],[f-13,1],[f-13,12],[f+(p?26:11),12],[f+(p?26:11),1],[s-11,1],[s-2,10],[s-2,r-10],[s-11,r-1],[7,r-1],[3,r-5]];if(P(vc(q,v,1.65,.21),S?4671308:_?3553341:dt,0,0,.32),T){k(2633265,u,V,3,23,23,.32);for(let A=-5;A<=5;A++)for(let G=-5;G<=5;G++)(A*3+G*5)%7!==0&&k((A+G)%3===0?No:$e,u+A*1.86,V+G*1.85,2.52,1.32,.69,.79)}for(let A of[-1,1])for(let G of[-1,1]){let F=S?29:p||g?26:E?25:32,L=u+F*A,I=V+F*G;if(p||n==="tuf4070"){let ie=p?ot:$e;K(ie,4.5,[[L,I],[u+17*A,V+17*G],[u-17*A,V+17*G]],-.36),K(ie,4.5,[[u+17*A,V+17*G],[u+17*A,V-17*G]],-.36)}E&&$(dt,[[L-7*A,I-6*G],[L+6*A,I-6*G],[L+6*A,I+8*G],[L-3*A,I+8*G]],-.21,.24,0),R(Ct,L,I,-.28,4.4,.74,12),fe(L,I,-.7,-1,2.57)}for(let A of[9,s-13,u-41,u+35])for(let G of[7,r-7])Math.abs(A-f)>16&&fe(A,G,.04,-1,1.7);if(S){for(let A=0;A<3;A++)K(Pt,4,[[s-68,17+A*24],[s-15,44+A*24]],-.15);K(Pt,4,[[s-43,12],[s-43,r-17]],-.16);for(let A=0;A<4;A++)for(let G=0;G<4;G++){let F=17+G*19+A%2*9,L=18+A*26;F>80||(K(2961463,.64,Do(F,L,16,0,360,6),-.13),R(dt,F+16,L,-.19,1.7,.34,6))}for(let[A,G]of[[177,17],[203,33]]){let F=[[A,G],[A+21,G+12],[A+21,G+54],[A,G+42],[A,G]];K($e,.78,F,-.15),K($e,.67,[[A+5,G+4],[A+5,G+20],[A+13,G+25],[A+13,G+48]],-.18);for(let[L,I]of F.slice(0,4))R(ot,L,I,-.3,1.1,.22,6)}Z("TUF",48,92,-.42,22,10,dt,"rear"),Z("GEFORCE RTX",144,102,-.64,94,15,ot,"rear"),Z("Performance Mode  \u25C2   \u25B8  Quiet Mode",146,111,-.64,56,3,ot,"rear")}else if(p){K(mn,6,[[226,16],[242,38],[220,90],[273,79],[235,61],[259,23],[247,95]],-.23),Z("JETSTREAM",235,42,-.57,90,16,ot,"rear");for(let A=0;A<3;A++)k(ot,15+A*10,57,-.27,8.5,68-A*13,.63);for(let A=0;A<32;A++)k(Ct,15,31+1.6*A,-.69,6,.35+A%3*.25,.25);Z("PALIT",26,55,-.77,27,6,Ct,"rear",qt/2)}else if(x){K(_i,1.8,[[4,54],[13,54],[18,39],[25,67],[32,43],[36,54],[42,27],[53,63],[58,48],[84,48]],-.22),K(_i,1.8,[[108,48],[121,48]],-.22);for(let A=0;A<5;A++)K(dt,2.2,[[173,32+A*13],[188,21+A*13]],-.28);Z("RADEON",144,48,-.56,44,9,_i,"rear"),Z("PULSE",34,79,-.56,47,10,ot,"rear"),K(_i,1.4,[[29,78],[33,78],[35,72],[38,83],[40,78],[45,78]],-.68)}else g?(K(Pt,4,[[189,22],[214,47],[189,72]],-.17),K($e,.6,[[53,104],[103,54],[173,11],[195,11],[130,81]],-.26),K($e,.67,[[65,64],[65,43],[80,28],[129,28]],-.23),K($e,1.2,ii(88,39,31,31,4).concat([[92,39]]),-.24),Z("DUAL",103,54,-.54,26,8,ot,"rear"),Z("ASUS",183,6,-.5,24,6,$e,"rear"),Z("GEFORCE RTX",19,55,-.5,86,13,$e,"rear",qt/2)):d?(K(mn,1,[[3,53],[48,25],[50,3]],-.17),K($e,.93,[[33,64],[49,56],[66,64],[62,84],[49,96],[37,84],[33,64]],-.23),Z("msi",49,74,-.47,23,11,ot,"rear"),Z("GEFORCE",147,43,-.46,63,14,ot,"rear"),Z("RTX",127,56,-.46,23,14,ot,"rear")):(K(dt,3,[[4,15],[68,87],[94,87]],-.17),K(dt,4,[[112,104],[191,17]],-.28),Z("GEFORCE RTX",22,54,-.51,84,13,ot,"rear",qt/2),Z("msi",159,54,-.62,36,17,ot,"rear",.81));let re=p?14:E?12:g?6:S?4:2,Y=ii(2,1,s-3,r-2,re),j=o.map(A=>Do(A,V,c+1.5,0,352.5,47)),he=S?4802896:d?3750720:g?3553598:1382428;P(vc(Y,j,7,.6),he,0,0,a-8.8);let w=(A,G,F,L=3)=>Do(o[A],V,c+L,G,F);if(p){$(ot,[[6,88],[6,108],[121,108],[135,103],[217,103],[281,73],[288,70],[288,25],...w(1,-29,143),[133,88],...w(0,44,136)],a-1.6,1.4),$(ot,[[5,47],...w(0,188,309),[135,13],[156,2],[23,2]],a-1.4,1.1);for(let A=0;A<5;A++){let G=11+38*A;$($e,[[G,104],[G+24,104],[G+29,100],[G+5,100]],a-.13,.45),K(ot,1.2,[[271,67-9*A],[289,58-9*A]],a-.25)}for(let A=0;A<3;A++)K(Ct,3,[[13+A*6,33-A*4],[28+A*6,6]],a+.1),K(Ct,2,[[121+A*12,10],[127+A*12,6]],a+.23),K(Pt,2,[[131,79-6*A],[153,79-6*A],[162,75-6*A]],a-1),K(Pt,2,[[252,20+A*4],[272,10+A*4],[280,12+A*4]],a-1);$(ot,[[238,104],[280,104],[288,97],[288,79]],a-1.2,1.2);for(let[A,G]of[[11,94],[119,98],[205,100],[277,76],[19,30]])fe(A,G,a,.99,1.1)}else if(g){for(let A of[[[4,77],[5,100],[9,104],[88,104],[117,78],...w(0,28,149,5)],[[102,102],[209,102],[224,91],[224,76],...w(1,26,153,5)],[[5,35],[39,3],[5,3]],[[36,4],...w(0,243,326,5),[126,4]]])$(dt,A,a-1.3,1.2,.35);for(let A=0;A<2;A++)K(mn,1.2,w(A,0,360,4),a-.24);K($e,.72,[[106,73],[122,73],[122,34],[145,8],[127,8],[103,32],[108,51],[106,73]]),K($e,.8,[[18,72],[6,72],[6,40],[29,19]]),K($e,.8,[[215,71],[222,71],[222,8],[201,28],[219,28]]);for(let A=0;A<3;A++)for(let G=0;G<3-A;G++)R($e,219-2*A,14+2*G,a,.52,.45,8);Z("DUAL",114,31,a+.3,14,4,ot),Z("ASUS",15,11,a+.3,17,5,ot)}else if(S){K(dt,1.3,[[4,33],[9,33]],a-1.19),K(dt,1.3,[[71,14],[80,14],[98,32],[107,32]],a-1.08),K(dt,1.3,[[168,14],[179,14],[196,31],[205,31]],a-1.08),K(dt,1.3,[[72,r-4],[100,r-32],[107,r-32]],a-1.08),$(mn,[[66,r-3],[s-92,r-3],[s-97,r-8],[71,r-8]]),$(dt,[[s-95,r-3],[s-84,r+3],[s-14,r+3],[s-4,r-3]]),K(16751640,2,[[s-76,r],[s-17,r]],a-.12),K(16737557,2,[[s-42,r],[s-17,r]],a-.03);for(let A of[10,s-10])for(let G of[15,r-15])K($e,1,[[A-3,G+3],[A+3,G],[A-3,G-3],[A-3,G+3]]);Z("TUF GAMING",195,r-14,a+.1,39,7),Z("\u2022 \u2022 \u2022 \u2022 \u2022 \u2022",196,r-20,a+.12,26,4),Z("MISSION CAPABILITY",102,16,a+.14,34,4,Ct),Z("BUILT TUF",102,12,a+.14,28,3,Ct);for(let A=0;A<3;A++)K(mn,.95,w(A,0,360,3),a-1)}else if(_)for(let A=0;A<2;A++){let G=d?$e:Pt,F=L=>L.map(([I,ie])=>[A?s-I:I,A?r-ie:ie]);$(G,F([[4,r-12],[24,r-2],[51,r-2],...w(0,104,151,3)])),$(G,F([[s/2,r*.67],[s*.38,r-2],[s*.62,r-2]])),$(Ct,F([[s/2,r*.76],[s*.45,r-7],[s*.55,r-7]]),a-.07,.42),$(mn,F([[s/2,r*.78],[s*.47,r-10],[s*.53,r-10]]),a+.35,.2),K(Ct,1.15,F([[4,r-25],[29,r-2],[53,r-2]])),K(E?Pt:$e,1.28,w(A,4,358,3),a-.93),d?$($e,F([[90,r-2],[140,r-2],...w(1,132,203,3),...w(0,-20,55,3)]),a-1.2,.71):K(mn,1,F([[3,27],[3,12],[13,3],[30,3]]))}else for(let A of[!1,!0]){let G=F=>F.map(([L,I])=>[A?s-L:L,A?r-I:I]);$(Pt,G([[3,104],[104,104],[98,97],[63,97],[48,101],[34,97],[3,97]])),K(_i,.94,G([[3,94],[21,94],[33,99],[63,99],[82,94],[97,94],[101,98],[130,98]])),K(mn,.7,G([[6,82],[6,65],[3,53],[6,35]]))}for(let A of[10,s-10]){k(he,A,V,a-12,9,r-32,8,1);for(let G of[16,r-16])fe(A,G,a-8)}for(let A of[14,s-14])for(let G of[r-2,2])k(dt,A,G,a*.48,9,3,a-11,.6);for(let A=0;A<3;A++){let G=V+(A-1)*12;P(new Dt(2.8,2.8,5,16),p||x?Lo:$e,s-5,G,Q-5,0,0,qt/2),P(new Dt(1.3,2.8,2,16),p||x?Lo:$e,s-2,G,Q-5,0,0,-qt/2)}for(let A=0;A<4;A++){let G=b+6+A*21;P(new Dt(1.6,1.6,.6,12),dt,-.45,G,12,0,0,qt/2),k($e,-.8,G,12,.2,.4,2.2),k($e,-.8,G,12,.2,2.2,.4)}if(g||S){k(Ct,u+6,r-2,4,13,6,6),k(mn,u+4,r+1,4,5,2.5,4);for(let A=0;A<4;A++)k($e,u+2+A,r+2.3,4,.27,.25,3)}if(_||p)for(let A of[3,r-4]){H(p?Lo:$e,2.47,[[22,A,Q-5],[68,A,Q-5],[88,A,12],[f-32,A,10]]);for(let G=0;G<21;G++)k(dt,s-67+G*2.7,A,a-8,1.1,2.4,8)}for(let A of[4,s-4])for(let G=0;G<8;G++)k(dt,A,V+(G-3.5)*10,a-12,5,3,12);for(let A of[13,s/2,s-17])for(let G of[4,r-4])k(Pt,A,G,Q+2,9,4,16);return k(S?Pt:p?ot:dt,s/2,r-2,a-9,s-13,5,16,.72),k(dt,s/2,2,a-8,s-12,4,12,.6),S&&k(16748565,s-35,r+.82,a-8,43,.9,2.4,.28),p?(k(Ct,s*.55,r+.65,a-10,81,1.2,11,.42),Z("JETSTREAM",s*.55,r+1.44,a-10,67,10,ot,"top")):(Z(x?"SAPPHIRE":_?"msi":"ASUS",s*.16,r+.78,a-9,33,10,x?_i:ot,"top"),Z(x?"RADEON":"GEFORCE RTX",s*(S?.55:.737),r+.78,a-9,Math.min(s*.42,92),12,x?_i:ot,"top")),o.forEach((A,G)=>{let F=vi(),L=S&&G===1,I=c*(g||S?.964:.99),ie=yc(ni.blades[n],L?ni.reverseFaces:ni.faces,I/ni.radius,L),ge=d&&yc(ni.blades.ventus3060Narrow,ni.faces,I/ni.radius);for(let M=0;M<l;M++)F.part(ge&&M%2?ge:ie,3425108,0,0,0,0,0,_c*M/l);if((S||g)&&F.part(new Dt(c,c,4,48,1,!0),dt,0,0,1,qt/2),E)for(let M=0;M<3;M++)F.part(new Dt(I,I,3,24,1,!0,M*_c/3,.69*_c/3),Pt,0,0,1,qt/2);let Ie=I*(x?.33:p?.279:g?.32:.315);F.disc(Ct,0,0,0,Ie,11,32),F.disc(g?mn:dt,0,0,5.51,Ie-.7,.45,32),F.ring(x?_i:$e,0,0,5.85,Ie-1,.43,36);let N=ni.machining;for(let M=0;M<4;M++)F.part(yc(N.vertices,N.faces,(Ie-1.85-M*.68)/100),Pt,0,0,5.8);if(S&&G!==1)for(let M of[-1,1])for(let ee=0;ee<2;ee++){let se=ee*4.6+.7;F.poly(m?ot:$e,[[M*se,6-se*.47],[M*(se+3.9),4-se*.47],[M*(se+3.9),-8+se*.48],[M*se,-10+se*.48]],0,0,6,.22,0)}else Z(x?"PULSE":p?"PALIT":_?"msi":"ASUS",A,V,X+6.33,Ie*1.6,_?10:7,ot,"front",0,G);e.push({geometry:F.finish().scale(O,O,O),origin:[(A-s/2)*O,(V-r/2)*O,(X-a/2)*O],speed:L?-1:1,type:"fan"})}),i.part(U.finish().translate(-s/2,-r/2,-a/2).scale(O,O,O),null),!0}var pt=592912,yi=2106154,ut=4804180,wt=9936807,gn=14475750,Fo=13209659,Z0=13925952,Nr=2*Math.PI;function Mc(i,e){let{part:t,disc:n,ring:s,box:r,finish:a}=vi(),o=i.blades||11;if(i.housing==="blower"){n(yi,0,0,.01,e,.04);for(let c=0;c<o;c++)r(ut,.72*e*Math.cos(Nr*c/o),.72*e*Math.sin(Nr*c/o),.05,.46*e,.031,.091,0,Nr*c/o+.17)}else for(let c=0;c<o;c++)t(Tc(o).scale(e/.82,e/.82,1),i.snow?14409443:i.housing==="kfa2"?9674670:3425108,0,0,0,0,0,Nr*c/o);["tuf","dual","tuf30"].includes(i.housing)&&s(yi,0,0,.048,e-.013,.025),n(pt,0,0,.046,e*.268,.13),s(ut,0,0,.109,e*.245,.009),n(yi,0,0,.111,e*.229,.015);for(let c=0;c<5;c++)s(ut,0,0,.124,e*(.14+c*.017),.0019,36);return a()}function J0(i,e,t){if(Y0(i,e,t))return;let{part:n,disc:s,box:r,poly:a,ring:o,screw:c,label:l}=i,h=t.housing==="jet",f=t.housing.startsWith("tuf"),u=t.housing==="dual",p=t.maker==="MSI",g=t.housing==="pulse",S=t.housing==="xs",d=t.prefix==="RX"?"RADEON RX":"GEFORCE "+t.prefix,E=t.count,_=t.housing==="founders",x=_&&t.chip.startsWith("2"),U=_&&!x&&!t.chip.startsWith("5")&&!/^(3060|3070$)/.test(t.chip),P=t.mm?Pr.clamp(t.mm/(E===3?320:E===1?184:251),.88,1.055):1,D=(E===3?2.08:h?2.53:S?2.18:2.46)*P,k=_?6.24:E<2?t.housing==="blower"||t.housing==="water"?5.41:4.15:D*E+.34,R=E===3?2.48:h?2.78:S?2.43:2.65,y=k*.5,O=R*.5,V=E===1?.945:Math.min(D*.456,O-.2),X=.54*(t.thick||1),Q=t.snow?14738666:h?1513500:f?3750462:_?855568:2106154,Z=Array.from({length:E},(C,b)=>E===1?k>5?1.321:.52:(b-(E-1)/2)*(_?3.554:D));function $(C,b,v,T){let q=new Lt;if([[-y+.18,O],[y-.18,O],[y,O-.18],[y,-O+.18],[y-.18,-O],[-y+.18,-O],[-y,-O+.18],[-y,O-.18]].forEach(([Y,j],he)=>he?q.lineTo(Y,j):q.moveTo(Y,j)),q.closePath(),T)for(let Y of Z){if(_&&(T===2?Y>0||!U:U&&Y<0))continue;let j=new $t;j.absarc(Y,0,V+.04,0,Nr,!1),q.holes.push(j)}n(new $n(q,{depth:b,bevelSegments:1,bevelSize:.014,bevelThickness:.014,curveSegments:36}),v,0,0,C)}$(X-.175,.146,Q,!0),$(-.52,.055,t.snow?wt:yi,_?2:0),r(1056798,-.06,0,-.39,k-.19,R-.15,.063),r(pt,0,0,-.295,k-.12,R-.18,.105);for(let C=0;C<82;C++){let b=-y+.44+.036*C;C===11||C===12||(r(1582632,b,-O-.042,-.39,.039,.266,.065),r(Fo,b,-O-.078,-.39,.029,.175,.071))}r(pt,-y+3.68,-O-.008,-.39,.42,.18,.063);for(let C=0;C<4;C++){let b=(C-1.5)*.11,v=[[-y+.25,-O+.14,b],[-y,-.74,b],[-y+.18,-.34,b],[0,-.3+b,b],[y-.1,.28+b,b],[y,.89,b],[y-.31,O-.1,b]];n(new Li(new pi(v.map(T=>new W(...T))),36,.051,8,!1),h?Z0:wt)}for(let C=0;C<124;C++){let b=(C/123-.5)*(k-.41);r(C%4?ut:wt,b,0,(X-.53)/2,.019,R-.14,X+.035)}for(let C of[-1,1]){r(pt,-y+.57,C*(O-.17),0,.87,.067,X+.57),r(ut,0,C*(O-.05),X-.15,k-.36,.09,.26,.026);for(let b of[-y+.19,0,y-.19])c(b,C*(O-.18),X+.027);for(let b of[-y+.24,-1.25,1.25,y-.24])s(wt,b,C*(O-.19),-.532,.031,.023,12)}let K=t.prefix==="RTX"&&parseInt(t.chip)>=4070&&!/^(5050|5060)/.test(t.chip),H=K?6:4;if(r(pt,y-1,O-.03,-.21,.78,.28,.399,.02),K)for(let C=0;C<4;C++)r(Fo,y-1.12+C*.079,O+.122,-.04,.034,.03,.046);for(let C=0;C<2;C++)for(let b=0;b<H;b++){let v=y-1+(b-(H-1)/2)*.69/H;r(ut,v,O+.104,-.3+C*.175,.53/H,.02,.116),r(pt,v,O+.114,-.3+C*.175,.37/H,.012,.081)}r(wt,-y-.088,-.03,-.02,.051,R+.06,1.06,.02),r(wt,-y-.2,O,-.02,.26,.05,1.06);for(let C=0;C<4;C++){let b=.7-C*.497;r(ut,-y-.137,b,-.273,.105,.38,.177,.024),r(pt,-y-.179,b,-.273,.04,.32,.115,.008),r(Fo,-y-.201,b,-.273,.01,.256,.018)}for(let C=0;C<4;C++)for(let b=0;b<14;b++)n(new Dt(.076,.076,.01,6),pt,-y-.116,-1+b*.15+C%2*.07,.009+.136*C,0,0,Math.PI/2);let fe=p&&t.housing!=="black"&&E===2?wt:h?gn:ut;for(let C=0;C<E;C++){let b=Z[C];if(C===0&&U){let T=Mc(t,V);T.rotateY(Math.PI),e.push({geometry:T,origin:[b,0,-.56],speed:-1,type:"fan"}),o(wt,b,0,-.55,V+.046,.039);continue}o(pt,b,0,X-.037,V+.031,.021,80),o(f?ut:fe,b,0,X-.014,V+.071,.012,80),e.push({geometry:Mc(t,V),origin:[b,0,X-.128],speed:C===1&&E===3?-1:1,type:"fan"}),(g||S)&&o(g?14169633:10144305,b,0,X+.003,V*.266,.012);let v=_?"RTX":f&&C!==1?"TUF":g?"PULSE":t.maker.toUpperCase();l(v,b,0,X+.006,.36,v.length>5?.096:.133,gn),(S||t.housing==="mech")&&o(fe,b,0,X-.009,V+.084,.038)}for(let C of[-1,1]){let b=C*O;if(!(_||t.housing==="water"||t.housing==="challenger"))if(h){a(gn,[[-y+.1,b-C*.15],[-y+.32,b],[y-.24,b],[y-.06,b-.16*C],[y-.07,b-.83*C],[y-.66,b-.21*C],[.44,b-.16*C],[0,b-.49*C],[-.43,b-.16*C],[-y+.78,b-.21*C],[-y+.1,b-.82*C]],0,0,X,.048,.009,0);for(let v=0;v<3;v++)r(pt,C*(y-.24-.128*v),-C*(O-.29),X+.061,.067,.39,.014,0,.68);for(let v=0;v<3;v++)r(ut,0,C*(O-.57-.1*v),X,.68-.13*v,.056,.03)}else if(g){r(ut,0,b-C*.072,X,k-.26,.095,.044),r(15156257,0,b-C*.136,X+.028,k-.31,.021,.025);for(let v=0;v<4;v++)r(t.chip==="7600"?14364951:ut,(v-1.5)*.084,C*(O-.332),X+.015,.031,.472,.027,0,-.55)}else if(p&&E>1)for(let v of[-y+.13,...E===3?[-D/2,D/2]:[0],y-.13]){let T=v<0?-1:1;a(fe,[[0,b],[T*-.8,b],[T*-.4,b-.226*C],[0,b-.67*C],[.122*T,b-.5*C]],v,0,X,.058);for(let q=0;q<4;q++)r(pt,v-T*(.085+.08*q),C*(O-.2),X+.079,.035,.23,.016,0,-.62*T*C)}else{for(let v=1;v<E;v++){let T=(v-E/2)*D;a(u?ut:Q,[[-.55,b],[.51,b],[.26,b-C*.4],[0,b-C*.79],[-.23,b-C*.4]],T,0,X,.035);for(let q=0;q<4;q++)r(pt,T,b-C*(.18+q*.102),X+.048,.54-.106*q,.022,.015)}for(let v of[-1,1]){a(f?ut:yi,[[y*v-.14*v,b],[v*(y-.94),b],[v*(y-.54),b-C*.27],[v*(y-.07),b-C*.78],[v*y,b-C*.52]],0,0,X,.041);for(let T=0;T<4;T++)r(pt,v*(y-.16-.061*T),C*(O-.33),X+.057,.023,.34,.015,0,C*v*.69)}}}if(f)a(ut,[[y-1.89,O],[y-1.72,O+.156],[y-.31,O+.156],[y-.14,O]],0,0,X-.29,.25),r(t.housing==="tuf30"?16751138:13667116,y-1,O+.103,X-.018,1.37,.036,.03),l("TUF GAMING",0,O-.104,X+.088,1.04,.17,gn);else if(u)for(let C of[-1,1])r(wt,C*.24,C*.91,X+.06,.024,1.05,.022,0,.54),r(ut,C*(y-.24),C*.918,X+.06,.34,.154,.018,0,.52);let ce=t.housing,_e=13443121,Te=7723770,me=t.snow?12371148:ce==="kfa2"?10066851:ut;if(_){let C=t.chip.startsWith("2")?gn:t.chip.startsWith("5")?wt:11116173;for(let b of[-1,1])if(r(C,0,b*(O-.057),X,k-.19,.135,.11,.046),r(C,b*(y-.065),0,X,.131,R-.18,.11,.045),!x)for(let v=0;v<2;v++){let T=v?-1:1;r(C,b*.6,T*O*.46,X+.018,.136,1.79,.124,.046,-b*T*.78),U||r(C,b*.6,T*O*.46,-.57,.14,1.8,.121,.043,-b*T*.78)}for(let b=0;b<18;b++)for(let v of[-1,1]){let T=(b-8.5)*.11;r(ut,v*(y-.206),T,X-.008,.257,.027,.014)}if(x)r(wt,0,0,X+.018,.85,R-.15,.063,.029),l("RTX",0,.156,X+.059,.6,.26,pt),l(t.chip,0,-.17,X+.059,.65,.178,pt);else{for(let b=0;b<67;b++){let v=(b-33)*.036;for(let T of[-1,1]){let q=Math.max(.012,O-.13-Math.abs(v));r(ut,v,T*(O-.1-q/2),X-.011,.012,q,.017)}}U&&l("RTX "+t.chip,Z[0],0,X+.02,1.4,.242,wt)}}else if(ce==="water"){let C=E?-.94:0;r(ut,C,0,X,1.59,1.59,.18,.08);for(let b=0;b<36;b++)r(b%3?Z0:Fo,C-.69+b*.039,0,X+.103,.021,1.41,.03);s(pt,C,0,X+.152,.615,.141),o(Te,C,0,X+.22,.59,.024),l(t.maker.toUpperCase(),C,0,X+.235,.94,.171,gn);for(let b of[-1,1])n(new Dt(.123,.123,.33,16),wt,C+b*.23,O+.061,.066),n(new Dt(.097,.097,.18,16),pt,C+b*.23,O+.254,.066)}else if(ce==="rock")for(let C of[-1,1])for(let b=0;b<64;b++){let v=(b-31.5)*(k-.34)/64,T=[2652886,4535719,9753599,6116766,1279676,12627455],q=Math.min(...Z.map(Y=>Math.abs(Y-v))),re=Math.min(.57,O-Math.sqrt(Math.max(0,(V+.12)**2-q**2)));a(T[(b*5+Math.floor(b/7))%6],[[-.055,0],[.055,0],[.026,C*re]],v,-C*(O-.03),X,.015+.009*(b%4),.002)}else if(ce==="strix"||ce==="astral"){for(let C of[-1,1]){for(let b=0;b<15;b++){let v=.076*b;r(ce==="astral"?wt:C>0?3168189:_e,C*(1.93-v),C*(O-.15),X+.082,.042,.28,.022,0,-.78)}r(wt,C*(y-.07),0,X,.1,R-.32,.124,.032)}for(let C=0;C<38;C++)r(new Fe().setHSL(C/47,.94,.61),y+.024,-O+.2+C*(R-.4)/38,.1,.041,.061,.64);if(ce==="astral"){let C=Mc(t,.78);C.rotateY(Math.PI),e.push({geometry:C,origin:[y-1.11,0,-.659],speed:-1,type:"fan"}),s(pt,y-1.11,0,-.585,.948,.038,60),o(wt,y-1.11,0,-.674,.84,.025)}l(ce==="astral"?"ROG ASTRAL":"ROG STRIX",-1.91,O-.125,X+.097,1.33,.183,gn)}else if(ce==="nitro"||ce==="sapphire"||ce==="amd"){for(let C of[-1,1]){r(ce==="amd"?_e:Te,0,O*C,X-.034,k-.43,.047,.07);for(let b=0;b<26;b++)r(me,C*(y-.086),-.94+.074*b,X,.116,.032,.032)}l(ce==="amd"?"RADEON":"SAPPHIRE",0,O-.117,X+.103,1.08,.14,gn)}else if(ce==="challenger"&&E===2)for(let C of[-1,1]){let b=C*(O-.01);a(pt,[[-.912,b],[0,b-.42*C],[.813,b],[.45,b],[0,b-.17*C],[-.52,b]],0,0,X+.018,.062),a(ut,[[-.91,b],[0,b-.41*C],[-.41,b]],0,0,X+.088,.016,.005,0);for(let v of[-1,1])a(yi,[[y*v,.54*C],[y*v,C*1.14],[v*(y-.21),b],[v*(y-.82),b],[v*(y-.42),C*1.02]],0,0,X+.02,.091),c(v*(y-.126),C*.82,X+.116)}else if(ce==="legend"||ce==="asrock")for(let C of[-1,1])for(let b=0;b<8;b++)r(b%3?me:ce==="challenger"?15773490:Te,C*(.52+b*.113),C*(O-.127),X+.082,.074,.283,.032,0,-.44);else if(ce==="msi"||ce==="aorus"||ce==="gigabyte")for(let C of[-1,1])for(let b=0;b<3;b++)r([15544724,16750642,7457020][b],C*(.87+.164*b),C*(O-.128),X+.102,.066,.329,.037,0,-.728);else if(ce==="palit"||ce==="kfa2")for(let C of[-1,1])for(let b=0;b<10;b++)r(me,C*(y-.115),-.72+.16*b,X,.132,.065,.037,0,.39);if(!_){for(let C of[-1,1]){for(let b=0;b<18;b++){let v=(b-9)*.157;r(b%2?ut:yi,v,C*.761,-.542,.099,.022,.012),r(ut,v+.051,C*.792,-.54,.011,.078,.012,0,-.52*C)}for(let b of[-y+.33,y-.33])s(pt,b,C*.82,-.549,.068,.025,12),s(wt,b,C*.82,-.563,.041,.018,8),r(pt,b,C*.82,-.574,.052,.009,.006,0,.785)}t.line&&l(t.maker.toUpperCase()+"   /   "+t.gb+" GB",0,-.957,-.56,1.71,.143,gn,"back")}!_&&t.line&&l(t.line.toUpperCase().slice(0,20),0,-O+.122,X+.114,1.31,.123,t.snow?pt:gn);for(let C=0;C<12;C++)r(pt,y-1+C*.076,0,-.539,.048,1.55,.026,0,-.32);if(!_){for(let C of[-1,1])for(let b of[-1,1])s(wt,-.68+C*.51,b*.51,-.548,.067,.028,12);r(ut,-.68,0,-.54,.87,.88,.036,.025),r(pt,-.68,0,-.565,.695,.695,.028);for(let C=0;C<4;C++)for(let b=0;b<6;b++)r(U2(b),-1+b*.123,-.25+C*.156,-.584,.052,.1,.018);l(d+" "+t.chip,-.53,.91,-.55,2.54,.21,gn,"back")}r(yi,-.52,O+.008,.025,3.15,.053,.462),l(h?"JETSTREAM   /   PALIT":d,-.52,O+.039,.025,2.36,.29,gn,"top")}function U2(i){return i%2?ut:wt}var lt=1053205,Vt=2369321,jt=5527643,Xt=10068910,Gs=13225424,Os=16119804,Sn=14001742;function Ti(i,e){let t=new at;return t.setAttribute("position",new Ke(i,3)),t.setIndex(e),t.computeVertexNormals(),t}var Mi=Ti([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],[0,1,2,0,2,3]),K0=Ti([-.5,-.5,.5,.5,-.5,.5,.5,.5,.5,-.5,.5,.5,-.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5,-.5,.5,-.5,.5,-.5,.5,.5,-.5,-.5,.5,.5,-.5,.5,.5,.5],[0,1,2,0,2,3,4,6,5,4,7,6,8,9,10,8,10,11]),Ac=[.106,-.0255,0,.894,-.0255,0,.894,.0255,0,.106,.0255,0,1.106,-.0255,0,1.894,-.0255,0,1.894,.0255,0,1.106,.0255,0,2.106,-.0255,0,2.894,-.0255,0,2.894,.0255,0,2.106,.0255,0,3.106,-.0255,0,3.894,-.0255,0,3.894,.0255,0,3.106,.0255,0,4.106,-.0255,0,4.894,-.0255,0,4.894,.0255,0,4.106,.0255,0,5.106,-.0255,0,5.894,-.0255,0,5.894,.0255,0,5.106,.0255,0,6.106,-.0255,0,6.894,-.0255,0,6.894,.0255,0,6.106,.0255,0,7.106,-.0255,0,7.894,-.0255,0,7.894,.0255,0,7.106,.0255,0],Ec=[0,2,1,0,3,2,4,6,5,4,7,6,8,10,9,8,11,10,12,14,13,12,15,14,16,18,17,16,19,18,20,22,21,20,23,22],Rc=[...Ec,24,26,25,24,27,26],B2=[...Rc,28,30,29,28,31,30],$0=[-.0105,-.0105,0,.0105,-.0105,0,.0105,.0105,0,-.0105,.0105,0,.0275,-.0105,0,.0485,-.0105,0,.0485,.0105,0,.0275,.0105,0,.0655,-.0105,0,.0865,-.0105,0,.0865,.0105,0,.0655,.0105,0,.1035,-.0105,0,.1245,-.0105,0,.1245,.0105,0,.1035,.0105,0,.1415,-.0105,0,.1625,-.0105,0,.1625,.0105,0,.1415,.0105,0,.1795,-.0105,0,.2005,-.0105,0,.2005,.0105,0,.1795,.0105,0,.2175,-.0105,0,.2385,-.0105,0,.2385,.0105,0,.2175,.0105,0],P2=Ti($0.slice(0,72),Ec).rotateX(Math.PI),bc=Ti($0,Rc).rotateX(Math.PI),k2=Ti([-.014,-.014,-.052,.014,-.014,-.052,.014,.014,-.052,-.014,.014,-.052,-.01,-.01,-.242,.01,-.01,-.242,.01,.01,-.242,-.01,.01,-.242,-.01,-.01,-.242,.01,-.01,-.242,.01,.01,-.242,-.01,.01,-.242],[0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0,8,10,9,8,11,10]);function j0(i,e){let{part:t,poly:n,box:s,label:r,disc:a}=i,o=e.socket==="AM4",c=e.socket==="AM5",l=e.socket==="1700",h=!o&&!c,f=l?1.95:1.67;s(1066809,0,0,0,3.34,2*f,.108,.031),s(1260848,0,0,.053,3.27,f*2-.073,.012),n(Sn,[[-1.6,-f+.06],[-1.41,-f+.06],[-1.6,-f+.25]],0,0,.064,.006,0);let u=Mi.clone().scale(.044,.035,1),p=Mi.clone().scale(.044,.054,1);for(let m of[-1,1]){for(let d=0;d<31;d++){let E=(d-15)*.096;d*7%11<6&&t(u,Sn,E,m*(f-.08),.07),d%3===0&&t(p,Sn,m*1.6,E,.069)}if(h||c)for(let d of l?[-1.33,1.33]:[.89])a(lt,m*1.64,d,.061,.071,.013,16)}if(c){n(Xt,[[-1.48,-.41],[-1.48,.41],[-1.05,.41],[-1.05,1.02],[-1.48,1.02],[-1.48,1.48],[-1.02,1.48],[-1.02,1.05],[-.41,1.05],[-.41,1.48],[.41,1.48],[.41,1.05],[1.02,1.05],[1.02,1.48],[1.48,1.48],[1.48,1.02],[1.05,1.02],[1.05,.41],[1.48,.41],[1.48,-.41],[1.05,-.41],[1.05,-1.02],[1.48,-1.02],[1.48,-1.48],[1.02,-1.48],[1.02,-1.05],[.41,-1.05],[.41,-1.48],[-.41,-1.48],[-.41,-1.05],[-1.02,-1.05],[-1.02,-1.48],[-1.48,-1.48],[-1.48,-1.02],[-1.05,-1.02],[-1.05,-.41]],0,0,.09,.181,.019);for(let d of[-1,1])for(let E of[-1,1])for(let _=0;_<4;_++){let x=(.53+.12*_)*d;s(Sn,x,1.28*E,.09,.072,.149,.046),s(Xt,1.28*E,x,.09,.149,.072,.046)}}else{let m=h?1.43:1.5;if(s(lt,0,0,.099,2*m,2*f-.35,.081,.05),s(Xt,0,0,.155,2*m,2*f-.37,.16,.066),h)for(let d of[-1,1]){s(jt,d*1.33,0,.221,.192,1.25,.04,.019),s(Gs,d*1.34,0,.25,.165,1.15,.019,.008);for(let E of[-1,1])s(Gs,d*1.26,E*(f-.52),.25,.27,.54,.11,.047)}s(Gs,0,0,.25,h?2.45:2.87,2*f-.46,.115,.063),l||a(jt,1.045,1.193,.312,.045,.009,18)}if(o)for(let m=0;m<38;m++)for(let d=0;d<38;d++)m>=13&&m<25&&d>=13&&d<25||t(k2,Sn,(m-18.5)*3.11/38,(d-18.5)*3.12/38);else{let m=3.11/(c?44:l?40:36),d=l?46:c?44:36,E=Ti(Ac.slice(0,72),Ec).scale(m,1,1),_=Ti(Ac.slice(0,84),Rc).scale(m,1,1),x=Ti(Ac,B2).scale(m,1,1),U=c?_:E,P=c||l?_:E,D=c?x:P;for(let k=0;k<d;k++){let R=k-(d-1)/2,y=R*(2*f-.22)/d;for(let O of[-1,1]){let V=O<0?Math.PI:0;Math.abs(R)>(c?7:6)&&t(U,Sn,0,y,-.0665,0,0,V),t(P,Sn,O*(c?7:6)*m,y,-.0665,0,0,V),t(D,Sn,O*(c?14:l?13:12)*m,y,-.0665,0,0,V)}}}let g=Mi.clone().scale(.042,.062,1).rotateX(Math.PI);for(let m=-3;m<=3;m++)for(let d=-4;d<=4;d++)(m+d)%3!==0&&(s(Xt,m*.117,d*.1,-.078,.08,.062,.047),t(g,Vt,m*.117,d*.1,-.109));let S=c?.296:.311;h?(r("INTEL\xAE CORE\u2122 "+e.code.slice(0,2).toUpperCase(),0,.555,S,1.94,.232,jt),r(e.code,0,.216,S,1.38,.228,jt),r("LGA "+e.socket,0,-.116,S,.97,.135,jt),r("INTEL",0,-.81,S,.68,.13,jt)):(r("AMD",0,.706,S,.73,.265,jt),r("RYZEN",0,.18,S,c?1.88:2.35,.476,jt),r("AMD Ryzen "+e.code,0,-.36,S,1.76,.165,jt),r("SOCKET "+e.socket,0,-.72,S,.72,.088,jt))}function Q0(i,e){let{part:t,box:n,disc:s,ring:r,screw:a,label:o}=i;if(e.id==="beast"){n(lt,0,0,0,5.83,1.36,.1,.041);for(let l of[-1,1]){n(Vt,0,.126,.112*l,5.9,1.171,.15,.057);for(let h=0;h<7;h++)n(jt,l*(1.84+h*.138),.58,.19*l,.044,.22,.031,0,-.57);for(let h=0;h<5;h++)n(lt,l*1.92,-.398+h*.069,.197*l,1.77,.027,.02);n(lt,l*2.9,.13,.01,.17,.14,.402)}let c=K0.clone().scale(.186,.028,.12).rotateZ(-Math.PI/2);for(let l=0;l<144;l++)l!==67&&t(c,Sn,(l-71.5)*.0395,-.5875);for(let l=0;l<4;l++)n(l%2?lt:jt,.05+l*.13,.09,.207,.074,1.33,.038,0,.68);o("FURY",-1.29,.047,.212,1.677,.45,Gs),o("KINGSTON",-1.64,.39,.212,.896,.106,Xt),o("BEAST",1.82,.066,.213,1.027,.179,Gs),o("DDR4",2.52,.451,.215,.47,.108,Os)}else if(e.id==="nv3"){n(1460106,0,0,0,6.1,1.677,.073,.02);let c=K0.clone().scale(.229,.038,.083);for(let f=0;f<29;f++)f!==4&&f!==5&&t(c,Sn,2.947,(f-14)*.054);r(Sn,-2.974,0,.04,.18,.035),s(lt,-2.98,0,.04,.155,.03);for(let f=0;f<7;f++)for(let u of[-1,1])n(Xt,2.697,u*(.156+f*.09),.056,.123,.052,.04);for(let f=0;f<4;f++)n(lt,-1.998+f*1.279,0,.093,1.16,1.27,.14,.024);n(Os,-.066,0,.17,5.19,1.383,.023,.01),n(1394822,-.066,.564,.19,5.18,.231,.01),o("Kingston",-1.83,.56,.201,1.261,.184,Os),o("NV3",-1.94,.081,.21,1.09,.39,lt),o("PCIe 4.0   NVMe   M.2",-.24,.085,.21,1.85,.173,lt),o("CE    FCC    RoHS",1.43,-.445,.21,1.63,.197,lt);let l=Mi.clone().scale(.012,.257,1),h=Mi.clone().scale(.031,.257,1);for(let f=0;f<76;f++)t(f%3?l:h,lt,-2.408+f*.037,-.423,.201)}else if(e.id==="a400"){n(Vt,0,0,0,4.75,3.31,.32,.096),n(Xt,0,0,.158,4.686,3.24,.03,.013),n(4342595,0,0,.178,4.627,3.18,.025,.013);for(let c of[-1.77,1.77])for(let l of[-1.37,1.37])s(lt,c,l,.203,.166,.035),a(c,l,.228);o("Kingston",.656,-.118,.203,2.72,.66,lt),o("A400",-1.481,-.159,.205,.935,.342,Vt),n(lt,0,0,-.17,3.33,2.2,.03),o("Kingston   SATA  6Gb/s",0,0,-.193,2.86,.24,Gs,"back")}else if(e.id==="barracuda"){n(Vt,0,0,0,3.32,4.65,.65,.128),n(Xt,0,0,.326,3.31,4.62,.121,.057),n(Os,0,.019,.394,3.07,4.13,.027,.012),n(6729524,0,1.46,.414,3.04,1.16,.025),s(lt,0,.624,.433,1.16,.036,80),o("Seagate",0,1.827,.457,1.29,.275,Os),o("BARRACUDA",0,.73,.458,2.11,.29,Os),o("COMPUTE",0,.251,.457,1.11,.17,9689426),o("SATA     6 Gb/s",0,-.94,.446,1.899,.234,Vt);let c=Mi.clone().scale(.012,.359,1),l=Mi.clone().scale(.033,.359,1);for(let h=0;h<60;h++)t(h%4?c:l,lt,-1.29+h*.043,-1.55,.441);for(let h of[-1,1])for(let f of[-1,1])a(1.48*h,2.13*f,.417);n(1396801,0,-.9,-.35,3.1,2.6,.083,.05);for(let h=0;h<3;h++)n(Vt,h-.89,-1.03,-.43,.57,.566,.09)}else{n(1645341,0,0,0,3.93,3.93,.074,.034);let c=Mi.clone().scale(.006,3.77,1);for(let l=0;l<76;l++)t(c,l%5?Vt:jt,-1.781+l*.047,0,.043);for(let l of[-1.36,-.79,.02])for(let h=0;h<7;h++)n(Xt,l+h*.074,1.79,.113,.055,.164,.145),n(lt,l+h*.074,1.541,.123,.058,.162,.148);n(jt,-.313,.715,.111,1.104,1.104,.152),n(lt,-.313,.715,.189,.504,.504,.016);for(let l=-13;l<=13;l++){let h=.715+l*.038;t(bc,Vt,-.807,h,.196),t(bc,Vt,-.047,h,.196),!(Math.abs(l)<7)&&(t(bc,Vt,-.541,h,.196),t(P2,Vt,-.275,h,.196))}for(let l of[-1,1]){n(lt,-.313,.715+l*.699,.166,1.361,.171,.23,.022);for(let h of[-.837,.21])a(h,.715+l*.699,.282)}for(let l=0;l<4;l++){n(Vt,.745+l*.205,.773,.157,.157,2.13,.223),n(lt,.745+l*.205,.773,.271,.063,2.03,.024);for(let h of[-1,1])n(Xt,.745+l*.205,.773+h*1.062,.236,.13,.132,.127)}for(let l=0;l<6;l++)n(Xt,-1.787,1.666-l*.435,.272,.375,.372,.451,.014),n(lt,-1.981,1.666-l*.435,.27,.021,.254,.278);for(let l=0;l<13;l++)n(Vt,-1.233,.107+l*.123,.259,.499,.088,.413);n(Vt,1.08,-1.01,.176,.914,.742,.229,.03),o("msi",1.08,-1.01,.302,.67,.26,Xt),n(Xt,-.411,-.713,.167,2.24,.183,.21),n(lt,-.411,-.713,.271,2.112,.058,.027),n(Vt,-.637,-.359,.14,1.68,.383,.18,.032),o("M.2 SHIELD",-.637,-.359,.24,1.178,.123,Xt);for(let l=0;l<2;l++)n(lt,-1.243,-1.172-l*.393,.149,.614,.161,.207);s(Xt,-.517,-1.322,.108,.208,.122);for(let l=0;l<24;l++)for(let h=0;h<2;h++)n(Sn,-1.681+l*.137,-1.86+h*.07,.106,.031,.034,.127);for(let l=0;l<12;l++)for(let h=0;h<2;h++)n(lt,1.655+h*.115,1.31-l*.106,.21,.103,.096,.313);for(let l=0;l<4;l++)n(lt,1.777,-.7-l*.239,.162,.282,.206,.229);for(let l of[-1.79,.487,1.8])for(let h of[-1.611,1.831])r(Xt,l,h,.064,.052,.013,14)}}var Qi={swept11:[.166,-.006,-.014,.168,.001,.006,.167,.022,.043,.158,.056,.076,.147,.084,.074,.144,.088,.056,.268,-.007,-.014,.27,.001,.005,.268,.037,.042,.254,.087,.072,.233,.132,.07,.228,.139,.051,.449,.021,-.014,.45,.032,.005,.443,.093,.04,.418,.171,.066,.384,.235,.06,.378,.243,.042,.609,.108,-.014,.609,.119,.005,.585,.207,.036,.537,.304,.06,.481,.384,.051,.469,.391,.034,.708,.21,-.014,.705,.222,.005,.669,.311,.034,.602,.414,.057,.527,.492,.044,.515,.499,.027,.732,.299,-.014,.731,.313,.004,.7,.404,.032,.619,.502,.052,.523,.558,.04,.503,.556,.024,.743,.326,-.013,.738,.344,.004,.69,.428,.032,.609,.518,.051,.51,.565,.039,.483,.565,.023],swept9:[.161,-.012,-.012,.164,-.003,.006,.162,.024,.048,.151,.064,.077,.134,.096,.073,.131,.101,.057,.262,-.016,-.012,.264,-.005,.006,.261,.044,.047,.244,.102,.074,.218,.156,.07,.212,.163,.052,.448,.005,-.012,.449,.018,.006,.44,.098,.045,.408,.191,.068,.361,.269,.061,.351,.279,.043,.617,.073,-.012,.617,.09,.006,.591,.202,.042,.532,.325,.064,.457,.426,.051,.443,.431,.034,.716,.169,-.012,.714,.186,.005,.675,.308,.04,.596,.435,.06,.491,.528,.047,.472,.533,.028,.743,.267,-.012,.742,.286,.005,.707,.392,.039,.605,.513,.057,.481,.591,.044,.462,.592,.024,.753,.293,-.012,.747,.316,.005,.693,.42,.039,.593,.531,.056,.462,.609,.042,.431,.601,.022],swept14:[.168,-.002,-.014,.169,.003,.007,.168,.019,.04,.163,.042,.072,.154,.066,.068,.152,.07,.053,.269,.002,-.014,.27,.008,.007,.268,.035,.038,.26,.074,.068,.247,.104,.066,.244,.11,.048,.448,.032,-.014,.449,.042,.006,.441,.091,.036,.424,.151,.061,.404,.197,.059,.4,.205,.042,.606,.123,-.014,.606,.133,.005,.585,.195,.034,.549,.271,.059,.504,.341,.05,.496,.347,.031,.693,.224,-.014,.691,.236,.005,.66,.306,.032,.608,.389,.054,.551,.454,.045,.541,.461,.027,.711,.329,-.014,.709,.343,.004,.688,.408,.031,.622,.48,.05,.55,.523,.04,.532,.526,.023,.718,.362,-.014,.712,.377,.004,.674,.433,.031,.609,.5,.049,.535,.535,.04,.513,.536,.022],faces:[0,6,1,1,6,7,1,7,2,2,7,8,2,8,9,2,9,3,3,9,10,3,10,4,4,10,11,4,11,5,6,12,7,7,12,13,7,13,8,8,13,14,8,14,9,9,14,15,9,15,16,9,16,10,10,16,17,10,17,11,12,18,13,13,18,19,13,19,14,14,19,20,14,20,15,15,20,21,15,21,16,16,21,22,16,22,23,16,23,17,18,24,19,19,24,25,19,25,20,20,25,26,20,26,21,21,26,27,21,27,22,22,27,28,22,28,23,23,28,29,24,30,25,25,30,31,25,31,26,26,31,32,26,32,27,27,32,33,27,33,28,28,33,34,28,34,29,29,34,35,30,36,31,31,36,37,31,37,32,32,37,38,32,38,33,33,38,39,33,39,34,34,39,40,34,40,35,35,40,41]};var Ns={etching:{positions:[.988,0,0,1.012,0,0,.969,.193,0,.993,.197,0,.913,.378,0,.935,.387,0,.821,.549,0,.841,.562,0,.699,.699,0,.716,.716,0,.549,.821,0,.562,.841,0,.378,.913,0,.387,.935,0,.193,.969,0,.197,.993,0,0,.988,0,0,1.012,0,-.193,.969,0,-.197,.993,0,-.378,.913,0,-.387,.935,0,-.549,.821,0,-.562,.841,0,-.699,.699,0,-.716,.716,0,-.821,.549,0,-.841,.562,0,-.913,.378,0,-.935,.387,0,-.969,.193,0,-.993,.197,0,-.988,0,0,-1.012,0,0,-.969,-.193,0,-.993,-.197,0,-.913,-.378,0,-.935,-.387,0,-.821,-.549,0,-.841,-.562,0,-.699,-.699,0,-.716,-.716,0,-.549,-.821,0,-.562,-.841,0,-.378,-.913,0,-.387,-.935,0,-.193,-.969,0,-.197,-.993,0,0,-.988,0,0,-1.012,0,.193,-.969,0,.197,-.993,0,.378,-.913,0,.387,-.935,0,.549,-.821,0,.562,-.841,0,.699,-.699,0,.716,-.716,0,.821,-.549,0,.841,-.562,0,.913,-.378,0,.935,-.387,0,.969,-.193,0,.993,-.197,0],faces:[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,20,21,23,20,23,22,22,23,25,22,25,24,24,25,27,24,27,26,26,27,29,26,29,28,28,29,31,28,31,30,30,31,33,30,33,32,32,33,35,32,35,34,34,35,37,34,37,36,36,37,39,36,39,38,38,39,41,38,41,40,40,41,43,40,43,42,42,43,45,42,45,44,44,45,47,44,47,46,46,47,49,46,49,48,48,49,51,48,51,50,50,51,53,50,53,52,52,53,55,52,55,54,54,55,57,54,57,56,56,57,59,56,59,58,58,59,61,58,61,60,60,61,63,60,63,62,62,63,1,62,1,0]},pad:{positions:[-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],faces:[0,1,2,0,2,3]},finger:{positions:[-.5,.5,.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,.5,-.5,.5,-.5,-.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5],faces:[0,1,2,0,2,3,5,4,7,5,7,6,1,5,6,1,6,2]},washer:{positions:[-.048,0,0,-.034,-.034,0,0,-.048,0,.034,-.034,0,.048,0,0,.034,.034,0,0,.048,0,-.034,.034,0],faces:[0,1,7,1,2,7,2,6,7,2,3,6,3,5,6,3,4,5]},head:{positions:[-.034,0,0,-.024,-.024,0,0,-.034,0,.024,-.024,0,.034,0,0,.024,.024,0,0,.034,0,-.024,.024,0,-.027,0,.009,-.019,-.019,.009,0,-.027,.009,.019,-.019,.009,.027,0,.009,.019,.019,.009,0,.027,.009,-.019,.019,.009],faces:[0,1,9,0,9,8,1,2,10,1,10,9,2,3,11,2,11,10,3,4,12,3,12,11,4,5,13,4,13,12,5,6,14,5,14,13,6,7,15,6,15,14,7,0,8,7,8,15,8,9,15,9,10,15,10,14,15,10,11,14,11,13,14,11,12,13]}};function bi({positions:i,faces:e}){let t=new at;return t.setAttribute("position",new Ke(i,3)),t.setIndex(e),t.computeVertexNormals(),t}var N2=bi(Ns.pad),L2=bi(Ns.finger),D2=bi(Ns.etching),F2=bi(Ns.washer),V2=bi(Ns.head),X2=bi({positions:Qi.swept9,faces:Qi.faces}),z2=bi({positions:Qi.swept11,faces:Qi.faces}),H2=bi({positions:Qi.swept14,faces:Qi.faces}),Ls=Math.PI*2,Cn=395534,Ds=1189420,es=1120034,yt=3161424,Fs=1713203,ct=8755118,Lr=12636125,Ai=12879935,tf=14120263,Nn=2061250,ef=Nn,W2=16761189;function vi(i){let e=[];function t(u,p,g=0,S=0,m=0,d=0,E=0,_=0){let x=u.index?u.toNonIndexed():u;if(x.deleteAttribute("uv"),p!==null){let U=new Fe(p),P=new Float32Array(x.attributes.position.count*3);for(let D=0;D<P.length;D+=3)U.toArray(P,D);x.setAttribute("color",new Et(P,3))}x.rotateX(d),x.rotateY(E),x.rotateZ(_),x.translate(g,S,m),e.push(x)}let n=(u,p,g,S,m,d,E,_=0,x=0)=>t(_?new ks(m,d,E,1,_):new un(m,d,E),u,p,g,S,0,0,x),s=(u,p,g,S,m,d,E=36)=>t(new Dt(m,m,d,E),u,p,g,S,Math.PI/2),r=(u,p,g,S,m,d=.012,E=60)=>d<=.021*m&&S>0?t(D2.clone().scale(m,m,1),u,p,g,S+d):t(new vr(m,d,5,Math.min(E,m<.3?24:48)),u,p,g,S),a=(u,p,g,S,m,d,E=0,_=!1)=>t(N2.clone().scale(m,d,1),u,p,g,S,0,_?Math.PI:0,E),o=(u,p,g,S,m,d)=>t(L2.clone().scale(S,m,d),Ai,u,p,g);function c(u,p,g,S,m,d=.04,E=.01,_=0){let x=new Lt(p.map(([U,P])=>new ue(U,P)));t(new $n(x,{depth:d,bevelSegments:1,bevelSize:E,bevelThickness:E,bevelEnabled:E>0}),u,g,S,m,0,0,_)}function l(u,p,g){t(F2,Cn,u,p,g+.008),t(V2,ct,u,p,g+.009),a(es,u,p,g+.019,.039,.012,.65)}function h(u,p,g,S=1,m=!1){if(!i)return;let d=.31*S/100;t(i.clone().scale(d,d,1),Nn,u,p,g,0,m?Math.PI:0)}function f(){let u=Go(e);for(let p of e)p.dispose();return u}return{part:t,box:n,disc:s,ring:r,poly:c,screw:l,logo:h,finish:f,trace:a,contact:o}}function Tc(i=11){return(i===9?X2:i===14?H2:z2).clone()}function q2(){let{part:i,disc:e,ring:t,finish:n}=vi();for(let s=0;s<11;s++)i(Tc(),3425108,0,0,0,0,0,Ls*s/11);return e(Cn,0,0,.049,.227,.122),t(ct,0,0,.109,.211,.009,36),e(yt,0,0,.11,.193,.026),e(es,0,0,.125,.168,.006),n()}function Y2(i,e){let{box:t,disc:n,ring:s,poly:r,logo:a,screw:o}=i;t(yt,0,0,-.4,6.45,2.1,.155,.07),t(Ds,-.04,0,-.27,6.42,2.12,.087,.04),t(es,0,0,-.18,6.41,2.08,.13),t(Ds,-1.23,-1.115,-.28,3.21,.26,.067);for(let c=0;c<69;c++)c===11||c===12||i.contact(-2.8+.046*c,-1.164,-.28,.031,.147,.079);for(let c of[-.84,-.74,.81])t(tf,0,c,.011,6.45,.086,.13,.033);for(let c=0;c<118;c++)t(c%3?yt:ct,c*.054-3.15,0,-.008,.022,2.075,.373);for(let c of[-3.23,3.23])t(yt,c,0,.051,.09,2.02,.52,.042);t(ct,-3.33,-.065,.01,.067,2.42,.97,.019),t(Lr,-3.443,1.128,.01,.29,.061,.975,.02);for(let c=0;c<4;c++)t(Cn,-3.38,.647-c*.437,-.12,.074,.322,.16);for(let c=0;c<2;c++)t(ct,-3.33,-1.364,.315-c*.6,.063,.21,.23);t(1384236,0,0,.223,6.51,2.12,.112,.053);for(let c of[-1,1]){let l=c*1.024;t(ct,0,l,.33,6.39,.122,.292,.039),t(Fs,0,l+.004*c,.462,6.28,.082,.054,.023),t(c===1?Nn:ef,0,l+.004*c,.497,4.35,.013,.012),t(yt,0,l+.036*c,-.355,6.32,.081,.14,.026);for(let h=0;h<22;h++)i.trace(es,-2.98+h*.284,l*.84,-.492,.126,.27,-.49,!0);for(let h of[-3.142,-1.73,1.73,3.142])o(h,c*.901,.472);for(let h of[-1.045,1.045]){r(ct,[[-.56,c*.955],[-.275,c*.72],[-.07,c*.26],[.07,c*.26],[.275,c*.72],[.56,c*.955]],h,0,.29,.166,.019),r(yt,[[-.33,c*.943],[0,c*.434],[.33,c*.943]],h,0,.474,.01,.003);for(let f=0;f<4;f++)i.trace(Cn,h,c*(.91-.081*f),.497,.47-.092*f,.037)}for(let h of[-1,1]){r(yt,[[3.241*h,.97*c],[2.685*h,.97*c],[3.177*h,.385*c],[3.241*h,.385*c]],0,0,.285,.169,.018);for(let f=0;f<4;f++)t(f===0?Nn:ct,h*(2.94+f*.081),c*.761,.481,.024,.302,.017,0,-h*c*.552)}}t(yt,2.135,1.067,-.124,.68,.125,.38,.025);for(let c=0;c<6;c++)for(let l=0;l<2;l++)t(Cn,1.88+c*.1,1.114,-.208+l*.149,.066,.048,.093);for(let c=0;c<3;c++){let l=(c-1)*2.093;n(Cn,l,0,.294,.995,.04,64);for(let h=-14;h<=14;h++)i.trace(2044224,l+h*.055,0,.3245,.014,Math.sqrt(.74-h*h*.003025)*2);s(yt,l,0,.384,.942,.078),s(Lr,l,0,.45,.966,.016),s(4681858,l,0,.419,.868,.023),s(c===1?Nn:ef,l,0,.44,.856,.009);for(let h=0;h<40;h++)i.trace(h%5===0?Nn:ct,l+Math.cos(h*Ls/40)*.918,Math.sin(h*Ls/40)*.918,.4695,.023,.009,h*Ls/40);a(l,0,.514,.91),e.push({geometry:q2(),origin:[l,0,.382],speed:c===1?-1:1,type:"fan"})}t(Fs,0,0,-.488,2.72,1.28,.084,.052),t(es,0,0,-.538,1.07,1.07,.08,.04),t(yt,0,0,-.595,.85,.85,.072,.062);for(let c of[-1.26,1.26])for(let l of[-.53,.53])n(ct,c,l,-.55,.064,.03);a(0,0,-.636,2.1,!0)}function nf(i,e,t,n,s,r,a){for(let o=0;o<s;o++){let c=e+o*r;i.box(Cn,c,t,n,r*.88,a,.105,.032),i.box(yt,c,t,n+.057,r*.24,.021,.011);for(let l=0;l<5;l++)for(let h of[-1,1])i.box(ct,c+(l-2)*r*.15,t+h*(a*.5+.016),n-.011,.036,.061,.037)}}function Z2(i){let{box:e,logo:t}=i;e(Ds,0,0,0,3.15,3.15,.188,.072),e(Cn,0,0,.123,2.815,2.815,.154,.088),e(ct,0,0,.229,2.708,2.708,.22,.115),e(Lr,0,0,.32,2.445,2.455,.132,.081),e(7705254,0,0,.388,2.18,2.18,.012,.005);for(let n=0;n<19;n++)for(let s=0;s<19;s++)(Math.abs(n-9)>4||Math.abs(s-9)>4)&&i.trace(Ai,(n-9)*.157,(s-9)*.157,-.1,.111,.111,0,!0);for(let n=0;n<22;n++)for(let s of[-1,1])e(n%5?Ai:Nn,s*1.48,(n-10.5)*.127,.106,.133,.066,.038),e(ct,(n-10.5)*.127,s*1.477,.106,.068,.134,.037);e(Fs,0,0,.412,1.17,1.17,.063,.029),t(0,0,.452,3.24);for(let n=0;n<12;n++)e(n%2?yt:Ai,-.918+n*.055,-.829,.41,.031,.205,.013)}function J2(i){for(let e of[-1,1]){let t=e*.717,n=-e*.401;i.box(Ds,0,t,n,5.63,1.15,.098,.035),i.box(Fs,0,t+.124,n,5.77,.985,.18,.09),i.box(ct,0,t+.55,n,5.28,.15,.23,.06),i.box(Nn,0,t+.622,n,5.024,.083,.167,.031),nf(i,-2.288,t+.046,n+.102,8,.65,.511);for(let s of[-1,1])i.box(yt,s*2.7,t+.108,n+.115,.21,.827,.139,.032,.24*s);for(let s=-49;s<=49;s++)s!==3&&i.contact(s*.055,t-.484,n,.037,.165,.119);i.box(yt,0,t+.042,n+.211,1.441,.67,.102,.049),i.logo(0,t+.042,n+.274,1.777)}}function K2(i){i.box(Ds,0,0,0,6.03,1.723,.12,.068);for(let e=0;e<27;e++)e!==5&&i.box(Ai,2.893,-.764+e*.058,0,.244,.041,.148);nf(i,-1.837,0,.131,3,1.178,1.216),i.box(yt,1.647,0,.127,1.023,1.023,.151,.073),i.logo(1.647,0,.21,2.08),i.ring(ct,-2.78,0,.054,.143,.033),i.disc(Cn,-2.78,0,.059,.127,.013);for(let e=0;e<13;e++)for(let t of[-1,1])i.box(e%3?ct:tf,1.002+e*.123,t*.699,.123,.064,.147,.083),i.box(e%2?Ai:yt,-2.451+e*.297,t*.782,.074,.216,.019,.012);for(let e=0;e<7;e++)i.box(e===1?Nn:ct,2.467,-.302+e*.098,.115,.249,.043,.066)}function $2(i,e){i.box(ct,0,0,-.23,4.42,3.01,.56,.14),i.box(es,0,0,.028,4.24,2.876,.197,.09);for(let n of[-2,0,2])for(let s of[-1.285,1.285])i.screw(n,s,.131);let t=vi();t.disc(Lr,0,0,0,1.261,.116,78);for(let n of[1.236,1.16,.975,.901,.72])t.ring(ct,0,0,.059,n,.006);t.disc(yt,0,0,.098,.428,.121),t.disc(ct,0,0,.171,.189,.06);for(let n=0;n<6;n++)t.screw(Math.sin(Ls*n/6)*.32,Math.cos(Ls*n/6)*.32,.163);e.push({geometry:t.finish(),origin:[-.71,0,.211],speed:1.75,type:"disk"}),i.box(yt,1.57,.607,.198,.78,1.299,.17,.082),i.poly(Lr,[[-.46,.11],[1.274,-.708],[1.839,-.43],[1.71,-.046],[1.352,-.197]],0,0,.469,.071),i.disc(Fs,1.44,-.432,.522,.223,.118),i.disc(ct,1.44,-.432,.59,.133,.084),i.box(W2,-.41,.11,.485,.148,.098,.083),i.logo(1.569,.746,.312,1.65)}function j2(i){i.box(Ds,0,0,0,3.97,3.32,.105,.071);for(let e=0;e<36;e++)i.trace(e%5?yt:Ai,-1.549+e*.078,.009,.066,.008,3.07);i.box(Cn,-.31,.662,.128,1.33,1.295,.133,.037),i.box(ct,-.31,.662,.218,1.115,1.061,.132,.027),i.box(Fs,-.31,.662,.302,.94,.883,.09,.052),i.logo(-.31,.662,.354,1.91);for(let e=0;e<4;e++)i.box(e%2?yt:ct,.691+e*.238,.574,.159,.131,1.789,.239),i.box(Cn,.691+e*.238,.574,.282,.039,1.69,.019),i.box(ct,-1.754,1.159-e*.712,.264,.467,.538,.401,.038);for(let e=0;e<3;e++)i.box(yt,-.213,-.402-e*.46,.162,2.058,.169,.221),i.box(e===0?Nn:es,-.213,-.402-e*.46,.275,1.943,.044,.026),i.disc(ct,1.669,.096+e*.547,.162,.126,.22,14);for(let e=0;e<8;e++)i.box(ct,-1.18,.095+e*.194,.151,.192,.141,.205),i.box(yt,1.326,-.662-e*.101,.128,.735,.066,.156);for(let e=0;e<14;e++)i.box(Ai,-1.145+e*.21,-1.532,.136,.076,.064,.159)}function sf(i,e,t){let n=vi(e),s=[],r=[];return n.label=(a,o,c,l,h,f,u,p="front",g=0,S=null)=>r.push({text:a,x:o,y:c,z:l,w:h,h:f,color:u,face:p,angle:g,rotor:S}),t?.kind===i?i==="gpu"?J0(n,s,t):i==="cpu"?j0(n,t):Q0(n,t):{gpu:Y2,cpu:Z2,ram:J2,ssd:K2,hdd:$2,mb:j2}[i](n,s),{parts:[{geometry:n.finish(),origin:[0,0,0],speed:0,type:"body"},...s],labels:r}}var Q2=Mt,Dr=class i extends Fi{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,a=new Tr(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(C,b){if(C.nodeType!==1)return;let v=x(C),T=!1,q=null;switch(C.nodeName){case"svg":b=g(C,b);break;case"style":r(C);break;case"g":b=g(C,b);break;case"path":b=g(C,b),C.hasAttribute("d")&&(q=s(C));break;case"rect":b=g(C,b),q=c(C);break;case"polygon":b=g(C,b),q=l(C);break;case"polyline":b=g(C,b),q=h(C);break;case"circle":b=g(C,b),q=f(C);break;case"ellipse":b=g(C,b),q=u(C);break;case"line":b=g(C,b),q=p(C);break;case"defs":T=!0;break;case"use":b=g(C,b);let j=(C.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),he=C.viewportElement.getElementById(j);he?n(he,b):console.warn("SVGLoader: 'use node' references non-existent node id: "+j);break;default:}q&&(b.fill!==void 0&&b.fill!=="none"&&q.color.setStyle(b.fill,Q2),P(q,_e),V.push(q),q.userData={node:C,style:b});let re=C.childNodes;for(let Y=0;Y<re.length;Y++){let j=re[Y];T&&j.nodeName!=="style"&&j.nodeName!=="defs"||n(j,b)}v&&(Q.pop(),Q.length>0?_e.copy(Q[Q.length-1]):_e.identity())}function s(C){let b=new En,v=new ue,T=new ue,q=new ue,re=!0,Y=!1,j=C.getAttribute("d");if(j===""||j==="none")return null;let he=j.match(/[a-df-z][^a-df-z]*/ig);for(let w=0,z=he.length;w<z;w++){let A=he[w],G=A.charAt(0),F=A.slice(1).trim();re===!0&&(Y=!0,re=!1);let L;switch(G){case"M":L=m(F);for(let I=0,ie=L.length;I<ie;I+=2)v.x=L[I+0],v.y=L[I+1],T.x=v.x,T.y=v.y,I===0?b.moveTo(v.x,v.y):b.lineTo(v.x,v.y),I===0&&q.copy(v);break;case"H":L=m(F);for(let I=0,ie=L.length;I<ie;I++)v.x=L[I],T.x=v.x,T.y=v.y,b.lineTo(v.x,v.y),I===0&&Y===!0&&q.copy(v);break;case"V":L=m(F);for(let I=0,ie=L.length;I<ie;I++)v.y=L[I],T.x=v.x,T.y=v.y,b.lineTo(v.x,v.y),I===0&&Y===!0&&q.copy(v);break;case"L":L=m(F);for(let I=0,ie=L.length;I<ie;I+=2)v.x=L[I+0],v.y=L[I+1],T.x=v.x,T.y=v.y,b.lineTo(v.x,v.y),I===0&&Y===!0&&q.copy(v);break;case"C":L=m(F);for(let I=0,ie=L.length;I<ie;I+=6)b.bezierCurveTo(L[I+0],L[I+1],L[I+2],L[I+3],L[I+4],L[I+5]),T.x=L[I+2],T.y=L[I+3],v.x=L[I+4],v.y=L[I+5],I===0&&Y===!0&&q.copy(v);break;case"S":L=m(F);for(let I=0,ie=L.length;I<ie;I+=4)b.bezierCurveTo(S(v.x,T.x),S(v.y,T.y),L[I+0],L[I+1],L[I+2],L[I+3]),T.x=L[I+0],T.y=L[I+1],v.x=L[I+2],v.y=L[I+3],I===0&&Y===!0&&q.copy(v);break;case"Q":L=m(F);for(let I=0,ie=L.length;I<ie;I+=4)b.quadraticCurveTo(L[I+0],L[I+1],L[I+2],L[I+3]),T.x=L[I+0],T.y=L[I+1],v.x=L[I+2],v.y=L[I+3],I===0&&Y===!0&&q.copy(v);break;case"T":L=m(F);for(let I=0,ie=L.length;I<ie;I+=2){let ge=S(v.x,T.x),Ie=S(v.y,T.y);b.quadraticCurveTo(ge,Ie,L[I+0],L[I+1]),T.x=ge,T.y=Ie,v.x=L[I+0],v.y=L[I+1],I===0&&Y===!0&&q.copy(v)}break;case"A":L=m(F,[3,4],7);for(let I=0,ie=L.length;I<ie;I+=7){if(L[I+5]==v.x&&L[I+6]==v.y)continue;let ge=v.clone();v.x=L[I+5],v.y=L[I+6],T.x=v.x,T.y=v.y,a(b,L[I],L[I+1],L[I+2],L[I+3],L[I+4],ge,v),I===0&&Y===!0&&q.copy(v)}break;case"m":L=m(F);for(let I=0,ie=L.length;I<ie;I+=2)v.x+=L[I+0],v.y+=L[I+1],T.x=v.x,T.y=v.y,I===0?b.moveTo(v.x,v.y):b.lineTo(v.x,v.y),I===0&&q.copy(v);break;case"h":L=m(F);for(let I=0,ie=L.length;I<ie;I++)v.x+=L[I],T.x=v.x,T.y=v.y,b.lineTo(v.x,v.y),I===0&&Y===!0&&q.copy(v);break;case"v":L=m(F);for(let I=0,ie=L.length;I<ie;I++)v.y+=L[I],T.x=v.x,T.y=v.y,b.lineTo(v.x,v.y),I===0&&Y===!0&&q.copy(v);break;case"l":L=m(F);for(let I=0,ie=L.length;I<ie;I+=2)v.x+=L[I+0],v.y+=L[I+1],T.x=v.x,T.y=v.y,b.lineTo(v.x,v.y),I===0&&Y===!0&&q.copy(v);break;case"c":L=m(F);for(let I=0,ie=L.length;I<ie;I+=6)b.bezierCurveTo(v.x+L[I+0],v.y+L[I+1],v.x+L[I+2],v.y+L[I+3],v.x+L[I+4],v.y+L[I+5]),T.x=v.x+L[I+2],T.y=v.y+L[I+3],v.x+=L[I+4],v.y+=L[I+5],I===0&&Y===!0&&q.copy(v);break;case"s":L=m(F);for(let I=0,ie=L.length;I<ie;I+=4)b.bezierCurveTo(S(v.x,T.x),S(v.y,T.y),v.x+L[I+0],v.y+L[I+1],v.x+L[I+2],v.y+L[I+3]),T.x=v.x+L[I+0],T.y=v.y+L[I+1],v.x+=L[I+2],v.y+=L[I+3],I===0&&Y===!0&&q.copy(v);break;case"q":L=m(F);for(let I=0,ie=L.length;I<ie;I+=4)b.quadraticCurveTo(v.x+L[I+0],v.y+L[I+1],v.x+L[I+2],v.y+L[I+3]),T.x=v.x+L[I+0],T.y=v.y+L[I+1],v.x+=L[I+2],v.y+=L[I+3],I===0&&Y===!0&&q.copy(v);break;case"t":L=m(F);for(let I=0,ie=L.length;I<ie;I+=2){let ge=S(v.x,T.x),Ie=S(v.y,T.y);b.quadraticCurveTo(ge,Ie,v.x+L[I+0],v.y+L[I+1]),T.x=ge,T.y=Ie,v.x=v.x+L[I+0],v.y=v.y+L[I+1],I===0&&Y===!0&&q.copy(v)}break;case"a":L=m(F,[3,4],7);for(let I=0,ie=L.length;I<ie;I+=7){if(L[I+5]==0&&L[I+6]==0)continue;let ge=v.clone();v.x+=L[I+5],v.y+=L[I+6],T.x=v.x,T.y=v.y,a(b,L[I],L[I+1],L[I+2],L[I+3],L[I+4],ge,v),I===0&&Y===!0&&q.copy(v)}break;case"Z":case"z":b.currentPath.autoClose=!0,b.currentPath.curves.length>0&&(v.copy(q),b.currentPath.currentPoint.copy(v),re=!0);break;default:console.warn(A)}Y=!1}return b}function r(C){if(!(!C.sheet||!C.sheet.cssRules||!C.sheet.cssRules.length))for(let b=0;b<C.sheet.cssRules.length;b++){let v=C.sheet.cssRules[b];if(v.type!==1)continue;let T=v.selectorText.split(/,/gm).filter(Boolean).map(q=>q.trim());for(let q=0;q<T.length;q++){let re=Object.fromEntries(Object.entries(v.style).filter(([,Y])=>Y!==""));X[T[q]]=Object.assign(X[T[q]]||{},re)}}}function a(C,b,v,T,q,re,Y,j){if(b==0||v==0){C.lineTo(j.x,j.y);return}T=T*Math.PI/180,b=Math.abs(b),v=Math.abs(v);let he=(Y.x-j.x)/2,w=(Y.y-j.y)/2,z=Math.cos(T)*he+Math.sin(T)*w,A=-Math.sin(T)*he+Math.cos(T)*w,G=b*b,F=v*v,L=z*z,I=A*A,ie=L/G+I/F;if(ie>1){let ye=Math.sqrt(ie);b=ye*b,v=ye*v,G=b*b,F=v*v}let ge=G*I+F*L,Ie=(G*F-ge)/ge,N=Math.sqrt(Math.max(0,Ie));q===re&&(N=-N);let M=N*b*A/v,ee=-N*v*z/b,se=Math.cos(T)*M-Math.sin(T)*ee+(Y.x+j.x)/2,pe=Math.sin(T)*M+Math.cos(T)*ee+(Y.y+j.y)/2,le=o(1,0,(z-M)/b,(A-ee)/v),Ue=o((z-M)/b,(A-ee)/v,(-z-M)/b,(-A-ee)/v)%(Math.PI*2);C.currentPath.absellipse(se,pe,b,v,le,le+Ue,re===0,T)}function o(C,b,v,T){let q=C*v+b*T,re=Math.sqrt(C*C+b*b)*Math.sqrt(v*v+T*T),Y=Math.acos(Math.max(-1,Math.min(1,q/re)));return C*T-b*v<0&&(Y=-Y),Y}function c(C){let b=_(C.getAttribute("x")||0),v=_(C.getAttribute("y")||0),T=_(C.getAttribute("rx")||C.getAttribute("ry")||0),q=_(C.getAttribute("ry")||C.getAttribute("rx")||0),re=_(C.getAttribute("width")),Y=_(C.getAttribute("height")),j=1-.551915024494,he=new En;return he.moveTo(b+T,v),he.lineTo(b+re-T,v),(T!==0||q!==0)&&he.bezierCurveTo(b+re-T*j,v,b+re,v+q*j,b+re,v+q),he.lineTo(b+re,v+Y-q),(T!==0||q!==0)&&he.bezierCurveTo(b+re,v+Y-q*j,b+re-T*j,v+Y,b+re-T,v+Y),he.lineTo(b+T,v+Y),(T!==0||q!==0)&&he.bezierCurveTo(b+T*j,v+Y,b,v+Y-q*j,b,v+Y-q),he.lineTo(b,v+q),(T!==0||q!==0)&&he.bezierCurveTo(b,v+q*j,b+T*j,v,b+T,v),he}function l(C){function b(re,Y,j){let he=_(Y),w=_(j);q===0?T.moveTo(he,w):T.lineTo(he,w),q++}let v=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,T=new En,q=0;return C.getAttribute("points").replace(v,b),T.currentPath.autoClose=!0,T}function h(C){function b(re,Y,j){let he=_(Y),w=_(j);q===0?T.moveTo(he,w):T.lineTo(he,w),q++}let v=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,T=new En,q=0;return C.getAttribute("points").replace(v,b),T.currentPath.autoClose=!1,T}function f(C){let b=_(C.getAttribute("cx")||0),v=_(C.getAttribute("cy")||0),T=_(C.getAttribute("r")||0),q=new $t;q.absarc(b,v,T,0,Math.PI*2);let re=new En;return re.subPaths.push(q),re}function u(C){let b=_(C.getAttribute("cx")||0),v=_(C.getAttribute("cy")||0),T=_(C.getAttribute("rx")||0),q=_(C.getAttribute("ry")||0),re=new $t;re.absellipse(b,v,T,q,0,Math.PI*2);let Y=new En;return Y.subPaths.push(re),Y}function p(C){let b=_(C.getAttribute("x1")||0),v=_(C.getAttribute("y1")||0),T=_(C.getAttribute("x2")||0),q=_(C.getAttribute("y2")||0),re=new En;return re.moveTo(b,v),re.lineTo(T,q),re.currentPath.autoClose=!1,re}function g(C,b){b=Object.assign({},b);let v={};if(C.hasAttribute("class")){let Y=C.getAttribute("class").split(/\s/).filter(Boolean).map(j=>j.trim());for(let j=0;j<Y.length;j++)v=Object.assign(v,X["."+Y[j]])}C.hasAttribute("id")&&(v=Object.assign(v,X["#"+C.getAttribute("id")]));function T(Y,j,he){he===void 0&&(he=function(z){return z.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),z}),C.hasAttribute(Y)&&(b[j]=he(C.getAttribute(Y))),v[Y]&&(b[j]=he(v[Y])),C.style&&C.style[Y]!==""&&(b[j]=he(C.style[Y]))}function q(Y){return Math.max(0,Math.min(1,_(Y)))}function re(Y){return Math.max(0,_(Y))}return T("fill","fill"),T("fill-opacity","fillOpacity",q),T("fill-rule","fillRule"),T("opacity","opacity",q),T("stroke","stroke"),T("stroke-opacity","strokeOpacity",q),T("stroke-width","strokeWidth",re),T("stroke-linejoin","strokeLineJoin"),T("stroke-linecap","strokeLineCap"),T("stroke-miterlimit","strokeMiterLimit",re),T("visibility","visibility"),b}function S(C,b){return C-(b-C)}function m(C,b,v){if(typeof C!="string")throw new TypeError("Invalid input: "+typeof C);let T={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},q=0,re=1,Y=2,j=3,he=q,w=!0,z="",A="",G=[];function F(ge,Ie,N){let M=new SyntaxError('Unexpected character "'+ge+'" at index '+Ie+".");throw M.partial=N,M}function L(){z!==""&&(A===""?G.push(Number(z)):G.push(Number(z)*Math.pow(10,Number(A)))),z="",A=""}let I,ie=C.length;for(let ge=0;ge<ie;ge++){if(I=C[ge],Array.isArray(b)&&b.includes(G.length%v)&&T.FLAGS.test(I)){he=re,z=I,L();continue}if(he===q){if(T.WHITESPACE.test(I))continue;if(T.DIGIT.test(I)||T.SIGN.test(I)){he=re,z=I;continue}if(T.POINT.test(I)){he=Y,z=I;continue}T.COMMA.test(I)&&(w&&F(I,ge,G),w=!0)}if(he===re){if(T.DIGIT.test(I)){z+=I;continue}if(T.POINT.test(I)){z+=I,he=Y;continue}if(T.EXP.test(I)){he=j;continue}T.SIGN.test(I)&&z.length===1&&T.SIGN.test(z[0])&&F(I,ge,G)}if(he===Y){if(T.DIGIT.test(I)){z+=I;continue}if(T.EXP.test(I)){he=j;continue}T.POINT.test(I)&&z[z.length-1]==="."&&F(I,ge,G)}if(he===j){if(T.DIGIT.test(I)){A+=I;continue}if(T.SIGN.test(I)){if(A===""){A+=I;continue}A.length===1&&T.SIGN.test(A)&&F(I,ge,G)}}T.WHITESPACE.test(I)?(L(),he=q,w=!1):T.COMMA.test(I)?(L(),he=q,w=!0):T.SIGN.test(I)?(L(),he=re,z=I):T.POINT.test(I)?(L(),he=Y,z=I):F(I,ge,G)}return L(),G}let d=["mm","cm","in","pt","pc","px"],E={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function _(C){let b="px";if(typeof C=="string"||C instanceof String)for(let T=0,q=d.length;T<q;T++){let re=d[T];if(C.endsWith(re)){b=re,C=C.substring(0,C.length-re.length);break}}let v;return b==="px"&&t.defaultUnit!=="px"?v=E.in[t.defaultUnit]/t.defaultDPI:(v=E[b][t.defaultUnit],v<0&&(v=E[b].in*t.defaultDPI)),v*parseFloat(C)}function x(C){if(!(C.hasAttribute("transform")||C.nodeName==="use"&&(C.hasAttribute("x")||C.hasAttribute("y"))))return null;let b=U(C);return Q.length>0&&b.premultiply(Q[Q.length-1]),_e.copy(b),Q.push(b),b}function U(C){let b=new Xe,v=Z;if(C.nodeName==="use"&&(C.hasAttribute("x")||C.hasAttribute("y"))){let T=_(C.getAttribute("x")),q=_(C.getAttribute("y"));b.translate(T,q)}if(C.hasAttribute("transform")){let T=C.getAttribute("transform").split(")");for(let q=T.length-1;q>=0;q--){let re=T[q].trim();if(re==="")continue;let Y=re.indexOf("("),j=re.length;if(Y>0&&Y<j){let he=re.slice(0,Y),w=m(re.slice(Y+1));switch(v.identity(),he){case"translate":if(w.length>=1){let z=w[0],A=0;w.length>=2&&(A=w[1]),v.translate(z,A)}break;case"rotate":if(w.length>=1){let z=0,A=0,G=0;z=w[0]*Math.PI/180,w.length>=3&&(A=w[1],G=w[2]),$.makeTranslation(-A,-G),K.makeRotation(z),H.multiplyMatrices(K,$),$.makeTranslation(A,G),v.multiplyMatrices($,H)}break;case"scale":if(w.length>=1){let z=w[0],A=z;w.length>=2&&(A=w[1]),v.scale(z,A)}break;case"skewX":w.length===1&&v.set(1,Math.tan(w[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":w.length===1&&v.set(1,0,0,Math.tan(w[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":w.length===6&&v.set(w[0],w[2],w[4],w[1],w[3],w[5],0,0,1);break}}b.premultiply(v)}}return b}function P(C,b){function v(Y){ce.set(Y.x,Y.y,1).applyMatrix3(b),Y.set(ce.x,ce.y)}function T(Y){let j=Y.xRadius,he=Y.yRadius,w=Math.cos(Y.aRotation),z=Math.sin(Y.aRotation),A=new W(j*w,j*z,0),G=new W(-he*z,he*w,0),F=A.applyMatrix3(b),L=G.applyMatrix3(b),I=Z.set(F.x,L.x,0,F.y,L.y,0,0,0,1),ie=$.copy(I).invert(),N=K.copy(ie).transpose().multiply(ie).elements,M=O(N[0],N[1],N[4]),ee=Math.sqrt(M.rt1),se=Math.sqrt(M.rt2);if(Y.xRadius=1/ee,Y.yRadius=1/se,Y.aRotation=Math.atan2(M.sn,M.cs),!((Y.aEndAngle-Y.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let le=$.set(ee,0,0,0,se,0,0,0,1),Ue=K.set(M.cs,M.sn,0,-M.sn,M.cs,0,0,0,1),ye=le.multiply(Ue).multiply(I),Be=Pe=>{let{x:Se,y:Ee}=new W(Math.cos(Pe),Math.sin(Pe),0).applyMatrix3(ye);return Math.atan2(Ee,Se)};Y.aStartAngle=Be(Y.aStartAngle),Y.aEndAngle=Be(Y.aEndAngle),D(b)&&(Y.aClockwise=!Y.aClockwise)}}function q(Y){let j=R(b),he=y(b);Y.xRadius*=j,Y.yRadius*=he;let w=j>Number.EPSILON?Math.atan2(b.elements[1],b.elements[0]):Math.atan2(-b.elements[3],b.elements[4]);Y.aRotation+=w,D(b)&&(Y.aStartAngle*=-1,Y.aEndAngle*=-1,Y.aClockwise=!Y.aClockwise)}let re=C.subPaths;for(let Y=0,j=re.length;Y<j;Y++){let w=re[Y].curves;for(let z=0;z<w.length;z++){let A=w[z];A.isLineCurve?(v(A.v1),v(A.v2)):A.isCubicBezierCurve?(v(A.v0),v(A.v1),v(A.v2),v(A.v3)):A.isQuadraticBezierCurve?(v(A.v0),v(A.v1),v(A.v2)):A.isEllipseCurve&&(fe.set(A.aX,A.aY),v(fe),A.aX=fe.x,A.aY=fe.y,k(b)?T(A):q(A))}}}function D(C){let b=C.elements;return b[0]*b[4]-b[1]*b[3]<0}function k(C){let b=C.elements,v=b[0]*b[3]+b[1]*b[4];if(v===0)return!1;let T=R(C),q=y(C);return Math.abs(v/(T*q))>Number.EPSILON}function R(C){let b=C.elements;return Math.sqrt(b[0]*b[0]+b[1]*b[1])}function y(C){let b=C.elements;return Math.sqrt(b[3]*b[3]+b[4]*b[4])}function O(C,b,v){let T,q,re,Y,j,he=C+v,w=C-v,z=Math.sqrt(w*w+4*b*b);return he>0?(T=.5*(he+z),j=1/T,q=C*j*v-b*j*b):he<0?q=.5*(he-z):(T=.5*z,q=-.5*z),w>0?re=w+z:re=w-z,Math.abs(re)>2*Math.abs(b)?(j=-2*b/re,Y=1/Math.sqrt(1+j*j),re=j*Y):Math.abs(b)===0?(re=1,Y=0):(j=-.5*re/b,re=1/Math.sqrt(1+j*j),Y=j*re),w>0&&(j=re,re=-Y,Y=j),{rt1:T,rt2:q,cs:re,sn:Y}}let V=[],X={},Q=[],Z=new Xe,$=new Xe,K=new Xe,H=new Xe,fe=new ue,ce=new W,_e=new Xe,Te=new DOMParser().parseFromString(e,"image/svg+xml");return n(Te.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:V,xml:Te.documentElement}}static createShapes(e){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:n.ORIGIN,t:0};function r(S,m,d,E){let _=S.x,x=m.x,U=d.x,P=E.x,D=S.y,k=m.y,R=d.y,y=E.y,O=(P-U)*(D-R)-(y-R)*(_-U),V=(x-_)*(D-R)-(k-D)*(_-U),X=(y-R)*(x-_)-(P-U)*(k-D),Q=O/X,Z=V/X;if(X===0&&O!==0||Q<=0||Q>=1||Z<0||Z>1)return null;if(O===0&&X===0){for(let $=0;$<2;$++)if(a($===0?d:E,S,m),s.loc==n.ORIGIN){let K=$===0?d:E;return{x:K.x,y:K.y,t:s.t}}else if(s.loc==n.BETWEEN){let K=+(_+s.t*(x-_)).toPrecision(10),H=+(D+s.t*(k-D)).toPrecision(10);return{x:K,y:H,t:s.t}}return null}else{for(let H=0;H<2;H++)if(a(H===0?d:E,S,m),s.loc==n.ORIGIN){let fe=H===0?d:E;return{x:fe.x,y:fe.y,t:s.t}}let $=+(_+Q*(x-_)).toPrecision(10),K=+(D+Q*(k-D)).toPrecision(10);return{x:$,y:K,t:Q}}}function a(S,m,d){let E=d.x-m.x,_=d.y-m.y,x=S.x-m.x,U=S.y-m.y,P=E*U-x*_;if(S.x===m.x&&S.y===m.y){s.loc=n.ORIGIN,s.t=0;return}if(S.x===d.x&&S.y===d.y){s.loc=n.DESTINATION,s.t=1;return}if(P<-Number.EPSILON){s.loc=n.LEFT;return}if(P>Number.EPSILON){s.loc=n.RIGHT;return}if(E*x<0||_*U<0){s.loc=n.BEHIND;return}if(Math.sqrt(E*E+_*_)<Math.sqrt(x*x+U*U)){s.loc=n.BEYOND;return}let D;E!==0?D=x/E:D=U/_,s.loc=n.BETWEEN,s.t=D}function o(S,m){let d=[],E=[];for(let _=1;_<S.length;_++){let x=S[_-1],U=S[_];for(let P=1;P<m.length;P++){let D=m[P-1],k=m[P],R=r(x,U,D,k);R!==null&&d.find(y=>y.t<=R.t+Number.EPSILON&&y.t>=R.t-Number.EPSILON)===void 0&&(d.push(R),E.push(new ue(R.x,R.y)))}}return E}function c(S,m,d){let E=new ue;m.getCenter(E);let _=[];return d.forEach(x=>{x.boundingBox.containsPoint(E)&&o(S,x.points).forEach(P=>{_.push({identifier:x.identifier,isCW:x.isCW,point:P})})}),_.sort((x,U)=>x.point.x-U.point.x),_}function l(S,m,d,E,_){(_==null||_==="")&&(_="nonzero");let x=new ue;S.boundingBox.getCenter(x);let U=[new ue(d,x.y),new ue(E,x.y)],P=c(U,S.boundingBox,m);P.sort((V,X)=>V.point.x-X.point.x);let D=[],k=[];P.forEach(V=>{V.identifier===S.identifier?D.push(V):k.push(V)});let R=D[0].point.x,y=[],O=0;for(;O<k.length&&k[O].point.x<R;)y.length>0&&y[y.length-1]===k[O].identifier?y.pop():y.push(k[O].identifier),O++;if(y.push(S.identifier),_==="evenodd"){let V=y.length%2===0,X=y[y.length-2];return{identifier:S.identifier,isHole:V,for:X}}else if(_==="nonzero"){let V=!0,X=null,Q=null;for(let Z=0;Z<y.length;Z++){let $=y[Z];V?(Q=m[$].isCW,V=!1,X=$):Q!==m[$].isCW&&(Q=m[$].isCW,V=!0)}return{identifier:S.identifier,isHole:V,for:X}}else console.warn('fill-rule: "'+_+'" is currently not implemented.')}let h=999999999,f=-999999999,u=e.subPaths.map(S=>{let m=S.getPoints(),d=-999999999,E=999999999,_=-999999999,x=999999999;for(let U=0;U<m.length;U++){let P=m[U];P.y>d&&(d=P.y),P.y<E&&(E=P.y),P.x>_&&(_=P.x),P.x<x&&(x=P.x)}return f<=_&&(f=_+1),h>=x&&(h=x-1),{curves:S.curves,points:m,isCW:sn.isClockWise(m),identifier:-1,boundingBox:new Er(new ue(x,E),new ue(_,d))}});u=u.filter(S=>S.points.length>1);for(let S=0;S<u.length;S++)u[S].identifier=S;let p=u.map(S=>l(S,u,h,f,e.userData?e.userData.style.fillRule:void 0)),g=[];return u.forEach(S=>{if(!p[S.identifier].isHole){let d=new Lt;d.curves=S.curves,p.filter(_=>_.isHole&&_.for===S.identifier).forEach(_=>{let x=u[_.identifier],U=new $t;U.curves=x.curves,d.holes.push(U)}),g.push(d)}}),g}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,a,o)===0)return null;let c=new at;return c.setAttribute("position",new Ke(r,3)),c.setAttribute("normal",new Ke(a,3)),c.setAttribute("uv",new Ke(o,2)),c}static pointsToStrokeWithBuffers(e,t,n,s,r,a,o,c){let l=new ue,h=new ue,f=new ue,u=new ue,p=new ue,g=new ue,S=new ue,m=new ue,d=new ue,E=new ue,_=new ue,x=new ue,U=new ue,P=new ue,D=new ue,k=new ue,R=new ue;n=n!==void 0?n:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,e=w(e);let y=e.length;if(y<2)return 0;let O=e[0].equals(e[y-1]),V,X=e[0],Q,Z=t.strokeWidth/2,$=1/(y-1),K=0,H,fe,ce,_e,Te=!1,me=0,C=c*3,b=c*2;v(e[0],e[1],l).multiplyScalar(Z),m.copy(e[0]).sub(l),d.copy(e[0]).add(l),E.copy(m),_.copy(d);for(let z=1;z<y;z++){V=e[z],z===y-1?O?Q=e[1]:Q=void 0:Q=e[z+1];let A=l;if(v(X,V,A),f.copy(A).multiplyScalar(Z),x.copy(V).sub(f),U.copy(V).add(f),H=K+$,fe=!1,Q!==void 0){v(V,Q,h),f.copy(h).multiplyScalar(Z),P.copy(V).sub(f),D.copy(V).add(f),ce=!0,f.subVectors(Q,X),A.dot(f)<0&&(ce=!1),z===1&&(Te=ce),f.subVectors(Q,V),f.normalize();let G=Math.abs(A.dot(f));if(G>Number.EPSILON){let F=Z/G;f.multiplyScalar(-F),u.subVectors(V,X),p.copy(u).setLength(F).add(f),k.copy(p).negate();let L=p.length(),I=u.length();u.divideScalar(I),g.subVectors(Q,V);let ie=g.length();switch(g.divideScalar(ie),u.dot(k)<I&&g.dot(k)<ie&&(fe=!0),R.copy(p).add(V),k.add(V),_e=!1,fe?ce?(D.copy(k),U.copy(k)):(P.copy(k),x.copy(k)):re(),t.strokeLineJoin){case"bevel":Y(ce,fe,H);break;case"round":j(ce,fe),ce?q(V,x,P,H,0):q(V,D,U,H,1);break;default:let ge=Z*t.strokeMiterLimit/L;if(ge<1)if(t.strokeLineJoin!=="miter-clip"){Y(ce,fe,H);break}else j(ce,fe),ce?(g.subVectors(R,x).multiplyScalar(ge).add(x),S.subVectors(R,P).multiplyScalar(ge).add(P),T(x,H,0),T(g,H,0),T(V,H,.5),T(V,H,.5),T(g,H,0),T(S,H,0),T(V,H,.5),T(S,H,0),T(P,H,0)):(g.subVectors(R,U).multiplyScalar(ge).add(U),S.subVectors(R,D).multiplyScalar(ge).add(D),T(U,H,1),T(g,H,1),T(V,H,.5),T(V,H,.5),T(g,H,1),T(S,H,1),T(V,H,.5),T(S,H,1),T(D,H,1));else fe?(ce?(T(d,K,1),T(m,K,0),T(R,H,0),T(d,K,1),T(R,H,0),T(k,H,1)):(T(d,K,1),T(m,K,0),T(R,H,1),T(m,K,0),T(k,H,0),T(R,H,1)),ce?P.copy(R):D.copy(R)):ce?(T(x,H,0),T(R,H,0),T(V,H,.5),T(V,H,.5),T(R,H,0),T(P,H,0)):(T(U,H,1),T(R,H,1),T(V,H,.5),T(V,H,.5),T(R,H,1),T(D,H,1)),_e=!0;break}}else re()}else re();!O&&z===y-1&&he(e[0],E,_,ce,!0,K),K=H,X=V,m.copy(P),d.copy(D)}if(!O)he(V,x,U,ce,!1,H);else if(fe&&r){let z=R,A=k;Te!==ce&&(z=k,A=R),ce?(_e||Te)&&(A.toArray(r,0),A.toArray(r,9),_e&&z.toArray(r,3)):(_e||!Te)&&(A.toArray(r,3),A.toArray(r,9),_e&&z.toArray(r,0))}return me;function v(z,A,G){return G.subVectors(A,z),G.set(-G.y,G.x).normalize()}function T(z,A,G){r&&(r[C]=z.x,r[C+1]=z.y,r[C+2]=0,a&&(a[C]=0,a[C+1]=0,a[C+2]=1),C+=3,o&&(o[b]=A,o[b+1]=G,b+=2)),me+=3}function q(z,A,G,F,L){l.copy(A).sub(z).normalize(),h.copy(G).sub(z).normalize();let I=Math.PI,ie=l.dot(h);Math.abs(ie)<1&&(I=Math.abs(Math.acos(ie))),I/=n,f.copy(A);for(let ge=0,Ie=n-1;ge<Ie;ge++)u.copy(f).rotateAround(z,I),T(f,F,L),T(u,F,L),T(z,F,.5),f.copy(u);T(u,F,L),T(G,F,L),T(z,F,.5)}function re(){T(d,K,1),T(m,K,0),T(x,H,0),T(d,K,1),T(x,H,0),T(U,H,1)}function Y(z,A,G){A?z?(T(d,K,1),T(m,K,0),T(x,H,0),T(d,K,1),T(x,H,0),T(k,H,1),T(x,G,0),T(P,G,0),T(k,G,.5)):(T(d,K,1),T(m,K,0),T(U,H,1),T(m,K,0),T(k,H,0),T(U,H,1),T(U,G,1),T(k,G,0),T(D,G,1)):z?(T(x,G,0),T(P,G,0),T(V,G,.5)):(T(U,G,1),T(D,G,0),T(V,G,.5))}function j(z,A){A&&(z?(T(d,K,1),T(m,K,0),T(x,H,0),T(d,K,1),T(x,H,0),T(k,H,1),T(x,K,0),T(V,H,.5),T(k,H,1),T(V,H,.5),T(P,K,0),T(k,H,1)):(T(d,K,1),T(m,K,0),T(U,H,1),T(m,K,0),T(k,H,0),T(U,H,1),T(U,K,1),T(k,H,0),T(V,H,.5),T(V,H,.5),T(k,H,0),T(D,K,1)))}function he(z,A,G,F,L,I){switch(t.strokeLineCap){case"round":L?q(z,G,A,I,.5):q(z,A,G,I,.5);break;case"square":if(L)l.subVectors(A,z),h.set(l.y,-l.x),f.addVectors(l,h).add(z),u.subVectors(h,l).add(z),F?(f.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(f.toArray(r,3),o[7]===1?u.toArray(r,9):f.toArray(r,9),u.toArray(r,0));else{l.subVectors(G,z),h.set(l.y,-l.x),f.addVectors(l,h).add(z),u.subVectors(h,l).add(z);let ie=r.length;F?(f.toArray(r,ie-3),u.toArray(r,ie-6),u.toArray(r,ie-12)):(u.toArray(r,ie-6),f.toArray(r,ie-3),u.toArray(r,ie-12))}break;default:break}}function w(z){let A=!1;for(let F=1,L=z.length-1;F<L;F++)if(z[F].distanceTo(z[F+1])<s){A=!0;break}if(!A)return z;let G=[];G.push(z[0]);for(let F=1,L=z.length-1;F<L;F++)z[F].distanceTo(z[F+1])>=s&&G.push(z[F]);return G.push(z[z.length-1]),G}}};var rf=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 74" fill="#f8f1e7">
<path fill-rule="evenodd" d="M1 1H25A20 20 0 0 1 39 36A21 21 0 0 1 25 73H1ZM52 1H77A20 20 0 0 1 90 36A21 21 0 0 1 77 73H52ZM62 11V31H77A10 10 0 0 0 77 11ZM62 42V63H77A10.5 10.5 0 0 0 77 42ZM8 21a15 15 0 1 0 30 0a15 15 0 1 0 -30 0ZM8 53a15 15 0 1 0 30 0a15 15 0 1 0 -30 0Z"/>
<g transform="translate(23 21)"><circle r="3.6"/>
<path transform="rotate(0)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(60)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(120)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(180)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(240)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(300)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
</g>
<g transform="translate(23 53)"><circle r="3.6"/>
<path transform="rotate(0)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(60)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(120)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(180)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(240)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
<path transform="rotate(300)" d="M-1 -4 Q4 -8 -3 -12.8 Q2 -14 7 -11 Q9 -5 3 -3Z"/>
</g>
</svg>
`;var tg=new Dr().parse(rf).paths,Fr=new _r(tg.flatMap(i=>Dr.createShapes(i)),5);Fr.translate(-50,-37,0).rotateX(Math.PI);Fr.setIndex(Array.from(Fr.index.array).reverse());Fr.computeVertexNormals();var Vo=2061250,Ic=new Fe(Vo),af=new Kt({vertexColors:!0,uniforms:{accent:{value:Ic},brandBlue:{value:new Fe(Vo)}},vertexShader:`
  varying vec3 base,N,V;
  varying float vane,logo;
  uniform vec3 brandBlue;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal; V=-p.xyz; base=color;
    vane=1.-step(.002,distance(color,vec3(.03434,.05613,.08866)));
    logo=1.-step(.001,distance(color,brandBlue));
    gl_Position=projectionMatrix*p;
  }`,fragmentShader:`
  varying vec3 base,N,V;
  varying float vane,logo;
  uniform vec3 accent;
  float lamp(vec3 r,vec3 axis,float w){
    float t=abs(dot(r,normalize(axis))-.33)*w;
    return 1./(1.+t+t*t*.85);
  }
  void main(){
    vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
    float rim=1.-max(0.,dot(n,v)),edge=rim*rim*rim;
    float key=.28+.73*max(0.,dot(n,normalize(vec3(-.4,.88,.68))));
    vec3 panel=vec3(.78,.89,1.)*lamp(r,vec3(-.35,1.,.04),10.)+
      vec3(.41,.51,.64)*lamp(r,vec3(-1.,-.12,.04),13.)+
      vec3(1.,.59,.23)*lamp(r,vec3(.88,.02,.1),15.);
    vec3 col=base*key+panel*(base*.58+sqrt(base)*.41)+edge*vec3(.15,.19,.24);
    float strip=max(0.,dot(r,normalize(vec3(.21,-.37,.91))));
    strip*=strip;strip*=strip;float narrow=strip;strip*=strip;strip*=strip;strip*=narrow;
    col=mix(col,col*(.27+.79*key)+vec3(.39,.44,.51)*strip,vane);

    col=mix(col,accent,logo);
    gl_FragColor=vec4(max(col,vec3(0.)),1.);
    #include <colorspace_fragment>
  }`});function ng(){let i=762,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=new Float32Array(2100*3);for(let a=0;a<t.length;a++)t[a]=e();let n=new at;n.setAttribute("position",new Et(t,3));let s=new Kt({transparent:!0,depthWrite:!1,uniforms:{clock:{value:0},density:{value:1},light:{value:0}},vertexShader:`
    uniform float clock,density,light;
    varying vec3 tint;
    varying float alpha;
    void main(){
      float seed=position.z, t=clock*.18;
      float depth=fract(seed*83.), bend=position.y-.5;
      float x=fract(position.x+t*(.034+.044*depth))*2.08-1.04;
      float drift=sin(x*2.93-t+seed*.5);
      float y=.43*drift+.11*sin(x*5.7+t*.74)-.05;
      if(seed>.6)y=.45*cos(x*3.4+t*.57)-.08;
      y+=bend*(.18+.95*bend*bend+.19*depth)+.055*cos(t+seed*9.);
      if(seed>.83)y=1.65*bend+.085*drift;
      gl_Position=vec4(x,y,.99999,1.);
      float glow=depth*depth*depth;
      float pulse=.5+.5*sin(t*2.1+seed*187.);
      float clear=1.-smoothstep(.62,.86,abs(y));
      alpha=clear*(.27+.43*glow+.13*pulse);
      vec3 moon=mix(vec3(.40,.69,1.),vec3(.95,.98,1.),pulse);
      vec3 sky=mix(vec3(.025,.43,.92),vec3(.18,.76,1.),pulse);
      tint=mix(moon,sky,light);
      gl_PointSize=clamp((2.3+glow*4.3+pulse*.5)*density,1.8,9.);
    }`,fragmentShader:`
    varying vec3 tint; varying float alpha;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.06,.25,r);
      float halo=1.-smoothstep(.09,.5,r);
      gl_FragColor=vec4(tint,alpha*(.78*core+.22*halo));
    }`}),r=new lr(n,s);return r.frustumCulled=!1,r}function ig(i){let e=i.getContext("2d",{alpha:!0}),t=new WeakMap,n=[];return function(r,a){r.updateMatrixWorld(!0);let o=new rt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),c=i.width/2,l=i.height/2,h=new W;e.clearRect(0,0,c*2,l*2);let f=0;for(let p of r.children){let g=new rt().multiplyMatrices(o,p.matrixWorld);if(!t.has(p)){let S=p.geometry.attributes,m=[];for(let d=0;d<S.position.count;d+=Math.max(1,Math.floor(S.position.count/8e3))){let E=new Fe().fromBufferAttribute(S.color,d);m.push([new W().fromBufferAttribute(S.position,d),E.getHex()===Vo?null:E.getStyle()])}t.set(p,m)}for(let[S,m]of t.get(p)){h.copy(S).applyMatrix4(g);let d=n[f]??(n[f]=[]);d[0]=h.z,d[1]=(h.x+1)*c,d[2]=(1-h.y)*l,d[3]=m,f++}}n.length=f;let u=Ic.getStyle();n.sort((p,g)=>g[0]-p[0]);for(let[,p,g,S]of n)e.fillStyle=S??u,e.fillRect(p,g,1.8,1.8)}}function sg({text:i,x:e,y:t,z:n,w:s,h:r,color:a,face:o,angle:c}){let l=document.createElement("canvas");l.width=Math.min(1024,Math.ceil(s/r*96)),l.height=96;let h=l.getContext("2d");h.font="900 88px Arial, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillStyle=new Fe(a).getStyle(),h.fillText(i,l.width/2,50,l.width);let f=new Kn(l);f.colorSpace=Mt,f.anisotropy=4;let u=new At(new bn(s,r),new An({map:f,transparent:!0,depthWrite:!1}));return u.position.set(e,t,n),o==="top"&&(u.rotation.x=-Math.PI/2),o==="back"&&(u.rotation.y=Math.PI),o==="rear"&&(u.rotation.x=Math.PI),c&&u.rotateZ(c),u}function rg(i){let e=document.createElement("canvas"),t,n;e.setAttribute("aria-label","3D-\u043C\u043E\u0434\u0435\u043B\u044C. \u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438, \u0434\u0432\u043E\u0439\u043D\u043E\u0439 \u0449\u0435\u043B\u0447\u043E\u043A \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441."),e.tabIndex=0,i.replaceChildren(e);let s=new di,r=new bt(26,1,.1,80),a=new Zt,o=ng();s.add(a,o);try{let j=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!j)throw Error("WebGL2");t=new Us({canvas:e,context:j,alpha:!0,antialias:!0}),t.setClearColor(0,0),e.dataset.renderer="webgl2"}catch{e.getContext("2d")===null&&(e=e.cloneNode(),i.replaceChildren(e)),n=ig(e),e.dataset.renderer="software3d"}let c=!1,l=!1,h=0,f,u=[],p=0,g=0,S=0,m=0,d=0,E=!1,_=null,x=0,U=0,P=1,D=!0,k=!1,R=0,y,O=!1,V=!1,X={front:[0,0],rear:[Math.PI,0],top:[Math.PI/2,0],bottom:[-Math.PI/2,0],ports:[0,Math.PI/2],end:[0,-Math.PI/2]};function Q(j){V=Object.hasOwn(X,j),[U,x]=X[j]||[0,0],P=1,e.dataset.view=V?j:"orbit",e.dispatchEvent(new CustomEvent("bbview",{detail:e.dataset.view,bubbles:!0})),Te()}let Z=()=>Q("orbit"),$=()=>{e.dataset.quality=c?"reduced":"full";let j=i.clientWidth,he=i.clientHeight;if(!j||!he)return;let z=d?Math.min(1.25,Math.sqrt((l?165e3:c?245e3:4e5)/(j*he))):E&&!_&&!d?Math.min(1.5,Math.max(1.32,devicePixelRatio),Math.sqrt((c?41e4:79e4)/(j*he))):c?Math.min(1,Math.sqrt((l?145e3:225e3)/(j*he))):Math.min(1.5,Math.max(1.15,devicePixelRatio),Math.sqrt(65e4/(j*he)));o.geometry.setDrawRange(0,d?l?320:c?540:1050:l?540:c?1050:2100),t?t.setSize(Math.floor(j*z),Math.floor(he*z),!1):(e.width=Math.floor(j*Math.min(1,z)),e.height=Math.floor(he*Math.min(1,z))),o.material.uniforms.density.value=z,r.aspect=j/he,r.updateProjectionMatrix(),Te()},K=Pr.clamp,H;function fe(j,he=null){if(j===f&&H===he){Z();return}let w=sf(j,Fr,he);if(f=j,H=he,a.traverse(z=>{z.isMesh&&(z.geometry.dispose(),z.material!==af&&(z.material.map?.dispose(),z.material.dispose()))}),a.clear(),u=w.parts.map(({geometry:z,origin:A,speed:G})=>{let F=new At(z,af);return F.position.fromArray(A),a.add(F),{mesh:F,speed:G}}).filter(z=>z.speed),t)for(let z of w.labels){let A=sg(z),G=u[z.rotor]?.mesh;G?(A.position.sub(G.position),G.add(A)):a.add(A)}e.dataset.profile=H?.id||"generic",e.dataset.kind=f,e.dataset.rotors=u.length,Z(),$()}function ce(j){if(!f)return;p+=j,m+=(d-m)*Math.min(1,j*2.7),S+=j*(.54+m*6.6);for(let{mesh:G,speed:F}of u)G.rotation.z=S*F;let he=["gpu","ssd","ram"].includes(f),w=he?.175:.34,z=he?[.328,-.421,w]:[.535,-.28,w],A=H&&f==="hdd"?Math.max(7.5,6.6/r.aspect):H&&f==="mb"?Math.max(7,6.7/r.aspect):he?Math.max(5.25,8.52/r.aspect):Math.max(6.11,5.8/r.aspect);r.position.z=A/Math.tan(r.fov*Math.PI/360)/2/P,r.updateMatrixWorld(),V?a.rotation.set(U,x,0,"YXZ"):a.rotation.set(z[0]+U+.049*Math.sin(p*.49),z[1]+x+(.115+.24*m)*Math.sin(p*.382),z[2]+.025*Math.sin(p*.32),"YXZ"),V?a.position.set(0,0,0):a.position.set(.085,-.146+.046*Math.sin(p*.83),0),o.material.uniforms.clock.value=p,t?t.render(s,r):n(a,r)}function _e(){document.hidden||O||k||E&&!D||(k=!0,y=requestAnimationFrame(j=>{if(k=!1,document.hidden||O)return;let w=1e3/(d?15:_?n?24:60:n?14:l?20:c?24:30);if(!E&&j<R-1)return _e();R=R&&j-R<w?R+w:j+w,!E&&!l&&g>0&&n==null&&(h=j-g>(c?78:60)?h+1:Math.max(0,h-1),h>=5&&(l=c,c=!0,h=0,$()));let z=E||!g?0:Math.min(.13,(j-g)/1e3);g=j,D=!1,ce(z),_e()}))}function Te(){D=!0,_e()}function me(){cancelAnimationFrame(y),R=g=0,k=!1}e.onpointerdown=j=>{_=[j.clientX,j.clientY,x,U],e.setPointerCapture(j.pointerId),me(),E&&!d?$():Te()},e.onpointermove=j=>{_&&(x=_[2]+(j.clientX-_[0])*.012,U=_[3]+(j.clientY-_[1])*.011,Te())},e.onlostpointercapture=()=>{_=null,E&&!d&&$()},e.ondblclick=Z,e.onkeydown=j=>{if(j.key==="Home")Z();else if(j.key.startsWith("Arrow"))x+=(j.key==="ArrowRight")*.15-(j.key==="ArrowLeft")*.15,U+=(j.key==="ArrowDown")*.15-(j.key==="ArrowUp")*.15,Te();else return;j.preventDefault()},e.addEventListener("webglcontextlost",j=>{j.preventDefault(),me(),O=!0}),e.addEventListener("webglcontextrestored",()=>{O=!1,Te()}),document.addEventListener("visibilitychange",()=>document.hidden?me():Te()),new ResizeObserver($).observe(i);function C(j){Ic.setHex(j?16777215:Vo),o.material.uniforms.light.value=j?0:1,n&&(e.style.backgroundSize="100% 100%",window.hardwareParticleSky?.(e,j)),Te()}C(document.documentElement.classList.contains("dark"));let b,v,T=new di,q=new bt(36,1,1,3e3),re=new jn(16775935,2.35),Y=new jn(13493247,2);return re.position.set(-2,4,3),Y.position.set(1,1,-1),T.add(re,Y,new Vi(16777215,9873103,2)),{paint(j,he,w,z,A){if(he.notebook){let F=window.Laptop3D.identify({...he.notebook.info,gpu:he.notebook.stages.at(-1).model});if(!t||!F)throw Error("3D unavailable");if(F!==b){v?.traverse(I=>{I.geometry?.dispose(),I.material?.map?.dispose(),I.material?.dispose()}),v&&T.remove(v);let L=window.Laptop3D.build(F);L.position.copy(new fn().setFromObject(L,!0).getCenter(new W)).negate(),v=new Zt,v.add(L),T.add(v),b=F}E=!0,$(),me(),q.aspect=r.aspect,q.position.z=Math.max(780,960/q.aspect),q.updateProjectionMatrix(),v.rotation.set(.38+A,-.48+z,0,"XYZ"),t.render(T,q),e.dataset.profile=F.name}else{let F=H0(he.kind,he).item;fe(he.kind,F),E=!0,C(w),me(),x=z,U=A,ce(0)}(j.width!==e.width||j.height!==e.height)&&(j.width=e.width,j.height=e.height);let G=j.getContext("2d");G.clearRect(0,0,j.width,j.height),G.drawImage(e,0,0),j.dataset.profile=e.dataset.profile},select:fe,reset:Z,view:Q,setTheme:C,lowMemory:()=>{c=!0,$(),Te()},zoom:()=>{P=P>1?1:1.34,Te()},update(j,he,w){let z=E!==j||!!d!=!!he;z&&(me(),h=0),E=j,d=he?K(.24+(Number.isFinite(w)?w:57)*.0076,0,1):0,z?$():E||Te()}}}window.createTestPreview=rg;})();
