import{a as uh,e as Yt,f as dh,h as fh,i as ca,j as ph,l as mh,m as ha,n as cr,r as mn}from"./chunk-LUYSZ5Y4.mjs";var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yh=0,fc=1,$h=2;var pc=1,mo=2,Xn=3,nn=0,St=1,Et=2,qn=0,Un=1,mc=2,xc=3,gc=4,Zh=5,wi=100,Jh=101,Kh=102,jh=103,Qh=104,eu=200,tu=201,nu=202,iu=203,za=204,ka=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,xo=0,go=1,_o=2,$i=3,vo=4,yo=5,Mo=6,bo=7,_c=0,fu=1,pu=2,pi=0,mu=1,xu=2,gu=3,So=4,_u=5,vu=6,yu=7;var vc=300,ss=301,rs=302,Zs=303,Eo=304,Yr=306,_n=1e3,Vn=1001,Ha=1002,Kt=1003,Mu=1004;var $r=1005;var Nt=1006,To=1007;var Yn=1008;var an=1009,yc=1010,Mc=1011,Js=1012,wo=1013,$n=1014,On=1015,mi=1016,Ao=1017,Ro=1018,Ks=1020,bc=35902,Sc=35899,Ec=1021,Tc=1022,Gt=1023,Us=1026,js=1027,Qs=1028,Co=1029,Po=1030,Io=1031;var Do=1033,Zr=33776,Jr=33777,Kr=33778,jr=33779,Lo=35840,Fo=35841,Uo=35842,No=35843,Oo=36196,Bo=37492,zo=37496,ko=37808,Ho=37809,Vo=37810,Go=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,$o=37816,Zo=37817,Jo=37818,Ko=37819,jo=37820,Qo=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,rl=36285,al=36286;var br=2300,Va=2301,Ba=2302,nc=2400,ic=2401,sc=2402;var bu=3200,Su=3201;var wc=0,Eu=1,xi="",At="srgb",Gn="srgb-linear",Sr="linear",dt="srgb";var qi=7680;var rc=519,Tu=512,wu=513,Au=514,Ac=515,Ru=516,Cu=517,Pu=518,Iu=519,ac=35044,Bn=35048;var er="300 es",Fn=2e3,Er=2001;function Rc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Du(){let i=Tr("canvas");return i.style.display="block",i}var xh={},Ns=null;function Cc(...i){let e="THREE."+i.shift();Ns?Ns("log",e,...i):console.log(e,...i)}function We(...i){let e="THREE."+i.shift();Ns?Ns("warn",e,...i):console.warn(e,...i)}function it(...i){let e="THREE."+i.shift();Ns?Ns("error",e,...i):console.error(e,...i)}function Os(...i){let e=i.join(" ");e in xh||(xh[e]=!0,We(...i))}function Lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=1234567,Ls=Math.PI/180,Bs=180/Math.PI;function as(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Pc(i,e){return(i%e+e)%e}function vf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yf(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function Mf(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function bf(i,e=1){return e-Math.abs(Pc(i,e*2)-e)}function Sf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ef(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wf(i,e){return i+Math.random()*(e-i)}function Af(i){return i*(.5-Math.random())}function Rf(i){i!==void 0&&(gh=i);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cf(i){return i*Ls}function Pf(i){return i*Bs}function If(i){return(i&i-1)===0&&i!==0}function Df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ff(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*f,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ic={DEG2RAD:Ls,RAD2DEG:Bs,generateUUID:as,clamp:et,euclideanModulo:Pc,mapLinear:vf,inverseLerp:yf,lerp:vr,damp:Mf,pingpong:bf,smoothstep:Sf,smootherstep:Ef,randInt:Tf,randFloat:wf,randFloatSpread:Af,seededRandom:Rf,degToRad:Cf,radToDeg:Pf,isPowerOfTwo:If,ceilPowerOfTwo:Df,floorPowerOfTwo:Lf,setQuaternionFromProperEuler:Ff,normalize:tn,denormalize:Ds},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){let E=Math.acos(m),_=Math.sin(E);p=Math.sin(p*E)/_,o=Math.sin(o*E)/_,l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+g*o;let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-o*f,e[t+2]=c*x+h*f+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new C,_h=new Ft,Qe=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=s[0],m=s[3],p=s[6],E=s[1],_=s[4],b=s[7],P=s[2],y=s[5],R=s[8];return r[0]=a*g+o*E+l*P,r[3]=a*m+o*_+l*y,r[6]=a*p+o*b+l*R,r[1]=c*g+h*E+u*P,r[4]=c*m+h*_+u*y,r[7]=c*p+h*b+u*R,r[2]=d*g+f*E+x*P,r[5]=d*m+f*_+x*y,r[8]=d*p+f*b+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=t*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Qe,vh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Sr,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var at=Uf();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Tr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nf=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Of=0,Il=new C,sn=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Nt,a=Yn,o=Gt,l=an,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=as(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=vc;sn.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,P=(p+1)/2,y=(h+d)/4,R=(u+g)/4,I=(x+m)/4;return _>b&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=R/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=I/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(u-g)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ks=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),da.subVectors(this.max,hr),ys.subVectors(e.a,hr),Ms.subVectors(e.b,hr),bs.subVectors(e.c,hr),yi.subVectors(Ms,ys),Mi.subVectors(bs,Ms),Vi.subVectors(ys,bs);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Vi.y,Vi.x,0];return!Dl(t,ys,Ms,bs,da)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,ys,Ms,bs,da))?!1:(fa.crossVectors(yi,Mi),t=[fa.x,fa.y,fa.z],Dl(t,ys,Ms,bs,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new C,new C,new C,new C,new C,new C,new C,new C],In=new C,ua=new yn,ys=new C,Ms=new C,bs=new C,yi=new C,Mi=new C,Vi=new C,hr=new C,da=new C,fa=new C,Gi=new C;function Dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bf=new yn,ur=new C,Ll=new C,ai=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Ll)),this.expandByPoint(ur.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new C,Fl=new C,pa=new C,bi=new C,Ul=new C,ma=new C,Nl=new C,Zi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pa),o=bi.dot(this.direction),l=-bi.dot(pa),c=bi.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(pa,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){Ul.subVectors(t,e),ma.subVectors(n,e),Nl.crossVectors(Ul,ma);let a=this.direction.dot(Nl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);let l=o*this.direction.dot(ma.crossVectors(bi,ma));if(l<0)return null;let c=o*this.direction.dot(Ul.cross(bi));if(c<0||l+c>a)return null;let h=-o*bi.dot(Nl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,x,g,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d+g*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zf,e,kf)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Si.crossVectors(n,xn),Si.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Si.crossVectors(n,xn)),Si.normalize(),xa.crossVectors(xn,Si),s[0]=Si.x,s[4]=xa.x,s[8]=xn.x,s[1]=Si.y,s[5]=xa.y,s[9]=xn.y,s[2]=Si.z,s[6]=xa.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],E=n[3],_=n[7],b=n[11],P=n[15],y=s[0],R=s[4],I=s[8],M=s[12],S=s[1],D=s[5],N=s[9],G=s[13],k=s[2],K=s[6],F=s[10],te=s[14],$=s[3],ae=s[7],fe=s[11],he=s[15];return r[0]=a*y+o*S+l*k+c*$,r[4]=a*R+o*D+l*K+c*ae,r[8]=a*I+o*N+l*F+c*fe,r[12]=a*M+o*G+l*te+c*he,r[1]=h*y+u*S+d*k+f*$,r[5]=h*R+u*D+d*K+f*ae,r[9]=h*I+u*N+d*F+f*fe,r[13]=h*M+u*G+d*te+f*he,r[2]=x*y+g*S+m*k+p*$,r[6]=x*R+g*D+m*K+p*ae,r[10]=x*I+g*N+m*F+p*fe,r[14]=x*M+g*G+m*te+p*he,r[3]=E*y+_*S+b*k+P*$,r[7]=E*R+_*D+b*K+P*ae,r[11]=E*I+_*N+b*F+P*fe,r[15]=E*M+_*G+b*te+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+g*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],E=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,_=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,b=h*g*c-x*u*c+x*o*f-a*g*f-h*o*p+a*u*p,P=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,y=t*E+n*_+s*b+r*P;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/y;return e[0]=E*R,e[1]=(g*d*r-u*m*r-g*s*f+n*m*f+u*s*p-n*d*p)*R,e[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,e[4]=_*R,e[5]=(h*m*r-x*d*r+x*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(x*l*r-a*m*r-x*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=b*R,e[9]=(x*u*r-h*g*r-x*n*f+t*g*f+h*n*p-t*u*p)*R,e[10]=(a*g*r-x*o*r+x*n*c-t*g*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=P*R,e[13]=(h*g*s-x*u*s+x*n*d-t*g*d-h*n*m+t*u*m)*R,e[14]=(x*o*s-a*g*s-x*n*l+t*g*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,g=a*h,m=a*u,p=o*u,E=l*c,_=l*h,b=l*u,P=n.x,y=n.y,R=n.z;return s[0]=(1-(g+p))*P,s[1]=(f+b)*P,s[2]=(x-_)*P,s[3]=0,s[4]=(f-b)*y,s[5]=(1-(d+p))*y,s[6]=(m+E)*y,s[7]=0,s[8]=(x+_)*R,s[9]=(m-E)*R,s[10]=(1-(d+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let c=1/r,h=1/a,u=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,g;if(l)x=r/(a-r),g=a*r/(a-r);else if(o===Fn)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Er)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,g;if(l)x=1/(a-r),g=a/(a-r);else if(o===Fn)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Er)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new C,Dn=new Ye,zf=new C(0,0,0),kf=new C(1,1,1),Si=new C,xa=new C,xn=new C,Mh=new Ye,bh=new Ft,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hf=0,Sh=new C,Es=new Ft,ti=new Ye,ga=new C,dr=new C,Vf=new C,Gf=new Ft,Eh=new C(1,0,0),Th=new C(0,1,0),wh=new C(0,0,1),Ah={type:"added"},Wf={type:"removed"},Ts={type:"childadded",child:null},Ol={type:"childremoved",child:null},ct=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Nn,n=new Ft,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Th,e)}rotateZ(e){return this.rotateOnAxis(wh,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Th,e)}translateZ(e){return this.translateOnAxis(wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(dr,ga,this.up):ti.lookAt(ga,dr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ti),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ct.DEFAULT_UP=new C(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new C,ni=new C,Bl=new C,ii=new C,ws=new C,As=new C,Rh=new C,zl=new C,kl=new C,Hl=new C,Vl=new lt,Gl=new lt,Wl=new lt,si=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ni.subVectors(n,t),Bl.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ni),l=Ln.dot(Bl),c=ni.dot(ni),h=ni.dot(Bl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ni.subVectors(e,t),Ln.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),As.subVectors(r,n),zl.subVectors(e,n);let l=ws.dot(zl),c=As.dot(zl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let h=ws.dot(kl),u=As.dot(kl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ws,a);Hl.subVectors(e,r);let f=ws.dot(Hl),x=As.dot(Hl);if(x>=0&&f<=x)return t.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(As,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Rh.subVectors(r,s),o=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Rh,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(ws,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Pc(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xl(a,r,e+1/3),this.g=Xl(a,r,e),this.b=Xl(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return at.workingToColorSpace(Zt.copy(this),e),Math.round(et(Zt.r*255,0,255))*65536+Math.round(et(Zt.g*255,0,255))*256+Math.round(et(Zt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=At){at.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(_a);let n=vr(Ei.h,_a.h,t),s=vr(Ei.s,_a.s,t),r=vr(Ei.l,_a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ze;Ze.NAMES=Fu;var Xf=0,oi=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Un,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(n.blending=this.blending),this.side!==nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vt=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new C,va=new ce,qf=0,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var Rr=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cr=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yf=0,wn=new Ye,ql=new ct,Rs=new C,gn=new yn,fr=new yn,Ht=new C,ft=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rc(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(gn.min,fr.min),gn.expandByPoint(Ht),Ht.addVectors(gn.max,fr.max),gn.expandByPoint(Ht)):(gn.expandByPoint(fr.min),gn.expandByPoint(fr.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),Ht.add(Rs)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new C,l[I]=new C;let c=new C,h=new C,u=new C,d=new ce,f=new ce,x=new ce,g=new C,m=new C;function p(I,M,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),x.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let D=1/(f.x*x.y-x.x*f.y);isFinite(D)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(D),o[I].add(g),o[M].add(g),o[S].add(g),l[I].add(m),l[M].add(m),l[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,M=E.length;I<M;++I){let S=E[I],D=S.start,N=S.count;for(let G=D,k=D+N;G<k;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new C,b=new C,P=new C,y=new C;function R(I){P.fromBufferAttribute(s,I),y.copy(P);let M=o[I];_.copy(M),_.sub(P.multiplyScalar(P.dot(M))).normalize(),b.crossVectors(y,M);let D=b.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,D)}for(let I=0,M=E.length;I<M;++I){let S=E[I],D=S.start,N=S.count;for(let G=D,k=D+N;G<k;G+=3)R(e.getX(G+0)),R(e.getX(G+1)),R(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Ye,Wi=new Zi,ya=new ai,Ph=new C,Ma=new C,ba=new C,Sa=new C,Yl=new C,Ea=new C,Ih=new C,Ta=new C,we=class extends ct{constructor(e=new ft,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Yl.fromBufferAttribute(u,e),a?Ea.addScaledVector(Yl,h):Ea.addScaledVector(Yl.sub(t),h))}t.add(Ea)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(ya.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ya,Ph)===null||Wi.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],E=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,P=_;b<P;b+=3){let y=o.getX(b),R=o.getX(b+1),I=o.getX(b+2);s=wa(this,p,e,n,c,h,u,y,R,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let E=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=wa(this,a,e,n,c,h,u,E,_,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],E=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=E,P=_;b<P;b+=3){let y=b,R=b+1,I=b+2;s=wa(this,p,e,n,c,h,u,y,R,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let E=m,_=m+1,b=m+2;s=wa(this,a,e,n,c,h,u,E,_,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $f(i,e,t,n,s,r,a,o){let l;if(e.side===St?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===nn,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function wa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ma),i.getVertexPosition(l,ba),i.getVertexPosition(c,Sa);let h=$f(i,e,t,n,Ma,ba,Sa,Ih);if(h){let u=new C;si.getBarycoord(Ih,Ma,ba,Sa,u),s&&(h.uv=si.getInterpolatedAttribute(s,o,l,c,u,new ce)),r&&(h.uv1=si.getInterpolatedAttribute(r,o,l,c,u,new ce)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};si.getNormal(Ma,ba,Sa,d.normal),h.face=d,h.barycoord=u}return h}var rt=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function x(g,m,p,E,_,b,P,y,R,I,M){let S=b/R,D=P/I,N=b/2,G=P/2,k=y/2,K=R+1,F=I+1,te=0,$=0,ae=new C;for(let fe=0;fe<F;fe++){let he=fe*D-G;for(let Te=0;Te<K;Te++){let ze=Te*S-N;ae[g]=ze*E,ae[m]=he*_,ae[p]=k,c.push(ae.x,ae.y,ae.z),ae[g]=0,ae[m]=0,ae[p]=y>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(Te/R),u.push(1-fe/I),te+=1}}for(let fe=0;fe<I;fe++)for(let he=0;he<R;he++){let Te=d+he+K*fe,ze=d+he+K*(fe+1),nt=d+(he+1)+K*(fe+1),je=d+(he+1)+K*fe;l.push(Te,ze,je),l.push(ze,nt,je),$+=6}o.addGroup(f,$,M),f+=$,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function Zf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Uu={clone:os,merge:Qt},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ji=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new C,Dh=new ce,Lh=new ce,Wt=class extends Ji{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Lh),t.subVectors(Lh,Dh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Ps=1,Xa=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Cs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Cs,Ps,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Cs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Cs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Pr=class extends sn{constructor(e=[],t=ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:qn});r.uniforms.tEquirect.value=t;let a=new we(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Nt),new Xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ie=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var li=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cn=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,h=Kt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new Ye,Fh=new Ye,Aa=[],Uh=new yn,Qf=new Ye,pr=new we,mr=new ai,bt=class extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Uh.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),mr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Fh.multiplyMatrices(n,Is),pr.matrixWorld=Fh,pr.raycast(e,Aa);for(let a=0,o=Aa.length;a<o;a++){let l=Aa[a];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cn(new Float32Array(s*this.count),s,this.count,Qs,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new C,ep=new C,tp=new Qe,An=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$l.subVectors(n,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tp.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new ai,np=new ce(.5,.5),Ra=new C,Vs=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],E=r[12],_=r[13],b=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,p-x,P-E).normalize(),s[1].setComponents(c+a,f+h,p+x,P+E).normalize(),s[2].setComponents(c+o,f+u,p+g,P+_).normalize(),s[3].setComponents(c-o,f-u,p-g,P-_).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,P-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,P-b).normalize(),t===Fn)s[5].setComponents(c+l,f+d,p+m,P+b).normalize();else if(t===Er)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=np.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jt=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new C,$a=new C,Nh=new Ye,xr=new Zi,Ca=new ai,Zl=new C,Oh=new C,Ki=class extends ct{constructor(e=new ft,t=new jt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo($a);e.setAttribute("lineDistance",new Ke(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Nh.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=c){let p=h.getX(g),E=h.getX(g+1),_=Pa(this,e,xr,l,p,E,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(f),p=Pa(this,e,xr,l,g,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=c){let p=Pa(this,e,xr,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Pa(this,e,xr,l,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,$a,Zl,Oh)>n)return;Zl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zl);if(!(c<e.near||c>e.far))return{distance:c,point:Oh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bh=new C,zh=new C,ci=class extends Ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bh.fromBufferAttribute(t,s),zh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bh.distanceTo(zh);e.setAttribute("lineDistance",new Ke(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ji=class extends Ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var hi=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends sn{constructor(e,t,n=$n,s,r,a,o=Kt,l=Kt,c,h=Us,u=1){if(h!==Us&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Lr=class i extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;E(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function E(){let b=new C,P=new C,y=0,R=(t-e)/n;for(let I=0;I<=r;I++){let M=[],S=I/r,D=S*(t-e)+e;for(let N=0;N<=s;N++){let G=N/s,k=G*l+o,K=Math.sin(k),F=Math.cos(k);P.x=D*K,P.y=-S*n+m,P.z=D*F,u.push(P.x,P.y,P.z),b.set(K,R,F).normalize(),d.push(b.x,b.y,b.z),f.push(G,1-S),M.push(x++)}g.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let S=g[M][I],D=g[M+1][I],N=g[M+1][I+1],G=g[M][I+1];(e>0||M!==0)&&(h.push(S,D,G),y+=3),(t>0||M!==r-1)&&(h.push(D,N,G),y+=3)}c.addGroup(p,y,0),p+=y}function _(b){let P=x,y=new ce,R=new C,I=0,M=b===!0?e:t,S=b===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),x++;let D=x;for(let N=0;N<=s;N++){let k=N/s*l+o,K=Math.cos(k),F=Math.sin(k);R.x=M*F,R.y=m*S,R.z=M*K,u.push(R.x,R.y,R.z),d.push(0,S,0),y.x=K*.5+.5,y.y=F*.5*S+.5,f.push(y.x,y.y),x++}for(let N=0;N<s;N++){let G=P+N,k=D+N;b===!0?h.push(k,k+1,G):h.push(k+1,k,G),I+=3}c.addGroup(p,I,b===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ui=class i extends vt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class i extends ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let _=new C,b=new C,P=new C;for(let y=0;y<t.length;y+=3)f(t[y+0],_),f(t[y+1],b),f(t[y+2],P),l(_,b,P,E)}function l(E,_,b,P){let y=P+1,R=[];for(let I=0;I<=y;I++){R[I]=[];let M=E.clone().lerp(b,I/y),S=_.clone().lerp(b,I/y),D=y-I;for(let N=0;N<=D;N++)N===0&&I===y?R[I][N]=M:R[I][N]=M.clone().lerp(S,N/D)}for(let I=0;I<y;I++)for(let M=0;M<2*(y-I)-1;M++){let S=Math.floor(M/2);M%2===0?(d(R[I][S+1]),d(R[I+1][S]),d(R[I][S])):(d(R[I][S+1]),d(R[I+1][S+1]),d(R[I+1][S]))}}function c(E){let _=new C;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(E),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let E=new C;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let b=m(E)/2/Math.PI+.5,P=p(E)/Math.PI+.5;a.push(b,1-P)}x(),u()}function u(){for(let E=0;E<a.length;E+=6){let _=a[E+0],b=a[E+2],P=a[E+4],y=Math.max(_,b,P),R=Math.min(_,b,P);y>.9&&R<.1&&(_<.2&&(a[E+0]+=1),b<.2&&(a[E+2]+=1),P<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,_){let b=E*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function x(){let E=new C,_=new C,b=new C,P=new C,y=new ce,R=new ce,I=new ce;for(let M=0,S=0;M<r.length;M+=9,S+=6){E.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),y.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),P.copy(E).add(_).add(b).divideScalar(3);let D=m(P);g(y,S+0,E,D),g(R,S+2,_,D),g(I,S+4,b,D)}}function g(E,_,b,P){P<0&&E.x===1&&(a[_]=E.x-1),b.x===0&&b.z===0&&(a[_]=P/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ia=new C,Da=new C,Jl=new C,La=new si,di=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ls*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:g,b:m,c:p}=La;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),La.getNormal(Jl),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let _=(E+1)%3,b=u[E],P=u[_],y=La[h[E]],R=La[h[_]],I=`${b}_${P}`,M=`${P}_${b}`;M in d&&d[M]?(Jl.dot(d[M].normal)<=r&&(f.push(y.x,y.y,y.z),f.push(R.x,R.y,R.z)),d[M]=null):I in d||(d[I]={index0:c[E],index1:c[_],normal:Jl.clone()})}}for(let x in d)if(d[x]){let{index0:g,index1:m}=d[x];Ia.fromBufferAttribute(o,g),Da.fromBufferAttribute(o,m),f.push(Ia.x,Ia.y,Ia.z),f.push(Da.x,Da.y,Da.z)}this.setAttribute("position",new Ke(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,l=new Ye;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gs=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends Gs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fa=new C,Kl=new Lc,jl=new Lc,Ql=new Lc,Ai=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),c=Fa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Kl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,m),jl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,m),Ql.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),jl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ql.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),Ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ip(i,e){let t=1-i;return t*t*e}function sp(i,e){return 2*(1-i)*i*e}function rp(i,e){return i*i*e}function yr(i,e,t,n){return ip(i,e)+sp(i,t)+rp(i,n)}function ap(i,e){let t=1-i;return t*t*t*e}function op(i,e){let t=1-i;return 3*t*t*i*e}function lp(i,e){return 3*(1-i)*i*i*e}function cp(i,e){return i*i*i*e}function Mr(i,e,t,n,s){return ap(i,e)+op(i,t)+lp(i,n)+cp(i,s)}var Fr=class extends Mn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Mn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y),Mr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends Mn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Mn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends Mn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},es=class extends Mn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y),yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kh(o,l.x,c.x,h.x,u.x),kh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Ai,CubicBezierCurve:Fr,CubicBezierCurve3:Ka,EllipseCurve:Gs,LineCurve:Ur,LineCurve3:ja,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:es,SplineCurve:Or}),eo=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qa[s.type]().fromJSON(s))}return this}},ts=class extends eo{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ur(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Nr(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Fr(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ws=class extends ts{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ts().fromJSON(s))}return this}};function hp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=mp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],x=i[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Br(r,a,t,o,l,c,0),a}function Nu(i,e,t,n,s){let r;if(s===wp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hh(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(kr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dp(i,n,s,r):up(i)){e.push(l.i,i.i,c.i),kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fp(ns(i),e),Br(i,e,t,n,s,r,2)):a===2&&pp(i,e,t,n,s,r):Br(ns(i),e,t,n,s,r,1);break}}}function up(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&_r(s,o,r,l,a,c,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function dp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),p=oc(f,x,e,t,n),E=oc(g,m,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=p&&b&&b.z<=E;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&_r(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&_r(o,h,l,u,c,d,b.x,b.y)&&Rt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&_r(o,h,l,u,c,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=E;){if(b.x>=f&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&_r(o,h,l,u,c,d,b.x,b.y)&&Rt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&Bu(n,t,t.next,s)&&zr(n,s)&&zr(s,n)&&(e.push(n.i,t.i,s.i),kr(t),kr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function pp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let l=zu(a,o);a=ns(a,a.next),l=ns(l,l.next),Br(a,e,t,n,s,r,0),Br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(xp);for(let r=0;r<s.length;r++)t=gp(s[r],t);return t}function xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function gp(i,e){let t=_p(i,e);if(!t)return e;let n=zu(t,i);return ns(n,n.next),ns(t,t.next)}function _p(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ou(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);zr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function vp(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function yp(i,e,t,n){let s=i;do s.z===0&&(s.z=oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mp(s)}function Mp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ou(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function _r(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ou(i,e,t,n,s,r,a,o)}function Sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ep(i,e)&&(zr(i,e)&&zr(e,i)&&Tp(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||Xs(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function Bu(i,e,t,n){let s=Na(Rt(i,e,t)),r=Na(Rt(i,e,n)),a=Na(Rt(t,n,i)),o=Na(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ua(i,t,e)||r===0&&Ua(i,n,e)||a===0&&Ua(t,i,n)||o===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Na(i){return i>0?1:i<0?-1:0}function Ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Tp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){let t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hh(i,e,t,n){let s=lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var cc=class{static triangulate(e,t,n=2){return hp(e,t,n)}},Yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vh(e),Gh(n,e);let a=e.length;t.forEach(Vh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gh(n,t[l]);let o=cc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hr=class i extends ft{constructor(e=new Ws([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Ap,_,b=!1,P,y,R,I;p&&(_=p.getSpacedPoints(h),b=!0,d=!1,P=p.computeFrenetFrames(h,!1),y=new C,R=new C,I=new C),d||(m=0,f=0,x=0,g=0);let M=o.extractPoints(c),S=M.shape,D=M.holes;if(!Yi.isClockWise(S)){S=S.reverse();for(let H=0,T=D.length;H<T;H++){let B=D[H];Yi.isClockWise(B)&&(D[H]=B.reverse())}}function G(H){let B=10000000000000001e-36,j=H[0];for(let q=1;q<=H.length;q++){let O=q%H.length,X=H[O],Z=X.x-j.x,Q=X.y-j.y,w=Z*Z+Q*Q,v=Math.max(Math.abs(X.x),Math.abs(X.y),Math.abs(j.x),Math.abs(j.y)),L=B*v*v;if(w<=L){H.splice(O,1),q--;continue}j=X}}G(S),D.forEach(G);let k=D.length,K=S;for(let H=0;H<k;H++){let T=D[H];S=S.concat(T)}function F(H,T,B){return T||it("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(T,B)}let te=S.length;function $(H,T,B){let j,q,O,X=H.x-T.x,Z=H.y-T.y,Q=B.x-H.x,w=B.y-H.y,v=X*X+Z*Z,L=X*w-Z*Q;if(Math.abs(L)>Number.EPSILON){let J=Math.sqrt(v),oe=Math.sqrt(Q*Q+w*w),Y=T.x-Z/J,be=T.y+X/J,ge=B.x-w/oe,Pe=B.y+Q/oe,Me=((ge-Y)*w-(Pe-be)*Q)/(X*w-Z*Q);j=Y+X*Me-H.x,q=be+Z*Me-H.y;let ue=j*j+q*q;if(ue<=2)return new ce(j,q);O=Math.sqrt(ue/2)}else{let J=!1;X>Number.EPSILON?Q>Number.EPSILON&&(J=!0):X<-Number.EPSILON?Q<-Number.EPSILON&&(J=!0):Math.sign(Z)===Math.sign(w)&&(J=!0),J?(j=-Z,q=X,O=Math.sqrt(v)):(j=X,q=Z,O=Math.sqrt(v/2))}return new ce(j/O,q/O)}let ae=[];for(let H=0,T=K.length,B=T-1,j=H+1;H<T;H++,B++,j++)B===T&&(B=0),j===T&&(j=0),ae[H]=$(K[H],K[B],K[j]);let fe=[],he,Te=ae.concat();for(let H=0,T=k;H<T;H++){let B=D[H];he=[];for(let j=0,q=B.length,O=q-1,X=j+1;j<q;j++,O++,X++)O===q&&(O=0),X===q&&(X=0),he[j]=$(B[j],B[O],B[X]);fe.push(he),Te=Te.concat(he)}let ze;if(m===0)ze=Yi.triangulateShape(K,D);else{let H=[],T=[];for(let B=0;B<m;B++){let j=B/m,q=f*Math.cos(j*Math.PI/2),O=x*Math.sin(j*Math.PI/2)+g;for(let X=0,Z=K.length;X<Z;X++){let Q=F(K[X],ae[X],O);Le(Q.x,Q.y,-q),j===0&&H.push(Q)}for(let X=0,Z=k;X<Z;X++){let Q=D[X];he=fe[X];let w=[];for(let v=0,L=Q.length;v<L;v++){let J=F(Q[v],he[v],O);Le(J.x,J.y,-q),j===0&&w.push(J)}j===0&&T.push(w)}}ze=Yi.triangulateShape(H,T)}let nt=ze.length,je=x+g;for(let H=0;H<te;H++){let T=d?F(S[H],Te[H],je):S[H];b?(R.copy(P.normals[0]).multiplyScalar(T.x),y.copy(P.binormals[0]).multiplyScalar(T.y),I.copy(_[0]).add(R).add(y),Le(I.x,I.y,I.z)):Le(T.x,T.y,0)}for(let H=1;H<=h;H++)for(let T=0;T<te;T++){let B=d?F(S[T],Te[T],je):S[T];b?(R.copy(P.normals[H]).multiplyScalar(B.x),y.copy(P.binormals[H]).multiplyScalar(B.y),I.copy(_[H]).add(R).add(y),Le(I.x,I.y,I.z)):Le(B.x,B.y,u/h*H)}for(let H=m-1;H>=0;H--){let T=H/m,B=f*Math.cos(T*Math.PI/2),j=x*Math.sin(T*Math.PI/2)+g;for(let q=0,O=K.length;q<O;q++){let X=F(K[q],ae[q],j);Le(X.x,X.y,u+B)}for(let q=0,O=D.length;q<O;q++){let X=D[q];he=fe[q];for(let Z=0,Q=X.length;Z<Q;Z++){let w=F(X[Z],he[Z],j);b?Le(w.x,w.y+_[h-1].y,_[h-1].x+B):Le(w.x,w.y,u+B)}}}re(),le();function re(){let H=s.length/3;if(d){let T=0,B=te*T;for(let j=0;j<nt;j++){let q=ze[j];Ce(q[2]+B,q[1]+B,q[0]+B)}T=h+m*2,B=te*T;for(let j=0;j<nt;j++){let q=ze[j];Ce(q[0]+B,q[1]+B,q[2]+B)}}else{for(let T=0;T<nt;T++){let B=ze[T];Ce(B[2],B[1],B[0])}for(let T=0;T<nt;T++){let B=ze[T];Ce(B[0]+te*h,B[1]+te*h,B[2]+te*h)}}n.addGroup(H,s.length/3-H,0)}function le(){let H=s.length/3,T=0;_e(K,T),T+=K.length;for(let B=0,j=D.length;B<j;B++){let q=D[B];_e(q,T),T+=q.length}n.addGroup(H,s.length/3-H,1)}function _e(H,T){let B=H.length;for(;--B>=0;){let j=B,q=B-1;q<0&&(q=H.length-1);for(let O=0,X=h+m*2;O<X;O++){let Z=te*O,Q=te*(O+1),w=T+j+Z,v=T+q+Z,L=T+q+Q,J=T+j+Q;z(w,v,L,J)}}}function Le(H,T,B){l.push(H),l.push(T),l.push(B)}function Ce(H,T,B){ee(H),ee(T),ee(B);let j=s.length/3,q=E.generateTopUV(n,s,j-3,j-2,j-1);se(q[0]),se(q[1]),se(q[2])}function z(H,T,B,j){ee(H),ee(T),ee(j),ee(T),ee(B),ee(j);let q=s.length/3,O=E.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);se(O[0]),se(O[1]),se(O[3]),se(O[1]),se(O[2]),se(O[3])}function ee(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function se(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qa[s.type]().fromJSON(s)),new i(n,e.options)}},Ap={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],g=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-x),new ce(g,1-p)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-x),new ce(m,1-p)]}};function Rp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ri=class i extends Za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var bn=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let E=p*d-a;for(let _=0;_<c;_++){let b=_*u-r;x.push(b,-E,0),g.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let _=E+c*p,b=E+c*(p+1),P=E+1+c*(p+1),y=E+1+c*p;f.push(_,b,y),f.push(b,P,y)}this.setIndex(f),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vr=class i extends ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new C,x=new ce;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let E=p+m,_=E,b=E+n+1,P=E+n+2,y=E+1;o.push(_,b,y),o.push(b,P,y)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ut=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let E=[],_=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let y=P/t;u.x=-e*Math.cos(s+y*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+y*r)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(y+b,1-_),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=h[p][E+1],b=h[p][E],P=h[p+1][E],y=h[p+1][E+1];(p!==0||a>0)&&f.push(_,b,y),(p!==n-1||l<Math.PI)&&f.push(b,P,y)}this.setIndex(f),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xt=class i extends ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let g=x/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,E=(s+1)*f+x;a.push(g,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fi=class i extends ft{constructor(e=new es(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new ce,h=new C,u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function g(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),E(),p()}function m(_){h=e.getPointAt(_/t,h);let b=a.normals[_],P=a.binormals[_];for(let y=0;y<=s;y++){let R=y/s*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);l.x=M*b.x+I*P.x,l.y=M*b.y+I*P.y,l.z=M*b.z+I*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let b=1;b<=s;b++){let P=(s+1)*(_-1)+(b-1),y=(s+1)*_+(b-1),R=(s+1)*_+b,I=(s+1)*(_-1)+b;x.push(P,y,I),x.push(y,R,I)}}function E(){for(let _=0;_<=t;_++)for(let b=0;b<=s;b++)c.x=_/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var He=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var to=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},io=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=e,o=2*t-n;break;case sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=e,l=2*n-t;break;case sc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,E=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,_=(-1-f)*m+(1.5+f)*g+.5*x,b=f*m-f*g;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+E*a[c+P]+_*a[l+P]+b*a[u+P];return r}},so=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ro=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Va;var Ci=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=br;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="color";var oo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="number";var lo=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gr=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=br;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="vector";var ho=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new ho,uo=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wr=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new Ye,Wh=new C,Xh=new C,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var qh=new Ye,gr=new C,tc=new C,hc=class extends fo{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(gr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),s.makeTranslation(-gr.x,-gr.y,-gr.z),qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh,n.coordinateSystem,n.reversedDepth)}},Rn=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xr=class extends Ji{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends fo{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var po=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fc="\\[\\]\\.:\\/",Pp=new RegExp("["+Fc+"]","g"),Uc="[^"+Fc+"]",Ip="[^"+Fc.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Lp=/(WCOD+)?/.source.replace("WCOD",Ip),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Np=new RegExp("^"+Dp+Lp+Fp+Up+"$"),Op=["material","materials","bones","map"],dc=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=dc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var $s=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qr=class extends Wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){We("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Nc(i,e,t,n){let s=Bp(n);switch(t){case Ec:return i*e;case Qs:return i*e/s.components*s.byteLength;case Co:return i*e/s.components*s.byteLength;case Po:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case Tc:return i*e*3/s.components*s.byteLength;case Gt:return i*e*4/s.components*s.byteLength;case Do:return i*e*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:case No:return Math.max(i,16)*Math.max(e,8)/4;case Lo:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bp(i){switch(i){case an:case yc:return{byteLength:1,components:1};case Js:case Mc:case mi:return{byteLength:2,components:1};case Ao:case Ro:return{byteLength:2,components:4};case $n:case wo:case On:return{byteLength:4,components:1};case bc:case Sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function ud(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,k0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,cx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,fx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Hp,alphahash_pars_fragment:Vp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:$p,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Qp,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:l0,color_vertex:c0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:x0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:D0,lights_toon_fragment:F0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:H0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:$0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:j0,morphinstance_vertex:Q0,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:xm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:vm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Sm,shadowmap_vertex:Em,shadowmask_pars_fragment:Tm,skinbase_vertex:wm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Im,tonemapping_fragment:Dm,tonemapping_pars_fragment:Lm,transmission_fragment:Fm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:zm,background_vert:km,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:$m,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:Km,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:ex,meshbasic_frag:tx,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ax,meshnormal_frag:ox,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:dx,meshtoon_frag:fx,points_vert:px,points_frag:mx,shadow_vert:xx,shadow_frag:gx,sprite_vert:_x,sprite_frag:vx},Se={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Zn={basic:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Qt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Qt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Qt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Qt([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Qt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Qt([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Qt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Qt([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Qt([Se.common,Se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Qt([Se.lights,Se.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Zn.physical={uniforms:Qt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ol={r:0,b:0,g:0},ls=new Nn,yx=new Ye;function Mx(i,e,t,n,s,r,a){let o=new Ze(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function g(_){let b=!1,P=x(_);P===null?p(o,l):P&&P.isColor&&(p(P,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,b){let P=x(b);P&&(P.isCubeTexture||P.mapping===Yr)?(h===void 0&&(h=new we(new rt(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:os(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(b.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(ls)),h.material.toneMapped=at.getTransfer(P.colorSpace)!==dt,(u!==P||d!==P.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new we(new bn(2,2),new _t({name:"BackgroundMaterial",uniforms:os(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=at.getTransfer(P.colorSpace)!==dt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(ol,Dc(i)),n.buffers.color.setClear(ol.r,ol.g,ol.b,b,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:m,dispose:E}}function bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,D,N,G,k){let K=!1,F=u(G,N,D);r!==F&&(r=F,c(r.object)),K=f(S,G,N,k),K&&x(S,G,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(S,D,N,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,N){let G=N.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let K=k[D.id];K===void 0&&(K={},k[D.id]=K);let F=K[G];return F===void 0&&(F=d(l()),K[G]=F),F}function d(S){let D=[],N=[],G=[];for(let k=0;k<t;k++)D[k]=0,N[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:G,object:S,attributes:{},index:null}}function f(S,D,N,G){let k=r.attributes,K=D.attributes,F=0,te=N.getAttributes();for(let $ in te)if(te[$].location>=0){let fe=k[$],he=K[$];if(he===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==G}function x(S,D,N,G){let k={},K=D.attributes,F=0,te=N.getAttributes();for(let $ in te)if(te[$].location>=0){let fe=K[$];fe===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor));let he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),k[$]=he,F++}r.attributes=k,r.attributesNum=F,r.index=G}function g(){let S=r.newAttributes;for(let D=0,N=S.length;D<N;D++)S[D]=0}function m(S){p(S,0)}function p(S,D){let N=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;N[S]=1,G[S]===0&&(i.enableVertexAttribArray(S),G[S]=1),k[S]!==D&&(i.vertexAttribDivisor(S,D),k[S]=D)}function E(){let S=r.newAttributes,D=r.enabledAttributes;for(let N=0,G=D.length;N<G;N++)D[N]!==S[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function _(S,D,N,G,k,K,F){F===!0?i.vertexAttribIPointer(S,D,N,k,K):i.vertexAttribPointer(S,D,N,G,k,K)}function b(S,D,N,G){g();let k=G.attributes,K=N.getAttributes(),F=D.defaultAttributeValues;for(let te in K){let $=K[te];if($.location>=0){let ae=k[te];if(ae===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){let fe=ae.normalized,he=ae.itemSize,Te=e.get(ae);if(Te===void 0)continue;let ze=Te.buffer,nt=Te.type,je=Te.bytesPerElement,re=nt===i.INT||nt===i.UNSIGNED_INT||ae.gpuType===wo;if(ae.isInterleavedBufferAttribute){let le=ae.data,_e=le.stride,Le=ae.offset;if(le.isInstancedInterleavedBuffer){for(let Ce=0;Ce<$.locationSize;Ce++)p($.location+Ce,le.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)m($.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Ce=0;Ce<$.locationSize;Ce++)_($.location+Ce,he/$.locationSize,nt,fe,_e*je,(Le+he/$.locationSize*Ce)*je,re)}else{if(ae.isInstancedBufferAttribute){for(let le=0;le<$.locationSize;le++)p($.location+le,ae.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let le=0;le<$.locationSize;le++)m($.location+le);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let le=0;le<$.locationSize;le++)_($.location+le,he/$.locationSize,nt,fe,he*je,he/$.locationSize*le*je,re)}}else if(F!==void 0){let fe=F[te];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv($.location,fe);break;case 3:i.vertexAttrib3fv($.location,fe);break;case 4:i.vertexAttrib4fv($.location,fe);break;default:i.vertexAttrib1fv($.location,fe)}}}}E()}function P(){I();for(let S in n){let D=n[S];for(let N in D){let G=D[N];for(let k in G)h(G[k].object),delete G[k];delete D[N]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let N in D){let G=D[N];for(let k in G)h(G[k].object),delete G[k];delete D[N]}delete n[S.id]}function R(S){for(let D in n){let N=n[D];if(N[S.id]===void 0)continue;let G=N[S.id];for(let k in G)h(G[k].object),delete G[k];delete N[S.id]}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:E}}function Sx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Gt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==an&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=x>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:P,maxSamples:y}}function Tx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new An,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,_=E*4,b=p.clippingState||null;l.value=b,b=h(x,d,_,f);for(let P=0;P!==_;++P)b[P]=t[P];p.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==g;++_,b+=4)a.copy(u[_]).applyMatrix4(E,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function wx(i){let e=new WeakMap;function t(a,o){return o===Zs?a.mapping=ss:o===Eo&&(a.mapping=rs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Zs||o===Eo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Li=4,Hu=[.125,.215,.35,.446,.526,.582],hs=20,Ax=256,Qr=new Xr,Vu=new Ze,Oc=null,Bc=0,zc=0,kc=!1,Rx=new C,Fi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rx}=r;Oc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Oc,Bc,zc),this._renderer.xr.enabled=kc,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:mi,format:Gt,colorSpace:Gn,depthBuffer:!1},s=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Cx(r)),this._blurMaterial=Ix(r,e,t),this._ggxMaterial=Px(r,e,t)}return s}_compileMaterial(e){let t=new we(new ft,e);this._renderer.compile(t,Qr)}_sceneToCubeUV(e,t,n,s,r){let l=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Vu),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new we(new rt,new Vt({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,E=e.background;E?E.isColor&&(m.color.copy(E),e.background=null,p=!0):(m.color.copy(Vu),p=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):b===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let P=this._cubeSize;tr(s,b*P,_>2?P:0,P,P),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ss||e.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Qr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=.05+c*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-Li?n-x+Li:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=x-t,tr(r,m,p,3*g,2*g),s.setRenderTarget(r),s.render(o,Qr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=x-n,tr(e,m,p,3*g,2*g),s.setRenderTarget(e),s.render(o,Qr)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&it("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):hs;m>hs&&We(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let p=[],E=0;for(let R=0;R<hs;++R){let I=R/g,M=Math.exp(-I*I/2);p.push(M),R===0?E+=M:R<m&&(E+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let b=this._sizeLods[s],P=3*b*(s>_-Li?s-_+Li:0),y=4*(this._cubeSize-b);tr(t,P,y,3*b,2*b),l.setRenderTarget(t),l.render(u,Qr)}};function Cx(i){let e=[],t=[],n=[],s=i,r=i-Li+1+Hu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Li?l=Hu[a-i+Li-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,E=new Float32Array(g*x*f),_=new Float32Array(m*x*f),b=new Float32Array(p*x*f);for(let y=0;y<f;y++){let R=y%3*2/3-1,I=y>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];E.set(M,g*x*y),_.set(d,m*x*y);let S=[y,y,y,y,y,y];b.set(S,p*x*y)}let P=new ft;P.setAttribute("position",new Jt(E,g)),P.setAttribute("uv",new Jt(_,m)),P.setAttribute("faceIndex",new Jt(b,p)),n.push(new we(P,null)),s>Li&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Gu(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Px(i,e,t){return new _t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ax,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ix(i,e,t){let n=new Float32Array(hs),s=new C(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Wu(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Xu(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function Dx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Zs||l===Eo,h=l===ss||l===rs;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Fi(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Fi(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Os("WebGLRenderer: "+n+" extension not supported."),s}}}function Fx(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let E=f.array;g=f.version;for(let _=0,b=E.length;_<b;_+=3){let P=E[_+0],y=E[_+1],R=E[_+2];d.push(P,y,y,R,R,P)}}else if(x!==void 0){let E=x.array;g=x.version;for(let _=0,b=E.length/3-1;_<b;_+=3){let P=_+0,y=_+1,R=_+2;d.push(P,y,y,R,R,P)}}else return;let m=new(Rc(d)?Cr:Rr)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ux(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*a,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let E=0;E<x;E++)p+=f[E]*g[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ox(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let b=o.attributes.position.count*_,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*P*4*u),R=new wr(y,b,P,u);R.type=On,R.needsUpdate=!0;let I=_*4;for(let S=0;S<u;S++){let D=m[S],N=p[S],G=E[S],k=b*P*4*S;for(let K=0;K<D.count;K++){let F=K*I;f===!0&&(s.fromBufferAttribute(D,K),y[k+F+0]=s.x,y[k+F+1]=s.y,y[k+F+2]=s.z,y[k+F+3]=0),x===!0&&(s.fromBufferAttribute(N,K),y[k+F+4]=s.x,y[k+F+5]=s.y,y[k+F+6]=s.z,y[k+F+7]=0),g===!0&&(s.fromBufferAttribute(G,K),y[k+F+8]=s.x,y[k+F+9]=s.y,y[k+F+10]=s.z,y[k+F+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ce(b,P)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var dd=new sn,qu=new Qi(1,1),fd=new wr,pd=new ks,md=new Pr,Yu=[],$u=[],Zu=new Float32Array(16),Ju=new Float32Array(9),Ku=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),Bt(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),Bt(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Bt(t,n)}}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qu.compareFunction=Ac,r=qu):r=dd,t.setTexture2D(e||r,s)}function tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||md,s)}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function sg(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(i,e){i.uniform1fv(this.addr,e)}function ag(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function og(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function lg(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function cg(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hg(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ug(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dg(i,e){i.uniform1iv(this.addr,e)}function fg(i,e){i.uniform2iv(this.addr,e)}function pg(i,e){i.uniform3iv(this.addr,e)}function mg(i,e){i.uniform4iv(this.addr,e)}function xg(i,e){i.uniform1uiv(this.addr,e)}function gg(i,e){i.uniform2uiv(this.addr,e)}function _g(i,e){i.uniform3uiv(this.addr,e)}function vg(i,e){i.uniform4uiv(this.addr,e)}function yg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||dd,r[a])}function Mg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function bg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||md,r[a])}function Sg(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function Eg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return xg;case 36294:return gg;case 36295:return _g;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}var Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sg(t.type)}},Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function Tg(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ju(t,c===void 0?new Vc(o,i,e):new Gc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Wc(o),ju(t,u)),t=u}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Tg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wg=37297,Ag=0;function Rg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ed=new Qe;function Cg(i){at._getMatrix(ed,at.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rg(i.getShaderSource(e),o)}else return r}function Pg(i,e){let t=Cg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,e){let t;switch(e){case mu:t="Linear";break;case xu:t="Reinhard";break;case gu:t="Cineon";break;case So:t="ACESFilmic";break;case vu:t="AgX";break;case yu:t="Neutral";break;case _u:t="Custom";break;default:We("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new C;function Dg(){at.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ea(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Ng,Bg)}var Og=new Map;function Bg(i,e){let t=tt[e];if(t===void 0){let n=Og.get(e);if(n!==void 0)t=tt[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(zg,kg)}function kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Hg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function Wg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:e="ENVMAP_BLENDING_MULTIPLY";break;case fu:e="ENVMAP_BLENDING_MIX";break;case pu:e="ENVMAP_BLENDING_ADD";break}return e}function Xg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Hg(t),c=Vg(t),h=Gg(t),u=Wg(t),d=Xg(t),f=Lg(t),x=Fg(r),g=s.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?tt.tonemapping_pars_fragment:"",t.toneMapping!==pi?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Pg("linearToOutputTexel",t.outputColorSpace),Dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=Xc(a),a=nd(a,t),a=id(a,t),o=Xc(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===er?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===er?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+m+a,b=E+p+o,P=Qu(s,s.VERTEX_SHADER,_),y=Qu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,P),s.attachShader(g,y),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(D){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(P)||"",k=s.getShaderInfoLog(y)||"",K=N.trim(),F=G.trim(),te=k.trim(),$=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,y);else{let fe=td(s,P,"vertex"),he=td(s,y,"fragment");it("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+fe+`
`+he)}else K!==""?We("WebGLProgram: Program Info Log:",K):(F===""||te==="")&&(ae=!1);ae&&(D.diagnostics={runnable:$,programLog:K,vertexShader:{log:F,prefix:m},fragmentShader:{log:te,prefix:p}})}s.deleteShader(P),s.deleteShader(y),I=new nr(s,g),M=Ug(s,g)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,wg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=y,this}var Yg=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}};function $g(i,e,t,n,s,r,a){let o=new Ar,l=new qc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,D,N,G){let k=N.fog,K=G.geometry,F=M.isMeshStandardMaterial?N.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),$=te&&te.mapping===Yr?te.image.height:null,ae=x[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&We("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,he=fe!==void 0?fe.length:0,Te=0;K.morphAttributes.position!==void 0&&(Te=1),K.morphAttributes.normal!==void 0&&(Te=2),K.morphAttributes.color!==void 0&&(Te=3);let ze,nt,je,re;if(ae){let pt=Zn[ae];ze=pt.vertexShader,nt=pt.fragmentShader}else ze=M.vertexShader,nt=M.fragmentShader,l.update(M),je=l.getVertexShaderID(M),re=l.getFragmentShaderID(M);let le=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Le=G.isInstancedMesh===!0,Ce=G.isBatchedMesh===!0,z=!!M.map,ee=!!M.matcap,se=!!te,H=!!M.aoMap,T=!!M.lightMap,B=!!M.bumpMap,j=!!M.normalMap,q=!!M.displacementMap,O=!!M.emissiveMap,X=!!M.metalnessMap,Z=!!M.roughnessMap,Q=M.anisotropy>0,w=M.clearcoat>0,v=M.dispersion>0,L=M.iridescence>0,J=M.sheen>0,oe=M.transmission>0,Y=Q&&!!M.anisotropyMap,be=w&&!!M.clearcoatMap,ge=w&&!!M.clearcoatNormalMap,Pe=w&&!!M.clearcoatRoughnessMap,Me=L&&!!M.iridescenceMap,ue=L&&!!M.iridescenceThicknessMap,pe=J&&!!M.sheenColorMap,Be=J&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,Ae=!!M.specularColorMap,qe=!!M.specularIntensityMap,U=oe&&!!M.transmissionMap,Ee=oe&&!!M.thicknessMap,ve=!!M.gradientMap,ye=!!M.alphaMap,me=M.alphaTest>0,de=!!M.alphaHash,Fe=!!M.extensions,Je=pi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Je=i.toneMapping);let yt={shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:nt,defines:M.defines,customVertexShaderID:je,customFragmentShaderID:re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&G._colorsTexture!==null,instancing:Le,instancingColor:Le&&G.instanceColor!==null,instancingMorph:Le&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Gn,alphaToCoverage:!!M.alphaToCoverage,map:z,matcap:ee,envMap:se,envMapMode:se&&te.mapping,envMapCubeUVHeight:$,aoMap:H,lightMap:T,bumpMap:B,normalMap:j,displacementMap:d&&q,emissiveMap:O,normalMapObjectSpace:j&&M.normalMapType===Eu,normalMapTangentSpace:j&&M.normalMapType===wc,metalnessMap:X,roughnessMap:Z,anisotropy:Q,anisotropyMap:Y,clearcoat:w,clearcoatMap:be,clearcoatNormalMap:ge,clearcoatRoughnessMap:Pe,dispersion:v,iridescence:L,iridescenceMap:Me,iridescenceThicknessMap:ue,sheen:J,sheenColorMap:pe,sheenRoughnessMap:Be,specularMap:Oe,specularColorMap:Ae,specularIntensityMap:qe,transmission:oe,transmissionMap:U,thicknessMap:Ee,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Un&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:me,alphaHash:de,combine:M.combine,mapUv:z&&g(M.map.channel),aoMapUv:H&&g(M.aoMap.channel),lightMapUv:T&&g(M.lightMap.channel),bumpMapUv:B&&g(M.bumpMap.channel),normalMapUv:j&&g(M.normalMap.channel),displacementMapUv:q&&g(M.displacementMap.channel),emissiveMapUv:O&&g(M.emissiveMap.channel),metalnessMapUv:X&&g(M.metalnessMap.channel),roughnessMapUv:Z&&g(M.roughnessMap.channel),anisotropyMapUv:Y&&g(M.anisotropyMap.channel),clearcoatMapUv:be&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(M.sheenRoughnessMap.channel),specularMapUv:Oe&&g(M.specularMap.channel),specularColorMapUv:Ae&&g(M.specularColorMap.channel),specularIntensityMapUv:qe&&g(M.specularIntensityMap.channel),transmissionMapUv:U&&g(M.transmissionMap.channel),thicknessMapUv:Ee&&g(M.thicknessMap.channel),alphaMapUv:ye&&g(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(j||Q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(z||ye),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:z&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:O&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Et,flipSided:M.side===St,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(E(S,M),_(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function E(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let S=x[M.type],D;if(S){let N=Zn[S];D=Uu.clone(N.uniforms)}else D=M.uniforms;return D}function P(M,S){let D;for(let N=0,G=h.length;N<G;N++){let k=h[N];if(k.cacheKey===S){D=k,++D.usedTimes;break}}return D===void 0&&(D=new qg(i,S,M,r),h.push(D)),D}function y(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:y,releaseShaderCache:R,programs:h,dispose:I}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,x,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Jg),n.length>1&&n.sort(d||ad),s.length>1&&s.sort(d||ad)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Kg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ze};break;case"SpotLight":t={position:new C,direction:new C,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e_=0;function t_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n_(i){let e=new jg,t=Qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new Ye,a=new Ye;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,E=0,_=0,b=0,P=0,y=0,R=0;c.sort(t_);for(let M=0,S=c.length;M<S;M++){let D=c[M],N=D.color,G=D.intensity,k=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],G);R++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,$=t.get(D);$.shadowIntensity=te.intensity,$.shadowBias=te.bias,$.shadowNormalBias=te.normalBias,$.shadowRadius=te.radius,$.shadowMapSize=te.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=D.shadow.matrix,E++}n.directional[f]=F,f++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(N).multiplyScalar(G),F.distance=k,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[g]=F;let te=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,te.updateMatrices(D),D.castShadow&&y++),n.spotLightMatrix[g]=te.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=te.intensity,$.shadowBias=te.bias,$.shadowNormalBias=te.normalBias,$.shadowRadius=te.radius,$.shadowMapSize=te.mapSize,n.spotShadow[g]=$,n.spotShadowMap[g]=K,b++}g++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(N).multiplyScalar(G),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=F,m++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let te=D.shadow,$=t.get(D);$.shadowIntensity=te.intensity,$.shadowBias=te.bias,$.shadowNormalBias=te.normalBias,$.shadowRadius=te.radius,$.shadowMapSize=te.mapSize,$.shadowCameraNear=te.camera.near,$.shadowCameraFar=te.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=K,n.pointShadowMatrix[x]=D.shadow.matrix,_++}n.point[x]=F,x++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(G),F.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==_||I.numSpotShadows!==b||I.numSpotMaps!==P||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+P-y,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=R,I.directionalLength=f,I.pointLength=x,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=_,I.numSpotShadows=b,I.numSpotMaps=P,I.numLightProbes=R,n.version=e_++)}function l(c,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let _=c[p];if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ld(i){let e=new n_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function i_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ld(i),e.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`;function a_(i,e,t){let n=new Vs,s=new ce,r=new ce,a=new lt,o=new to({depthPacking:Su}),l=new no,c={},h=t.maxTextureSize,u={[nn]:St,[St]:nn,[Et]:Et},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ft;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new we(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(y,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(qn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==Xn&&this.type===Xn,k=p===Xn&&this.type!==Xn;for(let K=0,F=y.length;K<F;K++){let te=y[K],$=te.shadow;if($===void 0){We("WebGLShadowMap:",te,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ae=$.getFrameExtents();if(s.multiply(ae),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,$.mapSize.y=r.y)),$.map===null||G===!0||k===!0){let he=this.type!==Xn?{minFilter:Kt,magFilter:Kt}:{};$.map!==null&&$.map.dispose(),$.map=new vn(s.x,s.y,he),$.map.texture.name=te.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let fe=$.getViewportCount();for(let he=0;he<fe;he++){let Te=$.getViewport(he);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),N.viewport(a),$.updateMatrices(te,he),n=$.getFrustum(),b(R,I,$.camera,te,this.type)}$.isPointLightShadow!==!0&&this.type===Xn&&E($,I),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,D)};function E(y,R){let I=e.update(g);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,g,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(R,null,I,f,g,null)}function _(y,R,I,M){let S=null,D=I.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)S=D;else if(S=I.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=S.uuid,G=R.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let K=k[G];K===void 0&&(K=S.clone(),k[G]=K,R.addEventListener("dispose",P)),S=K}if(S.visible=R.visible,S.wireframe=R.wireframe,M===Xn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=I}return S}function b(y,R,I,M,S){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Xn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);let G=e.update(y),k=y.material;if(Array.isArray(k)){let K=G.groups;for(let F=0,te=K.length;F<te;F++){let $=K[F],ae=k[$.materialIndex];if(ae&&ae.visible){let fe=_(y,ae,M,S);y.onBeforeShadow(i,y,R,I,G,fe,$),i.renderBufferDirect(I,null,G,fe,y,$),y.onAfterShadow(i,y,R,I,G,fe,$)}}}else if(k.visible){let K=_(y,k,M,S);y.onBeforeShadow(i,y,R,I,G,K,null),i.renderBufferDirect(I,null,G,K,y,null),y.onAfterShadow(i,y,R,I,G,K,null)}}let N=y.children;for(let G=0,k=N.length;G<k;G++)b(N[G],R,I,M,S)}function P(y){y.target.removeEventListener("dispose",P);for(let I in c){let M=c[I],S=y.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var o_={[xo]:go,[_o]:Mo,[vo]:bo,[$i]:yo,[go]:xo,[Mo]:_o,[bo]:vo,[yo]:$i};function l_(i,e){function t(){let U=!1,Ee=new lt,ve=null,ye=new lt(0,0,0,0);return{setMask:function(me){ve!==me&&!U&&(i.colorMask(me,me,me,me),ve=me)},setLocked:function(me){U=me},setClear:function(me,de,Fe,Je,yt){yt===!0&&(me*=Je,de*=Je,Fe*=Je),Ee.set(me,de,Fe,Je),ye.equals(Ee)===!1&&(i.clearColor(me,de,Fe,Je),ye.copy(Ee))},reset:function(){U=!1,ve=null,ye.set(-1,0,0,0)}}}function n(){let U=!1,Ee=!1,ve=null,ye=null,me=null;return{setReversed:function(de){if(Ee!==de){let Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Ee=de;let Je=me;me=null,this.setClear(Je)}},getReversed:function(){return Ee},setTest:function(de){de?le(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(de){ve!==de&&!U&&(i.depthMask(de),ve=de)},setFunc:function(de){if(Ee&&(de=o_[de]),ye!==de){switch(de){case xo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=de}},setLocked:function(de){U=de},setClear:function(de){me!==de&&(Ee&&(de=1-de),i.clearDepth(de),me=de)},reset:function(){U=!1,ve=null,ye=null,me=null,Ee=!1}}}function s(){let U=!1,Ee=null,ve=null,ye=null,me=null,de=null,Fe=null,Je=null,yt=null;return{setTest:function(pt){U||(pt?le(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(pt){Ee!==pt&&!U&&(i.stencilMask(pt),Ee=pt)},setFunc:function(pt,Hn,Pn){(ve!==pt||ye!==Hn||me!==Pn)&&(i.stencilFunc(pt,Hn,Pn),ve=pt,ye=Hn,me=Pn)},setOp:function(pt,Hn,Pn){(de!==pt||Fe!==Hn||Je!==Pn)&&(i.stencilOp(pt,Hn,Pn),de=pt,Fe=Hn,Je=Pn)},setLocked:function(pt){U=pt},setClear:function(pt){yt!==pt&&(i.clearStencil(pt),yt=pt)},reset:function(){U=!1,Ee=null,ve=null,ye=null,me=null,de=null,Fe=null,Je=null,yt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,E=null,_=null,b=null,P=null,y=null,R=new Ze(0,0,0),I=0,M=!1,S=null,D=null,N=null,G=null,k=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,te=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec($)[1]),F=te>=1):$.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=te>=2);let ae=null,fe={},he=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),ze=new lt().fromArray(he),nt=new lt().fromArray(Te);function je(U,Ee,ve,ye){let me=new Uint8Array(4),de=i.createTexture();i.bindTexture(U,de),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ve;Fe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Ee+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return de}let re={};re[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc($i),B(!1),j(fc),le(i.CULL_FACE),H(qn);function le(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function _e(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Le(U,Ee){return u[U]!==Ee?(i.bindFramebuffer(U,Ee),u[U]=Ee,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Ce(U,Ee){let ve=f,ye=!1;if(U){ve=d.get(Ee),ve===void 0&&(ve=[],d.set(Ee,ve));let me=U.textures;if(ve.length!==me.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Fe=me.length;de<Fe;de++)ve[de]=i.COLOR_ATTACHMENT0+de;ve.length=me.length,ye=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ve)}function z(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let ee={[wi]:i.FUNC_ADD,[Jh]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};ee[jh]=i.MIN,ee[Qh]=i.MAX;let se={[eu]:i.ZERO,[tu]:i.ONE,[nu]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function H(U,Ee,ve,ye,me,de,Fe,Je,yt,pt){if(U===qn){g===!0&&(_e(i.BLEND),g=!1);return}if(g===!1&&(le(i.BLEND),g=!0),U!==Zh){if(U!==m||pt!==M){if((p!==wi||b!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,b=wi),pt)switch(U){case Un:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",U);break}else switch(U){case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xc:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",U);break}E=null,_=null,P=null,y=null,R.set(0,0,0),I=0,m=U,M=pt}return}me=me||Ee,de=de||ve,Fe=Fe||ye,(Ee!==p||me!==b)&&(i.blendEquationSeparate(ee[Ee],ee[me]),p=Ee,b=me),(ve!==E||ye!==_||de!==P||Fe!==y)&&(i.blendFuncSeparate(se[ve],se[ye],se[de],se[Fe]),E=ve,_=ye,P=de,y=Fe),(Je.equals(R)===!1||yt!==I)&&(i.blendColor(Je.r,Je.g,Je.b,yt),R.copy(Je),I=yt),m=U,M=!1}function T(U,Ee){U.side===Et?_e(i.CULL_FACE):le(i.CULL_FACE);let ve=U.side===St;Ee&&(ve=!ve),B(ve),U.blending===Un&&U.transparent===!1?H(qn):H(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ye=U.stencilWrite;o.setTest(ye),ye&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),O(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function B(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function j(U){U!==Yh?(le(i.CULL_FACE),U!==D&&(U===fc?i.cullFace(i.BACK):U===$h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),D=U}function q(U){U!==N&&(F&&i.lineWidth(U),N=U)}function O(U,Ee,ve){U?(le(i.POLYGON_OFFSET_FILL),(G!==Ee||k!==ve)&&(i.polygonOffset(Ee,ve),G=Ee,k=ve)):_e(i.POLYGON_OFFSET_FILL)}function X(U){U?le(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Z(U){U===void 0&&(U=i.TEXTURE0+K-1),ae!==U&&(i.activeTexture(U),ae=U)}function Q(U,Ee,ve){ve===void 0&&(ae===null?ve=i.TEXTURE0+K-1:ve=ae);let ye=fe[ve];ye===void 0&&(ye={type:void 0,texture:void 0},fe[ve]=ye),(ye.type!==U||ye.texture!==Ee)&&(ae!==ve&&(i.activeTexture(ve),ae=ve),i.bindTexture(U,Ee||re[U]),ye.type=U,ye.texture=Ee)}function w(){let U=fe[ae];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function J(){try{i.texSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function oe(){try{i.texSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function ge(){try{i.texStorage2D(...arguments)}catch(U){U("WebGLState:",U)}}function Pe(){try{i.texStorage3D(...arguments)}catch(U){U("WebGLState:",U)}}function Me(){try{i.texImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function ue(){try{i.texImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function pe(U){ze.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ze.copy(U))}function Be(U){nt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),nt.copy(U))}function Oe(U,Ee){let ve=c.get(Ee);ve===void 0&&(ve=new WeakMap,c.set(Ee,ve));let ye=ve.get(U);ye===void 0&&(ye=i.getUniformBlockIndex(Ee,U.name),ve.set(U,ye))}function Ae(U,Ee){let ye=c.get(Ee).get(U);l.get(Ee)!==ye&&(i.uniformBlockBinding(Ee,ye,U.__bindingPointIndex),l.set(Ee,ye))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,fe={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,E=null,_=null,b=null,P=null,y=null,R=new Ze(0,0,0),I=0,M=!1,S=null,D=null,N=null,G=null,k=null,ze.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:_e,bindFramebuffer:Le,drawBuffers:Ce,useProgram:z,setBlending:H,setMaterial:T,setFlipSided:B,setCullFace:j,setLineWidth:q,setPolygonOffset:O,setScissorTest:X,activeTexture:Z,bindTexture:Q,unbindTexture:w,compressedTexImage2D:v,compressedTexImage3D:L,texImage2D:Me,texImage3D:ue,updateUBOMapping:Oe,uniformBlockBinding:Ae,texStorage2D:ge,texStorage3D:Pe,texSubImage2D:J,texSubImage3D:oe,compressedTexSubImage2D:Y,compressedTexSubImage3D:be,scissor:pe,viewport:Be,reset:qe}}function c_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,v){return f?new OffscreenCanvas(w,v):Tr("canvas")}function g(w,v,L){let J=1,oe=Q(w);if((oe.width>L||oe.height>L)&&(J=L/Math.max(oe.width,oe.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(J*oe.width),be=Math.floor(J*oe.height);u===void 0&&(u=x(Y,be));let ge=v?x(Y,be):u;return ge.width=Y,ge.height=be,ge.getContext("2d").drawImage(w,0,0,Y,be),We("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Y+"x"+be+")."),ge}else return"data"in w&&We("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,v,L,J,oe=!1){if(w!==null){if(i[w]!==void 0)return i[w];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=v;if(v===i.RED&&(L===i.FLOAT&&(Y=i.R32F),L===i.HALF_FLOAT&&(Y=i.R16F),L===i.UNSIGNED_BYTE&&(Y=i.R8)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.R8UI),L===i.UNSIGNED_SHORT&&(Y=i.R16UI),L===i.UNSIGNED_INT&&(Y=i.R32UI),L===i.BYTE&&(Y=i.R8I),L===i.SHORT&&(Y=i.R16I),L===i.INT&&(Y=i.R32I)),v===i.RG&&(L===i.FLOAT&&(Y=i.RG32F),L===i.HALF_FLOAT&&(Y=i.RG16F),L===i.UNSIGNED_BYTE&&(Y=i.RG8)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RG8UI),L===i.UNSIGNED_SHORT&&(Y=i.RG16UI),L===i.UNSIGNED_INT&&(Y=i.RG32UI),L===i.BYTE&&(Y=i.RG8I),L===i.SHORT&&(Y=i.RG16I),L===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),L===i.UNSIGNED_INT&&(Y=i.RGB32UI),L===i.BYTE&&(Y=i.RGB8I),L===i.SHORT&&(Y=i.RGB16I),L===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),L===i.UNSIGNED_INT&&(Y=i.RGBA32UI),L===i.BYTE&&(Y=i.RGBA8I),L===i.SHORT&&(Y=i.RGBA16I),L===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let be=oe?Sr:at.getTransfer(J);L===i.FLOAT&&(Y=i.RGBA32F),L===i.HALF_FLOAT&&(Y=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Y=be===dt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(w,v){let L;return w?v===null||v===$n||v===Ks?L=i.DEPTH24_STENCIL8:v===On?L=i.DEPTH32F_STENCIL8:v===Js&&(L=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$n||v===Ks?L=i.DEPTH_COMPONENT24:v===On?L=i.DEPTH_COMPONENT32F:v===Js&&(L=i.DEPTH_COMPONENT16),L}function P(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Kt&&w.minFilter!==Nt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function y(w){let v=w.target;v.removeEventListener("dispose",y),I(v),v.isVideoTexture&&h.delete(v)}function R(w){let v=w.target;v.removeEventListener("dispose",R),S(v)}function I(w){let v=n.get(w);if(v.__webglInit===void 0)return;let L=w.source,J=d.get(L);if(J){let oe=J[v.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(w),Object.keys(J).length===0&&d.delete(L)}n.remove(w)}function M(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let L=w.source,J=d.get(L);delete J[v.__cacheKey],a.memory.textures--}function S(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let oe=0;oe<v.__webglFramebuffer[J].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[J][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let L=w.textures;for(let J=0,oe=L.length;J<oe;J++){let Y=n.get(L[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(L[J])}n.remove(w)}let D=0;function N(){D=0}function G(){let w=D;return w>=s.maxTextures&&We("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function k(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function K(w,v){let L=n.get(w);if(w.isVideoTexture&&X(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&L.__version!==w.version){let J=w.image;if(J===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{re(L,w,v);return}}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function F(w,v){let L=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){re(L,w,v);return}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function te(w,v){let L=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){re(L,w,v);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function $(w,v){let L=n.get(w);if(w.version>0&&L.__version!==w.version){le(L,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let ae={[_n]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},fe={[Kt]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},he={[Tu]:i.NEVER,[Iu]:i.ALWAYS,[wu]:i.LESS,[Ac]:i.LEQUAL,[Au]:i.EQUAL,[Pu]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function Te(w,v){if(v.type===On&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Nt||v.magFilter===To||v.magFilter===$r||v.magFilter===Yn||v.minFilter===Nt||v.minFilter===To||v.minFilter===$r||v.minFilter===Yn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ae[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ae[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ae[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,fe[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,he[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Kt||v.minFilter!==$r&&v.minFilter!==Yn||v.type===On&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ze(w,v){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",y));let J=v.source,oe=d.get(J);oe===void 0&&(oe={},d.set(J,oe));let Y=k(v);if(Y!==w.__cacheKey){oe[Y]===void 0&&(oe[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),oe[Y].usedTimes++;let be=oe[w.__cacheKey];be!==void 0&&(oe[w.__cacheKey].usedTimes--,be.usedTimes===0&&M(v)),w.__cacheKey=Y,w.__webglTexture=oe[Y].texture}return L}function nt(w,v,L){return Math.floor(Math.floor(w/L)/v)}function je(w,v,L,J){let Y=w.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,J,v.data);else{Y.sort((ue,pe)=>ue.start-pe.start);let be=0;for(let ue=1;ue<Y.length;ue++){let pe=Y[be],Be=Y[ue],Oe=pe.start+pe.count,Ae=nt(Be.start,v.width,4),qe=nt(pe.start,v.width,4);Be.start<=Oe+1&&Ae===qe&&nt(Be.start+Be.count-1,v.width,4)===Ae?pe.count=Math.max(pe.count,Be.start+Be.count-pe.start):(++be,Y[be]=Be)}Y.length=be+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ue=0,pe=Y.length;ue<pe;ue++){let Be=Y[ue],Oe=Math.floor(Be.start/4),Ae=Math.ceil(Be.count/4),qe=Oe%v.width,U=Math.floor(Oe/v.width),Ee=Ae,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,qe,U,Ee,ve,L,J,v.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function re(w,v,L){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let oe=ze(w,v),Y=v.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+L);let be=n.get(Y);if(Y.version!==be.__version||oe===!0){t.activeTexture(i.TEXTURE0+L);let ge=at.getPrimaries(at.workingColorSpace),Pe=v.colorSpace===xi?null:at.getPrimaries(v.colorSpace),Me=v.colorSpace===xi||ge===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ue=g(v.image,!1,s.maxTextureSize);ue=Z(v,ue);let pe=r.convert(v.format,v.colorSpace),Be=r.convert(v.type),Oe=_(v.internalFormat,pe,Be,v.colorSpace,v.isVideoTexture);Te(J,v);let Ae,qe=v.mipmaps,U=v.isVideoTexture!==!0,Ee=be.__version===void 0||oe===!0,ve=Y.dataReady,ye=P(v,ue);if(v.isDepthTexture)Oe=b(v.format===js,v.type),Ee&&(U?t.texStorage2D(i.TEXTURE_2D,1,Oe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ue.width,ue.height,0,pe,Be,null));else if(v.isDataTexture)if(qe.length>0){U&&Ee&&t.texStorage2D(i.TEXTURE_2D,ye,Oe,qe[0].width,qe[0].height);for(let me=0,de=qe.length;me<de;me++)Ae=qe[me],U?ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae.width,Ae.height,pe,Be,Ae.data):t.texImage2D(i.TEXTURE_2D,me,Oe,Ae.width,Ae.height,0,pe,Be,Ae.data);v.generateMipmaps=!1}else U?(Ee&&t.texStorage2D(i.TEXTURE_2D,ye,Oe,ue.width,ue.height),ve&&je(v,ue,pe,Be)):t.texImage2D(i.TEXTURE_2D,0,Oe,ue.width,ue.height,0,pe,Be,ue.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Oe,qe[0].width,qe[0].height,ue.depth);for(let me=0,de=qe.length;me<de;me++)if(Ae=qe[me],v.format!==Gt)if(pe!==null)if(U){if(ve)if(v.layerUpdates.size>0){let Fe=Nc(Ae.width,Ae.height,v.format,v.type);for(let Je of v.layerUpdates){let yt=Ae.data.subarray(Je*Fe/Ae.data.BYTES_PER_ELEMENT,(Je+1)*Fe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Je,Ae.width,Ae.height,1,pe,yt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,ue.depth,pe,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Oe,Ae.width,Ae.height,ue.depth,0,Ae.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ae.width,Ae.height,ue.depth,pe,Be,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Oe,Ae.width,Ae.height,ue.depth,0,pe,Be,Ae.data)}else{U&&Ee&&t.texStorage2D(i.TEXTURE_2D,ye,Oe,qe[0].width,qe[0].height);for(let me=0,de=qe.length;me<de;me++)Ae=qe[me],v.format!==Gt?pe!==null?U?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ae.width,Ae.height,pe,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Oe,Ae.width,Ae.height,0,Ae.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae.width,Ae.height,pe,Be,Ae.data):t.texImage2D(i.TEXTURE_2D,me,Oe,Ae.width,Ae.height,0,pe,Be,Ae.data)}else if(v.isDataArrayTexture)if(U){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Oe,ue.width,ue.height,ue.depth),ve)if(v.layerUpdates.size>0){let me=Nc(ue.width,ue.height,v.format,v.type);for(let de of v.layerUpdates){let Fe=ue.data.subarray(de*me/ue.data.BYTES_PER_ELEMENT,(de+1)*me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ue.width,ue.height,1,pe,Be,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,pe,Be,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ue.width,ue.height,ue.depth,0,pe,Be,ue.data);else if(v.isData3DTexture)U?(Ee&&t.texStorage3D(i.TEXTURE_3D,ye,Oe,ue.width,ue.height,ue.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,pe,Be,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ue.width,ue.height,ue.depth,0,pe,Be,ue.data);else if(v.isFramebufferTexture){if(Ee)if(U)t.texStorage2D(i.TEXTURE_2D,ye,Oe,ue.width,ue.height);else{let me=ue.width,de=ue.height;for(let Fe=0;Fe<ye;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Oe,me,de,0,pe,Be,null),me>>=1,de>>=1}}else if(qe.length>0){if(U&&Ee){let me=Q(qe[0]);t.texStorage2D(i.TEXTURE_2D,ye,Oe,me.width,me.height)}for(let me=0,de=qe.length;me<de;me++)Ae=qe[me],U?ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,pe,Be,Ae):t.texImage2D(i.TEXTURE_2D,me,Oe,pe,Be,Ae);v.generateMipmaps=!1}else if(U){if(Ee){let me=Q(ue);t.texStorage2D(i.TEXTURE_2D,ye,Oe,me.width,me.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Be,ue)}else t.texImage2D(i.TEXTURE_2D,0,Oe,pe,Be,ue);m(v)&&p(J),be.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function le(w,v,L){if(v.image.length!==6)return;let J=ze(w,v),oe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+L);let Y=n.get(oe);if(oe.version!==Y.__version||J===!0){t.activeTexture(i.TEXTURE0+L);let be=at.getPrimaries(at.workingColorSpace),ge=v.colorSpace===xi?null:at.getPrimaries(v.colorSpace),Pe=v.colorSpace===xi||be===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Me=v.isCompressedTexture||v.image[0].isCompressedTexture,ue=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let de=0;de<6;de++)!Me&&!ue?pe[de]=g(v.image[de],!0,s.maxCubemapSize):pe[de]=ue?v.image[de].image:v.image[de],pe[de]=Z(v,pe[de]);let Be=pe[0],Oe=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),qe=_(v.internalFormat,Oe,Ae,v.colorSpace),U=v.isVideoTexture!==!0,Ee=Y.__version===void 0||J===!0,ve=oe.dataReady,ye=P(v,Be);Te(i.TEXTURE_CUBE_MAP,v);let me;if(Me){U&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,qe,Be.width,Be.height);for(let de=0;de<6;de++){me=pe[de].mipmaps;for(let Fe=0;Fe<me.length;Fe++){let Je=me[Fe];v.format!==Gt?Oe!==null?U?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Je.width,Je.height,Oe,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,qe,Je.width,Je.height,0,Je.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Je.width,Je.height,Oe,Ae,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,qe,Je.width,Je.height,0,Oe,Ae,Je.data)}}}else{if(me=v.mipmaps,U&&Ee){me.length>0&&ye++;let de=Q(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,qe,de.width,de.height)}for(let de=0;de<6;de++)if(ue){U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,pe[de].width,pe[de].height,Oe,Ae,pe[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,qe,pe[de].width,pe[de].height,0,Oe,Ae,pe[de].data);for(let Fe=0;Fe<me.length;Fe++){let yt=me[Fe].image[de].image;U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,yt.width,yt.height,Oe,Ae,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,qe,yt.width,yt.height,0,Oe,Ae,yt.data)}}else{U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Oe,Ae,pe[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,qe,Oe,Ae,pe[de]);for(let Fe=0;Fe<me.length;Fe++){let Je=me[Fe];U?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,Oe,Ae,Je.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,qe,Oe,Ae,Je.image[de])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),Y.__version=oe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function _e(w,v,L,J,oe,Y){let be=r.convert(L.format,L.colorSpace),ge=r.convert(L.type),Pe=_(L.internalFormat,be,ge,L.colorSpace),Me=n.get(v),ue=n.get(L);if(ue.__renderTarget=v,!Me.__hasExternalTextures){let pe=Math.max(1,v.width>>Y),Be=Math.max(1,v.height>>Y);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Y,Pe,pe,Be,v.depth,0,be,ge,null):t.texImage2D(oe,Y,Pe,pe,Be,0,be,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),O(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,oe,ue.__webglTexture,0,q(v)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,oe,ue.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(w,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let J=v.depthTexture,oe=J&&J.isDepthTexture?J.type:null,Y=b(v.stencilBuffer,oe),be=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=q(v);O(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Y,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,w)}else{let J=v.textures;for(let oe=0;oe<J.length;oe++){let Y=J[oe],be=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),Pe=_(Y.internalFormat,be,ge,Y.colorSpace),Me=q(v);L&&O(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Pe,v.width,v.height):O(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,Pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);let oe=J.__webglTexture,Y=q(v);if(v.depthTexture.format===Us)O(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(v.depthTexture.format===js)O(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function z(w){let v=n.get(w),L=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",oe)};J.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=J}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let J=w.texture.mipmaps;J&&J.length>0?Ce(v.__webglFramebuffer[0],w):Ce(v.__webglFramebuffer,w)}else if(L){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),Le(v.__webglDepthbuffer[J],w,!1);else{let oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Y)}}else{let J=w.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Le(v.__webglDepthbuffer,w,!1);else{let oe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(w,v,L){let J=n.get(w);v!==void 0&&_e(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&z(w)}function se(w){let v=w.texture,L=n.get(w),J=n.get(v);w.addEventListener("dispose",R);let oe=w.textures,Y=w.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,a.memory.textures++),Y){L.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[ge]=[];for(let Pe=0;Pe<v.mipmaps.length;Pe++)L.__webglFramebuffer[ge][Pe]=i.createFramebuffer()}else L.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let ge=0;ge<v.mipmaps.length;ge++)L.__webglFramebuffer[ge]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(be)for(let ge=0,Pe=oe.length;ge<Pe;ge++){let Me=n.get(oe[ge]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&O(w)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let Pe=oe[ge];L.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ge]);let Me=r.convert(Pe.format,Pe.colorSpace),ue=r.convert(Pe.type),pe=_(Pe.internalFormat,Me,ue,Pe.colorSpace,w.isXRRenderTarget===!0),Be=q(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,pe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,L.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(L.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Te(i.TEXTURE_CUBE_MAP,v);for(let ge=0;ge<6;ge++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)_e(L.__webglFramebuffer[ge][Pe],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Pe);else _e(L.__webglFramebuffer[ge],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ge=0,Pe=oe.length;ge<Pe;ge++){let Me=oe[ge],ue=n.get(Me),pe=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ue.__webglTexture),Te(pe,Me),_e(L.__webglFramebuffer,w,Me,i.COLOR_ATTACHMENT0+ge,pe,0),m(Me)&&p(pe)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ge=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,J.__webglTexture),Te(ge,v),v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)_e(L.__webglFramebuffer[Pe],w,v,i.COLOR_ATTACHMENT0,ge,Pe);else _e(L.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,ge,0);m(v)&&p(ge),t.unbindTexture()}w.depthBuffer&&z(w)}function H(w){let v=w.textures;for(let L=0,J=v.length;L<J;L++){let oe=v[L];if(m(oe)){let Y=E(w),be=n.get(oe).__webglTexture;t.bindTexture(Y,be),p(Y),t.unbindTexture()}}}let T=[],B=[];function j(w){if(w.samples>0){if(O(w)===!1){let v=w.textures,L=w.width,J=w.height,oe=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(w),ge=v.length>1;if(ge)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Pe=w.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let ue=n.get(v[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,L,J,0,0,L,J,oe,i.NEAREST),l===!0&&(T.length=0,B.length=0,T.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(T.push(Y),B.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,T))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let ue=n.get(v[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function q(w){return Math.min(s.maxSamples,w.samples)}function O(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function X(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Z(w,v){let L=w.colorSpace,J=w.format,oe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==Gn&&L!==xi&&(at.getTransfer(L)===dt?(J!==Gt||oe!==an)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",L)),v}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=F,this.setTexture3D=te,this.setTextureCube=$,this.rebindTextures=ee,this.setupRenderTarget=se,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=O}function h_(i,e){function t(n,s=xi){let r,a=at.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yc)return i.BYTE;if(n===Mc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Tc)return i.RGB;if(n===Gt)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Qs)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Po)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===Zr||n===Jr||n===Kr||n===jr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Fo||n===Uo||n===No)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new $c,p={},E=t.getContextAttributes(),_=null,b=null,P=[],y=[],R=new ce,I=null,M=new Wt;M.viewport=new lt;let S=new Wt;S.viewport=new lt;let D=[M,S],N=new po,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let le=P[re];return le===void 0&&(le=new Hs,P[re]=le),le.getTargetRaySpace()},this.getControllerGrip=function(re){let le=P[re];return le===void 0&&(le=new Hs,P[re]=le),le.getGripSpace()},this.getHand=function(re){let le=P[re];return le===void 0&&(le=new Hs,P[re]=le),le.getHandSpace()};function K(re){let le=y.indexOf(re.inputSource);if(le===-1)return;let _e=P[le];_e!==void 0&&(_e.update(re.inputSource,re.frame,c||a),_e.dispatchEvent({type:re.type,data:re.inputSource}))}function F(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",te);for(let re=0;re<P.length;re++){let le=y[re];le!==null&&(y[re]=null,P[re].disconnect(le))}G=null,k=null,m.reset();for(let re in p)delete p[re];e.setRenderTarget(_),f=null,d=null,u=null,s=null,b=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",F),s.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,Ce=null;E.depth&&(Ce=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=E.stencil?js:Us,Le=E.stencil?Ks:$n);let z={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(z),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new vn(d.textureWidth,d.textureHeight,{format:Gt,type:an,depthTexture:new Qi(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new vn(f.framebufferWidth,f.framebufferHeight,{format:Gt,type:an,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(re){for(let le=0;le<re.removed.length;le++){let _e=re.removed[le],Le=y.indexOf(_e);Le>=0&&(y[Le]=null,P[Le].disconnect(_e))}for(let le=0;le<re.added.length;le++){let _e=re.added[le],Le=y.indexOf(_e);if(Le===-1){for(let z=0;z<P.length;z++)if(z>=y.length){y.push(_e),Le=z;break}else if(y[z]===null){y[z]=_e,Le=z;break}if(Le===-1)break}let Ce=P[Le];Ce&&Ce.connect(_e)}}let $=new C,ae=new C;function fe(re,le,_e){$.setFromMatrixPosition(le.matrixWorld),ae.setFromMatrixPosition(_e.matrixWorld);let Le=$.distanceTo(ae),Ce=le.projectionMatrix.elements,z=_e.projectionMatrix.elements,ee=Ce[14]/(Ce[10]-1),se=Ce[14]/(Ce[10]+1),H=(Ce[9]+1)/Ce[5],T=(Ce[9]-1)/Ce[5],B=(Ce[8]-1)/Ce[0],j=(z[8]+1)/z[0],q=ee*B,O=ee*j,X=Le/(-B+j),Z=X*-B;if(le.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Z),re.translateZ(X),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ce[10]===-1)re.projectionMatrix.copy(le.projectionMatrix),re.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Q=ee+X,w=se+X,v=q-Z,L=O+(Le-Z),J=H*se/w*Q,oe=T*se/w*Q;re.projectionMatrix.makePerspective(v,L,J,oe,Q,w),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function he(re,le){le===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(le.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let le=re.near,_e=re.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),N.near=S.near=M.near=le,N.far=S.far=M.far=_e,(G!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,k=N.far),N.layers.mask=re.layers.mask|6,M.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let Le=re.parent,Ce=N.cameras;he(N,Le);for(let z=0;z<Ce.length;z++)he(Ce[z],Le);Ce.length===2?fe(N,M,S):N.projectionMatrix.copy(M.projectionMatrix),Te(re,N,Le)};function Te(re,le,_e){_e===null?re.matrix.copy(le.matrixWorld):(re.matrix.copy(_e.matrixWorld),re.matrix.invert(),re.matrix.multiply(le.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(le.projectionMatrix),re.projectionMatrixInverse.copy(le.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Bs*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(re){return p[re]};let ze=null;function nt(re,le){if(h=le.getViewerPose(c||a),x=le,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Le=!1;_e.length!==N.cameras.length&&(N.cameras.length=0,Le=!0);for(let se=0;se<_e.length;se++){let H=_e[se],T=null;if(f!==null)T=f.getViewport(H);else{let j=u.getViewSubImage(d,H);T=j.viewport,se===0&&(e.setRenderTargetTextures(b,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(b))}let B=D[se];B===void 0&&(B=new Wt,B.layers.enable(se),B.viewport=new lt,D[se]=B),B.matrix.fromArray(H.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(H.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(T.x,T.y,T.width,T.height),se===0&&(N.matrix.copy(B.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Le===!0&&N.cameras.push(B)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let se=u.getDepthInformation(_e[0]);se&&se.isValid&&se.texture&&m.init(se,s.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let se=0;se<_e.length;se++){let H=_e[se].camera;if(H){let T=p[H];T||(T=new Dr,p[H]=T);let B=u.getCameraImage(H);T.sourceTexture=B}}}}for(let _e=0;_e<P.length;_e++){let Le=y[_e],Ce=P[_e];Le!==null&&Ce!==void 0&&Ce.update(Le,le,c||a)}ze&&ze(re,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),x=null}let je=new ud;je.setAnimationLoop(nt),this.setAnimationLoop=function(re){ze=re},this.dispose=function(){}}},cs=new Nn,f_=new Ye;function p_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===St&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===St&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),_=E.envMap,b=E.envMapRotation;_&&(m.envMap.value=_,cs.copy(b),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(cs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===St&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,_){let b=_.program;n.uniformBlockBinding(E,b)}function c(E,_){let b=s[E.id];b===void 0&&(x(E),b=h(E),s[E.id]=b,E.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(E,P);let y=e.render.frame;r[E.id]!==y&&(d(E),r[E.id]=y)}function h(E){let _=u();E.__bindingPointIndex=_;let b=i.createBuffer(),P=E.__size,y=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let _=s[E.id],b=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,R=b.length;y<R;y++){let I=Array.isArray(b[y])?b[y]:[b[y]];for(let M=0,S=I.length;M<S;M++){let D=I[M];if(f(D,y,M,P)===!0){let N=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],k=0;for(let K=0;K<G.length;K++){let F=G[K],te=g(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,N+k,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,k),k+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,_,b,P){let y=E.value,R=_+"_"+b;if(P[R]===void 0)return typeof y=="number"||typeof y=="boolean"?P[R]=y:P[R]=y.clone(),!0;{let I=P[R];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return P[R]=y,!0}else if(I.equals(y)===!1)return I.copy(y),!0}return!1}function x(E){let _=E.uniforms,b=0,P=16;for(let R=0,I=_.length;R<I;R++){let M=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,D=M.length;S<D;S++){let N=M[S],G=Array.isArray(N.value)?N.value:[N.value];for(let k=0,K=G.length;k<K;k++){let F=G[k],te=g(F),$=b%P,ae=$%te.boundary,fe=$+ae;b+=ae,fe!==0&&P-fe<te.storage&&(b+=P-fe),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=te.storage}}}let y=b%P;return y>0&&(b+=P-y),E.__size=b,E.__cache={},this}function g(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var x_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),gi=null;function g_(){return gi===null&&(gi=new cn(x_,32,32,Po,mi),gi.minFilter=Nt,gi.magFilter=Nt,gi.wrapS=Vn,gi.wrapT=Vn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var cl=class{constructor(e={}){let{canvas:t=Du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Set([Do,Io,Co]),g=new Set([an,$n,Js,Ks,Ao,Ro]),m=new Uint32Array(4),p=new Int32Array(4),E=null,_=null,b=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=At;let I=0,M=0,S=null,D=-1,N=null,G=new lt,k=new lt,K=null,F=new Ze(0),te=0,$=t.width,ae=t.height,fe=1,he=null,Te=null,ze=new lt(0,0,$,ae),nt=new lt(0,0,$,ae),je=!1,re=new Vs,le=!1,_e=!1,Le=new Ye,Ce=new C,z=new lt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function H(){return S===null?fe:1}let T=n;function B(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),T===null){let V="webgl2";if(T=B(V,A),T===null)throw B(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let j,q,O,X,Z,Q,w,v,L,J,oe,Y,be,ge,Pe,Me,ue,pe,Be,Oe,Ae,qe,U,Ee;function ve(){j=new Lx(T),j.init(),qe=new h_(T,j),q=new Ex(T,j,e,qe),O=new l_(T,j),q.reversedDepthBuffer&&d&&O.buffers.depth.setReversed(!0),X=new Nx(T),Z=new Zg,Q=new c_(T,j,O,Z,q,qe,X),w=new wx(y),v=new Dx(y),L=new kp(T),U=new bx(T,L),J=new Fx(T,L,X,U),oe=new Bx(T,J,L,X),Be=new Ox(T,q,Q),Me=new Tx(Z),Y=new $g(y,w,v,j,q,U,Me),be=new p_(y,Z),ge=new Kg,Pe=new i_(j),pe=new Mx(y,w,v,O,oe,f,l),ue=new a_(y,oe,q),Ee=new m_(T,X,q,O),Oe=new Sx(T,j,X),Ae=new Ux(T,j,X),X.programs=Y.programs,y.capabilities=q,y.extensions=j,y.properties=Z,y.renderLists=ge,y.shadowMap=ue,y.state=O,y.info=X}ve();let ye=new Zc(y,T);this.xr=ye,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let A=j.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=j.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize($,ae,!1))},this.getSize=function(A){return A.set($,ae)},this.setSize=function(A,V,ne=!0){if(ye.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,ae=V,t.width=Math.floor(A*fe),t.height=Math.floor(V*fe),ne===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set($*fe,ae*fe).floor()},this.setDrawingBufferSize=function(A,V,ne){$=A,ae=V,fe=ne,t.width=Math.floor(A*ne),t.height=Math.floor(V*ne),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,V,ne,ie){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,V,ne,ie),O.viewport(G.copy(ze).multiplyScalar(fe).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,V,ne,ie){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,V,ne,ie),O.scissor(k.copy(nt).multiplyScalar(fe).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){O.setScissorTest(je=A)},this.setOpaqueSort=function(A){he=A},this.setTransparentSort=function(A){Te=A},this.getClearColor=function(A){return A.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ne=!0){let ie=0;if(A){let W=!1;if(S!==null){let xe=S.texture.format;W=x.has(xe)}if(W){let xe=S.texture.type,Re=g.has(xe),Ue=pe.getClearColor(),De=pe.getClearAlpha(),Xe=Ue.r,$e=Ue.g,ke=Ue.b;Re?(m[0]=Xe,m[1]=$e,m[2]=ke,m[3]=De,T.clearBufferuiv(T.COLOR,0,m)):(p[0]=Xe,p[1]=$e,p[2]=ke,p[3]=De,T.clearBufferiv(T.COLOR,0,p))}else ie|=T.COLOR_BUFFER_BIT}V&&(ie|=T.DEPTH_BUFFER_BIT),ne&&(ie|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),pe.dispose(),ge.dispose(),Pe.dispose(),Z.dispose(),w.dispose(),v.dispose(),oe.dispose(),U.dispose(),Ee.dispose(),Y.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",sh),ye.removeEventListener("sessionend",rh),ki.stop()};function me(A){A.preventDefault(),Cc("WebGLRenderer: Context Lost."),R=!0}function de(){Cc("WebGLRenderer: Context Restored."),R=!1;let A=X.autoReset,V=ue.enabled,ne=ue.autoUpdate,ie=ue.needsUpdate,W=ue.type;ve(),X.autoReset=A,ue.enabled=V,ue.autoUpdate=ne,ue.needsUpdate=ie,ue.type=W}function Fe(A){it("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let V=A.target;V.removeEventListener("dispose",Je),yt(V)}function yt(A){pt(A),Z.remove(A)}function pt(A){let V=Z.get(A).programs;V!==void 0&&(V.forEach(function(ne){Y.releaseProgram(ne)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ne,ie,W,xe){V===null&&(V=ee);let Re=W.isMesh&&W.matrixWorld.determinant()<0,Ue=ff(A,V,ne,ie,W);O.setMaterial(ie,Re);let De=ne.index,Xe=1;if(ie.wireframe===!0){if(De=J.getWireframeAttribute(ne),De===void 0)return;Xe=2}let $e=ne.drawRange,ke=ne.attributes.position,st=$e.start*Xe,mt=($e.start+$e.count)*Xe;xe!==null&&(st=Math.max(st,xe.start*Xe),mt=Math.min(mt,(xe.start+xe.count)*Xe)),De!==null?(st=Math.max(st,0),mt=Math.min(mt,De.count)):ke!=null&&(st=Math.max(st,0),mt=Math.min(mt,ke.count));let Ct=mt-st;if(Ct<0||Ct===1/0)return;U.setup(W,ie,Ue,ne,De);let Pt,gt=Oe;if(De!==null&&(Pt=L.get(De),gt=Ae,gt.setIndex(Pt)),W.isMesh)ie.wireframe===!0?(O.setLineWidth(ie.wireframeLinewidth*H()),gt.setMode(T.LINES)):gt.setMode(T.TRIANGLES);else if(W.isLine){let Ge=ie.linewidth;Ge===void 0&&(Ge=1),O.setLineWidth(Ge*H()),W.isLineSegments?gt.setMode(T.LINES):W.isLineLoop?gt.setMode(T.LINE_LOOP):gt.setMode(T.LINE_STRIP)}else W.isPoints?gt.setMode(T.POINTS):W.isSprite&&gt.setMode(T.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Os("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,Tt=W._multiDrawCounts,ot=W._multiDrawCount,fn=De?L.get(De).bytesPerElement:1,_s=Z.get(ie).currentProgram.getUniforms();for(let pn=0;pn<ot;pn++)_s.setValue(T,"_gl_DrawID",pn),gt.render(Ge[pn]/fn,Tt[pn])}else if(W.isInstancedMesh)gt.renderInstances(st,Ct,W.count);else if(ne.isInstancedBufferGeometry){let Ge=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Tt=Math.min(ne.instanceCount,Ge);gt.renderInstances(st,Ct,Tt)}else gt.render(st,Ct)};function Hn(A,V,ne){A.transparent===!0&&A.side===Et&&A.forceSinglePass===!1?(A.side=St,A.needsUpdate=!0,la(A,V,ne),A.side=nn,A.needsUpdate=!0,la(A,V,ne),A.side=Et):la(A,V,ne)}this.compile=function(A,V,ne=null){ne===null&&(ne=A),_=Pe.get(ne),_.init(V),P.push(_),ne.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),A!==ne&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights();let ie=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let Ue=xe[Re];Hn(Ue,ne,W),ie.add(Ue)}else Hn(xe,ne,W),ie.add(xe)}),_=P.pop(),ie},this.compileAsync=function(A,V,ne=null){let ie=this.compile(A,V,ne);return new Promise(W=>{function xe(){if(ie.forEach(function(Re){Z.get(Re).currentProgram.isReady()&&ie.delete(Re)}),ie.size===0){W(A);return}setTimeout(xe,10)}j.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Pn=null;function df(A){Pn&&Pn(A)}function sh(){ki.stop()}function rh(){ki.start()}let ki=new ud;ki.setAnimationLoop(df),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(A){Pn=A,ye.setAnimationLoop(A),A===null?ki.stop():ki.start()},ye.addEventListener("sessionstart",sh),ye.addEventListener("sessionend",rh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,V,S),_=Pe.get(A,P.length),_.init(V),P.push(_),Le.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),re.setFromProjectionMatrix(Le,Fn,V.reversedDepth),_e=this.localClippingEnabled,le=Me.init(this.clippingPlanes,_e),E=ge.get(A,b.length),E.init(),b.push(E),ye.enabled===!0&&ye.isPresenting===!0){let xe=y.xr.getDepthSensingMesh();xe!==null&&wl(xe,V,-1/0,y.sortObjects)}wl(A,V,0,y.sortObjects),E.finish(),y.sortObjects===!0&&E.sort(he,Te),se=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,se&&pe.addToRenderList(E,A),this.info.render.frame++,le===!0&&Me.beginShadows();let ne=_.state.shadowsArray;ue.render(ne,A,V),le===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=E.opaque,W=E.transmissive;if(_.setupLights(),V.isArrayCamera){let xe=V.cameras;if(W.length>0)for(let Re=0,Ue=xe.length;Re<Ue;Re++){let De=xe[Re];oh(ie,W,A,De)}se&&pe.render(A);for(let Re=0,Ue=xe.length;Re<Ue;Re++){let De=xe[Re];ah(E,A,De,De.viewport)}}else W.length>0&&oh(ie,W,A,V),se&&pe.render(A),ah(E,A,V);S!==null&&M===0&&(Q.updateMultisampleRenderTarget(S),Q.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(y,A,V),U.resetDefaultState(),D=-1,N=null,P.pop(),P.length>0?(_=P[P.length-1],le===!0&&Me.setGlobalState(y.clippingPlanes,_.state.camera)):_=null,b.pop(),b.length>0?E=b[b.length-1]:E=null};function wl(A,V,ne,ie){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||re.intersectsSprite(A)){ie&&z.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Le);let Re=oe.update(A),Ue=A.material;Ue.visible&&E.push(A,Re,Ue,ne,z.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||re.intersectsObject(A))){let Re=oe.update(A),Ue=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),z.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),z.copy(Re.boundingSphere.center)),z.applyMatrix4(A.matrixWorld).applyMatrix4(Le)),Array.isArray(Ue)){let De=Re.groups;for(let Xe=0,$e=De.length;Xe<$e;Xe++){let ke=De[Xe],st=Ue[ke.materialIndex];st&&st.visible&&E.push(A,Re,st,ne,z.z,ke)}}else Ue.visible&&E.push(A,Re,Ue,ne,z.z,null)}}let xe=A.children;for(let Re=0,Ue=xe.length;Re<Ue;Re++)wl(xe[Re],V,ne,ie)}function ah(A,V,ne,ie){let{opaque:W,transmissive:xe,transparent:Re}=A;_.setupLightsView(ne),le===!0&&Me.setGlobalState(y.clippingPlanes,ne),ie&&O.viewport(G.copy(ie)),W.length>0&&oa(W,V,ne),xe.length>0&&oa(xe,V,ne),Re.length>0&&oa(Re,V,ne),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function oh(A,V,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ie.id]===void 0&&(_.state.transmissionRenderTarget[ie.id]=new vn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?mi:an,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let xe=_.state.transmissionRenderTarget[ie.id],Re=ie.viewport||G;xe.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);let Ue=y.getRenderTarget(),De=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(xe),y.getClearColor(F),te=y.getClearAlpha(),te<1&&y.setClearColor(16777215,.5),y.clear(),se&&pe.render(ne);let $e=y.toneMapping;y.toneMapping=pi;let ke=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),_.setupLightsView(ie),le===!0&&Me.setGlobalState(y.clippingPlanes,ie),oa(A,ne,ie),Q.updateMultisampleRenderTarget(xe),Q.updateRenderTargetMipmap(xe),j.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let mt=0,Ct=V.length;mt<Ct;mt++){let Pt=V[mt],{object:gt,geometry:Ge,material:Tt,group:ot}=Pt;if(Tt.side===Et&&gt.layers.test(ie.layers)){let fn=Tt.side;Tt.side=St,Tt.needsUpdate=!0,lh(gt,ne,ie,Ge,Tt,ot),Tt.side=fn,Tt.needsUpdate=!0,st=!0}}st===!0&&(Q.updateMultisampleRenderTarget(xe),Q.updateRenderTargetMipmap(xe))}y.setRenderTarget(Ue,De,Xe),y.setClearColor(F,te),ke!==void 0&&(ie.viewport=ke),y.toneMapping=$e}function oa(A,V,ne){let ie=V.isScene===!0?V.overrideMaterial:null;for(let W=0,xe=A.length;W<xe;W++){let Re=A[W],{object:Ue,geometry:De,group:Xe}=Re,$e=Re.material;$e.allowOverride===!0&&ie!==null&&($e=ie),Ue.layers.test(ne.layers)&&lh(Ue,V,ne,De,$e,Xe)}}function lh(A,V,ne,ie,W,xe){A.onBeforeRender(y,V,ne,ie,W,xe),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(y,V,ne,ie,A,xe),W.transparent===!0&&W.side===Et&&W.forceSinglePass===!1?(W.side=St,W.needsUpdate=!0,y.renderBufferDirect(ne,V,ie,W,A,xe),W.side=nn,W.needsUpdate=!0,y.renderBufferDirect(ne,V,ie,W,A,xe),W.side=Et):y.renderBufferDirect(ne,V,ie,W,A,xe),A.onAfterRender(y,V,ne,ie,W,xe)}function la(A,V,ne){V.isScene!==!0&&(V=ee);let ie=Z.get(A),W=_.state.lights,xe=_.state.shadowsArray,Re=W.state.version,Ue=Y.getParameters(A,W.state,xe,V,ne),De=Y.getProgramCacheKey(Ue),Xe=ie.programs;ie.environment=A.isMeshStandardMaterial?V.environment:null,ie.fog=V.fog,ie.envMap=(A.isMeshStandardMaterial?v:w).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",Je),Xe=new Map,ie.programs=Xe);let $e=Xe.get(De);if($e!==void 0){if(ie.currentProgram===$e&&ie.lightsStateVersion===Re)return hh(A,Ue),$e}else Ue.uniforms=Y.getUniforms(A),A.onBeforeCompile(Ue,y),$e=Y.acquireProgram(Ue,De),Xe.set(De,$e),ie.uniforms=Ue.uniforms;let ke=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=Me.uniform),hh(A,Ue),ie.needsLights=mf(A),ie.lightsStateVersion=Re,ie.needsLights&&(ke.ambientLightColor.value=W.state.ambient,ke.lightProbe.value=W.state.probe,ke.directionalLights.value=W.state.directional,ke.directionalLightShadows.value=W.state.directionalShadow,ke.spotLights.value=W.state.spot,ke.spotLightShadows.value=W.state.spotShadow,ke.rectAreaLights.value=W.state.rectArea,ke.ltc_1.value=W.state.rectAreaLTC1,ke.ltc_2.value=W.state.rectAreaLTC2,ke.pointLights.value=W.state.point,ke.pointLightShadows.value=W.state.pointShadow,ke.hemisphereLights.value=W.state.hemi,ke.directionalShadowMap.value=W.state.directionalShadowMap,ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ke.spotShadowMap.value=W.state.spotShadowMap,ke.spotLightMatrix.value=W.state.spotLightMatrix,ke.spotLightMap.value=W.state.spotLightMap,ke.pointShadowMap.value=W.state.pointShadowMap,ke.pointShadowMatrix.value=W.state.pointShadowMatrix),ie.currentProgram=$e,ie.uniformsList=null,$e}function ch(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=nr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function hh(A,V){let ne=Z.get(A);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function ff(A,V,ne,ie,W){V.isScene!==!0&&(V=ee),Q.resetTextureUnits();let xe=V.fog,Re=ie.isMeshStandardMaterial?V.environment:null,Ue=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Gn,De=(ie.isMeshStandardMaterial?v:w).get(ie.envMap||Re),Xe=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,$e=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ke=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,mt=!!ne.morphAttributes.color,Ct=pi;ie.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ct=y.toneMapping);let Pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,gt=Pt!==void 0?Pt.length:0,Ge=Z.get(ie),Tt=_.state.lights;if(le===!0&&(_e===!0||A!==N)){let en=A===N&&ie.id===D;Me.setState(ie,A,en)}let ot=!1;ie.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Tt.state.version||Ge.outputColorSpace!==Ue||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==De||ie.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Me.numPlanes||Ge.numIntersection!==Me.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==$e||Ge.morphTargets!==ke||Ge.morphNormals!==st||Ge.morphColors!==mt||Ge.toneMapping!==Ct||Ge.morphTargetsCount!==gt)&&(ot=!0):(ot=!0,Ge.__version=ie.version);let fn=Ge.currentProgram;ot===!0&&(fn=la(ie,V,W));let _s=!1,pn=!1,lr=!1,wt=fn.getUniforms(),on=Ge.uniforms;if(O.useProgram(fn.program)&&(_s=!0,pn=!0,lr=!0),ie.id!==D&&(D=ie.id,pn=!0),_s||N!==A){O.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(T,"projectionMatrix",A.projectionMatrix),wt.setValue(T,"viewMatrix",A.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(T,Ce.setFromMatrixPosition(A.matrixWorld)),q.logarithmicDepthBuffer&&wt.setValue(T,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&wt.setValue(T,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,pn=!0,lr=!0)}if(W.isSkinnedMesh){wt.setOptional(T,W,"bindMatrix"),wt.setOptional(T,W,"bindMatrixInverse");let en=W.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),wt.setValue(T,"boneTexture",en.boneTexture,Q))}W.isBatchedMesh&&(wt.setOptional(T,W,"batchingTexture"),wt.setValue(T,"batchingTexture",W._matricesTexture,Q),wt.setOptional(T,W,"batchingIdTexture"),wt.setValue(T,"batchingIdTexture",W._indirectTexture,Q),wt.setOptional(T,W,"batchingColorTexture"),W._colorsTexture!==null&&wt.setValue(T,"batchingColorTexture",W._colorsTexture,Q));let Tn=ne.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Be.update(W,ne,fn),(pn||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,wt.setValue(T,"receiveShadow",W.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(on.envMap.value=De,on.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=g_()),pn&&(wt.setValue(T,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&pf(on,lr),xe&&ie.fog===!0&&be.refreshFogUniforms(on,xe),be.refreshMaterialUniforms(on,ie,fe,ae,_.state.transmissionRenderTarget[A.id]),nr.upload(T,ch(Ge),on,Q)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(nr.upload(T,ch(Ge),on,Q),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&wt.setValue(T,"center",W.center),wt.setValue(T,"modelViewMatrix",W.modelViewMatrix),wt.setValue(T,"normalMatrix",W.normalMatrix),wt.setValue(T,"modelMatrix",W.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let en=ie.uniformsGroups;for(let ln=0,Al=en.length;ln<Al;ln++){let Hi=en[ln];Ee.update(Hi,fn),Ee.bind(Hi,fn)}}return fn}function pf(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function mf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,V,ne){let ie=Z.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Z.get(A.texture).__webglTexture=V,Z.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let ne=Z.get(A);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0};let xf=T.createFramebuffer();this.setRenderTarget=function(A,V=0,ne=0){S=A,I=V,M=ne;let ie=!0,W=null,xe=!1,Re=!1;if(A){let De=Z.get(A);if(De.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(T.FRAMEBUFFER,null),ie=!1;else if(De.__webglFramebuffer===void 0)Q.setupRenderTarget(A);else if(De.__hasExternalTextures)Q.rebindTextures(A,Z.get(A.texture).__webglTexture,Z.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(De.__boundDepthTexture!==ke){if(ke!==null&&Z.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let $e=Z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?W=$e[V][ne]:W=$e[V],xe=!0):A.samples>0&&Q.useMultisampledRTT(A)===!1?W=Z.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[ne]:W=$e,G.copy(A.viewport),k.copy(A.scissor),K=A.scissorTest}else G.copy(ze).multiplyScalar(fe).floor(),k.copy(nt).multiplyScalar(fe).floor(),K=je;if(ne!==0&&(W=xf),O.bindFramebuffer(T.FRAMEBUFFER,W)&&ie&&O.drawBuffers(A,W),O.viewport(G),O.scissor(k),O.setScissorTest(K),xe){let De=Z.get(A.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,ne)}else if(Re){let De=V;for(let Xe=0;Xe<A.textures.length;Xe++){let $e=Z.get(A.textures[Xe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,ne,De)}}else if(A!==null&&ne!==0){let De=Z.get(A.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,De.__webglTexture,ne)}D=-1},this.readRenderTargetPixels=function(A,V,ne,ie,W,xe,Re,Ue=0){if(!(A&&A.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){O.bindFramebuffer(T.FRAMEBUFFER,De);try{let Xe=A.textures[Ue],$e=Xe.format,ke=Xe.type;if(!q.textureFormatReadable($e)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ke)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-ie&&ne>=0&&ne<=A.height-W&&(A.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ue),T.readPixels(V,ne,ie,W,qe.convert($e),qe.convert(ke),xe))}finally{let Xe=S!==null?Z.get(S).__webglFramebuffer:null;O.bindFramebuffer(T.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,V,ne,ie,W,xe,Re,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De)if(V>=0&&V<=A.width-ie&&ne>=0&&ne<=A.height-W){O.bindFramebuffer(T.FRAMEBUFFER,De);let Xe=A.textures[Ue],$e=Xe.format,ke=Xe.type;if(!q.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,st),T.bufferData(T.PIXEL_PACK_BUFFER,xe.byteLength,T.STREAM_READ),A.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ue),T.readPixels(V,ne,ie,W,qe.convert($e),qe.convert(ke),0);let mt=S!==null?Z.get(S).__webglFramebuffer:null;O.bindFramebuffer(T.FRAMEBUFFER,mt);let Ct=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Lu(T,Ct,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,st),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,xe),T.deleteBuffer(st),T.deleteSync(Ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ne=0){let ie=Math.pow(2,-ne),W=Math.floor(A.image.width*ie),xe=Math.floor(A.image.height*ie),Re=V!==null?V.x:0,Ue=V!==null?V.y:0;Q.setTexture2D(A,0),T.copyTexSubImage2D(T.TEXTURE_2D,ne,0,0,Re,Ue,W,xe),O.unbindTexture()};let gf=T.createFramebuffer(),_f=T.createFramebuffer();this.copyTextureToTexture=function(A,V,ne=null,ie=null,W=0,xe=null){xe===null&&(W!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=W,W=0):xe=0);let Re,Ue,De,Xe,$e,ke,st,mt,Ct,Pt=A.isCompressedTexture?A.mipmaps[xe]:A.image;if(ne!==null)Re=ne.max.x-ne.min.x,Ue=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,Xe=ne.min.x,$e=ne.min.y,ke=ne.isBox3?ne.min.z:0;else{let Tn=Math.pow(2,-W);Re=Math.floor(Pt.width*Tn),Ue=Math.floor(Pt.height*Tn),A.isDataArrayTexture?De=Pt.depth:A.isData3DTexture?De=Math.floor(Pt.depth*Tn):De=1,Xe=0,$e=0,ke=0}ie!==null?(st=ie.x,mt=ie.y,Ct=ie.z):(st=0,mt=0,Ct=0);let gt=qe.convert(V.format),Ge=qe.convert(V.type),Tt;V.isData3DTexture?(Q.setTexture3D(V,0),Tt=T.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Q.setTexture2DArray(V,0),Tt=T.TEXTURE_2D_ARRAY):(Q.setTexture2D(V,0),Tt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,V.unpackAlignment);let ot=T.getParameter(T.UNPACK_ROW_LENGTH),fn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),_s=T.getParameter(T.UNPACK_SKIP_PIXELS),pn=T.getParameter(T.UNPACK_SKIP_ROWS),lr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Pt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Pt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Xe),T.pixelStorei(T.UNPACK_SKIP_ROWS,$e),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ke);let wt=A.isDataArrayTexture||A.isData3DTexture,on=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Tn=Z.get(A),en=Z.get(V),ln=Z.get(Tn.__renderTarget),Al=Z.get(en.__renderTarget);O.bindFramebuffer(T.READ_FRAMEBUFFER,ln.__webglFramebuffer),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let Hi=0;Hi<De;Hi++)wt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Z.get(A).__webglTexture,W,ke+Hi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Z.get(V).__webglTexture,xe,Ct+Hi)),T.blitFramebuffer(Xe,$e,Re,Ue,st,mt,Re,Ue,T.DEPTH_BUFFER_BIT,T.NEAREST);O.bindFramebuffer(T.READ_FRAMEBUFFER,null),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Z.has(A)){let Tn=Z.get(A),en=Z.get(V);O.bindFramebuffer(T.READ_FRAMEBUFFER,gf),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,_f);for(let ln=0;ln<De;ln++)wt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Tn.__webglTexture,W,ke+ln):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Tn.__webglTexture,W),on?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,en.__webglTexture,xe,Ct+ln):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,en.__webglTexture,xe),W!==0?T.blitFramebuffer(Xe,$e,Re,Ue,st,mt,Re,Ue,T.COLOR_BUFFER_BIT,T.NEAREST):on?T.copyTexSubImage3D(Tt,xe,st,mt,Ct+ln,Xe,$e,Re,Ue):T.copyTexSubImage2D(Tt,xe,st,mt,Xe,$e,Re,Ue);O.bindFramebuffer(T.READ_FRAMEBUFFER,null),O.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?T.texSubImage3D(Tt,xe,st,mt,Ct,Re,Ue,De,gt,Ge,Pt.data):V.isCompressedArrayTexture?T.compressedTexSubImage3D(Tt,xe,st,mt,Ct,Re,Ue,De,gt,Pt.data):T.texSubImage3D(Tt,xe,st,mt,Ct,Re,Ue,De,gt,Ge,Pt):A.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,xe,st,mt,Re,Ue,gt,Ge,Pt.data):A.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,xe,st,mt,Pt.width,Pt.height,gt,Pt.data):T.texSubImage2D(T.TEXTURE_2D,xe,st,mt,Re,Ue,gt,Ge,Pt);T.pixelStorei(T.UNPACK_ROW_LENGTH,ot),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,fn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,_s),T.pixelStorei(T.UNPACK_SKIP_ROWS,pn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,lr),xe===0&&V.generateMipmaps&&T.generateMipmap(Tt),O.unbindTexture()},this.initRenderTarget=function(A){Z.get(A).__webglFramebuffer===void 0&&Q.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Q.setTextureCube(A,0):A.isData3DTexture?Q.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Q.setTexture2DArray(A,0):Q.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){I=0,M=0,S=null,O.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var xd={type:"change"},Kc={type:"start"},_d={type:"end"},dl=new Zi,gd=new An,__=Math.cos(70*Ic.DEG2RAD),zt=new C,hn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jc=1e-6,fl=class extends qr{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ft,this._lastTargetPosition=new C,this._quat=new Ft().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new C,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new C,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y_.bind(this),this._onPointerDown=v_.bind(this),this._onPointerUp=M_.bind(this),this._onContextMenu=R_.bind(this),this._onMouseWheel=E_.bind(this),this._onKeyDown=T_.bind(this),this._onTouchStart=w_.bind(this),this._onTouchMove=A_.bind(this),this._onMouseDown=b_.bind(this),this._onMouseMove=S_.bind(this),this._interceptControlDown=C_.bind(this),this._interceptControlUp=P_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xd),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(dl.origin.copy(this.object.position),dl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dl.direction))<__?this.object.lookAt(this.target):(gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),dl.intersectPlane(gd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jc||this._lastTargetPosition.distanceToSquared(this.target)>Jc?(this.dispatchEvent(xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function v_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function y_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function M_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_d),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function b_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Kc)}function S_(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function E_(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(Kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_d))}function T_(i){this.enabled!==!1&&this._handleKeyDown(i)}function w_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Kc)}function A_(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function R_(i){this.enabled!==!1&&i.preventDefault()}function C_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function P_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ta(i="concrete",e=64){let t=new Uint8Array(e*e*4),n=new Float32Array(e*e),s=(a,o)=>{let l=Math.sin(a*127.1+o*311.7+17.19)*43758.5453;return l-Math.floor(l)};for(let a=0;a<e;a++)for(let o=0;o<e;o++)n[a*e+o]=i==="metal"?.5+.19*Math.sin(a*.61)+.12*s(o,a):.5+.33*(s(o,a)-.5)+.08*Math.sin(o*.41+a*.36);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=(a*e+o)*4,c=n[a*e+o];if(i==="normal"||i==="liquid"){let h=n[a*e+(o+1)%e]-n[a*e+(o+e-1)%e],u=n[(a+1)%e*e+o]-n[(a+e-1)%e*e+o];t[l]=128+Math.round(h*40),t[l+1]=128+Math.round(u*40),t[l+2]=255}else{let h=Math.round((i==="metal"?.7:.82)*255+(c-.5)*(i==="metal"?42:30));t[l]=h,t[l+1]=h,t[l+2]=h}t[l+3]=255}let r=new cn(t,e,e,Gt);return r.wrapS=r.wrapT=_n,r.magFilter=Nt,r.minFilter=Yn,r.generateMipmaps=!0,r.repeat.set(i==="metal"?4:6,i==="metal"?2:6),r.needsUpdate=!0,r}function I_(i=64){let e=new Uint8Array(i*i*4);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=Math.hypot((s+.5)/i*2-1,(n+.5)/i*2-1),a=(n*i+s)*4;e[a]=e[a+1]=e[a+2]=255,e[a+3]=Math.round(255*Math.pow(Math.max(0,1-r),1.4))}let t=new cn(e,i,i,Gt);return t.magFilter=Nt,t.minFilter=Nt,t.needsUpdate=!0,t}function vd({material:i,texture:e}){let t=e(ta("metal")),n=e(ta("normal")),s=e(ta("concrete")),r=e(I_()),a=(o,l={})=>i(new He({color:o,roughness:.6,metalness:.05,...l}));return{steel:a("#8c969c",{metalness:.82,roughness:.32,roughnessMap:t,normalMap:n,normalScale:new ce(.12,.12)}),darkSteel:a("#3c484e",{metalness:.75,roughness:.42,roughnessMap:t}),paleSteel:a("#b9bfc0",{metalness:.72,roughness:.38,normalMap:n,normalScale:new ce(.06,.06)}),painted:a("#657773",{metalness:.3,roughness:.58,normalMap:n,normalScale:new ce(.04,.04)}),concrete:a("#c4c1b7",{roughness:.94,metalness:0,roughnessMap:s,normalMap:n,normalScale:new ce(.18,.18)}),ground:a("#aaa99e",{roughness:.96,metalness:0,roughnessMap:s,normalMap:n,normalScale:new ce(.12,.12)}),yellow:a("#c4a345",{metalness:.24,roughness:.64}),red:a("#8f3d32",{metalness:.34,roughness:.47}),black:a("#202c30",{metalness:.2,roughness:.58}),indicator:a("#526e6a",{metalness:.18,roughness:.33}),contact:i(new Vt({color:"#25251f",map:r,transparent:!0,opacity:.45,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),ghost:i(new jt({color:"#8c9d9d",transparent:!0,opacity:.48,depthWrite:!1}))}}var us=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),zn=(i,e)=>Number.isFinite(i)?i:e,pl=i=>i-Math.floor(i),jc=i=>new C(...mn(i));function yd(i,e={}){let t=new Ie;t.name="liquid-release";let n=new Set,s=new Set,r=new Set,a=he=>(n.add(he),e.createdGeometry?.(),he),o=he=>(s.add(he),e.createdMaterial?.(),he),l=he=>(r.add(he),e.createdTexture?.(),he),c=i.process?.liquid;if(!c)return{group:t,update(){},dispose(){t.removeFromParent(),t.clear()}};let h=jc(c.outlet),u=jc(c.groundImpact),d=c.poolCenter,f=Math.max(.08,zn(c.wetRadiusM,i.pool?.radiusM||1.2)),x=l(ta("liquid"));x.repeat.set(5,5);let g={uLiquidTime:{value:0},uReleaseFront:{value:0},uLiquidTail:{value:0}},m=o(new rn({color:"#e0e3db",roughness:.11,metalness:.04,clearcoat:.8,clearcoatRoughness:.1,transparent:!0,opacity:.58,normalMap:x,normalScale:new ce(.12,.12),depthWrite:!1,side:Et}));m.onBeforeCompile=he=>{Object.assign(he.uniforms,g),he.vertexShader=`uniform float uLiquidTime; varying float vReleaseAlong;
`+he.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vReleaseAlong=uv.x; transformed += normal * (.0025*sin(uv.x*48.0-uLiquidTime*11.0)+.0015*sin(uv.x*79.0+uLiquidTime*7.0));`),he.fragmentShader=`uniform float uReleaseFront; uniform float uLiquidTail; varying float vReleaseAlong;
`+he.fragmentShader.replace("#include <alphatest_fragment>",`diffuseColor.a *= (1.0-smoothstep(uReleaseFront-.035,uReleaseFront+.015,vReleaseAlong))*smoothstep(uLiquidTail-.025,uLiquidTail+.025,vReleaseAlong);
#include <alphatest_fragment>`)},m.customProgramCacheKey=()=>"ehs-liquid-column-v020";let p=h.clone().lerp(u,.48);p.y=h.y*.82+u.y*.18;let E=new es(h,p,u),_=new we(a(new fi(E,44,.034,8,!1)),m);_.name="gravity-liquid-column",_.renderOrder=2,t.add(_);let b=i.equipment.containment||{},P=i.equipment.anchors?.tank||{x:0,y:0,z:0},y=i.process.geometryKind==="tank"?zn(i.equipment.geometry.diameterM,0)/2+.27:0,R={uWetCenter:{value:new ce(d.x,d.y)},uWetRadius:{value:0},uWetTime:{value:0},uTankCenter:{value:new ce(P.x,P.y)},uTankRadius:{value:y},uWetBounds:{value:new lt(P.x-zn(b.lengthM,30)/2+.13,P.x+zn(b.lengthM,30)/2-.13,P.y-zn(b.widthM,30)/2+.13,P.y+zn(b.widthM,30)/2-.13)}},I=o(new rn({color:"#aeb5ad",roughness:.12,metalness:.1,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.4,normalMap:x,normalScale:new ce(.065,.065),depthWrite:!1,side:Et,polygonOffset:!0,polygonOffsetFactor:-2}));I.onBeforeCompile=he=>{Object.assign(he.uniforms,R),he.vertexShader=`varying vec3 vWetPosition;
`+he.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWetPosition=(modelMatrix*vec4(transformed,1.0)).xyz;`),he.fragmentShader=`varying vec3 vWetPosition; uniform vec2 uWetCenter; uniform float uWetRadius; uniform float uWetTime; uniform vec2 uTankCenter; uniform float uTankRadius; uniform vec4 uWetBounds;
`+he.fragmentShader.replace("#include <alphatest_fragment>",`vec2 wetXY=vec2(vWetPosition.x,-vWetPosition.z);vec2 wetDelta=wetXY-uWetCenter;float wetAngle=atan(wetDelta.y,wetDelta.x);float wetEdge=uWetRadius*(1.0+.035*sin(wetAngle*7.0)+.022*cos(wetAngle*11.0));float wetMask=1.0-smoothstep(wetEdge-.045,wetEdge+.025,length(wetDelta));wetMask*=smoothstep(uTankRadius,uTankRadius+.06,length(wetXY-uTankCenter));wetMask*=smoothstep(uWetBounds.x,uWetBounds.x+.05,wetXY.x)*(1.0-smoothstep(uWetBounds.y-.05,uWetBounds.y,wetXY.x));wetMask*=smoothstep(uWetBounds.z,uWetBounds.z+.05,wetXY.y)*(1.0-smoothstep(uWetBounds.w-.05,uWetBounds.w,wetXY.y));diffuseColor.a*=wetMask;
#include <alphatest_fragment>`)},I.customProgramCacheKey=()=>"ehs-wet-front-v020";let M=new we(a(new bn(f*2.2,f*2.2,1,1)),I);M.name="continuous-wet-front",M.rotation.x=-Math.PI/2,M.position.copy(jc({...d,z:Math.max(d.z,u.y)+.012})),M.renderOrder=1,t.add(M);let S=new Float32Array(291),D=a(new ft);D.setAttribute("position",new Jt(S,3));let N=o(new jt({color:"#83938e",transparent:!0,opacity:.55,depthWrite:!1})),G=new Ki(D,N);G.name="assisted-liquid-boundary",G.renderOrder=3,t.add(G);let k=new bt(a(new Ut(.026,6,5)),o(new rn({color:"#e4e5de",roughness:.12,metalness:.04,clearcoat:1,transparent:!0,opacity:.58,depthWrite:!1})),22);k.instanceMatrix.setUsage(Bn),k.name="deterministic-impact-droplets",k.frustumCulled=!1,t.add(k);let K=new Ye,F=new C,te=new C,$=new Ft,ae=new we(a(new Vr(.11,.15,40)),o(new Vt({color:"#c5cdc2",transparent:!0,opacity:.28,depthWrite:!1,side:Et})));ae.name="impact-reflection-ripple",ae.rotation.x=-Math.PI/2,ae.position.copy(u),ae.position.y+=.018,t.add(ae);let fe=!1;return{group:t,update(he,Te){if(fe)return;let ze=zn(Te.noiseTime,0),nt=us(zn(Te.releaseIntensity,Te.leakVisible?1:0)),je=us(zn(Te.releaseFront,nt)),re=us(zn(Te.liquidTail,0)),le=us(zn(Te.poolRetention,Te.poolScale||0))*us((je-.94)/.06),_e=he.visual.mode==="assisted";g.uLiquidTime.value=ze,g.uReleaseFront.value=je,g.uLiquidTail.value=re,_.visible=je>0&&re<.999,m.opacity=_e?.62:.42,x.offset.set(ze*.018,ze*.011);let Le=u.x+(d.x-u.x)*le,Ce=-u.z+(d.y+u.z)*le;M.position.x=Le,M.position.z=-Ce,R.uWetCenter.value.set(Le,Ce),R.uWetRadius.value=f*Math.sqrt(le),R.uWetTime.value=ze,M.visible=le>.002,I.opacity=_e?.49:.31,G.visible=_e&&M.visible;let z=R.uWetRadius.value,ee=R.uWetBounds.value;for(let T=0;T<=96;T++){let B=T/96*Math.PI*2,j=1+.035*Math.sin(B*7)+.022*Math.cos(B*11),q=Le+Math.cos(B)*z*j,O=Ce+Math.sin(B)*z*j,X=q-P.x,Z=O-P.y,Q=Math.hypot(X,Z);Q<y+.04&&Q>0&&(q=P.x+X/Q*(y+.04),O=P.y+Z/Q*(y+.04)),S[T*3]=us(q,ee.x,ee.y),S[T*3+1]=M.position.y+.008,S[T*3+2]=-us(O,ee.z,ee.w)}D.attributes.position.needsUpdate=!0,D.computeBoundingSphere();let se=nt*(.5+.5*je)*(1-re);k.visible=se>.015;for(let T=0;T<22;T++){let B=pl(ze*1.65+T*.61803398875),j=T*2.39996323,q=(.045+.32*B)*(.7+.3*Math.sin(T*8.31));F.set(u.x+Math.cos(j)*q,u.y+.022+Math.sin(B*Math.PI)*(.11+.07*pl(T*.37)),u.z+Math.sin(j)*q);let O=(.32+.45*(1-B))*Math.sqrt(Math.max(.001,se));te.set(O,O*(1.4-B*.4),O),K.compose(F,$,te),k.setMatrixAt(T,K)}k.instanceMatrix.needsUpdate=!0,ae.visible=se>.02;let H=.7+pl(ze*1.3)*1.8;ae.scale.setScalar(H),ae.material.opacity=(1-pl(ze*1.3))*.24*se},dispose(){if(!fe){fe=!0,t.removeFromParent(),t.clear();for(let he of n)he.dispose(),e.disposedGeometry?.();for(let he of s)he.dispose(),e.disposedMaterial?.();for(let he of r)he.dispose(),e.disposedTexture?.();n.clear(),s.clear(),r.clear()}}}}var D_=20261124;var qt=Object.freeze({radius:2,height:4,baseY:.22,inventory:30,level:2.39}),ht=Object.freeze({length:12,width:10,height:1,wall:.18}),rM=Object.freeze({radius:1.2,center:new C(.9,.035,4)}),Md=Object.freeze({Anchor_TankBase:[0,.22,0],Anchor_Leak:[.9,.72,3.08],Anchor_Pool:[.9,.035,4]}),aM=Object.freeze([{at:0,end:.12,name:"\u6B63\u5E38\u8BBE\u5907\u4E0E\u5E93\u5B58",short:"\u6B63\u5E38",description:"\u56FA\u5B9A\u9876\u5E38\u538B\u7F50\u4E0E\u6839\u90E8\u9600\u4FDD\u6301\u6B63\u5E38\u72B6\u6001\uFF1B\u6DB2\u4F4D\u4E3A\u6559\u5B66\u793A\u610F\u3002"},{at:.12,end:.28,name:"\u9600\u540E\u6CC4\u6F0F",short:"\u6CC4\u6F0F",description:"\u77ED\u7BA1\u5728\u6839\u90E8\u9600\u540E\u51FA\u73B0\u6DB2\u6D41\uFF0C\u53D7\u91CD\u529B\u5F2F\u66F2\u4E0B\u843D\u5E76\u4EA7\u751F\u5C11\u91CF\u98DE\u6CAB\u3002"},{at:.28,end:.46,name:"\u6DB2\u6C60\u5F62\u6210",short:"\u6DB2\u6C60",description:"\u6E7F\u6DA6\u524D\u6CBF\u4ECE\u5B9E\u9645\u843D\u70B9\u8FDE\u7EED\u94FA\u5C55\uFF0C\u6700\u7EC8\u534A\u5F84 1.2 m \u4E3A\u89C6\u89C9\u9884\u8BBE\u3002"},{at:.46,end:.6,name:"\u5C40\u90E8\u70B9\u71C3",short:"\u70B9\u706B",description:"\u6DB2\u6C60\u5C40\u90E8\u8868\u9762\u70B9\u71C3\uFF0C\u71C3\u70E7\u9762\u4ECE\u660E\u786E\u8D77\u70B9\u9010\u6B65\u6269\u5C55\u3002"},{at:.6,end:.86,name:"\u6C60\u706B\u53D1\u5C55",short:"\u53D1\u5C55",description:"\u6DE1\u84DD\u706B\u7130\u4E0A\u5347\u3001\u5377\u5438\u3001\u5206\u88C2\u4E0E\u7FFB\u5377\uFF1B\u4F4E\u70DF\u5C18\uFF0C\u4E0D\u4EE3\u8868\u65E0\u70ED\u5371\u9669\u3002"},{at:.86,end:1.001,name:"\u51CF\u5F31\u4E0E\u56DE\u987E",short:"\u56DE\u987E",description:"\u9884\u8BBE\u4F9B\u6599\u51CF\u5F31\uFF0C\u6DB2\u6D41\u4E0E\u5730\u9762\u6B8B\u7559\u5206\u522B\u8FC7\u6E21\uFF1B\u4E0D\u636E\u6B64\u5BA3\u79F0\u9694\u79BB\u6210\u529F\u3002"}]);function ds(i){let e=i;return function(){e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var oM=ds(D_),L_=i=>Math.min(1,Math.max(0,i)),Cn=(i,e,t)=>{let n=L_((t-i)/(e-i));return n*n*(3-2*n)};function bd(i,e,t=At){if(typeof document>"u"){let a=new Uint8Array(i*i*4),o=ds(8102);for(let c=0;c<a.length;c+=4){let h=168+Math.round((o()-.5)*25);a.set([h,h+2,h,255],c)}let l=new cn(a,i,i,Gt);return l.colorSpace=t,l.wrapS=l.wrapT=_n,l.needsUpdate=!0,l.userData.qaFallback="node-without-canvas",l}let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new hi(n);return r.colorSpace=t,r.wrapS=r.wrapT=_n,r.anisotropy=4,r}function Sd(){let i=bd(256,(t,n)=>{let s=ds(8102);t.fillStyle="#a9aaa5",t.fillRect(0,0,n,n);let r=t.getImageData(0,0,n,n);for(let a=0;a<r.data.length;a+=4){let o=(s()-.5)*30;r.data[a]+=o,r.data[a+1]+=o,r.data[a+2]+=o*.85}t.putImageData(r,0,0),t.strokeStyle="rgba(65,68,65,.16)",t.lineWidth=1;for(let a=0;a<14;a++){let o=s()*n,l=s()*n;t.beginPath(),t.moveTo(o,l),t.lineTo(o+(s()-.5)*36,l+(s()-.5)*36),t.stroke()}});i.repeat.set(5,5);let e=bd(256,(t,n)=>{let s=ds(5108);t.fillStyle="#d8dcd9",t.fillRect(0,0,n,n);for(let r=0;r<n;r++){let a=202+Math.floor(s()*28);t.fillStyle=`rgba(${a},${a+2},${a+1},.18)`,t.fillRect(r,0,1,n)}for(let r=0;r<32;r++){let a=s()*n;t.fillStyle="rgba(85,96,96,.035)",t.fillRect(0,a,n,1+s()*2)}});return e.repeat.set(3,1),{tank:new He({color:14541534,map:e,metalness:.55,roughness:.38}),tankRoof:new He({color:12963789,metalness:.62,roughness:.34}),steel:new He({color:8886170,metalness:.78,roughness:.3}),darkSteel:new He({color:4215127,metalness:.72,roughness:.36}),pipe:new He({color:11450808,metalness:.8,roughness:.28}),concrete:new He({color:12105904,map:i,roughness:.92,metalness:.02}),concreteDark:new He({color:8949129,map:i,roughness:.96}),red:new He({color:11023661,metalness:.45,roughness:.38}),yellow:new He({color:14068008,metalness:.32,roughness:.48}),rubber:new He({color:2503224,roughness:.88}),glass:new rn({color:12113368,transparent:!0,opacity:.28,roughness:.12,metalness:0,depthWrite:!1}),gaugeLiquid:new He({color:3968667,transparent:!0,opacity:.65,roughness:.2}),asphalt:new He({color:7305077,roughness:1}),whitePaint:new He({color:15066588,roughness:.65})}}function ml(i,e={}){let t=e.width||768,n=e.height||512;if(typeof document>"u"){let o=new cn(new Uint8Array([230,233,227,255]),1,1,Gt);return o.colorSpace=At,o.needsUpdate=!0,o.userData={qaFallback:"node-without-canvas",textLines:i.map(l=>l.text)},o}let s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d");r.fillStyle=e.background||"#e6e9e3",r.fillRect(0,0,t,n),e.border!==!1&&(r.strokeStyle=e.accent||"#247482",r.lineWidth=18,r.strokeRect(12,12,t-24,n-24)),r.textAlign="center",r.textBaseline="middle",i.forEach((o,l)=>{let c=o.size||(l===0?92:54);r.font=`${o.weight||600} ${c}px "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`,r.fillStyle=o.color||"#18323a",r.fillText(o.text,t/2,o.y??n*(l+1)/(i.length+1))});let a=new hi(s);return a.colorSpace=At,a.anisotropy=4,a}var F_=new C(0,1,0);function Qc(i,e,t,n=24){let s=new Ws;s.absarc(0,0,i,0,Math.PI*2,!1);let r=new ts;r.absarc(0,0,e,0,Math.PI*2,!0),s.holes.push(r);let a=new Hr(s,{depth:t,steps:1,bevelEnabled:!1,curveSegments:n});return a.translate(0,0,-t/2),a}function Ui(i,e,t=!0){return i.name=e,i.castShadow=t,i.receiveShadow=t,i}function na(i,e,t,n,s){let r=Ui(new we(new rt(...t),s),e);return r.position.set(...n),i.add(r),r}function fs(i,e,t,n,s,r,a=48){let o=Ui(new we(new vt(t,t,n,a),r),e);return o.position.set(...s),i.add(o),o}function un(i,e,t,n,s,r,a=16){let o=new C(...t),l=new C(...n),c=l.clone().sub(o),h=e==="DownstreamShortPipe"?Qc(s,s*.76,c.length(),a).rotateX(-Math.PI/2):new vt(s,s,c.length(),a),u=Ui(new we(h,r),e);return e==="DownstreamShortPipe"&&(u.userData.openOutlet=!0),u.position.copy(o).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(F_,c.normalize()),i.add(u),u}function ps(i,e,t,n,s,r,a=[Math.PI/2,0,0],o=Math.PI*2){let l=Ui(new we(new Xt(t,n,8,48,o),r),e);return l.position.set(...s),l.rotation.set(...a),i.add(l),l}function U_(i,e){let t=new Ie;t.name="RoofRailing";let n=qt.baseY+qt.height+.34,s=1.91;ps(t,"TopRail",s,.027,[0,n+.78,0],e.steel),ps(t,"MidRail",s,.022,[0,n+.39,0],e.steel),ps(t,"ToeBoard",s,.045,[0,n+.08,0],e.darkSteel);let r=24,a=new bt(new vt(.026,.026,.8,8),e.steel,r);a.name="RailingPosts",a.castShadow=!0;let o=new Ye;for(let l=0;l<r;l++){let c=l/r*Math.PI*2;o.makeTranslation(Math.cos(c)*s,n+.4,Math.sin(c)*s),a.setMatrixAt(l,o)}t.add(a),i.add(t)}function N_(i,e){let t=new Ie;t.name="AccessLadder";let n=-2.28,s=5.18;un(t,"LadderRail_L",[n,.24,-.34],[n,s,-.34],.033,e.darkSteel),un(t,"LadderRail_R",[n,.24,.34],[n,s,.34],.033,e.darkSteel);let r=17,a=new bt(new vt(.022,.022,.68,8),e.steel,r);a.name="LadderRungs",a.castShadow=!0;let o=new Ye,l=new Ft().setFromAxisAngle(new C(1,0,0),Math.PI/2);for(let c=0;c<r;c++)o.compose(new C(n-.015,.48+c*.275,0),l,new C(1,1,1)),a.setMatrixAt(c,o);t.add(a);for(let c=0;c<5;c++){let h=ps(t,`SafetyCage_${c}`,.49,.022,[n-.12,2.25+c*.58,0],e.steel,[Math.PI/2,0,.72],Math.PI*1.45);h.castShadow=!1}un(t,"CageStrap_A",[n-.52,2.2,-.32],[n-.52,4.85,-.32],.018,e.steel,8),un(t,"CageStrap_B",[n-.52,2.2,.32],[n-.52,4.85,.32],.018,e.steel,8),i.add(t)}function O_(i,e){let t=new Ie;t.name="Piping";let n=new Ie;n.name="Valve",n.userData.description="\u6839\u90E8\u9694\u79BB\u9600\u4EC5\u4F5C\u8BBE\u5907\u663E\u793A\uFF1B\u4E0D\u636E\u6B64\u5BA3\u79F0\u9694\u79BB\u6210\u529F\u3002";let s=.9,r=.72;un(t,"TankOutlet",[s,r,1.72],[s,r,2.08],.095,e.pipe,24),un(n,"RootValveBody",[s,r,2.08],[s,r,2.62],.14,e.darkSteel,24),un(t,"DownstreamShortPipe",[s,r,2.62],[s,r,3.08],.095,e.pipe,24);for(let[o,l]of[2.05,2.65,3.04].entries()){let c=Ui(new we(Qc(.19,.095,.055,16),e.steel),`Flange_${o+1}`);c.position.set(s,r,l),t.add(c);let h=Ui(new we(Qc(.155,.095,.018,16),e.rubber),`FlangeGasket_${o+1}`);h.position.set(s,r,l+.035),t.add(h)}un(n,"ValveStem",[s,r+.1,2.35],[s,r+.52,2.35],.033,e.steel,12),ps(n,"RootIsolationHandwheel",.24,.027,[s,r+.55,2.35],e.red);for(let o=0;o<4;o++){let l=o*Math.PI/2;un(n,`HandwheelSpoke_${o}`,[s,r+.55,2.35],[s+Math.cos(l)*.22,r+.55,2.35+Math.sin(l)*.22],.014,e.red,8)}let a=ps(t,"LeakOutletRim",.098,.015,[s,r,3.085],e.darkSteel,[0,0,0]);a.rotation.x=0,i.add(t),i.add(n)}function B_(i,e){let t=new Ie;t.name="LevelGauge";let n=-1.38,s=1.52;un(t,"GaugeGlass",[n,.45,s],[n,4.15,s],.042,e.glass,16),fs(t,"GaugeLiquidLevel",.026,1,[n,.45+.5,s],e.gaugeLiquid,12);for(let r of[.45,4.15])un(t,`GaugeConnector_${r}`,[n,r,s-.12],[n,r,s+.12],.035,e.steel,12);i.add(t)}function Ed(i,{plateLines:e=[]}={}){let t=new Ie;t.name="Equipment",t.userData.units="metres",t.userData.upAxis="+Y",t.userData.scenario="M01 methanol pool fire \u2014 fixed educational geometry";let n=new Ie;n.name="Bund",na(n,"BundFloor_12m_x_10m",[ht.length+ht.wall*2,.14,ht.width+ht.wall*2],[0,-.07,0],i.concrete),na(n,"BundWall_West",[ht.wall,ht.height,ht.width+ht.wall*2],[-ht.length/2-ht.wall/2,ht.height/2,0],i.concrete),na(n,"BundWall_East",[ht.wall,ht.height,ht.width+ht.wall*2],[ht.length/2+ht.wall/2,ht.height/2,0],i.concrete),na(n,"BundWall_North",[ht.length,ht.height,ht.wall],[0,ht.height/2,-ht.width/2-ht.wall/2],i.concrete),na(n,"BundWall_South",[ht.length,ht.height,ht.wall],[0,ht.height/2,ht.width/2+ht.wall/2],i.concrete),t.add(n);let s=new Ie;s.name="Tank",fs(s,"TankFoundation",2.34,qt.baseY,[0,qt.baseY/2,0],i.concreteDark,64),fs(s,"FixedRoofTankShell_D4_H4",qt.radius,qt.height,[0,qt.baseY+qt.height/2,0],i.tank,96);let r=Ui(new we(new ui(2.04,.36,96),i.tankRoof),"FixedRoof");r.position.y=qt.baseY+qt.height+.18,s.add(r);for(let[u,d]of[qt.baseY+.06,1.52,2.86,qt.baseY+qt.height-.03].entries())ps(s,`StiffeningRing_${u+1}`,2.025,u===0?.045:.032,[0,d,0],i.steel);for(let u=0;u<8;u++){let d=u/8*Math.PI*2;un(s,`ShellWeld_${u+1}`,[Math.cos(d)*2.006,qt.baseY+.08,Math.sin(d)*2.006],[Math.cos(d)*2.006,qt.baseY+qt.height-.06,Math.sin(d)*2.006],.008,i.darkSteel,6)}let a=fs(s,"RoofManhole",.34,.18,[.65,4.55,-.25],i.darkSteel,32);a.rotation.z=-.08,fs(s,"RoofManholeCover",.4,.055,[.65,4.66,-.25],i.steel,32),un(s,"VentRiser",[-.75,4.42,-.3],[-.75,5.02,-.3],.07,i.pipe,16),un(s,"VentOutlet",[-.75,5.02,-.3],[-.42,5.02,-.3],.07,i.pipe,16),U_(s,i),N_(s,i),B_(s,i);let o=ml(e),l=new He({map:o,roughness:.55,metalness:.08}),c=Ui(new we(new rt(1.55,1.04,.035),l),"TankIdentificationPlate");c.position.set(0,2.62,2.025),s.add(c),t.add(s),O_(t,i);let h=new Ie;h.name="LocalSafetyDetails";for(let[u,d]of[[0,[-.05,.43,2.65]],[1,[1.85,.43,2.65]]])fs(h,`Bollard_${u+1}`,.085,.86,d,i.yellow,16),fs(h,`BollardBand_${u+1}`,.088,.16,[d[0],.55,d[2]],i.rubber,16);t.add(h);for(let[u,d]of Object.entries(Md)){let f=new ct;f.name=u,f.position.set(...d),f.userData.coordinateSpace="Equipment local; metres; +Y up; +Z toward outlet",t.add(f)}return t}var Ni=new ct,xl=new C;function z_(i=128){let e=[0,0,0],t=[.5,.5],n=[];for(let r=0;r<=i;r++){let a=r/i*Math.PI*2,o=1+.055*Math.sin(a*5+.7)+.035*Math.sin(a*9-.8)+.02*Math.cos(a*13);e.push(Math.cos(a)*o,Math.sin(a)*o,0),t.push(.5+Math.cos(a)*o*.5,.5+Math.sin(a)*o*.5),r<i&&n.push(0,r+1,r+2)}let s=new ft;return s.setAttribute("position",new Ke(e,3)),s.setAttribute("uv",new Ke(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function k_(i,e){let t=e.clone().add(new C(0,Math.min(.025,Math.max(.008,i.y*.035)),0)),n=new Ai([i,i.clone().lerp(t,.25).setY(i.y*.94+t.y*.06),i.clone().lerp(t,.52).setY(i.y*.68+t.y*.32),i.clone().lerp(t,.82).setY(i.y*.2+t.y*.8),t]),s=new _t({name:"MethanolLiquidShader",transparent:!0,depthWrite:!1,side:Et,uniforms:{uTime:{value:0},uReveal:{value:0},uStrength:{value:0},uAssist:{value:1}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uReveal;
      uniform float uStrength;
      uniform float uAssist;
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        if (vUv.x > uReveal || uStrength < 0.002) discard;
        float moving = 0.5 + 0.5 * sin(vUv.x * 72.0 - uTime * 13.0 + vUv.y * 6.2831);
        float edge = pow(1.0 - abs(vNormal.z), 2.0);
        vec3 natural = vec3(0.64, 0.74, 0.74);
        vec3 assisted = vec3(0.24, 0.75, 0.84);
        vec3 color = mix(natural, assisted, uAssist * 0.72) + moving * 0.12 + edge * 0.08;
        float alpha = uStrength * mix(0.46, 0.82, uAssist) * (0.72 + moving * 0.28);
        gl_FragColor = vec4(color, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),r=new we(new fi(n,48,.035,8,!1),s);return r.name="Release_LiquidJet",r.renderOrder=4,{mesh:r,curve:n,material:s}}function Td({leak:i,poolCenter:e,poolRadius:t}){let n=new C(...i),s=new C(...e),r=new Ie;r.name="AccidentEffects";let a=k_(n,s);r.add(a.mesh);let o=new Ie;o.name="Pool",o.position.copy(s);let l=z_(),c=new rn({name:"MethanolWetSurface",color:10466739,transparent:!0,opacity:0,roughness:.14,metalness:.12,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1,side:Et}),h=new we(l,c);h.name="Pool_WetSurface_R1p2m",h.rotation.x=-Math.PI/2,h.receiveShadow=!0,h.renderOrder=2,o.add(h);let u=new jt({color:6411231,transparent:!0,opacity:0,depthTest:!0}),d=new ji(new ft().setFromPoints(Array.from({length:128},(y,R)=>{let I=R/128*Math.PI*2,M=1+.055*Math.sin(I*5+.7)+.035*Math.sin(I*9-.8)+.02*Math.cos(I*13);return new C(Math.cos(I)*M,Math.sin(I)*M,.008)})),u);d.name="Pool_TeachingOutline",d.rotation.x=-Math.PI/2,d.renderOrder=3,o.add(d),r.add(o);let f=ds(99117),x=38,g=new bt(new Ut(.018,6,5),new He({color:10409691,transparent:!0,opacity:.72,roughness:.16}),x);g.name="Release_Droplets",g.instanceMatrix.setUsage(Bn),g.frustumCulled=!1;let m=Array.from({length:x},()=>({phase:f(),side:f()-.5,size:.55+f()*.85}));r.add(g);let p=24,E=new bt(new Ut(.014,6,5),g.material,p);E.name="Release_LandingSplashes",E.instanceMatrix.setUsage(Bn),E.frustumCulled=!1;let _=Array.from({length:p},()=>({phase:f(),angle:f()*Math.PI*2,reach:.1+f()*.2}));r.add(E);let b=!0;function P(y){let R=Cn(.12,.205,y),I=Cn(.12,.16,y)*(1-Cn(.885,.985,y)),M=Cn(.245,.5,y),S=1-Cn(.91,1,y)*.58,D=Cn(.46,.605,y),N=Cn(.475,.72,y)*(1-Cn(.87,1,y)*.83),G=Cn(.46,.52,y)*(1-Cn(.875,1,y)*.92),k=y*18;a.material.uniforms.uTime.value=k,a.material.uniforms.uReveal.value=R,a.material.uniforms.uStrength.value=I,a.material.uniforms.uAssist.value=b?1:0,a.mesh.visible=I>.002;let K=Math.max(.001,t*M);o.scale.set(K,1,K),o.visible=M>.001,c.opacity=M*S*(b?.32:.23),c.color.setHex(b?10729653:11121840),u.opacity=b?M*S*.72:0,g.visible=I>.02,g.material.opacity=b?.82:.46;for(let F=0;F<x;F++){let te=m[F],$=(te.phase+y*8)%1;a.curve.getPoint($,xl),xl.x+=te.side*.07*$,xl.z+=Math.sin($*Math.PI)*te.side*.06,Ni.position.copy(xl),Ni.scale.setScalar(($<=R?1:0)*te.size*I*Cn(0,.12,$)),Ni.updateMatrix(),g.setMatrixAt(F,Ni.matrix)}g.instanceMatrix.needsUpdate=!0,E.visible=I>.05&&R>.985;for(let F=0;F<p;F++){let te=_[F],$=(te.phase+y*10)%1,ae=te.reach*$;Ni.position.set(s.x+Math.cos(te.angle)*ae,s.y+.025+Math.sin($*Math.PI)*.12,s.z+Math.sin(te.angle)*ae),Ni.scale.setScalar((1-$)*I),Ni.updateMatrix(),E.setMatrixAt(F,Ni.matrix)}E.instanceMatrix.needsUpdate=!0}return{group:r,sample:P,setAssisted(y){b=!!y}}}var wd=(i,e,t)=>Math.max(e,Math.min(t,i)),gl=(i,e)=>({x:i.x,y:i.y,z:i.z+e}),ia=i=>Number.isFinite(i)?String(Number(i.toFixed(3))):"\u672A\u586B\u5199";function Ad(i){let e=i.quantityDerived||{},t=i.equipment.geometry,n=Number.isFinite(e.volumeM3)?`${ia(e.volumeM3)} m\xB3`:Number.isFinite(e.massKg)?`${ia(e.massKg)} kg`:"\u5E93\u5B58\u672A\u586B\u5199",s=Number.isFinite(i.material.temperatureK)?`${ia(i.material.temperatureK-273.15)}\xB0C`:"\u6E29\u5EA6\u672A\u586B\u5199";return[{text:`${i.material.name||"\u7532\u9187"}  METHANOL`,size:62,y:106},{text:n,size:78,y:235,weight:700},{text:`D ${ia(t.diameterM)} m / H ${ia(t.heightM)} m`,size:43,y:348,weight:500},{text:`${s} \xB7 \u6559\u5B66\u8BBE\u5907`,size:36,y:438,color:"#50676b",weight:500}]}function Rd(i,e={}){if(!mh(i))throw Error("\u5F53\u524D\u6761\u4EF6\u4E0D\u9002\u7528M01\u7532\u9187\u9600\u540E\u6CC4\u6F0F\u89C6\u89C9\u9002\u914D\u3002");let t=ph(i.equipment,i.pool.radiusM),n=new Ie;n.name="kimi-m01-industrial-tank",n.position.set(...mn(t.origin));let s=new Set,r=new Set,a=new Set,o=new Set,l={createdGeometries:0,disposedGeometries:0,createdMaterials:0,disposedMaterials:0,createdTextures:0,disposedTextures:0},c=F=>(F&&!s.has(F)&&(s.add(F),l.createdGeometries++,e.createdGeometry?.()),F),h=F=>(F?.isTexture&&!a.has(F)&&(a.add(F),l.createdTextures++,e.createdTexture?.()),F),u=F=>{if(!F||r.has(F))return F;r.add(F),l.createdMaterials++,e.createdMaterial?.();for(let te of Object.values(F))te?.isTexture&&h(te);return F},d=F=>F.traverse(te=>{if(c(te.geometry),te.isInstancedMesh&&o.add(te),te.material)for(let $ of Array.isArray(te.material)?te.material:[te.material])u($)}),f=F=>{a.delete(F)&&(F.dispose(),l.disposedTextures++,e.disposedTexture?.())},x=Sd();for(let F of Object.values(x))u(F);let g=Ad(i),m=JSON.stringify(g),p=Ed(x,{plateLines:g});p.scale.set(...t.scales.tank),n.add(p);let E=p.getObjectByName("Bund");p.remove(E),E.scale.set(...t.scales.bund),n.add(E);let _=F=>mn({x:F.x-t.origin.x,y:F.y-t.origin.y,z:F.z-t.origin.z}),b=p.getObjectByName("Anchor_Pool");p.remove(b),b.position.set(..._(t.poolCenter)),n.add(b);let P=Td({leak:_(t.leak),poolCenter:_(t.poolCenter),poolRadius:t.poolRadius});n.add(P.group);let y=[Math.max(18,t.dimensions.bundLengthM+6),Math.max(15,t.dimensions.bundWidthM+6)],R=new we(new rt(y[0],.12,y[1]),x.asphalt);R.name="M01_SiteGround",R.position.y=-.14*t.scales.bund[1]-.06,R.receiveShadow=!0,n.add(R);let I=new Ut(.1,10,7),M=new bt(I,x.yellow,64);M.name="M01_Receptors",M.count=0,M.castShadow=!0,n.add(M);let S=new Ye;d(n);let D=p.getObjectByName("GaugeLiquidLevel"),N=p.getObjectByName("TankIdentificationPlate"),G=[{key:"equipment",text:i.equipment.name,point:gl(t.origin,5.75*t.scales.tank[1])},{key:"rootValve",text:"\u6839\u90E8\u9694\u79BB\u9600",point:gl(t.anchors.rootValve,.55*t.scales.tank[1])},{key:"leak",text:"\u9600\u540E\u6DB2\u4F53\u91CA\u653E\u70B9",point:gl(t.leak,.24),show:"leak"},{key:"pool",text:"\u9884\u8BBE\u6E7F\u6DA6\u533A / \u6C60\u706B\u6839\u90E8",point:gl(t.poolCenter,.1),show:"pool"}];n.userData={visualAdapter:"kimi-m01",geometryKind:"tank",layout:t,anchors:t.anchors,resourceCounts:l,source:"User-supplied Kimi M01 2026-11-24; adapted geometry and deterministic liquid only",flameOwner:"host-depth-raymarch",clockOwner:"workbench-frame-progress",supplierFlameMesh:!1,poolRelocated:t.relocated,requestedPoolRadiusM:t.poolRadius,plateText:g.map(F=>F.text)};let k=!1,K={group:n,labels:G,update(F,te){if(k)return;G[0].text=F.equipment.name;let $=F.equipment.liquidLevelM;if(D.visible=Number.isFinite($)&&$>0,D.visible){let Te=3.7*wd($/F.equipment.geometry.heightM,0,1);D.scale.y=Te,D.position.y=.45+Te/2}g=Ad(F);let ae=JSON.stringify(g);if(ae!==m){let Te=N.material.map;N.material.map=h(ml(g)),N.material.needsUpdate=!0,f(Te),m=ae,n.userData.plateText=g.map(ze=>ze.text)}let fe=ca(te?.progress);P.setAssisted(F.visual?.mode==="assisted"),P.sample(fe),n.userData.progress=Number.isFinite(te?.progress)?wd(te.progress,0,1):0,n.userData.artProgress=fe;let he=(F.receptors||[]).filter(Te=>["x","y","z"].every(ze=>Number.isFinite(Te[ze]))).slice(0,64);M.count=he.length;for(let Te=0;Te<he.length;Te++)S.makeTranslation(..._(he[Te])),M.setMatrixAt(Te,S);M.instanceMatrix.needsUpdate=!0},dispose(){if(!k){k=!0,n.removeFromParent(),n.clear();for(let F of o)F.dispose();for(let F of s)F.dispose(),l.disposedGeometries++,e.disposedGeometry?.();for(let F of r)F.dispose(),l.disposedMaterials++,e.disposedMaterial?.();for(let F of[...a])f(F);s.clear(),r.clear(),o.clear(),n.userData.disposed=!0}}};return K.update(i,{progress:0}),K}var H_=20261124;var kt=Object.freeze({radius:2,height:4,baseY:.22,inventory:30,level:2.39}),ut=Object.freeze({length:12,width:10,height:1,wall:.18}),Jn=Object.freeze({radius:1.2,center:new C(.9,.035,4)}),_l=Object.freeze({Anchor_TankBase:[0,.22,0],Anchor_Leak:[.9,.72,3.08],Anchor_Pool:[.9,.035,4]}),bM=Object.freeze([{at:0,end:.12,name:"\u6B63\u5E38\u8BBE\u5907\u4E0E\u5E93\u5B58",short:"\u6B63\u5E38",description:"\u56FA\u5B9A\u9876\u5E38\u538B\u7F50\u4E0E\u6839\u90E8\u9600\u4FDD\u6301\u6B63\u5E38\u72B6\u6001\uFF1B\u6DB2\u4F4D\u4E3A\u6559\u5B66\u793A\u610F\u3002"},{at:.12,end:.28,name:"\u9600\u540E\u6CC4\u6F0F",short:"\u6CC4\u6F0F",description:"\u77ED\u7BA1\u5728\u6839\u90E8\u9600\u540E\u51FA\u73B0\u6DB2\u6D41\uFF0C\u53D7\u91CD\u529B\u5F2F\u66F2\u4E0B\u843D\u5E76\u4EA7\u751F\u5C11\u91CF\u98DE\u6CAB\u3002"},{at:.28,end:.46,name:"\u6DB2\u6C60\u5F62\u6210",short:"\u6DB2\u6C60",description:"\u6E7F\u6DA6\u524D\u6CBF\u4ECE\u5B9E\u9645\u843D\u70B9\u8FDE\u7EED\u94FA\u5C55\uFF0C\u6700\u7EC8\u534A\u5F84 1.2 m \u4E3A\u89C6\u89C9\u9884\u8BBE\u3002"},{at:.46,end:.6,name:"\u5C40\u90E8\u70B9\u71C3",short:"\u70B9\u706B",description:"\u6DB2\u6C60\u5C40\u90E8\u8868\u9762\u70B9\u71C3\uFF0C\u71C3\u70E7\u9762\u4ECE\u660E\u786E\u8D77\u70B9\u9010\u6B65\u6269\u5C55\u3002"},{at:.6,end:.86,name:"\u6C60\u706B\u53D1\u5C55",short:"\u53D1\u5C55",description:"\u6DE1\u84DD\u706B\u7130\u4E0A\u5347\u3001\u5377\u5438\u3001\u5206\u88C2\u4E0E\u7FFB\u5377\uFF1B\u4F4E\u70DF\u5C18\uFF0C\u4E0D\u4EE3\u8868\u65E0\u70ED\u5371\u9669\u3002"},{at:.86,end:1.001,name:"\u51CF\u5F31\u4E0E\u56DE\u987E",short:"\u56DE\u987E",description:"\u9884\u8BBE\u4F9B\u6599\u51CF\u5F31\uFF0C\u6DB2\u6D41\u4E0E\u5730\u9762\u6B8B\u7559\u5206\u522B\u8FC7\u6E21\uFF1B\u4E0D\u636E\u6B64\u5BA3\u79F0\u9694\u79BB\u6210\u529F\u3002"}]);function Kn(i){let e=i;return function(){e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var SM=Kn(H_),vl=i=>Math.min(1,Math.max(0,i)),Ve=(i,e,t)=>{let n=vl((t-i)/(e-i));return n*n*(3-2*n)};function Cd(i,e,t=At){if(typeof document>"u"){let a=new cn(new Uint8Array([168,170,168,255]),1,1);return a.colorSpace=t,a.needsUpdate=!0,a}let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new hi(n);return r.colorSpace=t,r.wrapS=r.wrapT=_n,r.anisotropy=4,r}function Pd(){let i=Cd(256,(t,n)=>{let s=Kn(8102);t.fillStyle="#a9aaa5",t.fillRect(0,0,n,n);let r=t.getImageData(0,0,n,n);for(let a=0;a<r.data.length;a+=4){let o=(s()-.5)*30;r.data[a]+=o,r.data[a+1]+=o,r.data[a+2]+=o*.85}t.putImageData(r,0,0),t.strokeStyle="rgba(65,68,65,.16)",t.lineWidth=1;for(let a=0;a<14;a++){let o=s()*n,l=s()*n;t.beginPath(),t.moveTo(o,l),t.lineTo(o+(s()-.5)*36,l+(s()-.5)*36),t.stroke()}});i.repeat.set(5,5);let e=Cd(256,(t,n)=>{let s=Kn(5108);t.fillStyle="#d8dcd9",t.fillRect(0,0,n,n);for(let r=0;r<n;r++){let a=202+Math.floor(s()*28);t.fillStyle=`rgba(${a},${a+2},${a+1},.18)`,t.fillRect(r,0,1,n)}for(let r=0;r<32;r++){let a=s()*n;t.fillStyle="rgba(85,96,96,.035)",t.fillRect(0,a,n,1+s()*2)}});return e.repeat.set(3,1),{tank:new He({color:14541534,map:e,metalness:.55,roughness:.38}),tankRoof:new He({color:12963789,metalness:.62,roughness:.34}),steel:new He({color:8886170,metalness:.78,roughness:.3}),darkSteel:new He({color:4215127,metalness:.72,roughness:.36}),pipe:new He({color:11450808,metalness:.8,roughness:.28}),concrete:new He({color:12105904,map:i,roughness:.92,metalness:.02}),concreteDark:new He({color:8949129,map:i,roughness:.96}),red:new He({color:11023661,metalness:.45,roughness:.38}),yellow:new He({color:14068008,metalness:.32,roughness:.48}),rubber:new He({color:2503224,roughness:.88}),glass:new rn({color:12113368,transparent:!0,opacity:.28,roughness:.12,metalness:0,depthWrite:!1}),gaugeLiquid:new He({color:3968667,transparent:!0,opacity:.65,roughness:.2}),asphalt:new He({color:7305077,roughness:1}),whitePaint:new He({color:15066588,roughness:.65})}}function yl(i,e={}){if(typeof document>"u"){let o=new cn(new Uint8Array([230,233,227,255]),1,1);return o.colorSpace=At,o.needsUpdate=!0,o}let t=e.width||768,n=e.height||512,s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d");r.fillStyle=e.background||"#e6e9e3",r.fillRect(0,0,t,n),e.border!==!1&&(r.strokeStyle=e.accent||"#247482",r.lineWidth=18,r.strokeRect(12,12,t-24,n-24)),r.textAlign="center",r.textBaseline="middle",i.forEach((o,l)=>{let c=o.size||(l===0?92:54);r.font=`${o.weight||600} ${c}px "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`,r.fillStyle=o.color||"#18323a",r.fillText(o.text,t/2,o.y??n*(l+1)/(i.length+1))});let a=new hi(s);return a.colorSpace=At,a.anisotropy=4,a}var V_=new C(0,1,0);function sr(i,e,t=!0){return i.name=e,i.castShadow=t,i.receiveShadow=t,i}function sa(i,e,t,n,s){let r=sr(new we(new rt(...t),s),e);return r.position.set(...n),i.add(r),r}function _i(i,e,t,n,s,r,a=48){let o=sr(new we(new vt(t,t,n,a),r),e);return o.position.set(...s),i.add(o),o}function dn(i,e,t,n,s,r,a=16){let o=new C(...t),l=new C(...n),c=l.clone().sub(o),h=sr(new we(new vt(s,s,c.length(),a),r),e);return h.position.copy(o).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(V_,c.normalize()),i.add(h),h}function ms(i,e,t,n,s,r,a=[Math.PI/2,0,0],o=Math.PI*2){let l=sr(new we(new Xt(t,n,8,48,o),r),e);return l.position.set(...s),l.rotation.set(...a),i.add(l),l}function G_(i,e){let t=new Ie;t.name="RoofRailing";let n=kt.baseY+kt.height+.34,s=1.91;ms(t,"TopRail",s,.027,[0,n+.78,0],e.steel),ms(t,"MidRail",s,.022,[0,n+.39,0],e.steel),ms(t,"ToeBoard",s,.045,[0,n+.08,0],e.darkSteel);let r=24,a=new bt(new vt(.026,.026,.8,8),e.steel,r);a.name="RailingPosts",a.castShadow=!0;let o=new Ye;for(let l=0;l<r;l++){let c=l/r*Math.PI*2;o.makeTranslation(Math.cos(c)*s,n+.4,Math.sin(c)*s),a.setMatrixAt(l,o)}t.add(a),i.add(t)}function W_(i,e){let t=new Ie;t.name="AccessLadder";let n=-2.28,s=5.18;dn(t,"LadderRail_L",[n,.24,-.34],[n,s,-.34],.033,e.darkSteel),dn(t,"LadderRail_R",[n,.24,.34],[n,s,.34],.033,e.darkSteel);let r=17,a=new bt(new vt(.022,.022,.68,8),e.steel,r);a.name="LadderRungs",a.castShadow=!0;let o=new Ye,l=new Ft().setFromAxisAngle(new C(1,0,0),Math.PI/2);for(let c=0;c<r;c++)o.compose(new C(n-.015,.48+c*.275,0),l,new C(1,1,1)),a.setMatrixAt(c,o);t.add(a);for(let c=0;c<5;c++){let h=ms(t,`SafetyCage_${c}`,.49,.022,[n-.12,2.25+c*.58,0],e.steel,[Math.PI/2,0,.72],Math.PI*1.45);h.castShadow=!1}dn(t,"CageStrap_A",[n-.52,2.2,-.32],[n-.52,4.85,-.32],.018,e.steel,8),dn(t,"CageStrap_B",[n-.52,2.2,.32],[n-.52,4.85,.32],.018,e.steel,8),i.add(t)}function X_(i,e){let t=new Ie;t.name="Piping";let n=new Ie;n.name="Valve",n.userData.description="\u6839\u90E8\u9694\u79BB\u9600\u4EC5\u4F5C\u8BBE\u5907\u663E\u793A\uFF1B\u4E0D\u636E\u6B64\u5BA3\u79F0\u9694\u79BB\u6210\u529F\u3002";let s=.9,r=.72;dn(t,"TankOutlet",[s,r,1.72],[s,r,2.08],.095,e.pipe,24),dn(n,"RootValveBody",[s,r,2.08],[s,r,2.62],.14,e.darkSteel,24),dn(t,"DownstreamShortPipe",[s,r,2.62],[s,r,3.08],.095,e.pipe,24);for(let[o,l]of[2.05,2.65,3.04].entries()){let c=_i(t,`Flange_${o+1}`,.19,.055,[s,r,l],e.steel,32);c.rotation.x=Math.PI/2;let h=_i(t,`FlangeGasket_${o+1}`,.155,.018,[s,r,l+.035],e.rubber,32);h.rotation.x=Math.PI/2}dn(n,"ValveStem",[s,r+.1,2.35],[s,r+.52,2.35],.033,e.steel,12),ms(n,"RootIsolationHandwheel",.24,.027,[s,r+.55,2.35],e.red);for(let o=0;o<4;o++){let l=o*Math.PI/2;dn(n,`HandwheelSpoke_${o}`,[s,r+.55,2.35],[s+Math.cos(l)*.22,r+.55,2.35+Math.sin(l)*.22],.014,e.red,8)}let a=ms(t,"LeakOutletRim",.098,.015,[s,r,3.085],e.darkSteel,[0,0,0]);a.rotation.x=0,i.add(t),i.add(n)}function q_(i,e){let t=new Ie;t.name="LevelGauge";let n=-1.38,s=1.52;dn(t,"GaugeGlass",[n,.45,s],[n,4.15,s],.042,e.glass,16);let r=3.7*(kt.level/kt.height);_i(t,"GaugeLiquidLevel_2p39m",.026,r,[n,.45+r/2,s],e.gaugeLiquid,12);for(let a of[.45,4.15])dn(t,`GaugeConnector_${a}`,[n,a,s-.12],[n,a,s+.12],.035,e.steel,12);i.add(t)}function Id(i){let e=new Ie;e.name="Equipment",e.userData.units="metres",e.userData.upAxis="+Y",e.userData.scenario="M01 methanol pool fire \u2014 fixed educational geometry";let t=new Ie;t.name="Bund",sa(t,"BundFloor_12m_x_10m",[ut.length+ut.wall*2,.14,ut.width+ut.wall*2],[0,-.07,0],i.concrete),sa(t,"BundWall_West",[ut.wall,ut.height,ut.width+ut.wall*2],[-ut.length/2-ut.wall/2,ut.height/2,0],i.concrete),sa(t,"BundWall_East",[ut.wall,ut.height,ut.width+ut.wall*2],[ut.length/2+ut.wall/2,ut.height/2,0],i.concrete),sa(t,"BundWall_North",[ut.length,ut.height,ut.wall],[0,ut.height/2,-ut.width/2-ut.wall/2],i.concrete),sa(t,"BundWall_South",[ut.length,ut.height,ut.wall],[0,ut.height/2,ut.width/2+ut.wall/2],i.concrete),e.add(t);let n=new Ie;n.name="Tank",_i(n,"TankFoundation",2.34,kt.baseY,[0,kt.baseY/2,0],i.concreteDark,64),_i(n,"FixedRoofTankShell_D4_H4",kt.radius,kt.height,[0,kt.baseY+kt.height/2,0],i.tank,96);let s=sr(new we(new ui(2.04,.36,96),i.tankRoof),"FixedRoof");s.position.y=kt.baseY+kt.height+.18,n.add(s);for(let[h,u]of[kt.baseY+.06,1.52,2.86,kt.baseY+kt.height-.03].entries())ms(n,`StiffeningRing_${h+1}`,2.025,h===0?.045:.032,[0,u,0],i.steel);for(let h=0;h<8;h++){let u=h/8*Math.PI*2;dn(n,`ShellWeld_${h+1}`,[Math.cos(u)*2.006,kt.baseY+.08,Math.sin(u)*2.006],[Math.cos(u)*2.006,kt.baseY+kt.height-.06,Math.sin(u)*2.006],.008,i.darkSteel,6)}let r=_i(n,"RoofManhole",.34,.18,[.65,4.55,-.25],i.darkSteel,32);r.rotation.z=-.08,_i(n,"RoofManholeCover",.4,.055,[.65,4.66,-.25],i.steel,32),dn(n,"VentRiser",[-.75,4.42,-.3],[-.75,5.02,-.3],.07,i.pipe,16),dn(n,"VentOutlet",[-.75,5.02,-.3],[-.42,5.02,-.3],.07,i.pipe,16),G_(n,i),W_(n,i),q_(n,i);let a=yl([{text:"\u7532\u9187  METHANOL",size:66,y:108},{text:"M01  \xB7  30 m\xB3",size:86,y:245,weight:700},{text:"20\xB0C  /  101.325 kPa(a)",size:43,y:360,weight:500},{text:"\u865A\u6784\u6559\u5B66\u8BBE\u5907",size:38,y:438,color:"#50676b",weight:500}]),o=new He({map:a,roughness:.55,metalness:.08}),l=sr(new we(new rt(1.55,1.04,.035),o),"TankIdentificationPlate");l.position.set(0,2.62,2.025),n.add(l),e.add(n),X_(e,i);let c=new Ie;c.name="LocalSafetyDetails";for(let[h,u]of[[0,[-.05,.43,2.65]],[1,[1.85,.43,2.65]]])_i(c,`Bollard_${h+1}`,.085,.86,u,i.yellow,16),_i(c,`BollardBand_${h+1}`,.088,.16,[u[0],.55,u[2]],i.rubber,16);e.add(c);for(let[h,u]of Object.entries(_l)){let d=new ct;d.name=h,d.position.set(...u),d.userData.coordinateSpace="Equipment local; metres; +Y up; +Z toward outlet",e.add(d)}return e}var Oi=new ct,Ml=new C,eh=new C;function Y_(i=128){let e=[0,0,0],t=[.5,.5],n=[];for(let r=0;r<=i;r++){let a=r/i*Math.PI*2,o=1+.055*Math.sin(a*5+.7)+.035*Math.sin(a*9-.8)+.02*Math.cos(a*13);e.push(Math.cos(a)*o,Math.sin(a)*o,0),t.push(.5+Math.cos(a)*o*.5,.5+Math.sin(a)*o*.5),r<i&&n.push(0,r+1,r+2)}let s=new ft;return s.setAttribute("position",new Ke(e,3)),s.setAttribute("uv",new Ke(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function $_(){let i=new C(..._l.Anchor_Leak),e=Jn.center.clone().add(new C(0,.035,0)),t=new Ai([i,i.clone().add(new C(0,-.05,.25)),new C(i.x,.49,3.55),new C(i.x,.19,3.84),e]),n=new _t({name:"MethanolLiquidShader",transparent:!0,depthWrite:!1,side:Et,uniforms:{uTime:{value:0},uReveal:{value:0},uStrength:{value:0},uAssist:{value:1}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uReveal;
      uniform float uStrength;
      uniform float uAssist;
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        if (vUv.x > uReveal || uStrength < 0.002) discard;
        float moving = 0.5 + 0.5 * sin(vUv.x * 72.0 - uTime * 13.0 + vUv.y * 6.2831);
        float edge = pow(1.0 - abs(vNormal.z), 2.0);
        vec3 natural = vec3(0.64, 0.74, 0.74);
        vec3 assisted = vec3(0.24, 0.75, 0.84);
        vec3 color = mix(natural, assisted, uAssist * 0.72) + moving * 0.12 + edge * 0.08;
        float alpha = uStrength * mix(0.46, 0.82, uAssist) * (0.72 + moving * 0.28);
        gl_FragColor = vec4(color, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new we(new fi(t,48,.035,8,!1),n);return s.name="Release_LiquidJet",s.renderOrder=4,{mesh:s,curve:t,material:n}}function Z_(){let i=new C(1.7,2.4,1.7),e=new _t({name:"MethanolVolumetricFlameShader",transparent:!0,depthWrite:!1,depthTest:!0,side:St,blending:Un,uniforms:{uCamLocal:{value:new C},uHalf:{value:i},uTime:{value:0},uGrowth:{value:0},uSpread:{value:-.1},uLife:{value:0},uAssist:{value:1},uSteps:{value:52}},vertexShader:`
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vLocalPos;
      uniform vec3 uCamLocal;
      uniform vec3 uHalf;
      uniform float uTime;
      uniform float uGrowth;
      uniform float uSpread;
      uniform float uLife;
      uniform float uAssist;
      uniform int uSteps;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float noise3(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i), hash31(i+vec3(1,0,0)), f.x), mix(hash31(i+vec3(0,1,0)), hash31(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i+vec3(0,0,1)), hash31(i+vec3(1,0,1)), f.x), mix(hash31(i+vec3(0,1,1)), hash31(i+vec3(1,1,1)), f.x), f.y), f.z
        );
      }
      float fbm(vec3 p) {
        float n = noise3(p) * 0.56;
        n += noise3(p * 2.03 + 17.1) * 0.29;
        n += noise3(p * 4.07 - 9.4) * 0.15;
        return n;
      }
      vec2 rayBox(vec3 ro, vec3 rd) {
        vec3 inv = 1.0 / rd;
        vec3 a = (-uHalf - ro) * inv;
        vec3 b = ( uHalf - ro) * inv;
        vec3 lo = min(a, b), hi = max(a, b);
        return vec2(max(max(lo.x, lo.y), lo.z), min(min(hi.x, hi.y), hi.z));
      }
      float densityAt(vec3 p) {
        float h = (p.y + uHalf.y) / (2.0 * uHalf.y);
        if (h < 0.0 || h > uGrowth) return 0.0;
        vec3 q = p / uHalf;
        float swayX = sin(h * 7.0 - uTime * 1.9) * 0.10 * h;
        float swayZ = cos(h * 5.0 + uTime * 1.4) * 0.09 * h;
        vec2 advected = q.xz - vec2(swayX, swayZ);
        float radial = length(advected);
        float n = fbm(vec3(advected * 3.2, h * 4.2 - uTime * 0.72));
        float radius = mix(0.60, 0.035, pow(h, 0.74));
        radius += (n - 0.48) * 0.23 + sin(h * 19.0 + n * 8.0) * 0.030;
        float body = smoothstep(0.0, 0.42, radius - radial);
        float breakup = smoothstep(0.30, 0.68, n + (1.0-h) * 0.18);
        float tip = 1.0 - smoothstep(max(0.0, uGrowth - 0.20), uGrowth, h);
        float root = smoothstep(0.0, 0.035, h + 0.02);
        float ignitionDistance = length(q.xz - vec2(-0.38, -0.10));
        float ignition = 1.0 - smoothstep(uSpread, uSpread + 0.26, ignitionDistance);
        return body * mix(0.20, 1.0, breakup) * tip * root * ignition * uLife;
      }
      void main() {
        if (uLife < 0.003 || uGrowth < 0.005) discard;
        vec3 ro = uCamLocal;
        vec3 rd = normalize(vLocalPos - ro);
        vec2 hit = rayBox(ro, rd);
        float nearT = max(hit.x, 0.0);
        float farT = hit.y;
        if (farT <= nearT) discard;
        float stepLen = (farT - nearT) / float(uSteps);
        float jitter = hash31(vec3(gl_FragCoord.xy, 0.0)) * stepLen;
        vec4 accum = vec4(0.0);
        for (int i = 0; i < 64; i++) {
          if (i >= uSteps) break;
          vec3 p = ro + rd * (nearT + (float(i) + 0.35) * stepLen + jitter * 0.3);
          float d = densityAt(p);
          if (d > 0.012) {
            d = pow(d, 1.28) * 1.25;
            float h = (p.y + uHalf.y) / (2.0 * uHalf.y);
            float alpha = 1.0 - exp(-d * stepLen * mix(0.26, 3.15, uAssist));
            vec3 baseBlue = vec3(0.025, 0.13, 0.58);
            vec3 paleBlue = vec3(0.10, 0.46, 0.88);
            vec3 core = vec3(0.34, 0.75, 1.0);
            vec3 color = mix(baseBlue, paleBlue, smoothstep(0.03, 0.46, h));
            color = mix(color, core, (1.0-h) * smoothstep(0.20, 0.90, d) * 0.62);
            color *= mix(0.46, 1.18, uAssist) * (1.0 + d * 0.45);
            accum.rgb += (1.0 - accum.a) * alpha * color;
            accum.a += (1.0 - accum.a) * alpha;
            if (accum.a > 0.96) break;
          }
        }
        if (accum.a < 0.004) discard;
        gl_FragColor = vec4(accum.rgb / max(accum.a, 0.001), accum.a * mix(0.50, 0.96, uAssist));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),t=new we(new rt(i.x*2,i.y*2,i.z*2),e);return t.name="Fire_VolumetricMethanol",t.position.copy(Jn.center).add(new C(0,i.y,0)),t.renderOrder=5,t.frustumCulled=!1,{mesh:t,material:e}}function Dd(){let i=new Ie;i.name="AccidentEffects";let e=$_();i.add(e.mesh);let t=new Ie;t.name="Pool",t.position.copy(Jn.center);let n=Y_(),s=new rn({name:"MethanolWetSurface",color:10466739,transparent:!0,opacity:0,roughness:.14,metalness:.12,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1,side:Et}),r=new we(n,s);r.name="Pool_WetSurface_R1p2m",r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r.renderOrder=2,t.add(r);let a=new jt({color:6411231,transparent:!0,opacity:0,depthTest:!0}),o=new ji(new ft().setFromPoints(Array.from({length:128},(y,R)=>{let I=R/128*Math.PI*2,M=1+.055*Math.sin(I*5+.7)+.035*Math.sin(I*9-.8)+.02*Math.cos(I*13);return new C(Math.cos(I)*M,Math.sin(I)*M,.008)})),a);o.name="Pool_TeachingOutline",o.rotation.x=-Math.PI/2,o.renderOrder=3,t.add(o),i.add(t);let l=Z_();i.add(l.mesh);let c=new Vt({color:10481663,transparent:!0,opacity:0}),h=new we(new Ut(.065,16,12),c);h.name="IgnitionPoint",h.position.copy(Jn.center).add(new C(-.62,.12,-.15)),i.add(h);let u=new Rn(7913471,0,5.5,2);u.name="FireLight_SubtleReflection",u.position.copy(Jn.center).add(new C(0,.55,0)),i.add(u);let d=Kn(99117),f=38,x=new bt(new Ut(.018,6,5),new He({color:10409691,transparent:!0,opacity:.72,roughness:.16}),f);x.name="Release_Droplets",x.instanceMatrix.setUsage(Bn),x.frustumCulled=!1;let g=Array.from({length:f},()=>({phase:d(),side:d()-.5,size:.55+d()*.85}));i.add(x);let m=24,p=new bt(new Ut(.014,6,5),x.material,m);p.name="Release_LandingSplashes",p.instanceMatrix.setUsage(Bn),p.frustumCulled=!1;let E=Array.from({length:m},()=>({phase:d(),angle:d()*Math.PI*2,reach:.1+d()*.2}));i.add(p);let _=!0;function b(y){let R=Ve(.12,.205,y),I=Ve(.12,.16,y)*(1-Ve(.885,.985,y)),M=Ve(.245,.5,y),S=1-Ve(.91,1,y)*.58,D=Ve(.46,.605,y),N=Ve(.475,.72,y)*(1-Ve(.87,1,y)*.83),G=Ve(.46,.52,y)*(1-Ve(.875,1,y)*.92),k=y*18;e.material.uniforms.uTime.value=k,e.material.uniforms.uReveal.value=R,e.material.uniforms.uStrength.value=I,e.material.uniforms.uAssist.value=_?1:0,e.mesh.visible=I>.002;let K=Math.max(.001,Jn.radius*M);t.scale.set(K,1,K),t.visible=M>.001,s.opacity=M*S*(_?.32:.23),s.color.setHex(_?10729653:11121840),a.opacity=_?M*S*.72:0,l.material.uniforms.uTime.value=k,l.material.uniforms.uGrowth.value=N*.94,l.material.uniforms.uSpread.value=-.06+D*1.75,l.material.uniforms.uLife.value=G,l.material.uniforms.uAssist.value=_?1:0,l.mesh.visible=G>.003&&N>.004,h.visible=y>=.455&&y<=.61,c.opacity=Ve(.455,.48,y)*(1-Ve(.56,.61,y))*(_?.9:.42),h.scale.setScalar(.8+Math.sin(k*5)*.16),u.intensity=G*N*(_?.55:.22),x.visible=I>.02,x.material.opacity=_?.82:.46;for(let F=0;F<f;F++){let te=g[F],$=(te.phase+y*8)%1;e.curve.getPoint($,Ml),Ml.x+=te.side*.07*$,Ml.z+=Math.sin($*Math.PI)*te.side*.06,Oi.position.copy(Ml),Oi.scale.setScalar(te.size*I*Ve(0,.12,$)),Oi.updateMatrix(),x.setMatrixAt(F,Oi.matrix)}x.instanceMatrix.needsUpdate=!0,p.visible=I>.05&&R>.85;for(let F=0;F<m;F++){let te=E[F],$=(te.phase+y*10)%1,ae=te.reach*$;Oi.position.set(Jn.center.x+Math.cos(te.angle)*ae,Jn.center.y+.025+Math.sin($*Math.PI)*.12,Jn.center.z+Math.sin(te.angle)*ae),Oi.scale.setScalar((1-$)*I),Oi.updateMatrix(),p.setMatrixAt(F,Oi.matrix)}p.instanceMatrix.needsUpdate=!0}function P(y){l.mesh.updateWorldMatrix(!0,!1),eh.copy(y.position),l.mesh.worldToLocal(eh),l.material.uniforms.uCamLocal.value.copy(eh)}return{group:i,sample:b,updateCamera:P,setAssisted(y){_=y},setQuality(y){l.material.uniforms.uSteps.value=y==="high"?56:y==="balanced"?40:26},dispose(){i.traverse(y=>{y.geometry?.dispose(),y.material&&(Array.isArray(y.material)?y.material:[y.material]).forEach(I=>I.dispose())})}}}var J_=new C(0,1,0);function bl(i,e,t,n=[0,0,0],s=!0){let r=new we(i,e);return r.name=t,r.position.set(...n),r.castShadow=s,r.receiveShadow=s,r}function kn(i,e,t,n,s){let r=bl(new rt(...t),s,e,n);return i.add(r),r}function vi(i,e,t,n,s,r,a="y",o=24){let l=bl(new vt(t,t,n,o),r,e,s);return a==="x"&&(l.rotation.z=Math.PI/2),a==="z"&&(l.rotation.x=Math.PI/2),i.add(l),l}function Ld(i,e,t,n,s,r,a=16){let o=new C(...t),l=new C(...n),c=l.clone().sub(o),h=bl(new vt(s,s,c.length(),a),r,e);return h.position.copy(o).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(J_,c.normalize()),i.add(h),h}function nh(i,e,t,n,s,r,a=[Math.PI/2,0,0]){let o=bl(new Xt(t,n,8,36),r,e,s);return o.rotation.set(...a),i.add(o),o}function th(i,e,t,n){vi(i,`MainFlange_${n}`,.16,.065,[e,1.6,0],t.steel,"x",32),vi(i,`FlangeGasket_${n}`,.125,.018,[e+.042,1.6,0],t.rubber,"x",32);let s=new bt(new vt(.015,.015,.1,6),t.darkSteel,8);s.name=`FlangeBolts_${n}`,s.castShadow=!0;let r=new Ye,a=new Ft().setFromAxisAngle(new C(0,0,1),Math.PI/2);for(let o=0;o<8;o++){let l=o/8*Math.PI*2;r.compose(new C(e,1.6+Math.cos(l)*.125,Math.sin(l)*.125),a,new C(1,1,1)),s.setMatrixAt(o,r)}i.add(s)}function K_(i,e){let t=new Ie;t.name="Piping",vi(t,"MainGasPipe_D0p15_H1p6",.075,11.8,[0,1.6,0],e.pipe,"x",32),vi(t,"AdjacentPipe_North",.055,12.4,[0,2.62,-1.35],e.pipe,"x",20),vi(t,"AdjacentPipe_South",.065,12.4,[0,2.62,1.35],e.pipe,"x",20),vi(t,"UpperPipe",.045,12.4,[0,3.12,.85],e.darkSteel,"x",16),th(t,-1.48,e,1),th(t,-1.12,e,2),th(t,3.5,e,3);for(let[s,r]of[-5,.8,5].entries()){let a=new Ie;a.name=`MainPipeSupport_${s+1}`,kn(a,"SupportPost",[.12,1.35,.12],[r,.675,-.92],e.darkSteel),kn(a,"CantileverShoe",[.16,.1,1.02],[r,1.39,-.45],e.darkSteel),kn(a,"BasePlate",[.34,.06,.34],[r,.03,-.92],e.steel),nh(a,"PipeClamp",.09,.014,[r,1.6,0],e.steel,[0,Math.PI/2,0]),t.add(a)}i.add(t);let n=new Ie;n.name="Valve",vi(n,"RootIsolationValveBody",.125,.52,[-4.35,1.6,0],e.darkSteel,"x",24),Ld(n,"ValveStem",[-4.35,1.69,0],[-4.35,2.05,0],.026,e.steel,12),nh(n,"RootIsolationHandwheel",.22,.026,[-4.35,2.08,0],e.red);for(let s=0;s<4;s++){let r=s*Math.PI/2;Ld(n,`ValveSpoke_${s}`,[-4.35,2.08,0],[-4.35+Math.cos(r)*.2,2.08,Math.sin(r)*.2],.012,e.red,8)}i.add(n)}function j_(i,e,t){let n=new Ie;n.name="CongestedPipeRack";let s=t?[-5.6,-2.4,1.4,5.6]:[-5.6,1.4,5.6];for(let r of s){for(let a of[-2.35,2.35])kn(n,`RackColumn_${r}_${a}`,[.16,3.35,.16],[r,1.675,a],e.darkSteel),kn(n,`RackBase_${r}_${a}`,[.38,.07,.38],[r,.035,a],e.steel);kn(n,`RackCrossBeam_${r}`,[.16,.18,4.9],[r,3.28,0],e.darkSteel)}for(let r of[-2.35,2.35])kn(n,`LongitudinalBeam_${r}`,[11.5,.2,.16],[0,3.28,r],e.darkSteel),t&&kn(n,`MidLevelBeam_${r}`,[11.5,.14,.12],[0,2.1,r],e.steel);if(i.add(n),t){let r=new Ie;r.name="AdjacentEquipment",vi(r,"SmallVerticalVessel",.62,2,[3.8,1.12,-3.55],e.tank,"y",40),vi(r,"VesselBase",.72,.18,[3.8,.09,-3.55],e.concreteDark,"y",40),nh(r,"VesselRing",.63,.025,[3.8,1.6,-3.55],e.steel),i.add(r)}}function Sl(i,{congested:e=!1,ignition:t=[.2,1.65,0]}={}){let n=new Ie;n.name="Equipment",n.userData={units:"metres",upAxis:"+Y",site:"16m \xD7 12m fixed educational geometry"};let s=new Ie;s.name="SitePad",kn(s,"ConcretePad_16m_x_12m",[16,.14,12],[0,-.07,0],i.concrete);let r=new He({color:6910318,roughness:1});for(let o=-6;o<=6;o+=2)kn(s,`PadJointX_${o}`,[.012,.006,11.9],[o,.003,0],r);for(let o=-4;o<=4;o+=2)kn(s,`PadJointZ_${o}`,[15.9,.006,.012],[0,.003,o],r);n.add(s),K_(n,i),j_(n,i,e);let a={Anchor_Leak:[-1.28,1.6,0],Anchor_Nozzle:[-1.28,1.6,0],Anchor_Ignition:t};for(let[o,l]of Object.entries(a)){let c=new ct;c.name=o,c.position.set(...l),o==="Anchor_Nozzle"&&(c.userData.direction=[1,.06,0]),n.add(c)}return n.userData.anchors=a,n.userData.nozzleDirection=[1,.06,0],n}var rr=new C,ra=new ct,Q_=`
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ev=`
  precision highp float;
  varying vec3 vLocalPos;
  uniform vec3 uCamLocal;
  uniform vec3 uHalf;
  uniform vec3 uOrigin;
  uniform vec3 uIgnition;
  uniform float uTime;
  uniform float uAssist;
  uniform float uCloudEnabled;
  uniform float uCloud;
  uniform float uRelease;
  uniform float uBurn;
  uniform float uLife;
  uniform float uGrowth;
  uniform float uFront;
  uniform float uMain;
  uniform int uMode;
  uniform int uSteps;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i+vec3(1,0,0)), f.x), mix(hash31(i+vec3(0,1,0)), hash31(i+vec3(1,1,0)), f.x), f.y),
      mix(mix(hash31(i+vec3(0,0,1)), hash31(i+vec3(1,0,1)), f.x), mix(hash31(i+vec3(0,1,1)), hash31(i+vec3(1,1,1)), f.x), f.y), f.z
    );
  }
  float fbm(vec3 p) {
    return noise3(p) * 0.57 + noise3(p * 2.03 + 13.7) * 0.28 + noise3(p * 4.11 - 8.2) * 0.15;
  }
  vec2 rayBox(vec3 ro, vec3 rd) {
    vec3 inv = 1.0 / rd;
    vec3 a = (-uHalf - ro) * inv;
    vec3 b = ( uHalf - ro) * inv;
    vec3 lo = min(a, b), hi = max(a, b);
    return vec2(max(max(lo.x, lo.y), lo.z), min(min(hi.x, hi.y), hi.z));
  }

  vec4 jetField(vec3 p) {
    float s = p.x - uOrigin.x;
    float lengthNow = 5.9 * uGrowth;
    if (s < -0.03 || s > lengthNow || uLife < 0.002) return vec4(0.0);
    float far = clamp(s / 5.9, 0.0, 1.0);
    vec3 advect = vec3(s * 1.35 - uTime * 2.2, p.y * 2.3, p.z * 2.3);
    float n = fbm(advect + vec3(0.0, 4.2, 8.1));
    float centerY = uOrigin.y + s * 0.055 + s * s * 0.036;
    float centerZ = uOrigin.z + sin(s * 1.9 - uTime * 1.6) * 0.055 * far;
    centerY += (n - 0.5) * 0.34 * far;
    vec2 radialVec = vec2(p.y - centerY, p.z - centerZ);
    float radial = length(radialVec);
    float radius = 0.075 + s * 0.068 + s * s * 0.010;
    radius *= 0.80 + n * 0.46;
    radius += sin(s * 5.2 - uTime * 3.0 + n * 5.0) * 0.035 * far;
    float body = smoothstep(radius, radius * 0.24, radial);
    float root = smoothstep(-0.02, 0.13, s);
    float tip = 1.0 - smoothstep(max(0.0, lengthNow - 0.8), lengthNow, s);
    float breakup = mix(1.0, smoothstep(0.22, 0.72, n), far * 0.82);
    float shape = body * root * tip * breakup;

    float releaseD = shape * uRelease * (1.0 - uBurn * 0.92) * 0.16 * uCloudEnabled * uAssist;
    float fine = noise3(advect * 2.35 + 5.4);
    float flameD = shape * uBurn * uLife * (3.2 + n * 2.0) * (0.35 + fine * 1.25);
    float core = (1.0 - smoothstep(0.0, max(radius, 0.02) * 0.72, radial)) * (1.0 - far * 0.55);
    vec3 flameColor = mix(vec3(1.0, 0.075, 0.006), vec3(1.0, 0.43, 0.055), core);
    flameColor = mix(flameColor, vec3(1.0, 0.88, 0.42), core * core * 0.68);
    flameColor *= 1.35 + n * 0.65;
    vec3 releaseColor = vec3(0.32, 0.67, 0.72);
    float total = releaseD + flameD;
    vec3 color = (releaseColor * releaseD + flameColor * flameD) / max(total, 0.0001);
    return vec4(color, total);
  }

  vec4 cloudFireField(vec3 p) {
    vec3 q = p / uHalf;
    float n = fbm(p * 1.25 + vec3(-uTime * 0.24, uTime * 0.08, 3.7));
    float fine = noise3(p * 4.2 + vec3(0.0, -uTime * 0.7, 0.0));
    float boundary = uCloud * 1.13 - length(q * vec3(1.0, 1.10, 1.0));
    boundary += (n - 0.5) * 0.34 + sin(q.x * 8.0 + q.z * 5.0) * 0.035;
    float cloudShape = smoothstep(-0.05, 0.24, boundary);
    if (cloudShape < 0.002) return vec4(0.0);

    vec3 delta = p - uIgnition;
    float dist = length(delta * vec3(1.0, 1.12, 0.92));
    float distorted = dist + (n - 0.5) * (uMode == 2 ? 0.72 : 0.38);
    float width = uMode == 2 ? 0.52 : 0.28;
    float front = exp(-pow((distorted - uFront) / width, 2.0));
    float unburned = smoothstep(uFront - 0.18, uFront + 0.34, distorted);
    float passed = 1.0 - unburned;
    float cloudD = cloudShape * unburned * (0.20 + n * 0.24) * uCloudEnabled * uAssist;
    float frontD = cloudShape * front * uLife * (uMode == 2 ? 2.6 : 1.85) * (0.40 + fine * 1.10);
    float residual = cloudShape * passed * uMain * smoothstep(uMode == 2 ? 0.50 : 0.38, 0.80, n) * (uMode == 2 ? 0.48 : 0.14);

    vec3 colorCloud = vec3(0.31, 0.68, 0.73);
    vec3 colorFront = mix(vec3(1.0, 0.26, 0.035), vec3(1.0, 0.88, 0.43), fine);
    colorFront *= uMode == 2 ? 2.15 : 1.65;
    vec3 colorResidual = vec3(1.0, 0.38, 0.07) * 1.35;
    float total = cloudD + frontD + residual;
    vec3 color = (colorCloud * cloudD + colorFront * frontD + colorResidual * residual) / max(total, 0.0001);
    return vec4(color, total);
  }

  void main() {
    vec3 ro = uCamLocal;
    vec3 rd = normalize(vLocalPos - ro);
    vec2 hit = rayBox(ro, rd);
    float nearT = max(hit.x, 0.0);
    float farT = hit.y;
    if (farT <= nearT) discard;
    float stepLen = (farT - nearT) / float(uSteps);
    float jitter = hash31(vec3(gl_FragCoord.xy, 0.0)) * stepLen;
    vec4 accum = vec4(0.0);
    for (int i = 0; i < 64; i++) {
      if (i >= uSteps) break;
      vec3 p = ro + rd * (nearT + (float(i) + 0.35) * stepLen + jitter * 0.28);
      vec4 field = uMode == 0 ? jetField(p) : cloudFireField(p);
      float d = field.a;
      if (d > 0.008) {
        float alpha = 1.0 - exp(-d * stepLen * mix(0.82, 1.22, uAssist));
        accum.rgb += (1.0 - accum.a) * alpha * field.rgb;
        accum.a += (1.0 - accum.a) * alpha;
        if (accum.a > 0.965) break;
      }
    }
    if (accum.a < 0.004) discard;
    gl_FragColor = vec4(accum.rgb / max(accum.a, 0.001), accum.a * 0.94);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Fd({mode:i,half:e,center:t,origin:n,ignition:s,name:r}){let a={uCamLocal:{value:new C},uHalf:{value:new C(...e)},uOrigin:{value:new C(...n)},uIgnition:{value:new C(...s)},uTime:{value:0},uAssist:{value:1},uCloudEnabled:{value:1},uCloud:{value:0},uRelease:{value:0},uBurn:{value:0},uLife:{value:0},uGrowth:{value:0},uFront:{value:-2},uMain:{value:0},uMode:{value:i},uSteps:{value:40}},o=new _t({name:`${r}_RaymarchShader`,uniforms:a,vertexShader:Q_,fragmentShader:ev,transparent:!0,depthWrite:!1,depthTest:!0,side:nn,blending:Un}),l=new we(new rt(e[0]*2,e[1]*2,e[2]*2),o);return l.name=r,l.position.set(...t),l.renderOrder=5,l.frustumCulled=!1,{mesh:l,material:o,uniforms:a}}function Ud(i,e){let t=new Vt({color:16770465,transparent:!0,opacity:0,depthWrite:!1}),n=new we(new Ri(.075,2),t);n.name="IgnitionPoint",n.position.set(...e),n.renderOrder=7,i.add(n);let s=new Rn(16753722,0,7.5,2);return s.name="FireLight",s.position.set(...e),i.add(s),{spark:n,material:t,light:s}}function Nd(i,e,t){let n=!0,s=!0;return{group:i,volumes:e,spark:t,get assisted(){return n},get cloudEnabled(){return s},setAssisted(r){n=r},setCloudEnabled(r){s=r},setQuality(r){for(let a of e)a.uniforms.uSteps.value=r==="high"?56:r==="balanced"?40:26},updateCamera(r){for(let a of e){a.mesh.updateWorldMatrix(!0,!1),rr.copy(r.position),a.mesh.worldToLocal(rr),a.uniforms.uCamLocal.value.copy(rr);let o=a.uniforms.uHalf.value,c=Math.abs(rr.x)<o.x&&Math.abs(rr.y)<o.y&&Math.abs(rr.z)<o.z?St:nn;a.material.side!==c&&(a.material.side=c,a.material.needsUpdate=!0)}},syncUniforms(r){for(let a of e)a.uniforms.uTime.value=r*22,a.uniforms.uAssist.value=n?1:0,a.uniforms.uCloudEnabled.value=s?1:0},dispose(){i.traverse(r=>{r.geometry?.dispose(),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(a=>a.dispose())})}}}function Od(){let i=new Ie;i.name="J01_AccidentEffects";let e=[-1.28,1.6,0],t=[1.55,2.65,0],n=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=[.28,1.72,0],r=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],a=Fd({mode:0,half:[3.65,2.35,1.65],center:t,origin:n,ignition:r,name:"J01_DirectionalJetFireVolume"});i.add(a.mesh);let o=Ud(i,s),l=Nd(i,[a],o);return l.sample=c=>{l.syncUniforms(c);let h=Ve(.12,.18,c)*(1-Ve(.87,.99,c)),u=Ve(.285,.34,c),d=Ve(.29,.6,c)*(1-Ve(.86,1,c)*.94),f=Ve(.285,.335,c)*(1-Ve(.86,1,c)*.96);a.uniforms.uRelease.value=h,a.uniforms.uBurn.value=u,a.uniforms.uGrowth.value=Math.max(.055,d),a.uniforms.uLife.value=Math.max(h,f),a.mesh.visible=c>=.12&&c<1&&(h>.003||f>.003),o.spark.visible=c>=.28&&c<=.38,o.material.opacity=Ve(.28,.3,c)*(1-Ve(.345,.38,c)),o.spark.scale.setScalar(.75+.3*Math.sin(c*140)),o.light.intensity=f*(l.assisted?2.4:1.2),o.light.position.set(.4+d*1.8,1.9+d*.5,0)},l}function tv(i,e){let t=new Ie;t.name="E01_PressureTeachingLayers",t.position.set(...e);let n=[];for(let s=0;s<3;s++){let r=new Vt({color:s===1?10148322:6469833,transparent:!0,opacity:0,depthWrite:!1,side:Et}),a=new we(new Xt(1,.012,6,96),r);a.name=`PressureSchematicRing_${s+1}`,a.rotation.x=Math.PI/2,a.position.y=-1.35+s*.58,a.renderOrder=6,t.add(a),n.push(a)}return i.add(t),{layers:t,rings:n}}function nv(i,e){let n=Kn(71221),s=new He({color:10128500,roughness:1,transparent:!0,opacity:0,depthWrite:!1}),r=new bt(new Ri(.12,1),s,88);r.name="E01_ShortLivedDust",r.instanceMatrix.setUsage(Bn),r.frustumCulled=!1,r.renderOrder=4;let a=Array.from({length:88},()=>({angle:n()*Math.PI*2,radius:.5+n()*4.6,phase:n(),size:.35+n()*1.3}));return i.add(r),{dust:r,material:s,data:a,ignition:e}}function Bd(i){let e=i===2,t=new Ie;t.name=e?"E01_AccidentEffects":"F01_AccidentEffects";let n=e?[.7,1.65,0]:[.9,1.55,.2],s=e?[4.7,1.62,2.45]:[5,1.48,2.3],r=e?[2.1,1.58,.65]:[2.65,1.52,.72],a=r.map((f,x)=>f-n[x]),o=Fd({mode:i,half:s,center:n,origin:[-1.28-n[0],1.6-n[1],-n[2]],ignition:a,name:e?"E01_VCE_MainEventVolume":"F01_FlashFrontVolume"});t.add(o.mesh);let l=Ud(t,r),c=Nd(t,[o],l),h=e?tv(t,r):null,u=e?nv(t,r):null,d=!0;return c.setPressureEnabled=f=>{d=f},c.sample=f=>{c.syncUniforms(f);let x=Ve(.12,e?.37:.34,f),g=e?-.3+Ve(.43,.635,f)*7.8:-.25+Ve(.43,.73,f)*8.2,m=Ve(.42,.46,f),p=e?1-Ve(.7,.91,f):1-Ve(.73,.96,f),E=e?Ve(.5,.585,f)*(1-Ve(.68,.88,f)):Ve(.6,.73,f)*(1-Ve(.77,.97,f))*.42;if(o.uniforms.uCloud.value=x,o.uniforms.uFront.value=g,o.uniforms.uLife.value=m*p,o.uniforms.uMain.value=E,o.uniforms.uGrowth.value=x,o.mesh.visible=x>.002&&f<.99,l.spark.visible=f>=.415&&f<=.51,l.material.opacity=Ve(.415,.44,f)*(1-Ve(.47,.51,f)),l.light.intensity=m*p*(e?4.2:2.2)*(c.assisted?1:.65),l.light.position.set(r[0]-g*.15,r[1]+.35,r[2]),h&&(h.layers.visible=c.assisted&&d&&f>=.52&&f<=.79,h.rings.forEach((_,b)=>{let P=vl((f-.52-b*.018)/.19),y=.25+P*(4.4+b*.7);_.scale.setScalar(y),_.material.opacity=h.layers.visible?Math.sin(P*Math.PI)*.24:0})),u){let _=Ve(.55,.61,f)*(1-Ve(.72,.88,f));u.dust.visible=_>.002,u.material.opacity=_*.2;for(let b=0;b<u.data.length;b++){let P=u.data[b],y=vl((f-.55)/.3+P.phase*.18),R=P.radius*(.45+y*.85);ra.position.set(r[0]+Math.cos(P.angle)*R,.06+Math.sin(y*Math.PI)*(.18+P.phase*.55),r[2]+Math.sin(P.angle)*R),ra.scale.setScalar(P.size*(.25+y)*_),ra.rotation.set(P.phase*3,P.angle,y*2),ra.updateMatrix(),u.dust.setMatrixAt(b,ra.matrix)}u.dust.instanceMatrix.needsUpdate=!0}},c}function zd(){return Bd(1)}function kd(){return Bd(2)}function aa(i,e,t,n=[0,0,0]){let s=new we(i,e);return s.name=t,s.position.set(...n),s.castShadow=!0,s.receiveShadow=!0,s}function Dt(i,e,t,n,s){let r=aa(new rt(...t),s,e,n);return i.add(r),r}function El(i,e,t,n,s,r,a="y"){let o=aa(new vt(t,t,n,24),r,e,s);return a==="x"&&(o.rotation.z=Math.PI/2),a==="z"&&(o.rotation.x=Math.PI/2),i.add(o),o}function iv(i,e,t,n,s,r){let a=new C(...t),o=new C(...n),l=o.clone().sub(a),c=aa(new vt(s,s,l.length(),16),r,e);return c.position.copy(a).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new C(0,1,0),l.normalize()),i.add(c),c}function Hd(i){let e=new Ie;e.name="Equipment",e.userData={units:"metres",upAxis:"+Y",cabinet:"2.4m \xD7 2.0m \xD7 3.0m",ventDirection:[0,0,1]};let t=new Ie;t.name="SitePad",Dt(t,"CabinetConcretePlinth",[4.8,.16,4.6],[0,-.08,.45],i.concrete),Dt(t,"EquipmentBase",[2.65,.16,2.25],[0,.08,0],i.concreteDark),e.add(t);let n=new Ie;n.name="CabinetFrame";for(let y of[-1.16,1.16])for(let R of[-.96,.96])Dt(n,`FramePost_${y}_${R}`,[.1,3,.1],[y,1.58,R],i.darkSteel);for(let y of[.18,3.04]){for(let R of[-.96,.96])Dt(n,`FrameRailX_${y}_${R}`,[2.4,.1,.1],[0,y,R],i.darkSteel);for(let R of[-1.16,1.16])Dt(n,`FrameRailZ_${y}_${R}`,[.1,.1,2],[R,y,0],i.darkSteel)}e.add(n);let s=new Ie;s.name="FixedWallPanels",Dt(s,"BackWall",[2.26,2.78,.045],[0,1.6,-.98],i.tank),Dt(s,"LeftWall",[.045,2.78,1.88],[-1.18,1.6,0],i.tank),Dt(s,"RightWall",[.045,2.78,1.88],[1.18,1.6,0],i.tank),Dt(s,"RoofPanel",[2.3,.055,1.94],[0,3.02,0],i.tankRoof),Dt(s,"FloorPanel",[2.3,.055,1.94],[0,.2,0],i.steel),e.add(s);let r=new Ie;r.name="FrontWallSections",Dt(r,"FrontLowerPanel",[2.26,1,.05],[0,.72,.99],i.tank),Dt(r,"FrontUpperPanel",[2.26,.57,.05],[0,2.735,.99],i.tank),Dt(r,"FrontLeftReveal",[.61,1.2,.05],[-.835,1.8,.99],i.tank),Dt(r,"FrontRightReveal",[.61,1.2,.05],[.835,1.8,.99],i.tank);let a=new Ie;a.name="VentOpeningCutEdges";let o=new ci(new di(new rt(1.04,1.2,.075)),new jt({color:14726718,transparent:!0,opacity:.92,depthWrite:!1}));o.name="OpeningCutEdgeLines",o.position.set(0,1.8,1.015),a.add(o),r.add(a),e.add(r);let l=new Ie;l.name="VentPanelHinge",l.position.set(-.5,1.2,1.035);let c=i.tankRoof.clone();c.name="VentPanelCutawayMaterial";let h=Dt(l,"HingedVentPanel_1m_x_1p2m",[1,1.2,.045],[.5,.6,0],c);Dt(l,"VentPanelStiffener",[.055,1.08,.055],[.5,.6,.04],i.darkSteel);let u=Dt(l,"VentPanelHandle",[.045,.26,.07],[.88,.62,.065],i.darkSteel);u.castShadow=!0;let d=l.getObjectByName("VentPanelStiffener"),f=El(l,"VentHingePin",.025,1.2,[0,.6,0],i.steel),x=new ci(new di(h.geometry),new jt({color:7722207,transparent:!0,opacity:.72}));x.name="CutawayVentPanelLocationHint",x.position.copy(h.position),x.visible=!1,l.add(x),e.add(l);let g=new Ie;g.name="InternalEquipment",El(g,"InternalVerticalPipe",.065,2.15,[-.58,1.27,-.3],i.pipe),El(g,"InternalHorizontalPipe",.065,1.65,[-.02,.84,-.3],i.pipe,"x"),El(g,"InternalValveBody",.115,.32,[-.55,.84,-.3],i.darkSteel,"x");let m=aa(new Xt(.16,.022,8,32),i.red,"InternalValveHandwheel",[-.55,1.12,-.3]);m.rotation.x=Math.PI/2,g.add(m),iv(g,"ValveStem",[-.55,.92,-.3],[-.55,1.1,-.3],.022,i.steel),Dt(g,"LocalEquipmentVessel",[.55,.78,.58],[.56,.64,-.38],i.steel),Dt(g,"InstrumentBracket",[1.7,.07,.1],[0,1.48,-.77],i.darkSteel),Dt(g,"InstrumentBox",[.48,.55,.22],[.4,1.78,-.69],i.darkSteel);for(let y of[-.8,.78])Dt(g,`PipeSupport_${y}`,[.08,.7,.08],[y,.5,-.3],i.darkSteel);e.add(g);let p=yl([{text:"D01  \u8BBE\u5907\u67DC",size:76,y:150},{text:"\u6559\u5B66\u6A21\u578B \xB7 \u975E\u6CC4\u7206\u8BBE\u8BA1",size:42,y:315}],{width:640,height:440,accent:"#b28726"}),E=new He({map:p,roughness:.62,metalness:.1}),_=aa(new bn(.64,.44),E,"CabinetIdentification",[.69,2.73,1.022]);r.add(_);let b={Anchor_Leak:[-.55,.84,-.12],Anchor_Ignition:[.34,1.3,.2],Anchor_Vent:[0,1.8,1.04]};for(let[y,R]of Object.entries(b)){let I=new ct;I.name=y,I.position.set(...R),y==="Anchor_Vent"&&(I.userData.direction=[0,0,1]),e.add(I)}e.userData.anchors=b;let P=new ci(new di(new rt(2.26,2.78,.025)),new jt({color:6538448,transparent:!0,opacity:.48}));return P.name="CutawayOriginalWallLocationHint",P.position.set(0,1.6,.99),P.visible=!1,e.add(P),e.userData.setCutaway=y=>{r.children.forEach(R=>{R===a||R.name==="HingedVentPanel"||(R.visible=!y)}),_.visible=!y,P.visible=y,h.visible=!y,d.visible=!y,u.visible=!y,f.visible=!y,x.visible=y},e.userData.setPanelProgress=y=>{l.rotation.y=-y},e.userData.panel=h,e}var ar=new C,sv=`
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,rv=`
  precision highp float;
  varying vec3 vLocalPos;
  uniform vec3 uCamLocal;
  uniform vec3 uHalf;
  uniform vec3 uOrigin;
  uniform float uTime;
  uniform float uAssist;
  uniform float uCloudEnabled;
  uniform float uCloud;
  uniform float uLife;
  uniform float uGrowth;
  uniform float uFront;
  uniform float uMain;
  uniform int uMode;
  uniform int uSteps;

  float hash31(vec3 p) {
    p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  float fbm(vec3 p) { return noise3(p)*0.57 + noise3(p*2.03+13.7)*0.28 + noise3(p*4.11-8.2)*0.15; }
  vec2 rayBox(vec3 ro, vec3 rd) {
    vec3 inv=1.0/rd; vec3 a=(-uHalf-ro)*inv; vec3 b=(uHalf-ro)*inv;
    vec3 lo=min(a,b), hi=max(a,b);
    return vec2(max(max(lo.x,lo.y),lo.z),min(min(hi.x,hi.y),hi.z));
  }
  vec4 internalField(vec3 p) {
    vec3 q=p/uHalf;
    float n=fbm(p*2.15+vec3(0.0,-uTime*0.65,4.0));
    float shape=smoothstep(-0.08,0.20,uCloud*1.14-length(q*vec3(1.0,1.0,1.0))+(n-0.5)*0.28);
    if(shape<0.002) return vec4(0.0);
    float dist=length((p-uOrigin)*vec3(1.0,0.92,1.0))+(n-0.5)*0.26;
    float front=exp(-pow((dist-uFront)/0.32,2.0));
    float unburned=smoothstep(uFront-0.10,uFront+0.28,dist);
    float cloudD=shape*unburned*(0.07+n*0.08)*uAssist*uCloudEnabled;
    float frontD=shape*front*uLife*(2.1+n*1.5);
    float rolling=shape*(1.0-unburned)*uMain*smoothstep(0.43,0.76,n)*1.05;
    vec3 cloudColor=vec3(0.30,0.66,0.72);
    vec3 fireColor=mix(vec3(1.0,0.10,0.008),vec3(1.0,0.68,0.18),n)*1.75;
    float total=cloudD+frontD+rolling;
    vec3 color=(cloudColor*cloudD+fireColor*(frontD+rolling))/max(total,0.0001);
    return vec4(color,total);
  }
  vec4 ventField(vec3 p) {
    float s=p.z-uOrigin.z;
    float lengthNow=4.15*uGrowth;
    if(s<0.0 || s>lengthNow || uLife<0.002) return vec4(0.0);
    float far=clamp(s/4.15,0.0,1.0);
    float n=fbm(vec3(p.x*2.4,p.y*2.2,s*1.45-uTime*2.1));
    float centerY=uOrigin.y+s*0.08+s*s*0.035+(n-0.5)*0.25*far;
    float centerX=uOrigin.x+sin(s*2.3-uTime*1.8)*0.09*far;
    float radial=length(vec2(p.x-centerX,p.y-centerY));
    float radius=(0.16+s*0.075+s*s*0.012)*(0.84+n*0.40);
    float body=smoothstep(radius,radius*0.22,radial);
    float root=smoothstep(0.0,0.15,s);
    float tip=1.0-smoothstep(max(0.0,lengthNow-0.65),lengthNow,s);
    float d=body*root*tip*uLife*(1.2+n*1.1)*mix(1.0,smoothstep(0.22,0.72,n),far*0.65);
    float core=1.0-smoothstep(0.0,max(radius,0.02)*0.7,radial);
    vec3 color=mix(vec3(1.0,0.22,0.025),vec3(1.0,0.86,0.43),core)* (1.65+n*0.65);
    return vec4(color,d);
  }
  void main() {
    vec3 ro=uCamLocal, rd=normalize(vLocalPos-ro);
    vec2 hit=rayBox(ro,rd); float nearT=max(hit.x,0.0), farT=hit.y;
    if(farT<=nearT) discard;
    float stepLen=(farT-nearT)/float(uSteps);
    float jitter=hash31(vec3(gl_FragCoord.xy,0.0))*stepLen;
    vec4 accum=vec4(0.0);
    for(int i=0;i<64;i++) {
      if(i>=uSteps) break;
      vec3 p=ro+rd*(nearT+(float(i)+0.35)*stepLen+jitter*0.28);
      vec4 field=uMode==0?internalField(p):ventField(p);
      if(field.a>0.008) {
        float alpha=1.0-exp(-field.a*stepLen*mix(0.82,1.2,uAssist));
        accum.rgb+=(1.0-accum.a)*alpha*field.rgb;
        accum.a+=(1.0-accum.a)*alpha;
        if(accum.a>0.965) break;
      }
    }
    if(accum.a<0.004) discard;
    gl_FragColor=vec4(accum.rgb/max(accum.a,0.001),accum.a*0.94);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Vd(i,e,t,n,s){let r={uCamLocal:{value:new C},uHalf:{value:new C(...t)},uOrigin:{value:new C(...s)},uTime:{value:0},uAssist:{value:1},uCloudEnabled:{value:1},uCloud:{value:0},uLife:{value:0},uGrowth:{value:0},uFront:{value:-1},uMain:{value:0},uMode:{value:e},uSteps:{value:40}},a=new _t({name:`${i}_RaymarchShader`,uniforms:r,vertexShader:sv,fragmentShader:rv,transparent:!0,depthWrite:!1,depthTest:!0,side:nn}),o=new we(new rt(t[0]*2,t[1]*2,t[2]*2),a);return o.name=i,o.position.set(...n),o.renderOrder=5+e,o.frustumCulled=!1,{mesh:o,material:a,uniforms:r}}function Gd(i){let e=new Ie;e.name="D01_AccidentEffects";let t=[0,1.58,0],n=[.34,1.3,.2],s=Vd("D01_InternalDeflagrationVolume",0,[1.08,1.32,.86],t,n.map((g,m)=>g-t[m])),r=[0,2.12,3.3],o=Vd("D01_VentDirectionalFlameVolume",1,[1.45,1.38,2.55],r,[0,1.8,1.04].map((g,m)=>g-r[m]));e.add(s.mesh,o.mesh);let l=new Vt({color:16770723,transparent:!0,opacity:0,depthWrite:!1}),c=new we(new Ri(.06,2),l);c.name="D01_InternalIgnitionPoint",c.position.set(...n),c.renderOrder=8,e.add(c);let h=new Rn(16751413,0,4.5,2);h.position.set(...n),e.add(h);let u=new Rn(16753468,0,6.5,2);u.position.set(0,1.9,1.5),e.add(u);let d=!0,f=!0,x=[s,o];return{group:e,setAssisted(g){d=g},setCloudEnabled(g){f=g},setQuality(g){for(let m of x)m.uniforms.uSteps.value=g==="high"?54:g==="balanced"?38:24},updateCamera(g){for(let m of x){m.mesh.updateWorldMatrix(!0,!1),ar.copy(g.position),m.mesh.worldToLocal(ar),m.uniforms.uCamLocal.value.copy(ar);let p=m.uniforms.uHalf.value,_=Math.abs(ar.x)<p.x&&Math.abs(ar.y)<p.y&&Math.abs(ar.z)<p.z?St:nn;m.material.side!==_&&(m.material.side=_,m.material.needsUpdate=!0)}},sample(g){let m=Ve(0,.155,g),p=Ve(.16,.205,g)*(1-Ve(.8,.99,g)*.94),E=Ve(.27,.42,g)*(1-Ve(.6,.84,g)),_=Ve(.555,.62,g)*(1-Ve(.8,.995,g)*.96),b=Ve(.555,.7,g)*(1-Ve(.82,1,g)*.88),P=Ve(.44,.575,g);i.userData.setPanelProgress(P*1.78);for(let y of x)y.uniforms.uTime.value=g*22,y.uniforms.uAssist.value=d?1:0,y.uniforms.uCloudEnabled.value=f?1:0;s.uniforms.uCloud.value=m,s.uniforms.uLife.value=p,s.uniforms.uFront.value=-.1+Ve(.17,.51,g)*3,s.uniforms.uMain.value=E,s.mesh.visible=m>.002&&g<.995,o.uniforms.uLife.value=_,o.uniforms.uGrowth.value=Math.max(.02,b),o.mesh.visible=_>.002,c.visible=g>=.155&&g<=.25,l.opacity=Ve(.155,.18,g)*(1-Ve(.21,.25,g)),h.intensity=p*(.8+E*2)*(d?1:.65),u.intensity=_*(d?3:1.5)},dispose(){e.traverse(g=>{g.geometry?.dispose(),g.material&&(Array.isArray(g.material)?g.material:[g.material]).forEach(m=>m.dispose())})}}}function Wd(i,e){let t,n;switch(i.id){case"methanol-pool-fire":t=Id(e),n=Dd();break;case"jet-fire":t=Sl(e,{congested:!1,ignition:i.anchors.Anchor_Ignition}),n=Od();break;case"flash-fire":t=Sl(e,{congested:!1,ignition:i.anchors.Anchor_Ignition}),n=zd();break;case"vce":t=Sl(e,{congested:!0,ignition:i.anchors.Anchor_Ignition}),n=kd();break;case"confined-deflagration":t=Hd(e),n=Gd(t);break;default:throw new Error(`Unknown scenario: ${i.id}`)}return t.name="Equipment",t.userData.scenarioId=i.id,{equipment:t,effects:n}}function Xd(i){let e=new Ie;e.name="SiteContext";let t=new we(new Lr(150,96),i.asphalt);t.name="SiteGround",t.rotation.x=-Math.PI/2,t.position.y=-.155,t.receiveShadow=!0,e.add(t);let n=new He({color:6844268,roughness:1});for(let c=-2;c<=2;c++){let h=new we(new rt(.012,.005,9.92),n);h.position.set(c*2,.003,0),h.receiveShadow=!0,e.add(h)}for(let c=-2;c<=2;c++){let h=new we(new rt(11.92,.005,.012),n);h.position.set(0,.003,c*2),h.receiveShadow=!0,e.add(h)}let s=new we(new rt(18,.1,3.2),i.concreteDark);s.name="ServiceApron",s.position.set(0,-.08,7.1),s.receiveShadow=!0,e.add(s);let r=new He({color:14071886,roughness:.8});for(let c=0;c<10;c++){let h=new we(new rt(.48,.012,.11),r);h.position.set(-3+c*.67,.014,5.75),h.rotation.y=-.5,e.add(h)}let a=new Ie;a.name="DistantPipeRack",a.position.set(-1,0,-11);for(let c of[-5,0,5])for(let h of[-.65,.65]){let u=new we(new rt(.18,3.1,.18),i.darkSteel);u.position.set(c,1.4,h),u.castShadow=!0,a.add(u)}for(let c of[-.65,.65]){let h=new we(new rt(10.4,.2,.18),i.darkSteel);h.position.set(0,2.92,c),h.castShadow=!0,a.add(h)}for(let c=0;c<3;c++){let h=new we(new vt(.075+c*.015,.075+c*.015,11.5,12),i.pipe);h.rotation.z=Math.PI/2,h.position.set(0,3.12,-.42+c*.42),h.castShadow=!0,a.add(h)}e.add(a);let o=Kn(7719),l=new He({color:9214876,roughness:.95});for(let c=0;c<9;c++){let h=Math.PI*.82+c*.24,u=35+o()*28,d=5+o()*8,f=2+o()*4,x=new we(new rt(d,f,5+o()*5),l);x.name=`FarFieldMass_${c}`,x.position.set(Math.cos(h)*u,f/2-.1,Math.sin(h)*u),x.rotation.y=o()*.5,x.receiveShadow=!0,e.add(x)}return e}function qd(i,e={}){let t=ha(i.sceneId),n=Pd(),{equipment:s,effects:r}=Wd(t,n),a=new Ie;a.name="kimi-four-"+t.code,a.add(s,r.group),a.add(Xd(n));let o={geometries:new Set,materials:new Set,textures:new Set,instances:new Set},l=d=>{if(!o.materials.has(d)){o.materials.add(d),e.createdMaterial?.();for(let f of Object.values(d))f?.isTexture&&!o.textures.has(f)&&(o.textures.add(f),e.createdTexture?.())}};Object.values(n).forEach(l),a.traverse(d=>{d.geometry&&!o.geometries.has(d.geometry)&&(o.geometries.add(d.geometry),e.createdGeometry?.()),d.isInstancedMesh&&o.instances.add(d),d.material&&(Array.isArray(d.material)?d.material:[d.material]).forEach(l)});let c=[];r.group.traverse(d=>{let f=d.material;!f?.isShaderMaterial||!f.uniforms.uCamLocal||(Object.assign(f.uniforms,{uOpaqueDepth:{value:null},uViewport:{value:new ce(1,1)},uInvProjection:{value:new Ye},uCameraWorld:{value:new Ye},uWorldToLocal:{value:new Ye}}),f.fragmentShader=f.fragmentShader.replace("precision highp float;",`precision highp float; uniform sampler2D uOpaqueDepth; uniform vec2 uViewport; uniform mat4 uInvProjection,uCameraWorld,uWorldToLocal;
   float opaqueLimit(){vec2 uv=gl_FragCoord.xy/uViewport;float d=texture2D(uOpaqueDepth,uv).r;if(d>.999999)return 1.e6;vec4 v=uInvProjection*vec4(uv*2.-1.,d*2.-1.,1.);v/=v.w;vec3 local=(uWorldToLocal*uCameraWorld*v).xyz;return length(local-uCamLocal)-.008;}`),f.fragmentShader=f.fragmentShader.replace("uniform sampler2D uOpaqueDepth;","uniform vec3 uDepthCamera; uniform sampler2D uOpaqueDepth;").replace("length(local-uCamLocal)","length(local-uDepthCamera)"),f.uniforms.uDepthCamera={value:new C},f.fragmentShader=f.fragmentShader.replace(/farT\s*=\s*hit.y;/,"farT=min(hit.y,opaqueLimit());"),f.depthTest=!1,f.needsUpdate=!0,c.push(d))});let h=t.labels.map((d,f)=>({key:f===0?"equipment":f===1?"leak":"ignition",important:f<3,text:d.text.replace("Anchor_Nozzle","\u55B7\u53E3 / Nozzle").replace("Anchor_Leak","\u91CA\u653E\u70B9 / Leak").replace("Anchor_Ignition","\u70B9\u706B\u70B9 / Ignition").replace("Anchor_Vent","\u5F00\u53E3 / Vent"),point:cr(d.position),min:d.min,max:d.max})),u=!1;return a.userData={visualAdapter:"kimi-four",sceneId:t.id,code:t.code,fixedGeometry:!0,clockOwner:"workbench-frame-progress"},{group:a,labels:h,effects:r,equipment:s,renderStats(){return{renderer:"kimi-raymarch-opaque-depth",raySteps:Math.max(...c.map(d=>d.material.uniforms.uSteps.value)),volumeResolution:null,depthTermination:!0}},update(d,f,{cutaway:x=!1,pressure:g=!1,cloud:m=!0,quality:p="balanced"}={}){u||(r.setAssisted(d.visual.mode==="assisted"),r.setQuality(p==="low"?"smooth":p),r.setCloudEnabled(m),r.setPressureEnabled?.(g),s.userData.setCutaway?.(x),r.sample(f.progress),a.userData.progress=f.progress)},prepareCamera(d,f,x,g){r.updateCamera(d);for(let m of c){let p=m.material.uniforms;p.uOpaqueDepth.value=f,p.uViewport.value.set(x,g),p.uInvProjection.value.copy(d.projectionMatrixInverse),p.uCameraWorld.value.copy(d.matrixWorld),p.uWorldToLocal.value.copy(m.matrixWorld).invert(),p.uDepthCamera.value.copy(p.uCamLocal.value)}},opaqueOnly(d){let f=[];r.group.traverse(x=>{(x.isMesh||x.isPoints||x.isLine)&&(f.push([x,x.visible]),x.visible=!1)});try{return d()}finally{f.forEach(([x,g])=>x.visible=g)}},dispose(){if(!u){u=!0,a.removeFromParent(),a.clear();for(let d of o.instances)d.dispose();for(let[d,f]of[["geometries","Geometry"],["materials","Material"],["textures","Texture"]]){for(let x of o[d])x.dispose(),e["disposed"+f]?.();o[d].clear()}o.instances.clear()}}}}var Bi=i=>new C(...mn(i)),Ne=(i,e=0,t=0,n=0)=>({x:i.x+e,y:i.y+t,z:i.z+n}),jn=(i,e)=>Number.isFinite(i)?i:e,or=(i,e,t)=>Math.max(e,Math.min(t,i));function Yd(i,e={}){if(i.visualAdapter==="kimi-m01")return Rd(i,e);if(i.visualAdapter==="kimi-four")return qd(i,e);let t=new Ie,n=new Set,s=new Set,r=new Set,a=new Map,o=[],l=z=>(n.add(z),e.createdGeometry?.(),z),u=vd({material:z=>(s.add(z),e.createdMaterial?.(),z),texture:z=>(r.add(z),e.createdTexture?.(),z)}),d=i.process?.geometryKind||"tank";t.name="industrial-"+d,t.userData.geometryKind=d;let f=i.equipment,x=f.anchors||{},g=x.tank||{x:0,y:0,z:0},m=f.geometry||{},p=jn(m.diameterM,4),E=jn(m.heightM,4),_=p/2,b=i.process||{},P=(z,ee)=>(a.has(z)||a.set(z,l(ee())),a.get(z));function y(z,ee,se,H=t,T=""){let B=new we(z,ee);return B.position.copy(Bi(se)),B.castShadow=B.receiveShadow=!0,B.name=T,H.add(B),B}function R(z,ee,se=u.steel,H=t,T=""){return y(P(`box:${z.x}:${z.y}:${z.z}`,()=>new rt(z.x,z.z,z.y)),se,ee,H,T)}function I(z,ee,se,H=u.steel,T=24,B=t,j=""){return y(P(`cyl:${z}:${ee}:${T}`,()=>new vt(z,z,ee,T)),H,se,B,j)}function M(z,ee,se=.065,H=u.steel,T=t){let B=Bi(z),j=Bi(ee),q=j.clone().sub(B),O=q.length();if(O<1e-5)return null;let X=y(P(`pipe:${se}:${O.toFixed(5)}`,()=>new vt(se,se,O,16)),H,{x:0,y:0,z:0},T,"industrial-pipe");return X.position.copy(B.add(j).multiplyScalar(.5)),X.quaternion.setFromUnitVectors(new C(0,1,0),q.normalize()),X}function S(z,ee,se=.19){let H=Bi(ee).normalize(),T=I(se,.07,z,u.paleSteel,32,t,"bolted-flange");T.quaternion.setFromUnitVectors(new C(0,1,0),H);let B=new C(1,0,0);Math.abs(B.dot(H))>.8&&B.set(0,0,1),B.cross(H).normalize();let j=new C().crossVectors(H,B).normalize(),q=Bi(z);for(let O=0;O<8;O++){let X=O*Math.PI/4,Z=q.clone().addScaledVector(B,Math.cos(X)*se*.77).addScaledVector(j,Math.sin(X)*se*.77),Q=I(.025,.085,{x:0,y:0,z:0},u.darkSteel,6);Q.position.copy(Z),Q.quaternion.copy(T.quaternion)}}function D(z,ee={x:1,y:0,z:0}){y(P("valve-body",()=>new Ut(.17,18,12)),u.painted,z,t,"root-isolation-valve").scale.set(1.2,.8,.85),M(z,Ne(z,0,0,.41),.035,u.darkSteel);let H=Ne(z,0,0,.43),T=y(P("valve-wheel",()=>new Xt(.18,.023,8,28)),u.red,H,t,"valve-handwheel");T.rotation.x=Math.PI/2,M(Ne(H,-.17,0),Ne(H,.17,0),.014,u.red),M(Ne(H,0,-.17),Ne(H,0,.17),.014,u.red);let B=new C(ee.x,ee.y,ee.z).normalize();S(Ne(z,-B.x*.25,-B.y*.25,-B.z*.25),ee),S(Ne(z,B.x*.25,B.y*.25,B.z*.25),ee)}function N(z,ee,se){let H=y(P("contact-quad",()=>new bn(1,1)),u.contact,Ne(z,0,0,.004));return H.rotation.x=-Math.PI/2,H.scale.set(ee,se,1),H.castShadow=H.receiveShadow=!1,H.renderOrder=0,H}function G(z){let ee=new ci(l(new di(z.geometry,24)),u.ghost);return ee.position.copy(z.position),ee.quaternion.copy(z.quaternion),ee.scale.copy(z.scale),ee.visible=!1,t.add(ee),ee}let k=b.domain?{min:b.domain.min,max:b.domain.max}:null,K=Math.max(10,jn(f.containment?.lengthM,12)+3,k?k.max.x-k.min.x+4:0),F=Math.max(9,jn(f.containment?.widthM,10)+3,k?k.max.y-k.min.y+4:0),te=d==="tank"?g:k?{x:(k.min.x+k.max.x)/2,y:(k.min.y+k.max.y)/2,z:0}:g,$=R({x:K,y:F,z:.16},Ne(te,0,0,-.12),u.ground,t,"concrete-yard");$.castShadow=!1;for(let z=-2;z<=2;z++){let ee=R({x:K-.15,y:.012,z:.002},Ne(te,0,z*2,-.033),u.darkSteel);ee.castShadow=!1}let ae=null,fe=[],he=[],Te=null;function ze(){if(!(p>0&&E>0&&p<1e3&&E<1e3))throw Error("\u8BBE\u5907\u793A\u610F\u5C3A\u5BF8\u65E0\u6548");let z=f.containment||{},ee=jn(z.lengthM,12),se=jn(z.widthM,10),H=jn(z.heightM,.45);R({x:ee,y:se,z:.1},Ne(g,0,0,-.04),u.concrete,t,"bund-floor");for(let[j,q,O,X]of[[0,se/2,ee+.18,.18],[0,-se/2,ee+.18,.18],[-ee/2,0,.18,se],[ee/2,0,.18,se]])R({x:O,y:X,z:H},Ne(g,j,q,H/2),u.concrete,t,"containment-wall");N(Ne(g,0,0,.014),p+1.8,p+1.8),I(_+.28,.24,Ne(g,0,0,.09),u.concrete,64,t,"tank-foundation");let T=y(P(`tank-shell:${_}:${E}`,()=>new vt(_,_,E,64,1,!0)),u.steel,Ne(g,0,0,E/2+.23),t,"opaque-tank-shell");if(m.orientation==="horizontal"){T.rotation.z=Math.PI/2,T.position.copy(Bi(Ne(g,0,0,_+.48)));for(let j of[-E/2,E/2]){let q=I(_,.1,Ne(g,j,0,_+.48),u.paleSteel,48);q.rotation.z=Math.PI/2}for(let j of[-E*.3,E*.3])R({x:.46,y:p*.86,z:.55},Ne(g,j,0,.25),u.concrete)}else{I(_,.12,Ne(g,0,0,.23),u.steel,64);let j=Math.max(.26,_*.14);y(P(`roof:${_}:${j}`,()=>new ui(_+.045,j,64)),u.paleSteel,Ne(g,0,0,E+.23+j/2),t,"fixed-cone-roof");for(let L of[.28,E*.4,E*.78,E+.2]){let J=y(P(`stiffener:${_}`,()=>new Xt(_+.012,.028,6,64)),u.darkSteel,Ne(g,0,0,L+.13),t,"tank-stiffener");J.rotation.x=Math.PI/2}for(let L=0;L<10;L++){let J=L*Math.PI/5;M(Ne(g,Math.cos(J)*_*.06,Math.sin(J)*_*.06,E+.23+j),Ne(g,Math.cos(J)*_*.96,Math.sin(J)*_*.96,E+.25),.012,u.darkSteel)}let q=E+.92,O=y(P(`top-rail:${_}`,()=>new Xt(_*.86,.025,7,64)),u.paleSteel,Ne(g,0,0,q),t,"roof-safety-rail");O.rotation.x=Math.PI/2;for(let L=0;L<12;L++){let J=L*Math.PI/6;M(Ne(g,Math.cos(J)*_*.86,Math.sin(J)*_*.86,E+.37),Ne(g,Math.cos(J)*_*.86,Math.sin(J)*_*.86,q),.022,u.paleSteel)}let X=-_-.2;for(let L of[-.24,.24])M(Ne(g,X,L,.25),Ne(g,X,L,E+.85),.034,u.paleSteel);let Z=Math.min(32,Math.ceil(E/.27));for(let L=0;L<Z;L++)M(Ne(g,X,-.25,.35+L*E/Z),Ne(g,X,.25,.35+L*E/Z),.024,u.darkSteel);let Q=Ne(g,0,-_-.04,.94);S(Q,{x:0,y:-1,z:0},.34);let w=I(.27,.09,Ne(Q,0,-.06,0),u.paleSteel,36,t,"bolted-manway");w.rotation.x=Math.PI/2;let v=Ne(g,_*.58,-_*.82-.07,.28);R({x:.14,y:.06,z:E},Ne(v,0,0,E/2),u.black,t,"external-level-indicator"),ae=R({x:.085,y:.072,z:1},v,u.indicator,t,"inventory-level-display"),ae.userData.base=v}x.outlet&&x.rootValve&&(M(Ne(x.outlet,-.22,0),x.outlet,.11),S(x.outlet,{x:1,y:0,z:0},.18),M(x.outlet,x.rootValve,.105),x.leak&&(M(x.rootValve,x.leak,.105),S(Ne(x.leak,-.12,0,0),{x:1,y:0,z:0})),D(x.rootValve),o.push({key:"rootValve",text:"\u6839\u90E8\u9694\u79BB\u9600",point:Ne(x.rootValve,0,0,.68)}));let B=Ne(g,-ee/2+.75,-se/2,.12);M(Ne(B,0,-.42),Ne(B,0,.35),.07,u.darkSteel),D(Ne(B,0,-.12),{x:0,y:1,z:0}),o.push({key:"equipment",text:f.name,point:Ne(g,0,0,E+1)}),b.liquid&&o.push({key:"leak",text:"\u6DB2\u4F53\u91CA\u653E\u70B9",point:Ne(b.liquid.outlet,0,0,.24),show:"leak"},{key:"pool",text:"\u9884\u8BBE\u6E7F\u6DA6\u533A / \u6C60\u706B\u6839\u90E8",point:Ne(b.liquid.poolCenter,0,0,.1),show:"pool"})}function nt(){let z=b.nozzle||{position:{x:-2,y:0,z:1.5},direction:{x:1,y:0,z:.08},radiusM:.06},ee=b.congestion===!0,se=k?Math.max(k.min.x+.7,z.position.x+.5):-1.5,H=k?k.max.x-1:6,T=ee?5:2,B=ee?3.3:2.2,j=ee?1.55:.8;for(let Q=0;Q<T;Q++){let w=se+(H-se)*Q/Math.max(1,T-1);for(let v of[-j,j])R({x:.5,y:.5,z:.18},{x:w,y:v,z:.05},u.concrete),R({x:.16,y:.16,z:B},{x:w,y:v,z:B/2+.12},u.darkSteel,t,"rack-column"),N({x:w,y:v,z:.008},.9,.9);R({x:.2,y:j*2+.28,z:.17},{x:w,y:0,z:B+.1},u.darkSteel,t,"rack-crossbeam"),ee&&M({x:w,y:-j,z:.5},{x:w,y:j,z:B-.15},.036,u.darkSteel)}let q=ee?8:2;for(let Q=0;Q<q;Q++){let w=-j*.76+j*1.52*(Q%4)/Math.max(1,Math.min(3,q-1)),v=B+.25+Math.floor(Q/4)*.58;if(M({x:se-.35,y:w,z:v},{x:H+.35,y:w,z:v},Q%3===0?.14:.085,Q%3===0?u.painted:u.steel),ee)for(let L of[se+.35,H-.35])S({x:L,y:w,z:v},{x:1,y:0,z:0},Q%3===0?.22:.16)}let O=z.position,X=z.direction,Z=Ne(O,-X.x*1.75,-X.y*1.75,-X.z*1.75);M(Z,O,Math.max(.065,jn(z.radiusM,.06))),S(Ne(O,-X.x*.12,-X.y*.12,-X.z*.12),X,.18),D(Ne(O,-X.x*.7,-X.y*.7,-X.z*.7),X),R({x:2.4,y:1.25,z:.16},Ne(Z,-.2,0,-Z.z+.07),u.darkSteel,t,"pipeline-skid-base");for(let Q of[Z.x-.6,Z.x+.4])R({x:.18,y:.72,z:Math.max(.25,O.z-.2)},{x:Q,y:Z.y,z:(O.z-.2)/2+.16},u.paleSteel),N({x:Q,y:Z.y,z:.008},.65,1.1);if(ee)for(let Q=0;Q<3;Q++){let w={x:se+.8+Q*1.2,y:j-.5,z:.65};I(.32,1.1,w,u.paleSteel,24,t,"congestion-vessel"),M(Ne(w,0,0,.5),Ne(w,.6,0,1.2),.07)}for(let Q of[-j-.65,j+.65]){let w=R({x:H-se+1.2,y:.065,z:.003},{x:(se+H)/2,y:Q,z:-.033},u.yellow);w.castShadow=!1}o.push({key:"equipment",text:ee?"\u5C40\u90E8\u62E5\u585E\u7BA1\u5ECA":"\u6C14\u76F8\u7BA1\u7EBF\u4E0E\u5DE5\u827A\u64AC\u5757",point:{x:(se+H)/2,y:0,z:B+.85}},{key:"nozzle",text:"\u5E26\u538B\u91CA\u653E\u55B7\u53E3",point:Ne(O,0,0,.25),show:"leak"}),b.ignition&&o.push({key:"ignition",text:"\u9884\u8BBE\u70B9\u706B\u4F4D\u7F6E",point:Ne(b.ignition.position,0,0,.15),show:"fire"})}function je(){let z=b.enclosure||{min:{x:-1.2,y:-1,z:0},max:{x:1.2,y:1,z:3},opening:{center:{x:0,y:-1,z:1.8},widthM:1,heightM:1.2,direction:{x:0,y:-1,z:0}}},ee=z.min,se=z.max,H=se.x-ee.x,T=se.y-ee.y,B=se.z-ee.z,j={x:(ee.x+se.x)/2,y:(ee.y+se.y)/2,z:ee.z},q=.085,O=z.opening;R({x:H+.34,y:T+.34,z:.16},Ne(j,0,0,-.05),u.concrete,t,"cabinet-foundation"),N(Ne(j,0,0,.006),H+1.1,T+1.1),R({x:H,y:T,z:.075},Ne(j,0,0,.075),u.darkSteel,t,"cabinet-floor"),R({x:H,y:q,z:B},{x:j.x,y:se.y,z:ee.z+B/2},u.painted,t,"cabinet-rear-wall");for(let Y of[ee.x,se.x])R({x:q,y:T,z:B},{x:Y,y:j.y,z:ee.z+B/2},u.painted,t,"cabinet-side-wall");let X=R({x:H+q,y:T+q,z:q},{x:j.x,y:j.y,z:se.z},u.paleSteel,t,"cabinet-roof");fe.push(X),he.push(G(X));let Z=or(O.center.x-O.widthM/2,ee.x+.08,se.x-.1),Q=or(O.center.x+O.widthM/2,ee.x+.1,se.x-.08),w=or(O.center.z-O.heightM/2,ee.z+.08,se.z-.1),v=or(O.center.z+O.heightM/2,ee.z+.1,se.z-.08),L=(Y,be,ge,Pe)=>{if(ge<.001||Pe<.001)return;let Me=R({x:ge,y:q,z:Pe},{x:Y,y:ee.y,z:be},u.painted,t,"cabinet-front-wall");fe.push(Me),he.push(G(Me))};L((ee.x+Z)/2,ee.z+B/2,Z-ee.x,B),L((Q+se.x)/2,ee.z+B/2,se.x-Q,B),L((Z+Q)/2,(ee.z+w)/2,Q-Z,w-ee.z),L((Z+Q)/2,(v+se.z)/2,Q-Z,se.z-v);for(let Y of[Z,Q])R({x:.065,y:.13,z:v-w},{x:Y,y:ee.y-.035,z:(v+w)/2},u.yellow,t,"vent-opening-frame");for(let Y of[w,v])R({x:Q-Z+.06,y:.13,z:.065},{x:(Z+Q)/2,y:ee.y-.035,z:Y},u.yellow,t,"vent-opening-frame");Te=new Ie,Te.name="preset-vent-panel-hinge",Te.position.copy(Bi({x:(Z+Q)/2,y:ee.y-.075,z:v})),t.add(Te),R({x:Q-Z-.04,y:.045,z:v-w-.04},{x:0,y:0,z:0},u.paleSteel,Te,"preset-vent-panel").position.set(0,-(v-w)/2,0);for(let Y of[.55,1.4])R({x:H*.72,y:T*.48,z:.055},{x:j.x,y:j.y+.25,z:ee.z+Y},u.darkSteel,t,"internal-equipment-shelf");R({x:H*.45,y:.35,z:.58},{x:j.x,y:se.y-.25,z:ee.z+1.76},u.black,t,"internal-control-enclosure");for(let Y=0;Y<4;Y++)R({x:.13,y:.045,z:.22},{x:j.x-.33+Y*.22,y:se.y-.445,z:ee.z+1.8},Y===3?u.red:u.paleSteel,t,"internal-control-module");let oe=b.nozzle;if(oe){let Y=oe.position,be=oe.direction;M(Ne(Y,-be.x*.7,-be.y*.7,-be.z*.7),Y,jn(oe.radiusM,.045)),S(Ne(Y,-be.x*.1,-be.y*.1,-be.z*.1),be,.13)}o.push({key:"equipment",text:"\u8BBE\u5907\u67DC / \u53D7\u9650\u5185\u90E8\u7A7A\u95F4",point:{x:j.x,y:j.y,z:se.z+.38}},{key:"opening",text:"\u9884\u8BBE\u6CC4\u538B\u5F00\u53E3\uFF08\u975E\u7ED3\u6784\u8BA1\u7B97\uFF09",point:Ne(O.center,0,-.12,.14),show:"fire"}),oe&&o.push({key:"nozzle",text:"\u5185\u90E8\u91CA\u653E\u70B9",point:Ne(oe.position,0,0,.2),show:"leak"})}d==="tank"?ze():d==="cabinet"?je():nt();let re=yd(i,e);t.add(re.group);let le=l(new Ut(.1,10,7)),_e=new bt(le,u.yellow,64);_e.count=0,_e.castShadow=!0,t.add(_e);let Le=new Ye,Ce=!1;return{group:t,labels:o,update(z,ee,{cutaway:se=!1}={}){if(Ce)return;let H=o.find(T=>T.key==="equipment");if(H&&d==="tank"&&(H.text=z.equipment.name),ae){let T=z.equipment.liquidLevelM;if(ae.visible=Number.isFinite(T)&&T>0,ae.visible){let B=or(T,0,E);ae.scale.y=B,ae.position.copy(Bi(Ne(ae.userData.base,0,0,B/2)))}}for(let T of fe)T.visible=!se;for(let T of he)T.visible=se;Te&&(Te.visible=!se,Te.rotation.x=-or(jn(ee.ventOpening,ee.ventIntensity||0),0,1)*1.48),re.update(z,ee),_e.count=Math.min(64,z.receptors?.length||0);for(let T=0;T<_e.count;T++)Le.makeTranslation(...mn(z.receptors[T])),_e.setMatrixAt(T,Le);_e.instanceMatrix.needsUpdate=!0},dispose(){if(!Ce){Ce=!0,re.dispose(),t.removeFromParent(),t.clear();for(let z of n)z.dispose(),e.disposedGeometry?.();for(let z of s)z.dispose(),e.disposedMaterial?.();for(let z of r)z.dispose(),e.disposedTexture?.();n.clear(),s.clear(),r.clear(),a.clear()}}}}function $d(i=64,e=2135587861){if(!Number.isInteger(i)||i<4||i>128)throw Error("\u566A\u58F0\u4F53\u5206\u8FA8\u7387\u65E0\u6548");let t=new Uint8Array(i**3),n=e|0;for(let s=0;s<t.length;s++)n^=n<<13,n^=n>>>17,n^=n<<5,t[s]=n>>>24;return t}var Zd=["pool-fire","jet-fire","flash-fire","vapor-cloud-explosion","confined-deflagration","vce"],En=(i,e={x:0,y:0,z:0})=>new C(...mn(i||e)),zi=i=>Math.max(0,Math.min(1,Number.isFinite(i)?i:0));function Jd(i){let e=64,t=$d(),n=new ks(t,e,e,e);return n.format=Qs,n.type=an,n.minFilter=n.magFilter=Nt,n.wrapS=n.wrapT=n.wrapR=_n,n.unpackAlignment=1,n.needsUpdate=!0,i.createdTexture?.(),{texture:n,bytes:t.byteLength,dispose(){n.dispose(),i.disposedTexture?.()}}}function Kd(i,e){let t=i.process||{},n=i.equipment.anchors,s=En(n.poolCenter||t.nozzle?.position||n.leak||n.tank),r=En(t.nozzle?.position||n.leak||n.tank),a=En(t.nozzle?.direction||t.direction||{x:1,y:0,z:0}).normalize(),o=Number.isFinite(i.pool.radiusM)?i.pool.radiusM:1.2,l=t.cloud||{},c=t.enclosure||{},h=En(t.domain?.min||{x:-7,y:-6,z:0}),u=En(t.domain?.max||{x:10,y:6,z:8}),d=new yn().setFromPoints([h,u]),f=d.getSize(new C),x=new yn().setFromPoints([En(c.min||{x:-2,y:-1.5,z:0}),En(c.max||{x:2,y:1.5,z:3})]),g=c.opening||{},m=i.visual.profile||{},p=i.material.composition==="pure";s.y+=i.visualAdapter==="kimi-m01"?.005:Yt.rootLiftM;let E=new Ze(p&&/^#[0-9a-f]{6}$/i.test(m.color)?m.color:"#e6a35a"),_=e.pressureProgress;return{kind:["pool-fire","jet-fire","flash-fire","vapor-cloud-explosion","confined-deflagration"].indexOf(t.kind==="vce"?"vapor-cloud-explosion":t.kind||(i.sceneId==="vce"?"vapor-cloud-explosion":i.sceneId)),root:s,nozzle:r,direction:a,min:d.min,max:d.max,bounds:f,cloudCenter:En(l.center||{x:3,y:0,z:1}),cloudRadii:En(l.radii||{x:3,y:2,z:1}).set(...mn(l.radii||{x:3,y:2,z:1}).map(Math.abs)),ignition:En(t.ignition?.position||n.poolCenter||n.leak||n.tank),enclosureMin:x.min,enclosureMax:x.max,vent:En(g.center||t.nozzle?.position||n.leak||n.tank),ventDirection:En(g.direction||t.direction||{x:1,y:0,z:0}).normalize(),wind:En(t.direction||{x:1,y:0,z:0}),radius:o,nozzleRadius:t.nozzle?.radiusM||.045,visualHeight:dh(o),jetLength:Number.isFinite(t.jetLengthM)?t.jetLengthM:6.2,time:Number.isFinite(e.noiseTime)?e.noiseTime:e.progress*13,fire:zi(e.fireIntensity??(e.fireVisible?1:0)),release:zi(e.releaseIntensity??(e.leakVisible?1:0)),cloudGrowth:zi(e.cloudGrowth),front:zi(e.combustionProgress??e.fireGrowth),ventFire:zi(e.ventIntensity),dissipation:zi(e.dissipation),pressureProgress:Number.isFinite(_)?zi(_):-1,colour:E,visibility:p?zi(i.visual.mode==="natural"?m.naturalOpacity:m.assistedOpacity):.65,assisted:i.visual.mode!=="natural",methanol:i.material.id==="methanol",smoke:m.smoke==="generic"?.85:i.material.id==="methanol"?0:.08}}var jd=`
Field poolFire(vec3 p) {
  Field f = emptyField();
  vec3 q = p - uRoot;
  float H = uVisualHeight;
  float h = q.y / H;
  if (h < 0.0 || h > ${Yt.normalizedHeightMax}) return f;
  vec2 windDisplacement = uWind.xz * h * h * ${Yt.windAmplitude};
  float lateralSupport = ${fh};
  if (any(greaterThan(abs(q.xz - windDisplacement), vec2(lateralSupport + .0001)))) return f;
  vec3 flow = q * vec3(1.35, .55, 1.35) - vec3(0.0, uTime * 1.5, 0.0);
  float broad = fbm(flow * 1.6);
  vec2 curl = vec2(noise3(flow * .7 + 13.0), noise3(flow * .7 + 39.0)) - .5;
  vec2 radial = q.xz - curl * uRadius * h * ${Yt.curlAmplitude} - windDisplacement;
  float plumeRadius = uRadius * mix(.12, 1.0, uFront) * mix(${Yt.baseRadius}, .14, min(h, 1.0));
  float envelope = 1.0 - smoothstep(plumeRadius * .62, plumeRadius * ${Yt.baseOuterFactor}, length(radial));
  float lobes = 0.0;
  for (int i=0; i<5; i++) {
    float fi=float(i),angle=fi*2.39996;
    float stemHeight=.74+.25*sin(fi*1.72+1.0);
    vec2 stem=vec2(cos(angle),sin(angle))*uRadius*${Yt.lobeOffset}*(1.0-h*${Yt.lobeTaper});
    stem+=curl*uRadius*h*${Yt.lobeCurl};
    float width=uRadius*mix(${Yt.lobeWidthMax},.08,min(1.0,h/stemHeight));
    float lobe=(1.0-smoothstep(width*.45,width*${Yt.lobeOuterFactor},length(radial-stem)))*(1.0-smoothstep(stemHeight*.78,stemHeight,h));
    lobes=max(lobes,lobe);
  }
  envelope=mix(envelope,lobes,smoothstep(.12,.48,h));
  float rootMask = 1.0 - smoothstep(uRadius * .84, uRadius * 1.02, length(q.xz));
  float ignitedRadius = uRadius * mix(.08, 1.2, uFront);
  float ignitionMask = 1.0 - smoothstep(ignitedRadius * .78, ignitedRadius, length(q.xz));
  float detail = fbm(flow * 3.7 + broad * 1.2);
  float tongue = smoothstep(.24 + h * .20, .69, broad + envelope * .20);
  tongue *= mix(.28, 1.65, smoothstep(.25, .66, detail));
  float body = envelope * tongue * (1.0 - smoothstep(.72, 1.1, h));
  body *= mix(rootMask * ignitionMask, 1.0, smoothstep(.03, .24, h));
  f.fire = body * uFire;
  f.heat = clamp(body + .35 * (1.0 - h), 0.0, 1.0);
  float smokeEnvelope = 1.0 - smoothstep(uRadius * .4, uRadius * (${Yt.smokeRadiusBase} + h * ${Yt.smokeRadiusGrowth}), length(radial));
  f.smoke = uSmoke * uFire * smokeEnvelope * smoothstep(.55, .95, h) * (1.0 - smoothstep(1.2, ${Yt.normalizedHeightMax}, h)) * broad * .6;
  return f;
}`;var Qd=`
float m01Hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float m01Noise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(m01Hash(i),m01Hash(i+vec3(1,0,0)),f.x),mix(m01Hash(i+vec3(0,1,0)),m01Hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(m01Hash(i+vec3(0,0,1)),m01Hash(i+vec3(1,0,1)),f.x),mix(m01Hash(i+vec3(0,1,1)),m01Hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float m01Fbm(vec3 p){return m01Noise(p)*.56+m01Noise(p*2.03+17.1)*.29+m01Noise(p*4.07-9.4)*.15;}
Field m01PoolFire(vec3 p){
 Field f=emptyField();
 float t=uM01Progress,T=t*18.;
 float growth=smoothstep(.475,.72,t)*(1.-smoothstep(.87,1.,t)*.83)*.94;
 float life=smoothstep(.46,.52,t)*(1.-smoothstep(.875,1.,t)*.92);
 float spread=-.06+smoothstep(.46,.605,t)*1.75;
 vec3 local=p-uRoot;
 float ratio=uRadius/1.2,H=4.8*ratio,h=local.y/H;
 if(h<0.||h>growth||any(greaterThan(abs(local.xz),vec2(1.7*ratio))))return f;
 vec2 q=local.xz/(1.7*ratio);
 vec2 advected=q-vec2(sin(h*7.-T*1.9)*.10*h,cos(h*5.+T*1.4)*.09*h);
 float n=m01Fbm(vec3(advected*3.2,h*4.2-T*.72));
 float radius=mix(.60,.035,pow(h,.74))+(n-.48)*.23+sin(h*19.+n*8.)*.030;
 float body=smoothstep(0.,.42,radius-length(advected));
 float breakup=smoothstep(.30,.68,n+(1.-h)*.18);
 float tip=1.-smoothstep(max(0.,growth-.20),growth,h);
 float root=smoothstep(0.,.035,h+.02);
 float ignition=1.-smoothstep(spread,spread+.26,length(q-vec2(-.38,-.10)));
 f.fire=body*mix(.20,1.,breakup)*tip*root*ignition*life;
 f.heat=1.-h;
 return f;
}`;var ef=`
Field jetFire(vec3 p) {
  Field f = emptyField();
  vec3 q = p - uNozzle;
  float axial = dot(q, uDirection);
  float lengthRatio = axial / uJetLength;
  if (lengthRatio < 0.0 || lengthRatio > 1.2) return f;
  vec3 centerline = uDirection * axial + vec3(0.0, lengthRatio * lengthRatio * 1.15, 0.0);
  vec3 crossSection = q - centerline;
  float eddy = fbm(q * 2.2 - uDirection * uTime * 3.4 + vec3(0.0, -uTime, 0.0));
  vec3 bend=vec3(noise3(q*1.8-uDirection*uTime*1.9+9.)-.5,noise3(q*1.8-uDirection*uTime*2.1+27.)-.5,noise3(q*1.8-uDirection*uTime*1.7+43.)-.5);
  bend-=uDirection*dot(bend,uDirection);crossSection-=bend*lengthRatio*.55;
  float width = mix(uNozzleRadius * 1.35, .68, smoothstep(0.0, 1.0, lengthRatio));
  width *= .72 + eddy * .75;
  float body = 1.0 - smoothstep(width * .45, width * 1.18, length(crossSection));
  body *= 1.0 - smoothstep(.74, 1.18, lengthRatio);
  body *= smoothstep(.18, .64, eddy + (1.0 - lengthRatio) * .25);
  body *= mix(.28,1.65,smoothstep(.25,.65,fbm(q*4.5-uDirection*uTime*4.8)));
  float core = (1.0 - smoothstep(.04, .16, lengthRatio)) * exp(-pow(length(crossSection) / max(.025, uNozzleRadius), 2.0));
  f.fire = max(body, core * .8) * uFire;
  f.gas = body * uRelease * (1.0 - uFire) * .18;
  f.heat = clamp((1.0 - lengthRatio) * .85 + body * .3, 0.0, 1.0);
  f.smoke = uSmoke * body * smoothstep(.58, 1.0, lengthRatio) * uFire * .18;
  return f;
}`;var tf=`
float cloudMask(vec3 p) {
  vec3 q = (p - uCloudCenter) / max(uCloudRadii * max(.08, uCloudGrowth), vec3(.05));
  q.xz -= uWind.xz * uTime * .025;
  float lumps = fbm(p * 1.5 - uWind * uTime * .15 + vec3(0.0, -uTime * .13, 0.0));
  return (1.0 - smoothstep(.65, 1.16, length(q))) * smoothstep(.2, .7, lumps + .15) * (1.0 - uDissipation);
}
Field flashFire(vec3 p) {
  Field f = emptyField();
  float mask = cloudMask(p);
  float reach = length(uCloudRadii) * 2.4;
  float travel = distance(p, uIgnition);
  float front = uFront * reach;
  float turbulent = fbm(p * 2.6 - vec3(0.0, uTime * 1.8, 0.0));
  float band = 1.0 - smoothstep(.24, .85, abs(travel - front + (turbulent - .5) * .5));
  float unburned = smoothstep(front - .18, front + .15, travel);
  f.fire = mask * band * uFire * (1.0 + turbulent * .5);
  f.gas = mask * unburned * .38;
  f.heat = turbulent * .75;
  return f;
}`;var nf=`
Field vaporCloudExplosion(vec3 p) {
  Field f = emptyField();
  float mask = cloudMask(p);
  vec3 q = p - uIgnition;
  float disturbedTravel = length(q * vec3(.88, 1.25, 1.1));
  disturbedTravel += sin(p.x * 2.2) * sin(p.z * 1.7) * .23;
  float reach = length(uCloudRadii) * 2.6;
  float front = reach * pow(uFront, 1.35);
  float eddies = fbm(p * 2.4 - vec3(uTime * .28, uTime * 2.2, 0.0));
  float burnBand = 1.0 - smoothstep(.4, 1.15, abs(disturbedTravel - front + (eddies - .5) * .8));
  float burned = 1.0 - smoothstep(front - .5, front, disturbedTravel);
  f.fire = mask * uFire * (burnBand * 1.5 + burned * eddies * .19);
  f.gas = mask * (1.0 - burned) * .4;
  f.smoke = mask * burned * uFire * .1 * smoothstep(uCloudCenter.y, uCloudCenter.y + 2.0, p.y);
  f.heat = clamp(burnBand * .85 + eddies * .22, 0.0, 1.0);
  if (uPressure > 0.0 && uPressureProgress >= 0.0) {
    float radius = uPressureProgress * 10.0;
    float wave = exp(-pow((length(q.xz) - radius) / .14, 2.0));
    f.aux = wave * exp(-pow((p.y - .55) / .9, 2.0)) * sin(uPressureProgress * 3.14159) * .18;
  }
  return f;
}`;var sf=`
Field confinedDeflagration(vec3 p) {
  Field f = emptyField();
  vec3 inner = min(p - uEnclosureMin, uEnclosureMax - p);
  float interior = smoothstep(-.03, .12, min(inner.x, min(inner.y, inner.z)));
  vec3 flow=p*vec3(2.7,1.15,2.7)-vec3(0.0,uTime*1.6,uTime*.2);
  float n = fbm(flow);
  float detail=fbm(flow*2.8+vec3(n*1.1,0.,n*.9));
  float travel = distance(p, uIgnition);
  float front = uFront * length(uEnclosureMax - uEnclosureMin) * 1.4;
  float burning = 1.0 - smoothstep(front - .32, front + .3, travel + (n - .5) * .3);
  float tongues=smoothstep(.43,.71,n+detail*.08)*mix(.10,1.8,smoothstep(.3,.7,detail));
  f.fire = interior * burning * uFire * tongues;
  f.gas = interior * uCloudGrowth * (1.0 - burning * uFire) * .3;
  f.heat = clamp(tongues*.5+n*.5,0.,1.);
  vec3 q = p - uVent;
  float axial = dot(q, uVentDirection);
  float reach = 3.8;
  float s = axial / reach;
  if (s > 0.0 && s < 1.2) {
    vec3 path = uVentDirection * axial + vec3(0.0, s * s * 1.0, 0.0);
    float width = (.3 + s * .62) * (.65 + n * .65);
    float ventBody = (1.0 - smoothstep(width * .42, width, length(q - path))) * (1.0 - smoothstep(.72, 1.15, s));
    ventBody*=smoothstep(.24,.66,fbm(q*2.8-uVentDirection*uTime*2.4));
    f.fire += ventBody * uVentFire * (.65 + n * .7);
    f.smoke += ventBody * uVentFire * s * .07;
  }
  f.fire *= 1.0 - uDissipation;
  f.gas *= 1.0 - uDissipation;
  return f;
}`;var xs={low:{steps:40,scale:.42,dpr:1},balanced:{steps:72,scale:.62,dpr:1.35},high:{steps:112,scale:.85,dpr:1.65}},rf="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",ov=`
precision highp float;precision highp sampler3D;
in vec2 vUv;out vec4 fragColor;
uniform sampler3D uNoise;uniform sampler2D uDepth;
uniform mat4 uInvProjection,uCameraWorld;uniform vec3 uCamera,uMin,uMax;
uniform int uSteps,uKind;uniform float uTime,uRadius,uNozzleRadius,uVisualHeight,uJetLength;
uniform vec3 uRoot,uNozzle,uDirection,uWind,uCloudCenter,uCloudRadii,uIgnition;
uniform vec3 uEnclosureMin,uEnclosureMax,uVent,uVentDirection,uColour;
uniform float uFire,uRelease,uCloudGrowth,uFront,uVentFire,uDissipation,uSmoke;
uniform float uVisibility,uAssisted,uMethanol,uPressure,uPressureProgress,uEnabled;
uniform float uM01,uM01Progress;
struct Field{float fire;float smoke;float gas;float heat;float aux;};
Field emptyField(){return Field(0.,0.,0.,0.,0.);}
float noise3(vec3 p){return texture(uNoise,p*.057).r;}
float fbm(vec3 p){return noise3(p)*.55+noise3(p*2.07+11.3)*.29+noise3(p*4.13-7.2)*.16;}
${jd}
${Qd}
${ef}
${tf}
${nf}
${sf}
Field field(vec3 p){
 if(uKind==0){if(uM01>.5)return m01PoolFire(p);return poolFire(p);}if(uKind==1)return jetFire(p);if(uKind==2)return flashFire(p);
 if(uKind==3)return vaporCloudExplosion(p);if(uKind==4)return confinedDeflagration(p);return emptyField();
}
vec2 intersectBox(vec3 ro,vec3 rd){
 vec3 safeDir=rd;safeDir.x=abs(rd.x)<1.e-6?1.e-6:rd.x;safeDir.y=abs(rd.y)<1.e-6?1.e-6:rd.y;safeDir.z=abs(rd.z)<1.e-6?1.e-6:rd.z;
 vec3 t0=(uMin-ro)/safeDir,t1=(uMax-ro)/safeDir,lo=min(t0,t1),hi=max(t0,t1);
 return vec2(max(lo.x,max(lo.y,lo.z)),min(hi.x,min(hi.y,hi.z)));
}
void main(){
 if(uEnabled<.5){fragColor=vec4(0.);return;}
 vec2 ndc=vUv*2.-1.;vec4 farView=uInvProjection*vec4(ndc,1.,1.);farView/=farView.w;
 vec3 ray=normalize((uCameraWorld*vec4(farView.xyz,0.)).xyz);
 vec2 hit=intersectBox(uCamera,ray);float start=max(0.,hit.x),finish=hit.y;
 float depth=texture(uDepth,vUv).r;
 if(depth<.999999){
   vec4 opaqueView=uInvProjection*vec4(ndc,depth*2.-1.,1.);opaqueView/=opaqueView.w;
   vec3 opaqueWorld=(uCameraWorld*opaqueView).xyz;
   finish=min(finish,length(opaqueWorld-uCamera)-.012);
 }
 if(finish<=start){fragColor=vec4(0.);return;}
 float ds=(finish-start)/float(uSteps);float transmission=1.;vec3 emission=vec3(0.);
 for(int i=0;i<128;i++){
  if(i>=uSteps||transmission<.012)break;
  vec3 p=uCamera+ray*(start+(float(i)+.5)*ds);Field f=field(p);
  float gas=f.gas*uAssisted,flame=f.fire*uVisibility*mix(1.,1.65,uMethanol*uAssisted);
  float blueAbsorption=mix(.22,.95,uAssisted);
  float extinction=flame*mix(1.15,blueAbsorption,uMethanol)+f.smoke*1.8+gas*.48+f.aux*.5;
  float alpha=1.-exp(-max(0.,extinction)*ds);
  vec3 fireColor=mix(uColour*vec3(1.1,.72,.4),vec3(1.4,.65,.11),smoothstep(.38,.95,f.heat)*.8*(1.-uMethanol));
  fireColor=mix(fireColor,vec3(.025,.22,.95),uMethanol*.8);
  if(uKind==1){float s=dot(p-uNozzle,uDirection)/uJetLength;fireColor=mix(vec3(.055,.28,1.),fireColor,smoothstep(.015,.23,s));}
  float energy=mix(2.25,1.0,uMethanol);
  vec3 source=fireColor*flame*energy*(1.0+f.heat*.65);
  source+=vec3(.14,.15,.16)*f.smoke*.42+vec3(.31,.53,.65)*gas*.27+vec3(.36,.62,.69)*f.aux*.8;
  float integration=extinction>.0001?alpha/extinction:ds;
  if(uM01>.5){
   float d=pow(max(0.,f.fire),1.28)*1.25;
   extinction=d*mix(.26,3.15,uAssisted)*mix(.50,.96,uAssisted);
   alpha=1.-exp(-extinction*ds);
   float h=1.-f.heat;
   vec3 colour=mix(vec3(.025,.13,.58),vec3(.10,.46,.88),smoothstep(.03,.46,h));
   colour=mix(colour,vec3(.34,.75,1.),(1.-h)*smoothstep(.20,.90,d)*.62);
   colour*=mix(.46,1.18,uAssisted)*(1.+d*.45);
   source=colour*extinction;
   integration=extinction>.0001?alpha/extinction:ds;
  }
  emission+=transmission*source*integration;transmission*=1.-alpha;
 }
 fragColor=vec4(emission,1.-transmission);
}`,lv=`precision highp float;in vec2 vUv;out vec4 fragColor;uniform sampler2D uScene,uVolume;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 srgb(vec3 x){return mix(x*12.92,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),x));}
void main(){vec4 v=texture(uVolume,vUv);vec3 scene=texture(uScene,vUv).rgb;fragColor=vec4(srgb(aces(v.rgb+scene*(1.-v.a))),1.);}`;function af(i,e){let t=i.extensions.has("EXT_color_buffer_float"),n=t?mi:an,s=new vn(1,1,{type:n,depthBuffer:!0,stencilBuffer:!1});s.texture.colorSpace=Gn,s.depthTexture=new Qi(1,1,$n),s.depthTexture.minFilter=s.depthTexture.magFilter=Kt;let r=new vn(1,1,{type:n,depthBuffer:!1,stencilBuffer:!1});r.texture.colorSpace=Gn;for(let N=0;N<3;N++)e.createdTexture?.();let a=Jd(e),o=new ft;o.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3)),e.createdGeometry();let l={uNoise:{value:a.texture},uDepth:{value:s.depthTexture},uInvProjection:{value:new Ye},uCameraWorld:{value:new Ye},uCamera:{value:new C},uSteps:{value:72},uKind:{value:0},uEnabled:{value:0}},c=["Min","Max","Root","Nozzle","Direction","Wind","CloudCenter","CloudRadii","Ignition","EnclosureMin","EnclosureMax","Vent","VentDirection","Colour"];for(let N of c)l["u"+N]={value:N==="Colour"?new Ze:new C};for(let N of["Time","Radius","NozzleRadius","VisualHeight","JetLength","Fire","Release","CloudGrowth","Front","VentFire","Dissipation","Smoke","Visibility","Assisted","Methanol","Pressure","PressureProgress","M01","M01Progress"])l["u"+N]={value:0};let h=new _t({glslVersion:er,vertexShader:rf,fragmentShader:ov,uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1}),u=new _t({glslVersion:er,vertexShader:rf,fragmentShader:lv,uniforms:{uScene:{value:s.texture},uVolume:{value:r.texture}},depthTest:!1,depthWrite:!1,toneMapped:!1});e.createdMaterial(),e.createdMaterial();let d=new li,f=new Ji,x=new we(o,h);x.frustumCulled=!1,d.add(x);let g="balanced",m=1,p=1,E=1,_=1,b=0,P=0,y=!1,R=null;function I(N,G,k=!1){m=Math.max(1,Math.round(N)),p=Math.max(1,Math.round(G));let K=k?1:xs[g].scale;E=Math.max(1,Math.round(m*K)),_=Math.max(1,Math.round(p*K)),(s.width!==m||s.height!==p||r.width!==E||r.height!==_)&&P++,s.setSize(m,p),r.setSize(E,_)}function M(N){if(!xs[N])throw Error("\u753B\u8D28\u6863\u65E0\u6548");g=N,l.uSteps.value=xs[N].steps,I(m,p)}function S(N,G,k,K,{pressure:F=!1}={}){if(y)return;if(G.updateMatrixWorld(),R=k&&K?Kd(k,K):null,l.uM01.value=k?.visualAdapter==="kimi-m01"?1:0,l.uM01Progress.value=ca(K?.progress??0),l.uEnabled.value=R&&(R.fire>0||R.cloudGrowth>0||R.release>0||F)?1:0,R){l.uKind.value=R.kind;for(let ae of c){let fe=ae[0].toLowerCase()+ae.slice(1);l["u"+ae].value.copy(R[fe])}for(let ae of["Time","Radius","NozzleRadius","VisualHeight","JetLength","Fire","Release","CloudGrowth","Front","VentFire","Dissipation","Smoke","Visibility","PressureProgress"]){let fe=ae[0].toLowerCase()+ae.slice(1);l["u"+ae].value=R[fe]}l.uAssisted.value=R.assisted?1:0,l.uMethanol.value=R.methanol?1:0,l.uPressure.value=F?1:0}l.uInvProjection.value.copy(G.projectionMatrixInverse),l.uCameraWorld.value.copy(G.matrixWorld),G.getWorldPosition(l.uCamera.value);let te=i.getRenderTarget(),$=i.autoClear;i.autoClear=!0;try{i.setRenderTarget(s),i.render(N,G),x.material=h,i.setRenderTarget(r),i.render(d,f),x.material=u,i.setRenderTarget(te),i.render(d,f),b++}finally{i.setRenderTarget(te),i.autoClear=$}}function D(N,G,k){let K=i.getRenderTarget(),F=i.autoClear,te=i.toneMapping;try{G.updateMatrixWorld(),i.autoClear=!0,i.setRenderTarget(s),k.opaqueOnly(()=>i.render(N,G)),k.prepareCamera(G,s.depthTexture,m,p),i.toneMapping=So,i.setRenderTarget(K),i.render(N,G),b++}finally{i.setRenderTarget(K),i.autoClear=F,i.toneMapping=te}}return{render:S,renderSupplier:D,resize:I,setQuality:M,get state(){return R},stats(){return{renderer:"webgl2-density-emission-raymarch",quality:g,raySteps:xs[g].steps,volumeResolution:[E,_],sceneResolution:[m,p],activeRenderTargets:y?0:2,noiseBytes:a.bytes,depthTermination:!0,volumeRenders:b,targetResizes:P,floatTargets:t}},dispose(){if(!y){y=!0,s.depthTexture.dispose(),s.texture.dispose(),r.texture.dispose(),s.dispose(),r.dispose();for(let N=0;N<3;N++)e.disposedTexture?.();a.dispose(),o.dispose(),e.disposedGeometry(),h.dispose(),u.dispose(),e.disposedMaterial(),e.disposedMaterial(),d.clear()}}}}var of=(i,e)=>Number.isInteger(i)&&i>=320&&i<=4096?i:e;async function lf({width:i=1920,height:e=1080,labels:t=!1,capture:n,metadata:s,labelSnapshot:r=[]}){if(i=of(i,1920),e=of(e,1080),i*e>9437184)throw Error("\u5BFC\u51FA\u5C3A\u5BF8\u8D85\u8FC7\u672C\u7248\u672C\u9884\u7B97");let a=structuredClone(s),o=n(i,e),l=o.getContext("2d");if(!l)throw Error("PNG\u753B\u5E03\u4E0D\u53EF\u7528");let c=i/1920;if(t){l.font=`${Math.max(12,Math.round(18*c))}px system-ui,sans-serif`,l.textBaseline="top";for(let g of typeof r=="function"?r(i,e):r){if(!g.visible)continue;let m=Math.max(12,Math.min(i-180*c,g.x)),p=Math.max(12,Math.min(e-90*c,g.y)),E=Math.min(320*c,l.measureText(g.text).width+20*c);l.fillStyle="rgba(243,248,245,.9)",l.fillRect(m,p,E,30*c),l.fillStyle="#174b41",l.fillText(g.text,m+10*c,p+5*c)}}let h=Math.max(13,Math.round(18*c));l.font=`${h}px system-ui,sans-serif`,l.textBaseline="bottom";let u=[`EHS-SIL \xB7 ${a.material.name} \xB7 ${a.scenario.name}`,`${a.assisted?"\u6559\u5B66\u53EF\u89C1\u6027\u8F85\u52A9":"\u81EA\u7136\u5916\u89C2\u793A\u610F"} \xB7 \u5199\u5B9E\u6F14\u793A / \u975E\u9879\u76EE\u8BA1\u7B97 \xB7 V${a.appVersion}`],d=18*c,f=h*3+d;return l.fillStyle="rgba(14,38,33,.78)",l.fillRect(0,e-f,i,f),l.fillStyle="#f4f7f5",l.fillText(u[0],d,e-d-h*1.35),l.fillStyle="#c4d9d0",l.fillText(u[1],d,e-d),{blob:await new Promise((g,m)=>o.toBlob(p=>p?g(p):m(Error("PNG\u7F16\u7801\u5931\u8D25")),"image/png")),metadata:{...a,sourceCamera:a.camera,camera:{...a.camera,aspect:i/e},width:i,height:e,labels:!!t,pixels:"actual-3d-high-resolution-rerender",mime:"image/png"}}}function cf(i,e){let t=new li,n=new Ut(30,24,12),s=new _t({side:St,toneMapped:!1,vertexShader:"varying float elevation;void main(){elevation=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float elevation;void main(){vec3 ground=vec3(.22,.25,.23),horizon=vec3(.9,.95,1.0),zenith=vec3(.52,.7,.94);vec3 radiance=mix(ground,horizon,smoothstep(-.35,.12,elevation));radiance=mix(radiance,zenith,smoothstep(.12,1.,elevation));gl_FragColor=vec4(radiance,1.);}"});t.add(new we(n,s)),e.createdGeometry(),e.createdMaterial();let r=new bn(9,9),a=new Vt({color:new Ze(3,2.8,2.5),side:Et,toneMapped:!1}),o=new we(r,a);o.position.set(8,18,10),o.lookAt(0,0,0),t.add(o),e.createdGeometry(),e.createdMaterial();let l=new Fi(i),c;try{c=l.fromScene(t,.04,.1,100)}finally{l.dispose(),n.dispose(),s.dispose(),r.dispose(),a.dispose(),e.disposedGeometry(),e.disposedGeometry(),e.disposedMaterial(),e.disposedMaterial(),t.clear()}return e.createdTexture?.(),{texture:c.texture,stats(){let h=c.texture.image;return{kind:"authored-procedural-daylight-pmrem",width:h.width,height:h.height,estimatedBytes:h.width*h.height*8}},dispose(){c.dispose(),e.disposedTexture?.()}}}function ih(i,e){return i.min!==void 0&&e.progress<i.min||i.max!==void 0&&e.progress>i.max?!1:!i.show||i.show==="leak"&&e.leakVisible||i.show==="pool"&&e.poolVisible||i.show==="cloud"&&e.cloudGrowth>0||i.show==="fire"&&e.fireIntensity>0||i.show==="vent"&&e.ventIntensity>0}var Tl=0,gs=i=>new C(...mn(i)),hf=new Set(["equipment","leak","pool","nozzle","ignition","opening"]),uf={position:"absolute",pointerEvents:"none",fontFamily:"inherit",fontSize:"12px",lineHeight:"1.4",color:"#234f43",background:"rgba(248,251,249,.9)",border:"1px solid rgba(164,187,174,.7)",borderRadius:"6px",padding:"4px 7px"};function kb(i,e=()=>{}){let t=new cl({antialias:!0,alpha:!1,powerPreference:"high-performance"});if(t.debug.onShaderError=()=>{throw Error("\u4E09\u7EF4\u7740\u8272\u5668\u7F16\u8BD1\u5931\u8D25\uFF0C\u4E0D\u80FD\u5C06\u7A7A\u767D\u753B\u9762\u4F5C\u4E3A\u6709\u6548\u6F14\u793A")},t.getContext().getParameter(t.getContext().MAX_3D_TEXTURE_SIZE)<64)throw t.dispose(),Error("\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u630164\xB3 WebGL2\u4F53\u79EF\u7EB9\u7406");Tl++,t.setClearColor(13162716),t.outputColorSpace=At,t.shadowMap.enabled=!0,t.shadowMap.type=mo,t.domElement.setAttribute("aria-label","\u5F53\u524D\u7269\u6599\u4E0E\u8BBE\u5907\u7684\u4E09\u7EF4\u6559\u5B66\u573A\u666F\uFF1B\u53EF\u62D6\u52A8\u65CB\u8F6C\u6216\u4F7F\u7528\u89C6\u89D2\u6309\u94AE"),t.domElement.setAttribute("role","img"),t.domElement.tabIndex=0,i.replaceChildren(t.domElement);let n=new li,s=new Wt(42,1,.05,200);s.position.set(12,10,13);let r=new fl(s,t.domElement);r.target.set(0,1.6,0),r.enableDamping=!1,r.maxPolarAngle=Math.PI*.49,r.listenToKeyEvents(t.domElement),n.add(new Wr(15069951,8093809,1.5));let a=new Ys(16773336,2.4);a.position.set(5,12,8),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.left=-16,a.shadow.camera.right=16,a.shadow.camera.top=16,a.shadow.camera.bottom=-16,a.shadow.camera.near=.5,a.shadow.camera.far=55,a.shadow.bias=-8e-4,a.shadow.normalBias=.035,n.add(a);let o=new Ys(13953505,.65);o.position.set(-8,6,-6),n.add(o);let l=new Rn(16753483,0,12,2);n.add(l);let c=document.createElement("div");c.className="sc-visual-note",c.setAttribute("role","status"),Object.assign(c.style,uf,{left:"10px",bottom:"10px",maxWidth:"calc(100% - 20px)",zIndex:"3"}),i.append(c);let h=null,u=null,d=null,f="",x=!1,g=!1,m=!1,p=0,E=!0,_=[],b=[],P=0,y="overview",R="balanced",I=!1,M=!1,S=!0,D=!1,N=0,G=0,k={createdGeometries:0,disposedGeometries:0,createdMaterials:0,disposedMaterials:0,createdTextures:0,disposedTextures:0},K={createdGeometry(){k.createdGeometries++},disposedGeometry(){k.disposedGeometries++},createdMaterial(){k.createdMaterials++},disposedMaterial(){k.disposedMaterials++},createdTexture(){k.createdTextures++},disposedTexture(){k.disposedTextures++}},F=af(t,K),te;try{te=cf(t,K)}catch(z){throw F.dispose(),t.dispose(),Tl--,i.replaceChildren(),z}n.environment=te.texture,n.environmentIntensity=.85;function $(){return{...k,...F.stats(),...d?.renderStats?.()||{},environment:te.stats(),activeRenderTargets:g?0:3,geometries:t.info.memory.geometries,textures:t.info.memory.textures,frames:p,rendererCount:Tl,activeLoops:0,equipmentBuilds:P,sceneObjects:d?d.group.children.length:0,activeCamera:y,visualAdapter:h?.visualAdapter||"native",disposed:g,lastFrameMs:N,averageFrameMs:p?G/p:0,cutaway:I,pressureVisible:M}}function ae(){let z=$();for(let ee of["geometries","textures","frames","rendererCount","activeLoops","equipmentBuilds","createdGeometries","disposedGeometries"])i.dataset[ee]=String(z[ee]);i.dataset.quality=R,i.dataset.renderer=z.renderer,i.dataset.raySteps=String(z.raySteps),i.dataset.renderTargets=String(z.activeRenderTargets),i.dataset.visualAdapter=z.visualAdapter,i.dataset.cameraPreset=y,i.dataset.cameraPosition=JSON.stringify(s.position.toArray())}function fe(){if(!h||!u)return;if(!d||!d.group.visible){for(let q of _)q.hidden=!0;for(let q of b)q.hidden=!0;return}let z=i.clientWidth,ee=i.clientHeight;if(!z||!ee)return;let se=q=>{let O=gs(q).project(s);return{x:(O.x+1)*z/2,y:(1-O.y)*ee/2,z:O.z}},H=null;if(u.fireVisible&&h.equipment.anchors.poolCenter){let q=h.equipment.anchors.poolCenter,O=h.pool.radiusM,X=O*3.9,Z=[];for(let[Q,w]of[[0,O*.9],[X*.55,O*.48],[X,O*.05]])for(let v of[-w,w])for(let L of[-w,w])Z.push(se({x:q.x+v,y:q.y+L,z:q.z+.065+Q}));Z.every(Q=>Q.z>-1&&Q.z<1)&&(H={x:Math.max(8,Math.min(...Z.map(Q=>Q.x))-8),y:Math.max(8,Math.min(...Z.map(Q=>Q.y))-8),right:Math.min(z-8,Math.max(...Z.map(Q=>Q.x))+8),bottom:Math.min(ee-65,Math.max(...Z.map(Q=>Q.y))+8)})}let T=[],B=(q,O,X=0)=>q.x<O.right+X&&q.right>O.x-X&&q.y<O.bottom+X&&q.bottom>O.y-X,j=d.labels.map((q,O)=>({d:q,i:O})).filter(({d:q})=>hf.has(q.key)||q.important).map(({i:q})=>q).slice(0,3);for(let q=0;q<_.length;q++){let O=d.labels[q],X=_[q],Z=b[q];X.textContent!==O.text&&(X.textContent=O.text);let Q=E&&ih(O,u)&&(D||j.includes(q))&&(!O.show||O.show==="leak"&&u.leakVisible||O.show==="pool"&&u.poolVisible||O.show==="cloud"&&u.cloudGrowth>0||O.show==="fire"&&u.fireIntensity>0||O.show==="vent"&&u.ventIntensity>0),w=se(O.point);if(X.hidden=!Q||w.z>1||w.z<-1,Z.hidden=!0,X.hidden)continue;let v=Math.min(X.offsetWidth,200),L=X.offsetHeight,J=Me=>Math.max(8,Math.min(z-v-8,Me)),oe=Me=>Math.max(8,Math.min(ee-65-L,Me)),Y=J(w.x),be=oe(w.y-13),ge=(Me,ue)=>({x:Me,y:ue,right:Me+v,bottom:ue+L}),Pe=ge(Y,be);if(H&&(B(Pe,H)||T.some(Me=>B(Pe,Me,5)))){let Me=[],ue=[8,ee-65-L];for(let pe=-4;pe<=4;pe++)ue.push(be+pe*(L+6));for(let pe of[H.right+10,H.x-v-10,Y,8,z-v-8])for(let Be of ue){let Oe=ge(J(pe),oe(Be)),Ae=(B(Oe,H,4)?1e6:0)+T.filter(U=>B(Oe,U,5)).length*1e5,qe=pe===Y?80:0;Me.push({box:Oe,score:Ae+qe+Math.hypot(Oe.x-Y,Oe.y-be)})}Me.sort((pe,Be)=>pe.score-Be.score),Pe=Me[0].box}if(T.push(Pe),X.style.left=`${Pe.x}px`,X.style.top=`${Pe.y}px`,Math.hypot(Pe.x-Y,Pe.y-be)>8){let Me=Math.max(Pe.x,Math.min(Pe.right,w.x)),ue=Math.max(Pe.y,Math.min(Pe.bottom,w.y)),pe=Me-w.x,Be=ue-w.y;Object.assign(Z.style,{left:`${w.x}px`,top:`${w.y}px`,width:`${Math.hypot(pe,Be)}px`,transform:`rotate(${Math.atan2(Be,pe)}rad)`}),Z.hidden=!1}}}function he(){if(g||m)return;let z=performance.now();try{h?.visualAdapter==="kimi-four"&&d?.group.visible?F.renderSupplier(n,s,d):F.render(n,s,d?.group.visible?h:null,u,{pressure:M})}catch(ee){m=!0,queueMicrotask(()=>e(`\u4F53\u79EF\u6E32\u67D3\u4E0D\u53EF\u7528\uFF0C\u5DF2\u6062\u590D2D\uFF1A${ee.message}`));return}N=performance.now()-z,G+=N,p++,fe(),ae()}function Te(){if(g)return;let z=i.clientWidth,ee=i.clientHeight;if(!z||!ee)return;t.setPixelRatio(Math.min(window.devicePixelRatio||1,z<680?1:xs[R].dpr)),t.setSize(z,ee,!1);let se=t.getDrawingBufferSize(new ce);F.resize(se.x,se.y),s.aspect=z/ee,s.updateProjectionMatrix(),he()}function ze(z="overview"){if(!h||g)return!1;let ee=z,{geometry:se,anchors:H,containment:T}=h.equipment,B=H.tank,j=Math.max(T.lengthM,T.widthM,se.heightM*1.6),q={x:B.x,y:B.y,z:B.z+se.heightM*.35},O;if(s.up.set(0,1,0),z==="tank")q.z=B.z+se.heightM*.5,O={x:B.x+se.diameterM*1.7,y:B.y-se.diameterM*1.9,z:B.z+se.heightM*1.3};else if(z==="leak"||z==="pool"){let X=z==="leak"?H.leak||h.process?.nozzle?.position:H.poolCenter||h.process?.cloud?.center||h.process?.nozzle?.position;if(!X)return!1;if(q={...X},z==="pool"){let Z=Math.max(3,h.pool.radiusM*3.9);q.z+=Z*.42,O={x:X.x+Z*1.1,y:X.y-Z*1.45,z:X.z+Z*1.38}}else O={x:X.x+3.1,y:X.y-4,z:X.z+2.5}}else z==="top"?(q={...B,z:B.z+.2},O={x:B.x+.001,y:B.y-.001,z:B.z+j*1.4},s.up.set(0,0,-1)):(z="overview",O={x:B.x+j*.8,y:B.y-j*.95,z:B.z+j*.72});if(h.sceneId!=="pool-fire"&&h.process){let X=h.process,Z=X.domain?.min,Q=X.domain?.max,w=Z&&Q?{x:(Z.x+Q.x)/2,y:(Z.y+Q.y)/2,z:(Z.z+Q.z)/2}:B,v=Z&&Q?Math.max(Q.x-Z.x,Q.y-Z.y,(Q.z-Z.z)*1.4):j;if(z==="overview"&&(q={...w,z:Math.max(1,w.z*.7)},O={x:w.x+v*.78,y:w.y-v*.88,z:Math.max(6,v*.65)}),z==="leak"||z==="pool"){let L=z==="leak"?X.nozzle?.position:X.cloud?.center||X.nozzle?.position;if(L){q={...L};let J=z==="pool"?Math.max(5,v*.48):4;O={x:L.x+J,y:L.y-J*1.2,z:L.z+J*.65}}if(z==="pool"&&h.sceneId==="jet-fire"&&X.nozzle){let J=X.nozzle,oe=J.direction,Y=X.jetLengthM||6.2;q={x:J.position.x+oe.x*Y*.5,y:J.position.y+oe.y*Y*.5,z:J.position.z+oe.z*Y*.5+.35},O={x:q.x-oe.y*7.3,y:q.y+oe.x*7.3,z:q.z+.45}}}z==="top"&&(q={...w,z:.5},O={x:w.x+.001,y:w.y-.001,z:v*1.45})}if(h.visualAdapter==="kimi-m01"){let X=se.diameterM/4,Z=se.heightM/4,Q=([oe,Y,be])=>({x:oe,y:-be,z:Y}),w=gs(H.leak),v=gs(H.poolCenter),L={overview:{eye:[11.8*X,8*Z,14.8*X],target:[0,2.2*Z,.65*X]},tank:{eye:[5.5*X,4.5*Z,6*X],target:[0,2.4*Z,0]},leak:{eye:[w.x+3.35*X,w.y+1.83*Z,w.z+3.07*X],target:[w.x,w.y+.1*Z,w.z-.23*X]},pool:{eye:[v.x+3.6*X,v.y+3.465*Z,v.z+3.4*X],target:[v.x,v.y+1.315*Z,v.z-.05*X]},top:{eye:[.01,Math.max(T.lengthM,T.widthM)*1.55,.9*X],target:[0,0,.85*X]}},J=L[z]||L.overview;O=Q(J.eye),q=Q(J.target),s.up.set(0,1,0)}if(h.visualAdapter==="kimi-four"){z=ee;let X=ha(h.sceneId),Z={tank:"leak",pool:h.sceneId==="confined-deflagration"?"vent":"side"},Q=z==="back"?{position:X.cameras.overview.position.map((v,L)=>L===1?v:-v),target:X.cameras.overview.target}:X.cameras.overview,w=X.cameras[z]||X.cameras[Z[z]]||Q;O=cr(w.position),q=cr(w.target),s.up.set(0,1,0)}return r.target.copy(gs(q)),s.position.copy(gs(O)),r.update(),y=z,he(),!0}function nt(){for(let z of _)z.remove();for(let z of b)z.remove();_=[],b=[],d?.dispose(),d=null,t.renderLists.dispose()}function je(z,ee){if(g)return;if(h=z,u=ee,i.dataset.sceneId=h?.sceneId||"unspecified",i.dataset.materialId=h?.material?.id||"unconfirmed",!h||!Zd.includes(h.sceneId)||!h.support?.canPlayDetailedStoryboard){d&&(d.group.visible=!1);for(let q of _)q.hidden=!0;for(let q of b)q.hidden=!0;c.textContent="\u5F53\u524D\u4E3A\u72EC\u7ACB\u673A\u5236\u6559\u5B66\uFF0C\u8BE6\u7EC6 3D \u5C1A\u672A\u63D0\u4F9B\uFF1B\u8BF7\u4F7F\u7528 2D \u89C6\u56FE\u3002",he();return}let se=JSON.stringify({geometry:h.equipment.geometry,visualAdapter:h.visualAdapter||"native",anchors:h.equipment.anchors,containment:h.equipment.containment,poolRadius:h.pool.radiusM,geometryKind:h.process?.geometryKind,process:h.process&&{nozzle:h.process.nozzle,enclosure:h.process.enclosure,domain:h.process.domain,congestion:h.process.congestion}});if(se!==f){nt(),f=se,d=Yd(h,K),n.add(d.group),P++,_=d.labels.map(O=>{let X=document.createElement("span");X.className="sc-visual-leader",X.setAttribute("aria-hidden","true"),X.hidden=!0,Object.assign(X.style,{position:"absolute",height:"1px",background:"rgba(59,99,86,.52)",pointerEvents:"none",transformOrigin:"0 50%",zIndex:"1"});let Z=document.createElement("span");return Z.className="sc-visual-label",Z.textContent=O.text,Object.assign(Z.style,uf,{maxWidth:"190px",zIndex:"2"}),i.append(X,Z),b.push(X),Z});let q=Math.max(h.equipment.containment.lengthM,h.equipment.containment.widthM,h.equipment.geometry.heightM*1.5);r.minDistance=Math.max(.8,h.equipment.geometry.diameterM*.6),r.maxDistance=q*4,s.near=Math.max(.02,q/2e3),s.far=Math.max(150,q*12),s.updateProjectionMatrix()}d.group.visible=!0,d.update(h,u,{cutaway:I,pressure:M,cloud:S,quality:R});let H=h.sceneId==="pool-fire"?h.equipment.anchors.poolCenter:h.process?.nozzle?.position;H&&l.position.copy(gs({...H,z:H.z+1})),l.color.set(h.material.id==="methanol"?7518463:16752723),l.intensity=h.visualAdapter==="kimi-four"?0:(u.fireIntensity??(u.fireVisible?1:0))*(h.material.id==="methanol"?h.visual.mode==="natural"?.15:.8:2.4),typeof h.visual.labelsVisible=="boolean"&&(E=h.visual.labelsVisible);let T=h.visual.mode==="natural"?"\u81EA\u7136\u5916\u89C2\u793A\u610F\uFF0C\u975E\u5B9E\u6D4B\u5F71\u50CF":"\u4E3A\u4FBF\u4E8E\u6559\u5B66\u5DF2\u589E\u5F3A\u8F6E\u5ED3\uFF0C\u4E0D\u4EE3\u8868\u771F\u5B9E\u76EE\u89C6\u6548\u679C",B=h.material.composition!=="pure"?"\uFF1B\u7EC4\u5206\u672A\u786E\u8BA4\uFF0C\u5F53\u524D\u4E3A\u901A\u7528\u6559\u5B66\u6548\u679C":"",j=`${h.material.name} \xB7 \u5199\u5B9E\u6F14\u793A / \u975E\u9879\u76EE\u8BA1\u7B97 \xB7 ${T}${B}${M?" \xB7 \u538B\u529B\u4F20\u64AD\u793A\u610F\uFF08\u975E\u8D85\u538B\u7ED3\u679C\uFF09":""}${h.visualAdapterNote?" \xB7 "+h.visualAdapterNote:""}`;c.textContent!==j&&(c.textContent=j),i.dataset.sceneId=h.sceneId,i.dataset.materialId=h.material.id||"unconfirmed",i.dataset.visualMode=h.visual.mode,x?he():(x=!0,ze("overview"))}let re=()=>he(),le=()=>{y="free"};r.addEventListener("start",le),r.addEventListener("change",re);let _e=new ResizeObserver(Te);_e.observe(i);let Le=z=>{z.preventDefault(),m=!0,e("WebGL \u5DF2\u4E2D\u65AD\uFF0C\u5DF2\u6062\u590D 2D \u6559\u5B66\uFF1B\u4FEE\u6539\u3001\u4FDD\u5B58\u4E0E\u5BFC\u51FA\u4ECD\u53EF\u4F7F\u7528\u3002")};return t.domElement.addEventListener("webglcontextlost",Le),Te(),{update:je,setCamera:ze,reset(){return ze("overview")},setLabelsVisible(z){E=!!z,fe()},setLabelDetail(z){D=!!z,fe()},setQuality(z){if(!xs[z])throw Error("\u753B\u8D28\u6863\u65E0\u6548");R=z,F.setQuality(z),h&&je(h,u),Te()},setCutaway(z){I=!!z,h?je(h,u):he()},setCloudVisible(z){S=!!z,h?je(h,u):he()},setPressureVisible(z){M=!!z,h?je(h,u):he()},getCameraState(){return Ce()},setOrbitAngle(z,ee=23){let se=s.position.distanceTo(r.target),H=z*Math.PI/180,T=ee*Math.PI/180;s.up.set(0,1,0),s.position.copy(r.target).add(new C(Math.sin(H)*Math.cos(T),Math.sin(T),Math.cos(H)*Math.cos(T)).multiplyScalar(se)),r.update(),y="orbit",he()},exportFrame(z={}){if(g||m||!h||!d?.group.visible)return Promise.reject(Error("\u5F53\u524D3D\u573A\u666F\u4E0D\u53EF\u5BFC\u51FA"));let ee=structuredClone(h),se=structuredClone(u),H=s.clone(),T=structuredClone(d.labels),B=D,j=T.map((O,X)=>({d:O,i:X})).filter(({d:O})=>hf.has(O.key)||O.important).map(({i:O})=>O).slice(0,3),q={material:{id:ee.material.id,name:ee.material.name},scenario:{id:ee.sceneId,name:ee.scenario?.name||ee.sceneId},assisted:ee.visual.mode!=="natural",appVersion:uh,visualAdapter:ee.visualAdapter||"native",progress:se.progress,seed:se.seed??1,noiseTime:se.noiseTime,inputRevision:ee.inputRevision,quality:R,renderer:F.stats().renderer,camera:Ce(),cutaway:I,pressureAux:M,cloudAux:S,labelDetail:B};return lf({...z,metadata:q,capture(O,X){let Z=t.getSize(new ce),Q=t.getPixelRatio(),w=s.aspect,v=t.getRenderTarget();try{t.setPixelRatio(1),t.setSize(O,X,!1),s.aspect=O/X,s.updateProjectionMatrix(),F.resize(O,X,!0),ee.visualAdapter==="kimi-four"?F.renderSupplier(n,s,d):F.render(n,s,ee,se,{pressure:M});let L=document.createElement("canvas");return L.width=O,L.height=X,L.getContext("2d").drawImage(t.domElement,0,0),L}finally{t.setPixelRatio(Q),t.setSize(Z.x,Z.y,!1),s.aspect=w,s.updateProjectionMatrix();let L=t.getDrawingBufferSize(new ce);F.resize(L.x,L.y),t.setRenderTarget(v),he()}},labelSnapshot(O,X){return H.aspect=O/X,H.updateProjectionMatrix(),H.updateMatrixWorld(),T.map((Z,Q)=>{let w=gs(Z.point).project(H);return{text:Z.text,x:(w.x+1)*O/2,y:(1-w.y)*X/2,visible:(B||j.includes(Q))&&ih(Z,se)&&w.z>-1&&w.z<1}})}})},stats:$,dispose(){g||(g=!0,_e.disconnect(),r.removeEventListener("change",re),r.removeEventListener("start",le),r.dispose(),t.domElement.removeEventListener("webglcontextlost",Le),nt(),n.clear(),a.shadow.map?.dispose(),a.shadow.mapPass?.dispose(),F.dispose(),te.dispose(),t.dispose(),Tl--,i.replaceChildren(),ae())}};function Ce(){return{projection:"perspective",position:{x:s.position.x,y:-s.position.z,z:s.position.y},target:{x:r.target.x,y:-r.target.z,z:r.target.y},fov:s.fov,aspect:s.aspect,near:s.near,far:s.far,preset:y}}}export{kb as create3d};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
