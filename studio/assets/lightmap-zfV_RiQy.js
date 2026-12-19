const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-BMAf691z.js","assets/preload-helper-Cq7TrTeO.js","assets/collab-BsuBbZBx.js","assets/auth-Z9zek4SX.js","assets/auth-C4XUTxoN.css","assets/studio-DI0ptAZr.js","assets/browser-B__EgX8K.js","assets/shootdays-C8k-cG6c.js","assets/gear-BPp8Ykaq.js","assets/sunplace-BYJyirTo.js","assets/view3d-g6grKjIn.js"])))=>i.map(i=>d[i]);
import{_ as Os}from"./preload-helper-Cq7TrTeO.js";import{c as Df}from"./collab-BsuBbZBx.js";import{I as Kt,e as _e,v as go,a as Sn,t as _n,m as _o}from"./auth-Z9zek4SX.js";import{b as Nf,n as Ku,m as Ff}from"./studio-DI0ptAZr.js";import{m as Ji,f as Yu,a as Uf,s as dl,b as Of,c as $s,S as Qc,l as kf,d as Zr,g as en,e as pi,h as xo,O as Zu,A as Jr,F as ed,P as Bf,C as jr,i as td,j as zf,k as $f,N as nd,n as Hf,o as Gf,p as id,M as Vf}from"./gear-BPp8Ykaq.js";import{rumo as vo,fromMin as Qr,bearingOfRot as sd,sunVsCamera as Wf,windowHours as qf,windowPatch as rd,timeForScene as ad,dayInfo as Mo,SKIES as yo,toMin as od,UNDER as ea,placeInfo as ld,sunPos as Xf,zonedToUtc as Kf,sunCct as Yf,sunLux as Zf,sunTravelRot as Jf,rotOfBearing as So,tiles as jf}from"./sunplace-BYJyirTo.js";const Wa=i=>i*Math.PI/180,Tr=1.75,Qf={parede:2.6,porta:2.1,janela:2.6,mesa:.75,sofa:.85,cama:.55,cadeira:.9,balcao:1.05,carro:1.45,barco:1.2},Ju=i=>[{x:i.x,y:i.y},...i.path||[]],rc=i=>{const e=Ju(i);let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t};function ep(i,e){var r;if(!((r=i.path)!=null&&r.length)||e<=0)return i;const t=Ju(i),n=rc(i);if(!n)return i;let s=Math.min(1,e)*n;for(let a=1;a<t.length;a++){const o=t[a-1],c=t[a],l=Math.hypot(c.x-o.x,c.y-o.y);if(s<=l||a===t.length-1){const u=l?Math.min(1,s/l):1,h={...i,x:o.x+(c.x-o.x)*u,y:o.y+(c.y-o.y)*u};return i.kind==="person"&&l&&(h.rot=Math.atan2(c.y-o.y,c.x-o.x)*180/Math.PI),h}s-=l}return i}const cd={person:{slow:.7,normal:1.2,fast:2.2},camera:{slow:.5,normal:.9,fast:1.6}},tp={slow:"Devagar",normal:"Normal",fast:"Depressa"},np=i=>Math.max(.3,rc(i)/(cd[i.kind==="camera"?"camera":"person"][i.speed]||cd[i.kind==="camera"?"camera":"person"].normal));function Mr(i){const e=i.filter(s=>{var r;return(r=s.path)==null?void 0:r.length}),t=new Map,n=(s,r)=>{var h;if(t.has(s.id))return t.get(s.id);const a=np(s);if(r.has(s.id))return{start:0,dur:a,end:a};r.add(s.id);const o=((h=s.after)==null?void 0:h.id)&&e.find(f=>f.id===s.after.id);let c=0;if(o){const f=n(o,r);c=s.after.how==="start"?f.start:f.end}const l=c+Math.max(0,+s.wait||0),u={start:l,dur:a,end:l+a};return t.set(s.id,u),u};return e.forEach(s=>n(s,new Set)),{map:t,total:Math.max(0,...[...t.values()].map(s=>s.end))}}function ta(i,e,t=Mr(i)){const n=i.map(s=>{const r=t.map.get(s.id);return!r||e<=r.start?s:ep(s,e>=r.end?1:(e-r.start)/r.dur)});return n.map(s=>{if(s.kind!=="camera"||!s.aim)return s;const r=n.find(a=>a.id===s.aim);return!r||r.x===s.x&&r.y===s.y?s:{...s,rot:Math.atan2(r.y-s.y,r.x-s.x)*180/Math.PI}})}function ul(i,e,t={}){var u,h;const n=e(i.gear_id),s=e(i.lens_id),r=+((u=n==null?void 0:n.specs)==null?void 0:u.sensor_w)||t[i.sensor]||24.89,a=+((h=s==null?void 0:s.specs)==null?void 0:h.squeeze)||1,o=+i.focal||35,c=a>1?2.39:16/9,l=r*a/(2*o);return{sw:r,sq:a,f:o,aspect:c,th:l,tv:l/c,hfov:2*Math.atan(l)*180/Math.PI}}function ip(i,e){const t=Wa(i.rot||0),n=Wa(+i.tilt||0);return{cx:i.x,cy:i.y,hc:i.height==null||i.height===""?1.5:+i.height,fx:Math.cos(t),fy:Math.sin(t),rx:-Math.sin(t),ry:Math.cos(t),ct:Math.cos(n),st:Math.sin(n),...e}}const Xi=(i,e,t,n)=>{const s=e-i.cx,r=t-i.cy,a=n-i.hc,o=s*i.fx+r*i.fy;return{lat:s*i.rx+r*i.ry,d:o*i.ct+a*i.st,up:-o*i.st+a*i.ct}},Dn=.15,ks=(i,e,t,n)=>({x:e/2+n.lat/n.d/i.th*(e/2),y:t/2-n.up/n.d/i.tv*(t/2)});function sp(i){const e=[];for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length],r=n.d>=Dn,a=s.d>=Dn;if(r&&e.push(n),r!==a){const o=(Dn-n.d)/(s.d-n.d);e.push({lat:n.lat+(s.lat-n.lat)*o,up:n.up+(s.up-n.up)*o,d:Dn})}}return e}const dd=i=>i.map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`).join(" "),bo=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function rp(i,e,t,n){const s=n.ph||Tr,r=s/Tr,a=h=>ks(i,e,t,Xi(i,n.x,n.y,h)).y,o=a(s+.03),c=a(0);let l=0;if(c>t){let h=0,f=s;for(let p=0;p<24;p++){const _=(h+f)/2;a(_)>t?h=_:f=_}l=f/r}const u=(c-o)/t;return l<=.05?u<.3?"Plano geral":"Plano de conjunto":l<.75?"Plano americano":l<1.08?"Plano médio":l<1.36?"Plano próximo":l<1.55||o>=0?"Grande plano":"Muito grande plano"}function ud(i,e,{G:t,sensors:n,labels:s={},W:r=380,srcs:a=null}={}){var O,re;const o=ul(i,t,n),c=ip(i,o),l=Math.round(r/o.aspect),u=[],h=[],f=14,p=Math.floor(c.cx-f),_=Math.ceil(c.cx+f),y=Math.floor(c.cy-f),m=Math.ceil(c.cy+f),g=(H,j,me,K)=>{let ae=Xi(c,H,j,0),le=Xi(c,me,K,0);if(ae.d<Dn&&le.d<Dn)return;if(ae.d<Dn){const ne=(Dn-ae.d)/(le.d-ae.d);ae={lat:ae.lat+(le.lat-ae.lat)*ne,up:ae.up+(le.up-ae.up)*ne,d:Dn}}if(le.d<Dn){const ne=(Dn-le.d)/(ae.d-le.d);le={lat:le.lat+(ae.lat-le.lat)*ne,up:le.up+(ae.up-le.up)*ne,d:Dn}}const we=ks(c,r,l,ae),Be=ks(c,r,l,le);h.push(`<line x1="${we.x.toFixed(1)}" y1="${we.y.toFixed(1)}" x2="${Be.x.toFixed(1)}" y2="${Be.y.toFixed(1)}"/>`)};for(let H=p;H<=_;H++)g(H,y,H,m);for(let H=y;H<=m;H++)g(p,H,_,H);const S=l/2+Math.tan(Wa(+i.tilt||0))/c.tv*(l/2),D={x:c.cx,y:c.cy};for(const H of e){if(H.kind!=="set")continue;const j=+H.w||1,me=+H.h||.2,K=Qf[H.piece]??1,ae=Wa(H.rot||0),le=Math.cos(ae),we=Math.sin(ae),Be=($e,Je)=>({x:H.x+$e*le-Je*we,y:H.y+$e*we+Je*le}),ne=[Be(-j/2,-me/2),Be(j/2,-me/2),Be(j/2,me/2),Be(-j/2,me/2)],Le=[];for(let $e=0;$e<4;$e++){const Je=ne[$e],ct=ne[($e+1)%4],nt=(Je.x+ct.x)/2,Vt=(Je.y+ct.y)/2,Lt=ct.y-Je.y,Yt=-(ct.x-Je.x);Lt*(D.x-nt)+Yt*(D.y-Vt)>0&&Le.push({poly:[[Je.x,Je.y,0],[ct.x,ct.y,0],[ct.x,ct.y,K],[Je.x,Je.y,K]],shade:.75+.25*Math.abs(Lt/(Math.hypot(Lt,Yt)||1))})}c.hc>K&&Le.push({poly:ne.map($e=>[$e.x,$e.y,K]),shade:1.15});const Ne=H.piece==="janela",Ge=H.piece==="porta",Ae=Ne?[120,165,235]:Ge?[92,80,70]:H.piece==="parede"?[74,74,86]:[88,86,104],et=Le.map($e=>{const Je=sp($e.poly.map(([Lt,Yt,Ft])=>Xi(c,Lt,Yt,Ft)));if(Je.length<3)return"";const[ct,nt,Vt]=Ae.map(Lt=>Math.min(255,Math.round(Lt*$e.shade)));return`<polygon points="${dd(Je.map(Lt=>ks(c,r,l,Lt)))}" fill="rgb(${ct},${nt},${Vt})" fill-opacity="${Ne?.55:1}" stroke="rgba(0,0,0,.35)" stroke-width="0.6"/>`}).join(""),Nt=Xi(c,H.x,H.y,K/2).d;et&&u.push({d:Nt,svg:et})}const b=[[-.14,0],[-.17,.92],[-.23,1.42],[-.06,1.52],[.06,1.52],[.23,1.42],[.17,.92],[.14,0]],C=[],E=[];for(const H of e){if(H.kind!=="person")continue;const j=(H.ph||Tr)/Tr,me=.6+.4*j,K=Xi(c,H.x,H.y,Tr*j*.6);if(K.d<Dn+.2)continue;const ae=(Je,ct)=>{const nt=Xi(c,H.x+Je*me*c.rx,H.y+Je*me*c.ry,ct*j);return nt.d<Dn?null:ks(c,r,l,nt)},le=b.map(([Je,ct])=>ae(Je,ct));if(le.some(Je=>!Je))continue;const we=ae(0,1.64),Be=ae(.11,1.64),ne=ae(0,1.77);if(!we||!Be||!ne)continue;const Le=Math.abs(Be.x-we.x),Ne=Math.abs(ne.y-we.y),Ge=Math.min(...le.map(Je=>Je.x)),et=Math.max(...le.map(Je=>Je.x))>0&&Ge<r&&le[0].y>0&&ne.y<l,Nt=Math.max(.55,1-K.d/30),$e=H.name||"Pessoa";et&&(C.push($e),E.push({it:H,cx:Math.abs(we.x-r/2),d:K.d})),u.push({d:K.d,svg:`<g opacity="${Nt.toFixed(2)}"><polygon points="${dd(le)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/><ellipse cx="${we.x.toFixed(1)}" cy="${we.y.toFixed(1)}" rx="${Le.toFixed(1)}" ry="${Ne.toFixed(1)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/>${Ne>4?`<text x="${we.x.toFixed(1)}" y="${(ne.y-4).toFixed(1)}" text-anchor="middle" font-size="${Math.max(9,Math.min(14,Ne*.9)).toFixed(0)}" fill="#fff" font-weight="600" font-family="Archivo, sans-serif">${bo($e)}</text>`:""}</g>`})}const v=[],w=[],k=[];for(const H of e){if(H.kind!=="light"&&H.kind!=="camera"&&H.kind!=="stand"||H.id===i.id)continue;const j=H.height==null||H.height===""?H.kind==="camera"?1.5:2.2:+H.height,me=Xi(c,H.x,H.y,j);if(me.d<Dn+.1)continue;const K=ks(c,r,l,me);if(!(K.x>-6&&K.x<r+6&&K.y>-6&&K.y<l+6)||H.kind==="stand")continue;const le=s[H.id]||(H.kind==="light"?"Luz":"Câmara"),we=Math.max(3,Math.min(16,40/me.d));H.kind==="light"?(v.push(le),w.push(H.id)):k.push(le);const Be=(O=a==null?void 0:a[H.id])==null?void 0:O.shape,ne=r/2/(c.th*me.d),Le=Be&&Be.w*ne>3?Be.circ||Be.sphere?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Math.max(2,Be.w/2*ne).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<rect x="${(K.x-Be.w/2*ne).toFixed(1)}" y="${(K.y-Be.h/2*ne).toFixed(1)}" width="${(Be.w*ne).toFixed(1)}" height="${(Be.h*ne).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${(we*.6).toFixed(1)}" fill="#fff6d8"/>`,Ne=Math.max(we*2.2,Be?Be.w/2*ne*1.6:0);u.push({d:me.d,svg:H.kind==="light"?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Ne.toFixed(1)}" fill="url(#cvglow)"/>${Le}<text x="${K.x.toFixed(1)}" y="${(K.y-we-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFD27A" font-family="Archivo, sans-serif">${bo(le)}</text>`:`<rect x="${(K.x-we).toFixed(1)}" y="${(K.y-we*.6).toFixed(1)}" width="${(we*2).toFixed(1)}" height="${(we*1.2).toFixed(1)}" rx="2" fill="#1E2AD4" stroke="#fff" stroke-width="0.8"/><text x="${K.x.toFixed(1)}" y="${(K.y-we-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9DB0FF" font-family="Archivo, sans-serif">${bo(le)}</text>`})}u.sort((H,j)=>j.d-H.d),E.sort((H,j)=>H.cx-j.cx||H.d-j.d);const U=((re=E[0])==null?void 0:re.it)||null,$=U?rp(c,r,l,U):"",G=Math.max(0,Math.min(l,S));return{svg:`<svg viewBox="0 0 ${r} ${l}" width="${r}" height="${l}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista da câmara">
    <defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#1b1e2b"/></linearGradient>
    <radialGradient id="cvglow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>
    <rect width="${r}" height="${G.toFixed(1)}" fill="url(#cvsky)"/><rect y="${G.toFixed(1)}" width="${r}" height="${(l-G).toFixed(1)}" fill="#24242e"/>
    <g stroke="rgba(255,255,255,.07)" stroke-width="0.8">${h.join("")}</g>
    ${S>0&&S<l?`<line x1="0" y1="${S.toFixed(1)}" x2="${r}" y2="${S.toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-width="0.8" stroke-dasharray="4 4"/>`:""}
    ${u.map(H=>H.svg).join("")}
    <g stroke="rgba(255,255,255,.22)" stroke-width="0.6" fill="none"><line x1="${r/3}" y1="0" x2="${r/3}" y2="${l}"/><line x1="${2*r/3}" y1="0" x2="${2*r/3}" y2="${l}"/><line x1="0" y1="${l/3}" x2="${r}" y2="${l/3}"/><line x1="0" y1="${2*l/3}" x2="${r}" y2="${2*l/3}"/></g>
  </svg>`,W:r,H:l,framing:$,subject:(U==null?void 0:U.name)||"",subjectId:(U==null?void 0:U.id)||null,inFrame:C,lights:v,lightIds:w,cams:k,li:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ac="187",Jy={ROTATE:0,DOLLY:1,PAN:2},jy={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ap=0,hd=1,op=2,Ua=1,lp=2,yr=3,es=0,On=1,_i=2,Gs=0,wr=1,fd=2,pd=3,md=4,cp=5,Bs=100,dp=101,up=102,hp=103,fp=104,pp=200,mp=201,gp=202,_p=203,ju=204,Qu=205,xp=206,vp=207,Mp=208,yp=209,Sp=210,bp=211,Ep=212,Tp=213,wp=214,hl=0,fl=1,pl=2,Cr=3,ml=4,gl=5,_l=6,xl=7,eh=0,Ap=1,Rp=2,Fi=0,th=1,nh=2,ih=3,sh=4,rh=5,ah=6,oh=7,gd="attached",Cp="detached",lh=300,Ys=301,Lr=302,Eo=303,To=304,Zs=1e3,xi=1001,qa=1002,hn=1003,ch=1004,Sr=1005,En=1006,Oa=1007,vi=1008,Qy=1008,Hn=1009,dh=1010,uh=1011,Pr=1012,oc=1013,yi=1014,Zn=1015,Si=1016,lc=1017,cc=1018,Js=1020,hh=35902,fh=35899,ph=1021,mh=1022,ii=1023,ts=1026,Qi=1027,dc=1028,uc=1029,fs=1030,hc=1031,fc=1033,ka=33776,Ba=33777,za=33778,$a=33779,vl=35840,Ml=35841,yl=35842,Sl=35843,bl=36196,El=37492,Tl=37496,wl=37488,Al=37489,Xa=37490,Rl=37491,Cl=37808,Ll=37809,Pl=37810,Il=37811,Dl=37812,Nl=37813,Fl=37814,Ul=37815,Ol=37816,kl=37817,Bl=37818,zl=37819,$l=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,ql=36283,Xl=36284,Ka=36285,Kl=36286,eS=2201,Ir=2300,Dr=2301,wo=2302,_d=2303,xd=2400,vd=2401,Md=2402,Lp=2500,Pp=0,gh=1,Yl=2,Ip=3200,Zl=0,Dp=1,ji="",bn="srgb",Gn="srgb-linear",Ya="linear",Ut="srgb",Ao=7680,Np=519,Fp=512,Up=513,Op=514,_h=515,kp=516,Bp=517,xh=518,vh=519,Mh=35044,yd="300 es",si=2e3,Nr=2001;function zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){const i=Fr("canvas");return i.style.display="block",i}const Sd={};function Za(...i){const e="THREE."+i.shift();console.log(e,...i)}function yh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=yh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=yh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vs(...i){const e=i.join(" ");e in Sd||(Sd[e]=!0,Ze(...i))}function Gp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Vp={[hl]:hl,[pl]:_l,[ml]:ml,[Cr]:gl,[fl]:fl,[_l]:pl,[xl]:xl,[gl]:Cr};class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bd=1234567;const Ws=Math.PI/180,js=180/Math.PI;function bi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function pc(i,e){return(i%e+e)%e}function Wp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function Xp(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function Kp(i,e=1){return e-Math.abs(pc(i,e*2)-e)}function Yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jp(i,e){return i+Math.random()*(e-i)}function Qp(i){return i*(.5-Math.random())}function em(i){i!==void 0&&(bd=i);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tm(i){return i*Ws}function nm(i){return i*js}function im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*u,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function so(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mc(i,e){if(e.constructor===Float32Array)return i;const t=so(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gc(i,e){if(e.constructor===Float32Array)return i;const t=so(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const am={DEG2RAD:Ws,RAD2DEG:js,generateUUID:bi,clamp:lt,euclideanModulo:pc,mapLinear:Wp,inverseLerp:qp,lerp:Ar,damp:Xp,pingpong:Kp,smoothstep:Yp,smootherstep:Zp,randInt:Jp,randFloat:jp,randFloatSpread:Qp,seededRandom:em,degToRad:tm,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:Sh,setQuaternionFromProperEuler:rm,normalize:gc,denormalize:mc},Dc=class Dc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dc.prototype.isVector2=!0;let gt=Dc;class Oi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(h!==y||c!==f||l!==p||u!==_){let m=c*f+l*p+u*_+h*y;m<0&&(f=-f,p=-p,_=-_,y=-y,m=-m);let g=1-o;if(m<.9995){const S=Math.acos(m),D=Math.sin(S);g=Math.sin(g*S)/D,o=Math.sin(o*S)/D,c=c*g+f*o,l=l*g+p*o,u=u*g+_*o,h=h*g+y*o}else{c=c*g+f*o,l=l*g+p*o,u=u*g+_*o,h=h*g+y*o;const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*h+c*p-l*f,e[t+1]=c*_+u*f+l*h-o*p,e[t+2]=l*_+u*p+o*f-c*h,e[t+3]=u*_-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h-f*p*_;break;case"YXZ":this._x=f*u*h+l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h+f*p*_;break;case"ZXY":this._x=f*u*h-l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h-f*p*_;break;case"ZYX":this._x=f*u*h-l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h+f*p*_;break;case"YZX":this._x=f*u*h+l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h-f*p*_;break;case"XZY":this._x=f*u*h-l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h+f*p*_;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Nc=class Nc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nc.prototype.isVector3=!0;let q=Nc;const Ro=new q,Ed=new Oi,Fc=class Fc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],_=n[8],y=s[0],m=s[3],g=s[6],S=s[1],D=s[4],b=s[7],C=s[2],E=s[5],v=s[8];return r[0]=a*y+o*S+c*C,r[3]=a*m+o*D+c*E,r[6]=a*g+o*b+c*v,r[1]=l*y+u*S+h*C,r[4]=l*m+u*D+h*E,r[7]=l*g+u*b+h*v,r[2]=f*y+p*S+_*C,r[5]=f*m+p*D+_*E,r[8]=f*g+p*b+_*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,_=t*h+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fc.prototype.isMatrix3=!0;let ht=Fc;const Co=new ht,Td=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){const i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Ya,toXYZ:Td,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Td,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}const Et=om();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class lm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Fr("canvas")),xs.width=e.width,xs.height=e.height;const s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cm=0;class _c{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let dm=0;const Po=new q;class Mn extends is{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,n=xi,s=xi,r=En,a=vi,o=ii,c=Hn,l=Mn.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=bi(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=lh;Mn.DEFAULT_ANISOTROPY=1;const Uc=class Uc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],_=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(l+1)/2,b=(p+1)/2,C=(g+1)/2,E=(u+f)/4,v=(h+y)/4,w=(_+m)/4;return D>b&&D>C?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=E/n,r=v/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;let zt=Uc;class um extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new _c(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends um{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xc extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tS extends ri{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new xc(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class hm extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const io=class io{constructor(e,t,n,s,r,a,o,c,l,u,h,f,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,p,_,y,m)}set(e,t,n,s,r,a,o,c,l,u,h,f,p,_,y,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new io().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*h,_=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+_*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=_+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*h,_=l*u,y=l*h;t[0]=f+y*o,t[4]=_*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*h,_=l*u,y=l*h;t[0]=f-y*o,t[4]=-a*h,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*h,_=o*u,y=o*h;t[0]=c*u,t[4]=_*l-p,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,_=o*c,y=o*l;t[0]=c*u,t[4]=y-f*h,t[8]=_*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+_,t[10]=f-y*h}else if(e.order==="XZY"){const f=a*c,p=a*l,_=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=a*u,t[9]=p*h-_,t[2]=_*h-p,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,pm)}lookAt(e,t,n){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),$i.crossVectors(n,Bn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),$i.crossVectors(n,Bn)),$i.normalize(),na.crossVectors(Bn,$i),s[0]=$i.x,s[4]=na.x,s[8]=Bn.x,s[1]=$i.y,s[5]=na.y,s[9]=Bn.y,s[2]=$i.z,s[6]=na.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],_=n[2],y=n[6],m=n[10],g=n[14],S=n[3],D=n[7],b=n[11],C=n[15],E=s[0],v=s[4],w=s[8],k=s[12],U=s[1],$=s[5],G=s[9],te=s[13],O=s[2],re=s[6],H=s[10],j=s[14],me=s[3],K=s[7],ae=s[11],le=s[15];return r[0]=a*E+o*U+c*O+l*me,r[4]=a*v+o*$+c*re+l*K,r[8]=a*w+o*G+c*H+l*ae,r[12]=a*k+o*te+c*j+l*le,r[1]=u*E+h*U+f*O+p*me,r[5]=u*v+h*$+f*re+p*K,r[9]=u*w+h*G+f*H+p*ae,r[13]=u*k+h*te+f*j+p*le,r[2]=_*E+y*U+m*O+g*me,r[6]=_*v+y*$+m*re+g*K,r[10]=_*w+y*G+m*H+g*ae,r[14]=_*k+y*te+m*j+g*le,r[3]=S*E+D*U+b*O+C*me,r[7]=S*v+D*$+b*re+C*K,r[11]=S*w+D*G+b*H+C*ae,r[15]=S*k+D*te+b*j+C*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],_=e[3],y=e[7],m=e[11],g=e[15],S=c*p-l*f,D=o*p-l*h,b=o*f-c*h,C=a*p-l*u,E=a*f-c*u,v=a*h-o*u;return t*(y*S-m*D+g*b)-n*(_*S-m*C+g*E)+s*(_*D-y*C+g*v)-r*(_*b-y*E+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],_=e[12],y=e[13],m=e[14],g=e[15],S=t*o-n*a,D=t*c-s*a,b=t*l-r*a,C=n*c-s*o,E=n*l-r*o,v=s*l-r*c,w=u*y-h*_,k=u*m-f*_,U=u*g-p*_,$=h*m-f*y,G=h*g-p*y,te=f*g-p*m,O=S*te-D*G+b*$+C*U-E*k+v*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const re=1/O;return e[0]=(o*te-c*G+l*$)*re,e[1]=(s*G-n*te-r*$)*re,e[2]=(y*v-m*E+g*C)*re,e[3]=(f*E-h*v-p*C)*re,e[4]=(c*U-a*te-l*k)*re,e[5]=(t*te-s*U+r*k)*re,e[6]=(m*b-_*v-g*D)*re,e[7]=(u*v-f*b+p*D)*re,e[8]=(a*G-o*U+l*w)*re,e[9]=(n*U-t*G-r*w)*re,e[10]=(_*E-y*b+g*S)*re,e[11]=(h*b-u*E-p*S)*re,e[12]=(o*k-a*$-c*w)*re,e[13]=(t*$-n*k+s*w)*re,e[14]=(y*D-_*C-m*S)*re,e[15]=(u*C-h*D+f*S)*re,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,_=r*h,y=a*u,m=a*h,g=o*h,S=c*l,D=c*u,b=c*h,C=n.x,E=n.y,v=n.z;return s[0]=(1-(y+g))*C,s[1]=(p+b)*C,s[2]=(_-D)*C,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(f+g))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(_+D)*v,s[9]=(m-S)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),c=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);const l=1/a,u=1/o,h=1/c;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=si,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let _,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===si)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Nr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let _,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===si)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Nr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};io.prototype.isMatrix4=!0;let _t=io;const vs=new q,ei=new _t,fm=new q(0,0,0),pm=new q(1,1,1),$i=new q,na=new q,Bn=new q,Ad=new _t,Rd=new Oi;class ns{constructor(e=0,t=0,n=0,s=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class vc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mm=0;const Cd=new q,Ms=new Oi,Ti=new _t,ia=new q,lr=new q,gm=new q,_m=new Oi,Ld=new q(1,0,0),Pd=new q(0,1,0),Id=new q(0,0,1),Dd={type:"added"},xm={type:"removed"},ys={type:"childadded",child:null},Io={type:"childremoved",child:null};class Jt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new q,t=new ns,n=new Oi,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new ht}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Ld,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ld,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(lr,ia,this.up):Ti.lookAt(ia,lr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),ys.child=e,this.dispatchEvent(ys),ys.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xm),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new q(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hs extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vm={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new hs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function No(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=pc(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=No(a,r,e+1/3),this.g=No(a,r,e),this.b=No(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){const n=bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Et.workingToColorSpace(Rn.copy(this),e),Math.round(lt(Rn.r*255,0,255))*65536+Math.round(lt(Rn.g*255,0,255))*256+Math.round(lt(Rn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Rn.copy(this),t);const n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=bn){Et.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,n=Rn.g,s=Rn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(sa);const n=Ar(Hi.h,sa.h,t),s=Ar(Hi.s,sa.s,t),r=Ar(Hi.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new st;st.NAMES=bh;class nS extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new q,wi=new q,Fo=new q,Ai=new q,Ss=new q,bs=new q,Nd=new q,Uo=new q,Oo=new q,ko=new q,Bo=new zt,zo=new zt,$o=new zt;class Yn{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),wi.subVectors(n,t),Fo.subVectors(e,t);const a=ti.dot(ti),o=ti.dot(wi),c=ti.dot(Fo),l=wi.dot(wi),u=wi.dot(Fo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-o*u)*f,_=(a*u-o*c)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(a,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bo.setScalar(0),zo.setScalar(0),$o.setScalar(0),Bo.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bo,r.x),a.addScaledVector(zo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),wi.subVectors(e,t),ti.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ti.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ss.subVectors(s,n),bs.subVectors(r,n),Uo.subVectors(e,n);const c=Ss.dot(Uo),l=bs.dot(Uo);if(c<=0&&l<=0)return t.copy(n);Oo.subVectors(e,s);const u=Ss.dot(Oo),h=bs.dot(Oo);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Ss,a);ko.subVectors(e,r);const p=Ss.dot(ko),_=bs.dot(ko);if(_>=0&&p<=_)return t.copy(r);const y=p*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(bs,o);const m=u*_-p*h;if(m<=0&&h-u>=0&&p-_>=0)return Nd.subVectors(r,s),o=(h-u)/(h-u+(p-_)),t.copy(s).addScaledVector(Nd,o);const g=1/(m+y+f);return a=y*g,o=f*g,t.copy(n).addScaledVector(Ss,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class oi{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),aa.subVectors(this.max,cr),Es.subVectors(e.a,cr),Ts.subVectors(e.b,cr),ws.subVectors(e.c,cr),Gi.subVectors(Ts,Es),Vi.subVectors(ws,Ts),as.subVectors(Es,ws);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-as.z,as.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,as.z,0,-as.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-as.y,as.x,0];return!Ho(t,Es,Ts,ws,aa)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,Es,Ts,ws,aa))?!1:(oa.crossVectors(Gi,Vi),t=[oa.x,oa.y,oa.z],Ho(t,Es,Ts,ws,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ri=[new q,new q,new q,new q,new q,new q,new q,new q],ni=new q,ra=new oi,Es=new q,Ts=new q,ws=new q,Gi=new q,Vi=new q,as=new q,cr=new q,aa=new q,oa=new q,os=new q;function Ho(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);const o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=e.dot(os),l=t.dot(os),u=n.dot(os);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Di=Mm();function Mm(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;!(l&8388608);)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ym(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=lt(i,-65504,65504),Di.floatView[0]=i;const e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function Sm(i){const e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}class iS{static toHalfFloat(e){return ym(e)}static fromHalfFloat(e){return Sm(e)}}const on=new q,la=new gt;let bm=0;class Jn extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?so(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gc(e,this.array)}}class Eh extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Th extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kt extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Em=new oi,dr=new q,Go=new q;class Ei{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);const t=dr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Go)),this.expandByPoint(dr.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Tm=0;const Xn=new _t,Vo=new Jt,As=new q,zn=new oi,ur=new oi,xn=new q;class yn extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zp(e)?Th:Eh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(zn.min,ur.min),zn.expandByPoint(xn),xn.addVectors(zn.max,ur.max),zn.expandByPoint(xn)):(zn.expandByPoint(ur.min),zn.expandByPoint(ur.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)xn.fromBufferAttribute(o,l),c&&(As.fromBufferAttribute(e,l),xn.add(As)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new q,c[k]=new q;const u=new q,h=new q,f=new q,p=new gt,_=new gt,y=new gt,m=new q,g=new q;function S(k,U,$){l[k]=l[U]=l[$]=1,u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,$),p.fromBufferAttribute(r,k),_.fromBufferAttribute(r,U),y.fromBufferAttribute(r,$),h.sub(u),f.sub(u),_.sub(p),y.sub(p);const G=1/(_.x*y.y-y.x*_.y);isFinite(G)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(G),g.copy(f).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(G),o[k].add(m),o[U].add(m),o[$].add(m),c[k].add(g),c[U].add(g),c[$].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let k=0,U=D.length;k<U;++k){const $=D[k],G=$.start,te=$.count;for(let O=G,re=G+te;O<re;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new q,C=new q,E=new q,v=new q;function w(k){E.fromBufferAttribute(s,k),v.copy(E);const U=o[k];b.copy(U),b.sub(E.multiplyScalar(E.dot(U))).normalize(),C.crossVectors(v,U);const G=C.dot(c[k])<0?-1:1;a.setXYZW(k,b.x,b.y,b.z,G)}for(let k=0,U=n.count;k<U;++k)l[k]&&w(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let p=0,_=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let g=0;g<u;g++)f[_++]=l[p++]}return new Jn(f,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Fd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Pn=new q;class Mc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?so(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gc(e,this.data.array)}}const Wo=new q,Am=new q,Rm=new ht;class Yi{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wo.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Cm=0;class Mi extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=wr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ju,this.blendDst=Qu,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ci=new q,qo=new q,ca=new q,da=new q;class zr{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qo.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),da.copy(this.origin).sub(qo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ca),o=da.dot(this.direction),c=-da.dot(ca),l=da.lengthSq(),u=Math.abs(1-a*a);let h,f,p,_;if(u>0)if(h=a*c-o,f=a*o-c,_=r*u,h>=0)if(f>=-_)if(f<=_){const y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qo).addScaledVector(ca,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);const n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,_=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,D=n.z-a.z,b=Math.abs(c),C=Math.abs(l),E=Math.abs(u);let v,w,k,U,$,G,te,O,re,H,j,me;if(b>=C&&b>=E?(k=c,G=h,re=_,me=g,c>=0?(v=l,w=u,U=f,$=p,te=y,O=m,H=S,j=D):(v=u,w=l,U=p,$=f,te=m,O=y,H=D,j=S)):C>=E?(k=l,G=f,re=y,me=S,l>=0?(v=u,w=c,U=p,$=h,te=m,O=_,H=D,j=g):(v=c,w=u,U=h,$=p,te=_,O=m,H=g,j=D)):(k=u,G=p,re=m,me=D,u>=0?(v=c,w=l,U=h,$=f,te=_,O=y,H=g,j=S):(v=l,w=c,U=f,$=h,te=y,O=_,H=S,j=g)),k===0)return null;const K=v/k,ae=w/k,le=1/k,we=U-K*G,Be=$-ae*G,ne=te-K*re,Le=O-ae*re,Ne=H-K*me,Ge=j-ae*me,Ae=Ne*Le-Ge*ne,et=we*Ge-Be*Ne,Nt=ne*Be-Le*we;if(s){if(Ae<0||et<0||Nt<0)return null}else if((Ae<0||et<0||Nt<0)&&(Ae>0||et>0||Nt>0))return null;const $e=Ae+et+Nt;if($e===0)return null;const Je=le*(Ae*G+et*re+Nt*me);return($e>0?Je<0:Je>0)?null:this.at(Je/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hs extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ud=new _t,ls=new zr,ua=new Ei,Od=new q,ha=new q,fa=new q,pa=new q,Xo=new q,ma=new q,kd=new q,ga=new q;class ai extends Jt{constructor(e=new yn,t=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Xo.fromBufferAttribute(h,e),a?ma.addScaledVector(Xo,u):ma.addScaledVector(Xo.sub(t),u))}t.add(ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(ua.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ua,Od)===null||ls.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const m=f[_],g=a[m.materialIndex],S=Math.max(m.start,p.start),D=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,C=D;b<C;b+=3){const E=o.getX(b),v=o.getX(b+1),w=o.getX(b+2);s=_a(this,g,e,n,l,u,h,E,v,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){const S=o.getX(m),D=o.getX(m+1),b=o.getX(m+2);s=_a(this,a,e,n,l,u,h,S,D,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const m=f[_],g=a[m.materialIndex],S=Math.max(m.start,p.start),D=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,C=D;b<C;b+=3){const E=b,v=b+1,w=b+2;s=_a(this,g,e,n,l,u,h,E,v,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){const S=m,D=m+1,b=m+2;s=_a(this,a,e,n,l,u,h,S,D,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Lm(i,e,t,n,s,r,a,o){let c;if(e.side===On?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===es,o),c===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ha),i.getVertexPosition(c,fa),i.getVertexPosition(l,pa);const u=Lm(i,e,t,n,ha,fa,pa,kd);if(u){const h=new q;Yn.getBarycoord(kd,ha,fa,pa,h),s&&(u.uv=Yn.getInterpolatedAttribute(s,o,c,l,h,new gt)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,o,c,l,h,new gt)),a&&(u.normal=Yn.getInterpolatedAttribute(a,o,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new q,materialIndex:0};Yn.getNormal(ha,fa,pa,f.normal),u.face=f,u.barycoord=h}return u}const hr=new zt,Bd=new zt,zd=new zt,Pm=new zt,$d=new _t,xa=new q,Ko=new Ei,Hd=new _t,Yo=new zr;class Im extends ai{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gd,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingSphere.expandByPoint(xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(s),e.ray.intersectsSphere(Ko)!==!1&&(Hd.copy(s).invert(),Yo.copy(e.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&Yo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,e),zd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(hr.copy(t),t.set(0,0,0,0)):(hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=zd.getComponent(r);if(a!==0){const o=Bd.getComponent(r);$d.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pm.copy(hr).applyMatrix4($d),a)}}return t.isVector4&&(t.w=hr.w),t.applyMatrix4(this.bindMatrixInverse)}}class wh extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yc extends Mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=hn,u=hn,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gd=new _t,Dm=new _t;class Sc{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Dm;Gd.multiplyMatrices(o,t[r]),Gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Sc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new yc(t,e,e,ii,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ze("Skeleton: No bone found with UUID:",r),a=new wh),this.bones.push(a),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Ja extends Jn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new _t,Vd=new _t,va=[],Wd=new oi,Nm=new _t,fr=new ai,pr=new Ei;class Fm extends ai{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ja(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Wd.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Wd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),pr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Vd.multiplyMatrices(n,Rs),fr.matrixWorld=Vd,fr.raycast(e,va);for(let a=0,o=va.length;a<o;a++){const c=va[a];c.instanceId=r,c.object=this,t.push(c)}va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,dc,Zn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cs=new Ei,Um=new gt(.5,.5),Ma=new q;class Ur{constructor(e=new Yi,t=new Yi,n=new Yi,s=new Yi,r=new Yi,a=new Yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],_=r[8],y=r[9],m=r[10],g=r[11],S=r[12],D=r[13],b=r[14],C=r[15];if(s[0].setComponents(l-a,p-u,g-_,C-S).normalize(),s[1].setComponents(l+a,p+u,g+_,C+S).normalize(),s[2].setComponents(l+o,p+h,g+y,C+D).normalize(),s[3].setComponents(l-o,p-h,g-y,C-D).normalize(),n)s[4].setComponents(c,f,m,b).normalize(),s[5].setComponents(l-c,p-f,g-m,C-b).normalize();else if(s[4].setComponents(l-c,p-f,g-m,C-b).normalize(),t===si)s[5].setComponents(l+c,p+f,g+m,C+b).normalize();else if(t===Nr)s[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);const t=Um.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ma.x=s.normal.x>0?e.max.x:e.min.x,Ma.y=s.normal.y>0?e.max.y:e.min.y,Ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qd=new _t;class bc{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ur),n[s].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ur),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new bc().copy(this)}}class Ec extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ja=new q,Qa=new q,Xd=new _t,mr=new zr,ya=new Ei,Zo=new q,Kd=new q;class Tc extends Jt{constructor(e=new yn,t=new Ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Qa);e.setAttribute("lineDistance",new kt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Xd.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Xd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=l){const g=u.getX(y),S=u.getX(y+1),D=Sa(this,e,mr,c,g,S,y);D&&t.push(D)}if(this.isLineLoop){const y=u.getX(_-1),m=u.getX(p),g=Sa(this,e,mr,c,y,m,_-1);g&&t.push(g)}}else{const p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=l){const g=Sa(this,e,mr,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){const y=Sa(this,e,mr,c,_-1,p,_-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ja.fromBufferAttribute(o,s),Qa.fromBufferAttribute(o,r),t.distanceSqToSegment(ja,Qa,Zo,Kd)>n)return;Zo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Zo);if(!(l<e.near||l>e.far))return{distance:l,point:Kd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Yd=new q,Zd=new q;class Ah extends Tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yd.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yd.distanceTo(Zd);e.setAttribute("lineDistance",new kt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Om extends Tc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Rh extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jd=new _t,Jl=new zr,ba=new Ei,Ea=new q;class km extends Jt{constructor(e=new yn,t=new Rh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;Jd.copy(s).invert(),Jl.copy(e.ray).applyMatrix4(Jd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=f,y=p;_<y;_++){const m=l.getX(_);Ea.fromBufferAttribute(h,m),jd(Ea,m,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,y=p;_<y;_++)Ea.fromBufferAttribute(h,_),jd(Ea,_,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jd(i,e,t,n,s,r,a){const o=Jl.distanceSqToPoint(i);if(o<t){const c=new q;Jl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ch extends Mn{constructor(e=[],t=Ys,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qs extends Mn{constructor(e,t,n=yi,s,r,a,o=hn,c=hn,l,u=ts,h=1){if(u!==ts&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Lh extends Qs{constructor(e,t=yi,n=Ys,s,r,a=hn,o=hn,c,l=ts){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ph extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $r extends yn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function _(y,m,g,S,D,b,C,E,v,w,k){const U=b/v,$=C/w,G=b/2,te=C/2,O=E/2,re=v+1,H=w+1;let j=0,me=0;const K=new q;for(let ae=0;ae<H;ae++){const le=ae*$-te;for(let we=0;we<re;we++){const Be=we*U-G;K[y]=Be*S,K[m]=le*D,K[g]=O,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=E>0?1:-1,u.push(K.x,K.y,K.z),h.push(we/v),h.push(1-ae/w),j+=1}}for(let ae=0;ae<w;ae++)for(let le=0;le<v;le++){const we=f+le+re*ae,Be=f+le+re*(ae+1),ne=f+(le+1)+re*(ae+1),Le=f+(le+1)+re*ae;c.push(we,Be,Le),c.push(Be,ne,Le),me+=6}o.addGroup(p,me,k),p+=me,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ih extends yn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,_=n*2+r,y=s+1,m=new q,g=new q;for(let S=0;S<=_;S++){let D=0,b=0,C=0,E=0;if(S<=n){const k=S/n,U=k*Math.PI/2;b=-u-e*Math.cos(U),C=e*Math.sin(U),E=-e*Math.cos(U),D=k*h}else if(S<=n+r){const k=(S-n)/r;b=-u+k*t,C=e,E=0,D=h+k*f}else{const k=(S-n-r)/n,U=k*Math.PI/2;b=u+e*Math.sin(U),C=e*Math.cos(U),E=e*Math.sin(U),D=h+f+k*h}const v=Math.max(0,Math.min(1,D/p));let w=0;S===0?w=.5/s:S===_&&(w=-.5/s);for(let k=0;k<=s;k++){const U=k/s,$=U*Math.PI*2,G=Math.sin($),te=Math.cos($);g.x=-C*te,g.y=b,g.z=C*G,o.push(g.x,g.y,g.z),m.set(-C*te,E,C*G),m.normalize(),c.push(m.x,m.y,m.z),l.push(U+w,v)}if(S>0){const k=(S-1)*y;for(let U=0;U<s;U++){const $=k+U,G=k+U+1,te=S*y+U,O=S*y+U+1;a.push($,G,te),a.push(G,O,te)}}}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ih(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wc extends yn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let _=0;const y=[],m=n/2;let g=0;S(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(p,2));function S(){const b=new q,C=new q;let E=0;const v=(t-e)/n;for(let w=0;w<=r;w++){const k=[],U=w/r,$=U*(t-e)+e;for(let G=0;G<=s;G++){const te=G/s,O=te*c+o,re=Math.sin(O),H=Math.cos(O);C.x=$*re,C.y=-U*n+m,C.z=$*H,h.push(C.x,C.y,C.z),b.set(re,v,H).normalize(),f.push(b.x,b.y,b.z),p.push(te,1-U),k.push(_++)}y.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){const U=y[k][w],$=y[k+1][w],G=y[k+1][w+1],te=y[k][w+1];(e>0||k!==0)&&(u.push(U,$,te),E+=3),(t>0||k!==r-1)&&(u.push($,G,te),E+=3)}l.addGroup(g,E,0),g+=E}function D(b){const C=_,E=new gt,v=new q;let w=0;const k=b===!0?e:t,U=b===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*U,0),f.push(0,U,0),p.push(.5,.5),_++;const $=_;for(let G=0;G<=s;G++){const O=G/s*c+o,re=Math.cos(O),H=Math.sin(O);v.x=k*H,v.y=m*U,v.z=k*re,h.push(v.x,v.y,v.z),f.push(0,U,0),E.x=re*.5+.5,E.y=H*.5*U+.5,p.push(E.x,E.y),_++}for(let G=0;G<s;G++){const te=C+G,O=$+G;b===!0?u.push(O,O+1,te):u.push(O+1,O,te),w+=3}l.addGroup(g,w,b===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dh extends wc{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Dh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Ta=new q,wa=new q,Jo=new q,Aa=new Yn;class sS extends yn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Ws*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,p=[];for(let _=0;_<c;_+=3){a?(l[0]=a.getX(_),l[1]=a.getX(_+1),l[2]=a.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:y,b:m,c:g}=Aa;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Aa.getNormal(Jo),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const D=(S+1)%3,b=h[S],C=h[D],E=Aa[u[S]],v=Aa[u[D]],w=`${b}_${C}`,k=`${C}_${b}`,U=f.get(k);U?(Jo.dot(U.normal)<=r&&(p.push(E.x,E.y,E.z),p.push(v.x,v.y,v.z)),f.set(k,null)):f.has(w)||f.set(w,{index0:l[S],index1:l[D],normal:Jo.clone()})}}for(const _ of f.values())if(_){const{index0:y,index1:m}=_;Ta.fromBufferAttribute(o,y),wa.fromBufferAttribute(o,m),p.push(Ta.x,Ta.y,Ta.z),p.push(wa.x,wa.y,wa.z)}this.setAttribute("position",new kt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Nh extends yn{constructor(e=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,h=new q,f=new gt,p=new q,_=new q,y=new q;let m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(_)}for(let S=0;S<=t;S++){const D=n+S*u*s,b=Math.sin(D),C=Math.cos(D);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*C,a.push(h.x,h.y,h.z),f.x=S/t,f.y=E/(e.length-1),o.push(f.x,f.y);const v=c[3*E+0]*b,w=c[3*E+1],k=c[3*E+0]*C;l.push(v,w,k)}}for(let S=0;S<t;S++)for(let D=0;D<e.length-1;D++){const b=D+S*e.length,C=b,E=b+e.length,v=b+e.length+1,w=b+1;r.push(C,E,w),r.push(v,w,E)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nh(e.points,e.segments,e.phiStart,e.phiLength)}}class ro extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],_=[],y=[],m=[];for(let g=0;g<u;g++){const S=g*f-a;for(let D=0;D<l;D++){const b=D*h-r;_.push(b,-S,0),y.push(0,0,1),m.push(D/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<o;S++){const D=S+l*g,b=S+l*(g+1),C=S+1+l*(g+1),E=S+1+l*g;p.push(D,b,E),p.push(b,C,E)}this.setIndex(p),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fh extends yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new q,f=new q,p=[],_=[],y=[],m=[];for(let g=0;g<=n;g++){const S=[],D=g/n,b=a+D*o,C=e*Math.cos(b),E=Math.sqrt(e*e-C*C);let v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const k=w/t,U=s+k*r;h.x=-E*Math.cos(U),h.y=C,h.z=E*Math.sin(U),_.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(k+v,1-D),S.push(l++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const D=u[g][S+1],b=u[g][S],C=u[g+1][S],E=u[g+1][S+1];(g!==0||a>0)&&p.push(D,b,E),(g!==n-1||c<Math.PI)&&p.push(b,C,E)}this.setIndex(p),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Uh extends yn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],h=[],f=new q,p=new q,_=new q;for(let y=0;y<=n;y++){const m=a+y/n*o;for(let g=0;g<=s;g++){const S=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),_.subVectors(p,f).normalize(),u.push(_.x,_.y,_.z),h.push(g/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){const g=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,D=(s+1)*(y-1)+m,b=(s+1)*y+m;c.push(g,S,b),c.push(S,D,b)}this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function er(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Qd(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=er(i[t]);for(const s in n)e[s]=n[s]}return e}function Qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const zm={clone:er,merge:In};var $m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Gm extends ps{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ac extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class li extends Ac{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Vm extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wm extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function qm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function eu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Xm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class tr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Km extends tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vd:r=e,o=2*t-n;break;case Md:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vd:a=e,c=2*n-t;break;case Md:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,g=-f*m+2*f*y-f*_,S=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*_+1,D=(-1-p)*m+(1.5+p)*y+.5*_,b=p*m-p*y;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+S*a[l+C]+D*a[c+C]+b*a[h+C];return r}}class Ym extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}}class Zm extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Jm extends tr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const _=(n-t)/(s-t),y=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*_;return r}const f=o*2,p=e-1;for(let _=0;_!==o;++_){const y=a[l+_],m=a[c+_],g=p*f+_*2,S=h[g],D=h[g+1],b=e*f+_*2,C=u[b],E=u[b+1],v=Qm(n,t,S,C,s);r[_]=kh(v,y,D,E,m)}return r}}function kh(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jm(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=kh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=jm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class ci{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),br(e.settings)&&(n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Km(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Jm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break;case _d:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return _d}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;br(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;br(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ot("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&$p(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,f=h-n,p=h+n;for(let _=0;_!==n;++_){const y=t[h+_];if(y!==t[f+_]||y!==t[p+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Dr;class nr extends ci{constructor(e,t,n){super(e,t,n)}}nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ir;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Bh extends ci{constructor(e,t,n,s){super(e,t,n,s)}}Bh.prototype.ValueTypeName="color";class Or extends ci{constructor(e,t,n,s){super(e,t,n,s)}}Or.prototype.ValueTypeName="number";class e0 extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let u=l+o;l!==u;l+=4)Oi.slerpFlat(r,0,a,l-o,a,l,c);return r}}class kr extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new e0(this.times,this.values,this.getValueSize(),e)}}kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;class ir extends ci{constructor(e,t,n){super(e,t,n)}}ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ir;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;class eo extends ci{constructor(e,t,n,s){super(e,t,n,s)}}eo.prototype.ValueTypeName="vector";class t0{constructor(e="",t=-1,n=[],s=Lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(i0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ci.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=qm(c);c=eu(c,1,u),l=eu(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Or(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function n0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return eo;case"color":return Bh;case"quaternion":return kr;case"bool":case"boolean":return nr;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function i0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=n0(i.type);if(i.times===void 0){const n=[],s=[];Xm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),br(i.settings)&&(t.settings={inTangents:Zi(i.settings.inTangents,Float32Array),outTangents:Zi(i.settings.outTangents,Float32Array)}),t}const Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(iu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!iu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function iu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class s0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const p=l[h],_=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const r0=new s0;class sr{constructor(e){this.manager=e!==void 0?e:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}sr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class a0 extends Error{constructor(e,t){super(e),this.response=t}}class zh extends sr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Li[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let y=0;const m=new ReadableStream({start(g){S();function S(){h.read().then(({done:D,value:b})=>{if(D)g.close();else{y+=b.byteLength;const C=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:p});for(let E=0,v=u.length;E<v;E++){const w=u[E];w.onProgress&&w.onProgress(C)}g.enqueue(b),S()}},D=>{g.error(D)})}}});return new Response(m)}else throw new a0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(_=>p.decode(_))}}}).then(l=>{Ni.add(`file:${e}`,l);const u=Li[e];delete Li[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Li[e];if(u===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Cs=new WeakMap;class o0 extends sr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Cs.get(a);h===void 0&&(h=[],Cs.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Fr("img");function c(){u(),t&&t(this);const h=Cs.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}Cs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ni.remove(`image:${e}`);const f=Cs.get(this)||[];for(let p=0;p<f.length;p++){const _=f[p];_.onError&&_.onError(h)}Cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class l0 extends sr{constructor(e){super(e)}load(e,t,n,s){const r=new Mn,a=new o0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Hr extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class rS extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const jo=new _t,su=new q,ru=new q;class Rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(jo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ra=new q,Ca=new Oi,ui=new q;class $h extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ra,Ca,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ra,Ca,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new q,au=new gt,ou=new gt;class $n extends $h{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class c0 extends Rc{constructor(){super(new $n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class d0 extends Hr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new c0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class u0 extends Rc{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}}class h0 extends Hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new u0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cc extends $h{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class f0 extends Rc{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p0 extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new f0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class aS extends Hr{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class Rr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Qo=new WeakMap;class m0 extends sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Qo.has(a)===!0?(s&&s(Qo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ni.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Qo.set(c,l),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ls=-90,Ps=1;class jl extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(Ls,Ps,e,t);s.layers=this.layers,this.add(s);const r=new $n(Ls,Ps,e,t);r.layers=this.layers,this.add(r);const a=new $n(Ls,Ps,e,t);a.layers=this.layers,this.add(a);const o=new $n(Ls,Ps,e,t);o.layers=this.layers,this.add(o);const c=new $n(Ls,Ps,e,t);c.layers=this.layers,this.add(c);const l=new $n(Ls,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class g0 extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Lc="\\[\\]\\.:\\/",_0=new RegExp("["+Lc+"]","g"),Pc="[^"+Lc+"]",x0="[^"+Lc.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Pc),M0=/(WCOD+)?/.source.replace("WCOD",x0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),b0=new RegExp("^"+v0+M0+y0+S0+"$"),E0=["material","materials","bones","map"];class T0{constructor(e,t,n){const s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(e){const t=b0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=T0;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const lu=new _t;class oS{constructor(e,t,n=0,s=1/0){this.ray=new zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,n=[]){return Ql(e,this,n,t),n.sort(cu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ql(e[s],this,n,t);return n.sort(cu),n}}function cu(i,e){return i.distance-e.distance}function Ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ql(r[a],e,t,!0)}}class lS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class cS{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const du=new q,La=new q,Is=new q,Ds=new q,el=new q,w0=new q,A0=new q;class dS{constructor(e=new q,t=new q){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){du.subVectors(e,this.start),La.subVectors(this.end,this.start);const n=La.dot(La);if(n===0)return 0;let r=La.dot(du)/n;return t&&(r=lt(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=w0,n=A0){const s=10000000000000001e-32;let r,a;const o=this.start,c=e.start,l=this.end,u=e.end;Is.subVectors(l,o),Ds.subVectors(u,c),el.subVectors(o,c);const h=Is.dot(Is),f=Ds.dot(Ds),p=Ds.dot(el);if(h<=s&&f<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(h<=s)r=0,a=p/f,a=lt(a,0,1);else{const _=Is.dot(el);if(f<=s)a=0,r=lt(-_/h,0,1);else{const y=Is.dot(Ds),m=h*f-y*y;m!==0?r=lt((y*p-_*f)/m,0,1):r=0,a=(y*r+p)/f,a<0?(a=0,r=lt(-_/h,0,1)):a>1&&(a=1,r=lt((y-_)/h,0,1))}}return t.copy(o).addScaledVector(Is,r),n.copy(c).addScaledVector(Ds,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class uS extends Ah{constructor(e=10,t=10,n=4473924,s=8947848){n=new st(n),s=new st(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let f=0,p=0,_=-o;f<=t;f++,_+=a){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const y=f===r?n:s;y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3}const u=new yn;u.setAttribute("position",new kt(c,3)),u.setAttribute("color",new kt(l,3));const h=new Ec({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class hS extends is{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function uu(i,e,t,n){const s=R0(n);switch(t){case ph:return i*e;case dc:return i*e/s.components*s.byteLength;case uc:return i*e/s.components*s.byteLength;case fs:return i*e*2/s.components*s.byteLength;case hc:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case ka:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case vl:case yl:return Math.max(i,8)*Math.max(e,8)/2;case bl:case El:case wl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Xa:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case Hn:case dh:return{byteLength:1,components:1};case Pr:case uh:case Si:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case yi:case oc:case Zn:return{byteLength:4,components:1};case hh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<h.length;p++){const _=h[f],y=h[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){const y=h[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p_=`float getShadowMask() {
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
}`,m_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform float backgroundBlurriness;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,j_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:L0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:F0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:k0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:$0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:K0,color_fragment:Y0,color_pars_fragment:Z0,color_pars_vertex:J0,color_vertex:j0,common:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:yg,envmap_vertex:ug,fog_vertex:hg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:_g,lights_lambert_fragment:xg,lights_lambert_pars_fragment:vg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:bg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Tg,lights_physical_fragment:wg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Lg,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:kg,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:qg,normal_fragment_begin:Xg,normal_fragment_maps:Kg,normal_pars_fragment:Yg,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e_,clearcoat_pars_fragment:t_,iridescence_pars_fragment:n_,opaque_fragment:i_,packing:s_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:o_,dithering_pars_fragment:l_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:h_,shadowmap_vertex:f_,shadowmask_pars_fragment:p_,skinbase_vertex:m_,skinning_pars_vertex:g_,skinning_vertex:__,skinnormal_vertex:x_,specularmap_fragment:v_,specularmap_pars_fragment:M_,tonemapping_fragment:y_,tonemapping_pars_fragment:S_,transmission_fragment:b_,transmission_pars_fragment:E_,uv_pars_fragment:T_,uv_pars_vertex:w_,uv_vertex:A_,worldpos_vertex:R_,background_vert:C_,background_frag:L_,backgroundCube_vert:P_,backgroundCube_frag:I_,cube_vert:D_,cube_frag:N_,depth_vert:F_,depth_frag:U_,distance_vert:O_,distance_frag:k_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:$_,linedashed_frag:H_,meshbasic_vert:G_,meshbasic_frag:V_,meshlambert_vert:W_,meshlambert_frag:q_,meshmatcap_vert:X_,meshmatcap_frag:K_,meshnormal_vert:Y_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:j_,meshphysical_vert:Q_,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:lx},ke={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},gi={basic:{uniforms:In([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:In([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:In([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:In([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:In([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new st(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:In([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:In([ke.points,ke.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:In([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:In([ke.common,ke.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:In([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:In([ke.sprite,ke.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:In([ke.common,ke.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:In([ke.lights,ke.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};gi.physical={uniforms:In([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};const Pa={r:0,b:0,g:0},cx=new _t,Gh=new ht;Gh.set(-1,0,0,0,1,0,0,0,1);function dx(i,e,t,n,s,r){const a=new st(0);let o=s===!0?0:1,c,l,u=null,h=0,f=null;function p(S){let D=S.isScene===!0?S.background:null;if(D&&D.isTexture){const b=S.backgroundBlurriness>0;D=e.get(D,b)}return D}function _(S){let D=!1;const b=p(S);b===null?m(a,o):b&&b.isColor&&(m(b,1),D=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,D){const b=p(D);b&&b.isCubeTexture?(l===void 0&&(l=new ai(new $r(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:er(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(D.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gh),l.material.toneMapped=Et.getTransfer(b.colorSpace)!==Ut,(u!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ai(new ro(2,2),new ps({name:"BackgroundMaterial",uniforms:er(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Et.getTransfer(b.colorSpace)!==Ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,D){S.getRGB(Pa,Oh(i)),t.buffers.color.setClear(Pa.r,Pa.g,Pa.b,D,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,D=1){a.set(S),o=D,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:_,addToRenderList:y,dispose:g}}function ux(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o($,G,te,O,re){let H=!1;const j=h($,O,te,G);r!==j&&(r=j,l(r.object)),H=p($,O,te,re),H&&_($,O,te,re),re!==null&&e.update(re,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b($,G,te,O),re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function c(){return i.createVertexArray()}function l($){return i.bindVertexArray($)}function u($){return i.deleteVertexArray($)}function h($,G,te,O){const re=O.wireframe===!0;let H=n[G.id];H===void 0&&(H={},n[G.id]=H);const j=$.isInstancedMesh===!0?$.id:0;let me=H[j];me===void 0&&(me={},H[j]=me);let K=me[te.id];K===void 0&&(K={},me[te.id]=K);let ae=K[re];return ae===void 0&&(ae=f(c()),K[re]=ae),ae}function f($){const G=[],te=[],O=[];for(let re=0;re<t;re++)G[re]=0,te[re]=0,O[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:te,attributeDivisors:O,object:$,attributes:{},index:null}}function p($,G,te,O){const re=r.attributes,H=G.attributes;let j=0;const me=te.getAttributes();for(const K in me)if(me[K].location>=0){const le=re[K];let we=H[K];if(we===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(we=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(we=$.instanceColor)),le===void 0||le.attribute!==we||we&&le.data!==we.data)return!0;j++}return r.attributesNum!==j||r.index!==O}function _($,G,te,O){const re={},H=G.attributes;let j=0;const me=te.getAttributes();for(const K in me)if(me[K].location>=0){let le=H[K];le===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(le=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(le=$.instanceColor));const we={};we.attribute=le,le&&le.data&&(we.data=le.data),re[K]=we,j++}r.attributes=re,r.attributesNum=j,r.index=O}function y(){const $=r.newAttributes;for(let G=0,te=$.length;G<te;G++)$[G]=0}function m($){g($,0)}function g($,G){const te=r.newAttributes,O=r.enabledAttributes,re=r.attributeDivisors;te[$]=1,O[$]===0&&(i.enableVertexAttribArray($),O[$]=1),re[$]!==G&&(i.vertexAttribDivisor($,G),re[$]=G)}function S(){const $=r.newAttributes,G=r.enabledAttributes;for(let te=0,O=G.length;te<O;te++)G[te]!==$[te]&&(i.disableVertexAttribArray(te),G[te]=0)}function D($,G,te,O,re,H,j){j===!0?i.vertexAttribIPointer($,G,te,re,H):i.vertexAttribPointer($,G,te,O,re,H)}function b($,G,te,O){y();const re=O.attributes,H=te.getAttributes(),j=G.defaultAttributeValues;for(const me in H){const K=H[me];if(K.location>=0){let ae=re[me];if(ae===void 0&&(me==="instanceMatrix"&&$.instanceMatrix&&(ae=$.instanceMatrix),me==="instanceColor"&&$.instanceColor&&(ae=$.instanceColor)),ae!==void 0){const le=ae.normalized,we=ae.itemSize,Be=e.get(ae);if(Be===void 0)continue;const ne=Be.buffer,Le=Be.type,Ne=Be.bytesPerElement,Ge=Le===i.INT||Le===i.UNSIGNED_INT||ae.gpuType===oc;if(ae.isInterleavedBufferAttribute){const Ae=ae.data,et=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Nt=ae.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let $e=0;$e<K.locationSize;$e++)g(K.location+$e,Ae.meshPerAttribute);$.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let $e=0;$e<K.locationSize;$e++)m(K.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let $e=0;$e<K.locationSize;$e++)D(K.location+$e,we/K.locationSize,Le,le,et*Ne,(Nt+we/K.locationSize*$e)*Ne,Ge)}else{if(ae.isInstancedBufferAttribute){for(let Ae=0;Ae<K.locationSize;Ae++)g(K.location+Ae,ae.meshPerAttribute);$.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ae=0;Ae<K.locationSize;Ae++)m(K.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ae=0;Ae<K.locationSize;Ae++)D(K.location+Ae,we/K.locationSize,Le,le,we*Ne,we/K.locationSize*Ae*Ne,Ge)}}else if(j!==void 0){const le=j[me];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(K.location,le);break;case 3:i.vertexAttrib3fv(K.location,le);break;case 4:i.vertexAttrib4fv(K.location,le);break;default:i.vertexAttrib1fv(K.location,le)}}}}S()}function C(){k();for(const $ in n){const G=n[$];for(const te in G){const O=G[te];for(const re in O){const H=O[re];for(const j in H)u(H[j].object),delete H[j];delete O[re]}}delete n[$]}}function E($){if(n[$.id]===void 0)return;const G=n[$.id];for(const te in G){const O=G[te];for(const re in O){const H=O[re];for(const j in H)u(H[j].object),delete H[j];delete O[re]}}delete n[$.id]}function v($){for(const G in n){const te=n[G];for(const O in te){const re=te[O];if(re[$.id]===void 0)continue;const H=re[$.id];for(const j in H)u(H[j].object),delete H[j];delete re[$.id]}}}function w($){for(const G in n){const te=n[G],O=$.isInstancedMesh===!0?$.id:0,re=te[O];if(re!==void 0){for(const H in re){const j=re[H];for(const me in j)u(j[me].object),delete j[me];delete re[H]}delete te[O],Object.keys(te).length===0&&delete n[G]}}}function k(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function hx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ii&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Hn&&v!==Zn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:D,maxFragmentUniforms:b,maxSamples:C,samples:E}}function px(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Yi,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{const S=r?0:n,D=S*4;let b=g.clippingState||null;c.value=b,b=u(_,f,D,p);for(let C=0;C!==D;++C)b[C]=t[C];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,_){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=c.value,_!==!0||m===null){const g=p+y*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let D=0,b=p;D!==y;++D,b+=4)a.copy(h[D]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}class Ic extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ch(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new ps({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Gs});r.uniforms.tEquirect.value=t;const a=new ai(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=En),new jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const hu=256,mx=3,gx=20,Vh=256,Wh=16,_x=3,xx=new q,vx=new st;class to{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jl(1,10,null),this._boxMesh=new ai(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=xx}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(vx));const m=new jl(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=_,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hu,Sh(e))}_fromTexture(e,t){e.mapping===Ys||e.mapping===Lr?this._setSize(e.image.length===0?hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=fu(e,!1,!1),n=Math.log2(e)-mx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ys||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=yx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wh);for(let a=0;a<=n;a++){const o=to.lodToRoughness(a,n);if(a>n-_x)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Vh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function fu(i,e,t){return new Ic(i,{minFilter:vi,generateMipmaps:e,type:Si,colorSpace:Gn,depthBuffer:t})}function Gr(i,e,t){return new ps({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:On,blending:Gs,depthTest:!1,depthWrite:!1})}function Mx(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vh}u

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
	`)}function yx(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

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
	`)}function Sx(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gx}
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
	`)}function pu(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mu(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Eo||p===To)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const y=new Ic(_.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,_=p===Eo||p===To,y=p===Ys||p===Lr;if(_||y){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new to(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return _&&S&&S.height>0||y&&S&&c(S)?(n===null&&(n=new to(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===Eo?f.mapping=Ys:p===To&&(f.mapping=Lr),f}function c(f){let p=0;const _=6;for(let y=0;y<_;y++)f[y]!==void 0&&p++;return p===_}function l(f){const p=f.target;p.removeEventListener("dispose",l);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ex(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function Tx(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(_){const y=_.attributes;for(const m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(_){const y=_.index,m=_.attributes.position;let g=0;if(m===void 0)return;const S=y!==null?y.array.length:m.array.length/3-1,D=m.count>=65535?Th:Eh,b=new D(Math.ceil(S/3)*6,1),C=b.array;if(y!==null){const v=y.array;g=y.version;for(let w=0,k=0;w<S;w+=3){const U=v[w+0],$=v[w+1],G=v[w+2];C[k++]=U,C[k++]=$,C[k++]=$,C[k++]=G,C[k++]=G,C[k++]=U}}else{g=m.version;for(let v=0,w=0;v<S;v+=3){const k=v+0,U=v+1,$=v+2;C[w++]=k,C[w++]=U,C[w++]=U,C[w++]=$,C[w++]=$,C[w++]=k}}b.version=g;const E=r.get(_);E&&e.remove(E),r.set(_,b)}function f(_){const y=r.get(_);if(y){const m=_.index;m!==null&&y.version<m.version&&h(_)}else h(_);return r.get(_)}function p(){for(const _ in s){const y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function wx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ax(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rx(i,e,t){const n=new WeakMap,s=new zt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let k=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let D=0;p===!0&&(D=1),_===!0&&(D=2),y===!0&&(D=3);let b=o.attributes.position.count*D,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*C*4*h),v=new xc(E,b,C,h);v.type=Zn,v.needsUpdate=!0;const w=D*4;for(let U=0;U<h;U++){const $=m[U],G=g[U],te=S[U],O=b*C*4*U;for(let re=0;re<$.count;re++){const H=re*w;p===!0&&(s.fromBufferAttribute($,re),E[O+H+0]=s.x,E[O+H+1]=s.y,E[O+H+2]=s.z,E[O+H+3]=0),_===!0&&(s.fromBufferAttribute(G,re),E[O+H+4]=s.x,E[O+H+5]=s.y,E[O+H+6]=s.z,E[O+H+7]=0),y===!0&&(s.fromBufferAttribute(te,re),E[O+H+8]=s.x,E[O+H+9]=s.y,E[O+H+10]=s.z,E[O+H+11]=te.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new gt(b,C)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cx(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Lx={[th]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Px(i,e,t,n,s,r){const a=new ri(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new yn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const h=new Gm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ai(u,h),p=new Cc(-1,1,1,-1,0,1);let _=null,y=null,m=!1,g,S=null,D=[],b=!1;this.setSize=function(C,E){a.setSize(C,E),o!==null&&o.setSize(C,E),c!==null&&c.setSize(C,E);for(let v=0;v<D.length;v++){const w=D[v];w.setSize&&w.setSize(C,E)}},this.setEffects=function(C){D=C,b=D.length>0&&D[0].isRenderPass===!0;const E=a.width,v=a.height;D.length>0&&o===null&&(o=new ri(E,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new ri(E,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&D.some(k=>k.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Qs(E,v),r===!0&&(l.format=Qi,l.type=Js)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let k=0;k<D.length;k++){const U=D[k];U.setSize&&U.setSize(E,v),w&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(C,E){if(m||C.toneMapping===Fi&&D.length===0)return!1;if(S=E,E!==null){const v=E.width,w=E.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return b===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Fi,!0},this.hasRenderPass=function(){return b},this.end=function(C,E){C.toneMapping=g,m=!0;let v=a,w=o;for(let k=0;k<D.length;k++){const U=D[k];U.enabled!==!1&&(U.render(C,w,v,E),U.needsSwap!==!1&&(v=w,w=w===o?c:o))}if(_!==C.outputColorSpace||y!==C.toneMapping){_=C.outputColorSpace,y=C.toneMapping,h.defines={},Et.getTransfer(_)===Ut&&(h.defines.SRGB_TRANSFER="");const k=Lx[y];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(S),C.render(f,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const qh=new Mn,Xh=new Qs(1,1),Kh=new Lh(1),Yh=new xc,Zh=new hm,Jh=new Ch,gu=[],_u=[],xu=new Float32Array(16),vu=new Float32Array(9),Mu=new Float32Array(4);function rr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function Nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function Fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function Ux(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),pn(t,n)}}function Ox(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,!1,vu),pn(t,n)}}function kx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),pn(t,n)}}function Bx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function $x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function Hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function Gx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function Wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function qx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function Xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(Xh):r=qh,t.setTexture2D(e||r,s)}function Kx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zh,s)}function Yx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(Kh):r=Jh,t.setTextureCube(e||r,s)}function Zx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yh,s)}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Dx;case 35665:return Nx;case 35666:return Fx;case 35674:return Ux;case 35675:return Ox;case 35676:return kx;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return $x;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function jx(i,e){i.uniform1fv(this.addr,e)}function Qx(i,e){const t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){const t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){const t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){const t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){const t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){const t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rv(i,e){i.uniform1iv(this.addr,e)}function av(i,e){i.uniform2iv(this.addr,e)}function ov(i,e){i.uniform3iv(this.addr,e)}function lv(i,e){i.uniform4iv(this.addr,e)}function cv(i,e){i.uniform1uiv(this.addr,e)}function dv(i,e){i.uniform2uiv(this.addr,e)}function uv(i,e){i.uniform3uiv(this.addr,e)}function hv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){const n=this.cache,s=e.length,r=ao(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(Xh):a=qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function pv(i,e,t){const n=this.cache,s=e.length,r=ao(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zh,r[a])}function mv(i,e,t){const n=this.cache,s=e.length,r=ao(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(Kh):a=Jh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gv(i,e,t){const n=this.cache,s=e.length,r=ao(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yh,r[a])}function _v(i){switch(i){case 5126:return jx;case 35664:return Qx;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return dv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}class xv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}}class vv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_v(t.type)}}class Mv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function yv(i,e,t){const n=i.name,s=n.length;for(tl.lastIndex=0;;){const r=tl.exec(n),a=tl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){yu(t,l===void 0?new xv(o,i,e):new vv(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Mv(o),yu(t,h)),t=h}}}class Ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);yv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Su(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sv=37297;let bv=0;function Ev(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const bu=new ht;function Tv(i){Et._getMatrix(bu,Et.workingColorSpace,i);const e=`mat3( ${bu.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Ya:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(e),o)}else return r}function wv(i,e){const t=Tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Av={[th]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[ah]:"AgX",[oh]:"Neutral",[rh]:"Custom"};function Rv(i,e){const t=Av[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ia=new q;function Cv(){Et.getLuminanceCoefficients(Ia);const i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Pv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Iv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Er(i){return i!==""}function Tu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(Dv,Nv)}function Nv(i,e){const t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ec(t)}const Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Fv,Uv)}function Uv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ov={[Ua]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function kv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bv={[Lr]:"ENVMAP_MODE_REFRACTION"};function zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $v={[eh]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function Hv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$v[i.combine]||"ENVMAP_BLENDING_NONE"}function Gv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=kv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zv(t),h=Hv(t),f=Lv(t),p=Pv(r),_=s.createProgram();let y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(y=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),a=ec(a),a=Tu(a,t),a=wu(a,t),o=ec(o),o=Tu(o,t),o=wu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=g+y+a,D=g+m+o,b=Su(s,s.VERTEX_SHADER,S),C=Su(s,s.FRAGMENT_SHADER,D);s.attachShader(_,b),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(U){if(i.debug.checkShaderErrors){const $=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(b)||"",te=s.getShaderInfoLog(C)||"",O=$.trim(),re=G.trim(),H=te.trim();let j=!0,me=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,C);else{const K=Eu(s,b,"vertex"),ae=Eu(s,C,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+K+`
`+ae)}else O!==""?Ze("WebGLProgram: Program Info Log:",O):(re===""||H==="")&&(me=!1);me&&(U.diagnostics={runnable:j,programLog:O,vertexShader:{log:re,prefix:y},fragmentShader:{log:H,prefix:m}})}s.deleteShader(b),s.deleteShader(C),v=new Ha(s,_),w=Iv(s,_)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(_,Sv)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=C,this}let Vv=0;class Wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qv(e),t.set(e,n)),n}}class qv{constructor(e){this.id=Vv++,this.code=e,this.usedTimes=0}}function Xv(i){return i===fs||i===Xa||i===Ka}function Kv(i,e,t,n,s,r){const a=new vc,o=new Wv,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function _(v,w,k,U,$,G){const te=U.fog,O=$.geometry,re=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=e.get(v.envMap||re,H),me=f[v.type];let K=n.precision;v.precision!==null&&(K=n.getMaxPrecision(v.precision),K!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=ae!==void 0?ae.length:0;let we=0;O.morphAttributes.position!==void 0&&(we=1),O.morphAttributes.normal!==void 0&&(we=2),O.morphAttributes.color!==void 0&&(we=3);let Be,ne,Le,Ne;if(me){const Fe=gi[me];Be=Fe.vertexShader,ne=Fe.fragmentShader}else{Be=v.vertexShader,ne=v.fragmentShader;const Fe=o.getVertexShaderStage(v),At=o.getFragmentShaderStage(v);o.update(v,Fe,At),Le=Fe.id,Ne=At.id}const Ge=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),et=$.isInstancedMesh===!0,Nt=$.isBatchedMesh===!0,$e=!!v.map,Je=!!v.matcap,ct=!!j,nt=ct&&j.isPMREMTexture===!0,Vt=!!v.aoMap,Lt=!!v.lightMap,Yt=!!v.bumpMap&&v.wireframe===!1,Ft=!!v.normalMap,mn=!!v.displacementMap,jt=!!v.emissiveMap,Nn=!!v.metalnessMap,Ln=!!v.roughnessMap,nn=v.anisotropy>0,V=v.clearcoat>0,gn=v.diffuseRoughness>0,$t=v.dispersion>0,yt=v.retroreflectivity>0,Ue=v.iridescence>0,qt=v.sheen>0,Qe=v.transmission>0,tt=nn&&!!v.anisotropyMap,F=V&&!!v.clearcoatMap,T=V&&!!v.clearcoatNormalMap,J=V&&!!v.clearcoatRoughnessMap,Me=gn&&!!v.diffuseRoughnessMap,ge=Ue&&!!v.iridescenceMap,Ee=Ue&&!!v.iridescenceThicknessMap,Ie=qt&&!!v.sheenColorMap,ue=qt&&!!v.sheenRoughnessMap,pe=!!v.specularMap,Te=!!v.specularColorMap,B=!!v.specularIntensityMap,he=Qe&&!!v.transmissionMap,oe=Qe&&!!v.thicknessMap,Re=!!v.gradientMap,Se=!!v.alphaMap,Ce=v.alphaTest>0,Ye=!!v.alphaHash,dt=!!v.extensions;let ye=Fi;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ye=i.toneMapping);const je=nt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,ft={shaderID:me,shaderType:v.type,shaderName:v.name,vertexShader:Be,fragmentShader:ne,defines:v.defines,customVertexShaderID:Le,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Nt,batchingColor:Nt&&$._colorsTexture!==null,instancing:et,instancingColor:et&&$.instanceColor!==null,instancingMorph:et&&$.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$e,matcap:Je,envMap:ct,envMapMode:ct&&j.mapping,envMapPMREM:nt,envMapMaxLod:nt?je.length-1:null,envMapSize:nt?je[0].width:null,aoMap:Vt,lightMap:Lt,bumpMap:Yt,normalMap:Ft,displacementMap:mn,emissiveMap:jt,normalMapObjectSpace:Ft&&v.normalMapType===Dp,normalMapTangentSpace:Ft&&v.normalMapType===Zl,packedNormalMap:Ft&&v.normalMapType===Zl&&Xv(v.normalMap.format),metalnessMap:Nn,roughnessMap:Ln,anisotropy:nn,anisotropyMap:tt,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:gn,diffuseRoughnessMap:Me,dispersion:$t,retroreflection:yt,iridescence:Ue,iridescenceMap:ge,iridescenceThicknessMap:Ee,sheen:qt,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:pe,specularColorMap:Te,specularIntensityMap:B,transmission:Qe,transmissionMap:he,thicknessMap:oe,gradientMap:Re,opaque:v.transparent===!1&&v.blending===wr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:Ye,combine:v.combine,mapUv:$e&&p(v.map.channel),aoMapUv:Vt&&p(v.aoMap.channel),lightMapUv:Lt&&p(v.lightMap.channel),bumpMapUv:Yt&&p(v.bumpMap.channel),normalMapUv:Ft&&p(v.normalMap.channel),displacementMapUv:mn&&p(v.displacementMap.channel),emissiveMapUv:jt&&p(v.emissiveMap.channel),metalnessMapUv:Nn&&p(v.metalnessMap.channel),roughnessMapUv:Ln&&p(v.roughnessMap.channel),anisotropyMapUv:tt&&p(v.anisotropyMap.channel),clearcoatMapUv:F&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(v.sheenRoughnessMap.channel),specularMapUv:pe&&p(v.specularMap.channel),specularColorMapUv:Te&&p(v.specularColorMap.channel),specularIntensityMapUv:B&&p(v.specularIntensityMap.channel),transmissionMapUv:he&&p(v.transmissionMap.channel),thicknessMapUv:oe&&p(v.thicknessMap.channel),alphaMapUv:Se&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ft||nn),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!O.attributes.uv&&($e||Se),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Ft===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:G.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:$e&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:jt&&v.emissiveMap.isVideoTexture===!0&&Et.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_i,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:dt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&v.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function y(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)w.push(k),w.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){const w=f[v.type];let k;if(w){const U=gi[w];k=zm.clone(U.uniforms)}else k=v.uniforms;return k}function D(v,w){let k=u.get(w);return k!==void 0?++k.usedTimes:(k=new Gv(i,w,v,s),l.push(k),u.set(w,k)),k}function b(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:D,releaseProgram:b,releaseShaderCache:C,programs:l,dispose:E}}function Yv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,_,y,m,g){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:_,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=_,S.materialVariant=a(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=m,S.group=g),e++,S}function c(f,p,_,y,m,g,S){S.reversedDepth===!0&&(m=-m);const D=o(f,p,_,y,m,g);_.transmission>0?n.push(D):_.transparent===!0?s.push(D):t.push(D)}function l(f,p,_,y,m,g){const S=o(f,p,_,y,m,g);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||Zv),n.length>1&&n.sort(p||Cu),s.length>1&&s.sort(p||Cu)}function h(){for(let f=e,p=i.length;f<p;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Jv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new st};break;case"SpotLight":t={position:new q,direction:new q,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function Qv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let eM=0;function tM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nM(i){const e=new jv,t=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);const s=new q,r=new _t,a=new _t;function o(l){let u=0,h=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let p=0,_=0,y=0,m=0,g=0,S=0,D=0,b=0,C=0,E=0,v=0,w=0,k=0,U=0;l.sort(tM);for(let G=0,te=l.length;G<te;G++){const O=l[G],re=O.color,H=O.intensity,j=O.distance;let me=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===fs?me=O.shadow.map.texture:me=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=re.r*H,h+=re.g*H,f+=re.b*H;else if(O.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(O.sh.coefficients[K],H);U++}else if(O.isSunLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const ae=O.shadow,le=t.get(O);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[_]=le,n.sunShadowMap[_]=me;const we=ae.getViewportCount();for(let Be=0;Be<we;Be++)n.sunShadowMatrix[y+Be]=ae.getMatrix(Be),n.sunShadowCascade[y+Be]=ae._cascadeData[Be];y+=we,_++}n.sun[p]=K,p++}else if(O.isDirectionalLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const ae=O.shadow,le=t.get(O);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=me,n.directionalShadowMatrix[m]=O.shadow.matrix,C++}n.directional[m]=K,m++}else if(O.isSpotLight){const K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(re).multiplyScalar(H),K.distance=j,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,n.spot[S]=K;const ae=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,ae.updateMatrices(O),O.castShadow&&k++),n.spotLightMatrix[S]=ae.matrix,O.castShadow){const le=t.get(O);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,n.spotShadow[S]=le,n.spotShadowMap[S]=me,v++}S++}else if(O.isRectAreaLight){const K=e.get(O);K.color.copy(re).multiplyScalar(H),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),n.rectArea[D]=K,D++}else if(O.isPointLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){const ae=O.shadow,le=t.get(O);le.shadowIntensity=ae.intensity,le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,le.shadowCameraNear=ae.camera.near,le.shadowCameraFar=ae.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=me,n.pointShadowMatrix[g]=O.shadow.matrix,E++}n.point[g]=K,g++}else if(O.isHemisphereLight){const K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(H),K.groundColor.copy(O.groundColor).multiplyScalar(H),n.hemi[b]=K,b++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const $=n.hash;($.sunLength!==p||$.directionalLength!==m||$.pointLength!==g||$.spotLength!==S||$.rectAreaLength!==D||$.hemiLength!==b||$.numSunShadows!==_||$.numDirectionalShadows!==C||$.numPointShadows!==E||$.numSpotShadows!==v||$.numSpotMaps!==w||$.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=D,n.point.length=g,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=U,$.sunLength=p,$.directionalLength=m,$.pointLength=g,$.spotLength=S,$.rectAreaLength=D,$.hemiLength=b,$.numSunShadows=_,$.numDirectionalShadows=C,$.numPointShadows=E,$.numSpotShadows=v,$.numSpotMaps=w,$.numLightProbes=U,n.version=eM++)}function c(l,u){let h=0,f=0,p=0,_=0,y=0,m=0;const g=u.matrixWorldInverse;for(let S=0,D=l.length;S<D;S++){const b=l[S];if(b.isSunLight){const C=n.sun[h];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),h++}else if(b.isDirectionalLight){const C=n.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(b.isSpotLight){const C=n.spot[_];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),_++}else if(b.isRectAreaLight){const C=n.rectArea[y];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){const C=n.hemi[m];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Pu(i){const e=new nM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function iM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Pu(i),e.set(s,[o])):r>=a.length?(o=new Pu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`,aM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],oM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Iu=new _t,gr=new q,nl=new q;function lM(i,e,t){let n=new Ur;const s=new gt,r=new gt,a=new zt,o=new Vm,c=new Wm,l={},u=t.maxTextureSize,h={[es]:On,[On]:es,[_i]:_i},f=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:sM,fragmentShader:rM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new yn;_.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ai(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let g=this.type;this.render=function(E,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===lp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);const k=i.getRenderTarget(),U=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Gs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const te=g!==this.type;te&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(re=>re.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,re=E.length;O<re;O++){const H=E[O],j=H.shadow;if(j===void 0){Ze("WebGLShadowMap:",H,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const me=j.getFrameExtents();s.multiply(me),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,j.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||te===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===yr){if(H.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new ri(s.x,s.y,{format:fs,type:Si,minFilter:En,magFilter:En,generateMipmaps:!1}),j.map.texture.name=H.name+".shadowMap",j.map.depthTexture=new Qs(s.x,s.y,Zn),j.map.depthTexture.name=H.name+".shadowMapDepth",j.map.depthTexture.format=ts,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=hn,j.map.depthTexture.magFilter=hn}else H.isPointLight?(j.map=new Ic(s.x),j.map.depthTexture=new Lh(s.x,yi)):(j.map=new ri(s.x,s.y),j.map.depthTexture=new Qs(s.x,s.y,yi)),j.map.depthTexture.name=H.name+".shadowMap",j.map.depthTexture.format=ts,this.type===Ua?(j.map.depthTexture.compareFunction=K?xh:_h,j.map.depthTexture.minFilter=En,j.map.depthTexture.magFilter=En):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=hn,j.map.depthTexture.magFilter=hn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);const ae=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();H.isPointLight!==!0&&j.updateMatrices(H,w);const le=j.camera.layers.mask&4294967294?j.camera.layers:w.layers;for(let we=0;we<ae;we++){const Be=j.getCamera(we);if(H.isPointLight){const ne=j.camera,Le=j.matrix,Ne=H.distance||ne.far;Ne!==ne.far&&(ne.far=Ne,ne.updateProjectionMatrix()),gr.setFromMatrixPosition(H.matrixWorld),ne.position.copy(gr),nl.copy(ne.position),nl.add(aM[we]),ne.up.copy(oM[we]),ne.lookAt(nl),ne.updateMatrixWorld(),Le.makeTranslation(-gr.x,-gr.y,-gr.z),Iu.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Iu,ne.coordinateSystem,ne.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,we),i.clear();else{we===0&&(i.setRenderTarget(j.map),i.clear());const ne=j.getViewport(we);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),G.viewport(a)}n=j.getFrustum(we),b(v,w,Be,H,le,this.type)}j.isPointLightShadow!==!0&&this.type===yr&&S(j,w),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,U,$)};function S(E,v){const w=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ri(s.x,s.y,{format:fs,type:Si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,w,f,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,w,p,y,null)}function D(E,v,w,k){let U=null;const $=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if($!==void 0)U=$;else if(U=w.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const G=U.uuid,te=v.uuid;let O=l[G];O===void 0&&(O={},l[G]=O);let re=O[te];re===void 0&&(re=U.clone(),O[te]=re,v.addEventListener("dispose",C)),U=re}if(U.visible=v.visible,U.wireframe=v.wireframe,k===yr?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:h[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const G=i.properties.get(U);G.light=w}return U}function b(E,v,w,k,U,$){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&$===yr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const O=e.update(E),re=E.material;if(Array.isArray(re)){const H=O.groups;for(let j=0,me=H.length;j<me;j++){const K=H[j],ae=re[K.materialIndex];if(ae&&ae.visible){const le=D(E,ae,k,$);E.onBeforeShadow(i,E,v,w,O,le,K),i.renderBufferDirect(w,null,O,le,E,K),E.onAfterShadow(i,E,v,w,O,le,K)}}}else if(re.visible){const H=D(E,re,k,$);E.onBeforeShadow(i,E,v,w,O,H,null),i.renderBufferDirect(w,null,O,H,E,null),E.onAfterShadow(i,E,v,w,O,H,null)}}const te=E.children;for(let O=0,re=te.length;O<re;O++)b(te[O],v,w,k,U,$)}function C(E){E.target.removeEventListener("dispose",C);for(const w in l){const k=l[w],U=E.target.uuid;U in k&&(k[U].dispose(),delete k[U])}}}function cM(i,e){function t(){let B=!1;const he=new zt;let oe=null;const Re=new zt(0,0,0,0);return{setMask:function(Se){oe!==Se&&!B&&(i.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){B=Se},setClear:function(Se,Ce,Ye,dt,ye){ye===!0&&(Se*=dt,Ce*=dt,Ye*=dt),he.set(Se,Ce,Ye,dt),Re.equals(he)===!1&&(i.clearColor(Se,Ce,Ye,dt),Re.copy(he))},reset:function(){B=!1,oe=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,oe=null,Re=null,Se=null;return{setReversed:function(Ce){if(he!==Ce){const Ye=e.get("EXT_clip_control");Ce?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),he=Ce;const dt=Se;Se=null,this.setClear(dt)}},getReversed:function(){return he},setTest:function(Ce){Ce?Ae(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!B&&(i.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(he&&(Ce=Vp[Ce]),Re!==Ce){switch(Ce){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ce}},setLocked:function(Ce){B=Ce},setClear:function(Ce){Se!==Ce&&(Se=Ce,he&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){B=!1,oe=null,Re=null,Se=null,he=!1}}}function s(){let B=!1,he=null,oe=null,Re=null,Se=null,Ce=null,Ye=null,dt=null,ye=null;return{setTest:function(je){B||(je?Ae(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(je){he!==je&&!B&&(i.stencilMask(je),he=je)},setFunc:function(je,ft,Fe){(oe!==je||Re!==ft||Se!==Fe)&&(i.stencilFunc(je,ft,Fe),oe=je,Re=ft,Se=Fe)},setOp:function(je,ft,Fe){(Ce!==je||Ye!==ft||dt!==Fe)&&(i.stencilOp(je,ft,Fe),Ce=je,Ye=ft,dt=Fe)},setLocked:function(je){B=je},setClear:function(je){ye!==je&&(i.clearStencil(je),ye=je)},reset:function(){B=!1,he=null,oe=null,Re=null,Se=null,Ce=null,Ye=null,dt=null,ye=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let u={},h={},f={},p=new WeakMap,_=[],y=null,m=!1,g=null,S=null,D=null,b=null,C=null,E=null,v=null,w=new st(0,0,0),k=0,U=!1,$=null,G=null,te=null,O=null,re=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,me=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=me>=1):K.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=me>=2);let ae=null,le={};const we=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),ne=new zt().fromArray(we),Le=new zt().fromArray(Be);function Ne(B,he,oe,Re){const Se=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(B,Ce),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<oe;Ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(he+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ce}const Ge={};Ge[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(Cr),Yt(!1),Ft(hd),Ae(i.CULL_FACE),Vt(Gs);function Ae(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function et(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Nt(B,he){return f[B]!==he?(i.bindFramebuffer(B,he),f[B]=he,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function $e(B,he){let oe=_,Re=!1;if(B){oe=p.get(he),oe===void 0&&(oe=[],p.set(he,oe));const Se=B.textures;if(oe.length!==Se.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ye=Se.length;Ce<Ye;Ce++)oe[Ce]=i.COLOR_ATTACHMENT0+Ce;oe.length=Se.length,Re=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(oe)}function Je(B){return y!==B?(i.useProgram(B),y=B,!0):!1}const ct={[Bs]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};ct[hp]=i.MIN,ct[fp]=i.MAX;const nt={[pp]:i.ZERO,[mp]:i.ONE,[gp]:i.SRC_COLOR,[ju]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[Qu]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[wp]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(B,he,oe,Re,Se,Ce,Ye,dt,ye,je){if(B===Gs){m===!0&&(et(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),B!==cp){if(B!==g||je!==U){if((S!==Bs||C!==Bs)&&(i.blendEquation(i.FUNC_ADD),S=Bs,C=Bs),je)switch(B){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fd:i.blendFunc(i.ONE,i.ONE);break;case pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",B);break}else switch(B){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pd:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",B);break}D=null,b=null,E=null,v=null,w.set(0,0,0),k=0,g=B,U=je}return}Se=Se||he,Ce=Ce||oe,Ye=Ye||Re,(he!==S||Se!==C)&&(i.blendEquationSeparate(ct[he],ct[Se]),S=he,C=Se),(oe!==D||Re!==b||Ce!==E||Ye!==v)&&(i.blendFuncSeparate(nt[oe],nt[Re],nt[Ce],nt[Ye]),D=oe,b=Re,E=Ce,v=Ye),(dt.equals(w)===!1||ye!==k)&&(i.blendColor(dt.r,dt.g,dt.b,ye),w.copy(dt),k=ye),g=B,U=!1}function Lt(B,he){B.side===_i?et(i.CULL_FACE):Ae(i.CULL_FACE);let oe=B.side===On;he&&(oe=!oe),Yt(oe),B.blending===wr&&B.transparent===!1?Vt(Gs):Vt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),jt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(B){$!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),$=B)}function Ft(B){B!==ap?(Ae(i.CULL_FACE),B!==G&&(B===hd?i.cullFace(i.BACK):B===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),G=B}function mn(B){B!==te&&(j&&i.lineWidth(B),te=B)}function jt(B,he,oe){B?(Ae(i.POLYGON_OFFSET_FILL),(O!==he||re!==oe)&&(O=he,re=oe,a.getReversed()&&(he=-he,oe=-oe),i.polygonOffset(he,oe))):et(i.POLYGON_OFFSET_FILL)}function Nn(B){B?Ae(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Ln(B){B===void 0&&(B=i.TEXTURE0+H-1),ae!==B&&(i.activeTexture(B),ae=B)}function nn(B,he,oe){oe===void 0&&(ae===null?oe=i.TEXTURE0+H-1:oe=ae);let Re=le[oe];Re===void 0&&(Re={type:void 0,texture:void 0},le[oe]=Re),(Re.type!==B||Re.texture!==he)&&(ae!==oe&&(i.activeTexture(oe),ae=oe),i.bindTexture(B,he||Ge[B]),Re.type=B,Re.texture=he)}function V(){const B=le[ae];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function gn(){try{i.compressedTexImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function yt(){try{i.texSubImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function tt(){try{i.texStorage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function F(){try{i.texStorage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){ot("WebGLState:",B)}}function J(){try{i.texImage3D(...arguments)}catch(B){ot("WebGLState:",B)}}function Me(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function ge(B,he){h[B]!==he&&(i.pixelStorei(B,he),h[B]=he)}function Ee(B){ne.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ne.copy(B))}function Ie(B){Le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Le.copy(B))}function ue(B,he){let oe=l.get(he);oe===void 0&&(oe=new WeakMap,l.set(he,oe));let Re=oe.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(he,B.name),i.uniformBlockBinding(he,Re,Re),oe.set(B,Re))}function pe(B,he,oe){const Se=l.get(he).get(B);c[Se]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,oe),c[Se]=oe)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ae=null,le={},f={},c={},p=new WeakMap,_=[],y=null,m=!1,g=null,S=null,D=null,b=null,C=null,E=null,v=null,w=new st(0,0,0),k=0,U=!1,$=null,G=null,te=null,O=null,re=null,ne.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:et,bindFramebuffer:Nt,drawBuffers:$e,useProgram:Je,setBlending:Vt,setMaterial:Lt,setFlipSided:Yt,setCullFace:Ft,setLineWidth:mn,setPolygonOffset:jt,setScissorTest:Nn,activeTexture:Ln,bindTexture:nn,unbindTexture:V,compressedTexImage2D:gn,compressedTexImage3D:$t,texImage2D:T,texImage3D:J,pixelStorei:ge,getParameter:Me,updateUBOMapping:ue,uniformBlockBinding:pe,texStorage2D:tt,texStorage3D:F,texSubImage2D:yt,texSubImage3D:Ue,compressedTexSubImage2D:qt,compressedTexSubImage3D:Qe,scissor:Ee,viewport:Ie,reset:Te}}function dM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,u=new WeakMap,h=new Set;let f;const p=new WeakMap,_=new Set,y=new FinalizationRegistry(F=>_.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,T){return m?new OffscreenCanvas(F,T):Fr("canvas")}function S(F,T,J){let Me=1;const ge=tt(F);if((ge.width>J||ge.height>J)&&(Me=J/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ee=Math.floor(Me*ge.width),Ie=Math.floor(Me*ge.height);f===void 0&&(f=g(Ee,Ie));const ue=T?g(Ee,Ie):f;return ue.width=Ee,ue.height=Ie,ue.getContext("2d").drawImage(F,0,0,Ee,Ie),Ze("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ee+"x"+Ie+")."),ue}else return"data"in F&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function D(F){return F.generateMipmaps}function b(F){i.generateMipmap(F)}function C(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,T,J,Me,ge,Ee=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;Me&&(Ie=e.get("EXT_texture_norm16"),Ie||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(J===i.FLOAT&&(ue=i.R32F),J===i.HALF_FLOAT&&(ue=i.R16F),J===i.UNSIGNED_BYTE&&(ue=i.R8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.R16_EXT),J===i.SHORT&&Ie&&(ue=Ie.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.R8UI),J===i.UNSIGNED_SHORT&&(ue=i.R16UI),J===i.UNSIGNED_INT&&(ue=i.R32UI),J===i.BYTE&&(ue=i.R8I),J===i.SHORT&&(ue=i.R16I),J===i.INT&&(ue=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ue=i.RG32F),J===i.HALF_FLOAT&&(ue=i.RG16F),J===i.UNSIGNED_BYTE&&(ue=i.RG8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RG16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RG8UI),J===i.UNSIGNED_SHORT&&(ue=i.RG16UI),J===i.UNSIGNED_INT&&(ue=i.RG32UI),J===i.BYTE&&(ue=i.RG8I),J===i.SHORT&&(ue=i.RG16I),J===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),J===i.UNSIGNED_INT&&(ue=i.RGB32UI),J===i.BYTE&&(ue=i.RGB8I),J===i.SHORT&&(ue=i.RGB16I),J===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),J===i.UNSIGNED_INT&&(ue=i.RGBA32UI),J===i.BYTE&&(ue=i.RGBA8I),J===i.SHORT&&(ue=i.RGBA16I),J===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGB16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){const pe=Ee?Ya:Et.getTransfer(ge);J===i.FLOAT&&(ue=i.RGBA32F),J===i.HALF_FLOAT&&(ue=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ue=pe===Ut?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGBA16_EXT),J===i.SHORT&&Ie&&(ue=Ie.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(F,T){let J;return F?T===null||T===yi||T===Js?J=i.DEPTH24_STENCIL8:T===Zn?J=i.DEPTH32F_STENCIL8:T===Pr&&(J=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===Js?J=i.DEPTH_COMPONENT24:T===Zn?J=i.DEPTH_COMPONENT32F:T===Pr&&(J=i.DEPTH_COMPONENT16),J}function w(F,T){return D(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function k(F){const T=new WeakRef(F);n.get(F).__ref=T,_.add(T),y.register(F,T,T)}function U(F){const T=n.get(F).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function $(F){te(F.target)}function G(F){O(F.target)}function te(F){F.removeEventListener("dispose",$),U(F),H(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function O(F){F.removeEventListener("dispose",G),U(F),me(F)}function re(){for(const F of _){const T=F.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):te(T))}_.clear(),h.clear()}function H(F){const T=n.get(F);if(T.__webglInit===void 0)return;const J=F.source,Me=p.get(J);if(Me){const ge=Me[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&j(F),Object.keys(Me).length===0&&p.delete(J)}n.remove(F)}function j(F){const T=n.get(F);i.deleteTexture(T.__webglTexture);const J=F.source,Me=p.get(J);delete Me[T.__cacheKey],a.memory.textures--}function me(F){const T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=F.depthTexture;if(J&&J.renderTarget===F&&te(J),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(T.__webglFramebuffer[ge]))for(let Ee=0;Ee<T.__webglFramebuffer[ge].length;Ee++)i.deleteFramebuffer(T.__webglFramebuffer[ge][Ee]);else i.deleteFramebuffer(T.__webglFramebuffer[ge]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ge])}else{if(Array.isArray(T.__webglFramebuffer))for(let ge=0;ge<T.__webglFramebuffer.length;ge++)i.deleteFramebuffer(T.__webglFramebuffer[ge]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ge=0;ge<T.__webglColorRenderbuffer.length;ge++)T.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ge]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Me=F.textures;for(let ge=0,Ee=Me.length;ge<Ee;ge++){const Ie=n.get(Me[ge]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(Me[ge])}n.remove(F)}let K=0;function ae(){K=0}function le(){return K}function we(F){K=F}function Be(){const F=K;return F>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function ne(F){const T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function Le(F,T){const J=n.get(F);if(F.isVideoTexture&&qt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){const Me=F.image;if(Me===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(J,F,T);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function Ne(F,T){const J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){Lt(J,F,T);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function Ge(F,T){const J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){Lt(J,F,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function Ae(F,T){const J=n.get(F);if(F.version>0&&J.__version!==F.version){Yt(J,F,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}const et={[Zs]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Nt={[hn]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},$e={[Fp]:i.NEVER,[vh]:i.ALWAYS,[Up]:i.LESS,[_h]:i.LEQUAL,[Op]:i.EQUAL,[xh]:i.GEQUAL,[kp]:i.GREATER,[Bp]:i.NOTEQUAL};function Je(F,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===En||T.magFilter===Oa||T.magFilter===Sr||T.magFilter===vi||T.minFilter===En||T.minFilter===Oa||T.minFilter===Sr||T.minFilter===vi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,et[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,et[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,et[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Nt[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Nt[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,$e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Sr&&T.minFilter!==vi||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ct(F,T){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",$),k(T));const Me=T.source;let ge=p.get(Me);ge===void 0&&(ge={},p.set(Me,ge));const Ee=ne(T);if(Ee!==F.__cacheKey){ge[Ee]===void 0&&(ge[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ge[Ee].usedTimes++;const Ie=ge[F.__cacheKey];Ie!==void 0&&(ge[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&j(T)),F.__cacheKey=Ee,F.__webglTexture=ge[Ee].texture}return J}function nt(F,T,J){return Math.floor(Math.floor(F/J)/T)}function Vt(F,T,J,Me){const Ee=F.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,Me,T.data);else{Ee.sort((B,he)=>B.start-he.start);let Ie=0;for(let B=1;B<Ee.length;B++){const he=Ee[Ie],oe=Ee[B],Re=he.start+he.count,Se=nt(oe.start,T.width,4),Ce=nt(he.start,T.width,4);oe.start<=Re+1&&Se===Ce&&nt(oe.start+oe.count-1,T.width,4)===Se?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++Ie,Ee[Ie]=oe)}Ee.length=Ie+1;const ue=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,he=Ee.length;B<he;B++){const oe=Ee[B],Re=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),Ce=Re%T.width,Ye=Math.floor(Re/T.width),dt=Se,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ye,dt,ye,J,Me,T.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Lt(F,T,J){let Me=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=i.TEXTURE_3D);const ge=ct(F,T),Ee=T.source;t.bindTexture(Me,F.__webglTexture,i.TEXTURE0+J);const Ie=n.get(Ee);if(Ee.version!==Ie.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ye=Et.getPrimaries(Et.workingColorSpace),je=T.colorSpace===ji?null:Et.getPrimaries(T.colorSpace),ft=T.colorSpace===ji||ye===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=S(T.image,!1,s.maxTextureSize);pe=Qe(T,pe);const Te=r.convert(T.format,T.colorSpace),B=r.convert(T.type);let he=E(T.internalFormat,Te,B,T.normalized,T.colorSpace,T.isVideoTexture);Je(Me,T);let oe;const Re=T.mipmaps,Se=T.isVideoTexture!==!0,Ce=Ie.__version===void 0||ge===!0,Ye=Ee.dataReady,dt=w(T,pe);if(T.isDepthTexture)he=v(T.format===Qi,T.type),Ce&&(Se?t.texStorage2D(i.TEXTURE_2D,1,he,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,he,pe.width,pe.height,0,Te,B,null));else if(T.isDataTexture)if(Re.length>0){Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,dt,he,Re[0].width,Re[0].height);for(let ye=0,je=Re.length;ye<je;ye++)oe=Re[ye],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Te,B,oe.data):t.texImage2D(i.TEXTURE_2D,ye,he,oe.width,oe.height,0,Te,B,oe.data);T.generateMipmaps=!1}else Se?(Ce&&t.texStorage2D(i.TEXTURE_2D,dt,he,pe.width,pe.height),Ye&&Vt(T,pe,Te,B)):t.texImage2D(i.TEXTURE_2D,0,he,pe.width,pe.height,0,Te,B,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,he,Re[0].width,Re[0].height,pe.depth);for(let ye=0,je=Re.length;ye<je;ye++)if(oe=Re[ye],T.format!==ii)if(Te!==null)if(Se){if(Ye)if(T.layerUpdates.size>0){const ft=uu(oe.width,oe.height,T.format,T.type);for(const Fe of T.layerUpdates){const At=oe.data.subarray(Fe*ft/oe.data.BYTES_PER_ELEMENT,(Fe+1)*ft/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Fe,oe.width,oe.height,1,Te,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,pe.depth,Te,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,he,oe.width,oe.height,pe.depth,0,oe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,pe.depth,Te,B,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,he,oe.width,oe.height,pe.depth,0,Te,B,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,dt,he,Re[0].width,Re[0].height);for(let ye=0,je=Re.length;ye<je;ye++)oe=Re[ye],T.format!==ii?Te!==null?Se?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Te,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,he,oe.width,oe.height,0,oe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Te,B,oe.data):t.texImage2D(i.TEXTURE_2D,ye,he,oe.width,oe.height,0,Te,B,oe.data)}else if(T.isDataArrayTexture)if(Se){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,he,pe.width,pe.height,pe.depth),Ye)if(T.layerUpdates.size>0){const ye=uu(pe.width,pe.height,T.format,T.type);for(const je of T.layerUpdates){const ft=pe.data.subarray(je*ye/pe.data.BYTES_PER_ELEMENT,(je+1)*ye/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,pe.width,pe.height,1,Te,B,ft)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,B,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,pe.width,pe.height,pe.depth,0,Te,B,pe.data);else if(T.isData3DTexture)Se?(Ce&&t.texStorage3D(i.TEXTURE_3D,dt,he,pe.width,pe.height,pe.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,B,pe.data)):t.texImage3D(i.TEXTURE_3D,0,he,pe.width,pe.height,pe.depth,0,Te,B,pe.data);else if(T.isFramebufferTexture){if(Ce)if(Se)t.texStorage2D(i.TEXTURE_2D,dt,he,pe.width,pe.height);else{let ye=pe.width,je=pe.height;for(let ft=0;ft<dt;ft++)t.texImage2D(i.TEXTURE_2D,ft,he,ye,je,0,Te,B,null),ye>>=1,je>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),pe.parentNode!==ye){ye.appendChild(pe),h.add(T),ye.onpaint=je=>{const ft=je.changedElements;for(const Fe of h)ft.includes(Fe.image)&&(Fe.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pe);else{const ft=i.RGBA,Fe=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Fe,At,pe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Ce){const ye=tt(Re[0]);t.texStorage2D(i.TEXTURE_2D,dt,he,ye.width,ye.height)}for(let ye=0,je=Re.length;ye<je;ye++)oe=Re[ye],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Te,B,oe):t.texImage2D(i.TEXTURE_2D,ye,he,Te,B,oe);T.generateMipmaps=!1}else if(Se){if(Ce){const ye=tt(pe);t.texStorage2D(i.TEXTURE_2D,dt,he,ye.width,ye.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,B,pe)}else t.texImage2D(i.TEXTURE_2D,0,he,Te,B,pe);D(T)&&T.mipmapsAutoUpdate===!0&&b(Me),Ie.__version=Ee.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Yt(F,T,J){if(T.image.length!==6)return;const Me=ct(F,T),ge=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+J);const Ee=n.get(ge);if(ge.version!==Ee.__version||Me===!0){t.activeTexture(i.TEXTURE0+J);const Ie=Et.getPrimaries(Et.workingColorSpace),ue=T.colorSpace===ji?null:Et.getPrimaries(T.colorSpace),pe=T.colorSpace===ji||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Te=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,he=[];for(let Fe=0;Fe<6;Fe++)!Te&&!B?he[Fe]=S(T.image[Fe],!0,s.maxCubemapSize):he[Fe]=B?T.image[Fe].image:T.image[Fe],he[Fe]=Qe(T,he[Fe]);const oe=he[0],Re=r.convert(T.format,T.colorSpace),Se=r.convert(T.type);let Ce=E(T.internalFormat,Re,Se,T.normalized,T.colorSpace);const Ye=T.isVideoTexture!==!0,dt=Ee.__version===void 0||Me===!0,ye=ge.dataReady;let je=w(T,oe);Je(i.TEXTURE_CUBE_MAP,T);let ft;if(T.isDepthTexture){if(Ce=v(T.format===Qi,T.type),dt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,oe.width,oe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,oe.width,oe.height,0,Re,Se,null)}else if(Te){Ye&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Ce,oe.width,oe.height);for(let Fe=0;Fe<6;Fe++){ft=he[Fe].mipmaps;for(let At=0;At<ft.length;At++){const Pt=ft[At];T.format!==ii?Re!==null?Ye?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,Pt.width,Pt.height,Re,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,Ce,Pt.width,Pt.height,0,Pt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,Pt.width,Pt.height,Re,Se,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,Ce,Pt.width,Pt.height,0,Re,Se,Pt.data)}}}else{if(ft=T.mipmaps,Ye&&dt){ft.length>0&&je++;const Fe=tt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Ce,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(B){Ye?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,he[Fe].width,he[Fe].height,Re,Se,he[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,he[Fe].width,he[Fe].height,0,Re,Se,he[Fe].data);for(let At=0;At<ft.length;At++){const di=ft[At].image[Fe].image;Ye?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,di.width,di.height,Re,Se,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,Ce,di.width,di.height,0,Re,Se,di.data)}}else{Ye?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Re,Se,he[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,Re,Se,he[Fe]);for(let At=0;At<ft.length;At++){const Pt=ft[At];Ye?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,Re,Se,Pt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,Ce,Re,Se,Pt.image[Fe])}}}D(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Ee.__version=ge.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Ft(F,T,J,Me,ge,Ee){const Ie=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),pe=E(J.internalFormat,Ie,ue,J.normalized,J.colorSpace),Te=n.get(T),B=n.get(J);if(B.__renderTarget=T,!Te.__hasExternalTextures){const he=Math.max(1,T.width>>Ee),oe=Math.max(1,T.height>>Ee);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ee,pe,he,oe,T.depth,0,Ie,ue,null):t.texImage2D(ge,Ee,pe,he,oe,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ge,B.__webglTexture,0,yt(T)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,ge,B.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(F,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){const Me=T.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,Ee=v(T.stencilBuffer,ge),Ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(T),Ee,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(T),Ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{const Me=T.textures;for(let ge=0;ge<Me.length;ge++){const Ee=Me[ge],Ie=r.convert(Ee.format,Ee.colorSpace),ue=r.convert(Ee.type),pe=E(Ee.internalFormat,Ie,ue,Ee.normalized,Ee.colorSpace);Ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(T),pe,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(F,T,J){const Me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=n.get(T.depthTexture);ge.__renderTarget=T;const Ee=Me?T.depthTexture.image[0]:T.depthTexture.image;(!ge.__webglTexture||Ee.width!==T.width||Ee.height!==T.height)&&(Ee.width=T.width,Ee.height=T.height,T.depthTexture.needsUpdate=!0),Me?Ae(T.depthTexture,0):Le(T.depthTexture,0);const Ie=ge.__webglTexture,ue=yt(T),pe=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Te=T.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ts)Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,pe,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Te,pe,Ie,0);else if(T.depthTexture.format===Qi)Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,pe,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Te,pe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(F){const T=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){const Me=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){const ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=Me}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let Me=0;Me<6;Me++)jt(T.__webglFramebuffer[Me],F,Me);else F.texture.mipmaps.length>0?jt(T.__webglFramebuffer[0],F,0):jt(T.__webglFramebuffer,F,0);else if(J){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=i.createRenderbuffer(),mn(T.__webglDepthbuffer[Me],F,!1);else{const ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Ee)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),mn(T.__webglDepthbuffer,F,!1);else{const ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(F,T,J){const Me=n.get(F);T!==void 0&&Ft(Me.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Nn(F)}function nn(F){const T=F.texture,J=n.get(F),Me=n.get(T);F.addEventListener("dispose",G),k(F);const ge=F.textures,Ee=F.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=T.version,a.memory.textures++),Ee){J.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){J.__webglFramebuffer[ue]=[];for(let pe=0;pe<T.mipmaps.length;pe++)J.__webglFramebuffer[ue][pe]=i.createFramebuffer()}else J.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)J.__webglFramebuffer[ue]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,pe=ge.length;ue<pe;ue++){const Te=n.get(ge[ue]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ue(F)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ue=0;ue<ge.length;ue++){const pe=ge[ue];J.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ue]);const Te=r.convert(pe.format,pe.colorSpace),B=r.convert(pe.type),he=E(pe.internalFormat,Te,B,pe.normalized,pe.colorSpace,F.isXRRenderTarget===!0),oe=yt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,he,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,J.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),mn(J.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Je(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Ft(J.__webglFramebuffer[ue][pe],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,pe);else Ft(J.__webglFramebuffer[ue],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);D(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ue=0,pe=ge.length;ue<pe;ue++){const Te=ge[ue],B=n.get(Te);let he=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,B.__webglTexture),Je(he,Te),Ft(J.__webglFramebuffer,F,Te,i.COLOR_ATTACHMENT0+ue,he,0),D(Te)&&b(he)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Me.__webglTexture),Je(ue,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Ft(J.__webglFramebuffer[pe],F,T,i.COLOR_ATTACHMENT0,ue,pe);else Ft(J.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,ue,0);D(T)?b(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Nn(F)}function V(F){const T=F.textures;for(let J=0,Me=T.length;J<Me;J++){const ge=T[J];if(D(ge)&&ge.mipmapsAutoUpdate===!0){const Ee=C(F),Ie=n.get(ge).__webglTexture;t.bindTexture(Ee,Ie),b(Ee),t.unbindTexture()}}}const gn=[];function $t(F){if(F.samples>0){if(Ue(F)===!1){const T=F.textures,J=F.width,Me=F.height;let ge=i.COLOR_BUFFER_BIT;const Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(F),ue=T.length>1;if(ue)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);const B=n.get(T[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,J,Me,0,0,J,Me,ge,i.NEAREST),c===!0&&(gn.length=0,gn.push(i.COLOR_ATTACHMENT0+Te),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&gn.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);const B=n.get(T[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function yt(F){return Math.min(s.maxSamples,F.samples)}function Ue(F){const T=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(F){const T=a.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function Qe(F,T){const J=F.colorSpace,Me=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Gn&&J!==ji&&(Et.getTransfer(J)===Ut?(Me!==ii||ge!==Hn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",J)),T}function tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Be,this.resetTextureUnits=ae,this.getTextureUnits=le,this.setTextureUnits=we,this.setTexture2D=Le,this.setTexture2DArray=Ne,this.setTexture3D=Ge,this.setTextureCube=Ae,this.rebindTextures=Ln,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Ue,this.dispose=re}function uM(i,e){function t(n,s=ji){let r;const a=Et.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===uh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===ii)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===ka||n===Ba||n===za||n===$a)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===Ml||n===yl||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===El||n===Tl||n===wl||n===Al||n===Xa||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===El)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Ll||n===Pl||n===Il||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol||n===kl||n===Bl||n===zl||n===$l||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Xl||n===Ka||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fM=`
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

}`;class pM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ph(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ps({vertexShader:hM,fragmentShader:fM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ai(new ro(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mM extends is{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,_=null;const y=typeof XRWebGLBinding<"u",m=new pM,g={},S=t.getContextAttributes();let D=null,b=null;const C=[],E=[],v=new gt;let w=null,k=null;const U=new $n;U.viewport=new zt;const $=new $n;$.viewport=new zt;const G=[U,$],te=new g0;let O=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Le=C[ne];return Le===void 0&&(Le=new Do,C[ne]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ne){let Le=C[ne];return Le===void 0&&(Le=new Do,C[ne]=Le),Le.getGripSpace()},this.getHand=function(ne){let Le=C[ne];return Le===void 0&&(Le=new Do,C[ne]=Le),Le.getHandSpace()};function H(ne){const Le=E.indexOf(ne.inputSource);if(Le===-1)return;const Ne=C[Le];Ne!==void 0&&(Ne.update(ne.inputSource,ne.frame,l||a),Ne.dispatchEvent({type:ne.type,data:ne.inputSource}))}function j(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",me);for(let ne=0;ne<C.length;ne++){const Le=E[ne];Le!==null&&(E[ne]=null,C[ne].disconnect(Le))}O=null,re=null,m.reset();for(const ne in g)delete g[ne];if(e.setRenderTarget(D),p=null,f=null,h=null,s=null,b=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),k!==null){const ne=k.camera;ne.fov=k.fov,ne.zoom=k.zoom,ne.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",j),s.addEventListener("inputsourceschange",me),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ge=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?Qi:ts,Ge=S.stencil?Js:yi);const et={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ri(f.textureWidth,f.textureHeight,{format:ii,type:Hn,depthTexture:new Qs(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ri(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function me(ne){for(let Le=0;Le<ne.removed.length;Le++){const Ne=ne.removed[Le],Ge=E.indexOf(Ne);Ge>=0&&(E[Ge]=null,C[Ge].disconnect(Ne))}for(let Le=0;Le<ne.added.length;Le++){const Ne=ne.added[Le];let Ge=E.indexOf(Ne);if(Ge===-1){for(let et=0;et<C.length;et++)if(et>=E.length){E.push(Ne),Ge=et;break}else if(E[et]===null){E[et]=Ne,Ge=et;break}if(Ge===-1)break}const Ae=C[Ge];Ae&&Ae.connect(Ne)}}function K(ne,Le){Le===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Le.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Le=ne.near,Ne=ne.far;m.texture!==null&&(m.depthNear>0&&(Le=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),te.near=$.near=U.near=Le,te.far=$.far=U.far=Ne,(O!==te.near||re!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),O=te.near,re=te.far),te.layers.mask=ne.layers.mask|6,U.layers.mask=te.layers.mask&-5,$.layers.mask=te.layers.mask&-3;const Ge=ne.parent,Ae=te.cameras;K(te,Ge);for(let et=0;et<Ae.length;et++)K(Ae[et],Ge);te.projectionMatrix.copy(U.projectionMatrix),te.projectionMatrixInverse.copy(U.projectionMatrixInverse),k===null&&ne.isPerspectiveCamera&&(k={camera:ne,fov:ne.fov,zoom:ne.zoom}),ae(ne,te,Ge)};function ae(ne,Le,Ne){Ne===null?ne.matrix.copy(Le.matrixWorld):(ne.matrix.copy(Ne.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Le.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Le.projectionMatrix),ne.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=js*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(te)},this.getCameraTexture=function(ne){return g[ne]};let le=null;function we(ne,Le){if(u=Le.getViewerPose(l||a),_=Le,u!==null){const Ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ge=!1;Ne.length!==te.cameras.length&&(te.cameras.length=0,Ge=!0);for(let $e=0;$e<Ne.length;$e++){const Je=Ne[$e];let ct=null;if(p!==null)ct=p.getViewport(Je);else{const Vt=h.getViewSubImage(f,Je);ct=Vt.viewport,$e===0&&(e.setRenderTargetTextures(b,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(b))}let nt=G[$e];nt===void 0&&(nt=new $n,nt.layers.enable($e),nt.viewport=new zt,G[$e]=nt),nt.matrix.fromArray(Je.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Je.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ct.x,ct.y,ct.width,ct.height),$e===0&&(te.matrix.copy(nt.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),Ge===!0&&te.cameras.push(nt)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const $e=h.getDepthInformation(Ne[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let $e=0;$e<Ne.length;$e++){const Je=Ne[$e].camera;if(Je){let ct=g[Je];ct||(ct=new Ph,g[Je]=ct);const nt=h.getCameraImage(Je);ct.sourceTexture=nt}}}}for(let Ne=0;Ne<C.length;Ne++){const Ge=E[Ne],Ae=C[Ne];Ge!==null&&Ae!==void 0&&Ae.update(Ge,Le,l||a)}le&&le(ne,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),_=null}const Be=new Hh;Be.setAnimationLoop(we),this.setAnimationLoop=function(ne){le=ne},this.dispose=function(){}}}const gM=new _t,jh=new ht;jh.set(-1,0,0,0,1,0,0,0,1);function _M(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Oh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,D,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,S,D):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===On&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===On&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const S=e.get(g),D=S.envMap,b=S.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(b)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,D){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=D*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){const S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xM(i,e,t,n){let s={},r={};function a(S,D){const b=D.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,D){let b=s[S.id];b===void 0&&(_(S),b=c(S),s[S.id]=b,S.addEventListener("dispose",m));const C=D.program;n.updateUBOMapping(S,C);const E=e.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){const D=i.createBuffer(),b=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function l(S){const D=s[S.id],b=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let E=0,v=b.length;E<v;E++){const w=b[E];if(Array.isArray(w))for(let k=0,U=w.length;k<U;k++)u(w[k],E,k,C);else u(w,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,D,b,C){if(f(S,D,b,C)===!0){const E=S.__offset,v=S.value;if(Array.isArray(v)){let w=0;for(let k=0;k<v.length;k++){const U=v[k],$=y(U,!0);h(U,S.__data,w),w+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,D,b){typeof S=="number"||typeof S=="boolean"?D[b]=S:S.isMatrix3?(D[b]=S.elements[0],D[b+1]=S.elements[1],D[b+2]=S.elements[2],D[b+3]=0,D[b+4]=S.elements[3],D[b+5]=S.elements[4],D[b+6]=S.elements[5],D[b+7]=0,D[b+8]=S.elements[6],D[b+9]=S.elements[7],D[b+10]=S.elements[8],D[b+11]=0):ArrayBuffer.isView(S)?D.set(S.subarray(0,D.length-b),b):S.toArray(D,b)}function f(S,D,b,C){const E=S.value,v=D+"_"+b;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);const w=C[v];let k=!1;for(let U=0;U<E.length;U++)p(E[U],w,U)===!0&&(k=!0);return k}return p(E,C,v)}function p(S,D,b){if(D[b]===void 0)return typeof S=="number"||typeof S=="boolean"?D[b]=S:ArrayBuffer.isView(S)?D[b]=S.slice():D[b]=S.clone(),!0;{const C=D[b];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return D[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function _(S){const D=S.uniforms;let b=0;const C=16;for(let v=0,w=D.length;v<w;v++){const k=Array.isArray(D[v])?D[v]:[D[v]];for(let U=0,$=k.length;U<$;U++){const G=k[U],te=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(D[v])||Array.isArray(G.value);let re=b;for(let j=0,me=te.length;j<me;j++){const K=te[j],ae=y(K,O),le=b%C,we=le%ae.boundary,Be=le+we;b+=we,Be!==0&&C-Be<ae.storage&&(b+=C-Be),j===0&&(re=b),b+=ae.storage}const H=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new H((b-re)/Float32Array.BYTES_PER_ELEMENT),G.__offset=re}}const E=b%C;return E>0&&(b+=C-E),S.__size=b,S.__cache={},this}function y(S,D){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",S),D===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){const D=S.target;D.removeEventListener("dispose",m),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}const vM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hi=null;function MM(){return hi===null&&(hi=new yc(vM,16,16,fs,Si),hi.name="DFG_LUT",hi.minFilter=En,hi.magFilter=En,hi.wrapS=xi,hi.wrapT=xi,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}class fS{constructor(e={}){const{canvas:t=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Hn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const y=p,m=new Set([fc,hc,uc]),g=new Set([Hn,yi,Pr,Js,lc,cc]),S=new Uint32Array(4),D=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let C=null,E=null;const v=[],w=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let $=!1,G=null,te=null,O=null,re=null;this._outputColorSpace=bn;let H=0,j=0,me=null,K=-1,ae=null;const le=new zt,we=new zt;let Be=null;const ne=new st(0);let Le=0,Ne=t.width,Ge=t.height,Ae=1,et=null,Nt=null;const $e=new zt(0,0,Ne,Ge),Je=new zt(0,0,Ne,Ge);let ct=!1;const nt=new Ur,Vt=new bc;let Lt=!1,Yt=!1;const Ft=new _t,mn=new q,jt=new zt,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ln=!1;function nn(){return me===null?Ae:1}let V=n;function gn(A,z){return t.getContext(A,z)}let $t,yt,Ue,qt,Qe,tt,F,T,J,Me,ge,Ee,Ie,ue,pe,Te,B,he,oe,Re,Se,Ce,Ye;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),V===null){const z="webgl2";if(V=gn(z,A),V===null)throw gn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ot("WebGLRenderer: "+A.message),A}function dt(){$t=new Ex(V),$t.init(),Se=new uM(V,$t),yt=new fx(V,$t,e,Se),Ue=new cM(V,$t),yt.reversedDepthBuffer&&f&&Ue.buffers.depth.setReversed(!0),te=V.createFramebuffer(),O=V.createFramebuffer(),re=V.createFramebuffer(),qt=new Ax(V),Qe=new Yv,tt=new dM(V,$t,Ue,Qe,yt,Se,qt),F=new bx(U),T=new C0(V),Ce=new ux(V,T),J=new Tx(V,T,qt,Ce),Me=new Cx(V,J,T,Ce,qt),he=new Rx(V,yt,tt),pe=new px(Qe),ge=new Kv(U,F,$t,yt,Ce,pe),Ee=new _M(U,Qe),Ie=new Jv,ue=new iM($t),B=new dx(U,F,Ue,Me,_,c),Te=new lM(U,Me,yt),Ye=new xM(V,qt,yt,Ue),oe=new hx(V,$t,qt),Re=new wx(V,$t,qt),qt.programs=ge.programs,U.capabilities=yt,U.extensions=$t,U.properties=Qe,U.renderLists=Ie,U.shadowMap=Te,U.state=Ue,U.info=qt}y!==Hn&&(k=new Px(y,t.width,t.height,o,s,r));const ye=new mM(U,V);this.xr=ye,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=$t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(Ne,Ge,!1))},this.getSize=function(A){return A.set(Ne,Ge)},this.setSize=function(A,z,se=!0){if(ye.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=A,Ge=z,t.width=Math.floor(A*Ae),t.height=Math.floor(z*Ae),se===!0&&(t.style.width=A+"px",t.style.height=z+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Ne*Ae,Ge*Ae).floor()},this.setDrawingBufferSize=function(A,z,se){Ne=A,Ge=z,Ae=se,t.width=Math.floor(A*se),t.height=Math.floor(z*se),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(y===Hn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,z,se,X){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,z,se,X),Ue.viewport(le.copy($e).multiplyScalar(nn()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,z,se,X){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,z,se,X),Ue.scissor(we.copy(Je).multiplyScalar(nn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){Ue.setScissorTest(ct=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,se=!0){let X=0;if(A){let Y=!1;if(me!==null){const Pe=me.texture.format;Y=m.has(Pe)}if(Y){const Pe=me.texture.type,He=g.has(Pe),De=B.getClearColor(),Oe=B.getClearAlpha(),Xe=De.r,rt=De.g,at=De.b;He?(S[0]=Xe,S[1]=rt,S[2]=at,S[3]=Oe,V.clearBufferuiv(V.COLOR,0,S)):(D[0]=Xe,D[1]=rt,D[2]=at,D[3]=Oe,V.clearBufferiv(V.COLOR,0,D))}else X|=V.COLOR_BUFFER_BIT}z&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),B.dispose(),Ie.dispose(),ue.dispose(),tt.dispose(),Qe.dispose(),F.dispose(),Me.dispose(),J.dispose(),Ce.dispose(),Ye.dispose(),ge.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ar),ye.removeEventListener("sessionend",ki),jn.stop()};function je(A){A.preventDefault(),Za("WebGLRenderer: Context Lost."),$=!0}function ft(){Za("WebGLRenderer: Context Restored."),$=!1;const A=qt.autoReset,z=Te.enabled,se=Te.autoUpdate,X=Te.needsUpdate,Y=Te.type;dt(),qt.autoReset=A,Te.enabled=z,Te.autoUpdate=se,Te.needsUpdate=X,Te.type=Y}function Fe(A){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function At(A){const z=A.target;z.removeEventListener("dispose",At),Pt(z)}function Pt(A){di(A),Qe.remove(A)}function di(A){const z=Qe.get(A).programs;z!==void 0&&(z.forEach(function(se){ge.releaseProgram(se)}),A.isShaderMaterial&&ge.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,se,X,Y,Pe){z===null&&(z=Nn);const He=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,De=gs(A,z,se,X,Y);Ue.setMaterial(X,He);let Oe=se.index,Xe=1;if(X.wireframe===!0){if(Oe=J.getWireframeAttribute(se),Oe===void 0)return;Xe=2}const rt=se.drawRange,at=se.attributes.position;let ze=rt.start*Xe,vt=(rt.start+rt.count)*Xe;Pe!==null&&(ze=Math.max(ze,Pe.start*Xe),vt=Math.min(vt,(Pe.start+Pe.count)*Xe)),Oe!==null?(ze=Math.max(ze,0),vt=Math.min(vt,Oe.count)):at!=null&&(ze=Math.max(ze,0),vt=Math.min(vt,at.count));const Ht=vt-ze;if(Ht<0||Ht===1/0)return;Ce.setup(Y,X,De,se,Oe);let Bt,Rt=oe;if(Oe!==null&&(Bt=T.get(Oe),Rt=Re,Rt.setIndex(Bt)),Y.isMesh)X.wireframe===!0?(Ue.setLineWidth(X.wireframeLinewidth*nn()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(Y.isLine){let ln=X.linewidth;ln===void 0&&(ln=1),Ue.setLineWidth(ln*nn()),Y.isLineSegments?Rt.setMode(V.LINES):Y.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else Y.isPoints?Rt.setMode(V.POINTS):Y.isSprite&&Rt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ln=Y._multiDrawStarts,Ve=Y._multiDrawCounts,cn=Y._multiDrawCount,wt=Oe?T.get(Oe).bytesPerElement:1,Wn=Qe.get(X).currentProgram.getUniforms();for(let dn=0;dn<cn;dn++)Wn.setValue(V,"_gl_DrawID",dn),Rt.render(ln[dn]/wt,Ve[dn])}else if(Y.isInstancedMesh)Rt.renderInstances(ze,Ht,Y.count);else if(se.isInstancedBufferGeometry){const ln=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ve=Math.min(se.instanceCount,ln);Rt.renderInstances(ze,Ht,Ve)}else Rt.render(ze,Ht)};function xt(A,z,se,X){G!==null&&A.isNodeMaterial&&G.setObject(X,A),Lt===!0&&pe.setState(A,se,!1),A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,zi(A,z,X),A.side=es,A.needsUpdate=!0,zi(A,z,X),A.side=_i):zi(A,z,X)}this.compile=function(A,z,se=null){se===null&&(se=A),G!==null&&G.renderStart(A,z,se),E=ue.get(se),E.init(z),w.push(E),se.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),A!==se&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Yt=this.localClippingEnabled,Lt=pe.init(this.clippingPlanes,Yt),Lt===!0&&pe.setGlobalState(this.clippingPlanes,z),G!==null&&Te.render(E.state.shadowsArray,se,z);const X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){const De=Pe[He];xt(De,se,z,Y),X.add(De)}else xt(Pe,se,z,Y),X.add(Pe)}),E=w.pop(),G!==null&&G.renderEnd(),X},this.compileAsync=function(A,z,se=null){const X=this.compile(A,z,se);return new Promise(Y=>{function Pe(){if(X.forEach(function(He){const Oe=Qe.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&X.delete(He)}),X.size===0){Y(A);return}setTimeout(Pe,10)}$t.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ss=null;function Vr(A){ss&&ss(A)}function ar(){jn.stop()}function ki(){jn.start()}const jn=new Hh;jn.setAnimationLoop(Vr),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(A){ss=A,ye.setAnimationLoop(A),A===null?jn.stop():jn.start()},ye.addEventListener("sessionstart",ar),ye.addEventListener("sessionend",ki),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;G!==null&&G.renderStart(A,z);const se=ye.enabled===!0&&ye.isPresenting===!0,X=k!==null&&(me===null||se)&&k.begin(U,me);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(z),z=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,z,me),E=ue.get(A,w.length),E.init(z),E.state.textureUnits=tt.getTextureUnits(),w.push(E),Ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Vt.setFromArrayCamera(z):nt.setFromProjectionMatrix(Ft,si,z.reversedDepth),Yt=this.localClippingEnabled,Lt=pe.init(this.clippingPlanes,Yt),C=Ie.get(A,v.length),C.init(),v.push(C),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const He=U.xr.getDepthSensingMesh();He!==null&&ms(He,z,-1/0,U.sortObjects)}ms(A,z,0,U.sortObjects),C.finish(),G!==null&&G.updateLights(E.state.lightsArray),U.sortObjects===!0&&C.sort(et,Nt),Ln=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ln&&B.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&pe.beginShadows();const Y=E.state.shadowsArray;if(Te.render(Y,A,z),Lt===!0&&pe.endShadows(),(X&&k.hasRenderPass())===!1){const He=C.opaque,De=C.transmissive;if(E.setupLights(),z.isArrayCamera){const Oe=z.cameras;if(De.length>0)for(let Xe=0,rt=Oe.length;Xe<rt;Xe++){const at=Oe[Xe];Wr(He,De,A,at)}Ln&&B.render(A);for(let Xe=0,rt=Oe.length;Xe<rt;Xe++){const at=Oe[Xe];sn(C,A,at,at.viewport)}}else De.length>0&&Wr(He,De,A,z),Ln&&B.render(A),sn(C,A,z)}me!==null&&j===0&&(tt.updateMultisampleRenderTarget(me),tt.updateRenderTargetMipmap(me)),X&&k.end(U),A.isScene===!0&&A.onAfterRender(U,A,z),Ce.resetDefaultState(),K=-1,ae=null,w.pop(),w.length>0?(E=w[w.length-1],tt.setTextureUnits(E.state.textureUnits),Lt===!0&&pe.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,G!==null&&G.renderEnd()};function ms(A,z,se,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const He=z.isArrayCamera?Vt:nt;if(!A.frustumCulled||A.intersectsFrustum(He)){X&&jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ft);const De=Me.update(A),Oe=A.material;Oe.visible&&C.push(A,De,Oe,se,jt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){const He=z.isArrayCamera?Vt:nt;if(!A.frustumCulled||A.intersectsFrustum(He)){const De=Me.update(A),Oe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),jt.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),jt.copy(De.boundingSphere.center)),jt.applyMatrix4(A.matrixWorld).applyMatrix4(Ft)),Array.isArray(Oe)){const Xe=De.groups;for(let rt=0,at=Xe.length;rt<at;rt++){const ze=Xe[rt],vt=Oe[ze.materialIndex];vt&&vt.visible&&C.push(A,De,vt,se,jt.z,ze,z)}}else Oe.visible&&C.push(A,De,Oe,se,jt.z,null,z)}}}const Pe=A.children;for(let He=0,De=Pe.length;He<De;He++)ms(Pe[He],z,se,X)}function sn(A,z,se,X){const{opaque:Y,transmissive:Pe,transparent:He}=A;E.setupLightsView(se),Lt===!0&&pe.setGlobalState(U.clippingPlanes,se),X&&Ue.viewport(le.copy(X)),Y.length>0&&Fn(Y,z,se),Pe.length>0&&Fn(Pe,z,se),He.length>0&&Fn(He,z,se),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Wr(A,z,se,X){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const ze=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ri(1,1,{generateMipmaps:!0,type:ze?Si:Hn,minFilter:vi,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Pe=E.state.transmissionRenderTarget[X.id],He=X.viewport||le;Pe.setSize(He.z*U.transmissionResolutionScale,He.w*U.transmissionResolutionScale);const De=U.getRenderTarget(),Oe=U.getActiveCubeFace(),Xe=U.getActiveMipmapLevel();U.setRenderTarget(Pe),U.getClearColor(ne),Le=U.getClearAlpha(),Le<1&&U.setClearColor(16777215,.5),U.clear(),Ln&&B.render(se);const rt=U.toneMapping;U.toneMapping=Fi;const at=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Lt===!0&&pe.setGlobalState(U.clippingPlanes,X),Fn(A,se,X),tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe),$t.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let vt=0,Ht=z.length;vt<Ht;vt++){const Bt=z[vt],{object:Rt,geometry:ln,material:Ve,group:cn}=Bt;if(Ve.side===_i&&Rt.layers.test(X.layers)){const wt=Ve.side;Ve.side=On,Ve.needsUpdate=!0,It(Rt,se,X,ln,Ve,cn),Ve.side=wt,Ve.needsUpdate=!0,ze=!0}}ze===!0&&(tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe))}U.setRenderTarget(De,Oe,Xe),U.setClearColor(ne,Le),at!==void 0&&(X.viewport=at),U.toneMapping=rt}function Fn(A,z,se){const X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Pe=A.length;Y<Pe;Y++){const He=A[Y],{object:De,geometry:Oe,group:Xe}=He;let rt=He.material;rt.allowOverride===!0&&X!==null&&(rt=X),De.layers.test(se.layers)&&It(De,z,se,Oe,rt,Xe)}}function It(A,z,se,X,Y,Pe){G!==null&&Y.isNodeMaterial&&G.setObject(A,Y),A.onBeforeRender(U,z,se,X,Y,Pe),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(U,z,se,X,A,Pe),Y.transparent===!0&&Y.side===_i&&Y.forceSinglePass===!1?(Y.side=On,Y.needsUpdate=!0,U.renderBufferDirect(se,z,X,Y,A,Pe),Y.side=es,Y.needsUpdate=!0,U.renderBufferDirect(se,z,X,Y,A,Pe),Y.side=_i):U.renderBufferDirect(se,z,X,Y,A,Pe),A.onAfterRender(U,z,se,X,Y,Pe)}function Bi(A){let z=0;for(const se of A)se.texture!==null&&z++;return z}function zi(A,z,se){z.isScene!==!0&&(z=Nn);const X=Qe.get(A),Y=E.state.lights,Pe=E.state.shadowsArray,He=Y.state.version,De=ge.getParameters(A,Y.state,Pe,z,se,E.state.lightProbeGridArray),Oe=ge.getProgramCacheKey(De);let Xe=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=F.get(A.envMap||X.environment,rt),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",At),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let at=Xe.get(Oe);if(at!==void 0){if(X.currentProgram===at&&X.lightsStateVersion===He)return rs(A,De),at}else De.uniforms=ge.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,se,De),A.onBeforeCompile(De,U),at=ge.acquireProgram(De,Oe),Xe.set(Oe,at),X.uniforms=De.uniforms;const ze=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=pe.uniform),rs(A,De),X.needsLights=lo(A),X.lightsStateVersion=He,X.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Bi(E.state.lightProbeGridArray),X.currentProgram=at,X.uniformsList=null,at}function qr(A,z,se,X,Y){const Pe=Qe.get(A),He=Pe.currentProgram.id+","+X+","+Y;let De=Pe.programVariants.get(He);return De===void 0?(De=zi(A,z,se),Pe.programVariants.set(He,De)):(Pe.currentProgram=De,Pe.uniformsList=null,Pe.outputColorSpace=X,Pe.toneMapping=Y),De}function Tn(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=Ha.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function rs(A,z){const se=Qe.get(A);se.outputColorSpace=z.outputColorSpace,se.batching=z.batching,se.batchingColor=z.batchingColor,se.instancing=z.instancing,se.instancingColor=z.instancingColor,se.instancingMorph=z.instancingMorph,se.skinning=z.skinning,se.morphTargets=z.morphTargets,se.morphNormals=z.morphNormals,se.morphColors=z.morphColors,se.morphTargetsCount=z.morphTargetsCount,se.numClippingPlanes=z.numClippingPlanes,se.numIntersection=z.numClipIntersection,se.vertexAlphas=z.vertexAlphas,se.vertexTangents=z.vertexTangents,se.toneMapping=z.toneMapping}function gs(A,z,se,X,Y){z.isScene!==!0&&(z=Nn),tt.resetTextureUnits();const Pe=z.fog,He=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,De=me===null?U.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Et.workingColorSpace,Oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=F.get(X.envMap||He,Oe),rt=X.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,at=!!se.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!se.morphAttributes.position,vt=!!se.morphAttributes.normal,Ht=!!se.morphAttributes.color;let Bt=Fi;X.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Bt=U.toneMapping);const Rt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ln=Rt!==void 0?Rt.length:0,Ve=Qe.get(X),cn=E.state.lights;if(Lt===!0&&(Yt===!0||A!==ae)){const Xt=A===ae&&X.id===K;pe.setState(X,A,Xt)}let wt=!1,Wn=!1;X.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==cn.state.version||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==Xe||X.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==pe.numPlanes||Ve.numIntersection!==pe.numIntersection)||Ve.vertexAlphas!==rt||Ve.vertexTangents!==at||Ve.morphTargets!==ze||Ve.morphNormals!==vt||Ve.morphColors!==Ht||Ve.morphTargetsCount!==ln||Ve.numLightProbeGrids!==Bi(E.state.lightProbeGridArray)?wt=!0:(Ve.outputColorSpace!==De||Ve.toneMapping!==Bt)&&(Wn=!0):(wt=!0,Ve.__version=X.version);let dn=Ve.currentProgram;(wt===!0||Wn===!0)&&(dn=Wn===!0?qr(X,z,Y,De,Bt):zi(X,z,Y),G&&X.isNodeMaterial&&G.onUpdateProgram(X,dn,Ve));let rn=!1,qn=!1,kn=!1;const Tt=dn.getUniforms(),un=Ve.uniforms;if(Ue.useProgram(dn.program)&&(rn=!0,qn=!0,kn=!0),X.id!==K&&(K=X.id,qn=!0),rn||ae!==A){Ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(V,"projectionMatrix",A.projectionMatrix),Tt.setValue(V,"viewMatrix",A.matrixWorldInverse);const an=Tt.map.cameraPosition;an!==void 0&&an.setValue(V,mn.setFromMatrixPosition(A.matrixWorld)),yt.logarithmicDepthBuffer&&Tt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),ae!==A&&(ae=A,qn=!0,kn=!0)}if(Ve.needsLights&&(cn.state.sunShadowMap.length>0&&Tt.setValue(V,"sunShadowMap",cn.state.sunShadowMap,tt),cn.state.directionalShadowMap.length>0&&Tt.setValue(V,"directionalShadowMap",cn.state.directionalShadowMap,tt),cn.state.spotShadowMap.length>0&&Tt.setValue(V,"spotShadowMap",cn.state.spotShadowMap,tt),cn.state.pointShadowMap.length>0&&Tt.setValue(V,"pointShadowMap",cn.state.pointShadowMap,tt)),Y.isSkinnedMesh){Tt.setOptional(V,Y,"bindMatrix"),Tt.setOptional(V,Y,"bindMatrixInverse");const Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Tt.setValue(V,"boneTexture",Xt.boneTexture,tt))}Y.isBatchedMesh&&(Tt.setOptional(V,Y,"batchingTexture"),Tt.setValue(V,"batchingTexture",Y._matricesTexture,tt),Tt.setOptional(V,Y,"batchingIdTexture"),Tt.setValue(V,"batchingIdTexture",Y._indirectTexture,tt),Tt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Tt.setValue(V,"batchingColorTexture",Y._colorsTexture,tt));const Un=se.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&he.update(Y,se,dn),(qn||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,Tt.setValue(V,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=MM()),qn){if(Tt.setValue(V,"toneMappingExposure",U.toneMappingExposure),Ve.needsLights&&_s(un,kn),Pe&&X.fog===!0&&Ee.refreshFogUniforms(un,Pe),Ee.refreshMaterialUniforms(un,X,Ae,Ge,E.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Xt=b;let an=0;for(const Qn of E.state.lightProbeGridArray)Qn.texture!==null&&(Xt.textures[an]=Qn.texture,Xt.min[an]=Qn.boundingBox.min,Xt.max[an]=Qn.boundingBox.max,Xt.resolution[an]=Qn.resolution,an++);for(const Qn in Xt)Xt[Qn].length=an;un.probesSH.value=Xt.textures,un.probesMin.value=Xt.min,un.probesMax.value=Xt.max,un.probesResolution.value=Xt.resolution}Ha.upload(V,Tn(Ve),un,tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ha.upload(V,Tn(Ve),un,tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(V,"center",Y.center),Tt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),Tt.setValue(V,"normalMatrix",Y.normalMatrix),Tt.setValue(V,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Xt=X.uniformsGroups;for(let an=0,Qn=Xt.length;an<Qn;an++){const wn=Xt[an];Ye.update(wn,dn),Ye.bind(wn,dn)}}return dn}function _s(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function lo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(A,z,se){const X=Qe.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=z,Qe.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:se,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const se=Qe.get(A);se.__webglFramebuffer=z,se.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,se=0){me=A,H=z,j=se;let X=null,Y=!1,Pe=!1;if(A){const De=Qe.get(A);if(De.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(V.FRAMEBUFFER,De.__webglFramebuffer),le.copy(A.viewport),we.copy(A.scissor),Be=A.scissorTest,Ue.viewport(le),Ue.scissor(we),Ue.setScissorTest(Be),K=-1;return}else if(De.__webglFramebuffer===void 0)tt.setupRenderTarget(A);else if(De.__hasExternalTextures)tt.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(De.__boundDepthTexture!==rt){if(rt!==null&&Qe.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);const Xe=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?X=Xe[z][se]:X=Xe[z],Y=!0):A.samples>0&&tt.useMultisampledRTT(A)===!1?X=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[se]:X=Xe,le.copy(A.viewport),we.copy(A.scissor),Be=A.scissorTest}else le.copy($e).multiplyScalar(Ae).floor(),we.copy(Je).multiplyScalar(Ae).floor(),Be=ct;if(se!==0&&(X=te),Ue.bindFramebuffer(V.FRAMEBUFFER,X)&&Ue.drawBuffers(A,X),Ue.viewport(le),Ue.scissor(we),Ue.setScissorTest(Be),Y){const De=Qe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,se)}else if(Pe){const De=z;for(let Oe=0;Oe<A.textures.length;Oe++){const Xe=Qe.get(A.textures[Oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Oe,Xe.__webglTexture,se,De)}}else if(A!==null&&se!==0){const De=Qe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,se)}K=-1};function Vn(A){const z=Qe.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=yt.textureFormatReadable(A.format),z.__typeReadable=yt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,se,X,Y,Pe,He,De=0){if(!(A&&A.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ue.bindFramebuffer(V.FRAMEBUFFER,Oe);try{const Xe=A.textures[De],rt=Xe.format,at=Xe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const ze=Vn(Xe);if(ze.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&se>=0&&se<=A.height-Y&&V.readPixels(z,se,X,Y,Se.convert(rt),Se.convert(at),Pe)}finally{const Xe=me!==null?Qe.get(me).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,z,se,X,Y,Pe,He,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(z>=0&&z<=A.width-X&&se>=0&&se<=A.height-Y){Ue.bindFramebuffer(V.FRAMEBUFFER,Oe);const Xe=A.textures[De],rt=Xe.format,at=Xe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const ze=Vn(Xe);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,vt),V.bufferData(V.PIXEL_PACK_BUFFER,Pe.byteLength,V.STREAM_READ),V.readPixels(z,se,X,Y,Se.convert(rt),Se.convert(at),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Ht=me!==null?Qe.get(me).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,Ht);const Bt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Gp(V,Bt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,vt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(vt),V.deleteSync(Bt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,se=0){const X=Math.pow(2,-se),Y=Math.floor(A.image.width*X),Pe=Math.floor(A.image.height*X),He=z!==null?z.x:0,De=z!==null?z.y:0;tt.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,se,0,0,He,De,Y,Pe),Ue.unbindTexture()},this.copyTextureToTexture=function(A,z,se=null,X=null,Y=0,Pe=0){let He,De,Oe,Xe,rt,at,ze,vt,Ht;const Bt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(se!==null)He=se.max.x-se.min.x,De=se.max.y-se.min.y,Oe=se.isBox3?se.max.z-se.min.z:1,Xe=se.min.x,rt=se.min.y,at=se.isBox3?se.min.z:0;else{const Tt=Math.pow(2,-Y);He=Math.floor(Bt.width*Tt),De=Math.floor(Bt.height*Tt),A.isDataArrayTexture?Oe=Bt.depth:A.isData3DTexture?Oe=Math.floor(Bt.depth*Tt):Oe=1,Xe=0,rt=0,at=0}X!==null?(ze=X.x,vt=X.y,Ht=X.z):(ze=0,vt=0,Ht=0);const Rt=Se.convert(z.format),ln=Se.convert(z.type);let Ve;z.isData3DTexture?(tt.setTexture3D(z,0),Ve=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(tt.setTexture2DArray(z,0),Ve=V.TEXTURE_2D_ARRAY):(tt.setTexture2D(z,0),Ve=V.TEXTURE_2D),Ue.activeTexture(V.TEXTURE0),Ue.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Ue.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ue.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);const cn=Ue.getParameter(V.UNPACK_ROW_LENGTH),wt=Ue.getParameter(V.UNPACK_IMAGE_HEIGHT),Wn=Ue.getParameter(V.UNPACK_SKIP_PIXELS),dn=Ue.getParameter(V.UNPACK_SKIP_ROWS),rn=Ue.getParameter(V.UNPACK_SKIP_IMAGES);Ue.pixelStorei(V.UNPACK_ROW_LENGTH,Bt.width),Ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bt.height),Ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),Ue.pixelStorei(V.UNPACK_SKIP_ROWS,rt),Ue.pixelStorei(V.UNPACK_SKIP_IMAGES,at);const qn=A.isDataArrayTexture||A.isData3DTexture,kn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const Tt=Qe.get(A),un=Qe.get(z),Un=Qe.get(Tt.__renderTarget),Xt=Qe.get(un.__renderTarget);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let an=0;an<Oe;an++)qn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,Y,at+an),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.get(z).__webglTexture,Pe,Ht+an)),V.blitFramebuffer(Xe,rt,Xe+He,rt+De,ze,vt,ze+He,vt+De,V.DEPTH_BUFFER_BIT,V.NEAREST);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Qe.has(A)){const Tt=Qe.get(A),un=Qe.get(z);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,O),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,re);for(let Un=0;Un<Oe;Un++)qn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.__webglTexture,Y,at+Un):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Tt.__webglTexture,Y),kn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,un.__webglTexture,Pe,Ht+Un):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,un.__webglTexture,Pe),Y!==0?V.blitFramebuffer(Xe,rt,Xe+He,rt+De,ze,vt,ze+He,vt+De,V.COLOR_BUFFER_BIT,V.NEAREST):kn?V.copyTexSubImage3D(Ve,Pe,ze,vt,Ht+Un,Xe,rt,He,De):V.copyTexSubImage2D(Ve,Pe,ze,vt,Xe,rt,He,De);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else kn?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ve,Pe,ze,vt,Ht,He,De,Oe,Rt,ln,Bt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ve,Pe,ze,vt,Ht,He,De,Oe,Rt,Bt.data):V.texSubImage3D(Ve,Pe,ze,vt,Ht,He,De,Oe,Rt,ln,Bt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pe,ze,vt,He,De,Rt,ln,Bt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pe,ze,vt,Bt.width,Bt.height,Rt,Bt.data):V.texSubImage2D(V.TEXTURE_2D,Pe,ze,vt,He,De,Rt,ln,Bt);Ue.pixelStorei(V.UNPACK_ROW_LENGTH,cn),Ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt),Ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Wn),Ue.pixelStorei(V.UNPACK_SKIP_ROWS,dn),Ue.pixelStorei(V.UNPACK_SKIP_IMAGES,rn),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Ve),Ue.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&tt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?tt.setTextureCube(A,0):A.isData3DTexture?tt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?tt.setTexture2DArray(A,0):tt.setTexture2D(A,0),Ue.unbindTexture()},this.resetState=function(){H=0,j=0,me=null,Ue.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}function Du(i,e){if(e===Pp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Yl||e===gh){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Yl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Qh(i){const e=new Map,t=new Map,n=i.clone();return ef(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ef(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ef(i.children[n],e.children[n],t)}class yM extends sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new kM(t)}),this.register(function(t){return new BM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new Nu(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nu(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zM(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Rr.extractUrlBase(e);a=Rr.resolveURL(l,this.path)}else a=Rr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zh(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tf){try{a[bt.KHR_BINARY_GLTF]=new $M(e)}catch(h){s&&s(h);return}r=JSON.parse(a[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ey(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case bt.KHR_MATERIALS_UNLIT:a[h]=new EM;break;case bt.KHR_DRACO_MESH_COMPRESSION:a[h]=new HM(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:a[h]=new GM;break;case bt.KHR_MESH_QUANTIZATION:a[h]=new VM;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function SM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bM{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new st(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Gn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new p0(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new h0(u),l.distance=h;break;case"spot":l=new d0(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class EM{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return Hs}extendParams(e,t,n){const s=[];e.color=new st(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bn))}return Promise.all(s)}}class TM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class wM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new gt(r,r)}return Promise.all(s)}}class AM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class RM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class CM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class LM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class PM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class IM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}}class DM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class NM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bn)),Promise.all(s)}}class FM{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class UM{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?li:null}extendMaterialParams(e,t){const n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class OM{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class kM{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class BM{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Nu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}}class zM{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Kn.TRIANGLES&&l.mode!==Kn.TRIANGLE_STRIP&&l.mode!==Kn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(const _ of h){const y=new _t,m=new q,g=new Oi,S=new q(1,1,1),D=new Fm(_.geometry,_.material,f);for(let C=0;C<f;C++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,C),c.SCALE&&S.fromBufferAttribute(c.SCALE,C),D.setMatrixAt(C,y.compose(m,g,S));let b=null;for(const C in c)if(C==="_COLOR_0"){const E=c[C];D.instanceColor=new Ja(E.array,E.itemSize,E.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(b===null){const v=D.geometry;b=new yn,b.name=v.name;for(const w in v.attributes)b.setAttribute(w,v.attributes[w]);for(const w in v.morphAttributes)b.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&b.setIndex(v.index),b.morphTargetsRelative=v.morphTargetsRelative;for(const w of v.groups)b.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(b.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(b.boundingSphere=v.boundingSphere.clone()),b.drawRange.start=v.drawRange.start,b.drawRange.count=v.drawRange.count,b.userData=Object.assign({},v.userData),D.geometry=b}const E=c[C];b.setAttribute(C,new Ja(E.array,E.itemSize,E.normalized))}Jt.prototype.copy.call(D,_),this.parser.assignFinalMaterial(D),p.push(D)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const tf="glTF",_r=12,Fu={JSON:1313821514,BIN:5130562};class $M{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,_r),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-_r,r=new DataView(e,_r);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Fu.JSON){const l=new Uint8Array(e,_r+a,o);this.content=n.decode(l)}else if(c===Fu.BIN){const l=_r+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class HM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=tc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=tc[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],p=Xs[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(const _ in p.attributes){const y=p.attributes[_],m=c[_];m!==void 0&&(y.normalized=m)}h(p)},o,l,Gn,f)})})}}class GM{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class VM{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}}class nf extends tr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,_=e*l,y=_-l,m=-2*p+3*f,g=p-f,S=1-m,D=g-f+h;for(let b=0;b!==o;b++){const C=a[y+b+o],E=a[y+b+c]*u,v=a[_+b+o],w=a[_+b]*u;r[b]=S*C+D*E+m*v+g*w}return r}}const WM=new Oi;class qM extends nf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return WM.fromArray(r).normalize().toArray(r),r}}const Kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uu={9728:hn,9729:En,9984:ch,9985:Oa,9986:Sr,9987:vi},Ou={33071:xi,33648:qa,10497:Zs},il={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XM={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Ir},sl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ac({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:es})),i.DefaultMaterial}function ds(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function YM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ZM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JM(i){let e;const t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rl(t.attributes):e=i.indices+":"+rl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+rl(i.targets[n]);return e}function rl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const QM=new _t;class ey{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new SM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new l0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new m0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ds(r,o,s),mi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Rr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=il[s.type],o=Xs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Jn(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=il[s.type],l=Xs[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let y,m;if(p&&p!==h){const g=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let D=t.cache.get(S);D||(y=new l(o,g*p,s.count*p/u),D=new wm(y,p/u),t.cache.add(S,D)),m=new Mc(D,c,f%p/u,_)}else o===null?y=new l(s.count*c):y=new l(o,f,s.count*c),m=new Jn(y,c,_);if(s.sparse!==void 0){const g=il.SCALAR,S=Xs[s.sparse.indices.componentType],D=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,C=new S(a[1],D,s.sparse.count*g),E=new l(a[2],b,s.sparse.count*c);o!==null&&(m=new Jn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,w=C.length;v<w;v++){const k=C[v];if(m.setX(k,E[v*c]),c>=2&&m.setY(k,E[v*c+1]),c>=3&&m.setZ(k,E[v*c+2]),c>=4&&m.setW(k,E[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Uu[f.magFilter]||En,u.minFilter=Uu[f.minFilter]||vi,u.wrapS=Ou[f.wrapS]||Zs,u.wrapT=Ou[f.wrapT]||Zs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hn&&u.minFilter!==En,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,_){t.parse(f,p,_)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,_){let y=p;t.isImageBitmapLoader===!0&&(y=function(m){const g=new Mn(m);g.needsUpdate=!0,p(g)}),t.load(Rr.resolveURL(f,r.path),y,void 0,_)})})}const h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),mi(f,a),f.userData.mimeType=a.mimeType||jM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Rh,Mi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Ec,Mi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ac}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){const h=s[bt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Gn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,bn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_i);const u=r.alphaMode||sl.OPAQUE;if(u===sl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===sl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Hs&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new gt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Hs&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Hs){const h=r.emissiveFactor;o.emissive=new st().setRGB(h[0],h[1],h[2],Gn)}return r.emissiveTexture!==void 0&&a!==Hs&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,bn)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&ds(s,h,r),h})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return ku(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=JM(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=ku(new yn,l,t),l.mode===Kn.TRIANGLE_STRIP?f=f.then(p=>Du(p,gh)):l.mode===Kn.TRIANGLE_FAN&&(f=f.then(p=>Du(p,Yl))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?KM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,_=u.length;p<_;p++){const y=u[p],m=a[p];let g;const S=l[p];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0){const D=r.isSkinnedMesh===!0,b=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");D&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=D&&b?new Im(y,S):new ai(y,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Kn.LINES)g=new Ah(y,S);else if(m.mode===Kn.LINE_STRIP)g=new Tc(y,S);else if(m.mode===Kn.LINE_LOOP)g=new Om(y,S);else if(m.mode===Kn.POINTS)g=new km(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ZM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),mi(g,r),m.extensions&&ds(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,_=h.length;p<_;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&ds(s,h[0],r),h[0];const f=new hs;r.extensions&&ds(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,_=h.length;p<_;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $n(am.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Cc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const f=new _t;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sc(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const p=s.channels[h],_=s.samplers[p.sampler],y=p.target,m=y.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,S=s.parameters!==void 0?s.parameters[_.output]:_.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",S)),l.push(_),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],p=h[1],_=h[2],y=h[3],m=h[4],g=[];for(let D=0,b=f.length;D<b;D++){const C=f[D],E=p[D],v=_[D],w=y[D],k=m[D];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();const U=n._createAnimationTracks(C,E,v,w,k);if(U)for(let $=0;$<U.length;$++)g.push(U[$])}const S=new t0(r,void 0,g);return mi(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,QM)});for(let p=0,_=h.length;p<_;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,_=h[0];u.pivot=new q().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new wh:l.length>1?u=new hs:l.length===1?u=l[0]:u=new Jt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),mi(u,r),r.extensions&&ds(n,u,r),r.matrix!==void 0){const h=new _t;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new hs;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&ds(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const f=c[u];f.parent!==null?r.add(Qh(f)):r.add(f)}const l=u=>{const h=new Map;for(const[f,p]of s.associations)(f instanceof Mi||f instanceof Mn)&&h.set(f,p);return u.traverse(f=>{const p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}qi[r.path]===qi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(qi[r.path]){case qi.weights:u=Or;break;case qi.rotation:u=kr;break;case qi.translation:case qi.scale:u=eo;break;default:switch(n.itemSize){case 1:u=Or;break;case 2:case 3:default:u=eo;break}break}const h=s.interpolation!==void 0?XM[s.interpolation]:Dr,f=this._getArrayFromAccessor(n);for(let p=0,_=c.length;p<_;p++){const y=new u(c[p]+"."+qi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof kr?qM:nf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ty(i,e,t){const n=e.attributes,s=new oi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new q(c[0],c[1],c[2]),new q(l[0],l[1],l[2])),o.normalized){const u=nc(Xs[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new q,c=new q;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const y=nc(Xs[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ei;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ku(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=tc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Et.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),mi(i,e),ty(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?YM(i,e.targets,t):i})}function ny(i,e,t){const n=m=>[i[m][0]*e,i[m][1]*t],s=(m,g)=>[(m[0]+g[0])/2,(m[1]+g[1])/2],r=s(n(33),n(133)),a=s(n(362),n(263)),o=Math.atan2(a[1]-r[1],a[0]-r[0]),c=Math.cos(-o),l=Math.sin(-o),u=s(r,a),h=Math.hypot(a[0]-r[0],a[1]-r[1])||1,f=m=>{const[g,S]=n(m),D=g-u[0],b=S-u[1];return[(D*c-b*l)/h,(D*l+b*c)/h]},p=(m,g)=>Math.abs(f(m)[0]-f(g)[0]),_=(m,g)=>Math.abs(f(m)[1]-f(g)[1]),y=(f(454)[0]-f(1)[0])/Math.max(1e-6,f(1)[0]-f(234)[0]);return{F:{faceW:p(234,454),faceH:_(10,152),jawW:p(172,397),jawW2:p(58,288),lowJaw:p(150,379),chinW:p(176,400),eyeW:(p(33,133)+p(362,263))/2,eyeOpen:(_(159,145)+_(386,374))/2,eyeIn:p(133,362),noseW:p(129,358),alarW:p(64,294),nostril:p(98,327),noseL:_(168,2),noseTip:_(168,1),mouthW:p(61,291),upLip:_(0,13),lowLip:_(14,17),lipsH:_(0,17),chinH:_(17,152),philtrum:_(2,0),forehead:_(10,168),browEye:(_(105,159)+_(334,386))/2,browSpan:p(70,300),cheekLow:p(123,352),midFace:_(168,0)},yaw:y,roll:o*180/Math.PI,D:h}}const Cn={feats:["faceW","faceH","jawW","jawW2","lowJaw","chinW","eyeW","eyeOpen","eyeIn","noseW","alarW","nostril","noseL","noseTip","mouthW","upLip","lowLip","lipsH","chinH","philtrum","forehead","browEye","browSpan","cheekLow","midFace"],sig:[.02,.03,.03,.03,.03,.04,.03,.1,.03,.03,.03,.03,.03,.03,.03,.12,.12,.08,.05,.08,.08,.1,.04,.03,.03],sliders:["head/head-scale-horiz","head/head-scale-vert","head/head-fat","head/head-oval","head/head-round","head/head-square","head/head-triangular","head/head-invertedtriangular","chin/chin-height","chin/chin-jaw-drop","chin/chin-bones","nose/nose-scale-horiz","nose/nose-scale-vert","nose/nose-nostrils-width","mouth/mouth-scale-horiz","mouth/mouth-scale-vert","mouth/mouth-upperlip-volume","mouth/mouth-lowerlip-volume","mouth/mouth-trans:down|up","eyes/eye-scale","eyes/eye-trans","eyes/eye-height2","forehead/forehead-scale-vert","eyebrows/eyebrows-trans:down|up"],uni:[0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],k:{f:{F0:[2.1761,2.5423,1.764,1.9464,1.2592,.7303,.4551,.148,.5449,.6449,.5953,.5226,.7626,.6702,.7684,.083,.1326,.2179,.5445,.2621,.7552,.2616,1.8512,1.9447,1.0247],J:[[-.0382,-.4067,-.036,-.0411,-.0398,-.0327,-.022,-.0298,.022,-.0186,-.021,-.022,-.1297,-.1238,.0153,-.0143,-.0309,-.047,-.0787,-.0494,-.1019,-.033,-.0227,-.0215,-.1791],[.0244,.4332,.0262,.0262,.0309,.0268,.0033,.0187,-.0033,.018,.0221,.0227,.1348,.1253,.0109,.0157,.0284,.0451,.0995,.0484,.1053,.0389,.003,.0055,.1832],[.0908,.0042,.1498,.1615,.0841,.0316,-.0014,-.0096,.0014,.0179,.0151,.0137,-.0091,-.0199,-4e-4,-2e-4,-.0053,-.0047,.0161,.0126,-.0107,.0048,.0066,.0861,.0035],[.2,-.0204,.0727,.1087,.0091,-.0086,-.0134,-.0066,.0134,-.0104,-.0183,-.0137,.0031,.0115,-.037,-.0041,-.0021,-.0076,-.0262,-.0154,.0256,-.0023,.0418,.1264,-.0122],[.1933,-.0498,.0862,.127,.0118,-.0098,-.0244,-.0109,.0244,-.0216,-.0314,-.0269,-.0275,-.0321,-.0311,-.0028,-.0077,-.0119,-.0147,3e-4,.0041,-3e-4,.0257,.1268,-.0273],[.0626,.0648,.1347,.1301,.0891,.0344,.0017,-.0052,-.0017,.0311,.0312,.0255,.0032,-.0097,-.0025,3e-4,-.0195,-.0221,.0391,.0209,.0236,.0101,.0373,.078,.0242],[.1271,.0274,.2001,.2225,.1082,.0414,.0026,-.006,-.0026,.031,.0251,.0205,-.0061,-.021,-.0148,-.0054,5e-4,-.0034,.0177,.0196,-4e-4,.0098,.0328,.1401,.0134],[.0115,.0072,-.0795,-.0683,-.0501,-.013,6e-4,.0038,-6e-4,-.0203,-.0248,-.022,-.0028,-.0015,-.0981,-.0012,.0191,.015,-.0104,.0062,-7e-4,-.0045,.0095,-.0157,.0034],[3e-4,.2129,.0175,.0044,.0669,.0604,5e-4,-.0037,-5e-4,.0241,.0291,.0287,.0066,-.0028,.0159,7e-4,.0142,.0157,.1887,.0028,-8e-4,.0013,.0097,-.0084,.0093],[.0056,.0171,.0116,.0093,.0171,.0121,.0035,-.0011,-.0035,.0083,.0103,.0086,.0032,.0022,.0028,2e-4,-.0018,-.0016,.0116,.0029,.001,.0015,.0079,.0042,.0061],[.0245,.0105,.0593,.0556,.0435,.0185,2e-4,.0021,-2e-4,.0063,.0063,.0056,.0019,-3e-4,-.0032,-0,-.0022,-.0029,.0113,.0021,-.0019,.001,.0091,.0253,.004],[-7e-4,-.024,.0063,.0071,.008,.0078,0,6e-4,-0,.0102,.0087,.0072,-.011,-.0112,.0014,-3e-4,.0033,.0037,-.0043,.0011,-.0135,-.0031,7e-4,.0034,-.0099],[.0162,.0494,.0145,.0162,-.0083,-.0173,.0067,-7e-4,-.0067,.0118,.0139,.0156,.044,.0544,.0166,.0027,.0062,.0082,.0025,-.058,.0526,.0027,.0154,.023,-.014],[-.0041,-.0185,.0027,.002,.0034,.0031,-.005,1e-4,.005,.0035,.0032,.0035,-.0089,-.0075,-.0023,.0031,.002,.0057,-.0011,-.0047,-.0094,-.0023,-.0051,-.0024,-.0137],[-.021,-.0033,-.0147,-.0176,-.0117,-.0058,8e-4,6e-4,-8e-4,.0185,.0212,.0209,.006,.0078,.1247,-.0047,-.0038,-.0085,.0066,-.0114,.0041,-6e-4,-.0017,-.0039,-.0054],[-.0111,-.0105,-.0115,-.0087,-.0077,-.0039,-.0043,-.0018,.0043,-.0044,-.0043,-.0034,-0,9e-4,.0197,.0365,.0263,.0598,-.0387,-.0294,-.0022,.0013,-.0078,-.0091,-.0294],[-6e-4,.0013,6e-4,.0012,-.0039,-.0034,-.001,.0021,.001,.0028,.0026,.0024,.0039,.005,.0046,.0111,-.0104,7e-4,-.0099,.0038,.0028,-.001,-.0012,.003,.0077],[.003,.0029,.0045,.007,.0038,.0021,-.0028,1e-4,.0028,7e-4,7e-4,.0014,-.0023,-.0015,.0079,-.0058,.0297,.0217,-.0117,-.0044,-5e-4,-0,-3e-4,.0045,-.0066],[.012,-.032,.0483,.0401,.0398,.0202,.0033,.0027,-.0033,.0282,.0308,.0329,-.0283,-.0203,.0123,-.01,-.0117,-.0203,.1236,-.0864,-.0207,-.0085,.0085,.027,-.1146],[.0336,.0301,.0148,.0194,.0075,7e-4,.0272,.0161,-.0272,-.0054,-.0067,-.004,.0124,.0114,-4e-4,-4e-4,-.002,-.0024,.0106,-5e-4,.01,.0142,.0244,.0205,.0119],[-.1902,-.224,-.1558,-.1782,-.096,-.048,-.0294,-.0061,.0294,-.0243,-.0218,-.0201,-.0687,-.0624,-.0587,-.0078,-.0122,-.0194,-.0528,-.0229,-.0601,-.0202,-.0977,-.1371,-.0916],[-.0078,-.0126,-.0147,-.0135,-.0179,-.0128,.0012,.0293,-.0012,-.0132,-.0148,-.0125,-1e-4,-5e-4,-.0016,-.001,-9e-4,-.0011,-.0035,-.0044,-.0034,-.002,-.0164,-.0134,-.0045],[.0016,-.0058,5e-4,-.0022,-.0019,-.0025,.006,.003,-.006,-.0012,-.0012,-.0014,.0024,.0056,.0031,-3e-4,-4e-4,-.0014,-.0087,-.0038,.0057,-.0019,.0083,.0022,-.0015],[-.0161,-.0016,-.026,-.0252,-.0247,-.0166,-3e-4,.0035,3e-4,-.0097,-.0109,-.0084,.0119,.0102,-.0031,-.0019,-.0036,-.0055,-.0055,-.0028,3e-4,.0368,-.0086,-.0164,.0091]]},m:{F0:[2.157,2.7296,1.7251,1.9038,1.2393,.7267,.4408,.1332,.5592,.6705,.6254,.5514,.8308,.7455,.807,.0814,.1416,.2242,.5763,.2684,.8298,.2395,1.8141,1.9327,1.0993],J:[[-.0521,-.3805,-.0229,-.0311,-.0314,-.0294,-.0126,-.0244,.0126,-.0202,-.018,-.0183,-.1178,-.103,.002,-.0127,-.0317,-.0441,-.0678,-.0631,-.0876,-.0271,-.0255,-.03,-.181],[.045,.3996,.0297,.0315,.0418,.0386,.0144,.0275,-.0144,.0225,.0237,.0218,.1246,.1078,.0036,.0202,.0391,.0586,.0782,.0527,.0856,.0379,.0259,.0283,.1773],[.0647,.031,.1407,.1452,.0779,.027,-8e-4,7e-4,8e-4,.016,.0124,.0141,-.0057,-.0121,.0041,-.0039,-.001,-.0041,.0355,.0027,.0026,-.0011,.0046,.0782,-.003],[.1978,-.0399,.0802,.1165,.0307,.0055,.0109,.0126,-.0109,-.03,-.0352,-.0311,-.0159,-.0103,-.0145,-8e-4,-2e-4,-.001,-.0166,-.0149,.0085,-.0041,.0986,.1168,-.0308],[.1895,-.0789,.1068,.1446,.0364,.0028,-.0037,.0115,.0037,-.0304,-.0368,-.0305,-.0207,-.016,-.0097,.0049,-.0076,-.0043,-.0115,-.0297,-.0127,-.0038,.0607,.1241,-.0504],[.0613,.0276,.1647,.1643,.0986,.0312,.0061,.0012,-.0061,.0036,.0072,.0065,-.0028,-.0081,.0068,8e-4,-.0046,-.0054,.0311,.0014,.0033,4e-4,.0193,.0622,-.0014],[.0974,-.0309,.2009,.2137,.1035,.0289,-.0044,-.0021,.0044,.0124,.0083,.0107,-.0144,-.0197,.0217,.0036,-.0032,-.0011,.0112,-.0119,-.0148,-.0034,.0119,.1118,-.0262],[.0221,.0077,-.0492,-.0392,-.019,-.0027,4e-4,.0018,-4e-4,-.0224,-.0214,-.0206,-.0079,-.0073,-.0651,.0089,.0111,.0169,-.0029,.0029,-.0013,.0064,.031,-.0129,-.0051],[.0254,.204,.0475,.043,.0637,.0502,.0066,-1e-4,-.0066,.0429,.0443,.0454,.0173,.0092,.0365,9e-4,.0095,.0103,.1682,1e-4,.0081,.0016,.0144,.0302,.0174],[.0019,.0226,.0044,.0041,.0091,.0072,.001,7e-4,-.001,.0078,.0077,.0076,.002,.0026,.0019,.001,.0019,.0029,.0172,-.001,.0015,1e-4,.0063,.0049,.001],[.0284,.0255,.0707,.071,.0446,.0168,.0081,3e-4,-.0081,.0072,.007,.0067,.0022,.0011,-9e-4,-4e-4,-.001,-6e-4,.0195,-.0016,.006,-.002,.0138,.0319,7e-4],[-.0102,-.018,-.0033,-.0044,-.0027,-5e-4,-.0054,-.0063,.0054,.0149,.0136,.014,-.0105,-.0109,-.0097,3e-4,.0015,.0019,-.0066,.0023,-.005,.0029,-.0082,.0046,-.0083],[.0102,.0091,.0121,.0092,.0018,-.0085,.0015,.0063,-.0015,.0059,.0088,.0111,.0303,.0409,.0042,-.009,.0039,-.0051,-.0027,-.0472,.0337,-.0015,.0056,.0124,-.0168],[-.0027,-.0013,-4e-4,8e-4,-.003,-.0016,.0017,-.003,-.0017,.005,.0044,.0055,-.0052,-.0064,-.0034,.0028,.0033,.0061,.0023,2e-4,-.0048,-.0013,-.009,.0015,-.005],[.0036,.0068,-7e-4,-.0043,.0022,.0029,-.0024,.003,.0024,.0253,.0275,.0246,.0051,.0046,.1481,-.0066,-.0062,-.0128,.0113,-.0045,.0077,9e-4,.0136,.0175,6e-4],[.0159,.0194,-0,.006,-4e-4,.0019,.0094,8e-4,-.0094,-.0053,-.0085,-.0072,3e-4,-.0026,-.0069,.0298,.0317,.0624,-.0278,-.0171,.0016,-9e-4,.0067,.0056,-.0168],[-5e-4,5e-4,-.0047,-.006,-.0025,-.0018,-.0026,-3e-4,.0026,.0026,.0023,.0018,.002,.0031,.0034,.0045,-.0039,6e-4,-.0044,-7e-4,.0029,.0031,.0036,.0032,.0013],[.012,.017,.0072,.0107,.004,.0013,.0017,-7e-4,-.0017,8e-4,5e-4,6e-4,.003,.0038,.0131,-1e-4,.0265,.0256,-.0078,-.0082,.0043,.0015,.0057,.0058,-.0052],[-.0092,-.0265,.0253,.0197,.0203,.0098,-.0021,-.0059,.0021,.0147,.0193,.0209,-.0279,-.0227,.0234,-.0074,9e-4,-.0064,.1163,-.0867,-.0217,-.0015,-.0113,.0038,-.1147],[.0187,.024,.011,.015,.0028,-.0014,.0257,.01,-.0257,4e-4,-9e-4,-1e-4,.0123,.0105,.0074,-.0023,-8e-4,-.003,.0077,-.0014,.0083,.008,.0234,.013,.0109],[-.2004,-.2636,-.1684,-.1925,-.1045,-.0512,-.03,-.0094,.03,-.0359,-.034,-.0325,-.0844,-.0779,-.0882,-.0062,-.0103,-.0173,-.0648,-.0234,-.0737,-.0221,-.1087,-.1496,-.1078],[-.0027,.0017,-.0026,4e-4,-.0104,-.0095,.0095,.021,-.0095,-.0085,-.0083,-.0058,.0113,.0116,-.0099,.0013,-5e-4,.0016,-.0035,-.0056,-.0021,.0042,-.0068,-.0059,.0058],[-.0215,-.0165,-.0079,-.0119,-.0017,-7e-4,-.0032,-.003,.0032,.0034,.0054,.0039,-.0037,-.0029,-.013,.0015,4e-4,.0011,-.0117,.0014,-.0037,7e-4,-.0133,-.0135,-.0023],[-.0011,.0146,-.0139,-.0104,-.0149,-.0117,.0037,.0027,-.0037,-.0043,-.0071,-.0051,.0158,.0141,-.0107,-.0013,7e-4,-6e-4,-.0068,.0045,.0017,.0295,-.0046,.0027,.0203]]}}},iy=.6,sf=.8;function sy(i,e="f",{strength:t=1,tau:n=iy,sig:s=sf}={}){const r=Cn.k[e]||Cn.k.f,a=Cn.sliders.length,o=Cn.feats.length,c=Cn.feats.map((b,C)=>1/(Cn.sig[C]*s*r.F0[C])),l=Cn.feats.map((b,C)=>(i[b]==null?0:i[b]-r.F0[C])*c[C]),u=r.J.map(b=>b.map((C,E)=>C*c[E])),h=Array.from({length:a},(b,C)=>Array.from({length:a},(E,v)=>{let w=0;for(let k=0;k<o;k++)w+=u[C][k]*u[v][k];return w+(C===v?1/(n*n):0)})),f=u.map(b=>b.reduce((C,E,v)=>C+E*l[v],0));let p=Array(a).fill(1),_=1;for(let b=0;b<40;b++){const C=h.map(E=>E.reduce((v,w,k)=>v+w*p[k],0));_=Math.hypot(...C),p=C.map(E=>E/_)}const y=Cn.uni.map(b=>b?0:-1);let m=Array(a).fill(0),g=m.slice(),S=1;for(let b=0;b<600;b++){const C=h.map((w,k)=>w.reduce((U,$,G)=>U+$*g[G],0)-f[k]),E=g.map((w,k)=>Math.max(y[k],Math.min(1,w-C[k]/_))),v=(1+Math.sqrt(1+4*S*S))/2;g=E.map((w,k)=>w+(S-1)/v*(w-m[k])),m=E,S=v}const D={};return Cn.sliders.forEach((b,C)=>{const E=Math.round(m[C]*t*100)/100;Math.abs(E)>=.03&&(D[b]=Math.max(y[C],Math.min(1,E)))}),D}const rf=i=>Object.fromEntries(Cn.feats.map((e,t)=>[e,i==null?void 0:i[t]])),Bu=i=>Array.isArray(i==null?void 0:i.fp)&&i.fp.length===Cn.feats.length?sy(rf(i.fp),i.k==="m"?"m":"f",{strength:i.fs??1}):null,zu={faceW:["cara mais larga","cara mais estreita"],faceH:["cara mais comprida","cara mais curta"],jawW:["maxilar mais largo","maxilar mais estreito"],chinW:["queixo mais largo","queixo mais fino"],chinH:["queixo mais alto","queixo mais curto"],eyeW:["olhos maiores","olhos mais pequenos"],eyeOpen:["olhos mais abertos","olhos mais fechados"],eyeIn:["olhos mais afastados","olhos mais juntos"],noseW:["nariz mais largo","nariz mais estreito"],noseL:["nariz mais comprido","nariz mais curto"],mouthW:["boca mais larga","boca mais pequena"],lipsH:["lábios mais grossos","lábios mais finos"],forehead:["testa mais alta","testa mais baixa"]};function af(i,e="f"){const t=Cn.k[e]||Cn.k.f,n=rf(i);return Cn.feats.map((s,r)=>({f:s,z:(n[s]-t.F0[r])/(Cn.sig[r]*sf*t.F0[r])})).filter(s=>zu[s.f]&&Math.abs(s.z)>=1.2).sort((s,r)=>Math.abs(r.z)-Math.abs(s.z)).slice(0,5).map(s=>zu[s.f][s.z>0?0:1])}const $u="0.4.1633559619",ry=()=>{try{return localStorage.getItem("facemesh-base")||`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${$u}/`}catch{return`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${$u}/`}};let Ns=null;function ay(){if(Ns)return Ns;const i=ry();return Ns=new Promise((e,t)=>{const n=()=>{try{const r=new window.FaceMesh({locateFile:a=>i+a});r.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.4,minTrackingConfidence:.4}),r.initialize().then(()=>e(r),t)}catch(r){t(r)}};if(window.FaceMesh)return n();const s=document.createElement("script");s.src=i+"face_mesh.js",s.crossOrigin="anonymous",s.onload=n,s.onerror=()=>t(new Error("Não foi possível carregar o MediaPipe (sem rede?).")),document.head.appendChild(s)}),Ns.catch(()=>{Ns=null}),Ns}const oy=i=>new Promise((e,t)=>{const n=URL.createObjectURL(i),s=new Image;s.onload=()=>e(s),s.onerror=()=>{URL.revokeObjectURL(n),t(new Error("Esta imagem não abre. Usa um JPG ou PNG."))},s.src=n});async function ly(i,e="f"){const t=await oy(i),n=Math.min(1,1280/Math.max(t.naturalWidth,t.naturalHeight)),s=document.createElement("canvas");s.width=Math.round(t.naturalWidth*n),s.height=Math.round(t.naturalHeight*n),s.getContext("2d").drawImage(t,0,0,s.width,s.height),URL.revokeObjectURL(t.src);const r=await ay(),a=await new Promise(u=>{r.reset(),r.onResults(h=>{var f,p;return u(((p=(f=h.multiFaceLandmarks)==null?void 0:f[0])==null?void 0:p.map(_=>[_.x,_.y,_.z]))||null)}),r.send({image:s})});if(!a)return{canvas:s,error:"Não encontrei uma cara nesta foto. Usa uma foto de frente, com a cara inteira à vista e boa luz."};const o=ny(a,s.width,s.height),c=[];(o.yaw<.78||o.yaw>1.28)&&c.push("A cara está um pouco de lado: com uma foto de frente fica mais fiel."),Math.abs(o.roll)>20&&c.push("A cabeça está inclinada; foi endireitada para medir."),o.D<40&&c.push("A cara é pequena na foto: uma foto mais perto dá mais detalhe.");const l=Cn.feats.map(u=>Math.round(o.F[u]*1e4)/1e4);return{canvas:s,lm:a,fp:l,words:af(l,e),warn:c}}const cy=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,33,133,159,145,362,263,386,374,168,1,2,98,327,129,358,61,291,0,13,14,17],dy=[["","Manequim (rápido)"],["f","Mulher"],["m","Homem"]],uy=[["long01","Comprido"],["culturalibre_hair_01","Comprido liso"],["ponytail01","Rabo-de-cavalo"],["rehmanpolanski_hair_bun_brown","Carrapito"],["braid01","Trança"],["elvs_double_mh_braid","Duas tranças"],["bob01","Bob"],["toigo_blunt_bob_with_bangs","Bob com franja"],["short03","Curto (pixie)"],["short02","Curto"],["culturalibre_hair_05","Curto despenteado"],["culturalibre_hair_02","Curto puxado para trás"],["afro01","Afro"],["none","Sem cabelo"]],hy=[["#2a1d15","Castanho escuro"],["#5b3a22","Castanho"],["#0f0c0b","Preto"],["#9c7446","Loiro escuro"],["#d6b47a","Loiro"],["#8a3a1c","Ruivo"],["#8f8b86","Grisalho"],["#e6e1d8","Branco"]],fy=[["clara","Clara"],["media","Média"],["morena","Morena"],["escura","Escura"],["asiatica","Asiática"]],py=[["casual","Casual"],["elegante","Elegante"],["desporto","Desporto"],["vestido","Vestido (mulher)"]],Hu={f:{casual:"female_casualsuit01",elegante:"female_elegantsuit01",desporto:"female_sportsuit01",vestido:"toigo_halter_dress_midi"},m:{casual:"male_casualsuit02",elegante:"male_elegantsuit01",desporto:"male_casualsuit04",vestido:"male_casualsuit02"}},Gu={clara:["caucasian",""],media:["caucasian","#e3b993"],morena:["caucasian","#b98660"],escura:["african",""],asiatica:["asian",""]},my={caucasian:{caucasian:1,african:0,asian:0},african:{caucasian:0,african:1,asian:0},asian:{caucasian:0,african:0,asian:1}},gy=i=>i!=null&&i.k?[i.k,i.age||30,i.skin||"clara",i.hair||"",i.hc||"",i.out||"casual",Array.isArray(i.fp)?`${i.fp.join(",")}@${i.fs??1}`:""].join("|"):"",al=i=>({k:i,age:30,skin:"clara",hair:i==="f"?"long01":"short02",hc:"#2a1d15",out:"casual"});function _y(i){const e=Math.max(1,Math.min(90,+i.age||30)),t=e<30?"young":e<55?"middleage":"old",[n,s]=Gu[i.skin]||Gu.clara,r=i.k==="f"?"female":"male";return{name:"pessoa",gender:i.k==="f"?0:1,...my[n],skin:`${t}_${n}_${r}`,...s?{skinTint:s}:{},hair:i.hair||(i.k==="f"?"long01":"short02"),hairTint:i.hc||"#2a1d15",hairColor:i.hc||"#2a1d15",outfit:(Hu[i.k]||Hu.f)[i.out||"casual"],shoes:"shoes01",eyes:"brown",detail:"medium",facialHair:"none",makeup:0,faceShapes:!1,speechShapes:!1,animations:!1,restPose:"A",...Bu(i)?{modifiers:Bu(i)}:{}}}const xy="portal-pessoas3d",of=()=>new Promise(i=>{try{const e=indexedDB.open(xy,1);e.onupgradeneeded=()=>e.result.createObjectStore("glb"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function vy(i){const e=await of();return e?new Promise(t=>{try{const n=e.transaction("glb").objectStore("glb").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)}catch{t(null)}}):null}async function My(i,e){const t=await of();if(t)try{t.transaction("glb","readwrite").objectStore("glb").put(e,i)}catch{}}const yy="ara3d-0.30",xr=new Map,Sy=()=>{try{return localStorage.getItem("ara3d-assets")||void 0}catch{return}};async function by(i){const e=await new yM().parseAsync(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength),""),t=new oi().setFromObject(e.scene);return{scene:e.scene,height:t.max.y-t.min.y}}function pS(i,e){const t=`${yy}|${gy(i)}`;return xr.has(t)||(xr.set(t,(async()=>{var o;const n=await vy(t);if(n)try{return await by(n)}catch{}const{createCharacter:s}=await Os(async()=>{const{createCharacter:c}=await import("./index-BMAf691z.js");return{createCharacter:c}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])),r=await s(_y(i),{animations:"none",detail:"medium",assetsUrl:Sy(),onProgress:e});(o=r.glb)!=null&&o.length&&My(t,r.glb);const a=new oi().setFromObject(r.scene);return{scene:r.scene,height:r.height||a.max.y-a.min.y}})()),xr.get(t).catch(()=>xr.delete(t))),xr.get(t).then(({scene:n,height:s})=>{const r=Qh(n);return r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)}),{scene:r,height:s}})}const Ga=i=>i*Math.PI/180,Br=(i,e,t)=>Math.max(e,Math.min(t,i)),Ks=1.6,lf=269,cf=.3,Vu={parede:2.6,porta:2.1,janela:2.6},Da=[.75,2.15],Ey=[["aputure storm 700x",168e3,35],["aputure storm 400x",45800,35],["aputure storm 80c",17500,35],["aputure ls 600d pro",76500,55],["aputure ls 600d",76500,55],["aputure ls 600x pro",50500,55],["aputure ls 300x",15300,55],["nanlite forza 150b",21e3,55],["nanlite forza 150",25400,55],["arri skypanel s60-c",11100,105],["arri 650 plus fresnel",10750,54],["arri 300 plus fresnel",4500,55],["arri 150 fresnel",1500,44]],Ty=i=>String(i||"").toLowerCase().replace(/\s+/g," ").trim();function wy(i){if(!i)return null;const e=` ${Ty(`${i.brand||""} ${i.name||""}`)} `;return Ey.find(([t])=>e.includes(` ${t} `))||null}const Ay={"COB / LED pontual":{day:110,bicolor:75,rgb:65,tungsten:75},Fresnel:{tungsten:17,day:50,bicolor:45,rgb:45},HMI:50,"Painel LED":25,Softlight:10,"Tubo LED":10,Prático:6,Tungsténio:20},Ry={"COB / LED pontual":55,Fresnel:45,HMI:50,Tungsténio:60},Cy=i=>{const e=Ay[i.type];return e==null?30:typeof e=="number"?e:e[i.color]||e.day};function ic(i,e=(i==null?void 0:i.specs)||{}){if(+e.lux1m>0)return{cd:+e.lux1m,beam:+e.beam||50,from:"ficha"};const t=wy(i);if(t)return{cd:t[1],beam:t[2],from:"ficha"};const n=+e.beam||50,s=Ry[e.type],r=s?Br(Math.pow(s/n,1.1),.3,8):1;return{cd:(+e.watts||150)*Cy(e)*r,beam:n,from:"estimado"}}const Ly=i=>i>=300?0:i>=170?.4:Math.log(.5)/Math.log(Math.cos(Ga(Math.min(i,169)/2))),Py={"Full CTO":.63,"3/4 CTO":.7,"1/2 CTO":.8,"1/4 CTO":.89,"1/8 CTO":.94,"Full CTB":.36,"1/2 CTB":.6,"1/4 CTB":.8,"1/8 CTB":.9,"Plus Green":.9,"Minus Green":.85},Iy={"COB / LED pontual":.03,Fresnel:.03,HMI:.05,Tungsténio:.03,"Painel LED":.2,Softlight:.5,Prático:.01};function Dy(i,{info:e,G:t}){var c;const n=[],s=[],r=[];for(const l of i){const u=Ga(l.rot||0),h=Math.cos(u),f=Math.sin(u);if(!l.off){if(l.kind==="light"){const p=e(l),_=p.s||{},y=ic(p.g,_),m=Ji(p.mod),g=Ji(p.acc),S=y.cd*Math.min(1,Math.pow(y.beam/55,1.1)),D=Yu(p.g);let b=D&&!m?Uf(D,y,dl(l,D,y.beam)):y.cd,C=_.type==="Tubo LED"?(+_.length_m||1.2)*.04:Iy[_.type]||.05,E=_.type==="Tubo LED"?{w:+_.length_m||1.2,h:.04}:_.type==="Painel LED"?{w:.65,h:.3}:_.type==="Softlight"?{w:1.2,h:.4}:{w:.18,h:.18,circ:!0};m&&(m.kind==="fresnel"?b=y.cd*2**Of(m,dl(l,m,25)):b=(m.diffusing?S:y.cd)*2**m.stops,m.diffusing?(C=m.round?Math.PI*(m.w/2)**2:m.w*m.h,E={w:m.w,h:m.h,circ:m.round,sphere:m.kind==="lantern"}):(C=Math.max(.02,Math.PI*(m.w/2)**2),E={w:m.w,h:m.w,circ:!0})),g&&(b*=2**g.stops);const v=l.diff&&$s(l.diff);v&&(b*=v.T,v.d>=.5&&C<.25&&(C=.25,E={w:.5,h:.5})),b*=(Py[l.gel]??1)*p.level;const w=Ga(+l.tilt||0),k=Math.cos(w);n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:l.height==null||l.height===""?2.2:+l.height,d:[h*k,f*k,Math.sin(w)],I:b,n:Ly(p.beam),tube:_.type==="Tubo LED"&&!m,axis:[-f,h,0],area:C,cap:C>=.15,from:D!=null&&D.cdS&&!m?"ficha":y.from,shape:E,cct:p.k||5600,rgb:_.color==="rgb"&&l.rgb?l.rgb:null,mod:(m==null?void 0:m.kind)||null,acc:(g==null?void 0:g.kind)||null,beam:p.beam})}if(l.kind==="natural"){const p=Br(l.intensity==null||l.intensity===""?100:+l.intensity,0,100)/100;if(l.type==="sol"){const _=Ga(l.elev==null||l.elev===""?35:+l.elev);n.push({id:l.id,kind:"sun",indoor:!!l.indoor,E:(+l.lux>0?+l.lux:1e5)*p,r:[h*Math.cos(_),f*Math.cos(_),-Math.sin(_)],cct:+l.cct||5600})}else l.type==="janela"?n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:1.5,d:[h,f,0],I:4e3*p*1.96,n:1,area:1.96,cap:!0,from:"estimado",shape:{w:1.4,h:1.4},cct:+l.cct||6e3,window:!0}):n.push({id:l.id,kind:"sky",x:l.x,y:l.y,E:1e4*p,cct:+l.cct||7e3})}if(l.kind==="mod"){const p=t(l.gear_id),_=Ji(p)||{kind:"frame",w:1.2,h:1.2},y=_.w,m=_.h,g=l.fabric??((c=p==null?void 0:p.specs)==null?void 0:c.fabric)??"",S=b=>s.push({id:l.id,type:"seg",x:l.x,y:l.y,ux:-f,uy:h,half:y/2,z0:Math.max(.2,Ks-m/2),z1:Ks+m/2,t:b}),D=(b,C)=>r.push({id:l.id,kind:b,x:l.x,y:l.y,z:Ks,nrm:[h,f,0],A:y*m,w:y,h:m,...C});if(_.kind==="bounce"||/ultrabounce/i.test(g)){const b=Qc[g]||Qc.Branco;S(.05),D("bounce",{rho:b[0],tint:b[1]||null})}else if(_.kind==="flag"||/negativo|duvetyne/i.test(g))S(.02);else{const b=$s(g||(_.kind==="net"?"Single Net":""));if(!b)continue;S(b.T*(1-b.d)+1e-4),b.d>0&&D("frame",{T:b.T*b.d})}}l.kind==="set"&&Vu[l.piece]&&s.push({id:l.id,type:"rect",piece:l.piece,x:l.x,y:l.y,c:h,s:f,hw:(+l.w||1)/2,hh:(+l.h||.2)/2,zTop:Vu[l.piece],t:l.piece==="janela"?.85:0})}}const a=[];for(const l of s.filter(u=>u.piece==="janela")){const u=s.find(f=>f.piece==="parede"&&Math.abs(f.c*l.s-f.s*l.c)<.17&&Math.abs(-(l.x-f.x)*f.s+(l.y-f.y)*f.c)<Math.max(.3,f.hh+l.hh)&&Math.abs((l.x-f.x)*f.c+(l.y-f.y)*f.s)<f.hw+.05),h={x:l.x,y:l.y,c:l.c,s:l.s,half:l.hw,z0:Da[0],z1:Da[1],t:.85};a.push(h),u&&((u.holes||(u.holes=[])).push({u:(l.x-u.x)*u.c+(l.y-u.y)*u.s,half:l.hw,z0:Da[0],z1:Da[1],t:.85}),l.merged=!0)}const o={src:n,occ:s.filter(l=>!l.merged),bounces:r,openings:a};for(const l of r){const u=[1,-1].map(h=>df(o,l,null,{skip:l.id,surface:[l.nrm[0]*h,l.nrm[1]*h,0]}).E);l.E=u,l.L=l.kind==="bounce"?[l.rho*u[0]/Math.PI,l.rho*u[1]/Math.PI]:[l.T*u[1]/Math.PI,l.T*u[0]/Math.PI]}return o}function Ny(i,e,t,n,s,r,a){const o=(g,S)=>{const D=g-i.x,b=S-i.y;return[D*i.c+b*i.s,-D*i.s+b*i.c]},[c,l]=o(e,t),[u,h]=o(s,r),f=u-c,p=h-l;let _=0,y=1;for(const[g,S]of[[-f,c+i.hw],[f,i.hw-c],[-p,l+i.hh],[p,i.hh-l]]){if(g===0){if(S<0)return-1;continue}const D=S/g;if(g<0){if(D>y)return-1;D>_&&(_=D)}else{if(D<_)return-1;D<y&&(y=D)}}const m=(_+y)/2;return n+(a-n)*m>=i.zTop?-1:(i._u=c+f*m,i._z=n+(a-n)*m,m)}function Fy(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=i.c,u=i.s,h=o*u-c*l;if(Math.abs(h)<1e-9)return!1;const f=i.x-e,p=i.y-t,_=(f*u-p*l)/h,y=(f*c-p*o)/h;if(_<=0||_>=1||Math.abs(y)>i.half)return!1;const m=n+(a-n)*_;return m>=i.z0&&m<=i.z1}function Uy(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=o*i.uy-c*i.ux;if(Math.abs(l)<1e-9)return-1;const u=i.x-e,h=i.y-t,f=(u*i.uy-h*i.ux)/l,p=(u*c-h*o)/l;if(f<=0||f>=1||Math.abs(p)>i.half)return-1;const _=n+(a-n)*f;return _>=i.z0&&_<=i.z1?f:-1}function Va(i,e,t,n,s,r,a,o){var u;const c=Math.hypot(s-e,r-t,a-n)||1;let l=1;for(const h of i.occ){if(h.id===o)continue;const f=h.type==="rect"?Ny(h,e,t,n,s,r,a):Uy(h,e,t,n,s,r,a);if(f>0&&f*c>.2){const p=(u=h.holes)==null?void 0:u.find(_=>Math.abs(h._u-_.u)<=_.half&&h._z>=_.z0&&h._z<=_.z1);if(l*=p?p.t:h.t,l<.005)return 0}}return l}function df(i,e,t,{skip:n,surface:s}={}){const r=[];let a=0;const o=(c,l,u)=>{if(!(l>0))return;let h=1;if(s){if(h=u[0]*s[0]+u[1]*s[1]+u[2]*s[2],h<=0)return}else t&&(h=(1+u[0]*t[0]+u[1]*t[1]+u[2]*t[2])/2);const f=l*h;f<1e-6||(a+=f,r.push({id:c,E:f}))};for(const c of i.src){if(c.id===n)continue;if(c.kind==="sun"){const g=[-c.r[0],-c.r[1],-c.r[2]];let S=Va(i,e.x,e.y,e.z,e.x+g[0]*60,e.y+g[1]*60,e.z+g[2]*60,n);S&&c.indoor&&!(i.openings||[]).some(D=>Fy(D,e.x,e.y,e.z,e.x+g[0]*60,e.y+g[1]*60,e.z+g[2]*60))&&(S=0),o(c.id,c.E*S,g);continue}if(c.kind==="sky"){const g=c.x-e.x,S=c.y-e.y,D=1.2,b=Math.hypot(g,S,D)||1,C=Va(i,e.x,e.y,e.z,c.x,c.y,e.z,n);o(c.id,c.E*Math.max(.15,C),[g/b,S/b,D/b]);continue}const l=e.x-c.x,u=e.y-c.y,h=e.z-c.z,f=Math.hypot(l,u,h)||1e-6,p=[l/f,u/f,h/f];let _;if(c.tube){const g=p[0]*c.axis[0]+p[1]*c.axis[1];_=c.I*Math.sqrt(Math.max(0,1-g*g))}else if(c.n===0)_=c.I;else{const g=p[0]*c.d[0]+p[1]*c.d[1]+p[2]*c.d[2];_=g>0?c.I*Math.pow(g,c.n):0}if(!(_>0))continue;let y=_/Math.max(f,cf)**2;if(c.cap&&(y=Math.min(y,.9*Math.PI*(c.I/c.area))),y<1e-4)continue;const m=Va(i,c.x,c.y,c.z,e.x,e.y,e.z,n);m&&o(c.id,y*m,[-p[0],-p[1],-p[2]])}return{E:a,parts:r}}function uf(i,e,t=null){const n=df(i,e,t);for(const s of i.bounces){const r=e.x-s.x,a=e.y-s.y,o=e.z-s.z,c=Math.hypot(r,a,o)||1e-6,l=(r*s.nrm[0]+a*s.nrm[1])/c,u=l>=0?0:1,h=s.L[u],f=Math.abs(l);if(!(h>0)||f<.001)continue;let p=Math.min(h*s.A*f/Math.max(c,cf)**2,.9*Math.PI*h);const _=Va(i,s.x,s.y,s.z,e.x,e.y,e.z,s.id);if(p*=_,!(p>1e-4))continue;const y=[-r/c,-a/c,-o/c],m=t?p*(1+y[0]*t[0]+y[1]*t[1]+y[2]*t[2])/2:p;m>1e-6&&(n.E+=m,n.parts.push({id:s.id,E:m}))}return n.parts.sort((s,r)=>r.E-s.E),n}function hf(i,e,t=1.5){if(!e)return null;const n=e.x-i.x,s=e.y-i.y,r=t-i.z,a=Math.hypot(n,s,r);return a>.001?[n/a,s/a,r/a]:null}const Oy={iso:800,fps:25,shutter:180,nd:0,t:2.8},ol=[1,1.1,1.3,1.4,1.6,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22],ff=i=>Br(+i.shutter||180,1,360)/360/(+i.fps||25),Ki=(i,e)=>lf*i*i/((+e.iso||800)*ff(e))*2**(+e.nd||0),ky=(i,e)=>Math.sqrt(Math.max(0,i)/2**(+e.nd||0)*(+e.iso||800)*ff(e)/lf),Wu=[.5,.7,1,1.4,2,2.8,4,5.6,8,11,16,22,32,45,64],pf=i=>i===1?"⅓":i===2?"⅔":"";function Fs(i){if(!(i>0))return"—";const e=Math.round(2*Math.log2(i)*3),t=Math.floor(e/3),n=t+2;return n<0?"abaixo de T0.5":n>=Wu.length?"acima de T64":`T${Wu[n]}${e-t*3?" "+pf(e-t*3):""}`}function Pi(i){const e=Math.round(i*3);if(!e)return"0";const t=Math.abs(e),n=Math.floor(t/3);return`${e>0?"+":"−"}${n||""}${pf(t%3)}`}const vn=i=>(i>=1e5?`${Math.round(i/1e3)} mil`:i>=1e4?`${(Math.round(i/100)/10).toLocaleString("pt-PT")} mil`:i>=100?Math.round(i/10)*10:i>=10?Math.round(i):(Math.round(i*10)/10).toLocaleString("pt-PT"))+" lx";function By(i,e,t,n){const s=i.src.find(p=>p.id===e);if(!s||s.kind!=="light")return null;const r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,c=Math.hypot(r,a,o)||1,l=[r/c,a/c,o/c];let u;if(s.tube){const p=l[0]*s.axis[0]+l[1]*s.axis[1];u=s.I*Math.sqrt(Math.max(0,1-p*p))}else if(s.n===0)u=s.I;else{const p=l[0]*s.d[0]+l[1]*s.d[1]+l[2]*s.d[2];u=p>0?s.I*Math.pow(p,s.n):0}const h=u/s.area,f=.18*Ki(+n.t||2.8,n)/Math.PI;return{L:h,stops:h>0?Math.log2(h/f):-1/0}}const sc=[[-4,"#5B3FD0"],[-3,"#3A55E0"],[-2,"#2D8EE8"],[-1,"#2BB9C4"],[0,"#3FC46F"],[1,"#E3D33F"],[2,"#F2993A"],[3,"#E5484D"],[4,"#F4F1E8"]],zy=Object.fromEntries(sc.map(([i,e])=>[i,[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))]));function $y(i,{x0:e,y0:t,x1:n,y1:s,cells:r=9e3,cam:a=null,camZ:o=1.5,Ereq:c}){const l=Math.max(1,(n-e)*(s-t)),u=Math.max(.08,Math.sqrt(l/r)),h=Math.max(2,Math.ceil((n-e)/u)+1),f=Math.max(2,Math.ceil((s-t)/u)+1),p=new Float32Array(h*f);for(let E=0;E<f;E++)for(let v=0;v<h;v++){const w={x:e+v*u,y:t+E*u,z:Ks};p[E*h+v]=Math.log2(Math.max(.001,uf(i,w,hf(w,a,o)).E)/c)}const _=Br(Math.floor(900/h),2,8),y=(h-1)*_,m=(f-1)*_,g=document.createElement("canvas");g.width=y,g.height=m;const S=g.getContext("2d"),D=S.createImageData(y,m),b=D.data,C=new Int8Array(y*m);for(let E=0;E<m;E++){const v=E/_,w=Math.min(f-2,Math.floor(v)),k=v-w;for(let U=0;U<y;U++){const $=U/_,G=Math.min(h-2,Math.floor($)),te=$-G,O=p[w*h+G],re=p[w*h+G+1],H=p[(w+1)*h+G],j=p[(w+1)*h+G+1],me=(O*(1-te)+re*te)*(1-k)+(H*(1-te)+j*te)*k;C[E*y+U]=me<-4.5?-9:Br(Math.round(me),-4,4)}}for(let E=0;E<m;E++)for(let v=0;v<y;v++){const w=C[E*y+v],k=(E*y+v)*4;if(w===-9)continue;const U=v&&C[E*y+v-1]!==w||E&&C[(E-1)*y+v]!==w,[$,G,te]=zy[w],O=U?.55:1;b[k]=$*O,b[k+1]=G*O,b[k+2]=te*O,b[k+3]=U?200:w===4?175:105}return S.putImageData(D,0,0),{url:g.toDataURL("image/png"),x:e,y:t,w:(h-1)*u,h:(f-1)*u}}const Na=()=>Math.random().toString(36).slice(2,10),fi=i=>i*Math.PI/180,Ii=(i,e,t)=>Math.max(e,Math.min(t,i)),ll=i=>i.intensity==null||i.intensity===""?100:+i.intensity,us={parede:["Parede",4,.15],porta:["Porta",.9,.1],janela:["Janela",1.2,.15],mesa:["Mesa",1.4,.8],sofa:["Sofá",2,.9],cama:["Cama",2,1.6],cadeira:["Cadeira",.5,.5],balcao:["Balcão",3,.7],carro:["Carro",4.5,1.8],barco:["Barco",4,1.5]},vr={"Super 35":24.89,"Full frame":36,"APS-C":23.5,"Micro 4/3":17.3,"65 mm":54.12},no=[["","Sem gelatina",0,0],["Full CTO","Full CTO",159,0],["3/4 CTO","3/4 CTO",124,0],["1/2 CTO","1/2 CTO",81,0],["1/4 CTO","1/4 CTO",42,0],["1/8 CTO","1/8 CTO",20,0],["Full CTB","Full CTB",-131,0],["1/2 CTB","1/2 CTB",-68,0],["1/4 CTB","1/4 CTB",-30,0],["1/8 CTB","1/8 CTB",-12,0],["Plus Green","Plus Green",0,0],["Minus Green","Minus Green",0,0],["ND .3","ND 0.3 (−1 stop)",0,1],["ND .6","ND 0.6 (−2 stops)",0,2],["ND .9","ND 0.9 (−3 stops)",0,3]],Us={sol:"Sol",janela:"Luz de janela",ceu:"Céu / ambiente"},qu=Zu,Xu=Bf,cl=[["auto","Da luz chave"],["2700","2700K"],["3200","3200K"],["4300","4300K"],["5600","5600K"],["6500","6500K"]];function Fa(i){const e=Ii(i||5600,1e3,2e4)/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),s=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307;return`rgb(${[t,n,s].map(r=>Math.round(Ii(r,0,255))).join(",")})`}const zs=i=>no.find(e=>e[0]===(i||""))||no[0],mf=(i,e)=>{const t=zs(e)[2];return t?Math.round(1e6/(1e6/i+t)/50)*50:i};function Hy(i,e,t,n={}){var Jc,jc;const{characters:s=[],base:r=""}=n,a={items:[],...t.data||{}},o={sel:null,view:null,drag:null,anim:null,playing:!1,markFor:null,viewCam:null,lux:!1};try{o.layers=!!localStorage.getItem("portal-lm-layers")}catch{}let c=[],l=[],u=[],h=[];const f=d=>l.find(x=>x.id===d),p=d=>{const x=String(d??"").replace(",",".").match(/\d+(?:\.\d+)?/);if(!x)return null;let M=+x[0];return M>3&&(M/=100),M>=.5&&M<=2.5?M:null},_=d=>String(d||"").trim().toLowerCase(),y=d=>{var M,R,L;const x=d&&h.find(I=>_(I.name)===_(d));return x?p((L=(R=(M=x.info)==null?void 0:M.wardrobe)==null?void 0:R.measures)==null?void 0:L.altura):null},m=d=>+d.h>0?+d.h:y(d.name),g=d=>d.map(x=>x.kind==="person"?{...x,ph:m(x)||void 0}:x),S=d=>`${d.toLocaleString("pt-PT",{minimumFractionDigits:2,maximumFractionDigits:2})} m`;kf().then(()=>{ze&&Rt()});let D;const b=Df({id:t.id,at:t.updated_at||null,get:()=>a,redraw:()=>xt(),root:i}),C=()=>{clearTimeout(D),D=setTimeout(()=>b.write(),500),Cf()},E=d=>c.find(x=>x.id===d),v=Ff({get:()=>a.items,set:d=>{a.items=d,a.items.some(x=>x.id===o.sel)||(o.sel=null)},after:()=>{xt(),C()},notify:d=>_n(d)});a.limit==null&&(a.limit=!0);const w=()=>{var d,x;return((x=(d=a.versions)==null?void 0:d.find(M=>M.id===a.vid))==null?void 0:x.name)||"Versão 1"},k=[["light","Luzes",Kt.bulb],["camera","Câmaras",Kt.camera],["mod","Modificadores",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" stroke-dasharray="2 2"/></svg>'],["stand","Tripés",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M12 11l-7 10M12 11l7 10M12 11v10"/><circle cx="12" cy="4" r="1.5"/></svg>']],U=[["person","Pessoa",Kt.team],["natural","Luz natural",'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>'],["set","Décor",Kt.home]];i.innerHTML=`
    <div class="lm lm-full">
      <div class="lm-canvas" tabindex="0" aria-label="Mapa de luz"><svg data-svg xmlns="http://www.w3.org/2000/svg"></svg><div class="lm-3dmap" data-m3 hidden></div><div class="lm-scale"><i></i><span>1 m</span></div><div class="lm-hint" data-hint></div></div>
      <div class="lm-actions">
        ${a.shot_id||a.location_id?'<span class="lm-links" data-links></span>':""}
        <label class="lm-limit" title="Ligado: só o que está na lista de equipamento. Desligado: também o catálogo geral, e o que juntares entra sozinho na lista."><input type="checkbox" data-limit ${a.limit?"checked":""}><span class="lm-sw"></span><span data-limitlabel>${a.limit?"Só a lista de equipamento":"Lista + catálogo geral"}</span></label>
        <button type="button" class="lm-ab" data-undo title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button type="button" class="lm-ab${o.lux?" on":""}" data-lux aria-pressed="${o.lux}" title="Lux na cara de cada pessoa, diafragma e mapa de calor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="M12 9v3M4 20h16"/></svg><span class="lm-abl">Lux</span></button>
        <button type="button" class="lm-ab" data-map3d aria-pressed="false" title="Ver e mexer no mapa em 3D (subir, descer, rodar e apontar as luzes)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span class="lm-abl">3D</span></button>
        <button type="button" class="lm-ab${(Jc=a.sun)!=null&&Jc.lat?" has":""}" data-sunb aria-pressed="false" title="Onde e quando: o sol no décor à hora de filmar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span class="lm-abl">Sol</span></button>
        <button type="button" class="lm-ab" data-fit title="Ver tudo">${Kt.fit}</button>
        <button type="button" class="lm-ab" data-png title="Exportar imagem">PNG</button>
        <button type="button" class="lm-ab primary" data-pdf>${Kt.open} PDF</button>
        ${n.onOptions?`<button type="button" class="lm-ab" data-opt title="Opções" aria-label="Opções">${Kt.dots}</button>`:""}
      </div>
      <div class="pv-tools lm-tools" role="toolbar" aria-label="Juntar ao mapa">
        ${k.map(([d,x,M])=>`<button type="button" data-tool="${d}" title="${x}" aria-haspopup="dialog">${M}<span>${x}</span></button>`).join("")}
        <hr>
        ${U.map(([d,x,M])=>`<button type="button" data-tool="${d}" title="${x}" aria-haspopup="dialog">${M}<span>${x}</span></button>`).join("")}
        <hr>
        <button type="button" data-layers-t title="Camadas: ligar e desligar luzes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Camadas</span></button>
        <button type="button" data-drawer-t title="Legenda, consumo e material">${Kt.list}<span>Legenda</span></button>
        <hr>
        <button type="button" class="lm-versb" data-versb title="Versões deste mapa (sol, nublado…)"><b data-vname>${_e(w())}</b> ▾</button>
        <hr>
        <button type="button" data-reset title="Recomeçar: volta a ter só a câmara e os atores do plano"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg><span>Recomeçar</span></button>
      </div>
      <div class="lm-pop" data-pop hidden role="dialog"></div>
      <aside class="lm-props" data-props hidden></aside>
      <div class="lm-cv" data-cv hidden></div>
      <div class="lm-left" data-left>
        <div class="lm-sun" data-sunp hidden role="dialog" aria-label="Sol: onde e quando"></div>
        <button type="button" class="lm-sundial" data-sundial hidden title="Sol: onde e quando"></button><button type="button" class="lm-undertog" data-undertog hidden></button>
        <section class="lm-layers" data-layers hidden aria-label="Camadas: luzes"></section>
        <div class="lm-lux" data-luxp hidden></div>
      </div>
      <div class="lm-versp" data-versp hidden role="dialog" aria-label="Versões deste mapa"></div>
      <div class="lm-tl" data-animbar role="group" aria-label="Movimento"></div>
      <div class="lm-drawer" data-drawer hidden><div class="lm-foot">
        <section class="lm-legend" data-legend></section>
        <section class="lm-power" data-power></section>
        <section class="lm-mat" data-mat></section>
      </div></div>
    </div>`;const $=i.querySelector("[data-svg]"),G=i.querySelector(".lm-canvas"),te=()=>{const d=new Map,x=new Set,M=R=>R&&d.set(R,(d.get(R)||0)+1);return a.items.forEach(R=>{if(R.kind==="camera"&&R.shot_id){[R.gear_id,R.lens_id,R.stand_id].forEach(L=>{L&&!x.has(L)&&(x.add(L),M(L))});return}[R.gear_id,R.lens_id,R.mod_id,R.acc_id,R.stand_id].forEach(M)}),d},O=d=>{const x=E(d.gear_id),M=(x==null?void 0:x.specs)||{},R=M.cct?Ii(+d.cct||M.cct[1],M.cct[0],M.cct[1]):+d.cct||+d.temp||5600,L=mf(R,d.gel),I=E(d.mod_id),P=E(d.acc_id),N=Ji(I),W=Ji(P),Z=Yu(x);let ce=zf(x?ic(x,M).beam:+d.beam||50,N,W,d,Z);M.type==="Prático"&&!N&&(ce=360);const Q=zs(d.gel)[3],ie=Ii(ll(d),0,100)/100/Math.pow(2,Q),ee=+M.watts||0,xe=d.off?0:ee*(["HMI"].includes(M.type)?1:Math.max(.08,Ii(ll(d),0,100)/100)),de=M.color==="rgb"&&d.rgb?d.rgb:Fa(L);return{g:x,s:M,cct:R,k:L,beam:ce,level:ie,watts:ee,draw:xe,color:de,mod:I,acc:P,m:N,ma:W,F:Z}},re=(d,x,M)=>x==="acc_id"?Hf(E(d.gear_id),E(d.mod_id),M,c):Gf(E(d.gear_id),M,c),H=()=>{let d=0,x=0,M=0;const R={};return a.items.forEach(L=>{var I;L.kind==="light"&&(R[L.id]="L"+ ++d),L.kind==="camera"&&(R[L.id]=L.shot_id&&((I=f(L.shot_id))==null?void 0:I.code)||L.code||"C"+ ++x),L.kind==="natural"&&(R[L.id]="N"+ ++M)}),R},j=()=>a.items.find(d=>d.kind==="camera"&&d.id===o.viewCam)||a.items.find(d=>d.kind==="camera"&&d.id===o.sel)||a.items.find(d=>d.kind==="camera")||null,me=(d=j())=>({...Oy,wb:5600,...a.expo||{},...(d==null?void 0:d.expo)||{}}),K=(d,x,M)=>{if(d){const R=a.items.find(L=>L.id===d.id)||d;R.expo={...R.expo||{},[x]:M}}else a.expo={...a.expo||{},[x]:M}};let ae=null,le=null,we="",Be=null;const ne=d=>d.height==null||d.height===""?1.5:+d.height,Le=d=>d.ph?Math.round(d.ph*.93*100)/100:Ks,Ne=d=>d.find(x=>x.kind==="camera"&&x.id===o.viewCam)||d.find(x=>x.kind==="camera"&&x.id===o.sel)||d.find(x=>x.kind==="camera")||null,Ge=d=>Dy(d,{info:O,G:E});function Ae(d,x,M){const R={x:d.x,y:d.y,z:Le(d)},L=me(M?a.items.find(W=>W.id===M.id)||M:null),I=uf(x,R,M?hf(R,M,ne(M)):null),P=I.parts[0],N=I.E-((P==null?void 0:P.E)||0);return{E:I.E,parts:I.parts,N:ky(I.E,L),rel:I.E>0?Math.log2(I.E/Ki(+L.t,L)):-1/0,key:P,ratio:P&&N>P.E*.02?I.E/N:null}}const et=d=>d>=-4.5?sc.find(([x])=>x===Math.max(-4,Math.min(4,Math.round(d))))[1]:"#8A8A99",Nt=(d,x=H())=>{var R;const M=a.items.find(L=>L.id===d);return M?M.kind==="mod"?((R=E(M.gear_id))==null?void 0:R.name)||"Rebatedor":`${x[d]||""}${M.kind==="natural"?` ${Us[M.type]||""}`:""}`.trim():"?"},$e=d=>(d>=10?Math.round(d):Math.round(d*10)/10).toLocaleString("pt-PT");function Je(){let d=1/0,x=1/0,M=-1/0,R=-1/0;if(a.items.forEach(W=>[W,...W.path||[]].forEach(Z=>{d=Math.min(d,Z.x),x=Math.min(x,Z.y),M=Math.max(M,Z.x),R=Math.max(R,Z.y)})),!Number.isFinite(d))return null;const L=(d+M)/2,I=(x+R)/2,P=Math.min(30,(M-d)/2+3),N=Math.min(30,(R-x)/2+3);return{x0:L-P,y0:I-N,x1:L+P,y1:I+N}}const ct=[[0,"Sem"],[1,"0.3"],[2,"0.6"],[3,"0.9"],[4,"1.2"],[5,"1.5"],[6,"1.8"],[7,"2.1"]];let nt=(()=>{try{return matchMedia("(max-width: 700px)").matches}catch{return!1}})();function Vt(d){const x=i.querySelector("[data-luxp]");if(x.hidden=!o.lux,!o.lux){x.innerHTML="";return}const M=me();if(d||!x.querySelector("[data-luxdyn]")){x.innerHTML=`<div class="lm-lux-h" data-luxmin role="button" tabindex="0" title="Encolher / abrir"><b>Lux na cara</b><span data-luxwho></span><button type="button" class="lm-cv-x" data-luxx aria-label="Fechar o Lux" title="Fechar">${Kt.close}</button></div>
        <div class="lm-lux-f">
          <label>ISO<input data-ex="iso" type="number" min="25" max="25600" step="1" value="${M.iso}"></label>
          <label>fps<input data-ex="fps" type="number" min="1" max="240" step="any" value="${M.fps}"></label>
          <label>Obturador<input data-ex="shutter" type="number" min="1" max="360" step="0.5" value="${M.shutter}"></label>
          <label title="ND na câmara (filtro na matte box ou interno)">ND<select data-ex="nd">${ct.map(([Z,ce])=>`<option value="${Z}" ${Z===+M.nd?"selected":""}>${ce}</option>`).join("")}</select></label>
          <label title="O diafragma a que queres filmar: o mapa de calor mostra os stops acima e abaixo dele">Diafragma<select data-ex="t">${ol.map(Z=>`<option value="${Z}" ${Z===+M.t?"selected":""}>T${Z}</option>`).join("")}</select></label>
          <label title="Balanço de brancos da câmara">Balanço<select data-ex="wb">${cl.map(([Z,ce])=>`<option value="${Z}" ${String(Z)===String(M.wb)?"selected":""}>${ce}</option>`).join("")}</select></label>
        </div><p class="lm-lux-cam" data-luxcam></p><div data-luxdyn></div>
        <p class="lm-lux-n">Aproximado: fichas técnicas ou estimativa pelo consumo. Confirma com o fotómetro.</p>`,x.querySelectorAll("[data-ex]").forEach(Z=>{Z.addEventListener("focus",()=>v.push("exposição"),{once:!0}),Z.addEventListener(Z.tagName==="SELECT"?"change":"input",()=>{const ce=Z.dataset.ex,Q=ce==="wb"&&Z.value==="auto"?"auto":Number(Z.value);ce!=="wb"&&!(Q>0)&&ce!=="nd"||(K(j(),ce,Q),sn(),wn(),C())})}),x.querySelector("[data-luxx]").onclick=Z=>{Z.stopPropagation(),ft(!1)};const W=()=>{nt=!nt,Vt()};x.querySelector("[data-luxmin]").onclick=W,x.querySelector("[data-luxmin]").onkeydown=Z=>{(Z.key==="Enter"||Z.key===" ")&&(Z.preventDefault(),W())}}x.classList.toggle("min",nt),x.querySelectorAll("[data-ex]").forEach(W=>{document.activeElement!==W&&(W.value=String(M[W.dataset.ex]??""))});const R=Vn(),L=Ne(R),I=H(),P=Ki(+M.t,M);x.querySelector("[data-luxcam]").textContent=L?`Exposição da câmara ${I[L.id]||""} (cada câmara tem a sua)`:"Exposição de referência do mapa",x.querySelector("[data-luxwho]").textContent=nt?`T${M.t} · ${vn(P)}`:`a ${Ks.toLocaleString("pt-PT")} m${L?`, virada para ${I[L.id]||"a câmara"}`:""}`;const N=+M.shutter/360/(+M.fps||25);x.querySelector("[data-luxdyn]").innerHTML=`<p class="lm-lux-req">Para <b>T${M.t}</b> a cara precisa de <b>${vn(P)}</b><small>1/${Math.round(1/N)} s${+M.nd?` · ND −${M.nd} stops`:""}</small></p>
      <div class="lm-lux-b">${sc.map(([W,Z])=>`<span title="${W?Pi(W)+" stop"+(Math.abs(W)>1?"s":""):"No diafragma"}"><i style="background:${Z}"></i><b>${W?Pi(W):"0"}</b><small>${vn(P*2**W).replace(" lx","")}</small></span>`).join("")}</div>`}const Lt=`portal-lm-view-${t.id}`,Yt=(()=>{try{const d=JSON.parse(localStorage.getItem(Lt)||"null");return d&&[d.cx,d.cy,d.k].every(Number.isFinite)?d:null}catch{return null}})();let Ft=0,mn=(Yt==null?void 0:Yt.pose)||null;function jt(){clearTimeout(Ft),Ft=setTimeout(()=>{const d=o.view;if(!d)return;const{w:x,h:M}=Fe();if(x){o.map3d&&(It!=null&&It.pose)&&(mn=It.pose()||mn);try{localStorage.setItem(Lt,JSON.stringify({cx:(x/2-d.x)/d.k,cy:(M/2-d.y)/d.k,k:d.k,m3:!!o.map3d,pose:mn,vc:o.viewCam||null,hu:!!o.hideUnder}))}catch{}}},300)}function Nn(){const d=Yt,{w:x,h:M}=Fe();if(!d||!x){At();return}o.view={k:d.k,x:x/2-d.cx*d.k,y:M/2-d.cy*d.k},o.hideUnder=!!d.hu,d.vc&&!o.viewCam&&a.items.some(R=>R.id===d.vc&&R.kind==="camera")&&(o.viewCam=d.vc),xt(),d.m3&&qr(!0)}const Ln=Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Lisbon";let nn=null,V=null,gn="",$t="";const yt=()=>!!(a.sun&&Number.isFinite(+a.sun.lat)),Ue=()=>{const d=a.sun,x=[d.date,d.lat,d.lng,d.tz].join("|");return(nn==null?void 0:nn.key)!==x&&(nn={key:x,d:Mo(d.date,+d.lat,+d.lng,d.tz||Ln)}),nn.d},qt=()=>{const d=a.sun,x=Xf(Kf(d.date,d.time,d.tz||Ln),+d.lat,+d.lng);return{...x,lux:Zf(x.el,d.sky),cct:Yf(x.el)}},Qe=()=>{const d=a.items.filter(M=>M.kind==="person"||M.kind==="camera"),x=d.length?d:a.items.filter(M=>M.kind!=="set");return x.length?{x:x.reduce((M,R)=>M+R.x,0)/x.length,y:x.reduce((M,R)=>M+R.y,0)/x.length}:{x:0,y:0}},tt=(d,x)=>{const M=fi(d.rot||0),R=[-Math.sin(M),Math.cos(M)],L=(x.x-d.x)*R[0]+(x.y-d.y)*R[1]>=0?1:-1;return[R[0]*L,R[1]*L]};function F(){if(!yt()||a.sun.auto===!1)return;const d=qt();let x=a.items.find(L=>L.kind==="natural"&&L.type==="sol"&&L.auto);x||(x={id:Na(),kind:"natural",type:"sol",auto:!0,notes:""},a.items.push(x));const M=Jf(d.az,+a.sun.north||0),R=Qe();Object.assign(x,{indoor:a.sun.ie==="int",rot:Math.round(M),elev:Math.max(1,Math.round(d.el)),cct:d.cct,lux:d.lux,intensity:d.el>0?100:0,x:Math.round((R.x-Math.cos(fi(M))*6)*10)/10,y:Math.round((R.y-Math.sin(fi(M))*6)*10)/10})}function T(){const d=a.sun;if(!yt()||!ea[d.under]||o.hideUnder)return"";const x=[d.lat,d.lng,d.under,d.north,d.ox,d.oy,d.op].join("|");return x!==gn&&(gn=x,$t=`<g opacity="${d.op??.55}" transform="translate(${+d.ox||0} ${+d.oy||0}) rotate(${-(+d.north||0)})" pointer-events="none">${jf(+d.lat,+d.lng,d.under).map(M=>`<image href="${_e(M.url)}" x="${M.x.toFixed(2)}" y="${M.y.toFixed(2)}" width="${(M.s+.02).toFixed(2)}" height="${(M.s+.02).toFixed(2)}" preserveAspectRatio="none"/>`).join("")}<circle r="0.25" fill="none" stroke="#ffd76a" stroke-width="0.06"/></g>`),$t}function J(d){if(!yt()||a.sun.ie!=="int")return"";const x=qt();if(x.el<=1)return"";const M=Qe(),R=+a.sun.north||0;return d.filter(L=>L.kind==="set"&&L.piece==="janela").map(L=>{const I=rd(L,tt(L,M),x.az,x.el,R);return I?`<polygon points="${I.map(P=>P.map(N=>N.toFixed(2)).join(",")).join(" ")}" fill="#ffd76a" fill-opacity="0.22" stroke="#ffd76a" stroke-opacity="0.5" stroke-width="0.02" pointer-events="none"/>`:""}).join("")}function Me(d=132){const x=a.sun,M=Ue(),R=qt(),L=+x.north||0,I=d/2-14,P=d/2,N=(fe,be)=>{const Ke=fi(So(fe,L)),Ct=I*(1-Math.max(0,be)/90);return[P+Math.cos(Ke)*Ct,P+Math.sin(Ke)*Ct]},W=M.path.filter(fe=>fe.el>-.5),Z=W.map(fe=>N(fe.az,fe.el).map(be=>be.toFixed(1)).join(",")).join(" "),ce=W.filter(fe=>fe.m%120===0).map(fe=>{const[be,Ke]=N(fe.az,fe.el);return`<circle cx="${be}" cy="${Ke}" r="1.6" fill="#ffd76a"/><text x="${be}" y="${Ke-4}" font-size="8" text-anchor="middle" fill="#cfcab8">${fe.m/60}h</text>`}).join(""),Q=fi(So(0,L)),ie=[[0,"N"],[90,"E"],[180,"S"],[270,"O"]].map(([fe,be])=>{const Ke=fi(So(fe,L));return`<text x="${P+Math.cos(Ke)*(I+8)}" y="${P+Math.sin(Ke)*(I+8)+3}" font-size="9" font-weight="${be==="N"?800:600}" text-anchor="middle" fill="${be==="N"?"#ff8a7a":"#9a978c"}">${be}</text>`}).join(""),ee=Ne(a.items),xe=ee?(()=>{const fe=fi(ee.rot||0);return`<line x1="${P}" y1="${P}" x2="${P+Math.cos(fe)*I*.95}" y2="${P+Math.sin(fe)*I*.95}" stroke="#8a95ff" stroke-width="2" stroke-linecap="round"/>`})():"",de=R.el>-.5?(()=>{const[fe,be]=N(R.az,R.el);return`<line x1="${P}" y1="${P}" x2="${fe}" y2="${be}" stroke="#ffd76a" stroke-opacity="0.5"/><circle cx="${fe}" cy="${be}" r="6" fill="#ffd76a" stroke="#101017" stroke-width="1.5"/>`})():"";return`<svg viewBox="0 0 ${d} ${d}" width="${d}" height="${d}" aria-hidden="true"><circle cx="${P}" cy="${P}" r="${I}" fill="rgba(16,16,23,.55)" stroke="rgba(244,241,232,.25)"/><circle cx="${P}" cy="${P}" r="${I*(1-30/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><circle cx="${P}" cy="${P}" r="${I*(1-60/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><line x1="${P}" y1="${P}" x2="${P+Math.cos(Q)*I}" y2="${P+Math.sin(Q)*I}" stroke="#ff8a7a" stroke-opacity="0.45"/>${ie}${Z?`<polyline points="${Z}" fill="none" stroke="#ffd76a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 2"/>`:""}${ce}${xe}${de}</svg>`}function ge(){const d=i.querySelector("[data-sundial]");if(!d)return;const x=yt()&&!o.sunOpen&&!o.map3d;if(d.hidden=!x,!x)return;const M=qt();d.innerHTML=`${Me()}<span>${_e(a.sun.time)} · ${M.el>0?`${vo(M.az)} ${Math.round(M.el)}°`:"sol posto"}${a.sun.ie==="int"?" · interior":""}</span>`;const R=i.querySelector("[data-undertog]");R&&(R.hidden=!(yt()&&ea[a.sun.under]&&!o.map3d),R.classList.toggle("on",!o.hideUnder),R.textContent=o.hideUnder?"Mostrar o mapa por baixo":"Tirar o mapa por baixo")}const Ee=()=>{const d=a.sun,x=Ue(),M=qt(),R=+d.north||0,L=H(),I=[];I.push(M.el>0?`<b>☀ ${_e(d.time)}</b> — vem de ${vo(M.az)} (${Math.round(M.az)}°), ${Math.round(M.el)}° de altura · ${vn(M.lux)} · ${M.cct}K`:`<b>${_e(d.time)}</b> — o sol está abaixo do horizonte (${Math.round(M.el)}°)`),x.polar?I.push(x.polar==="dia"?"Sol o dia todo.":"O sol não nasce neste dia."):I.push(`Nasce ${Qr(x.rise)} · põe-se ${Qr(x.set)} · mais alto às ${Qr(x.noon)} (${Math.round(x.maxEl)}°)`),(x.goldenPm||x.goldenAm)&&I.push(`Golden hour ${[x.goldenAm,x.goldenPm].filter(Boolean).join(" e ")} · blue hour ${[x.blueAm,x.bluePm].filter(Boolean).join(" e ")}`),a.items.filter(N=>N.kind==="camera").forEach(N=>{const W=sd(N.rot||0,R);I.push(`<span class="lm-sun-cam">${_e(L[N.id]||"Câmara")}</span> aponta para ${vo(W)}: ${_e(Wf(M.az,M.el,W).txt)}`)}),d.ie==="int"&&!a.items.some(N=>N.kind==="set"&&N.piece==="janela")&&I.push("Interior sem janelas na planta: o sol não entra. Desenha as janelas (Décor → Janela).");const P=Qe();return d.ie==="int"&&a.items.filter(N=>N.kind==="set"&&N.piece==="janela").forEach((N,W)=>{const Z=qf(x,N,tt(N,P),R),ce=!!rd(N,tt(N,P),M.az,M.el,R);I.push(`Janela ${W+1}: ${Z?`sol direto ${Z}${ce?" · <b>agora entra</b>":""}`:"sem sol direto neste dia"}`)}),d.wx&&I.push(`Tempo previsto: ${_e(d.wx)}`),I.map(N=>`<p>${N}</p>`).join("")};async function Ie(){if(V)return V;const{data:d}=await Sn.from("locations").select("id, name, info").eq("project_id",e.id).order("name"),{placeAddr:x}=await Os(async()=>{const{placeAddr:M}=await import("./studio-DI0ptAZr.js").then(R=>R.ac);return{placeAddr:M}},__vite__mapDeps([5,3,4,1,2,6,7]));return V=(d||[]).map(M=>{var R;return{id:M.id,name:M.name,geo:((R=M.info)==null?void 0:R.geo)||null,addr:x(e,M,d)}}),V}async function ue(){var N;const d=await Ie();let x=a.location_id||null,M="",R="";const L=a.shot_id||((N=a.items.find(W=>W.kind==="camera"&&W.shot_id))==null?void 0:N.shot_id);if(L){const{data:W}=await Sn.from("shots").select("scene_id").eq("id",L).maybeSingle();if(W!=null&&W.scene_id){const{data:Z}=await Sn.from("scenes").select("location_id, time_of_day, int_ext").eq("id",W.scene_id).maybeSingle();Z&&(x||(x=Z.location_id),M=Z.time_of_day||"",R=/^INT/i.test(Z.int_ext||"")?"int":/EXT/i.test(Z.int_ext||"")?"ext":"")}}const I=d.find(W=>W.id===x)||null;let P=new Date().toISOString().slice(0,10);try{const{shootDays:W}=await Os(async()=>{const{shootDays:ie}=await import("./shootdays-C8k-cG6c.js");return{shootDays:ie}},__vite__mapDeps([7,3,4])),Z=ie=>String(ie||"").trim().toLowerCase(),ce=(await W(e)).filter(ie=>ie.date&&ie.date>=P),Q=I&&ce.find(ie=>Z(ie.place)===Z(I.name))||ce[0];Q&&(P=Q.date)}catch{}return{loc:I,date:P,tod:M,ie:R||(a.items.some(W=>W.kind==="set"&&W.piece==="janela")?"int":"ext")}}async function pe(d,x,M){const R=i.querySelector("[data-sun-st]");R&&(R.textContent="A procurar o sítio…");let L=x!=null&&x.geo?{lat:x.geo.lat,lng:x.geo.lng,label:x.geo.label}:null;if(!L){const{geocode:P}=await Os(async()=>{const{geocode:W}=await import("./studio-DI0ptAZr.js").then(Z=>Z.ab);return{geocode:W}},__vite__mapDeps([5,3,4,1,2,6,7])),N=M||(x==null?void 0:x.addr);L=N?await P(N):null}if(!L)return R&&(R.textContent=x?`${x.name} não tem morada (ou não a encontrei). Escreve a morada ou cola um link do Google Maps.`:"Não encontrei esse sítio."),!1;Object.assign(d,{loc_id:(x==null?void 0:x.id)||null,label:(x==null?void 0:x.name)||String(L.label||M).split(",").slice(0,2).join(","),lat:Math.round(L.lat*1e6)/1e6,lng:Math.round(L.lng*1e6)/1e6});const I=await ld(d.lat,d.lng,d.date);return d.tz=I.tz,I.sky?(d.sky=I.sky,d.wx=(yo.find(P=>P[0]===I.sky)||[])[1]+(I.cloud!=null?` (nuvens ${Math.round(I.cloud)}%)`:"")):delete d.wx,!0}function Te(){var d;nn=null,F(),(d=i.querySelector("[data-sunb]"))==null||d.classList.toggle("has",yt()),sn(),B(),C()}function B(){const d=i.querySelector("[data-sun-info]");d&&yt()&&(d.innerHTML=Ee());const x=i.querySelector("[data-sun-dial]");x&&yt()&&(x.innerHTML=Me(150));const M=i.querySelector("[data-sun-tl]");M&&yt()&&(M.textContent=a.sun.time)}async function he(){const d=i.querySelector("[data-sunp]");if(d.hidden=!o.sunOpen,!o.sunOpen){d.innerHTML="";return}d.innerHTML='<p class="lm-sun-wait">A preparar…</p>';const x=await Ie();if(!yt()){const ie=await ue(),ee={date:ie.date,time:"12:00",north:0,under:"mapa",op:.55,ox:0,oy:0,sky:"limpo",auto:!0,ie:ie.ie};d.innerHTML='<p class="lm-sun-wait">A procurar o sítio…</p>',ie.loc&&await pe(ee,ie.loc)?(ee.time=ad(ie.tod,Mo(ee.date,ee.lat,ee.lng,ee.tz)),a.sun=ee,nn=null,F(),C()):o.sunDraft=ee}const M=a.sun||o.sunDraft,R=yt(),L=R?Ue():null,I=R&&L.rise!=null?Math.max(0,Math.floor((L.rise-60)/15)*15):0,P=R&&L.set!=null?Math.min(1435,Math.ceil((L.set+90)/15)*15):1435;d.innerHTML=`<div class="lm-lux-h"><b>Sol · onde e quando</b><span class="small">${R?_e(M.label||""):""}</span><button type="button" class="lm-cv-x" data-sunx aria-label="Fechar" title="Fechar">${Kt.close}</button></div>
      <div class="lm-sun-g">
        <label class="lm-sun-w">Sítio<select data-sun-loc><option value="">${x.length?"— escolher décor —":"—"}</option>${x.map(ie=>`<option value="${ie.id}" ${ie.id===M.loc_id?"selected":""}>${_e(ie.name)}${ie.geo||ie.addr?"":" (sem morada)"}</option>`).join("")}<option value="_q" ${R&&!M.loc_id?"selected":""}>Outro sítio (morada ou link)…</option></select></label>
        <div class="lm-sun-q" data-sun-qrow ${R&&!M.loc_id?"":"hidden"}><input data-sun-q placeholder="Morada, sítio ou link do Google Maps" value="${R&&!M.loc_id?_e(M.label||""):""}"><button type="button" class="btn sm" data-sun-find>Procurar</button></div>
        <p class="small muted" data-sun-st>${R?"":"Escolhe o décor (com morada) ou escreve onde é."}</p>
      </div>
      ${R?`<div class="lm-sun-top"><div class="lm-sun-dial" data-sun-dial>${Me(150)}</div><div class="lm-sun-info" data-sun-info>${Ee()}</div></div>
      <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${_e(M.date)}"></label><label>Hora<input type="time" step="300" data-sun-k="time" value="${_e(M.time)}"></label>
        <label>Céu<select data-sun-k="sky">${yo.map(([ie,ee])=>`<option value="${ie}" ${ie===(M.sky||"limpo")?"selected":""}>${ee}</option>`).join("")}</select></label></div>
      <label class="lm-sun-r">Ao longo do dia <b data-sun-tl>${_e(M.time)}</b><input type="range" data-sun-k="tmin" min="${I}" max="${P}" step="5" value="${od(M.time)}"></label>
      <div class="lm-sun-f3"><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${M.ie==="int"?"selected":""}>Interior</option></select></label>
        ${(()=>{const ie=Ne(a.items);if(!ie)return"";const ee=sd(ie.rot||0,+M.north||0),xe=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];return`<label class="lm-sun-w2">${_e(H()[ie.id]||"Câmara")} aponta para<select data-sun-k="camdir">${xe.map((de,fe)=>`<option value="${fe*22.5}" ${Math.round(ee/22.5)%16===fe?"selected":""}>${de}</option>`).join("")}</select></label>`})()}</div>
      <label class="lm-sun-r">Norte da planta <b data-sun-nl>${Math.round(+M.north||0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+M.north||0)}"></label>
      <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${M.under==="mapa"?"selected":""}>Mapa</option><option value="sat" ${M.under==="sat"?"selected":""}>Satélite</option></select></label>
        <label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+M.ox||0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+M.oy||0}"></label></div>
      <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${M.op??.55}"></label>
      <label class="check"><input type="checkbox" data-sun-k="auto" ${M.auto!==!1?"checked":""}> Pôr este sol no mapa (luz, Lux e 3D seguem a hora)</label>
      <p class="small muted lm-sun-hint">Roda o norte até a planta bater com o mapa por baixo (o círculo amarelo é a morada; "Mover" acerta o sítio). ${ea[M.under]?_e(ea[M.under].credit):""}</p>`:""}`,d.querySelector("[data-sunx]").onclick=()=>oe(!1);const N=d.querySelector("[data-sun-dial]");N&&(N.onpointerdown=ie=>{const ee=N.getBoundingClientRect(),xe=ee.left+ee.width/2,de=ee.top+ee.height/2,fe=Math.atan2(ie.clientY-de,ie.clientX-xe),be=+a.sun.north||0;N.setPointerCapture(ie.pointerId),N.classList.add("drag"),N.onpointermove=Ke=>{const Ct=Math.atan2(Ke.clientY-de,Ke.clientX-xe);a.sun.north=Math.round(((be-(Ct-fe)*180/Math.PI)%360+540)%360-180);const ut=d.querySelector('[data-sun-k="north"]');ut&&(ut.value=a.sun.north),d.querySelector("[data-sun-nl]").textContent=`${a.sun.north}°`,gn="",Te()},N.onpointerup=()=>{N.onpointermove=null,N.classList.remove("drag"),he()}});const W=d.querySelector("[data-sun-loc]"),Z=d.querySelector("[data-sun-qrow]"),ce=async(ie,ee)=>{const xe=a.sun?{...a.sun}:{...o.sunDraft};await pe(xe,ie,ee)&&(a.sun||(xe.time=ad("",Mo(xe.date,xe.lat,xe.lng,xe.tz))),a.sun=xe,delete o.sunDraft,Te(),he())};W.onchange=()=>{const ie=W.value;Z.hidden=ie!=="_q",ie&&ie!=="_q"?ce(x.find(ee=>ee.id===ie)):ie==="_q"&&d.querySelector("[data-sun-q]").focus()};const Q=()=>{const ie=d.querySelector("[data-sun-q]").value.trim();ie&&ce(null,ie)};d.querySelector("[data-sun-find]").onclick=Q,d.querySelector("[data-sun-q]").onkeydown=ie=>{ie.key==="Enter"&&(ie.preventDefault(),Q())},d.querySelectorAll("[data-sun-k]").forEach(ie=>{ie.addEventListener(ie.type==="range"?"input":"change",async()=>{const ee=ie.dataset.sunK,xe=a.sun;if(xe){if(ee==="tmin"){xe.time=Qr(+ie.value);const de=d.querySelector('[data-sun-k="time"]');de&&(de.value=xe.time)}else if(ee==="auto"){if(xe.auto=ie.checked,!ie.checked){const de=a.items.find(fe=>fe.kind==="natural"&&fe.type==="sol"&&fe.auto);de&&a.items.splice(a.items.indexOf(de),1)}}else if(ee==="north"||ee==="op"||ee==="ox"||ee==="oy")xe[ee]=+ie.value,ee==="north"&&(d.querySelector("[data-sun-nl]").textContent=`${Math.round(xe.north)}°`);else if(ee==="camdir"){const de=Ne(a.items);if(de){xe.north=Math.round(((+ie.value-(de.rot||0)-90)%360+540)%360-180);const fe=d.querySelector('[data-sun-k="north"]');fe&&(fe.value=xe.north),d.querySelector("[data-sun-nl]").textContent=`${xe.north}°`}}else if(xe[ee]=ie.value,ee==="time"){const de=d.querySelector('[data-sun-k="tmin"]');de&&(de.value=od(xe.time))}if(ee==="date"){const de=await ld(xe.lat,xe.lng,xe.date);xe.tz=de.tz,de.sky?(xe.sky=de.sky,xe.wx=(yo.find(fe=>fe[0]===de.sky)||[])[1]+(de.cloud!=null?` (nuvens ${Math.round(de.cloud)}%)`:"")):delete xe.wx,nn=null,Te(),he();return}Te()}})})}function oe(d){o.sunOpen=d;const x=i.querySelector("[data-sunb]");x.classList.toggle("on",d),x.setAttribute("aria-pressed",String(d)),he(),ge()}const Re=()=>Math.random().toString(36).slice(2,9);function Se(){var d;(d=a.versions)!=null&&d.length||(a.vid=a.vid||Re(),a.versions=[{id:a.vid,name:"Versão 1"}],a.vdata={}),a.vdata||(a.vdata={})}function Ce(d){if(Se(),d===a.vid||!a.vdata[d])return;a.vdata[a.vid]={items:a.items,sun:a.sun||null};const x=a.vdata[d];a.items=x.items||[],a.sun=x.sun||void 0,a.sun||delete a.sun,delete a.vdata[d],a.vid=d,o.sel=null,v.clear(),nn=null,gn="",xt(),C(),dt(),o.sunOpen&&he(),_n(`Versão: ${w()}`)}function Ye(d){Se();const x=Re(),M=JSON.parse(JSON.stringify({items:a.items,sun:a.sun||null}));a.vdata[a.vid]={items:a.items,sun:a.sun||null},a.versions.push({id:x,name:`Versão ${a.versions.length+1}`}),a.items=M.items,a.sun=M.sun||void 0,a.sun||delete a.sun,a.vid=x,v.clear(),xt(),C(),dt()}function dt(){var R;const d=i.querySelector("[data-vname]");d&&(d.textContent=w());const x=i.querySelector("[data-versp]");if(!x||x.hidden)return;const M=(R=a.versions)!=null&&R.length?a.versions:[{id:a.vid||"",name:"Versão 1"}];x.innerHTML=`<div class="lm-lux-h"><b>Versões deste mapa</b><button type="button" class="lm-cv-x" data-versx aria-label="Fechar" title="Fechar">${Kt.close}</button></div>
      <p class="small muted">Cada versão tem as suas luzes, posições e sol (ex.: "Sol" e "Nublado"). Muda-se aqui; o resto do Studio vê a que estiver escolhida.</p>
      <div class="lm-vers-l">${M.map(L=>`<div class="lm-vers-r${L.id===(a.vid||M[0].id)?" on":""}"><button type="button" class="lm-vers-go" data-vgo="${L.id}">${L.id===(a.vid||M[0].id)?"●":"○"}</button><input value="${_e(L.name)}" data-vren="${L.id}" aria-label="Nome da versão">${M.length>1&&L.id!==a.vid?`<button type="button" class="icon-btn sm" data-vdel="${L.id}" aria-label="Apagar a versão" title="Apagar a versão">${Kt.trash}</button>`:""}</div>`).join("")}</div>
      <button type="button" class="btn primary sm" data-vnew>${Kt.plus} Nova versão (cópia desta)</button>`,x.querySelector("[data-versx]").onclick=()=>{x.hidden=!0},x.querySelector("[data-vnew]").onclick=()=>{var L;Ye(),(L=x.querySelector(`[data-vren="${a.vid}"]`))==null||L.select()},x.querySelectorAll("[data-vgo]").forEach(L=>{L.onclick=()=>Ce(L.dataset.vgo)}),x.querySelectorAll("[data-vren]").forEach(L=>{L.onchange=()=>{Se();const I=a.versions.find(N=>N.id===L.dataset.vren)||a.versions[0];I.name=L.value.trim()||I.name,C();const P=i.querySelector("[data-vname]");P&&(P.textContent=w())},L.onkeydown=I=>{I.key==="Enter"&&L.blur(),I.stopPropagation()}}),x.querySelectorAll("[data-vdel]").forEach(L=>{L.onclick=async()=>{const I=a.versions.find(P=>P.id===L.dataset.vdel);!I||!await go(`Apagar a versão "${I.name}"? As luzes e o sol dessa versão perdem-se.`)||(a.versions=a.versions.filter(P=>P.id!==I.id),delete a.vdata[I.id],C(),dt())}})}function ye(){var I;const d=i.querySelector("[data-layers]");if(!d||(d.hidden=!o.layers,(I=i.querySelector("[data-layers-t]"))==null||I.classList.toggle("on",!!o.layers),!o.layers))return;const x=H(),M=a.items.filter(P=>P.kind==="light"||P.kind==="natural"),R=JSON.stringify(M.map(P=>[P.id,P.off,P.intensity,P.gear_id,P.cct,P.type,o.sel===P.id]));if(d.dataset.sig===R)return;d.dataset.sig=R;const L=P=>P?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>';d.innerHTML=`<div class="lm-lay-h"><b>Luzes</b><span>${M.filter(P=>!P.off).length} de ${M.length} ligadas</span><button type="button" class="link-btn small" data-layall>${M.some(P=>P.off)?"Ligar todas":"Desligar todas"}</button></div>
      ${M.length?M.map(P=>{const N=P.kind==="light"?O(P):null,W=P.kind==="light"?N.g?N.g.name:"Luz":Us[P.type]||"Luz natural",Z=P.kind==="light"?N.color:Fa(+P.cct||5600);return`<div class="lm-lay${P.off?" off":""}${o.sel===P.id?" sel":""}" data-lay="${P.id}"><button type="button" class="lm-lay-eye" data-layeye="${P.id}" aria-label="${P.off?"Ligar":"Desligar"} ${_e(x[P.id]||"")}" title="${P.off?"Ligar":"Desligar"}">${L(!P.off)}</button><i style="background:${Z}"></i><b>${_e(x[P.id]||"")}</b><span>${_e(W)}</span><small>${P.kind==="light"?`${Math.round(+P.intensity||0)}%`:P.auto?"auto":""}</small></div>`}).join(""):'<p class="small muted">Ainda não há luzes no mapa.</p>'}`,d.querySelectorAll("[data-layeye]").forEach(P=>{P.onclick=N=>{N.stopPropagation();const W=a.items.find(Z=>Z.id===P.dataset.layeye);W&&(v.push(W.off?"ligar luz":"desligar luz"),W.off?delete W.off:W.off=!0,xt(),C())}}),d.querySelectorAll("[data-lay]").forEach(P=>{P.onclick=()=>{o.sel=P.dataset.lay,xt()}}),d.querySelector("[data-layall]").onclick=()=>{const P=M.some(N=>N.off);v.push(P?"ligar luzes":"desligar luzes"),M.forEach(N=>{P?delete N.off:N.off=!0}),xt(),C()}}const je=d=>{var R;if(d.key!=="Tab"||d.ctrlKey||d.metaKey||d.altKey)return;const x=d.target;if((R=x==null?void 0:x.closest)!=null&&R.call(x,"input, select, textarea, [contenteditable], .modal"))return;d.preventDefault();const M=!document.body.classList.contains("lm-clean");if(document.body.classList.toggle("lm-clean",M),M&&!o.cleanHinted&&(o.cleanHinted=!0,_n("Só o mapa. Tab volta a mostrar tudo.")),!M){const L=document.getElementById("toast");L&&/^Só o mapa/.test(L.textContent||"")&&(L.hidden=!0)}requestAnimationFrame(()=>{o.map3d&&(It==null||It.update(zi(Vn(),Ge(Vn()),Ne(Vn()))))})};document.addEventListener("keydown",je);function ft(d){o.lux=d;const x=i.querySelector("[data-lux]");x.classList.toggle("on",d),x.setAttribute("aria-pressed",String(d)),Vt(!0),sn()}function Fe(){const d=G.getBoundingClientRect();return{w:d.width,h:d.height,r:d}}function At(){const{w:d,h:x}=Fe();if(!a.items.length)return o.view={x:d/2,y:x/2,k:60},xt();let M=1/0,R=1/0,L=-1/0,I=-1/0;a.items.forEach(N=>{M=Math.min(M,N.x),R=Math.min(R,N.y),L=Math.max(L,N.x),I=Math.max(I,N.y)});const P=Math.max(20,Math.min(120,Math.min(d/(L-M+7),x/(I-R+7))));o.view={k:P,x:d/2-(M+L)/2*P,y:x/2-(R+I)/2*P},xt()}const Pt=(d,x,M,R,L={})=>`<text x="${d}" y="${x}" text-anchor="${L.a||"middle"}" font-size="${M}" fill="${L.fill||"#F4F1E8"}" ${L.op?`fill-opacity="${L.op}"`:""} ${L.halo?`stroke="#101017" stroke-width="${M*.28}" paint-order="stroke" stroke-linejoin="round"`:""} font-family="Instrument Sans, sans-serif" font-weight="${L.w||600}" pointer-events="none">${_e(R)}</text>`;function di(d,x,M,R){var ce,Q,ie;const L=M?" sel":"",I=ee=>`<g class="lm-item${L}${d.off?" off":""}" data-id="${d.id}" transform="translate(${d.x} ${d.y}) rotate(${d.rot||0})"${d.off?' opacity="0.35"':""}>${ee}</g>`;if(d.kind==="light"){const ee=O(d),xe=!ee.g,de=ae==null?void 0:ae.src.find(it=>it.id===d.id),fe=me(),be=de?Ii(Math.sqrt(de.I/Ki(+fe.t,fe))*(ee.beam>=300?.75:1),.6,12):Ii(1+5*Math.sqrt((ee.watts||300)/600)*Math.sqrt(ee.level),.8,10),Ke=`lg-${t.id}-${d.id}`;R.push(`<radialGradient id="${Ke}" cx="0" cy="0" r="${be}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${ee.color}" stop-opacity="${.15+.4*ee.level}"/><stop offset="0.6" stop-color="${ee.color}" stop-opacity="${.06+.15*ee.level}"/><stop offset="1" stop-color="${ee.color}" stop-opacity="0"/></radialGradient>`);const Ct=fi(Math.min(ee.beam,359)/2),ut=o.lux?"none":`url(#${Ke})`,Wt=ee.beam>=300?`<circle r="${be*.75}" fill="${ut}" ${o.lux?`stroke="${ee.color}" stroke-opacity="0.35" stroke-width="0.015"`:""} pointer-events="none"/>`:`<path d="M0 0 L${be*Math.cos(-Ct)} ${be*Math.sin(-Ct)} A${be} ${be} 0 ${ee.beam>180?1:0} 1 ${be*Math.cos(Ct)} ${be*Math.sin(Ct)} Z" fill="${ut}" stroke="${ee.color}" stroke-opacity="0.35" stroke-width="0.015" pointer-events="none"/>`,Qt=ee.s.type||d.type||"";let St;const Dt=xe?"#FF6B5E":"#0B0B14";if(Qt==="Tubo LED"){const it=ee.s.length_m||1.2;St=`<rect x="-0.05" y="${-it/2}" width="0.1" height="${it}" rx="0.05" fill="${ee.color}" stroke="${Dt}" stroke-width="0.02"/>`}else Qt==="Painel LED"||Qt==="Softlight"?St=`<rect x="-0.14" y="-0.4" width="0.22" height="0.8" rx="0.04" fill="${ee.color}" stroke="${Dt}" stroke-width="0.03"/>`:Qt==="Prático"?St=`<circle r="0.15" fill="${ee.color}" stroke="${Dt}" stroke-width="0.02"/>`:Qt==="HMI"?St=`<rect x="-0.3" y="-0.22" width="0.42" height="0.44" rx="0.06" fill="#2a2a33" stroke="${xe?Dt:"#F4F1E8"}" stroke-width="0.025"/><circle cx="0.12" r="0.16" fill="${ee.color}"/>`:St=`<circle r="0.2" fill="${ee.color}" stroke="${Dt}" stroke-width="0.03"/><rect x="0.13" y="-0.13" width="0.15" height="0.26" fill="#0B0B14" stroke="${ee.color}" stroke-width="0.015"/>`;const ve=ee.m,We=ee.ma;let qe="";if(ve){const it=ve.w,mt="#F4F1E8",Gt=ve.kind;if(["softbox","octa","strip","dome"].includes(Gt)){const Zt=Gt==="dome"?.55:.42;qe=`<path d="M0.22 -0.12 L${.22+Zt} ${-it/2} L${.22+Zt} ${it/2} L0.22 0.12 Z" fill="${mt}" fill-opacity="0.85" stroke="#0B0B14" stroke-width="0.02"/>${Gt==="octa"?`<path d="M${.22+Zt} ${-it/2} V${it/2}" stroke="#0B0B14" stroke-width="0.02" stroke-dasharray="0.05 0.04"/>`:""}`}(Gt==="umbrella"||Gt==="umbrella_st")&&(qe=`<path d="M0.3 ${-it/2} Q-0.25 0 0.3 ${it/2}" fill="none" stroke="${mt}" stroke-width="0.05" stroke-opacity="${Gt==="umbrella"?1:.6}"/><line x1="0" y1="0" x2="0.3" y2="0" stroke="${mt}" stroke-width="0.015"/>`),Gt==="lantern"&&(qe=`<circle r="${it/2}" fill="${mt}" fill-opacity="0.35" stroke="${mt}" stroke-width="0.02"/>`),Gt==="fresnel"&&(qe='<rect x="0.24" y="-0.17" width="0.08" height="0.34" rx="0.02" fill="#86B6FF" stroke="#0B0B14" stroke-width="0.015"/>'),Gt==="projector"&&(qe='<rect x="0.24" y="-0.13" width="0.42" height="0.26" rx="0.03" fill="#2a2a33" stroke="#F4F1E8" stroke-width="0.02"/><rect x="0.62" y="-0.11" width="0.05" height="0.22" fill="#86B6FF"/>'),Gt==="reflector"&&(qe='<path d="M0.22 -0.12 L0.42 -0.22 L0.42 0.22 L0.22 0.12 Z" fill="#9aa0ad" stroke="#0B0B14" stroke-width="0.015"/>')}if(We){const it=ve&&["softbox","octa","strip"].includes(ve.kind)?.66:(ve==null?void 0:ve.kind)==="dome"?.79:.3,mt=ve&&ve.diffusing?ve.w/2:.15;We.kind==="grid"&&(qe+=`<path d="M${it} ${-mt} V${mt}" stroke="#0B0B14" stroke-width="0.05"/><path d="M${it} ${-mt} V${mt}" stroke="#F4F1E8" stroke-width="0.012" stroke-dasharray="0.03 0.03"/>`),We.kind==="snoot"&&(qe+='<rect x="0.24" y="-0.07" width="0.36" height="0.14" fill="#0B0B14" stroke="#F4F1E8" stroke-width="0.015"/>'),We.kind==="barndoors"&&(qe+=`<path d="M${it} ${-mt} L${it+.2} ${-mt-.14} M${it} ${mt} L${it+.2} ${mt+.14}" stroke="#0B0B14" stroke-width="0.06" stroke-linecap="round"/><path d="M${it} ${-mt} L${it+.2} ${-mt-.14} M${it} ${mt} L${it+.2} ${mt+.14}" stroke="#F4F1E8" stroke-width="0.015" stroke-linecap="round"/>`)}const pt=`${x}${d.intensity!=null?` · ${Math.round(+d.intensity)}%`:""}`;return`${I(`${d.off?"":Wt}<circle r="0.42" fill="#000" fill-opacity="0"/>${qe}${St}`)}${Pt(d.x,d.y-.5,.26,pt)}${o.view.k>55&&ee.g?Pt(d.x,d.y+.62,.17,`${ee.g.name}${ee.k?` · ${ee.k}K`:""}`,{op:.75,w:500}):""}${xe?Pt(d.x,d.y+.62,.17,"fora da lista",{fill:"#FF6B5E"}):""}`}if(d.kind==="camera"){const ee=E(d.gear_id),xe=E(d.lens_id),de=((ce=ee==null?void 0:ee.specs)==null?void 0:ce.sensor_w)||vr[d.sensor]||24.89,fe=((Q=xe==null?void 0:xe.specs)==null?void 0:Q.squeeze)||1,be=Math.atan(de*fe/(2*(+d.focal||35))),Ke=5;return`${I(`<path d="M0 0 L${Ke*Math.cos(-be)} ${Ke*Math.sin(-be)} M0 0 L${Ke*Math.cos(be)} ${Ke*Math.sin(be)}" stroke="#F4F1E8" stroke-width="0.025" stroke-dasharray="0.12 0.08" fill="none" pointer-events="none"/>
        <path d="M0 0 L${Ke*Math.cos(-be)} ${Ke*Math.sin(-be)} L${Ke*Math.cos(be)} ${Ke*Math.sin(be)} Z" fill="#F4F1E8" fill-opacity="0.05" pointer-events="none"/>
        <circle cx="-0.1" r="0.42" fill="#000" fill-opacity="0"/><rect x="-0.44" y="-0.19" width="0.44" height="0.38" rx="0.05" fill="#1E2AD4" stroke="${ee?"#F4F1E8":"#FF6B5E"}" stroke-width="0.03"/><path d="M0 -0.1 L0.2 -0.19 L0.2 0.19 L0 0.1 Z" fill="#1E2AD4" stroke="#F4F1E8" stroke-width="0.03"/>`)}
        ${Pt(d.x,d.y-.45,.27,`${x} · ${d.focal||"?"}mm${fe>1?" ana":""}`,{w:700})}${o.view.k>55&&ee?Pt(d.x,d.y+.55,.17,ee.name,{op:.75,w:500}):""}`}if(d.kind==="mod"){const ee=E(d.gear_id),xe=(ee==null?void 0:ee.specs)||{},de=Ji(ee),fe=(de==null?void 0:de.w)||+xe.size_m||1.2,be=d.fabric??xe.fabric??"",Ke=xe.mod==="flag"||/negativo|duvetyne/i.test(be),Ct=xe.mod==="bounce"||/ultrabounce/i.test(be),ut=xe.mod==="net"||/net$/i.test(be),Wt=Ke?"#0B0B14":Ct?/dourado/i.test(be)?"#E8C36A":/prata/i.test(be)?"#C9CED8":"#F4F1E8":ut?"#3a3a48":"#cfd3e0",Qt=Ke||Ct?1:ut?.8:.55,St=ee?`${ee.name}${be&&be!==xe.fabric?" · "+be:""}`:"fora da lista";return`${I(`<rect x="-0.05" y="${-fe/2}" width="0.1" height="${fe}" fill="${Wt}" fill-opacity="${Qt}" stroke="${ee?"#F4F1E8":"#FF6B5E"}" stroke-width="0.02" ${!Ke&&!Ct?`stroke-dasharray="${ut?"0.03 0.03":"0.08 0.05"}"`:""}/>`)}${Pt(d.x,d.y-fe/2-.12,.18,St,{op:.85,w:500,fill:ee?"#F4F1E8":"#FF6B5E"})}`}if(d.kind==="stand"){const ee=E(d.gear_id);return`${I(`<circle r="0.07" fill="#F4F1E8"/>${[0,120,240].map(xe=>`<line x1="0" y1="0" x2="${.32*Math.cos(fi(xe-90))}" y2="${.32*Math.sin(fi(xe-90))}" stroke="${ee?"#F4F1E8":"#FF6B5E"}" stroke-width="0.035" stroke-linecap="round"/>`).join("")}`)}${Pt(d.x,d.y+.5,.17,ee?ee.name:"fora da lista",{op:.8,w:500,fill:ee?"#F4F1E8":"#FF6B5E"})}`}if(d.kind==="natural"){const ee=Fa(+d.cct||5600),xe=Ii(ll(d),0,100)/100;if(d.type==="sol")return`${I(`<circle r="0.32" fill="${ee}"/><g stroke="${ee}" stroke-width="0.04">${[0,1,2,3,4,5,6,7].map(fe=>`<line x1="${.42*Math.cos(fe*Math.PI/4)}" y1="${.42*Math.sin(fe*Math.PI/4)}" x2="${.58*Math.cos(fe*Math.PI/4)}" y2="${.58*Math.sin(fe*Math.PI/4)}"/>`).join("")}</g>${[-.6,0,.6].map(fe=>`<path d="M0.8 ${fe} H3.4 M3.15 ${fe-.16} L3.4 ${fe} L3.15 ${fe+.16}" stroke="${ee}" stroke-opacity="${.35+.5*xe}" stroke-width="0.05" fill="none" pointer-events="none"/>`).join("")}`)}${Pt(d.x,d.y-.75,.24,`${x} · Sol`)}`;const de=d.type==="janela"?1.4:2.5;return`${I(`<rect x="0" y="${-de/2}" width="${3.5}" height="${de}" fill="${ee}" fill-opacity="${.06+.16*xe}" pointer-events="none"/><rect x="-0.25" y="${-de/2}" width="0.5" height="${de}" fill="#000" fill-opacity="0"/><rect x="-0.08" y="${-de/2}" width="0.16" height="${de}" fill="${ee}" fill-opacity="0.9"/>`)}${Pt(d.x,d.y-de/2-.15,.22,`${x} · ${Us[d.type]||""}`)}`}if(d.kind==="person"){const ee=Be==null?void 0:Be[d.id],xe=ee?Pt(d.x,d.y+.84,.21,ee.E>0?`${vn(ee.E)} · ${Fs(ee.N)}`:"sem luz",{fill:et(ee.rel),w:700,halo:!0}):"";return`${I('<circle r="0.26" fill="#E5579B" stroke="#0B0B14" stroke-width="0.03"/><path d="M0.18 -0.1 L0.34 0 L0.18 0.1" fill="#E5579B"/>')}${Pt(d.x,d.y+.55,.24,`${d.name||"Pessoa"}${d.ph?` · ${S(d.ph)}`:""}`,{w:500,halo:!!ee})}${xe}`}const P=+d.w||1,N=+d.h||.2;let W="";d.piece==="porta"&&(W=`<path d="M${-P/2} ${N/2} A${P} ${P} 0 0 0 ${P/2} ${N/2-P}" stroke="#F4F1E8" stroke-width="0.02" fill="none" stroke-dasharray="0.06 0.05"/>`),d.piece==="janela"&&(W=`<path d="M${-P/2} 0 H${P/2}" stroke="#86B6FF" stroke-width="0.04"/>`);const Z=d.piece==="parede"?"#8A8A99":d.piece==="janela"?"#1C1C26":"#3A3A48";return`${I(`<rect x="${-P/2}" y="${-N/2}" width="${P}" height="${N}" fill="${Z}" stroke="#F4F1E8" stroke-opacity="0.5" stroke-width="0.02"/>${W}`)}
      ${["parede","janela","porta"].includes(d.piece)?"":Pt(d.x,d.y+.09,.22,((ie=us[d.piece])==null?void 0:ie[0])||"",{op:.8,w:500})}`}function xt(){sn(),wn(),Ve(),ye()}let ss=0,Vr=0,ar=0;const ki=()=>{ss||(ss=requestAnimationFrame(()=>{ss=0,sn()}))};let jn=0;function ms(){jn||(jn=requestAnimationFrame(()=>{var R;jn=0;const d=o.view;jt();const x=$.querySelector("[data-world]");if(!x)return sn();x.setAttribute("transform",`translate(${d.x} ${d.y}) scale(${d.k})`);const M=$.querySelector("pattern");M&&(M.setAttribute("width",d.k),M.setAttribute("height",d.k),M.setAttribute("x",d.x),M.setAttribute("y",d.y),(R=M.firstElementChild)==null||R.setAttribute("d",`M ${d.k} 0 L 0 0 0 ${d.k}`)),i.querySelector(".lm-scale i").style.width=d.k+"px",Vr>55!=d.k>55&&(clearTimeout(ar),ar=setTimeout(sn,160))}))}function sn(){const{w:d,h:x}=Fe(),M=o.view;if(!M)return;const R=H(),L=Vn(),I=o.anim?null:L.find(de=>de.id===o.sel),P=I?`<g transform="translate(${I.x} ${I.y}) rotate(${I.rot||0})"><line x1="0" y1="0" x2="1.1" y2="0" stroke="#6F7BFF" stroke-width="0.02"/><circle class="lm-rot" cx="1.1" cy="0" r="0.13" fill="#6F7BFF" stroke="#fff" stroke-width="0.02"/></g><circle cx="${I.x}" cy="${I.y}" r="0.5" fill="none" stroke="#6F7BFF" stroke-width="0.03" stroke-dasharray="0.08 0.06" pointer-events="none"/>`:"",N=["set","natural","stand","light","mod","person","camera"],W=[...L].sort((de,fe)=>N.indexOf(de.kind)-N.indexOf(fe.kind)),Z=[],ce=Ge(L);ae=ce;const Q=Ne(L);if(Be=o.lux?Object.fromEntries(L.filter(de=>de.kind==="person").map(de=>[de.id,Ae(de,ce,Q)])):null,o.map3d){It==null||It.update(zi(L,ce,Q));const de=i.querySelector("[data-m3cam]"),fe=`<option value="">📷 Ver pela câmara…</option>${L.filter(be=>be.kind==="camera").map(be=>`<option value="${be.id}">${_e(R[be.id]||"Câmara")}</option>`).join("")}`;de&&de.dataset.sig!==fe&&(de.innerHTML=fe,de.dataset.sig=fe),ho(R),He(),Fn(),Vt(),ge();return}let ie="";const ee=o.lux&&Je();if(ee){const de=me(),fe=!!(o.drag&&o.drag.mode!=="pan")||o.playing,be=JSON.stringify([L.filter(Ke=>Ke.kind!=="person"),de,ee,fe,c.length,Q==null?void 0:Q.id]);be!==we&&(le=$y(ce,{...ee,cells:fe?2500:9e3,cam:Q,camZ:Q?ne(Q):1.5,Ereq:Ki(+de.t,de)}),we=be),ie=`<image href="${le.url}" x="${le.x}" y="${le.y}" width="${le.w}" height="${le.h}" preserveAspectRatio="none" pointer-events="none"/>`}const xe=T()+J(L)+ie+Wr()+W.map(de=>di(de,R[de.id],de.id===o.sel,Z)).join("");$.setAttribute("viewBox",`0 0 ${d} ${x}`),$.innerHTML=`<defs><pattern id="lmgrid-${t.id}" width="${M.k}" height="${M.k}" patternUnits="userSpaceOnUse" x="${M.x}" y="${M.y}"><path d="M ${M.k} 0 L 0 0 0 ${M.k}" fill="none" stroke="rgba(244,241,232,0.08)" stroke-width="1"/></pattern>${Z.join("")}</defs>
      <rect width="${d}" height="${x}" fill="#101017"/><rect width="${d}" height="${x}" fill="url(#lmgrid-${t.id})"/>
      <g data-world transform="translate(${M.x} ${M.y}) scale(${M.k})">${xe}${P}</g>`,Vr=M.k,i.querySelector(".lm-scale i").style.width=M.k+"px",ho(R),He(),Fn(),Vt(),ge(),jt()}function Wr(){return a.items.filter(d=>{var x;return((x=d.path)==null?void 0:x.length)&&(d.kind==="person"||d.kind==="camera")}).map(d=>{const x=d.kind==="person"?"#E5579B":"#8A95FF",M=[{x:d.x,y:d.y},...d.path],R=M.map((P,N)=>`${N?"L":"M"}${P.x} ${P.y}`).join(" "),L=M.slice(1).map((P,N)=>{const W=M[N],Z=Math.atan2(P.y-W.y,P.x-W.x),ce=(W.x+P.x)/2,Q=(W.y+P.y)/2;return`M${ce-.2*Math.cos(Z-.5)} ${Q-.2*Math.sin(Z-.5)} L${ce} ${Q} L${ce-.2*Math.cos(Z+.5)} ${Q-.2*Math.sin(Z+.5)}`}).join(" "),I=d.path.map((P,N)=>`<g class="lm-mark" data-mark="${d.id}:${N}"><circle cx="${P.x}" cy="${P.y}" r="0.2" fill="#101017" stroke="${x}" stroke-width="0.045"/></g>${Pt(P.x,P.y+.065,.19,String(N+2),{fill:x,w:700})}`).join("");return`<path d="${R}" stroke="${x}" stroke-opacity="0.8" stroke-width="0.04" stroke-dasharray="0.14 0.1" fill="none" pointer-events="none"/><path d="${L}" stroke="${x}" stroke-width="0.05" fill="none" stroke-linecap="round" pointer-events="none"/>${I}`}).join("")}function Fn(){var ie;jt();const d=i.querySelector("[data-cv]"),x=a.items.find(ee=>ee.id===o.viewCam&&ee.kind==="camera");if(!x){gs(),d.hidden=!0,d.innerHTML="",d.classList.remove("v3","big");return}const M=Vn(),R=H(),L=ud(M.find(ee=>ee.id===x.id),M,{G:E,sensors:vr,labels:R,W:Math.min(380,window.innerWidth-48),srcs:ae?Object.fromEntries(ae.src.map(ee=>[ee.id,ee])):null});if(d.hidden=!1,o.v3)return lo(d,x,L,M,R);const I=me(x),P=ae||Ge(M),N=M.find(ee=>ee.id===x.id),W={x:N.x,y:N.y,z:ne(N)},Z=L.subjectId&&M.find(ee=>ee.id===L.subjectId),ce=Z&&Ae(Z,P,N),Q=L.lightIds.map((ee,xe)=>{const de=By(P,ee,W,I);return de&&Number.isFinite(de.stops)?`${L.lights[xe]} ${de.stops>6?"queima":Pi(de.stops)}`:L.lights[xe]});d.innerHTML=`<div class="lm-cv-h"><b>${_e(R[x.id]||"Câmara")}</b><span>${_e(L.li.f)}mm · ${L.li.hfov.toFixed(0)}°</span>${L.framing?`<span class="lm-cv-f" title="Estimado a partir do mapa">${_e(L.framing)}</span>`:""}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Kt.close}</button></div>${L.svg}
      <p class="lm-cv-n">${x.aim?`<span class="lm-cv-aim">Segue ${_e(((ie=a.items.find(ee=>ee.id===x.aim))==null?void 0:ie.name)||"uma pessoa")}</span> · `:""}${L.inFrame.length?`Em campo: ${_e(L.inFrame.join(", "))}`:"Ninguém em campo"}${L.lights.length?` · <b class="lm-cv-w">${_e(Q.join(", "))} — ${L.lights.length>1?"aparecem":"aparece"} no plano</b>`:""}${L.cams.length?` · <b class="lm-cv-w">${_e(L.cams.join(", "))} em campo</b>`:""}</p>
      ${ce?`<p class="lm-cv-x2"><span>${_e(Z.name||"Pessoa")}: <b>${ce.E>0?`${Fs(ce.N)}</b> (${vn(ce.E)})`:"sem luz</b>"}</span><span><i style="background:${et(ce.rel)}"></i>${Number.isFinite(ce.rel)?`${Pi(ce.rel)} face a T${I.t}`:""}</span>${ce.ratio?`<span>contraste ${$e(ce.ratio)}:1</span>`:""}</p>`:""}`,d.querySelector("[data-cvx]").onclick=()=>{o.viewCam=null,Fn(),wn()},d.querySelector("[data-cv3d]").onclick=()=>{o.v3=!0,Fn()}}let It=null,Bi=null;function zi(d,x,M){const R=me(M?a.items.find(N=>N.id===M.id):null),L=M?_s(M,d,x,null):{cam:null,people:d.filter(N=>N.kind==="person").map(N=>({id:N.id,x:N.x,y:N.y,rot:N.rot||0,h:N.ph||1.75,look:N.look||null,name:N.name})),sets:d.filter(N=>N.kind==="set").map(N=>({id:N.id,piece:N.piece,x:N.x,y:N.y,rot:N.rot||0,w:+N.w||1,d:+N.h||.2})),mods:[],src:x.src,bounces:x.bounces,Ereq:Ki(+R.t,R),skin:rs.skin,wbK:+R.wb||5600,indoor:yt()&&a.sun.ie==="int"};M?L.mods=_s(M,d,x,null).mods:L.mods=d.filter(N=>N.kind==="mod"&&E(N.gear_id)).map(N=>{var ie;const W=E(N.gear_id),Z=Ji(W),ce=N.fabric??((ie=W.specs)==null?void 0:ie.fabric)??"",Q=$s(ce);return{id:N.id,x:N.x,y:N.y,rot:N.rot||0,w:Z.w,h:Z.h,kind:Z.kind==="bounce"||/ultrabounce/i.test(ce)?"bounce":Z.kind==="flag"?"flag":Z.kind==="net"?"net":"frame",cloth:ce,T:Q?Q.T:1,d:Q?Q.d:0}}),L.people.forEach(N=>{var W;N.name=((W=d.find(Z=>Z.id===N.id))==null?void 0:W.name)||""});const I=d.filter(N=>N.kind==="camera").map(N=>{const W=ul(N,E,vr);return{id:N.id,x:N.x,y:N.y,z:ne(N),rot:N.rot||0,tilt:+N.tilt||0,fov:2*Math.atan(W.tv)*180/Math.PI,aspect:W.aspect}}),P=d.filter(N=>["light","camera","person","set","mod"].includes(N.kind)).map(N=>({id:N.id,kind:N.kind,x:N.x,y:N.y,z:N.kind==="light"?N.height==null||N.height===""?2.2:+N.height:N.kind==="camera"?ne(N):0,rot:N.rot||0,tilt:+N.tilt||0,size:N.kind==="set"?Math.max(+N.w||1,+N.h||.2)/2:.6}));return{...L,cams:I,camId:(M==null?void 0:M.id)||null,items:P,sel:P.find(N=>N.id===o.sel)||null,labels:H(),work:o.work3d!==!1}}function qr(d){var P,N;o.map3d=d,(P=i.querySelector(".lm-full"))==null||P.classList.toggle("m3",d);const x=i.querySelector("[data-map3d]");x.classList.toggle("on",d),x.setAttribute("aria-pressed",String(d));const M=i.querySelector("[data-m3]");if($.style.display=d?"none":"",M.hidden=!d,i.querySelector(".lm-scale").style.display=d?"none":"",!d){mn=((N=It==null?void 0:It.pose)==null?void 0:N.call(It))||mn,It==null||It.destroy(),It=null,M.innerHTML="",sn();return}M.innerHTML=`<p class="lm-v3-msg">A preparar o 3D…</p><div class="lm-3dhelp"><div class="row wrap-gap"><select class="lm-3dcam" data-m3cam aria-label="Ver pela câmara"></select><button type="button" class="btn primary sm" data-m3r disabled>Render</button><span class="lm-v3-s" data-m3s>Tempo real (leve)</span><label class="check"><input type="checkbox" data-work ${o.work3d!==!1?"checked":""}> Luz de trabalho</label></div><details><summary>Comandos</summary><span>Botão do meio ou esquerdo: rodar · Shift+meio ou direito: deslocar · Roda: aproximar · <kbd>7</kbd> cima <kbd>1</kbd> frente <kbd>3</kbd> lado <kbd>0</kbd> pela câmara (depois Render = a imagem da câmara)</span><span>Arrasta a peça ou o rótulo para mover · seta azul sobe/desce · anel roda · bola aponta · <kbd>G</kbd> mover <kbd>R</kbd> rodar <kbd>Z</kbd> subir/descer · clique confirma, <kbd>Esc</kbd> cancela</span></details></div>`,M.querySelector("[data-work]").onchange=W=>{o.work3d=W.target.checked,ki()};const R=M.querySelector("[data-m3cam]");R.onchange=()=>{R.value&&(It==null||It.viewCam(R.value)),R.value=""},M.querySelector(".lm-3dhelp").addEventListener("pointerdown",W=>W.stopPropagation(),!0);const L=M.querySelector("[data-m3r]"),I=M.querySelector("[data-m3s]");L.onclick=()=>It==null?void 0:It.render(),Os(()=>import("./view3d-g6grKjIn.js"),__vite__mapDeps([10,1,2,3,4,5,6,7,8,9])).then(W=>W.create3d(M,{edit:!0,onStatus:Z=>{Z.mode==="prep"&&(L.disabled=!0,I.textContent="A preparar o render…"),Z.mode==="render"&&(L.disabled=!1,L.textContent="Parar",I.textContent=`Render · ${Z.samples} de ${Z.target} passagens`),Z.mode==="done"&&(L.textContent="Tempo real",I.textContent=`Render pronto · ${Z.samples} passagens em ${Math.round(Z.secs)} s`),Z.mode==="live"&&(L.disabled=!1,L.textContent="Render",I.textContent=Z.changed?"Tempo real (mexeste na vista ou no mapa)":"Tempo real (leve)"),Z.mode==="error"&&(L.disabled=!1,L.textContent="Render",I.textContent=Z.msg)},onPick:Z=>{o.sel=Z||null;const ce=Z&&a.items.find(Q=>Q.id===Z);(ce==null?void 0:ce.kind)==="camera"&&(o.viewCam=ce.id),wn(),ki()},onMove:(Z,ce)=>{const Q=a.items.find(ie=>ie.id===Z);Q&&(Bi||(Bi=JSON.stringify(a.items),v.push("mover",Bi)),ce.x!=null&&(Q.x=ce.x,Q.y=ce.y),ce.height!=null&&(Q.height=Math.round(ce.height*100)/100),ce.rot!=null&&(Q.rot=ce.rot,Q.aim&&delete Q.aim),ce.tilt!=null&&(Q.kind==="light"||Q.kind==="camera")&&(Q.tilt=ce.tilt),ki())},onEnd:(Z,ce)=>{(Bi||ce)&&(C(),wn()),Bi=null},onView:()=>jt()})).then(W=>{var Z;if(!o.map3d){W==null||W.destroy();return}(Z=M.querySelector(".lm-v3-msg"))==null||Z.remove(),It=W,W&&(W.setTarget(matchMedia("(max-width: 700px)").matches?120:300),L.disabled=!1),sn(),W&&mn&&W.setPose(mn)}).catch(W=>{M.querySelector(".lm-v3-msg").textContent=`Não deu para abrir o 3D (${W.message||W}).`})}let Tn=null;const rs={skin:"clara"};function gs(){o.v3=!1,Tn==null||Tn.destroy(),Tn=null}function _s(d,x,M,R){const L=ul(d,E,vr),I=me(a.items.find(N=>N.id===d.id)||d);let P=I.wb==="auto"?0:+I.wb||5600;if(!P){const N=R&&x.find(ce=>ce.id===R)||x.find(ce=>ce.kind==="person"),W=N&&Ae(N,M,d).key,Z=W&&M.src.find(ce=>ce.id===W.id);P=Z!=null&&Z.cct&&!Z.rgb?Z.cct:5600}return{cam:{x:d.x,y:d.y,z:ne(d),rot:d.rot||0,tilt:+d.tilt||0,fov:2*Math.atan(L.tv)*180/Math.PI,aspect:L.aspect},people:x.filter(N=>N.kind==="person").map(N=>({id:N.id,x:N.x,y:N.y,rot:N.rot||0,h:N.ph||1.75,look:N.look||null})),sets:x.filter(N=>N.kind==="set").map(N=>({id:N.id,piece:N.piece,x:N.x,y:N.y,rot:N.rot||0,w:+N.w||1,d:+N.h||.2})),src:M.src,bounces:M.bounces,Ereq:Ki(+I.t,I),skin:rs.skin,wbK:P,indoor:yt()&&a.sun.ie==="int",mods:x.filter(N=>N.kind==="mod"&&E(N.gear_id)).map(N=>{var ee;const W=E(N.gear_id),Z=Ji(W),ce=N.fabric??((ee=W.specs)==null?void 0:ee.fabric)??"",Q=$s(ce),ie=Z.kind==="bounce"||/ultrabounce/i.test(ce)?"bounce":Z.kind==="flag"||/negativo|duvetyne/i.test(ce)?"flag":Z.kind==="net"?"net":"frame";return{id:N.id,x:N.x,y:N.y,rot:N.rot||0,w:Z.w,h:Z.h,kind:ie,cloth:ce,T:Q?Q.T:1,d:Q?Q.d:0}})}}function lo(d,x,M,R,L){const I=me(x),P=ae||Ge(R),N=R.find(Q=>Q.id===x.id);if(d.classList.add("v3"),!d.querySelector("[data-v3]")){d.innerHTML=`<div class="lm-cv-h"><b data-v3t></b><span data-v3f></span><button type="button" class="lm-cv-b on" data-cv2d title="Voltar à vista simples">3D</button><button type="button" class="lm-cv-b" data-v3big title="Ampliar / reduzir">${Kt.fit}</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Kt.close}</button></div>
        <div class="lm-v3" data-v3><p class="lm-v3-msg">A preparar o 3D…</p></div>
        <div class="lm-v3-bar"><button type="button" class="btn primary sm" data-v3r disabled>Render</button><span class="lm-v3-s" data-v3s>Tempo real</span>
          <label>Pele<select data-v3skin>${Object.entries({clara:"Clara",media:"Média",escura:"Escura"}).map(([de,fe])=>`<option value="${de}" ${de===rs.skin?"selected":""}>${fe}</option>`).join("")}</select></label>
          <label>Diafragma<select data-v3c="t">${ol.map(de=>`<option value="${de}">T${de}</option>`).join("")}</select></label>
          <label>Balanço<select data-v3c="wb">${cl.map(([de,fe])=>`<option value="${de}">${fe}</option>`).join("")}</select></label>
          <button type="button" class="lm-cv-b" data-v3png title="Guardar a imagem">PNG</button></div>
        <p class="lm-v3-n" data-v3n></p>
        <p class="lm-v3-c">Cabeça do manequim: “Infinite” de Lee Perry-Smith (Infinite-Realities), CC BY 3.0. Pessoas realistas: dados do MakeHuman (CC0) montados pela ara3d (MIT). Aproximado.</p>`,d.querySelector("[data-cvx]").onclick=()=>{gs(),o.viewCam=null,Fn(),wn()},d.querySelector("[data-cv2d]").onclick=()=>{gs(),d.innerHTML="",d.classList.remove("v3","big"),Fn()},d.querySelector("[data-v3big]").onclick=()=>{d.classList.toggle("big")},d.querySelector("[data-v3skin]").onchange=de=>{rs.skin=de.target.value,Fn()},d.querySelectorAll("[data-v3c]").forEach(de=>{de.onchange=()=>{const fe=a.items.find(Ke=>Ke.id===o.viewCam);if(!fe)return;const be=de.dataset.v3c;v.push("exposição"),K(fe,be,be==="wb"&&de.value==="auto"?"auto":Number(de.value)),xt(),C()}}),d.querySelector("[data-v3png]").onclick=()=>Tn==null?void 0:Tn.save(`${t.title} ${L[x.id]||""}`);const Q=d.querySelector("[data-v3r]"),ie=d.querySelector("[data-v3s]");Q.onclick=()=>Tn==null?void 0:Tn.render();const ee=de=>{de.mode==="prep"&&(Q.textContent="Render",Q.disabled=!0,ie.textContent="A preparar o render…"),de.mode==="render"&&(Q.textContent="Parar",Q.disabled=!1,ie.textContent=`Render · ${de.samples} de ${de.target} passagens`),de.mode==="done"&&(Q.textContent="Tempo real",ie.textContent=`Render pronto · ${de.samples} passagens em ${Math.round(de.secs)} s`),de.mode==="live"&&(Q.textContent="Render",Q.disabled=!1,ie.textContent=de.changed?"Tempo real (o mapa mudou)":"Tempo real"),de.mode==="error"&&(Q.textContent="Render",Q.disabled=!1,ie.textContent=de.msg)},xe=d.querySelector("[data-v3]");Os(()=>import("./view3d-g6grKjIn.js"),__vite__mapDeps([10,1,2,3,4,5,6,7,8,9])).then(de=>de.create3d(xe,{onStatus:ee})).then(de=>{var fe;(fe=xe.querySelector(".lm-v3-msg"))==null||fe.remove(),Tn=de,de&&(de.setTarget(matchMedia("(max-width: 700px)").matches?120:400),Q.disabled=!1,Fn())}).catch(de=>{xe.innerHTML=`<p class="lm-v3-msg">Não deu para abrir o 3D (${_e(de.message||de)}).</p>`})}d.querySelector("[data-v3t]").textContent=L[x.id]||"Câmara",d.querySelectorAll("[data-v3c]").forEach(Q=>{document.activeElement!==Q&&(Q.value=String(I[Q.dataset.v3c]))});const W=d.querySelector('[data-v3c="wb"] option[value="auto"]');if(W){const Q=_s(N,R,P,M.subjectId);W.textContent=`Da luz chave (${Q.wbK}K)`}d.querySelector("[data-v3f]").textContent=`${M.li.f}mm · ${M.li.hfov.toFixed(0)}°${M.framing?` · ${M.framing}`:""}`;const Z=M.subjectId&&R.find(Q=>Q.id===M.subjectId),ce=Z&&Ae(Z,P,N);d.querySelector("[data-v3n]").innerHTML=`T${I.t} · ISO ${I.iso} · ${I.fps} fps ${I.shutter}°${+I.nd?` · ND ${(I.nd*.3).toFixed(1)}`:""}${ce?` — ${_e(Z.name||"Pessoa")}: <b>${ce.E>0?Fs(ce.N):"sem luz"}</b>${ce.E>0?` (${vn(ce.E)}, ${Pi(ce.rel)})`:""}`:""}`,Tn&&Tn.update(_s(N,R,P,M.subjectId))}function Vn(){const d=Mr(a.items);return g(ta(a.items,(o.anim||0)*d.total,d))}const A='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',z='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';let se=0;const X=d=>d.kind==="person"?d.name||"Pessoa":H()[d.id]||"Câmara",Y=d=>`${(Math.round(d*10)/10).toLocaleString("pt-PT",{minimumFractionDigits:1,maximumFractionDigits:1})} s`;let Pe="";function He(){const d=i.querySelector("[data-animbar]");if(!d)return;const x=Mr(a.items),M=a.items.filter(P=>x.map.has(P.id));if(!M.length){d.innerHTML&&(d.innerHTML="",Pe=""),o.anim!=null&&Oe(!0);return}const R=x.total||1,L=M.map(P=>{const N=x.map.get(P.id);return`${P.id}:${N.start.toFixed(2)}:${N.dur.toFixed(2)}:${X(P)}:${P.id===o.sel}`}).join("|");L!==Pe&&(Pe=L,d.innerHTML=`<button type="button" class="lm-ab lm-play primary" data-play title="Ver o movimento">${A}<span>Movimento</span></button>
        <div class="lm-tl-w"><div class="lm-tl-rows">${M.map(P=>{const N=x.map.get(P.id);return`<button type="button" class="lm-tl-r ${P.id===o.sel?"on":""}" data-tlsel="${P.id}" title="${_e(X(P))}: ${Y(N.start)} a ${Y(N.end)}"><span class="lm-tl-l">${_e(X(P))}</span><span class="lm-tl-tr"><i class="${P.kind}" style="left:${N.start/R*100}%;width:${Math.max(1.5,N.dur/R*100)}%"></i></span></button>`}).join("")}<span class="lm-tl-ph" data-ph></span></div>
        <input type="range" class="lm-t" data-t min="0" max="1000" value="0" aria-label="Momento do movimento"></div><span class="lm-tl-n" data-tn></span>`,d.querySelector("[data-play]").addEventListener("click",()=>o.playing?Oe():De()),d.querySelector("[data-t]").addEventListener("input",P=>{Oe(),o.anim=+P.target.value/1e3,sn()}),d.querySelectorAll("[data-tlsel]").forEach(P=>P.addEventListener("click",()=>{o.playing&&Oe(),o.sel=P.dataset.tlsel,xt()})));const I=o.anim||0;d.querySelector("[data-t]").value=Math.round(I*1e3),d.querySelector("[data-ph]").style.left=`calc(var(--tl-l) + (100% - var(--tl-l)) * ${I})`,d.querySelector("[data-tn]").textContent=`${Y(I*x.total)} / ${Y(x.total)}`,d.querySelector("[data-play]").innerHTML=`${o.playing?z:A}<span>${o.playing?"Pausa":"Movimento"}</span>`}function De(){(o.anim==null||o.anim>=1)&&(o.anim=0);const d=Math.max(1.5,Mr(a.items).total)*1e3;let x=performance.now();o.playing=!0,o.markFor=null,G.classList.remove("marking");const M=R=>{o.anim=Math.min(1,o.anim+(R-x)/d),x=R,sn(),o.anim<1&&o.playing?se=requestAnimationFrame(M):(o.playing=!1,He())};se=requestAnimationFrame(M),He()}function Oe(d=!1){cancelAnimationFrame(se),o.playing=!1,d&&(o.anim=null),He()}const Xe={light:"light",camera:"camera",mod:"modifier",stand:"stand"},rt=d=>{var x;return d.category!=="modifier"||Xu.includes((x=d.specs)==null?void 0:x.mod)},at=d=>String(d||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let ze=null,vt="";function Ht(){const d=i.querySelector("[data-pop]");d.hidden=!0,ze=null,i.querySelectorAll("[data-tool]").forEach(x=>x.classList.remove("on"))}function Bt(d,x){const M=i.querySelector("[data-pop]");if(ze===d)return Ht();ze=d,vt="",i.querySelectorAll("[data-tool]").forEach(I=>I.classList.toggle("on",I===x));const R=x.getBoundingClientRect(),L=i.querySelector(".lm-full").getBoundingClientRect();M.style.top=`${Math.max(8,Math.min(R.top-L.top,L.height-460))}px`,M.hidden=!1,Rt()}function Rt(){const d=i.querySelector("[data-pop]"),x=ze;if(!x)return;if(x==="person"||x==="natural"||x==="set"){const Q=x==="person"?[...s.map(ie=>[ie,ie]),["","Outra pessoa"]]:x==="natural"?Object.entries(Us):Object.entries(us).map(([ie,ee])=>[ie,ee[0]]);d.innerHTML=`<h4>${{person:"Pessoa",natural:"Luz natural",set:"Peça de décor"}[x]}</h4><div class="lm-pl">${Q.map(([ie,ee])=>`<button type="button" class="lm-pi" data-basic="${_e(ie)}"><span>${_e(ee)}</span></button>`).join("")}</div>`,d.querySelectorAll("[data-basic]").forEach(ie=>ie.addEventListener("click",()=>{Ht(),x==="person"?dn("person",null,ie.dataset.basic):dn(x,ie.dataset.basic)}));return}const M=Xe[x],R=te(),L=at(vt).split(/\s+/).filter(Boolean),I=Q=>L.every(ie=>at(`${Q.brand} ${Q.name} ${pi(Q)}`).includes(ie)),P=c.filter(Q=>Q.category===M&&rt(Q)&&I(Q)),N=Q=>c.some(ie=>ie.category===Q.category&&at(ie.name)===at(Q.name)&&at(ie.brand)===at(Q.brand)),W=a.limit?[]:jr.map((Q,ie)=>({c:Q,i:ie})).filter(({c:Q})=>Q.category===M&&rt(Q)&&!N(Q)&&I(Q)),Z={light:"Luzes",camera:"Câmaras",mod:"Frames, bandeiras, rebatedores",stand:"Tripés e suportes"}[x];d.innerHTML=`<h4>${Z}</h4><input type="search" class="lm-pq" data-pq placeholder="Procurar…" value="${_e(vt)}" aria-label="Procurar">
      <div class="lm-pl">${P.length?`<span class="lm-plh">Equipamento do projeto</span>${P.map(Q=>{const ie=R.get(Q.id)||0;return`<button type="button" class="lm-pi ${ie>=Q.qty?"full":""} ${ie>Q.qty?"over":""}" draggable="true" data-kit-g="${Q.id}" title="${_e(pi(Q))}"><span class="lm-kit-n">${_e(Q.name)}<small>${_e([Q.brand,pi(Q)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${ie}/${Q.qty}</span></button>`}).join("")}`:`<p class="muted small">${L.length?"Nada na lista com isto.":"Ainda não há nada desta categoria no equipamento."}</p>`}
      ${W.length?`<span class="lm-plh">Catálogo geral <small>(entra sozinho na lista)</small></span>${W.slice(0,40).map(({c:Q,i:ie})=>`<button type="button" class="lm-pi cat" data-cat-i="${ie}" title="${_e(pi(Q))}"><span class="lm-kit-n">${_e(Q.name)}<small>${_e([Q.brand,pi(Q)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${Kt.plus}</span></button>`).join("")}`:""}
      ${a.limit?'<p class="muted small lm-limhint">Limitado à lista. Desliga “Só a lista de equipamento” em cima para ir buscar ao catálogo geral.</p>':""}</div>
      <button type="button" class="btn ghost sm" data-own>${Kt.plus} ${a.limit?"Juntar ao equipamento…":"Outro (escrever à mão)…"}</button>`;const ce=d.querySelector("[data-pq]");ce.addEventListener("input",()=>{vt=ce.value;const Q=ce.selectionStart;Rt();const ie=d.querySelector("[data-pq]");ie.focus(),ie.setSelectionRange(Q,Q)}),d.querySelectorAll("[data-kit-g]").forEach(Q=>{Q.addEventListener("click",()=>{Ht(),Wn(E(Q.dataset.kitG))}),Q.addEventListener("dragstart",ie=>{ie.dataTransfer.setData("text/x-gear",Q.dataset.kitG),ie.dataTransfer.effectAllowed="copy"})}),d.querySelectorAll("[data-cat-i]").forEach(Q=>Q.addEventListener("click",async()=>{const ie=await ln(jr[+Q.dataset.catI]);ie&&(Ht(),Wn(ie,null,!0))})),d.querySelector("[data-own]").addEventListener("click",()=>{Ht(),td(e,{cat:M,onDone:async Q=>{c=await xo(e.id),xt(),Q&&!a.limit&&Wn(E(Q.id),null,!0)}})})}async function ln(d){const{data:x,error:M}=await Sn.from("gear").insert({project_id:e.id,category:d.category,name:d.name,brand:d.brand||"",qty:1,specs:JSON.parse(JSON.stringify(d.specs||{})),position:Date.now()/1e3}).select().single();return M?(_n(M.message),null):(c.push(x),_n(`${en(x)} juntado ao equipamento do projeto.`),x)}function Ve(){ze&&Rt()}async function cn(d,x=0,M=!1){const R=(te().get(d.id)||0)+x;if(R<d.qty||M)return!0;if(!a.limit){const{error:L}=await Sn.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",d.id);return L?(_n(L.message),!1):(d.qty=R+1,_n(`Equipamento atualizado: ${en(d)} passa a ${d.qty}.`),!0)}return new Promise(L=>{const I=_o(`<h2>Só há ${d.qty} na lista</h2><p>${_e(en(d))} já está ${R===1?"uma vez":R+" vezes"} neste mapa e o equipamento do projeto tem ${d.qty}. Para usar mais um, junta-o à lista (a quantidade passa para ${R+1}).</p>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-yes>Juntar mais um ao equipamento</button></div>`,{onClose:()=>L(!1)});I.el.querySelector("[data-yes]").addEventListener("click",async()=>{const{error:P}=await Sn.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",d.id);if(P){_n(P.message);return}d.qty=R+1,_n(`${en(d)}: agora são ${d.qty} no equipamento.`),I.el.querySelector("[data-yes]").disabled=!0,L(!0),setTimeout(()=>I.close(),0)})})}const wt=()=>{const{w:d,h:x}=Fe(),M=o.view;return{x:Math.round((d/2-M.x)/M.k*10)/10,y:Math.round((x/2-M.y)/M.k*10)/10}};async function Wn(d,x,M=!1){var P,N,W,Z,ce,Q;if(!d||!await cn(d,0,M))return;const R=x||wt(),L={id:Na(),x:R.x,y:R.y,rot:0,gear_id:d.id};let I;if(d.category==="light"){const ie=d.specs||{};I={...L,kind:"light",intensity:70,cct:ie.cct?ie.color==="tungsten"?ie.cct[0]:ie.cct[1]>=5600&&ie.cct[0]<=5600?5600:ie.cct[1]:5600,gel:"",diff:"",mod_id:null,height:2.2,tilt:-15,dmx:"",notes:""}}else if(d.category==="camera"){const ie=c.find(xe=>xe.category==="lens"),ee=ie&&(((P=Zr(ie))==null?void 0:P[2])||((N=Zr(ie))==null?void 0:N[0])||((Z=(W=ie.specs)==null?void 0:W.zoom)==null?void 0:Z[0]))||35;I={...L,kind:"camera",rot:-90,code:"",lens_id:(ie==null?void 0:ie.id)||null,focal:ee,height:1.5,tilt:0}}else if(d.category==="modifier")I={...L,kind:"mod",fabric:((ce=d.specs)==null?void 0:ce.fabric)??""};else if(d.category==="stand")I={...L,kind:"stand",height:(Q=d.specs)!=null&&Q.max_h?Math.min(2.2,d.specs.max_h):null};else return _n("Só luzes, câmaras, modificadores e tripés vão para o mapa.");v.push("juntar"),a.items.push(I),o.sel=I.id,xt(),C()}function dn(d,x,M){const R=wt(),L={id:Na(),kind:d,x:R.x,y:R.y,rot:0},I=d==="person"?{...L,name:M??s[0]??""}:d==="natural"?{...L,type:x,cct:x==="ceu"?7e3:x==="sol"?5600:6e3,intensity:100,notes:""}:{...L,piece:x,w:us[x][1],h:us[x][2]};v.push("juntar"),a.items.push(I),o.sel=I.id,xt(),C()}const rn=(d,x,M,R="text",L="")=>`<label class="mini">${x}<input data-k="${d}" type="${R}" value="${_e(M??"")}" ${L}></label>`,qn=(d,x)=>{const M=c.filter(I=>I.category==="stand"),R=M.filter(I=>{var P;return(((P=I.specs)==null?void 0:P.stand)||"light")===x}),L=M.filter(I=>!R.includes(I));return M.length?`<label class="mini">Tripé / suporte<select data-k="stand_id"><option value="">—</option>${[...R,...L].map(I=>`<option value="${I.id}" ${I.id===d.stand_id?"selected":""}>${_e(en(I))}</option>`).join("")}</select></label>`:""},kn=(d,x,M)=>`${M!=null?`<option value="">${M}</option>`:""}${d.map(R=>`<option value="${R.id}" ${R.id===x?"selected":""}>${_e(en(R))}</option>`).join("")}`,Tt=d=>a.limit?[]:jr.map((x,M)=>({c:x,i:M})).filter(({c:x})=>{var M;return x.category==="modifier"&&d.includes((M=x.specs)==null?void 0:M.mod)&&!c.some(R=>R.category==="modifier"&&at(R.name)===at(x.name)&&at(R.brand)===at(x.brand))});function un(d,x){var I,P;const M=((I=x==null?void 0:x.specs)==null?void 0:I.mod)||"frame";if(M==="flag")return"";const R=M==="bounce"?$f:M==="net"?nd:ed.filter(N=>!nd.includes(N)),L=d.fabric??((P=x==null?void 0:x.specs)==null?void 0:P.fabric)??"";return`<label class="mini">${M==="bounce"?"Superfície":"Tela"}<select data-k="fabric">${R.map(N=>{const W=$s(N);return`<option value="${_e(N)}" ${N===L?"selected":""}>${N?`${N}${W&&M!=="bounce"?` (−${String(W.stops).replace(".",",")})`:""}`:"—"}</option>`}).join("")}</select></label>`}function Un(d,x,M,R,L){const I=Tt(L),P=E(d[x]),N=E(d.gear_id),W=(fe,be,Ke)=>`<option value="${be}" ${be===d[x]?"selected":""} ${Ke.ok||be===d[x]?"":"disabled"}>${_e(en(fe))} — ${_e(Ke.ok?id(fe):Ke.why)}${Ke.ok&&Ke.adapter?" (com adaptador)":""}</option>`,Z=[...R.map(fe=>({g:fe,v:fe.id})),...I.map(({c:fe,i:be})=>({g:fe,v:`cat:${be}`,cat:!0}))].map(fe=>({...fe,f:re(d,x,fe.g)})),ce=Z.filter(fe=>fe.f.ok||fe.v===d[x]),Q=Z.filter(fe=>!fe.f.ok&&fe.v!==d[x]),ie=ce.filter(fe=>!fe.cat),ee=ce.filter(fe=>fe.cat),xe=P&&re(d,x,P),de=N?en(N):"esta luz";return`<label class="mini">${M}<select data-k="${x}"><option value="">${Z.length?"Nenhum":"Nenhum no equipamento"}</option>${ie.map(fe=>W(fe.g,fe.v,fe.f)).join("")}${ee.length?`<optgroup label="Catálogo geral (entra na lista)">${ee.map(fe=>W(fe.g,fe.v,fe.f)).join("")}</optgroup>`:""}${Q.length?`<optgroup label="Não encaixa em ${_e(de)}">${Q.map(fe=>W(fe.g,fe.v,fe.f)).join("")}</optgroup>`:""}</select></label>
      ${P&&xe&&!xe.ok?`<p class="lm-warn small" data-nofit="${x}">${_e(en(P))} não encaixa em ${_e(de)}: ${_e(xe.why)}.</p>`:""}
      ${P?xe!=null&&xe.ok&&xe.why?`<p class="small muted lm-modfx">${_e(xe.why)}</p>`:"":!ie.length&&a.limit?`<p class="small muted lm-modfx">${R.length?"Nada da lista encaixa nesta luz":"Só a lista de equipamento"}: <button type="button" class="link-btn small" data-addmod="${x}">juntar do catálogo…</button></p>`:""}`}function Xt(d,x){var L;const M=((L=x.m)==null?void 0:L.kind)==="fresnel"?{sp:x.m.sp,fl:x.m.fl,def:25}:!x.m&&x.F?{sp:x.F.sp,fl:x.F.fl,def:ic(x.g,x.s).beam}:null;if(!M)return"";const R=Math.round(dl(d,M,M.def));return`<label class="mini lm-range">Spot / flood <b data-out="spot">${R}°</b><input data-k="spot" type="range" min="${M.sp}" max="${M.fl}" step="1" value="${R}"></label><p class="small muted lm-spotx"><span>spot ${M.sp}°</span><span>flood ${M.fl}°</span></p>`}function an(d){var W,Z;const x=((W=d.look)==null?void 0:W.k)==="m"?"m":"f",M=_o(`<h2>Cara a partir de uma foto</h2>
      <p class="muted small">Uma foto de frente, com a cara inteira, expressão neutra e boa luz. A foto não sai do teu computador: o MediaPipe (Google, gratuito) encontra os pontos da cara aqui no browser e no mapa só ficam as proporções. Fica parecido, não é um scan.</p>
      <label class="btn ghost lm-fp-pick">${Kt.image} Escolher foto<input type="file" accept="image/*" data-fpfile class="vh"></label>
      <div class="lm-fp-out" data-fpout></div>
      <div class="row end lm-fp-acts"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-fpok disabled>Usar esta cara</button></div>`,{wide:!0});let R=null,L=((Z=d.look)==null?void 0:Z.fs)??1;const I=M.el.querySelector("[data-fpout]"),P=M.el.querySelector("[data-fpok]"),N=()=>{const{canvas:ce,lm:Q}=R,ie=Q.map(qe=>qe[0]*ce.width),ee=Q.map(qe=>qe[1]*ce.height),xe=Math.min(...ie),de=Math.max(...ie),fe=Math.min(...ee),be=Math.max(...ee),Ke=.25*Math.max(de-xe,be-fe),Ct=Math.max(0,xe-Ke),ut=Math.max(0,fe-Ke),Wt=Math.min(ce.width-Ct,de-xe+2*Ke),Qt=Math.min(ce.height-ut,be-fe+2*Ke),St=320/Math.max(Wt,Qt),Dt=document.createElement("canvas");Dt.width=Math.round(Wt*St),Dt.height=Math.round(Qt*St),Dt.className="lm-fp-img";const ve=Dt.getContext("2d");ve.drawImage(ce,Ct,ut,Wt,Qt,0,0,Dt.width,Dt.height),ve.fillStyle="#7CF2C8",cy.forEach(qe=>{ve.beginPath(),ve.arc((ie[qe]-Ct)*St,(ee[qe]-ut)*St,2.2,0,Math.PI*2),ve.fill()});const We=af(R.fp,x);I.innerHTML=`<div class="lm-fp-res"><div data-fpimg></div><div class="lm-fp-txt">
          <p><b>Cara encontrada.</b> ${We.length?`Nota-se: ${_e(We.join(", "))}.`:"Proporções perto da pessoa base."}</p>
          ${R.warn.map(qe=>`<p class="lm-warn">${_e(qe)}</p>`).join("")}
          <label class="mini lm-range">Força <b data-fpsv>${Math.round(L*100)}%</b><input type="range" min="0.3" max="1.6" step="0.1" value="${L}" data-fps></label>
          <p class="small muted">Menos de 100% fica mais perto da pessoa base; mais de 100% carrega nas diferenças.</p></div></div>`,I.querySelector("[data-fpimg]").appendChild(Dt),I.querySelector("[data-fps]").addEventListener("input",qe=>{L=+qe.target.value,I.querySelector("[data-fpsv]").textContent=`${Math.round(L*100)}%`}),P.disabled=!1};M.el.querySelector("[data-fpfile]").addEventListener("change",async ce=>{var ie;const Q=(ie=ce.target.files)==null?void 0:ie[0];if(Q){P.disabled=!0,I.innerHTML='<p class="muted">A procurar a cara… (a primeira vez demora uns segundos)</p>';try{if(R=await ly(Q,x),R.error){I.innerHTML=`<p class="lm-warn">${_e(R.error)}</p>`,R=null;return}N()}catch(ee){R=null,I.innerHTML=`<p class="lm-warn">${_e(ee.message||"Não foi possível ler a foto.")}</p>`}}}),P.addEventListener("click",()=>{var ce;R&&(v.push("cara da foto"),d.look={...(ce=d.look)!=null&&ce.k?d.look:al(x),fp:R.fp,fs:Math.round(L*10)/10},M.close(),xt(),C(),_n("A montar a pessoa com a cara da foto…"))})}function Qn(d){const x=d.look||{},M=(R,L)=>R.map(([I,P])=>`<option value="${_e(I)}" ${I===L?"selected":""}>${_e(P)}</option>`).join("");return`<details class="lm-more lm-look" ${x.k?"open":""}><summary>Aspeto no 3D${x.k?`: ${x.k==="f"?"mulher":"homem"}`:""}</summary>
      <label class="mini">Pessoa<select data-look="k">${M(dy,x.k||"")}</select></label>
      ${x.k?`<div class="lm-pair"><label class="mini">Idade<input data-look="age" type="number" min="5" max="90" step="1" value="${+x.age||30}"></label><label class="mini">Pele<select data-look="skin">${M(fy,x.skin||"clara")}</select></label></div>
      <div class="lm-pair"><label class="mini">Cabelo<select data-look="hair">${M(uy,x.hair||"")}</select></label><label class="mini">Cor<select data-look="hc">${M(hy,x.hc||"")}</select></label></div>
      <label class="mini">Roupa<select data-look="out">${M(py,x.out||"casual")}</select></label>
      <div class="lm-fpb">${Array.isArray(x.fp)?`<span>Cara de uma foto · ${Math.round((x.fs??1)*100)}%</span><button type="button" class="link-btn small" data-facephoto>Outra foto</button><button type="button" class="link-btn small" data-faceoff>Tirar</button>`:'<button type="button" class="btn ghost sm" data-facephoto>📷 Cara a partir de uma foto</button>'}</div>
      <p class="small muted">Montada no teu computador (a primeira vez demora uns segundos). Dados abertos do MakeHuman (CC0).</p>`:'<p class="small muted">O manequim é o mais leve. Mulher e homem são pessoas realistas, com cabelo e roupa.</p>'}
    </details>`}function wn(){var P,N,W,Z,ce,Q,ie,ee,xe,de,fe,be,Ke,Ct,ut,Wt,Qt,St,Dt;const d=a.items.find(ve=>ve.id===o.sel),x=i.querySelector("[data-props]");if(x.hidden=!d,!d){x.innerHTML='<h3 class="h3">Como funciona</h3><ul class="lm-help"><li>Junta luzes, câmaras e frames a partir do <b>Equipamento</b> à esquerda.</li><li>Arrasta para mover; a bolinha azul roda (Shift = livre).</li><li>Setas movem 10 cm (Shift: 50 cm).</li><li><kbd>Delete</kbd> apaga · <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.</li><li>Roda do rato aproxima; arrastar o fundo move o mapa.</li></ul>';return}let M="",R="";if(d.kind==="light"){const ve=O(d),We=ve.s,qe=We.cct&&We.cct[0]===We.cct[1],pt=c.filter(mt=>{var Gt;return mt.category==="modifier"&&qu.includes((Gt=mt.specs)==null?void 0:Gt.mod)}),it=c.filter(mt=>{var Gt;return mt.category==="modifier"&&Jr.includes((Gt=mt.specs)==null?void 0:Gt.mod)});R=ve.g?"":'<p class="lm-warn">Esta luz não está no equipamento do projeto. Escolhe uma da lista:</p>',M=`<label class="mini lm-gearsel" title="Aparelho"><select data-k="gear_id" aria-label="Aparelho">${kn(c.filter(mt=>mt.category==="light"),d.gear_id,ve.g?null:"— escolher —")}</select></label>${ve.g?`<p class="lm-gearspec">${_e(pi(ve.g))}</p>`:""}
        <label class="mini lm-range">Intensidade <b data-out="intensity">${Math.round(+d.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" step="1" value="${+d.intensity||0}"></label>
        ${We.color==="rgb"?`<div class="lm-pair"><label class="mini">Cor RGB<input data-k="rgb" type="color" value="${_e(d.rgb||"#ffffff")}"></label><button type="button" class="btn ghost sm" data-norgb ${d.rgb?"":"hidden"}>Usar temperatura</button></div>`:""}
        ${qe?`<p class="small muted">Temperatura fixa: ${We.cct[0]}K</p>`:`<label class="mini lm-range">Temperatura <b data-out="cct">${ve.cct}K</b><input data-k="cct" type="range" min="${((P=We.cct)==null?void 0:P[0])||2e3}" max="${((N=We.cct)==null?void 0:N[1])||1e4}" step="50" value="${ve.cct}"></label>`}
        <div class="lm-pair"><label class="mini">Gelatina<select data-k="gel">${no.map(([mt,Gt])=>`<option value="${_e(mt)}" ${mt===(d.gel||"")?"selected":""}>${Gt}</option>`).join("")}</select></label>
        <label class="mini">Difusão<select data-k="diff">${ed.filter(mt=>!/negativo|ultrabounce/i.test(mt)).map(mt=>{const Gt=$s(mt);return`<option value="${_e(mt)}" ${mt===(d.diff||"")?"selected":""}>${mt?`${mt} (−${String(Gt.stops).replace(".",",")})`:"Sem difusão"}</option>`}).join("")}</select></label></div>
        ${Un(d,"mod_id","Modificador",pt,qu)}
        ${Xt(d,ve)}
        ${Un(d,"acc_id","Acessório",it,Jr)}
        <div class="lm-pair">${rn("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${rn("tilt","Inclinação (°)",d.tilt,"number",'step="5" min="-90" max="90"')}</div>
        <p class="lm-read" data-read></p>
        <details class="lm-more" ${d.dmx||d.notes||d.battery||d.stand_id?"open":""}><summary>Tripé, DMX e notas</summary>
          ${qn(d,"light")}
          <div class="lm-pair">${rn("dmx","Canal DMX",d.dmx,"text",'placeholder="ex: U1 / 101"')}${We.battery?`<label class="check mini-check"><input type="checkbox" data-k="battery" ${d.battery?"checked":""}> A bateria</label>`:""}</div>
          ${rn("notes","Notas",d.notes)}
        </details>`}if(d.kind==="camera"){const ve=E(d.gear_id),We=E(d.lens_id),qe=We?Zr(We):null;R=ve?`<p class="lm-gear"><b>${_e(en(ve))}</b><small>${_e(pi(ve))}</small></p>`:'<p class="lm-warn">Esta câmara não está no equipamento. Escolhe uma da lista:</p>';const pt=c.filter(it=>it.category==="lens");M=`${Ef(d)}<label class="mini">Câmara<select data-k="gear_id">${kn(c.filter(it=>it.category==="camera"),d.gear_id,ve?null:"— escolher —")}</select></label>
        ${d.shot_id&&f(d.shot_id)?"":rn("code","Plano / câmara",d.code,"text",'placeholder="ex: 5.1 ou A-cam"')}
        <label class="mini">Objetiva<select data-k="lens_id">${kn(pt,d.lens_id,pt.length?"— escolher —":"Nenhuma no equipamento")}</select></label>
        ${qe&&qe.length?`<label class="mini">Focal<select data-k="focal">${qe.map(it=>`<option value="${it}" ${+it==+d.focal?"selected":""}>${it} mm</option>`).join("")}</select></label>`:rn("focal",`Focal (mm)${(W=We==null?void 0:We.specs)!=null&&W.zoom?` · ${We.specs.zoom[0]}–${We.specs.zoom[1]}`:""}`,d.focal,"number",`min="${((ce=(Z=We==null?void 0:We.specs)==null?void 0:Z.zoom)==null?void 0:ce[0])||4}" max="${((ie=(Q=We==null?void 0:We.specs)==null?void 0:Q.zoom)==null?void 0:ie[1])||1200}"`)}
        ${qn(d,"camera")}
        <div class="lm-pair">${rn("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${rn("tilt","Inclinação (°)",d.tilt,"number",'step="5" min="-90" max="90"')}</div>
        ${_f(d)}
        ${a.items.some(it=>it.kind==="person")?`<label class="mini">Segue<select data-k="aim"><option value="">Ninguém (direção fixa)</option>${a.items.filter(it=>it.kind==="person").map(it=>`<option value="${it.id}" ${it.id===d.aim?"selected":""}>${_e(it.name||"Pessoa")}</option>`).join("")}</select></label>`:""}
        <p class="lm-read" data-read></p>${$c(d)}
        <button type="button" class="btn ghost sm" data-view>${o.viewCam===d.id?"Esconder a vista da câmara":"Ver a vista da câmara"}</button>`}if(d.kind==="stand"){const ve=E(d.gear_id);R=ve?`<p class="lm-gear"><b>${_e(en(ve))}</b><small>${_e(pi(ve))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',M=`<label class="mini">Tripé / suporte<select data-k="gear_id">${kn(c.filter(We=>We.category==="stand"),d.gear_id,ve?null:"— escolher —")}</select></label>${rn("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${rn("notes","Notas (ex: com bandeira 24x36)",d.notes)}`}if(d.kind==="mod"){const ve=E(d.gear_id);R=ve?`<p class="lm-gear"><b>${_e(en(ve))}</b><small>${_e(pi(ve))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',M=`<label class="mini">Peça<select data-k="gear_id">${kn(c.filter(We=>{var qe;return We.category==="modifier"&&Xu.includes((qe=We.specs)==null?void 0:qe.mod)}),d.gear_id,ve?null:"— escolher —")}</select></label>
        ${qn(d,"light")}
        ${un(d,ve)}<p class="lm-read" data-read></p>${rn("notes","Notas",d.notes)}`}d.kind==="natural"&&(M=`<label class="mini">Tipo<select data-k="type">${Object.entries(Us).map(([ve,We])=>`<option value="${ve}" ${ve===d.type?"selected":""}>${We}</option>`).join("")}</select></label>${d.type==="sol"&&d.auto?`<p class="small muted">Segue o <button type="button" class="link-btn small" data-opensun>Sol (onde e quando)</button>: ${_e(((ee=a.sun)==null?void 0:ee.time)||"")}, ${d.elev}° de altura, ${vn(+d.lux||0)}. Muda a hora lá.</p>`:d.type==="sol"?`<label class="mini lm-range">Altura do sol <b data-out="elev">${d.elev??35}°</b><input data-k="elev" type="range" min="2" max="90" step="1" value="${d.elev??35}"></label>`:""}
      <label class="mini lm-range">Temperatura <b data-out="cct">${+d.cct||5600}K</b><input data-k="cct" type="range" min="2000" max="12000" step="100" value="${+d.cct||5600}"></label>
      <label class="mini lm-range">Força <b data-out="intensity">${Math.round(+d.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" value="${+d.intensity||0}"></label>${rn("notes","Notas (hora, direção…)",d.notes)}`),d.kind==="person"&&(M=`<label class="mini">Nome<input data-k="name" list="lm-chars" value="${_e(d.name||"")}"><datalist id="lm-chars">${s.map(ve=>`<option value="${_e(ve)}">`).join("")}</datalist></label>${Mf(d)}${Qn(d)}<div class="lm-read lm-luz" data-read></div>${$c(d)}`),d.kind==="set"&&(M=`<label class="mini">Peça<select data-k="piece">${Object.entries(us).map(([ve,We])=>`<option value="${ve}" ${ve===d.piece?"selected":""}>${We[0]}</option>`).join("")}</select></label><div class="lm-pair">${rn("w","Largura (m)",d.w,"number",'step="0.1" min="0.1"')}${rn("h","Profundidade (m)",d.h,"number",'step="0.05" min="0.05"')}</div>`);const L={light:"Luz",camera:"Câmara",person:"Pessoa",set:"Décor",mod:"Modificador",natural:"Luz natural",stand:"Tripé / suporte"}[d.kind];x.innerHTML=`<h3 class="h3">${L} <span class="muted">${_e(H()[d.id]||"")}</span></h3>${R}${M}${rn("rot","Rotação (°)",Math.round(d.rot||0),"number",'step="5"')}
      <div class="row"><button type="button" class="btn ghost" data-dup>Duplicar</button><button type="button" class="btn ghost danger-text" data-del>${Kt.trash} Apagar</button></div>`;const I=()=>{var We,qe;const ve=x.querySelector("[data-read]");if(ve){if(d.kind==="light"){const pt=O(d);ve.innerHTML=`<span><b>${pt.s.color==="rgb"&&d.rgb?"RGB":`${pt.k}K`}</b> efetivos${d.gel&&zs(d.gel)[2]?` (com ${_e(d.gel)})`:""}</span><span>Feixe <b>${pt.beam>=300?"360°":Math.round(pt.beam)+"°"}</b></span><span>Consumo <b>${Math.round(pt.draw)} W</b>${pt.watts?` de ${pt.watts}`:""}${d.battery?" · bateria":""}</span>${zs(d.gel)[3]?`<span>−${zs(d.gel)[3]} stop${zs(d.gel)[3]>1?"s":""} (ND)</span>`:""}`}if(d.kind==="camera"){const pt=E(d.gear_id),it=E(d.lens_id),mt=((We=pt==null?void 0:pt.specs)==null?void 0:We.sensor_w)||24.89,Gt=((qe=it==null?void 0:it.specs)==null?void 0:qe.squeeze)||1,Zt=2*Math.atan(mt*Gt/(2*(+d.focal||35)))*180/Math.PI,or=co(d);ve.innerHTML=`<span>Campo horizontal <b>${Zt.toFixed(1)}°</b></span><span>Sensor <b>${mt} mm</b>${Gt>1?` · anamórfica ${Gt}x`:""}</span>${or.framing?`<span>Daqui: <b>${_e(or.framing)}</b>${or.subject?` de ${_e(or.subject)}`:""}</span>`:""}${bf(d,or)}`}d.kind==="light"&&ve.insertAdjacentHTML("beforeend",Sf(d)),d.kind==="person"&&(ve.innerHTML=yf(d)),d.kind==="mod"&&(ve.innerHTML=vf(d))}};I(),x.querySelectorAll("[data-k]").forEach(ve=>{ve.addEventListener("focus",()=>v.push("alterar"),{once:!0}),(ve.type==="range"||ve.type==="color")&&ve.addEventListener("pointerdown",()=>v.push("alterar"),{once:!0});const We=ve.tagName==="SELECT"||ve.type==="checkbox"?"change":"input";ve.addEventListener(We,async()=>{var mt,Gt;const qe=ve.dataset.k;let pt=ve.type==="checkbox"?ve.checked:ve.type==="number"||ve.type==="range"?Number(ve.value):ve.value;if(["gear_id","mod_id","acc_id","lens_id","stand_id"].includes(qe)){if(pt=pt||null,typeof pt=="string"&&pt.startsWith("cat:")){const Zt=await ln(jr[+pt.slice(4)]);if(!Zt){ve.value=d[qe]||"";return}v.push("alterar"),d[qe]=Zt.id,xt(),C();return}if(pt&&pt!==d[qe]){const Zt=E(pt);if(!await cn(Zt)){ve.value=d[qe]||"";return}}}if(qe==="focal"&&(pt=Number(ve.value)),d[qe]=pt,qe==="piece"&&(d.w=us[d.piece][1],d.h=us[d.piece][2]),qe==="gear_id"&&d.kind==="light"){const Zt=(mt=E(pt))==null?void 0:mt.specs;Zt!=null&&Zt.cct&&(d.cct=Ii(+d.cct||Zt.cct[1],Zt.cct[0],Zt.cct[1])),delete d.type,delete d.temp,delete d.model,delete d.beam}if(qe==="lens_id"){const Zt=Zr(E(pt));Zt!=null&&Zt.length&&!Zt.includes(+d.focal)&&(d.focal=Zt[Math.min(2,Zt.length-1)])}const it=x.querySelector(`[data-out="${qe}"]`);it&&(it.textContent=qe==="cct"?`${pt}K`:qe==="spot"||qe==="elev"?`${pt}°`:`${Math.round(pt)}%`),qe==="rgb"&&((Gt=x.querySelector("[data-norgb]"))==null||Gt.removeAttribute("hidden")),["gear_id","mod_id","acc_id","lens_id","stand_id","piece","type"].includes(qe)||ve.tagName==="SELECT"?xt():(sn(),I()),C()})}),(xe=x.querySelector("[data-norgb]"))==null||xe.addEventListener("click",()=>{v.push("alterar"),delete d.rgb,xt(),C()}),(de=x.querySelector("[data-opensun]"))==null||de.addEventListener("click",()=>oe(!0)),(fe=x.querySelector("[data-facephoto]"))==null||fe.addEventListener("click",()=>an(d)),(be=x.querySelector("[data-faceoff]"))==null||be.addEventListener("click",()=>{v.push("cara"),d.look&&(delete d.look.fp,delete d.look.fs),xt(),C()}),x.querySelectorAll("[data-look]").forEach(ve=>ve.addEventListener("change",()=>{var qe,pt;const We=ve.dataset.look;v.push("aspeto"),We==="k"?ve.value?d.look={...al(ve.value),...((qe=d.look)==null?void 0:qe.k)===ve.value?d.look:{},...d.look&&d.look.k!==ve.value?{age:d.look.age,skin:d.look.skin,hc:d.look.hc}:{},...Array.isArray((pt=d.look)==null?void 0:pt.fp)?{fp:d.look.fp,fs:d.look.fs}:{},k:ve.value}:delete d.look:d.look={...d.look||al("f"),[We]:We==="age"?Math.max(5,Math.min(90,Math.round(+ve.value||30))):ve.value},xt(),C()})),x.querySelectorAll("[data-addmod]").forEach(ve=>ve.addEventListener("click",()=>td(e,{cat:"modifier",onDone:async We=>{var qe,pt;c=await xo(e.id),We&&Zu.concat(Jr).includes((qe=We.specs)==null?void 0:qe.mod)&&(v.push("alterar"),d[ve.dataset.addmod==="acc_id"&&Jr.includes((pt=We.specs)==null?void 0:pt.mod)?"acc_id":"mod_id"]=We.id,C()),xt()}}))),x.querySelectorAll("[data-ce]").forEach(ve=>ve.addEventListener("change",()=>{const We=ve.dataset.ce,qe=We==="wb"&&ve.value==="auto"?"auto":Number(ve.value);v.push("exposição"),K(d,We,qe),xt(),C()})),(Ke=x.querySelector("[data-mkshot]"))==null||Ke.addEventListener("click",ve=>{ve.currentTarget.disabled=!0,Af(d)}),(Ct=x.querySelector("[data-linkshot]"))==null||Ct.addEventListener("change",ve=>{ve.target.value&&Rf(d,ve.target.value,ve.target)}),(ut=x.querySelector("[data-unlink]"))==null||ut.addEventListener("click",()=>{v.push("desligar plano"),delete d.shot_id,delete d.auto,xt(),C()}),(Wt=x.querySelector("[data-marks]"))==null||Wt.addEventListener("click",()=>{o.markFor=o.markFor===d.id?null:d.id,o.markFor&&o.anim&&Oe(!0),G.classList.toggle("marking",!!o.markFor),G.focus({preventScroll:!0}),wn(),sn()}),x.querySelectorAll("[data-rmmark]").forEach(ve=>ve.addEventListener("click",()=>{v.push("tirar marca"),d.path.splice(+ve.dataset.rmmark,1),d.path.length||delete d.path,xt(),C()})),(Qt=x.querySelector("[data-clearpath]"))==null||Qt.addEventListener("click",()=>{v.push("tirar movimento"),delete d.path,delete d.after,delete d.wait,delete d.speed,a.items.forEach(ve=>{var We;((We=ve.after)==null?void 0:We.id)===d.id&&delete ve.after}),o.markFor=null,G.classList.remove("marking"),xt(),C()}),(St=x.querySelector("[data-view]"))==null||St.addEventListener("click",()=>{o.viewCam=o.viewCam===d.id?null:d.id,wn(),Fn()}),(Dt=x.querySelector("[data-after]"))==null||Dt.addEventListener("change",ve=>{v.push("alterar");const[We,qe]=ve.target.value.split(":");qe?d.after={id:qe,how:We}:delete d.after,xt(),C()}),x.querySelector("[data-dup]").addEventListener("click",Oc),x.querySelector("[data-del]").addEventListener("click",kc)}async function Oc(){const d=a.items.find(M=>M.id===o.sel);if(!d)return;if(d.kind!=="camera")for(const M of["gear_id","mod_id","lens_id","stand_id"]){const R=d[M]&&E(d[M]);if(R&&!await cn(R))return}v.push("duplicar");const x={...JSON.parse(JSON.stringify(d)),id:Na(),x:d.x+.6,y:d.y+.6};x.kind==="camera"&&(x.code="",delete x.shot_id,delete x.auto),a.items.push(x),o.sel=x.id,x.kind==="camera"&&(o.viewCam=x.id),xt(),C()}function kc(){const d=a.items.find(M=>M.id===o.sel),x=(d==null?void 0:d.shot_id)&&f(d.shot_id);v.push("apagar"),a.items=a.items.filter(M=>M.id!==o.sel),a.items.forEach(M=>{var R;M.aim===o.sel&&delete M.aim,((R=M.after)==null?void 0:R.id)===o.sel&&delete M.after}),o.viewCam===o.sel&&(o.viewCam=null),o.markFor===o.sel&&(o.markFor=null),o.sel=null,xt(),C(),x&&_n(`O plano ${x.code||""} continua na shotlist.`)}const Bc=d=>{var x,M;return`${d.focal||"?"}mm${(+((M=(x=E(d.lens_id))==null?void 0:x.specs)==null?void 0:M.squeeze)||1)>1?" anamórfica":""}`},co=d=>{const x=g(ta(a.items,0));return ud(x.find(M=>M.id===d.id)||d,x,{G:E,sensors:vr,labels:H(),W:320})},zc=()=>{var d;return a.scene_id||a.shot_id&&((d=f(a.shot_id))==null?void 0:d.scene_id)||null};function _f(d){const x=me(d),M=d.expo||{},R=(L,I,P)=>`<label class="mini">${P}<select data-ce="${L}">${I.map(([N,W])=>`<option value="${N}" ${String(N)===String(x[L])?"selected":""}>${W}</option>`).join("")}</select></label>`;return`<div class="lm-camexpo"><span class="lm-camexpo-h">Exposição${Object.keys(M).length?"":" <small>(a do mapa)</small>"}</span>
      <div class="lm-pair">${R("t",ol.map(L=>[L,`T${L}`]),"Diafragma")}${R("iso",[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].map(L=>[L,`ISO ${L}`]).concat(xf(x.iso)),"ISO")}</div>
      <div class="lm-pair">${R("nd",ct.map(([L,I])=>[L,L?`ND ${I}`:"Sem ND"]),"ND")}${R("wb",cl,"Balanço de brancos")}</div></div>`}const xf=d=>[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].includes(+d)?[]:[[d,`ISO ${d}`]];function vf(d){var W;const x=E(d.gear_id);if(!x)return"";const M=Vn(),R=ae||Ge(M),L=Ne(M),I=R.bounces.find(Z=>Z.id===d.id),P=M.filter(Z=>Z.kind==="person").map(Z=>({q:Z,part:Ae(Z,R,L).parts.find(ce=>ce.id===d.id)})).filter(Z=>Z.part&&Z.part.E>=1).sort((Z,ce)=>ce.part.E-Z.part.E),N=id({...x,specs:{...x.specs,fabric:d.fabric??((W=x.specs)==null?void 0:W.fabric)}});return`<span>${_e(N)}</span>${I?`<span>Recebe <b>${vn(Math.max(...I.E))}</b></span>`:""}${P.length?`<span>Na cara: ${P.map(Z=>`${_e(Z.q.name||"Pessoa")} <b>${vn(Z.part.E)}</b>`).join(" · ")}</span>`:""}`}function Mf(d){const x=y(d.name);return`${rn("h","Altura (m)",+d.h>0?d.h:"","number",`step="0.01" min="0.5" max="2.5" placeholder="${x?String(x).replace(".",","):"1,75"}"`)}
      <p class="small muted lm-hgt">${+d.h>0?`Só neste mapa.${x?` Na ficha: ${S(x)}.`:""}`:x?`Da ficha de figurino de ${_e(d.name)}: <b>${S(x)}</b>.`:"Sem altura na ficha da personagem (Figurino › Medidas): conta 1,75 m."}</p>`}function yf(d){const x=Vn(),M=x.find(Z=>Z.id===d.id),R=Ne(x),L=ae||Ge(x),I=Ae(M,L,R),P=me(),N=H();if(!(I.E>0))return`<span class="lm-luz-h">Luz na cara</span><span>Não chega luz nenhuma a ${_e(d.name||"esta pessoa")}.</span>`;const W=I.parts[0].E;return`<span class="lm-luz-h">Luz na cara <small>a ${Le(M).toLocaleString("pt-PT")} m${R?`, virada para ${_e(N[R.id]||"a câmara")}`:""}</small></span>
      <span class="lm-luz-v"><b>${vn(I.E)}</b><b>${Fs(I.N)}</b><em style="--c:${et(I.rel)}">${Pi(I.rel)} face a T${P.t}</em></span>
      <span>${I.ratio?`Contraste <b>${$e(I.ratio)}:1</b> (${Pi(Math.log2(I.ratio)).replace("+","")} stop${Math.log2(I.ratio)>1.17?"s":""}) · chave <b>${_e(Nt(I.key.id,N))}</b>`:`Só ${_e(Nt(I.key.id,N))} — sem enchimento`}</span>
      <ul class="lm-luz-p">${I.parts.slice(0,6).map(Z=>`<li><span>${_e(Nt(Z.id,N))}</span><i><i style="width:${Math.max(3,Z.E/W*100)}%"></i></i><b>${vn(Z.E)}</b></li>`).join("")}</ul>`}function Sf(d){const x=Vn(),M=ae||Ge(x),R=M.src.find(P=>P.id===d.id);if(!R)return"";const L=Ne(x),I=x.filter(P=>P.kind==="person").map(P=>({q:P,part:Ae(P,M,L).parts.find(N=>N.id===d.id)})).filter(P=>P.part&&P.part.E>=1).sort((P,N)=>N.part.E-P.part.E);return`<span>No eixo <b>${vn(R.I)}</b> a 1 m · ${vn(R.I/9)} a 3 m <small>(${R.from==="ficha"?"ficha técnica":"estimado pelo consumo"})</small></span><span>${I.length?`Na cara: ${I.map(P=>`${_e(P.q.name||"Pessoa")} <b>${vn(P.part.E)}</b>`).join(" · ")}`:"Não chega à cara de ninguém"}</span>`}function bf(d,x){var ce;const M=g(ta(a.items,0)),R=M.find(Q=>Q.id===d.id),L=x.subjectId&&M.find(Q=>Q.id===x.subjectId);if(!R||!L)return"";const I=Ae(L,Ge(M),R),P=me(d),N=E(d.lens_id),W=parseFloat(String(((ce=N==null?void 0:N.specs)==null?void 0:ce.tstop)||"").replace(",",".").replace(/^[^\d]*/,"")),Z=I.E>0&&W>0&&I.N<W*.95;return`<span>Exposição de ${_e(L.name||"Pessoa")}: <b>${I.E>0?Fs(I.N):"sem luz"}</b>${I.E>0?` (${vn(I.E)} · ISO ${P.iso})`:""}</span>${Z?`<span class="danger-text">A objetiva só abre a T${W}: falta ${Pi(2*Math.log2(W/I.N)).replace("+","")} stop de luz</span>`:""}`}function Ef(d){var I;const x=d.shot_id&&f(d.shot_id);if(x)return`<div class="lm-plan"><div class="row between"><a class="chip" href="${r}/plano/${x.id}">${Kt.camera} Plano ${_e(x.code||"")}</a><button type="button" class="link-btn small" data-unlink title="A câmara deixa de estar ligada a este plano (o plano continua na shotlist)">Desligar</button></div>
      <p class="small muted">A lente${(I=d.path)!=null&&I.length?", o travelling":""} e o enquadramento estimado passam para o plano. O que escreveres à mão no plano não muda.</p></div>`;const M=new Set(a.items.filter(P=>P.kind==="camera"&&P.shot_id).map(P=>P.shot_id)),R=zc(),L=l.filter(P=>!M.has(P.id)&&(!R||P.scene_id===R));return`<div class="lm-plan"><button type="button" class="btn primary sm" data-mkshot>${Kt.plus} Criar plano na shotlist</button>
      ${L.length?`<label class="mini">Ou ligar a um plano que já existe<select data-linkshot><option value="">— escolher —</option>${L.map(P=>`<option value="${P.id}">${_e(P.code||"Plano")}${P.description?" · "+_e(String(P.description).slice(0,40)):""}</option>`).join("")}</select></label>`:""}</div>`}function $c(d){var R;const x=((R=d.path)==null?void 0:R.length)||0,M=o.markFor===d.id;return`<div class="lm-mov"><span class="lm-mov-h">Movimento${x?` <span class="muted">· ${rc(d).toLocaleString("pt-PT",{maximumFractionDigits:1})} m${d.kind==="camera"?" de travelling":""}</span>`:""}</span>
      ${x?Tf(d):""}
      ${x?`<ol class="lm-marks">${d.path.map((L,I)=>`<li>Marca ${I+2}<button type="button" class="icon-btn sm" data-rmmark="${I}" aria-label="Tirar a marca ${I+2}">${Kt.close}</button></li>`).join("")}</ol>`:""}
      <div class="row wrap-gap"><button type="button" class="btn ${M?"primary":"ghost"} sm" data-marks aria-pressed="${M}">${M?"Acabar de marcar":x?"Juntar marcas":"Marcar movimento"}</button>${x?'<button type="button" class="btn ghost sm" data-clearpath>Tirar o movimento</button>':""}</div>
      ${M?`<p class="small lm-markhint">Clica no mapa onde ${d.kind==="camera"?"a câmara":_e(d.name||"a pessoa")} vai a seguir. Esc acaba.</p>`:x?'<p class="small muted">Arrasta as marcas para as mudar. "Movimento", em baixo, mostra tudo a andar ao mesmo tempo.</p>':""}</div>`}function Tf(d){var I;const x=Mr(a.items),M=x.map.get(d.id)||{start:0,dur:0},R=a.items.filter(P=>{var N;return P.id!==d.id&&((N=P.path)==null?void 0:N.length)}),L=(I=d.after)!=null&&I.id&&R.some(P=>P.id===d.after.id)?`${d.after.how}:${d.after.id}`:"";return`<div class="lm-pair"><label class="mini">Começa<select data-after><option value="">No início</option>${R.map(P=>`<option value="end:${P.id}" ${L===`end:${P.id}`?"selected":""}>Depois de ${_e(X(P))}</option><option value="start:${P.id}" ${L===`start:${P.id}`?"selected":""}>Com ${_e(X(P))}</option>`).join("")}</select></label>${rn("wait","Espera (s)",d.wait||0,"number",'step="0.5" min="0"')}</div>
      <label class="mini">Velocidade<select data-k="speed">${Object.entries(tp).map(([P,N])=>`<option value="${P}" ${(d.speed||"normal")===P?"selected":""}>${N}</option>`).join("")}</select></label>
      <p class="small muted">Anda de ${Y(M.start)} a ${Y(M.start+M.dur)}.</p>`}function wf(){return new Promise(d=>{let x=!1;const M=L=>{x||(x=!0,d(L))},R=_o(`<h2>De que cena é este plano?</h2><form class="stack"><div class="field"><label for="lmsc">Cena</label><select id="lmsc">${u.map(L=>`<option value="${L.id}">${_e([L.number,L.heading].filter(Boolean).join(" · ")||"Cena")}</option>`).join("")}<option value="">Sem cena</option></select></div>
        <p class="muted small">O mapa fica ligado a esta cena: as outras câmaras também criam planos nela.</p><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar plano</button></div></form>`,{onClose:()=>M(void 0)});R.el.querySelector("form").addEventListener("submit",L=>{L.preventDefault(),M(R.el.querySelector("#lmsc").value||null),R.close()})})}async function Af(d){var xe,de,fe;let x=zc();if(!x&&u.length){const be=await wf();if(be===void 0)return wn();x=be,be&&(a.scene_id=be)}const M=u.find(be=>be.id===x),R=new Set(l.map(be=>String(be.code||"").trim())),L=l.filter(be=>(be.scene_id||null)===(x||null));let I=L.length+1,P;do P=M!=null&&M.number?`${M.number}.${I}`:String(I),I++;while(R.has(P));const N=co(d),W=Bc(d),Z=(xe=d.path)!=null&&xe.length?"Travelling":d.aim&&((fe=(de=a.items.find(be=>be.id===d.aim))==null?void 0:de.path)!=null&&fe.length)?"Panorâmica":"",ce=[...new Set(N.inFrame.map(be=>{var Ke;return(Ke=h.find(Ct=>Ct.name===be))==null?void 0:Ke.id}).filter(Boolean))],Q=Math.max(0,...L.map(be=>+be.position||0))+1,{data:ie,error:ee}=await Sn.from("shots").insert({project_id:e.id,scene_id:x,code:P,position:Q,lens:W,framing:N.framing||"",movement:Z,lightmap_id:t.id,cast_ids:ce}).select().single();if(ee)return _n(ee.message),wn();l.push(ie),v.push("ligar plano"),d.shot_id=ie.id,d.code=P,d.auto={lens:W,framing:N.framing||"",movement:Z},xt(),clearTimeout(D),D=setTimeout(()=>b.write(),300),_n(`Plano ${P} criado na shotlist${N.framing?` (${N.framing.toLowerCase()}, ${W})`:""}.`)}async function Rf(d,x,M){const R=f(x);if(R){if(R.lightmap_id&&R.lightmap_id!==t.id&&!await go(`O plano ${R.code||""} já tem outro mapa de luz. Passa a abrir este?`,"Ligar")){M&&(M.value="");return}if(v.push("ligar plano"),d.shot_id=x,d.code=R.code||d.code,d.auto={},R.lightmap_id!==t.id){const{error:L}=await Sn.from("shots").update({lightmap_id:t.id}).eq("id",x);L?_n(L.message):R.lightmap_id=t.id}xt(),C()}}let uo;function Cf(){clearTimeout(uo),a.items.some(d=>d.kind==="camera"&&d.shot_id)&&(uo=setTimeout(Lf,1500))}async function Lf(){var x,M,R;let d=!1;for(const L of a.items.filter(I=>I.kind==="camera"&&I.shot_id)){const I=f(L.shot_id);if(!I)continue;const P=L.aim&&((M=(x=a.items.find(ce=>ce.id===L.aim))==null?void 0:x.path)==null?void 0:M.length),N={lens:Bc(L),framing:co(L).framing||"",movement:(R=L.path)!=null&&R.length?"Travelling":P?"Panorâmica":""},W={...L.auto||{}},Z={};for(const ce of["lens","framing","movement"]){const Q=N[ce],ie=I[ce]||"";if(Q===ie){(W[ce]||"")!==Q&&(W[ce]=Q,d=!0);continue}(!ie||ie===W[ce])&&(Z[ce]=Q,W[ce]=Q,d=!0)}if(L.auto=W,Object.keys(Z).length){const{error:ce}=await Sn.from("shots").update({...Z,updated_at:new Date().toISOString()}).eq("id",I.id);if(ce){_n(ce.message);continue}Object.assign(I,Z)}}d&&b.write()}function Hc(d){const x=a.items.filter(I=>I.kind==="light"),M=a.items.filter(I=>I.kind==="camera"),R=a.items.filter(I=>I.kind==="natural"),L=a.items.filter(I=>I.kind==="mod");return[...M.map(I=>{const P=E(I.gear_id),N=E(I.lens_id);return{lab:d[I.id],color:"#1E2AD4",what:P?en(P):"Câmara (fora da lista)",how:[N?en(N):"",I.focal?`${I.focal}mm`:"",I.height?`altura ${I.height} m`:"",I.tilt?`tilt ${I.tilt}°`:"",E(I.stand_id)?en(E(I.stand_id)):""].filter(Boolean).join(" · "),notes:""}}),...x.map(I=>{const P=O(I);return{lab:d[I.id],color:P.color,what:P.g?en(P.g):`${I.type||"Luz"} (fora da lista)`,how:[`${Math.round(+I.intensity||0)}%`,P.s.color==="rgb"&&I.rgb?"RGB "+I.rgb:`${P.k}K`,I.gel,I.diff,P.mod?en(P.mod):"",P.beam>=300?"360°":Math.round(P.beam)+"°",I.height?`h ${I.height} m`:"",I.tilt?`tilt ${I.tilt}°`:"",I.dmx?`DMX ${I.dmx}`:"",I.battery?"bateria":"",E(I.stand_id)?en(E(I.stand_id)):""].filter(Boolean).join(" · "),notes:I.notes||""}}),...R.map(I=>({lab:d[I.id],color:Fa(+I.cct||5600),what:Us[I.type]||"Luz natural",how:`${I.cct||5600}K · ${Math.round(+I.intensity||0)}%`,notes:I.notes||""})),...L.map(I=>{var N;const P=E(I.gear_id);return{lab:"",color:"#cfd3e0",what:P?en(P):"Frame (fora da lista)",how:I.fabric||((N=P==null?void 0:P.specs)==null?void 0:N.fabric)||"",notes:I.notes||""}})]}function Gc(){const d=a.items.filter(N=>N.kind==="light").map(O),x=a.items.filter(N=>N.kind==="light"),M=d.filter((N,W)=>!x[W].battery),R=M.reduce((N,W)=>N+W.draw,0),L=M.reduce((N,W)=>N+W.watts,0),I=d.length-M.length,P=c.filter(N=>{var W;return N.category==="power"&&((W=N.specs)==null?void 0:W.capacity_w)}).reduce((N,W)=>N+W.specs.capacity_w*(W.qty||1),0);return{now:R,max:L,amps:L/230,circuits:Math.max(1,Math.ceil(L/3680)),bat:I,cap:P}}function Pf(){const d=g(ta(a.items,0)),x=d.filter(N=>N.kind==="person"),M=Ge(d);if(!x.length||!M.src.length)return null;const R=Ne(d),L=me(),I=H(),P=+L.shutter/360/(+L.fps||25);return{line:`ISO ${L.iso} · ${L.fps} fps · ${L.shutter}° (1/${Math.round(1/P)} s)${+L.nd?` · ND ${(L.nd*.3).toFixed(1)}`:""} · a trabalhar a T${L.t}, a cara precisa de ${vn(Ki(+L.t,L))}${R?` · fotómetro virado para ${I[R.id]||"a câmara"}`:""}. Valores aproximados.`,rows:x.map(N=>{const W=Ae(N,M,R);return{name:N.name||"Pessoa",lux:W.E>0?vn(W.E):"sem luz",t:W.E>0?Fs(W.N):"—",rel:Number.isFinite(W.rel)?`${Pi(W.rel)} face a T${L.t}`:"",more:[W.ratio?`contraste ${$e(W.ratio)}:1`:"",W.key?`chave ${Nt(W.key.id,I)}`:""].filter(Boolean).join(" · ")}})}}function Vc(){return[...te().entries()].map(([x,M])=>({g:E(x),n:M})).filter(x=>x.g).sort((x,M)=>x.g.category.localeCompare(M.g.category)||en(x.g).localeCompare(en(M.g)))}function ho(d){const x=a.items.filter(P=>(P.kind==="light"||P.kind==="camera"||P.kind==="mod"||P.kind==="stand")&&!E(P.gear_id)).length;if(i.querySelector("[data-hint]").innerHTML=x?`<span>${x} peça${x>1?"s":""} fora do equipamento — seleciona e escolhe da lista</span>`:"",i.querySelector("[data-drawer]").hidden)return;const M=Hc(d);i.querySelector("[data-legend]").innerHTML=`<h3 class="h3">Legenda</h3>${M.length?`<ul>${M.map(P=>`<li><i style="background:${P.color}"></i>${P.lab?`<strong>${_e(P.lab)}</strong>`:""}<span><b>${_e(P.what)}</b> ${_e(P.how)}${P.notes?` <span class="muted">— ${_e(P.notes)}</span>`:""}</span></li>`).join("")}</ul>`:'<p class="muted small">Junta luzes e câmaras do equipamento.</p>'}`;const R=Gc(),L=R.cap?Math.min(100,R.max/R.cap*100):0;i.querySelector("[data-power]").innerHTML=`<h3 class="h3">Consumo</h3>
      <div class="lm-kw"><b>${(R.max/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>tudo a 100%</span></div>
      <div class="lm-kw"><b>${(R.now/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>com as intensidades do mapa</span></div>
      <p class="small">${R.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A a 230 V · ${R.circuits} circuito${R.circuits>1?"s":""} de 16 A${R.bat?` · ${R.bat} luz${R.bat>1?"es":""} a bateria (fora da conta)`:""}</p>
      ${R.cap?`<div class="lm-cap ${R.max>R.cap?"over":R.max>R.cap*.8?"near":""}"><i style="width:${L}%"></i></div><p class="small ${R.max>R.cap?"danger-text":"muted"}">${R.max>R.cap?`Passa ${((R.max-R.cap)/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW do que os geradores/baterias da lista dão (${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW).`:`Geradores/baterias da lista: ${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW.`}</p>`:'<p class="small muted">Sem gerador nem bateria no equipamento.</p>'}`;const I=Vc();i.querySelector("[data-mat]").innerHTML=`<h3 class="h3">Material deste mapa</h3>${I.length?`<ul>${I.map(({g:P,n:N})=>`<li class="${N>P.qty?"over":""}"><span>${N}×</span> ${_e(en(P))}${N>P.qty?` <small class="danger-text">só há ${P.qty}</small>`:""}</li>`).join("")}</ul>`:'<p class="muted small">Nada ainda.</p>'}`}const Xr=d=>{const{r:x}=Fe();return{x:(d.clientX-x.left-o.view.x)/o.view.k,y:(d.clientY-x.top-o.view.y)/o.view.k}};$.addEventListener("pointerdown",d=>{if(G.focus({preventScroll:!0}),d.target.classList.contains("lm-rot")){v.push("rodar"),o.drag={mode:"rot"},d.preventDefault();return}const x=d.target.closest("[data-mark]");if(x&&!o.markFor){const[R,L]=x.dataset.mark.split(":");o.anim&&Oe(!0),o.sel=R,o.drag={mode:"mark",id:R,i:+L,snap:JSON.stringify(a.items)},xt(),d.preventDefault();return}if(o.markFor){const R=a.items.find(L=>L.id===o.markFor);if(R){const L=Xr(d);v.push("marcar"),(R.path||(R.path=[])).push({x:Math.round(L.x*20)/20,y:Math.round(L.y*20)/20}),xt(),C()}d.preventDefault();return}o.anim&&Oe(!0);const M=d.target.closest("[data-id]");if(M){const R=a.items.find(P=>P.id===M.dataset.id),L=o.sel!==R.id;o.sel=R.id,R.kind==="camera"&&(o.viewCam=R.id);const I=Xr(d);o.drag={mode:"move",dx:R.x-I.x,dy:R.y-I.y,snap:JSON.stringify(a.items)},L?xt():sn()}else{const R=o.sel;o.sel=null,o.drag={mode:"pan",sx:d.clientX,sy:d.clientY,vx:o.view.x,vy:o.view.y},R&&xt()}d.preventDefault()});const Wc=d=>{var L,I;const x=o.drag;if(!x)return;if(x.mode==="pan"){o.view.x=x.vx+d.clientX-x.sx,o.view.y=x.vy+d.clientY-x.sy,ms();return}const M=a.items.find(P=>P.id===o.sel);if(!M)return;const R=Xr(d);if(x.mode==="mark"){const P=a.items.find(N=>N.id===x.id);if(!((L=P==null?void 0:P.path)!=null&&L[x.i]))return;!x.moved&&x.snap&&v.push("mover marca",x.snap),P.path[x.i]={x:Math.round(R.x*20)/20,y:Math.round(R.y*20)/20},x.moved=!0,ki();return}if(x.mode==="move")!x.moved&&x.snap&&v.push("mover",x.snap),M.x=Math.round((R.x+x.dx)*20)/20,M.y=Math.round((R.y+x.dy)*20)/20;else{let P=Math.atan2(R.y-M.y,R.x-M.x)*180/Math.PI;if(d.shiftKey||(P=Math.round(P/5)*5),M.rot=P,M.aim){const N=(I=a.items.find(W=>W.id===M.aim))==null?void 0:I.name;delete M.aim,_n(`A câmara deixou de seguir ${N||"a pessoa"} (rodaste-a à mão).`),wn()}}x.moved=!0,ki()},qc=()=>{const d=o.drag;o.drag=null,d!=null&&d.moved&&(C(),wn(),o.lux&&d.mode!=="pan"&&sn())};window.addEventListener("pointermove",Wc),window.addEventListener("pointerup",qc),$.addEventListener("wheel",d=>{d.preventDefault();const{r:x}=Fe(),M=d.clientX-x.left,R=d.clientY-x.top,L=Math.max(12,Math.min(300,o.view.k*Math.exp(-d.deltaY*.002)));o.view.x=M-(M-o.view.x)*(L/o.view.k),o.view.y=R-(R-o.view.y)*(L/o.view.k),o.view.k=L,ms()},{passive:!1}),G.addEventListener("dragover",d=>{[...d.dataTransfer.types].includes("text/x-gear")&&(d.preventDefault(),G.classList.add("drop"))}),G.addEventListener("dragleave",()=>G.classList.remove("drop")),G.addEventListener("drop",d=>{const x=d.dataTransfer.getData("text/x-gear");if(G.classList.remove("drop"),!x)return;d.preventDefault();const M=Xr(d);Wn(E(x),{x:Math.round(M.x*10)/10,y:Math.round(M.y*10)/10})});let Kr;G.addEventListener("keydown",d=>{if(d.key==="Escape"&&o.markFor){o.markFor=null,G.classList.remove("marking"),wn(),sn();return}if(!o.sel)return;const x=a.items.find(M=>M.id===o.sel);if((d.key==="Delete"||d.key==="Backspace")&&(d.preventDefault(),kc()),(d.ctrlKey||d.metaKey)&&d.key.toLowerCase()==="d"&&(d.preventDefault(),Oc()),d.key==="Escape"&&(o.sel=null,xt()),x&&d.key.startsWith("Arrow")&&!d.ctrlKey&&!d.metaKey&&!d.altKey){d.preventDefault(),Kr||v.push("mover");const M=d.shiftKey?.5:.1;d.key==="ArrowLeft"&&(x.x-=M),d.key==="ArrowRight"&&(x.x+=M),d.key==="ArrowUp"&&(x.y-=M),d.key==="ArrowDown"&&(x.y+=M),x.x=Math.round(x.x*100)/100,x.y=Math.round(x.y*100)/100,sn(),C(),clearTimeout(Kr),Kr=setTimeout(()=>{Kr=null},700)}}),Nf(i,v),i.querySelectorAll("[data-tool]").forEach(d=>d.addEventListener("click",()=>Bt(d.dataset.tool,d))),i.querySelector("[data-limit]").addEventListener("change",d=>{a.limit=d.target.checked,i.querySelector("[data-limitlabel]").textContent=a.limit?"Só a lista de equipamento":"Lista + catálogo geral",C(),ze&&Rt()}),i.querySelector("[data-drawer-t]").addEventListener("click",d=>{const x=i.querySelector("[data-drawer]");x.hidden=!x.hidden,d.currentTarget.classList.toggle("on",!x.hidden),x.hidden||ho(H())}),(jc=i.querySelector("[data-opt]"))==null||jc.addEventListener("click",()=>n.onOptions());const Xc=d=>{ze&&!d.target.closest("[data-pop], [data-tool], #modal")&&Ht()};document.addEventListener("pointerdown",Xc,!0),i.querySelector("[data-undo]").addEventListener("click",()=>v.undo()),i.querySelector("[data-fit]").addEventListener("click",At),i.querySelector("[data-lux]").addEventListener("click",()=>ft(!o.lux)),i.querySelector("[data-map3d]").addEventListener("click",()=>qr(!o.map3d)),i.querySelector("[data-sunb]").addEventListener("click",()=>oe(!o.sunOpen)),i.querySelector("[data-layers-t]").addEventListener("click",()=>{o.layers=!o.layers;try{localStorage.setItem("portal-lm-layers",o.layers?"1":"")}catch{}ye()}),i.querySelector("[data-versb]").addEventListener("click",()=>{const d=i.querySelector("[data-versp]");d.hidden=!d.hidden,dt()}),i.querySelector("[data-sundial]").addEventListener("click",()=>oe(!0)),i.querySelector("[data-undertog]").addEventListener("click",()=>{o.hideUnder=!o.hideUnder,gn="",sn()}),i.querySelector("[data-reset]").addEventListener("click",async()=>{var M;if(a.items.length&&!await go("Recomeçar este mapa de luz? Fica só a câmara e os atores do plano. Dá para voltar atrás com Ctrl+Z.","Recomeçar"))return;let d="",x=[];if(a.shot_id){const{data:R}=await Sn.from("shots").select("code, scene_id, cast_ids, set_ids").eq("id",a.shot_id).maybeSingle();d=(R==null?void 0:R.code)||"A";let L=(M=R==null?void 0:R.cast_ids)!=null&&M.length?R.cast_ids:[];if(!L.length&&(R!=null&&R.scene_id)){const{data:I}=await Sn.from("scenes").select("character_ids").eq("id",R.scene_id).maybeSingle();L=(I==null?void 0:I.character_ids)||[]}if(L.length){const{data:I}=await Sn.from("characters").select("id, name").in("id",L);x=L.map(P=>{var N;return(N=I==null?void 0:I.find(W=>W.id===P))==null?void 0:N.name}).filter(Boolean)}}else{const R=a.items.find(L=>L.kind==="camera");d=(R==null?void 0:R.code)||"A",x=a.items.filter(L=>L.kind==="person").map(L=>L.name).filter(Boolean)}v.push("recomeçar"),a.items=Ku({cameraCode:d,people:x}).items,o.sel=null,xt(),C(),At(),_n("Mapa recomeçado.")}),i.querySelector("[data-png]").addEventListener("click",()=>Gy($,t.title)),i.querySelector("[data-pdf]").addEventListener("click",async()=>{var M;const d=await gf($,2),x=H();Vy({title:((M=a.versions)==null?void 0:M.length)>1?`${t.title} — ${w()}`:t.title,project:e,img:d,legend:Hc(x),material:Vc(),power:Gc(),expo:Pf(),notes:[yt()?`Sol — ${a.sun.label||""}, ${a.sun.date}
${Ee().split("</p>").map(R=>R.replace(/<[^>]+>/g,"").trim()).filter(Boolean).join(`
`)}`:"",a.notes||""].filter(Boolean).join(`
`)})}),(async()=>{const d=i.querySelector("[data-links]");if(!d)return;const[{data:x},{data:M}]=await Promise.all([a.shot_id?Sn.from("shots").select("id, code, description").eq("id",a.shot_id).maybeSingle():{data:null},a.location_id?Sn.from("locations").select("id, name").eq("id",a.location_id).maybeSingle():{data:null}]);d.innerHTML=[x?`<a class="chip" href="${r}/plano/${x.id}" title="${_e([`Plano ${x.code||""}`.trim(),x.description||""].filter(Boolean).join(" — "))}">${Kt.camera} Plano ${_e(x.code||"")}</a>`:"",M?`<a class="chip" href="${r}/decors/${M.id}" title="${_e(M.name)}">${Kt.home} <span>${_e(M.name)}</span></a>`:""].join("")})();const If=async()=>{const[d,x,M]=await Promise.all([Sn.from("shots").select("id, code, scene_id, description, lens, framing, movement, position, lightmap_id").eq("project_id",e.id).order("position"),Sn.from("scenes").select("id, number, heading, position").eq("project_id",e.id).order("position"),Sn.from("characters").select("id, name, info").eq("project_id",e.id)]);if(l=d.data||[],u=x.data||[],h=M.data||[],a.shot_id&&!a.items.some(I=>I.kind==="camera"&&I.shot_id===a.shot_id)&&f(a.shot_id)){const I=a.items.filter(W=>W.kind==="camera"&&!W.shot_id),P=f(a.shot_id),N=I.find(W=>W.code&&W.code===P.code)||(I.length===1?I[0]:null);N&&(N.shot_id=a.shot_id)}let R=null;try{R=sessionStorage.getItem("lm-focus"),sessionStorage.removeItem("lm-focus")}catch{}const L=R&&a.items.find(I=>I.kind==="camera"&&I.shot_id===R);L&&(o.sel=L.id,o.viewCam=L.id)},Kc=async()=>{[c]=await Promise.all([xo(e.id),If()]),o.view&&xt()},Yc=()=>{document.visibilityState==="visible"&&Kc()};document.addEventListener("visibilitychange",Yc),Kc().then(()=>requestAnimationFrame(Nn));const Zc=new ResizeObserver(()=>o.view&&sn());Zc.observe(G);let fo=0;const po=()=>{cancelAnimationFrame(fo),fo=requestAnimationFrame(()=>{const d=i.querySelector(".lm-full");if(!d||!d.isConnected)return;const x=i.querySelector("[data-left]"),M=i.querySelector("[data-cv]"),R=i.querySelector("[data-props]"),L=(xe,de,fe)=>{xe&&xe.style[de]!==fe&&(xe.style[de]=fe)};if(window.innerWidth<=700){[x,M].forEach(xe=>{L(xe,"top",""),L(xe,"bottom","")}),L(R,"maxHeight",""),x==null||x.classList.remove("lm-under","lm-flow"),[...(x==null?void 0:x.children)||[]].forEach(xe=>{L(xe,"left",""),L(xe,"top",""),L(xe,"maxHeight","")});return}const I=d.getBoundingClientRect(),P=8,N=o.map3d?i.querySelector(".lm-3dhelp"):null;N&&!N.__fit&&(N.__fit=1,mo.observe(N));let W=72;N&&N.offsetParent&&(W=Math.max(W,Math.round(N.getBoundingClientRect().bottom-I.top+P)));const Z=W,ce=M&&!M.hidden,Q=ce&&M.classList.contains("big");x==null||x.classList.toggle("lm-under",!!Q);const ie=[i.querySelector(".lm-tools"),i.querySelector("[data-animbar]")].filter(xe=>xe&&xe.offsetParent&&xe.offsetHeight),ee=(xe,de,fe)=>ie.reduce((be,Ke)=>{const Ct=Ke.getBoundingClientRect();return Ct.left<de+P&&Ct.right>xe-P?Math.max(be,Math.round(I.bottom-Ct.top+P)):be},fe);if(ce&&!Q)L(M,"top",`${W}px`),L(M,"width",""),L(M,"right",""),W+=M.offsetHeight+P;else if(Q){L(M,"top",`${W}px`),L(M,"right","auto");const xe=R&&!R.hidden?R.getBoundingClientRect():null,de=Math.round((xe?xe.left-I.left-P:I.width-12)-12),fe=M.querySelector(".lm-v3 canvas")||M.querySelector(".lm-v3"),be=M.offsetWidth,Ke=fe?fe.offsetHeight:0,Ct=fe?fe.offsetWidth:1,ut=M.offsetHeight-Ke,Wt=I.height-W-ee(I.left+12,I.left+12+de,20),Qt=Ke>20?Math.min(de,Math.round((Wt-ut)*(Ct/Ke)+(be-Ct))):de;L(M,"width",`${Math.max(320,Qt)}px`)}else L(M,"top",""),L(M,"width",""),L(M,"right","");if(x){x.classList.add("lm-flow"),L(x,"top",""),L(x,"bottom",""),L(x,"left","");const xe=[...x.children].filter(ut=>!ut.hidden&&getComputedStyle(ut).display!=="none");xe.forEach(ut=>L(ut,"maxHeight",""));const de=R&&!R.hidden?R.getBoundingClientRect():null,fe=(de?de.left-I.left:I.width)-P,be=(ut,Wt)=>I.height-ee(I.left+ut,I.left+ut+Wt,40),Ke=[{x:12,y0:W,h:0,w:0,items:[]}],Ct=(ut,Wt)=>be(ut.x,Math.max(ut.w,Wt))-ut.y0-ut.h-(ut.items.length?P:0);xe.forEach(ut=>{const Wt=ut.offsetWidth,Qt=ut.offsetHeight;let St=Ke.find(Dt=>Ct(Dt,Wt)>=Qt);if(!St){const Dt=Ke[Ke.length-1],ve=Dt.items.length?Dt.x+Dt.w+P:Dt.x,We=Math.max(ve,ce&&!Q?12+M.offsetWidth+P:0);We+Wt<=fe&&(Dt.items.length||Dt.y0>Z)?(St={x:We,y0:Z,h:0,w:0,items:[]},Ke.push(St)):St=Ke.reduce((qe,pt)=>Ct(pt,Wt)>Ct(qe,Wt)?pt:qe,Ke[0])}St.h+=(St.items.length?P:0)+Qt,St.w=Math.max(St.w,Wt),St.items.push({c:ut,h:Qt})}),Ke.forEach(ut=>{let Wt=ut.h-(be(ut.x,ut.w)-ut.y0);Wt>0&&[...ut.items].sort((St,Dt)=>Dt.h-St.h).forEach(St=>{const Dt=Math.min(Math.max(0,St.h-140),Wt);Dt>0&&(St.h-=Dt,Wt-=Dt)});let Qt=ut.y0;ut.items.forEach(St=>{L(St.c,"left",`${ut.x}px`),L(St.c,"top",`${Qt}px`),St.h<St.c.offsetHeight-1&&L(St.c,"maxHeight",`${St.h}px`),Qt+=St.h+P})})}if(R&&!R.hidden){const xe=R.getBoundingClientRect();L(R,"maxHeight",`${Math.max(160,Math.round(I.height-(xe.top-I.top)-ee(xe.left,xe.right,20)))}px`)}})},mo=new ResizeObserver(po);[i.querySelector("[data-cv]"),i.querySelector(".lm-tools"),i.querySelector("[data-animbar]"),i.querySelector("[data-props]"),i.querySelector(".lm-full")].forEach(d=>d&&mo.observe(d));const Yr=new MutationObserver(po);{const d={attributes:!0,attributeFilter:["hidden","class"]};[i.querySelector(".lm-full"),i.querySelector("[data-cv]"),i.querySelector("[data-props]"),i.querySelector("[data-m3]")].forEach(M=>M&&Yr.observe(M,d));const x=i.querySelector("[data-left]");x&&Yr.observe(x,{...d,subtree:!0}),[i.querySelector("[data-sunp]"),i.querySelector("[data-layers]"),i.querySelector("[data-luxp]")].forEach(M=>M&&Yr.observe(M,{childList:!0}))}return po(),{destroy(){mo.disconnect(),Yr.disconnect(),cancelAnimationFrame(fo),document.removeEventListener("keydown",je),document.body.classList.remove("lm-clean"),gs(),It==null||It.destroy(),cancelAnimationFrame(se),clearTimeout(uo),Zc.disconnect(),window.removeEventListener("pointermove",Wc),window.removeEventListener("pointerup",qc),document.removeEventListener("visibilitychange",Yc),document.removeEventListener("pointerdown",Xc,!0)}}}async function gf(i,e=2){const t=i.getBoundingClientRect(),n=i.cloneNode(!0);n.setAttribute("width",t.width),n.setAttribute("height",t.height);const s=new XMLSerializer().serializeToString(n),r=new Image;r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),await r.decode();const a=document.createElement("canvas");a.width=t.width*e,a.height=t.height*e;const o=a.getContext("2d");return o.scale(e,e),o.drawImage(r,0,0),a.toDataURL("image/png")}async function Gy(i,e){const t=await gf(i,2),n=document.createElement("a");n.href=t,n.download=`${(e||"mapa-de-luz").replace(/[^\w\-]+/g,"-")}.png`,n.click()}function Vy({title:i,project:e,img:t,legend:n,material:s,power:r,expo:a}){const o=h=>(h/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})+" kW",c=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${_e(i)}</title><style>
    @page { size: A4 landscape; margin: 10mm; } * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body { font: 9.5px/1.35 'Helvetica Neue', Arial, sans-serif; color: #111; margin: 0; }
    header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #111; padding-bottom: 6px; margin-bottom: 8px; }
    h1 { font-size: 17px; margin: 0; } .sub { color: #555; font-size: 10px; } .brand { font-weight: 800; font-size: 12px; }
    .wrap { display: grid; grid-template-columns: 1.55fr 1fr; gap: 10px; align-items: start; }
    .map { width: 100%; border-radius: 6px; display: block; }
    h2 { font-size: 10px; text-transform: uppercase; letter-spacing: .05em; margin: 0 0 4px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 8px; } td { padding: 3px 4px; border-bottom: 1px solid #ddd; vertical-align: top; }
    td.l { width: 28px; font-weight: 800; white-space: nowrap; } td.l i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; border: 1px solid #0003; }
    .muted { color: #666; } .pw { display: flex; gap: 14px; flex-wrap: wrap; } .pw b { font-size: 12px; display: block; } .over { color: #c0392b; font-weight: 700; }
  </style></head><body>
  <header><div><h1>${_e(i)}</h1><div class="sub">${_e(e.name)}${e.client?" · "+_e(e.client):""}</div></div><div class="brand">PØRTAL</div></header>
  <div class="wrap"><img class="map" src="${t}" alt="">
    <div>
      <h2>Legenda</h2><table>${n.map(h=>`<tr><td class="l"><i style="background:${h.color}"></i>${_e(h.lab||"")}</td><td><b>${_e(h.what)}</b><br>${_e(h.how)}${h.notes?`<br><span class="muted">${_e(h.notes)}</span>`:""}</td></tr>`).join("")}</table>
      ${a?`<h2>Exposição</h2><p class="muted">${_e(a.line)}</p><table>${a.rows.map(h=>`<tr><td><b>${_e(h.name)}</b></td><td>${_e(h.lux)}</td><td><b>${_e(h.t)}</b></td><td>${_e(h.rel)}${h.more?`<br><span class="muted">${_e(h.more)}</span>`:""}</td></tr>`).join("")}</table>`:""}
      <h2>Material</h2><table>${s.map(({g:h,n:f})=>`<tr><td class="l">${f}×</td><td>${_e(en(h))}${f>h.qty?` <span class="over">(só há ${h.qty})</span>`:""}<br><span class="muted">${_e(pi(h))}</span></td></tr>`).join("")}</table>
      <h2>Consumo</h2><div class="pw"><span><b>${o(r.max)}</b>tudo a 100%</span><span><b>${o(r.now)}</b>com as intensidades</span><span><b>${r.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A</b>a 230 V</span><span><b>${r.circuits}</b>circuitos de 16 A</span>${r.cap?`<span class="${r.max>r.cap?"over":""}"><b>${o(r.cap)}</b>geradores/baterias</span>`:""}</div>
    </div></div></body></html>`,l=document.createElement("iframe");l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.append(l);const u=l.contentWindow.document;u.open(),u.write(c),u.close(),setTimeout(()=>{l.contentWindow.focus(),l.contentWindow.print(),setTimeout(()=>l.remove(),6e4)},400)}const mS=Object.freeze(Object.defineProperty({__proto__:null,GELS:no,MOD_KINDS:Vf,effK:mf,lightmapTool:Hy,newLightmapData:Ku},Symbol.toStringTag,{value:"Module"}));export{fd as $,ah as A,$r as B,xi as C,yc as D,sS as E,Zn as F,hs as G,Si as H,Fh as I,Hs as J,d0 as K,En as L,Jy as M,hn as N,wc as O,Yi as P,Oi as Q,ii as R,cS as S,jy as T,lh as U,q as V,fS as W,Eo as X,rS as Y,uS as Z,Dh as _,iS as a,yn as a0,Uh as a1,Tc as a2,Nh as a3,Ih as a4,pS as a5,Or as a6,Jn as a7,eS as a8,oi as a9,xc as aA,tS as aB,Fi as aC,wr as aD,Qy as aE,lS as aF,$h as aG,to as aH,Zl as aI,mS as aJ,_t as aa,dS as ab,Yn as ac,On as ad,ac as ae,es as af,yi as ag,oc as ah,Hn as ai,Pr as aj,dh as ak,uh as al,fc as am,hc as an,uc as ao,fs as ap,dc as aq,ht as ar,zt as as,Cc as at,kt as au,ps as av,Gs as aw,ri as ax,Zs as ay,_c as az,ke as b,hS as c,gt as d,zr as e,am as f,Ua as g,nS as h,st as i,$n as j,ai as k,ro as l,l0 as m,yM as n,bn as o,li as p,Ac as q,Gn as r,oS as s,gy as t,_i as u,Ah as v,Ec as w,aS as x,p0 as y,h0 as z};
