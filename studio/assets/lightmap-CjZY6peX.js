const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-3UqlU3GI.js","assets/collab-xYyMl9OQ.js","assets/auth-CGmn9goM.js","assets/auth-DVQz-u-9.css","assets/studio-B1QW2NP2.js","assets/shootdays-B0qeG8xr.js","assets/gear-DLZjj4Mb.js","assets/sunplace-BYJyirTo.js","assets/view3d-CVHoFEYt.js"])))=>i.map(i=>d[i]);
import{_ as Ds,c as bf}from"./collab-xYyMl9OQ.js";import{I as Xt,e as xe,o as fo,a as Mn,t as yn,m as Xc}from"./auth-CGmn9goM.js";import{b as Ef,n as $u,m as Tf}from"./studio-B1QW2NP2.js";import{m as Ki,f as Hu,a as wf,s as rl,b as Af,c as Os,S as Kc,l as Rf,d as qr,g as Jt,e as ui,h as po,O as Gu,A as Xr,F as Yc,P as Cf,C as Kr,i as Zc,j as Lf,k as Pf,N as Jc,n as If,o as Df,p as jc,M as Nf}from"./gear-DLZjj4Mb.js";import{rumo as mo,fromMin as Yr,bearingOfRot as Qc,sunVsCamera as Ff,windowHours as Uf,windowPatch as ed,timeForScene as td,dayInfo as go,SKIES as _o,toMin as nd,UNDER as Zr,placeInfo as id,sunPos as Of,zonedToUtc as kf,sunCct as Bf,sunLux as zf,sunTravelRot as $f,rotOfBearing as xo,tiles as Hf}from"./sunplace-BYJyirTo.js";const $a=i=>i*Math.PI/180,yr=1.75,Gf={parede:2.6,porta:2.1,janela:2.6,mesa:.75,sofa:.85,cama:.55,cadeira:.9,balcao:1.05,carro:1.45,barco:1.2},Vu=i=>[{x:i.x,y:i.y},...i.path||[]],ec=i=>{const e=Vu(i);let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t};function Vf(i,e){var r;if(!((r=i.path)!=null&&r.length)||e<=0)return i;const t=Vu(i),n=ec(i);if(!n)return i;let s=Math.min(1,e)*n;for(let a=1;a<t.length;a++){const o=t[a-1],c=t[a],l=Math.hypot(c.x-o.x,c.y-o.y);if(s<=l||a===t.length-1){const u=l?Math.min(1,s/l):1,h={...i,x:o.x+(c.x-o.x)*u,y:o.y+(c.y-o.y)*u};return i.kind==="person"&&l&&(h.rot=Math.atan2(c.y-o.y,c.x-o.x)*180/Math.PI),h}s-=l}return i}const sd={person:{slow:.7,normal:1.2,fast:2.2},camera:{slow:.5,normal:.9,fast:1.6}},Wf={slow:"Devagar",normal:"Normal",fast:"Depressa"},qf=i=>Math.max(.3,ec(i)/(sd[i.kind==="camera"?"camera":"person"][i.speed]||sd[i.kind==="camera"?"camera":"person"].normal));function gr(i){const e=i.filter(s=>{var r;return(r=s.path)==null?void 0:r.length}),t=new Map,n=(s,r)=>{var h;if(t.has(s.id))return t.get(s.id);const a=qf(s);if(r.has(s.id))return{start:0,dur:a,end:a};r.add(s.id);const o=((h=s.after)==null?void 0:h.id)&&e.find(f=>f.id===s.after.id);let c=0;if(o){const f=n(o,r);c=s.after.how==="start"?f.start:f.end}const l=c+Math.max(0,+s.wait||0),u={start:l,dur:a,end:l+a};return t.set(s.id,u),u};return e.forEach(s=>n(s,new Set)),{map:t,total:Math.max(0,...[...t.values()].map(s=>s.end))}}function Jr(i,e,t=gr(i)){const n=i.map(s=>{const r=t.map.get(s.id);return!r||e<=r.start?s:Vf(s,e>=r.end?1:(e-r.start)/r.dur)});return n.map(s=>{if(s.kind!=="camera"||!s.aim)return s;const r=n.find(a=>a.id===s.aim);return!r||r.x===s.x&&r.y===s.y?s:{...s,rot:Math.atan2(r.y-s.y,r.x-s.x)*180/Math.PI}})}function al(i,e,t={}){var u,h;const n=e(i.gear_id),s=e(i.lens_id),r=+((u=n==null?void 0:n.specs)==null?void 0:u.sensor_w)||t[i.sensor]||24.89,a=+((h=s==null?void 0:s.specs)==null?void 0:h.squeeze)||1,o=+i.focal||35,c=a>1?2.39:16/9,l=r*a/(2*o);return{sw:r,sq:a,f:o,aspect:c,th:l,tv:l/c,hfov:2*Math.atan(l)*180/Math.PI}}function Xf(i,e){const t=$a(i.rot||0),n=$a(+i.tilt||0);return{cx:i.x,cy:i.y,hc:i.height==null||i.height===""?1.5:+i.height,fx:Math.cos(t),fy:Math.sin(t),rx:-Math.sin(t),ry:Math.cos(t),ct:Math.cos(n),st:Math.sin(n),...e}}const Vi=(i,e,t,n)=>{const s=e-i.cx,r=t-i.cy,a=n-i.hc,o=s*i.fx+r*i.fy;return{lat:s*i.rx+r*i.ry,d:o*i.ct+a*i.st,up:-o*i.st+a*i.ct}},Pn=.15,Ns=(i,e,t,n)=>({x:e/2+n.lat/n.d/i.th*(e/2),y:t/2-n.up/n.d/i.tv*(t/2)});function Kf(i){const e=[];for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length],r=n.d>=Pn,a=s.d>=Pn;if(r&&e.push(n),r!==a){const o=(Pn-n.d)/(s.d-n.d);e.push({lat:n.lat+(s.lat-n.lat)*o,up:n.up+(s.up-n.up)*o,d:Pn})}}return e}const rd=i=>i.map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`).join(" "),vo=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Yf(i,e,t,n){const s=n.ph||yr,r=s/yr,a=h=>Ns(i,e,t,Vi(i,n.x,n.y,h)).y,o=a(s+.03),c=a(0);let l=0;if(c>t){let h=0,f=s;for(let p=0;p<24;p++){const x=(h+f)/2;a(x)>t?h=x:f=x}l=f/r}const u=(c-o)/t;return l<=.05?u<.3?"Plano geral":"Plano de conjunto":l<.75?"Plano americano":l<1.08?"Plano médio":l<1.36?"Plano próximo":l<1.55||o>=0?"Grande plano":"Muito grande plano"}function ad(i,e,{G:t,sensors:n,labels:s={},W:r=380,srcs:a=null}={}){var O,se;const o=al(i,t,n),c=Xf(i,o),l=Math.round(r/o.aspect),u=[],h=[],f=14,p=Math.floor(c.cx-f),x=Math.ceil(c.cx+f),y=Math.floor(c.cy-f),m=Math.ceil(c.cy+f),g=(H,J,fe,K)=>{let re=Vi(c,H,J,0),le=Vi(c,fe,K,0);if(re.d<Pn&&le.d<Pn)return;if(re.d<Pn){const ee=(Pn-re.d)/(le.d-re.d);re={lat:re.lat+(le.lat-re.lat)*ee,up:re.up+(le.up-re.up)*ee,d:Pn}}if(le.d<Pn){const ee=(Pn-le.d)/(re.d-le.d);le={lat:le.lat+(re.lat-le.lat)*ee,up:le.up+(re.up-le.up)*ee,d:Pn}}const we=Ns(c,r,l,re),ze=Ns(c,r,l,le);h.push(`<line x1="${we.x.toFixed(1)}" y1="${we.y.toFixed(1)}" x2="${ze.x.toFixed(1)}" y2="${ze.y.toFixed(1)}"/>`)};for(let H=p;H<=x;H++)g(H,y,H,m);for(let H=y;H<=m;H++)g(p,H,x,H);const S=l/2+Math.tan($a(+i.tilt||0))/c.tv*(l/2),D={x:c.cx,y:c.cy};for(const H of e){if(H.kind!=="set")continue;const J=+H.w||1,fe=+H.h||.2,K=Gf[H.piece]??1,re=$a(H.rot||0),le=Math.cos(re),we=Math.sin(re),ze=(He,Ye)=>({x:H.x+He*le-Ye*we,y:H.y+He*we+Ye*le}),ee=[ze(-J/2,-fe/2),ze(J/2,-fe/2),ze(J/2,fe/2),ze(-J/2,fe/2)],Le=[];for(let He=0;He<4;He++){const Ye=ee[He],lt=ee[(He+1)%4],nt=(Ye.x+lt.x)/2,Gt=(Ye.y+lt.y)/2,Ct=lt.y-Ye.y,qt=-(lt.x-Ye.x);Ct*(D.x-nt)+qt*(D.y-Gt)>0&&Le.push({poly:[[Ye.x,Ye.y,0],[lt.x,lt.y,0],[lt.x,lt.y,K],[Ye.x,Ye.y,K]],shade:.75+.25*Math.abs(Ct/(Math.hypot(Ct,qt)||1))})}c.hc>K&&Le.push({poly:ee.map(He=>[He.x,He.y,K]),shade:1.15});const Ne=H.piece==="janela",Ve=H.piece==="porta",Ae=Ne?[120,165,235]:Ve?[92,80,70]:H.piece==="parede"?[74,74,86]:[88,86,104],et=Le.map(He=>{const Ye=Kf(He.poly.map(([Ct,qt,Dt])=>Vi(c,Ct,qt,Dt)));if(Ye.length<3)return"";const[lt,nt,Gt]=Ae.map(Ct=>Math.min(255,Math.round(Ct*He.shade)));return`<polygon points="${rd(Ye.map(Ct=>Ns(c,r,l,Ct)))}" fill="rgb(${lt},${nt},${Gt})" fill-opacity="${Ne?.55:1}" stroke="rgba(0,0,0,.35)" stroke-width="0.6"/>`}).join(""),It=Vi(c,H.x,H.y,K/2).d;et&&u.push({d:It,svg:et})}const T=[[-.14,0],[-.17,.92],[-.23,1.42],[-.06,1.52],[.06,1.52],[.23,1.42],[.17,.92],[.14,0]],L=[],E=[];for(const H of e){if(H.kind!=="person")continue;const J=(H.ph||yr)/yr,fe=.6+.4*J,K=Vi(c,H.x,H.y,yr*J*.6);if(K.d<Pn+.2)continue;const re=(Ye,lt)=>{const nt=Vi(c,H.x+Ye*fe*c.rx,H.y+Ye*fe*c.ry,lt*J);return nt.d<Pn?null:Ns(c,r,l,nt)},le=T.map(([Ye,lt])=>re(Ye,lt));if(le.some(Ye=>!Ye))continue;const we=re(0,1.64),ze=re(.11,1.64),ee=re(0,1.77);if(!we||!ze||!ee)continue;const Le=Math.abs(ze.x-we.x),Ne=Math.abs(ee.y-we.y),Ve=Math.min(...le.map(Ye=>Ye.x)),et=Math.max(...le.map(Ye=>Ye.x))>0&&Ve<r&&le[0].y>0&&ee.y<l,It=Math.max(.55,1-K.d/30),He=H.name||"Pessoa";et&&(L.push(He),E.push({it:H,cx:Math.abs(we.x-r/2),d:K.d})),u.push({d:K.d,svg:`<g opacity="${It.toFixed(2)}"><polygon points="${rd(le)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/><ellipse cx="${we.x.toFixed(1)}" cy="${we.y.toFixed(1)}" rx="${Le.toFixed(1)}" ry="${Ne.toFixed(1)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/>${Ne>4?`<text x="${we.x.toFixed(1)}" y="${(ee.y-4).toFixed(1)}" text-anchor="middle" font-size="${Math.max(9,Math.min(14,Ne*.9)).toFixed(0)}" fill="#fff" font-weight="600" font-family="Archivo, sans-serif">${vo(He)}</text>`:""}</g>`})}const v=[],A=[],B=[];for(const H of e){if(H.kind!=="light"&&H.kind!=="camera"&&H.kind!=="stand"||H.id===i.id)continue;const J=H.height==null||H.height===""?H.kind==="camera"?1.5:2.2:+H.height,fe=Vi(c,H.x,H.y,J);if(fe.d<Pn+.1)continue;const K=Ns(c,r,l,fe);if(!(K.x>-6&&K.x<r+6&&K.y>-6&&K.y<l+6)||H.kind==="stand")continue;const le=s[H.id]||(H.kind==="light"?"Luz":"Câmara"),we=Math.max(3,Math.min(16,40/fe.d));H.kind==="light"?(v.push(le),A.push(H.id)):B.push(le);const ze=(O=a==null?void 0:a[H.id])==null?void 0:O.shape,ee=r/2/(c.th*fe.d),Le=ze&&ze.w*ee>3?ze.circ||ze.sphere?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Math.max(2,ze.w/2*ee).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<rect x="${(K.x-ze.w/2*ee).toFixed(1)}" y="${(K.y-ze.h/2*ee).toFixed(1)}" width="${(ze.w*ee).toFixed(1)}" height="${(ze.h*ee).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${(we*.6).toFixed(1)}" fill="#fff6d8"/>`,Ne=Math.max(we*2.2,ze?ze.w/2*ee*1.6:0);u.push({d:fe.d,svg:H.kind==="light"?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Ne.toFixed(1)}" fill="url(#cvglow)"/>${Le}<text x="${K.x.toFixed(1)}" y="${(K.y-we-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFD27A" font-family="Archivo, sans-serif">${vo(le)}</text>`:`<rect x="${(K.x-we).toFixed(1)}" y="${(K.y-we*.6).toFixed(1)}" width="${(we*2).toFixed(1)}" height="${(we*1.2).toFixed(1)}" rx="2" fill="#1E2AD4" stroke="#fff" stroke-width="0.8"/><text x="${K.x.toFixed(1)}" y="${(K.y-we-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9DB0FF" font-family="Archivo, sans-serif">${vo(le)}</text>`})}u.sort((H,J)=>J.d-H.d),E.sort((H,J)=>H.cx-J.cx||H.d-J.d);const U=((se=E[0])==null?void 0:se.it)||null,$=U?Yf(c,r,l,U):"",G=Math.max(0,Math.min(l,S));return{svg:`<svg viewBox="0 0 ${r} ${l}" width="${r}" height="${l}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista da câmara">
    <defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#1b1e2b"/></linearGradient>
    <radialGradient id="cvglow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>
    <rect width="${r}" height="${G.toFixed(1)}" fill="url(#cvsky)"/><rect y="${G.toFixed(1)}" width="${r}" height="${(l-G).toFixed(1)}" fill="#24242e"/>
    <g stroke="rgba(255,255,255,.07)" stroke-width="0.8">${h.join("")}</g>
    ${S>0&&S<l?`<line x1="0" y1="${S.toFixed(1)}" x2="${r}" y2="${S.toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-width="0.8" stroke-dasharray="4 4"/>`:""}
    ${u.map(H=>H.svg).join("")}
    <g stroke="rgba(255,255,255,.22)" stroke-width="0.6" fill="none"><line x1="${r/3}" y1="0" x2="${r/3}" y2="${l}"/><line x1="${2*r/3}" y1="0" x2="${2*r/3}" y2="${l}"/><line x1="0" y1="${l/3}" x2="${r}" y2="${l/3}"/><line x1="0" y1="${2*l/3}" x2="${r}" y2="${2*l/3}"/></g>
  </svg>`,W:r,H:l,framing:$,subject:(U==null?void 0:U.name)||"",subjectId:(U==null?void 0:U.id)||null,inFrame:L,lights:v,lightIds:A,cams:B,li:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tc="187",Iy={ROTATE:0,DOLLY:1,PAN:2},Dy={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zf=0,od=1,Jf=2,Ia=1,jf=2,_r=3,Ji=0,Fn=1,pi=2,Bs=0,Sr=1,ld=2,cd=3,dd=4,Qf=5,Fs=100,ep=101,tp=102,np=103,ip=104,sp=200,rp=201,ap=202,op=203,Wu=204,qu=205,lp=206,cp=207,dp=208,up=209,hp=210,fp=211,pp=212,mp=213,gp=214,ol=0,ll=1,cl=2,Tr=3,dl=4,ul=5,hl=6,fl=7,Xu=0,_p=1,xp=2,Ii=0,Ku=1,Yu=2,Zu=3,Ju=4,ju=5,Qu=6,eh=7,ud="attached",vp="detached",th=300,Ws=301,wr=302,Mo=303,yo=304,qs=1e3,mi=1001,Ha=1002,un=1003,nh=1004,xr=1005,bn=1006,Da=1007,gi=1008,Ny=1008,zn=1009,ih=1010,sh=1011,Ar=1012,nc=1013,xi=1014,Kn=1015,vi=1016,ic=1017,sc=1018,Xs=1020,rh=35902,ah=35899,oh=1021,lh=1022,ei=1023,ji=1026,Zi=1027,rc=1028,ac=1029,ds=1030,oc=1031,lc=1033,Na=33776,Fa=33777,Ua=33778,Oa=33779,pl=35840,ml=35841,gl=35842,_l=35843,xl=36196,vl=37492,Ml=37496,yl=37488,Sl=37489,Ga=37490,bl=37491,El=37808,Tl=37809,wl=37810,Al=37811,Rl=37812,Cl=37813,Ll=37814,Pl=37815,Il=37816,Dl=37817,Nl=37818,Fl=37819,Ul=37820,Ol=37821,kl=36492,Bl=36494,zl=36495,$l=36283,Hl=36284,Va=36285,Gl=36286,Fy=2201,Rr=2300,Cr=2301,So=2302,hd=2303,fd=2400,pd=2401,md=2402,Mp=2500,yp=0,ch=1,Vl=2,Sp=3200,Wl=0,bp=1,Yi="",Sn="srgb",$n="srgb-linear",Wa="linear",Ut="srgb",bo=7680,Ep=519,Tp=512,wp=513,Ap=514,dh=515,Rp=516,Cp=517,uh=518,hh=519,fh=35044,gd="300 es",ti=2e3,Lr=2001;function Lp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){const i=Pr("canvas");return i.style.display="block",i}const _d={};function qa(...i){const e="THREE."+i.shift();console.log(e,...i)}function ph(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=ph(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=ph(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zs(...i){const e=i.join(" ");e in _d||(_d[e]=!0,Ke(...i))}function Dp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Np={[ol]:ol,[cl]:hl,[dl]:dl,[Tr]:ul,[ll]:ll,[hl]:cl,[fl]:fl,[ul]:Tr};class es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xd=1234567;const $s=Math.PI/180,Ks=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function cc(i,e){return(i%e+e)%e}function Fp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Up(i,e,t){return i!==e?(t-i)/(e-i):0}function br(i,e,t){return(1-t)*i+t*e}function Op(i,e,t,n){return br(i,e,1-Math.exp(-t*n))}function kp(i,e=1){return e-Math.abs(cc(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $p(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hp(i,e){return i+Math.random()*(e-i)}function Gp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(xd=i);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*$s}function qp(i){return i*Ks}function Xp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*x,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*x,o*l);break;case"ZYZ":i.set(c*x,c*p,o*u,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dc(i,e){if(e.constructor===Float32Array)return i;const t=eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function uc(i,e){if(e.constructor===Float32Array)return i;const t=eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Zp={DEG2RAD:$s,RAD2DEG:Ks,generateUUID:Mi,clamp:ot,euclideanModulo:cc,mapLinear:Fp,inverseLerp:Up,lerp:br,damp:Op,pingpong:kp,smoothstep:Bp,smootherstep:zp,randInt:$p,randFloat:Hp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Wp,radToDeg:qp,isPowerOfTwo:Xp,ceilPowerOfTwo:Kp,floorPowerOfTwo:mh,setQuaternionFromProperEuler:Yp,normalize:uc,denormalize:dc},Rc=class Rc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rc.prototype.isVector2=!0;let ft=Rc;class Ni{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(h!==y||c!==f||l!==p||u!==x){let m=c*f+l*p+u*x+h*y;m<0&&(f=-f,p=-p,x=-x,y=-y,m=-m);let g=1-o;if(m<.9995){const S=Math.acos(m),D=Math.sin(S);g=Math.sin(g*S)/D,o=Math.sin(o*S)/D,c=c*g+f*o,l=l*g+p*o,u=u*g+x*o,h=h*g+y*o}else{c=c*g+f*o,l=l*g+p*o,u=u*g+x*o,h=h*g+y*o;const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*h+c*p-l*f,e[t+1]=c*x+u*f+l*h-o*p,e[t+2]=l*x+u*p+o*f-c*h,e[t+3]=u*x-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*x,this._y=l*p*h-f*u*x,this._z=l*u*x+f*p*h,this._w=l*u*h-f*p*x;break;case"YXZ":this._x=f*u*h+l*p*x,this._y=l*p*h-f*u*x,this._z=l*u*x-f*p*h,this._w=l*u*h+f*p*x;break;case"ZXY":this._x=f*u*h-l*p*x,this._y=l*p*h+f*u*x,this._z=l*u*x+f*p*h,this._w=l*u*h-f*p*x;break;case"ZYX":this._x=f*u*h-l*p*x,this._y=l*p*h+f*u*x,this._z=l*u*x-f*p*h,this._w=l*u*h+f*p*x;break;case"YZX":this._x=f*u*h+l*p*x,this._y=l*p*h+f*u*x,this._z=l*u*x-f*p*h,this._w=l*u*h-f*p*x;break;case"XZY":this._x=f*u*h-l*p*x,this._y=l*p*h-f*u*x,this._z=l*u*x+f*p*h,this._w=l*u*h+f*p*x;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cc=class Cc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cc.prototype.isVector3=!0;let q=Cc;const Eo=new q,vd=new Ni,Lc=class Lc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],x=n[8],y=s[0],m=s[3],g=s[6],S=s[1],D=s[4],T=s[7],L=s[2],E=s[5],v=s[8];return r[0]=a*y+o*S+c*L,r[3]=a*m+o*D+c*E,r[6]=a*g+o*T+c*v,r[1]=l*y+u*S+h*L,r[4]=l*m+u*D+h*E,r[7]=l*g+u*T+h*v,r[2]=f*y+p*S+x*L,r[5]=f*m+p*D+x*E,r[8]=f*g+p*T+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,x=t*h+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/x;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;let dt=Lc;const To=new dt,Md=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:Wa,toXYZ:Md,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Md,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}const Et=Jp();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class jp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Pr("canvas")),ms.width=e.width,ms.height=e.height;const s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qp=0;class hc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wo(s[a].image)):r.push(wo(s[a]))}else r=wo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let em=0;const Ao=new q;class xn extends es{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,n=mi,s=mi,r=bn,a=gi,o=ei,c=zn,l=xn.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Mi(),this.name="",this.source=new hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=th;xn.DEFAULT_ANISOTROPY=1;const Pc=class Pc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],x=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(l+1)/2,T=(p+1)/2,L=(g+1)/2,E=(u+f)/4,v=(h+y)/4,A=(x+m)/4;return D>T&&D>L?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=E/n,r=v/n):T>L?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=A/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=v/r,s=A/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pc.prototype.isVector4=!0;let zt=Pc;class tm extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends tm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fc extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uy extends ni{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new fc(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class nm extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qa=class Qa{constructor(e,t,n,s,r,a,o,c,l,u,h,f,p,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,p,x,y,m)}set(e,t,n,s,r,a,o,c,l,u,h,f,p,x,y,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*h,x=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+x*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*h,x=l*u,y=l*h;t[0]=f+y*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*h,x=l*u,y=l*h;t[0]=f-y*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*h,x=o*u,y=o*h;t[0]=c*u,t[4]=x*l-p,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,x=o*c,y=o*l;t[0]=c*u,t[4]=y-f*h,t[8]=x*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+x,t[10]=f-y*h}else if(e.order==="XZY"){const f=a*c,p=a*l,x=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=a*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,sm)}lookAt(e,t,n){const s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ki.crossVectors(n,On),ki.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ki.crossVectors(n,On)),ki.normalize(),jr.crossVectors(On,ki),s[0]=ki.x,s[4]=jr.x,s[8]=On.x,s[1]=ki.y,s[5]=jr.y,s[9]=On.y,s[2]=ki.z,s[6]=jr.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],x=n[2],y=n[6],m=n[10],g=n[14],S=n[3],D=n[7],T=n[11],L=n[15],E=s[0],v=s[4],A=s[8],B=s[12],U=s[1],$=s[5],G=s[9],Q=s[13],O=s[2],se=s[6],H=s[10],J=s[14],fe=s[3],K=s[7],re=s[11],le=s[15];return r[0]=a*E+o*U+c*O+l*fe,r[4]=a*v+o*$+c*se+l*K,r[8]=a*A+o*G+c*H+l*re,r[12]=a*B+o*Q+c*J+l*le,r[1]=u*E+h*U+f*O+p*fe,r[5]=u*v+h*$+f*se+p*K,r[9]=u*A+h*G+f*H+p*re,r[13]=u*B+h*Q+f*J+p*le,r[2]=x*E+y*U+m*O+g*fe,r[6]=x*v+y*$+m*se+g*K,r[10]=x*A+y*G+m*H+g*re,r[14]=x*B+y*Q+m*J+g*le,r[3]=S*E+D*U+T*O+L*fe,r[7]=S*v+D*$+T*se+L*K,r[11]=S*A+D*G+T*H+L*re,r[15]=S*B+D*Q+T*J+L*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],x=e[3],y=e[7],m=e[11],g=e[15],S=c*p-l*f,D=o*p-l*h,T=o*f-c*h,L=a*p-l*u,E=a*f-c*u,v=a*h-o*u;return t*(y*S-m*D+g*T)-n*(x*S-m*L+g*E)+s*(x*D-y*L+g*v)-r*(x*T-y*E+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],x=e[12],y=e[13],m=e[14],g=e[15],S=t*o-n*a,D=t*c-s*a,T=t*l-r*a,L=n*c-s*o,E=n*l-r*o,v=s*l-r*c,A=u*y-h*x,B=u*m-f*x,U=u*g-p*x,$=h*m-f*y,G=h*g-p*y,Q=f*g-p*m,O=S*Q-D*G+T*$+L*U-E*B+v*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const se=1/O;return e[0]=(o*Q-c*G+l*$)*se,e[1]=(s*G-n*Q-r*$)*se,e[2]=(y*v-m*E+g*L)*se,e[3]=(f*E-h*v-p*L)*se,e[4]=(c*U-a*Q-l*B)*se,e[5]=(t*Q-s*U+r*B)*se,e[6]=(m*T-x*v-g*D)*se,e[7]=(u*v-f*T+p*D)*se,e[8]=(a*G-o*U+l*A)*se,e[9]=(n*U-t*G-r*A)*se,e[10]=(x*E-y*T+g*S)*se,e[11]=(h*T-u*E-p*S)*se,e[12]=(o*B-a*$-c*A)*se,e[13]=(t*$-n*B+s*A)*se,e[14]=(y*D-x*L-m*S)*se,e[15]=(u*L-h*D+f*S)*se,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,x=r*h,y=a*u,m=a*h,g=o*h,S=c*l,D=c*u,T=c*h,L=n.x,E=n.y,v=n.z;return s[0]=(1-(y+g))*L,s[1]=(p+T)*L,s[2]=(x-D)*L,s[3]=0,s[4]=(p-T)*E,s[5]=(1-(f+g))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(x+D)*v,s[9]=(m-S)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length();const o=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);const l=1/a,u=1/o,h=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let x,y;if(c)x=r/(a-r),y=a*r/(a-r);else if(o===ti)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Lr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let x,y;if(c)x=1/(a-r),y=a/(a-r);else if(o===ti)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Lr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qa.prototype.isMatrix4=!0;let pt=Qa;const gs=new q,Jn=new pt,im=new q(0,0,0),sm=new q(1,1,1),ki=new q,jr=new q,On=new q,Sd=new pt,bd=new Ni;class Qi{constructor(e=0,t=0,n=0,s=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class pc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rm=0;const Ed=new q,_s=new Ni,Si=new pt,Qr=new q,sr=new q,am=new q,om=new Ni,Td=new q(1,0,0),wd=new q(0,1,0),Ad=new q(0,0,1),Rd={type:"added"},lm={type:"removed"},xs={type:"childadded",child:null},Ro={type:"childremoved",child:null};class Kt extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new q,t=new Qi,n=new Ni,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new dt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qr.copy(e):Qr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(sr,Qr,this.up):Si.lookAt(Qr,sr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Si),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),xs.child=e,this.dispatchEvent(xs),xs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new q(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class cs extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cm={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new cs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=cc(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lo(a,r,e+1/3),this.g=Lo(a,r,e),this.b=Lo(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const n=gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Et.workingToColorSpace(An.copy(this),e),Math.round(ot(An.r*255,0,255))*65536+Math.round(ot(An.g*255,0,255))*256+Math.round(ot(An.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(An.copy(this),t);const n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Sn){Et.workingToColorSpace(An.copy(this),e);const t=An.r,n=An.g,s=An.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ea);const n=br(Bi.h,ea.h,t),s=br(Bi.s,ea.s,t),r=br(Bi.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new it;it.NAMES=gh;class Oy extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jn=new q,bi=new q,Po=new q,Ei=new q,vs=new q,Ms=new q,Cd=new q,Io=new q,Do=new q,No=new q,Fo=new zt,Uo=new zt,Oo=new zt;class Xn{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),bi.subVectors(n,t),Po.subVectors(e,t);const a=jn.dot(jn),o=jn.dot(bi),c=jn.dot(Po),l=bi.dot(bi),u=bi.dot(Po),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-o*u)*f,x=(a*u-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fo.setScalar(0),Uo.setScalar(0),Oo.setScalar(0),Fo.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fo,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),bi.subVectors(e,t),jn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),jn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;vs.subVectors(s,n),Ms.subVectors(r,n),Io.subVectors(e,n);const c=vs.dot(Io),l=Ms.dot(Io);if(c<=0&&l<=0)return t.copy(n);Do.subVectors(e,s);const u=vs.dot(Do),h=Ms.dot(Do);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(vs,a);No.subVectors(e,r);const p=vs.dot(No),x=Ms.dot(No);if(x>=0&&p<=x)return t.copy(r);const y=p*l-c*x;if(y<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Ms,o);const m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return Cd.subVectors(r,s),o=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(Cd,o);const g=1/(m+y+f);return a=y*g,o=f*g,t.copy(n).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class si{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),na.subVectors(this.max,rr),ys.subVectors(e.a,rr),Ss.subVectors(e.b,rr),bs.subVectors(e.c,rr),zi.subVectors(Ss,ys),$i.subVectors(bs,Ss),is.subVectors(ys,bs);let t=[0,-zi.z,zi.y,0,-$i.z,$i.y,0,-is.z,is.y,zi.z,0,-zi.x,$i.z,0,-$i.x,is.z,0,-is.x,-zi.y,zi.x,0,-$i.y,$i.x,0,-is.y,is.x,0];return!ko(t,ys,Ss,bs,na)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,ys,Ss,bs,na))?!1:(ia.crossVectors(zi,$i),t=[ia.x,ia.y,ia.z],ko(t,ys,Ss,bs,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ti=[new q,new q,new q,new q,new q,new q,new q,new q],Qn=new q,ta=new si,ys=new q,Ss=new q,bs=new q,zi=new q,$i=new q,is=new q,rr=new q,na=new q,ia=new q,ss=new q;function ko(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);const o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Li=dm();function dm(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;!(l&8388608);)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function um(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),Li.floatView[0]=i;const e=Li.uint32View[0],t=e>>23&511;return Li.baseTable[t]+((e&8388607)>>Li.shiftTable[t])}function hm(i){const e=i>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[e]+(i&1023)]+Li.exponentTable[e],Li.floatView[0]}class ky{static toHalfFloat(e){return um(e)}static fromHalfFloat(e){return hm(e)}}const rn=new q,sa=new ft;let fm=0;class Yn extends es{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?eo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):uc(e,this.array)}}class _h extends Yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xh extends Yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kt extends Yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const pm=new si,ar=new q,Bo=new q;class yi{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Bo)),this.expandByPoint(ar.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let mm=0;const Wn=new pt,zo=new Kt,Es=new q,kn=new si,or=new si,gn=new q;class vn extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lp(e)?xh:_h)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(kn.min,or.min),kn.expandByPoint(gn),gn.addVectors(kn.max,or.max),kn.expandByPoint(gn)):(kn.expandByPoint(or.min),kn.expandByPoint(or.max))}kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(gn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)gn.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(e,l),gn.add(Es)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new q,c[B]=new q;const u=new q,h=new q,f=new q,p=new ft,x=new ft,y=new ft,m=new q,g=new q;function S(B,U,$){l[B]=l[U]=l[$]=1,u.fromBufferAttribute(n,B),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,$),p.fromBufferAttribute(r,B),x.fromBufferAttribute(r,U),y.fromBufferAttribute(r,$),h.sub(u),f.sub(u),x.sub(p),y.sub(p);const G=1/(x.x*y.y-y.x*x.y);isFinite(G)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(f,-x.y).multiplyScalar(G),g.copy(f).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(G),o[B].add(m),o[U].add(m),o[$].add(m),c[B].add(g),c[U].add(g),c[$].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let B=0,U=D.length;B<U;++B){const $=D[B],G=$.start,Q=$.count;for(let O=G,se=G+Q;O<se;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const T=new q,L=new q,E=new q,v=new q;function A(B){E.fromBufferAttribute(s,B),v.copy(E);const U=o[B];T.copy(U),T.sub(E.multiplyScalar(E.dot(U))).normalize(),L.crossVectors(v,U);const G=L.dot(c[B])<0?-1:1;a.setXYZW(B,T.x,T.y,T.z,G)}for(let B=0,U=n.count;B<U;++B)l[B]&&A(B);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let f=0,p=e.count;f<p;f+=3){const x=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let p=0,x=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let g=0;g<u;g++)f[x++]=l[p++]}return new Yn(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ld(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ld(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ld(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Cn=new q;class mc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):uc(e,this.data.array)}}const $o=new q,_m=new q,xm=new dt;class qi{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=$o.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xm.getNormalMatrix(e),s=this.coplanarPoint($o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vm=0;class _i extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Sr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=qu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wi=new q,Ho=new q,ra=new q,aa=new q;class Ur{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ho.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),aa.copy(this.origin).sub(Ho);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),c=-aa.dot(ra),l=aa.lengthSq(),u=Math.abs(1-a*a);let h,f,p,x;if(u>0)if(h=a*c-o,f=a*o-c,x=r*u,h>=0)if(f>=-x)if(f<=x){const y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ho).addScaledVector(ra,f),p}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);const n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,D=n.z-a.z,T=Math.abs(c),L=Math.abs(l),E=Math.abs(u);let v,A,B,U,$,G,Q,O,se,H,J,fe;if(T>=L&&T>=E?(B=c,G=h,se=x,fe=g,c>=0?(v=l,A=u,U=f,$=p,Q=y,O=m,H=S,J=D):(v=u,A=l,U=p,$=f,Q=m,O=y,H=D,J=S)):L>=E?(B=l,G=f,se=y,fe=S,l>=0?(v=u,A=c,U=p,$=h,Q=m,O=x,H=D,J=g):(v=c,A=u,U=h,$=p,Q=x,O=m,H=g,J=D)):(B=u,G=p,se=m,fe=D,u>=0?(v=c,A=l,U=h,$=f,Q=x,O=y,H=g,J=S):(v=l,A=c,U=f,$=h,Q=y,O=x,H=S,J=g)),B===0)return null;const K=v/B,re=A/B,le=1/B,we=U-K*G,ze=$-re*G,ee=Q-K*se,Le=O-re*se,Ne=H-K*fe,Ve=J-re*fe,Ae=Ne*Le-Ve*ee,et=we*Ve-ze*Ne,It=ee*ze-Le*we;if(s){if(Ae<0||et<0||It<0)return null}else if((Ae<0||et<0||It<0)&&(Ae>0||et>0||It>0))return null;const He=Ae+et+It;if(He===0)return null;const Ye=le*(Ae*G+et*se+It*fe);return(He>0?Ye<0:Ye>0)?null:this.at(Ye/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ks extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pd=new pt,rs=new Ur,oa=new yi,Id=new q,la=new q,ca=new q,da=new q,Go=new q,ua=new q,Dd=new q,ha=new q;class ii extends Kt{constructor(e=new vn,t=new ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Go.fromBufferAttribute(h,e),a?ua.addScaledVector(Go,u):ua.addScaledVector(Go.sub(t),u))}t.add(ua)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(oa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(oa,Id)===null||rs.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){const m=f[x],g=a[m.materialIndex],S=Math.max(m.start,p.start),D=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let T=S,L=D;T<L;T+=3){const E=o.getX(T),v=o.getX(T+1),A=o.getX(T+2);s=fa(this,g,e,n,l,u,h,E,v,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){const S=o.getX(m),D=o.getX(m+1),T=o.getX(m+2);s=fa(this,a,e,n,l,u,h,S,D,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){const m=f[x],g=a[m.materialIndex],S=Math.max(m.start,p.start),D=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let T=S,L=D;T<L;T+=3){const E=T,v=T+1,A=T+2;s=fa(this,g,e,n,l,u,h,E,v,A),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){const S=m,D=m+1,T=m+2;s=fa(this,a,e,n,l,u,h,S,D,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Mm(i,e,t,n,s,r,a,o){let c;if(e.side===Fn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ji,o),c===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:i}}function fa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,la),i.getVertexPosition(c,ca),i.getVertexPosition(l,da);const u=Mm(i,e,t,n,la,ca,da,Dd);if(u){const h=new q;Xn.getBarycoord(Dd,la,ca,da,h),s&&(u.uv=Xn.getInterpolatedAttribute(s,o,c,l,h,new ft)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,o,c,l,h,new ft)),a&&(u.normal=Xn.getInterpolatedAttribute(a,o,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new q,materialIndex:0};Xn.getNormal(la,ca,da,f.normal),u.face=f,u.barycoord=h}return u}const lr=new zt,Nd=new zt,Fd=new zt,ym=new zt,Ud=new pt,pa=new q,Vo=new yi,Od=new pt,Wo=new Ur;class Sm extends ii{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ud,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(s),e.ray.intersectsSphere(Vo)!==!1&&(Od.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(Od),!(this.boundingBox!==null&&Wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ud?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Nd.fromBufferAttribute(s.attributes.skinIndex,e),Fd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(lr.copy(t),t.set(0,0,0,0)):(lr.set(t.x,t.y,t.z,1),t.set(0,0,0)),lr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Fd.getComponent(r);if(a!==0){const o=Nd.getComponent(r);Ud.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ym.copy(lr).applyMatrix4(Ud),a)}}return t.isVector4&&(t.w=lr.w),t.applyMatrix4(this.bindMatrixInverse)}}class vh extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gc extends xn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=un,u=un,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kd=new pt,bm=new pt;class _c{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:bm;kd.multiplyMatrices(o,t[r]),kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new _c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new gc(t,e,e,ei,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new vh),this.bones.push(a),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Xa extends Yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new pt,Bd=new pt,ma=[],zd=new si,Em=new pt,cr=new ii,dr=new yi;class Tm extends ii{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),zd.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(zd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),dr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Bd.multiplyMatrices(n,Ts),cr.matrixWorld=Bd,cr.raycast(e,ma);for(let a=0,o=ma.length;a<o;a++){const c=ma[a];c.instanceId=r,c.object=this,t.push(c)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(s*this.count),s,this.count,rc,Kn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new yi,wm=new ft(.5,.5),ga=new q;class Ir{constructor(e=new qi,t=new qi,n=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],x=r[8],y=r[9],m=r[10],g=r[11],S=r[12],D=r[13],T=r[14],L=r[15];if(s[0].setComponents(l-a,p-u,g-x,L-S).normalize(),s[1].setComponents(l+a,p+u,g+x,L+S).normalize(),s[2].setComponents(l+o,p+h,g+y,L+D).normalize(),s[3].setComponents(l-o,p-h,g-y,L-D).normalize(),n)s[4].setComponents(c,f,m,T).normalize(),s[5].setComponents(l-c,p-f,g-m,L-T).normalize();else if(s[4].setComponents(l-c,p-f,g-m,L-T).normalize(),t===ti)s[5].setComponents(l+c,p+f,g+m,L+T).normalize();else if(t===Lr)s[5].setComponents(c,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=wm.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $d=new pt;class xc{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];$d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ir),n[s].setFromProjectionMatrix($d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ir),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new xc().copy(this)}}class vc extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ka=new q,Ya=new q,Hd=new pt,ur=new Ur,_a=new yi,qo=new q,Gd=new q;class Mc extends Kt{constructor(e=new vn,t=new vc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(Ya);e.setAttribute("lineDistance",new kt(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Hd.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Hd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let y=p,m=x-1;y<m;y+=l){const g=u.getX(y),S=u.getX(y+1),D=xa(this,e,ur,c,g,S,y);D&&t.push(D)}if(this.isLineLoop){const y=u.getX(x-1),m=u.getX(p),g=xa(this,e,ur,c,y,m,x-1);g&&t.push(g)}}else{const p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let y=p,m=x-1;y<m;y+=l){const g=xa(this,e,ur,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){const y=xa(this,e,ur,c,x-1,p,x-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),Ya.fromBufferAttribute(o,r),t.distanceSqToSegment(Ka,Ya,qo,Gd)>n)return;qo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qo);if(!(l<e.near||l>e.far))return{distance:l,point:Gd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Vd=new q,Wd=new q;class Mh extends Mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Wd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Wd);e.setAttribute("lineDistance",new kt(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Am extends Mc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class yh extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qd=new pt,ql=new Ur,va=new yi,Ma=new q;class Rm extends Kt{constructor(e=new vn,t=new yh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;qd.copy(s).invert(),ql.copy(e.ray).applyMatrix4(qd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=f,y=p;x<y;x++){const m=l.getX(x);Ma.fromBufferAttribute(h,m),Xd(Ma,m,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,y=p;x<y;x++)Ma.fromBufferAttribute(h,x),Xd(Ma,x,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xd(i,e,t,n,s,r,a){const o=ql.distanceSqToPoint(i);if(o<t){const c=new q;ql.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Sh extends xn{constructor(e=[],t=Ws,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ys extends xn{constructor(e,t,n=xi,s,r,a,o=un,c=un,l,u=ji,h=1){if(u!==ji&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class bh extends Ys{constructor(e,t=xi,n=Ws,s,r,a=un,o=un,c,l=ji){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Eh extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Or extends vn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function x(y,m,g,S,D,T,L,E,v,A,B){const U=T/v,$=L/A,G=T/2,Q=L/2,O=E/2,se=v+1,H=A+1;let J=0,fe=0;const K=new q;for(let re=0;re<H;re++){const le=re*$-Q;for(let we=0;we<se;we++){const ze=we*U-G;K[y]=ze*S,K[m]=le*D,K[g]=O,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=E>0?1:-1,u.push(K.x,K.y,K.z),h.push(we/v),h.push(1-re/A),J+=1}}for(let re=0;re<A;re++)for(let le=0;le<v;le++){const we=f+le+se*re,ze=f+le+se*(re+1),ee=f+(le+1)+se*(re+1),Le=f+(le+1)+se*re;c.push(we,ze,Le),c.push(ze,ee,Le),fe+=6}o.addGroup(p,fe,B),p+=fe,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Th extends vn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,p=2*h+f,x=n*2+r,y=s+1,m=new q,g=new q;for(let S=0;S<=x;S++){let D=0,T=0,L=0,E=0;if(S<=n){const B=S/n,U=B*Math.PI/2;T=-u-e*Math.cos(U),L=e*Math.sin(U),E=-e*Math.cos(U),D=B*h}else if(S<=n+r){const B=(S-n)/r;T=-u+B*t,L=e,E=0,D=h+B*f}else{const B=(S-n-r)/n,U=B*Math.PI/2;T=u+e*Math.sin(U),L=e*Math.cos(U),E=e*Math.sin(U),D=h+f+B*h}const v=Math.max(0,Math.min(1,D/p));let A=0;S===0?A=.5/s:S===x&&(A=-.5/s);for(let B=0;B<=s;B++){const U=B/s,$=U*Math.PI*2,G=Math.sin($),Q=Math.cos($);g.x=-L*Q,g.y=T,g.z=L*G,o.push(g.x,g.y,g.z),m.set(-L*Q,E,L*G),m.normalize(),c.push(m.x,m.y,m.z),l.push(U+A,v)}if(S>0){const B=(S-1)*y;for(let U=0;U<s;U++){const $=B+U,G=B+U+1,Q=S*y+U,O=S*y+U+1;a.push($,G,Q),a.push(G,O,Q)}}}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class yc extends vn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],p=[];let x=0;const y=[],m=n/2;let g=0;S(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(p,2));function S(){const T=new q,L=new q;let E=0;const v=(t-e)/n;for(let A=0;A<=r;A++){const B=[],U=A/r,$=U*(t-e)+e;for(let G=0;G<=s;G++){const Q=G/s,O=Q*c+o,se=Math.sin(O),H=Math.cos(O);L.x=$*se,L.y=-U*n+m,L.z=$*H,h.push(L.x,L.y,L.z),T.set(se,v,H).normalize(),f.push(T.x,T.y,T.z),p.push(Q,1-U),B.push(x++)}y.push(B)}for(let A=0;A<s;A++)for(let B=0;B<r;B++){const U=y[B][A],$=y[B+1][A],G=y[B+1][A+1],Q=y[B][A+1];(e>0||B!==0)&&(u.push(U,$,Q),E+=3),(t>0||B!==r-1)&&(u.push($,G,Q),E+=3)}l.addGroup(g,E,0),g+=E}function D(T){const L=x,E=new ft,v=new q;let A=0;const B=T===!0?e:t,U=T===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*U,0),f.push(0,U,0),p.push(.5,.5),x++;const $=x;for(let G=0;G<=s;G++){const O=G/s*c+o,se=Math.cos(O),H=Math.sin(O);v.x=B*H,v.y=m*U,v.z=B*se,h.push(v.x,v.y,v.z),f.push(0,U,0),E.x=se*.5+.5,E.y=H*.5*U+.5,p.push(E.x,E.y),x++}for(let G=0;G<s;G++){const Q=L+G,O=$+G;T===!0?u.push(O,O+1,Q):u.push(O+1,O,Q),A+=3}l.addGroup(g,A,T===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wh extends yc{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new wh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const ya=new q,Sa=new q,Xo=new q,ba=new Xn;class By extends vn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos($s*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,p=[];for(let x=0;x<c;x+=3){a?(l[0]=a.getX(x),l[1]=a.getX(x+1),l[2]=a.getX(x+2)):(l[0]=x,l[1]=x+1,l[2]=x+2);const{a:y,b:m,c:g}=ba;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),ba.getNormal(Xo),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const D=(S+1)%3,T=h[S],L=h[D],E=ba[u[S]],v=ba[u[D]],A=`${T}_${L}`,B=`${L}_${T}`,U=f.get(B);U?(Xo.dot(U.normal)<=r&&(p.push(E.x,E.y,E.z),p.push(v.x,v.y,v.z)),f.set(B,null)):f.has(A)||f.set(A,{index0:l[S],index1:l[D],normal:Xo.clone()})}}for(const x of f.values())if(x){const{index0:y,index1:m}=x;ya.fromBufferAttribute(o,y),Sa.fromBufferAttribute(o,m),p.push(ya.x,ya.y,ya.z),p.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new kt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ah extends vn{constructor(e=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],u=1/t,h=new q,f=new ft,p=new q,x=new q,y=new q;let m=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(x)}for(let S=0;S<=t;S++){const D=n+S*u*s,T=Math.sin(D),L=Math.cos(D);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*T,h.y=e[E].y,h.z=e[E].x*L,a.push(h.x,h.y,h.z),f.x=S/t,f.y=E/(e.length-1),o.push(f.x,f.y);const v=c[3*E+0]*T,A=c[3*E+1],B=c[3*E+0]*L;l.push(v,A,B)}}for(let S=0;S<t;S++)for(let D=0;D<e.length-1;D++){const T=D+S*e.length,L=T,E=T+e.length,v=T+e.length+1,A=T+1;r.push(L,E,A),r.push(v,A,E)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ah(e.points,e.segments,e.phiStart,e.phiLength)}}class to extends vn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],x=[],y=[],m=[];for(let g=0;g<u;g++){const S=g*f-a;for(let D=0;D<l;D++){const T=D*h-r;x.push(T,-S,0),y.push(0,0,1),m.push(D/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<o;S++){const D=S+l*g,T=S+l*(g+1),L=S+1+l*(g+1),E=S+1+l*g;p.push(D,T,E),p.push(T,L,E)}this.setIndex(p),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rh extends vn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new q,f=new q,p=[],x=[],y=[],m=[];for(let g=0;g<=n;g++){const S=[],D=g/n,T=a+D*o,L=e*Math.cos(T),E=Math.sqrt(e*e-L*L);let v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const B=A/t,U=s+B*r;h.x=-E*Math.cos(U),h.y=L,h.z=E*Math.sin(U),x.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(B+v,1-D),S.push(l++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const D=u[g][S+1],T=u[g][S],L=u[g+1][S],E=u[g+1][S+1];(g!==0||a>0)&&p.push(D,T,E),(g!==n-1||c<Math.PI)&&p.push(T,L,E)}this.setIndex(p),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(y,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ch extends vn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],h=[],f=new q,p=new q,x=new q;for(let y=0;y<=n;y++){const m=a+y/n*o;for(let g=0;g<=s;g++){const S=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),x.subVectors(p,f).normalize(),u.push(x.x,x.y,x.z),h.push(g/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){const g=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,D=(s+1)*(y-1)+m,T=(s+1)*y+m;c.push(g,S,T),c.push(S,D,T)}this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ch(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Kd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){const e={};for(let t=0;t<i.length;t++){const n=Zs(i[t]);for(const s in n)e[s]=n[s]}return e}function Kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const Lm={clone:Zs,merge:Ln};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class us extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Dm extends us{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sc extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends Sc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Nm extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fm extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Um(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Yd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Om(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Js{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class km extends Js{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pd:r=e,o=2*t-n;break;case md:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pd:a=e,c=2*n-t;break;case md:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,m=y*x,g=-f*m+2*f*y-f*x,S=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,D=(-1-p)*m+(1.5+p)*y+.5*x,T=p*m-p*y;for(let L=0;L!==o;++L)r[L]=g*a[u+L]+S*a[l+L]+D*a[c+L]+T*a[h+L];return r}}class Bm extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}}class zm extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class $m extends Js{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const x=(n-t)/(s-t),y=1-x;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*x;return r}const f=o*2,p=e-1;for(let x=0;x!==o;++x){const y=a[l+x],m=a[c+x],g=p*f+x*2,S=h[g],D=h[g+1],T=e*f+x*2,L=u[T],E=u[T+1],v=Gm(n,t,S,L,s);r[x]=Ph(v,y,D,E,m)}return r}}function Ph(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hm(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Gm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Ph(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=Hm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class ai{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vr(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new km(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new $m(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vr(this.settings)&&(Zd(this.settings.inTangents,e),Zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vr(this.settings)&&(Jd(this.settings.inTangents,e),Jd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){at("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Pp(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,f=h-n,p=h+n;for(let x=0;x!==n;++x){const y=t[h+x];if(y!==t[f+x]||y!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Cr;class js extends ai{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Rr;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class Ih extends ai{constructor(e,t,n,s){super(e,t,n,s)}}Ih.prototype.ValueTypeName="color";class Dr extends ai{constructor(e,t,n,s){super(e,t,n,s)}}Dr.prototype.ValueTypeName="number";class Vm extends Js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let u=l+o;l!==u;l+=4)Ni.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Nr extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vm(this.times,this.values,this.getValueSize(),e)}}Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends ai{constructor(e,t,n){super(e,t,n)}}Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Rr;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Za extends ai{constructor(e,t,n,s){super(e,t,n,s)}}Za.prototype.ValueTypeName="vector";class Wm{constructor(e="",t=-1,n=[],s=Mp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Xm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=Um(c);c=Yd(c,1,u),l=Yd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Dr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function qm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Dr;case"vector":case"vector2":case"vector3":case"vector4":return Za;case"color":return Ih;case"quaternion":return Nr;case"bool":case"boolean":return js;case"string":return Qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=qm(i.type);if(i.times===void 0){const n=[],s=[];Om(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),vr(i.settings)&&(t.settings={inTangents:Xi(i.settings.inTangents,Float32Array),outTangents:Xi(i.settings.outTangents,Float32Array)}),t}const Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Km{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ym=new Km;class er{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}er.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ai={};class Zm extends Error{constructor(e,t){super(e),this.response=t}}class Dh extends er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ai[e]!==void 0){Ai[e].push({onLoad:t,onProgress:n,onError:s});return}Ai[e]=[],Ai[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ai[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0;let y=0;const m=new ReadableStream({start(g){S();function S(){h.read().then(({done:D,value:T})=>{if(D)g.close();else{y+=T.byteLength;const L=new ProgressEvent("progress",{lengthComputable:x,loaded:y,total:p});for(let E=0,v=u.length;E<v;E++){const A=u[E];A.onProgress&&A.onProgress(L)}g.enqueue(T),S()}},D=>{g.error(D)})}}});return new Response(m)}else throw new Zm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{Pi.add(`file:${e}`,l);const u=Ai[e];delete Ai[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Ai[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ai[e];for(let h=0,f=u.length;h<f;h++){const p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=new WeakMap;class Jm extends er{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ws.get(a);h===void 0&&(h=[],ws.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Pr("img");function c(){u(),t&&t(this);const h=ws.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}ws.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Pi.remove(`image:${e}`);const f=ws.get(this)||[];for(let p=0;p<f.length;p++){const x=f[p];x.onError&&x.onError(h)}ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class jm extends er{constructor(e){super(e)}load(e,t,n,s){const r=new xn,a=new Jm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class kr extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class zy extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ko=new pt,Qd=new q,eu=new q;class bc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ko,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ea=new q,Ta=new Ni,li=new q;class Nh extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Ta,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ea,Ta,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new q,tu=new ft,nu=new ft;class Bn extends Nh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,tu,nu),t.subVectors(nu,tu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qm extends bc{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class eg extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class tg extends bc{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}}class ng extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ec extends Nh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ig extends bc{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sg extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new ig}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class $y extends kr{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class Er{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Yo=new WeakMap;class rg extends er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Yo.has(a)===!0?(s&&s(Yo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Pi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yo.set(c,l),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const As=-90,Rs=1;class Xl extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(As,Rs,e,t);s.layers=this.layers,this.add(s);const r=new Bn(As,Rs,e,t);r.layers=this.layers,this.add(r);const a=new Bn(As,Rs,e,t);a.layers=this.layers,this.add(a);const o=new Bn(As,Rs,e,t);o.layers=this.layers,this.add(o);const c=new Bn(As,Rs,e,t);c.layers=this.layers,this.add(c);const l=new Bn(As,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class ag extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Tc="\\[\\]\\.:\\/",og=new RegExp("["+Tc+"]","g"),wc="[^"+Tc+"]",lg="[^"+Tc.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",wc),dg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),fg=new RegExp("^"+cg+dg+ug+hg+"$"),pg=["material","materials","bones","map"];class mg{constructor(e,t,n){const s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){const t=fg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=mg;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const iu=new pt;class Hy{constructor(e,t,n=0,s=1/0){this.ray=new Ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,n=[]){return Kl(e,this,n,t),n.sort(su),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kl(e[s],this,n,t);return n.sort(su),n}}function su(i,e){return i.distance-e.distance}function Kl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Kl(r[a],e,t,!0)}}class Gy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Vy{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ru=new q,wa=new q,Cs=new q,Ls=new q,Zo=new q,gg=new q,_g=new q;class Wy{constructor(e=new q,t=new q){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){ru.subVectors(e,this.start),wa.subVectors(this.end,this.start);const n=wa.dot(wa);if(n===0)return 0;let r=wa.dot(ru)/n;return t&&(r=ot(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=gg,n=_g){const s=10000000000000001e-32;let r,a;const o=this.start,c=e.start,l=this.end,u=e.end;Cs.subVectors(l,o),Ls.subVectors(u,c),Zo.subVectors(o,c);const h=Cs.dot(Cs),f=Ls.dot(Ls),p=Ls.dot(Zo);if(h<=s&&f<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(h<=s)r=0,a=p/f,a=ot(a,0,1);else{const x=Cs.dot(Zo);if(f<=s)a=0,r=ot(-x/h,0,1);else{const y=Cs.dot(Ls),m=h*f-y*y;m!==0?r=ot((y*p-x*f)/m,0,1):r=0,a=(y*r+p)/f,a<0?(a=0,r=ot(-x/h,0,1)):a>1&&(a=1,r=ot((y-x)/h,0,1))}}return t.copy(o).addScaledVector(Cs,r),n.copy(c).addScaledVector(Ls,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class qy extends Mh{constructor(e=10,t=10,n=4473924,s=8947848){n=new it(n),s=new it(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let f=0,p=0,x=-o;f<=t;f++,x+=a){c.push(-o,0,x,o,0,x),c.push(x,0,-o,x,0,o);const y=f===r?n:s;y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3}const u=new vn;u.setAttribute("position",new kt(c,3)),u.setAttribute("color",new kt(l,3));const h=new vc({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Xy extends es{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function au(i,e,t,n){const s=xg(n);switch(t){case oh:return i*e;case rc:return i*e/s.components*s.byteLength;case ac:return i*e/s.components*s.byteLength;case ds:return i*e*2/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case lh:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case lc:return i*e*4/s.components*s.byteLength;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case _l:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case xl:case vl:case yl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:case Ga:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(i){switch(i){case zn:case ih:return{byteLength:1,components:1};case Ar:case sh:case vi:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case xi:case nc:case Kn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vg(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<h.length;p++){const x=h[f],y=h[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){const y=h[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gg=`#define PI 3.141592653589793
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
} // validated`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,_0=`uniform sampler2D dfgLUT;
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
}`,x0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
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
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s_=`float getShadowMask() {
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
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform float backgroundBlurriness;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,q_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Mg,alphahash_pars_fragment:yg,alphamap_fragment:Sg,alphamap_pars_fragment:bg,alphatest_fragment:Eg,alphatest_pars_fragment:Tg,aomap_fragment:wg,aomap_pars_fragment:Ag,batching_pars_vertex:Rg,batching_vertex:Cg,begin_vertex:Lg,beginnormal_vertex:Pg,bsdfs:Ig,iridescence_fragment:Dg,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Og,clipping_planes_vertex:kg,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:$g,color_vertex:Hg,common:Gg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Wg,displacementmap_vertex:qg,emissivemap_fragment:Xg,emissivemap_pars_fragment:Kg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:o0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:d0,lights_toon_fragment:h0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:_0,lights_fragment_begin:x0,lights_fragment_maps:v0,lights_fragment_end:M0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:T0,map_fragment:w0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:D0,morphnormal_vertex:N0,morphtarget_pars_vertex:F0,morphtarget_vertex:U0,normal_fragment_begin:O0,normal_fragment_maps:k0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:$0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:q0,opaque_fragment:X0,packing:K0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:s_,skinbase_vertex:r_,skinning_pars_vertex:a_,skinning_vertex:o_,skinnormal_vertex:l_,specularmap_fragment:c_,specularmap_pars_fragment:d_,tonemapping_fragment:u_,tonemapping_pars_fragment:h_,transmission_fragment:f_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:__,worldpos_vertex:x_,background_vert:v_,background_frag:M_,backgroundCube_vert:y_,backgroundCube_frag:S_,cube_vert:b_,cube_frag:E_,depth_vert:T_,depth_frag:w_,distance_vert:A_,distance_frag:R_,equirect_vert:C_,equirect_frag:L_,linedashed_vert:P_,linedashed_frag:I_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:F_,meshlambert_frag:U_,meshmatcap_vert:O_,meshmatcap_frag:k_,meshnormal_vert:B_,meshnormal_frag:z_,meshphong_vert:$_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:V_,meshtoon_vert:W_,meshtoon_frag:q_,points_vert:X_,points_frag:K_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:j_},ke={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},fi={basic:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new it(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([ke.points,ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([ke.common,ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([ke.sprite,ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Ln([ke.common,ke.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Ln([ke.lights,ke.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};fi.physical={uniforms:Ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Aa={r:0,b:0,g:0},Q_=new pt,Uh=new dt;Uh.set(-1,0,0,0,1,0,0,0,1);function ex(i,e,t,n,s,r){const a=new it(0);let o=s===!0?0:1,c,l,u=null,h=0,f=null;function p(S){let D=S.isScene===!0?S.background:null;if(D&&D.isTexture){const T=S.backgroundBlurriness>0;D=e.get(D,T)}return D}function x(S){let D=!1;const T=p(S);T===null?m(a,o):T&&T.isColor&&(m(T,1),D=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,D){const T=p(D);T&&T.isCubeTexture?(l===void 0&&(l=new ii(new Or(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:Zs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=T,l.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(D.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uh),l.material.toneMapped=Et.getTransfer(T.colorSpace)!==Ut,(u!==T||h!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ii(new to(2,2),new us({name:"BackgroundMaterial",uniforms:Zs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=Et.getTransfer(T.colorSpace)!==Ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,D){S.getRGB(Aa,Lh(i)),t.buffers.color.setClear(Aa.r,Aa.g,Aa.b,D,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,D=1){a.set(S),o=D,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:x,addToRenderList:y,dispose:g}}function tx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o($,G,Q,O,se){let H=!1;const J=h($,O,Q,G);r!==J&&(r=J,l(r.object)),H=p($,O,Q,se),H&&x($,O,Q,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,T($,G,Q,O),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function c(){return i.createVertexArray()}function l($){return i.bindVertexArray($)}function u($){return i.deleteVertexArray($)}function h($,G,Q,O){const se=O.wireframe===!0;let H=n[G.id];H===void 0&&(H={},n[G.id]=H);const J=$.isInstancedMesh===!0?$.id:0;let fe=H[J];fe===void 0&&(fe={},H[J]=fe);let K=fe[Q.id];K===void 0&&(K={},fe[Q.id]=K);let re=K[se];return re===void 0&&(re=f(c()),K[se]=re),re}function f($){const G=[],Q=[],O=[];for(let se=0;se<t;se++)G[se]=0,Q[se]=0,O[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Q,attributeDivisors:O,object:$,attributes:{},index:null}}function p($,G,Q,O){const se=r.attributes,H=G.attributes;let J=0;const fe=Q.getAttributes();for(const K in fe)if(fe[K].location>=0){const le=se[K];let we=H[K];if(we===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(we=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(we=$.instanceColor)),le===void 0||le.attribute!==we||we&&le.data!==we.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function x($,G,Q,O){const se={},H=G.attributes;let J=0;const fe=Q.getAttributes();for(const K in fe)if(fe[K].location>=0){let le=H[K];le===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(le=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(le=$.instanceColor));const we={};we.attribute=le,le&&le.data&&(we.data=le.data),se[K]=we,J++}r.attributes=se,r.attributesNum=J,r.index=O}function y(){const $=r.newAttributes;for(let G=0,Q=$.length;G<Q;G++)$[G]=0}function m($){g($,0)}function g($,G){const Q=r.newAttributes,O=r.enabledAttributes,se=r.attributeDivisors;Q[$]=1,O[$]===0&&(i.enableVertexAttribArray($),O[$]=1),se[$]!==G&&(i.vertexAttribDivisor($,G),se[$]=G)}function S(){const $=r.newAttributes,G=r.enabledAttributes;for(let Q=0,O=G.length;Q<O;Q++)G[Q]!==$[Q]&&(i.disableVertexAttribArray(Q),G[Q]=0)}function D($,G,Q,O,se,H,J){J===!0?i.vertexAttribIPointer($,G,Q,se,H):i.vertexAttribPointer($,G,Q,O,se,H)}function T($,G,Q,O){y();const se=O.attributes,H=Q.getAttributes(),J=G.defaultAttributeValues;for(const fe in H){const K=H[fe];if(K.location>=0){let re=se[fe];if(re===void 0&&(fe==="instanceMatrix"&&$.instanceMatrix&&(re=$.instanceMatrix),fe==="instanceColor"&&$.instanceColor&&(re=$.instanceColor)),re!==void 0){const le=re.normalized,we=re.itemSize,ze=e.get(re);if(ze===void 0)continue;const ee=ze.buffer,Le=ze.type,Ne=ze.bytesPerElement,Ve=Le===i.INT||Le===i.UNSIGNED_INT||re.gpuType===nc;if(re.isInterleavedBufferAttribute){const Ae=re.data,et=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,It=re.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let He=0;He<K.locationSize;He++)g(K.location+He,Ae.meshPerAttribute);$.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let He=0;He<K.locationSize;He++)m(K.location+He);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let He=0;He<K.locationSize;He++)D(K.location+He,we/K.locationSize,Le,le,et*Ne,(It+we/K.locationSize*He)*Ne,Ve)}else{if(re.isInstancedBufferAttribute){for(let Ae=0;Ae<K.locationSize;Ae++)g(K.location+Ae,re.meshPerAttribute);$.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<K.locationSize;Ae++)m(K.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ae=0;Ae<K.locationSize;Ae++)D(K.location+Ae,we/K.locationSize,Le,le,we*Ne,we/K.locationSize*Ae*Ne,Ve)}}else if(J!==void 0){const le=J[fe];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(K.location,le);break;case 3:i.vertexAttrib3fv(K.location,le);break;case 4:i.vertexAttrib4fv(K.location,le);break;default:i.vertexAttrib1fv(K.location,le)}}}}S()}function L(){B();for(const $ in n){const G=n[$];for(const Q in G){const O=G[Q];for(const se in O){const H=O[se];for(const J in H)u(H[J].object),delete H[J];delete O[se]}}delete n[$]}}function E($){if(n[$.id]===void 0)return;const G=n[$.id];for(const Q in G){const O=G[Q];for(const se in O){const H=O[se];for(const J in H)u(H[J].object),delete H[J];delete O[se]}}delete n[$.id]}function v($){for(const G in n){const Q=n[G];for(const O in Q){const se=Q[O];if(se[$.id]===void 0)continue;const H=se[$.id];for(const J in H)u(H[J].object),delete H[J];delete se[$.id]}}}function A($){for(const G in n){const Q=n[G],O=$.isInstancedMesh===!0?$.id:0,se=Q[O];if(se!==void 0){for(const H in se){const J=se[H];for(const fe in J)u(J[fe].object),delete J[fe];delete se[H]}delete Q[O],Object.keys(Q).length===0&&delete n[G]}}}function B(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function nx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ei&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const A=v===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zn&&v!==Kn&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:D,maxFragmentUniforms:T,maxSamples:L,samples:E}}function sx(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new qi,o=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{const S=r?0:n,D=S*4;let T=g.clippingState||null;c.value=T,T=u(x,f,D,p);for(let L=0;L!==D;++L)T[L]=t[L];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,x){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=c.value,x!==!0||m===null){const g=p+y*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let D=0,T=p;D!==y;++D,T+=4)a.copy(h[D]).applyMatrix4(S,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}class Ac extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new us({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Bs});r.uniforms.tEquirect.value=t;const a=new ii(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=bn),new Xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const ou=256,rx=3,ax=20,Oh=256,kh=16,ox=3,lx=new q,cx=new it;class Ja{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xl(1,10,null),this._boxMesh=new ii(new Or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=lx}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(cx));const m=new Xl(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ou,mh(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===wr?this._setSize(e.image.length===0?ou:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=lu(e,!1,!1),n=Math.log2(e)-rx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dx(),this._integrationMaterial=ux());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kh);for(let a=0;a<=n;a++){const o=Ja.lodToRoughness(a,n);if(a>n-ox)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Oh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function lu(i,e,t){return new Ac(i,{minFilter:gi,generateMipmaps:e,type:vi,colorSpace:$n,depthBuffer:t})}function Br(i,e,t){return new us({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Fn,blending:Bs,depthTest:!1,depthWrite:!1})}function dx(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oh}u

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
	`)}function ux(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kh}},`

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
	`)}function hx(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function cu(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Mo||p===yo)if(e.has(f)){const x=e.get(f).texture;return o(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const y=new Ac(x.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,x=p===Mo||p===yo,y=p===Ws||p===wr;if(x||y){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ja(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const S=f.image;return x&&S&&S.height>0||y&&S&&c(S)?(n===null&&(n=new Ja(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===Mo?f.mapping=Ws:p===yo&&(f.mapping=wr),f}function c(f){let p=0;const x=6;for(let y=0;y<x;y++)f[y]!==void 0&&p++;return p===x}function l(f){const p=f.target;p.removeEventListener("dispose",l);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function px(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);const y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(x){const y=x.attributes;for(const m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(x){const y=x.index,m=x.attributes.position;let g=0;if(m===void 0)return;const S=y!==null?y.array.length:m.array.length/3-1,D=m.count>=65535?xh:_h,T=new D(Math.ceil(S/3)*6,1),L=T.array;if(y!==null){const v=y.array;g=y.version;for(let A=0,B=0;A<S;A+=3){const U=v[A+0],$=v[A+1],G=v[A+2];L[B++]=U,L[B++]=$,L[B++]=$,L[B++]=G,L[B++]=G,L[B++]=U}}else{g=m.version;for(let v=0,A=0;v<S;v+=3){const B=v+0,U=v+1,$=v+2;L[A++]=B,L[A++]=U,L[A++]=U,L[A++]=$,L[A++]=$,L[A++]=B}}T.version=g;const E=r.get(x);E&&e.remove(E),r.set(x,T)}function f(x){const y=r.get(x);if(y){const m=x.index;m!==null&&y.version<m.version&&h(x)}else h(x);return r.get(x)}function p(){for(const x in s){const y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function gx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function _x(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,e,t){const n=new WeakMap,s=new zt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let B=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let D=0;p===!0&&(D=1),x===!0&&(D=2),y===!0&&(D=3);let T=o.attributes.position.count*D,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const E=new Float32Array(T*L*4*h),v=new fc(E,T,L,h);v.type=Kn,v.needsUpdate=!0;const A=D*4;for(let U=0;U<h;U++){const $=m[U],G=g[U],Q=S[U],O=T*L*4*U;for(let se=0;se<$.count;se++){const H=se*A;p===!0&&(s.fromBufferAttribute($,se),E[O+H+0]=s.x,E[O+H+1]=s.y,E[O+H+2]=s.z,E[O+H+3]=0),x===!0&&(s.fromBufferAttribute(G,se),E[O+H+4]=s.x,E[O+H+5]=s.y,E[O+H+6]=s.z,E[O+H+7]=0),y===!0&&(s.fromBufferAttribute(Q,se),E[O+H+8]=s.x,E[O+H+9]=s.y,E[O+H+10]=s.z,E[O+H+11]=Q.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new ft(T,L)},n.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];const x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vx(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Mx={[Ku]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ju]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function yx(i,e,t,n,s,r){const a=new ni(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new vn;u.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new kt([0,2,0,0,2,0],2));const h=new Dm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ii(u,h),p=new Ec(-1,1,1,-1,0,1);let x=null,y=null,m=!1,g,S=null,D=[],T=!1;this.setSize=function(L,E){a.setSize(L,E),o!==null&&o.setSize(L,E),c!==null&&c.setSize(L,E);for(let v=0;v<D.length;v++){const A=D[v];A.setSize&&A.setSize(L,E)}},this.setEffects=function(L){D=L,T=D.length>0&&D[0].isRenderPass===!0;const E=a.width,v=a.height;D.length>0&&o===null&&(o=new ni(E,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}),c=new ni(E,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&D.some(B=>B.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new Ys(E,v),r===!0&&(l.format=Zi,l.type=Xs)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let B=0;B<D.length;B++){const U=D[B];U.setSize&&U.setSize(E,v),A&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(L,E){if(m||L.toneMapping===Ii&&D.length===0)return!1;if(S=E,E!==null){const v=E.width,A=E.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return T===!1&&L.setRenderTarget(a),g=L.toneMapping,L.toneMapping=Ii,!0},this.hasRenderPass=function(){return T},this.end=function(L,E){L.toneMapping=g,m=!0;let v=a,A=o;for(let B=0;B<D.length;B++){const U=D[B];U.enabled!==!1&&(U.render(L,A,v,E),U.needsSwap!==!1&&(v=A,A=A===o?c:o))}if(x!==L.outputColorSpace||y!==L.toneMapping){x=L.outputColorSpace,y=L.toneMapping,h.defines={},Et.getTransfer(x)===Ut&&(h.defines.SRGB_TRANSFER="");const B=Mx[y];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,L.setRenderTarget(S),L.render(f,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Bh=new xn,zh=new Ys(1,1),$h=new bh(1),Hh=new fc,Gh=new nm,Vh=new Sh,uu=[],hu=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function no(i,e){let t=hu[e];t===void 0&&(t=new Int32Array(e),hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function wx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),fn(t,n)}}function Ax(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),fn(t,n)}}function Rx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),fn(t,n)}}function Cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function Px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function Ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function Dx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function Fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function Ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function io(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function Ox(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=io(zh):r=Bh,t.setTexture2D(e||r,s)}function kx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gh,s)}function Bx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=io($h):r=Vh,t.setTextureCube(e||r,s)}function zx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hh,s)}function $x(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return Ex;case 35666:return Tx;case 35674:return wx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Lx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Dx;case 36294:return Nx;case 36295:return Fx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}function Hx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){const t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){const t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){const t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){const t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xx(i,e){const t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){const t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yx(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Jx(i,e){i.uniform3iv(this.addr,e)}function jx(i,e){i.uniform4iv(this.addr,e)}function Qx(i,e){i.uniform1uiv(this.addr,e)}function ev(i,e){i.uniform2uiv(this.addr,e)}function tv(i,e){i.uniform3uiv(this.addr,e)}function nv(i,e){i.uniform4uiv(this.addr,e)}function iv(i,e,t){const n=this.cache,s=e.length,r=no(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=io(zh):a=Bh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function sv(i,e,t){const n=this.cache,s=e.length,r=no(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gh,r[a])}function rv(i,e,t){const n=this.cache,s=e.length,r=no(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=io($h):a=Vh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function av(i,e,t){const n=this.cache,s=e.length,r=no(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hh,r[a])}function ov(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return Kx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}class lv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}}class cv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}}class dv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Jo=/(\w+)(\])?(\[|\.)?/g;function gu(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){const n=i.name,s=n.length;for(Jo.lastIndex=0;;){const r=Jo.exec(n),a=Jo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gu(t,l===void 0?new lv(o,i,e):new cv(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new dv(o),gu(t,h)),t=h}}}class ka{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);uv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function _u(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const hv=37297;let fv=0;function pv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const xu=new dt;function mv(i){Et._getMatrix(xu,Et.workingColorSpace,i);const e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Wa:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pv(i.getShaderSource(e),o)}else return r}function gv(i,e){const t=mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _v={[Ku]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[Ju]:"ACESFilmic",[Qu]:"AgX",[eh]:"Neutral",[ju]:"Custom"};function xv(i,e){const t=_v[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ra=new q;function vv(){Et.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function yv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function Mu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(bv,Ev)}function Ev(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yl(t)}const Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(Tv,wv)}function wv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Av={[Ia]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Rv(i){return Av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cv={[wr]:"ENVMAP_MODE_REFRACTION"};function Lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pv={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function Iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pv[i.combine]||"ENVMAP_BLENDING_NONE"}function Dv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Rv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Lv(t),h=Iv(t),f=Mv(t),p=yv(r),x=s.createProgram();let y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(y=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=Yl(a),a=Mu(a,t),a=yu(a,t),o=Yl(o),o=Mu(o,t),o=yu(o,t),a=Su(a),o=Su(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=g+y+a,D=g+m+o,T=_u(s,s.VERTEX_SHADER,S),L=_u(s,s.FRAGMENT_SHADER,D);s.attachShader(x,T),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(U){if(i.debug.checkShaderErrors){const $=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(T)||"",Q=s.getShaderInfoLog(L)||"",O=$.trim(),se=G.trim(),H=Q.trim();let J=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,L);else{const K=vu(s,T,"vertex"),re=vu(s,L,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+K+`
`+re)}else O!==""?Ke("WebGLProgram: Program Info Log:",O):(se===""||H==="")&&(fe=!1);fe&&(U.diagnostics={runnable:J,programLog:O,vertexShader:{log:se,prefix:y},fragmentShader:{log:H,prefix:m}})}s.deleteShader(T),s.deleteShader(L),v=new ka(s,x),A=Sv(s,x)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,hv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=L,this}let Nv=0;class Fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Uv(e),t.set(e,n)),n}}class Uv{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}}function Ov(i){return i===ds||i===Ga||i===Va}function kv(i,e,t,n,s,r){const a=new pc,o=new Fv,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,A,B,U,$,G){const Q=U.fog,O=$.geometry,se=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=e.get(v.envMap||se,H),fe=f[v.type];let K=n.precision;v.precision!==null&&(K=n.getMaxPrecision(v.precision),K!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=re!==void 0?re.length:0;let we=0;O.morphAttributes.position!==void 0&&(we=1),O.morphAttributes.normal!==void 0&&(we=2),O.morphAttributes.color!==void 0&&(we=3);let ze,ee,Le,Ne;if(fe){const Fe=fi[fe];ze=Fe.vertexShader,ee=Fe.fragmentShader}else{ze=v.vertexShader,ee=v.fragmentShader;const Fe=o.getVertexShaderStage(v),At=o.getFragmentShaderStage(v);o.update(v,Fe,At),Le=Fe.id,Ne=At.id}const Ve=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),et=$.isInstancedMesh===!0,It=$.isBatchedMesh===!0,He=!!v.map,Ye=!!v.matcap,lt=!!J,nt=lt&&J.isPMREMTexture===!0,Gt=!!v.aoMap,Ct=!!v.lightMap,qt=!!v.bumpMap&&v.wireframe===!1,Dt=!!v.normalMap,pn=!!v.displacementMap,Yt=!!v.emissiveMap,In=!!v.metalnessMap,Rn=!!v.roughnessMap,Qt=v.anisotropy>0,V=v.clearcoat>0,mn=v.diffuseRoughness>0,$t=v.dispersion>0,vt=v.retroreflectivity>0,Ue=v.iridescence>0,Vt=v.sheen>0,je=v.transmission>0,tt=Qt&&!!v.anisotropyMap,F=V&&!!v.clearcoatMap,b=V&&!!v.clearcoatNormalMap,Z=V&&!!v.clearcoatRoughnessMap,Me=mn&&!!v.diffuseRoughnessMap,ge=Ue&&!!v.iridescenceMap,be=Ue&&!!v.iridescenceThicknessMap,Ie=Vt&&!!v.sheenColorMap,ce=Vt&&!!v.sheenRoughnessMap,he=!!v.specularMap,Ee=!!v.specularColorMap,k=!!v.specularIntensityMap,de=je&&!!v.transmissionMap,oe=je&&!!v.thicknessMap,Re=!!v.gradientMap,Se=!!v.alphaMap,Ce=v.alphaTest>0,Xe=!!v.alphaHash,ct=!!v.extensions;let ye=Ii;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Ze=nt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,ut={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:ee,defines:v.defines,customVertexShaderID:Le,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:It,batchingColor:It&&$._colorsTexture!==null,instancing:et,instancingColor:et&&$.instanceColor!==null,instancingMorph:et&&$.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:Ye,envMap:lt,envMapMode:lt&&J.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ze.length-1:null,envMapSize:nt?Ze[0].width:null,aoMap:Gt,lightMap:Ct,bumpMap:qt,normalMap:Dt,displacementMap:pn,emissiveMap:Yt,normalMapObjectSpace:Dt&&v.normalMapType===bp,normalMapTangentSpace:Dt&&v.normalMapType===Wl,packedNormalMap:Dt&&v.normalMapType===Wl&&Ov(v.normalMap.format),metalnessMap:In,roughnessMap:Rn,anisotropy:Qt,anisotropyMap:tt,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:mn,diffuseRoughnessMap:Me,dispersion:$t,retroreflection:vt,iridescence:Ue,iridescenceMap:ge,iridescenceThicknessMap:be,sheen:Vt,sheenColorMap:Ie,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Ee,specularIntensityMap:k,transmission:je,transmissionMap:de,thicknessMap:oe,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:Xe,combine:v.combine,mapUv:He&&p(v.map.channel),aoMapUv:Gt&&p(v.aoMap.channel),lightMapUv:Ct&&p(v.lightMap.channel),bumpMapUv:qt&&p(v.bumpMap.channel),normalMapUv:Dt&&p(v.normalMap.channel),displacementMapUv:pn&&p(v.displacementMap.channel),emissiveMapUv:Yt&&p(v.emissiveMap.channel),metalnessMapUv:In&&p(v.metalnessMap.channel),roughnessMapUv:Rn&&p(v.roughnessMap.channel),anisotropyMapUv:tt&&p(v.anisotropyMap.channel),clearcoatMapUv:F&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&p(v.sheenRoughnessMap.channel),specularMapUv:he&&p(v.specularMap.channel),specularColorMapUv:Ee&&p(v.specularColorMap.channel),specularIntensityMapUv:k&&p(v.specularIntensityMap.channel),transmissionMapUv:de&&p(v.transmissionMap.channel),thicknessMapUv:oe&&p(v.thicknessMap.channel),alphaMapUv:Se&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Dt||Qt),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!O.attributes.uv&&(He||Se),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:G.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:Yt&&v.emissiveMap.isVideoTexture===!0&&Et.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pi,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ct&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&v.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function y(v){const A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(const B in v.defines)A.push(B),A.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(m(A,v),g(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){const A=f[v.type];let B;if(A){const U=fi[A];B=Lm.clone(U.uniforms)}else B=v.uniforms;return B}function D(v,A){let B=u.get(A);return B!==void 0?++B.usedTimes:(B=new Dv(i,A,v,s),l.push(B),u.set(A,B)),B}function T(v){if(--v.usedTimes===0){const A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function L(v){o.remove(v)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:D,releaseProgram:T,releaseShaderCache:L,programs:l,dispose:E}}function Bv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,x,y,m,g){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=x,S.materialVariant=a(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=m,S.group=g),e++,S}function c(f,p,x,y,m,g,S){S.reversedDepth===!0&&(m=-m);const D=o(f,p,x,y,m,g);x.transmission>0?n.push(D):x.transparent===!0?s.push(D):t.push(D)}function l(f,p,x,y,m,g){const S=o(f,p,x,y,m,g);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,p){t.length>1&&t.sort(f||zv),n.length>1&&n.sort(p||Eu),s.length>1&&s.sort(p||Eu)}function h(){for(let f=e,p=i.length;f<p;f++){const x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function $v(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tu,i.set(n,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new it};break;case"SpotLight":t={position:new q,direction:new q,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function Gv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Vv=0;function Wv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qv(i){const e=new Hv,t=Gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);const s=new q,r=new pt,a=new pt;function o(l){let u=0,h=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let p=0,x=0,y=0,m=0,g=0,S=0,D=0,T=0,L=0,E=0,v=0,A=0,B=0,U=0;l.sort(Wv);for(let G=0,Q=l.length;G<Q;G++){const O=l[G],se=O.color,H=O.intensity,J=O.distance;let fe=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ds?fe=O.shadow.map.texture:fe=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=se.r*H,h+=se.g*H,f+=se.b*H;else if(O.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(O.sh.coefficients[K],H);U++}else if(O.isSunLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[x]=le,n.sunShadowMap[x]=fe;const we=re.getViewportCount();for(let ze=0;ze<we;ze++)n.sunShadowMatrix[y+ze]=re.getMatrix(ze),n.sunShadowCascade[y+ze]=re._cascadeData[ze];y+=we,x++}n.sun[p]=K,p++}else if(O.isDirectionalLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=fe,n.directionalShadowMatrix[m]=O.shadow.matrix,L++}n.directional[m]=K,m++}else if(O.isSpotLight){const K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(se).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,n.spot[S]=K;const re=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,re.updateMatrices(O),O.castShadow&&B++),n.spotLightMatrix[S]=re.matrix,O.castShadow){const le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[S]=le,n.spotShadowMap[S]=fe,v++}S++}else if(O.isRectAreaLight){const K=e.get(O);K.color.copy(se).multiplyScalar(H),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),n.rectArea[D]=K,D++}else if(O.isPointLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=fe,n.pointShadowMatrix[g]=O.shadow.matrix,E++}n.point[g]=K,g++}else if(O.isHemisphereLight){const K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(H),K.groundColor.copy(O.groundColor).multiplyScalar(H),n.hemi[T]=K,T++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const $=n.hash;($.sunLength!==p||$.directionalLength!==m||$.pointLength!==g||$.spotLength!==S||$.rectAreaLength!==D||$.hemiLength!==T||$.numSunShadows!==x||$.numDirectionalShadows!==L||$.numPointShadows!==E||$.numSpotShadows!==v||$.numSpotMaps!==A||$.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=D,n.point.length=g,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-B,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=U,$.sunLength=p,$.directionalLength=m,$.pointLength=g,$.spotLength=S,$.rectAreaLength=D,$.hemiLength=T,$.numSunShadows=x,$.numDirectionalShadows=L,$.numPointShadows=E,$.numSpotShadows=v,$.numSpotMaps=A,$.numLightProbes=U,n.version=Vv++)}function c(l,u){let h=0,f=0,p=0,x=0,y=0,m=0;const g=u.matrixWorldInverse;for(let S=0,D=l.length;S<D;S++){const T=l[S];if(T.isSunLight){const L=n.sun[h];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(g),h++}else if(T.isDirectionalLight){const L=n.directional[f];L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),f++}else if(T.isSpotLight){const L=n.spot[x];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),x++}else if(T.isRectAreaLight){const L=n.rectArea[y];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){const L=n.point[p];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){const L=n.hemi[m];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function wu(i){const e=new qv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Xv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new wu(i),e.set(s,[o])):r>=a.length?(o=new wu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Jv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Au=new pt,hr=new q,jo=new q;function jv(i,e,t){let n=new Ir;const s=new ft,r=new ft,a=new zt,o=new Nm,c=new Fm,l={},u=t.maxTextureSize,h={[Ji]:Fn,[Fn]:Ji,[pi]:pi},f=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Kv,fragmentShader:Yv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const x=new vn;x.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ii(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let g=this.type;this.render=function(E,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===jf&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);const B=i.getRenderTarget(),U=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Bs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Q=g!==this.type;Q&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(se=>se.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,se=E.length;O<se;O++){const H=E[O],J=H.shadow;if(J===void 0){Ke("WebGLShadowMap:",H,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const fe=J.getFrameExtents();s.multiply(fe),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,J.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=K,J.map===null||Q===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===_r){if(H.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new ni(s.x,s.y,{format:ds,type:vi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),J.map.texture.name=H.name+".shadowMap",J.map.depthTexture=new Ys(s.x,s.y,Kn),J.map.depthTexture.name=H.name+".shadowMapDepth",J.map.depthTexture.format=ji,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=un,J.map.depthTexture.magFilter=un}else H.isPointLight?(J.map=new Ac(s.x),J.map.depthTexture=new bh(s.x,xi)):(J.map=new ni(s.x,s.y),J.map.depthTexture=new Ys(s.x,s.y,xi)),J.map.depthTexture.name=H.name+".shadowMap",J.map.depthTexture.format=ji,this.type===Ia?(J.map.depthTexture.compareFunction=K?uh:dh,J.map.depthTexture.minFilter=bn,J.map.depthTexture.magFilter=bn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=un,J.map.depthTexture.magFilter=un);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);const re=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();H.isPointLight!==!0&&J.updateMatrices(H,A);const le=J.camera.layers.mask&4294967294?J.camera.layers:A.layers;for(let we=0;we<re;we++){const ze=J.getCamera(we);if(H.isPointLight){const ee=J.camera,Le=J.matrix,Ne=H.distance||ee.far;Ne!==ee.far&&(ee.far=Ne,ee.updateProjectionMatrix()),hr.setFromMatrixPosition(H.matrixWorld),ee.position.copy(hr),jo.copy(ee.position),jo.add(Zv[we]),ee.up.copy(Jv[we]),ee.lookAt(jo),ee.updateMatrixWorld(),Le.makeTranslation(-hr.x,-hr.y,-hr.z),Au.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Au,ee.coordinateSystem,ee.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,we),i.clear();else{we===0&&(i.setRenderTarget(J.map),i.clear());const ee=J.getViewport(we);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),G.viewport(a)}n=J.getFrustum(we),T(v,A,ze,H,le,this.type)}J.isPointLightShadow!==!0&&this.type===_r&&S(J,A),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(B,U,$)};function S(E,v){const A=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ni(s.x,s.y,{format:ds,type:vi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,A,f,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,A,p,y,null)}function D(E,v,A,B){let U=null;const $=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if($!==void 0)U=$;else if(U=A.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const G=U.uuid,Q=v.uuid;let O=l[G];O===void 0&&(O={},l[G]=O);let se=O[Q];se===void 0&&(se=U.clone(),O[Q]=se,v.addEventListener("dispose",L)),U=se}if(U.visible=v.visible,U.wireframe=v.wireframe,B===_r?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:h[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const G=i.properties.get(U);G.light=A}return U}function T(E,v,A,B,U,$){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&$===_r)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=e.update(E),se=E.material;if(Array.isArray(se)){const H=O.groups;for(let J=0,fe=H.length;J<fe;J++){const K=H[J],re=se[K.materialIndex];if(re&&re.visible){const le=D(E,re,B,$);E.onBeforeShadow(i,E,v,A,O,le,K),i.renderBufferDirect(A,null,O,le,E,K),E.onAfterShadow(i,E,v,A,O,le,K)}}}else if(se.visible){const H=D(E,se,B,$);E.onBeforeShadow(i,E,v,A,O,H,null),i.renderBufferDirect(A,null,O,H,E,null),E.onAfterShadow(i,E,v,A,O,H,null)}}const Q=E.children;for(let O=0,se=Q.length;O<se;O++)T(Q[O],v,A,B,U,$)}function L(E){E.target.removeEventListener("dispose",L);for(const A in l){const B=l[A],U=E.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function Qv(i,e){function t(){let k=!1;const de=new zt;let oe=null;const Re=new zt(0,0,0,0);return{setMask:function(Se){oe!==Se&&!k&&(i.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){k=Se},setClear:function(Se,Ce,Xe,ct,ye){ye===!0&&(Se*=ct,Ce*=ct,Xe*=ct),de.set(Se,Ce,Xe,ct),Re.equals(de)===!1&&(i.clearColor(Se,Ce,Xe,ct),Re.copy(de))},reset:function(){k=!1,oe=null,Re.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,oe=null,Re=null,Se=null;return{setReversed:function(Ce){if(de!==Ce){const Xe=e.get("EXT_clip_control");Ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),de=Ce;const ct=Se;Se=null,this.setClear(ct)}},getReversed:function(){return de},setTest:function(Ce){Ce?Ae(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!k&&(i.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(de&&(Ce=Np[Ce]),Re!==Ce){switch(Ce){case ol:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case hl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ce}},setLocked:function(Ce){k=Ce},setClear:function(Ce){Se!==Ce&&(Se=Ce,de&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){k=!1,oe=null,Re=null,Se=null,de=!1}}}function s(){let k=!1,de=null,oe=null,Re=null,Se=null,Ce=null,Xe=null,ct=null,ye=null;return{setTest:function(Ze){k||(Ze?Ae(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(Ze){de!==Ze&&!k&&(i.stencilMask(Ze),de=Ze)},setFunc:function(Ze,ut,Fe){(oe!==Ze||Re!==ut||Se!==Fe)&&(i.stencilFunc(Ze,ut,Fe),oe=Ze,Re=ut,Se=Fe)},setOp:function(Ze,ut,Fe){(Ce!==Ze||Xe!==ut||ct!==Fe)&&(i.stencilOp(Ze,ut,Fe),Ce=Ze,Xe=ut,ct=Fe)},setLocked:function(Ze){k=Ze},setClear:function(Ze){ye!==Ze&&(i.clearStencil(Ze),ye=Ze)},reset:function(){k=!1,de=null,oe=null,Re=null,Se=null,Ce=null,Xe=null,ct=null,ye=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let u={},h={},f={},p=new WeakMap,x=[],y=null,m=!1,g=null,S=null,D=null,T=null,L=null,E=null,v=null,A=new it(0,0,0),B=0,U=!1,$=null,G=null,Q=null,O=null,se=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,fe=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=fe>=1):K.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=fe>=2);let re=null,le={};const we=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),ee=new zt().fromArray(we),Le=new zt().fromArray(ze);function Ne(k,de,oe,Re){const Se=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(k,Ce),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<oe;Xe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(de+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ce}const Ve={};Ve[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(Tr),qt(!1),Dt(od),Ae(i.CULL_FACE),Gt(Bs);function Ae(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function et(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function It(k,de){return f[k]!==de?(i.bindFramebuffer(k,de),f[k]=de,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function He(k,de){let oe=x,Re=!1;if(k){oe=p.get(de),oe===void 0&&(oe=[],p.set(de,oe));const Se=k.textures;if(oe.length!==Se.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++)oe[Ce]=i.COLOR_ATTACHMENT0+Ce;oe.length=Se.length,Re=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(oe)}function Ye(k){return y!==k?(i.useProgram(k),y=k,!0):!1}const lt={[Fs]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};lt[np]=i.MIN,lt[ip]=i.MAX;const nt={[sp]:i.ZERO,[rp]:i.ONE,[ap]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[lp]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(k,de,oe,Re,Se,Ce,Xe,ct,ye,Ze){if(k===Bs){m===!0&&(et(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),k!==Qf){if(k!==g||Ze!==U){if((S!==Fs||L!==Fs)&&(i.blendEquation(i.FUNC_ADD),S=Fs,L=Fs),Ze)switch(k){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ld:i.blendFunc(i.ONE,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",k);break}else switch(k){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ld:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cd:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",k);break}D=null,T=null,E=null,v=null,A.set(0,0,0),B=0,g=k,U=Ze}return}Se=Se||de,Ce=Ce||oe,Xe=Xe||Re,(de!==S||Se!==L)&&(i.blendEquationSeparate(lt[de],lt[Se]),S=de,L=Se),(oe!==D||Re!==T||Ce!==E||Xe!==v)&&(i.blendFuncSeparate(nt[oe],nt[Re],nt[Ce],nt[Xe]),D=oe,T=Re,E=Ce,v=Xe),(ct.equals(A)===!1||ye!==B)&&(i.blendColor(ct.r,ct.g,ct.b,ye),A.copy(ct),B=ye),g=k,U=!1}function Ct(k,de){k.side===pi?et(i.CULL_FACE):Ae(i.CULL_FACE);let oe=k.side===Fn;de&&(oe=!oe),qt(oe),k.blending===Sr&&k.transparent===!1?Gt(Bs):Gt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Re=k.stencilWrite;o.setTest(Re),Re&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(k){$!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),$=k)}function Dt(k){k!==Zf?(Ae(i.CULL_FACE),k!==G&&(k===od?i.cullFace(i.BACK):k===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),G=k}function pn(k){k!==Q&&(J&&i.lineWidth(k),Q=k)}function Yt(k,de,oe){k?(Ae(i.POLYGON_OFFSET_FILL),(O!==de||se!==oe)&&(O=de,se=oe,a.getReversed()&&(de=-de,oe=-oe),i.polygonOffset(de,oe))):et(i.POLYGON_OFFSET_FILL)}function In(k){k?Ae(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Rn(k){k===void 0&&(k=i.TEXTURE0+H-1),re!==k&&(i.activeTexture(k),re=k)}function Qt(k,de,oe){oe===void 0&&(re===null?oe=i.TEXTURE0+H-1:oe=re);let Re=le[oe];Re===void 0&&(Re={type:void 0,texture:void 0},le[oe]=Re),(Re.type!==k||Re.texture!==de)&&(re!==oe&&(i.activeTexture(oe),re=oe),i.bindTexture(k,de||Ve[k]),Re.type=k,Re.texture=de)}function V(){const k=le[re];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function mn(){try{i.compressedTexImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function vt(){try{i.texSubImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function tt(){try{i.texStorage2D(...arguments)}catch(k){at("WebGLState:",k)}}function F(){try{i.texStorage3D(...arguments)}catch(k){at("WebGLState:",k)}}function b(){try{i.texImage2D(...arguments)}catch(k){at("WebGLState:",k)}}function Z(){try{i.texImage3D(...arguments)}catch(k){at("WebGLState:",k)}}function Me(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function ge(k,de){h[k]!==de&&(i.pixelStorei(k,de),h[k]=de)}function be(k){ee.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function Ie(k){Le.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Le.copy(k))}function ce(k,de){let oe=l.get(de);oe===void 0&&(oe=new WeakMap,l.set(de,oe));let Re=oe.get(k);Re===void 0&&(Re=i.getUniformBlockIndex(de,k.name),i.uniformBlockBinding(de,Re,Re),oe.set(k,Re))}function he(k,de,oe){const Se=l.get(de).get(k);c[Se]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,oe),c[Se]=oe)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,le={},f={},c={},p=new WeakMap,x=[],y=null,m=!1,g=null,S=null,D=null,T=null,L=null,E=null,v=null,A=new it(0,0,0),B=0,U=!1,$=null,G=null,Q=null,O=null,se=null,ee.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:et,bindFramebuffer:It,drawBuffers:He,useProgram:Ye,setBlending:Gt,setMaterial:Ct,setFlipSided:qt,setCullFace:Dt,setLineWidth:pn,setPolygonOffset:Yt,setScissorTest:In,activeTexture:Rn,bindTexture:Qt,unbindTexture:V,compressedTexImage2D:mn,compressedTexImage3D:$t,texImage2D:b,texImage3D:Z,pixelStorei:ge,getParameter:Me,updateUBOMapping:ce,uniformBlockBinding:he,texStorage2D:tt,texStorage3D:F,texSubImage2D:vt,texSubImage3D:Ue,compressedTexSubImage2D:Vt,compressedTexSubImage3D:je,scissor:be,viewport:Ie,reset:Ee}}function eM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,u=new WeakMap,h=new Set;let f;const p=new WeakMap,x=new Set,y=new FinalizationRegistry(F=>x.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,b){return m?new OffscreenCanvas(F,b):Pr("canvas")}function S(F,b,Z){let Me=1;const ge=tt(F);if((ge.width>Z||ge.height>Z)&&(Me=Z/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const be=Math.floor(Me*ge.width),Ie=Math.floor(Me*ge.height);f===void 0&&(f=g(be,Ie));const ce=b?g(be,Ie):f;return ce.width=be,ce.height=Ie,ce.getContext("2d").drawImage(F,0,0,be,Ie),Ke("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+be+"x"+Ie+")."),ce}else return"data"in F&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function D(F){return F.generateMipmaps}function T(F){i.generateMipmap(F)}function L(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,b,Z,Me,ge,be=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;Me&&(Ie=e.get("EXT_texture_norm16"),Ie||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=b;if(b===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8),Z===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.R16_EXT),Z===i.SHORT&&Ie&&(ce=Ie.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8),Z===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RG16_EXT),Z===i.SHORT&&Ie&&(ce=Ie.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),b===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGB16_EXT),Z===i.SHORT&&Ie&&(ce=Ie.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),b===i.RGBA){const he=be?Wa:Et.getTransfer(ge);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=he===Ut?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGBA16_EXT),Z===i.SHORT&&Ie&&(ce=Ie.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(F,b){let Z;return F?b===null||b===xi||b===Xs?Z=i.DEPTH24_STENCIL8:b===Kn?Z=i.DEPTH32F_STENCIL8:b===Ar&&(Z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Xs?Z=i.DEPTH_COMPONENT24:b===Kn?Z=i.DEPTH_COMPONENT32F:b===Ar&&(Z=i.DEPTH_COMPONENT16),Z}function A(F,b){return D(F)===!0||F.isFramebufferTexture&&F.minFilter!==un&&F.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function B(F){const b=new WeakRef(F);n.get(F).__ref=b,x.add(b),y.register(F,b,b)}function U(F){const b=n.get(F).__ref;b!==void 0&&(x.delete(b),y.unregister(b))}function $(F){Q(F.target)}function G(F){O(F.target)}function Q(F){F.removeEventListener("dispose",$),U(F),H(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function O(F){F.removeEventListener("dispose",G),U(F),fe(F)}function se(){for(const F of x){const b=F.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):Q(b))}x.clear(),h.clear()}function H(F){const b=n.get(F);if(b.__webglInit===void 0)return;const Z=F.source,Me=p.get(Z);if(Me){const ge=Me[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&J(F),Object.keys(Me).length===0&&p.delete(Z)}n.remove(F)}function J(F){const b=n.get(F);i.deleteTexture(b.__webglTexture);const Z=F.source,Me=p.get(Z);delete Me[b.__cacheKey],a.memory.textures--}function fe(F){const b=n.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Z=F.depthTexture;if(Z&&Z.renderTarget===F&&Q(Z),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(b.__webglFramebuffer[ge]))for(let be=0;be<b.__webglFramebuffer[ge].length;be++)i.deleteFramebuffer(b.__webglFramebuffer[ge][be]);else i.deleteFramebuffer(b.__webglFramebuffer[ge]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ge])}else{if(Array.isArray(b.__webglFramebuffer))for(let ge=0;ge<b.__webglFramebuffer.length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[ge]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ge=0;ge<b.__webglColorRenderbuffer.length;ge++)b.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ge]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Me=F.textures;for(let ge=0,be=Me.length;ge<be;ge++){const Ie=n.get(Me[ge]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(Me[ge])}n.remove(F)}let K=0;function re(){K=0}function le(){return K}function we(F){K=F}function ze(){const F=K;return F>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function ee(F){const b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function Le(F,b){const Z=n.get(F);if(F.isVideoTexture&&Vt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){const Me=F.image;if(Me===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(Z,F,b);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function Ne(F,b){const Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Ct(Z,F,b);return}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function Ve(F,b){const Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Ct(Z,F,b);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function Ae(F,b){const Z=n.get(F);if(F.version>0&&Z.__version!==F.version){qt(Z,F,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}const et={[qs]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},It={[un]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},He={[Tp]:i.NEVER,[hh]:i.ALWAYS,[wp]:i.LESS,[dh]:i.LEQUAL,[Ap]:i.EQUAL,[uh]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function Ye(F,b){if(b.type===Kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===Da||b.magFilter===xr||b.magFilter===gi||b.minFilter===bn||b.minFilter===Da||b.minFilter===xr||b.minFilter===gi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,et[b.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,It[b.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,It[b.minFilter]),b.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,He[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===un||b.minFilter!==xr&&b.minFilter!==gi||b.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(F,b){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",$),B(b));const Me=b.source;let ge=p.get(Me);ge===void 0&&(ge={},p.set(Me,ge));const be=ee(b);if(be!==F.__cacheKey){ge[be]===void 0&&(ge[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ge[be].usedTimes++;const Ie=ge[F.__cacheKey];Ie!==void 0&&(ge[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&J(b)),F.__cacheKey=be,F.__webglTexture=ge[be].texture}return Z}function nt(F,b,Z){return Math.floor(Math.floor(F/Z)/b)}function Gt(F,b,Z,Me){const be=F.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Z,Me,b.data);else{be.sort((k,de)=>k.start-de.start);let Ie=0;for(let k=1;k<be.length;k++){const de=be[Ie],oe=be[k],Re=de.start+de.count,Se=nt(oe.start,b.width,4),Ce=nt(de.start,b.width,4);oe.start<=Re+1&&Se===Ce&&nt(oe.start+oe.count-1,b.width,4)===Se?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++Ie,be[Ie]=oe)}be.length=Ie+1;const ce=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let k=0,de=be.length;k<de;k++){const oe=be[k],Re=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),Ce=Re%b.width,Xe=Math.floor(Re/b.width),ct=Se,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Xe,ct,ye,Z,Me,b.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function Ct(F,b,Z){let Me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=i.TEXTURE_3D);const ge=lt(F,b),be=b.source;t.bindTexture(Me,F.__webglTexture,i.TEXTURE0+Z);const Ie=n.get(be);if(be.version!==Ie.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ye=Et.getPrimaries(Et.workingColorSpace),Ze=b.colorSpace===Yi?null:Et.getPrimaries(b.colorSpace),ut=b.colorSpace===Yi||ye===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let he=S(b.image,!1,s.maxTextureSize);he=je(b,he);const Ee=r.convert(b.format,b.colorSpace),k=r.convert(b.type);let de=E(b.internalFormat,Ee,k,b.normalized,b.colorSpace,b.isVideoTexture);Ye(Me,b);let oe;const Re=b.mipmaps,Se=b.isVideoTexture!==!0,Ce=Ie.__version===void 0||ge===!0,Xe=be.dataReady,ct=A(b,he);if(b.isDepthTexture)de=v(b.format===Zi,b.type),Ce&&(Se?t.texStorage2D(i.TEXTURE_2D,1,de,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,de,he.width,he.height,0,Ee,k,null));else if(b.isDataTexture)if(Re.length>0){Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,ct,de,Re[0].width,Re[0].height);for(let ye=0,Ze=Re.length;ye<Ze;ye++)oe=Re[ye],Se?Xe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Ee,k,oe.data):t.texImage2D(i.TEXTURE_2D,ye,de,oe.width,oe.height,0,Ee,k,oe.data);b.generateMipmaps=!1}else Se?(Ce&&t.texStorage2D(i.TEXTURE_2D,ct,de,he.width,he.height),Xe&&Gt(b,he,Ee,k)):t.texImage2D(i.TEXTURE_2D,0,de,he.width,he.height,0,Ee,k,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Se&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,de,Re[0].width,Re[0].height,he.depth);for(let ye=0,Ze=Re.length;ye<Ze;ye++)if(oe=Re[ye],b.format!==ei)if(Ee!==null)if(Se){if(Xe)if(b.layerUpdates.size>0){const ut=au(oe.width,oe.height,b.format,b.type);for(const Fe of b.layerUpdates){const At=oe.data.subarray(Fe*ut/oe.data.BYTES_PER_ELEMENT,(Fe+1)*ut/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Fe,oe.width,oe.height,1,Ee,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,he.depth,Ee,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,de,oe.width,oe.height,he.depth,0,oe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,he.depth,Ee,k,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,de,oe.width,oe.height,he.depth,0,Ee,k,oe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,ct,de,Re[0].width,Re[0].height);for(let ye=0,Ze=Re.length;ye<Ze;ye++)oe=Re[ye],b.format!==ei?Ee!==null?Se?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Ee,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,de,oe.width,oe.height,0,oe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Xe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,Ee,k,oe.data):t.texImage2D(i.TEXTURE_2D,ye,de,oe.width,oe.height,0,Ee,k,oe.data)}else if(b.isDataArrayTexture)if(Se){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,de,he.width,he.height,he.depth),Xe)if(b.layerUpdates.size>0){const ye=au(he.width,he.height,b.format,b.type);for(const Ze of b.layerUpdates){const ut=he.data.subarray(Ze*ye/he.data.BYTES_PER_ELEMENT,(Ze+1)*ye/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,he.width,he.height,1,Ee,k,ut)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,k,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,he.width,he.height,he.depth,0,Ee,k,he.data);else if(b.isData3DTexture)Se?(Ce&&t.texStorage3D(i.TEXTURE_3D,ct,de,he.width,he.height,he.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,k,he.data)):t.texImage3D(i.TEXTURE_3D,0,de,he.width,he.height,he.depth,0,Ee,k,he.data);else if(b.isFramebufferTexture){if(Ce)if(Se)t.texStorage2D(i.TEXTURE_2D,ct,de,he.width,he.height);else{let ye=he.width,Ze=he.height;for(let ut=0;ut<ct;ut++)t.texImage2D(i.TEXTURE_2D,ut,de,ye,Ze,0,Ee,k,null),ye>>=1,Ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),he.parentNode!==ye){ye.appendChild(he),h.add(b),ye.onpaint=Ze=>{const ut=Ze.changedElements;for(const Fe of h)ut.includes(Fe.image)&&(Fe.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{const ut=i.RGBA,Fe=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Fe,At,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Ce){const ye=tt(Re[0]);t.texStorage2D(i.TEXTURE_2D,ct,de,ye.width,ye.height)}for(let ye=0,Ze=Re.length;ye<Ze;ye++)oe=Re[ye],Se?Xe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee,k,oe):t.texImage2D(i.TEXTURE_2D,ye,de,Ee,k,oe);b.generateMipmaps=!1}else if(Se){if(Ce){const ye=tt(he);t.texStorage2D(i.TEXTURE_2D,ct,de,ye.width,ye.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,k,he)}else t.texImage2D(i.TEXTURE_2D,0,de,Ee,k,he);D(b)&&b.mipmapsAutoUpdate===!0&&T(Me),Ie.__version=be.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function qt(F,b,Z){if(b.image.length!==6)return;const Me=lt(F,b),ge=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);const be=n.get(ge);if(ge.version!==be.__version||Me===!0){t.activeTexture(i.TEXTURE0+Z);const Ie=Et.getPrimaries(Et.workingColorSpace),ce=b.colorSpace===Yi?null:Et.getPrimaries(b.colorSpace),he=b.colorSpace===Yi||Ie===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,de=[];for(let Fe=0;Fe<6;Fe++)!Ee&&!k?de[Fe]=S(b.image[Fe],!0,s.maxCubemapSize):de[Fe]=k?b.image[Fe].image:b.image[Fe],de[Fe]=je(b,de[Fe]);const oe=de[0],Re=r.convert(b.format,b.colorSpace),Se=r.convert(b.type);let Ce=E(b.internalFormat,Re,Se,b.normalized,b.colorSpace);const Xe=b.isVideoTexture!==!0,ct=be.__version===void 0||Me===!0,ye=ge.dataReady;let Ze=A(b,oe);Ye(i.TEXTURE_CUBE_MAP,b);let ut;if(b.isDepthTexture){if(Ce=v(b.format===Zi,b.type),ct)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,oe.width,oe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,oe.width,oe.height,0,Re,Se,null)}else if(Ee){Xe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ce,oe.width,oe.height);for(let Fe=0;Fe<6;Fe++){ut=de[Fe].mipmaps;for(let At=0;At<ut.length;At++){const Lt=ut[At];b.format!==ei?Re!==null?Xe?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,Lt.width,Lt.height,Re,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,Ce,Lt.width,Lt.height,0,Lt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,0,0,Lt.width,Lt.height,Re,Se,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At,Ce,Lt.width,Lt.height,0,Re,Se,Lt.data)}}}else{if(ut=b.mipmaps,Xe&&ct){ut.length>0&&Ze++;const Fe=tt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ce,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(k){Xe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,de[Fe].width,de[Fe].height,Re,Se,de[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,de[Fe].width,de[Fe].height,0,Re,Se,de[Fe].data);for(let At=0;At<ut.length;At++){const oi=ut[At].image[Fe].image;Xe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,oi.width,oi.height,Re,Se,oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,Ce,oi.width,oi.height,0,Re,Se,oi.data)}}else{Xe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Re,Se,de[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Ce,Re,Se,de[Fe]);for(let At=0;At<ut.length;At++){const Lt=ut[At];Xe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,0,0,Re,Se,Lt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,At+1,Ce,Re,Se,Lt.image[Fe])}}}D(b)&&b.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),be.__version=ge.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Dt(F,b,Z,Me,ge,be){const Ie=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),he=E(Z.internalFormat,Ie,ce,Z.normalized,Z.colorSpace),Ee=n.get(b),k=n.get(Z);if(k.__renderTarget=b,!Ee.__hasExternalTextures){const de=Math.max(1,b.width>>be),oe=Math.max(1,b.height>>be);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,be,he,de,oe,b.depth,0,Ie,ce,null):t.texImage2D(ge,be,he,de,oe,0,Ie,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ge,k.__webglTexture,0,vt(b)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,ge,k.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(F,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),b.depthBuffer){const Me=b.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,be=v(b.stencilBuffer,ge),Ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(b),be,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(b),be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{const Me=b.textures;for(let ge=0;ge<Me.length;ge++){const be=Me[ge],Ie=r.convert(be.format,be.colorSpace),ce=r.convert(be.type),he=E(be.internalFormat,Ie,ce,be.normalized,be.colorSpace);Ue(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(b),he,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(b),he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(F,b,Z){const Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=n.get(b.depthTexture);ge.__renderTarget=b;const be=Me?b.depthTexture.image[0]:b.depthTexture.image;(!ge.__webglTexture||be.width!==b.width||be.height!==b.height)&&(be.width=b.width,be.height=b.height,b.depthTexture.needsUpdate=!0),Me?Ae(b.depthTexture,0):Le(b.depthTexture,0);const Ie=ge.__webglTexture,ce=vt(b),he=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ee=b.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ji)Ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,he,Ie,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,he,Ie,0);else if(b.depthTexture.format===Zi)Ue(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,he,Ie,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,he,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(F){const b=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){const Me=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){const ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=Me}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let Me=0;Me<6;Me++)Yt(b.__webglFramebuffer[Me],F,Me);else F.texture.mipmaps.length>0?Yt(b.__webglFramebuffer[0],F,0):Yt(b.__webglFramebuffer,F,0);else if(Z){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=i.createRenderbuffer(),pn(b.__webglDepthbuffer[Me],F,!1);else{const ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=b.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,be)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pn(b.__webglDepthbuffer,F,!1);else{const ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(F,b,Z){const Me=n.get(F);b!==void 0&&Dt(Me.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&In(F)}function Qt(F){const b=F.texture,Z=n.get(F),Me=n.get(b);F.addEventListener("dispose",G),B(F);const ge=F.textures,be=F.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=b.version,a.memory.textures++),be){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let he=0;he<b.mipmaps.length;he++)Z.__webglFramebuffer[ce][he]=i.createFramebuffer()}else Z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ce=0,he=ge.length;ce<he;ce++){const Ee=n.get(ge[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ue(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ce=0;ce<ge.length;ce++){const he=ge[ce];Z.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ce]);const Ee=r.convert(he.format,he.colorSpace),k=r.convert(he.type),de=E(he.internalFormat,Ee,k,he.normalized,he.colorSpace,F.isXRRenderTarget===!0),oe=vt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,de,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Dt(Z.__webglFramebuffer[ce][he],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else Dt(Z.__webglFramebuffer[ce],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);D(b)?T(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ce=0,he=ge.length;ce<he;ce++){const Ee=ge[ce],k=n.get(Ee);let de=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,k.__webglTexture),Ye(de,Ee),Dt(Z.__webglFramebuffer,F,Ee,i.COLOR_ATTACHMENT0+ce,de,0),D(Ee)&&T(de)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ce=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Me.__webglTexture),Ye(ce,b),b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Dt(Z.__webglFramebuffer[he],F,b,i.COLOR_ATTACHMENT0,ce,he);else Dt(Z.__webglFramebuffer,F,b,i.COLOR_ATTACHMENT0,ce,0);D(b)?T(ce):b.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&In(F)}function V(F){const b=F.textures;for(let Z=0,Me=b.length;Z<Me;Z++){const ge=b[Z];if(D(ge)&&ge.mipmapsAutoUpdate===!0){const be=L(F),Ie=n.get(ge).__webglTexture;t.bindTexture(be,Ie),T(be),t.unbindTexture()}}}const mn=[];function $t(F){if(F.samples>0){if(Ue(F)===!1){const b=F.textures,Z=F.width,Me=F.height;let ge=i.COLOR_BUFFER_BIT;const be=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(F),ce=b.length>1;if(ce)for(let Ee=0;Ee<b.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);const k=n.get(b[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Z,Me,0,0,Z,Me,ge,i.NEAREST),c===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+Ee),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&mn.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<b.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);const k=n.get(b[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const b=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function vt(F){return Math.min(s.maxSamples,F.samples)}function Ue(F){const b=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Vt(F){const b=a.render.frame;u.get(F)!==b&&(u.set(F,b),F.update())}function je(F,b){const Z=F.colorSpace,Me=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==$n&&Z!==Yi&&(Et.getTransfer(Z)===Ut?(Me!==ei||ge!==zn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Z)),b}function tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=ze,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=we,this.setTexture2D=Le,this.setTexture2DArray=Ne,this.setTexture3D=Ve,this.setTextureCube=Ae,this.rebindTextures=Rn,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ue,this.dispose=se}function tM(i,e){function t(n,s=Yi){let r;const a=Et.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===ei)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===Na||n===Fa||n===Ua||n===Oa)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===vl||n===Ml||n===yl||n===Sl||n===Ga||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===vl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Ll||n===Pl||n===Il||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Bl||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Hl||n===Va||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`;class sM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new us({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ii(new to(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rM extends es{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,x=null;const y=typeof XRWebGLBinding<"u",m=new sM,g={},S=t.getContextAttributes();let D=null,T=null;const L=[],E=[],v=new ft;let A=null,B=null;const U=new Bn;U.viewport=new zt;const $=new Bn;$.viewport=new zt;const G=[U,$],Q=new ag;let O=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Le=L[ee];return Le===void 0&&(Le=new Co,L[ee]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ee){let Le=L[ee];return Le===void 0&&(Le=new Co,L[ee]=Le),Le.getGripSpace()},this.getHand=function(ee){let Le=L[ee];return Le===void 0&&(Le=new Co,L[ee]=Le),Le.getHandSpace()};function H(ee){const Le=E.indexOf(ee.inputSource);if(Le===-1)return;const Ne=L[Le];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,l||a),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function J(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",fe);for(let ee=0;ee<L.length;ee++){const Le=E[ee];Le!==null&&(E[ee]=null,L[ee].disconnect(Le))}O=null,se=null,m.reset();for(const ee in g)delete g[ee];if(e.setRenderTarget(D),p=null,f=null,h=null,s=null,T=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),B!==null){const ee=B.camera;ee.fov=B.fov,ee.zoom=B.zoom,ee.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",J),s.addEventListener("inputsourceschange",fe),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ve=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?Zi:ji,Ve=S.stencil?Xs:xi);const et={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ni(f.textureWidth,f.textureHeight,{format:ei,type:zn,depthTexture:new Ys(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ni(p.framebufferWidth,p.framebufferHeight,{format:ei,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(ee){for(let Le=0;Le<ee.removed.length;Le++){const Ne=ee.removed[Le],Ve=E.indexOf(Ne);Ve>=0&&(E[Ve]=null,L[Ve].disconnect(Ne))}for(let Le=0;Le<ee.added.length;Le++){const Ne=ee.added[Le];let Ve=E.indexOf(Ne);if(Ve===-1){for(let et=0;et<L.length;et++)if(et>=E.length){E.push(Ne),Ve=et;break}else if(E[et]===null){E[et]=Ne,Ve=et;break}if(Ve===-1)break}const Ae=L[Ve];Ae&&Ae.connect(Ne)}}function K(ee,Le){Le===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Le.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Le=ee.near,Ne=ee.far;m.texture!==null&&(m.depthNear>0&&(Le=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),Q.near=$.near=U.near=Le,Q.far=$.far=U.far=Ne,(O!==Q.near||se!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),O=Q.near,se=Q.far),Q.layers.mask=ee.layers.mask|6,U.layers.mask=Q.layers.mask&-5,$.layers.mask=Q.layers.mask&-3;const Ve=ee.parent,Ae=Q.cameras;K(Q,Ve);for(let et=0;et<Ae.length;et++)K(Ae[et],Ve);Q.projectionMatrix.copy(U.projectionMatrix),Q.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&ee.isPerspectiveCamera&&(B={camera:ee,fov:ee.fov,zoom:ee.zoom}),re(ee,Q,Ve)};function re(ee,Le,Ne){Ne===null?ee.matrix.copy(Le.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Le.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Le.projectionMatrix),ee.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ks*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(ee){return g[ee]};let le=null;function we(ee,Le){if(u=Le.getViewerPose(l||a),x=Le,u!==null){const Ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Ve=!1;Ne.length!==Q.cameras.length&&(Q.cameras.length=0,Ve=!0);for(let He=0;He<Ne.length;He++){const Ye=Ne[He];let lt=null;if(p!==null)lt=p.getViewport(Ye);else{const Gt=h.getViewSubImage(f,Ye);lt=Gt.viewport,He===0&&(e.setRenderTargetTextures(T,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(T))}let nt=G[He];nt===void 0&&(nt=new Bn,nt.layers.enable(He),nt.viewport=new zt,G[He]=nt),nt.matrix.fromArray(Ye.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ye.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(lt.x,lt.y,lt.width,lt.height),He===0&&(Q.matrix.copy(nt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ve===!0&&Q.cameras.push(nt)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();const He=h.getDepthInformation(Ne[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<Ne.length;He++){const Ye=Ne[He].camera;if(Ye){let lt=g[Ye];lt||(lt=new Eh,g[Ye]=lt);const nt=h.getCameraImage(Ye);lt.sourceTexture=nt}}}}for(let Ne=0;Ne<L.length;Ne++){const Ve=E[Ne],Ae=L[Ne];Ve!==null&&Ae!==void 0&&Ae.update(Ve,Le,l||a)}le&&le(ee,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),x=null}const ze=new Fh;ze.setAnimationLoop(we),this.setAnimationLoop=function(ee){le=ee},this.dispose=function(){}}}const aM=new pt,Wh=new dt;Wh.set(-1,0,0,0,1,0,0,0,1);function oM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,D,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,S,D):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const S=e.get(g),D=S.envMap,T=S.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(T)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,D){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=D*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){const S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lM(i,e,t,n){let s={},r={};function a(S,D){const T=D.program;n.uniformBlockBinding(S,T,s[S.id])}function o(S,D){let T=s[S.id];T===void 0&&(x(S),T=c(S),s[S.id]=T,S.addEventListener("dispose",m));const L=D.program;n.updateUBOMapping(S,L);const E=e.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){const D=i.createBuffer(),T=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,T,L),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function l(S){const D=s[S.id],T=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let E=0,v=T.length;E<v;E++){const A=T[E];if(Array.isArray(A))for(let B=0,U=A.length;B<U;B++)u(A[B],E,B,L);else u(A,E,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,D,T,L){if(f(S,D,T,L)===!0){const E=S.__offset,v=S.value;if(Array.isArray(v)){let A=0;for(let B=0;B<v.length;B++){const U=v[B],$=y(U,!0);h(U,S.__data,A),A+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,D,T){typeof S=="number"||typeof S=="boolean"?D[T]=S:S.isMatrix3?(D[T]=S.elements[0],D[T+1]=S.elements[1],D[T+2]=S.elements[2],D[T+3]=0,D[T+4]=S.elements[3],D[T+5]=S.elements[4],D[T+6]=S.elements[5],D[T+7]=0,D[T+8]=S.elements[6],D[T+9]=S.elements[7],D[T+10]=S.elements[8],D[T+11]=0):ArrayBuffer.isView(S)?D.set(S.subarray(0,D.length-T),T):S.toArray(D,T)}function f(S,D,T,L){const E=S.value,v=D+"_"+T;if(Array.isArray(E)){L[v]===void 0&&(L[v]=[]);const A=L[v];let B=!1;for(let U=0;U<E.length;U++)p(E[U],A,U)===!0&&(B=!0);return B}return p(E,L,v)}function p(S,D,T){if(D[T]===void 0)return typeof S=="number"||typeof S=="boolean"?D[T]=S:ArrayBuffer.isView(S)?D[T]=S.slice():D[T]=S.clone(),!0;{const L=D[T];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return D[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(L.equals(S)===!1)return L.copy(S),!0}}return!1}function x(S){const D=S.uniforms;let T=0;const L=16;for(let v=0,A=D.length;v<A;v++){const B=Array.isArray(D[v])?D[v]:[D[v]];for(let U=0,$=B.length;U<$;U++){const G=B[U],Q=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(D[v])||Array.isArray(G.value);let se=T;for(let J=0,fe=Q.length;J<fe;J++){const K=Q[J],re=y(K,O),le=T%L,we=le%re.boundary,ze=le+we;T+=we,ze!==0&&L-ze<re.storage&&(T+=L-ze),J===0&&(se=T),T+=re.storage}const H=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new H((T-se)/Float32Array.BYTES_PER_ELEMENT),G.__offset=se}}const E=T%L;return E>0&&(T+=L-E),S.__size=T,S.__cache={},this}function y(S,D){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),D===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){const D=S.target;D.removeEventListener("dispose",m),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}const cM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ci=null;function dM(){return ci===null&&(ci=new gc(cM,16,16,ds,vi),ci.name="DFG_LUT",ci.minFilter=bn,ci.magFilter=bn,ci.wrapS=mi,ci.wrapT=mi,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}class Ky{constructor(e={}){const{canvas:t=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const y=p,m=new Set([lc,oc,ac]),g=new Set([zn,xi,Ar,Xs,ic,sc]),S=new Uint32Array(4),D=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let L=null,E=null;const v=[],A=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let $=!1,G=null,Q=null,O=null,se=null;this._outputColorSpace=Sn;let H=0,J=0,fe=null,K=-1,re=null;const le=new zt,we=new zt;let ze=null;const ee=new it(0);let Le=0,Ne=t.width,Ve=t.height,Ae=1,et=null,It=null;const He=new zt(0,0,Ne,Ve),Ye=new zt(0,0,Ne,Ve);let lt=!1;const nt=new Ir,Gt=new xc;let Ct=!1,qt=!1;const Dt=new pt,pn=new q,Yt=new zt,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rn=!1;function Qt(){return fe===null?Ae:1}let V=n;function mn(w,z){return t.getContext(w,z)}let $t,vt,Ue,Vt,je,tt,F,b,Z,Me,ge,be,Ie,ce,he,Ee,k,de,oe,Re,Se,Ce,Xe;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tc}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),V===null){const z="webgl2";if(V=mn(z,w),V===null)throw mn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(w){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),at("WebGLRenderer: "+w.message),w}function ct(){$t=new px(V),$t.init(),Se=new tM(V,$t),vt=new ix(V,$t,e,Se),Ue=new Qv(V,$t),vt.reversedDepthBuffer&&f&&Ue.buffers.depth.setReversed(!0),Q=V.createFramebuffer(),O=V.createFramebuffer(),se=V.createFramebuffer(),Vt=new _x(V),je=new Bv,tt=new eM(V,$t,Ue,je,vt,Se,Vt),F=new fx(U),b=new vg(V),Ce=new tx(V,b),Z=new mx(V,b,Vt,Ce),Me=new vx(V,Z,b,Ce,Vt),de=new xx(V,vt,tt),he=new sx(je),ge=new kv(U,F,$t,vt,Ce,he),be=new oM(U,je),Ie=new $v,ce=new Xv($t),k=new ex(U,F,Ue,Me,x,c),Ee=new jv(U,Me,vt),Xe=new lM(V,Vt,vt,Ue),oe=new nx(V,$t,Vt),Re=new gx(V,$t,Vt),Vt.programs=ge.programs,U.capabilities=vt,U.extensions=$t,U.properties=je,U.renderLists=Ie,U.shadowMap=Ee,U.state=Ue,U.info=Vt}y!==zn&&(B=new yx(y,t.width,t.height,o,s,r));const ye=new rM(U,V);this.xr=ye,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const w=$t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=$t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(w){w!==void 0&&(Ae=w,this.setSize(Ne,Ve,!1))},this.getSize=function(w){return w.set(Ne,Ve)},this.setSize=function(w,z,ne=!0){if(ye.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=w,Ve=z,t.width=Math.floor(w*Ae),t.height=Math.floor(z*Ae),ne===!0&&(t.style.width=w+"px",t.style.height=z+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Ne*Ae,Ve*Ae).floor()},this.setDrawingBufferSize=function(w,z,ne){Ne=w,Ve=z,Ae=ne,t.width=Math.floor(w*ne),t.height=Math.floor(z*ne),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(y===zn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(le)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,z,ne,X){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,z,ne,X),Ue.viewport(le.copy(He).multiplyScalar(Qt()).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,z,ne,X){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,z,ne,X),Ue.scissor(we.copy(Ye).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){Ue.setScissorTest(lt=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){It=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,ne=!0){let X=0;if(w){let Y=!1;if(fe!==null){const Pe=fe.texture.format;Y=m.has(Pe)}if(Y){const Pe=fe.texture.type,Ge=g.has(Pe),De=k.getClearColor(),Oe=k.getClearAlpha(),qe=De.r,st=De.g,rt=De.b;Ge?(S[0]=qe,S[1]=st,S[2]=rt,S[3]=Oe,V.clearBufferuiv(V.COLOR,0,S)):(D[0]=qe,D[1]=st,D[2]=rt,D[3]=Oe,V.clearBufferiv(V.COLOR,0,D))}else X|=V.COLOR_BUFFER_BIT}z&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),k.dispose(),Ie.dispose(),ce.dispose(),tt.dispose(),je.dispose(),F.dispose(),Me.dispose(),Z.dispose(),Ce.dispose(),Xe.dispose(),ge.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",nr),ye.removeEventListener("sessionend",Fi),Zn.stop()};function Ze(w){w.preventDefault(),qa("WebGLRenderer: Context Lost."),$=!0}function ut(){qa("WebGLRenderer: Context Restored."),$=!1;const w=Vt.autoReset,z=Ee.enabled,ne=Ee.autoUpdate,X=Ee.needsUpdate,Y=Ee.type;ct(),Vt.autoReset=w,Ee.enabled=z,Ee.autoUpdate=ne,Ee.needsUpdate=X,Ee.type=Y}function Fe(w){at("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function At(w){const z=w.target;z.removeEventListener("dispose",At),Lt(z)}function Lt(w){oi(w),je.remove(w)}function oi(w){const z=je.get(w).programs;z!==void 0&&(z.forEach(function(ne){ge.releaseProgram(ne)}),w.isShaderMaterial&&ge.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,ne,X,Y,Pe){z===null&&(z=In);const Ge=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,De=fs(w,z,ne,X,Y);Ue.setMaterial(X,Ge);let Oe=ne.index,qe=1;if(X.wireframe===!0){if(Oe=Z.getWireframeAttribute(ne),Oe===void 0)return;qe=2}const st=ne.drawRange,rt=ne.attributes.position;let $e=st.start*qe,mt=(st.start+st.count)*qe;Pe!==null&&($e=Math.max($e,Pe.start*qe),mt=Math.min(mt,(Pe.start+Pe.count)*qe)),Oe!==null?($e=Math.max($e,0),mt=Math.min(mt,Oe.count)):rt!=null&&($e=Math.max($e,0),mt=Math.min(mt,rt.count));const Ht=mt-$e;if(Ht<0||Ht===1/0)return;Ce.setup(Y,X,De,ne,Oe);let Bt,Rt=oe;if(Oe!==null&&(Bt=b.get(Oe),Rt=Re,Rt.setIndex(Bt)),Y.isMesh)X.wireframe===!0?(Ue.setLineWidth(X.wireframeLinewidth*Qt()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(Y.isLine){let an=X.linewidth;an===void 0&&(an=1),Ue.setLineWidth(an*Qt()),Y.isLineSegments?Rt.setMode(V.LINES):Y.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else Y.isPoints?Rt.setMode(V.POINTS):Y.isSprite&&Rt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const an=Y._multiDrawStarts,We=Y._multiDrawCounts,on=Y._multiDrawCount,wt=Oe?b.get(Oe).bytesPerElement:1,Gn=je.get(X).currentProgram.getUniforms();for(let ln=0;ln<on;ln++)Gn.setValue(V,"_gl_DrawID",ln),Rt.render(an[ln]/wt,We[ln])}else if(Y.isInstancedMesh)Rt.renderInstances($e,Ht,Y.count);else if(ne.isInstancedBufferGeometry){const an=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,We=Math.min(ne.instanceCount,an);Rt.renderInstances($e,Ht,We)}else Rt.render($e,Ht)};function Mt(w,z,ne,X){G!==null&&w.isNodeMaterial&&G.setObject(X,w),Ct===!0&&he.setState(w,ne,!1),w.transparent===!0&&w.side===pi&&w.forceSinglePass===!1?(w.side=Fn,w.needsUpdate=!0,Oi(w,z,X),w.side=Ji,w.needsUpdate=!0,Oi(w,z,X),w.side=pi):Oi(w,z,X)}this.compile=function(w,z,ne=null){ne===null&&(ne=w),G!==null&&G.renderStart(w,z,ne),E=ce.get(ne),E.init(z),A.push(E),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==ne&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),qt=this.localClippingEnabled,Ct=he.init(this.clippingPlanes,qt),Ct===!0&&he.setGlobalState(this.clippingPlanes,z),G!==null&&Ee.render(E.state.shadowsArray,ne,z);const X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){const De=Pe[Ge];Mt(De,ne,z,Y),X.add(De)}else Mt(Pe,ne,z,Y),X.add(Pe)}),E=A.pop(),G!==null&&G.renderEnd(),X},this.compileAsync=function(w,z,ne=null){const X=this.compile(w,z,ne);return new Promise(Y=>{function Pe(){if(X.forEach(function(Ge){const Oe=je.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&X.delete(Ge)}),X.size===0){Y(w);return}setTimeout(Pe,10)}$t.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ts=null;function zr(w){ts&&ts(w)}function nr(){Zn.stop()}function Fi(){Zn.start()}const Zn=new Fh;Zn.setAnimationLoop(zr),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(w){ts=w,ye.setAnimationLoop(w),w===null?Zn.stop():Zn.start()},ye.addEventListener("sessionstart",nr),ye.addEventListener("sessionend",Fi),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;G!==null&&G.renderStart(w,z);const ne=ye.enabled===!0&&ye.isPresenting===!0,X=B!==null&&(fe===null||ne)&&B.begin(U,fe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(z),z=ye.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,z,fe),E=ce.get(w,A.length),E.init(z),E.state.textureUnits=tt.getTextureUnits(),A.push(E),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Gt.setFromArrayCamera(z):nt.setFromProjectionMatrix(Dt,ti,z.reversedDepth),qt=this.localClippingEnabled,Ct=he.init(this.clippingPlanes,qt),L=Ie.get(w,v.length),L.init(),v.push(L),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const Ge=U.xr.getDepthSensingMesh();Ge!==null&&hs(Ge,z,-1/0,U.sortObjects)}hs(w,z,0,U.sortObjects),L.finish(),G!==null&&G.updateLights(E.state.lightsArray),U.sortObjects===!0&&L.sort(et,It),Rn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Rn&&k.addToRenderList(L,w),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&he.beginShadows();const Y=E.state.shadowsArray;if(Ee.render(Y,w,z),Ct===!0&&he.endShadows(),(X&&B.hasRenderPass())===!1){const Ge=L.opaque,De=L.transmissive;if(E.setupLights(),z.isArrayCamera){const Oe=z.cameras;if(De.length>0)for(let qe=0,st=Oe.length;qe<st;qe++){const rt=Oe[qe];$r(Ge,De,w,rt)}Rn&&k.render(w);for(let qe=0,st=Oe.length;qe<st;qe++){const rt=Oe[qe];en(L,w,rt,rt.viewport)}}else De.length>0&&$r(Ge,De,w,z),Rn&&k.render(w),en(L,w,z)}fe!==null&&J===0&&(tt.updateMultisampleRenderTarget(fe),tt.updateRenderTargetMipmap(fe)),X&&B.end(U),w.isScene===!0&&w.onAfterRender(U,w,z),Ce.resetDefaultState(),K=-1,re=null,A.pop(),A.length>0?(E=A[A.length-1],tt.setTextureUnits(E.state.textureUnits),Ct===!0&&he.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?L=v[v.length-1]:L=null,G!==null&&G.renderEnd()};function hs(w,z,ne,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const Ge=z.isArrayCamera?Gt:nt;if(!w.frustumCulled||w.intersectsFrustum(Ge)){X&&Yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const De=Me.update(w),Oe=w.material;Oe.visible&&L.push(w,De,Oe,ne,Yt.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){const Ge=z.isArrayCamera?Gt:nt;if(!w.frustumCulled||w.intersectsFrustum(Ge)){const De=Me.update(w),Oe=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Yt.copy(w.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Yt.copy(De.boundingSphere.center)),Yt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Oe)){const qe=De.groups;for(let st=0,rt=qe.length;st<rt;st++){const $e=qe[st],mt=Oe[$e.materialIndex];mt&&mt.visible&&L.push(w,De,mt,ne,Yt.z,$e,z)}}else Oe.visible&&L.push(w,De,Oe,ne,Yt.z,null,z)}}}const Pe=w.children;for(let Ge=0,De=Pe.length;Ge<De;Ge++)hs(Pe[Ge],z,ne,X)}function en(w,z,ne,X){const{opaque:Y,transmissive:Pe,transparent:Ge}=w;E.setupLightsView(ne),Ct===!0&&he.setGlobalState(U.clippingPlanes,ne),X&&Ue.viewport(le.copy(X)),Y.length>0&&Dn(Y,z,ne),Pe.length>0&&Dn(Pe,z,ne),Ge.length>0&&Dn(Ge,z,ne),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function $r(w,z,ne,X){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const $e=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ni(1,1,{generateMipmaps:!0,type:$e?vi:zn,minFilter:gi,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}const Pe=E.state.transmissionRenderTarget[X.id],Ge=X.viewport||le;Pe.setSize(Ge.z*U.transmissionResolutionScale,Ge.w*U.transmissionResolutionScale);const De=U.getRenderTarget(),Oe=U.getActiveCubeFace(),qe=U.getActiveMipmapLevel();U.setRenderTarget(Pe),U.getClearColor(ee),Le=U.getClearAlpha(),Le<1&&U.setClearColor(16777215,.5),U.clear(),Rn&&k.render(ne);const st=U.toneMapping;U.toneMapping=Ii;const rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Ct===!0&&he.setGlobalState(U.clippingPlanes,X),Dn(w,ne,X),tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe),$t.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let mt=0,Ht=z.length;mt<Ht;mt++){const Bt=z[mt],{object:Rt,geometry:an,material:We,group:on}=Bt;if(We.side===pi&&Rt.layers.test(X.layers)){const wt=We.side;We.side=Fn,We.needsUpdate=!0,Pt(Rt,ne,X,an,We,on),We.side=wt,We.needsUpdate=!0,$e=!0}}$e===!0&&(tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe))}U.setRenderTarget(De,Oe,qe),U.setClearColor(ee,Le),rt!==void 0&&(X.viewport=rt),U.toneMapping=st}function Dn(w,z,ne){const X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Pe=w.length;Y<Pe;Y++){const Ge=w[Y],{object:De,geometry:Oe,group:qe}=Ge;let st=Ge.material;st.allowOverride===!0&&X!==null&&(st=X),De.layers.test(ne.layers)&&Pt(De,z,ne,Oe,st,qe)}}function Pt(w,z,ne,X,Y,Pe){G!==null&&Y.isNodeMaterial&&G.setObject(w,Y),w.onBeforeRender(U,z,ne,X,Y,Pe),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(U,z,ne,X,w,Pe),Y.transparent===!0&&Y.side===pi&&Y.forceSinglePass===!1?(Y.side=Fn,Y.needsUpdate=!0,U.renderBufferDirect(ne,z,X,Y,w,Pe),Y.side=Ji,Y.needsUpdate=!0,U.renderBufferDirect(ne,z,X,Y,w,Pe),Y.side=pi):U.renderBufferDirect(ne,z,X,Y,w,Pe),w.onAfterRender(U,z,ne,X,Y,Pe)}function Ui(w){let z=0;for(const ne of w)ne.texture!==null&&z++;return z}function Oi(w,z,ne){z.isScene!==!0&&(z=In);const X=je.get(w),Y=E.state.lights,Pe=E.state.shadowsArray,Ge=Y.state.version,De=ge.getParameters(w,Y.state,Pe,z,ne,E.state.lightProbeGridArray),Oe=ge.getProgramCacheKey(De);let qe=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;const st=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=F.get(w.envMap||X.environment,st),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",At),qe=new Map,X.programs=qe,X.programVariants=new Map);let rt=qe.get(Oe);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Ge)return ns(w,De),rt}else De.uniforms=ge.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,ne,De),w.onBeforeCompile(De,U),rt=ge.acquireProgram(De,Oe),qe.set(Oe,rt),X.uniforms=De.uniforms;const $e=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=he.uniform),ns(w,De),X.needsLights=so(w),X.lightsStateVersion=Ge,X.needsLights&&($e.ambientLightColor.value=Y.state.ambient,$e.lightProbe.value=Y.state.probe,$e.sunLights.value=Y.state.sun,$e.sunLightShadows.value=Y.state.sunShadow,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.sunShadowMatrix.value=Y.state.sunShadowMatrix,$e.sunShadowCascade.value=Y.state.sunShadowCascade,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Ui(E.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function Hr(w,z,ne,X,Y){const Pe=je.get(w),Ge=Pe.currentProgram.id+","+X+","+Y;let De=Pe.programVariants.get(Ge);return De===void 0?(De=Oi(w,z,ne),Pe.programVariants.set(Ge,De)):(Pe.currentProgram=De,Pe.uniformsList=null,Pe.outputColorSpace=X,Pe.toneMapping=Y),De}function En(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=ka.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function ns(w,z){const ne=je.get(w);ne.outputColorSpace=z.outputColorSpace,ne.batching=z.batching,ne.batchingColor=z.batchingColor,ne.instancing=z.instancing,ne.instancingColor=z.instancingColor,ne.instancingMorph=z.instancingMorph,ne.skinning=z.skinning,ne.morphTargets=z.morphTargets,ne.morphNormals=z.morphNormals,ne.morphColors=z.morphColors,ne.morphTargetsCount=z.morphTargetsCount,ne.numClippingPlanes=z.numClippingPlanes,ne.numIntersection=z.numClipIntersection,ne.vertexAlphas=z.vertexAlphas,ne.vertexTangents=z.vertexTangents,ne.toneMapping=z.toneMapping}function fs(w,z,ne,X,Y){z.isScene!==!0&&(z=In),tt.resetTextureUnits();const Pe=z.fog,Ge=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,De=fe===null?U.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Et.workingColorSpace,Oe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qe=F.get(X.envMap||Ge,Oe),st=X.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,rt=!!ne.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),$e=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,Ht=!!ne.morphAttributes.color;let Bt=Ii;X.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Bt=U.toneMapping);const Rt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,an=Rt!==void 0?Rt.length:0,We=je.get(X),on=E.state.lights;if(Ct===!0&&(qt===!0||w!==re)){const Wt=w===re&&X.id===K;he.setState(X,w,Wt)}let wt=!1,Gn=!1;X.version===We.__version?We.needsLights&&We.lightsStateVersion!==on.state.version||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==qe||X.fog===!0&&We.fog!==Pe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==he.numPlanes||We.numIntersection!==he.numIntersection)||We.vertexAlphas!==st||We.vertexTangents!==rt||We.morphTargets!==$e||We.morphNormals!==mt||We.morphColors!==Ht||We.morphTargetsCount!==an||We.numLightProbeGrids!==Ui(E.state.lightProbeGridArray)?wt=!0:(We.outputColorSpace!==De||We.toneMapping!==Bt)&&(Gn=!0):(wt=!0,We.__version=X.version);let ln=We.currentProgram;(wt===!0||Gn===!0)&&(ln=Gn===!0?Hr(X,z,Y,De,Bt):Oi(X,z,Y),G&&X.isNodeMaterial&&G.onUpdateProgram(X,ln,We));let tn=!1,Vn=!1,Un=!1;const Tt=ln.getUniforms(),cn=We.uniforms;if(Ue.useProgram(ln.program)&&(tn=!0,Vn=!0,Un=!0),X.id!==K&&(K=X.id,Vn=!0),tn||re!==w){Ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Tt.setValue(V,"projectionMatrix",w.projectionMatrix),Tt.setValue(V,"viewMatrix",w.matrixWorldInverse);const sn=Tt.map.cameraPosition;sn!==void 0&&sn.setValue(V,pn.setFromMatrixPosition(w.matrixWorld)),vt.logarithmicDepthBuffer&&Tt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,Vn=!0,Un=!0)}if(We.needsLights&&(on.state.sunShadowMap.length>0&&Tt.setValue(V,"sunShadowMap",on.state.sunShadowMap,tt),on.state.directionalShadowMap.length>0&&Tt.setValue(V,"directionalShadowMap",on.state.directionalShadowMap,tt),on.state.spotShadowMap.length>0&&Tt.setValue(V,"spotShadowMap",on.state.spotShadowMap,tt),on.state.pointShadowMap.length>0&&Tt.setValue(V,"pointShadowMap",on.state.pointShadowMap,tt)),Y.isSkinnedMesh){Tt.setOptional(V,Y,"bindMatrix"),Tt.setOptional(V,Y,"bindMatrixInverse");const Wt=Y.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Tt.setValue(V,"boneTexture",Wt.boneTexture,tt))}Y.isBatchedMesh&&(Tt.setOptional(V,Y,"batchingTexture"),Tt.setValue(V,"batchingTexture",Y._matricesTexture,tt),Tt.setOptional(V,Y,"batchingIdTexture"),Tt.setValue(V,"batchingIdTexture",Y._indirectTexture,tt),Tt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Tt.setValue(V,"batchingColorTexture",Y._colorsTexture,tt));const Nn=ne.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&de.update(Y,ne,ln),(Vn||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,Tt.setValue(V,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=dM()),Vn){if(Tt.setValue(V,"toneMappingExposure",U.toneMappingExposure),We.needsLights&&ps(cn,Un),Pe&&X.fog===!0&&be.refreshFogUniforms(cn,Pe),be.refreshMaterialUniforms(cn,X,Ae,Ve,E.state.transmissionRenderTarget[w.id]),We.needsLights&&We.numLightProbeGrids>0){const Wt=T;let sn=0;for(const Zt of E.state.lightProbeGridArray)Zt.texture!==null&&(Wt.textures[sn]=Zt.texture,Wt.min[sn]=Zt.boundingBox.min,Wt.max[sn]=Zt.boundingBox.max,Wt.resolution[sn]=Zt.resolution,sn++);for(const Zt in Wt)Wt[Zt].length=sn;cn.probesSH.value=Wt.textures,cn.probesMin.value=Wt.min,cn.probesMax.value=Wt.max,cn.probesResolution.value=Wt.resolution}ka.upload(V,En(We),cn,tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ka.upload(V,En(We),cn,tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(V,"center",Y.center),Tt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),Tt.setValue(V,"normalMatrix",Y.normalMatrix),Tt.setValue(V,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Wt=X.uniformsGroups;for(let sn=0,Zt=Wt.length;sn<Zt;sn++){const ir=Wt[sn];Xe.update(ir,ln),Xe.bind(ir,ln)}}return ln}function ps(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function so(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(w,z,ne){const X=je.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),je.get(w.texture).__webglTexture=z,je.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ne,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const ne=je.get(w);ne.__webglFramebuffer=z,ne.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,ne=0){fe=w,H=z,J=ne;let X=null,Y=!1,Pe=!1;if(w){const De=je.get(w);if(De.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(V.FRAMEBUFFER,De.__webglFramebuffer),le.copy(w.viewport),we.copy(w.scissor),ze=w.scissorTest,Ue.viewport(le),Ue.scissor(we),Ue.setScissorTest(ze),K=-1;return}else if(De.__webglFramebuffer===void 0)tt.setupRenderTarget(w);else if(De.__hasExternalTextures)tt.rebindTextures(w,je.get(w.texture).__webglTexture,je.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const st=w.depthTexture;if(De.__boundDepthTexture!==st){if(st!==null&&je.has(st)&&(w.width!==st.image.width||w.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(w)}}const Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);const qe=je.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?X=qe[z][ne]:X=qe[z],Y=!0):w.samples>0&&tt.useMultisampledRTT(w)===!1?X=je.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[ne]:X=qe,le.copy(w.viewport),we.copy(w.scissor),ze=w.scissorTest}else le.copy(He).multiplyScalar(Ae).floor(),we.copy(Ye).multiplyScalar(Ae).floor(),ze=lt;if(ne!==0&&(X=Q),Ue.bindFramebuffer(V.FRAMEBUFFER,X)&&Ue.drawBuffers(w,X),Ue.viewport(le),Ue.scissor(we),Ue.setScissorTest(ze),Y){const De=je.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,ne)}else if(Pe){const De=z;for(let Oe=0;Oe<w.textures.length;Oe++){const qe=je.get(w.textures[Oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Oe,qe.__webglTexture,ne,De)}}else if(w!==null&&ne!==0){const De=je.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,ne)}K=-1};function Hn(w){const z=je.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=vt.textureFormatReadable(w.format),z.__typeReadable=vt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,ne,X,Y,Pe,Ge,De=0){if(!(w&&w.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ue.bindFramebuffer(V.FRAMEBUFFER,Oe);try{const qe=w.textures[De],st=qe.format,rt=qe.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const $e=Hn(qe);if($e.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&ne>=0&&ne<=w.height-Y&&V.readPixels(z,ne,X,Y,Se.convert(st),Se.convert(rt),Pe)}finally{const qe=fe!==null?je.get(fe).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,z,ne,X,Y,Pe,Ge,De=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(z>=0&&z<=w.width-X&&ne>=0&&ne<=w.height-Y){Ue.bindFramebuffer(V.FRAMEBUFFER,Oe);const qe=w.textures[De],st=qe.format,rt=qe.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);const $e=Hn(qe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.bufferData(V.PIXEL_PACK_BUFFER,Pe.byteLength,V.STREAM_READ),V.readPixels(z,ne,X,Y,Se.convert(st),Se.convert(rt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Ht=fe!==null?je.get(fe).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,Ht);const Bt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Dp(V,Bt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,mt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(mt),V.deleteSync(Bt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,ne=0){const X=Math.pow(2,-ne),Y=Math.floor(w.image.width*X),Pe=Math.floor(w.image.height*X),Ge=z!==null?z.x:0,De=z!==null?z.y:0;tt.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ge,De,Y,Pe),Ue.unbindTexture()},this.copyTextureToTexture=function(w,z,ne=null,X=null,Y=0,Pe=0){let Ge,De,Oe,qe,st,rt,$e,mt,Ht;const Bt=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(ne!==null)Ge=ne.max.x-ne.min.x,De=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,st=ne.min.y,rt=ne.isBox3?ne.min.z:0;else{const Tt=Math.pow(2,-Y);Ge=Math.floor(Bt.width*Tt),De=Math.floor(Bt.height*Tt),w.isDataArrayTexture?Oe=Bt.depth:w.isData3DTexture?Oe=Math.floor(Bt.depth*Tt):Oe=1,qe=0,st=0,rt=0}X!==null?($e=X.x,mt=X.y,Ht=X.z):($e=0,mt=0,Ht=0);const Rt=Se.convert(z.format),an=Se.convert(z.type);let We;z.isData3DTexture?(tt.setTexture3D(z,0),We=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(tt.setTexture2DArray(z,0),We=V.TEXTURE_2D_ARRAY):(tt.setTexture2D(z,0),We=V.TEXTURE_2D),Ue.activeTexture(V.TEXTURE0),Ue.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Ue.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ue.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);const on=Ue.getParameter(V.UNPACK_ROW_LENGTH),wt=Ue.getParameter(V.UNPACK_IMAGE_HEIGHT),Gn=Ue.getParameter(V.UNPACK_SKIP_PIXELS),ln=Ue.getParameter(V.UNPACK_SKIP_ROWS),tn=Ue.getParameter(V.UNPACK_SKIP_IMAGES);Ue.pixelStorei(V.UNPACK_ROW_LENGTH,Bt.width),Ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Bt.height),Ue.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),Ue.pixelStorei(V.UNPACK_SKIP_ROWS,st),Ue.pixelStorei(V.UNPACK_SKIP_IMAGES,rt);const Vn=w.isDataArrayTexture||w.isData3DTexture,Un=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const Tt=je.get(w),cn=je.get(z),Nn=je.get(Tt.__renderTarget),Wt=je.get(cn.__renderTarget);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let sn=0;sn<Oe;sn++)Vn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,je.get(w).__webglTexture,Y,rt+sn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,je.get(z).__webglTexture,Pe,Ht+sn)),V.blitFramebuffer(qe,st,qe+Ge,st+De,$e,mt,$e+Ge,mt+De,V.DEPTH_BUFFER_BIT,V.NEAREST);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||je.has(w)){const Tt=je.get(w),cn=je.get(z);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,O),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,se);for(let Nn=0;Nn<Oe;Nn++)Vn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.__webglTexture,Y,rt+Nn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Tt.__webglTexture,Y),Un?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,cn.__webglTexture,Pe,Ht+Nn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,cn.__webglTexture,Pe),Y!==0?V.blitFramebuffer(qe,st,qe+Ge,st+De,$e,mt,$e+Ge,mt+De,V.COLOR_BUFFER_BIT,V.NEAREST):Un?V.copyTexSubImage3D(We,Pe,$e,mt,Ht+Nn,qe,st,Ge,De):V.copyTexSubImage2D(We,Pe,$e,mt,qe,st,Ge,De);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Un?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(We,Pe,$e,mt,Ht,Ge,De,Oe,Rt,an,Bt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(We,Pe,$e,mt,Ht,Ge,De,Oe,Rt,Bt.data):V.texSubImage3D(We,Pe,$e,mt,Ht,Ge,De,Oe,Rt,an,Bt):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pe,$e,mt,Ge,De,Rt,an,Bt.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pe,$e,mt,Bt.width,Bt.height,Rt,Bt.data):V.texSubImage2D(V.TEXTURE_2D,Pe,$e,mt,Ge,De,Rt,an,Bt);Ue.pixelStorei(V.UNPACK_ROW_LENGTH,on),Ue.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt),Ue.pixelStorei(V.UNPACK_SKIP_PIXELS,Gn),Ue.pixelStorei(V.UNPACK_SKIP_ROWS,ln),Ue.pixelStorei(V.UNPACK_SKIP_IMAGES,tn),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(We),Ue.unbindTexture()},this.initRenderTarget=function(w){je.get(w).__webglFramebuffer===void 0&&tt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?tt.setTextureCube(w,0):w.isData3DTexture?tt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?tt.setTexture2DArray(w,0):tt.setTexture2D(w,0),Ue.unbindTexture()},this.resetState=function(){H=0,J=0,fe=null,Ue.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}function Ru(i,e){if(e===yp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vl||e===ch){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Vl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function qh(i){const e=new Map,t=new Map,n=i.clone();return Xh(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xh(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Xh(i.children[n],e.children[n],t)}class uM extends er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new Cu(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cu(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new LM(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Er.extractUrlBase(e);a=Er.resolveURL(l,this.path)}else a=Er.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Dh(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Kh){try{a[St.KHR_BINARY_GLTF]=new PM(e)}catch(h){s&&s(h);return}r=JSON.parse(a[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new VM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:a[h]=new pM;break;case St.KHR_DRACO_MESH_COMPRESSION:a[h]=new IM(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:a[h]=new DM;break;case St.KHR_MESH_QUANTIZATION:a[h]=new NM;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function hM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class fM{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new it(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],$n);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sg(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ng(u),l.distance=h;break;case"spot":l=new eg(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class pM{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return ks}extendParams(e,t,n){const s=[];e.color=new it(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$n),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Sn))}return Promise.all(s)}}class mM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class gM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ft(r,r)}return Promise.all(s)}}class _M{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class xM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class vM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class MM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Sn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class yM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class SM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(r[0],r[1],r[2],$n),Promise.all(s)}}class bM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class EM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Sn)),Promise.all(s)}}class TM{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class wM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class AM{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class RM{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class CM{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Cu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}}class LM{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(const x of h){const y=new pt,m=new q,g=new Ni,S=new q(1,1,1),D=new Tm(x.geometry,x.material,f);for(let L=0;L<f;L++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,L),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,L),c.SCALE&&S.fromBufferAttribute(c.SCALE,L),D.setMatrixAt(L,y.compose(m,g,S));let T=null;for(const L in c)if(L==="_COLOR_0"){const E=c[L];D.instanceColor=new Xa(E.array,E.itemSize,E.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(T===null){const v=D.geometry;T=new vn,T.name=v.name;for(const A in v.attributes)T.setAttribute(A,v.attributes[A]);for(const A in v.morphAttributes)T.morphAttributes[A]=v.morphAttributes[A];v.index!==null&&T.setIndex(v.index),T.morphTargetsRelative=v.morphTargetsRelative;for(const A of v.groups)T.addGroup(A.start,A.count,A.materialIndex);v.boundingBox!==null&&(T.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(T.boundingSphere=v.boundingSphere.clone()),T.drawRange.start=v.drawRange.start,T.drawRange.count=v.drawRange.count,T.userData=Object.assign({},v.userData),D.geometry=T}const E=c[L];T.setAttribute(L,new Xa(E.array,E.itemSize,E.normalized))}Kt.prototype.copy.call(D,x),this.parser.assignFinalMaterial(D),p.push(D)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Kh="glTF",fr=12,Lu={JSON:1313821514,BIN:5130562};class PM{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,fr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-fr,r=new DataView(e,fr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Lu.JSON){const l=new Uint8Array(e,fr+a,o);this.content=n.decode(l)}else if(c===Lu.BIN){const l=fr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class IM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Zl[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Zl[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],p=Gs[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(const x in p.attributes){const y=p.attributes[x],m=c[x];m!==void 0&&(y.normalized=m)}h(p)},o,l,$n,f)})})}}class DM{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class NM{constructor(){this.name=St.KHR_MESH_QUANTIZATION}}class Yh extends Js{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,x=e*l,y=x-l,m=-2*p+3*f,g=p-f,S=1-m,D=g-f+h;for(let T=0;T!==o;T++){const L=a[y+T+o],E=a[y+T+c]*u,v=a[x+T+o],A=a[x+T]*u;r[T]=S*L+D*E+m*v+g*A}return r}}const FM=new Ni;class UM extends Yh{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return FM.fromArray(r).normalize().toArray(r),r}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pu={9728:un,9729:bn,9984:nh,9985:Da,9986:xr,9987:gi},Iu={33071:mi,33648:Ha,10497:qs},Qo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OM={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},el={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Sc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ji})),i.DefaultMaterial}function os(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function BM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function zM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $M(i){let e;const t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tl(t.attributes):e=i.indices+":"+tl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+tl(i.targets[n]);return e}function tl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function HM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const GM=new pt;class VM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new jm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dh(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return os(r,o,s),hi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Er.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Qo[s.type],o=Gs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Yn(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Qo[s.type],l=Gs[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0;let y,m;if(p&&p!==h){const g=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let D=t.cache.get(S);D||(y=new l(o,g*p,s.count*p/u),D=new gm(y,p/u),t.cache.add(S,D)),m=new mc(D,c,f%p/u,x)}else o===null?y=new l(s.count*c):y=new l(o,f,s.count*c),m=new Yn(y,c,x);if(s.sparse!==void 0){const g=Qo.SCALAR,S=Gs[s.sparse.indices.componentType],D=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,L=new S(a[1],D,s.sparse.count*g),E=new l(a[2],T,s.sparse.count*c);o!==null&&(m=new Yn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,A=L.length;v<A;v++){const B=L[v];if(m.setX(B,E[v*c]),c>=2&&m.setY(B,E[v*c+1]),c>=3&&m.setZ(B,E[v*c+2]),c>=4&&m.setW(B,E[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Pu[f.magFilter]||bn,u.minFilter=Pu[f.minFilter]||gi,u.wrapS=Iu[f.wrapS]||qs,u.wrapT=Iu[f.wrapT]||qs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==bn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,x){t.parse(f,p,x)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,x){let y=p;t.isImageBitmapLoader===!0&&(y=function(m){const g=new xn(m);g.needsUpdate=!0,p(g)}),t.load(Er.resolveURL(f,r.path),y,void 0,x)})})}const h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),hi(f,a),f.userData.mimeType=a.mimeType||HM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new yh,_i.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new vc,_i.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Sc}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[St.KHR_MATERIALS_UNLIT]){const h=s[St.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new it(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],$n),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Sn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pi);const u=r.alphaMode||el.OPAQUE;if(u===el.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===el.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ks&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ft(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ks&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ks){const h=r.emissiveFactor;o.emissive=new it().setRGB(h[0],h[1],h[2],$n)}return r.emissiveTexture!==void 0&&a!==ks&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Sn)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),hi(h,r),t.associations.set(h,{materials:e}),r.extensions&&os(s,h,r),h})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Du(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=$M(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[St.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Du(new vn,l,t),l.mode===qn.TRIANGLE_STRIP?f=f.then(p=>Ru(p,ch)):l.mode===qn.TRIANGLE_FAN&&(f=f.then(p=>Ru(p,Vl))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?kM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,x=u.length;p<x;p++){const y=u[p],m=a[p];let g;const S=l[p];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0){const D=r.isSkinnedMesh===!0,T=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");D&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=D&&T?new Sm(y,S):new ii(y,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===qn.LINES)g=new Mh(y,S);else if(m.mode===qn.LINE_STRIP)g=new Mc(y,S);else if(m.mode===qn.LINE_LOOP)g=new Am(y,S);else if(m.mode===qn.POINTS)g=new Rm(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&zM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),hi(g,r),m.extensions&&os(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,x=h.length;p<x;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&os(s,h[0],r),h[0];const f=new cs;r.extensions&&os(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=h.length;p<x;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bn(Zp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ec(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const f=new pt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _c(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const p=s.channels[h],x=s.samplers[p.sampler],y=p.target,m=y.node,g=s.parameters!==void 0?s.parameters[x.input]:x.input,S=s.parameters!==void 0?s.parameters[x.output]:x.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",S)),l.push(x),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],p=h[1],x=h[2],y=h[3],m=h[4],g=[];for(let D=0,T=f.length;D<T;D++){const L=f[D],E=p[D],v=x[D],A=y[D],B=m[D];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();const U=n._createAnimationTracks(L,E,v,A,B);if(U)for(let $=0;$<U.length;$++)g.push(U[$])}const S=new Wm(r,void 0,g);return hi(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,GM)});for(let p=0,x=h.length;p<x;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,x=h[0];u.pivot=new q().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new vh:l.length>1?u=new cs:l.length===1?u=l[0]:u=new Kt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),hi(u,r),r.extensions&&os(n,u,r),r.matrix!==void 0){const h=new pt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new cs;n.name&&(r.name=s.createUniqueName(n.name)),hi(r,n),n.extensions&&os(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const f=c[u];f.parent!==null?r.add(qh(f)):r.add(f)}const l=u=>{const h=new Map;for(const[f,p]of s.associations)(f instanceof _i||f instanceof xn)&&h.set(f,p);return u.traverse(f=>{const p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Gi[r.path]===Gi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Gi[r.path]){case Gi.weights:u=Dr;break;case Gi.rotation:u=Nr;break;case Gi.translation:case Gi.scale:u=Za;break;default:switch(n.itemSize){case 1:u=Dr;break;case 2:case 3:default:u=Za;break}break}const h=s.interpolation!==void 0?OM[s.interpolation]:Cr,f=this._getArrayFromAccessor(n);for(let p=0,x=c.length;p<x;p++){const y=new u(c[p]+"."+Gi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Nr?UM:Yh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function WM(i,e,t){const n=e.attributes,s=new si;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new q(c[0],c[1],c[2]),new q(l[0],l[1],l[2])),o.normalized){const u=Jl(Gs[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new q,c=new q;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){const y=Jl(Gs[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new yi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Du(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Zl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Et.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),hi(i,e),WM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?BM(i,e.targets,t):i})}const qM=[["","Manequim (rápido)"],["f","Mulher"],["m","Homem"]],XM=[["long01","Comprido"],["culturalibre_hair_01","Comprido liso"],["ponytail01","Rabo-de-cavalo"],["rehmanpolanski_hair_bun_brown","Carrapito"],["braid01","Trança"],["elvs_double_mh_braid","Duas tranças"],["bob01","Bob"],["toigo_blunt_bob_with_bangs","Bob com franja"],["short03","Curto (pixie)"],["short02","Curto"],["culturalibre_hair_05","Curto despenteado"],["culturalibre_hair_02","Curto puxado para trás"],["afro01","Afro"],["none","Sem cabelo"]],KM=[["#2a1d15","Castanho escuro"],["#5b3a22","Castanho"],["#0f0c0b","Preto"],["#9c7446","Loiro escuro"],["#d6b47a","Loiro"],["#8a3a1c","Ruivo"],["#8f8b86","Grisalho"],["#e6e1d8","Branco"]],YM=[["clara","Clara"],["media","Média"],["morena","Morena"],["escura","Escura"],["asiatica","Asiática"]],ZM=[["casual","Casual"],["elegante","Elegante"],["desporto","Desporto"],["vestido","Vestido (mulher)"]],Nu={f:{casual:"female_casualsuit01",elegante:"female_elegantsuit01",desporto:"female_sportsuit01",vestido:"toigo_halter_dress_midi"},m:{casual:"male_casualsuit02",elegante:"male_elegantsuit01",desporto:"male_casualsuit04",vestido:"male_casualsuit02"}},Fu={clara:["caucasian",""],media:["caucasian","#e3b993"],morena:["caucasian","#b98660"],escura:["african",""],asiatica:["asian",""]},JM={caucasian:{caucasian:1,african:0,asian:0},african:{caucasian:0,african:1,asian:0},asian:{caucasian:0,african:0,asian:1}},jM=i=>i!=null&&i.k?[i.k,i.age||30,i.skin||"clara",i.hair||"",i.hc||"",i.out||"casual"].join("|"):"",Uu=i=>({k:i,age:30,skin:"clara",hair:i==="f"?"long01":"short02",hc:"#2a1d15",out:"casual"});function QM(i){const e=Math.max(1,Math.min(90,+i.age||30)),t=e<30?"young":e<55?"middleage":"old",[n,s]=Fu[i.skin]||Fu.clara,r=i.k==="f"?"female":"male";return{name:"pessoa",gender:i.k==="f"?0:1,...JM[n],skin:`${t}_${n}_${r}`,...s?{skinTint:s}:{},hair:i.hair||(i.k==="f"?"long01":"short02"),hairTint:i.hc||"#2a1d15",hairColor:i.hc||"#2a1d15",outfit:(Nu[i.k]||Nu.f)[i.out||"casual"],shoes:"shoes01",eyes:"brown",detail:"medium",facialHair:"none",makeup:0,faceShapes:!1,speechShapes:!1,animations:!1,restPose:"A"}}const ey="portal-pessoas3d",Zh=()=>new Promise(i=>{try{const e=indexedDB.open(ey,1);e.onupgradeneeded=()=>e.result.createObjectStore("glb"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function ty(i){const e=await Zh();return e?new Promise(t=>{try{const n=e.transaction("glb").objectStore("glb").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)}catch{t(null)}}):null}async function ny(i,e){const t=await Zh();if(t)try{t.transaction("glb","readwrite").objectStore("glb").put(e,i)}catch{}}const iy="ara3d-0.30",pr=new Map,sy=()=>{try{return localStorage.getItem("ara3d-assets")||void 0}catch{return}};async function ry(i){const e=await new uM().parseAsync(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength),""),t=new si().setFromObject(e.scene);return{scene:e.scene,height:t.max.y-t.min.y}}function Yy(i,e){const t=`${iy}|${jM(i)}`;return pr.has(t)||(pr.set(t,(async()=>{var o;const n=await ty(t);if(n)try{return await ry(n)}catch{}const{createCharacter:s}=await Ds(async()=>{const{createCharacter:c}=await import("./index-3UqlU3GI.js");return{createCharacter:c}},__vite__mapDeps([0,1,2,3,4,5,6,7])),r=await s(QM(i),{animations:"none",detail:"medium",assetsUrl:sy(),onProgress:e});(o=r.glb)!=null&&o.length&&ny(t,r.glb);const a=new si().setFromObject(r.scene);return{scene:r.scene,height:r.height||a.max.y-a.min.y}})()),pr.get(t).catch(()=>pr.delete(t))),pr.get(t).then(({scene:n,height:s})=>{const r=qh(n);return r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)}),{scene:r,height:s}})}const Ba=i=>i*Math.PI/180,Fr=(i,e,t)=>Math.max(e,Math.min(t,i)),Vs=1.6,Jh=269,jh=.3,Ou={parede:2.6,porta:2.1,janela:2.6},Ca=[.75,2.15],ay=[["aputure storm 700x",168e3,35],["aputure storm 400x",45800,35],["aputure storm 80c",17500,35],["aputure ls 600d pro",76500,55],["aputure ls 600d",76500,55],["aputure ls 600x pro",50500,55],["aputure ls 300x",15300,55],["nanlite forza 150b",21e3,55],["nanlite forza 150",25400,55],["arri skypanel s60-c",11100,105],["arri 650 plus fresnel",10750,54],["arri 300 plus fresnel",4500,55],["arri 150 fresnel",1500,44]],oy=i=>String(i||"").toLowerCase().replace(/\s+/g," ").trim();function ly(i){if(!i)return null;const e=` ${oy(`${i.brand||""} ${i.name||""}`)} `;return ay.find(([t])=>e.includes(` ${t} `))||null}const cy={"COB / LED pontual":{day:110,bicolor:75,rgb:65,tungsten:75},Fresnel:{tungsten:17,day:50,bicolor:45,rgb:45},HMI:50,"Painel LED":25,Softlight:10,"Tubo LED":10,Prático:6,Tungsténio:20},dy={"COB / LED pontual":55,Fresnel:45,HMI:50,Tungsténio:60},uy=i=>{const e=cy[i.type];return e==null?30:typeof e=="number"?e:e[i.color]||e.day};function jl(i,e=(i==null?void 0:i.specs)||{}){if(+e.lux1m>0)return{cd:+e.lux1m,beam:+e.beam||50,from:"ficha"};const t=ly(i);if(t)return{cd:t[1],beam:t[2],from:"ficha"};const n=+e.beam||50,s=dy[e.type],r=s?Fr(Math.pow(s/n,1.1),.3,8):1;return{cd:(+e.watts||150)*uy(e)*r,beam:n,from:"estimado"}}const hy=i=>i>=300?0:i>=170?.4:Math.log(.5)/Math.log(Math.cos(Ba(Math.min(i,169)/2))),fy={"Full CTO":.63,"3/4 CTO":.7,"1/2 CTO":.8,"1/4 CTO":.89,"1/8 CTO":.94,"Full CTB":.36,"1/2 CTB":.6,"1/4 CTB":.8,"1/8 CTB":.9,"Plus Green":.9,"Minus Green":.85},py={"COB / LED pontual":.03,Fresnel:.03,HMI:.05,Tungsténio:.03,"Painel LED":.2,Softlight:.5,Prático:.01};function my(i,{info:e,G:t}){var c;const n=[],s=[],r=[];for(const l of i){const u=Ba(l.rot||0),h=Math.cos(u),f=Math.sin(u);if(!l.off){if(l.kind==="light"){const p=e(l),x=p.s||{},y=jl(p.g,x),m=Ki(p.mod),g=Ki(p.acc),S=y.cd*Math.min(1,Math.pow(y.beam/55,1.1)),D=Hu(p.g);let T=D&&!m?wf(D,y,rl(l,D,y.beam)):y.cd,L=x.type==="Tubo LED"?(+x.length_m||1.2)*.04:py[x.type]||.05,E=x.type==="Tubo LED"?{w:+x.length_m||1.2,h:.04}:x.type==="Painel LED"?{w:.65,h:.3}:x.type==="Softlight"?{w:1.2,h:.4}:{w:.18,h:.18,circ:!0};m&&(m.kind==="fresnel"?T=y.cd*2**Af(m,rl(l,m,25)):T=(m.diffusing?S:y.cd)*2**m.stops,m.diffusing?(L=m.round?Math.PI*(m.w/2)**2:m.w*m.h,E={w:m.w,h:m.h,circ:m.round,sphere:m.kind==="lantern"}):(L=Math.max(.02,Math.PI*(m.w/2)**2),E={w:m.w,h:m.w,circ:!0})),g&&(T*=2**g.stops);const v=l.diff&&Os(l.diff);v&&(T*=v.T,v.d>=.5&&L<.25&&(L=.25,E={w:.5,h:.5})),T*=(fy[l.gel]??1)*p.level;const A=Ba(+l.tilt||0),B=Math.cos(A);n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:l.height==null||l.height===""?2.2:+l.height,d:[h*B,f*B,Math.sin(A)],I:T,n:hy(p.beam),tube:x.type==="Tubo LED"&&!m,axis:[-f,h,0],area:L,cap:L>=.15,from:D!=null&&D.cdS&&!m?"ficha":y.from,shape:E,cct:p.k||5600,rgb:x.color==="rgb"&&l.rgb?l.rgb:null,mod:(m==null?void 0:m.kind)||null,acc:(g==null?void 0:g.kind)||null,beam:p.beam})}if(l.kind==="natural"){const p=Fr(l.intensity==null||l.intensity===""?100:+l.intensity,0,100)/100;if(l.type==="sol"){const x=Ba(l.elev==null||l.elev===""?35:+l.elev);n.push({id:l.id,kind:"sun",indoor:!!l.indoor,E:(+l.lux>0?+l.lux:1e5)*p,r:[h*Math.cos(x),f*Math.cos(x),-Math.sin(x)],cct:+l.cct||5600})}else l.type==="janela"?n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:1.5,d:[h,f,0],I:4e3*p*1.96,n:1,area:1.96,cap:!0,from:"estimado",shape:{w:1.4,h:1.4},cct:+l.cct||6e3,window:!0}):n.push({id:l.id,kind:"sky",x:l.x,y:l.y,E:1e4*p,cct:+l.cct||7e3})}if(l.kind==="mod"){const p=t(l.gear_id),x=Ki(p)||{kind:"frame",w:1.2,h:1.2},y=x.w,m=x.h,g=l.fabric??((c=p==null?void 0:p.specs)==null?void 0:c.fabric)??"",S=T=>s.push({id:l.id,type:"seg",x:l.x,y:l.y,ux:-f,uy:h,half:y/2,z0:Math.max(.2,Vs-m/2),z1:Vs+m/2,t:T}),D=(T,L)=>r.push({id:l.id,kind:T,x:l.x,y:l.y,z:Vs,nrm:[h,f,0],A:y*m,w:y,h:m,...L});if(x.kind==="bounce"||/ultrabounce/i.test(g)){const T=Kc[g]||Kc.Branco;S(.05),D("bounce",{rho:T[0],tint:T[1]||null})}else if(x.kind==="flag"||/negativo|duvetyne/i.test(g))S(.02);else{const T=Os(g||(x.kind==="net"?"Single Net":""));if(!T)continue;S(T.T*(1-T.d)+1e-4),T.d>0&&D("frame",{T:T.T*T.d})}}l.kind==="set"&&Ou[l.piece]&&s.push({id:l.id,type:"rect",piece:l.piece,x:l.x,y:l.y,c:h,s:f,hw:(+l.w||1)/2,hh:(+l.h||.2)/2,zTop:Ou[l.piece],t:l.piece==="janela"?.85:0})}}const a=[];for(const l of s.filter(u=>u.piece==="janela")){const u=s.find(f=>f.piece==="parede"&&Math.abs(f.c*l.s-f.s*l.c)<.17&&Math.abs(-(l.x-f.x)*f.s+(l.y-f.y)*f.c)<Math.max(.3,f.hh+l.hh)&&Math.abs((l.x-f.x)*f.c+(l.y-f.y)*f.s)<f.hw+.05),h={x:l.x,y:l.y,c:l.c,s:l.s,half:l.hw,z0:Ca[0],z1:Ca[1],t:.85};a.push(h),u&&((u.holes||(u.holes=[])).push({u:(l.x-u.x)*u.c+(l.y-u.y)*u.s,half:l.hw,z0:Ca[0],z1:Ca[1],t:.85}),l.merged=!0)}const o={src:n,occ:s.filter(l=>!l.merged),bounces:r,openings:a};for(const l of r){const u=[1,-1].map(h=>Qh(o,l,null,{skip:l.id,surface:[l.nrm[0]*h,l.nrm[1]*h,0]}).E);l.E=u,l.L=l.kind==="bounce"?[l.rho*u[0]/Math.PI,l.rho*u[1]/Math.PI]:[l.T*u[1]/Math.PI,l.T*u[0]/Math.PI]}return o}function gy(i,e,t,n,s,r,a){const o=(g,S)=>{const D=g-i.x,T=S-i.y;return[D*i.c+T*i.s,-D*i.s+T*i.c]},[c,l]=o(e,t),[u,h]=o(s,r),f=u-c,p=h-l;let x=0,y=1;for(const[g,S]of[[-f,c+i.hw],[f,i.hw-c],[-p,l+i.hh],[p,i.hh-l]]){if(g===0){if(S<0)return-1;continue}const D=S/g;if(g<0){if(D>y)return-1;D>x&&(x=D)}else{if(D<x)return-1;D<y&&(y=D)}}const m=(x+y)/2;return n+(a-n)*m>=i.zTop?-1:(i._u=c+f*m,i._z=n+(a-n)*m,m)}function _y(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=i.c,u=i.s,h=o*u-c*l;if(Math.abs(h)<1e-9)return!1;const f=i.x-e,p=i.y-t,x=(f*u-p*l)/h,y=(f*c-p*o)/h;if(x<=0||x>=1||Math.abs(y)>i.half)return!1;const m=n+(a-n)*x;return m>=i.z0&&m<=i.z1}function xy(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=o*i.uy-c*i.ux;if(Math.abs(l)<1e-9)return-1;const u=i.x-e,h=i.y-t,f=(u*i.uy-h*i.ux)/l,p=(u*c-h*o)/l;if(f<=0||f>=1||Math.abs(p)>i.half)return-1;const x=n+(a-n)*f;return x>=i.z0&&x<=i.z1?f:-1}function za(i,e,t,n,s,r,a,o){var u;const c=Math.hypot(s-e,r-t,a-n)||1;let l=1;for(const h of i.occ){if(h.id===o)continue;const f=h.type==="rect"?gy(h,e,t,n,s,r,a):xy(h,e,t,n,s,r,a);if(f>0&&f*c>.2){const p=(u=h.holes)==null?void 0:u.find(x=>Math.abs(h._u-x.u)<=x.half&&h._z>=x.z0&&h._z<=x.z1);if(l*=p?p.t:h.t,l<.005)return 0}}return l}function Qh(i,e,t,{skip:n,surface:s}={}){const r=[];let a=0;const o=(c,l,u)=>{if(!(l>0))return;let h=1;if(s){if(h=u[0]*s[0]+u[1]*s[1]+u[2]*s[2],h<=0)return}else t&&(h=(1+u[0]*t[0]+u[1]*t[1]+u[2]*t[2])/2);const f=l*h;f<1e-6||(a+=f,r.push({id:c,E:f}))};for(const c of i.src){if(c.id===n)continue;if(c.kind==="sun"){const g=[-c.r[0],-c.r[1],-c.r[2]];let S=za(i,e.x,e.y,e.z,e.x+g[0]*60,e.y+g[1]*60,e.z+g[2]*60,n);S&&c.indoor&&!(i.openings||[]).some(D=>_y(D,e.x,e.y,e.z,e.x+g[0]*60,e.y+g[1]*60,e.z+g[2]*60))&&(S=0),o(c.id,c.E*S,g);continue}if(c.kind==="sky"){const g=c.x-e.x,S=c.y-e.y,D=1.2,T=Math.hypot(g,S,D)||1,L=za(i,e.x,e.y,e.z,c.x,c.y,e.z,n);o(c.id,c.E*Math.max(.15,L),[g/T,S/T,D/T]);continue}const l=e.x-c.x,u=e.y-c.y,h=e.z-c.z,f=Math.hypot(l,u,h)||1e-6,p=[l/f,u/f,h/f];let x;if(c.tube){const g=p[0]*c.axis[0]+p[1]*c.axis[1];x=c.I*Math.sqrt(Math.max(0,1-g*g))}else if(c.n===0)x=c.I;else{const g=p[0]*c.d[0]+p[1]*c.d[1]+p[2]*c.d[2];x=g>0?c.I*Math.pow(g,c.n):0}if(!(x>0))continue;let y=x/Math.max(f,jh)**2;if(c.cap&&(y=Math.min(y,.9*Math.PI*(c.I/c.area))),y<1e-4)continue;const m=za(i,c.x,c.y,c.z,e.x,e.y,e.z,n);m&&o(c.id,y*m,[-p[0],-p[1],-p[2]])}return{E:a,parts:r}}function ef(i,e,t=null){const n=Qh(i,e,t);for(const s of i.bounces){const r=e.x-s.x,a=e.y-s.y,o=e.z-s.z,c=Math.hypot(r,a,o)||1e-6,l=(r*s.nrm[0]+a*s.nrm[1])/c,u=l>=0?0:1,h=s.L[u],f=Math.abs(l);if(!(h>0)||f<.001)continue;let p=Math.min(h*s.A*f/Math.max(c,jh)**2,.9*Math.PI*h);const x=za(i,s.x,s.y,s.z,e.x,e.y,e.z,s.id);if(p*=x,!(p>1e-4))continue;const y=[-r/c,-a/c,-o/c],m=t?p*(1+y[0]*t[0]+y[1]*t[1]+y[2]*t[2])/2:p;m>1e-6&&(n.E+=m,n.parts.push({id:s.id,E:m}))}return n.parts.sort((s,r)=>r.E-s.E),n}function tf(i,e,t=1.5){if(!e)return null;const n=e.x-i.x,s=e.y-i.y,r=t-i.z,a=Math.hypot(n,s,r);return a>.001?[n/a,s/a,r/a]:null}const vy={iso:800,fps:25,shutter:180,nd:0,t:2.8},nl=[1,1.1,1.3,1.4,1.6,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22],nf=i=>Fr(+i.shutter||180,1,360)/360/(+i.fps||25),Wi=(i,e)=>Jh*i*i/((+e.iso||800)*nf(e))*2**(+e.nd||0),My=(i,e)=>Math.sqrt(Math.max(0,i)/2**(+e.nd||0)*(+e.iso||800)*nf(e)/Jh),ku=[.5,.7,1,1.4,2,2.8,4,5.6,8,11,16,22,32,45,64],sf=i=>i===1?"⅓":i===2?"⅔":"";function Ps(i){if(!(i>0))return"—";const e=Math.round(2*Math.log2(i)*3),t=Math.floor(e/3),n=t+2;return n<0?"abaixo de T0.5":n>=ku.length?"acima de T64":`T${ku[n]}${e-t*3?" "+sf(e-t*3):""}`}function Ri(i){const e=Math.round(i*3);if(!e)return"0";const t=Math.abs(e),n=Math.floor(t/3);return`${e>0?"+":"−"}${n||""}${sf(t%3)}`}const _n=i=>(i>=1e5?`${Math.round(i/1e3)} mil`:i>=1e4?`${(Math.round(i/100)/10).toLocaleString("pt-PT")} mil`:i>=100?Math.round(i/10)*10:i>=10?Math.round(i):(Math.round(i*10)/10).toLocaleString("pt-PT"))+" lx";function yy(i,e,t,n){const s=i.src.find(p=>p.id===e);if(!s||s.kind!=="light")return null;const r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,c=Math.hypot(r,a,o)||1,l=[r/c,a/c,o/c];let u;if(s.tube){const p=l[0]*s.axis[0]+l[1]*s.axis[1];u=s.I*Math.sqrt(Math.max(0,1-p*p))}else if(s.n===0)u=s.I;else{const p=l[0]*s.d[0]+l[1]*s.d[1]+l[2]*s.d[2];u=p>0?s.I*Math.pow(p,s.n):0}const h=u/s.area,f=.18*Wi(+n.t||2.8,n)/Math.PI;return{L:h,stops:h>0?Math.log2(h/f):-1/0}}const Ql=[[-4,"#5B3FD0"],[-3,"#3A55E0"],[-2,"#2D8EE8"],[-1,"#2BB9C4"],[0,"#3FC46F"],[1,"#E3D33F"],[2,"#F2993A"],[3,"#E5484D"],[4,"#F4F1E8"]],Sy=Object.fromEntries(Ql.map(([i,e])=>[i,[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))]));function by(i,{x0:e,y0:t,x1:n,y1:s,cells:r=9e3,cam:a=null,camZ:o=1.5,Ereq:c}){const l=Math.max(1,(n-e)*(s-t)),u=Math.max(.08,Math.sqrt(l/r)),h=Math.max(2,Math.ceil((n-e)/u)+1),f=Math.max(2,Math.ceil((s-t)/u)+1),p=new Float32Array(h*f);for(let E=0;E<f;E++)for(let v=0;v<h;v++){const A={x:e+v*u,y:t+E*u,z:Vs};p[E*h+v]=Math.log2(Math.max(.001,ef(i,A,tf(A,a,o)).E)/c)}const x=Fr(Math.floor(900/h),2,8),y=(h-1)*x,m=(f-1)*x,g=document.createElement("canvas");g.width=y,g.height=m;const S=g.getContext("2d"),D=S.createImageData(y,m),T=D.data,L=new Int8Array(y*m);for(let E=0;E<m;E++){const v=E/x,A=Math.min(f-2,Math.floor(v)),B=v-A;for(let U=0;U<y;U++){const $=U/x,G=Math.min(h-2,Math.floor($)),Q=$-G,O=p[A*h+G],se=p[A*h+G+1],H=p[(A+1)*h+G],J=p[(A+1)*h+G+1],fe=(O*(1-Q)+se*Q)*(1-B)+(H*(1-Q)+J*Q)*B;L[E*y+U]=fe<-4.5?-9:Fr(Math.round(fe),-4,4)}}for(let E=0;E<m;E++)for(let v=0;v<y;v++){const A=L[E*y+v],B=(E*y+v)*4;if(A===-9)continue;const U=v&&L[E*y+v-1]!==A||E&&L[(E-1)*y+v]!==A,[$,G,Q]=Sy[A],O=U?.55:1;T[B]=$*O,T[B+1]=G*O,T[B+2]=Q*O,T[B+3]=U?200:A===4?175:105}return S.putImageData(D,0,0),{url:g.toDataURL("image/png"),x:e,y:t,w:(h-1)*u,h:(f-1)*u}}const La=()=>Math.random().toString(36).slice(2,10),di=i=>i*Math.PI/180,Ci=(i,e,t)=>Math.max(e,Math.min(t,i)),il=i=>i.intensity==null||i.intensity===""?100:+i.intensity,ls={parede:["Parede",4,.15],porta:["Porta",.9,.1],janela:["Janela",1.2,.15],mesa:["Mesa",1.4,.8],sofa:["Sofá",2,.9],cama:["Cama",2,1.6],cadeira:["Cadeira",.5,.5],balcao:["Balcão",3,.7],carro:["Carro",4.5,1.8],barco:["Barco",4,1.5]},mr={"Super 35":24.89,"Full frame":36,"APS-C":23.5,"Micro 4/3":17.3,"65 mm":54.12},ja=[["","Sem gelatina",0,0],["Full CTO","Full CTO",159,0],["3/4 CTO","3/4 CTO",124,0],["1/2 CTO","1/2 CTO",81,0],["1/4 CTO","1/4 CTO",42,0],["1/8 CTO","1/8 CTO",20,0],["Full CTB","Full CTB",-131,0],["1/2 CTB","1/2 CTB",-68,0],["1/4 CTB","1/4 CTB",-30,0],["1/8 CTB","1/8 CTB",-12,0],["Plus Green","Plus Green",0,0],["Minus Green","Minus Green",0,0],["ND .3","ND 0.3 (−1 stop)",0,1],["ND .6","ND 0.6 (−2 stops)",0,2],["ND .9","ND 0.9 (−3 stops)",0,3]],Is={sol:"Sol",janela:"Luz de janela",ceu:"Céu / ambiente"},Bu=Gu,zu=Cf,sl=[["auto","Da luz chave"],["2700","2700K"],["3200","3200K"],["4300","4300K"],["5600","5600K"],["6500","6500K"]];function Pa(i){const e=Ci(i||5600,1e3,2e4)/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),s=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307;return`rgb(${[t,n,s].map(r=>Math.round(Ci(r,0,255))).join(",")})`}const Us=i=>ja.find(e=>e[0]===(i||""))||ja[0],rf=(i,e)=>{const t=Us(e)[2];return t?Math.round(1e6/(1e6/i+t)/50)*50:i};function Ey(i,e,t,n={}){var Wc,qc;const{characters:s=[],base:r=""}=n,a={items:[],...t.data||{}},o={sel:null,view:null,drag:null,anim:null,playing:!1,markFor:null,viewCam:null,lux:!1};try{o.layers=!!localStorage.getItem("portal-lm-layers")}catch{}let c=[],l=[],u=[],h=[];const f=d=>l.find(_=>_.id===d),p=d=>{const _=String(d??"").replace(",",".").match(/\d+(?:\.\d+)?/);if(!_)return null;let M=+_[0];return M>3&&(M/=100),M>=.5&&M<=2.5?M:null},x=d=>String(d||"").trim().toLowerCase(),y=d=>{var M,R,C;const _=d&&h.find(I=>x(I.name)===x(d));return _?p((C=(R=(M=_.info)==null?void 0:M.wardrobe)==null?void 0:R.measures)==null?void 0:C.altura):null},m=d=>+d.h>0?+d.h:y(d.name),g=d=>d.map(_=>_.kind==="person"?{..._,ph:m(_)||void 0}:_),S=d=>`${d.toLocaleString("pt-PT",{minimumFractionDigits:2,maximumFractionDigits:2})} m`;Rf().then(()=>{$e&&Rt()});let D;const T=bf({id:t.id,at:t.updated_at||null,get:()=>a,redraw:()=>Mt(),root:i}),L=()=>{clearTimeout(D),D=setTimeout(()=>T.write(),500),vf()},E=d=>c.find(_=>_.id===d),v=Tf({get:()=>a.items,set:d=>{a.items=d,a.items.some(_=>_.id===o.sel)||(o.sel=null)},after:()=>{Mt(),L()},notify:d=>yn(d)});a.limit==null&&(a.limit=!0);const A=()=>{var d,_;return((_=(d=a.versions)==null?void 0:d.find(M=>M.id===a.vid))==null?void 0:_.name)||"Versão 1"},B=[["light","Luzes",Xt.bulb],["camera","Câmaras",Xt.camera],["mod","Modificadores",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" stroke-dasharray="2 2"/></svg>'],["stand","Tripés",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M12 11l-7 10M12 11l7 10M12 11v10"/><circle cx="12" cy="4" r="1.5"/></svg>']],U=[["person","Pessoa",Xt.team],["natural","Luz natural",'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>'],["set","Décor",Xt.home]];i.innerHTML=`
    <div class="lm lm-full">
      <div class="lm-canvas" tabindex="0" aria-label="Mapa de luz"><svg data-svg xmlns="http://www.w3.org/2000/svg"></svg><div class="lm-3dmap" data-m3 hidden></div><div class="lm-scale"><i></i><span>1 m</span></div><div class="lm-hint" data-hint></div></div>
      <div class="lm-actions">
        ${a.shot_id||a.location_id?'<span class="lm-links" data-links></span>':""}
        <label class="lm-limit" title="Ligado: só o que está na lista de equipamento. Desligado: também o catálogo geral, e o que juntares entra sozinho na lista."><input type="checkbox" data-limit ${a.limit?"checked":""}><span class="lm-sw"></span><span data-limitlabel>${a.limit?"Só a lista de equipamento":"Lista + catálogo geral"}</span></label>
        <button type="button" class="lm-ab" data-undo title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button type="button" class="lm-ab${o.lux?" on":""}" data-lux aria-pressed="${o.lux}" title="Lux na cara de cada pessoa, diafragma e mapa de calor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="M12 9v3M4 20h16"/></svg><span class="lm-abl">Lux</span></button>
        <button type="button" class="lm-ab" data-map3d aria-pressed="false" title="Ver e mexer no mapa em 3D (subir, descer, rodar e apontar as luzes)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span class="lm-abl">3D</span></button>
        <button type="button" class="lm-ab${(Wc=a.sun)!=null&&Wc.lat?" has":""}" data-sunb aria-pressed="false" title="Onde e quando: o sol no décor à hora de filmar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span class="lm-abl">Sol</span></button>
        <button type="button" class="lm-ab" data-fit title="Ver tudo">${Xt.fit}</button>
        <button type="button" class="lm-ab" data-png title="Exportar imagem">PNG</button>
        <button type="button" class="lm-ab primary" data-pdf>${Xt.open} PDF</button>
        ${n.onOptions?`<button type="button" class="lm-ab" data-opt title="Opções" aria-label="Opções">${Xt.dots}</button>`:""}
      </div>
      <div class="pv-tools lm-tools" role="toolbar" aria-label="Juntar ao mapa">
        ${B.map(([d,_,M])=>`<button type="button" data-tool="${d}" title="${_}" aria-haspopup="dialog">${M}<span>${_}</span></button>`).join("")}
        <hr>
        ${U.map(([d,_,M])=>`<button type="button" data-tool="${d}" title="${_}" aria-haspopup="dialog">${M}<span>${_}</span></button>`).join("")}
        <hr>
        <button type="button" data-layers-t title="Camadas: ligar e desligar luzes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Camadas</span></button>
        <button type="button" data-drawer-t title="Legenda, consumo e material">${Xt.list}<span>Legenda</span></button>
        <hr>
        <button type="button" class="lm-versb" data-versb title="Versões deste mapa (sol, nublado…)"><b data-vname>${xe(A())}</b> ▾</button>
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
    </div>`;const $=i.querySelector("[data-svg]"),G=i.querySelector(".lm-canvas"),Q=()=>{const d=new Map,_=new Set,M=R=>R&&d.set(R,(d.get(R)||0)+1);return a.items.forEach(R=>{if(R.kind==="camera"&&R.shot_id){[R.gear_id,R.lens_id,R.stand_id].forEach(C=>{C&&!_.has(C)&&(_.add(C),M(C))});return}[R.gear_id,R.lens_id,R.mod_id,R.acc_id,R.stand_id].forEach(M)}),d},O=d=>{const _=E(d.gear_id),M=(_==null?void 0:_.specs)||{},R=M.cct?Ci(+d.cct||M.cct[1],M.cct[0],M.cct[1]):+d.cct||+d.temp||5600,C=rf(R,d.gel),I=E(d.mod_id),P=E(d.acc_id),N=Ki(I),W=Ki(P),j=Hu(_);let _e=Lf(_?jl(_,M).beam:+d.beam||50,N,W,d,j);M.type==="Prático"&&!N&&(_e=360);const te=Us(d.gel)[3],ae=Ci(il(d),0,100)/100/Math.pow(2,te),ie=+M.watts||0,ve=d.off?0:ie*(["HMI"].includes(M.type)?1:Math.max(.08,Ci(il(d),0,100)/100)),ue=M.color==="rgb"&&d.rgb?d.rgb:Pa(C);return{g:_,s:M,cct:R,k:C,beam:_e,level:ae,watts:ie,draw:ve,color:ue,mod:I,acc:P,m:N,ma:W,F:j}},se=(d,_,M)=>_==="acc_id"?If(E(d.gear_id),E(d.mod_id),M,c):Df(E(d.gear_id),M,c),H=()=>{let d=0,_=0,M=0;const R={};return a.items.forEach(C=>{var I;C.kind==="light"&&(R[C.id]="L"+ ++d),C.kind==="camera"&&(R[C.id]=C.shot_id&&((I=f(C.shot_id))==null?void 0:I.code)||C.code||"C"+ ++_),C.kind==="natural"&&(R[C.id]="N"+ ++M)}),R},J=()=>a.items.find(d=>d.kind==="camera"&&d.id===o.viewCam)||a.items.find(d=>d.kind==="camera"&&d.id===o.sel)||a.items.find(d=>d.kind==="camera")||null,fe=(d=J())=>({...vy,wb:5600,...a.expo||{},...(d==null?void 0:d.expo)||{}}),K=(d,_,M)=>{if(d){const R=a.items.find(C=>C.id===d.id)||d;R.expo={...R.expo||{},[_]:M}}else a.expo={...a.expo||{},[_]:M}};let re=null,le=null,we="",ze=null;const ee=d=>d.height==null||d.height===""?1.5:+d.height,Le=d=>d.ph?Math.round(d.ph*.93*100)/100:Vs,Ne=d=>d.find(_=>_.kind==="camera"&&_.id===o.viewCam)||d.find(_=>_.kind==="camera"&&_.id===o.sel)||d.find(_=>_.kind==="camera")||null,Ve=d=>my(d,{info:O,G:E});function Ae(d,_,M){const R={x:d.x,y:d.y,z:Le(d)},C=fe(M?a.items.find(W=>W.id===M.id)||M:null),I=ef(_,R,M?tf(R,M,ee(M)):null),P=I.parts[0],N=I.E-((P==null?void 0:P.E)||0);return{E:I.E,parts:I.parts,N:My(I.E,C),rel:I.E>0?Math.log2(I.E/Wi(+C.t,C)):-1/0,key:P,ratio:P&&N>P.E*.02?I.E/N:null}}const et=d=>d>=-4.5?Ql.find(([_])=>_===Math.max(-4,Math.min(4,Math.round(d))))[1]:"#8A8A99",It=(d,_=H())=>{var R;const M=a.items.find(C=>C.id===d);return M?M.kind==="mod"?((R=E(M.gear_id))==null?void 0:R.name)||"Rebatedor":`${_[d]||""}${M.kind==="natural"?` ${Is[M.type]||""}`:""}`.trim():"?"},He=d=>(d>=10?Math.round(d):Math.round(d*10)/10).toLocaleString("pt-PT");function Ye(){let d=1/0,_=1/0,M=-1/0,R=-1/0;if(a.items.forEach(W=>[W,...W.path||[]].forEach(j=>{d=Math.min(d,j.x),_=Math.min(_,j.y),M=Math.max(M,j.x),R=Math.max(R,j.y)})),!Number.isFinite(d))return null;const C=(d+M)/2,I=(_+R)/2,P=Math.min(30,(M-d)/2+3),N=Math.min(30,(R-_)/2+3);return{x0:C-P,y0:I-N,x1:C+P,y1:I+N}}const lt=[[0,"Sem"],[1,"0.3"],[2,"0.6"],[3,"0.9"],[4,"1.2"],[5,"1.5"],[6,"1.8"],[7,"2.1"]];let nt=(()=>{try{return matchMedia("(max-width: 700px)").matches}catch{return!1}})();function Gt(d){const _=i.querySelector("[data-luxp]");if(_.hidden=!o.lux,!o.lux){_.innerHTML="";return}const M=fe();if(d||!_.querySelector("[data-luxdyn]")){_.innerHTML=`<div class="lm-lux-h" data-luxmin role="button" tabindex="0" title="Encolher / abrir"><b>Lux na cara</b><span data-luxwho></span><button type="button" class="lm-cv-x" data-luxx aria-label="Fechar o Lux" title="Fechar">${Xt.close}</button></div>
        <div class="lm-lux-f">
          <label>ISO<input data-ex="iso" type="number" min="25" max="25600" step="1" value="${M.iso}"></label>
          <label>fps<input data-ex="fps" type="number" min="1" max="240" step="any" value="${M.fps}"></label>
          <label>Obturador<input data-ex="shutter" type="number" min="1" max="360" step="0.5" value="${M.shutter}"></label>
          <label title="ND na câmara (filtro na matte box ou interno)">ND<select data-ex="nd">${lt.map(([j,_e])=>`<option value="${j}" ${j===+M.nd?"selected":""}>${_e}</option>`).join("")}</select></label>
          <label title="O diafragma a que queres filmar: o mapa de calor mostra os stops acima e abaixo dele">Diafragma<select data-ex="t">${nl.map(j=>`<option value="${j}" ${j===+M.t?"selected":""}>T${j}</option>`).join("")}</select></label>
          <label title="Balanço de brancos da câmara">Balanço<select data-ex="wb">${sl.map(([j,_e])=>`<option value="${j}" ${String(j)===String(M.wb)?"selected":""}>${_e}</option>`).join("")}</select></label>
        </div><p class="lm-lux-cam" data-luxcam></p><div data-luxdyn></div>
        <p class="lm-lux-n">Aproximado: fichas técnicas ou estimativa pelo consumo. Confirma com o fotómetro.</p>`,_.querySelectorAll("[data-ex]").forEach(j=>{j.addEventListener("focus",()=>v.push("exposição"),{once:!0}),j.addEventListener(j.tagName==="SELECT"?"change":"input",()=>{const _e=j.dataset.ex,te=_e==="wb"&&j.value==="auto"?"auto":Number(j.value);_e!=="wb"&&!(te>0)&&_e!=="nd"||(K(J(),_e,te),en(),Zt(),L())})}),_.querySelector("[data-luxx]").onclick=j=>{j.stopPropagation(),ut(!1)};const W=()=>{nt=!nt,Gt()};_.querySelector("[data-luxmin]").onclick=W,_.querySelector("[data-luxmin]").onkeydown=j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),W())}}_.classList.toggle("min",nt),_.querySelectorAll("[data-ex]").forEach(W=>{document.activeElement!==W&&(W.value=String(M[W.dataset.ex]??""))});const R=Hn(),C=Ne(R),I=H(),P=Wi(+M.t,M);_.querySelector("[data-luxcam]").textContent=C?`Exposição da câmara ${I[C.id]||""} (cada câmara tem a sua)`:"Exposição de referência do mapa",_.querySelector("[data-luxwho]").textContent=nt?`T${M.t} · ${_n(P)}`:`a ${Vs.toLocaleString("pt-PT")} m${C?`, virada para ${I[C.id]||"a câmara"}`:""}`;const N=+M.shutter/360/(+M.fps||25);_.querySelector("[data-luxdyn]").innerHTML=`<p class="lm-lux-req">Para <b>T${M.t}</b> a cara precisa de <b>${_n(P)}</b><small>1/${Math.round(1/N)} s${+M.nd?` · ND −${M.nd} stops`:""}</small></p>
      <div class="lm-lux-b">${Ql.map(([W,j])=>`<span title="${W?Ri(W)+" stop"+(Math.abs(W)>1?"s":""):"No diafragma"}"><i style="background:${j}"></i><b>${W?Ri(W):"0"}</b><small>${_n(P*2**W).replace(" lx","")}</small></span>`).join("")}</div>`}const Ct=`portal-lm-view-${t.id}`,qt=(()=>{try{const d=JSON.parse(localStorage.getItem(Ct)||"null");return d&&[d.cx,d.cy,d.k].every(Number.isFinite)?d:null}catch{return null}})();let Dt=0,pn=(qt==null?void 0:qt.pose)||null;function Yt(){clearTimeout(Dt),Dt=setTimeout(()=>{const d=o.view;if(!d)return;const{w:_,h:M}=Fe();if(_){o.map3d&&(Pt!=null&&Pt.pose)&&(pn=Pt.pose()||pn);try{localStorage.setItem(Ct,JSON.stringify({cx:(_/2-d.x)/d.k,cy:(M/2-d.y)/d.k,k:d.k,m3:!!o.map3d,pose:pn,vc:o.viewCam||null,hu:!!o.hideUnder}))}catch{}}},300)}function In(){const d=qt,{w:_,h:M}=Fe();if(!d||!_){At();return}o.view={k:d.k,x:_/2-d.cx*d.k,y:M/2-d.cy*d.k},o.hideUnder=!!d.hu,d.vc&&!o.viewCam&&a.items.some(R=>R.id===d.vc&&R.kind==="camera")&&(o.viewCam=d.vc),Mt(),d.m3&&Hr(!0)}const Rn=Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Lisbon";let Qt=null,V=null,mn="",$t="";const vt=()=>!!(a.sun&&Number.isFinite(+a.sun.lat)),Ue=()=>{const d=a.sun,_=[d.date,d.lat,d.lng,d.tz].join("|");return(Qt==null?void 0:Qt.key)!==_&&(Qt={key:_,d:go(d.date,+d.lat,+d.lng,d.tz||Rn)}),Qt.d},Vt=()=>{const d=a.sun,_=Of(kf(d.date,d.time,d.tz||Rn),+d.lat,+d.lng);return{..._,lux:zf(_.el,d.sky),cct:Bf(_.el)}},je=()=>{const d=a.items.filter(M=>M.kind==="person"||M.kind==="camera"),_=d.length?d:a.items.filter(M=>M.kind!=="set");return _.length?{x:_.reduce((M,R)=>M+R.x,0)/_.length,y:_.reduce((M,R)=>M+R.y,0)/_.length}:{x:0,y:0}},tt=(d,_)=>{const M=di(d.rot||0),R=[-Math.sin(M),Math.cos(M)],C=(_.x-d.x)*R[0]+(_.y-d.y)*R[1]>=0?1:-1;return[R[0]*C,R[1]*C]};function F(){if(!vt()||a.sun.auto===!1)return;const d=Vt();let _=a.items.find(C=>C.kind==="natural"&&C.type==="sol"&&C.auto);_||(_={id:La(),kind:"natural",type:"sol",auto:!0,notes:""},a.items.push(_));const M=$f(d.az,+a.sun.north||0),R=je();Object.assign(_,{indoor:a.sun.ie==="int",rot:Math.round(M),elev:Math.max(1,Math.round(d.el)),cct:d.cct,lux:d.lux,intensity:d.el>0?100:0,x:Math.round((R.x-Math.cos(di(M))*6)*10)/10,y:Math.round((R.y-Math.sin(di(M))*6)*10)/10})}function b(){const d=a.sun;if(!vt()||!Zr[d.under]||o.hideUnder)return"";const _=[d.lat,d.lng,d.under,d.north,d.ox,d.oy,d.op].join("|");return _!==mn&&(mn=_,$t=`<g opacity="${d.op??.55}" transform="translate(${+d.ox||0} ${+d.oy||0}) rotate(${-(+d.north||0)})" pointer-events="none">${Hf(+d.lat,+d.lng,d.under).map(M=>`<image href="${xe(M.url)}" x="${M.x.toFixed(2)}" y="${M.y.toFixed(2)}" width="${(M.s+.02).toFixed(2)}" height="${(M.s+.02).toFixed(2)}" preserveAspectRatio="none"/>`).join("")}<circle r="0.25" fill="none" stroke="#ffd76a" stroke-width="0.06"/></g>`),$t}function Z(d){if(!vt()||a.sun.ie!=="int")return"";const _=Vt();if(_.el<=1)return"";const M=je(),R=+a.sun.north||0;return d.filter(C=>C.kind==="set"&&C.piece==="janela").map(C=>{const I=ed(C,tt(C,M),_.az,_.el,R);return I?`<polygon points="${I.map(P=>P.map(N=>N.toFixed(2)).join(",")).join(" ")}" fill="#ffd76a" fill-opacity="0.22" stroke="#ffd76a" stroke-opacity="0.5" stroke-width="0.02" pointer-events="none"/>`:""}).join("")}function Me(d=132){const _=a.sun,M=Ue(),R=Vt(),C=+_.north||0,I=d/2-14,P=d/2,N=(pe,Te)=>{const Je=di(xo(pe,C)),Nt=I*(1-Math.max(0,Te)/90);return[P+Math.cos(Je)*Nt,P+Math.sin(Je)*Nt]},W=M.path.filter(pe=>pe.el>-.5),j=W.map(pe=>N(pe.az,pe.el).map(Te=>Te.toFixed(1)).join(",")).join(" "),_e=W.filter(pe=>pe.m%120===0).map(pe=>{const[Te,Je]=N(pe.az,pe.el);return`<circle cx="${Te}" cy="${Je}" r="1.6" fill="#ffd76a"/><text x="${Te}" y="${Je-4}" font-size="8" text-anchor="middle" fill="#cfcab8">${pe.m/60}h</text>`}).join(""),te=di(xo(0,C)),ae=[[0,"N"],[90,"E"],[180,"S"],[270,"O"]].map(([pe,Te])=>{const Je=di(xo(pe,C));return`<text x="${P+Math.cos(Je)*(I+8)}" y="${P+Math.sin(Je)*(I+8)+3}" font-size="9" font-weight="${Te==="N"?800:600}" text-anchor="middle" fill="${Te==="N"?"#ff8a7a":"#9a978c"}">${Te}</text>`}).join(""),ie=Ne(a.items),ve=ie?(()=>{const pe=di(ie.rot||0);return`<line x1="${P}" y1="${P}" x2="${P+Math.cos(pe)*I*.95}" y2="${P+Math.sin(pe)*I*.95}" stroke="#8a95ff" stroke-width="2" stroke-linecap="round"/>`})():"",ue=R.el>-.5?(()=>{const[pe,Te]=N(R.az,R.el);return`<line x1="${P}" y1="${P}" x2="${pe}" y2="${Te}" stroke="#ffd76a" stroke-opacity="0.5"/><circle cx="${pe}" cy="${Te}" r="6" fill="#ffd76a" stroke="#101017" stroke-width="1.5"/>`})():"";return`<svg viewBox="0 0 ${d} ${d}" width="${d}" height="${d}" aria-hidden="true"><circle cx="${P}" cy="${P}" r="${I}" fill="rgba(16,16,23,.55)" stroke="rgba(244,241,232,.25)"/><circle cx="${P}" cy="${P}" r="${I*(1-30/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><circle cx="${P}" cy="${P}" r="${I*(1-60/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><line x1="${P}" y1="${P}" x2="${P+Math.cos(te)*I}" y2="${P+Math.sin(te)*I}" stroke="#ff8a7a" stroke-opacity="0.45"/>${ae}${j?`<polyline points="${j}" fill="none" stroke="#ffd76a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 2"/>`:""}${_e}${ve}${ue}</svg>`}function ge(){const d=i.querySelector("[data-sundial]");if(!d)return;const _=vt()&&!o.sunOpen&&!o.map3d;if(d.hidden=!_,!_)return;const M=Vt();d.innerHTML=`${Me()}<span>${xe(a.sun.time)} · ${M.el>0?`${mo(M.az)} ${Math.round(M.el)}°`:"sol posto"}${a.sun.ie==="int"?" · interior":""}</span>`;const R=i.querySelector("[data-undertog]");R&&(R.hidden=!(vt()&&Zr[a.sun.under]&&!o.map3d),R.classList.toggle("on",!o.hideUnder),R.textContent=o.hideUnder?"Mostrar o mapa por baixo":"Tirar o mapa por baixo")}const be=()=>{const d=a.sun,_=Ue(),M=Vt(),R=+d.north||0,C=H(),I=[];I.push(M.el>0?`<b>☀ ${xe(d.time)}</b> — vem de ${mo(M.az)} (${Math.round(M.az)}°), ${Math.round(M.el)}° de altura · ${_n(M.lux)} · ${M.cct}K`:`<b>${xe(d.time)}</b> — o sol está abaixo do horizonte (${Math.round(M.el)}°)`),_.polar?I.push(_.polar==="dia"?"Sol o dia todo.":"O sol não nasce neste dia."):I.push(`Nasce ${Yr(_.rise)} · põe-se ${Yr(_.set)} · mais alto às ${Yr(_.noon)} (${Math.round(_.maxEl)}°)`),(_.goldenPm||_.goldenAm)&&I.push(`Golden hour ${[_.goldenAm,_.goldenPm].filter(Boolean).join(" e ")} · blue hour ${[_.blueAm,_.bluePm].filter(Boolean).join(" e ")}`),a.items.filter(N=>N.kind==="camera").forEach(N=>{const W=Qc(N.rot||0,R);I.push(`<span class="lm-sun-cam">${xe(C[N.id]||"Câmara")}</span> aponta para ${mo(W)}: ${xe(Ff(M.az,M.el,W).txt)}`)}),d.ie==="int"&&!a.items.some(N=>N.kind==="set"&&N.piece==="janela")&&I.push("Interior sem janelas na planta: o sol não entra. Desenha as janelas (Décor → Janela).");const P=je();return d.ie==="int"&&a.items.filter(N=>N.kind==="set"&&N.piece==="janela").forEach((N,W)=>{const j=Uf(_,N,tt(N,P),R),_e=!!ed(N,tt(N,P),M.az,M.el,R);I.push(`Janela ${W+1}: ${j?`sol direto ${j}${_e?" · <b>agora entra</b>":""}`:"sem sol direto neste dia"}`)}),d.wx&&I.push(`Tempo previsto: ${xe(d.wx)}`),I.map(N=>`<p>${N}</p>`).join("")};async function Ie(){if(V)return V;const{data:d}=await Mn.from("locations").select("id, name, info").eq("project_id",e.id).order("name"),{placeAddr:_}=await Ds(async()=>{const{placeAddr:M}=await import("./studio-B1QW2NP2.js").then(R=>R.ac);return{placeAddr:M}},__vite__mapDeps([4,2,3,1,5]));return V=(d||[]).map(M=>{var R;return{id:M.id,name:M.name,geo:((R=M.info)==null?void 0:R.geo)||null,addr:_(e,M,d)}}),V}async function ce(){var N;const d=await Ie();let _=a.location_id||null,M="",R="";const C=a.shot_id||((N=a.items.find(W=>W.kind==="camera"&&W.shot_id))==null?void 0:N.shot_id);if(C){const{data:W}=await Mn.from("shots").select("scene_id").eq("id",C).maybeSingle();if(W!=null&&W.scene_id){const{data:j}=await Mn.from("scenes").select("location_id, time_of_day, int_ext").eq("id",W.scene_id).maybeSingle();j&&(_||(_=j.location_id),M=j.time_of_day||"",R=/^INT/i.test(j.int_ext||"")?"int":/EXT/i.test(j.int_ext||"")?"ext":"")}}const I=d.find(W=>W.id===_)||null;let P=new Date().toISOString().slice(0,10);try{const{shootDays:W}=await Ds(async()=>{const{shootDays:ae}=await import("./shootdays-B0qeG8xr.js");return{shootDays:ae}},__vite__mapDeps([5,2,3])),j=ae=>String(ae||"").trim().toLowerCase(),_e=(await W(e)).filter(ae=>ae.date&&ae.date>=P),te=I&&_e.find(ae=>j(ae.place)===j(I.name))||_e[0];te&&(P=te.date)}catch{}return{loc:I,date:P,tod:M,ie:R||(a.items.some(W=>W.kind==="set"&&W.piece==="janela")?"int":"ext")}}async function he(d,_,M){const R=i.querySelector("[data-sun-st]");R&&(R.textContent="A procurar o sítio…");let C=_!=null&&_.geo?{lat:_.geo.lat,lng:_.geo.lng,label:_.geo.label}:null;if(!C){const{geocode:P}=await Ds(async()=>{const{geocode:W}=await import("./studio-B1QW2NP2.js").then(j=>j.ab);return{geocode:W}},__vite__mapDeps([4,2,3,1,5])),N=M||(_==null?void 0:_.addr);C=N?await P(N):null}if(!C)return R&&(R.textContent=_?`${_.name} não tem morada (ou não a encontrei). Escreve a morada ou cola um link do Google Maps.`:"Não encontrei esse sítio."),!1;Object.assign(d,{loc_id:(_==null?void 0:_.id)||null,label:(_==null?void 0:_.name)||String(C.label||M).split(",").slice(0,2).join(","),lat:Math.round(C.lat*1e6)/1e6,lng:Math.round(C.lng*1e6)/1e6});const I=await id(d.lat,d.lng,d.date);return d.tz=I.tz,I.sky?(d.sky=I.sky,d.wx=(_o.find(P=>P[0]===I.sky)||[])[1]+(I.cloud!=null?` (nuvens ${Math.round(I.cloud)}%)`:"")):delete d.wx,!0}function Ee(){var d;Qt=null,F(),(d=i.querySelector("[data-sunb]"))==null||d.classList.toggle("has",vt()),en(),k(),L()}function k(){const d=i.querySelector("[data-sun-info]");d&&vt()&&(d.innerHTML=be());const _=i.querySelector("[data-sun-dial]");_&&vt()&&(_.innerHTML=Me(150));const M=i.querySelector("[data-sun-tl]");M&&vt()&&(M.textContent=a.sun.time)}async function de(){const d=i.querySelector("[data-sunp]");if(d.hidden=!o.sunOpen,!o.sunOpen){d.innerHTML="";return}d.innerHTML='<p class="lm-sun-wait">A preparar…</p>';const _=await Ie();if(!vt()){const ae=await ce(),ie={date:ae.date,time:"12:00",north:0,under:"mapa",op:.55,ox:0,oy:0,sky:"limpo",auto:!0,ie:ae.ie};d.innerHTML='<p class="lm-sun-wait">A procurar o sítio…</p>',ae.loc&&await he(ie,ae.loc)?(ie.time=td(ae.tod,go(ie.date,ie.lat,ie.lng,ie.tz)),a.sun=ie,Qt=null,F(),L()):o.sunDraft=ie}const M=a.sun||o.sunDraft,R=vt(),C=R?Ue():null,I=R&&C.rise!=null?Math.max(0,Math.floor((C.rise-60)/15)*15):0,P=R&&C.set!=null?Math.min(1435,Math.ceil((C.set+90)/15)*15):1435;d.innerHTML=`<div class="lm-lux-h"><b>Sol · onde e quando</b><span class="small">${R?xe(M.label||""):""}</span><button type="button" class="lm-cv-x" data-sunx aria-label="Fechar" title="Fechar">${Xt.close}</button></div>
      <div class="lm-sun-g">
        <label class="lm-sun-w">Sítio<select data-sun-loc><option value="">${_.length?"— escolher décor —":"—"}</option>${_.map(ae=>`<option value="${ae.id}" ${ae.id===M.loc_id?"selected":""}>${xe(ae.name)}${ae.geo||ae.addr?"":" (sem morada)"}</option>`).join("")}<option value="_q" ${R&&!M.loc_id?"selected":""}>Outro sítio (morada ou link)…</option></select></label>
        <div class="lm-sun-q" data-sun-qrow ${R&&!M.loc_id?"":"hidden"}><input data-sun-q placeholder="Morada, sítio ou link do Google Maps" value="${R&&!M.loc_id?xe(M.label||""):""}"><button type="button" class="btn sm" data-sun-find>Procurar</button></div>
        <p class="small muted" data-sun-st>${R?"":"Escolhe o décor (com morada) ou escreve onde é."}</p>
      </div>
      ${R?`<div class="lm-sun-top"><div class="lm-sun-dial" data-sun-dial>${Me(150)}</div><div class="lm-sun-info" data-sun-info>${be()}</div></div>
      <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${xe(M.date)}"></label><label>Hora<input type="time" step="300" data-sun-k="time" value="${xe(M.time)}"></label>
        <label>Céu<select data-sun-k="sky">${_o.map(([ae,ie])=>`<option value="${ae}" ${ae===(M.sky||"limpo")?"selected":""}>${ie}</option>`).join("")}</select></label></div>
      <label class="lm-sun-r">Ao longo do dia <b data-sun-tl>${xe(M.time)}</b><input type="range" data-sun-k="tmin" min="${I}" max="${P}" step="5" value="${nd(M.time)}"></label>
      <div class="lm-sun-f3"><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${M.ie==="int"?"selected":""}>Interior</option></select></label>
        ${(()=>{const ae=Ne(a.items);if(!ae)return"";const ie=Qc(ae.rot||0,+M.north||0),ve=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];return`<label class="lm-sun-w2">${xe(H()[ae.id]||"Câmara")} aponta para<select data-sun-k="camdir">${ve.map((ue,pe)=>`<option value="${pe*22.5}" ${Math.round(ie/22.5)%16===pe?"selected":""}>${ue}</option>`).join("")}</select></label>`})()}</div>
      <label class="lm-sun-r">Norte da planta <b data-sun-nl>${Math.round(+M.north||0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+M.north||0)}"></label>
      <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${M.under==="mapa"?"selected":""}>Mapa</option><option value="sat" ${M.under==="sat"?"selected":""}>Satélite</option></select></label>
        <label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+M.ox||0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+M.oy||0}"></label></div>
      <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${M.op??.55}"></label>
      <label class="check"><input type="checkbox" data-sun-k="auto" ${M.auto!==!1?"checked":""}> Pôr este sol no mapa (luz, Lux e 3D seguem a hora)</label>
      <p class="small muted lm-sun-hint">Roda o norte até a planta bater com o mapa por baixo (o círculo amarelo é a morada; "Mover" acerta o sítio). ${Zr[M.under]?xe(Zr[M.under].credit):""}</p>`:""}`,d.querySelector("[data-sunx]").onclick=()=>oe(!1);const N=d.querySelector("[data-sun-dial]");N&&(N.onpointerdown=ae=>{const ie=N.getBoundingClientRect(),ve=ie.left+ie.width/2,ue=ie.top+ie.height/2,pe=Math.atan2(ae.clientY-ue,ae.clientX-ve),Te=+a.sun.north||0;N.setPointerCapture(ae.pointerId),N.classList.add("drag"),N.onpointermove=Je=>{const Nt=Math.atan2(Je.clientY-ue,Je.clientX-ve);a.sun.north=Math.round(((Te-(Nt-pe)*180/Math.PI)%360+540)%360-180);const gt=d.querySelector('[data-sun-k="north"]');gt&&(gt.value=a.sun.north),d.querySelector("[data-sun-nl]").textContent=`${a.sun.north}°`,mn="",Ee()},N.onpointerup=()=>{N.onpointermove=null,N.classList.remove("drag"),de()}});const W=d.querySelector("[data-sun-loc]"),j=d.querySelector("[data-sun-qrow]"),_e=async(ae,ie)=>{const ve=a.sun?{...a.sun}:{...o.sunDraft};await he(ve,ae,ie)&&(a.sun||(ve.time=td("",go(ve.date,ve.lat,ve.lng,ve.tz))),a.sun=ve,delete o.sunDraft,Ee(),de())};W.onchange=()=>{const ae=W.value;j.hidden=ae!=="_q",ae&&ae!=="_q"?_e(_.find(ie=>ie.id===ae)):ae==="_q"&&d.querySelector("[data-sun-q]").focus()};const te=()=>{const ae=d.querySelector("[data-sun-q]").value.trim();ae&&_e(null,ae)};d.querySelector("[data-sun-find]").onclick=te,d.querySelector("[data-sun-q]").onkeydown=ae=>{ae.key==="Enter"&&(ae.preventDefault(),te())},d.querySelectorAll("[data-sun-k]").forEach(ae=>{ae.addEventListener(ae.type==="range"?"input":"change",async()=>{const ie=ae.dataset.sunK,ve=a.sun;if(ve){if(ie==="tmin"){ve.time=Yr(+ae.value);const ue=d.querySelector('[data-sun-k="time"]');ue&&(ue.value=ve.time)}else if(ie==="auto"){if(ve.auto=ae.checked,!ae.checked){const ue=a.items.find(pe=>pe.kind==="natural"&&pe.type==="sol"&&pe.auto);ue&&a.items.splice(a.items.indexOf(ue),1)}}else if(ie==="north"||ie==="op"||ie==="ox"||ie==="oy")ve[ie]=+ae.value,ie==="north"&&(d.querySelector("[data-sun-nl]").textContent=`${Math.round(ve.north)}°`);else if(ie==="camdir"){const ue=Ne(a.items);if(ue){ve.north=Math.round(((+ae.value-(ue.rot||0)-90)%360+540)%360-180);const pe=d.querySelector('[data-sun-k="north"]');pe&&(pe.value=ve.north),d.querySelector("[data-sun-nl]").textContent=`${ve.north}°`}}else if(ve[ie]=ae.value,ie==="time"){const ue=d.querySelector('[data-sun-k="tmin"]');ue&&(ue.value=nd(ve.time))}if(ie==="date"){const ue=await id(ve.lat,ve.lng,ve.date);ve.tz=ue.tz,ue.sky?(ve.sky=ue.sky,ve.wx=(_o.find(pe=>pe[0]===ue.sky)||[])[1]+(ue.cloud!=null?` (nuvens ${Math.round(ue.cloud)}%)`:"")):delete ve.wx,Qt=null,Ee(),de();return}Ee()}})})}function oe(d){o.sunOpen=d;const _=i.querySelector("[data-sunb]");_.classList.toggle("on",d),_.setAttribute("aria-pressed",String(d)),de(),ge()}const Re=()=>Math.random().toString(36).slice(2,9);function Se(){var d;(d=a.versions)!=null&&d.length||(a.vid=a.vid||Re(),a.versions=[{id:a.vid,name:"Versão 1"}],a.vdata={}),a.vdata||(a.vdata={})}function Ce(d){if(Se(),d===a.vid||!a.vdata[d])return;a.vdata[a.vid]={items:a.items,sun:a.sun||null};const _=a.vdata[d];a.items=_.items||[],a.sun=_.sun||void 0,a.sun||delete a.sun,delete a.vdata[d],a.vid=d,o.sel=null,v.clear(),Qt=null,mn="",Mt(),L(),ct(),o.sunOpen&&de(),yn(`Versão: ${A()}`)}function Xe(d){Se();const _=Re(),M=JSON.parse(JSON.stringify({items:a.items,sun:a.sun||null}));a.vdata[a.vid]={items:a.items,sun:a.sun||null},a.versions.push({id:_,name:`Versão ${a.versions.length+1}`}),a.items=M.items,a.sun=M.sun||void 0,a.sun||delete a.sun,a.vid=_,v.clear(),Mt(),L(),ct()}function ct(){var R;const d=i.querySelector("[data-vname]");d&&(d.textContent=A());const _=i.querySelector("[data-versp]");if(!_||_.hidden)return;const M=(R=a.versions)!=null&&R.length?a.versions:[{id:a.vid||"",name:"Versão 1"}];_.innerHTML=`<div class="lm-lux-h"><b>Versões deste mapa</b><button type="button" class="lm-cv-x" data-versx aria-label="Fechar" title="Fechar">${Xt.close}</button></div>
      <p class="small muted">Cada versão tem as suas luzes, posições e sol (ex.: "Sol" e "Nublado"). Muda-se aqui; o resto do Studio vê a que estiver escolhida.</p>
      <div class="lm-vers-l">${M.map(C=>`<div class="lm-vers-r${C.id===(a.vid||M[0].id)?" on":""}"><button type="button" class="lm-vers-go" data-vgo="${C.id}">${C.id===(a.vid||M[0].id)?"●":"○"}</button><input value="${xe(C.name)}" data-vren="${C.id}" aria-label="Nome da versão">${M.length>1&&C.id!==a.vid?`<button type="button" class="icon-btn sm" data-vdel="${C.id}" aria-label="Apagar a versão" title="Apagar a versão">${Xt.trash}</button>`:""}</div>`).join("")}</div>
      <button type="button" class="btn primary sm" data-vnew>${Xt.plus} Nova versão (cópia desta)</button>`,_.querySelector("[data-versx]").onclick=()=>{_.hidden=!0},_.querySelector("[data-vnew]").onclick=()=>{var C;Xe(),(C=_.querySelector(`[data-vren="${a.vid}"]`))==null||C.select()},_.querySelectorAll("[data-vgo]").forEach(C=>{C.onclick=()=>Ce(C.dataset.vgo)}),_.querySelectorAll("[data-vren]").forEach(C=>{C.onchange=()=>{Se();const I=a.versions.find(N=>N.id===C.dataset.vren)||a.versions[0];I.name=C.value.trim()||I.name,L();const P=i.querySelector("[data-vname]");P&&(P.textContent=A())},C.onkeydown=I=>{I.key==="Enter"&&C.blur(),I.stopPropagation()}}),_.querySelectorAll("[data-vdel]").forEach(C=>{C.onclick=async()=>{const I=a.versions.find(P=>P.id===C.dataset.vdel);!I||!await fo(`Apagar a versão "${I.name}"? As luzes e o sol dessa versão perdem-se.`)||(a.versions=a.versions.filter(P=>P.id!==I.id),delete a.vdata[I.id],L(),ct())}})}function ye(){var I;const d=i.querySelector("[data-layers]");if(!d||(d.hidden=!o.layers,(I=i.querySelector("[data-layers-t]"))==null||I.classList.toggle("on",!!o.layers),!o.layers))return;const _=H(),M=a.items.filter(P=>P.kind==="light"||P.kind==="natural"),R=JSON.stringify(M.map(P=>[P.id,P.off,P.intensity,P.gear_id,P.cct,P.type,o.sel===P.id]));if(d.dataset.sig===R)return;d.dataset.sig=R;const C=P=>P?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>';d.innerHTML=`<div class="lm-lay-h"><b>Luzes</b><span>${M.filter(P=>!P.off).length} de ${M.length} ligadas</span><button type="button" class="link-btn small" data-layall>${M.some(P=>P.off)?"Ligar todas":"Desligar todas"}</button></div>
      ${M.length?M.map(P=>{const N=P.kind==="light"?O(P):null,W=P.kind==="light"?N.g?N.g.name:"Luz":Is[P.type]||"Luz natural",j=P.kind==="light"?N.color:Pa(+P.cct||5600);return`<div class="lm-lay${P.off?" off":""}${o.sel===P.id?" sel":""}" data-lay="${P.id}"><button type="button" class="lm-lay-eye" data-layeye="${P.id}" aria-label="${P.off?"Ligar":"Desligar"} ${xe(_[P.id]||"")}" title="${P.off?"Ligar":"Desligar"}">${C(!P.off)}</button><i style="background:${j}"></i><b>${xe(_[P.id]||"")}</b><span>${xe(W)}</span><small>${P.kind==="light"?`${Math.round(+P.intensity||0)}%`:P.auto?"auto":""}</small></div>`}).join(""):'<p class="small muted">Ainda não há luzes no mapa.</p>'}`,d.querySelectorAll("[data-layeye]").forEach(P=>{P.onclick=N=>{N.stopPropagation();const W=a.items.find(j=>j.id===P.dataset.layeye);W&&(v.push(W.off?"ligar luz":"desligar luz"),W.off?delete W.off:W.off=!0,Mt(),L())}}),d.querySelectorAll("[data-lay]").forEach(P=>{P.onclick=()=>{o.sel=P.dataset.lay,Mt()}}),d.querySelector("[data-layall]").onclick=()=>{const P=M.some(N=>N.off);v.push(P?"ligar luzes":"desligar luzes"),M.forEach(N=>{P?delete N.off:N.off=!0}),Mt(),L()}}const Ze=d=>{var R;if(d.key!=="Tab"||d.ctrlKey||d.metaKey||d.altKey)return;const _=d.target;if((R=_==null?void 0:_.closest)!=null&&R.call(_,"input, select, textarea, [contenteditable], .modal"))return;d.preventDefault();const M=!document.body.classList.contains("lm-clean");if(document.body.classList.toggle("lm-clean",M),M&&!o.cleanHinted&&(o.cleanHinted=!0,yn("Só o mapa. Tab volta a mostrar tudo.")),!M){const C=document.getElementById("toast");C&&/^Só o mapa/.test(C.textContent||"")&&(C.hidden=!0)}requestAnimationFrame(()=>{o.map3d&&(Pt==null||Pt.update(Oi(Hn(),Ve(Hn()),Ne(Hn()))))})};document.addEventListener("keydown",Ze);function ut(d){o.lux=d;const _=i.querySelector("[data-lux]");_.classList.toggle("on",d),_.setAttribute("aria-pressed",String(d)),Gt(!0),en()}function Fe(){const d=G.getBoundingClientRect();return{w:d.width,h:d.height,r:d}}function At(){const{w:d,h:_}=Fe();if(!a.items.length)return o.view={x:d/2,y:_/2,k:60},Mt();let M=1/0,R=1/0,C=-1/0,I=-1/0;a.items.forEach(N=>{M=Math.min(M,N.x),R=Math.min(R,N.y),C=Math.max(C,N.x),I=Math.max(I,N.y)});const P=Math.max(20,Math.min(120,Math.min(d/(C-M+7),_/(I-R+7))));o.view={k:P,x:d/2-(M+C)/2*P,y:_/2-(R+I)/2*P},Mt()}const Lt=(d,_,M,R,C={})=>`<text x="${d}" y="${_}" text-anchor="${C.a||"middle"}" font-size="${M}" fill="${C.fill||"#F4F1E8"}" ${C.op?`fill-opacity="${C.op}"`:""} ${C.halo?`stroke="#101017" stroke-width="${M*.28}" paint-order="stroke" stroke-linejoin="round"`:""} font-family="Instrument Sans, sans-serif" font-weight="${C.w||600}" pointer-events="none">${xe(R)}</text>`;function oi(d,_,M,R){var _e,te,ae;const C=M?" sel":"",I=ie=>`<g class="lm-item${C}${d.off?" off":""}" data-id="${d.id}" transform="translate(${d.x} ${d.y}) rotate(${d.rot||0})"${d.off?' opacity="0.35"':""}>${ie}</g>`;if(d.kind==="light"){const ie=O(d),ve=!ie.g,ue=re==null?void 0:re.src.find(_t=>_t.id===d.id),pe=fe(),Te=ue?Ci(Math.sqrt(ue.I/Wi(+pe.t,pe))*(ie.beam>=300?.75:1),.6,12):Ci(1+5*Math.sqrt((ie.watts||300)/600)*Math.sqrt(ie.level),.8,10),Je=`lg-${t.id}-${d.id}`;R.push(`<radialGradient id="${Je}" cx="0" cy="0" r="${Te}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${ie.color}" stop-opacity="${.15+.4*ie.level}"/><stop offset="0.6" stop-color="${ie.color}" stop-opacity="${.06+.15*ie.level}"/><stop offset="1" stop-color="${ie.color}" stop-opacity="0"/></radialGradient>`);const Nt=di(Math.min(ie.beam,359)/2),gt=o.lux?"none":`url(#${Je})`,nn=ie.beam>=300?`<circle r="${Te*.75}" fill="${gt}" ${o.lux?`stroke="${ie.color}" stroke-opacity="0.35" stroke-width="0.015"`:""} pointer-events="none"/>`:`<path d="M0 0 L${Te*Math.cos(-Nt)} ${Te*Math.sin(-Nt)} A${Te} ${Te} 0 ${ie.beam>180?1:0} 1 ${Te*Math.cos(Nt)} ${Te*Math.sin(Nt)} Z" fill="${gt}" stroke="${ie.color}" stroke-opacity="0.35" stroke-width="0.015" pointer-events="none"/>`,dn=ie.s.type||d.type||"";let me;const Be=ve?"#FF6B5E":"#0B0B14";if(dn==="Tubo LED"){const _t=ie.s.length_m||1.2;me=`<rect x="-0.05" y="${-_t/2}" width="0.1" height="${_t}" rx="0.05" fill="${ie.color}" stroke="${Be}" stroke-width="0.02"/>`}else dn==="Painel LED"||dn==="Softlight"?me=`<rect x="-0.14" y="-0.4" width="0.22" height="0.8" rx="0.04" fill="${ie.color}" stroke="${Be}" stroke-width="0.03"/>`:dn==="Prático"?me=`<circle r="0.15" fill="${ie.color}" stroke="${Be}" stroke-width="0.02"/>`:dn==="HMI"?me=`<rect x="-0.3" y="-0.22" width="0.42" height="0.44" rx="0.06" fill="#2a2a33" stroke="${ve?Be:"#F4F1E8"}" stroke-width="0.025"/><circle cx="0.12" r="0.16" fill="${ie.color}"/>`:me=`<circle r="0.2" fill="${ie.color}" stroke="${Be}" stroke-width="0.03"/><rect x="0.13" y="-0.13" width="0.15" height="0.26" fill="#0B0B14" stroke="${ie.color}" stroke-width="0.015"/>`;const Qe=ie.m,ht=ie.ma;let bt="";if(Qe){const _t=Qe.w,yt="#F4F1E8",Tn=Qe.kind;if(["softbox","octa","strip","dome"].includes(Tn)){const ho=Tn==="dome"?.55:.42;bt=`<path d="M0.22 -0.12 L${.22+ho} ${-_t/2} L${.22+ho} ${_t/2} L0.22 0.12 Z" fill="${yt}" fill-opacity="0.85" stroke="#0B0B14" stroke-width="0.02"/>${Tn==="octa"?`<path d="M${.22+ho} ${-_t/2} V${_t/2}" stroke="#0B0B14" stroke-width="0.02" stroke-dasharray="0.05 0.04"/>`:""}`}(Tn==="umbrella"||Tn==="umbrella_st")&&(bt=`<path d="M0.3 ${-_t/2} Q-0.25 0 0.3 ${_t/2}" fill="none" stroke="${yt}" stroke-width="0.05" stroke-opacity="${Tn==="umbrella"?1:.6}"/><line x1="0" y1="0" x2="0.3" y2="0" stroke="${yt}" stroke-width="0.015"/>`),Tn==="lantern"&&(bt=`<circle r="${_t/2}" fill="${yt}" fill-opacity="0.35" stroke="${yt}" stroke-width="0.02"/>`),Tn==="fresnel"&&(bt='<rect x="0.24" y="-0.17" width="0.08" height="0.34" rx="0.02" fill="#86B6FF" stroke="#0B0B14" stroke-width="0.015"/>'),Tn==="projector"&&(bt='<rect x="0.24" y="-0.13" width="0.42" height="0.26" rx="0.03" fill="#2a2a33" stroke="#F4F1E8" stroke-width="0.02"/><rect x="0.62" y="-0.11" width="0.05" height="0.22" fill="#86B6FF"/>'),Tn==="reflector"&&(bt='<path d="M0.22 -0.12 L0.42 -0.22 L0.42 0.22 L0.22 0.12 Z" fill="#9aa0ad" stroke="#0B0B14" stroke-width="0.015"/>')}if(ht){const _t=Qe&&["softbox","octa","strip"].includes(Qe.kind)?.66:(Qe==null?void 0:Qe.kind)==="dome"?.79:.3,yt=Qe&&Qe.diffusing?Qe.w/2:.15;ht.kind==="grid"&&(bt+=`<path d="M${_t} ${-yt} V${yt}" stroke="#0B0B14" stroke-width="0.05"/><path d="M${_t} ${-yt} V${yt}" stroke="#F4F1E8" stroke-width="0.012" stroke-dasharray="0.03 0.03"/>`),ht.kind==="snoot"&&(bt+='<rect x="0.24" y="-0.07" width="0.36" height="0.14" fill="#0B0B14" stroke="#F4F1E8" stroke-width="0.015"/>'),ht.kind==="barndoors"&&(bt+=`<path d="M${_t} ${-yt} L${_t+.2} ${-yt-.14} M${_t} ${yt} L${_t+.2} ${yt+.14}" stroke="#0B0B14" stroke-width="0.06" stroke-linecap="round"/><path d="M${_t} ${-yt} L${_t+.2} ${-yt-.14} M${_t} ${yt} L${_t+.2} ${yt+.14}" stroke="#F4F1E8" stroke-width="0.015" stroke-linecap="round"/>`)}const Ft=`${_}${d.intensity!=null?` · ${Math.round(+d.intensity)}%`:""}`;return`${I(`${d.off?"":nn}<circle r="0.42" fill="#000" fill-opacity="0"/>${bt}${me}`)}${Lt(d.x,d.y-.5,.26,Ft)}${o.view.k>55&&ie.g?Lt(d.x,d.y+.62,.17,`${ie.g.name}${ie.k?` · ${ie.k}K`:""}`,{op:.75,w:500}):""}${ve?Lt(d.x,d.y+.62,.17,"fora da lista",{fill:"#FF6B5E"}):""}`}if(d.kind==="camera"){const ie=E(d.gear_id),ve=E(d.lens_id),ue=((_e=ie==null?void 0:ie.specs)==null?void 0:_e.sensor_w)||mr[d.sensor]||24.89,pe=((te=ve==null?void 0:ve.specs)==null?void 0:te.squeeze)||1,Te=Math.atan(ue*pe/(2*(+d.focal||35))),Je=5;return`${I(`<path d="M0 0 L${Je*Math.cos(-Te)} ${Je*Math.sin(-Te)} M0 0 L${Je*Math.cos(Te)} ${Je*Math.sin(Te)}" stroke="#F4F1E8" stroke-width="0.025" stroke-dasharray="0.12 0.08" fill="none" pointer-events="none"/>
        <path d="M0 0 L${Je*Math.cos(-Te)} ${Je*Math.sin(-Te)} L${Je*Math.cos(Te)} ${Je*Math.sin(Te)} Z" fill="#F4F1E8" fill-opacity="0.05" pointer-events="none"/>
        <circle cx="-0.1" r="0.42" fill="#000" fill-opacity="0"/><rect x="-0.44" y="-0.19" width="0.44" height="0.38" rx="0.05" fill="#1E2AD4" stroke="${ie?"#F4F1E8":"#FF6B5E"}" stroke-width="0.03"/><path d="M0 -0.1 L0.2 -0.19 L0.2 0.19 L0 0.1 Z" fill="#1E2AD4" stroke="#F4F1E8" stroke-width="0.03"/>`)}
        ${Lt(d.x,d.y-.45,.27,`${_} · ${d.focal||"?"}mm${pe>1?" ana":""}`,{w:700})}${o.view.k>55&&ie?Lt(d.x,d.y+.55,.17,ie.name,{op:.75,w:500}):""}`}if(d.kind==="mod"){const ie=E(d.gear_id),ve=(ie==null?void 0:ie.specs)||{},ue=Ki(ie),pe=(ue==null?void 0:ue.w)||+ve.size_m||1.2,Te=d.fabric??ve.fabric??"",Je=ve.mod==="flag"||/negativo|duvetyne/i.test(Te),Nt=ve.mod==="bounce"||/ultrabounce/i.test(Te),gt=ve.mod==="net"||/net$/i.test(Te),nn=Je?"#0B0B14":Nt?/dourado/i.test(Te)?"#E8C36A":/prata/i.test(Te)?"#C9CED8":"#F4F1E8":gt?"#3a3a48":"#cfd3e0",dn=Je||Nt?1:gt?.8:.55,me=ie?`${ie.name}${Te&&Te!==ve.fabric?" · "+Te:""}`:"fora da lista";return`${I(`<rect x="-0.05" y="${-pe/2}" width="0.1" height="${pe}" fill="${nn}" fill-opacity="${dn}" stroke="${ie?"#F4F1E8":"#FF6B5E"}" stroke-width="0.02" ${!Je&&!Nt?`stroke-dasharray="${gt?"0.03 0.03":"0.08 0.05"}"`:""}/>`)}${Lt(d.x,d.y-pe/2-.12,.18,me,{op:.85,w:500,fill:ie?"#F4F1E8":"#FF6B5E"})}`}if(d.kind==="stand"){const ie=E(d.gear_id);return`${I(`<circle r="0.07" fill="#F4F1E8"/>${[0,120,240].map(ve=>`<line x1="0" y1="0" x2="${.32*Math.cos(di(ve-90))}" y2="${.32*Math.sin(di(ve-90))}" stroke="${ie?"#F4F1E8":"#FF6B5E"}" stroke-width="0.035" stroke-linecap="round"/>`).join("")}`)}${Lt(d.x,d.y+.5,.17,ie?ie.name:"fora da lista",{op:.8,w:500,fill:ie?"#F4F1E8":"#FF6B5E"})}`}if(d.kind==="natural"){const ie=Pa(+d.cct||5600),ve=Ci(il(d),0,100)/100;if(d.type==="sol")return`${I(`<circle r="0.32" fill="${ie}"/><g stroke="${ie}" stroke-width="0.04">${[0,1,2,3,4,5,6,7].map(pe=>`<line x1="${.42*Math.cos(pe*Math.PI/4)}" y1="${.42*Math.sin(pe*Math.PI/4)}" x2="${.58*Math.cos(pe*Math.PI/4)}" y2="${.58*Math.sin(pe*Math.PI/4)}"/>`).join("")}</g>${[-.6,0,.6].map(pe=>`<path d="M0.8 ${pe} H3.4 M3.15 ${pe-.16} L3.4 ${pe} L3.15 ${pe+.16}" stroke="${ie}" stroke-opacity="${.35+.5*ve}" stroke-width="0.05" fill="none" pointer-events="none"/>`).join("")}`)}${Lt(d.x,d.y-.75,.24,`${_} · Sol`)}`;const ue=d.type==="janela"?1.4:2.5;return`${I(`<rect x="0" y="${-ue/2}" width="${3.5}" height="${ue}" fill="${ie}" fill-opacity="${.06+.16*ve}" pointer-events="none"/><rect x="-0.25" y="${-ue/2}" width="0.5" height="${ue}" fill="#000" fill-opacity="0"/><rect x="-0.08" y="${-ue/2}" width="0.16" height="${ue}" fill="${ie}" fill-opacity="0.9"/>`)}${Lt(d.x,d.y-ue/2-.15,.22,`${_} · ${Is[d.type]||""}`)}`}if(d.kind==="person"){const ie=ze==null?void 0:ze[d.id],ve=ie?Lt(d.x,d.y+.84,.21,ie.E>0?`${_n(ie.E)} · ${Ps(ie.N)}`:"sem luz",{fill:et(ie.rel),w:700,halo:!0}):"";return`${I('<circle r="0.26" fill="#E5579B" stroke="#0B0B14" stroke-width="0.03"/><path d="M0.18 -0.1 L0.34 0 L0.18 0.1" fill="#E5579B"/>')}${Lt(d.x,d.y+.55,.24,`${d.name||"Pessoa"}${d.ph?` · ${S(d.ph)}`:""}`,{w:500,halo:!!ie})}${ve}`}const P=+d.w||1,N=+d.h||.2;let W="";d.piece==="porta"&&(W=`<path d="M${-P/2} ${N/2} A${P} ${P} 0 0 0 ${P/2} ${N/2-P}" stroke="#F4F1E8" stroke-width="0.02" fill="none" stroke-dasharray="0.06 0.05"/>`),d.piece==="janela"&&(W=`<path d="M${-P/2} 0 H${P/2}" stroke="#86B6FF" stroke-width="0.04"/>`);const j=d.piece==="parede"?"#8A8A99":d.piece==="janela"?"#1C1C26":"#3A3A48";return`${I(`<rect x="${-P/2}" y="${-N/2}" width="${P}" height="${N}" fill="${j}" stroke="#F4F1E8" stroke-opacity="0.5" stroke-width="0.02"/>${W}`)}
      ${["parede","janela","porta"].includes(d.piece)?"":Lt(d.x,d.y+.09,.22,((ae=ls[d.piece])==null?void 0:ae[0])||"",{op:.8,w:500})}`}function Mt(){en(),Zt(),We(),ye()}let ts=0,zr=0,nr=0;const Fi=()=>{ts||(ts=requestAnimationFrame(()=>{ts=0,en()}))};let Zn=0;function hs(){Zn||(Zn=requestAnimationFrame(()=>{var R;Zn=0;const d=o.view;Yt();const _=$.querySelector("[data-world]");if(!_)return en();_.setAttribute("transform",`translate(${d.x} ${d.y}) scale(${d.k})`);const M=$.querySelector("pattern");M&&(M.setAttribute("width",d.k),M.setAttribute("height",d.k),M.setAttribute("x",d.x),M.setAttribute("y",d.y),(R=M.firstElementChild)==null||R.setAttribute("d",`M ${d.k} 0 L 0 0 0 ${d.k}`)),i.querySelector(".lm-scale i").style.width=d.k+"px",zr>55!=d.k>55&&(clearTimeout(nr),nr=setTimeout(en,160))}))}function en(){const{w:d,h:_}=Fe(),M=o.view;if(!M)return;const R=H(),C=Hn(),I=o.anim?null:C.find(ue=>ue.id===o.sel),P=I?`<g transform="translate(${I.x} ${I.y}) rotate(${I.rot||0})"><line x1="0" y1="0" x2="1.1" y2="0" stroke="#6F7BFF" stroke-width="0.02"/><circle class="lm-rot" cx="1.1" cy="0" r="0.13" fill="#6F7BFF" stroke="#fff" stroke-width="0.02"/></g><circle cx="${I.x}" cy="${I.y}" r="0.5" fill="none" stroke="#6F7BFF" stroke-width="0.03" stroke-dasharray="0.08 0.06" pointer-events="none"/>`:"",N=["set","natural","stand","light","mod","person","camera"],W=[...C].sort((ue,pe)=>N.indexOf(ue.kind)-N.indexOf(pe.kind)),j=[],_e=Ve(C);re=_e;const te=Ne(C);if(ze=o.lux?Object.fromEntries(C.filter(ue=>ue.kind==="person").map(ue=>[ue.id,Ae(ue,_e,te)])):null,o.map3d){Pt==null||Pt.update(Oi(C,_e,te));const ue=i.querySelector("[data-m3cam]"),pe=`<option value="">📷 Ver pela câmara…</option>${C.filter(Te=>Te.kind==="camera").map(Te=>`<option value="${Te.id}">${xe(R[Te.id]||"Câmara")}</option>`).join("")}`;ue&&ue.dataset.sig!==pe&&(ue.innerHTML=pe,ue.dataset.sig=pe),oo(R),Ge(),Dn(),Gt(),ge();return}let ae="";const ie=o.lux&&Ye();if(ie){const ue=fe(),pe=!!(o.drag&&o.drag.mode!=="pan")||o.playing,Te=JSON.stringify([C.filter(Je=>Je.kind!=="person"),ue,ie,pe,c.length,te==null?void 0:te.id]);Te!==we&&(le=by(_e,{...ie,cells:pe?2500:9e3,cam:te,camZ:te?ee(te):1.5,Ereq:Wi(+ue.t,ue)}),we=Te),ae=`<image href="${le.url}" x="${le.x}" y="${le.y}" width="${le.w}" height="${le.h}" preserveAspectRatio="none" pointer-events="none"/>`}const ve=b()+Z(C)+ae+$r()+W.map(ue=>oi(ue,R[ue.id],ue.id===o.sel,j)).join("");$.setAttribute("viewBox",`0 0 ${d} ${_}`),$.innerHTML=`<defs><pattern id="lmgrid-${t.id}" width="${M.k}" height="${M.k}" patternUnits="userSpaceOnUse" x="${M.x}" y="${M.y}"><path d="M ${M.k} 0 L 0 0 0 ${M.k}" fill="none" stroke="rgba(244,241,232,0.08)" stroke-width="1"/></pattern>${j.join("")}</defs>
      <rect width="${d}" height="${_}" fill="#101017"/><rect width="${d}" height="${_}" fill="url(#lmgrid-${t.id})"/>
      <g data-world transform="translate(${M.x} ${M.y}) scale(${M.k})">${ve}${P}</g>`,zr=M.k,i.querySelector(".lm-scale i").style.width=M.k+"px",oo(R),Ge(),Dn(),Gt(),ge(),Yt()}function $r(){return a.items.filter(d=>{var _;return((_=d.path)==null?void 0:_.length)&&(d.kind==="person"||d.kind==="camera")}).map(d=>{const _=d.kind==="person"?"#E5579B":"#8A95FF",M=[{x:d.x,y:d.y},...d.path],R=M.map((P,N)=>`${N?"L":"M"}${P.x} ${P.y}`).join(" "),C=M.slice(1).map((P,N)=>{const W=M[N],j=Math.atan2(P.y-W.y,P.x-W.x),_e=(W.x+P.x)/2,te=(W.y+P.y)/2;return`M${_e-.2*Math.cos(j-.5)} ${te-.2*Math.sin(j-.5)} L${_e} ${te} L${_e-.2*Math.cos(j+.5)} ${te-.2*Math.sin(j+.5)}`}).join(" "),I=d.path.map((P,N)=>`<g class="lm-mark" data-mark="${d.id}:${N}"><circle cx="${P.x}" cy="${P.y}" r="0.2" fill="#101017" stroke="${_}" stroke-width="0.045"/></g>${Lt(P.x,P.y+.065,.19,String(N+2),{fill:_,w:700})}`).join("");return`<path d="${R}" stroke="${_}" stroke-opacity="0.8" stroke-width="0.04" stroke-dasharray="0.14 0.1" fill="none" pointer-events="none"/><path d="${C}" stroke="${_}" stroke-width="0.05" fill="none" stroke-linecap="round" pointer-events="none"/>${I}`}).join("")}function Dn(){var ae;Yt();const d=i.querySelector("[data-cv]"),_=a.items.find(ie=>ie.id===o.viewCam&&ie.kind==="camera");if(!_){fs(),d.hidden=!0,d.innerHTML="",d.classList.remove("v3","big");return}const M=Hn(),R=H(),C=ad(M.find(ie=>ie.id===_.id),M,{G:E,sensors:mr,labels:R,W:Math.min(380,window.innerWidth-48),srcs:re?Object.fromEntries(re.src.map(ie=>[ie.id,ie])):null});if(d.hidden=!1,o.v3)return so(d,_,C,M,R);const I=fe(_),P=re||Ve(M),N=M.find(ie=>ie.id===_.id),W={x:N.x,y:N.y,z:ee(N)},j=C.subjectId&&M.find(ie=>ie.id===C.subjectId),_e=j&&Ae(j,P,N),te=C.lightIds.map((ie,ve)=>{const ue=yy(P,ie,W,I);return ue&&Number.isFinite(ue.stops)?`${C.lights[ve]} ${ue.stops>6?"queima":Ri(ue.stops)}`:C.lights[ve]});d.innerHTML=`<div class="lm-cv-h"><b>${xe(R[_.id]||"Câmara")}</b><span>${xe(C.li.f)}mm · ${C.li.hfov.toFixed(0)}°</span>${C.framing?`<span class="lm-cv-f" title="Estimado a partir do mapa">${xe(C.framing)}</span>`:""}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Xt.close}</button></div>${C.svg}
      <p class="lm-cv-n">${_.aim?`<span class="lm-cv-aim">Segue ${xe(((ae=a.items.find(ie=>ie.id===_.aim))==null?void 0:ae.name)||"uma pessoa")}</span> · `:""}${C.inFrame.length?`Em campo: ${xe(C.inFrame.join(", "))}`:"Ninguém em campo"}${C.lights.length?` · <b class="lm-cv-w">${xe(te.join(", "))} — ${C.lights.length>1?"aparecem":"aparece"} no plano</b>`:""}${C.cams.length?` · <b class="lm-cv-w">${xe(C.cams.join(", "))} em campo</b>`:""}</p>
      ${_e?`<p class="lm-cv-x2"><span>${xe(j.name||"Pessoa")}: <b>${_e.E>0?`${Ps(_e.N)}</b> (${_n(_e.E)})`:"sem luz</b>"}</span><span><i style="background:${et(_e.rel)}"></i>${Number.isFinite(_e.rel)?`${Ri(_e.rel)} face a T${I.t}`:""}</span>${_e.ratio?`<span>contraste ${He(_e.ratio)}:1</span>`:""}</p>`:""}`,d.querySelector("[data-cvx]").onclick=()=>{o.viewCam=null,Dn(),Zt()},d.querySelector("[data-cv3d]").onclick=()=>{o.v3=!0,Dn()}}let Pt=null,Ui=null;function Oi(d,_,M){const R=fe(M?a.items.find(N=>N.id===M.id):null),C=M?ps(M,d,_,null):{cam:null,people:d.filter(N=>N.kind==="person").map(N=>({id:N.id,x:N.x,y:N.y,rot:N.rot||0,h:N.ph||1.75,look:N.look||null,name:N.name})),sets:d.filter(N=>N.kind==="set").map(N=>({id:N.id,piece:N.piece,x:N.x,y:N.y,rot:N.rot||0,w:+N.w||1,d:+N.h||.2})),mods:[],src:_.src,bounces:_.bounces,Ereq:Wi(+R.t,R),skin:ns.skin,wbK:+R.wb||5600,indoor:vt()&&a.sun.ie==="int"};M?C.mods=ps(M,d,_,null).mods:C.mods=d.filter(N=>N.kind==="mod"&&E(N.gear_id)).map(N=>{var ae;const W=E(N.gear_id),j=Ki(W),_e=N.fabric??((ae=W.specs)==null?void 0:ae.fabric)??"",te=Os(_e);return{id:N.id,x:N.x,y:N.y,rot:N.rot||0,w:j.w,h:j.h,kind:j.kind==="bounce"||/ultrabounce/i.test(_e)?"bounce":j.kind==="flag"?"flag":j.kind==="net"?"net":"frame",cloth:_e,T:te?te.T:1,d:te?te.d:0}}),C.people.forEach(N=>{var W;N.name=((W=d.find(j=>j.id===N.id))==null?void 0:W.name)||""});const I=d.filter(N=>N.kind==="camera").map(N=>{const W=al(N,E,mr);return{id:N.id,x:N.x,y:N.y,z:ee(N),rot:N.rot||0,tilt:+N.tilt||0,fov:2*Math.atan(W.tv)*180/Math.PI,aspect:W.aspect}}),P=d.filter(N=>["light","camera","person","set","mod"].includes(N.kind)).map(N=>({id:N.id,kind:N.kind,x:N.x,y:N.y,z:N.kind==="light"?N.height==null||N.height===""?2.2:+N.height:N.kind==="camera"?ee(N):0,rot:N.rot||0,tilt:+N.tilt||0,size:N.kind==="set"?Math.max(+N.w||1,+N.h||.2)/2:.6}));return{...C,cams:I,camId:(M==null?void 0:M.id)||null,items:P,sel:P.find(N=>N.id===o.sel)||null,labels:H(),work:o.work3d!==!1}}function Hr(d){var P,N;o.map3d=d,(P=i.querySelector(".lm-full"))==null||P.classList.toggle("m3",d);const _=i.querySelector("[data-map3d]");_.classList.toggle("on",d),_.setAttribute("aria-pressed",String(d));const M=i.querySelector("[data-m3]");if($.style.display=d?"none":"",M.hidden=!d,i.querySelector(".lm-scale").style.display=d?"none":"",!d){pn=((N=Pt==null?void 0:Pt.pose)==null?void 0:N.call(Pt))||pn,Pt==null||Pt.destroy(),Pt=null,M.innerHTML="",en();return}M.innerHTML=`<p class="lm-v3-msg">A preparar o 3D…</p><div class="lm-3dhelp"><div class="row wrap-gap"><select class="lm-3dcam" data-m3cam aria-label="Ver pela câmara"></select><button type="button" class="btn primary sm" data-m3r disabled>Render</button><span class="lm-v3-s" data-m3s>Tempo real (leve)</span><label class="check"><input type="checkbox" data-work ${o.work3d!==!1?"checked":""}> Luz de trabalho</label></div><details><summary>Comandos</summary><span>Botão do meio ou esquerdo: rodar · Shift+meio ou direito: deslocar · Roda: aproximar · <kbd>7</kbd> cima <kbd>1</kbd> frente <kbd>3</kbd> lado <kbd>0</kbd> pela câmara (depois Render = a imagem da câmara)</span><span>Arrasta a peça ou o rótulo para mover · seta azul sobe/desce · anel roda · bola aponta · <kbd>G</kbd> mover <kbd>R</kbd> rodar <kbd>Z</kbd> subir/descer · clique confirma, <kbd>Esc</kbd> cancela</span></details></div>`,M.querySelector("[data-work]").onchange=W=>{o.work3d=W.target.checked,Fi()};const R=M.querySelector("[data-m3cam]");R.onchange=()=>{R.value&&(Pt==null||Pt.viewCam(R.value)),R.value=""},M.querySelector(".lm-3dhelp").addEventListener("pointerdown",W=>W.stopPropagation(),!0);const C=M.querySelector("[data-m3r]"),I=M.querySelector("[data-m3s]");C.onclick=()=>Pt==null?void 0:Pt.render(),Ds(()=>import("./view3d-CVHoFEYt.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(W=>W.create3d(M,{edit:!0,onStatus:j=>{j.mode==="prep"&&(C.disabled=!0,I.textContent="A preparar o render…"),j.mode==="render"&&(C.disabled=!1,C.textContent="Parar",I.textContent=`Render · ${j.samples} de ${j.target} passagens`),j.mode==="done"&&(C.textContent="Tempo real",I.textContent=`Render pronto · ${j.samples} passagens em ${Math.round(j.secs)} s`),j.mode==="live"&&(C.disabled=!1,C.textContent="Render",I.textContent=j.changed?"Tempo real (mexeste na vista ou no mapa)":"Tempo real (leve)"),j.mode==="error"&&(C.disabled=!1,C.textContent="Render",I.textContent=j.msg)},onPick:j=>{o.sel=j||null;const _e=j&&a.items.find(te=>te.id===j);(_e==null?void 0:_e.kind)==="camera"&&(o.viewCam=_e.id),Zt(),Fi()},onMove:(j,_e)=>{const te=a.items.find(ae=>ae.id===j);te&&(Ui||(Ui=JSON.stringify(a.items),v.push("mover",Ui)),_e.x!=null&&(te.x=_e.x,te.y=_e.y),_e.height!=null&&(te.height=Math.round(_e.height*100)/100),_e.rot!=null&&(te.rot=_e.rot,te.aim&&delete te.aim),_e.tilt!=null&&(te.kind==="light"||te.kind==="camera")&&(te.tilt=_e.tilt),Fi())},onEnd:(j,_e)=>{(Ui||_e)&&(L(),Zt()),Ui=null},onView:()=>Yt()})).then(W=>{var j;if(!o.map3d){W==null||W.destroy();return}(j=M.querySelector(".lm-v3-msg"))==null||j.remove(),Pt=W,W&&(W.setTarget(matchMedia("(max-width: 700px)").matches?120:300),C.disabled=!1),en(),W&&pn&&W.setPose(pn)}).catch(W=>{M.querySelector(".lm-v3-msg").textContent=`Não deu para abrir o 3D (${W.message||W}).`})}let En=null;const ns={skin:"clara"};function fs(){o.v3=!1,En==null||En.destroy(),En=null}function ps(d,_,M,R){const C=al(d,E,mr),I=fe(a.items.find(N=>N.id===d.id)||d);let P=I.wb==="auto"?0:+I.wb||5600;if(!P){const N=R&&_.find(_e=>_e.id===R)||_.find(_e=>_e.kind==="person"),W=N&&Ae(N,M,d).key,j=W&&M.src.find(_e=>_e.id===W.id);P=j!=null&&j.cct&&!j.rgb?j.cct:5600}return{cam:{x:d.x,y:d.y,z:ee(d),rot:d.rot||0,tilt:+d.tilt||0,fov:2*Math.atan(C.tv)*180/Math.PI,aspect:C.aspect},people:_.filter(N=>N.kind==="person").map(N=>({id:N.id,x:N.x,y:N.y,rot:N.rot||0,h:N.ph||1.75,look:N.look||null})),sets:_.filter(N=>N.kind==="set").map(N=>({id:N.id,piece:N.piece,x:N.x,y:N.y,rot:N.rot||0,w:+N.w||1,d:+N.h||.2})),src:M.src,bounces:M.bounces,Ereq:Wi(+I.t,I),skin:ns.skin,wbK:P,indoor:vt()&&a.sun.ie==="int",mods:_.filter(N=>N.kind==="mod"&&E(N.gear_id)).map(N=>{var ie;const W=E(N.gear_id),j=Ki(W),_e=N.fabric??((ie=W.specs)==null?void 0:ie.fabric)??"",te=Os(_e),ae=j.kind==="bounce"||/ultrabounce/i.test(_e)?"bounce":j.kind==="flag"||/negativo|duvetyne/i.test(_e)?"flag":j.kind==="net"?"net":"frame";return{id:N.id,x:N.x,y:N.y,rot:N.rot||0,w:j.w,h:j.h,kind:ae,cloth:_e,T:te?te.T:1,d:te?te.d:0}})}}function so(d,_,M,R,C){const I=fe(_),P=re||Ve(R),N=R.find(te=>te.id===_.id);if(d.classList.add("v3"),!d.querySelector("[data-v3]")){d.innerHTML=`<div class="lm-cv-h"><b data-v3t></b><span data-v3f></span><button type="button" class="lm-cv-b on" data-cv2d title="Voltar à vista simples">3D</button><button type="button" class="lm-cv-b" data-v3big title="Ampliar / reduzir">${Xt.fit}</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Xt.close}</button></div>
        <div class="lm-v3" data-v3><p class="lm-v3-msg">A preparar o 3D…</p></div>
        <div class="lm-v3-bar"><button type="button" class="btn primary sm" data-v3r disabled>Render</button><span class="lm-v3-s" data-v3s>Tempo real</span>
          <label>Pele<select data-v3skin>${Object.entries({clara:"Clara",media:"Média",escura:"Escura"}).map(([ue,pe])=>`<option value="${ue}" ${ue===ns.skin?"selected":""}>${pe}</option>`).join("")}</select></label>
          <label>Diafragma<select data-v3c="t">${nl.map(ue=>`<option value="${ue}">T${ue}</option>`).join("")}</select></label>
          <label>Balanço<select data-v3c="wb">${sl.map(([ue,pe])=>`<option value="${ue}">${pe}</option>`).join("")}</select></label>
          <button type="button" class="lm-cv-b" data-v3png title="Guardar a imagem">PNG</button></div>
        <p class="lm-v3-n" data-v3n></p>
        <p class="lm-v3-c">Cabeça do manequim: “Infinite” de Lee Perry-Smith (Infinite-Realities), CC BY 3.0. Pessoas realistas: dados do MakeHuman (CC0) montados pela ara3d (MIT). Aproximado.</p>`,d.querySelector("[data-cvx]").onclick=()=>{fs(),o.viewCam=null,Dn(),Zt()},d.querySelector("[data-cv2d]").onclick=()=>{fs(),d.innerHTML="",d.classList.remove("v3","big"),Dn()},d.querySelector("[data-v3big]").onclick=()=>{d.classList.toggle("big")},d.querySelector("[data-v3skin]").onchange=ue=>{ns.skin=ue.target.value,Dn()},d.querySelectorAll("[data-v3c]").forEach(ue=>{ue.onchange=()=>{const pe=a.items.find(Je=>Je.id===o.viewCam);if(!pe)return;const Te=ue.dataset.v3c;v.push("exposição"),K(pe,Te,Te==="wb"&&ue.value==="auto"?"auto":Number(ue.value)),Mt(),L()}}),d.querySelector("[data-v3png]").onclick=()=>En==null?void 0:En.save(`${t.title} ${C[_.id]||""}`);const te=d.querySelector("[data-v3r]"),ae=d.querySelector("[data-v3s]");te.onclick=()=>En==null?void 0:En.render();const ie=ue=>{ue.mode==="prep"&&(te.textContent="Render",te.disabled=!0,ae.textContent="A preparar o render…"),ue.mode==="render"&&(te.textContent="Parar",te.disabled=!1,ae.textContent=`Render · ${ue.samples} de ${ue.target} passagens`),ue.mode==="done"&&(te.textContent="Tempo real",ae.textContent=`Render pronto · ${ue.samples} passagens em ${Math.round(ue.secs)} s`),ue.mode==="live"&&(te.textContent="Render",te.disabled=!1,ae.textContent=ue.changed?"Tempo real (o mapa mudou)":"Tempo real"),ue.mode==="error"&&(te.textContent="Render",te.disabled=!1,ae.textContent=ue.msg)},ve=d.querySelector("[data-v3]");Ds(()=>import("./view3d-CVHoFEYt.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(ue=>ue.create3d(ve,{onStatus:ie})).then(ue=>{var pe;(pe=ve.querySelector(".lm-v3-msg"))==null||pe.remove(),En=ue,ue&&(ue.setTarget(matchMedia("(max-width: 700px)").matches?120:400),te.disabled=!1,Dn())}).catch(ue=>{ve.innerHTML=`<p class="lm-v3-msg">Não deu para abrir o 3D (${xe(ue.message||ue)}).</p>`})}d.querySelector("[data-v3t]").textContent=C[_.id]||"Câmara",d.querySelectorAll("[data-v3c]").forEach(te=>{document.activeElement!==te&&(te.value=String(I[te.dataset.v3c]))});const W=d.querySelector('[data-v3c="wb"] option[value="auto"]');if(W){const te=ps(N,R,P,M.subjectId);W.textContent=`Da luz chave (${te.wbK}K)`}d.querySelector("[data-v3f]").textContent=`${M.li.f}mm · ${M.li.hfov.toFixed(0)}°${M.framing?` · ${M.framing}`:""}`;const j=M.subjectId&&R.find(te=>te.id===M.subjectId),_e=j&&Ae(j,P,N);d.querySelector("[data-v3n]").innerHTML=`T${I.t} · ISO ${I.iso} · ${I.fps} fps ${I.shutter}°${+I.nd?` · ND ${(I.nd*.3).toFixed(1)}`:""}${_e?` — ${xe(j.name||"Pessoa")}: <b>${_e.E>0?Ps(_e.N):"sem luz"}</b>${_e.E>0?` (${_n(_e.E)}, ${Ri(_e.rel)})`:""}`:""}`,En&&En.update(ps(N,R,P,M.subjectId))}function Hn(){const d=gr(a.items);return g(Jr(a.items,(o.anim||0)*d.total,d))}const w='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',z='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';let ne=0;const X=d=>d.kind==="person"?d.name||"Pessoa":H()[d.id]||"Câmara",Y=d=>`${(Math.round(d*10)/10).toLocaleString("pt-PT",{minimumFractionDigits:1,maximumFractionDigits:1})} s`;let Pe="";function Ge(){const d=i.querySelector("[data-animbar]");if(!d)return;const _=gr(a.items),M=a.items.filter(P=>_.map.has(P.id));if(!M.length){d.innerHTML&&(d.innerHTML="",Pe=""),o.anim!=null&&Oe(!0);return}const R=_.total||1,C=M.map(P=>{const N=_.map.get(P.id);return`${P.id}:${N.start.toFixed(2)}:${N.dur.toFixed(2)}:${X(P)}:${P.id===o.sel}`}).join("|");C!==Pe&&(Pe=C,d.innerHTML=`<button type="button" class="lm-ab lm-play primary" data-play title="Ver o movimento">${w}<span>Movimento</span></button>
        <div class="lm-tl-w"><div class="lm-tl-rows">${M.map(P=>{const N=_.map.get(P.id);return`<button type="button" class="lm-tl-r ${P.id===o.sel?"on":""}" data-tlsel="${P.id}" title="${xe(X(P))}: ${Y(N.start)} a ${Y(N.end)}"><span class="lm-tl-l">${xe(X(P))}</span><span class="lm-tl-tr"><i class="${P.kind}" style="left:${N.start/R*100}%;width:${Math.max(1.5,N.dur/R*100)}%"></i></span></button>`}).join("")}<span class="lm-tl-ph" data-ph></span></div>
        <input type="range" class="lm-t" data-t min="0" max="1000" value="0" aria-label="Momento do movimento"></div><span class="lm-tl-n" data-tn></span>`,d.querySelector("[data-play]").addEventListener("click",()=>o.playing?Oe():De()),d.querySelector("[data-t]").addEventListener("input",P=>{Oe(),o.anim=+P.target.value/1e3,en()}),d.querySelectorAll("[data-tlsel]").forEach(P=>P.addEventListener("click",()=>{o.playing&&Oe(),o.sel=P.dataset.tlsel,Mt()})));const I=o.anim||0;d.querySelector("[data-t]").value=Math.round(I*1e3),d.querySelector("[data-ph]").style.left=`calc(var(--tl-l) + (100% - var(--tl-l)) * ${I})`,d.querySelector("[data-tn]").textContent=`${Y(I*_.total)} / ${Y(_.total)}`,d.querySelector("[data-play]").innerHTML=`${o.playing?z:w}<span>${o.playing?"Pausa":"Movimento"}</span>`}function De(){(o.anim==null||o.anim>=1)&&(o.anim=0);const d=Math.max(1.5,gr(a.items).total)*1e3;let _=performance.now();o.playing=!0,o.markFor=null,G.classList.remove("marking");const M=R=>{o.anim=Math.min(1,o.anim+(R-_)/d),_=R,en(),o.anim<1&&o.playing?ne=requestAnimationFrame(M):(o.playing=!1,Ge())};ne=requestAnimationFrame(M),Ge()}function Oe(d=!1){cancelAnimationFrame(ne),o.playing=!1,d&&(o.anim=null),Ge()}const qe={light:"light",camera:"camera",mod:"modifier",stand:"stand"},st=d=>{var _;return d.category!=="modifier"||zu.includes((_=d.specs)==null?void 0:_.mod)},rt=d=>String(d||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let $e=null,mt="";function Ht(){const d=i.querySelector("[data-pop]");d.hidden=!0,$e=null,i.querySelectorAll("[data-tool]").forEach(_=>_.classList.remove("on"))}function Bt(d,_){const M=i.querySelector("[data-pop]");if($e===d)return Ht();$e=d,mt="",i.querySelectorAll("[data-tool]").forEach(I=>I.classList.toggle("on",I===_));const R=_.getBoundingClientRect(),C=i.querySelector(".lm-full").getBoundingClientRect();M.style.top=`${Math.max(8,Math.min(R.top-C.top,C.height-460))}px`,M.hidden=!1,Rt()}function Rt(){const d=i.querySelector("[data-pop]"),_=$e;if(!_)return;if(_==="person"||_==="natural"||_==="set"){const te=_==="person"?[...s.map(ae=>[ae,ae]),["","Outra pessoa"]]:_==="natural"?Object.entries(Is):Object.entries(ls).map(([ae,ie])=>[ae,ie[0]]);d.innerHTML=`<h4>${{person:"Pessoa",natural:"Luz natural",set:"Peça de décor"}[_]}</h4><div class="lm-pl">${te.map(([ae,ie])=>`<button type="button" class="lm-pi" data-basic="${xe(ae)}"><span>${xe(ie)}</span></button>`).join("")}</div>`,d.querySelectorAll("[data-basic]").forEach(ae=>ae.addEventListener("click",()=>{Ht(),_==="person"?ln("person",null,ae.dataset.basic):ln(_,ae.dataset.basic)}));return}const M=qe[_],R=Q(),C=rt(mt).split(/\s+/).filter(Boolean),I=te=>C.every(ae=>rt(`${te.brand} ${te.name} ${ui(te)}`).includes(ae)),P=c.filter(te=>te.category===M&&st(te)&&I(te)),N=te=>c.some(ae=>ae.category===te.category&&rt(ae.name)===rt(te.name)&&rt(ae.brand)===rt(te.brand)),W=a.limit?[]:Kr.map((te,ae)=>({c:te,i:ae})).filter(({c:te})=>te.category===M&&st(te)&&!N(te)&&I(te)),j={light:"Luzes",camera:"Câmaras",mod:"Frames, bandeiras, rebatedores",stand:"Tripés e suportes"}[_];d.innerHTML=`<h4>${j}</h4><input type="search" class="lm-pq" data-pq placeholder="Procurar…" value="${xe(mt)}" aria-label="Procurar">
      <div class="lm-pl">${P.length?`<span class="lm-plh">Equipamento do projeto</span>${P.map(te=>{const ae=R.get(te.id)||0;return`<button type="button" class="lm-pi ${ae>=te.qty?"full":""} ${ae>te.qty?"over":""}" draggable="true" data-kit-g="${te.id}" title="${xe(ui(te))}"><span class="lm-kit-n">${xe(te.name)}<small>${xe([te.brand,ui(te)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${ae}/${te.qty}</span></button>`}).join("")}`:`<p class="muted small">${C.length?"Nada na lista com isto.":"Ainda não há nada desta categoria no equipamento."}</p>`}
      ${W.length?`<span class="lm-plh">Catálogo geral <small>(entra sozinho na lista)</small></span>${W.slice(0,40).map(({c:te,i:ae})=>`<button type="button" class="lm-pi cat" data-cat-i="${ae}" title="${xe(ui(te))}"><span class="lm-kit-n">${xe(te.name)}<small>${xe([te.brand,ui(te)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${Xt.plus}</span></button>`).join("")}`:""}
      ${a.limit?'<p class="muted small lm-limhint">Limitado à lista. Desliga “Só a lista de equipamento” em cima para ir buscar ao catálogo geral.</p>':""}</div>
      <button type="button" class="btn ghost sm" data-own>${Xt.plus} ${a.limit?"Juntar ao equipamento…":"Outro (escrever à mão)…"}</button>`;const _e=d.querySelector("[data-pq]");_e.addEventListener("input",()=>{mt=_e.value;const te=_e.selectionStart;Rt();const ae=d.querySelector("[data-pq]");ae.focus(),ae.setSelectionRange(te,te)}),d.querySelectorAll("[data-kit-g]").forEach(te=>{te.addEventListener("click",()=>{Ht(),Gn(E(te.dataset.kitG))}),te.addEventListener("dragstart",ae=>{ae.dataTransfer.setData("text/x-gear",te.dataset.kitG),ae.dataTransfer.effectAllowed="copy"})}),d.querySelectorAll("[data-cat-i]").forEach(te=>te.addEventListener("click",async()=>{const ae=await an(Kr[+te.dataset.catI]);ae&&(Ht(),Gn(ae,null,!0))})),d.querySelector("[data-own]").addEventListener("click",()=>{Ht(),Zc(e,{cat:M,onDone:async te=>{c=await po(e.id),Mt(),te&&!a.limit&&Gn(E(te.id),null,!0)}})})}async function an(d){const{data:_,error:M}=await Mn.from("gear").insert({project_id:e.id,category:d.category,name:d.name,brand:d.brand||"",qty:1,specs:JSON.parse(JSON.stringify(d.specs||{})),position:Date.now()/1e3}).select().single();return M?(yn(M.message),null):(c.push(_),yn(`${Jt(_)} juntado ao equipamento do projeto.`),_)}function We(){$e&&Rt()}async function on(d,_=0,M=!1){const R=(Q().get(d.id)||0)+_;if(R<d.qty||M)return!0;if(!a.limit){const{error:C}=await Mn.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",d.id);return C?(yn(C.message),!1):(d.qty=R+1,yn(`Equipamento atualizado: ${Jt(d)} passa a ${d.qty}.`),!0)}return new Promise(C=>{const I=Xc(`<h2>Só há ${d.qty} na lista</h2><p>${xe(Jt(d))} já está ${R===1?"uma vez":R+" vezes"} neste mapa e o equipamento do projeto tem ${d.qty}. Para usar mais um, junta-o à lista (a quantidade passa para ${R+1}).</p>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-yes>Juntar mais um ao equipamento</button></div>`,{onClose:()=>C(!1)});I.el.querySelector("[data-yes]").addEventListener("click",async()=>{const{error:P}=await Mn.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",d.id);if(P){yn(P.message);return}d.qty=R+1,yn(`${Jt(d)}: agora são ${d.qty} no equipamento.`),I.el.querySelector("[data-yes]").disabled=!0,C(!0),setTimeout(()=>I.close(),0)})})}const wt=()=>{const{w:d,h:_}=Fe(),M=o.view;return{x:Math.round((d/2-M.x)/M.k*10)/10,y:Math.round((_/2-M.y)/M.k*10)/10}};async function Gn(d,_,M=!1){var P,N,W,j,_e,te;if(!d||!await on(d,0,M))return;const R=_||wt(),C={id:La(),x:R.x,y:R.y,rot:0,gear_id:d.id};let I;if(d.category==="light"){const ae=d.specs||{};I={...C,kind:"light",intensity:70,cct:ae.cct?ae.color==="tungsten"?ae.cct[0]:ae.cct[1]>=5600&&ae.cct[0]<=5600?5600:ae.cct[1]:5600,gel:"",diff:"",mod_id:null,height:2.2,tilt:-15,dmx:"",notes:""}}else if(d.category==="camera"){const ae=c.find(ve=>ve.category==="lens"),ie=ae&&(((P=qr(ae))==null?void 0:P[2])||((N=qr(ae))==null?void 0:N[0])||((j=(W=ae.specs)==null?void 0:W.zoom)==null?void 0:j[0]))||35;I={...C,kind:"camera",rot:-90,code:"",lens_id:(ae==null?void 0:ae.id)||null,focal:ie,height:1.5,tilt:0}}else if(d.category==="modifier")I={...C,kind:"mod",fabric:((_e=d.specs)==null?void 0:_e.fabric)??""};else if(d.category==="stand")I={...C,kind:"stand",height:(te=d.specs)!=null&&te.max_h?Math.min(2.2,d.specs.max_h):null};else return yn("Só luzes, câmaras, modificadores e tripés vão para o mapa.");v.push("juntar"),a.items.push(I),o.sel=I.id,Mt(),L()}function ln(d,_,M){const R=wt(),C={id:La(),kind:d,x:R.x,y:R.y,rot:0},I=d==="person"?{...C,name:M??s[0]??""}:d==="natural"?{...C,type:_,cct:_==="ceu"?7e3:_==="sol"?5600:6e3,intensity:100,notes:""}:{...C,piece:_,w:ls[_][1],h:ls[_][2]};v.push("juntar"),a.items.push(I),o.sel=I.id,Mt(),L()}const tn=(d,_,M,R="text",C="")=>`<label class="mini">${_}<input data-k="${d}" type="${R}" value="${xe(M??"")}" ${C}></label>`,Vn=(d,_)=>{const M=c.filter(I=>I.category==="stand"),R=M.filter(I=>{var P;return(((P=I.specs)==null?void 0:P.stand)||"light")===_}),C=M.filter(I=>!R.includes(I));return M.length?`<label class="mini">Tripé / suporte<select data-k="stand_id"><option value="">—</option>${[...R,...C].map(I=>`<option value="${I.id}" ${I.id===d.stand_id?"selected":""}>${xe(Jt(I))}</option>`).join("")}</select></label>`:""},Un=(d,_,M)=>`${M!=null?`<option value="">${M}</option>`:""}${d.map(R=>`<option value="${R.id}" ${R.id===_?"selected":""}>${xe(Jt(R))}</option>`).join("")}`,Tt=d=>a.limit?[]:Kr.map((_,M)=>({c:_,i:M})).filter(({c:_})=>{var M;return _.category==="modifier"&&d.includes((M=_.specs)==null?void 0:M.mod)&&!c.some(R=>R.category==="modifier"&&rt(R.name)===rt(_.name)&&rt(R.brand)===rt(_.brand))});function cn(d,_){var I,P;const M=((I=_==null?void 0:_.specs)==null?void 0:I.mod)||"frame";if(M==="flag")return"";const R=M==="bounce"?Pf:M==="net"?Jc:Yc.filter(N=>!Jc.includes(N)),C=d.fabric??((P=_==null?void 0:_.specs)==null?void 0:P.fabric)??"";return`<label class="mini">${M==="bounce"?"Superfície":"Tela"}<select data-k="fabric">${R.map(N=>{const W=Os(N);return`<option value="${xe(N)}" ${N===C?"selected":""}>${N?`${N}${W&&M!=="bounce"?` (−${String(W.stops).replace(".",",")})`:""}`:"—"}</option>`}).join("")}</select></label>`}function Nn(d,_,M,R,C){const I=Tt(C),P=E(d[_]),N=E(d.gear_id),W=(pe,Te,Je)=>`<option value="${Te}" ${Te===d[_]?"selected":""} ${Je.ok||Te===d[_]?"":"disabled"}>${xe(Jt(pe))} — ${xe(Je.ok?jc(pe):Je.why)}${Je.ok&&Je.adapter?" (com adaptador)":""}</option>`,j=[...R.map(pe=>({g:pe,v:pe.id})),...I.map(({c:pe,i:Te})=>({g:pe,v:`cat:${Te}`,cat:!0}))].map(pe=>({...pe,f:se(d,_,pe.g)})),_e=j.filter(pe=>pe.f.ok||pe.v===d[_]),te=j.filter(pe=>!pe.f.ok&&pe.v!==d[_]),ae=_e.filter(pe=>!pe.cat),ie=_e.filter(pe=>pe.cat),ve=P&&se(d,_,P),ue=N?Jt(N):"esta luz";return`<label class="mini">${M}<select data-k="${_}"><option value="">${j.length?"Nenhum":"Nenhum no equipamento"}</option>${ae.map(pe=>W(pe.g,pe.v,pe.f)).join("")}${ie.length?`<optgroup label="Catálogo geral (entra na lista)">${ie.map(pe=>W(pe.g,pe.v,pe.f)).join("")}</optgroup>`:""}${te.length?`<optgroup label="Não encaixa em ${xe(ue)}">${te.map(pe=>W(pe.g,pe.v,pe.f)).join("")}</optgroup>`:""}</select></label>
      ${P&&ve&&!ve.ok?`<p class="lm-warn small" data-nofit="${_}">${xe(Jt(P))} não encaixa em ${xe(ue)}: ${xe(ve.why)}.</p>`:""}
      ${P?ve!=null&&ve.ok&&ve.why?`<p class="small muted lm-modfx">${xe(ve.why)}</p>`:"":!ae.length&&a.limit?`<p class="small muted lm-modfx">${R.length?"Nada da lista encaixa nesta luz":"Só a lista de equipamento"}: <button type="button" class="link-btn small" data-addmod="${_}">juntar do catálogo…</button></p>`:""}`}function Wt(d,_){var C;const M=((C=_.m)==null?void 0:C.kind)==="fresnel"?{sp:_.m.sp,fl:_.m.fl,def:25}:!_.m&&_.F?{sp:_.F.sp,fl:_.F.fl,def:jl(_.g,_.s).beam}:null;if(!M)return"";const R=Math.round(rl(d,M,M.def));return`<label class="mini lm-range">Spot / flood <b data-out="spot">${R}°</b><input data-k="spot" type="range" min="${M.sp}" max="${M.fl}" step="1" value="${R}"></label><p class="small muted lm-spotx"><span>spot ${M.sp}°</span><span>flood ${M.fl}°</span></p>`}function sn(d){const _=d.look||{},M=(R,C)=>R.map(([I,P])=>`<option value="${xe(I)}" ${I===C?"selected":""}>${xe(P)}</option>`).join("");return`<details class="lm-more lm-look" ${_.k?"open":""}><summary>Aspeto no 3D${_.k?`: ${_.k==="f"?"mulher":"homem"}`:""}</summary>
      <label class="mini">Pessoa<select data-look="k">${M(qM,_.k||"")}</select></label>
      ${_.k?`<div class="lm-pair"><label class="mini">Idade<input data-look="age" type="number" min="5" max="90" step="1" value="${+_.age||30}"></label><label class="mini">Pele<select data-look="skin">${M(YM,_.skin||"clara")}</select></label></div>
      <div class="lm-pair"><label class="mini">Cabelo<select data-look="hair">${M(XM,_.hair||"")}</select></label><label class="mini">Cor<select data-look="hc">${M(KM,_.hc||"")}</select></label></div>
      <label class="mini">Roupa<select data-look="out">${M(ZM,_.out||"casual")}</select></label>
      <p class="small muted">Montada no teu computador (a primeira vez demora uns segundos). Dados abertos do MakeHuman (CC0).</p>`:'<p class="small muted">O manequim é o mais leve. Mulher e homem são pessoas realistas, com cabelo e roupa.</p>'}
    </details>`}function Zt(){var P,N,W,j,_e,te,ae,ie,ve,ue,pe,Te,Je,Nt,gt,nn,dn;const d=a.items.find(me=>me.id===o.sel),_=i.querySelector("[data-props]");if(_.hidden=!d,!d){_.innerHTML='<h3 class="h3">Como funciona</h3><ul class="lm-help"><li>Junta luzes, câmaras e frames a partir do <b>Equipamento</b> à esquerda.</li><li>Arrasta para mover; a bolinha azul roda (Shift = livre).</li><li>Setas movem 10 cm (Shift: 50 cm).</li><li><kbd>Delete</kbd> apaga · <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.</li><li>Roda do rato aproxima; arrastar o fundo move o mapa.</li></ul>';return}let M="",R="";if(d.kind==="light"){const me=O(d),Be=me.s,Qe=Be.cct&&Be.cct[0]===Be.cct[1],ht=c.filter(Ft=>{var _t;return Ft.category==="modifier"&&Bu.includes((_t=Ft.specs)==null?void 0:_t.mod)}),bt=c.filter(Ft=>{var _t;return Ft.category==="modifier"&&Xr.includes((_t=Ft.specs)==null?void 0:_t.mod)});R=me.g?"":'<p class="lm-warn">Esta luz não está no equipamento do projeto. Escolhe uma da lista:</p>',M=`<label class="mini lm-gearsel" title="Aparelho"><select data-k="gear_id" aria-label="Aparelho">${Un(c.filter(Ft=>Ft.category==="light"),d.gear_id,me.g?null:"— escolher —")}</select></label>${me.g?`<p class="lm-gearspec">${xe(ui(me.g))}</p>`:""}
        <label class="mini lm-range">Intensidade <b data-out="intensity">${Math.round(+d.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" step="1" value="${+d.intensity||0}"></label>
        ${Be.color==="rgb"?`<div class="lm-pair"><label class="mini">Cor RGB<input data-k="rgb" type="color" value="${xe(d.rgb||"#ffffff")}"></label><button type="button" class="btn ghost sm" data-norgb ${d.rgb?"":"hidden"}>Usar temperatura</button></div>`:""}
        ${Qe?`<p class="small muted">Temperatura fixa: ${Be.cct[0]}K</p>`:`<label class="mini lm-range">Temperatura <b data-out="cct">${me.cct}K</b><input data-k="cct" type="range" min="${((P=Be.cct)==null?void 0:P[0])||2e3}" max="${((N=Be.cct)==null?void 0:N[1])||1e4}" step="50" value="${me.cct}"></label>`}
        <div class="lm-pair"><label class="mini">Gelatina<select data-k="gel">${ja.map(([Ft,_t])=>`<option value="${xe(Ft)}" ${Ft===(d.gel||"")?"selected":""}>${_t}</option>`).join("")}</select></label>
        <label class="mini">Difusão<select data-k="diff">${Yc.filter(Ft=>!/negativo|ultrabounce/i.test(Ft)).map(Ft=>{const _t=Os(Ft);return`<option value="${xe(Ft)}" ${Ft===(d.diff||"")?"selected":""}>${Ft?`${Ft} (−${String(_t.stops).replace(".",",")})`:"Sem difusão"}</option>`}).join("")}</select></label></div>
        ${Nn(d,"mod_id","Modificador",ht,Bu)}
        ${Wt(d,me)}
        ${Nn(d,"acc_id","Acessório",bt,Xr)}
        <div class="lm-pair">${tn("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${tn("tilt","Inclinação (°)",d.tilt,"number",'step="5" min="-90" max="90"')}</div>
        <p class="lm-read" data-read></p>
        <details class="lm-more" ${d.dmx||d.notes||d.battery||d.stand_id?"open":""}><summary>Tripé, DMX e notas</summary>
          ${Vn(d,"light")}
          <div class="lm-pair">${tn("dmx","Canal DMX",d.dmx,"text",'placeholder="ex: U1 / 101"')}${Be.battery?`<label class="check mini-check"><input type="checkbox" data-k="battery" ${d.battery?"checked":""}> A bateria</label>`:""}</div>
          ${tn("notes","Notas",d.notes)}
        </details>`}if(d.kind==="camera"){const me=E(d.gear_id),Be=E(d.lens_id),Qe=Be?qr(Be):null;R=me?`<p class="lm-gear"><b>${xe(Jt(me))}</b><small>${xe(ui(me))}</small></p>`:'<p class="lm-warn">Esta câmara não está no equipamento. Escolhe uma da lista:</p>';const ht=c.filter(bt=>bt.category==="lens");M=`${pf(d)}<label class="mini">Câmara<select data-k="gear_id">${Un(c.filter(bt=>bt.category==="camera"),d.gear_id,me?null:"— escolher —")}</select></label>
        ${d.shot_id&&f(d.shot_id)?"":tn("code","Plano / câmara",d.code,"text",'placeholder="ex: 5.1 ou A-cam"')}
        <label class="mini">Objetiva<select data-k="lens_id">${Un(ht,d.lens_id,ht.length?"— escolher —":"Nenhuma no equipamento")}</select></label>
        ${Qe&&Qe.length?`<label class="mini">Focal<select data-k="focal">${Qe.map(bt=>`<option value="${bt}" ${+bt==+d.focal?"selected":""}>${bt} mm</option>`).join("")}</select></label>`:tn("focal",`Focal (mm)${(W=Be==null?void 0:Be.specs)!=null&&W.zoom?` · ${Be.specs.zoom[0]}–${Be.specs.zoom[1]}`:""}`,d.focal,"number",`min="${((_e=(j=Be==null?void 0:Be.specs)==null?void 0:j.zoom)==null?void 0:_e[0])||4}" max="${((ae=(te=Be==null?void 0:Be.specs)==null?void 0:te.zoom)==null?void 0:ae[1])||1200}"`)}
        ${Vn(d,"camera")}
        <div class="lm-pair">${tn("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${tn("tilt","Inclinação (°)",d.tilt,"number",'step="5" min="-90" max="90"')}</div>
        ${of(d)}
        ${a.items.some(bt=>bt.kind==="person")?`<label class="mini">Segue<select data-k="aim"><option value="">Ninguém (direção fixa)</option>${a.items.filter(bt=>bt.kind==="person").map(bt=>`<option value="${bt.id}" ${bt.id===d.aim?"selected":""}>${xe(bt.name||"Pessoa")}</option>`).join("")}</select></label>`:""}
        <p class="lm-read" data-read></p>${Fc(d)}
        <button type="button" class="btn ghost sm" data-view>${o.viewCam===d.id?"Esconder a vista da câmara":"Ver a vista da câmara"}</button>`}if(d.kind==="stand"){const me=E(d.gear_id);R=me?`<p class="lm-gear"><b>${xe(Jt(me))}</b><small>${xe(ui(me))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',M=`<label class="mini">Tripé / suporte<select data-k="gear_id">${Un(c.filter(Be=>Be.category==="stand"),d.gear_id,me?null:"— escolher —")}</select></label>${tn("height","Altura (m)",d.height,"number",'step="0.1" min="0"')}${tn("notes","Notas (ex: com bandeira 24x36)",d.notes)}`}if(d.kind==="mod"){const me=E(d.gear_id);R=me?`<p class="lm-gear"><b>${xe(Jt(me))}</b><small>${xe(ui(me))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',M=`<label class="mini">Peça<select data-k="gear_id">${Un(c.filter(Be=>{var Qe;return Be.category==="modifier"&&zu.includes((Qe=Be.specs)==null?void 0:Qe.mod)}),d.gear_id,me?null:"— escolher —")}</select></label>
        ${Vn(d,"light")}
        ${cn(d,me)}<p class="lm-read" data-read></p>${tn("notes","Notas",d.notes)}`}d.kind==="natural"&&(M=`<label class="mini">Tipo<select data-k="type">${Object.entries(Is).map(([me,Be])=>`<option value="${me}" ${me===d.type?"selected":""}>${Be}</option>`).join("")}</select></label>${d.type==="sol"&&d.auto?`<p class="small muted">Segue o <button type="button" class="link-btn small" data-opensun>Sol (onde e quando)</button>: ${xe(((ie=a.sun)==null?void 0:ie.time)||"")}, ${d.elev}° de altura, ${_n(+d.lux||0)}. Muda a hora lá.</p>`:d.type==="sol"?`<label class="mini lm-range">Altura do sol <b data-out="elev">${d.elev??35}°</b><input data-k="elev" type="range" min="2" max="90" step="1" value="${d.elev??35}"></label>`:""}
      <label class="mini lm-range">Temperatura <b data-out="cct">${+d.cct||5600}K</b><input data-k="cct" type="range" min="2000" max="12000" step="100" value="${+d.cct||5600}"></label>
      <label class="mini lm-range">Força <b data-out="intensity">${Math.round(+d.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" value="${+d.intensity||0}"></label>${tn("notes","Notas (hora, direção…)",d.notes)}`),d.kind==="person"&&(M=`<label class="mini">Nome<input data-k="name" list="lm-chars" value="${xe(d.name||"")}"><datalist id="lm-chars">${s.map(me=>`<option value="${xe(me)}">`).join("")}</datalist></label>${df(d)}${sn(d)}<div class="lm-read lm-luz" data-read></div>${Fc(d)}`),d.kind==="set"&&(M=`<label class="mini">Peça<select data-k="piece">${Object.entries(ls).map(([me,Be])=>`<option value="${me}" ${me===d.piece?"selected":""}>${Be[0]}</option>`).join("")}</select></label><div class="lm-pair">${tn("w","Largura (m)",d.w,"number",'step="0.1" min="0.1"')}${tn("h","Profundidade (m)",d.h,"number",'step="0.05" min="0.05"')}</div>`);const C={light:"Luz",camera:"Câmara",person:"Pessoa",set:"Décor",mod:"Modificador",natural:"Luz natural",stand:"Tripé / suporte"}[d.kind];_.innerHTML=`<h3 class="h3">${C} <span class="muted">${xe(H()[d.id]||"")}</span></h3>${R}${M}${tn("rot","Rotação (°)",Math.round(d.rot||0),"number",'step="5"')}
      <div class="row"><button type="button" class="btn ghost" data-dup>Duplicar</button><button type="button" class="btn ghost danger-text" data-del>${Xt.trash} Apagar</button></div>`;const I=()=>{var Be,Qe;const me=_.querySelector("[data-read]");if(me){if(d.kind==="light"){const ht=O(d);me.innerHTML=`<span><b>${ht.s.color==="rgb"&&d.rgb?"RGB":`${ht.k}K`}</b> efetivos${d.gel&&Us(d.gel)[2]?` (com ${xe(d.gel)})`:""}</span><span>Feixe <b>${ht.beam>=300?"360°":Math.round(ht.beam)+"°"}</b></span><span>Consumo <b>${Math.round(ht.draw)} W</b>${ht.watts?` de ${ht.watts}`:""}${d.battery?" · bateria":""}</span>${Us(d.gel)[3]?`<span>−${Us(d.gel)[3]} stop${Us(d.gel)[3]>1?"s":""} (ND)</span>`:""}`}if(d.kind==="camera"){const ht=E(d.gear_id),bt=E(d.lens_id),Ft=((Be=ht==null?void 0:ht.specs)==null?void 0:Be.sensor_w)||24.89,_t=((Qe=bt==null?void 0:bt.specs)==null?void 0:Qe.squeeze)||1,yt=2*Math.atan(Ft*_t/(2*(+d.focal||35)))*180/Math.PI,Tn=ro(d);me.innerHTML=`<span>Campo horizontal <b>${yt.toFixed(1)}°</b></span><span>Sensor <b>${Ft} mm</b>${_t>1?` · anamórfica ${_t}x`:""}</span>${Tn.framing?`<span>Daqui: <b>${xe(Tn.framing)}</b>${Tn.subject?` de ${xe(Tn.subject)}`:""}</span>`:""}${ff(d,Tn)}`}d.kind==="light"&&me.insertAdjacentHTML("beforeend",hf(d)),d.kind==="person"&&(me.innerHTML=uf(d)),d.kind==="mod"&&(me.innerHTML=cf(d))}};I(),_.querySelectorAll("[data-k]").forEach(me=>{me.addEventListener("focus",()=>v.push("alterar"),{once:!0}),(me.type==="range"||me.type==="color")&&me.addEventListener("pointerdown",()=>v.push("alterar"),{once:!0});const Be=me.tagName==="SELECT"||me.type==="checkbox"?"change":"input";me.addEventListener(Be,async()=>{var Ft,_t;const Qe=me.dataset.k;let ht=me.type==="checkbox"?me.checked:me.type==="number"||me.type==="range"?Number(me.value):me.value;if(["gear_id","mod_id","acc_id","lens_id","stand_id"].includes(Qe)){if(ht=ht||null,typeof ht=="string"&&ht.startsWith("cat:")){const yt=await an(Kr[+ht.slice(4)]);if(!yt){me.value=d[Qe]||"";return}v.push("alterar"),d[Qe]=yt.id,Mt(),L();return}if(ht&&ht!==d[Qe]){const yt=E(ht);if(!await on(yt)){me.value=d[Qe]||"";return}}}if(Qe==="focal"&&(ht=Number(me.value)),d[Qe]=ht,Qe==="piece"&&(d.w=ls[d.piece][1],d.h=ls[d.piece][2]),Qe==="gear_id"&&d.kind==="light"){const yt=(Ft=E(ht))==null?void 0:Ft.specs;yt!=null&&yt.cct&&(d.cct=Ci(+d.cct||yt.cct[1],yt.cct[0],yt.cct[1])),delete d.type,delete d.temp,delete d.model,delete d.beam}if(Qe==="lens_id"){const yt=qr(E(ht));yt!=null&&yt.length&&!yt.includes(+d.focal)&&(d.focal=yt[Math.min(2,yt.length-1)])}const bt=_.querySelector(`[data-out="${Qe}"]`);bt&&(bt.textContent=Qe==="cct"?`${ht}K`:Qe==="spot"||Qe==="elev"?`${ht}°`:`${Math.round(ht)}%`),Qe==="rgb"&&((_t=_.querySelector("[data-norgb]"))==null||_t.removeAttribute("hidden")),["gear_id","mod_id","acc_id","lens_id","stand_id","piece","type"].includes(Qe)||me.tagName==="SELECT"?Mt():(en(),I()),L()})}),(ve=_.querySelector("[data-norgb]"))==null||ve.addEventListener("click",()=>{v.push("alterar"),delete d.rgb,Mt(),L()}),(ue=_.querySelector("[data-opensun]"))==null||ue.addEventListener("click",()=>oe(!0)),_.querySelectorAll("[data-look]").forEach(me=>me.addEventListener("change",()=>{var Qe;const Be=me.dataset.look;v.push("aspeto"),Be==="k"?me.value?d.look={...Uu(me.value),...((Qe=d.look)==null?void 0:Qe.k)===me.value?d.look:{},k:me.value}:delete d.look:d.look={...d.look||Uu("f"),[Be]:Be==="age"?Math.max(5,Math.min(90,Math.round(+me.value||30))):me.value},Mt(),L()})),_.querySelectorAll("[data-addmod]").forEach(me=>me.addEventListener("click",()=>Zc(e,{cat:"modifier",onDone:async Be=>{var Qe,ht;c=await po(e.id),Be&&Gu.concat(Xr).includes((Qe=Be.specs)==null?void 0:Qe.mod)&&(v.push("alterar"),d[me.dataset.addmod==="acc_id"&&Xr.includes((ht=Be.specs)==null?void 0:ht.mod)?"acc_id":"mod_id"]=Be.id,L()),Mt()}}))),_.querySelectorAll("[data-ce]").forEach(me=>me.addEventListener("change",()=>{const Be=me.dataset.ce,Qe=Be==="wb"&&me.value==="auto"?"auto":Number(me.value);v.push("exposição"),K(d,Be,Qe),Mt(),L()})),(pe=_.querySelector("[data-mkshot]"))==null||pe.addEventListener("click",me=>{me.currentTarget.disabled=!0,_f(d)}),(Te=_.querySelector("[data-linkshot]"))==null||Te.addEventListener("change",me=>{me.target.value&&xf(d,me.target.value,me.target)}),(Je=_.querySelector("[data-unlink]"))==null||Je.addEventListener("click",()=>{v.push("desligar plano"),delete d.shot_id,delete d.auto,Mt(),L()}),(Nt=_.querySelector("[data-marks]"))==null||Nt.addEventListener("click",()=>{o.markFor=o.markFor===d.id?null:d.id,o.markFor&&o.anim&&Oe(!0),G.classList.toggle("marking",!!o.markFor),G.focus({preventScroll:!0}),Zt(),en()}),_.querySelectorAll("[data-rmmark]").forEach(me=>me.addEventListener("click",()=>{v.push("tirar marca"),d.path.splice(+me.dataset.rmmark,1),d.path.length||delete d.path,Mt(),L()})),(gt=_.querySelector("[data-clearpath]"))==null||gt.addEventListener("click",()=>{v.push("tirar movimento"),delete d.path,delete d.after,delete d.wait,delete d.speed,a.items.forEach(me=>{var Be;((Be=me.after)==null?void 0:Be.id)===d.id&&delete me.after}),o.markFor=null,G.classList.remove("marking"),Mt(),L()}),(nn=_.querySelector("[data-view]"))==null||nn.addEventListener("click",()=>{o.viewCam=o.viewCam===d.id?null:d.id,Zt(),Dn()}),(dn=_.querySelector("[data-after]"))==null||dn.addEventListener("change",me=>{v.push("alterar");const[Be,Qe]=me.target.value.split(":");Qe?d.after={id:Qe,how:Be}:delete d.after,Mt(),L()}),_.querySelector("[data-dup]").addEventListener("click",ir),_.querySelector("[data-del]").addEventListener("click",Ic)}async function ir(){const d=a.items.find(M=>M.id===o.sel);if(!d)return;if(d.kind!=="camera")for(const M of["gear_id","mod_id","lens_id","stand_id"]){const R=d[M]&&E(d[M]);if(R&&!await on(R))return}v.push("duplicar");const _={...JSON.parse(JSON.stringify(d)),id:La(),x:d.x+.6,y:d.y+.6};_.kind==="camera"&&(_.code="",delete _.shot_id,delete _.auto),a.items.push(_),o.sel=_.id,_.kind==="camera"&&(o.viewCam=_.id),Mt(),L()}function Ic(){const d=a.items.find(M=>M.id===o.sel),_=(d==null?void 0:d.shot_id)&&f(d.shot_id);v.push("apagar"),a.items=a.items.filter(M=>M.id!==o.sel),a.items.forEach(M=>{var R;M.aim===o.sel&&delete M.aim,((R=M.after)==null?void 0:R.id)===o.sel&&delete M.after}),o.viewCam===o.sel&&(o.viewCam=null),o.markFor===o.sel&&(o.markFor=null),o.sel=null,Mt(),L(),_&&yn(`O plano ${_.code||""} continua na shotlist.`)}const Dc=d=>{var _,M;return`${d.focal||"?"}mm${(+((M=(_=E(d.lens_id))==null?void 0:_.specs)==null?void 0:M.squeeze)||1)>1?" anamórfica":""}`},ro=d=>{const _=g(Jr(a.items,0));return ad(_.find(M=>M.id===d.id)||d,_,{G:E,sensors:mr,labels:H(),W:320})},Nc=()=>{var d;return a.scene_id||a.shot_id&&((d=f(a.shot_id))==null?void 0:d.scene_id)||null};function of(d){const _=fe(d),M=d.expo||{},R=(C,I,P)=>`<label class="mini">${P}<select data-ce="${C}">${I.map(([N,W])=>`<option value="${N}" ${String(N)===String(_[C])?"selected":""}>${W}</option>`).join("")}</select></label>`;return`<div class="lm-camexpo"><span class="lm-camexpo-h">Exposição${Object.keys(M).length?"":" <small>(a do mapa)</small>"}</span>
      <div class="lm-pair">${R("t",nl.map(C=>[C,`T${C}`]),"Diafragma")}${R("iso",[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].map(C=>[C,`ISO ${C}`]).concat(lf(_.iso)),"ISO")}</div>
      <div class="lm-pair">${R("nd",lt.map(([C,I])=>[C,C?`ND ${I}`:"Sem ND"]),"ND")}${R("wb",sl,"Balanço de brancos")}</div></div>`}const lf=d=>[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].includes(+d)?[]:[[d,`ISO ${d}`]];function cf(d){var W;const _=E(d.gear_id);if(!_)return"";const M=Hn(),R=re||Ve(M),C=Ne(M),I=R.bounces.find(j=>j.id===d.id),P=M.filter(j=>j.kind==="person").map(j=>({q:j,part:Ae(j,R,C).parts.find(_e=>_e.id===d.id)})).filter(j=>j.part&&j.part.E>=1).sort((j,_e)=>_e.part.E-j.part.E),N=jc({..._,specs:{..._.specs,fabric:d.fabric??((W=_.specs)==null?void 0:W.fabric)}});return`<span>${xe(N)}</span>${I?`<span>Recebe <b>${_n(Math.max(...I.E))}</b></span>`:""}${P.length?`<span>Na cara: ${P.map(j=>`${xe(j.q.name||"Pessoa")} <b>${_n(j.part.E)}</b>`).join(" · ")}</span>`:""}`}function df(d){const _=y(d.name);return`${tn("h","Altura (m)",+d.h>0?d.h:"","number",`step="0.01" min="0.5" max="2.5" placeholder="${_?String(_).replace(".",","):"1,75"}"`)}
      <p class="small muted lm-hgt">${+d.h>0?`Só neste mapa.${_?` Na ficha: ${S(_)}.`:""}`:_?`Da ficha de figurino de ${xe(d.name)}: <b>${S(_)}</b>.`:"Sem altura na ficha da personagem (Figurino › Medidas): conta 1,75 m."}</p>`}function uf(d){const _=Hn(),M=_.find(j=>j.id===d.id),R=Ne(_),C=re||Ve(_),I=Ae(M,C,R),P=fe(),N=H();if(!(I.E>0))return`<span class="lm-luz-h">Luz na cara</span><span>Não chega luz nenhuma a ${xe(d.name||"esta pessoa")}.</span>`;const W=I.parts[0].E;return`<span class="lm-luz-h">Luz na cara <small>a ${Le(M).toLocaleString("pt-PT")} m${R?`, virada para ${xe(N[R.id]||"a câmara")}`:""}</small></span>
      <span class="lm-luz-v"><b>${_n(I.E)}</b><b>${Ps(I.N)}</b><em style="--c:${et(I.rel)}">${Ri(I.rel)} face a T${P.t}</em></span>
      <span>${I.ratio?`Contraste <b>${He(I.ratio)}:1</b> (${Ri(Math.log2(I.ratio)).replace("+","")} stop${Math.log2(I.ratio)>1.17?"s":""}) · chave <b>${xe(It(I.key.id,N))}</b>`:`Só ${xe(It(I.key.id,N))} — sem enchimento`}</span>
      <ul class="lm-luz-p">${I.parts.slice(0,6).map(j=>`<li><span>${xe(It(j.id,N))}</span><i><i style="width:${Math.max(3,j.E/W*100)}%"></i></i><b>${_n(j.E)}</b></li>`).join("")}</ul>`}function hf(d){const _=Hn(),M=re||Ve(_),R=M.src.find(P=>P.id===d.id);if(!R)return"";const C=Ne(_),I=_.filter(P=>P.kind==="person").map(P=>({q:P,part:Ae(P,M,C).parts.find(N=>N.id===d.id)})).filter(P=>P.part&&P.part.E>=1).sort((P,N)=>N.part.E-P.part.E);return`<span>No eixo <b>${_n(R.I)}</b> a 1 m · ${_n(R.I/9)} a 3 m <small>(${R.from==="ficha"?"ficha técnica":"estimado pelo consumo"})</small></span><span>${I.length?`Na cara: ${I.map(P=>`${xe(P.q.name||"Pessoa")} <b>${_n(P.part.E)}</b>`).join(" · ")}`:"Não chega à cara de ninguém"}</span>`}function ff(d,_){var _e;const M=g(Jr(a.items,0)),R=M.find(te=>te.id===d.id),C=_.subjectId&&M.find(te=>te.id===_.subjectId);if(!R||!C)return"";const I=Ae(C,Ve(M),R),P=fe(d),N=E(d.lens_id),W=parseFloat(String(((_e=N==null?void 0:N.specs)==null?void 0:_e.tstop)||"").replace(",",".").replace(/^[^\d]*/,"")),j=I.E>0&&W>0&&I.N<W*.95;return`<span>Exposição de ${xe(C.name||"Pessoa")}: <b>${I.E>0?Ps(I.N):"sem luz"}</b>${I.E>0?` (${_n(I.E)} · ISO ${P.iso})`:""}</span>${j?`<span class="danger-text">A objetiva só abre a T${W}: falta ${Ri(2*Math.log2(W/I.N)).replace("+","")} stop de luz</span>`:""}`}function pf(d){var I;const _=d.shot_id&&f(d.shot_id);if(_)return`<div class="lm-plan"><div class="row between"><a class="chip" href="${r}/plano/${_.id}">${Xt.camera} Plano ${xe(_.code||"")}</a><button type="button" class="link-btn small" data-unlink title="A câmara deixa de estar ligada a este plano (o plano continua na shotlist)">Desligar</button></div>
      <p class="small muted">A lente${(I=d.path)!=null&&I.length?", o travelling":""} e o enquadramento estimado passam para o plano. O que escreveres à mão no plano não muda.</p></div>`;const M=new Set(a.items.filter(P=>P.kind==="camera"&&P.shot_id).map(P=>P.shot_id)),R=Nc(),C=l.filter(P=>!M.has(P.id)&&(!R||P.scene_id===R));return`<div class="lm-plan"><button type="button" class="btn primary sm" data-mkshot>${Xt.plus} Criar plano na shotlist</button>
      ${C.length?`<label class="mini">Ou ligar a um plano que já existe<select data-linkshot><option value="">— escolher —</option>${C.map(P=>`<option value="${P.id}">${xe(P.code||"Plano")}${P.description?" · "+xe(String(P.description).slice(0,40)):""}</option>`).join("")}</select></label>`:""}</div>`}function Fc(d){var R;const _=((R=d.path)==null?void 0:R.length)||0,M=o.markFor===d.id;return`<div class="lm-mov"><span class="lm-mov-h">Movimento${_?` <span class="muted">· ${ec(d).toLocaleString("pt-PT",{maximumFractionDigits:1})} m${d.kind==="camera"?" de travelling":""}</span>`:""}</span>
      ${_?mf(d):""}
      ${_?`<ol class="lm-marks">${d.path.map((C,I)=>`<li>Marca ${I+2}<button type="button" class="icon-btn sm" data-rmmark="${I}" aria-label="Tirar a marca ${I+2}">${Xt.close}</button></li>`).join("")}</ol>`:""}
      <div class="row wrap-gap"><button type="button" class="btn ${M?"primary":"ghost"} sm" data-marks aria-pressed="${M}">${M?"Acabar de marcar":_?"Juntar marcas":"Marcar movimento"}</button>${_?'<button type="button" class="btn ghost sm" data-clearpath>Tirar o movimento</button>':""}</div>
      ${M?`<p class="small lm-markhint">Clica no mapa onde ${d.kind==="camera"?"a câmara":xe(d.name||"a pessoa")} vai a seguir. Esc acaba.</p>`:_?'<p class="small muted">Arrasta as marcas para as mudar. "Movimento", em baixo, mostra tudo a andar ao mesmo tempo.</p>':""}</div>`}function mf(d){var I;const _=gr(a.items),M=_.map.get(d.id)||{start:0,dur:0},R=a.items.filter(P=>{var N;return P.id!==d.id&&((N=P.path)==null?void 0:N.length)}),C=(I=d.after)!=null&&I.id&&R.some(P=>P.id===d.after.id)?`${d.after.how}:${d.after.id}`:"";return`<div class="lm-pair"><label class="mini">Começa<select data-after><option value="">No início</option>${R.map(P=>`<option value="end:${P.id}" ${C===`end:${P.id}`?"selected":""}>Depois de ${xe(X(P))}</option><option value="start:${P.id}" ${C===`start:${P.id}`?"selected":""}>Com ${xe(X(P))}</option>`).join("")}</select></label>${tn("wait","Espera (s)",d.wait||0,"number",'step="0.5" min="0"')}</div>
      <label class="mini">Velocidade<select data-k="speed">${Object.entries(Wf).map(([P,N])=>`<option value="${P}" ${(d.speed||"normal")===P?"selected":""}>${N}</option>`).join("")}</select></label>
      <p class="small muted">Anda de ${Y(M.start)} a ${Y(M.start+M.dur)}.</p>`}function gf(){return new Promise(d=>{let _=!1;const M=C=>{_||(_=!0,d(C))},R=Xc(`<h2>De que cena é este plano?</h2><form class="stack"><div class="field"><label for="lmsc">Cena</label><select id="lmsc">${u.map(C=>`<option value="${C.id}">${xe([C.number,C.heading].filter(Boolean).join(" · ")||"Cena")}</option>`).join("")}<option value="">Sem cena</option></select></div>
        <p class="muted small">O mapa fica ligado a esta cena: as outras câmaras também criam planos nela.</p><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar plano</button></div></form>`,{onClose:()=>M(void 0)});R.el.querySelector("form").addEventListener("submit",C=>{C.preventDefault(),M(R.el.querySelector("#lmsc").value||null),R.close()})})}async function _f(d){var ve,ue,pe;let _=Nc();if(!_&&u.length){const Te=await gf();if(Te===void 0)return Zt();_=Te,Te&&(a.scene_id=Te)}const M=u.find(Te=>Te.id===_),R=new Set(l.map(Te=>String(Te.code||"").trim())),C=l.filter(Te=>(Te.scene_id||null)===(_||null));let I=C.length+1,P;do P=M!=null&&M.number?`${M.number}.${I}`:String(I),I++;while(R.has(P));const N=ro(d),W=Dc(d),j=(ve=d.path)!=null&&ve.length?"Travelling":d.aim&&((pe=(ue=a.items.find(Te=>Te.id===d.aim))==null?void 0:ue.path)!=null&&pe.length)?"Panorâmica":"",_e=[...new Set(N.inFrame.map(Te=>{var Je;return(Je=h.find(Nt=>Nt.name===Te))==null?void 0:Je.id}).filter(Boolean))],te=Math.max(0,...C.map(Te=>+Te.position||0))+1,{data:ae,error:ie}=await Mn.from("shots").insert({project_id:e.id,scene_id:_,code:P,position:te,lens:W,framing:N.framing||"",movement:j,lightmap_id:t.id,cast_ids:_e}).select().single();if(ie)return yn(ie.message),Zt();l.push(ae),v.push("ligar plano"),d.shot_id=ae.id,d.code=P,d.auto={lens:W,framing:N.framing||"",movement:j},Mt(),clearTimeout(D),D=setTimeout(()=>T.write(),300),yn(`Plano ${P} criado na shotlist${N.framing?` (${N.framing.toLowerCase()}, ${W})`:""}.`)}async function xf(d,_,M){const R=f(_);if(R){if(R.lightmap_id&&R.lightmap_id!==t.id&&!await fo(`O plano ${R.code||""} já tem outro mapa de luz. Passa a abrir este?`,"Ligar")){M&&(M.value="");return}if(v.push("ligar plano"),d.shot_id=_,d.code=R.code||d.code,d.auto={},R.lightmap_id!==t.id){const{error:C}=await Mn.from("shots").update({lightmap_id:t.id}).eq("id",_);C?yn(C.message):R.lightmap_id=t.id}Mt(),L()}}let ao;function vf(){clearTimeout(ao),a.items.some(d=>d.kind==="camera"&&d.shot_id)&&(ao=setTimeout(Mf,1500))}async function Mf(){var _,M,R;let d=!1;for(const C of a.items.filter(I=>I.kind==="camera"&&I.shot_id)){const I=f(C.shot_id);if(!I)continue;const P=C.aim&&((M=(_=a.items.find(_e=>_e.id===C.aim))==null?void 0:_.path)==null?void 0:M.length),N={lens:Dc(C),framing:ro(C).framing||"",movement:(R=C.path)!=null&&R.length?"Travelling":P?"Panorâmica":""},W={...C.auto||{}},j={};for(const _e of["lens","framing","movement"]){const te=N[_e],ae=I[_e]||"";if(te===ae){(W[_e]||"")!==te&&(W[_e]=te,d=!0);continue}(!ae||ae===W[_e])&&(j[_e]=te,W[_e]=te,d=!0)}if(C.auto=W,Object.keys(j).length){const{error:_e}=await Mn.from("shots").update({...j,updated_at:new Date().toISOString()}).eq("id",I.id);if(_e){yn(_e.message);continue}Object.assign(I,j)}}d&&T.write()}function Uc(d){const _=a.items.filter(I=>I.kind==="light"),M=a.items.filter(I=>I.kind==="camera"),R=a.items.filter(I=>I.kind==="natural"),C=a.items.filter(I=>I.kind==="mod");return[...M.map(I=>{const P=E(I.gear_id),N=E(I.lens_id);return{lab:d[I.id],color:"#1E2AD4",what:P?Jt(P):"Câmara (fora da lista)",how:[N?Jt(N):"",I.focal?`${I.focal}mm`:"",I.height?`altura ${I.height} m`:"",I.tilt?`tilt ${I.tilt}°`:"",E(I.stand_id)?Jt(E(I.stand_id)):""].filter(Boolean).join(" · "),notes:""}}),..._.map(I=>{const P=O(I);return{lab:d[I.id],color:P.color,what:P.g?Jt(P.g):`${I.type||"Luz"} (fora da lista)`,how:[`${Math.round(+I.intensity||0)}%`,P.s.color==="rgb"&&I.rgb?"RGB "+I.rgb:`${P.k}K`,I.gel,I.diff,P.mod?Jt(P.mod):"",P.beam>=300?"360°":Math.round(P.beam)+"°",I.height?`h ${I.height} m`:"",I.tilt?`tilt ${I.tilt}°`:"",I.dmx?`DMX ${I.dmx}`:"",I.battery?"bateria":"",E(I.stand_id)?Jt(E(I.stand_id)):""].filter(Boolean).join(" · "),notes:I.notes||""}}),...R.map(I=>({lab:d[I.id],color:Pa(+I.cct||5600),what:Is[I.type]||"Luz natural",how:`${I.cct||5600}K · ${Math.round(+I.intensity||0)}%`,notes:I.notes||""})),...C.map(I=>{var N;const P=E(I.gear_id);return{lab:"",color:"#cfd3e0",what:P?Jt(P):"Frame (fora da lista)",how:I.fabric||((N=P==null?void 0:P.specs)==null?void 0:N.fabric)||"",notes:I.notes||""}})]}function Oc(){const d=a.items.filter(N=>N.kind==="light").map(O),_=a.items.filter(N=>N.kind==="light"),M=d.filter((N,W)=>!_[W].battery),R=M.reduce((N,W)=>N+W.draw,0),C=M.reduce((N,W)=>N+W.watts,0),I=d.length-M.length,P=c.filter(N=>{var W;return N.category==="power"&&((W=N.specs)==null?void 0:W.capacity_w)}).reduce((N,W)=>N+W.specs.capacity_w*(W.qty||1),0);return{now:R,max:C,amps:C/230,circuits:Math.max(1,Math.ceil(C/3680)),bat:I,cap:P}}function yf(){const d=g(Jr(a.items,0)),_=d.filter(N=>N.kind==="person"),M=Ve(d);if(!_.length||!M.src.length)return null;const R=Ne(d),C=fe(),I=H(),P=+C.shutter/360/(+C.fps||25);return{line:`ISO ${C.iso} · ${C.fps} fps · ${C.shutter}° (1/${Math.round(1/P)} s)${+C.nd?` · ND ${(C.nd*.3).toFixed(1)}`:""} · a trabalhar a T${C.t}, a cara precisa de ${_n(Wi(+C.t,C))}${R?` · fotómetro virado para ${I[R.id]||"a câmara"}`:""}. Valores aproximados.`,rows:_.map(N=>{const W=Ae(N,M,R);return{name:N.name||"Pessoa",lux:W.E>0?_n(W.E):"sem luz",t:W.E>0?Ps(W.N):"—",rel:Number.isFinite(W.rel)?`${Ri(W.rel)} face a T${C.t}`:"",more:[W.ratio?`contraste ${He(W.ratio)}:1`:"",W.key?`chave ${It(W.key.id,I)}`:""].filter(Boolean).join(" · ")}})}}function kc(){return[...Q().entries()].map(([_,M])=>({g:E(_),n:M})).filter(_=>_.g).sort((_,M)=>_.g.category.localeCompare(M.g.category)||Jt(_.g).localeCompare(Jt(M.g)))}function oo(d){const _=a.items.filter(P=>(P.kind==="light"||P.kind==="camera"||P.kind==="mod"||P.kind==="stand")&&!E(P.gear_id)).length;if(i.querySelector("[data-hint]").innerHTML=_?`<span>${_} peça${_>1?"s":""} fora do equipamento — seleciona e escolhe da lista</span>`:"",i.querySelector("[data-drawer]").hidden)return;const M=Uc(d);i.querySelector("[data-legend]").innerHTML=`<h3 class="h3">Legenda</h3>${M.length?`<ul>${M.map(P=>`<li><i style="background:${P.color}"></i>${P.lab?`<strong>${xe(P.lab)}</strong>`:""}<span><b>${xe(P.what)}</b> ${xe(P.how)}${P.notes?` <span class="muted">— ${xe(P.notes)}</span>`:""}</span></li>`).join("")}</ul>`:'<p class="muted small">Junta luzes e câmaras do equipamento.</p>'}`;const R=Oc(),C=R.cap?Math.min(100,R.max/R.cap*100):0;i.querySelector("[data-power]").innerHTML=`<h3 class="h3">Consumo</h3>
      <div class="lm-kw"><b>${(R.max/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>tudo a 100%</span></div>
      <div class="lm-kw"><b>${(R.now/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>com as intensidades do mapa</span></div>
      <p class="small">${R.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A a 230 V · ${R.circuits} circuito${R.circuits>1?"s":""} de 16 A${R.bat?` · ${R.bat} luz${R.bat>1?"es":""} a bateria (fora da conta)`:""}</p>
      ${R.cap?`<div class="lm-cap ${R.max>R.cap?"over":R.max>R.cap*.8?"near":""}"><i style="width:${C}%"></i></div><p class="small ${R.max>R.cap?"danger-text":"muted"}">${R.max>R.cap?`Passa ${((R.max-R.cap)/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW do que os geradores/baterias da lista dão (${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW).`:`Geradores/baterias da lista: ${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW.`}</p>`:'<p class="small muted">Sem gerador nem bateria no equipamento.</p>'}`;const I=kc();i.querySelector("[data-mat]").innerHTML=`<h3 class="h3">Material deste mapa</h3>${I.length?`<ul>${I.map(({g:P,n:N})=>`<li class="${N>P.qty?"over":""}"><span>${N}×</span> ${xe(Jt(P))}${N>P.qty?` <small class="danger-text">só há ${P.qty}</small>`:""}</li>`).join("")}</ul>`:'<p class="muted small">Nada ainda.</p>'}`}const Gr=d=>{const{r:_}=Fe();return{x:(d.clientX-_.left-o.view.x)/o.view.k,y:(d.clientY-_.top-o.view.y)/o.view.k}};$.addEventListener("pointerdown",d=>{if(G.focus({preventScroll:!0}),d.target.classList.contains("lm-rot")){v.push("rodar"),o.drag={mode:"rot"},d.preventDefault();return}const _=d.target.closest("[data-mark]");if(_&&!o.markFor){const[R,C]=_.dataset.mark.split(":");o.anim&&Oe(!0),o.sel=R,o.drag={mode:"mark",id:R,i:+C,snap:JSON.stringify(a.items)},Mt(),d.preventDefault();return}if(o.markFor){const R=a.items.find(C=>C.id===o.markFor);if(R){const C=Gr(d);v.push("marcar"),(R.path||(R.path=[])).push({x:Math.round(C.x*20)/20,y:Math.round(C.y*20)/20}),Mt(),L()}d.preventDefault();return}o.anim&&Oe(!0);const M=d.target.closest("[data-id]");if(M){const R=a.items.find(P=>P.id===M.dataset.id),C=o.sel!==R.id;o.sel=R.id,R.kind==="camera"&&(o.viewCam=R.id);const I=Gr(d);o.drag={mode:"move",dx:R.x-I.x,dy:R.y-I.y,snap:JSON.stringify(a.items)},C?Mt():en()}else{const R=o.sel;o.sel=null,o.drag={mode:"pan",sx:d.clientX,sy:d.clientY,vx:o.view.x,vy:o.view.y},R&&Mt()}d.preventDefault()});const Bc=d=>{var C,I;const _=o.drag;if(!_)return;if(_.mode==="pan"){o.view.x=_.vx+d.clientX-_.sx,o.view.y=_.vy+d.clientY-_.sy,hs();return}const M=a.items.find(P=>P.id===o.sel);if(!M)return;const R=Gr(d);if(_.mode==="mark"){const P=a.items.find(N=>N.id===_.id);if(!((C=P==null?void 0:P.path)!=null&&C[_.i]))return;!_.moved&&_.snap&&v.push("mover marca",_.snap),P.path[_.i]={x:Math.round(R.x*20)/20,y:Math.round(R.y*20)/20},_.moved=!0,Fi();return}if(_.mode==="move")!_.moved&&_.snap&&v.push("mover",_.snap),M.x=Math.round((R.x+_.dx)*20)/20,M.y=Math.round((R.y+_.dy)*20)/20;else{let P=Math.atan2(R.y-M.y,R.x-M.x)*180/Math.PI;if(d.shiftKey||(P=Math.round(P/5)*5),M.rot=P,M.aim){const N=(I=a.items.find(W=>W.id===M.aim))==null?void 0:I.name;delete M.aim,yn(`A câmara deixou de seguir ${N||"a pessoa"} (rodaste-a à mão).`),Zt()}}_.moved=!0,Fi()},zc=()=>{const d=o.drag;o.drag=null,d!=null&&d.moved&&(L(),Zt(),o.lux&&d.mode!=="pan"&&en())};window.addEventListener("pointermove",Bc),window.addEventListener("pointerup",zc),$.addEventListener("wheel",d=>{d.preventDefault();const{r:_}=Fe(),M=d.clientX-_.left,R=d.clientY-_.top,C=Math.max(12,Math.min(300,o.view.k*Math.exp(-d.deltaY*.002)));o.view.x=M-(M-o.view.x)*(C/o.view.k),o.view.y=R-(R-o.view.y)*(C/o.view.k),o.view.k=C,hs()},{passive:!1}),G.addEventListener("dragover",d=>{[...d.dataTransfer.types].includes("text/x-gear")&&(d.preventDefault(),G.classList.add("drop"))}),G.addEventListener("dragleave",()=>G.classList.remove("drop")),G.addEventListener("drop",d=>{const _=d.dataTransfer.getData("text/x-gear");if(G.classList.remove("drop"),!_)return;d.preventDefault();const M=Gr(d);Gn(E(_),{x:Math.round(M.x*10)/10,y:Math.round(M.y*10)/10})});let Vr;G.addEventListener("keydown",d=>{if(d.key==="Escape"&&o.markFor){o.markFor=null,G.classList.remove("marking"),Zt(),en();return}if(!o.sel)return;const _=a.items.find(M=>M.id===o.sel);if((d.key==="Delete"||d.key==="Backspace")&&(d.preventDefault(),Ic()),(d.ctrlKey||d.metaKey)&&d.key.toLowerCase()==="d"&&(d.preventDefault(),ir()),d.key==="Escape"&&(o.sel=null,Mt()),_&&d.key.startsWith("Arrow")&&!d.ctrlKey&&!d.metaKey&&!d.altKey){d.preventDefault(),Vr||v.push("mover");const M=d.shiftKey?.5:.1;d.key==="ArrowLeft"&&(_.x-=M),d.key==="ArrowRight"&&(_.x+=M),d.key==="ArrowUp"&&(_.y-=M),d.key==="ArrowDown"&&(_.y+=M),_.x=Math.round(_.x*100)/100,_.y=Math.round(_.y*100)/100,en(),L(),clearTimeout(Vr),Vr=setTimeout(()=>{Vr=null},700)}}),Ef(i,v),i.querySelectorAll("[data-tool]").forEach(d=>d.addEventListener("click",()=>Bt(d.dataset.tool,d))),i.querySelector("[data-limit]").addEventListener("change",d=>{a.limit=d.target.checked,i.querySelector("[data-limitlabel]").textContent=a.limit?"Só a lista de equipamento":"Lista + catálogo geral",L(),$e&&Rt()}),i.querySelector("[data-drawer-t]").addEventListener("click",d=>{const _=i.querySelector("[data-drawer]");_.hidden=!_.hidden,d.currentTarget.classList.toggle("on",!_.hidden),_.hidden||oo(H())}),(qc=i.querySelector("[data-opt]"))==null||qc.addEventListener("click",()=>n.onOptions());const $c=d=>{$e&&!d.target.closest("[data-pop], [data-tool], #modal")&&Ht()};document.addEventListener("pointerdown",$c,!0),i.querySelector("[data-undo]").addEventListener("click",()=>v.undo()),i.querySelector("[data-fit]").addEventListener("click",At),i.querySelector("[data-lux]").addEventListener("click",()=>ut(!o.lux)),i.querySelector("[data-map3d]").addEventListener("click",()=>Hr(!o.map3d)),i.querySelector("[data-sunb]").addEventListener("click",()=>oe(!o.sunOpen)),i.querySelector("[data-layers-t]").addEventListener("click",()=>{o.layers=!o.layers;try{localStorage.setItem("portal-lm-layers",o.layers?"1":"")}catch{}ye()}),i.querySelector("[data-versb]").addEventListener("click",()=>{const d=i.querySelector("[data-versp]");d.hidden=!d.hidden,ct()}),i.querySelector("[data-sundial]").addEventListener("click",()=>oe(!0)),i.querySelector("[data-undertog]").addEventListener("click",()=>{o.hideUnder=!o.hideUnder,mn="",en()}),i.querySelector("[data-reset]").addEventListener("click",async()=>{var M;if(a.items.length&&!await fo("Recomeçar este mapa de luz? Fica só a câmara e os atores do plano. Dá para voltar atrás com Ctrl+Z.","Recomeçar"))return;let d="",_=[];if(a.shot_id){const{data:R}=await Mn.from("shots").select("code, scene_id, cast_ids, set_ids").eq("id",a.shot_id).maybeSingle();d=(R==null?void 0:R.code)||"A";let C=(M=R==null?void 0:R.cast_ids)!=null&&M.length?R.cast_ids:[];if(!C.length&&(R!=null&&R.scene_id)){const{data:I}=await Mn.from("scenes").select("character_ids").eq("id",R.scene_id).maybeSingle();C=(I==null?void 0:I.character_ids)||[]}if(C.length){const{data:I}=await Mn.from("characters").select("id, name").in("id",C);_=C.map(P=>{var N;return(N=I==null?void 0:I.find(W=>W.id===P))==null?void 0:N.name}).filter(Boolean)}}else{const R=a.items.find(C=>C.kind==="camera");d=(R==null?void 0:R.code)||"A",_=a.items.filter(C=>C.kind==="person").map(C=>C.name).filter(Boolean)}v.push("recomeçar"),a.items=$u({cameraCode:d,people:_}).items,o.sel=null,Mt(),L(),At(),yn("Mapa recomeçado.")}),i.querySelector("[data-png]").addEventListener("click",()=>Ty($,t.title)),i.querySelector("[data-pdf]").addEventListener("click",async()=>{var M;const d=await af($,2),_=H();wy({title:((M=a.versions)==null?void 0:M.length)>1?`${t.title} — ${A()}`:t.title,project:e,img:d,legend:Uc(_),material:kc(),power:Oc(),expo:yf(),notes:[vt()?`Sol — ${a.sun.label||""}, ${a.sun.date}
${be().split("</p>").map(R=>R.replace(/<[^>]+>/g,"").trim()).filter(Boolean).join(`
`)}`:"",a.notes||""].filter(Boolean).join(`
`)})}),(async()=>{const d=i.querySelector("[data-links]");if(!d)return;const[{data:_},{data:M}]=await Promise.all([a.shot_id?Mn.from("shots").select("id, code, description").eq("id",a.shot_id).maybeSingle():{data:null},a.location_id?Mn.from("locations").select("id, name").eq("id",a.location_id).maybeSingle():{data:null}]);d.innerHTML=[_?`<a class="chip" href="${r}/plano/${_.id}" title="${xe([`Plano ${_.code||""}`.trim(),_.description||""].filter(Boolean).join(" — "))}">${Xt.camera} Plano ${xe(_.code||"")}</a>`:"",M?`<a class="chip" href="${r}/decors/${M.id}" title="${xe(M.name)}">${Xt.home} <span>${xe(M.name)}</span></a>`:""].join("")})();const Sf=async()=>{const[d,_,M]=await Promise.all([Mn.from("shots").select("id, code, scene_id, description, lens, framing, movement, position, lightmap_id").eq("project_id",e.id).order("position"),Mn.from("scenes").select("id, number, heading, position").eq("project_id",e.id).order("position"),Mn.from("characters").select("id, name, info").eq("project_id",e.id)]);if(l=d.data||[],u=_.data||[],h=M.data||[],a.shot_id&&!a.items.some(I=>I.kind==="camera"&&I.shot_id===a.shot_id)&&f(a.shot_id)){const I=a.items.filter(W=>W.kind==="camera"&&!W.shot_id),P=f(a.shot_id),N=I.find(W=>W.code&&W.code===P.code)||(I.length===1?I[0]:null);N&&(N.shot_id=a.shot_id)}let R=null;try{R=sessionStorage.getItem("lm-focus"),sessionStorage.removeItem("lm-focus")}catch{}const C=R&&a.items.find(I=>I.kind==="camera"&&I.shot_id===R);C&&(o.sel=C.id,o.viewCam=C.id)},Hc=async()=>{[c]=await Promise.all([po(e.id),Sf()]),o.view&&Mt()},Gc=()=>{document.visibilityState==="visible"&&Hc()};document.addEventListener("visibilitychange",Gc),Hc().then(()=>requestAnimationFrame(In));const Vc=new ResizeObserver(()=>o.view&&en());Vc.observe(G);let lo=0;const co=()=>{cancelAnimationFrame(lo),lo=requestAnimationFrame(()=>{const d=i.querySelector(".lm-full");if(!d||!d.isConnected)return;const _=i.querySelector("[data-left]"),M=i.querySelector("[data-cv]"),R=i.querySelector("[data-props]"),C=(ve,ue,pe)=>{ve&&ve.style[ue]!==pe&&(ve.style[ue]=pe)};if(window.innerWidth<=700){[_,M].forEach(ve=>{C(ve,"top",""),C(ve,"bottom","")}),C(R,"maxHeight",""),_==null||_.classList.remove("lm-under","lm-flow"),[...(_==null?void 0:_.children)||[]].forEach(ve=>{C(ve,"left",""),C(ve,"top",""),C(ve,"maxHeight","")});return}const I=d.getBoundingClientRect(),P=8,N=o.map3d?i.querySelector(".lm-3dhelp"):null;N&&!N.__fit&&(N.__fit=1,uo.observe(N));let W=72;N&&N.offsetParent&&(W=Math.max(W,Math.round(N.getBoundingClientRect().bottom-I.top+P)));const j=W,_e=M&&!M.hidden,te=_e&&M.classList.contains("big");_==null||_.classList.toggle("lm-under",!!te);const ae=[i.querySelector(".lm-tools"),i.querySelector("[data-animbar]")].filter(ve=>ve&&ve.offsetParent&&ve.offsetHeight),ie=(ve,ue,pe)=>ae.reduce((Te,Je)=>{const Nt=Je.getBoundingClientRect();return Nt.left<ue+P&&Nt.right>ve-P?Math.max(Te,Math.round(I.bottom-Nt.top+P)):Te},pe);if(_e&&!te)C(M,"top",`${W}px`),C(M,"width",""),C(M,"right",""),W+=M.offsetHeight+P;else if(te){C(M,"top",`${W}px`),C(M,"right","auto");const ve=R&&!R.hidden?R.getBoundingClientRect():null,ue=Math.round((ve?ve.left-I.left-P:I.width-12)-12),pe=M.querySelector(".lm-v3 canvas")||M.querySelector(".lm-v3"),Te=M.offsetWidth,Je=pe?pe.offsetHeight:0,Nt=pe?pe.offsetWidth:1,gt=M.offsetHeight-Je,nn=I.height-W-ie(I.left+12,I.left+12+ue,20),dn=Je>20?Math.min(ue,Math.round((nn-gt)*(Nt/Je)+(Te-Nt))):ue;C(M,"width",`${Math.max(320,dn)}px`)}else C(M,"top",""),C(M,"width",""),C(M,"right","");if(_){_.classList.add("lm-flow"),C(_,"top",""),C(_,"bottom",""),C(_,"left","");const ve=[..._.children].filter(gt=>!gt.hidden&&getComputedStyle(gt).display!=="none");ve.forEach(gt=>C(gt,"maxHeight",""));const ue=R&&!R.hidden?R.getBoundingClientRect():null,pe=(ue?ue.left-I.left:I.width)-P,Te=(gt,nn)=>I.height-ie(I.left+gt,I.left+gt+nn,40),Je=[{x:12,y0:W,h:0,w:0,items:[]}],Nt=(gt,nn)=>Te(gt.x,Math.max(gt.w,nn))-gt.y0-gt.h-(gt.items.length?P:0);ve.forEach(gt=>{const nn=gt.offsetWidth,dn=gt.offsetHeight;let me=Je.find(Be=>Nt(Be,nn)>=dn);if(!me){const Be=Je[Je.length-1],Qe=Be.items.length?Be.x+Be.w+P:Be.x,ht=Math.max(Qe,_e&&!te?12+M.offsetWidth+P:0);ht+nn<=pe&&(Be.items.length||Be.y0>j)?(me={x:ht,y0:j,h:0,w:0,items:[]},Je.push(me)):me=Je.reduce((bt,Ft)=>Nt(Ft,nn)>Nt(bt,nn)?Ft:bt,Je[0])}me.h+=(me.items.length?P:0)+dn,me.w=Math.max(me.w,nn),me.items.push({c:gt,h:dn})}),Je.forEach(gt=>{let nn=gt.h-(Te(gt.x,gt.w)-gt.y0);nn>0&&[...gt.items].sort((me,Be)=>Be.h-me.h).forEach(me=>{const Be=Math.min(Math.max(0,me.h-140),nn);Be>0&&(me.h-=Be,nn-=Be)});let dn=gt.y0;gt.items.forEach(me=>{C(me.c,"left",`${gt.x}px`),C(me.c,"top",`${dn}px`),me.h<me.c.offsetHeight-1&&C(me.c,"maxHeight",`${me.h}px`),dn+=me.h+P})})}if(R&&!R.hidden){const ve=R.getBoundingClientRect();C(R,"maxHeight",`${Math.max(160,Math.round(I.height-(ve.top-I.top)-ie(ve.left,ve.right,20)))}px`)}})},uo=new ResizeObserver(co);[i.querySelector("[data-cv]"),i.querySelector(".lm-tools"),i.querySelector("[data-animbar]"),i.querySelector("[data-props]"),i.querySelector(".lm-full")].forEach(d=>d&&uo.observe(d));const Wr=new MutationObserver(co);{const d={attributes:!0,attributeFilter:["hidden","class"]};[i.querySelector(".lm-full"),i.querySelector("[data-cv]"),i.querySelector("[data-props]"),i.querySelector("[data-m3]")].forEach(M=>M&&Wr.observe(M,d));const _=i.querySelector("[data-left]");_&&Wr.observe(_,{...d,subtree:!0}),[i.querySelector("[data-sunp]"),i.querySelector("[data-layers]"),i.querySelector("[data-luxp]")].forEach(M=>M&&Wr.observe(M,{childList:!0}))}return co(),{destroy(){uo.disconnect(),Wr.disconnect(),cancelAnimationFrame(lo),document.removeEventListener("keydown",Ze),document.body.classList.remove("lm-clean"),fs(),Pt==null||Pt.destroy(),cancelAnimationFrame(ne),clearTimeout(ao),Vc.disconnect(),window.removeEventListener("pointermove",Bc),window.removeEventListener("pointerup",zc),document.removeEventListener("visibilitychange",Gc),document.removeEventListener("pointerdown",$c,!0)}}}async function af(i,e=2){const t=i.getBoundingClientRect(),n=i.cloneNode(!0);n.setAttribute("width",t.width),n.setAttribute("height",t.height);const s=new XMLSerializer().serializeToString(n),r=new Image;r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),await r.decode();const a=document.createElement("canvas");a.width=t.width*e,a.height=t.height*e;const o=a.getContext("2d");return o.scale(e,e),o.drawImage(r,0,0),a.toDataURL("image/png")}async function Ty(i,e){const t=await af(i,2),n=document.createElement("a");n.href=t,n.download=`${(e||"mapa-de-luz").replace(/[^\w\-]+/g,"-")}.png`,n.click()}function wy({title:i,project:e,img:t,legend:n,material:s,power:r,expo:a}){const o=h=>(h/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})+" kW",c=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${xe(i)}</title><style>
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
  <header><div><h1>${xe(i)}</h1><div class="sub">${xe(e.name)}${e.client?" · "+xe(e.client):""}</div></div><div class="brand">PØRTAL</div></header>
  <div class="wrap"><img class="map" src="${t}" alt="">
    <div>
      <h2>Legenda</h2><table>${n.map(h=>`<tr><td class="l"><i style="background:${h.color}"></i>${xe(h.lab||"")}</td><td><b>${xe(h.what)}</b><br>${xe(h.how)}${h.notes?`<br><span class="muted">${xe(h.notes)}</span>`:""}</td></tr>`).join("")}</table>
      ${a?`<h2>Exposição</h2><p class="muted">${xe(a.line)}</p><table>${a.rows.map(h=>`<tr><td><b>${xe(h.name)}</b></td><td>${xe(h.lux)}</td><td><b>${xe(h.t)}</b></td><td>${xe(h.rel)}${h.more?`<br><span class="muted">${xe(h.more)}</span>`:""}</td></tr>`).join("")}</table>`:""}
      <h2>Material</h2><table>${s.map(({g:h,n:f})=>`<tr><td class="l">${f}×</td><td>${xe(Jt(h))}${f>h.qty?` <span class="over">(só há ${h.qty})</span>`:""}<br><span class="muted">${xe(ui(h))}</span></td></tr>`).join("")}</table>
      <h2>Consumo</h2><div class="pw"><span><b>${o(r.max)}</b>tudo a 100%</span><span><b>${o(r.now)}</b>com as intensidades</span><span><b>${r.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A</b>a 230 V</span><span><b>${r.circuits}</b>circuitos de 16 A</span>${r.cap?`<span class="${r.max>r.cap?"over":""}"><b>${o(r.cap)}</b>geradores/baterias</span>`:""}</div>
    </div></div></body></html>`,l=document.createElement("iframe");l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.append(l);const u=l.contentWindow.document;u.open(),u.write(c),u.close(),setTimeout(()=>{l.contentWindow.focus(),l.contentWindow.print(),setTimeout(()=>l.remove(),6e4)},400)}const Zy=Object.freeze(Object.defineProperty({__proto__:null,GELS:ja,MOD_KINDS:Nf,effK:rf,lightmapTool:Ey,newLightmapData:$u},Symbol.toStringTag,{value:"Module"}));export{ld as $,Qu as A,Or as B,mi as C,gc as D,By as E,Kn as F,cs as G,vi as H,Rh as I,ks as J,eg as K,bn as L,Iy as M,un as N,yc as O,qi as P,Ni as Q,ei as R,Vy as S,Dy as T,th as U,q as V,Ky as W,Mo as X,zy as Y,qy as Z,wh as _,ky as a,vn as a0,Ch as a1,Mc as a2,Ah as a3,Th as a4,Yy as a5,Dr as a6,Yn as a7,Fy as a8,si as a9,fc as aA,Uy as aB,Ii as aC,Sr as aD,Ny as aE,Gy as aF,Nh as aG,Ja as aH,Wl as aI,Zy as aJ,pt as aa,Wy as ab,Xn as ac,Fn as ad,tc as ae,Ji as af,xi as ag,nc as ah,zn as ai,Ar as aj,ih as ak,sh as al,lc as am,oc as an,ac as ao,ds as ap,rc as aq,dt as ar,zt as as,Ec as at,kt as au,us as av,Bs as aw,ni as ax,qs as ay,hc as az,ke as b,Xy as c,ft as d,Ur as e,Zp as f,Ia as g,Oy as h,it as i,Bn as j,ii as k,to as l,jm as m,uM as n,Sn as o,ri as p,Sc as q,$n as r,Hy as s,jM as t,pi as u,Mh as v,vc as w,$y as x,sg as y,ng as z};
