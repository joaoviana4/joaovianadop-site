const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-DMvxi7Ie.js","assets/collab-CFnrayVH.js","assets/auth-B6fnO9Bi.js","assets/auth-D0NKAPoP.css","assets/studio-vIRw1lf_.js","assets/shootdays-z1nfTSfD.js","assets/gear-B0W18v58.js","assets/sunplace-BYJyirTo.js","assets/view3d-D2misDh7.js"])))=>i.map(i=>d[i]);
import{_ as Ds,c as vf}from"./collab-CFnrayVH.js";import{I as Wt,e as me,o as lo,a as _n,t as xn,m as Gc}from"./auth-B6fnO9Bi.js";import{b as Mf,n as Ou,m as yf}from"./studio-vIRw1lf_.js";import{m as qi,f as ku,a as Sf,s as tl,b as bf,c as Os,S as Vc,l as Ef,d as Wr,g as Yt,e as di,h as co,O as Bu,A as Xr,F as Wc,P as Tf,C as qr,i as Xc,j as wf,k as Af,N as qc,n as Rf,o as Cf,p as Kc,M as Lf}from"./gear-B0W18v58.js";import{rumo as uo,fromMin as Kr,bearingOfRot as Yc,sunVsCamera as Pf,windowHours as If,windowPatch as Zc,timeForScene as Jc,dayInfo as ho,SKIES as fo,toMin as jc,UNDER as Yr,placeInfo as Qc,sunPos as Df,zonedToUtc as Nf,sunCct as Ff,sunLux as Uf,sunTravelRot as Of,rotOfBearing as po,tiles as kf}from"./sunplace-BYJyirTo.js";const za=i=>i*Math.PI/180,yr=1.75,Bf={parede:2.6,porta:2.1,janela:2.6,mesa:.75,sofa:.85,cama:.55,cadeira:.9,balcao:1.05,carro:1.45,barco:1.2},zu=i=>[{x:i.x,y:i.y},...i.path||[]],Zl=i=>{const e=zu(i);let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t};function zf(i,e){var r;if(!((r=i.path)!=null&&r.length)||e<=0)return i;const t=zu(i),n=Zl(i);if(!n)return i;let s=Math.min(1,e)*n;for(let a=1;a<t.length;a++){const o=t[a-1],c=t[a],l=Math.hypot(c.x-o.x,c.y-o.y);if(s<=l||a===t.length-1){const u=l?Math.min(1,s/l):1,h={...i,x:o.x+(c.x-o.x)*u,y:o.y+(c.y-o.y)*u};return i.kind==="person"&&l&&(h.rot=Math.atan2(c.y-o.y,c.x-o.x)*180/Math.PI),h}s-=l}return i}const ed={person:{slow:.7,normal:1.2,fast:2.2},camera:{slow:.5,normal:.9,fast:1.6}},$f={slow:"Devagar",normal:"Normal",fast:"Depressa"},Hf=i=>Math.max(.3,Zl(i)/(ed[i.kind==="camera"?"camera":"person"][i.speed]||ed[i.kind==="camera"?"camera":"person"].normal));function gr(i){const e=i.filter(s=>{var r;return(r=s.path)==null?void 0:r.length}),t=new Map,n=(s,r)=>{var h;if(t.has(s.id))return t.get(s.id);const a=Hf(s);if(r.has(s.id))return{start:0,dur:a,end:a};r.add(s.id);const o=((h=s.after)==null?void 0:h.id)&&e.find(f=>f.id===s.after.id);let c=0;if(o){const f=n(o,r);c=s.after.how==="start"?f.start:f.end}const l=c+Math.max(0,+s.wait||0),u={start:l,dur:a,end:l+a};return t.set(s.id,u),u};return e.forEach(s=>n(s,new Set)),{map:t,total:Math.max(0,...[...t.values()].map(s=>s.end))}}function Zr(i,e,t=gr(i)){const n=i.map(s=>{const r=t.map.get(s.id);return!r||e<=r.start?s:zf(s,e>=r.end?1:(e-r.start)/r.dur)});return n.map(s=>{if(s.kind!=="camera"||!s.aim)return s;const r=n.find(a=>a.id===s.aim);return!r||r.x===s.x&&r.y===s.y?s:{...s,rot:Math.atan2(r.y-s.y,r.x-s.x)*180/Math.PI}})}function nl(i,e,t={}){var u,h;const n=e(i.gear_id),s=e(i.lens_id),r=+((u=n==null?void 0:n.specs)==null?void 0:u.sensor_w)||t[i.sensor]||24.89,a=+((h=s==null?void 0:s.specs)==null?void 0:h.squeeze)||1,o=+i.focal||35,c=a>1?2.39:16/9,l=r*a/(2*o);return{sw:r,sq:a,f:o,aspect:c,th:l,tv:l/c,hfov:2*Math.atan(l)*180/Math.PI}}function Gf(i,e){const t=za(i.rot||0),n=za(+i.tilt||0);return{cx:i.x,cy:i.y,hc:i.height==null||i.height===""?1.5:+i.height,fx:Math.cos(t),fy:Math.sin(t),rx:-Math.sin(t),ry:Math.cos(t),ct:Math.cos(n),st:Math.sin(n),...e}}const Gi=(i,e,t,n)=>{const s=e-i.cx,r=t-i.cy,a=n-i.hc,o=s*i.fx+r*i.fy;return{lat:s*i.rx+r*i.ry,d:o*i.ct+a*i.st,up:-o*i.st+a*i.ct}},Rn=.15,Ns=(i,e,t,n)=>({x:e/2+n.lat/n.d/i.th*(e/2),y:t/2-n.up/n.d/i.tv*(t/2)});function Vf(i){const e=[];for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length],r=n.d>=Rn,a=s.d>=Rn;if(r&&e.push(n),r!==a){const o=(Rn-n.d)/(s.d-n.d);e.push({lat:n.lat+(s.lat-n.lat)*o,up:n.up+(s.up-n.up)*o,d:Rn})}}return e}const td=i=>i.map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`).join(" "),mo=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Wf(i,e,t,n){const s=n.ph||yr,r=s/yr,a=h=>Ns(i,e,t,Gi(i,n.x,n.y,h)).y,o=a(s+.03),c=a(0);let l=0;if(c>t){let h=0,f=s;for(let p=0;p<24;p++){const _=(h+f)/2;a(_)>t?h=_:f=_}l=f/r}const u=(c-o)/t;return l<=.05?u<.3?"Plano geral":"Plano de conjunto":l<.75?"Plano americano":l<1.08?"Plano médio":l<1.36?"Plano próximo":l<1.55||o>=0?"Grande plano":"Muito grande plano"}function nd(i,e,{G:t,sensors:n,labels:s={},W:r=380,srcs:a=null}={}){var O,ie;const o=nl(i,t,n),c=Gf(i,o),l=Math.round(r/o.aspect),u=[],h=[],f=14,p=Math.floor(c.cx-f),_=Math.ceil(c.cx+f),y=Math.floor(c.cy-f),m=Math.ceil(c.cy+f),g=(H,J,he,K)=>{let se=Gi(c,H,J,0),le=Gi(c,he,K,0);if(se.d<Rn&&le.d<Rn)return;if(se.d<Rn){const ee=(Rn-se.d)/(le.d-se.d);se={lat:se.lat+(le.lat-se.lat)*ee,up:se.up+(le.up-se.up)*ee,d:Rn}}if(le.d<Rn){const ee=(Rn-le.d)/(se.d-le.d);le={lat:le.lat+(se.lat-le.lat)*ee,up:le.up+(se.up-le.up)*ee,d:Rn}}const Ee=Ns(c,r,l,se),Be=Ns(c,r,l,le);h.push(`<line x1="${Ee.x.toFixed(1)}" y1="${Ee.y.toFixed(1)}" x2="${Be.x.toFixed(1)}" y2="${Be.y.toFixed(1)}"/>`)};for(let H=p;H<=_;H++)g(H,y,H,m);for(let H=y;H<=m;H++)g(p,H,_,H);const S=l/2+Math.tan(za(+i.tilt||0))/c.tv*(l/2),P={x:c.cx,y:c.cy};for(const H of e){if(H.kind!=="set")continue;const J=+H.w||1,he=+H.h||.2,K=Bf[H.piece]??1,se=za(H.rot||0),le=Math.cos(se),Ee=Math.sin(se),Be=($e,Ye)=>({x:H.x+$e*le-Ye*Ee,y:H.y+$e*Ee+Ye*le}),ee=[Be(-J/2,-he/2),Be(J/2,-he/2),Be(J/2,he/2),Be(-J/2,he/2)],Re=[];for(let $e=0;$e<4;$e++){const Ye=ee[$e],ot=ee[($e+1)%4],tt=(Ye.x+ot.x)/2,zt=(Ye.y+ot.y)/2,Rt=ot.y-Ye.y,Vt=-(ot.x-Ye.x);Rt*(P.x-tt)+Vt*(P.y-zt)>0&&Re.push({poly:[[Ye.x,Ye.y,0],[ot.x,ot.y,0],[ot.x,ot.y,K],[Ye.x,Ye.y,K]],shade:.75+.25*Math.abs(Rt/(Math.hypot(Rt,Vt)||1))})}c.hc>K&&Re.push({poly:ee.map($e=>[$e.x,$e.y,K]),shade:1.15});const De=H.piece==="janela",Ge=H.piece==="porta",Te=De?[120,165,235]:Ge?[92,80,70]:H.piece==="parede"?[74,74,86]:[88,86,104],je=Re.map($e=>{const Ye=Vf($e.poly.map(([Rt,Vt,It])=>Gi(c,Rt,Vt,It)));if(Ye.length<3)return"";const[ot,tt,zt]=Te.map(Rt=>Math.min(255,Math.round(Rt*$e.shade)));return`<polygon points="${td(Ye.map(Rt=>Ns(c,r,l,Rt)))}" fill="rgb(${ot},${tt},${zt})" fill-opacity="${De?.55:1}" stroke="rgba(0,0,0,.35)" stroke-width="0.6"/>`}).join(""),Pt=Gi(c,H.x,H.y,K/2).d;je&&u.push({d:Pt,svg:je})}const T=[[-.14,0],[-.17,.92],[-.23,1.42],[-.06,1.52],[.06,1.52],[.23,1.42],[.17,.92],[.14,0]],C=[],E=[];for(const H of e){if(H.kind!=="person")continue;const J=(H.ph||yr)/yr,he=.6+.4*J,K=Gi(c,H.x,H.y,yr*J*.6);if(K.d<Rn+.2)continue;const se=(Ye,ot)=>{const tt=Gi(c,H.x+Ye*he*c.rx,H.y+Ye*he*c.ry,ot*J);return tt.d<Rn?null:Ns(c,r,l,tt)},le=T.map(([Ye,ot])=>se(Ye,ot));if(le.some(Ye=>!Ye))continue;const Ee=se(0,1.64),Be=se(.11,1.64),ee=se(0,1.77);if(!Ee||!Be||!ee)continue;const Re=Math.abs(Be.x-Ee.x),De=Math.abs(ee.y-Ee.y),Ge=Math.min(...le.map(Ye=>Ye.x)),je=Math.max(...le.map(Ye=>Ye.x))>0&&Ge<r&&le[0].y>0&&ee.y<l,Pt=Math.max(.55,1-K.d/30),$e=H.name||"Pessoa";je&&(C.push($e),E.push({it:H,cx:Math.abs(Ee.x-r/2),d:K.d})),u.push({d:K.d,svg:`<g opacity="${Pt.toFixed(2)}"><polygon points="${td(le)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/><ellipse cx="${Ee.x.toFixed(1)}" cy="${Ee.y.toFixed(1)}" rx="${Re.toFixed(1)}" ry="${De.toFixed(1)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/>${De>4?`<text x="${Ee.x.toFixed(1)}" y="${(ee.y-4).toFixed(1)}" text-anchor="middle" font-size="${Math.max(9,Math.min(14,De*.9)).toFixed(0)}" fill="#fff" font-weight="600" font-family="Archivo, sans-serif">${mo($e)}</text>`:""}</g>`})}const v=[],A=[],B=[];for(const H of e){if(H.kind!=="light"&&H.kind!=="camera"&&H.kind!=="stand"||H.id===i.id)continue;const J=H.height==null||H.height===""?H.kind==="camera"?1.5:2.2:+H.height,he=Gi(c,H.x,H.y,J);if(he.d<Rn+.1)continue;const K=Ns(c,r,l,he);if(!(K.x>-6&&K.x<r+6&&K.y>-6&&K.y<l+6)||H.kind==="stand")continue;const le=s[H.id]||(H.kind==="light"?"Luz":"Câmara"),Ee=Math.max(3,Math.min(16,40/he.d));H.kind==="light"?(v.push(le),A.push(H.id)):B.push(le);const Be=(O=a==null?void 0:a[H.id])==null?void 0:O.shape,ee=r/2/(c.th*he.d),Re=Be&&Be.w*ee>3?Be.circ||Be.sphere?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Math.max(2,Be.w/2*ee).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<rect x="${(K.x-Be.w/2*ee).toFixed(1)}" y="${(K.y-Be.h/2*ee).toFixed(1)}" width="${(Be.w*ee).toFixed(1)}" height="${(Be.h*ee).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${(Ee*.6).toFixed(1)}" fill="#fff6d8"/>`,De=Math.max(Ee*2.2,Be?Be.w/2*ee*1.6:0);u.push({d:he.d,svg:H.kind==="light"?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${De.toFixed(1)}" fill="url(#cvglow)"/>${Re}<text x="${K.x.toFixed(1)}" y="${(K.y-Ee-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFD27A" font-family="Archivo, sans-serif">${mo(le)}</text>`:`<rect x="${(K.x-Ee).toFixed(1)}" y="${(K.y-Ee*.6).toFixed(1)}" width="${(Ee*2).toFixed(1)}" height="${(Ee*1.2).toFixed(1)}" rx="2" fill="#1E2AD4" stroke="#fff" stroke-width="0.8"/><text x="${K.x.toFixed(1)}" y="${(K.y-Ee-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9DB0FF" font-family="Archivo, sans-serif">${mo(le)}</text>`})}u.sort((H,J)=>J.d-H.d),E.sort((H,J)=>H.cx-J.cx||H.d-J.d);const U=((ie=E[0])==null?void 0:ie.it)||null,$=U?Wf(c,r,l,U):"",G=Math.max(0,Math.min(l,S));return{svg:`<svg viewBox="0 0 ${r} ${l}" width="${r}" height="${l}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista da câmara">
    <defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#1b1e2b"/></linearGradient>
    <radialGradient id="cvglow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>
    <rect width="${r}" height="${G.toFixed(1)}" fill="url(#cvsky)"/><rect y="${G.toFixed(1)}" width="${r}" height="${(l-G).toFixed(1)}" fill="#24242e"/>
    <g stroke="rgba(255,255,255,.07)" stroke-width="0.8">${h.join("")}</g>
    ${S>0&&S<l?`<line x1="0" y1="${S.toFixed(1)}" x2="${r}" y2="${S.toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-width="0.8" stroke-dasharray="4 4"/>`:""}
    ${u.map(H=>H.svg).join("")}
    <g stroke="rgba(255,255,255,.22)" stroke-width="0.6" fill="none"><line x1="${r/3}" y1="0" x2="${r/3}" y2="${l}"/><line x1="${2*r/3}" y1="0" x2="${2*r/3}" y2="${l}"/><line x1="0" y1="${l/3}" x2="${r}" y2="${l/3}"/><line x1="0" y1="${2*l/3}" x2="${r}" y2="${2*l/3}"/></g>
  </svg>`,W:r,H:l,framing:$,subject:(U==null?void 0:U.name)||"",subjectId:(U==null?void 0:U.id)||null,inFrame:C,lights:v,lightIds:A,cams:B,li:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jl="187",Ry={ROTATE:0,DOLLY:1,PAN:2},Cy={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xf=0,id=1,qf=2,Pa=1,Kf=2,_r=3,Zi=0,In=1,fi=2,Bs=0,Sr=1,sd=2,rd=3,ad=4,Yf=5,Fs=100,Zf=101,Jf=102,jf=103,Qf=104,ep=200,tp=201,np=202,ip=203,$u=204,Hu=205,sp=206,rp=207,ap=208,op=209,lp=210,cp=211,dp=212,up=213,hp=214,il=0,sl=1,rl=2,Tr=3,al=4,ol=5,ll=6,cl=7,Gu=0,fp=1,pp=2,Pi=0,Vu=1,Wu=2,Xu=3,qu=4,Ku=5,Yu=6,Zu=7,od="attached",mp="detached",Ju=300,Ws=301,wr=302,go=303,_o=304,Xs=1e3,pi=1001,$a=1002,on=1003,ju=1004,xr=1005,Mn=1006,Ia=1007,mi=1008,Ly=1008,On=1009,Qu=1010,eh=1011,Ar=1012,jl=1013,_i=1014,Xn=1015,xi=1016,Ql=1017,ec=1018,qs=1020,th=35902,nh=35899,ih=1021,sh=1022,jn=1023,Ji=1026,Yi=1027,tc=1028,nc=1029,cs=1030,ic=1031,sc=1033,Da=33776,Na=33777,Fa=33778,Ua=33779,dl=35840,ul=35841,hl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37488,xl=37489,Ha=37490,vl=37491,Ml=37808,yl=37809,Sl=37810,bl=37811,El=37812,Tl=37813,wl=37814,Al=37815,Rl=37816,Cl=37817,Ll=37818,Pl=37819,Il=37820,Dl=37821,Nl=36492,Fl=36494,Ul=36495,Ol=36283,kl=36284,Ga=36285,Bl=36286,Py=2201,Rr=2300,Cr=2301,xo=2302,ld=2303,cd=2400,dd=2401,ud=2402,gp=2500,_p=0,rh=1,zl=2,xp=3200,$l=0,vp=1,Ki="",vn="srgb",kn="srgb-linear",Va="linear",Dt="srgb",vo=7680,Mp=519,yp=512,Sp=513,bp=514,ah=515,Ep=516,Tp=517,oh=518,lh=519,ch=35044,hd="300 es",Qn=2e3,Lr=2001;function wp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){const i=Pr("canvas");return i.style.display="block",i}const fd={};function Wa(...i){const e="THREE."+i.shift();console.log(e,...i)}function dh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=dh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=dh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zs(...i){const e=i.join(" ");e in fd||(fd[e]=!0,Ke(...i))}function Cp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Lp={[il]:il,[rl]:ll,[al]:al,[Tr]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:Tr};class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pd=1234567;const $s=Math.PI/180,Ks=180/Math.PI;function vi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function rc(i,e){return(i%e+e)%e}function Pp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ip(i,e,t){return i!==e?(t-i)/(e-i):0}function br(i,e,t){return(1-t)*i+t*e}function Dp(i,e,t,n){return br(i,e,1-Math.exp(-t*n))}function Np(i,e=1){return e-Math.abs(rc(i,e*2)-e)}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Op(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kp(i,e){return i+Math.random()*(e-i)}function Bp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(pd=i);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $p(i){return i*$s}function Hp(i){return i*Ks}function Gp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*u,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ac(i,e){if(e.constructor===Float32Array)return i;const t=Qa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function oc(i,e){if(e.constructor===Float32Array)return i;const t=Qa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Xp={DEG2RAD:$s,RAD2DEG:Ks,generateUUID:vi,clamp:at,euclideanModulo:rc,mapLinear:Pp,inverseLerp:Ip,lerp:br,damp:Dp,pingpong:Np,smoothstep:Fp,smootherstep:Up,randInt:Op,randFloat:kp,randFloatSpread:Bp,seededRandom:zp,degToRad:$p,radToDeg:Hp,isPowerOfTwo:Gp,ceilPowerOfTwo:Vp,floorPowerOfTwo:uh,setQuaternionFromProperEuler:Wp,normalize:oc,denormalize:ac},Ec=class Ec{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ec.prototype.isVector2=!0;let ht=Ec;class Di{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(h!==y||c!==f||l!==p||u!==_){let m=c*f+l*p+u*_+h*y;m<0&&(f=-f,p=-p,_=-_,y=-y,m=-m);let g=1-o;if(m<.9995){const S=Math.acos(m),P=Math.sin(S);g=Math.sin(g*S)/P,o=Math.sin(o*S)/P,c=c*g+f*o,l=l*g+p*o,u=u*g+_*o,h=h*g+y*o}else{c=c*g+f*o,l=l*g+p*o,u=u*g+_*o,h=h*g+y*o;const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*h+c*p-l*f,e[t+1]=c*_+u*f+l*h-o*p,e[t+2]=l*_+u*p+o*f-c*h,e[t+3]=u*_-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h-f*p*_;break;case"YXZ":this._x=f*u*h+l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h+f*p*_;break;case"ZXY":this._x=f*u*h-l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h-f*p*_;break;case"ZYX":this._x=f*u*h-l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h+f*p*_;break;case"YZX":this._x=f*u*h+l*p*_,this._y=l*p*h+f*u*_,this._z=l*u*_-f*p*h,this._w=l*u*h-f*p*_;break;case"XZY":this._x=f*u*h-l*p*_,this._y=l*p*h-f*u*_,this._z=l*u*_+f*p*h,this._w=l*u*h+f*p*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tc=class Tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;let W=Tc;const Mo=new W,md=new Di,wc=class wc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],_=n[8],y=s[0],m=s[3],g=s[6],S=s[1],P=s[4],T=s[7],C=s[2],E=s[5],v=s[8];return r[0]=a*y+o*S+c*C,r[3]=a*m+o*P+c*E,r[6]=a*g+o*T+c*v,r[1]=l*y+u*S+h*C,r[4]=l*m+u*P+h*E,r[7]=l*g+u*T+h*v,r[2]=f*y+p*S+_*C,r[5]=f*m+p*P+_*E,r[8]=f*g+p*T+_*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,_=t*h+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yo.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yo.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wc.prototype.isMatrix3=!0;let ct=wc;const yo=new ct,gd=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qp(){const i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}const St=qp();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class Kp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Pr("canvas")),ms.width=e.width,ms.height=e.height;const s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yp=0;class lc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Zp=0;const bo=new W;class mn extends Qi{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=pi,s=pi,r=Mn,a=mi,o=jn,c=On,l=mn.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=vi(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ju;mn.DEFAULT_ANISOTROPY=1;const Ac=class Ac{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],_=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(l+1)/2,T=(p+1)/2,C=(g+1)/2,E=(u+f)/4,v=(h+y)/4,A=(_+m)/4;return P>T&&P>C?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=E/n,r=v/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=A/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ac.prototype.isVector4=!0;let Ot=Ac;class Jp extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new lc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Jp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cc extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iy extends ei{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new cc(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class jp extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ja=class ja{constructor(e,t,n,s,r,a,o,c,l,u,h,f,p,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,p,_,y,m)}set(e,t,n,s,r,a,o,c,l,u,h,f,p,_,y,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ja().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*h,_=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+_*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=_+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*h,_=l*u,y=l*h;t[0]=f+y*o,t[4]=_*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*h,_=l*u,y=l*h;t[0]=f-y*o,t[4]=-a*h,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*h,_=o*u,y=o*h;t[0]=c*u,t[4]=_*l-p,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,_=o*c,y=o*l;t[0]=c*u,t[4]=y-f*h,t[8]=_*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+_,t[10]=f-y*h}else if(e.order==="XZY"){const f=a*c,p=a*l,_=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=a*u,t[9]=p*h-_,t[2]=_*h-p,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,n){const s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Oi.crossVectors(n,Nn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Oi.crossVectors(n,Nn)),Oi.normalize(),Jr.crossVectors(Nn,Oi),s[0]=Oi.x,s[4]=Jr.x,s[8]=Nn.x,s[1]=Oi.y,s[5]=Jr.y,s[9]=Nn.y,s[2]=Oi.z,s[6]=Jr.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],_=n[2],y=n[6],m=n[10],g=n[14],S=n[3],P=n[7],T=n[11],C=n[15],E=s[0],v=s[4],A=s[8],B=s[12],U=s[1],$=s[5],G=s[9],Q=s[13],O=s[2],ie=s[6],H=s[10],J=s[14],he=s[3],K=s[7],se=s[11],le=s[15];return r[0]=a*E+o*U+c*O+l*he,r[4]=a*v+o*$+c*ie+l*K,r[8]=a*A+o*G+c*H+l*se,r[12]=a*B+o*Q+c*J+l*le,r[1]=u*E+h*U+f*O+p*he,r[5]=u*v+h*$+f*ie+p*K,r[9]=u*A+h*G+f*H+p*se,r[13]=u*B+h*Q+f*J+p*le,r[2]=_*E+y*U+m*O+g*he,r[6]=_*v+y*$+m*ie+g*K,r[10]=_*A+y*G+m*H+g*se,r[14]=_*B+y*Q+m*J+g*le,r[3]=S*E+P*U+T*O+C*he,r[7]=S*v+P*$+T*ie+C*K,r[11]=S*A+P*G+T*H+C*se,r[15]=S*B+P*Q+T*J+C*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],_=e[3],y=e[7],m=e[11],g=e[15],S=c*p-l*f,P=o*p-l*h,T=o*f-c*h,C=a*p-l*u,E=a*f-c*u,v=a*h-o*u;return t*(y*S-m*P+g*T)-n*(_*S-m*C+g*E)+s*(_*P-y*C+g*v)-r*(_*T-y*E+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],_=e[12],y=e[13],m=e[14],g=e[15],S=t*o-n*a,P=t*c-s*a,T=t*l-r*a,C=n*c-s*o,E=n*l-r*o,v=s*l-r*c,A=u*y-h*_,B=u*m-f*_,U=u*g-p*_,$=h*m-f*y,G=h*g-p*y,Q=f*g-p*m,O=S*Q-P*G+T*$+C*U-E*B+v*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ie=1/O;return e[0]=(o*Q-c*G+l*$)*ie,e[1]=(s*G-n*Q-r*$)*ie,e[2]=(y*v-m*E+g*C)*ie,e[3]=(f*E-h*v-p*C)*ie,e[4]=(c*U-a*Q-l*B)*ie,e[5]=(t*Q-s*U+r*B)*ie,e[6]=(m*T-_*v-g*P)*ie,e[7]=(u*v-f*T+p*P)*ie,e[8]=(a*G-o*U+l*A)*ie,e[9]=(n*U-t*G-r*A)*ie,e[10]=(_*E-y*T+g*S)*ie,e[11]=(h*T-u*E-p*S)*ie,e[12]=(o*B-a*$-c*A)*ie,e[13]=(t*$-n*B+s*A)*ie,e[14]=(y*P-_*C-m*S)*ie,e[15]=(u*C-h*P+f*S)*ie,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,_=r*h,y=a*u,m=a*h,g=o*h,S=c*l,P=c*u,T=c*h,C=n.x,E=n.y,v=n.z;return s[0]=(1-(y+g))*C,s[1]=(p+T)*C,s[2]=(_-P)*C,s[3]=0,s[4]=(p-T)*E,s[5]=(1-(f+g))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(_+P)*v,s[9]=(m-S)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length();const o=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);const l=1/a,u=1/o,h=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let _,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===Qn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Lr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let _,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===Qn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Lr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ja.prototype.isMatrix4=!0;let ft=ja;const gs=new W,Yn=new ft,Qp=new W(0,0,0),em=new W(1,1,1),Oi=new W,Jr=new W,Nn=new W,xd=new ft,vd=new Di;class ji{constructor(e=0,t=0,n=0,s=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tm=0;const Md=new W,_s=new Di,yi=new ft,jr=new W,sr=new W,nm=new W,im=new Di,yd=new W(1,0,0),Sd=new W(0,1,0),bd=new W(0,0,1),Ed={type:"added"},sm={type:"removed"},xs={type:"childadded",child:null},Eo={type:"childremoved",child:null};class Xt extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new W,t=new ji,n=new Di,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ct}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jr.copy(e):jr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(sr,jr,this.up):yi.lookAt(jr,sr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(yi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),xs.child=e,this.dispatchEvent(xs),xs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new W(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ls extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rm={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ls;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=rc(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wo(a,r,e+1/3),this.g=wo(a,r,e),this.b=wo(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){const n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return St.workingToColorSpace(En.copy(this),e),Math.round(at(En.r*255,0,255))*65536+Math.round(at(En.g*255,0,255))*256+Math.round(at(En.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(En.copy(this),t);const n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=vn){St.workingToColorSpace(En.copy(this),e);const t=En.r,n=En.g,s=En.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Qr);const n=br(ki.h,Qr.h,t),s=br(ki.s,Qr.s,t),r=br(ki.l,Qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new nt;nt.NAMES=hh;class Dy extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Zn=new W,Si=new W,Ao=new W,bi=new W,vs=new W,Ms=new W,Td=new W,Ro=new W,Co=new W,Lo=new W,Po=new Ot,Io=new Ot,Do=new Ot;class Wn{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Si.subVectors(n,t),Ao.subVectors(e,t);const a=Zn.dot(Zn),o=Zn.dot(Si),c=Zn.dot(Ao),l=Si.dot(Si),u=Si.dot(Ao),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-o*u)*f,_=(a*u-o*c)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Po.setScalar(0),Io.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(e,t),Io.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Io,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Si.subVectors(e,t),Zn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;vs.subVectors(s,n),Ms.subVectors(r,n),Ro.subVectors(e,n);const c=vs.dot(Ro),l=Ms.dot(Ro);if(c<=0&&l<=0)return t.copy(n);Co.subVectors(e,s);const u=vs.dot(Co),h=Ms.dot(Co);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(vs,a);Lo.subVectors(e,r);const p=vs.dot(Lo),_=Ms.dot(Lo);if(_>=0&&p<=_)return t.copy(r);const y=p*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Ms,o);const m=u*_-p*h;if(m<=0&&h-u>=0&&p-_>=0)return Td.subVectors(r,s),o=(h-u)/(h-u+(p-_)),t.copy(s).addScaledVector(Td,o);const g=1/(m+y+f);return a=y*g,o=f*g,t.copy(n).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ni{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),ta.subVectors(this.max,rr),ys.subVectors(e.a,rr),Ss.subVectors(e.b,rr),bs.subVectors(e.c,rr),Bi.subVectors(Ss,ys),zi.subVectors(bs,Ss),ns.subVectors(ys,bs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ns.z,ns.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ns.z,0,-ns.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ns.y,ns.x,0];return!No(t,ys,Ss,bs,ta)||(t=[1,0,0,0,1,0,0,0,1],!No(t,ys,Ss,bs,ta))?!1:(na.crossVectors(Bi,zi),t=[na.x,na.y,na.z],No(t,ys,Ss,bs,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ei=[new W,new W,new W,new W,new W,new W,new W,new W],Jn=new W,ea=new ni,ys=new W,Ss=new W,bs=new W,Bi=new W,zi=new W,ns=new W,rr=new W,ta=new W,na=new W,is=new W;function No(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);const o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Ci=am();function am(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;!(l&8388608);)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function om(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Ci.floatView[0]=i;const e=Ci.uint32View[0],t=e>>23&511;return Ci.baseTable[t]+((e&8388607)>>Ci.shiftTable[t])}function lm(i){const e=i>>10;return Ci.uint32View[0]=Ci.mantissaTable[Ci.offsetTable[e]+(i&1023)]+Ci.exponentTable[e],Ci.floatView[0]}class Ny{static toHalfFloat(e){return om(e)}static fromHalfFloat(e){return lm(e)}}const tn=new W,ia=new ht;let cm=0;class qn extends Qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Qa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ac(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):oc(e,this.array)}}class fh extends qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ph extends qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ft extends qn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const dm=new ni,ar=new W,Fo=new W;class Mi{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Fo)),this.expandByPoint(ar.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let um=0;const Gn=new ft,Uo=new Xt,Es=new W,Fn=new ni,or=new ni,fn=new W;class gn extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?ph:fh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Fn.min,or.min),Fn.expandByPoint(fn),fn.addVectors(Fn.max,or.max),Fn.expandByPoint(fn)):(Fn.expandByPoint(or.min),Fn.expandByPoint(or.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)fn.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(e,l),fn.add(Es)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new W,c[B]=new W;const u=new W,h=new W,f=new W,p=new ht,_=new ht,y=new ht,m=new W,g=new W;function S(B,U,$){l[B]=l[U]=l[$]=1,u.fromBufferAttribute(n,B),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,$),p.fromBufferAttribute(r,B),_.fromBufferAttribute(r,U),y.fromBufferAttribute(r,$),h.sub(u),f.sub(u),_.sub(p),y.sub(p);const G=1/(_.x*y.y-y.x*_.y);isFinite(G)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(G),g.copy(f).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(G),o[B].add(m),o[U].add(m),o[$].add(m),c[B].add(g),c[U].add(g),c[$].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,U=P.length;B<U;++B){const $=P[B],G=$.start,Q=$.count;for(let O=G,ie=G+Q;O<ie;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const T=new W,C=new W,E=new W,v=new W;function A(B){E.fromBufferAttribute(s,B),v.copy(E);const U=o[B];T.copy(U),T.sub(E.multiplyScalar(E.dot(U))).normalize(),C.crossVectors(v,U);const G=C.dot(c[B])<0?-1:1;a.setXYZW(B,T.x,T.y,T.z,G)}for(let B=0,U=n.count;B<U;++B)l[B]&&A(B);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,u=new W,h=new W;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let p=0,_=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let g=0;g<u;g++)f[_++]=l[p++]}return new qn(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function wd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const wn=new W;class uc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Qa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new uc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ac(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):oc(e,this.data.array)}}const Oo=new W,fm=new W,pm=new ct;class Wi{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Oo.subVectors(n,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pm.getNormalMatrix(e),s=this.coplanarPoint(Oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mm=0;class gi extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Sr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Hu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ti=new W,ko=new W,sa=new W,ra=new W;class Ur{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(ko);const r=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=ra.dot(this.direction),c=-ra.dot(sa),l=ra.lengthSq(),u=Math.abs(1-a*a);let h,f,p,_;if(u>0)if(h=a*c-o,f=a*o-c,_=r*u,h>=0)if(f>=-_)if(f<=_){const y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ko).addScaledVector(sa,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,_=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,P=n.z-a.z,T=Math.abs(c),C=Math.abs(l),E=Math.abs(u);let v,A,B,U,$,G,Q,O,ie,H,J,he;if(T>=C&&T>=E?(B=c,G=h,ie=_,he=g,c>=0?(v=l,A=u,U=f,$=p,Q=y,O=m,H=S,J=P):(v=u,A=l,U=p,$=f,Q=m,O=y,H=P,J=S)):C>=E?(B=l,G=f,ie=y,he=S,l>=0?(v=u,A=c,U=p,$=h,Q=m,O=_,H=P,J=g):(v=c,A=u,U=h,$=p,Q=_,O=m,H=g,J=P)):(B=u,G=p,ie=m,he=P,u>=0?(v=c,A=l,U=h,$=f,Q=_,O=y,H=g,J=S):(v=l,A=c,U=f,$=h,Q=y,O=_,H=S,J=g)),B===0)return null;const K=v/B,se=A/B,le=1/B,Ee=U-K*G,Be=$-se*G,ee=Q-K*ie,Re=O-se*ie,De=H-K*he,Ge=J-se*he,Te=De*Re-Ge*ee,je=Ee*Ge-Be*De,Pt=ee*Be-Re*Ee;if(s){if(Te<0||je<0||Pt<0)return null}else if((Te<0||je<0||Pt<0)&&(Te>0||je>0||Pt>0))return null;const $e=Te+je+Pt;if($e===0)return null;const Ye=le*(Te*G+je*ie+Pt*he);return($e>0?Ye<0:Ye>0)?null:this.at(Ye/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ks extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ad=new ft,ss=new Ur,aa=new Mi,Rd=new W,oa=new W,la=new W,ca=new W,Bo=new W,da=new W,Cd=new W,ua=new W;class ti extends Xt{constructor(e=new gn,t=new ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Bo.fromBufferAttribute(h,e),a?da.addScaledVector(Bo,u):da.addScaledVector(Bo.sub(t),u))}t.add(da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(aa.containsPoint(ss.origin)===!1&&(ss.intersectSphere(aa,Rd)===null||ss.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const m=f[_],g=a[m.materialIndex],S=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let T=S,C=P;T<C;T+=3){const E=o.getX(T),v=o.getX(T+1),A=o.getX(T+2);s=ha(this,g,e,n,l,u,h,E,v,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){const S=o.getX(m),P=o.getX(m+1),T=o.getX(m+2);s=ha(this,a,e,n,l,u,h,S,P,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const m=f[_],g=a[m.materialIndex],S=Math.max(m.start,p.start),P=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let T=S,C=P;T<C;T+=3){const E=T,v=T+1,A=T+2;s=ha(this,g,e,n,l,u,h,E,v,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=_,g=y;m<g;m+=3){const S=m,P=m+1,T=m+2;s=ha(this,a,e,n,l,u,h,S,P,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function gm(i,e,t,n,s,r,a,o){let c;if(e.side===In?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zi,o),c===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:i}}function ha(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,oa),i.getVertexPosition(c,la),i.getVertexPosition(l,ca);const u=gm(i,e,t,n,oa,la,ca,Cd);if(u){const h=new W;Wn.getBarycoord(Cd,oa,la,ca,h),s&&(u.uv=Wn.getInterpolatedAttribute(s,o,c,l,h,new ht)),r&&(u.uv1=Wn.getInterpolatedAttribute(r,o,c,l,h,new ht)),a&&(u.normal=Wn.getInterpolatedAttribute(a,o,c,l,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new W,materialIndex:0};Wn.getNormal(oa,la,ca,f.normal),u.face=f,u.barycoord=h}return u}const lr=new Ot,Ld=new Ot,Pd=new Ot,_m=new Ot,Id=new ft,fa=new W,zo=new Mi,Dd=new ft,$o=new Ur;class xm extends ti{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=od,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(s),e.ray.intersectsSphere(zo)!==!1&&(Dd.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Dd),!(this.boundingBox!==null&&$o.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$o)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===od?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,e),Pd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(lr.copy(t),t.set(0,0,0,0)):(lr.set(t.x,t.y,t.z,1),t.set(0,0,0)),lr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Pd.getComponent(r);if(a!==0){const o=Ld.getComponent(r);Id.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(_m.copy(lr).applyMatrix4(Id),a)}}return t.isVector4&&(t.w=lr.w),t.applyMatrix4(this.bindMatrixInverse)}}class mh extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hc extends mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=on,u=on,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nd=new ft,vm=new ft;class fc{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:vm;Nd.multiplyMatrices(o,t[r]),Nd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new fc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new hc(t,e,e,jn,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new mh),this.bones.push(a),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Xa extends qn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new ft,Fd=new ft,pa=[],Ud=new ni,Mm=new ft,cr=new ti,dr=new Mi;class ym extends ti{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Ud.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ud)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),dr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Fd.multiplyMatrices(n,Ts),cr.matrixWorld=Fd,cr.raycast(e,pa);for(let a=0,o=pa.length;a<o;a++){const c=pa[a];c.instanceId=r,c.object=this,t.push(c)}pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(s*this.count),s,this.count,tc,Xn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new Mi,Sm=new ht(.5,.5),ma=new W;class Ir{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],_=r[8],y=r[9],m=r[10],g=r[11],S=r[12],P=r[13],T=r[14],C=r[15];if(s[0].setComponents(l-a,p-u,g-_,C-S).normalize(),s[1].setComponents(l+a,p+u,g+_,C+S).normalize(),s[2].setComponents(l+o,p+h,g+y,C+P).normalize(),s[3].setComponents(l-o,p-h,g-y,C-P).normalize(),n)s[4].setComponents(c,f,m,T).normalize(),s[5].setComponents(l-c,p-f,g-m,C-T).normalize();else if(s[4].setComponents(l-c,p-f,g-m,C-T).normalize(),t===Qn)s[5].setComponents(l+c,p+f,g+m,C+T).normalize();else if(t===Lr)s[5].setComponents(c,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=Sm.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Od=new ft;class pc{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ir),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ir),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new pc().copy(this)}}class mc extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qa=new W,Ka=new W,kd=new ft,ur=new Ur,ga=new Mi,Ho=new W,Bd=new W;class gc extends Xt{constructor(e=new gn,t=new mc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qa.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Ka);e.setAttribute("lineDistance",new Ft(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;kd.copy(s).invert(),ur.copy(e.ray).applyMatrix4(kd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=l){const g=u.getX(y),S=u.getX(y+1),P=_a(this,e,ur,c,g,S,y);P&&t.push(P)}if(this.isLineLoop){const y=u.getX(_-1),m=u.getX(p),g=_a(this,e,ur,c,y,m,_-1);g&&t.push(g)}}else{const p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let y=p,m=_-1;y<m;y+=l){const g=_a(this,e,ur,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){const y=_a(this,e,ur,c,_-1,p,_-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _a(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(qa.fromBufferAttribute(o,s),Ka.fromBufferAttribute(o,r),t.distanceSqToSegment(qa,Ka,Ho,Bd)>n)return;Ho.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ho);if(!(l<e.near||l>e.far))return{distance:l,point:Bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zd=new W,$d=new W;class gh extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zd.fromBufferAttribute(t,s),$d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zd.distanceTo($d);e.setAttribute("lineDistance",new Ft(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bm extends gc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class _h extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hd=new ft,Hl=new Ur,xa=new Mi,va=new W;class Em extends Xt{constructor(e=new gn,t=new _h){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Hd.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(Hd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=f,y=p;_<y;_++){const m=l.getX(_);va.fromBufferAttribute(h,m),Gd(va,m,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,y=p;_<y;_++)va.fromBufferAttribute(h,_),Gd(va,_,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gd(i,e,t,n,s,r,a){const o=Hl.distanceSqToPoint(i);if(o<t){const c=new W;Hl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class xh extends mn{constructor(e=[],t=Ws,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ys extends mn{constructor(e,t,n=_i,s,r,a,o=on,c=on,l,u=Ji,h=1){if(u!==Ji&&u!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vh extends Ys{constructor(e,t=_i,n=Ws,s,r,a=on,o=on,c,l=Ji){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Mh extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Or extends gn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function _(y,m,g,S,P,T,C,E,v,A,B){const U=T/v,$=C/A,G=T/2,Q=C/2,O=E/2,ie=v+1,H=A+1;let J=0,he=0;const K=new W;for(let se=0;se<H;se++){const le=se*$-Q;for(let Ee=0;Ee<ie;Ee++){const Be=Ee*U-G;K[y]=Be*S,K[m]=le*P,K[g]=O,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=E>0?1:-1,u.push(K.x,K.y,K.z),h.push(Ee/v),h.push(1-se/A),J+=1}}for(let se=0;se<A;se++)for(let le=0;le<v;le++){const Ee=f+le+ie*se,Be=f+le+ie*(se+1),ee=f+(le+1)+ie*(se+1),Re=f+(le+1)+ie*se;c.push(Ee,Be,Re),c.push(Be,ee,Re),he+=6}o.addGroup(p,he,B),p+=he,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class yh extends gn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,_=n*2+r,y=s+1,m=new W,g=new W;for(let S=0;S<=_;S++){let P=0,T=0,C=0,E=0;if(S<=n){const B=S/n,U=B*Math.PI/2;T=-u-e*Math.cos(U),C=e*Math.sin(U),E=-e*Math.cos(U),P=B*h}else if(S<=n+r){const B=(S-n)/r;T=-u+B*t,C=e,E=0,P=h+B*f}else{const B=(S-n-r)/n,U=B*Math.PI/2;T=u+e*Math.sin(U),C=e*Math.cos(U),E=e*Math.sin(U),P=h+f+B*h}const v=Math.max(0,Math.min(1,P/p));let A=0;S===0?A=.5/s:S===_&&(A=-.5/s);for(let B=0;B<=s;B++){const U=B/s,$=U*Math.PI*2,G=Math.sin($),Q=Math.cos($);g.x=-C*Q,g.y=T,g.z=C*G,o.push(g.x,g.y,g.z),m.set(-C*Q,E,C*G),m.normalize(),c.push(m.x,m.y,m.z),l.push(U+A,v)}if(S>0){const B=(S-1)*y;for(let U=0;U<s;U++){const $=B+U,G=B+U+1,Q=S*y+U,O=S*y+U+1;a.push($,G,Q),a.push(G,O,Q)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class _c extends gn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let _=0;const y=[],m=n/2;let g=0;S(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function S(){const T=new W,C=new W;let E=0;const v=(t-e)/n;for(let A=0;A<=r;A++){const B=[],U=A/r,$=U*(t-e)+e;for(let G=0;G<=s;G++){const Q=G/s,O=Q*c+o,ie=Math.sin(O),H=Math.cos(O);C.x=$*ie,C.y=-U*n+m,C.z=$*H,h.push(C.x,C.y,C.z),T.set(ie,v,H).normalize(),f.push(T.x,T.y,T.z),p.push(Q,1-U),B.push(_++)}y.push(B)}for(let A=0;A<s;A++)for(let B=0;B<r;B++){const U=y[B][A],$=y[B+1][A],G=y[B+1][A+1],Q=y[B][A+1];(e>0||B!==0)&&(u.push(U,$,Q),E+=3),(t>0||B!==r-1)&&(u.push($,G,Q),E+=3)}l.addGroup(g,E,0),g+=E}function P(T){const C=_,E=new ht,v=new W;let A=0;const B=T===!0?e:t,U=T===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*U,0),f.push(0,U,0),p.push(.5,.5),_++;const $=_;for(let G=0;G<=s;G++){const O=G/s*c+o,ie=Math.cos(O),H=Math.sin(O);v.x=B*H,v.y=m*U,v.z=B*ie,h.push(v.x,v.y,v.z),f.push(0,U,0),E.x=ie*.5+.5,E.y=H*.5*U+.5,p.push(E.x,E.y),_++}for(let G=0;G<s;G++){const Q=C+G,O=$+G;T===!0?u.push(O,O+1,Q):u.push(O+1,O,Q),A+=3}l.addGroup(g,A,T===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sh extends _c{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Sh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Ma=new W,ya=new W,Go=new W,Sa=new Wn;class Fy extends gn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos($s*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,p=[];for(let _=0;_<c;_+=3){a?(l[0]=a.getX(_),l[1]=a.getX(_+1),l[2]=a.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:y,b:m,c:g}=Sa;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Sa.getNormal(Go),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const P=(S+1)%3,T=h[S],C=h[P],E=Sa[u[S]],v=Sa[u[P]],A=`${T}_${C}`,B=`${C}_${T}`,U=f.get(B);U?(Go.dot(U.normal)<=r&&(p.push(E.x,E.y,E.z),p.push(v.x,v.y,v.z)),f.set(B,null)):f.has(A)||f.set(A,{index0:l[S],index1:l[P],normal:Go.clone()})}}for(const _ of f.values())if(_){const{index0:y,index1:m}=_;Ma.fromBufferAttribute(o,y),ya.fromBufferAttribute(o,m),p.push(Ma.x,Ma.y,Ma.z),p.push(ya.x,ya.y,ya.z)}this.setAttribute("position",new Ft(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class bh extends gn{constructor(e=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,h=new W,f=new ht,p=new W,_=new W,y=new W;let m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(_)}for(let S=0;S<=t;S++){const P=n+S*u*s,T=Math.sin(P),C=Math.cos(P);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*T,h.y=e[E].y,h.z=e[E].x*C,a.push(h.x,h.y,h.z),f.x=S/t,f.y=E/(e.length-1),o.push(f.x,f.y);const v=c[3*E+0]*T,A=c[3*E+1],B=c[3*E+0]*C;l.push(v,A,B)}}for(let S=0;S<t;S++)for(let P=0;P<e.length-1;P++){const T=P+S*e.length,C=T,E=T+e.length,v=T+e.length+1,A=T+1;r.push(C,E,A),r.push(v,A,E)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bh(e.points,e.segments,e.phiStart,e.phiLength)}}class eo extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],_=[],y=[],m=[];for(let g=0;g<u;g++){const S=g*f-a;for(let P=0;P<l;P++){const T=P*h-r;_.push(T,-S,0),y.push(0,0,1),m.push(P/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<o;S++){const P=S+l*g,T=S+l*(g+1),C=S+1+l*(g+1),E=S+1+l*g;p.push(P,T,E),p.push(T,C,E)}this.setIndex(p),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eh extends gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new W,f=new W,p=[],_=[],y=[],m=[];for(let g=0;g<=n;g++){const S=[],P=g/n,T=a+P*o,C=e*Math.cos(T),E=Math.sqrt(e*e-C*C);let v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const B=A/t,U=s+B*r;h.x=-E*Math.cos(U),h.y=C,h.z=E*Math.sin(U),_.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(B+v,1-P),S.push(l++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const P=u[g][S+1],T=u[g][S],C=u[g+1][S],E=u[g+1][S+1];(g!==0||a>0)&&p.push(P,T,E),(g!==n-1||c<Math.PI)&&p.push(T,C,E)}this.setIndex(p),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Th extends gn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],h=[],f=new W,p=new W,_=new W;for(let y=0;y<=n;y++){const m=a+y/n*o;for(let g=0;g<=s;g++){const S=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),_.subVectors(p,f).normalize(),u.push(_.x,_.y,_.z),h.push(g/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){const g=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,P=(s+1)*(y-1)+m,T=(s+1)*y+m;c.push(g,S,T),c.push(S,P,T)}this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Vd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){const e={};for(let t=0;t<i.length;t++){const n=Zs(i[t]);for(const s in n)e[s]=n[s]}return e}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const wm={clone:Zs,merge:An};var Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cm extends ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xc extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ii extends xc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lm extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pm extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Im(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Dm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Js{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Nm extends Js{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:r=e,o=2*t-n;break;case ud:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dd:a=e,c=2*n-t;break;case ud:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,g=-f*m+2*f*y-f*_,S=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*_+1,P=(-1-p)*m+(1.5+p)*y+.5*_,T=p*m-p*y;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+S*a[l+C]+P*a[c+C]+T*a[h+C];return r}}class Fm extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}}class Um extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Om extends Js{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const _=(n-t)/(s-t),y=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*_;return r}const f=o*2,p=e-1;for(let _=0;_!==o;++_){const y=a[l+_],m=a[c+_],g=p*f+_*2,S=h[g],P=h[g+1],T=e*f+_*2,C=u[T],E=u[T+1],v=Bm(n,t,S,C,s);r[_]=Ah(v,y,P,E,m)}return r}}function Ah(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function km(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Ah(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=km(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class si{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vr(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Om(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break;case ld:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vr(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vr(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ap(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,f=h-n,p=h+n;for(let _=0;_!==n;++_){const y=t[h+_];if(y!==t[f+_]||y!==t[p+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Cr;class js extends si{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Rr;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Rh extends si{constructor(e,t,n,s){super(e,t,n,s)}}Rh.prototype.ValueTypeName="color";class Dr extends si{constructor(e,t,n,s){super(e,t,n,s)}}Dr.prototype.ValueTypeName="number";class zm extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let u=l+o;l!==u;l+=4)Di.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Nr extends si{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zm(this.times,this.values,this.getValueSize(),e)}}Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends si{constructor(e,t,n){super(e,t,n)}}Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Rr;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ya extends si{constructor(e,t,n,s){super(e,t,n,s)}}Ya.prototype.ValueTypeName="vector";class $m{constructor(e="",t=-1,n=[],s=gp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(si.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=Im(c);c=Wd(c,1,u),l=Wd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Dr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Hm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return Ya;case"color":return Rh;case"quaternion":return Nr;case"bool":case"boolean":return js;case"string":return Qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Hm(i.type);if(i.times===void 0){const n=[],s=[];Dm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),vr(i.settings)&&(t.settings={inTangents:Xi(i.settings.inTangents,Float32Array),outTangents:Xi(i.settings.outTangents,Float32Array)}),t}const Li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Vm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const p=l[h],_=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Wm=new Vm;class er{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}er.DEFAULT_MATERIAL_NAME="__DEFAULT";const wi={};class Xm extends Error{constructor(e,t){super(e),this.response=t}}class Ch extends er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:s});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=wi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let y=0;const m=new ReadableStream({start(g){S();function S(){h.read().then(({done:P,value:T})=>{if(P)g.close();else{y+=T.byteLength;const C=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:p});for(let E=0,v=u.length;E<v;E++){const A=u[E];A.onProgress&&A.onProgress(C)}g.enqueue(T),S()}},P=>{g.error(P)})}}});return new Response(m)}else throw new Xm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(_=>p.decode(_))}}}).then(l=>{Li.add(`file:${e}`,l);const u=wi[e];delete wi[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=wi[e];if(u===void 0)throw this.manager.itemError(e),l;delete wi[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=new WeakMap;class qm extends er{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ws.get(a);h===void 0&&(h=[],ws.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Pr("img");function c(){u(),t&&t(this);const h=ws.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}ws.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Li.remove(`image:${e}`);const f=ws.get(this)||[];for(let p=0;p<f.length;p++){const _=f[p];_.onError&&_.onError(h)}ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Km extends er{constructor(e){super(e)}load(e,t,n,s){const r=new mn,a=new qm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class kr extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Uy extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Vo=new ft,Yd=new W,Zd=new W;class vc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ba=new W,Ea=new Di,oi=new W;class Lh extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,Ea,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ea,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ba,Ea,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ea,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new W,Jd=new ht,jd=new ht;class Un extends Lh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,jd),t.subVectors(jd,Jd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ym extends vc{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Zm extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ym}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Jm extends vc{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}}class jm extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Mc extends Lh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qm extends vc{constructor(){super(new Mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eg extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Qm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Oy extends kr{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class Er{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Wo=new WeakMap;class tg extends er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Wo.has(a)===!0?(s&&s(Wo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wo.set(c,l),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const As=-90,Rs=1;class Gl extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(As,Rs,e,t);s.layers=this.layers,this.add(s);const r=new Un(As,Rs,e,t);r.layers=this.layers,this.add(r);const a=new Un(As,Rs,e,t);a.layers=this.layers,this.add(a);const o=new Un(As,Rs,e,t);o.layers=this.layers,this.add(o);const c=new Un(As,Rs,e,t);c.layers=this.layers,this.add(c);const l=new Un(As,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ng extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const yc="\\[\\]\\.:\\/",ig=new RegExp("["+yc+"]","g"),Sc="[^"+yc+"]",sg="[^"+yc.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),cg=new RegExp("^"+rg+ag+og+lg+"$"),dg=["material","materials","bones","map"];class ug{constructor(e,t,n){const s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Nt{constructor(e,t,n){this.path=t,this.parsedPath=n||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Nt.Composite(e,t,n):new Nt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){const t=cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=ug;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Qd=new ft;class ky{constructor(e,t,n=0,s=1/0){this.ray=new Ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(e,t=!0,n=[]){return Vl(e,this,n,t),n.sort(eu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vl(e[s],this,n,t);return n.sort(eu),n}}function eu(i,e){return i.distance-e.distance}function Vl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Vl(r[a],e,t,!0)}}class By{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class zy{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const tu=new W,Ta=new W,Cs=new W,Ls=new W,Xo=new W,hg=new W,fg=new W;class $y{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){tu.subVectors(e,this.start),Ta.subVectors(this.end,this.start);const n=Ta.dot(Ta);if(n===0)return 0;let r=Ta.dot(tu)/n;return t&&(r=at(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=hg,n=fg){const s=10000000000000001e-32;let r,a;const o=this.start,c=e.start,l=this.end,u=e.end;Cs.subVectors(l,o),Ls.subVectors(u,c),Xo.subVectors(o,c);const h=Cs.dot(Cs),f=Ls.dot(Ls),p=Ls.dot(Xo);if(h<=s&&f<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(h<=s)r=0,a=p/f,a=at(a,0,1);else{const _=Cs.dot(Xo);if(f<=s)a=0,r=at(-_/h,0,1);else{const y=Cs.dot(Ls),m=h*f-y*y;m!==0?r=at((y*p-_*f)/m,0,1):r=0,a=(y*r+p)/f,a<0?(a=0,r=at(-_/h,0,1)):a>1&&(a=1,r=at((y-_)/h,0,1))}}return t.copy(o).addScaledVector(Cs,r),n.copy(c).addScaledVector(Ls,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Hy extends gh{constructor(e=10,t=10,n=4473924,s=8947848){n=new nt(n),s=new nt(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let f=0,p=0,_=-o;f<=t;f++,_+=a){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const y=f===r?n:s;y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3}const u=new gn;u.setAttribute("position",new Ft(c,3)),u.setAttribute("color",new Ft(l,3));const h=new mc({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Gy extends Qi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function nu(i,e,t,n){const s=pg(n);switch(t){case ih:return i*e;case tc:return i*e/s.components*s.byteLength;case nc:return i*e/s.components*s.byteLength;case cs:return i*e*2/s.components*s.byteLength;case ic:return i*e*2/s.components*s.byteLength;case sh:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case sc:return i*e*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case dl:case hl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:case _l:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case Ha:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Fl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(i){switch(i){case On:case Qu:return{byteLength:1,components:1};case Ar:case eh:case xi:return{byteLength:2,components:1};case Ql:case ec:return{byteLength:2,components:4};case _i:case jl:case Xn:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ph(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mg(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<h.length;p++){const _=h[f],y=h[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){const y=h[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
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
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,b_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,D_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,U_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,B_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,H_=`#define TOON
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
}`,G_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:gg,alphahash_pars_fragment:_g,alphamap_fragment:xg,alphamap_pars_fragment:vg,alphatest_fragment:Mg,alphatest_pars_fragment:yg,aomap_fragment:Sg,aomap_pars_fragment:bg,batching_pars_vertex:Eg,batching_vertex:Tg,begin_vertex:wg,beginnormal_vertex:Ag,bsdfs:Rg,iridescence_fragment:Cg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ng,color_fragment:Fg,color_pars_fragment:Ug,color_pars_vertex:Og,color_vertex:kg,common:Bg,defaultnormal_vertex:zg,displacementmap_pars_vertex:$g,displacementmap_vertex:Hg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:o0,envmap_vertex:Jg,fog_vertex:jg,fog_pars_vertex:Qg,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:d0,lights_phong_pars_fragment:u0,lights_physical_fragment:h0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:_0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:y0,map_fragment:S0,map_pars_fragment:b0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:A0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:L0,morphtarget_pars_vertex:P0,morphtarget_vertex:I0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:U0,normal_vertex:O0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:H0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:K0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:e_,skinbase_vertex:t_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:s_,specularmap_fragment:r_,specularmap_pars_fragment:a_,tonemapping_fragment:o_,tonemapping_pars_fragment:l_,transmission_fragment:c_,transmission_pars_fragment:d_,uv_pars_fragment:u_,uv_pars_vertex:h_,uv_vertex:f_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:__,backgroundCube_frag:x_,cube_vert:v_,cube_frag:M_,depth_vert:y_,depth_frag:S_,distance_vert:b_,distance_frag:E_,equirect_vert:T_,equirect_frag:w_,linedashed_vert:A_,linedashed_frag:R_,meshbasic_vert:C_,meshbasic_frag:L_,meshlambert_vert:P_,meshlambert_frag:I_,meshmatcap_vert:D_,meshmatcap_frag:N_,meshnormal_vert:F_,meshnormal_frag:U_,meshphong_vert:O_,meshphong_frag:k_,meshphysical_vert:B_,meshphysical_frag:z_,meshtoon_vert:$_,meshtoon_frag:H_,points_vert:G_,points_frag:V_,shadow_vert:W_,shadow_frag:X_,sprite_vert:q_,sprite_frag:K_},ke={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},hi={basic:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:An([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:An([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new nt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:An([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:An([ke.points,ke.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:An([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:An([ke.common,ke.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:An([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:An([ke.sprite,ke.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:An([ke.common,ke.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:An([ke.lights,ke.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};hi.physical={uniforms:An([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const wa={r:0,b:0,g:0},Y_=new ft,Ih=new ct;Ih.set(-1,0,0,0,1,0,0,0,1);function Z_(i,e,t,n,s,r){const a=new nt(0);let o=s===!0?0:1,c,l,u=null,h=0,f=null;function p(S){let P=S.isScene===!0?S.background:null;if(P&&P.isTexture){const T=S.backgroundBlurriness>0;P=e.get(P,T)}return P}function _(S){let P=!1;const T=p(S);T===null?m(a,o):T&&T.isColor&&(m(T,1),P=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,P){const T=p(P);T&&T.isCubeTexture?(l===void 0&&(l=new ti(new Or(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:Zs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=T,l.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(P.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ih),l.material.toneMapped=St.getTransfer(T.colorSpace)!==Dt,(u!==T||h!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ti(new eo(2,2),new ds({name:"BackgroundMaterial",uniforms:Zs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=St.getTransfer(T.colorSpace)!==Dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,P){S.getRGB(wa,wh(i)),t.buffers.color.setClear(wa.r,wa.g,wa.b,P,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,P=1){a.set(S),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:_,addToRenderList:y,dispose:g}}function J_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o($,G,Q,O,ie){let H=!1;const J=h($,O,Q,G);r!==J&&(r=J,l(r.object)),H=p($,O,Q,ie),H&&_($,O,Q,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,T($,G,Q,O),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function c(){return i.createVertexArray()}function l($){return i.bindVertexArray($)}function u($){return i.deleteVertexArray($)}function h($,G,Q,O){const ie=O.wireframe===!0;let H=n[G.id];H===void 0&&(H={},n[G.id]=H);const J=$.isInstancedMesh===!0?$.id:0;let he=H[J];he===void 0&&(he={},H[J]=he);let K=he[Q.id];K===void 0&&(K={},he[Q.id]=K);let se=K[ie];return se===void 0&&(se=f(c()),K[ie]=se),se}function f($){const G=[],Q=[],O=[];for(let ie=0;ie<t;ie++)G[ie]=0,Q[ie]=0,O[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Q,attributeDivisors:O,object:$,attributes:{},index:null}}function p($,G,Q,O){const ie=r.attributes,H=G.attributes;let J=0;const he=Q.getAttributes();for(const K in he)if(he[K].location>=0){const le=ie[K];let Ee=H[K];if(Ee===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(Ee=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(Ee=$.instanceColor)),le===void 0||le.attribute!==Ee||Ee&&le.data!==Ee.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function _($,G,Q,O){const ie={},H=G.attributes;let J=0;const he=Q.getAttributes();for(const K in he)if(he[K].location>=0){let le=H[K];le===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(le=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(le=$.instanceColor));const Ee={};Ee.attribute=le,le&&le.data&&(Ee.data=le.data),ie[K]=Ee,J++}r.attributes=ie,r.attributesNum=J,r.index=O}function y(){const $=r.newAttributes;for(let G=0,Q=$.length;G<Q;G++)$[G]=0}function m($){g($,0)}function g($,G){const Q=r.newAttributes,O=r.enabledAttributes,ie=r.attributeDivisors;Q[$]=1,O[$]===0&&(i.enableVertexAttribArray($),O[$]=1),ie[$]!==G&&(i.vertexAttribDivisor($,G),ie[$]=G)}function S(){const $=r.newAttributes,G=r.enabledAttributes;for(let Q=0,O=G.length;Q<O;Q++)G[Q]!==$[Q]&&(i.disableVertexAttribArray(Q),G[Q]=0)}function P($,G,Q,O,ie,H,J){J===!0?i.vertexAttribIPointer($,G,Q,ie,H):i.vertexAttribPointer($,G,Q,O,ie,H)}function T($,G,Q,O){y();const ie=O.attributes,H=Q.getAttributes(),J=G.defaultAttributeValues;for(const he in H){const K=H[he];if(K.location>=0){let se=ie[he];if(se===void 0&&(he==="instanceMatrix"&&$.instanceMatrix&&(se=$.instanceMatrix),he==="instanceColor"&&$.instanceColor&&(se=$.instanceColor)),se!==void 0){const le=se.normalized,Ee=se.itemSize,Be=e.get(se);if(Be===void 0)continue;const ee=Be.buffer,Re=Be.type,De=Be.bytesPerElement,Ge=Re===i.INT||Re===i.UNSIGNED_INT||se.gpuType===jl;if(se.isInterleavedBufferAttribute){const Te=se.data,je=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Pt=se.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<K.locationSize;$e++)g(K.location+$e,Te.meshPerAttribute);$.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<K.locationSize;$e++)m(K.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let $e=0;$e<K.locationSize;$e++)P(K.location+$e,Ee/K.locationSize,Re,le,je*De,(Pt+Ee/K.locationSize*$e)*De,Ge)}else{if(se.isInstancedBufferAttribute){for(let Te=0;Te<K.locationSize;Te++)g(K.location+Te,se.meshPerAttribute);$.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<K.locationSize;Te++)m(K.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Te=0;Te<K.locationSize;Te++)P(K.location+Te,Ee/K.locationSize,Re,le,Ee*De,Ee/K.locationSize*Te*De,Ge)}}else if(J!==void 0){const le=J[he];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(K.location,le);break;case 3:i.vertexAttrib3fv(K.location,le);break;case 4:i.vertexAttrib4fv(K.location,le);break;default:i.vertexAttrib1fv(K.location,le)}}}}S()}function C(){B();for(const $ in n){const G=n[$];for(const Q in G){const O=G[Q];for(const ie in O){const H=O[ie];for(const J in H)u(H[J].object),delete H[J];delete O[ie]}}delete n[$]}}function E($){if(n[$.id]===void 0)return;const G=n[$.id];for(const Q in G){const O=G[Q];for(const ie in O){const H=O[ie];for(const J in H)u(H[J].object),delete H[J];delete O[ie]}}delete n[$.id]}function v($){for(const G in n){const Q=n[G];for(const O in Q){const ie=Q[O];if(ie[$.id]===void 0)continue;const H=ie[$.id];for(const J in H)u(H[J].object),delete H[J];delete ie[$.id]}}}function A($){for(const G in n){const Q=n[G],O=$.isInstancedMesh===!0?$.id:0,ie=Q[O];if(ie!==void 0){for(const H in ie){const J=ie[H];for(const he in J)u(J[he].object),delete J[he];delete ie[H]}delete Q[O],Object.keys(Q).length===0&&delete n[G]}}}function B(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function j_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==jn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const A=v===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==On&&v!==Xn&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:T,maxSamples:C,samples:E}}function ex(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Wi,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{const S=r?0:n,P=S*4;let T=g.clippingState||null;c.value=T,T=u(_,f,P,p);for(let C=0;C!==P;++C)T[C]=t[C];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,_){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=c.value,_!==!0||m===null){const g=p+y*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,T=p;P!==y;++P,T+=4)a.copy(h[P]).applyMatrix4(S,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}class bc extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new ds({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Bs});r.uniforms.tEquirect.value=t;const a=new ti(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Mn),new Gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const iu=256,tx=3,nx=20,Dh=256,Nh=16,ix=3,sx=new W,rx=new nt;class Za{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gl(1,10,null),this._boxMesh=new ti(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=sx}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(rx));const m=new Gl(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=_,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(iu,uh(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===wr?this._setSize(e.image.length===0?iu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=su(e,!1,!1),n=Math.log2(e)-tx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=su(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ru()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nh);for(let a=0;a<=n;a++){const o=Za.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Dh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function su(i,e,t){return new bc(i,{minFilter:mi,generateMipmaps:e,type:xi,colorSpace:kn,depthBuffer:t})}function Br(i,e,t){return new ds({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:In,blending:Bs,depthTest:!1,depthWrite:!1})}function ax(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dh}u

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
	`)}function ox(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nh}},`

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
	`)}function lx(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function ru(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function au(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===go||p===_o)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const y=new bc(_.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,_=p===go||p===_o,y=p===Ws||p===wr;if(_||y){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Za(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return _&&S&&S.height>0||y&&S&&c(S)?(n===null&&(n=new Za(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===go?f.mapping=Ws:p===_o&&(f.mapping=wr),f}function c(f){let p=0;const _=6;for(let y=0;y<_;y++)f[y]!==void 0&&p++;return p===_}function l(f){const p=f.target;p.removeEventListener("dispose",l);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function dx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(_){const y=_.attributes;for(const m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(_){const y=_.index,m=_.attributes.position;let g=0;if(m===void 0)return;const S=y!==null?y.array.length:m.array.length/3-1,P=m.count>=65535?ph:fh,T=new P(Math.ceil(S/3)*6,1),C=T.array;if(y!==null){const v=y.array;g=y.version;for(let A=0,B=0;A<S;A+=3){const U=v[A+0],$=v[A+1],G=v[A+2];C[B++]=U,C[B++]=$,C[B++]=$,C[B++]=G,C[B++]=G,C[B++]=U}}else{g=m.version;for(let v=0,A=0;v<S;v+=3){const B=v+0,U=v+1,$=v+2;C[A++]=B,C[A++]=U,C[A++]=U,C[A++]=$,C[A++]=$,C[A++]=B}}T.version=g;const E=r.get(_);E&&e.remove(E),r.set(_,T)}function f(_){const y=r.get(_);if(y){const m=_.index;m!==null&&y.version<m.version&&h(_)}else h(_);return r.get(_)}function p(){for(const _ in s){const y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function hx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function fx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function px(i,e,t){const n=new WeakMap,s=new Ot;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let B=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let P=0;p===!0&&(P=1),_===!0&&(P=2),y===!0&&(P=3);let T=o.attributes.position.count*P,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const E=new Float32Array(T*C*4*h),v=new cc(E,T,C,h);v.type=Xn,v.needsUpdate=!0;const A=P*4;for(let U=0;U<h;U++){const $=m[U],G=g[U],Q=S[U],O=T*C*4*U;for(let ie=0;ie<$.count;ie++){const H=ie*A;p===!0&&(s.fromBufferAttribute($,ie),E[O+H+0]=s.x,E[O+H+1]=s.y,E[O+H+2]=s.z,E[O+H+3]=0),_===!0&&(s.fromBufferAttribute(G,ie),E[O+H+4]=s.x,E[O+H+5]=s.y,E[O+H+6]=s.z,E[O+H+7]=0),y===!0&&(s.fromBufferAttribute(Q,ie),E[O+H+8]=s.x,E[O+H+9]=s.y,E[O+H+10]=s.z,E[O+H+11]=Q.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new ht(T,C)},n.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const gx={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[qu]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function _x(i,e,t,n,s,r){const a=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new gn;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const h=new Cm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ti(u,h),p=new Mc(-1,1,1,-1,0,1);let _=null,y=null,m=!1,g,S=null,P=[],T=!1;this.setSize=function(C,E){a.setSize(C,E),o!==null&&o.setSize(C,E),c!==null&&c.setSize(C,E);for(let v=0;v<P.length;v++){const A=P[v];A.setSize&&A.setSize(C,E)}},this.setEffects=function(C){P=C,T=P.length>0&&P[0].isRenderPass===!0;const E=a.width,v=a.height;P.length>0&&o===null&&(o=new ei(E,v,{type:xi,depthBuffer:!1,stencilBuffer:!1}),c=new ei(E,v,{type:xi,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&P.some(B=>B.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Ys(E,v),r===!0&&(l.format=Yi,l.type=qs)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let B=0;B<P.length;B++){const U=P[B];U.setSize&&U.setSize(E,v),A&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(C,E){if(m||C.toneMapping===Pi&&P.length===0)return!1;if(S=E,E!==null){const v=E.width,A=E.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return T===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=Pi,!0},this.hasRenderPass=function(){return T},this.end=function(C,E){C.toneMapping=g,m=!0;let v=a,A=o;for(let B=0;B<P.length;B++){const U=P[B];U.enabled!==!1&&(U.render(C,A,v,E),U.needsSwap!==!1&&(v=A,A=A===o?c:o))}if(_!==C.outputColorSpace||y!==C.toneMapping){_=C.outputColorSpace,y=C.toneMapping,h.defines={},St.getTransfer(_)===Dt&&(h.defines.SRGB_TRANSFER="");const B=gx[y];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(S),C.render(f,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Fh=new mn,Uh=new Ys(1,1),Oh=new vh(1),kh=new cc,Bh=new jp,zh=new xh,ou=[],lu=[],cu=new Float32Array(16),du=new Float32Array(9),uu=new Float32Array(4);function tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function to(i,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Sx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),cn(t,n)}}function bx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),cn(t,n)}}function Ex(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),cn(t,n)}}function Tx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function no(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function Dx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=no(Uh):r=Fh,t.setTexture2D(e||r,s)}function Nx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bh,s)}function Fx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=no(Oh):r=zh,t.setTextureCube(e||r,s)}function Ux(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kh,s)}function Ox(i){switch(i){case 5126:return xx;case 35664:return vx;case 35665:return Mx;case 35666:return yx;case 35674:return Sx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return wx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Lx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ux}}function kx(i,e){i.uniform1fv(this.addr,e)}function Bx(i,e){const t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function zx(i,e){const t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){const t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Hx(i,e){const t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gx(i,e){const t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vx(i,e){const t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wx(i,e){i.uniform1iv(this.addr,e)}function Xx(i,e){i.uniform2iv(this.addr,e)}function qx(i,e){i.uniform3iv(this.addr,e)}function Kx(i,e){i.uniform4iv(this.addr,e)}function Yx(i,e){i.uniform1uiv(this.addr,e)}function Zx(i,e){i.uniform2uiv(this.addr,e)}function Jx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function Qx(i,e,t){const n=this.cache,s=e.length,r=to(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=no(Uh):a=Fh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ev(i,e,t){const n=this.cache,s=e.length,r=to(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bh,r[a])}function tv(i,e,t){const n=this.cache,s=e.length,r=to(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=no(Oh):a=zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nv(i,e,t){const n=this.cache,s=e.length,r=to(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kh,r[a])}function iv(i){switch(i){case 5126:return kx;case 35664:return Bx;case 35665:return zx;case 35666:return $x;case 35674:return Hx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Kx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}class sv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}}class rv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}}class av{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function hu(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){const n=i.name,s=n.length;for(qo.lastIndex=0;;){const r=qo.exec(n),a=qo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hu(t,l===void 0?new sv(o,i,e):new rv(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new av(o),hu(t,h)),t=h}}}class Oa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ov(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function fu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const lv=37297;let cv=0;function dv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const pu=new ct;function uv(i){St._getMatrix(pu,St.workingColorSpace,i);const e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Va:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dv(i.getShaderSource(e),o)}else return r}function hv(i,e){const t=uv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fv={[Vu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[qu]:"ACESFilmic",[Yu]:"AgX",[Zu]:"Neutral",[Ku]:"Custom"};function pv(i,e){const t=fv[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Aa=new W;function mv(){St.getLuminanceCoefficients(Aa);const i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function _v(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function gu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(vv,Mv)}function Mv(i,e){const t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wl(t)}const yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(yv,Sv)}function Sv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const bv={[Pa]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Ev(i){return bv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tv={[wr]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Av={[Gu]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function Rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Av[i.combine]||"ENVMAP_BLENDING_NONE"}function Cv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Ev(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wv(t),h=Rv(t),f=gv(t),p=_v(r),_=s.createProgram();let y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(y=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?_t.tonemapping_pars_fragment:"",t.toneMapping!==Pi?pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=Wl(a),a=gu(a,t),a=_u(a,t),o=Wl(o),o=gu(o,t),o=_u(o,t),a=xu(a),o=xu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=g+y+a,P=g+m+o,T=fu(s,s.VERTEX_SHADER,S),C=fu(s,s.FRAGMENT_SHADER,P);s.attachShader(_,T),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(U){if(i.debug.checkShaderErrors){const $=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(T)||"",Q=s.getShaderInfoLog(C)||"",O=$.trim(),ie=G.trim(),H=Q.trim();let J=!0,he=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,C);else{const K=mu(s,T,"vertex"),se=mu(s,C,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+K+`
`+se)}else O!==""?Ke("WebGLProgram: Program Info Log:",O):(ie===""||H==="")&&(he=!1);he&&(U.diagnostics={runnable:J,programLog:O,vertexShader:{log:ie,prefix:y},fragmentShader:{log:H,prefix:m}})}s.deleteShader(T),s.deleteShader(C),v=new Oa(s,_),A=xv(s,_)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(_,lv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=C,this}let Lv=0;class Pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Iv(e),t.set(e,n)),n}}class Iv{constructor(e){this.id=Lv++,this.code=e,this.usedTimes=0}}function Dv(i){return i===cs||i===Ha||i===Ga}function Nv(i,e,t,n,s,r){const a=new dc,o=new Pv,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function _(v,A,B,U,$,G){const Q=U.fog,O=$.geometry,ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=e.get(v.envMap||ie,H),he=f[v.type];let K=n.precision;v.precision!==null&&(K=n.getMaxPrecision(v.precision),K!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=se!==void 0?se.length:0;let Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let Be,ee,Re,De;if(he){const Ne=hi[he];Be=Ne.vertexShader,ee=Ne.fragmentShader}else{Be=v.vertexShader,ee=v.fragmentShader;const Ne=o.getVertexShaderStage(v),wt=o.getFragmentShaderStage(v);o.update(v,Ne,wt),Re=Ne.id,De=wt.id}const Ge=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),je=$.isInstancedMesh===!0,Pt=$.isBatchedMesh===!0,$e=!!v.map,Ye=!!v.matcap,ot=!!J,tt=ot&&J.isPMREMTexture===!0,zt=!!v.aoMap,Rt=!!v.lightMap,Vt=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,dn=!!v.displacementMap,qt=!!v.emissiveMap,Cn=!!v.metalnessMap,Tn=!!v.roughnessMap,Jt=v.anisotropy>0,V=v.clearcoat>0,un=v.diffuseRoughness>0,kt=v.dispersion>0,xt=v.retroreflectivity>0,Fe=v.iridescence>0,Ht=v.sheen>0,Je=v.transmission>0,et=Jt&&!!v.anisotropyMap,F=V&&!!v.clearcoatMap,b=V&&!!v.clearcoatNormalMap,Z=V&&!!v.clearcoatRoughnessMap,ve=un&&!!v.diffuseRoughnessMap,fe=Fe&&!!v.iridescenceMap,Se=Fe&&!!v.iridescenceThicknessMap,Le=Ht&&!!v.sheenColorMap,ce=Ht&&!!v.sheenRoughnessMap,ue=!!v.specularMap,be=!!v.specularColorMap,k=!!v.specularIntensityMap,de=Je&&!!v.transmissionMap,oe=Je&&!!v.thicknessMap,we=!!v.gradientMap,ye=!!v.alphaMap,Ae=v.alphaTest>0,Xe=!!v.alphaHash,lt=!!v.extensions;let Me=Pi;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Ze=tt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,dt={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:Be,fragmentShader:ee,defines:v.defines,customVertexShaderID:Re,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Pt,batchingColor:Pt&&$._colorsTexture!==null,instancing:je,instancingColor:je&&$.instanceColor!==null,instancingMorph:je&&$.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$e,matcap:Ye,envMap:ot,envMapMode:ot&&J.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ze.length-1:null,envMapSize:tt?Ze[0].width:null,aoMap:zt,lightMap:Rt,bumpMap:Vt,normalMap:It,displacementMap:dn,emissiveMap:qt,normalMapObjectSpace:It&&v.normalMapType===vp,normalMapTangentSpace:It&&v.normalMapType===$l,packedNormalMap:It&&v.normalMapType===$l&&Dv(v.normalMap.format),metalnessMap:Cn,roughnessMap:Tn,anisotropy:Jt,anisotropyMap:et,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:un,diffuseRoughnessMap:ve,dispersion:kt,retroreflection:xt,iridescence:Fe,iridescenceMap:fe,iridescenceThicknessMap:Se,sheen:Ht,sheenColorMap:Le,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:be,specularIntensityMap:k,transmission:Je,transmissionMap:de,thicknessMap:oe,gradientMap:we,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ae,alphaHash:Xe,combine:v.combine,mapUv:$e&&p(v.map.channel),aoMapUv:zt&&p(v.aoMap.channel),lightMapUv:Rt&&p(v.lightMap.channel),bumpMapUv:Vt&&p(v.bumpMap.channel),normalMapUv:It&&p(v.normalMap.channel),displacementMapUv:dn&&p(v.displacementMap.channel),emissiveMapUv:qt&&p(v.emissiveMap.channel),metalnessMapUv:Cn&&p(v.metalnessMap.channel),roughnessMapUv:Tn&&p(v.roughnessMap.channel),anisotropyMapUv:et&&p(v.anisotropyMap.channel),clearcoatMapUv:F&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&p(v.sheenRoughnessMap.channel),specularMapUv:ue&&p(v.specularMap.channel),specularColorMapUv:be&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:de&&p(v.transmissionMap.channel),thicknessMapUv:oe&&p(v.thicknessMap.channel),alphaMapUv:ye&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(It||Jt),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!O.attributes.uv&&($e||ye),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ee,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:G.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:$e&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Dt,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fi,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:lt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&v.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function y(v){const A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(const B in v.defines)A.push(B),A.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(m(A,v),g(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){const A=f[v.type];let B;if(A){const U=hi[A];B=wm.clone(U.uniforms)}else B=v.uniforms;return B}function P(v,A){let B=u.get(A);return B!==void 0?++B.usedTimes:(B=new Cv(i,A,v,s),l.push(B),u.set(A,B)),B}function T(v){if(--v.usedTimes===0){const A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:E}}function Fv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,_,y,m,g){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:_,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=_,S.materialVariant=a(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=m,S.group=g),e++,S}function c(f,p,_,y,m,g,S){S.reversedDepth===!0&&(m=-m);const P=o(f,p,_,y,m,g);_.transmission>0?n.push(P):_.transparent===!0?s.push(P):t.push(P)}function l(f,p,_,y,m,g){const S=o(f,p,_,y,m,g);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||Uv),n.length>1&&n.sort(p||Mu),s.length>1&&s.sort(p||Mu)}function h(){for(let f=e,p=i.length;f<p;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Ov(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new yu,i.set(n,[a])):s>=r.length?(a=new yu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new nt};break;case"SpotLight":t={position:new W,direction:new W,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Bv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zv=0;function $v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hv(i){const e=new kv,t=Bv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,r=new ft,a=new ft;function o(l){let u=0,h=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let p=0,_=0,y=0,m=0,g=0,S=0,P=0,T=0,C=0,E=0,v=0,A=0,B=0,U=0;l.sort($v);for(let G=0,Q=l.length;G<Q;G++){const O=l[G],ie=O.color,H=O.intensity,J=O.distance;let he=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===cs?he=O.shadow.map.texture:he=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=ie.r*H,h+=ie.g*H,f+=ie.b*H;else if(O.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(O.sh.coefficients[K],H);U++}else if(O.isSunLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const se=O.shadow,le=t.get(O);le.shadowIntensity=se.intensity,le.shadowBias=se.bias,le.shadowNormalBias=se.normalBias,le.shadowRadius=se.radius,le.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[_]=le,n.sunShadowMap[_]=he;const Ee=se.getViewportCount();for(let Be=0;Be<Ee;Be++)n.sunShadowMatrix[y+Be]=se.getMatrix(Be),n.sunShadowCascade[y+Be]=se._cascadeData[Be];y+=Ee,_++}n.sun[p]=K,p++}else if(O.isDirectionalLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const se=O.shadow,le=t.get(O);le.shadowIntensity=se.intensity,le.shadowBias=se.bias,le.shadowNormalBias=se.normalBias,le.shadowRadius=se.radius,le.shadowMapSize=se.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=he,n.directionalShadowMatrix[m]=O.shadow.matrix,C++}n.directional[m]=K,m++}else if(O.isSpotLight){const K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(ie).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,n.spot[S]=K;const se=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,se.updateMatrices(O),O.castShadow&&B++),n.spotLightMatrix[S]=se.matrix,O.castShadow){const le=t.get(O);le.shadowIntensity=se.intensity,le.shadowBias=se.bias,le.shadowNormalBias=se.normalBias,le.shadowRadius=se.radius,le.shadowMapSize=se.mapSize,n.spotShadow[S]=le,n.spotShadowMap[S]=he,v++}S++}else if(O.isRectAreaLight){const K=e.get(O);K.color.copy(ie).multiplyScalar(H),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),n.rectArea[P]=K,P++}else if(O.isPointLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){const se=O.shadow,le=t.get(O);le.shadowIntensity=se.intensity,le.shadowBias=se.bias,le.shadowNormalBias=se.normalBias,le.shadowRadius=se.radius,le.shadowMapSize=se.mapSize,le.shadowCameraNear=se.camera.near,le.shadowCameraFar=se.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=he,n.pointShadowMatrix[g]=O.shadow.matrix,E++}n.point[g]=K,g++}else if(O.isHemisphereLight){const K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(H),K.groundColor.copy(O.groundColor).multiplyScalar(H),n.hemi[T]=K,T++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const $=n.hash;($.sunLength!==p||$.directionalLength!==m||$.pointLength!==g||$.spotLength!==S||$.rectAreaLength!==P||$.hemiLength!==T||$.numSunShadows!==_||$.numDirectionalShadows!==C||$.numPointShadows!==E||$.numSpotShadows!==v||$.numSpotMaps!==A||$.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=P,n.point.length=g,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-B,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=U,$.sunLength=p,$.directionalLength=m,$.pointLength=g,$.spotLength=S,$.rectAreaLength=P,$.hemiLength=T,$.numSunShadows=_,$.numDirectionalShadows=C,$.numPointShadows=E,$.numSpotShadows=v,$.numSpotMaps=A,$.numLightProbes=U,n.version=zv++)}function c(l,u){let h=0,f=0,p=0,_=0,y=0,m=0;const g=u.matrixWorldInverse;for(let S=0,P=l.length;S<P;S++){const T=l[S];if(T.isSunLight){const C=n.sun[h];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),h++}else if(T.isDirectionalLight){const C=n.directional[f];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(T.isSpotLight){const C=n.spot[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),_++}else if(T.isRectAreaLight){const C=n.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){const C=n.hemi[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Su(i){const e=new Hv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Gv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Su(i),e.set(s,[o])):r>=a.length?(o=new Su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`,Xv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],qv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],bu=new ft,hr=new W,Ko=new W;function Kv(i,e,t){let n=new Ir;const s=new ht,r=new ht,a=new Ot,o=new Lm,c=new Pm,l={},u=t.maxTextureSize,h={[Zi]:In,[In]:Zi,[fi]:fi},f=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Vv,fragmentShader:Wv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new gn;_.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ti(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let g=this.type;this.render=function(E,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Kf&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);const B=i.getRenderTarget(),U=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Bs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Q=g!==this.type;Q&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(ie=>ie.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,ie=E.length;O<ie;O++){const H=E[O],J=H.shadow;if(J===void 0){Ke("WebGLShadowMap:",H,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const he=J.getFrameExtents();s.multiply(he),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,J.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=K,J.map===null||Q===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===_r){if(H.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new ei(s.x,s.y,{format:cs,type:xi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),J.map.texture.name=H.name+".shadowMap",J.map.depthTexture=new Ys(s.x,s.y,Xn),J.map.depthTexture.name=H.name+".shadowMapDepth",J.map.depthTexture.format=Ji,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=on,J.map.depthTexture.magFilter=on}else H.isPointLight?(J.map=new bc(s.x),J.map.depthTexture=new vh(s.x,_i)):(J.map=new ei(s.x,s.y),J.map.depthTexture=new Ys(s.x,s.y,_i)),J.map.depthTexture.name=H.name+".shadowMap",J.map.depthTexture.format=Ji,this.type===Pa?(J.map.depthTexture.compareFunction=K?oh:ah,J.map.depthTexture.minFilter=Mn,J.map.depthTexture.magFilter=Mn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=on,J.map.depthTexture.magFilter=on);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);const se=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();H.isPointLight!==!0&&J.updateMatrices(H,A);const le=J.camera.layers.mask&4294967294?J.camera.layers:A.layers;for(let Ee=0;Ee<se;Ee++){const Be=J.getCamera(Ee);if(H.isPointLight){const ee=J.camera,Re=J.matrix,De=H.distance||ee.far;De!==ee.far&&(ee.far=De,ee.updateProjectionMatrix()),hr.setFromMatrixPosition(H.matrixWorld),ee.position.copy(hr),Ko.copy(ee.position),Ko.add(Xv[Ee]),ee.up.copy(qv[Ee]),ee.lookAt(Ko),ee.updateMatrixWorld(),Re.makeTranslation(-hr.x,-hr.y,-hr.z),bu.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),J._frustum.setFromProjectionMatrix(bu,ee.coordinateSystem,ee.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(J.map),i.clear());const ee=J.getViewport(Ee);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),G.viewport(a)}n=J.getFrustum(Ee),T(v,A,Be,H,le,this.type)}J.isPointLightShadow!==!0&&this.type===_r&&S(J,A),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(B,U,$)};function S(E,v){const A=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(s.x,s.y,{format:cs,type:xi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,A,f,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,A,p,y,null)}function P(E,v,A,B){let U=null;const $=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if($!==void 0)U=$;else if(U=A.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const G=U.uuid,Q=v.uuid;let O=l[G];O===void 0&&(O={},l[G]=O);let ie=O[Q];ie===void 0&&(ie=U.clone(),O[Q]=ie,v.addEventListener("dispose",C)),U=ie}if(U.visible=v.visible,U.wireframe=v.wireframe,B===_r?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:h[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const G=i.properties.get(U);G.light=A}return U}function T(E,v,A,B,U,$){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&$===_r)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=e.update(E),ie=E.material;if(Array.isArray(ie)){const H=O.groups;for(let J=0,he=H.length;J<he;J++){const K=H[J],se=ie[K.materialIndex];if(se&&se.visible){const le=P(E,se,B,$);E.onBeforeShadow(i,E,v,A,O,le,K),i.renderBufferDirect(A,null,O,le,E,K),E.onAfterShadow(i,E,v,A,O,le,K)}}}else if(ie.visible){const H=P(E,ie,B,$);E.onBeforeShadow(i,E,v,A,O,H,null),i.renderBufferDirect(A,null,O,H,E,null),E.onAfterShadow(i,E,v,A,O,H,null)}}const Q=E.children;for(let O=0,ie=Q.length;O<ie;O++)T(Q[O],v,A,B,U,$)}function C(E){E.target.removeEventListener("dispose",C);for(const A in l){const B=l[A],U=E.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function Yv(i,e){function t(){let k=!1;const de=new Ot;let oe=null;const we=new Ot(0,0,0,0);return{setMask:function(ye){oe!==ye&&!k&&(i.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){k=ye},setClear:function(ye,Ae,Xe,lt,Me){Me===!0&&(ye*=lt,Ae*=lt,Xe*=lt),de.set(ye,Ae,Xe,lt),we.equals(de)===!1&&(i.clearColor(ye,Ae,Xe,lt),we.copy(de))},reset:function(){k=!1,oe=null,we.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,oe=null,we=null,ye=null;return{setReversed:function(Ae){if(de!==Ae){const Xe=e.get("EXT_clip_control");Ae?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),de=Ae;const lt=ye;ye=null,this.setClear(lt)}},getReversed:function(){return de},setTest:function(Ae){Ae?Te(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(Ae){oe!==Ae&&!k&&(i.depthMask(Ae),oe=Ae)},setFunc:function(Ae){if(de&&(Ae=Lp[Ae]),we!==Ae){switch(Ae){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ae}},setLocked:function(Ae){k=Ae},setClear:function(Ae){ye!==Ae&&(ye=Ae,de&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){k=!1,oe=null,we=null,ye=null,de=!1}}}function s(){let k=!1,de=null,oe=null,we=null,ye=null,Ae=null,Xe=null,lt=null,Me=null;return{setTest:function(Ze){k||(Ze?Te(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(Ze){de!==Ze&&!k&&(i.stencilMask(Ze),de=Ze)},setFunc:function(Ze,dt,Ne){(oe!==Ze||we!==dt||ye!==Ne)&&(i.stencilFunc(Ze,dt,Ne),oe=Ze,we=dt,ye=Ne)},setOp:function(Ze,dt,Ne){(Ae!==Ze||Xe!==dt||lt!==Ne)&&(i.stencilOp(Ze,dt,Ne),Ae=Ze,Xe=dt,lt=Ne)},setLocked:function(Ze){k=Ze},setClear:function(Ze){Me!==Ze&&(i.clearStencil(Ze),Me=Ze)},reset:function(){k=!1,de=null,oe=null,we=null,ye=null,Ae=null,Xe=null,lt=null,Me=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let u={},h={},f={},p=new WeakMap,_=[],y=null,m=!1,g=null,S=null,P=null,T=null,C=null,E=null,v=null,A=new nt(0,0,0),B=0,U=!1,$=null,G=null,Q=null,O=null,ie=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,he=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=he>=1):K.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=he>=2);let se=null,le={};const Ee=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),ee=new Ot().fromArray(Ee),Re=new Ot().fromArray(Be);function De(k,de,oe,we){const ye=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(k,Ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<oe;Xe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(de+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Ae}const Ge={};Ge[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(Tr),Vt(!1),It(id),Te(i.CULL_FACE),zt(Bs);function Te(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function je(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Pt(k,de){return f[k]!==de?(i.bindFramebuffer(k,de),f[k]=de,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function $e(k,de){let oe=_,we=!1;if(k){oe=p.get(de),oe===void 0&&(oe=[],p.set(de,oe));const ye=k.textures;if(oe.length!==ye.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Xe=ye.length;Ae<Xe;Ae++)oe[Ae]=i.COLOR_ATTACHMENT0+Ae;oe.length=ye.length,we=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,we=!0);we&&i.drawBuffers(oe)}function Ye(k){return y!==k?(i.useProgram(k),y=k,!0):!1}const ot={[Fs]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};ot[jf]=i.MIN,ot[Qf]=i.MAX;const tt={[ep]:i.ZERO,[tp]:i.ONE,[np]:i.SRC_COLOR,[$u]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[Hu]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[up]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(k,de,oe,we,ye,Ae,Xe,lt,Me,Ze){if(k===Bs){m===!0&&(je(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),k!==Yf){if(k!==g||Ze!==U){if((S!==Fs||C!==Fs)&&(i.blendEquation(i.FUNC_ADD),S=Fs,C=Fs),Ze)switch(k){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sd:i.blendFunc(i.ONE,i.ONE);break;case rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ad:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",k);break}else switch(k){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rd:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ad:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",k);break}P=null,T=null,E=null,v=null,A.set(0,0,0),B=0,g=k,U=Ze}return}ye=ye||de,Ae=Ae||oe,Xe=Xe||we,(de!==S||ye!==C)&&(i.blendEquationSeparate(ot[de],ot[ye]),S=de,C=ye),(oe!==P||we!==T||Ae!==E||Xe!==v)&&(i.blendFuncSeparate(tt[oe],tt[we],tt[Ae],tt[Xe]),P=oe,T=we,E=Ae,v=Xe),(lt.equals(A)===!1||Me!==B)&&(i.blendColor(lt.r,lt.g,lt.b,Me),A.copy(lt),B=Me),g=k,U=!1}function Rt(k,de){k.side===fi?je(i.CULL_FACE):Te(i.CULL_FACE);let oe=k.side===In;de&&(oe=!oe),Vt(oe),k.blending===Sr&&k.transparent===!1?zt(Bs):zt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const we=k.stencilWrite;o.setTest(we),we&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(k){$!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),$=k)}function It(k){k!==Xf?(Te(i.CULL_FACE),k!==G&&(k===id?i.cullFace(i.BACK):k===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),G=k}function dn(k){k!==Q&&(J&&i.lineWidth(k),Q=k)}function qt(k,de,oe){k?(Te(i.POLYGON_OFFSET_FILL),(O!==de||ie!==oe)&&(O=de,ie=oe,a.getReversed()&&(de=-de,oe=-oe),i.polygonOffset(de,oe))):je(i.POLYGON_OFFSET_FILL)}function Cn(k){k?Te(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function Tn(k){k===void 0&&(k=i.TEXTURE0+H-1),se!==k&&(i.activeTexture(k),se=k)}function Jt(k,de,oe){oe===void 0&&(se===null?oe=i.TEXTURE0+H-1:oe=se);let we=le[oe];we===void 0&&(we={type:void 0,texture:void 0},le[oe]=we),(we.type!==k||we.texture!==de)&&(se!==oe&&(i.activeTexture(oe),se=oe),i.bindTexture(k,de||Ge[k]),we.type=k,we.texture=de)}function V(){const k=le[se];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function un(){try{i.compressedTexImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function xt(){try{i.texSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function et(){try{i.texStorage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function F(){try{i.texStorage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function b(){try{i.texImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Z(){try{i.texImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function ve(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function fe(k,de){h[k]!==de&&(i.pixelStorei(k,de),h[k]=de)}function Se(k){ee.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function Le(k){Re.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Re.copy(k))}function ce(k,de){let oe=l.get(de);oe===void 0&&(oe=new WeakMap,l.set(de,oe));let we=oe.get(k);we===void 0&&(we=i.getUniformBlockIndex(de,k.name),i.uniformBlockBinding(de,we,we),oe.set(k,we))}function ue(k,de,oe){const ye=l.get(de).get(k);c[ye]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,oe),c[ye]=oe)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,le={},f={},c={},p=new WeakMap,_=[],y=null,m=!1,g=null,S=null,P=null,T=null,C=null,E=null,v=null,A=new nt(0,0,0),B=0,U=!1,$=null,G=null,Q=null,O=null,ie=null,ee.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:je,bindFramebuffer:Pt,drawBuffers:$e,useProgram:Ye,setBlending:zt,setMaterial:Rt,setFlipSided:Vt,setCullFace:It,setLineWidth:dn,setPolygonOffset:qt,setScissorTest:Cn,activeTexture:Tn,bindTexture:Jt,unbindTexture:V,compressedTexImage2D:un,compressedTexImage3D:kt,texImage2D:b,texImage3D:Z,pixelStorei:fe,getParameter:ve,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:et,texStorage3D:F,texSubImage2D:xt,texSubImage3D:Fe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Je,scissor:Se,viewport:Le,reset:be}}function Zv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,u=new WeakMap,h=new Set;let f;const p=new WeakMap,_=new Set,y=new FinalizationRegistry(F=>_.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,b){return m?new OffscreenCanvas(F,b):Pr("canvas")}function S(F,b,Z){let ve=1;const fe=et(F);if((fe.width>Z||fe.height>Z)&&(ve=Z/Math.max(fe.width,fe.height)),ve<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Se=Math.floor(ve*fe.width),Le=Math.floor(ve*fe.height);f===void 0&&(f=g(Se,Le));const ce=b?g(Se,Le):f;return ce.width=Se,ce.height=Le,ce.getContext("2d").drawImage(F,0,0,Se,Le),Ke("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Se+"x"+Le+")."),ce}else return"data"in F&&Ke("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function P(F){return F.generateMipmaps}function T(F){i.generateMipmap(F)}function C(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,b,Z,ve,fe,Se=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Le;ve&&(Le=e.get("EXT_texture_norm16"),Le||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=b;if(b===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8),Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.R16_EXT),Z===i.SHORT&&Le&&(ce=Le.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8),Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.RG16_EXT),Z===i.SHORT&&Le&&(ce=Le.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),b===i.RGB&&(Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.RGB16_EXT),Z===i.SHORT&&Le&&(ce=Le.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),b===i.RGBA){const ue=Se?Va:St.getTransfer(fe);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=ue===Dt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Le&&(ce=Le.RGBA16_EXT),Z===i.SHORT&&Le&&(ce=Le.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(F,b){let Z;return F?b===null||b===_i||b===qs?Z=i.DEPTH24_STENCIL8:b===Xn?Z=i.DEPTH32F_STENCIL8:b===Ar&&(Z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===qs?Z=i.DEPTH_COMPONENT24:b===Xn?Z=i.DEPTH_COMPONENT32F:b===Ar&&(Z=i.DEPTH_COMPONENT16),Z}function A(F,b){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==on&&F.minFilter!==Mn?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function B(F){const b=new WeakRef(F);n.get(F).__ref=b,_.add(b),y.register(F,b,b)}function U(F){const b=n.get(F).__ref;b!==void 0&&(_.delete(b),y.unregister(b))}function $(F){Q(F.target)}function G(F){O(F.target)}function Q(F){F.removeEventListener("dispose",$),U(F),H(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function O(F){F.removeEventListener("dispose",G),U(F),he(F)}function ie(){for(const F of _){const b=F.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):Q(b))}_.clear(),h.clear()}function H(F){const b=n.get(F);if(b.__webglInit===void 0)return;const Z=F.source,ve=p.get(Z);if(ve){const fe=ve[b.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&J(F),Object.keys(ve).length===0&&p.delete(Z)}n.remove(F)}function J(F){const b=n.get(F);i.deleteTexture(b.__webglTexture);const Z=F.source,ve=p.get(Z);delete ve[b.__cacheKey],a.memory.textures--}function he(F){const b=n.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Z=F.depthTexture;if(Z&&Z.renderTarget===F&&Q(Z),F.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(b.__webglFramebuffer[fe]))for(let Se=0;Se<b.__webglFramebuffer[fe].length;Se++)i.deleteFramebuffer(b.__webglFramebuffer[fe][Se]);else i.deleteFramebuffer(b.__webglFramebuffer[fe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[fe])}else{if(Array.isArray(b.__webglFramebuffer))for(let fe=0;fe<b.__webglFramebuffer.length;fe++)i.deleteFramebuffer(b.__webglFramebuffer[fe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let fe=0;fe<b.__webglColorRenderbuffer.length;fe++)b.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[fe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ve=F.textures;for(let fe=0,Se=ve.length;fe<Se;fe++){const Le=n.get(ve[fe]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(ve[fe])}n.remove(F)}let K=0;function se(){K=0}function le(){return K}function Ee(F){K=F}function Be(){const F=K;return F>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function ee(F){const b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function Re(F,b){const Z=n.get(F);if(F.isVideoTexture&&Ht(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){const ve=F.image;if(ve===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(Z,F,b);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function De(F,b){const Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Rt(Z,F,b);return}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function Ge(F,b){const Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Rt(Z,F,b);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function Te(F,b){const Z=n.get(F);if(F.version>0&&Z.__version!==F.version){Vt(Z,F,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}const je={[Xs]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},Pt={[on]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},$e={[yp]:i.NEVER,[lh]:i.ALWAYS,[Sp]:i.LESS,[ah]:i.LEQUAL,[bp]:i.EQUAL,[oh]:i.GEQUAL,[Ep]:i.GREATER,[Tp]:i.NOTEQUAL};function Ye(F,b){if(b.type===Xn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Mn||b.magFilter===Ia||b.magFilter===xr||b.magFilter===mi||b.minFilter===Mn||b.minFilter===Ia||b.minFilter===xr||b.minFilter===mi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,je[b.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,je[b.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,je[b.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Pt[b.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Pt[b.minFilter]),b.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,$e[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==xr&&b.minFilter!==mi||b.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(F,b){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",$),B(b));const ve=b.source;let fe=p.get(ve);fe===void 0&&(fe={},p.set(ve,fe));const Se=ee(b);if(Se!==F.__cacheKey){fe[Se]===void 0&&(fe[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),fe[Se].usedTimes++;const Le=fe[F.__cacheKey];Le!==void 0&&(fe[F.__cacheKey].usedTimes--,Le.usedTimes===0&&J(b)),F.__cacheKey=Se,F.__webglTexture=fe[Se].texture}return Z}function tt(F,b,Z){return Math.floor(Math.floor(F/Z)/b)}function zt(F,b,Z,ve){const Se=F.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Z,ve,b.data);else{Se.sort((k,de)=>k.start-de.start);let Le=0;for(let k=1;k<Se.length;k++){const de=Se[Le],oe=Se[k],we=de.start+de.count,ye=tt(oe.start,b.width,4),Ae=tt(de.start,b.width,4);oe.start<=we+1&&ye===Ae&&tt(oe.start+oe.count-1,b.width,4)===ye?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++Le,Se[Le]=oe)}Se.length=Le+1;const ce=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let k=0,de=Se.length;k<de;k++){const oe=Se[k],we=Math.floor(oe.start/4),ye=Math.ceil(oe.count/4),Ae=we%b.width,Xe=Math.floor(we/b.width),lt=ye,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Xe,lt,Me,Z,ve,b.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Rt(F,b,Z){let ve=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=i.TEXTURE_3D);const fe=ot(F,b),Se=b.source;t.bindTexture(ve,F.__webglTexture,i.TEXTURE0+Z);const Le=n.get(Se);if(Se.version!==Le.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Me=St.getPrimaries(St.workingColorSpace),Ze=b.colorSpace===Ki?null:St.getPrimaries(b.colorSpace),dt=b.colorSpace===Ki||Me===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ue=S(b.image,!1,s.maxTextureSize);ue=Je(b,ue);const be=r.convert(b.format,b.colorSpace),k=r.convert(b.type);let de=E(b.internalFormat,be,k,b.normalized,b.colorSpace,b.isVideoTexture);Ye(ve,b);let oe;const we=b.mipmaps,ye=b.isVideoTexture!==!0,Ae=Le.__version===void 0||fe===!0,Xe=Se.dataReady,lt=A(b,ue);if(b.isDepthTexture)de=v(b.format===Yi,b.type),Ae&&(ye?t.texStorage2D(i.TEXTURE_2D,1,de,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,de,ue.width,ue.height,0,be,k,null));else if(b.isDataTexture)if(we.length>0){ye&&Ae&&t.texStorage2D(i.TEXTURE_2D,lt,de,we[0].width,we[0].height);for(let Me=0,Ze=we.length;Me<Ze;Me++)oe=we[Me],ye?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,be,k,oe.data):t.texImage2D(i.TEXTURE_2D,Me,de,oe.width,oe.height,0,be,k,oe.data);b.generateMipmaps=!1}else ye?(Ae&&t.texStorage2D(i.TEXTURE_2D,lt,de,ue.width,ue.height),Xe&&zt(b,ue,be,k)):t.texImage2D(i.TEXTURE_2D,0,de,ue.width,ue.height,0,be,k,ue.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ye&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,de,we[0].width,we[0].height,ue.depth);for(let Me=0,Ze=we.length;Me<Ze;Me++)if(oe=we[Me],b.format!==jn)if(be!==null)if(ye){if(Xe)if(b.layerUpdates.size>0){const dt=nu(oe.width,oe.height,b.format,b.type);for(const Ne of b.layerUpdates){const wt=oe.data.subarray(Ne*dt/oe.data.BYTES_PER_ELEMENT,(Ne+1)*dt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ne,oe.width,oe.height,1,be,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,ue.depth,be,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,de,oe.width,oe.height,ue.depth,0,oe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,ue.depth,be,k,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,de,oe.width,oe.height,ue.depth,0,be,k,oe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ye&&Ae&&t.texStorage2D(i.TEXTURE_2D,lt,de,we[0].width,we[0].height);for(let Me=0,Ze=we.length;Me<Ze;Me++)oe=we[Me],b.format!==jn?be!==null?ye?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,be,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,de,oe.width,oe.height,0,oe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,be,k,oe.data):t.texImage2D(i.TEXTURE_2D,Me,de,oe.width,oe.height,0,be,k,oe.data)}else if(b.isDataArrayTexture)if(ye){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,de,ue.width,ue.height,ue.depth),Xe)if(b.layerUpdates.size>0){const Me=nu(ue.width,ue.height,b.format,b.type);for(const Ze of b.layerUpdates){const dt=ue.data.subarray(Ze*Me/ue.data.BYTES_PER_ELEMENT,(Ze+1)*Me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ue.width,ue.height,1,be,k,dt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,k,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,ue.width,ue.height,ue.depth,0,be,k,ue.data);else if(b.isData3DTexture)ye?(Ae&&t.texStorage3D(i.TEXTURE_3D,lt,de,ue.width,ue.height,ue.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,k,ue.data)):t.texImage3D(i.TEXTURE_3D,0,de,ue.width,ue.height,ue.depth,0,be,k,ue.data);else if(b.isFramebufferTexture){if(Ae)if(ye)t.texStorage2D(i.TEXTURE_2D,lt,de,ue.width,ue.height);else{let Me=ue.width,Ze=ue.height;for(let dt=0;dt<lt;dt++)t.texImage2D(i.TEXTURE_2D,dt,de,Me,Ze,0,be,k,null),Me>>=1,Ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ue.parentNode!==Me){Me.appendChild(ue),h.add(b),Me.onpaint=Ze=>{const dt=Ze.changedElements;for(const Ne of h)dt.includes(Ne.image)&&(Ne.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{const dt=i.RGBA,Ne=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,dt,Ne,wt,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ye&&Ae){const Me=et(we[0]);t.texStorage2D(i.TEXTURE_2D,lt,de,Me.width,Me.height)}for(let Me=0,Ze=we.length;Me<Ze;Me++)oe=we[Me],ye?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,be,k,oe):t.texImage2D(i.TEXTURE_2D,Me,de,be,k,oe);b.generateMipmaps=!1}else if(ye){if(Ae){const Me=et(ue);t.texStorage2D(i.TEXTURE_2D,lt,de,Me.width,Me.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,k,ue)}else t.texImage2D(i.TEXTURE_2D,0,de,be,k,ue);P(b)&&b.mipmapsAutoUpdate===!0&&T(ve),Le.__version=Se.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Vt(F,b,Z){if(b.image.length!==6)return;const ve=ot(F,b),fe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);const Se=n.get(fe);if(fe.version!==Se.__version||ve===!0){t.activeTexture(i.TEXTURE0+Z);const Le=St.getPrimaries(St.workingColorSpace),ce=b.colorSpace===Ki?null:St.getPrimaries(b.colorSpace),ue=b.colorSpace===Ki||Le===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const be=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,de=[];for(let Ne=0;Ne<6;Ne++)!be&&!k?de[Ne]=S(b.image[Ne],!0,s.maxCubemapSize):de[Ne]=k?b.image[Ne].image:b.image[Ne],de[Ne]=Je(b,de[Ne]);const oe=de[0],we=r.convert(b.format,b.colorSpace),ye=r.convert(b.type);let Ae=E(b.internalFormat,we,ye,b.normalized,b.colorSpace);const Xe=b.isVideoTexture!==!0,lt=Se.__version===void 0||ve===!0,Me=fe.dataReady;let Ze=A(b,oe);Ye(i.TEXTURE_CUBE_MAP,b);let dt;if(b.isDepthTexture){if(Ae=v(b.format===Yi,b.type),lt)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,oe.width,oe.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ae,oe.width,oe.height,0,we,ye,null)}else if(be){Xe&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ae,oe.width,oe.height);for(let Ne=0;Ne<6;Ne++){dt=de[Ne].mipmaps;for(let wt=0;wt<dt.length;wt++){const Ct=dt[wt];b.format!==jn?we!==null?Xe?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,0,0,Ct.width,Ct.height,we,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,Ae,Ct.width,Ct.height,0,Ct.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,0,0,Ct.width,Ct.height,we,ye,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt,Ae,Ct.width,Ct.height,0,we,ye,Ct.data)}}}else{if(dt=b.mipmaps,Xe&&lt){dt.length>0&&Ze++;const Ne=et(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ae,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(k){Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de[Ne].width,de[Ne].height,we,ye,de[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ae,de[Ne].width,de[Ne].height,0,we,ye,de[Ne].data);for(let wt=0;wt<dt.length;wt++){const ri=dt[wt].image[Ne].image;Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,0,0,ri.width,ri.height,we,ye,ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,Ae,ri.width,ri.height,0,we,ye,ri.data)}}else{Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,we,ye,de[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ae,we,ye,de[Ne]);for(let wt=0;wt<dt.length;wt++){const Ct=dt[wt];Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,0,0,we,ye,Ct.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,wt+1,Ae,we,ye,Ct.image[Ne])}}}P(b)&&b.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Se.__version=fe.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function It(F,b,Z,ve,fe,Se){const Le=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),ue=E(Z.internalFormat,Le,ce,Z.normalized,Z.colorSpace),be=n.get(b),k=n.get(Z);if(k.__renderTarget=b,!be.__hasExternalTextures){const de=Math.max(1,b.width>>Se),oe=Math.max(1,b.height>>Se);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Se,ue,de,oe,b.depth,0,Le,ce,null):t.texImage2D(fe,Se,ue,de,oe,0,Le,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Fe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,fe,k.__webglTexture,0,xt(b)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,fe,k.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(F,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),b.depthBuffer){const ve=b.depthTexture,fe=ve&&ve.isDepthTexture?ve.type:null,Se=v(b.stencilBuffer,fe),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),Se,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,F)}else{const ve=b.textures;for(let fe=0;fe<ve.length;fe++){const Se=ve[fe],Le=r.convert(Se.format,Se.colorSpace),ce=r.convert(Se.type),ue=E(Se.internalFormat,Le,ce,Se.normalized,Se.colorSpace);Fe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(b),ue,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(b),ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ue,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(F,b,Z){const ve=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=n.get(b.depthTexture);fe.__renderTarget=b;const Se=ve?b.depthTexture.image[0]:b.depthTexture.image;(!fe.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),ve?Te(b.depthTexture,0):Re(b.depthTexture,0);const Le=fe.__webglTexture,ce=xt(b),ue=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,be=b.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ji)Fe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ue,Le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,ue,Le,0);else if(b.depthTexture.format===Yi)Fe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ue,Le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,ue,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(F){const b=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){const ve=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){const fe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",fe)};ve.addEventListener("dispose",fe),b.__depthDisposeCallback=fe}b.__boundDepthTexture=ve}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let ve=0;ve<6;ve++)qt(b.__webglFramebuffer[ve],F,ve);else F.texture.mipmaps.length>0?qt(b.__webglFramebuffer[0],F,0):qt(b.__webglFramebuffer,F,0);else if(Z){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=i.createRenderbuffer(),dn(b.__webglDepthbuffer[ve],F,!1);else{const fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Se)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),dn(b.__webglDepthbuffer,F,!1);else{const fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(F,b,Z){const ve=n.get(F);b!==void 0&&It(ve.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Cn(F)}function Jt(F){const b=F.texture,Z=n.get(F),ve=n.get(b);F.addEventListener("dispose",G),B(F);const fe=F.textures,Se=F.isWebGLCubeRenderTarget===!0,Le=fe.length>1;if(Le||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=b.version,a.memory.textures++),Se){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let ue=0;ue<b.mipmaps.length;ue++)Z.__webglFramebuffer[ce][ue]=i.createFramebuffer()}else Z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ce=0,ue=fe.length;ce<ue;ce++){const be=n.get(fe[ce]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Fe(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<fe.length;ce++){const ue=fe[ce];Z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);const be=r.convert(ue.format,ue.colorSpace),k=r.convert(ue.type),de=E(ue.internalFormat,be,k,ue.normalized,ue.colorSpace,F.isXRRenderTarget===!0),oe=xt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,de,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),dn(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0)for(let ue=0;ue<b.mipmaps.length;ue++)It(Z.__webglFramebuffer[ce][ue],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else It(Z.__webglFramebuffer[ce],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);P(b)?T(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ce=0,ue=fe.length;ce<ue;ce++){const be=fe[ce],k=n.get(be);let de=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,k.__webglTexture),Ye(de,be),It(Z.__webglFramebuffer,F,be,i.COLOR_ATTACHMENT0+ce,de,0),P(be)&&T(de)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ce=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ve.__webglTexture),Ye(ce,b),b.mipmaps.length>0)for(let ue=0;ue<b.mipmaps.length;ue++)It(Z.__webglFramebuffer[ue],F,b,i.COLOR_ATTACHMENT0,ce,ue);else It(Z.__webglFramebuffer,F,b,i.COLOR_ATTACHMENT0,ce,0);P(b)?T(ce):b.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Cn(F)}function V(F){const b=F.textures;for(let Z=0,ve=b.length;Z<ve;Z++){const fe=b[Z];if(P(fe)&&fe.mipmapsAutoUpdate===!0){const Se=C(F),Le=n.get(fe).__webglTexture;t.bindTexture(Se,Le),T(Se),t.unbindTexture()}}}const un=[];function kt(F){if(F.samples>0){if(Fe(F)===!1){const b=F.textures,Z=F.width,ve=F.height;let fe=i.COLOR_BUFFER_BIT;const Se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(F),ce=b.length>1;if(ce)for(let be=0;be<b.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let be=0;be<b.length;be++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);const k=n.get(b[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Z,ve,0,0,Z,ve,fe,i.NEAREST),c===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+be),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&un.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<b.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Le.__webglColorRenderbuffer[be]);const k=n.get(b[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const b=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xt(F){return Math.min(s.maxSamples,F.samples)}function Fe(F){const b=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(F){const b=a.render.frame;u.get(F)!==b&&(u.set(F,b),F.update())}function Je(F,b){const Z=F.colorSpace,ve=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==kn&&Z!==Ki&&(St.getTransfer(Z)===Dt?(ve!==jn||fe!==On)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Z)),b}function et(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Be,this.resetTextureUnits=se,this.getTextureUnits=le,this.setTextureUnits=Ee,this.setTexture2D=Re,this.setTexture2DArray=De,this.setTexture3D=Ge,this.setTextureCube=Te,this.rebindTextures=Tn,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Fe,this.dispose=ie}function Jv(i,e){function t(n,s=Ki){let r;const a=St.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===eh)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===jn)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Fa||n===Ua)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===ul||n===hl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===_l||n===xl||n===Ha||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===yl||n===Sl||n===bl||n===El||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Ll||n===Pl||n===Il||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Fl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===kl||n===Ga||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`;class eM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Mh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ds({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends Qi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,_=null;const y=typeof XRWebGLBinding<"u",m=new eM,g={},S=t.getContextAttributes();let P=null,T=null;const C=[],E=[],v=new ht;let A=null,B=null;const U=new Un;U.viewport=new Ot;const $=new Un;$.viewport=new Ot;const G=[U,$],Q=new ng;let O=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Re=C[ee];return Re===void 0&&(Re=new To,C[ee]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(ee){let Re=C[ee];return Re===void 0&&(Re=new To,C[ee]=Re),Re.getGripSpace()},this.getHand=function(ee){let Re=C[ee];return Re===void 0&&(Re=new To,C[ee]=Re),Re.getHandSpace()};function H(ee){const Re=E.indexOf(ee.inputSource);if(Re===-1)return;const De=C[Re];De!==void 0&&(De.update(ee.inputSource,ee.frame,l||a),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function J(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",he);for(let ee=0;ee<C.length;ee++){const Re=E[ee];Re!==null&&(E[ee]=null,C[ee].disconnect(Re))}O=null,ie=null,m.reset();for(const ee in g)delete g[ee];if(e.setRenderTarget(P),p=null,f=null,h=null,s=null,T=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),B!==null){const ee=B.camera;ee.fov=B.fov,ee.zoom=B.zoom,ee.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",J),s.addEventListener("inputsourceschange",he),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ge=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=S.stencil?Yi:Ji,Ge=S.stencil?qs:_i);const je={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ei(f.textureWidth,f.textureHeight,{format:jn,type:On,depthTexture:new Ys(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const De={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ei(p.framebufferWidth,p.framebufferHeight,{format:jn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(ee){for(let Re=0;Re<ee.removed.length;Re++){const De=ee.removed[Re],Ge=E.indexOf(De);Ge>=0&&(E[Ge]=null,C[Ge].disconnect(De))}for(let Re=0;Re<ee.added.length;Re++){const De=ee.added[Re];let Ge=E.indexOf(De);if(Ge===-1){for(let je=0;je<C.length;je++)if(je>=E.length){E.push(De),Ge=je;break}else if(E[je]===null){E[je]=De,Ge=je;break}if(Ge===-1)break}const Te=C[Ge];Te&&Te.connect(De)}}function K(ee,Re){Re===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Re.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Re=ee.near,De=ee.far;m.texture!==null&&(m.depthNear>0&&(Re=m.depthNear),m.depthFar>0&&(De=m.depthFar)),Q.near=$.near=U.near=Re,Q.far=$.far=U.far=De,(O!==Q.near||ie!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),O=Q.near,ie=Q.far),Q.layers.mask=ee.layers.mask|6,U.layers.mask=Q.layers.mask&-5,$.layers.mask=Q.layers.mask&-3;const Ge=ee.parent,Te=Q.cameras;K(Q,Ge);for(let je=0;je<Te.length;je++)K(Te[je],Ge);Q.projectionMatrix.copy(U.projectionMatrix),Q.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&ee.isPerspectiveCamera&&(B={camera:ee,fov:ee.fov,zoom:ee.zoom}),se(ee,Q,Ge)};function se(ee,Re,De){De===null?ee.matrix.copy(Re.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Re.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Re.projectionMatrix),ee.projectionMatrixInverse.copy(Re.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ks*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(ee){return g[ee]};let le=null;function Ee(ee,Re){if(u=Re.getViewerPose(l||a),_=Re,u!==null){const De=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Ge=!1;De.length!==Q.cameras.length&&(Q.cameras.length=0,Ge=!0);for(let $e=0;$e<De.length;$e++){const Ye=De[$e];let ot=null;if(p!==null)ot=p.getViewport(Ye);else{const zt=h.getViewSubImage(f,Ye);ot=zt.viewport,$e===0&&(e.setRenderTargetTextures(T,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(T))}let tt=G[$e];tt===void 0&&(tt=new Un,tt.layers.enable($e),tt.viewport=new Ot,G[$e]=tt),tt.matrix.fromArray(Ye.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ye.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ot.x,ot.y,ot.width,ot.height),$e===0&&(Q.matrix.copy(tt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ge===!0&&Q.cameras.push(tt)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const $e=h.getDepthInformation(De[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let $e=0;$e<De.length;$e++){const Ye=De[$e].camera;if(Ye){let ot=g[Ye];ot||(ot=new Mh,g[Ye]=ot);const tt=h.getCameraImage(Ye);ot.sourceTexture=tt}}}}for(let De=0;De<C.length;De++){const Ge=E[De],Te=C[De];Ge!==null&&Te!==void 0&&Te.update(Ge,Re,l||a)}le&&le(ee,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),_=null}const Be=new Ph;Be.setAnimationLoop(Ee),this.setAnimationLoop=function(ee){le=ee},this.dispose=function(){}}}const nM=new ft,$h=new ct;$h.set(-1,0,0,0,1,0,0,0,1);function iM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,wh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,P,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,S,P):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===In&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===In&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const S=e.get(g),P=S.envMap,T=S.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(T)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($h),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=P*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){const S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sM(i,e,t,n){let s={},r={};function a(S,P){const T=P.program;n.uniformBlockBinding(S,T,s[S.id])}function o(S,P){let T=s[S.id];T===void 0&&(_(S),T=c(S),s[S.id]=T,S.addEventListener("dispose",m));const C=P.program;n.updateUBOMapping(S,C);const E=e.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){const P=i.createBuffer(),T=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(S){const P=s[S.id],T=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let E=0,v=T.length;E<v;E++){const A=T[E];if(Array.isArray(A))for(let B=0,U=A.length;B<U;B++)u(A[B],E,B,C);else u(A,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,P,T,C){if(f(S,P,T,C)===!0){const E=S.__offset,v=S.value;if(Array.isArray(v)){let A=0;for(let B=0;B<v.length;B++){const U=v[B],$=y(U,!0);h(U,S.__data,A),A+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,P,T){typeof S=="number"||typeof S=="boolean"?P[T]=S:S.isMatrix3?(P[T]=S.elements[0],P[T+1]=S.elements[1],P[T+2]=S.elements[2],P[T+3]=0,P[T+4]=S.elements[3],P[T+5]=S.elements[4],P[T+6]=S.elements[5],P[T+7]=0,P[T+8]=S.elements[6],P[T+9]=S.elements[7],P[T+10]=S.elements[8],P[T+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-T),T):S.toArray(P,T)}function f(S,P,T,C){const E=S.value,v=P+"_"+T;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);const A=C[v];let B=!1;for(let U=0;U<E.length;U++)p(E[U],A,U)===!0&&(B=!0);return B}return p(E,C,v)}function p(S,P,T){if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:ArrayBuffer.isView(S)?P[T]=S.slice():P[T]=S.clone(),!0;{const C=P[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return P[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function _(S){const P=S.uniforms;let T=0;const C=16;for(let v=0,A=P.length;v<A;v++){const B=Array.isArray(P[v])?P[v]:[P[v]];for(let U=0,$=B.length;U<$;U++){const G=B[U],Q=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(P[v])||Array.isArray(G.value);let ie=T;for(let J=0,he=Q.length;J<he;J++){const K=Q[J],se=y(K,O),le=T%C,Ee=le%se.boundary,Be=le+Ee;T+=Ee,Be!==0&&C-Be<se.storage&&(T+=C-Be),J===0&&(ie=T),T+=se.storage}const H=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new H((T-ie)/Float32Array.BYTES_PER_ELEMENT),G.__offset=ie}}const E=T%C;return E>0&&(T+=C-E),S.__size=T,S.__cache={},this}function y(S,P){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){const P=S.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}const rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function aM(){return li===null&&(li=new hc(rM,16,16,cs,xi),li.name="DFG_LUT",li.minFilter=Mn,li.magFilter=Mn,li.wrapS=pi,li.wrapT=pi,li.generateMipmaps=!1,li.needsUpdate=!0),li}class Vy{constructor(e={}){const{canvas:t=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const y=p,m=new Set([sc,ic,nc]),g=new Set([On,_i,Ar,qs,Ql,ec]),S=new Uint32Array(4),P=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let C=null,E=null;const v=[],A=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let $=!1,G=null,Q=null,O=null,ie=null;this._outputColorSpace=vn;let H=0,J=0,he=null,K=-1,se=null;const le=new Ot,Ee=new Ot;let Be=null;const ee=new nt(0);let Re=0,De=t.width,Ge=t.height,Te=1,je=null,Pt=null;const $e=new Ot(0,0,De,Ge),Ye=new Ot(0,0,De,Ge);let ot=!1;const tt=new Ir,zt=new pc;let Rt=!1,Vt=!1;const It=new ft,dn=new W,qt=new Ot,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tn=!1;function Jt(){return he===null?Te:1}let V=n;function un(w,z){return t.getContext(w,z)}let kt,xt,Fe,Ht,Je,et,F,b,Z,ve,fe,Se,Le,ce,ue,be,k,de,oe,we,ye,Ae,Xe;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jl}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),V===null){const z="webgl2";if(V=un(z,w),V===null)throw un(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(w){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),rt("WebGLRenderer: "+w.message),w}function lt(){kt=new dx(V),kt.init(),ye=new Jv(V,kt),xt=new Q_(V,kt,e,ye),Fe=new Yv(V,kt),xt.reversedDepthBuffer&&f&&Fe.buffers.depth.setReversed(!0),Q=V.createFramebuffer(),O=V.createFramebuffer(),ie=V.createFramebuffer(),Ht=new fx(V),Je=new Fv,et=new Zv(V,kt,Fe,Je,xt,ye,Ht),F=new cx(U),b=new mg(V),Ae=new J_(V,b),Z=new ux(V,b,Ht,Ae),ve=new mx(V,Z,b,Ae,Ht),de=new px(V,xt,et),ue=new ex(Je),fe=new Nv(U,F,kt,xt,Ae,ue),Se=new iM(U,Je),Le=new Ov,ce=new Gv(kt),k=new Z_(U,F,Fe,ve,_,c),be=new Kv(U,ve,xt),Xe=new sM(V,Ht,xt,Fe),oe=new j_(V,kt,Ht),we=new hx(V,kt,Ht),Ht.programs=fe.programs,U.capabilities=xt,U.extensions=kt,U.properties=Je,U.renderLists=Le,U.shadowMap=be,U.state=Fe,U.info=Ht}y!==On&&(B=new _x(y,t.width,t.height,o,s,r));const Me=new tM(U,V);this.xr=Me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const w=kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(w){w!==void 0&&(Te=w,this.setSize(De,Ge,!1))},this.getSize=function(w){return w.set(De,Ge)},this.setSize=function(w,z,te=!0){if(Me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}De=w,Ge=z,t.width=Math.floor(w*Te),t.height=Math.floor(z*Te),te===!0&&(t.style.width=w+"px",t.style.height=z+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(De*Te,Ge*Te).floor()},this.setDrawingBufferSize=function(w,z,te){De=w,Ge=z,Te=te,t.width=Math.floor(w*te),t.height=Math.floor(z*te),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(y===On){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(le)},this.getViewport=function(w){return w.copy($e)},this.setViewport=function(w,z,te,q){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,z,te,q),Fe.viewport(le.copy($e).multiplyScalar(Jt()).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,z,te,q){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,z,te,q),Fe.scissor(Ee.copy(Ye).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(w){Fe.setScissorTest(ot=w)},this.setOpaqueSort=function(w){je=w},this.setTransparentSort=function(w){Pt=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,te=!0){let q=0;if(w){let Y=!1;if(he!==null){const Ce=he.texture.format;Y=m.has(Ce)}if(Y){const Ce=he.texture.type,He=g.has(Ce),Pe=k.getClearColor(),Ue=k.getClearAlpha(),We=Pe.r,it=Pe.g,st=Pe.b;He?(S[0]=We,S[1]=it,S[2]=st,S[3]=Ue,V.clearBufferuiv(V.COLOR,0,S)):(P[0]=We,P[1]=it,P[2]=st,P[3]=Ue,V.clearBufferiv(V.COLOR,0,P))}else q|=V.COLOR_BUFFER_BIT}z&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),k.dispose(),Le.dispose(),ce.dispose(),et.dispose(),Je.dispose(),F.dispose(),ve.dispose(),Z.dispose(),Ae.dispose(),Xe.dispose(),fe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",nr),Me.removeEventListener("sessionend",Ni),Kn.stop()};function Ze(w){w.preventDefault(),Wa("WebGLRenderer: Context Lost."),$=!0}function dt(){Wa("WebGLRenderer: Context Restored."),$=!1;const w=Ht.autoReset,z=be.enabled,te=be.autoUpdate,q=be.needsUpdate,Y=be.type;lt(),Ht.autoReset=w,be.enabled=z,be.autoUpdate=te,be.needsUpdate=q,be.type=Y}function Ne(w){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){const z=w.target;z.removeEventListener("dispose",wt),Ct(z)}function Ct(w){ri(w),Je.remove(w)}function ri(w){const z=Je.get(w).programs;z!==void 0&&(z.forEach(function(te){fe.releaseProgram(te)}),w.isShaderMaterial&&fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,te,q,Y,Ce){z===null&&(z=Cn);const He=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Pe=hs(w,z,te,q,Y);Fe.setMaterial(q,He);let Ue=te.index,We=1;if(q.wireframe===!0){if(Ue=Z.getWireframeAttribute(te),Ue===void 0)return;We=2}const it=te.drawRange,st=te.attributes.position;let ze=it.start*We,pt=(it.start+it.count)*We;Ce!==null&&(ze=Math.max(ze,Ce.start*We),pt=Math.min(pt,(Ce.start+Ce.count)*We)),Ue!==null?(ze=Math.max(ze,0),pt=Math.min(pt,Ue.count)):st!=null&&(ze=Math.max(ze,0),pt=Math.min(pt,st.count));const Bt=pt-ze;if(Bt<0||Bt===1/0)return;Ae.setup(Y,q,Pe,te,Ue);let Ut,At=oe;if(Ue!==null&&(Ut=b.get(Ue),At=we,At.setIndex(Ut)),Y.isMesh)q.wireframe===!0?(Fe.setLineWidth(q.wireframeLinewidth*Jt()),At.setMode(V.LINES)):At.setMode(V.TRIANGLES);else if(Y.isLine){let nn=q.linewidth;nn===void 0&&(nn=1),Fe.setLineWidth(nn*Jt()),Y.isLineSegments?At.setMode(V.LINES):Y.isLineLoop?At.setMode(V.LINE_LOOP):At.setMode(V.LINE_STRIP)}else Y.isPoints?At.setMode(V.POINTS):Y.isSprite&&At.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))At.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const nn=Y._multiDrawStarts,Ve=Y._multiDrawCounts,sn=Y._multiDrawCount,Tt=Ue?b.get(Ue).bytesPerElement:1,zn=Je.get(q).currentProgram.getUniforms();for(let rn=0;rn<sn;rn++)zn.setValue(V,"_gl_DrawID",rn),At.render(nn[rn]/Tt,Ve[rn])}else if(Y.isInstancedMesh)At.renderInstances(ze,Bt,Y.count);else if(te.isInstancedBufferGeometry){const nn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ve=Math.min(te.instanceCount,nn);At.renderInstances(ze,Bt,Ve)}else At.render(ze,Bt)};function vt(w,z,te,q){G!==null&&w.isNodeMaterial&&G.setObject(q,w),Rt===!0&&ue.setState(w,te,!1),w.transparent===!0&&w.side===fi&&w.forceSinglePass===!1?(w.side=In,w.needsUpdate=!0,Ui(w,z,q),w.side=Zi,w.needsUpdate=!0,Ui(w,z,q),w.side=fi):Ui(w,z,q)}this.compile=function(w,z,te=null){te===null&&(te=w),G!==null&&G.renderStart(w,z,te),E=ce.get(te),E.init(z),A.push(E),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==te&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Vt=this.localClippingEnabled,Rt=ue.init(this.clippingPlanes,Vt),Rt===!0&&ue.setGlobalState(this.clippingPlanes,z),G!==null&&be.render(E.state.shadowsArray,te,z);const q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){const Pe=Ce[He];vt(Pe,te,z,Y),q.add(Pe)}else vt(Ce,te,z,Y),q.add(Ce)}),E=A.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(w,z,te=null){const q=this.compile(w,z,te);return new Promise(Y=>{function Ce(){if(q.forEach(function(He){const Ue=Je.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&q.delete(He)}),q.size===0){Y(w);return}setTimeout(Ce,10)}kt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let es=null;function zr(w){es&&es(w)}function nr(){Kn.stop()}function Ni(){Kn.start()}const Kn=new Ph;Kn.setAnimationLoop(zr),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(w){es=w,Me.setAnimationLoop(w),w===null?Kn.stop():Kn.start()},Me.addEventListener("sessionstart",nr),Me.addEventListener("sessionend",Ni),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;G!==null&&G.renderStart(w,z);const te=Me.enabled===!0&&Me.isPresenting===!0,q=B!==null&&(he===null||te)&&B.begin(U,he);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(z),z=Me.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,z,he),E=ce.get(w,A.length),E.init(z),E.state.textureUnits=et.getTextureUnits(),A.push(E),It.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?zt.setFromArrayCamera(z):tt.setFromProjectionMatrix(It,Qn,z.reversedDepth),Vt=this.localClippingEnabled,Rt=ue.init(this.clippingPlanes,Vt),C=Le.get(w,v.length),C.init(),v.push(C),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){const He=U.xr.getDepthSensingMesh();He!==null&&us(He,z,-1/0,U.sortObjects)}us(w,z,0,U.sortObjects),C.finish(),G!==null&&G.updateLights(E.state.lightsArray),U.sortObjects===!0&&C.sort(je,Pt),Tn=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Tn&&k.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ue.beginShadows();const Y=E.state.shadowsArray;if(be.render(Y,w,z),Rt===!0&&ue.endShadows(),(q&&B.hasRenderPass())===!1){const He=C.opaque,Pe=C.transmissive;if(E.setupLights(),z.isArrayCamera){const Ue=z.cameras;if(Pe.length>0)for(let We=0,it=Ue.length;We<it;We++){const st=Ue[We];$r(He,Pe,w,st)}Tn&&k.render(w);for(let We=0,it=Ue.length;We<it;We++){const st=Ue[We];jt(C,w,st,st.viewport)}}else Pe.length>0&&$r(He,Pe,w,z),Tn&&k.render(w),jt(C,w,z)}he!==null&&J===0&&(et.updateMultisampleRenderTarget(he),et.updateRenderTargetMipmap(he)),q&&B.end(U),w.isScene===!0&&w.onAfterRender(U,w,z),Ae.resetDefaultState(),K=-1,se=null,A.pop(),A.length>0?(E=A[A.length-1],et.setTextureUnits(E.state.textureUnits),Rt===!0&&ue.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,G!==null&&G.renderEnd()};function us(w,z,te,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const He=z.isArrayCamera?zt:tt;if(!w.frustumCulled||w.intersectsFrustum(He)){q&&qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);const Pe=ve.update(w),Ue=w.material;Ue.visible&&C.push(w,Pe,Ue,te,qt.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){const He=z.isArrayCamera?zt:tt;if(!w.frustumCulled||w.intersectsFrustum(He)){const Pe=ve.update(w),Ue=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qt.copy(w.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),qt.copy(Pe.boundingSphere.center)),qt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(Ue)){const We=Pe.groups;for(let it=0,st=We.length;it<st;it++){const ze=We[it],pt=Ue[ze.materialIndex];pt&&pt.visible&&C.push(w,Pe,pt,te,qt.z,ze,z)}}else Ue.visible&&C.push(w,Pe,Ue,te,qt.z,null,z)}}}const Ce=w.children;for(let He=0,Pe=Ce.length;He<Pe;He++)us(Ce[He],z,te,q)}function jt(w,z,te,q){const{opaque:Y,transmissive:Ce,transparent:He}=w;E.setupLightsView(te),Rt===!0&&ue.setGlobalState(U.clippingPlanes,te),q&&Fe.viewport(le.copy(q)),Y.length>0&&Ln(Y,z,te),Ce.length>0&&Ln(Ce,z,te),He.length>0&&Ln(He,z,te),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function $r(w,z,te,q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){const ze=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new ei(1,1,{generateMipmaps:!0,type:ze?xi:On,minFilter:mi,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Ce=E.state.transmissionRenderTarget[q.id],He=q.viewport||le;Ce.setSize(He.z*U.transmissionResolutionScale,He.w*U.transmissionResolutionScale);const Pe=U.getRenderTarget(),Ue=U.getActiveCubeFace(),We=U.getActiveMipmapLevel();U.setRenderTarget(Ce),U.getClearColor(ee),Re=U.getClearAlpha(),Re<1&&U.setClearColor(16777215,.5),U.clear(),Tn&&k.render(te);const it=U.toneMapping;U.toneMapping=Pi;const st=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Rt===!0&&ue.setGlobalState(U.clippingPlanes,q),Ln(w,te,q),et.updateMultisampleRenderTarget(Ce),et.updateRenderTargetMipmap(Ce),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let pt=0,Bt=z.length;pt<Bt;pt++){const Ut=z[pt],{object:At,geometry:nn,material:Ve,group:sn}=Ut;if(Ve.side===fi&&At.layers.test(q.layers)){const Tt=Ve.side;Ve.side=In,Ve.needsUpdate=!0,Lt(At,te,q,nn,Ve,sn),Ve.side=Tt,Ve.needsUpdate=!0,ze=!0}}ze===!0&&(et.updateMultisampleRenderTarget(Ce),et.updateRenderTargetMipmap(Ce))}U.setRenderTarget(Pe,Ue,We),U.setClearColor(ee,Re),st!==void 0&&(q.viewport=st),U.toneMapping=it}function Ln(w,z,te){const q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Ce=w.length;Y<Ce;Y++){const He=w[Y],{object:Pe,geometry:Ue,group:We}=He;let it=He.material;it.allowOverride===!0&&q!==null&&(it=q),Pe.layers.test(te.layers)&&Lt(Pe,z,te,Ue,it,We)}}function Lt(w,z,te,q,Y,Ce){G!==null&&Y.isNodeMaterial&&G.setObject(w,Y),w.onBeforeRender(U,z,te,q,Y,Ce),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(U,z,te,q,w,Ce),Y.transparent===!0&&Y.side===fi&&Y.forceSinglePass===!1?(Y.side=In,Y.needsUpdate=!0,U.renderBufferDirect(te,z,q,Y,w,Ce),Y.side=Zi,Y.needsUpdate=!0,U.renderBufferDirect(te,z,q,Y,w,Ce),Y.side=fi):U.renderBufferDirect(te,z,q,Y,w,Ce),w.onAfterRender(U,z,te,q,Y,Ce)}function Fi(w){let z=0;for(const te of w)te.texture!==null&&z++;return z}function Ui(w,z,te){z.isScene!==!0&&(z=Cn);const q=Je.get(w),Y=E.state.lights,Ce=E.state.shadowsArray,He=Y.state.version,Pe=fe.getParameters(w,Y.state,Ce,z,te,E.state.lightProbeGridArray),Ue=fe.getProgramCacheKey(Pe);let We=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;const it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=F.get(w.envMap||q.environment,it),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",wt),We=new Map,q.programs=We,q.programVariants=new Map);let st=We.get(Ue);if(st!==void 0){if(q.currentProgram===st&&q.lightsStateVersion===He)return ts(w,Pe),st}else Pe.uniforms=fe.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,te,Pe),w.onBeforeCompile(Pe,U),st=fe.acquireProgram(Pe,Ue),We.set(Ue,st),q.uniforms=Pe.uniforms;const ze=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=ue.uniform),ts(w,Pe),q.needsLights=io(w),q.lightsStateVersion=He,q.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Fi(E.state.lightProbeGridArray),q.currentProgram=st,q.uniformsList=null,st}function Hr(w,z,te,q,Y){const Ce=Je.get(w),He=Ce.currentProgram.id+","+q+","+Y;let Pe=Ce.programVariants.get(He);return Pe===void 0?(Pe=Ui(w,z,te),Ce.programVariants.set(He,Pe)):(Ce.currentProgram=Pe,Ce.uniformsList=null,Ce.outputColorSpace=q,Ce.toneMapping=Y),Pe}function yn(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=Oa.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function ts(w,z){const te=Je.get(w);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function hs(w,z,te,q,Y){z.isScene!==!0&&(z=Cn),et.resetTextureUnits();const Ce=z.fog,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Pe=he===null?U.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:St.workingColorSpace,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,We=F.get(q.envMap||He,Ue),it=q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,st=!!te.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!te.morphAttributes.position,pt=!!te.morphAttributes.normal,Bt=!!te.morphAttributes.color;let Ut=Pi;q.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ut=U.toneMapping);const At=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,nn=At!==void 0?At.length:0,Ve=Je.get(q),sn=E.state.lights;if(Rt===!0&&(Vt===!0||w!==se)){const Gt=w===se&&q.id===K;ue.setState(q,w,Gt)}let Tt=!1,zn=!1;q.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==sn.state.version||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isBatchedMesh&&Ve.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ve.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==We||q.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ue.numPlanes||Ve.numIntersection!==ue.numIntersection)||Ve.vertexAlphas!==it||Ve.vertexTangents!==st||Ve.morphTargets!==ze||Ve.morphNormals!==pt||Ve.morphColors!==Bt||Ve.morphTargetsCount!==nn||Ve.numLightProbeGrids!==Fi(E.state.lightProbeGridArray)?Tt=!0:(Ve.outputColorSpace!==Pe||Ve.toneMapping!==Ut)&&(zn=!0):(Tt=!0,Ve.__version=q.version);let rn=Ve.currentProgram;(Tt===!0||zn===!0)&&(rn=zn===!0?Hr(q,z,Y,Pe,Ut):Ui(q,z,Y),G&&q.isNodeMaterial&&G.onUpdateProgram(q,rn,Ve));let Qt=!1,$n=!1,Dn=!1;const bt=rn.getUniforms(),an=Ve.uniforms;if(Fe.useProgram(rn.program)&&(Qt=!0,$n=!0,Dn=!0),q.id!==K&&(K=q.id,$n=!0),Qt||se!==w){Fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),bt.setValue(V,"projectionMatrix",w.projectionMatrix),bt.setValue(V,"viewMatrix",w.matrixWorldInverse);const en=bt.map.cameraPosition;en!==void 0&&en.setValue(V,dn.setFromMatrixPosition(w.matrixWorld)),xt.logarithmicDepthBuffer&&bt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),se!==w&&(se=w,$n=!0,Dn=!0)}if(Ve.needsLights&&(sn.state.sunShadowMap.length>0&&bt.setValue(V,"sunShadowMap",sn.state.sunShadowMap,et),sn.state.directionalShadowMap.length>0&&bt.setValue(V,"directionalShadowMap",sn.state.directionalShadowMap,et),sn.state.spotShadowMap.length>0&&bt.setValue(V,"spotShadowMap",sn.state.spotShadowMap,et),sn.state.pointShadowMap.length>0&&bt.setValue(V,"pointShadowMap",sn.state.pointShadowMap,et)),Y.isSkinnedMesh){bt.setOptional(V,Y,"bindMatrix"),bt.setOptional(V,Y,"bindMatrixInverse");const Gt=Y.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),bt.setValue(V,"boneTexture",Gt.boneTexture,et))}Y.isBatchedMesh&&(bt.setOptional(V,Y,"batchingTexture"),bt.setValue(V,"batchingTexture",Y._matricesTexture,et),bt.setOptional(V,Y,"batchingIdTexture"),bt.setValue(V,"batchingIdTexture",Y._indirectTexture,et),bt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(V,"batchingColorTexture",Y._colorsTexture,et));const Pn=te.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&de.update(Y,te,rn),($n||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,bt.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(an.envMapIntensity.value=z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=aM()),$n){if(bt.setValue(V,"toneMappingExposure",U.toneMappingExposure),Ve.needsLights&&fs(an,Dn),Ce&&q.fog===!0&&Se.refreshFogUniforms(an,Ce),Se.refreshMaterialUniforms(an,q,Te,Ge,E.state.transmissionRenderTarget[w.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Gt=T;let en=0;for(const Kt of E.state.lightProbeGridArray)Kt.texture!==null&&(Gt.textures[en]=Kt.texture,Gt.min[en]=Kt.boundingBox.min,Gt.max[en]=Kt.boundingBox.max,Gt.resolution[en]=Kt.resolution,en++);for(const Kt in Gt)Gt[Kt].length=en;an.probesSH.value=Gt.textures,an.probesMin.value=Gt.min,an.probesMax.value=Gt.max,an.probesResolution.value=Gt.resolution}Oa.upload(V,yn(Ve),an,et)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Oa.upload(V,yn(Ve),an,et),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(V,"center",Y.center),bt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(V,"normalMatrix",Y.normalMatrix),bt.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Gt=q.uniformsGroups;for(let en=0,Kt=Gt.length;en<Kt;en++){const ir=Gt[en];Xe.update(ir,rn),Xe.bind(ir,rn)}}return rn}function fs(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function io(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(w,z,te){const q=Je.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Je.get(w.texture).__webglTexture=z,Je.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:te,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const te=Je.get(w);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,te=0){he=w,H=z,J=te;let q=null,Y=!1,Ce=!1;if(w){const Pe=Je.get(w);if(Pe.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(V.FRAMEBUFFER,Pe.__webglFramebuffer),le.copy(w.viewport),Ee.copy(w.scissor),Be=w.scissorTest,Fe.viewport(le),Fe.scissor(Ee),Fe.setScissorTest(Be),K=-1;return}else if(Pe.__webglFramebuffer===void 0)et.setupRenderTarget(w);else if(Pe.__hasExternalTextures)et.rebindTextures(w,Je.get(w.texture).__webglTexture,Je.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const it=w.depthTexture;if(Pe.__boundDepthTexture!==it){if(it!==null&&Je.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(w)}}const Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);const We=Je.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[z])?q=We[z][te]:q=We[z],Y=!0):w.samples>0&&et.useMultisampledRTT(w)===!1?q=Je.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[te]:q=We,le.copy(w.viewport),Ee.copy(w.scissor),Be=w.scissorTest}else le.copy($e).multiplyScalar(Te).floor(),Ee.copy(Ye).multiplyScalar(Te).floor(),Be=ot;if(te!==0&&(q=Q),Fe.bindFramebuffer(V.FRAMEBUFFER,q)&&Fe.drawBuffers(w,q),Fe.viewport(le),Fe.scissor(Ee),Fe.setScissorTest(Be),Y){const Pe=Je.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,te)}else if(Ce){const Pe=z;for(let Ue=0;Ue<w.textures.length;Ue++){const We=Je.get(w.textures[Ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ue,We.__webglTexture,te,Pe)}}else if(w!==null&&te!==0){const Pe=Je.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,te)}K=-1};function Bn(w){const z=Je.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=xt.textureFormatReadable(w.format),z.__typeReadable=xt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,te,q,Y,Ce,He,Pe=0){if(!(w&&w.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Fe.bindFramebuffer(V.FRAMEBUFFER,Ue);try{const We=w.textures[Pe],it=We.format,st=We.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);const ze=Bn(We);if(ze.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&te>=0&&te<=w.height-Y&&V.readPixels(z,te,q,Y,ye.convert(it),ye.convert(st),Ce)}finally{const We=he!==null?Je.get(he).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,z,te,q,Y,Ce,He,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(z>=0&&z<=w.width-q&&te>=0&&te<=w.height-Y){Fe.bindFramebuffer(V.FRAMEBUFFER,Ue);const We=w.textures[Pe],it=We.format,st=We.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);const ze=Bn(We);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.bufferData(V.PIXEL_PACK_BUFFER,Ce.byteLength,V.STREAM_READ),V.readPixels(z,te,q,Y,ye.convert(it),ye.convert(st),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Bt=he!==null?Je.get(he).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,Bt);const Ut=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Cp(V,Ut,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ce),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(pt),V.deleteSync(Ut),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,te=0){const q=Math.pow(2,-te),Y=Math.floor(w.image.width*q),Ce=Math.floor(w.image.height*q),He=z!==null?z.x:0,Pe=z!==null?z.y:0;et.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,He,Pe,Y,Ce),Fe.unbindTexture()},this.copyTextureToTexture=function(w,z,te=null,q=null,Y=0,Ce=0){let He,Pe,Ue,We,it,st,ze,pt,Bt;const Ut=w.isCompressedTexture?w.mipmaps[Ce]:w.image;if(te!==null)He=te.max.x-te.min.x,Pe=te.max.y-te.min.y,Ue=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,it=te.min.y,st=te.isBox3?te.min.z:0;else{const bt=Math.pow(2,-Y);He=Math.floor(Ut.width*bt),Pe=Math.floor(Ut.height*bt),w.isDataArrayTexture?Ue=Ut.depth:w.isData3DTexture?Ue=Math.floor(Ut.depth*bt):Ue=1,We=0,it=0,st=0}q!==null?(ze=q.x,pt=q.y,Bt=q.z):(ze=0,pt=0,Bt=0);const At=ye.convert(z.format),nn=ye.convert(z.type);let Ve;z.isData3DTexture?(et.setTexture3D(z,0),Ve=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(et.setTexture2DArray(z,0),Ve=V.TEXTURE_2D_ARRAY):(et.setTexture2D(z,0),Ve=V.TEXTURE_2D),Fe.activeTexture(V.TEXTURE0),Fe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Fe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Fe.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);const sn=Fe.getParameter(V.UNPACK_ROW_LENGTH),Tt=Fe.getParameter(V.UNPACK_IMAGE_HEIGHT),zn=Fe.getParameter(V.UNPACK_SKIP_PIXELS),rn=Fe.getParameter(V.UNPACK_SKIP_ROWS),Qt=Fe.getParameter(V.UNPACK_SKIP_IMAGES);Fe.pixelStorei(V.UNPACK_ROW_LENGTH,Ut.width),Fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ut.height),Fe.pixelStorei(V.UNPACK_SKIP_PIXELS,We),Fe.pixelStorei(V.UNPACK_SKIP_ROWS,it),Fe.pixelStorei(V.UNPACK_SKIP_IMAGES,st);const $n=w.isDataArrayTexture||w.isData3DTexture,Dn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const bt=Je.get(w),an=Je.get(z),Pn=Je.get(bt.__renderTarget),Gt=Je.get(an.__renderTarget);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let en=0;en<Ue;en++)$n&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.get(w).__webglTexture,Y,st+en),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.get(z).__webglTexture,Ce,Bt+en)),V.blitFramebuffer(We,it,We+He,it+Pe,ze,pt,ze+He,pt+Pe,V.DEPTH_BUFFER_BIT,V.NEAREST);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Je.has(w)){const bt=Je.get(w),an=Je.get(z);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,O),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,ie);for(let Pn=0;Pn<Ue;Pn++)$n?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bt.__webglTexture,Y,st+Pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bt.__webglTexture,Y),Dn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,an.__webglTexture,Ce,Bt+Pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,an.__webglTexture,Ce),Y!==0?V.blitFramebuffer(We,it,We+He,it+Pe,ze,pt,ze+He,pt+Pe,V.COLOR_BUFFER_BIT,V.NEAREST):Dn?V.copyTexSubImage3D(Ve,Ce,ze,pt,Bt+Pn,We,it,He,Pe):V.copyTexSubImage2D(Ve,Ce,ze,pt,We,it,He,Pe);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Dn?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Ve,Ce,ze,pt,Bt,He,Pe,Ue,At,nn,Ut.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ve,Ce,ze,pt,Bt,He,Pe,Ue,At,Ut.data):V.texSubImage3D(Ve,Ce,ze,pt,Bt,He,Pe,Ue,At,nn,Ut):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ce,ze,pt,He,Pe,At,nn,Ut.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ce,ze,pt,Ut.width,Ut.height,At,Ut.data):V.texSubImage2D(V.TEXTURE_2D,Ce,ze,pt,He,Pe,At,nn,Ut);Fe.pixelStorei(V.UNPACK_ROW_LENGTH,sn),Fe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt),Fe.pixelStorei(V.UNPACK_SKIP_PIXELS,zn),Fe.pixelStorei(V.UNPACK_SKIP_ROWS,rn),Fe.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt),Ce===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Ve),Fe.unbindTexture()},this.initRenderTarget=function(w){Je.get(w).__webglFramebuffer===void 0&&et.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?et.setTextureCube(w,0):w.isData3DTexture?et.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?et.setTexture2DArray(w,0):et.setTexture2D(w,0),Fe.unbindTexture()},this.resetState=function(){H=0,J=0,he=null,Fe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}function Eu(i,e){if(e===_p)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zl||e===rh){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===zl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Hh(i){const e=new Map,t=new Map,n=i.clone();return Gh(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gh(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Gh(i.children[n],e.children[n],t)}class oM extends er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new Tu(t,yt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tu(t,yt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wM(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Er.extractUrlBase(e);a=Er.resolveURL(l,this.path)}else a=Er.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ch(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Vh){try{a[yt.KHR_BINARY_GLTF]=new AM(e)}catch(h){s&&s(h);return}r=JSON.parse(a[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new zM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case yt.KHR_MATERIALS_UNLIT:a[h]=new dM;break;case yt.KHR_DRACO_MESH_COMPRESSION:a[h]=new RM(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:a[h]=new CM;break;case yt.KHR_MESH_QUANTIZATION:a[h]=new LM;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function lM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class cM{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new nt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],kn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new eg(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jm(u),l.distance=h;break;case"spot":l=new Zm(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class dM{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return ks}extendParams(e,t,n){const s=[];e.color=new nt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vn))}return Promise.all(s)}}class uM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class hM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ht(r,r)}return Promise.all(s)}}class fM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class pM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class mM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class gM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],kn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,vn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class _M{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class xM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(r[0],r[1],r[2],kn),Promise.all(s)}}class vM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class MM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(r[0],r[1],r[2],kn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,vn)),Promise.all(s)}}class yM{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class SM{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class bM{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class EM{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class TM{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Tu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}}class wM{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(const _ of h){const y=new ft,m=new W,g=new Di,S=new W(1,1,1),P=new ym(_.geometry,_.material,f);for(let C=0;C<f;C++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,C),c.SCALE&&S.fromBufferAttribute(c.SCALE,C),P.setMatrixAt(C,y.compose(m,g,S));let T=null;for(const C in c)if(C==="_COLOR_0"){const E=c[C];P.instanceColor=new Xa(E.array,E.itemSize,E.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(T===null){const v=P.geometry;T=new gn,T.name=v.name;for(const A in v.attributes)T.setAttribute(A,v.attributes[A]);for(const A in v.morphAttributes)T.morphAttributes[A]=v.morphAttributes[A];v.index!==null&&T.setIndex(v.index),T.morphTargetsRelative=v.morphTargetsRelative;for(const A of v.groups)T.addGroup(A.start,A.count,A.materialIndex);v.boundingBox!==null&&(T.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(T.boundingSphere=v.boundingSphere.clone()),T.drawRange.start=v.drawRange.start,T.drawRange.count=v.drawRange.count,T.userData=Object.assign({},v.userData),P.geometry=T}const E=c[C];T.setAttribute(C,new Xa(E.array,E.itemSize,E.normalized))}Xt.prototype.copy.call(P,_),this.parser.assignFinalMaterial(P),p.push(P)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Vh="glTF",fr=12,wu={JSON:1313821514,BIN:5130562};class AM{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,fr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-fr,r=new DataView(e,fr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===wu.JSON){const l=new Uint8Array(e,fr+a,o);this.content=n.decode(l)}else if(c===wu.BIN){const l=fr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class RM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Xl[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Xl[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],p=Gs[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(const _ in p.attributes){const y=p.attributes[_],m=c[_];m!==void 0&&(y.normalized=m)}h(p)},o,l,kn,f)})})}}class CM{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class LM{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}}class Wh extends Js{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,_=e*l,y=_-l,m=-2*p+3*f,g=p-f,S=1-m,P=g-f+h;for(let T=0;T!==o;T++){const C=a[y+T+o],E=a[y+T+c]*u,v=a[_+T+o],A=a[_+T]*u;r[T]=S*C+P*E+m*v+g*A}return r}}const PM=new Di;class IM extends Wh{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return PM.fromArray(r).normalize().toArray(r),r}}const Vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Au={9728:on,9729:Mn,9984:ju,9985:Ia,9986:xr,9987:mi},Ru={33071:pi,33648:$a,10497:Xs},Yo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},DM={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},Zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function NM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zi})),i.DefaultMaterial}function as(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function FM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function UM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OM(i){let e;const t=i.extensions&&i.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jo(t.attributes):e=i.indices+":"+Jo(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Jo(i.targets[n]);return e}function Jo(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ql(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const BM=new ft;class zM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Km(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new tg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ch(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return as(r,o,s),ui(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Er.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Yo[s.type],o=Gs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new qn(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Yo[s.type],l=Gs[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let y,m;if(p&&p!==h){const g=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let P=t.cache.get(S);P||(y=new l(o,g*p,s.count*p/u),P=new hm(y,p/u),t.cache.add(S,P)),m=new uc(P,c,f%p/u,_)}else o===null?y=new l(s.count*c):y=new l(o,f,s.count*c),m=new qn(y,c,_);if(s.sparse!==void 0){const g=Yo.SCALAR,S=Gs[s.sparse.indices.componentType],P=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,C=new S(a[1],P,s.sparse.count*g),E=new l(a[2],T,s.sparse.count*c);o!==null&&(m=new qn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,A=C.length;v<A;v++){const B=C[v];if(m.setX(B,E[v*c]),c>=2&&m.setY(B,E[v*c+1]),c>=3&&m.setZ(B,E[v*c+2]),c>=4&&m.setW(B,E[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Au[f.magFilter]||Mn,u.minFilter=Au[f.minFilter]||mi,u.wrapS=Ru[f.wrapS]||Xs,u.wrapT=Ru[f.wrapT]||Xs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==on&&u.minFilter!==Mn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,_){t.parse(f,p,_)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,_){let y=p;t.isImageBitmapLoader===!0&&(y=function(m){const g=new mn(m);g.needsUpdate=!0,p(g)}),t.load(Er.resolveURL(f,r.path),y,void 0,_)})})}const h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),ui(f,a),f.userData.mimeType=a.mimeType||kM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new _h,gi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new mc,gi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xc}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[yt.KHR_MATERIALS_UNLIT]){const h=s[yt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new nt(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],kn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,vn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=fi);const u=r.alphaMode||Zo.OPAQUE;if(u===Zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Zo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ks&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ht(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ks&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ks){const h=r.emissiveFactor;o.emissive=new nt().setRGB(h[0],h[1],h[2],kn)}return r.emissiveTexture!==void 0&&a!==ks&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vn)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),ui(h,r),t.associations.set(h,{materials:e}),r.extensions&&as(s,h,r),h})}createUniqueName(e){const t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Cu(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=OM(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Cu(new gn,l,t),l.mode===Vn.TRIANGLE_STRIP?f=f.then(p=>Eu(p,rh)):l.mode===Vn.TRIANGLE_FAN&&(f=f.then(p=>Eu(p,zl))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?NM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,_=u.length;p<_;p++){const y=u[p],m=a[p];let g;const S=l[p];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0){const P=r.isSkinnedMesh===!0,T=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");P&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=P&&T?new xm(y,S):new ti(y,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Vn.LINES)g=new gh(y,S);else if(m.mode===Vn.LINE_STRIP)g=new gc(y,S);else if(m.mode===Vn.LINE_LOOP)g=new bm(y,S);else if(m.mode===Vn.POINTS)g=new Em(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&UM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ui(g,r),m.extensions&&as(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,_=h.length;p<_;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&as(s,h[0],r),h[0];const f=new ls;r.extensions&&as(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,_=h.length;p<_;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Un(Xp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const f=new ft;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new fc(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const p=s.channels[h],_=s.samplers[p.sampler],y=p.target,m=y.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,S=s.parameters!==void 0?s.parameters[_.output]:_.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",S)),l.push(_),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],p=h[1],_=h[2],y=h[3],m=h[4],g=[];for(let P=0,T=f.length;P<T;P++){const C=f[P],E=p[P],v=_[P],A=y[P],B=m[P];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();const U=n._createAnimationTracks(C,E,v,A,B);if(U)for(let $=0;$<U.length;$++)g.push(U[$])}const S=new $m(r,void 0,g);return ui(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,BM)});for(let p=0,_=h.length;p<_;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,_=h[0];u.pivot=new W().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new mh:l.length>1?u=new ls:l.length===1?u=l[0]:u=new Xt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ui(u,r),r.extensions&&as(n,u,r),r.matrix!==void 0){const h=new ft;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new ls;n.name&&(r.name=s.createUniqueName(n.name)),ui(r,n),n.extensions&&as(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const f=c[u];f.parent!==null?r.add(Hh(f)):r.add(f)}const l=u=>{const h=new Map;for(const[f,p]of s.associations)(f instanceof gi||f instanceof mn)&&h.set(f,p);return u.traverse(f=>{const p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Hi[r.path]===Hi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Hi[r.path]){case Hi.weights:u=Dr;break;case Hi.rotation:u=Nr;break;case Hi.translation:case Hi.scale:u=Ya;break;default:switch(n.itemSize){case 1:u=Dr;break;case 2:case 3:default:u=Ya;break}break}const h=s.interpolation!==void 0?DM[s.interpolation]:Cr,f=this._getArrayFromAccessor(n);for(let p=0,_=c.length;p<_;p++){const y=new u(c[p]+"."+Hi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ql(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Nr?IM:Wh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $M(i,e,t){const n=e.attributes,s=new ni;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new W(c[0],c[1],c[2]),new W(l[0],l[1],l[2])),o.normalized){const u=ql(Gs[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new W,c=new W;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const y=ql(Gs[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Mi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Cu(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Xl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return St.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),ui(i,e),$M(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?FM(i,e.targets,t):i})}const HM=[["","Manequim (rápido)"],["f","Mulher"],["m","Homem"]],GM=[["long01","Comprido"],["culturalibre_hair_01","Comprido liso"],["ponytail01","Rabo-de-cavalo"],["rehmanpolanski_hair_bun_brown","Carrapito"],["braid01","Trança"],["elvs_double_mh_braid","Duas tranças"],["bob01","Bob"],["toigo_blunt_bob_with_bangs","Bob com franja"],["short03","Curto (pixie)"],["short02","Curto"],["culturalibre_hair_05","Curto despenteado"],["culturalibre_hair_02","Curto puxado para trás"],["afro01","Afro"],["none","Sem cabelo"]],VM=[["#2a1d15","Castanho escuro"],["#5b3a22","Castanho"],["#0f0c0b","Preto"],["#9c7446","Loiro escuro"],["#d6b47a","Loiro"],["#8a3a1c","Ruivo"],["#8f8b86","Grisalho"],["#e6e1d8","Branco"]],WM=[["clara","Clara"],["media","Média"],["morena","Morena"],["escura","Escura"],["asiatica","Asiática"]],XM=[["casual","Casual"],["elegante","Elegante"],["desporto","Desporto"],["vestido","Vestido (mulher)"]],Lu={f:{casual:"female_casualsuit01",elegante:"female_elegantsuit01",desporto:"female_sportsuit01",vestido:"toigo_halter_dress_midi"},m:{casual:"male_casualsuit02",elegante:"male_elegantsuit01",desporto:"male_casualsuit04",vestido:"male_casualsuit02"}},Pu={clara:["caucasian",""],media:["caucasian","#e3b993"],morena:["caucasian","#b98660"],escura:["african",""],asiatica:["asian",""]},qM={caucasian:{caucasian:1,african:0,asian:0},african:{caucasian:0,african:1,asian:0},asian:{caucasian:0,african:0,asian:1}},KM=i=>i!=null&&i.k?[i.k,i.age||30,i.skin||"clara",i.hair||"",i.hc||"",i.out||"casual"].join("|"):"",Iu=i=>({k:i,age:30,skin:"clara",hair:i==="f"?"long01":"short02",hc:"#2a1d15",out:"casual"});function YM(i){const e=Math.max(1,Math.min(90,+i.age||30)),t=e<30?"young":e<55?"middleage":"old",[n,s]=Pu[i.skin]||Pu.clara,r=i.k==="f"?"female":"male";return{name:"pessoa",gender:i.k==="f"?0:1,...qM[n],skin:`${t}_${n}_${r}`,...s?{skinTint:s}:{},hair:i.hair||(i.k==="f"?"long01":"short02"),hairTint:i.hc||"#2a1d15",hairColor:i.hc||"#2a1d15",outfit:(Lu[i.k]||Lu.f)[i.out||"casual"],shoes:"shoes01",eyes:"brown",detail:"medium",facialHair:"none",makeup:0,faceShapes:!1,speechShapes:!1,animations:!1,restPose:"A"}}const ZM="portal-pessoas3d",Xh=()=>new Promise(i=>{try{const e=indexedDB.open(ZM,1);e.onupgradeneeded=()=>e.result.createObjectStore("glb"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function JM(i){const e=await Xh();return e?new Promise(t=>{try{const n=e.transaction("glb").objectStore("glb").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)}catch{t(null)}}):null}async function jM(i,e){const t=await Xh();if(t)try{t.transaction("glb","readwrite").objectStore("glb").put(e,i)}catch{}}const QM="ara3d-0.30",pr=new Map,ey=()=>{try{return localStorage.getItem("ara3d-assets")||void 0}catch{return}};async function ty(i){const e=await new oM().parseAsync(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength),""),t=new ni().setFromObject(e.scene);return{scene:e.scene,height:t.max.y-t.min.y}}function Wy(i,e){const t=`${QM}|${KM(i)}`;return pr.has(t)||(pr.set(t,(async()=>{var o;const n=await JM(t);if(n)try{return await ty(n)}catch{}const{createCharacter:s}=await Ds(async()=>{const{createCharacter:c}=await import("./index-DMvxi7Ie.js");return{createCharacter:c}},__vite__mapDeps([0,1,2,3,4,5,6,7])),r=await s(YM(i),{animations:"none",detail:"medium",assetsUrl:ey(),onProgress:e});(o=r.glb)!=null&&o.length&&jM(t,r.glb);const a=new ni().setFromObject(r.scene);return{scene:r.scene,height:r.height||a.max.y-a.min.y}})()),pr.get(t).catch(()=>pr.delete(t))),pr.get(t).then(({scene:n,height:s})=>{const r=Hh(n);return r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)}),{scene:r,height:s}})}const ka=i=>i*Math.PI/180,Fr=(i,e,t)=>Math.max(e,Math.min(t,i)),Vs=1.6,qh=269,Kh=.3,Du={parede:2.6,porta:2.1,janela:2.6},Ra=[.75,2.15],ny=[["aputure storm 700x",168e3,35],["aputure storm 400x",45800,35],["aputure storm 80c",17500,35],["aputure ls 600d pro",76500,55],["aputure ls 600d",76500,55],["aputure ls 600x pro",50500,55],["aputure ls 300x",15300,55],["nanlite forza 150b",21e3,55],["nanlite forza 150",25400,55],["arri skypanel s60-c",11100,105],["arri 650 plus fresnel",10750,54],["arri 300 plus fresnel",4500,55],["arri 150 fresnel",1500,44]],iy=i=>String(i||"").toLowerCase().replace(/\s+/g," ").trim();function sy(i){if(!i)return null;const e=` ${iy(`${i.brand||""} ${i.name||""}`)} `;return ny.find(([t])=>e.includes(` ${t} `))||null}const ry={"COB / LED pontual":{day:110,bicolor:75,rgb:65,tungsten:75},Fresnel:{tungsten:17,day:50,bicolor:45,rgb:45},HMI:50,"Painel LED":25,Softlight:10,"Tubo LED":10,Prático:6,Tungsténio:20},ay={"COB / LED pontual":55,Fresnel:45,HMI:50,Tungsténio:60},oy=i=>{const e=ry[i.type];return e==null?30:typeof e=="number"?e:e[i.color]||e.day};function Kl(i,e=(i==null?void 0:i.specs)||{}){if(+e.lux1m>0)return{cd:+e.lux1m,beam:+e.beam||50,from:"ficha"};const t=sy(i);if(t)return{cd:t[1],beam:t[2],from:"ficha"};const n=+e.beam||50,s=ay[e.type],r=s?Fr(Math.pow(s/n,1.1),.3,8):1;return{cd:(+e.watts||150)*oy(e)*r,beam:n,from:"estimado"}}const ly=i=>i>=300?0:i>=170?.4:Math.log(.5)/Math.log(Math.cos(ka(Math.min(i,169)/2))),cy={"Full CTO":.63,"3/4 CTO":.7,"1/2 CTO":.8,"1/4 CTO":.89,"1/8 CTO":.94,"Full CTB":.36,"1/2 CTB":.6,"1/4 CTB":.8,"1/8 CTB":.9,"Plus Green":.9,"Minus Green":.85},dy={"COB / LED pontual":.03,Fresnel:.03,HMI:.05,Tungsténio:.03,"Painel LED":.2,Softlight:.5,Prático:.01};function uy(i,{info:e,G:t}){var c;const n=[],s=[],r=[];for(const l of i){const u=ka(l.rot||0),h=Math.cos(u),f=Math.sin(u);if(!l.off){if(l.kind==="light"){const p=e(l),_=p.s||{},y=Kl(p.g,_),m=qi(p.mod),g=qi(p.acc),S=y.cd*Math.min(1,Math.pow(y.beam/55,1.1)),P=ku(p.g);let T=P&&!m?Sf(P,y,tl(l,P,y.beam)):y.cd,C=_.type==="Tubo LED"?(+_.length_m||1.2)*.04:dy[_.type]||.05,E=_.type==="Tubo LED"?{w:+_.length_m||1.2,h:.04}:_.type==="Painel LED"?{w:.65,h:.3}:_.type==="Softlight"?{w:1.2,h:.4}:{w:.18,h:.18,circ:!0};m&&(m.kind==="fresnel"?T=y.cd*2**bf(m,tl(l,m,25)):T=(m.diffusing?S:y.cd)*2**m.stops,m.diffusing?(C=m.round?Math.PI*(m.w/2)**2:m.w*m.h,E={w:m.w,h:m.h,circ:m.round,sphere:m.kind==="lantern"}):(C=Math.max(.02,Math.PI*(m.w/2)**2),E={w:m.w,h:m.w,circ:!0})),g&&(T*=2**g.stops);const v=l.diff&&Os(l.diff);v&&(T*=v.T,v.d>=.5&&C<.25&&(C=.25,E={w:.5,h:.5})),T*=(cy[l.gel]??1)*p.level;const A=ka(+l.tilt||0),B=Math.cos(A);n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:l.height==null||l.height===""?2.2:+l.height,d:[h*B,f*B,Math.sin(A)],I:T,n:ly(p.beam),tube:_.type==="Tubo LED"&&!m,axis:[-f,h,0],area:C,cap:C>=.15,from:P!=null&&P.cdS&&!m?"ficha":y.from,shape:E,cct:p.k||5600,rgb:_.color==="rgb"&&l.rgb?l.rgb:null,mod:(m==null?void 0:m.kind)||null,acc:(g==null?void 0:g.kind)||null,beam:p.beam})}if(l.kind==="natural"){const p=Fr(l.intensity==null||l.intensity===""?100:+l.intensity,0,100)/100;if(l.type==="sol"){const _=ka(l.elev==null||l.elev===""?35:+l.elev);n.push({id:l.id,kind:"sun",indoor:!!l.indoor,E:(+l.lux>0?+l.lux:1e5)*p,r:[h*Math.cos(_),f*Math.cos(_),-Math.sin(_)],cct:+l.cct||5600})}else l.type==="janela"?n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:1.5,d:[h,f,0],I:4e3*p*1.96,n:1,area:1.96,cap:!0,from:"estimado",shape:{w:1.4,h:1.4},cct:+l.cct||6e3,window:!0}):n.push({id:l.id,kind:"sky",x:l.x,y:l.y,E:1e4*p,cct:+l.cct||7e3})}if(l.kind==="mod"){const p=t(l.gear_id),_=qi(p)||{kind:"frame",w:1.2,h:1.2},y=_.w,m=_.h,g=l.fabric??((c=p==null?void 0:p.specs)==null?void 0:c.fabric)??"",S=T=>s.push({id:l.id,type:"seg",x:l.x,y:l.y,ux:-f,uy:h,half:y/2,z0:Math.max(.2,Vs-m/2),z1:Vs+m/2,t:T}),P=(T,C)=>r.push({id:l.id,kind:T,x:l.x,y:l.y,z:Vs,nrm:[h,f,0],A:y*m,w:y,h:m,...C});if(_.kind==="bounce"||/ultrabounce/i.test(g)){const T=Vc[g]||Vc.Branco;S(.05),P("bounce",{rho:T[0],tint:T[1]||null})}else if(_.kind==="flag"||/negativo|duvetyne/i.test(g))S(.02);else{const T=Os(g||(_.kind==="net"?"Single Net":""));if(!T)continue;S(T.T*(1-T.d)+1e-4),T.d>0&&P("frame",{T:T.T*T.d})}}l.kind==="set"&&Du[l.piece]&&s.push({id:l.id,type:"rect",piece:l.piece,x:l.x,y:l.y,c:h,s:f,hw:(+l.w||1)/2,hh:(+l.h||.2)/2,zTop:Du[l.piece],t:l.piece==="janela"?.85:0})}}const a=[];for(const l of s.filter(u=>u.piece==="janela")){const u=s.find(f=>f.piece==="parede"&&Math.abs(f.c*l.s-f.s*l.c)<.17&&Math.abs(-(l.x-f.x)*f.s+(l.y-f.y)*f.c)<Math.max(.3,f.hh+l.hh)&&Math.abs((l.x-f.x)*f.c+(l.y-f.y)*f.s)<f.hw+.05),h={x:l.x,y:l.y,c:l.c,s:l.s,half:l.hw,z0:Ra[0],z1:Ra[1],t:.85};a.push(h),u&&((u.holes||(u.holes=[])).push({u:(l.x-u.x)*u.c+(l.y-u.y)*u.s,half:l.hw,z0:Ra[0],z1:Ra[1],t:.85}),l.merged=!0)}const o={src:n,occ:s.filter(l=>!l.merged),bounces:r,openings:a};for(const l of r){const u=[1,-1].map(h=>Yh(o,l,null,{skip:l.id,surface:[l.nrm[0]*h,l.nrm[1]*h,0]}).E);l.E=u,l.L=l.kind==="bounce"?[l.rho*u[0]/Math.PI,l.rho*u[1]/Math.PI]:[l.T*u[1]/Math.PI,l.T*u[0]/Math.PI]}return o}function hy(i,e,t,n,s,r,a){const o=(g,S)=>{const P=g-i.x,T=S-i.y;return[P*i.c+T*i.s,-P*i.s+T*i.c]},[c,l]=o(e,t),[u,h]=o(s,r),f=u-c,p=h-l;let _=0,y=1;for(const[g,S]of[[-f,c+i.hw],[f,i.hw-c],[-p,l+i.hh],[p,i.hh-l]]){if(g===0){if(S<0)return-1;continue}const P=S/g;if(g<0){if(P>y)return-1;P>_&&(_=P)}else{if(P<_)return-1;P<y&&(y=P)}}const m=(_+y)/2;return n+(a-n)*m>=i.zTop?-1:(i._u=c+f*m,i._z=n+(a-n)*m,m)}function fy(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=i.c,u=i.s,h=o*u-c*l;if(Math.abs(h)<1e-9)return!1;const f=i.x-e,p=i.y-t,_=(f*u-p*l)/h,y=(f*c-p*o)/h;if(_<=0||_>=1||Math.abs(y)>i.half)return!1;const m=n+(a-n)*_;return m>=i.z0&&m<=i.z1}function py(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=o*i.uy-c*i.ux;if(Math.abs(l)<1e-9)return-1;const u=i.x-e,h=i.y-t,f=(u*i.uy-h*i.ux)/l,p=(u*c-h*o)/l;if(f<=0||f>=1||Math.abs(p)>i.half)return-1;const _=n+(a-n)*f;return _>=i.z0&&_<=i.z1?f:-1}function Ba(i,e,t,n,s,r,a,o){var u;const c=Math.hypot(s-e,r-t,a-n)||1;let l=1;for(const h of i.occ){if(h.id===o)continue;const f=h.type==="rect"?hy(h,e,t,n,s,r,a):py(h,e,t,n,s,r,a);if(f>0&&f*c>.2){const p=(u=h.holes)==null?void 0:u.find(_=>Math.abs(h._u-_.u)<=_.half&&h._z>=_.z0&&h._z<=_.z1);if(l*=p?p.t:h.t,l<.005)return 0}}return l}function Yh(i,e,t,{skip:n,surface:s}={}){const r=[];let a=0;const o=(c,l,u)=>{if(!(l>0))return;let h=1;if(s){if(h=u[0]*s[0]+u[1]*s[1]+u[2]*s[2],h<=0)return}else t&&(h=(1+u[0]*t[0]+u[1]*t[1]+u[2]*t[2])/2);const f=l*h;f<1e-6||(a+=f,r.push({id:c,E:f}))};for(const c of i.src){if(c.id===n)continue;if(c.kind==="sun"){const g=[-c.r[0],-c.r[1],-c.r[2]];let S=Ba(i,e.x,e.y,e.z,e.x+g[0]*60,e.y+g[1]*60,e.z+g[2]*60,n);S&&c.indoor&&!(i.openings||[]).some(P=>fy(P,e.x,e.y,e.z,e.x+g[0]*60,e.y+g[1]*60,e.z+g[2]*60))&&(S=0),o(c.id,c.E*S,g);continue}if(c.kind==="sky"){const g=c.x-e.x,S=c.y-e.y,P=1.2,T=Math.hypot(g,S,P)||1,C=Ba(i,e.x,e.y,e.z,c.x,c.y,e.z,n);o(c.id,c.E*Math.max(.15,C),[g/T,S/T,P/T]);continue}const l=e.x-c.x,u=e.y-c.y,h=e.z-c.z,f=Math.hypot(l,u,h)||1e-6,p=[l/f,u/f,h/f];let _;if(c.tube){const g=p[0]*c.axis[0]+p[1]*c.axis[1];_=c.I*Math.sqrt(Math.max(0,1-g*g))}else if(c.n===0)_=c.I;else{const g=p[0]*c.d[0]+p[1]*c.d[1]+p[2]*c.d[2];_=g>0?c.I*Math.pow(g,c.n):0}if(!(_>0))continue;let y=_/Math.max(f,Kh)**2;if(c.cap&&(y=Math.min(y,.9*Math.PI*(c.I/c.area))),y<1e-4)continue;const m=Ba(i,c.x,c.y,c.z,e.x,e.y,e.z,n);m&&o(c.id,y*m,[-p[0],-p[1],-p[2]])}return{E:a,parts:r}}function Zh(i,e,t=null){const n=Yh(i,e,t);for(const s of i.bounces){const r=e.x-s.x,a=e.y-s.y,o=e.z-s.z,c=Math.hypot(r,a,o)||1e-6,l=(r*s.nrm[0]+a*s.nrm[1])/c,u=l>=0?0:1,h=s.L[u],f=Math.abs(l);if(!(h>0)||f<.001)continue;let p=Math.min(h*s.A*f/Math.max(c,Kh)**2,.9*Math.PI*h);const _=Ba(i,s.x,s.y,s.z,e.x,e.y,e.z,s.id);if(p*=_,!(p>1e-4))continue;const y=[-r/c,-a/c,-o/c],m=t?p*(1+y[0]*t[0]+y[1]*t[1]+y[2]*t[2])/2:p;m>1e-6&&(n.E+=m,n.parts.push({id:s.id,E:m}))}return n.parts.sort((s,r)=>r.E-s.E),n}function Jh(i,e,t=1.5){if(!e)return null;const n=e.x-i.x,s=e.y-i.y,r=t-i.z,a=Math.hypot(n,s,r);return a>.001?[n/a,s/a,r/a]:null}const my={iso:800,fps:25,shutter:180,nd:0,t:2.8},jo=[1,1.1,1.3,1.4,1.6,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22],jh=i=>Fr(+i.shutter||180,1,360)/360/(+i.fps||25),Vi=(i,e)=>qh*i*i/((+e.iso||800)*jh(e))*2**(+e.nd||0),gy=(i,e)=>Math.sqrt(Math.max(0,i)/2**(+e.nd||0)*(+e.iso||800)*jh(e)/qh),Nu=[.5,.7,1,1.4,2,2.8,4,5.6,8,11,16,22,32,45,64],Qh=i=>i===1?"⅓":i===2?"⅔":"";function Ps(i){if(!(i>0))return"—";const e=Math.round(2*Math.log2(i)*3),t=Math.floor(e/3),n=t+2;return n<0?"abaixo de T0.5":n>=Nu.length?"acima de T64":`T${Nu[n]}${e-t*3?" "+Qh(e-t*3):""}`}function Ai(i){const e=Math.round(i*3);if(!e)return"0";const t=Math.abs(e),n=Math.floor(t/3);return`${e>0?"+":"−"}${n||""}${Qh(t%3)}`}const pn=i=>(i>=1e5?`${Math.round(i/1e3)} mil`:i>=1e4?`${(Math.round(i/100)/10).toLocaleString("pt-PT")} mil`:i>=100?Math.round(i/10)*10:i>=10?Math.round(i):(Math.round(i*10)/10).toLocaleString("pt-PT"))+" lx";function _y(i,e,t,n){const s=i.src.find(p=>p.id===e);if(!s||s.kind!=="light")return null;const r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,c=Math.hypot(r,a,o)||1,l=[r/c,a/c,o/c];let u;if(s.tube){const p=l[0]*s.axis[0]+l[1]*s.axis[1];u=s.I*Math.sqrt(Math.max(0,1-p*p))}else if(s.n===0)u=s.I;else{const p=l[0]*s.d[0]+l[1]*s.d[1]+l[2]*s.d[2];u=p>0?s.I*Math.pow(p,s.n):0}const h=u/s.area,f=.18*Vi(+n.t||2.8,n)/Math.PI;return{L:h,stops:h>0?Math.log2(h/f):-1/0}}const Yl=[[-4,"#5B3FD0"],[-3,"#3A55E0"],[-2,"#2D8EE8"],[-1,"#2BB9C4"],[0,"#3FC46F"],[1,"#E3D33F"],[2,"#F2993A"],[3,"#E5484D"],[4,"#F4F1E8"]],xy=Object.fromEntries(Yl.map(([i,e])=>[i,[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))]));function vy(i,{x0:e,y0:t,x1:n,y1:s,cells:r=9e3,cam:a=null,camZ:o=1.5,Ereq:c}){const l=Math.max(1,(n-e)*(s-t)),u=Math.max(.08,Math.sqrt(l/r)),h=Math.max(2,Math.ceil((n-e)/u)+1),f=Math.max(2,Math.ceil((s-t)/u)+1),p=new Float32Array(h*f);for(let E=0;E<f;E++)for(let v=0;v<h;v++){const A={x:e+v*u,y:t+E*u,z:Vs};p[E*h+v]=Math.log2(Math.max(.001,Zh(i,A,Jh(A,a,o)).E)/c)}const _=Fr(Math.floor(900/h),2,8),y=(h-1)*_,m=(f-1)*_,g=document.createElement("canvas");g.width=y,g.height=m;const S=g.getContext("2d"),P=S.createImageData(y,m),T=P.data,C=new Int8Array(y*m);for(let E=0;E<m;E++){const v=E/_,A=Math.min(f-2,Math.floor(v)),B=v-A;for(let U=0;U<y;U++){const $=U/_,G=Math.min(h-2,Math.floor($)),Q=$-G,O=p[A*h+G],ie=p[A*h+G+1],H=p[(A+1)*h+G],J=p[(A+1)*h+G+1],he=(O*(1-Q)+ie*Q)*(1-B)+(H*(1-Q)+J*Q)*B;C[E*y+U]=he<-4.5?-9:Fr(Math.round(he),-4,4)}}for(let E=0;E<m;E++)for(let v=0;v<y;v++){const A=C[E*y+v],B=(E*y+v)*4;if(A===-9)continue;const U=v&&C[E*y+v-1]!==A||E&&C[(E-1)*y+v]!==A,[$,G,Q]=xy[A],O=U?.55:1;T[B]=$*O,T[B+1]=G*O,T[B+2]=Q*O,T[B+3]=U?200:A===4?175:105}return S.putImageData(P,0,0),{url:g.toDataURL("image/png"),x:e,y:t,w:(h-1)*u,h:(f-1)*u}}const Ca=()=>Math.random().toString(36).slice(2,10),ci=i=>i*Math.PI/180,Ri=(i,e,t)=>Math.max(e,Math.min(t,i)),Qo=i=>i.intensity==null||i.intensity===""?100:+i.intensity,os={parede:["Parede",4,.15],porta:["Porta",.9,.1],janela:["Janela",1.2,.15],mesa:["Mesa",1.4,.8],sofa:["Sofá",2,.9],cama:["Cama",2,1.6],cadeira:["Cadeira",.5,.5],balcao:["Balcão",3,.7],carro:["Carro",4.5,1.8],barco:["Barco",4,1.5]},mr={"Super 35":24.89,"Full frame":36,"APS-C":23.5,"Micro 4/3":17.3,"65 mm":54.12},Ja=[["","Sem gelatina",0,0],["Full CTO","Full CTO",159,0],["3/4 CTO","3/4 CTO",124,0],["1/2 CTO","1/2 CTO",81,0],["1/4 CTO","1/4 CTO",42,0],["1/8 CTO","1/8 CTO",20,0],["Full CTB","Full CTB",-131,0],["1/2 CTB","1/2 CTB",-68,0],["1/4 CTB","1/4 CTB",-30,0],["1/8 CTB","1/8 CTB",-12,0],["Plus Green","Plus Green",0,0],["Minus Green","Minus Green",0,0],["ND .3","ND 0.3 (−1 stop)",0,1],["ND .6","ND 0.6 (−2 stops)",0,2],["ND .9","ND 0.9 (−3 stops)",0,3]],Is={sol:"Sol",janela:"Luz de janela",ceu:"Céu / ambiente"},Fu=Bu,Uu=Tf,el=[["auto","Da luz chave"],["2700","2700K"],["3200","3200K"],["4300","4300K"],["5600","5600K"],["6500","6500K"]];function La(i){const e=Ri(i||5600,1e3,2e4)/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),s=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307;return`rgb(${[t,n,s].map(r=>Math.round(Ri(r,0,255))).join(",")})`}const Us=i=>Ja.find(e=>e[0]===(i||""))||Ja[0],ef=(i,e)=>{const t=Us(e)[2];return t?Math.round(1e6/(1e6/i+t)/50)*50:i};function My(i,e,t,n={}){var $c,Hc;const{characters:s=[],base:r=""}=n,a={items:[],...t.data||{}},o={sel:null,view:null,drag:null,anim:null,playing:!1,markFor:null,viewCam:null,lux:!1};try{o.layers=!!localStorage.getItem("portal-lm-layers")}catch{}let c=[],l=[],u=[],h=[];const f=d=>l.find(x=>x.id===d),p=d=>{const x=String(d??"").replace(",",".").match(/\d+(?:\.\d+)?/);if(!x)return null;let M=+x[0];return M>3&&(M/=100),M>=.5&&M<=2.5?M:null},_=d=>String(d||"").trim().toLowerCase(),y=d=>{var M,R,I;const x=d&&h.find(D=>_(D.name)===_(d));return x?p((I=(R=(M=x.info)==null?void 0:M.wardrobe)==null?void 0:R.measures)==null?void 0:I.altura):null},m=d=>+d.h>0?+d.h:y(d.name),g=d=>d.map(x=>x.kind==="person"?{...x,ph:m(x)||void 0}:x),S=d=>`${d.toLocaleString("pt-PT",{minimumFractionDigits:2,maximumFractionDigits:2})} m`;Ef().then(()=>{ze&&At()});let P;const T=vf({id:t.id,at:t.updated_at||null,get:()=>a,redraw:()=>vt(),root:i}),C=()=>{clearTimeout(P),P=setTimeout(()=>T.write(),500),mf()},E=d=>c.find(x=>x.id===d),v=yf({get:()=>a.items,set:d=>{a.items=d,a.items.some(x=>x.id===o.sel)||(o.sel=null)},after:()=>{vt(),C()},notify:d=>xn(d)});a.limit==null&&(a.limit=!0);const A=()=>{var d,x;return((x=(d=a.versions)==null?void 0:d.find(M=>M.id===a.vid))==null?void 0:x.name)||"Versão 1"},B=[["light","Luzes",Wt.bulb],["camera","Câmaras",Wt.camera],["mod","Modificadores",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" stroke-dasharray="2 2"/></svg>'],["stand","Tripés",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M12 11l-7 10M12 11l7 10M12 11v10"/><circle cx="12" cy="4" r="1.5"/></svg>']],U=[["person","Pessoa",Wt.team],["natural","Luz natural",'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>'],["set","Décor",Wt.home]];i.innerHTML=`
    <div class="lm lm-full">
      <div class="lm-canvas" tabindex="0" aria-label="Mapa de luz"><svg data-svg xmlns="http://www.w3.org/2000/svg"></svg><div class="lm-3dmap" data-m3 hidden></div><div class="lm-scale"><i></i><span>1 m</span></div><div class="lm-hint" data-hint></div></div>
      <div class="lm-actions">
        ${a.shot_id||a.location_id?'<span class="lm-links" data-links></span>':""}
        <label class="lm-limit" title="Ligado: só o que está na lista de equipamento. Desligado: também o catálogo geral, e o que juntares entra sozinho na lista."><input type="checkbox" data-limit ${a.limit?"checked":""}><span class="lm-sw"></span><span data-limitlabel>${a.limit?"Só a lista de equipamento":"Lista + catálogo geral"}</span></label>
        <button type="button" class="lm-ab" data-undo title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button type="button" class="lm-ab${o.lux?" on":""}" data-lux aria-pressed="${o.lux}" title="Lux na cara de cada pessoa, diafragma e mapa de calor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="M12 9v3M4 20h16"/></svg><span class="lm-abl">Lux</span></button>
        <button type="button" class="lm-ab" data-map3d aria-pressed="false" title="Ver e mexer no mapa em 3D (subir, descer, rodar e apontar as luzes)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span class="lm-abl">3D</span></button>
        <button type="button" class="lm-ab${($c=a.sun)!=null&&$c.lat?" has":""}" data-sunb aria-pressed="false" title="Onde e quando: o sol no décor à hora de filmar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span class="lm-abl">Sol</span></button>
        <button type="button" class="lm-ab" data-fit title="Ver tudo">${Wt.fit}</button>
        <button type="button" class="lm-ab" data-png title="Exportar imagem">PNG</button>
        <button type="button" class="lm-ab primary" data-pdf>${Wt.open} PDF</button>
        ${n.onOptions?`<button type="button" class="lm-ab" data-opt title="Opções" aria-label="Opções">${Wt.dots}</button>`:""}
      </div>
      <div class="pv-tools lm-tools" role="toolbar" aria-label="Juntar ao mapa">
        ${B.map(([d,x,M])=>`<button type="button" data-tool="${d}" title="${x}" aria-haspopup="dialog">${M}<span>${x}</span></button>`).join("")}
        <hr>
        ${U.map(([d,x,M])=>`<button type="button" data-tool="${d}" title="${x}" aria-haspopup="dialog">${M}<span>${x}</span></button>`).join("")}
        <hr>
        <button type="button" data-layers-t title="Camadas: ligar e desligar luzes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Camadas</span></button>
        <button type="button" data-drawer-t title="Legenda, consumo e material">${Wt.list}<span>Legenda</span></button>
        <hr>
        <button type="button" class="lm-versb" data-versb title="Versões deste mapa (sol, nublado…)"><b data-vname>${me(A())}</b> ▾</button>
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
    </div>`;const $=i.querySelector("[data-svg]"),G=i.querySelector(".lm-canvas"),Q=()=>{const d=new Map,x=new Set,M=R=>R&&d.set(R,(d.get(R)||0)+1);return a.items.forEach(R=>{if(R.kind==="camera"&&R.shot_id){[R.gear_id,R.lens_id,R.stand_id].forEach(I=>{I&&!x.has(I)&&(x.add(I),M(I))});return}[R.gear_id,R.lens_id,R.mod_id,R.acc_id,R.stand_id].forEach(M)}),d},O=d=>{const x=E(d.gear_id),M=(x==null?void 0:x.specs)||{},R=M.cct?Ri(+d.cct||M.cct[1],M.cct[0],M.cct[1]):+d.cct||+d.temp||5600,I=ef(R,d.gel),D=E(d.mod_id),L=E(d.acc_id),N=qi(D),X=qi(L),j=ku(x);let pe=wf(x?Kl(x,M).beam:+d.beam||50,N,X,d,j);M.type==="Prático"&&!N&&(pe=360);const ne=Us(d.gel)[3],ae=Ri(Qo(d),0,100)/100/Math.pow(2,ne),re=+M.watts||0,Ie=d.off?0:re*(["HMI"].includes(M.type)?1:Math.max(.08,Ri(Qo(d),0,100)/100)),ge=M.color==="rgb"&&d.rgb?d.rgb:La(I);return{g:x,s:M,cct:R,k:I,beam:pe,level:ae,watts:re,draw:Ie,color:ge,mod:D,acc:L,m:N,ma:X,F:j}},ie=(d,x,M)=>x==="acc_id"?Rf(E(d.gear_id),E(d.mod_id),M,c):Cf(E(d.gear_id),M,c),H=()=>{let d=0,x=0,M=0;const R={};return a.items.forEach(I=>{var D;I.kind==="light"&&(R[I.id]="L"+ ++d),I.kind==="camera"&&(R[I.id]=I.shot_id&&((D=f(I.shot_id))==null?void 0:D.code)||I.code||"C"+ ++x),I.kind==="natural"&&(R[I.id]="N"+ ++M)}),R},J=()=>a.items.find(d=>d.kind==="camera"&&d.id===o.viewCam)||a.items.find(d=>d.kind==="camera"&&d.id===o.sel)||a.items.find(d=>d.kind==="camera")||null,he=(d=J())=>({...my,wb:5600,...a.expo||{},...(d==null?void 0:d.expo)||{}}),K=(d,x,M)=>{if(d){const R=a.items.find(I=>I.id===d.id)||d;R.expo={...R.expo||{},[x]:M}}else a.expo={...a.expo||{},[x]:M}};let se=null,le=null,Ee="",Be=null;const ee=d=>d.height==null||d.height===""?1.5:+d.height,Re=d=>d.ph?Math.round(d.ph*.93*100)/100:Vs,De=d=>d.find(x=>x.kind==="camera"&&x.id===o.viewCam)||d.find(x=>x.kind==="camera"&&x.id===o.sel)||d.find(x=>x.kind==="camera")||null,Ge=d=>uy(d,{info:O,G:E});function Te(d,x,M){const R={x:d.x,y:d.y,z:Re(d)},I=he(M?a.items.find(X=>X.id===M.id)||M:null),D=Zh(x,R,M?Jh(R,M,ee(M)):null),L=D.parts[0],N=D.E-((L==null?void 0:L.E)||0);return{E:D.E,parts:D.parts,N:gy(D.E,I),rel:D.E>0?Math.log2(D.E/Vi(+I.t,I)):-1/0,key:L,ratio:L&&N>L.E*.02?D.E/N:null}}const je=d=>d>=-4.5?Yl.find(([x])=>x===Math.max(-4,Math.min(4,Math.round(d))))[1]:"#8A8A99",Pt=(d,x=H())=>{var R;const M=a.items.find(I=>I.id===d);return M?M.kind==="mod"?((R=E(M.gear_id))==null?void 0:R.name)||"Rebatedor":`${x[d]||""}${M.kind==="natural"?` ${Is[M.type]||""}`:""}`.trim():"?"},$e=d=>(d>=10?Math.round(d):Math.round(d*10)/10).toLocaleString("pt-PT");function Ye(){let d=1/0,x=1/0,M=-1/0,R=-1/0;if(a.items.forEach(X=>[X,...X.path||[]].forEach(j=>{d=Math.min(d,j.x),x=Math.min(x,j.y),M=Math.max(M,j.x),R=Math.max(R,j.y)})),!Number.isFinite(d))return null;const I=(d+M)/2,D=(x+R)/2,L=Math.min(30,(M-d)/2+3),N=Math.min(30,(R-x)/2+3);return{x0:I-L,y0:D-N,x1:I+L,y1:D+N}}const ot=[[0,"Sem"],[1,"0.3"],[2,"0.6"],[3,"0.9"],[4,"1.2"],[5,"1.5"],[6,"1.8"],[7,"2.1"]];let tt=(()=>{try{return matchMedia("(max-width: 700px)").matches}catch{return!1}})();function zt(d){const x=i.querySelector("[data-luxp]");if(x.hidden=!o.lux,!o.lux){x.innerHTML="";return}const M=he();if(d||!x.querySelector("[data-luxdyn]")){x.innerHTML=`<div class="lm-lux-h" data-luxmin role="button" tabindex="0" title="Encolher / abrir"><b>Lux na cara</b><span data-luxwho></span><button type="button" class="lm-cv-x" data-luxx aria-label="Fechar o Lux" title="Fechar">${Wt.close}</button></div>
        <div class="lm-lux-f">
          <label>ISO<input data-ex="iso" type="number" min="25" max="25600" step="1" value="${M.iso}"></label>
          <label>fps<input data-ex="fps" type="number" min="1" max="240" step="any" value="${M.fps}"></label>
          <label>Obturador<input data-ex="shutter" type="number" min="1" max="360" step="0.5" value="${M.shutter}"></label>
          <label title="ND na câmara (filtro na matte box ou interno)">ND<select data-ex="nd">${ot.map(([j,pe])=>`<option value="${j}" ${j===+M.nd?"selected":""}>${pe}</option>`).join("")}</select></label>
          <label title="O diafragma a que queres filmar: o mapa de calor mostra os stops acima e abaixo dele">Diafragma<select data-ex="t">${jo.map(j=>`<option value="${j}" ${j===+M.t?"selected":""}>T${j}</option>`).join("")}</select></label>
          <label title="Balanço de brancos da câmara">Balanço<select data-ex="wb">${el.map(([j,pe])=>`<option value="${j}" ${String(j)===String(M.wb)?"selected":""}>${pe}</option>`).join("")}</select></label>
        </div><p class="lm-lux-cam" data-luxcam></p><div data-luxdyn></div>
        <p class="lm-lux-n">Aproximado: fichas técnicas ou estimativa pelo consumo. Confirma com o fotómetro.</p>`,x.querySelectorAll("[data-ex]").forEach(j=>{j.addEventListener("focus",()=>v.push("exposição"),{once:!0}),j.addEventListener(j.tagName==="SELECT"?"change":"input",()=>{const pe=j.dataset.ex,ne=pe==="wb"&&j.value==="auto"?"auto":Number(j.value);pe!=="wb"&&!(ne>0)&&pe!=="nd"||(K(J(),pe,ne),jt(),Kt(),C())})}),x.querySelector("[data-luxx]").onclick=j=>{j.stopPropagation(),dt(!1)};const X=()=>{tt=!tt,zt()};x.querySelector("[data-luxmin]").onclick=X,x.querySelector("[data-luxmin]").onkeydown=j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),X())}}x.classList.toggle("min",tt),x.querySelectorAll("[data-ex]").forEach(X=>{document.activeElement!==X&&(X.value=String(M[X.dataset.ex]??""))});const R=Bn(),I=De(R),D=H(),L=Vi(+M.t,M);x.querySelector("[data-luxcam]").textContent=I?`Exposição da câmara ${D[I.id]||""} (cada câmara tem a sua)`:"Exposição de referência do mapa",x.querySelector("[data-luxwho]").textContent=tt?`T${M.t} · ${pn(L)}`:`a ${Vs.toLocaleString("pt-PT")} m${I?`, virada para ${D[I.id]||"a câmara"}`:""}`;const N=+M.shutter/360/(+M.fps||25);x.querySelector("[data-luxdyn]").innerHTML=`<p class="lm-lux-req">Para <b>T${M.t}</b> a cara precisa de <b>${pn(L)}</b><small>1/${Math.round(1/N)} s${+M.nd?` · ND −${M.nd} stops`:""}</small></p>
      <div class="lm-lux-b">${Yl.map(([X,j])=>`<span title="${X?Ai(X)+" stop"+(Math.abs(X)>1?"s":""):"No diafragma"}"><i style="background:${j}"></i><b>${X?Ai(X):"0"}</b><small>${pn(L*2**X).replace(" lx","")}</small></span>`).join("")}</div>`}const Rt=`portal-lm-view-${t.id}`,Vt=(()=>{try{const d=JSON.parse(localStorage.getItem(Rt)||"null");return d&&[d.cx,d.cy,d.k].every(Number.isFinite)?d:null}catch{return null}})();let It=0,dn=(Vt==null?void 0:Vt.pose)||null;function qt(){clearTimeout(It),It=setTimeout(()=>{const d=o.view;if(!d)return;const{w:x,h:M}=Ne();if(x){o.map3d&&(Lt!=null&&Lt.pose)&&(dn=Lt.pose()||dn);try{localStorage.setItem(Rt,JSON.stringify({cx:(x/2-d.x)/d.k,cy:(M/2-d.y)/d.k,k:d.k,m3:!!o.map3d,pose:dn,vc:o.viewCam||null,hu:!!o.hideUnder}))}catch{}}},300)}function Cn(){const d=Vt,{w:x,h:M}=Ne();if(!d||!x){wt();return}o.view={k:d.k,x:x/2-d.cx*d.k,y:M/2-d.cy*d.k},o.hideUnder=!!d.hu,d.vc&&!o.viewCam&&a.items.some(R=>R.id===d.vc&&R.kind==="camera")&&(o.viewCam=d.vc),vt(),d.m3&&Hr(!0)}const Tn=Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Lisbon";let Jt=null,V=null,un="",kt="";const xt=()=>!!(a.sun&&Number.isFinite(+a.sun.lat)),Fe=()=>{const d=a.sun,x=[d.date,d.lat,d.lng,d.tz].join("|");return(Jt==null?void 0:Jt.key)!==x&&(Jt={key:x,d:ho(d.date,+d.lat,+d.lng,d.tz||Tn)}),Jt.d},Ht=()=>{const d=a.sun,x=Df(Nf(d.date,d.time,d.tz||Tn),+d.lat,+d.lng);return{...x,lux:Uf(x.el,d.sky),cct:Ff(x.el)}},Je=()=>{const d=a.items.filter(M=>M.kind==="person"||M.kind==="camera"),x=d.length?d:a.items.filter(M=>M.kind!=="set");return x.length?{x:x.reduce((M,R)=>M+R.x,0)/x.length,y:x.reduce((M,R)=>M+R.y,0)/x.length}:{x:0,y:0}},et=(d,x)=>{const M=ci(d.rot||0),R=[-Math.sin(M),Math.cos(M)],I=(x.x-d.x)*R[0]+(x.y-d.y)*R[1]>=0?1:-1;return[R[0]*I,R[1]*I]};function F(){if(!xt()||a.sun.auto===!1)return;const d=Ht();let x=a.items.find(I=>I.kind==="natural"&&I.type==="sol"&&I.auto);x||(x={id:Ca(),kind:"natural",type:"sol",auto:!0,notes:""},a.items.push(x));const M=Of(d.az,+a.sun.north||0),R=Je();Object.assign(x,{indoor:a.sun.ie==="int",rot:Math.round(M),elev:Math.max(1,Math.round(d.el)),cct:d.cct,lux:d.lux,intensity:d.el>0?100:0,x:Math.round((R.x-Math.cos(ci(M))*6)*10)/10,y:Math.round((R.y-Math.sin(ci(M))*6)*10)/10})}function b(){const d=a.sun;if(!xt()||!Yr[d.under]||o.hideUnder)return"";const x=[d.lat,d.lng,d.under,d.north,d.ox,d.oy,d.op].join("|");return x!==un&&(un=x,kt=`<g opacity="${d.op??.55}" transform="translate(${+d.ox||0} ${+d.oy||0}) rotate(${-(+d.north||0)})" pointer-events="none">${kf(+d.lat,+d.lng,d.under).map(M=>`<image href="${me(M.url)}" x="${M.x.toFixed(2)}" y="${M.y.toFixed(2)}" width="${(M.s+.02).toFixed(2)}" height="${(M.s+.02).toFixed(2)}" preserveAspectRatio="none"/>`).join("")}<circle r="0.25" fill="none" stroke="#ffd76a" stroke-width="0.06"/></g>`),kt}function Z(d){if(!xt()||a.sun.ie!=="int")return"";const x=Ht();if(x.el<=1)return"";const M=Je(),R=+a.sun.north||0;return d.filter(I=>I.kind==="set"&&I.piece==="janela").map(I=>{const D=Zc(I,et(I,M),x.az,x.el,R);return D?`<polygon points="${D.map(L=>L.map(N=>N.toFixed(2)).join(",")).join(" ")}" fill="#ffd76a" fill-opacity="0.22" stroke="#ffd76a" stroke-opacity="0.5" stroke-width="0.02" pointer-events="none"/>`:""}).join("")}function ve(d=132){const x=a.sun,M=Fe(),R=Ht(),I=+x.north||0,D=d/2-14,L=d/2,N=(_e,Oe)=>{const ut=ci(po(_e,I)),hn=D*(1-Math.max(0,Oe)/90);return[L+Math.cos(ut)*hn,L+Math.sin(ut)*hn]},X=M.path.filter(_e=>_e.el>-.5),j=X.map(_e=>N(_e.az,_e.el).map(Oe=>Oe.toFixed(1)).join(",")).join(" "),pe=X.filter(_e=>_e.m%120===0).map(_e=>{const[Oe,ut]=N(_e.az,_e.el);return`<circle cx="${Oe}" cy="${ut}" r="1.6" fill="#ffd76a"/><text x="${Oe}" y="${ut-4}" font-size="8" text-anchor="middle" fill="#cfcab8">${_e.m/60}h</text>`}).join(""),ne=ci(po(0,I)),ae=[[0,"N"],[90,"E"],[180,"S"],[270,"O"]].map(([_e,Oe])=>{const ut=ci(po(_e,I));return`<text x="${L+Math.cos(ut)*(D+8)}" y="${L+Math.sin(ut)*(D+8)+3}" font-size="9" font-weight="${Oe==="N"?800:600}" text-anchor="middle" fill="${Oe==="N"?"#ff8a7a":"#9a978c"}">${Oe}</text>`}).join(""),re=De(a.items),Ie=re?(()=>{const _e=ci(re.rot||0);return`<line x1="${L}" y1="${L}" x2="${L+Math.cos(_e)*D*.95}" y2="${L+Math.sin(_e)*D*.95}" stroke="#8a95ff" stroke-width="2" stroke-linecap="round"/>`})():"",ge=R.el>-.5?(()=>{const[_e,Oe]=N(R.az,R.el);return`<line x1="${L}" y1="${L}" x2="${_e}" y2="${Oe}" stroke="#ffd76a" stroke-opacity="0.5"/><circle cx="${_e}" cy="${Oe}" r="6" fill="#ffd76a" stroke="#101017" stroke-width="1.5"/>`})():"";return`<svg viewBox="0 0 ${d} ${d}" width="${d}" height="${d}" aria-hidden="true"><circle cx="${L}" cy="${L}" r="${D}" fill="rgba(16,16,23,.55)" stroke="rgba(244,241,232,.25)"/><circle cx="${L}" cy="${L}" r="${D*(1-30/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><circle cx="${L}" cy="${L}" r="${D*(1-60/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><line x1="${L}" y1="${L}" x2="${L+Math.cos(ne)*D}" y2="${L+Math.sin(ne)*D}" stroke="#ff8a7a" stroke-opacity="0.45"/>${ae}${j?`<polyline points="${j}" fill="none" stroke="#ffd76a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 2"/>`:""}${pe}${Ie}${ge}</svg>`}function fe(){const d=i.querySelector("[data-sundial]");if(!d)return;const x=xt()&&!o.sunOpen&&!o.map3d;if(d.hidden=!x,!x)return;const M=Ht();d.innerHTML=`${ve()}<span>${me(a.sun.time)} · ${M.el>0?`${uo(M.az)} ${Math.round(M.el)}°`:"sol posto"}${a.sun.ie==="int"?" · interior":""}</span>`;const R=i.querySelector("[data-undertog]");R&&(R.hidden=!(xt()&&Yr[a.sun.under]&&!o.map3d),R.classList.toggle("on",!o.hideUnder),R.textContent=o.hideUnder?"Mostrar o mapa por baixo":"Tirar o mapa por baixo")}const Se=()=>{const d=a.sun,x=Fe(),M=Ht(),R=+d.north||0,I=H(),D=[];D.push(M.el>0?`<b>☀ ${me(d.time)}</b> — vem de ${uo(M.az)} (${Math.round(M.az)}°), ${Math.round(M.el)}° de altura · ${pn(M.lux)} · ${M.cct}K`:`<b>${me(d.time)}</b> — o sol está abaixo do horizonte (${Math.round(M.el)}°)`),x.polar?D.push(x.polar==="dia"?"Sol o dia todo.":"O sol não nasce neste dia."):D.push(`Nasce ${Kr(x.rise)} · põe-se ${Kr(x.set)} · mais alto às ${Kr(x.noon)} (${Math.round(x.maxEl)}°)`),(x.goldenPm||x.goldenAm)&&D.push(`Golden hour ${[x.goldenAm,x.goldenPm].filter(Boolean).join(" e ")} · blue hour ${[x.blueAm,x.bluePm].filter(Boolean).join(" e ")}`),a.items.filter(N=>N.kind==="camera").forEach(N=>{const X=Yc(N.rot||0,R);D.push(`<span class="lm-sun-cam">${me(I[N.id]||"Câmara")}</span> aponta para ${uo(X)}: ${me(Pf(M.az,M.el,X).txt)}`)}),d.ie==="int"&&!a.items.some(N=>N.kind==="set"&&N.piece==="janela")&&D.push("Interior sem janelas na planta: o sol não entra. Desenha as janelas (Décor → Janela).");const L=Je();return d.ie==="int"&&a.items.filter(N=>N.kind==="set"&&N.piece==="janela").forEach((N,X)=>{const j=If(x,N,et(N,L),R),pe=!!Zc(N,et(N,L),M.az,M.el,R);D.push(`Janela ${X+1}: ${j?`sol direto ${j}${pe?" · <b>agora entra</b>":""}`:"sem sol direto neste dia"}`)}),d.wx&&D.push(`Tempo previsto: ${me(d.wx)}`),D.map(N=>`<p>${N}</p>`).join("")};async function Le(){if(V)return V;const{data:d}=await _n.from("locations").select("id, name, info").eq("project_id",e.id).order("name"),{placeAddr:x}=await Ds(async()=>{const{placeAddr:M}=await import("./studio-vIRw1lf_.js").then(R=>R.ac);return{placeAddr:M}},__vite__mapDeps([4,2,3,1,5]));return V=(d||[]).map(M=>{var R;return{id:M.id,name:M.name,geo:((R=M.info)==null?void 0:R.geo)||null,addr:x(e,M,d)}}),V}async function ce(){var N;const d=await Le();let x=a.location_id||null,M="",R="";const I=a.shot_id||((N=a.items.find(X=>X.kind==="camera"&&X.shot_id))==null?void 0:N.shot_id);if(I){const{data:X}=await _n.from("shots").select("scene_id").eq("id",I).maybeSingle();if(X!=null&&X.scene_id){const{data:j}=await _n.from("scenes").select("location_id, time_of_day, int_ext").eq("id",X.scene_id).maybeSingle();j&&(x||(x=j.location_id),M=j.time_of_day||"",R=/^INT/i.test(j.int_ext||"")?"int":/EXT/i.test(j.int_ext||"")?"ext":"")}}const D=d.find(X=>X.id===x)||null;let L=new Date().toISOString().slice(0,10);try{const{shootDays:X}=await Ds(async()=>{const{shootDays:ae}=await import("./shootdays-z1nfTSfD.js");return{shootDays:ae}},__vite__mapDeps([5,2,3])),j=ae=>String(ae||"").trim().toLowerCase(),pe=(await X(e)).filter(ae=>ae.date&&ae.date>=L),ne=D&&pe.find(ae=>j(ae.place)===j(D.name))||pe[0];ne&&(L=ne.date)}catch{}return{loc:D,date:L,tod:M,ie:R||(a.items.some(X=>X.kind==="set"&&X.piece==="janela")?"int":"ext")}}async function ue(d,x,M){const R=i.querySelector("[data-sun-st]");R&&(R.textContent="A procurar o sítio…");let I=x!=null&&x.geo?{lat:x.geo.lat,lng:x.geo.lng,label:x.geo.label}:null;if(!I){const{geocode:L}=await Ds(async()=>{const{geocode:X}=await import("./studio-vIRw1lf_.js").then(j=>j.ab);return{geocode:X}},__vite__mapDeps([4,2,3,1,5])),N=M||(x==null?void 0:x.addr);I=N?await L(N):null}if(!I)return R&&(R.textContent=x?`${x.name} não tem morada (ou não a encontrei). Escreve a morada ou cola um link do Google Maps.`:"Não encontrei esse sítio."),!1;Object.assign(d,{loc_id:(x==null?void 0:x.id)||null,label:(x==null?void 0:x.name)||String(I.label||M).split(",").slice(0,2).join(","),lat:Math.round(I.lat*1e6)/1e6,lng:Math.round(I.lng*1e6)/1e6});const D=await Qc(d.lat,d.lng,d.date);return d.tz=D.tz,D.sky?(d.sky=D.sky,d.wx=(fo.find(L=>L[0]===D.sky)||[])[1]+(D.cloud!=null?` (nuvens ${Math.round(D.cloud)}%)`:"")):delete d.wx,!0}function be(){var d;Jt=null,F(),(d=i.querySelector("[data-sunb]"))==null||d.classList.toggle("has",xt()),jt(),k(),C()}function k(){const d=i.querySelector("[data-sun-info]");d&&xt()&&(d.innerHTML=Se());const x=i.querySelector("[data-sun-dial]");x&&xt()&&(x.innerHTML=ve(150));const M=i.querySelector("[data-sun-tl]");M&&xt()&&(M.textContent=a.sun.time)}async function de(){const d=i.querySelector("[data-sunp]");if(d.hidden=!o.sunOpen,!o.sunOpen){d.innerHTML="";return}d.innerHTML='<p class="lm-sun-wait">A preparar…</p>';const x=await Le();if(!xt()){const ae=await ce(),re={date:ae.date,time:"12:00",north:0,under:"mapa",op:.55,ox:0,oy:0,sky:"limpo",auto:!0,ie:ae.ie};d.innerHTML='<p class="lm-sun-wait">A procurar o sítio…</p>',ae.loc&&await ue(re,ae.loc)?(re.time=Jc(ae.tod,ho(re.date,re.lat,re.lng,re.tz)),a.sun=re,Jt=null,F(),C()):o.sunDraft=re}const M=a.sun||o.sunDraft,R=xt(),I=R?Fe():null,D=R&&I.rise!=null?Math.max(0,Math.floor((I.rise-60)/15)*15):0,L=R&&I.set!=null?Math.min(1435,Math.ceil((I.set+90)/15)*15):1435;d.innerHTML=`<div class="lm-lux-h"><b>Sol · onde e quando</b><span class="small">${R?me(M.label||""):""}</span><button type="button" class="lm-cv-x" data-sunx aria-label="Fechar" title="Fechar">${Wt.close}</button></div>
      <div class="lm-sun-g">
        <label class="lm-sun-w">Sítio<select data-sun-loc><option value="">${x.length?"— escolher décor —":"—"}</option>${x.map(ae=>`<option value="${ae.id}" ${ae.id===M.loc_id?"selected":""}>${me(ae.name)}${ae.geo||ae.addr?"":" (sem morada)"}</option>`).join("")}<option value="_q" ${R&&!M.loc_id?"selected":""}>Outro sítio (morada ou link)…</option></select></label>
        <div class="lm-sun-q" data-sun-qrow ${R&&!M.loc_id?"":"hidden"}><input data-sun-q placeholder="Morada, sítio ou link do Google Maps" value="${R&&!M.loc_id?me(M.label||""):""}"><button type="button" class="btn sm" data-sun-find>Procurar</button></div>
        <p class="small muted" data-sun-st>${R?"":"Escolhe o décor (com morada) ou escreve onde é."}</p>
      </div>
      ${R?`<div class="lm-sun-top"><div class="lm-sun-dial" data-sun-dial>${ve(150)}</div><div class="lm-sun-info" data-sun-info>${Se()}</div></div>
      <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${me(M.date)}"></label><label>Hora<input type="time" step="300" data-sun-k="time" value="${me(M.time)}"></label>
        <label>Céu<select data-sun-k="sky">${fo.map(([ae,re])=>`<option value="${ae}" ${ae===(M.sky||"limpo")?"selected":""}>${re}</option>`).join("")}</select></label></div>
      <label class="lm-sun-r">Hora <b data-sun-tl>${me(M.time)}</b><input type="range" data-sun-k="tmin" min="${D}" max="${L}" step="5" value="${jc(M.time)}"></label>
      <div class="lm-sun-f3"><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${M.ie==="int"?"selected":""}>Interior</option></select></label>
        ${(()=>{const ae=De(a.items);if(!ae)return"";const re=Yc(ae.rot||0,+M.north||0),Ie=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];return`<label class="lm-sun-w2">${me(H()[ae.id]||"Câmara")} aponta para<select data-sun-k="camdir">${Ie.map((ge,_e)=>`<option value="${_e*22.5}" ${Math.round(re/22.5)%16===_e?"selected":""}>${ge}</option>`).join("")}</select></label>`})()}</div>
      <label class="lm-sun-r">Norte da planta <b data-sun-nl>${Math.round(+M.north||0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+M.north||0)}"></label>
      <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${M.under==="mapa"?"selected":""}>Mapa</option><option value="sat" ${M.under==="sat"?"selected":""}>Satélite</option></select></label>
        <label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+M.ox||0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+M.oy||0}"></label></div>
      <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${M.op??.55}"></label>
      <label class="check"><input type="checkbox" data-sun-k="auto" ${M.auto!==!1?"checked":""}> Pôr este sol no mapa (luz, Lux e 3D seguem a hora)</label>
      <p class="small muted lm-sun-hint">Roda o norte até a planta bater com o mapa por baixo (o círculo amarelo é a morada; "Mover" acerta o sítio). ${Yr[M.under]?me(Yr[M.under].credit):""}</p>`:""}`,d.querySelector("[data-sunx]").onclick=()=>oe(!1);const N=d.querySelector("[data-sun-dial]");N&&(N.onpointerdown=ae=>{const re=N.getBoundingClientRect(),Ie=re.left+re.width/2,ge=re.top+re.height/2,_e=Math.atan2(ae.clientY-ge,ae.clientX-Ie),Oe=+a.sun.north||0;N.setPointerCapture(ae.pointerId),N.classList.add("drag"),N.onpointermove=ut=>{const hn=Math.atan2(ut.clientY-ge,ut.clientX-Ie);a.sun.north=Math.round(((Oe-(hn-_e)*180/Math.PI)%360+540)%360-180);const Hn=d.querySelector('[data-sun-k="north"]');Hn&&(Hn.value=a.sun.north),d.querySelector("[data-sun-nl]").textContent=`${a.sun.north}°`,un="",be()},N.onpointerup=()=>{N.onpointermove=null,N.classList.remove("drag"),de()}});const X=d.querySelector("[data-sun-loc]"),j=d.querySelector("[data-sun-qrow]"),pe=async(ae,re)=>{const Ie=a.sun?{...a.sun}:{...o.sunDraft};await ue(Ie,ae,re)&&(a.sun||(Ie.time=Jc("",ho(Ie.date,Ie.lat,Ie.lng,Ie.tz))),a.sun=Ie,delete o.sunDraft,be(),de())};X.onchange=()=>{const ae=X.value;j.hidden=ae!=="_q",ae&&ae!=="_q"?pe(x.find(re=>re.id===ae)):ae==="_q"&&d.querySelector("[data-sun-q]").focus()};const ne=()=>{const ae=d.querySelector("[data-sun-q]").value.trim();ae&&pe(null,ae)};d.querySelector("[data-sun-find]").onclick=ne,d.querySelector("[data-sun-q]").onkeydown=ae=>{ae.key==="Enter"&&(ae.preventDefault(),ne())},d.querySelectorAll("[data-sun-k]").forEach(ae=>{ae.addEventListener(ae.type==="range"?"input":"change",async()=>{const re=ae.dataset.sunK,Ie=a.sun;if(Ie){if(re==="tmin"){Ie.time=Kr(+ae.value);const ge=d.querySelector('[data-sun-k="time"]');ge&&(ge.value=Ie.time)}else if(re==="auto"){if(Ie.auto=ae.checked,!ae.checked){const ge=a.items.find(_e=>_e.kind==="natural"&&_e.type==="sol"&&_e.auto);ge&&a.items.splice(a.items.indexOf(ge),1)}}else if(re==="north"||re==="op"||re==="ox"||re==="oy")Ie[re]=+ae.value,re==="north"&&(d.querySelector("[data-sun-nl]").textContent=`${Math.round(Ie.north)}°`);else if(re==="camdir"){const ge=De(a.items);if(ge){Ie.north=Math.round(((+ae.value-(ge.rot||0)-90)%360+540)%360-180);const _e=d.querySelector('[data-sun-k="north"]');_e&&(_e.value=Ie.north),d.querySelector("[data-sun-nl]").textContent=`${Ie.north}°`}}else if(Ie[re]=ae.value,re==="time"){const ge=d.querySelector('[data-sun-k="tmin"]');ge&&(ge.value=jc(Ie.time))}if(re==="date"){const ge=await Qc(Ie.lat,Ie.lng,Ie.date);Ie.tz=ge.tz,ge.sky?(Ie.sky=ge.sky,Ie.wx=(fo.find(_e=>_e[0]===ge.sky)||[])[1]+(ge.cloud!=null?` (nuvens ${Math.round(ge.cloud)}%)`:"")):delete Ie.wx,Jt=null,be(),de();return}be()}})})}function oe(d){o.sunOpen=d;const x=i.querySelector("[data-sunb]");x.classList.toggle("on",d),x.setAttribute("aria-pressed",String(d)),de(),fe()}const we=()=>Math.random().toString(36).slice(2,9);function ye(){var d;(d=a.versions)!=null&&d.length||(a.vid=a.vid||we(),a.versions=[{id:a.vid,name:"Versão 1"}],a.vdata={}),a.vdata||(a.vdata={})}function Ae(d){if(ye(),d===a.vid||!a.vdata[d])return;a.vdata[a.vid]={items:a.items,sun:a.sun||null};const x=a.vdata[d];a.items=x.items||[],a.sun=x.sun||void 0,a.sun||delete a.sun,delete a.vdata[d],a.vid=d,o.sel=null,v.clear(),Jt=null,un="",vt(),C(),lt(),o.sunOpen&&de(),xn(`Versão: ${A()}`)}function Xe(d){ye();const x=we(),M=JSON.parse(JSON.stringify({items:a.items,sun:a.sun||null}));a.vdata[a.vid]={items:a.items,sun:a.sun||null},a.versions.push({id:x,name:`Versão ${a.versions.length+1}`}),a.items=M.items,a.sun=M.sun||void 0,a.sun||delete a.sun,a.vid=x,v.clear(),vt(),C(),lt()}function lt(){var R;const d=i.querySelector("[data-vname]");d&&(d.textContent=A());const x=i.querySelector("[data-versp]");if(!x||x.hidden)return;const M=(R=a.versions)!=null&&R.length?a.versions:[{id:a.vid||"",name:"Versão 1"}];x.innerHTML=`<div class="lm-lux-h"><b>Versões deste mapa</b><button type="button" class="lm-cv-x" data-versx aria-label="Fechar" title="Fechar">${Wt.close}</button></div>
      <p class="small muted">Cada versão tem as suas luzes, posições e sol (ex.: "Sol" e "Nublado"). Muda-se aqui; o resto do Studio vê a que estiver escolhida.</p>
      <div class="lm-vers-l">${M.map(I=>`<div class="lm-vers-r${I.id===(a.vid||M[0].id)?" on":""}"><button type="button" class="lm-vers-go" data-vgo="${I.id}">${I.id===(a.vid||M[0].id)?"●":"○"}</button><input value="${me(I.name)}" data-vren="${I.id}" aria-label="Nome da versão">${M.length>1&&I.id!==a.vid?`<button type="button" class="icon-btn sm" data-vdel="${I.id}" aria-label="Apagar a versão" title="Apagar a versão">${Wt.trash}</button>`:""}</div>`).join("")}</div>
      <button type="button" class="btn primary sm" data-vnew>${Wt.plus} Nova versão (cópia desta)</button>`,x.querySelector("[data-versx]").onclick=()=>{x.hidden=!0},x.querySelector("[data-vnew]").onclick=()=>{var I;Xe(),(I=x.querySelector(`[data-vren="${a.vid}"]`))==null||I.select()},x.querySelectorAll("[data-vgo]").forEach(I=>{I.onclick=()=>Ae(I.dataset.vgo)}),x.querySelectorAll("[data-vren]").forEach(I=>{I.onchange=()=>{ye();const D=a.versions.find(N=>N.id===I.dataset.vren)||a.versions[0];D.name=I.value.trim()||D.name,C();const L=i.querySelector("[data-vname]");L&&(L.textContent=A())},I.onkeydown=D=>{D.key==="Enter"&&I.blur(),D.stopPropagation()}}),x.querySelectorAll("[data-vdel]").forEach(I=>{I.onclick=async()=>{const D=a.versions.find(L=>L.id===I.dataset.vdel);!D||!await lo(`Apagar a versão "${D.name}"? As luzes e o sol dessa versão perdem-se.`)||(a.versions=a.versions.filter(L=>L.id!==D.id),delete a.vdata[D.id],C(),lt())}})}function Me(){var D;const d=i.querySelector("[data-layers]");if(!d||(d.hidden=!o.layers,(D=i.querySelector("[data-layers-t]"))==null||D.classList.toggle("on",!!o.layers),!o.layers))return;const x=H(),M=a.items.filter(L=>L.kind==="light"||L.kind==="natural"),R=JSON.stringify(M.map(L=>[L.id,L.off,L.intensity,L.gear_id,L.cct,L.type,o.sel===L.id]));if(d.dataset.sig===R)return;d.dataset.sig=R;const I=L=>L?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>';d.innerHTML=`<div class="lm-lay-h"><b>Luzes</b><span>${M.filter(L=>!L.off).length} de ${M.length} ligadas</span><button type="button" class="link-btn small" data-layall>${M.some(L=>L.off)?"Ligar todas":"Desligar todas"}</button></div>
      ${M.length?M.map(L=>{const N=L.kind==="light"?O(L):null,X=L.kind==="light"?N.g?N.g.name:"Luz":Is[L.type]||"Luz natural",j=L.kind==="light"?N.color:La(+L.cct||5600);return`<div class="lm-lay${L.off?" off":""}${o.sel===L.id?" sel":""}" data-lay="${L.id}"><button type="button" class="lm-lay-eye" data-layeye="${L.id}" aria-label="${L.off?"Ligar":"Desligar"} ${me(x[L.id]||"")}" title="${L.off?"Ligar":"Desligar"}">${I(!L.off)}</button><i style="background:${j}"></i><b>${me(x[L.id]||"")}</b><span>${me(X)}</span><small>${L.kind==="light"?`${Math.round(+L.intensity||0)}%`:L.auto?"auto":""}</small></div>`}).join(""):'<p class="small muted">Ainda não há luzes no mapa.</p>'}`,d.querySelectorAll("[data-layeye]").forEach(L=>{L.onclick=N=>{N.stopPropagation();const X=a.items.find(j=>j.id===L.dataset.layeye);X&&(v.push(X.off?"ligar luz":"desligar luz"),X.off?delete X.off:X.off=!0,vt(),C())}}),d.querySelectorAll("[data-lay]").forEach(L=>{L.onclick=()=>{o.sel=L.dataset.lay,vt()}}),d.querySelector("[data-layall]").onclick=()=>{const L=M.some(N=>N.off);v.push(L?"ligar luzes":"desligar luzes"),M.forEach(N=>{L?delete N.off:N.off=!0}),vt(),C()}}const Ze=d=>{var R;if(d.key!=="Tab"||d.ctrlKey||d.metaKey||d.altKey)return;const x=d.target;if((R=x==null?void 0:x.closest)!=null&&R.call(x,"input, select, textarea, [contenteditable], .modal"))return;d.preventDefault();const M=!document.body.classList.contains("lm-clean");document.body.classList.toggle("lm-clean",M),M&&!o.cleanHinted&&(o.cleanHinted=!0,xn("Só o mapa. Tab volta a mostrar tudo.")),requestAnimationFrame(()=>{o.map3d&&(Lt==null||Lt.update(Ui(Bn(),Ge(Bn()),De(Bn()))))})};document.addEventListener("keydown",Ze);function dt(d){o.lux=d;const x=i.querySelector("[data-lux]");x.classList.toggle("on",d),x.setAttribute("aria-pressed",String(d)),zt(!0),jt()}function Ne(){const d=G.getBoundingClientRect();return{w:d.width,h:d.height,r:d}}function wt(){const{w:d,h:x}=Ne();if(!a.items.length)return o.view={x:d/2,y:x/2,k:60},vt();let M=1/0,R=1/0,I=-1/0,D=-1/0;a.items.forEach(N=>{M=Math.min(M,N.x),R=Math.min(R,N.y),I=Math.max(I,N.x),D=Math.max(D,N.y)});const L=Math.max(20,Math.min(120,Math.min(d/(I-M+7),x/(D-R+7))));o.view={k:L,x:d/2-(M+I)/2*L,y:x/2-(R+D)/2*L},vt()}const Ct=(d,x,M,R,I={})=>`<text x="${d}" y="${x}" text-anchor="${I.a||"middle"}" font-size="${M}" fill="${I.fill||"#F4F1E8"}" ${I.op?`fill-opacity="${I.op}"`:""} ${I.halo?`stroke="#101017" stroke-width="${M*.28}" paint-order="stroke" stroke-linejoin="round"`:""} font-family="Instrument Sans, sans-serif" font-weight="${I.w||600}" pointer-events="none">${me(R)}</text>`;function ri(d,x,M,R){var pe,ne,ae;const I=M?" sel":"",D=re=>`<g class="lm-item${I}${d.off?" off":""}" data-id="${d.id}" transform="translate(${d.x} ${d.y}) rotate(${d.rot||0})"${d.off?' opacity="0.35"':""}>${re}</g>`;if(d.kind==="light"){const re=O(d),Ie=!re.g,ge=se==null?void 0:se.src.find(gt=>gt.id===d.id),_e=he(),Oe=ge?Ri(Math.sqrt(ge.I/Vi(+_e.t,_e))*(re.beam>=300?.75:1),.6,12):Ri(1+5*Math.sqrt((re.watts||300)/600)*Math.sqrt(re.level),.8,10),ut=`lg-${t.id}-${d.id}`;R.push(`<radialGradient id="${ut}" cx="0" cy="0" r="${Oe}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${re.color}" stop-opacity="${.15+.4*re.level}"/><stop offset="0.6" stop-color="${re.color}" stop-opacity="${.06+.15*re.level}"/><stop offset="1" stop-color="${re.color}" stop-opacity="0"/></radialGradient>`);const hn=ci(Math.min(re.beam,359)/2),Hn=o.lux?"none":`url(#${ut})`,ps=re.beam>=300?`<circle r="${Oe*.75}" fill="${Hn}" ${o.lux?`stroke="${re.color}" stroke-opacity="0.35" stroke-width="0.015"`:""} pointer-events="none"/>`:`<path d="M0 0 L${Oe*Math.cos(-hn)} ${Oe*Math.sin(-hn)} A${Oe} ${Oe} 0 ${re.beam>180?1:0} 1 ${Oe*Math.cos(hn)} ${Oe*Math.sin(hn)} Z" fill="${Hn}" stroke="${re.color}" stroke-opacity="0.35" stroke-width="0.015" pointer-events="none"/>`,ai=re.s.type||d.type||"";let xe;const qe=Ie?"#FF6B5E":"#0B0B14";if(ai==="Tubo LED"){const gt=re.s.length_m||1.2;xe=`<rect x="-0.05" y="${-gt/2}" width="0.1" height="${gt}" rx="0.05" fill="${re.color}" stroke="${qe}" stroke-width="0.02"/>`}else ai==="Painel LED"||ai==="Softlight"?xe=`<rect x="-0.14" y="-0.4" width="0.22" height="0.8" rx="0.04" fill="${re.color}" stroke="${qe}" stroke-width="0.03"/>`:ai==="Prático"?xe=`<circle r="0.15" fill="${re.color}" stroke="${qe}" stroke-width="0.02"/>`:ai==="HMI"?xe=`<rect x="-0.3" y="-0.22" width="0.42" height="0.44" rx="0.06" fill="#2a2a33" stroke="${Ie?qe:"#F4F1E8"}" stroke-width="0.025"/><circle cx="0.12" r="0.16" fill="${re.color}"/>`:xe=`<circle r="0.2" fill="${re.color}" stroke="${qe}" stroke-width="0.03"/><rect x="0.13" y="-0.13" width="0.15" height="0.26" fill="#0B0B14" stroke="${re.color}" stroke-width="0.015"/>`;const Qe=re.m,mt=re.ma;let Et="";if(Qe){const gt=Qe.w,Mt="#F4F1E8",Sn=Qe.kind;if(["softbox","octa","strip","dome"].includes(Sn)){const oo=Sn==="dome"?.55:.42;Et=`<path d="M0.22 -0.12 L${.22+oo} ${-gt/2} L${.22+oo} ${gt/2} L0.22 0.12 Z" fill="${Mt}" fill-opacity="0.85" stroke="#0B0B14" stroke-width="0.02"/>${Sn==="octa"?`<path d="M${.22+oo} ${-gt/2} V${gt/2}" stroke="#0B0B14" stroke-width="0.02" stroke-dasharray="0.05 0.04"/>`:""}`}(Sn==="umbrella"||Sn==="umbrella_st")&&(Et=`<path d="M0.3 ${-gt/2} Q-0.25 0 0.3 ${gt/2}" fill="none" stroke="${Mt}" stroke-width="0.05" stroke-opacity="${Sn==="umbrella"?1:.6}"/><line x1="0" y1="0" x2="0.3" y2="0" stroke="${Mt}" stroke-width="0.015"/>`),Sn==="lantern"&&(Et=`<circle r="${gt/2}" fill="${Mt}" fill-opacity="0.35" stroke="${Mt}" stroke-width="0.02"/>`),Sn==="fresnel"&&(Et='<rect x="0.24" y="-0.17" width="0.08" height="0.34" rx="0.02" fill="#86B6FF" stroke="#0B0B14" stroke-width="0.015"/>'),Sn==="projector"&&(Et='<rect x="0.24" y="-0.13" width="0.42" height="0.26" rx="0.03" fill="#2a2a33" stroke="#F4F1E8" stroke-width="0.02"/><rect x="0.62" y="-0.11" width="0.05" height="0.22" fill="#86B6FF"/>'),Sn==="reflector"&&(Et='<path d="M0.22 -0.12 L0.42 -0.22 L0.42 0.22 L0.22 0.12 Z" fill="#9aa0ad" stroke="#0B0B14" stroke-width="0.015"/>')}if(mt){const gt=Qe&&["softbox","octa","strip"].includes(Qe.kind)?.66:(Qe==null?void 0:Qe.kind)==="dome"?.79:.3,Mt=Qe&&Qe.diffusing?Qe.w/2:.15;mt.kind==="grid"&&(Et+=`<path d="M${gt} ${-Mt} V${Mt}" stroke="#0B0B14" stroke-width="0.05"/><path d="M${gt} ${-Mt} V${Mt}" stroke="#F4F1E8" stroke-width="0.012" stroke-dasharray="0.03 0.03"/>`),mt.kind==="snoot"&&(Et+='<rect x="0.24" y="-0.07" width="0.36" height="0.14" fill="#0B0B14" stroke="#F4F1E8" stroke-width="0.015"/>'),mt.kind==="barndoors"&&(Et+=`<path d="M${gt} ${-Mt} L${gt+.2} ${-Mt-.14} M${gt} ${Mt} L${gt+.2} ${Mt+.14}" stroke="#0B0B14" stroke-width="0.06" stroke-linecap="round"/><path d="M${gt} ${-Mt} L${gt+.2} ${-Mt-.14} M${gt} ${Mt} L${gt+.2} ${Mt+.14}" stroke="#F4F1E8" stroke-width="0.015" stroke-linecap="round"/>`)}const $t=`${x}${d.intensity!=null?` · ${Math.round(+d.intensity)}%`:""}`;return`${D(`${d.off?"":ps}<circle r="0.42" fill="#000" fill-opacity="0"/>${Et}${xe}`)}${Ct(d.x,d.y-.5,.26,$t)}${o.view.k>55&&re.g?Ct(d.x,d.y+.62,.17,`${re.g.name}${re.k?` · ${re.k}K`:""}`,{op:.75,w:500}):""}${Ie?Ct(d.x,d.y+.62,.17,"fora da lista",{fill:"#FF6B5E"}):""}`}if(d.kind==="camera"){const re=E(d.gear_id),Ie=E(d.lens_id),ge=((pe=re==null?void 0:re.specs)==null?void 0:pe.sensor_w)||mr[d.sensor]||24.89,_e=((ne=Ie==null?void 0:Ie.specs)==null?void 0:ne.squeeze)||1,Oe=Math.atan(ge*_e/(2*(+d.focal||35))),ut=5;return`${D(`<path d="M0 0 L${ut*Math.cos(-Oe)} ${ut*Math.sin(-Oe)} M0 0 L${ut*Math.cos(Oe)} ${ut*Math.sin(Oe)}" stroke="#F4F1E8" stroke-width="0.025" stroke-dasharray="0.12 0.08" fill="none" pointer-events="none"/>
        <path d="M0 0 L${ut*Math.cos(-Oe)} ${ut*Math.sin(-Oe)} L${ut*Math.cos(Oe)} ${ut*Math.sin(Oe)} Z" fill="#F4F1E8" fill-opacity="0.05" pointer-events="none"/>
        <circle cx="-0.1" r="0.42" fill="#000" fill-opacity="0"/><rect x="-0.44" y="-0.19" width="0.44" height="0.38" rx="0.05" fill="#1E2AD4" stroke="${re?"#F4F1E8":"#FF6B5E"}" stroke-width="0.03"/><path d="M0 -0.1 L0.2 -0.19 L0.2 0.19 L0 0.1 Z" fill="#1E2AD4" stroke="#F4F1E8" stroke-width="0.03"/>`)}
        ${Ct(d.x,d.y-.45,.27,`${x} · ${d.focal||"?"}mm${_e>1?" ana":""}`,{w:700})}${o.view.k>55&&re?Ct(d.x,d.y+.55,.17,re.name,{op:.75,w:500}):""}`}if(d.kind==="mod"){const re=E(d.gear_id),Ie=(re==null?void 0:re.specs)||{},ge=qi(re),_e=(ge==null?void 0:ge.w)||+Ie.size_m||1.2,Oe=d.fabric??Ie.fabric??"",ut=Ie.mod==="flag"||/negativo|duvetyne/i.test(Oe),hn=Ie.mod==="bounce"||/ultrabounce/i.test(Oe),Hn=Ie.mod==="net"||/net$/i.test(Oe),ps=ut?"#0B0B14":hn?/dourado/i.test(Oe)?"#E8C36A":/prata/i.test(Oe)?"#C9CED8":"#F4F1E8":Hn?"#3a3a48":"#cfd3e0",ai=ut||hn?1:Hn?.8:.55,xe=re?`${re.name}${Oe&&Oe!==Ie.fabric?" · "+Oe:""}`:"fora da lista";return`${D(`<rect x="-0.05" y="${-_e/2}" width="0.1" height="${_e}" fill="${ps}" fill-opacity="${ai}" stroke="${re?"#F4F1E8":"#FF6B5E"}" stroke-width="0.02" ${!ut&&!hn?`stroke-dasharray="${Hn?"0.03 0.03":"0.08 0.05"}"`:""}/>`)}${Ct(d.x,d.y-_e/2-.12,.18,xe,{op:.85,w:500,fill:re?"#F4F1E8":"#FF6B5E"})}`}if(d.kind==="stand"){const re=E(d.gear_id);return`${D(`<circle r="0.07" fill="#F4F1E8"/>${[0,120,240].map(Ie=>`<line x1="0" y1="0" x2="${.32*Math.cos(ci(Ie-90))}" y2="${.32*Math.sin(ci(Ie-90))}" stroke="${re?"#F4F1E8":"#FF6B5E"}" stroke-width="0.035" stroke-linecap="round"/>`).join("")}`)}${Ct(d.x,d.y+.5,.17,re?re.name:"fora da lista",{op:.8,w:500,fill:re?"#F4F1E8":"#FF6B5E"})}`}if(d.kind==="natural"){const re=La(+d.cct||5600),Ie=Ri(Qo(d),0,100)/100;if(d.type==="sol")return`${D(`<circle r="0.32" fill="${re}"/><g stroke="${re}" stroke-width="0.04">${[0,1,2,3,4,5,6,7].map(_e=>`<line x1="${.42*Math.cos(_e*Math.PI/4)}" y1="${.42*Math.sin(_e*Math.PI/4)}" x2="${.58*Math.cos(_e*Math.PI/4)}" y2="${.58*Math.sin(_e*Math.PI/4)}"/>`).join("")}</g>${[-.6,0,.6].map(_e=>`<path d="M0.8 ${_e} H3.4 M3.15 ${_e-.16} L3.4 ${_e} L3.15 ${_e+.16}" stroke="${re}" stroke-opacity="${.35+.5*Ie}" stroke-width="0.05" fill="none" pointer-events="none"/>`).join("")}`)}${Ct(d.x,d.y-.75,.24,`${x} · Sol`)}`;const ge=d.type==="janela"?1.4:2.5;return`${D(`<rect x="0" y="${-ge/2}" width="${3.5}" height="${ge}" fill="${re}" fill-opacity="${.06+.16*Ie}" pointer-events="none"/><rect x="-0.25" y="${-ge/2}" width="0.5" height="${ge}" fill="#000" fill-opacity="0"/><rect x="-0.08" y="${-ge/2}" width="0.16" height="${ge}" fill="${re}" fill-opacity="0.9"/>`)}${Ct(d.x,d.y-ge/2-.15,.22,`${x} · ${Is[d.type]||""}`)}`}if(d.kind==="person"){const re=Be==null?void 0:Be[d.id],Ie=re?Ct(d.x,d.y+.84,.21,re.E>0?`${pn(re.E)} · ${Ps(re.N)}`:"sem luz",{fill:je(re.rel),w:700,halo:!0}):"";return`${D('<circle r="0.26" fill="#E5579B" stroke="#0B0B14" stroke-width="0.03"/><path d="M0.18 -0.1 L0.34 0 L0.18 0.1" fill="#E5579B"/>')}${Ct(d.x,d.y+.55,.24,`${d.name||"Pessoa"}${d.ph?` · ${S(d.ph)}`:""}`,{w:500,halo:!!re})}${Ie}`}const L=+d.w||1,N=+d.h||.2;let X="";d.piece==="porta"&&(X=`<path d="M${-L/2} ${N/2} A${L} ${L} 0 0 0 ${L/2} ${N/2-L}" stroke="#F4F1E8" stroke-width="0.02" fill="none" stroke-dasharray="0.06 0.05"/>`),d.piece==="janela"&&(X=`<path d="M${-L/2} 0 H${L/2}" stroke="#86B6FF" stroke-width="0.04"/>`);const j=d.piece==="parede"?"#8A8A99":d.piece==="janela"?"#1C1C26":"#3A3A48";return`${D(`<rect x="${-L/2}" y="${-N/2}" width="${L}" height="${N}" fill="${j}" stroke="#F4F1E8" stroke-opacity="0.5" stroke-width="0.02"/>${X}`)}
      ${["parede","janela","porta"].includes(d.piece)?"":Ct(d.x,d.y+.09,.22,((ae=os[d.piece])==null?void 0:ae[0])||"",{op:.8,w:500})}`}function vt(){jt(),Kt(),Ve(),Me()}let es=0,zr=0,nr=0;const Ni=()=>{es||(es=requestAnimationFrame(()=>{es=0,jt()}))};let Kn=0;function us(){Kn||(Kn=requestAnimationFrame(()=>{var R;Kn=0;const d=o.view;qt();const x=$.querySelector("[data-world]");if(!x)return jt();x.setAttribute("transform",`translate(${d.x} ${d.y}) scale(${d.k})`);const M=$.querySelector("pattern");M&&(M.setAttribute("width",d.k),M.setAttribute("height",d.k),M.setAttribute("x",d.x),M.setAttribute("y",d.y),(R=M.firstElementChild)==null||R.setAttribute("d",`M ${d.k} 0 L 0 0 0 ${d.k}`)),i.querySelector(".lm-scale i").style.width=d.k+"px",zr>55!=d.k>55&&(clearTimeout(nr),nr=setTimeout(jt,160))}))}function jt(){const{w:d,h:x}=Ne(),M=o.view;if(!M)return;const R=H(),I=Bn(),D=o.anim?null:I.find(ge=>ge.id===o.sel),L=D?`<g transform="translate(${D.x} ${D.y}) rotate(${D.rot||0})"><line x1="0" y1="0" x2="1.1" y2="0" stroke="#6F7BFF" stroke-width="0.02"/><circle class="lm-rot" cx="1.1" cy="0" r="0.13" fill="#6F7BFF" stroke="#fff" stroke-width="0.02"/></g><circle cx="${D.x}" cy="${D.y}" r="0.5" fill="none" stroke="#6F7BFF" stroke-width="0.03" stroke-dasharray="0.08 0.06" pointer-events="none"/>`:"",N=["set","natural","stand","light","mod","person","camera"],X=[...I].sort((ge,_e)=>N.indexOf(ge.kind)-N.indexOf(_e.kind)),j=[],pe=Ge(I);se=pe;const ne=De(I);if(Be=o.lux?Object.fromEntries(I.filter(ge=>ge.kind==="person").map(ge=>[ge.id,Te(ge,pe,ne)])):null,o.map3d){Lt==null||Lt.update(Ui(I,pe,ne));const ge=i.querySelector("[data-m3cam]"),_e=`<option value="">📷 Ver pela câmara…</option>${I.filter(Oe=>Oe.kind==="camera").map(Oe=>`<option value="${Oe.id}">${me(R[Oe.id]||"Câmara")}</option>`).join("")}`;ge&&ge.dataset.sig!==_e&&(ge.innerHTML=_e,ge.dataset.sig=_e),ao(R),He(),Ln(),zt(),fe();return}let ae="";const re=o.lux&&Ye();if(re){const ge=he(),_e=!!(o.drag&&o.drag.mode!=="pan")||o.playing,Oe=JSON.stringify([I.filter(ut=>ut.kind!=="person"),ge,re,_e,c.length,ne==null?void 0:ne.id]);Oe!==Ee&&(le=vy(pe,{...re,cells:_e?2500:9e3,cam:ne,camZ:ne?ee(ne):1.5,Ereq:Vi(+ge.t,ge)}),Ee=Oe),ae=`<image href="${le.url}" x="${le.x}" y="${le.y}" width="${le.w}" height="${le.h}" preserveAspectRatio="none" pointer-events="none"/>`}const Ie=b()+Z(I)+ae+$r()+X.map(ge=>ri(ge,R[ge.id],ge.id===o.sel,j)).join("");$.setAttribute("viewBox",`0 0 ${d} ${x}`),$.innerHTML=`<defs><pattern id="lmgrid-${t.id}" width="${M.k}" height="${M.k}" patternUnits="userSpaceOnUse" x="${M.x}" y="${M.y}"><path d="M ${M.k} 0 L 0 0 0 ${M.k}" fill="none" stroke="rgba(244,241,232,0.08)" stroke-width="1"/></pattern>${j.join("")}</defs>
      <rect width="${d}" height="${x}" fill="#101017"/><rect width="${d}" height="${x}" fill="url(#lmgrid-${t.id})"/>
      <g data-world transform="translate(${M.x} ${M.y}) scale(${M.k})">${Ie}${L}</g>`,zr=M.k,i.querySelector(".lm-scale i").style.width=M.k+"px",ao(R),He(),Ln(),zt(),fe(),qt()}function $r(){return a.items.filter(d=>{var x;return((x=d.path)==null?void 0:x.length)&&(d.kind==="person"||d.kind==="camera")}).map(d=>{const x=d.kind==="person"?"#E5579B":"#8A95FF",M=[{x:d.x,y:d.y},...d.path],R=M.map((L,N)=>`${N?"L":"M"}${L.x} ${L.y}`).join(" "),I=M.slice(1).map((L,N)=>{const X=M[N],j=Math.atan2(L.y-X.y,L.x-X.x),pe=(X.x+L.x)/2,ne=(X.y+L.y)/2;return`M${pe-.2*Math.cos(j-.5)} ${ne-.2*Math.sin(j-.5)} L${pe} ${ne} L${pe-.2*Math.cos(j+.5)} ${ne-.2*Math.sin(j+.5)}`}).join(" "),D=d.path.map((L,N)=>`<g class="lm-mark" data-mark="${d.id}:${N}"><circle cx="${L.x}" cy="${L.y}" r="0.2" fill="#101017" stroke="${x}" stroke-width="0.045"/></g>${Ct(L.x,L.y+.065,.19,String(N+2),{fill:x,w:700})}`).join("");return`<path d="${R}" stroke="${x}" stroke-opacity="0.8" stroke-width="0.04" stroke-dasharray="0.14 0.1" fill="none" pointer-events="none"/><path d="${I}" stroke="${x}" stroke-width="0.05" fill="none" stroke-linecap="round" pointer-events="none"/>${D}`}).join("")}function Ln(){var ae;qt();const d=i.querySelector("[data-cv]"),x=a.items.find(re=>re.id===o.viewCam&&re.kind==="camera");if(!x){hs(),d.hidden=!0,d.innerHTML="",d.classList.remove("v3","big");return}const M=Bn(),R=H(),I=nd(M.find(re=>re.id===x.id),M,{G:E,sensors:mr,labels:R,W:Math.min(380,window.innerWidth-48),srcs:se?Object.fromEntries(se.src.map(re=>[re.id,re])):null});if(d.hidden=!1,o.v3)return io(d,x,I,M,R);const D=he(x),L=se||Ge(M),N=M.find(re=>re.id===x.id),X={x:N.x,y:N.y,z:ee(N)},j=I.subjectId&&M.find(re=>re.id===I.subjectId),pe=j&&Te(j,L,N),ne=I.lightIds.map((re,Ie)=>{const ge=_y(L,re,X,D);return ge&&Number.isFinite(ge.stops)?`${I.lights[Ie]} ${ge.stops>6?"queima":Ai(ge.stops)}`:I.lights[Ie]});d.innerHTML=`<div class="lm-cv-h"><b>${me(R[x.id]||"Câmara")}</b><span>${me(I.li.f)}mm · ${I.li.hfov.toFixed(0)}°</span>${I.framing?`<span class="lm-cv-f" title="Estimado a partir do mapa">${me(I.framing)}</span>`:""}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Wt.close}</button></div>${I.svg}
      <p class="lm-cv-n">${x.aim?`<span class="lm-cv-aim">Segue ${me(((ae=a.items.find(re=>re.id===x.aim))==null?void 0:ae.name)||"uma pessoa")}</span> · `:""}${I.inFrame.length?`Em campo: ${me(I.inFrame.join(", "))}`:"Ninguém em campo"}${I.lights.length?` · <b class="lm-cv-w">${me(ne.join(", "))} — ${I.lights.length>1?"aparecem":"aparece"} no plano</b>`:""}${I.cams.length?` · <b class="lm-cv-w">${me(I.cams.join(", "))} em campo</b>`:""}</p>
      ${pe?`<p class="lm-cv-x2"><span>${me(j.name||"Pessoa")}: <b>${pe.E>0?`${Ps(pe.N)}</b> (${pn(pe.E)})`:"sem luz</b>"}</span><span><i style="background:${je(pe.rel)}"></i>${Number.isFinite(pe.rel)?`${Ai(pe.rel)} face a T${D.t}`:""}</span>${pe.ratio?`<span>contraste ${$e(pe.ratio)}:1</span>`:""}</p>`:""}`,d.querySelector("[data-cvx]").onclick=()=>{o.viewCam=null,Ln(),Kt()},d.querySelector("[data-cv3d]").onclick=()=>{o.v3=!0,Ln()}}let Lt=null,Fi=null;function Ui(d,x,M){const R=he(M?a.items.find(N=>N.id===M.id):null),I=M?fs(M,d,x,null):{cam:null,people:d.filter(N=>N.kind==="person").map(N=>({id:N.id,x:N.x,y:N.y,rot:N.rot||0,h:N.ph||1.75,look:N.look||null,name:N.name})),sets:d.filter(N=>N.kind==="set").map(N=>({id:N.id,piece:N.piece,x:N.x,y:N.y,rot:N.rot||0,w:+N.w||1,d:+N.h||.2})),mods:[],src:x.src,bounces:x.bounces,Ereq:Vi(+R.t,R),skin:ts.skin,wbK:+R.wb||5600,indoor:xt()&&a.sun.ie==="int"};M?I.mods=fs(M,d,x,null).mods:I.mods=d.filter(N=>N.kind==="mod"&&E(N.gear_id)).map(N=>{var ae;const X=E(N.gear_id),j=qi(X),pe=N.fabric??((ae=X.specs)==null?void 0:ae.fabric)??"",ne=Os(pe);return{id:N.id,x:N.x,y:N.y,rot:N.rot||0,w:j.w,h:j.h,kind:j.kind==="bounce"||/ultrabounce/i.test(pe)?"bounce":j.kind==="flag"?"flag":j.kind==="net"?"net":"frame",cloth:pe,T:ne?ne.T:1,d:ne?ne.d:0}}),I.people.forEach(N=>{var X;N.name=((X=d.find(j=>j.id===N.id))==null?void 0:X.name)||""});const D=d.filter(N=>N.kind==="camera").map(N=>{const X=nl(N,E,mr);return{id:N.id,x:N.x,y:N.y,z:ee(N),rot:N.rot||0,tilt:+N.tilt||0,fov:2*Math.atan(X.tv)*180/Math.PI,aspect:X.aspect}}),L=d.filter(N=>["light","camera","person","set","mod"].includes(N.kind)).map(N=>({id:N.id,kind:N.kind,x:N.x,y:N.y,z:N.kind==="light"?N.height==null||N.height===""?2.2:+N.height:N.kind==="camera"?ee(N):0,rot:N.rot||0,tilt:+N.tilt||0,size:N.kind==="set"?Math.max(+N.w||1,+N.h||.2)/2:.6}));return{...I,cams:D,camId:(M==null?void 0:M.id)||null,items:L,sel:L.find(N=>N.id===o.sel)||null,labels:H(),work:o.work3d!==!1}}function Hr(d){var L,N;o.map3d=d,(L=i.querySelector(".lm-full"))==null||L.classList.toggle("m3",d);const x=i.querySelector("[data-map3d]");x.classList.toggle("on",d),x.setAttribute("aria-pressed",String(d));const M=i.querySelector("[data-m3]");if($.style.display=d?"none":"",M.hidden=!d,i.querySelector(".lm-scale").style.display=d?"none":"",!d){dn=((N=Lt==null?void 0:Lt.pose)==null?void 0:N.call(Lt))||dn,Lt==null||Lt.destroy(),Lt=null,M.innerHTML="",jt();return}M.innerHTML=`<p class="lm-v3-msg">A preparar o 3D…</p><div class="lm-3dhelp"><div class="row wrap-gap"><select class="lm-3dcam" data-m3cam aria-label="Ver pela câmara"></select><button type="button" class="btn primary sm" data-m3r disabled>Render</button><span class="lm-v3-s" data-m3s>Tempo real (leve)</span><label class="check"><input type="checkbox" data-work ${o.work3d!==!1?"checked":""}> Luz de trabalho</label></div><details><summary>Comandos</summary><span>Botão do meio ou esquerdo: rodar · Shift+meio ou direito: deslocar · Roda: aproximar · <kbd>7</kbd> cima <kbd>1</kbd> frente <kbd>3</kbd> lado <kbd>0</kbd> pela câmara (depois Render = a imagem da câmara)</span><span>Arrasta a peça ou o rótulo para mover · seta azul sobe/desce · anel roda · bola aponta · <kbd>G</kbd> mover <kbd>R</kbd> rodar <kbd>Z</kbd> subir/descer · clique confirma, <kbd>Esc</kbd> cancela</span></details></div>`,M.querySelector("[data-work]").onchange=X=>{o.work3d=X.target.checked,Ni()};const R=M.querySelector("[data-m3cam]");R.onchange=()=>{R.value&&(Lt==null||Lt.viewCam(R.value)),R.value=""},M.querySelector(".lm-3dhelp").addEventListener("pointerdown",X=>X.stopPropagation(),!0);const I=M.querySelector("[data-m3r]"),D=M.querySelector("[data-m3s]");I.onclick=()=>Lt==null?void 0:Lt.render(),Ds(()=>import("./view3d-D2misDh7.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(X=>X.create3d(M,{edit:!0,onStatus:j=>{j.mode==="prep"&&(I.disabled=!0,D.textContent="A preparar o render…"),j.mode==="render"&&(I.disabled=!1,I.textContent="Parar",D.textContent=`Render · ${j.samples} de ${j.target} passagens`),j.mode==="done"&&(I.textContent="Tempo real",D.textContent=`Render pronto · ${j.samples} passagens em ${Math.round(j.secs)} s`),j.mode==="live"&&(I.disabled=!1,I.textContent="Render",D.textContent=j.changed?"Tempo real (mexeste na vista ou no mapa)":"Tempo real (leve)"),j.mode==="error"&&(I.disabled=!1,I.textContent="Render",D.textContent=j.msg)},onPick:j=>{o.sel=j||null;const pe=j&&a.items.find(ne=>ne.id===j);(pe==null?void 0:pe.kind)==="camera"&&(o.viewCam=pe.id),Kt(),Ni()},onMove:(j,pe)=>{const ne=a.items.find(ae=>ae.id===j);ne&&(Fi||(Fi=JSON.stringify(a.items),v.push("mover",Fi)),pe.x!=null&&(ne.x=pe.x,ne.y=pe.y),pe.height!=null&&(ne.height=Math.round(pe.height*100)/100),pe.rot!=null&&(ne.rot=pe.rot,ne.aim&&delete ne.aim),pe.tilt!=null&&(ne.kind==="light"||ne.kind==="camera")&&(ne.tilt=pe.tilt),Ni())},onEnd:(j,pe)=>{(Fi||pe)&&(C(),Kt()),Fi=null},onView:()=>qt()})).then(X=>{var j;if(!o.map3d){X==null||X.destroy();return}(j=M.querySelector(".lm-v3-msg"))==null||j.remove(),Lt=X,X&&(X.setTarget(matchMedia("(max-width: 700px)").matches?120:300),I.disabled=!1),jt(),X&&dn&&X.setPose(dn)}).catch(X=>{M.querySelector(".lm-v3-msg").textContent=`Não deu para abrir o 3D (${X.message||X}).`})}let yn=null;const ts={skin:"clara"};function hs(){o.v3=!1,yn==null||yn.destroy(),yn=null}function fs(d,x,M,R){const I=nl(d,E,mr),D=he(a.items.find(N=>N.id===d.id)||d);let L=D.wb==="auto"?0:+D.wb||5600;if(!L){const N=R&&x.find(pe=>pe.id===R)||x.find(pe=>pe.kind==="person"),X=N&&Te(N,M,d).key,j=X&&M.src.find(pe=>pe.id===X.id);L=j!=null&&j.cct&&!j.rgb?j.cct:5600}return{cam:{x:d.x,y:d.y,z:ee(d),rot:d.rot||0,tilt:+d.tilt||0,fov:2*Math.atan(I.tv)*180/Math.PI,aspect:I.aspect},people:x.filter(N=>N.kind==="person").map(N=>({id:N.id,x:N.x,y:N.y,rot:N.rot||0,h:N.ph||1.75,look:N.look||null})),sets:x.filter(N=>N.kind==="set").map(N=>({id:N.id,piece:N.piece,x:N.x,y:N.y,rot:N.rot||0,w:+N.w||1,d:+N.h||.2})),src:M.src,bounces:M.bounces,Ereq:Vi(+D.t,D),skin:ts.skin,wbK:L,indoor:xt()&&a.sun.ie==="int",mods:x.filter(N=>N.kind==="mod"&&E(N.gear_id)).map(N=>{var re;const X=E(N.gear_id),j=qi(X),pe=N.fabric??((re=X.specs)==null?void 0:re.fabric)??"",ne=Os(pe),ae=j.kind==="bounce"||/ultrabounce/i.test(pe)?"bounce":j.kind==="flag"||/negativo|duvetyne/i.test(pe)?"flag":j.kind==="net"?"net":"frame";return{id:N.id,x:N.x,y:N.y,rot:N.rot||0,w:j.w,h:j.h,kind:ae,cloth:pe,T:ne?ne.T:1,d:ne?ne.d:0}})}}function io(d,x,M,R,I){const D=he(x),L=se||Ge(R),N=R.find(ne=>ne.id===x.id);if(d.classList.add("v3"),!d.querySelector("[data-v3]")){d.innerHTML=`<div class="lm-cv-h"><b data-v3t></b><span data-v3f></span><button type="button" class="lm-cv-b on" data-cv2d title="Voltar à vista simples">3D</button><button type="button" class="lm-cv-b" data-v3big title="Ampliar / reduzir">${Wt.fit}</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Wt.close}</button></div>
        <div class="lm-v3" data-v3><p class="lm-v3-msg">A preparar o 3D…</p></div>
        <div class="lm-v3-bar"><button type="button" class="btn primary sm" data-v3r disabled>Render</button><span class="lm-v3-s" data-v3s>Tempo real</span>
          <label>Pele<select data-v3skin>${Object.entries({clara:"Clara",media:"Média",escura:"Escura"}).map(([ge,_e])=>`<option value="${ge}" ${ge===ts.skin?"selected":""}>${_e}</option>`).join("")}</select></label>
          <label>Diafragma<select data-v3c="t">${jo.map(ge=>`<option value="${ge}">T${ge}</option>`).join("")}</select></label>
          <label>Balanço<select data-v3c="wb">${el.map(([ge,_e])=>`<option value="${ge}">${_e}</option>`).join("")}</select></label>
          <button type="button" class="lm-cv-b" data-v3png title="Guardar a imagem">PNG</button></div>
        <p class="lm-v3-n" data-v3n></p>
        <p class="lm-v3-c">Cabeça do manequim: “Infinite” de Lee Perry-Smith (Infinite-Realities), CC BY 3.0. Pessoas realistas: dados do MakeHuman (CC0) montados pela ara3d (MIT). Aproximado.</p>`,d.querySelector("[data-cvx]").onclick=()=>{hs(),o.viewCam=null,Ln(),Kt()},d.querySelector("[data-cv2d]").onclick=()=>{hs(),d.innerHTML="",d.classList.remove("v3","big"),Ln()},d.querySelector("[data-v3big]").onclick=()=>{d.classList.toggle("big")},d.querySelector("[data-v3skin]").onchange=ge=>{ts.skin=ge.target.value,Ln()},d.querySelectorAll("[data-v3c]").forEach(ge=>{ge.onchange=()=>{const _e=a.items.find(ut=>ut.id===o.viewCam);if(!_e)return;const Oe=ge.dataset.v3c;v.push("exposição"),K(_e,Oe,Oe==="wb"&&ge.value==="auto"?"auto":Number(ge.value)),vt(),C()}}),d.querySelector("[data-v3png]").onclick=()=>yn==null?void 0:yn.save(`${t.title} ${I[x.id]||""}`);const ne=d.querySelector("[data-v3r]"),ae=d.querySelector("[data-v3s]");ne.onclick=()=>yn==null?void 0:yn.render();const re=ge=>{ge.mode==="prep"&&(ne.textContent="Render",ne.disabled=!0,ae.textContent="A preparar o render…"),ge.mode==="render"&&(ne.textContent="Parar",ne.disabled=!1,ae.textContent=`Render · ${ge.samples} de ${ge.target} passagens`),ge.mode==="done"&&(ne.textContent="Tempo real",ae.textContent=`Render pronto · ${ge.samples} passagens em ${Math.round(ge.secs)} s`),ge.mode==="live"&&(ne.textContent="Render",ne.disabled=!1,ae.textContent=ge.changed?"Tempo real (o mapa mudou)":"Tempo real"),ge.mode==="error"&&(ne.textContent="Render",ne.disabled=!1,ae.textContent=ge.msg)},Ie=d.querySelector("[data-v3]");Ds(()=>import("./view3d-D2misDh7.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(ge=>ge.create3d(Ie,{onStatus:re})).then(ge=>{var _e;(_e=Ie.querySelector(".lm-v3-msg"))==null||_e.remove(),yn=ge,ge&&(ge.setTarget(matchMedia("(max-width: 700px)").matches?120:400),ne.disabled=!1,Ln())}).catch(ge=>{Ie.innerHTML=`<p class="lm-v3-msg">Não deu para abrir o 3D (${me(ge.message||ge)}).</p>`})}d.querySelector("[data-v3t]").textContent=I[x.id]||"Câmara",d.querySelectorAll("[data-v3c]").forEach(ne=>{document.activeElement!==ne&&(ne.value=String(D[ne.dataset.v3c]))});const X=d.querySelector('[data-v3c="wb"] option[value="auto"]');if(X){const ne=fs(N,R,L,M.subjectId);X.textContent=`Da luz chave (${ne.wbK}K)`}d.querySelector("[data-v3f]").textContent=`${M.li.f}mm · ${M.li.hfov.toFixed(0)}°${M.framing?` · ${M.framing}`:""}`;const j=M.subjectId&&R.find(ne=>ne.id===M.subjectId),pe=j&&Te(j,L,N);d.querySelector("[data-v3n]").innerHTML=`T${D.t} · ISO ${D.iso} · ${D.fps} fps ${D.shutter}°${+D.nd?` · ND ${(D.nd*.3).toFixed(1)}`:""}${pe?` — ${me(j.name||"Pessoa")}: <b>${pe.E>0?Ps(pe.N):"sem luz"}</b>${pe.E>0?` (${pn(pe.E)}, ${Ai(pe.rel)})`:""}`:""}`,yn&&yn.update(fs(N,R,L,M.subjectId))}function Bn(){const d=gr(a.items);return g(Zr(a.items,(o.anim||0)*d.total,d))}const w='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',z='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';let te=0;const q=d=>d.kind==="person"?d.name||"Pessoa":H()[d.id]||"Câmara",Y=d=>`${(Math.round(d*10)/10).toLocaleString("pt-PT",{minimumFractionDigits:1,maximumFractionDigits:1})} s`;let Ce="";function He(){const d=i.querySelector("[data-animbar]");if(!d)return;const x=gr(a.items),M=a.items.filter(L=>x.map.has(L.id));if(!M.length){d.innerHTML&&(d.innerHTML="",Ce=""),o.anim!=null&&Ue(!0);return}const R=x.total||1,I=M.map(L=>{const N=x.map.get(L.id);return`${L.id}:${N.start.toFixed(2)}:${N.dur.toFixed(2)}:${q(L)}:${L.id===o.sel}`}).join("|");I!==Ce&&(Ce=I,d.innerHTML=`<button type="button" class="lm-ab lm-play primary" data-play title="Ver o movimento">${w}<span>Movimento</span></button>
        <div class="lm-tl-w"><div class="lm-tl-rows">${M.map(L=>{const N=x.map.get(L.id);return`<button type="button" class="lm-tl-r ${L.id===o.sel?"on":""}" data-tlsel="${L.id}" title="${me(q(L))}: ${Y(N.start)} a ${Y(N.end)}"><span class="lm-tl-l">${me(q(L))}</span><span class="lm-tl-tr"><i class="${L.kind}" style="left:${N.start/R*100}%;width:${Math.max(1.5,N.dur/R*100)}%"></i></span></button>`}).join("")}<span class="lm-tl-ph" data-ph></span></div>
        <input type="range" class="lm-t" data-t min="0" max="1000" value="0" aria-label="Momento do movimento"></div><span class="lm-tl-n" data-tn></span>`,d.querySelector("[data-play]").addEventListener("click",()=>o.playing?Ue():Pe()),d.querySelector("[data-t]").addEventListener("input",L=>{Ue(),o.anim=+L.target.value/1e3,jt()}),d.querySelectorAll("[data-tlsel]").forEach(L=>L.addEventListener("click",()=>{o.playing&&Ue(),o.sel=L.dataset.tlsel,vt()})));const D=o.anim||0;d.querySelector("[data-t]").value=Math.round(D*1e3),d.querySelector("[data-ph]").style.left=`calc(var(--tl-l) + (100% - var(--tl-l)) * ${D})`,d.querySelector("[data-tn]").textContent=`${Y(D*x.total)} / ${Y(x.total)}`,d.querySelector("[data-play]").innerHTML=`${o.playing?z:w}<span>${o.playing?"Pausa":"Movimento"}</span>`}function Pe(){(o.anim==null||o.anim>=1)&&(o.anim=0);const d=Math.max(1.5,gr(a.items).total)*1e3;let x=performance.now();o.playing=!0,o.markFor=null,G.classList.remove("marking");const M=R=>{o.anim=Math.min(1,o.anim+(R-x)/d),x=R,jt(),o.anim<1&&o.playing?te=requestAnimationFrame(M):(o.playing=!1,He())};te=requestAnimationFrame(M),He()}function Ue(d=!1){cancelAnimationFrame(te),o.playing=!1,d&&(o.anim=null),He()}const We={light:"light",camera:"camera",mod:"modifier",stand:"stand"},it=d=>{var x;return d.category!=="modifier"||Uu.includes((x=d.specs)==null?void 0:x.mod)},st=d=>String(d||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let ze=null,pt="";function Bt(){const d=i.querySelector("[data-pop]");d.hidden=!0,ze=null,i.querySelectorAll("[data-tool]").forEach(x=>x.classList.remove("on"))}function Ut(d,x){const M=i.querySelector("[data-pop]");if(ze===d)return Bt();ze=d,pt="",i.querySelectorAll("[data-tool]").forEach(D=>D.classList.toggle("on",D===x));const R=x.getBoundingClientRect(),I=i.querySelector(".lm-full").getBoundingClientRect();M.style.top=`${Math.max(8,Math.min(R.top-I.top,I.height-460))}px`,M.hidden=!1,At()}function At(){const d=i.querySelector("[data-pop]"),x=ze;if(!x)return;if(x==="person"||x==="natural"||x==="set"){const ne=x==="person"?[...s.map(ae=>[ae,ae]),["","Outra pessoa"]]:x==="natural"?Object.entries(Is):Object.entries(os).map(([ae,re])=>[ae,re[0]]);d.innerHTML=`<h4>${{person:"Pessoa",natural:"Luz natural",set:"Peça de décor"}[x]}</h4><div class="lm-pl">${ne.map(([ae,re])=>`<button type="button" class="lm-pi" data-basic="${me(ae)}"><span>${me(re)}</span></button>`).join("")}</div>`,d.querySelectorAll("[data-basic]").forEach(ae=>ae.addEventListener("click",()=>{Bt(),x==="person"?rn("person",null,ae.dataset.basic):rn(x,ae.dataset.basic)}));return}const M=We[x],R=Q(),I=st(pt).split(/\s+/).filter(Boolean),D=ne=>I.every(ae=>st(`${ne.brand} ${ne.name} ${di(ne)}`).includes(ae)),L=c.filter(ne=>ne.category===M&&it(ne)&&D(ne)),N=ne=>c.some(ae=>ae.category===ne.category&&st(ae.name)===st(ne.name)&&st(ae.brand)===st(ne.brand)),X=a.limit?[]:qr.map((ne,ae)=>({c:ne,i:ae})).filter(({c:ne})=>ne.category===M&&it(ne)&&!N(ne)&&D(ne)),j={light:"Luzes",camera:"Câmaras",mod:"Frames, bandeiras, rebatedores",stand:"Tripés e suportes"}[x];d.innerHTML=`<h4>${j}</h4><input type="search" class="lm-pq" data-pq placeholder="Procurar…" value="${me(pt)}" aria-label="Procurar">
      <div class="lm-pl">${L.length?`<span class="lm-plh">Equipamento do projeto</span>${L.map(ne=>{const ae=R.get(ne.id)||0;return`<button type="button" class="lm-pi ${ae>=ne.qty?"full":""} ${ae>ne.qty?"over":""}" draggable="true" data-kit-g="${ne.id}" title="${me(di(ne))}"><span class="lm-kit-n">${me(ne.name)}<small>${me([ne.brand,di(ne)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${ae}/${ne.qty}</span></button>`}).join("")}`:`<p class="muted small">${I.length?"Nada na lista com isto.":"Ainda não há nada desta categoria no equipamento."}</p>`}
      ${X.length?`<span class="lm-plh">Catálogo geral <small>(entra sozinho na lista)</small></span>${X.slice(0,40).map(({c:ne,i:ae})=>`<button type="button" class="lm-pi cat" data-cat-i="${ae}" title="${me(di(ne))}"><span class="lm-kit-n">${me(ne.name)}<small>${me([ne.brand,di(ne)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${Wt.plus}</span></button>`).join("")}`:""}
      ${a.limit?'<p class="muted small lm-limhint">Limitado à lista. Desliga “Só a lista de equipamento” em cima para ir buscar ao catálogo geral.</p>':""}</div>
      <button type="button" class="btn ghost sm" data-own>${Wt.plus} ${a.limit?"Juntar ao equipamento…":"Outro (escrever à mão)…"}</button>`;const pe=d.querySelector("[data-pq]");pe.addEventListener("input",()=>{pt=pe.value;const ne=pe.selectionStart;At();const ae=d.querySelector("[data-pq]");ae.focus(),ae.setSelectionRange(ne,ne)}),d.querySelectorAll("[data-kit-g]").forEach(ne=>{ne.addEventListener("click",()=>{Bt(),zn(E(ne.dataset.kitG))}),ne.addEventListener("dragstart",ae=>{ae.dataTransfer.setData("text/x-gear",ne.dataset.kitG),ae.dataTransfer.effectAllowed="copy"})}),d.querySelectorAll("[data-cat-i]").forEach(ne=>ne.addEventListener("click",async()=>{const ae=await nn(qr[+ne.dataset.catI]);ae&&(Bt(),zn(ae,null,!0))})),d.querySelector("[data-own]").addEventListener("click",()=>{Bt(),Xc(e,{cat:M,onDone:async ne=>{c=await co(e.id),vt(),ne&&!a.limit&&zn(E(ne.id),null,!0)}})})}async function nn(d){const{data:x,error:M}=await _n.from("gear").insert({project_id:e.id,category:d.category,name:d.name,brand:d.brand||"",qty:1,specs:JSON.parse(JSON.stringify(d.specs||{})),position:Date.now()/1e3}).select().single();return M?(xn(M.message),null):(c.push(x),xn(`${Yt(x)} juntado ao equipamento do projeto.`),x)}function Ve(){ze&&At()}async function sn(d,x=0,M=!1){const R=(Q().get(d.id)||0)+x;if(R<d.qty||M)return!0;if(!a.limit){const{error:I}=await _n.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",d.id);return I?(xn(I.message),!1):(d.qty=R+1,xn(`Equipamento atualizado: ${Yt(d)} passa a ${d.qty}.`),!0)}return new Promise(I=>{const D=Gc(`<h2>Só há ${d.qty} na lista</h2><p>${me(Yt(d))} já está ${R===1?"uma vez":R+" vezes"} neste mapa e o equipamento do projeto tem ${d.qty}. Para usar mais um, junta-o à lista (a quantidade passa para ${R+1}).</p>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-yes>Juntar mais um ao equipamento</button></div>`,{onClose:()=>I(!1)});D.el.querySelector("[data-yes]").addEventListener("click",async()=>{const{error:L}=await _n.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",d.id);if(L){xn(L.message);return}d.qty=R+1,xn(`${Yt(d)}: agora são ${d.qty} no equipamento.`),D.el.querySelector("[data-yes]").disabled=!0,I(!0),setTimeout(()=>D.close(),0)})})}const Tt=()=>{const{w:d,h:x}=Ne(),M=o.view;return{x:Math.round((d/2-M.x)/M.k*10)/10,y:Math.round((x/2-M.y)/M.k*10)/10}};async function zn(d,x,M=!1){var L,N,X,j,pe,ne;if(!d||!await sn(d,0,M))return;const R=x||Tt(),I={id:Ca(),x:R.x,y:R.y,rot:0,gear_id:d.id};let D;if(d.category==="light"){const ae=d.specs||{};D={...I,kind:"light",intensity:70,cct:ae.cct?ae.color==="tungsten"?ae.cct[0]:ae.cct[1]>=5600&&ae.cct[0]<=5600?5600:ae.cct[1]:5600,gel:"",diff:"",mod_id:null,height:2.2,tilt:-15,dmx:"",notes:""}}else if(d.category==="camera"){const ae=c.find(Ie=>Ie.category==="lens"),re=ae&&(((L=Wr(ae))==null?void 0:L[2])||((N=Wr(ae))==null?void 0:N[0])||((j=(X=ae.specs)==null?void 0:X.zoom)==null?void 0:j[0]))||35;D={...I,kind:"camera",rot:-90,code:"",lens_id:(ae==null?void 0:ae.id)||null,focal:re,height:1.5,tilt:0}}else if(d.category==="modifier")D={...I,kind:"mod",fabric:((pe=d.specs)==null?void 0:pe.fabric)??""};else if(d.category==="stand")D={...I,kind:"stand",height:(ne=d.specs)!=null&&ne.max_h?Math.min(2.2,d.specs.max_h):null};else return xn("Só luzes, câmaras, modificadores e tripés vão para o mapa.");v.push("juntar"),a.items.push(D),o.sel=D.id,vt(),C()}function rn(d,x,M){const R=Tt(),I={id:Ca(),kind:d,x:R.x,y:R.y,rot:0},D=d==="person"?{...I,name:M??s[0]??""}:d==="natural"?{...I,type:x,cct:x==="ceu"?7e3:x==="sol"?5600:6e3,intensity:100,notes:""}:{...I,piece:x,w:os[x][1],h:os[x][2]};v.push("juntar"),a.items.push(D),o.sel=D.id,vt(),C()}const Qt=(d,x,M,R="text",I="")=>`<label class="mini">${x}<input data-k="${d}" type="${R}" value="${me(M??"")}" ${I}></label>`,$n=(d,x)=>{const M=c.filter(D=>D.category==="stand"),R=M.filter(D=>{var L;return(((L=D.specs)==null?void 0:L.stand)||"light")===x}),I=M.filter(D=>!R.includes(D));return M.length?`<label class="mini">Tripé / suporte<select data-k="stand_id"><option value="">—</option>${[...R,...I].map(D=>`<option value="${D.id}" ${D.id===d.stand_id?"selected":""}>${me(Yt(D))}</option>`).join("")}</select></label>`:""},Dn=(d,x,M)=>`${M!=null?`<option value="">${M}</option>`:""}${d.map(R=>`<option value="${R.id}" ${R.id===x?"selected":""}>${me(Yt(R))}</option>`).join("")}`,bt=d=>a.limit?[]:qr.map((x,M)=>({c:x,i:M})).filter(({c:x})=>{var M;return x.category==="modifier"&&d.includes((M=x.specs)==null?void 0:M.mod)&&!c.some(R=>R.category==="modifier"&&st(R.name)===st(x.name)&&st(R.brand)===st(x.brand))});function an(d,x){var D,L;const M=((D=x==null?void 0:x.specs)==null?void 0:D.mod)||"frame";if(M==="flag")return"";const R=M==="bounce"?Af:M==="net"?qc:Wc.filter(N=>!qc.includes(N)),I=d.fabric??((L=x==null?void 0:x.specs)==null?void 0:L.fabric)??"";return`<label class="mini">${M==="bounce"?"Superfície":"Tela"}<select data-k="fabric">${R.map(N=>{const X=Os(N);return`<option value="${me(N)}" ${N===I?"selected":""}>${N?`${N}${X&&M!=="bounce"?` (−${String(X.stops).replace(".",",")})`:""}`:"—"}</option>`}).join("")}</select></label>`}function Pn(d,x,M,R,I){const D=bt(I),L=E(d[x]),N=E(d.gear_id),X=(_e,Oe,ut)=>`<option value="${Oe}" ${Oe===d[x]?"selected":""} ${ut.ok||Oe===d[x]?"":"disabled"}>${me(Yt(_e))} — ${me(ut.ok?Kc(_e):ut.why)}${ut.ok&&ut.adapter?" (com adaptador)":""}</option>`,j=[...R.map(_e=>({g:_e,v:_e.id})),...D.map(({c:_e,i:Oe})=>({g:_e,v:`cat:${Oe}`,cat:!0}))].map(_e=>({..._e,f:ie(d,x,_e.g)})),pe=j.filter(_e=>_e.f.ok||_e.v===d[x]),ne=j.filter(_e=>!_e.f.ok&&_e.v!==d[x]),ae=pe.filter(_e=>!_e.cat),re=pe.filter(_e=>_e.cat),Ie=L&&ie(d,x,L),ge=N?Yt(N):"esta luz";return`<label class="mini">${M}<select data-k="${x}"><option value="">${j.length?"Nenhum":"Nenhum no equipamento"}</option>${ae.map(_e=>X(_e.g,_e.v,_e.f)).join("")}${re.length?`<optgroup label="Catálogo geral (entra na lista)">${re.map(_e=>X(_e.g,_e.v,_e.f)).join("")}</optgroup>`:""}${ne.length?`<optgroup label="Não encaixa em ${me(ge)}">${ne.map(_e=>X(_e.g,_e.v,_e.f)).join("")}</optgroup>`:""}</select></label>
      ${L&&Ie&&!Ie.ok?`<p class="lm-warn small" data-nofit="${x}">${me(Yt(L))} não encaixa em ${me(ge)}: ${me(Ie.why)}.</p>`:""}
      ${L?Ie!=null&&Ie.ok&&Ie.why?`<p class="small muted lm-modfx">${me(Ie.why)}</p>`:"":!ae.length&&a.limit?`<p class="small muted lm-modfx">${R.length?"Nada da lista encaixa nesta luz":"Só a lista de equipamento"}: <button type="button" class="link-btn small" data-addmod="${x}">juntar do catálogo…</button></p>`:""}`}function Gt(d,x){var I;const M=((I=x.m)==null?void 0:I.kind)==="fresnel"?{sp:x.m.sp,fl:x.m.fl,def:25}:!x.m&&x.F?{sp:x.F.sp,fl:x.F.fl,def:Kl(x.g,x.s).beam}:null;if(!M)return"";const R=Math.round(tl(d,M,M.def));return`<label class="mini lm-range">Spot / flood <b data-out="spot">${R}°</b><input data-k="spot" type="range" min="${M.sp}" max="${M.fl}" step="1" value="${R}"></label><p class="small muted lm-spotx"><span>spot ${M.sp}°</span><span>flood ${M.fl}°</span></p>`}function en(d){const x=d.look||{},M=(R,I)=>R.map(([D,L])=>`<option value="${me(D)}" ${D===I?"selected":""}>${me(L)}</option>`).join("");return`<details class="lm-more lm-look" ${x.k?"open":""}><summary>Aspeto no 3D${x.k?`: ${x.k==="f"?"mulher":"homem"}`:""}</summary>
      <label class="mini">Pessoa<select data-look="k">${M(HM,x.k||"")}</select></label>
      ${x.k?`<div class="lm-pair"><label class="mini">Idade<input data-look="age" type="number" min="5" max="90" step="1" value="${+x.age||30}"></label><label class="mini">Pele<select data-look="skin">${M(WM,x.skin||"clara")}</select></label></div>
      <div class="lm-pair"><label class="mini">Cabelo<select data-look="hair">${M(GM,x.hair||"")}</select></label><label class="mini">Cor<select data-look="hc">${M(VM,x.hc||"")}</select></label></div>
      <label class="mini">Roupa<select data-look="out">${M(XM,x.out||"casual")}</select></label>
      <p class="small muted">Montada no teu computador (a primeira vez demora uns segundos). Dados abertos do MakeHuman (CC0).</p>`:'<p class="small muted">O manequim é o mais leve. Mulher e homem são pessoas realistas, com cabelo e roupa.</p>'}
    </details>`}function Kt(){var L,N,X,j,pe,ne,ae,re,Ie,ge,_e,Oe,ut,hn,Hn,ps,ai;const d=a.items.find(xe=>xe.id===o.sel),x=i.querySelector("[data-props]");if(x.hidden=!d,!d){x.innerHTML='<h3 class="h3">Como funciona</h3><ul class="lm-help"><li>Junta luzes, câmaras e frames a partir do <b>Equipamento</b> à esquerda.</li><li>Arrasta para mover; a bolinha azul roda (Shift = livre).</li><li>Setas movem 10 cm (Shift: 50 cm).</li><li><kbd>Delete</kbd> apaga · <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.</li><li>Roda do rato aproxima; arrastar o fundo move o mapa.</li></ul>';return}let M="",R="";if(d.kind==="light"){const xe=O(d),qe=xe.s,Qe=qe.cct&&qe.cct[0]===qe.cct[1],mt=c.filter($t=>{var gt;return $t.category==="modifier"&&Fu.includes((gt=$t.specs)==null?void 0:gt.mod)}),Et=c.filter($t=>{var gt;return $t.category==="modifier"&&Xr.includes((gt=$t.specs)==null?void 0:gt.mod)});R=xe.g?"":'<p class="lm-warn">Esta luz não está no equipamento do projeto. Escolhe uma da lista:</p>',M=`<label class="mini lm-gearsel" title="Aparelho"><select data-k="gear_id" aria-label="Aparelho">${Dn(c.filter($t=>$t.category==="light"),d.gear_id,xe.g?null:"— escolher —")}</select></label>${xe.g?`<p class="lm-gearspec">${me(di(xe.g))}</p>`:""}
        <label class="mini lm-range">Intensidade <b data-out="intensity">${Math.round(+d.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" step="1" value="${+d.intensity||0}"></label>
        ${qe.color==="rgb"?`<div class="lm-pair"><label class="mini">Cor RGB<input data-k="rgb" type="color" value="${me(d.rgb||"#ffffff")}"></label><button type="button" class="btn ghost sm" data-norgb ${d.rgb?"":"hidden"}>Usar temperatura</button></div>`:""}
        ${Qe?`<p class="small muted">Temperatura fixa: ${qe.cct[0]}K</p>`:`<label class="mini lm-range">Temperatura <b data-out="cct">${xe.cct}K</b><input data-k="cct" type="range" min="${((L=qe.cct)==null?void 0:L[0])||2e3}" max="${((N=qe.cct)==null?void 0:N[1])||1e4}" step="50" value="${xe.cct}"></label>`}
        <div class="lm-pair"><label class="mini">Gelatina<select data-k="gel">${Ja.map(([$t,gt])=>`<option value="${me($t)}" ${$t===(d.gel||"")?"selected":""}>${gt}</option>`).join("")}</select></label>
        <label class="mini">Difusão<select data-k="diff">${Wc.filter($t=>!/negativo|ultrabounce/i.test($t)).map($t=>{const gt=Os($t);return`<option value="${me($t)}" ${$t===(d.diff||"")?"selected":""}>${$t?`${$t} (−${String(gt.stops).replace(".",",")})`:"Sem difusão"}</option>`}).join("")}</select></label></div>
        ${Pn(d,"mod_id","Modificador",mt,Fu)}
        ${Gt(d,xe)}
        ${Pn(d,"acc_id","Acessório",Et,Xr)}
        <div class="lm-pair">${Qt("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${Qt("tilt","Inclinação (°)",d.tilt,"number",'step="5" min="-90" max="90"')}</div>
        <p class="lm-read" data-read></p>
        <details class="lm-more" ${d.dmx||d.notes||d.battery||d.stand_id?"open":""}><summary>Tripé, DMX e notas</summary>
          ${$n(d,"light")}
          <div class="lm-pair">${Qt("dmx","Canal DMX",d.dmx,"text",'placeholder="ex: U1 / 101"')}${qe.battery?`<label class="check mini-check"><input type="checkbox" data-k="battery" ${d.battery?"checked":""}> A bateria</label>`:""}</div>
          ${Qt("notes","Notas",d.notes)}
        </details>`}if(d.kind==="camera"){const xe=E(d.gear_id),qe=E(d.lens_id),Qe=qe?Wr(qe):null;R=xe?`<p class="lm-gear"><b>${me(Yt(xe))}</b><small>${me(di(xe))}</small></p>`:'<p class="lm-warn">Esta câmara não está no equipamento. Escolhe uma da lista:</p>';const mt=c.filter(Et=>Et.category==="lens");M=`${df(d)}<label class="mini">Câmara<select data-k="gear_id">${Dn(c.filter(Et=>Et.category==="camera"),d.gear_id,xe?null:"— escolher —")}</select></label>
        ${d.shot_id&&f(d.shot_id)?"":Qt("code","Plano / câmara",d.code,"text",'placeholder="ex: 5.1 ou A-cam"')}
        <label class="mini">Objetiva<select data-k="lens_id">${Dn(mt,d.lens_id,mt.length?"— escolher —":"Nenhuma no equipamento")}</select></label>
        ${Qe&&Qe.length?`<label class="mini">Focal<select data-k="focal">${Qe.map(Et=>`<option value="${Et}" ${+Et==+d.focal?"selected":""}>${Et} mm</option>`).join("")}</select></label>`:Qt("focal",`Focal (mm)${(X=qe==null?void 0:qe.specs)!=null&&X.zoom?` · ${qe.specs.zoom[0]}–${qe.specs.zoom[1]}`:""}`,d.focal,"number",`min="${((pe=(j=qe==null?void 0:qe.specs)==null?void 0:j.zoom)==null?void 0:pe[0])||4}" max="${((ae=(ne=qe==null?void 0:qe.specs)==null?void 0:ne.zoom)==null?void 0:ae[1])||1200}"`)}
        ${$n(d,"camera")}
        <div class="lm-pair">${Qt("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${Qt("tilt","Inclinação (°)",d.tilt,"number",'step="5" min="-90" max="90"')}</div>
        ${nf(d)}
        ${a.items.some(Et=>Et.kind==="person")?`<label class="mini">Segue<select data-k="aim"><option value="">Ninguém (direção fixa)</option>${a.items.filter(Et=>Et.kind==="person").map(Et=>`<option value="${Et.id}" ${Et.id===d.aim?"selected":""}>${me(Et.name||"Pessoa")}</option>`).join("")}</select></label>`:""}
        <p class="lm-read" data-read></p>${Pc(d)}
        <button type="button" class="btn ghost sm" data-view>${o.viewCam===d.id?"Esconder a vista da câmara":"Ver a vista da câmara"}</button>`}if(d.kind==="stand"){const xe=E(d.gear_id);R=xe?`<p class="lm-gear"><b>${me(Yt(xe))}</b><small>${me(di(xe))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',M=`<label class="mini">Tripé / suporte<select data-k="gear_id">${Dn(c.filter(qe=>qe.category==="stand"),d.gear_id,xe?null:"— escolher —")}</select></label>${Qt("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${Qt("notes","Notas (ex: com bandeira 24x36)",d.notes)}`}if(d.kind==="mod"){const xe=E(d.gear_id);R=xe?`<p class="lm-gear"><b>${me(Yt(xe))}</b><small>${me(di(xe))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',M=`<label class="mini">Peça<select data-k="gear_id">${Dn(c.filter(qe=>{var Qe;return qe.category==="modifier"&&Uu.includes((Qe=qe.specs)==null?void 0:Qe.mod)}),d.gear_id,xe?null:"— escolher —")}</select></label>
        ${$n(d,"light")}
        ${an(d,xe)}<p class="lm-read" data-read></p>${Qt("notes","Notas",d.notes)}`}d.kind==="natural"&&(M=`<label class="mini">Tipo<select data-k="type">${Object.entries(Is).map(([xe,qe])=>`<option value="${xe}" ${xe===d.type?"selected":""}>${qe}</option>`).join("")}</select></label>${d.type==="sol"&&d.auto?`<p class="small muted">Segue o <button type="button" class="link-btn small" data-opensun>Sol (onde e quando)</button>: ${me(((re=a.sun)==null?void 0:re.time)||"")}, ${d.elev}° de altura, ${pn(+d.lux||0)}. Muda a hora lá.</p>`:d.type==="sol"?`<label class="mini lm-range">Altura do sol <b data-out="elev">${d.elev??35}°</b><input data-k="elev" type="range" min="2" max="90" step="1" value="${d.elev??35}"></label>`:""}
      <label class="mini lm-range">Temperatura <b data-out="cct">${+d.cct||5600}K</b><input data-k="cct" type="range" min="2000" max="12000" step="100" value="${+d.cct||5600}"></label>
      <label class="mini lm-range">Força <b data-out="intensity">${Math.round(+d.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" value="${+d.intensity||0}"></label>${Qt("notes","Notas (hora, direção…)",d.notes)}`),d.kind==="person"&&(M=`<label class="mini">Nome<input data-k="name" list="lm-chars" value="${me(d.name||"")}"><datalist id="lm-chars">${s.map(xe=>`<option value="${me(xe)}">`).join("")}</datalist></label>${af(d)}${en(d)}<div class="lm-read lm-luz" data-read></div>${Pc(d)}`),d.kind==="set"&&(M=`<label class="mini">Peça<select data-k="piece">${Object.entries(os).map(([xe,qe])=>`<option value="${xe}" ${xe===d.piece?"selected":""}>${qe[0]}</option>`).join("")}</select></label><div class="lm-pair">${Qt("w","Largura (m)",d.w,"number",'step="0.1" min="0.1"')}${Qt("h","Profundidade (m)",d.h,"number",'step="0.05" min="0.05"')}</div>`);const I={light:"Luz",camera:"Câmara",person:"Pessoa",set:"Décor",mod:"Modificador",natural:"Luz natural",stand:"Tripé / suporte"}[d.kind];x.innerHTML=`<h3 class="h3">${I} <span class="muted">${me(H()[d.id]||"")}</span></h3>${R}${M}${Qt("rot","Rotação (°)",Math.round(d.rot||0),"number",'step="5"')}
      <div class="row"><button type="button" class="btn ghost" data-dup>Duplicar</button><button type="button" class="btn ghost danger-text" data-del>${Wt.trash} Apagar</button></div>`;const D=()=>{var qe,Qe;const xe=x.querySelector("[data-read]");if(xe){if(d.kind==="light"){const mt=O(d);xe.innerHTML=`<span><b>${mt.s.color==="rgb"&&d.rgb?"RGB":`${mt.k}K`}</b> efetivos${d.gel&&Us(d.gel)[2]?` (com ${me(d.gel)})`:""}</span><span>Feixe <b>${mt.beam>=300?"360°":Math.round(mt.beam)+"°"}</b></span><span>Consumo <b>${Math.round(mt.draw)} W</b>${mt.watts?` de ${mt.watts}`:""}${d.battery?" · bateria":""}</span>${Us(d.gel)[3]?`<span>−${Us(d.gel)[3]} stop${Us(d.gel)[3]>1?"s":""} (ND)</span>`:""}`}if(d.kind==="camera"){const mt=E(d.gear_id),Et=E(d.lens_id),$t=((qe=mt==null?void 0:mt.specs)==null?void 0:qe.sensor_w)||24.89,gt=((Qe=Et==null?void 0:Et.specs)==null?void 0:Qe.squeeze)||1,Mt=2*Math.atan($t*gt/(2*(+d.focal||35)))*180/Math.PI,Sn=so(d);xe.innerHTML=`<span>Campo horizontal <b>${Mt.toFixed(1)}°</b></span><span>Sensor <b>${$t} mm</b>${gt>1?` · anamórfica ${gt}x`:""}</span>${Sn.framing?`<span>Daqui: <b>${me(Sn.framing)}</b>${Sn.subject?` de ${me(Sn.subject)}`:""}</span>`:""}${cf(d,Sn)}`}d.kind==="light"&&xe.insertAdjacentHTML("beforeend",lf(d)),d.kind==="person"&&(xe.innerHTML=of(d)),d.kind==="mod"&&(xe.innerHTML=rf(d))}};D(),x.querySelectorAll("[data-k]").forEach(xe=>{xe.addEventListener("focus",()=>v.push("alterar"),{once:!0}),(xe.type==="range"||xe.type==="color")&&xe.addEventListener("pointerdown",()=>v.push("alterar"),{once:!0});const qe=xe.tagName==="SELECT"||xe.type==="checkbox"?"change":"input";xe.addEventListener(qe,async()=>{var $t,gt;const Qe=xe.dataset.k;let mt=xe.type==="checkbox"?xe.checked:xe.type==="number"||xe.type==="range"?Number(xe.value):xe.value;if(["gear_id","mod_id","acc_id","lens_id","stand_id"].includes(Qe)){if(mt=mt||null,typeof mt=="string"&&mt.startsWith("cat:")){const Mt=await nn(qr[+mt.slice(4)]);if(!Mt){xe.value=d[Qe]||"";return}v.push("alterar"),d[Qe]=Mt.id,vt(),C();return}if(mt&&mt!==d[Qe]){const Mt=E(mt);if(!await sn(Mt)){xe.value=d[Qe]||"";return}}}if(Qe==="focal"&&(mt=Number(xe.value)),d[Qe]=mt,Qe==="piece"&&(d.w=os[d.piece][1],d.h=os[d.piece][2]),Qe==="gear_id"&&d.kind==="light"){const Mt=($t=E(mt))==null?void 0:$t.specs;Mt!=null&&Mt.cct&&(d.cct=Ri(+d.cct||Mt.cct[1],Mt.cct[0],Mt.cct[1])),delete d.type,delete d.temp,delete d.model,delete d.beam}if(Qe==="lens_id"){const Mt=Wr(E(mt));Mt!=null&&Mt.length&&!Mt.includes(+d.focal)&&(d.focal=Mt[Math.min(2,Mt.length-1)])}const Et=x.querySelector(`[data-out="${Qe}"]`);Et&&(Et.textContent=Qe==="cct"?`${mt}K`:Qe==="spot"||Qe==="elev"?`${mt}°`:`${Math.round(mt)}%`),Qe==="rgb"&&((gt=x.querySelector("[data-norgb]"))==null||gt.removeAttribute("hidden")),["gear_id","mod_id","acc_id","lens_id","stand_id","piece","type"].includes(Qe)||xe.tagName==="SELECT"?vt():(jt(),D()),C()})}),(Ie=x.querySelector("[data-norgb]"))==null||Ie.addEventListener("click",()=>{v.push("alterar"),delete d.rgb,vt(),C()}),(ge=x.querySelector("[data-opensun]"))==null||ge.addEventListener("click",()=>oe(!0)),x.querySelectorAll("[data-look]").forEach(xe=>xe.addEventListener("change",()=>{var Qe;const qe=xe.dataset.look;v.push("aspeto"),qe==="k"?xe.value?d.look={...Iu(xe.value),...((Qe=d.look)==null?void 0:Qe.k)===xe.value?d.look:{},k:xe.value}:delete d.look:d.look={...d.look||Iu("f"),[qe]:qe==="age"?Math.max(5,Math.min(90,Math.round(+xe.value||30))):xe.value},vt(),C()})),x.querySelectorAll("[data-addmod]").forEach(xe=>xe.addEventListener("click",()=>Xc(e,{cat:"modifier",onDone:async qe=>{var Qe,mt;c=await co(e.id),qe&&Bu.concat(Xr).includes((Qe=qe.specs)==null?void 0:Qe.mod)&&(v.push("alterar"),d[xe.dataset.addmod==="acc_id"&&Xr.includes((mt=qe.specs)==null?void 0:mt.mod)?"acc_id":"mod_id"]=qe.id,C()),vt()}}))),x.querySelectorAll("[data-ce]").forEach(xe=>xe.addEventListener("change",()=>{const qe=xe.dataset.ce,Qe=qe==="wb"&&xe.value==="auto"?"auto":Number(xe.value);v.push("exposição"),K(d,qe,Qe),vt(),C()})),(_e=x.querySelector("[data-mkshot]"))==null||_e.addEventListener("click",xe=>{xe.currentTarget.disabled=!0,ff(d)}),(Oe=x.querySelector("[data-linkshot]"))==null||Oe.addEventListener("change",xe=>{xe.target.value&&pf(d,xe.target.value,xe.target)}),(ut=x.querySelector("[data-unlink]"))==null||ut.addEventListener("click",()=>{v.push("desligar plano"),delete d.shot_id,delete d.auto,vt(),C()}),(hn=x.querySelector("[data-marks]"))==null||hn.addEventListener("click",()=>{o.markFor=o.markFor===d.id?null:d.id,o.markFor&&o.anim&&Ue(!0),G.classList.toggle("marking",!!o.markFor),G.focus({preventScroll:!0}),Kt(),jt()}),x.querySelectorAll("[data-rmmark]").forEach(xe=>xe.addEventListener("click",()=>{v.push("tirar marca"),d.path.splice(+xe.dataset.rmmark,1),d.path.length||delete d.path,vt(),C()})),(Hn=x.querySelector("[data-clearpath]"))==null||Hn.addEventListener("click",()=>{v.push("tirar movimento"),delete d.path,delete d.after,delete d.wait,delete d.speed,a.items.forEach(xe=>{var qe;((qe=xe.after)==null?void 0:qe.id)===d.id&&delete xe.after}),o.markFor=null,G.classList.remove("marking"),vt(),C()}),(ps=x.querySelector("[data-view]"))==null||ps.addEventListener("click",()=>{o.viewCam=o.viewCam===d.id?null:d.id,Kt(),Ln()}),(ai=x.querySelector("[data-after]"))==null||ai.addEventListener("change",xe=>{v.push("alterar");const[qe,Qe]=xe.target.value.split(":");Qe?d.after={id:Qe,how:qe}:delete d.after,vt(),C()}),x.querySelector("[data-dup]").addEventListener("click",ir),x.querySelector("[data-del]").addEventListener("click",Rc)}async function ir(){const d=a.items.find(M=>M.id===o.sel);if(!d)return;if(d.kind!=="camera")for(const M of["gear_id","mod_id","lens_id","stand_id"]){const R=d[M]&&E(d[M]);if(R&&!await sn(R))return}v.push("duplicar");const x={...JSON.parse(JSON.stringify(d)),id:Ca(),x:d.x+.6,y:d.y+.6};x.kind==="camera"&&(x.code="",delete x.shot_id,delete x.auto),a.items.push(x),o.sel=x.id,x.kind==="camera"&&(o.viewCam=x.id),vt(),C()}function Rc(){const d=a.items.find(M=>M.id===o.sel),x=(d==null?void 0:d.shot_id)&&f(d.shot_id);v.push("apagar"),a.items=a.items.filter(M=>M.id!==o.sel),a.items.forEach(M=>{var R;M.aim===o.sel&&delete M.aim,((R=M.after)==null?void 0:R.id)===o.sel&&delete M.after}),o.viewCam===o.sel&&(o.viewCam=null),o.markFor===o.sel&&(o.markFor=null),o.sel=null,vt(),C(),x&&xn(`O plano ${x.code||""} continua na shotlist.`)}const Cc=d=>{var x,M;return`${d.focal||"?"}mm${(+((M=(x=E(d.lens_id))==null?void 0:x.specs)==null?void 0:M.squeeze)||1)>1?" anamórfica":""}`},so=d=>{const x=g(Zr(a.items,0));return nd(x.find(M=>M.id===d.id)||d,x,{G:E,sensors:mr,labels:H(),W:320})},Lc=()=>{var d;return a.scene_id||a.shot_id&&((d=f(a.shot_id))==null?void 0:d.scene_id)||null};function nf(d){const x=he(d),M=d.expo||{},R=(I,D,L)=>`<label class="mini">${L}<select data-ce="${I}">${D.map(([N,X])=>`<option value="${N}" ${String(N)===String(x[I])?"selected":""}>${X}</option>`).join("")}</select></label>`;return`<div class="lm-camexpo"><span class="lm-camexpo-h">Exposição${Object.keys(M).length?"":" <small>(a do mapa)</small>"}</span>
      <div class="lm-pair">${R("t",jo.map(I=>[I,`T${I}`]),"Diafragma")}${R("iso",[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].map(I=>[I,`ISO ${I}`]).concat(sf(x.iso)),"ISO")}</div>
      <div class="lm-pair">${R("nd",ot.map(([I,D])=>[I,I?`ND ${D}`:"Sem ND"]),"ND")}${R("wb",el,"Balanço de brancos")}</div></div>`}const sf=d=>[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].includes(+d)?[]:[[d,`ISO ${d}`]];function rf(d){var X;const x=E(d.gear_id);if(!x)return"";const M=Bn(),R=se||Ge(M),I=De(M),D=R.bounces.find(j=>j.id===d.id),L=M.filter(j=>j.kind==="person").map(j=>({q:j,part:Te(j,R,I).parts.find(pe=>pe.id===d.id)})).filter(j=>j.part&&j.part.E>=1).sort((j,pe)=>pe.part.E-j.part.E),N=Kc({...x,specs:{...x.specs,fabric:d.fabric??((X=x.specs)==null?void 0:X.fabric)}});return`<span>${me(N)}</span>${D?`<span>Recebe <b>${pn(Math.max(...D.E))}</b></span>`:""}${L.length?`<span>Na cara: ${L.map(j=>`${me(j.q.name||"Pessoa")} <b>${pn(j.part.E)}</b>`).join(" · ")}</span>`:""}`}function af(d){const x=y(d.name);return`${Qt("h","Altura (m)",+d.h>0?d.h:"","number",`step="0.01" min="0.5" max="2.5" placeholder="${x?String(x).replace(".",","):"1,75"}"`)}
      <p class="small muted lm-hgt">${+d.h>0?`Só neste mapa.${x?` Na ficha: ${S(x)}.`:""}`:x?`Da ficha de figurino de ${me(d.name)}: <b>${S(x)}</b>.`:"Sem altura na ficha da personagem (Figurino › Medidas): conta 1,75 m."}</p>`}function of(d){const x=Bn(),M=x.find(j=>j.id===d.id),R=De(x),I=se||Ge(x),D=Te(M,I,R),L=he(),N=H();if(!(D.E>0))return`<span class="lm-luz-h">Luz na cara</span><span>Não chega luz nenhuma a ${me(d.name||"esta pessoa")}.</span>`;const X=D.parts[0].E;return`<span class="lm-luz-h">Luz na cara <small>a ${Re(M).toLocaleString("pt-PT")} m${R?`, virada para ${me(N[R.id]||"a câmara")}`:""}</small></span>
      <span class="lm-luz-v"><b>${pn(D.E)}</b><b>${Ps(D.N)}</b><em style="--c:${je(D.rel)}">${Ai(D.rel)} face a T${L.t}</em></span>
      <span>${D.ratio?`Contraste <b>${$e(D.ratio)}:1</b> (${Ai(Math.log2(D.ratio)).replace("+","")} stop${Math.log2(D.ratio)>1.17?"s":""}) · chave <b>${me(Pt(D.key.id,N))}</b>`:`Só ${me(Pt(D.key.id,N))} — sem enchimento`}</span>
      <ul class="lm-luz-p">${D.parts.slice(0,6).map(j=>`<li><span>${me(Pt(j.id,N))}</span><i><i style="width:${Math.max(3,j.E/X*100)}%"></i></i><b>${pn(j.E)}</b></li>`).join("")}</ul>`}function lf(d){const x=Bn(),M=se||Ge(x),R=M.src.find(L=>L.id===d.id);if(!R)return"";const I=De(x),D=x.filter(L=>L.kind==="person").map(L=>({q:L,part:Te(L,M,I).parts.find(N=>N.id===d.id)})).filter(L=>L.part&&L.part.E>=1).sort((L,N)=>N.part.E-L.part.E);return`<span>No eixo <b>${pn(R.I)}</b> a 1 m · ${pn(R.I/9)} a 3 m <small>(${R.from==="ficha"?"ficha técnica":"estimado pelo consumo"})</small></span><span>${D.length?`Na cara: ${D.map(L=>`${me(L.q.name||"Pessoa")} <b>${pn(L.part.E)}</b>`).join(" · ")}`:"Não chega à cara de ninguém"}</span>`}function cf(d,x){var pe;const M=g(Zr(a.items,0)),R=M.find(ne=>ne.id===d.id),I=x.subjectId&&M.find(ne=>ne.id===x.subjectId);if(!R||!I)return"";const D=Te(I,Ge(M),R),L=he(d),N=E(d.lens_id),X=parseFloat(String(((pe=N==null?void 0:N.specs)==null?void 0:pe.tstop)||"").replace(",",".").replace(/^[^\d]*/,"")),j=D.E>0&&X>0&&D.N<X*.95;return`<span>Exposição de ${me(I.name||"Pessoa")}: <b>${D.E>0?Ps(D.N):"sem luz"}</b>${D.E>0?` (${pn(D.E)} · ISO ${L.iso})`:""}</span>${j?`<span class="danger-text">A objetiva só abre a T${X}: falta ${Ai(2*Math.log2(X/D.N)).replace("+","")} stop de luz</span>`:""}`}function df(d){var D;const x=d.shot_id&&f(d.shot_id);if(x)return`<div class="lm-plan"><div class="row between"><a class="chip" href="${r}/plano/${x.id}">${Wt.camera} Plano ${me(x.code||"")}</a><button type="button" class="link-btn small" data-unlink title="A câmara deixa de estar ligada a este plano (o plano continua na shotlist)">Desligar</button></div>
      <p class="small muted">A lente${(D=d.path)!=null&&D.length?", o travelling":""} e o enquadramento estimado passam para o plano. O que escreveres à mão no plano não muda.</p></div>`;const M=new Set(a.items.filter(L=>L.kind==="camera"&&L.shot_id).map(L=>L.shot_id)),R=Lc(),I=l.filter(L=>!M.has(L.id)&&(!R||L.scene_id===R));return`<div class="lm-plan"><button type="button" class="btn primary sm" data-mkshot>${Wt.plus} Criar plano na shotlist</button>
      ${I.length?`<label class="mini">Ou ligar a um plano que já existe<select data-linkshot><option value="">— escolher —</option>${I.map(L=>`<option value="${L.id}">${me(L.code||"Plano")}${L.description?" · "+me(String(L.description).slice(0,40)):""}</option>`).join("")}</select></label>`:""}</div>`}function Pc(d){var R;const x=((R=d.path)==null?void 0:R.length)||0,M=o.markFor===d.id;return`<div class="lm-mov"><span class="lm-mov-h">Movimento${x?` <span class="muted">· ${Zl(d).toLocaleString("pt-PT",{maximumFractionDigits:1})} m${d.kind==="camera"?" de travelling":""}</span>`:""}</span>
      ${x?uf(d):""}
      ${x?`<ol class="lm-marks">${d.path.map((I,D)=>`<li>Marca ${D+2}<button type="button" class="icon-btn sm" data-rmmark="${D}" aria-label="Tirar a marca ${D+2}">${Wt.close}</button></li>`).join("")}</ol>`:""}
      <div class="row wrap-gap"><button type="button" class="btn ${M?"primary":"ghost"} sm" data-marks aria-pressed="${M}">${M?"Acabar de marcar":x?"Juntar marcas":"Marcar movimento"}</button>${x?'<button type="button" class="btn ghost sm" data-clearpath>Tirar o movimento</button>':""}</div>
      ${M?`<p class="small lm-markhint">Clica no mapa onde ${d.kind==="camera"?"a câmara":me(d.name||"a pessoa")} vai a seguir. Esc acaba.</p>`:x?'<p class="small muted">Arrasta as marcas para as mudar. "Movimento", em baixo, mostra tudo a andar ao mesmo tempo.</p>':""}</div>`}function uf(d){var D;const x=gr(a.items),M=x.map.get(d.id)||{start:0,dur:0},R=a.items.filter(L=>{var N;return L.id!==d.id&&((N=L.path)==null?void 0:N.length)}),I=(D=d.after)!=null&&D.id&&R.some(L=>L.id===d.after.id)?`${d.after.how}:${d.after.id}`:"";return`<div class="lm-pair"><label class="mini">Começa<select data-after><option value="">No início</option>${R.map(L=>`<option value="end:${L.id}" ${I===`end:${L.id}`?"selected":""}>Depois de ${me(q(L))}</option><option value="start:${L.id}" ${I===`start:${L.id}`?"selected":""}>Com ${me(q(L))}</option>`).join("")}</select></label>${Qt("wait","Espera (s)",d.wait||0,"number",'step="0.5" min="0"')}</div>
      <label class="mini">Velocidade<select data-k="speed">${Object.entries($f).map(([L,N])=>`<option value="${L}" ${(d.speed||"normal")===L?"selected":""}>${N}</option>`).join("")}</select></label>
      <p class="small muted">Anda de ${Y(M.start)} a ${Y(M.start+M.dur)}.</p>`}function hf(){return new Promise(d=>{let x=!1;const M=I=>{x||(x=!0,d(I))},R=Gc(`<h2>De que cena é este plano?</h2><form class="stack"><div class="field"><label for="lmsc">Cena</label><select id="lmsc">${u.map(I=>`<option value="${I.id}">${me([I.number,I.heading].filter(Boolean).join(" · ")||"Cena")}</option>`).join("")}<option value="">Sem cena</option></select></div>
        <p class="muted small">O mapa fica ligado a esta cena: as outras câmaras também criam planos nela.</p><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar plano</button></div></form>`,{onClose:()=>M(void 0)});R.el.querySelector("form").addEventListener("submit",I=>{I.preventDefault(),M(R.el.querySelector("#lmsc").value||null),R.close()})})}async function ff(d){var Ie,ge,_e;let x=Lc();if(!x&&u.length){const Oe=await hf();if(Oe===void 0)return Kt();x=Oe,Oe&&(a.scene_id=Oe)}const M=u.find(Oe=>Oe.id===x),R=new Set(l.map(Oe=>String(Oe.code||"").trim())),I=l.filter(Oe=>(Oe.scene_id||null)===(x||null));let D=I.length+1,L;do L=M!=null&&M.number?`${M.number}.${D}`:String(D),D++;while(R.has(L));const N=so(d),X=Cc(d),j=(Ie=d.path)!=null&&Ie.length?"Travelling":d.aim&&((_e=(ge=a.items.find(Oe=>Oe.id===d.aim))==null?void 0:ge.path)!=null&&_e.length)?"Panorâmica":"",pe=[...new Set(N.inFrame.map(Oe=>{var ut;return(ut=h.find(hn=>hn.name===Oe))==null?void 0:ut.id}).filter(Boolean))],ne=Math.max(0,...I.map(Oe=>+Oe.position||0))+1,{data:ae,error:re}=await _n.from("shots").insert({project_id:e.id,scene_id:x,code:L,position:ne,lens:X,framing:N.framing||"",movement:j,lightmap_id:t.id,cast_ids:pe}).select().single();if(re)return xn(re.message),Kt();l.push(ae),v.push("ligar plano"),d.shot_id=ae.id,d.code=L,d.auto={lens:X,framing:N.framing||"",movement:j},vt(),clearTimeout(P),P=setTimeout(()=>T.write(),300),xn(`Plano ${L} criado na shotlist${N.framing?` (${N.framing.toLowerCase()}, ${X})`:""}.`)}async function pf(d,x,M){const R=f(x);if(R){if(R.lightmap_id&&R.lightmap_id!==t.id&&!await lo(`O plano ${R.code||""} já tem outro mapa de luz. Passa a abrir este?`,"Ligar")){M&&(M.value="");return}if(v.push("ligar plano"),d.shot_id=x,d.code=R.code||d.code,d.auto={},R.lightmap_id!==t.id){const{error:I}=await _n.from("shots").update({lightmap_id:t.id}).eq("id",x);I?xn(I.message):R.lightmap_id=t.id}vt(),C()}}let ro;function mf(){clearTimeout(ro),a.items.some(d=>d.kind==="camera"&&d.shot_id)&&(ro=setTimeout(gf,1500))}async function gf(){var x,M,R;let d=!1;for(const I of a.items.filter(D=>D.kind==="camera"&&D.shot_id)){const D=f(I.shot_id);if(!D)continue;const L=I.aim&&((M=(x=a.items.find(pe=>pe.id===I.aim))==null?void 0:x.path)==null?void 0:M.length),N={lens:Cc(I),framing:so(I).framing||"",movement:(R=I.path)!=null&&R.length?"Travelling":L?"Panorâmica":""},X={...I.auto||{}},j={};for(const pe of["lens","framing","movement"]){const ne=N[pe],ae=D[pe]||"";if(ne===ae){(X[pe]||"")!==ne&&(X[pe]=ne,d=!0);continue}(!ae||ae===X[pe])&&(j[pe]=ne,X[pe]=ne,d=!0)}if(I.auto=X,Object.keys(j).length){const{error:pe}=await _n.from("shots").update({...j,updated_at:new Date().toISOString()}).eq("id",D.id);if(pe){xn(pe.message);continue}Object.assign(D,j)}}d&&T.write()}function Ic(d){const x=a.items.filter(D=>D.kind==="light"),M=a.items.filter(D=>D.kind==="camera"),R=a.items.filter(D=>D.kind==="natural"),I=a.items.filter(D=>D.kind==="mod");return[...M.map(D=>{const L=E(D.gear_id),N=E(D.lens_id);return{lab:d[D.id],color:"#1E2AD4",what:L?Yt(L):"Câmara (fora da lista)",how:[N?Yt(N):"",D.focal?`${D.focal}mm`:"",D.height?`altura ${D.height} m`:"",D.tilt?`tilt ${D.tilt}°`:"",E(D.stand_id)?Yt(E(D.stand_id)):""].filter(Boolean).join(" · "),notes:""}}),...x.map(D=>{const L=O(D);return{lab:d[D.id],color:L.color,what:L.g?Yt(L.g):`${D.type||"Luz"} (fora da lista)`,how:[`${Math.round(+D.intensity||0)}%`,L.s.color==="rgb"&&D.rgb?"RGB "+D.rgb:`${L.k}K`,D.gel,D.diff,L.mod?Yt(L.mod):"",L.beam>=300?"360°":Math.round(L.beam)+"°",D.height?`h ${D.height} m`:"",D.tilt?`tilt ${D.tilt}°`:"",D.dmx?`DMX ${D.dmx}`:"",D.battery?"bateria":"",E(D.stand_id)?Yt(E(D.stand_id)):""].filter(Boolean).join(" · "),notes:D.notes||""}}),...R.map(D=>({lab:d[D.id],color:La(+D.cct||5600),what:Is[D.type]||"Luz natural",how:`${D.cct||5600}K · ${Math.round(+D.intensity||0)}%`,notes:D.notes||""})),...I.map(D=>{var N;const L=E(D.gear_id);return{lab:"",color:"#cfd3e0",what:L?Yt(L):"Frame (fora da lista)",how:D.fabric||((N=L==null?void 0:L.specs)==null?void 0:N.fabric)||"",notes:D.notes||""}})]}function Dc(){const d=a.items.filter(N=>N.kind==="light").map(O),x=a.items.filter(N=>N.kind==="light"),M=d.filter((N,X)=>!x[X].battery),R=M.reduce((N,X)=>N+X.draw,0),I=M.reduce((N,X)=>N+X.watts,0),D=d.length-M.length,L=c.filter(N=>{var X;return N.category==="power"&&((X=N.specs)==null?void 0:X.capacity_w)}).reduce((N,X)=>N+X.specs.capacity_w*(X.qty||1),0);return{now:R,max:I,amps:I/230,circuits:Math.max(1,Math.ceil(I/3680)),bat:D,cap:L}}function _f(){const d=g(Zr(a.items,0)),x=d.filter(N=>N.kind==="person"),M=Ge(d);if(!x.length||!M.src.length)return null;const R=De(d),I=he(),D=H(),L=+I.shutter/360/(+I.fps||25);return{line:`ISO ${I.iso} · ${I.fps} fps · ${I.shutter}° (1/${Math.round(1/L)} s)${+I.nd?` · ND ${(I.nd*.3).toFixed(1)}`:""} · a trabalhar a T${I.t}, a cara precisa de ${pn(Vi(+I.t,I))}${R?` · fotómetro virado para ${D[R.id]||"a câmara"}`:""}. Valores aproximados.`,rows:x.map(N=>{const X=Te(N,M,R);return{name:N.name||"Pessoa",lux:X.E>0?pn(X.E):"sem luz",t:X.E>0?Ps(X.N):"—",rel:Number.isFinite(X.rel)?`${Ai(X.rel)} face a T${I.t}`:"",more:[X.ratio?`contraste ${$e(X.ratio)}:1`:"",X.key?`chave ${Pt(X.key.id,D)}`:""].filter(Boolean).join(" · ")}})}}function Nc(){return[...Q().entries()].map(([x,M])=>({g:E(x),n:M})).filter(x=>x.g).sort((x,M)=>x.g.category.localeCompare(M.g.category)||Yt(x.g).localeCompare(Yt(M.g)))}function ao(d){const x=a.items.filter(L=>(L.kind==="light"||L.kind==="camera"||L.kind==="mod"||L.kind==="stand")&&!E(L.gear_id)).length;if(i.querySelector("[data-hint]").innerHTML=x?`<span>${x} peça${x>1?"s":""} fora do equipamento — seleciona e escolhe da lista</span>`:"",i.querySelector("[data-drawer]").hidden)return;const M=Ic(d);i.querySelector("[data-legend]").innerHTML=`<h3 class="h3">Legenda</h3>${M.length?`<ul>${M.map(L=>`<li><i style="background:${L.color}"></i>${L.lab?`<strong>${me(L.lab)}</strong>`:""}<span><b>${me(L.what)}</b> ${me(L.how)}${L.notes?` <span class="muted">— ${me(L.notes)}</span>`:""}</span></li>`).join("")}</ul>`:'<p class="muted small">Junta luzes e câmaras do equipamento.</p>'}`;const R=Dc(),I=R.cap?Math.min(100,R.max/R.cap*100):0;i.querySelector("[data-power]").innerHTML=`<h3 class="h3">Consumo</h3>
      <div class="lm-kw"><b>${(R.max/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>tudo a 100%</span></div>
      <div class="lm-kw"><b>${(R.now/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>com as intensidades do mapa</span></div>
      <p class="small">${R.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A a 230 V · ${R.circuits} circuito${R.circuits>1?"s":""} de 16 A${R.bat?` · ${R.bat} luz${R.bat>1?"es":""} a bateria (fora da conta)`:""}</p>
      ${R.cap?`<div class="lm-cap ${R.max>R.cap?"over":R.max>R.cap*.8?"near":""}"><i style="width:${I}%"></i></div><p class="small ${R.max>R.cap?"danger-text":"muted"}">${R.max>R.cap?`Passa ${((R.max-R.cap)/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW do que os geradores/baterias da lista dão (${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW).`:`Geradores/baterias da lista: ${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW.`}</p>`:'<p class="small muted">Sem gerador nem bateria no equipamento.</p>'}`;const D=Nc();i.querySelector("[data-mat]").innerHTML=`<h3 class="h3">Material deste mapa</h3>${D.length?`<ul>${D.map(({g:L,n:N})=>`<li class="${N>L.qty?"over":""}"><span>${N}×</span> ${me(Yt(L))}${N>L.qty?` <small class="danger-text">só há ${L.qty}</small>`:""}</li>`).join("")}</ul>`:'<p class="muted small">Nada ainda.</p>'}`}const Gr=d=>{const{r:x}=Ne();return{x:(d.clientX-x.left-o.view.x)/o.view.k,y:(d.clientY-x.top-o.view.y)/o.view.k}};$.addEventListener("pointerdown",d=>{if(G.focus({preventScroll:!0}),d.target.classList.contains("lm-rot")){v.push("rodar"),o.drag={mode:"rot"},d.preventDefault();return}const x=d.target.closest("[data-mark]");if(x&&!o.markFor){const[R,I]=x.dataset.mark.split(":");o.anim&&Ue(!0),o.sel=R,o.drag={mode:"mark",id:R,i:+I,snap:JSON.stringify(a.items)},vt(),d.preventDefault();return}if(o.markFor){const R=a.items.find(I=>I.id===o.markFor);if(R){const I=Gr(d);v.push("marcar"),(R.path||(R.path=[])).push({x:Math.round(I.x*20)/20,y:Math.round(I.y*20)/20}),vt(),C()}d.preventDefault();return}o.anim&&Ue(!0);const M=d.target.closest("[data-id]");if(M){const R=a.items.find(L=>L.id===M.dataset.id),I=o.sel!==R.id;o.sel=R.id,R.kind==="camera"&&(o.viewCam=R.id);const D=Gr(d);o.drag={mode:"move",dx:R.x-D.x,dy:R.y-D.y,snap:JSON.stringify(a.items)},I?vt():jt()}else{const R=o.sel;o.sel=null,o.drag={mode:"pan",sx:d.clientX,sy:d.clientY,vx:o.view.x,vy:o.view.y},R&&vt()}d.preventDefault()});const Fc=d=>{var I,D;const x=o.drag;if(!x)return;if(x.mode==="pan"){o.view.x=x.vx+d.clientX-x.sx,o.view.y=x.vy+d.clientY-x.sy,us();return}const M=a.items.find(L=>L.id===o.sel);if(!M)return;const R=Gr(d);if(x.mode==="mark"){const L=a.items.find(N=>N.id===x.id);if(!((I=L==null?void 0:L.path)!=null&&I[x.i]))return;!x.moved&&x.snap&&v.push("mover marca",x.snap),L.path[x.i]={x:Math.round(R.x*20)/20,y:Math.round(R.y*20)/20},x.moved=!0,Ni();return}if(x.mode==="move")!x.moved&&x.snap&&v.push("mover",x.snap),M.x=Math.round((R.x+x.dx)*20)/20,M.y=Math.round((R.y+x.dy)*20)/20;else{let L=Math.atan2(R.y-M.y,R.x-M.x)*180/Math.PI;if(d.shiftKey||(L=Math.round(L/5)*5),M.rot=L,M.aim){const N=(D=a.items.find(X=>X.id===M.aim))==null?void 0:D.name;delete M.aim,xn(`A câmara deixou de seguir ${N||"a pessoa"} (rodaste-a à mão).`),Kt()}}x.moved=!0,Ni()},Uc=()=>{const d=o.drag;o.drag=null,d!=null&&d.moved&&(C(),Kt(),o.lux&&d.mode!=="pan"&&jt())};window.addEventListener("pointermove",Fc),window.addEventListener("pointerup",Uc),$.addEventListener("wheel",d=>{d.preventDefault();const{r:x}=Ne(),M=d.clientX-x.left,R=d.clientY-x.top,I=Math.max(12,Math.min(300,o.view.k*Math.exp(-d.deltaY*.002)));o.view.x=M-(M-o.view.x)*(I/o.view.k),o.view.y=R-(R-o.view.y)*(I/o.view.k),o.view.k=I,us()},{passive:!1}),G.addEventListener("dragover",d=>{[...d.dataTransfer.types].includes("text/x-gear")&&(d.preventDefault(),G.classList.add("drop"))}),G.addEventListener("dragleave",()=>G.classList.remove("drop")),G.addEventListener("drop",d=>{const x=d.dataTransfer.getData("text/x-gear");if(G.classList.remove("drop"),!x)return;d.preventDefault();const M=Gr(d);zn(E(x),{x:Math.round(M.x*10)/10,y:Math.round(M.y*10)/10})});let Vr;G.addEventListener("keydown",d=>{if(d.key==="Escape"&&o.markFor){o.markFor=null,G.classList.remove("marking"),Kt(),jt();return}if(!o.sel)return;const x=a.items.find(M=>M.id===o.sel);if((d.key==="Delete"||d.key==="Backspace")&&(d.preventDefault(),Rc()),(d.ctrlKey||d.metaKey)&&d.key.toLowerCase()==="d"&&(d.preventDefault(),ir()),d.key==="Escape"&&(o.sel=null,vt()),x&&d.key.startsWith("Arrow")&&!d.ctrlKey&&!d.metaKey&&!d.altKey){d.preventDefault(),Vr||v.push("mover");const M=d.shiftKey?.5:.1;d.key==="ArrowLeft"&&(x.x-=M),d.key==="ArrowRight"&&(x.x+=M),d.key==="ArrowUp"&&(x.y-=M),d.key==="ArrowDown"&&(x.y+=M),x.x=Math.round(x.x*100)/100,x.y=Math.round(x.y*100)/100,jt(),C(),clearTimeout(Vr),Vr=setTimeout(()=>{Vr=null},700)}}),Mf(i,v),i.querySelectorAll("[data-tool]").forEach(d=>d.addEventListener("click",()=>Ut(d.dataset.tool,d))),i.querySelector("[data-limit]").addEventListener("change",d=>{a.limit=d.target.checked,i.querySelector("[data-limitlabel]").textContent=a.limit?"Só a lista de equipamento":"Lista + catálogo geral",C(),ze&&At()}),i.querySelector("[data-drawer-t]").addEventListener("click",d=>{const x=i.querySelector("[data-drawer]");x.hidden=!x.hidden,d.currentTarget.classList.toggle("on",!x.hidden),x.hidden||ao(H())}),(Hc=i.querySelector("[data-opt]"))==null||Hc.addEventListener("click",()=>n.onOptions());const Oc=d=>{ze&&!d.target.closest("[data-pop], [data-tool], #modal")&&Bt()};document.addEventListener("pointerdown",Oc,!0),i.querySelector("[data-undo]").addEventListener("click",()=>v.undo()),i.querySelector("[data-fit]").addEventListener("click",wt),i.querySelector("[data-lux]").addEventListener("click",()=>dt(!o.lux)),i.querySelector("[data-map3d]").addEventListener("click",()=>Hr(!o.map3d)),i.querySelector("[data-sunb]").addEventListener("click",()=>oe(!o.sunOpen)),i.querySelector("[data-layers-t]").addEventListener("click",()=>{o.layers=!o.layers;try{localStorage.setItem("portal-lm-layers",o.layers?"1":"")}catch{}Me()}),i.querySelector("[data-versb]").addEventListener("click",()=>{const d=i.querySelector("[data-versp]");d.hidden=!d.hidden,lt()}),i.querySelector("[data-sundial]").addEventListener("click",()=>oe(!0)),i.querySelector("[data-undertog]").addEventListener("click",()=>{o.hideUnder=!o.hideUnder,un="",jt()}),i.querySelector("[data-reset]").addEventListener("click",async()=>{var M;if(a.items.length&&!await lo("Recomeçar este mapa de luz? Fica só a câmara e os atores do plano. Dá para voltar atrás com Ctrl+Z.","Recomeçar"))return;let d="",x=[];if(a.shot_id){const{data:R}=await _n.from("shots").select("code, scene_id, cast_ids, set_ids").eq("id",a.shot_id).maybeSingle();d=(R==null?void 0:R.code)||"A";let I=(M=R==null?void 0:R.cast_ids)!=null&&M.length?R.cast_ids:[];if(!I.length&&(R!=null&&R.scene_id)){const{data:D}=await _n.from("scenes").select("character_ids").eq("id",R.scene_id).maybeSingle();I=(D==null?void 0:D.character_ids)||[]}if(I.length){const{data:D}=await _n.from("characters").select("id, name").in("id",I);x=I.map(L=>{var N;return(N=D==null?void 0:D.find(X=>X.id===L))==null?void 0:N.name}).filter(Boolean)}}else{const R=a.items.find(I=>I.kind==="camera");d=(R==null?void 0:R.code)||"A",x=a.items.filter(I=>I.kind==="person").map(I=>I.name).filter(Boolean)}v.push("recomeçar"),a.items=Ou({cameraCode:d,people:x}).items,o.sel=null,vt(),C(),wt(),xn("Mapa recomeçado.")}),i.querySelector("[data-png]").addEventListener("click",()=>yy($,t.title)),i.querySelector("[data-pdf]").addEventListener("click",async()=>{var M;const d=await tf($,2),x=H();Sy({title:((M=a.versions)==null?void 0:M.length)>1?`${t.title} — ${A()}`:t.title,project:e,img:d,legend:Ic(x),material:Nc(),power:Dc(),expo:_f(),notes:[xt()?`Sol — ${a.sun.label||""}, ${a.sun.date}
${Se().split("</p>").map(R=>R.replace(/<[^>]+>/g,"").trim()).filter(Boolean).join(`
`)}`:"",a.notes||""].filter(Boolean).join(`
`)})}),(async()=>{const d=i.querySelector("[data-links]");if(!d)return;const[{data:x},{data:M}]=await Promise.all([a.shot_id?_n.from("shots").select("id, code, description").eq("id",a.shot_id).maybeSingle():{data:null},a.location_id?_n.from("locations").select("id, name").eq("id",a.location_id).maybeSingle():{data:null}]);d.innerHTML=[x?`<a class="chip" href="${r}/plano/${x.id}" title="${me([`Plano ${x.code||""}`.trim(),x.description||""].filter(Boolean).join(" — "))}">${Wt.camera} Plano ${me(x.code||"")}</a>`:"",M?`<a class="chip" href="${r}/decors/${M.id}" title="${me(M.name)}">${Wt.home} <span>${me(M.name)}</span></a>`:""].join("")})();const xf=async()=>{const[d,x,M]=await Promise.all([_n.from("shots").select("id, code, scene_id, description, lens, framing, movement, position, lightmap_id").eq("project_id",e.id).order("position"),_n.from("scenes").select("id, number, heading, position").eq("project_id",e.id).order("position"),_n.from("characters").select("id, name, info").eq("project_id",e.id)]);if(l=d.data||[],u=x.data||[],h=M.data||[],a.shot_id&&!a.items.some(D=>D.kind==="camera"&&D.shot_id===a.shot_id)&&f(a.shot_id)){const D=a.items.filter(X=>X.kind==="camera"&&!X.shot_id),L=f(a.shot_id),N=D.find(X=>X.code&&X.code===L.code)||(D.length===1?D[0]:null);N&&(N.shot_id=a.shot_id)}let R=null;try{R=sessionStorage.getItem("lm-focus"),sessionStorage.removeItem("lm-focus")}catch{}const I=R&&a.items.find(D=>D.kind==="camera"&&D.shot_id===R);I&&(o.sel=I.id,o.viewCam=I.id)},kc=async()=>{[c]=await Promise.all([co(e.id),xf()]),o.view&&vt()},Bc=()=>{document.visibilityState==="visible"&&kc()};document.addEventListener("visibilitychange",Bc),kc().then(()=>requestAnimationFrame(Cn));const zc=new ResizeObserver(()=>o.view&&jt());return zc.observe(G),{destroy(){document.removeEventListener("keydown",Ze),document.body.classList.remove("lm-clean"),hs(),Lt==null||Lt.destroy(),cancelAnimationFrame(te),clearTimeout(ro),zc.disconnect(),window.removeEventListener("pointermove",Fc),window.removeEventListener("pointerup",Uc),document.removeEventListener("visibilitychange",Bc),document.removeEventListener("pointerdown",Oc,!0)}}}async function tf(i,e=2){const t=i.getBoundingClientRect(),n=i.cloneNode(!0);n.setAttribute("width",t.width),n.setAttribute("height",t.height);const s=new XMLSerializer().serializeToString(n),r=new Image;r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),await r.decode();const a=document.createElement("canvas");a.width=t.width*e,a.height=t.height*e;const o=a.getContext("2d");return o.scale(e,e),o.drawImage(r,0,0),a.toDataURL("image/png")}async function yy(i,e){const t=await tf(i,2),n=document.createElement("a");n.href=t,n.download=`${(e||"mapa-de-luz").replace(/[^\w\-]+/g,"-")}.png`,n.click()}function Sy({title:i,project:e,img:t,legend:n,material:s,power:r,expo:a}){const o=h=>(h/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})+" kW",c=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${me(i)}</title><style>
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
  <header><div><h1>${me(i)}</h1><div class="sub">${me(e.name)}${e.client?" · "+me(e.client):""}</div></div><div class="brand">PØRTAL</div></header>
  <div class="wrap"><img class="map" src="${t}" alt="">
    <div>
      <h2>Legenda</h2><table>${n.map(h=>`<tr><td class="l"><i style="background:${h.color}"></i>${me(h.lab||"")}</td><td><b>${me(h.what)}</b><br>${me(h.how)}${h.notes?`<br><span class="muted">${me(h.notes)}</span>`:""}</td></tr>`).join("")}</table>
      ${a?`<h2>Exposição</h2><p class="muted">${me(a.line)}</p><table>${a.rows.map(h=>`<tr><td><b>${me(h.name)}</b></td><td>${me(h.lux)}</td><td><b>${me(h.t)}</b></td><td>${me(h.rel)}${h.more?`<br><span class="muted">${me(h.more)}</span>`:""}</td></tr>`).join("")}</table>`:""}
      <h2>Material</h2><table>${s.map(({g:h,n:f})=>`<tr><td class="l">${f}×</td><td>${me(Yt(h))}${f>h.qty?` <span class="over">(só há ${h.qty})</span>`:""}<br><span class="muted">${me(di(h))}</span></td></tr>`).join("")}</table>
      <h2>Consumo</h2><div class="pw"><span><b>${o(r.max)}</b>tudo a 100%</span><span><b>${o(r.now)}</b>com as intensidades</span><span><b>${r.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A</b>a 230 V</span><span><b>${r.circuits}</b>circuitos de 16 A</span>${r.cap?`<span class="${r.max>r.cap?"over":""}"><b>${o(r.cap)}</b>geradores/baterias</span>`:""}</div>
    </div></div></body></html>`,l=document.createElement("iframe");l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.append(l);const u=l.contentWindow.document;u.open(),u.write(c),u.close(),setTimeout(()=>{l.contentWindow.focus(),l.contentWindow.print(),setTimeout(()=>l.remove(),6e4)},400)}const Xy=Object.freeze(Object.defineProperty({__proto__:null,GELS:Ja,MOD_KINDS:Lf,effK:ef,lightmapTool:My,newLightmapData:Ou},Symbol.toStringTag,{value:"Module"}));export{sd as $,Yu as A,Or as B,pi as C,hc as D,Fy as E,Xn as F,ls as G,xi as H,Eh as I,ks as J,Zm as K,Mn as L,Ry as M,on as N,_c as O,Wi as P,Di as Q,jn as R,zy as S,Cy as T,Ju as U,W as V,Vy as W,go as X,Uy as Y,Hy as Z,Sh as _,Ny as a,gn as a0,Th as a1,gc as a2,bh as a3,yh as a4,Wy as a5,Dr as a6,qn as a7,Py as a8,ni as a9,cc as aA,Iy as aB,Pi as aC,Sr as aD,Ly as aE,By as aF,Lh as aG,Za as aH,$l as aI,Xy as aJ,ft as aa,$y as ab,Wn as ac,In as ad,Jl as ae,Zi as af,_i as ag,jl as ah,On as ai,Ar as aj,Qu as ak,eh as al,sc as am,ic as an,nc as ao,cs as ap,tc as aq,ct as ar,Ot as as,Mc as at,Ft as au,ds as av,Bs as aw,ei as ax,Xs as ay,lc as az,ke as b,Gy as c,ht as d,Ur as e,Xp as f,Pa as g,Dy as h,nt as i,Un as j,ti as k,eo as l,Km as m,oM as n,vn as o,ii as p,xc as q,kn as r,ky as s,KM as t,fi as u,gh as v,mc as w,Oy as x,eg as y,jm as z};
