const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-qEQb-rWQ.js","assets/collab-C1S73B55.js","assets/auth-t3G4hiJp.js","assets/auth-CaSirVnV.css","assets/studio-0UpvSaYf.js","assets/shootdays-DTYdri-m.js","assets/gear-MysvwgVh.js","assets/sunplace-BYJyirTo.js","assets/view3d-AVVjxI1f.js"])))=>i.map(i=>d[i]);
import{_ as Vs,c as Sp}from"./collab-C1S73B55.js";import{s as ki,a as Pl,b as bp,w as Tu,n as Ch,d as Ep,e as Tp,m as wp,M as da,F as Ap,h as wu}from"./studio-0UpvSaYf.js";import{I as Xt,e as ge,o as Do,a as En,t as Mn,m as Fo}from"./auth-t3G4hiJp.js";import{m as rs,f as Lh,a as Rp,s as Il,b as Cp,c as Ks,S as Au,l as Lp,d as ha,g as tn,e as yi,h as Uo,O as Ph,A as fa,F as Ru,P as Pp,C as pa,i as Cu,j as Ip,k as Np,N as Lu,n as Dp,o as Fp,p as Pu,M as Up}from"./gear-MysvwgVh.js";import{rumo as Oo,fromMin as ma,bearingOfRot as Iu,sunVsCamera as Op,windowHours as kp,windowPatch as Nu,timeForScene as Du,dayInfo as ko,SKIES as Bo,toMin as Fu,UNDER as ga,placeInfo as Uu,sunPos as Bp,zonedToUtc as zp,sunCct as $p,sunLux as Hp,sunTravelRot as Gp,rotOfBearing as zo,tiles as Vp}from"./sunplace-BYJyirTo.js";const lo=i=>i*Math.PI/180,Dr=1.75,Ih=i=>[{x:i.x,y:i.y},...i.path||[]],Rc=i=>{const e=Ih(i);let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t};function Wp(i,e){var r;if(!((r=i.path)!=null&&r.length)||e<=0)return i;const t=Ih(i),n=Rc(i);if(!n)return i;let s=Math.min(1,e)*n;for(let a=1;a<t.length;a++){const o=t[a-1],c=t[a],l=Math.hypot(c.x-o.x,c.y-o.y);if(s<=l||a===t.length-1){const d=l?Math.min(1,s/l):1,h={...i,x:o.x+(c.x-o.x)*d,y:o.y+(c.y-o.y)*d};return i.kind==="person"&&l&&(h.rot=Math.atan2(c.y-o.y,c.x-o.x)*180/Math.PI),h}s-=l}return i}const Ou={person:{slow:.7,normal:1.2,fast:2.2},camera:{slow:.5,normal:.9,fast:1.6}},qp={slow:"Devagar",normal:"Normal",fast:"Depressa"},Xp=i=>Math.max(.3,Rc(i)/(Ou[i.kind==="camera"?"camera":"person"][i.speed]||Ou[i.kind==="camera"?"camera":"person"].normal));function Rr(i){const e=i.filter(s=>{var r;return(r=s.path)==null?void 0:r.length}),t=new Map,n=(s,r)=>{var h;if(t.has(s.id))return t.get(s.id);const a=Xp(s);if(r.has(s.id))return{start:0,dur:a,end:a};r.add(s.id);const o=((h=s.after)==null?void 0:h.id)&&e.find(f=>f.id===s.after.id);let c=0;if(o){const f=n(o,r);c=s.after.how==="start"?f.start:f.end}const l=c+Math.max(0,+s.wait||0),d={start:l,dur:a,end:l+a};return t.set(s.id,d),d};return e.forEach(s=>n(s,new Set)),{map:t,total:Math.max(0,...[...t.values()].map(s=>s.end))}}function _a(i,e,t=Rr(i)){const n=i.map(s=>{const r=t.map.get(s.id);return!r||e<=r.start?s:Wp(s,e>=r.end?1:(e-r.start)/r.dur)});return n.map(s=>{if(s.kind!=="camera"||!s.aim)return s;const r=n.find(a=>a.id===s.aim);return!r||r.x===s.x&&r.y===s.y?s:{...s,rot:Math.atan2(r.y-s.y,r.x-s.x)*180/Math.PI}})}function Nl(i,e,t={}){var d,h;const n=e(i.gear_id),s=e(i.lens_id),r=+((d=n==null?void 0:n.specs)==null?void 0:d.sensor_w)||t[i.sensor]||24.89,a=+((h=s==null?void 0:s.specs)==null?void 0:h.squeeze)||1,o=+i.focal||35,c=a>1?2.39:16/9,l=r*a/(2*o);return{sw:r,sq:a,f:o,aspect:c,th:l,tv:l/c,hfov:2*Math.atan(l)*180/Math.PI}}function Kp(i,e){const t=lo(i.rot||0),n=lo(+i.tilt||0);return{cx:i.x,cy:i.y,hc:i.height==null||i.height===""?1.5:+i.height,fx:Math.cos(t),fy:Math.sin(t),rx:-Math.sin(t),ry:Math.cos(t),ct:Math.cos(n),st:Math.sin(n),...e}}const ts=(i,e,t,n)=>{const s=e-i.cx,r=t-i.cy,a=n-i.hc,o=s*i.fx+r*i.fy;return{lat:s*i.rx+r*i.ry,d:o*i.ct+a*i.st,up:-o*i.st+a*i.ct}},Un=.15,Ws=(i,e,t,n)=>({x:e/2+n.lat/n.d/i.th*(e/2),y:t/2-n.up/n.d/i.tv*(t/2)});function Yp(i){const e=[];for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length],r=n.d>=Un,a=s.d>=Un;if(r&&e.push(n),r!==a){const o=(Un-n.d)/(s.d-n.d);e.push({lat:n.lat+(s.lat-n.lat)*o,up:n.up+(s.up-n.up)*o,d:Un})}}return e}const ku=i=>i.map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`).join(" "),$o=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Jp(i,e,t,n){const s=n.ph||Dr,r=s/Dr,a=h=>Ws(i,e,t,ts(i,n.x,n.y,h)).y,o=a(s+.03),c=a(0);let l=0;if(c>t){let h=0,f=s;for(let p=0;p<24;p++){const g=(h+f)/2;a(g)>t?h=g:f=g}l=f/r}const d=(c-o)/t;return l<=.05?d<.3?"Plano geral":"Plano de conjunto":l<.75?"Plano americano":l<1.08?"Plano médio":l<1.36?"Plano próximo":l<1.55||o>=0?"Grande plano":"Muito grande plano"}function Bu(i,e,{G:t,sensors:n,labels:s={},W:r=380,srcs:a=null}={}){var O,ae;const o=Nl(i,t,n),c=Kp(i,o),l=Math.round(r/o.aspect),d=[],h=[],f=14,p=Math.floor(c.cx-f),g=Math.ceil(c.cx+f),M=Math.floor(c.cy-f),m=Math.ceil(c.cy+f),_=(G,j,me,K)=>{let re=ts(c,G,j,0),le=ts(c,me,K,0);if(re.d<Un&&le.d<Un)return;if(re.d<Un){const ne=(Un-re.d)/(le.d-re.d);re={lat:re.lat+(le.lat-re.lat)*ne,up:re.up+(le.up-re.up)*ne,d:Un}}if(le.d<Un){const ne=(Un-le.d)/(re.d-le.d);le={lat:le.lat+(re.lat-le.lat)*ne,up:le.up+(re.up-le.up)*ne,d:Un}}const we=Ws(c,r,l,re),$e=Ws(c,r,l,le);h.push(`<line x1="${we.x.toFixed(1)}" y1="${we.y.toFixed(1)}" x2="${$e.x.toFixed(1)}" y2="${$e.y.toFixed(1)}"/>`)};for(let G=p;G<=g;G++)_(G,M,G,m);for(let G=M;G<=m;G++)_(p,G,g,G);const b=l/2+Math.tan(lo(+i.tilt||0))/c.tv*(l/2),L={x:c.cx,y:c.cy};for(const G of e){if(G.kind!=="set"||G.piece==="vao")continue;const j=+G.w||1,me=+G.h||.2,[K,re]=ki(G),le=lo(G.rot||0),we=Math.cos(le),$e=Math.sin(le),ne=(nt,Je)=>({x:G.x+nt*we-Je*$e,y:G.y+nt*$e+Je*we}),Le=[ne(-j/2,-me/2),ne(j/2,-me/2),ne(j/2,me/2),ne(-j/2,me/2)],Ie=[];for(let nt=0;nt<4;nt++){const Je=Le[nt],At=Le[(nt+1)%4],Gt=(Je.x+At.x)/2,jt=(Je.y+At.y)/2,bt=At.y-Je.y,Qt=-(At.x-Je.x);bt*(L.x-Gt)+Qt*(L.y-jt)>0&&Ie.push({poly:[[Je.x,Je.y,K],[At.x,At.y,K],[At.x,At.y,re],[Je.x,Je.y,re]],shade:.75+.25*Math.abs(bt/(Math.hypot(bt,Qt)||1))})}c.hc>re&&Ie.push({poly:Le.map(nt=>[nt.x,nt.y,re]),shade:1.15});const Ve=G.piece==="janela",Ae=G.piece==="porta",tt=Pl(G),Dt=tt&&!Ve?[1,3,5].map(nt=>parseInt(tt.slice(nt,nt+2),16)):Ve?[120,165,235]:Ae?[92,80,70]:G.piece==="parede"?[74,74,86]:[88,86,104],Ye=Ie.map(nt=>{const Je=Yp(nt.poly.map(([bt,Qt,Vt])=>ts(c,bt,Qt,Vt)));if(Je.length<3)return"";const[At,Gt,jt]=Dt.map(bt=>Math.min(255,Math.round(bt*nt.shade)));return`<polygon points="${ku(Je.map(bt=>Ws(c,r,l,bt)))}" fill="rgb(${At},${Gt},${jt})" fill-opacity="${Ve?.55:1}" stroke="rgba(0,0,0,.35)" stroke-width="0.6"/>`}).join(""),ft=ts(c,G.x,G.y,(K+re)/2).d;Ye&&d.push({d:ft,svg:Ye})}const S=[[-.14,0],[-.17,.92],[-.23,1.42],[-.06,1.52],[.06,1.52],[.23,1.42],[.17,.92],[.14,0]],C=[],E=[];for(const G of e){if(G.kind!=="person")continue;const j=(G.ph||Dr)/Dr,me=.6+.4*j,K=ts(c,G.x,G.y,Dr*j*.6);if(K.d<Un+.2)continue;const re=(ft,nt)=>{const Je=ts(c,G.x+ft*me*c.rx,G.y+ft*me*c.ry,nt*j);return Je.d<Un?null:Ws(c,r,l,Je)},le=S.map(([ft,nt])=>re(ft,nt));if(le.some(ft=>!ft))continue;const we=re(0,1.64),$e=re(.11,1.64),ne=re(0,1.77);if(!we||!$e||!ne)continue;const Le=Math.abs($e.x-we.x),Ie=Math.abs(ne.y-we.y),Ve=Math.min(...le.map(ft=>ft.x)),tt=Math.max(...le.map(ft=>ft.x))>0&&Ve<r&&le[0].y>0&&ne.y<l,Dt=Math.max(.55,1-K.d/30),Ye=G.name||"Pessoa";tt&&(C.push(Ye),E.push({it:G,cx:Math.abs(we.x-r/2),d:K.d})),d.push({d:K.d,svg:`<g opacity="${Dt.toFixed(2)}"><polygon points="${ku(le)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/><ellipse cx="${we.x.toFixed(1)}" cy="${we.y.toFixed(1)}" rx="${Le.toFixed(1)}" ry="${Ie.toFixed(1)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/>${Ie>4?`<text x="${we.x.toFixed(1)}" y="${(ne.y-4).toFixed(1)}" text-anchor="middle" font-size="${Math.max(9,Math.min(14,Ie*.9)).toFixed(0)}" fill="#fff" font-weight="600" font-family="Archivo, sans-serif">${$o(Ye)}</text>`:""}</g>`})}const v=[],w=[],k=[];for(const G of e){if(G.kind!=="light"&&G.kind!=="camera"&&G.kind!=="stand"||G.id===i.id)continue;const j=G.height==null||G.height===""?G.kind==="camera"?1.5:2.2:+G.height,me=ts(c,G.x,G.y,j);if(me.d<Un+.1)continue;const K=Ws(c,r,l,me);if(!(K.x>-6&&K.x<r+6&&K.y>-6&&K.y<l+6)||G.kind==="stand")continue;const le=s[G.id]||(G.kind==="light"?"Luz":"Câmara"),we=Math.max(3,Math.min(16,40/me.d));G.kind==="light"?(v.push(le),w.push(G.id)):k.push(le);const $e=(O=a==null?void 0:a[G.id])==null?void 0:O.shape,ne=r/2/(c.th*me.d),Le=$e&&$e.w*ne>3?$e.circ||$e.sphere?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Math.max(2,$e.w/2*ne).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<rect x="${(K.x-$e.w/2*ne).toFixed(1)}" y="${(K.y-$e.h/2*ne).toFixed(1)}" width="${($e.w*ne).toFixed(1)}" height="${($e.h*ne).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${(we*.6).toFixed(1)}" fill="#fff6d8"/>`,Ie=Math.max(we*2.2,$e?$e.w/2*ne*1.6:0);d.push({d:me.d,svg:G.kind==="light"?`<circle cx="${K.x.toFixed(1)}" cy="${K.y.toFixed(1)}" r="${Ie.toFixed(1)}" fill="url(#cvglow)"/>${Le}<text x="${K.x.toFixed(1)}" y="${(K.y-we-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFD27A" font-family="Archivo, sans-serif">${$o(le)}</text>`:`<rect x="${(K.x-we).toFixed(1)}" y="${(K.y-we*.6).toFixed(1)}" width="${(we*2).toFixed(1)}" height="${(we*1.2).toFixed(1)}" rx="2" fill="#1E2AD4" stroke="#fff" stroke-width="0.8"/><text x="${K.x.toFixed(1)}" y="${(K.y-we-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9DB0FF" font-family="Archivo, sans-serif">${$o(le)}</text>`})}d.sort((G,j)=>j.d-G.d),E.sort((G,j)=>G.cx-j.cx||G.d-j.d);const U=((ae=E[0])==null?void 0:ae.it)||null,H=U?Jp(c,r,l,U):"",V=Math.max(0,Math.min(l,b));return{svg:`<svg viewBox="0 0 ${r} ${l}" width="${r}" height="${l}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista da câmara">
    <defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#1b1e2b"/></linearGradient>
    <radialGradient id="cvglow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>
    <rect width="${r}" height="${V.toFixed(1)}" fill="url(#cvsky)"/><rect y="${V.toFixed(1)}" width="${r}" height="${(l-V).toFixed(1)}" fill="#24242e"/>
    <g stroke="rgba(255,255,255,.07)" stroke-width="0.8">${h.join("")}</g>
    ${b>0&&b<l?`<line x1="0" y1="${b.toFixed(1)}" x2="${r}" y2="${b.toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-width="0.8" stroke-dasharray="4 4"/>`:""}
    ${d.map(G=>G.svg).join("")}
    <g stroke="rgba(255,255,255,.22)" stroke-width="0.6" fill="none"><line x1="${r/3}" y1="0" x2="${r/3}" y2="${l}"/><line x1="${2*r/3}" y1="0" x2="${2*r/3}" y2="${l}"/><line x1="0" y1="${l/3}" x2="${r}" y2="${l/3}"/><line x1="0" y1="${2*l/3}" x2="${r}" y2="${2*l/3}"/></g>
  </svg>`,W:r,H:l,framing:H,subject:(U==null?void 0:U.name)||"",subjectId:(U==null?void 0:U.id)||null,inFrame:C,lights:v,lightIds:w,cams:k,li:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cc="187",Mb={ROTATE:0,DOLLY:1,PAN:2},Sb={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zp=0,zu=1,jp=2,Qa=1,Qp=2,Cr=3,ls=0,zn=1,bi=2,Js=0,Fr=1,$u=2,Hu=3,Gu=4,em=5,qs=100,tm=101,nm=102,im=103,sm=104,rm=200,am=201,om=202,lm=203,Nh=204,Dh=205,cm=206,um=207,dm=208,hm=209,fm=210,pm=211,mm=212,gm=213,_m=214,Dl=0,Fl=1,Ul=2,$r=3,Ol=4,kl=5,Bl=6,zl=7,Lc=0,xm=1,vm=2,$i=0,Fh=1,Uh=2,Oh=3,kh=4,Bh=5,zh=6,$h=7,Vu="attached",ym="detached",Hh=300,nr=301,Hr=302,Ho=303,Go=304,ir=1e3,Ei=1001,co=1002,mn=1003,Gh=1004,Lr=1005,wn=1006,eo=1007,Ti=1008,bb=1008,qn=1009,Vh=1010,Wh=1011,Gr=1012,Pc=1013,wi=1014,ei=1015,Ai=1016,Ic=1017,Nc=1018,sr=1020,qh=35902,Xh=35899,Kh=1021,Yh=1022,oi=1023,cs=1026,os=1027,Dc=1028,Fc=1029,vs=1030,Uc=1031,Oc=1033,to=33776,no=33777,io=33778,so=33779,$l=35840,Hl=35841,Gl=35842,Vl=35843,Wl=36196,ql=37492,Xl=37496,Kl=37488,Yl=37489,uo=37490,Jl=37491,Zl=37808,jl=37809,Ql=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,lc=37819,cc=37820,uc=37821,dc=36492,hc=36494,fc=36495,pc=36283,mc=36284,ho=36285,gc=36286,Eb=2201,Vr=2300,Wr=2301,Vo=2302,Wu=2303,qu=2400,Xu=2401,Ku=2402,Mm=2500,Sm=0,Jh=1,_c=2,bm=3200,fo=0,Em=1,as="",Tn="srgb",Xn="srgb-linear",po="linear",Ft="srgb",Wo=7680,Tm=519,wm=512,Am=513,Rm=514,Zh=515,Cm=516,Lm=517,jh=518,Qh=519,ef=35044,Yu="300 es",li=2e3,qr=2001;function Pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){const i=Xr("canvas");return i.style.display="block",i}const Ju={};function mo(...i){const e="THREE."+i.shift();console.log(e,...i)}function tf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=tf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=tf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zs(...i){const e=i.join(" ");e in Ju||(Ju[e]=!0,Ke(...i))}function Dm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Fm={[Dl]:Dl,[Ul]:Bl,[Ol]:Ol,[$r]:kl,[Fl]:Fl,[Bl]:Ul,[zl]:zl,[kl]:$r};class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zu=1234567;const js=Math.PI/180,rr=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function kc(i,e){return(i%e+e)%e}function Um(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Om(i,e,t){return i!==e?(t-i)/(e-i):0}function Ur(i,e,t){return(1-t)*i+t*e}function km(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))}function Bm(i,e=1){return e-Math.abs(kc(i,e*2)-e)}function zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gm(i,e){return i+Math.random()*(e-i)}function Vm(i){return i*(.5-Math.random())}function Wm(i){i!==void 0&&(Zu=i);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qm(i){return i*js}function Xm(i){return i*rr}function Km(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ym(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*d,o*l);break;case"XZX":i.set(o*d,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*d,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*d,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bc(i,e){if(e.constructor===Float32Array)return i;const t=bo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zc(i,e){if(e.constructor===Float32Array)return i;const t=bo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Zm={DEG2RAD:js,RAD2DEG:rr,generateUUID:hi,clamp:at,euclideanModulo:kc,mapLinear:Um,inverseLerp:Om,lerp:Ur,damp:km,pingpong:Bm,smoothstep:zm,smootherstep:$m,randInt:Hm,randFloat:Gm,randFloatSpread:Vm,seededRandom:Wm,degToRad:qm,radToDeg:Xm,isPowerOfTwo:Km,ceilPowerOfTwo:Ym,floorPowerOfTwo:nf,setQuaternionFromProperEuler:Jm,normalize:zc,denormalize:Bc},ru=class ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;let Ge=ru;class Vi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(h!==M||c!==f||l!==p||d!==g){let m=c*f+l*p+d*g+h*M;m<0&&(f=-f,p=-p,g=-g,M=-M,m=-m);let _=1-o;if(m<.9995){const b=Math.acos(m),L=Math.sin(b);_=Math.sin(_*b)/L,o=Math.sin(o*b)/L,c=c*_+f*o,l=l*_+p*o,d=d*_+g*o,h=h*_+M*o}else{c=c*_+f*o,l=l*_+p*o,d=d*_+g*o,h=h*_+M*o;const b=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=b,l*=b,d*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*h+c*p-l*f,e[t+1]=c*g+d*f+l*h-o*p,e[t+2]=l*g+d*p+o*f-c*h,e[t+3]=d*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*d*h+l*p*g,this._y=l*p*h-f*d*g,this._z=l*d*g+f*p*h,this._w=l*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+l*p*g,this._y=l*p*h-f*d*g,this._z=l*d*g-f*p*h,this._w=l*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-l*p*g,this._y=l*p*h+f*d*g,this._z=l*d*g+f*p*h,this._w=l*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-l*p*g,this._y=l*p*h+f*d*g,this._z=l*d*g-f*p*h,this._w=l*d*h+f*p*g;break;case"YZX":this._x=f*d*h+l*p*g,this._y=l*p*h+f*d*g,this._z=l*d*g-f*p*h,this._w=l*d*h-f*p*g;break;case"XZY":this._x=f*d*h-l*p*g,this._y=l*p*h-f*d*g,this._z=l*d*g+f*p*h,this._w=l*d*h+f*p*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const au=class au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qo.copy(this).projectOnVector(e),this.sub(qo)}reflect(e){return this.sub(qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;let $=au;const qo=new $,ju=new Vi,ou=class ou{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],f=n[2],p=n[5],g=n[8],M=s[0],m=s[3],_=s[6],b=s[1],L=s[4],S=s[7],C=s[2],E=s[5],v=s[8];return r[0]=a*M+o*b+c*C,r[3]=a*m+o*L+c*E,r[6]=a*_+o*S+c*v,r[1]=l*M+d*b+h*C,r[4]=l*m+d*L+h*E,r[7]=l*_+d*S+h*v,r[2]=f*M+p*b+g*C,r[5]=f*m+p*L+g*E,r[8]=f*_+p*S+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,f=o*c-d*r,p=l*r-a*c,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(s*l-d*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(d*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ou.prototype.isMatrix3=!0;let ht=ou;const Xo=new ht,Qu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){const i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:po,toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}const St=jm();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ts;class Qm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Xr("canvas")),Ts.width=e.width,Ts.height=e.height;const s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e0=0;class $c{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ko(s[a].image)):r.push(Ko(s[a]))}else r=Ko(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let t0=0;const Yo=new $;class gn extends us{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,n=Ei,s=Ei,r=wn,a=Ti,o=oi,c=qn,l=gn.DEFAULT_ANISOTROPY,d=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=hi(),this.name="",this.source=new $c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Hh;gn.DEFAULT_ANISOTROPY=1;const lu=class lu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],d=c[4],h=c[8],f=c[1],p=c[5],g=c[9],M=c[2],m=c[6],_=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(l+1)/2,S=(p+1)/2,C=(_+1)/2,E=(d+f)/4,v=(h+M)/4,w=(g+m)/4;return L>S&&L>C?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=E/n,r=v/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=w/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-M)*(h-M)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-M)/b,this.z=(f-d)/b,this.w=Math.acos((l+p+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;let Bt=lu;class n0 extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $c(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends n0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hc extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tb extends ci{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Hc(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class i0 extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const So=class So{constructor(e,t,n,s,r,a,o,c,l,d,h,f,p,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,h,f,p,g,M,m)}set(e,t,n,s,r,a,o,c,l,d,h,f,p,g,M,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=d,_[10]=h,_[14]=f,_[3]=p,_[7]=g,_[11]=M,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new So().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*h,g=o*d,M=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-M*l,t[9]=-o*c,t[2]=M-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,p=c*h,g=l*d,M=l*h;t[0]=f+M*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=M+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,p=c*h,g=l*d,M=l*h;t[0]=f-M*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=M-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,p=a*h,g=o*d,M=o*h;t[0]=c*d,t[4]=g*l-p,t[8]=f*l+M,t[1]=c*h,t[5]=M*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=o*c,M=o*l;t[0]=c*d,t[4]=M-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+g,t[10]=f-M*h}else if(e.order==="XZY"){const f=a*c,p=a*l,g=o*c,M=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=f*h+M,t[5]=a*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){const s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Ki.crossVectors(n,Gn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Ki.crossVectors(n,Gn)),Ki.normalize(),xa.crossVectors(Gn,Ki),s[0]=Ki.x,s[4]=xa.x,s[8]=Gn.x,s[1]=Ki.y,s[5]=xa.y,s[9]=Gn.y,s[2]=Ki.z,s[6]=xa.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],f=n[9],p=n[13],g=n[2],M=n[6],m=n[10],_=n[14],b=n[3],L=n[7],S=n[11],C=n[15],E=s[0],v=s[4],w=s[8],k=s[12],U=s[1],H=s[5],V=s[9],te=s[13],O=s[2],ae=s[6],G=s[10],j=s[14],me=s[3],K=s[7],re=s[11],le=s[15];return r[0]=a*E+o*U+c*O+l*me,r[4]=a*v+o*H+c*ae+l*K,r[8]=a*w+o*V+c*G+l*re,r[12]=a*k+o*te+c*j+l*le,r[1]=d*E+h*U+f*O+p*me,r[5]=d*v+h*H+f*ae+p*K,r[9]=d*w+h*V+f*G+p*re,r[13]=d*k+h*te+f*j+p*le,r[2]=g*E+M*U+m*O+_*me,r[6]=g*v+M*H+m*ae+_*K,r[10]=g*w+M*V+m*G+_*re,r[14]=g*k+M*te+m*j+_*le,r[3]=b*E+L*U+S*O+C*me,r[7]=b*v+L*H+S*ae+C*K,r[11]=b*w+L*V+S*G+C*re,r[15]=b*k+L*te+S*j+C*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],f=e[10],p=e[14],g=e[3],M=e[7],m=e[11],_=e[15],b=c*p-l*f,L=o*p-l*h,S=o*f-c*h,C=a*p-l*d,E=a*f-c*d,v=a*h-o*d;return t*(M*b-m*L+_*S)-n*(g*b-m*C+_*E)+s*(g*L-M*C+_*v)-r*(g*S-M*E+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],f=e[10],p=e[11],g=e[12],M=e[13],m=e[14],_=e[15],b=t*o-n*a,L=t*c-s*a,S=t*l-r*a,C=n*c-s*o,E=n*l-r*o,v=s*l-r*c,w=d*M-h*g,k=d*m-f*g,U=d*_-p*g,H=h*m-f*M,V=h*_-p*M,te=f*_-p*m,O=b*te-L*V+S*H+C*U-E*k+v*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ae=1/O;return e[0]=(o*te-c*V+l*H)*ae,e[1]=(s*V-n*te-r*H)*ae,e[2]=(M*v-m*E+_*C)*ae,e[3]=(f*E-h*v-p*C)*ae,e[4]=(c*U-a*te-l*k)*ae,e[5]=(t*te-s*U+r*k)*ae,e[6]=(m*S-g*v-_*L)*ae,e[7]=(d*v-f*S+p*L)*ae,e[8]=(a*V-o*U+l*w)*ae,e[9]=(n*U-t*V-r*w)*ae,e[10]=(g*E-M*S+_*b)*ae,e[11]=(h*S-d*E-p*b)*ae,e[12]=(o*k-a*H-c*w)*ae,e[13]=(t*H-n*k+s*w)*ae,e[14]=(M*L-g*C-m*b)*ae,e[15]=(d*C-h*L+f*b)*ae,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,f=r*l,p=r*d,g=r*h,M=a*d,m=a*h,_=o*h,b=c*l,L=c*d,S=c*h,C=n.x,E=n.y,v=n.z;return s[0]=(1-(M+_))*C,s[1]=(p+S)*C,s[2]=(g-L)*C,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(f+_))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+L)*v,s[9]=(m-b)*v,s[10]=(1-(f+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ws.set(s[0],s[1],s[2]).length();const o=ws.set(s[4],s[5],s[6]).length(),c=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);const l=1/a,d=1/o,h=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=li,c=!1){const l=this.elements,d=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===li)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===qr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=li,c=!1){const l=this.elements,d=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===li)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===qr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};So.prototype.isMatrix4=!0;let gt=So;const ws=new $,si=new gt,s0=new $(0,0,0),r0=new $(1,1,1),Ki=new $,xa=new $,Gn=new $,td=new gt,nd=new Vi;class Gi{constructor(e=0,t=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a0=0;const id=new $,As=new Vi,Li=new gt,va=new $,gr=new $,o0=new $,l0=new Vi,sd=new $(1,0,0),rd=new $(0,1,0),ad=new $(0,0,1),od={type:"added"},c0={type:"removed"},Rs={type:"childadded",child:null},Jo={type:"childremoved",child:null};class Zt extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new $,t=new Gi,n=new Vi,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new ht}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(gr,va,this.up):Li.lookAt(va,gr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Li),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zt.DEFAULT_UP=new $(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xs extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u0={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),_=this._getHandJoint(l,M);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function jo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=kc(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jo(a,r,e+1/3),this.g=jo(a,r,e),this.b=jo(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const n=sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return St.workingToColorSpace(Pn.copy(this),e),Math.round(at(Pn.r*255,0,255))*65536+Math.round(at(Pn.g*255,0,255))*256+Math.round(at(Pn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Pn.copy(this),t);const n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Tn){St.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,n=Pn.g,s=Pn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ya);const n=Ur(Yi.h,ya.h,t),s=Ur(Yi.s,ya.s,t),r=Ur(Yi.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new st;st.NAMES=sf;class wb extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ri=new $,Pi=new $,Qo=new $,Ii=new $,Cs=new $,Ls=new $,ld=new $,el=new $,tl=new $,nl=new $,il=new Bt,sl=new Bt,rl=new Bt;class Qn{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Pi.subVectors(n,t),Qo.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(Pi),c=ri.dot(Qo),l=Pi.dot(Pi),d=Pi.dot(Qo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-o*d)*f,g=(a*d-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Pi.subVectors(e,t),ri.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ri.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Cs.subVectors(s,n),Ls.subVectors(r,n),el.subVectors(e,n);const c=Cs.dot(el),l=Ls.dot(el);if(c<=0&&l<=0)return t.copy(n);tl.subVectors(e,s);const d=Cs.dot(tl),h=Ls.dot(tl);if(d>=0&&h<=d)return t.copy(s);const f=c*h-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Cs,a);nl.subVectors(e,r);const p=Cs.dot(nl),g=Ls.dot(nl);if(g>=0&&p<=g)return t.copy(r);const M=p*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ls,o);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return ld.subVectors(r,s),o=(h-d)/(h-d+(p-g)),t.copy(s).addScaledVector(ld,o);const _=1/(m+M+f);return a=M*_,o=f*_,t.copy(n).addScaledVector(Cs,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Sa.subVectors(this.max,_r),Ps.subVectors(e.a,_r),Is.subVectors(e.b,_r),Ns.subVectors(e.c,_r),Ji.subVectors(Is,Ps),Zi.subVectors(Ns,Is),fs.subVectors(Ps,Ns);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-fs.z,fs.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,fs.z,0,-fs.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-fs.y,fs.x,0];return!al(t,Ps,Is,Ns,Sa)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Ps,Is,Ns,Sa))?!1:(ba.crossVectors(Ji,Zi),t=[ba.x,ba.y,ba.z],al(t,Ps,Is,Ns,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new $,new $,new $,new $,new $,new $,new $,new $],ai=new $,Ma=new fi,Ps=new $,Is=new $,Ns=new $,Ji=new $,Zi=new $,fs=new $,_r=new $,Sa=new $,ba=new $,ps=new $;function al(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);const o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),d=n.dot(ps);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Bi=d0();function d0(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;!(l&8388608);)l<<=1,d-=8388608;l&=-8388609,d+=947912704,r[c]=l|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function h0(i){Math.abs(i)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),Bi.floatView[0]=i;const e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function f0(i){const e=i>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(i&1023)]+Bi.exponentTable[e],Bi.floatView[0]}class Ab{static toHalfFloat(e){return h0(e)}static fromHalfFloat(e){return f0(e)}}const un=new $,Ea=new Ge;let p0=0;class ti extends us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?bo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):zc(e,this.array)}}class rf extends ti{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class af extends ti{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class It extends ti{constructor(e,t,n){super(new Float32Array(e),t,n)}}const m0=new fi,xr=new $,ol=new $;class Ri{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);const t=xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(ol)),this.expandByPoint(xr.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let g0=0;const Zn=new gt,ll=new Zt,Ds=new $,Vn=new fi,vr=new fi,Sn=new $;class vn extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?af:rf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(Vn.min,vr.min),Vn.expandByPoint(Sn),Sn.addVectors(Vn.max,vr.max),Vn.expandByPoint(Sn)):(Vn.expandByPoint(vr.min),Vn.expandByPoint(vr.max))}Vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Sn.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(e,l),Sn.add(Ds)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ti(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new $,c[k]=new $;const d=new $,h=new $,f=new $,p=new Ge,g=new Ge,M=new Ge,m=new $,_=new $;function b(k,U,H){l[k]=l[U]=l[H]=1,d.fromBufferAttribute(n,k),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,H),p.fromBufferAttribute(r,k),g.fromBufferAttribute(r,U),M.fromBufferAttribute(r,H),h.sub(d),f.sub(d),g.sub(p),M.sub(p);const V=1/(g.x*M.y-M.x*g.y);isFinite(V)&&(m.copy(h).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(V),_.copy(f).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(V),o[k].add(m),o[U].add(m),o[H].add(m),c[k].add(_),c[U].add(_),c[H].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let k=0,U=L.length;k<U;++k){const H=L[k],V=H.start,te=H.count;for(let O=V,ae=V+te;O<ae;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new $,C=new $,E=new $,v=new $;function w(k){E.fromBufferAttribute(s,k),v.copy(E);const U=o[k];S.copy(U),S.sub(E.multiplyScalar(E.dot(U))).normalize(),C.crossVectors(v,U);const V=C.dot(c[k])<0?-1:1;a.setXYZW(k,S.x,S.y,S.z,V)}for(let k=0,U=n.count;k<U;++k)l[k]&&w(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,d=new $,h=new $;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,f=new l.constructor(c.length*d);let p=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?p=c[M]*o.data.stride+o.offset:p=c[M]*d;for(let _=0;_<d;_++)f[g++]=l[p++]}return new ti(f,d,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const f=l[d],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],h=r[l];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ef,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=cd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function cd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Dn=new $;class Vc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?bo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ti(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):zc(e,this.data.array)}}const cl=new $,x0=new $,v0=new ht;class is{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=cl.subVectors(n,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(cl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||v0.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let y0=0;class ui extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Fr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Dh,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Di=new $,ul=new $,Ta=new $,wa=new $;class ta{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ul.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(ul);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=wa.dot(this.direction),c=-wa.dot(Ta),l=wa.lengthSq(),d=Math.abs(1-a*a);let h,f,p,g;if(d>0)if(h=a*c-o,f=a*o-c,g=r*d,h>=0)if(f>=-g)if(f<=g){const M=1/d;h*=M,f*=M,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ul).addScaledVector(Ta,f),p}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,_=n.x-a.x,b=n.y-a.y,L=n.z-a.z,S=Math.abs(c),C=Math.abs(l),E=Math.abs(d);let v,w,k,U,H,V,te,O,ae,G,j,me;if(S>=C&&S>=E?(k=c,V=h,ae=g,me=_,c>=0?(v=l,w=d,U=f,H=p,te=M,O=m,G=b,j=L):(v=d,w=l,U=p,H=f,te=m,O=M,G=L,j=b)):C>=E?(k=l,V=f,ae=M,me=b,l>=0?(v=d,w=c,U=p,H=h,te=m,O=g,G=L,j=_):(v=c,w=d,U=h,H=p,te=g,O=m,G=_,j=L)):(k=d,V=p,ae=m,me=L,d>=0?(v=c,w=l,U=h,H=f,te=g,O=M,G=_,j=b):(v=l,w=c,U=f,H=h,te=M,O=g,G=b,j=_)),k===0)return null;const K=v/k,re=w/k,le=1/k,we=U-K*V,$e=H-re*V,ne=te-K*ae,Le=O-re*ae,Ie=G-K*me,Ve=j-re*me,Ae=Ie*Le-Ve*ne,tt=we*Ve-$e*Ie,Dt=ne*$e-Le*we;if(s){if(Ae<0||tt<0||Dt<0)return null}else if((Ae<0||tt<0||Dt<0)&&(Ae>0||tt>0||Dt>0))return null;const Ye=Ae+tt+Dt;if(Ye===0)return null;const ft=le*(Ae*V+tt*ae+Dt*me);return(Ye>0?ft<0:ft>0)?null:this.at(ft/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ys extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ud=new gt,ms=new ta,Aa=new Ri,dd=new $,Ra=new $,Ca=new $,La=new $,dl=new $,Pa=new $,hd=new $,Ia=new $;class di extends Zt{constructor(e=new vn,t=new Ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],h=r[c];d!==0&&(dl.fromBufferAttribute(h,e),a?Pa.addScaledVector(dl,d):Pa.addScaledVector(dl.sub(t),d))}t.add(Pa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Aa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Aa,dd)===null||ms.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(ud.copy(r).invert(),ms.copy(e.ray).applyMatrix4(ud),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],_=a[m.materialIndex],b=Math.max(m.start,p.start),L=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,C=L;S<C;S+=3){const E=o.getX(S),v=o.getX(S+1),w=o.getX(S+2);s=Na(this,_,e,n,l,d,h,E,v,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,_=M;m<_;m+=3){const b=o.getX(m),L=o.getX(m+1),S=o.getX(m+2);s=Na(this,a,e,n,l,d,h,b,L,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],_=a[m.materialIndex],b=Math.max(m.start,p.start),L=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,C=L;S<C;S+=3){const E=S,v=S+1,w=S+2;s=Na(this,_,e,n,l,d,h,E,v,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let m=g,_=M;m<_;m+=3){const b=m,L=m+1,S=m+2;s=Na(this,a,e,n,l,d,h,b,L,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function M0(i,e,t,n,s,r,a,o){let c;if(e.side===zn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ls,o),c===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:i}}function Na(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ra),i.getVertexPosition(c,Ca),i.getVertexPosition(l,La);const d=M0(i,e,t,n,Ra,Ca,La,hd);if(d){const h=new $;Qn.getBarycoord(hd,Ra,Ca,La,h),s&&(d.uv=Qn.getInterpolatedAttribute(s,o,c,l,h,new Ge)),r&&(d.uv1=Qn.getInterpolatedAttribute(r,o,c,l,h,new Ge)),a&&(d.normal=Qn.getInterpolatedAttribute(a,o,c,l,h,new $),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new $,materialIndex:0};Qn.getNormal(Ra,Ca,La,f.normal),d.face=f,d.barycoord=h}return d}const yr=new Bt,fd=new Bt,pd=new Bt,S0=new Bt,md=new gt,Da=new $,hl=new Ri,gd=new gt,fl=new ta;class b0 extends di{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Da),this.boundingBox.expandByPoint(Da)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Da),this.boundingSphere.expandByPoint(Da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(s),e.ray.intersectsSphere(hl)!==!1&&(gd.copy(s).invert(),fl.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;fd.fromBufferAttribute(s.attributes.skinIndex,e),pd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(yr.copy(t),t.set(0,0,0,0)):(yr.set(t.x,t.y,t.z,1),t.set(0,0,0)),yr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=pd.getComponent(r);if(a!==0){const o=fd.getComponent(r);md.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(S0.copy(yr).applyMatrix4(md),a)}}return t.isVector4&&(t.w=yr.w),t.applyMatrix4(this.bindMatrixInverse)}}class of extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wc extends gn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=mn,d=mn,h,f){super(null,a,o,c,l,d,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _d=new gt,E0=new gt;class qc{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:E0;_d.multiplyMatrices(o,t[r]),_d.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new qc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Wc(t,e,e,oi,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new of),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class go extends ti{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new gt,xd=new gt,Fa=[],vd=new fi,T0=new gt,Mr=new di,Sr=new Ri;class w0 extends di{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,T0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),vd.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(vd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Sr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),xd.multiplyMatrices(n,Fs),Mr.matrixWorld=xd,Mr.raycast(e,Fa);for(let a=0,o=Fa.length;a<o;a++){const c=Fa[a];c.instanceId=r,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wc(new Float32Array(s*this.count),s,this.count,Dc,ei));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new Ri,A0=new Ge(.5,.5),Ua=new $;class Kr{constructor(e=new is,t=new is,n=new is,s=new is,r=new is,a=new is){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],f=r[6],p=r[7],g=r[8],M=r[9],m=r[10],_=r[11],b=r[12],L=r[13],S=r[14],C=r[15];if(s[0].setComponents(l-a,p-d,_-g,C-b).normalize(),s[1].setComponents(l+a,p+d,_+g,C+b).normalize(),s[2].setComponents(l+o,p+h,_+M,C+L).normalize(),s[3].setComponents(l-o,p-h,_-M,C-L).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,p-f,_-m,C-S).normalize();else if(s[4].setComponents(l-c,p-f,_-m,C-S).normalize(),t===li)s[5].setComponents(l+c,p+f,_+m,C+S).normalize();else if(t===qr)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=A0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yd=new gt;class Xc{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Kr),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Kr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Xc().copy(this)}}class Kc extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _o=new $,xo=new $,Md=new gt,br=new ta,Oa=new Ri,pl=new $,Sd=new $;class Yc extends Zt{constructor(e=new vn,t=new Kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_o.fromBufferAttribute(t,s-1),xo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_o.distanceTo(xo);e.setAttribute("lineDistance",new It(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;Md.copy(s).invert(),br.copy(e.ray).applyMatrix4(Md);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=p,m=g-1;M<m;M+=l){const _=d.getX(M),b=d.getX(M+1),L=ka(this,e,br,c,_,b,M);L&&t.push(L)}if(this.isLineLoop){const M=d.getX(g-1),m=d.getX(p),_=ka(this,e,br,c,M,m,g-1);_&&t.push(_)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let M=p,m=g-1;M<m;M+=l){const _=ka(this,e,br,c,M,M+1,M);_&&t.push(_)}if(this.isLineLoop){const M=ka(this,e,br,c,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ka(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(_o.fromBufferAttribute(o,s),xo.fromBufferAttribute(o,r),t.distanceSqToSegment(_o,xo,pl,Sd)>n)return;pl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(pl);if(!(l<e.near||l>e.far))return{distance:l,point:Sd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const bd=new $,Ed=new $;class lf extends Yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Ed);e.setAttribute("lineDistance",new It(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class R0 extends Yc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class cf extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Td=new gt,xc=new ta,Ba=new Ri,za=new $;class C0 extends Zt{constructor(e=new vn,t=new cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,e.ray.intersectsSphere(Ba)===!1)return;Td.copy(s).invert(),xc.copy(e.ray).applyMatrix4(Td);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,M=p;g<M;g++){const m=l.getX(g);za.fromBufferAttribute(h,m),wd(za,m,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,M=p;g<M;g++)za.fromBufferAttribute(h,g),wd(za,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wd(i,e,t,n,s,r,a){const o=xc.distanceSqToPoint(i);if(o<t){const c=new $;xc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class uf extends gn{constructor(e=[],t=nr,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rb extends gn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ar extends gn{constructor(e,t,n=wi,s,r,a,o=mn,c=mn,l,d=cs,h=1){if(d!==cs&&d!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class df extends ar{constructor(e,t=wi,n=nr,s,r,a=mn,o=mn,c,l=cs){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hf extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class na extends vn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(h,2));function g(M,m,_,b,L,S,C,E,v,w,k){const U=S/v,H=C/w,V=S/2,te=C/2,O=E/2,ae=v+1,G=w+1;let j=0,me=0;const K=new $;for(let re=0;re<G;re++){const le=re*H-te;for(let we=0;we<ae;we++){const $e=we*U-V;K[M]=$e*b,K[m]=le*L,K[_]=O,l.push(K.x,K.y,K.z),K[M]=0,K[m]=0,K[_]=E>0?1:-1,d.push(K.x,K.y,K.z),h.push(we/v),h.push(1-re/w),j+=1}}for(let re=0;re<w;re++)for(let le=0;le<v;le++){const we=f+le+ae*re,$e=f+le+ae*(re+1),ne=f+(le+1)+ae*(re+1),Le=f+(le+1)+ae*re;c.push(we,$e,Le),c.push($e,ne,Le),me+=6}o.addGroup(p,me,k),p+=me,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ff extends vn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=n*2+r,M=s+1,m=new $,_=new $;for(let b=0;b<=g;b++){let L=0,S=0,C=0,E=0;if(b<=n){const k=b/n,U=k*Math.PI/2;S=-d-e*Math.cos(U),C=e*Math.sin(U),E=-e*Math.cos(U),L=k*h}else if(b<=n+r){const k=(b-n)/r;S=-d+k*t,C=e,E=0,L=h+k*f}else{const k=(b-n-r)/n,U=k*Math.PI/2;S=d+e*Math.sin(U),C=e*Math.cos(U),E=e*Math.sin(U),L=h+f+k*h}const v=Math.max(0,Math.min(1,L/p));let w=0;b===0?w=.5/s:b===g&&(w=-.5/s);for(let k=0;k<=s;k++){const U=k/s,H=U*Math.PI*2,V=Math.sin(H),te=Math.cos(H);_.x=-C*te,_.y=S,_.z=C*V,o.push(_.x,_.y,_.z),m.set(-C*te,E,C*V),m.normalize(),c.push(m.x,m.y,m.z),l.push(U+w,v)}if(b>0){const k=(b-1)*M;for(let U=0;U<s;U++){const H=k+U,V=k+U+1,te=b*M+U,O=b*M+U+1;a.push(H,V,te),a.push(V,O,te)}}}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Jc extends vn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],f=[],p=[];let g=0;const M=[],m=n/2;let _=0;b(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(d),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(p,2));function b(){const S=new $,C=new $;let E=0;const v=(t-e)/n;for(let w=0;w<=r;w++){const k=[],U=w/r,H=U*(t-e)+e;for(let V=0;V<=s;V++){const te=V/s,O=te*c+o,ae=Math.sin(O),G=Math.cos(O);C.x=H*ae,C.y=-U*n+m,C.z=H*G,h.push(C.x,C.y,C.z),S.set(ae,v,G).normalize(),f.push(S.x,S.y,S.z),p.push(te,1-U),k.push(g++)}M.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){const U=M[k][w],H=M[k+1][w],V=M[k+1][w+1],te=M[k][w+1];(e>0||k!==0)&&(d.push(U,H,te),E+=3),(t>0||k!==r-1)&&(d.push(H,V,te),E+=3)}l.addGroup(_,E,0),_+=E}function L(S){const C=g,E=new Ge,v=new $;let w=0;const k=S===!0?e:t,U=S===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,m*U,0),f.push(0,U,0),p.push(.5,.5),g++;const H=g;for(let V=0;V<=s;V++){const O=V/s*c+o,ae=Math.cos(O),G=Math.sin(O);v.x=k*G,v.y=m*U,v.z=k*ae,h.push(v.x,v.y,v.z),f.push(0,U,0),E.x=ae*.5+.5,E.y=G*.5*U+.5,p.push(E.x,E.y),g++}for(let V=0;V<s;V++){const te=C+V,O=H+V;S===!0?d.push(O,O+1,te):d.push(O+1,O,te),w+=3}l.addGroup(_,w,S===!0?1:2),_+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pf extends Jc{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new pf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const $a=new $,Ha=new $,ml=new $,Ga=new Qn;class Cb extends vn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(js*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),f=new Map,p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:M,b:m,c:_}=Ga;if(M.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),Ga.getNormal(ml),h[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){const L=(b+1)%3,S=h[b],C=h[L],E=Ga[d[b]],v=Ga[d[L]],w=`${S}_${C}`,k=`${C}_${S}`,U=f.get(k);U?(ml.dot(U.normal)<=r&&(p.push(E.x,E.y,E.z),p.push(v.x,v.y,v.z)),f.set(k,null)):f.has(w)||f.set(w,{index0:l[b],index1:l[L],normal:ml.clone()})}}for(const g of f.values())if(g){const{index0:M,index1:m}=g;$a.fromBufferAttribute(o,M),Ha.fromBufferAttribute(o,m),p.push($a.x,$a.y,$a.z),p.push(Ha.x,Ha.y,Ha.z)}this.setAttribute("position",new It(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ge:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],a=[],o=new $,c=new gt;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new $)}r[0]=new $,a[0]=new $;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(at(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(at(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Zc extends Ci{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*d-p*h+this.aX,l=f*h+p*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class L0 extends Zc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,p=(o-a)/d-(c-a)/(d+h)+(c-o)/h;f*=d,p*=d,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Ad=new $,Rd=new $,gl=new jc,_l=new jc,xl=new jc;class P0 extends Ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Rd.subVectors(s[0],s[1]).add(s[0]),l=Rd);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),gl.initNonuniformCatmullRom(l.x,h.x,f.x,d.x,g,M,m),_l.initNonuniformCatmullRom(l.y,h.y,f.y,d.y,g,M,m),xl.initNonuniformCatmullRom(l.z,h.z,f.z,d.z,g,M,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,h.x,f.x,d.x,this.tension),_l.initCatmullRom(l.y,h.y,f.y,d.y,this.tension),xl.initCatmullRom(l.z,h.z,f.z,d.z,this.tension));return n.set(gl.calc(c),_l.calc(c),xl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Cd(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function I0(i,e){const t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function D0(i,e){return i*i*e}function Or(i,e,t,n){return I0(i,e)+N0(i,t)+D0(i,n)}function F0(i,e){const t=1-i;return t*t*t*e}function U0(i,e){const t=1-i;return 3*t*t*i*e}function O0(i,e){return 3*(1-i)*i*i*e}function k0(i,e){return i*i*i*e}function kr(i,e,t,n,s){return F0(i,e)+U0(i,t)+O0(i,n)+k0(i,s)}class mf extends Ci{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class B0 extends Ci{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y),kr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gf extends Ci{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class z0 extends Ci{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _f extends Ci{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,s.x,r.x,a.x),Or(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $0 extends Ci{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,s.x,r.x,a.x),Or(e,s.y,r.y,a.y),Or(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xf extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Cd(o,c.x,l.x,d.x,h.x),Cd(o,c.y,l.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}}var Ld=Object.freeze({__proto__:null,ArcCurve:L0,CatmullRomCurve3:P0,CubicBezierCurve:mf,CubicBezierCurve3:B0,EllipseCurve:Zc,LineCurve:gf,LineCurve3:z0,QuadraticBezierCurve:_f,QuadraticBezierCurve3:$0,SplineCurve:xf});class H0 extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ld[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Pd extends H0{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new gf(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new _f(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new mf(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s),new Ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new xf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Zc(e,t,n,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class G0 extends Pd{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Pd().fromJSON(s))}return this}}function V0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=vf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Y0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let d=o,h=c;for(let f=t;f<s;f+=t){const p=i[f],g=i[f+1];p<o&&(o=p),g<c&&(c=g),p>d&&(d=p),g>h&&(h=g)}l=Math.max(d-o,h-c),l=l!==0?32767/l:0}return Yr(r,a,t,o,c,l,0),a}function vf(i,e,t,n,s){let r;if(s===ag(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Id(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Id(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(Zr(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(or(t,t.next)||nn(t.prev,t,t.next)===0)){if(Zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&eg(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?q0(i,n,s,r):W0(i)){e.push(c.i,i.i,l.i),Zr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=X0(ys(i),e),Yr(i,e,t,n,s,r,2)):a===2&&K0(i,e,t,n,s,r):Yr(ys(i),e,t,n,s,r,1);break}}}function W0(i){const e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,d=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=h&&g.y<=p&&Pr(s,o,r,c,a,l,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function q0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,d=s.y,h=r.y,f=a.y,p=Math.min(o,c,l),g=Math.min(d,h,f),M=Math.max(o,c,l),m=Math.max(d,h,f),_=vc(p,g,e,t,n),b=vc(M,m,e,t,n);let L=i.prevZ,S=i.nextZ;for(;L&&L.z>=_&&S&&S.z<=b;){if(L.x>=p&&L.x<=M&&L.y>=g&&L.y<=m&&L!==s&&L!==a&&Pr(o,d,c,h,l,f,L.x,L.y)&&nn(L.prev,L,L.next)>=0||(L=L.prevZ,S.x>=p&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Pr(o,d,c,h,l,f,S.x,S.y)&&nn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;L&&L.z>=_;){if(L.x>=p&&L.x<=M&&L.y>=g&&L.y<=m&&L!==s&&L!==a&&Pr(o,d,c,h,l,f,L.x,L.y)&&nn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Pr(o,d,c,h,l,f,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function X0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!or(n,s)&&Mf(n,t,t.next,s)&&Jr(n,s)&&Jr(s,n)&&(e.push(n.i,t.i,s.i),Zr(t),Zr(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function K0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ig(a,o)){let c=Sf(a,o);a=ys(a,a.next),c=ys(c,c.next),Yr(a,e,t,n,s,r,0),Yr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Y0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=vf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ng(l))}s.sort(J0);for(let r=0;r<s.length;r++)t=Z0(s[r],t);return t}function J0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Z0(i,e){const t=j0(i,e);if(!t)return e;const n=Sf(t,i);return ys(n,n.next),ys(t,t.next)}function j0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(or(i,t))return t;do{if(or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&yf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Jr(t,i)&&(h<d||h===d&&(t.x>a.x||t.x===a.x&&Q0(a,t)))&&(a=t,d=h)}t=t.next}while(t!==o);return a}function Q0(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function eg(i,e,t,n){let s=i;do s.z===0&&(s.z=vc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ng(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&yf(i,e,t,n,s,r,a,o)}function ig(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sg(i,e)&&(Jr(i,e)&&Jr(e,i)&&rg(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||or(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function or(i,e){return i.x===e.x&&i.y===e.y}function Mf(i,e,t,n){const s=Wa(nn(i,e,t)),r=Wa(nn(i,e,n)),a=Wa(nn(t,n,i)),o=Wa(nn(t,n,e));return!!(s!==r&&a!==o||s===0&&Va(i,t,e)||r===0&&Va(i,n,e)||a===0&&Va(t,i,n)||o===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wa(i){return i>0?1:i<0?-1:0}function sg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Jr(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function rg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sf(i,e){const t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Id(i,e,t,n){const s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ag(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class og{static triangulate(e,t,n=2){return V0(e,t,n)}}class Br{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Br.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Nd(e),Dd(n,e);let a=e.length;t.forEach(Nd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Dd(n,t[c]);const o=og.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Nd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class bf extends vn{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],d=1/t,h=new $,f=new Ge,p=new $,g=new $,M=new $;let m=0,_=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,p.x=_*1,p.y=-m,p.z=_*0,M.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:m=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,p.x=_*1,p.y=-m,p.z=_*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),c.push(p.x,p.y,p.z),M.copy(g)}for(let b=0;b<=t;b++){const L=n+b*d*s,S=Math.sin(L),C=Math.cos(L);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*S,h.y=e[E].y,h.z=e[E].x*C,a.push(h.x,h.y,h.z),f.x=b/t,f.y=E/(e.length-1),o.push(f.x,f.y);const v=c[3*E+0]*S,w=c[3*E+1],k=c[3*E+0]*C;l.push(v,w,k)}}for(let b=0;b<t;b++)for(let L=0;L<e.length-1;L++){const S=L+b*e.length,C=S,E=S+e.length,v=S+e.length+1,w=S+1;r.push(C,E,w),r.push(v,w,E)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bf(e.points,e.segments,e.phiStart,e.phiLength)}}class Eo extends vn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,f=t/c,p=[],g=[],M=[],m=[];for(let _=0;_<d;_++){const b=_*f-a;for(let L=0;L<l;L++){const S=L*h-r;g.push(S,-b,0),M.push(0,0,1),m.push(L/o),m.push(1-_/c)}}for(let _=0;_<c;_++)for(let b=0;b<o;b++){const L=b+l*_,S=b+l*(_+1),C=b+1+l*(_+1),E=b+1+l*_;p.push(L,S,E),p.push(S,C,E)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(M,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ef extends vn{constructor(e=new G0([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(o,c,d),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(a,2));function l(d){const h=s.length/3,f=d.extractPoints(t);let p=f.shape;const g=f.holes;Br.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){const b=g[m];Br.isClockWise(b)===!0&&(g[m]=b.reverse())}const M=Br.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){const b=g[m];p=p.concat(b)}for(let m=0,_=p.length;m<_;m++){const b=p[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,_=M.length;m<_;m++){const b=M[m],L=b[0]+h,S=b[1]+h,C=b[2]+h;n.push(L,S,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return lg(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Ef(n,e.curveSegments)}}function lg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Tf extends vn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new $,f=new $,p=[],g=[],M=[],m=[];for(let _=0;_<=n;_++){const b=[],L=_/n,S=a+L*o,C=e*Math.cos(S),E=Math.sqrt(e*e-C*C);let v=0;_===0&&a===0?v=.5/t:_===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const k=w/t,U=s+k*r;h.x=-E*Math.cos(U),h.y=C,h.z=E*Math.sin(U),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),m.push(k+v,1-L),b.push(l++)}d.push(b)}for(let _=0;_<n;_++)for(let b=0;b<t;b++){const L=d[_][b+1],S=d[_][b],C=d[_+1][b],E=d[_+1][b+1];(_!==0||a>0)&&p.push(L,S,E),(_!==n-1||c<Math.PI)&&p.push(S,C,E)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(M,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wf extends vn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],d=[],h=[],f=new $,p=new $,g=new $;for(let M=0;M<=n;M++){const m=a+M/n*o;for(let _=0;_<=s;_++){const b=_/s*r;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(p,f).normalize(),d.push(g.x,g.y,g.z),h.push(_/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){const _=(s+1)*M+m-1,b=(s+1)*(M-1)+m-1,L=(s+1)*(M-1)+m,S=(s+1)*M+m;c.push(_,b,S),c.push(b,L,S)}this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function lr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Fd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){const e={};for(let t=0;t<i.length;t++){const n=lr(i[t]);for(const s in n)e[s]=n[s]}return e}function Fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Af(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const ug={clone:lr,merge:Fn};var dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ms extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fg extends Ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qc extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends Qc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lb extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pg extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mg extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function gg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ud(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function _g(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class cr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class xg extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xu:r=e,o=2*t-n;break;case Ku:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xu:a=e,c=2*n-t;break;case Ku:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,_=-f*m+2*f*M-f*g,b=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*g+1,L=(-1-p)*m+(1.5+p)*M+.5*g,S=p*m-p*M;for(let C=0;C!==o;++C)r[C]=_*a[d+C]+b*a[l+C]+L*a[c+C]+S*a[h+C];return r}}class vg extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*d;return r}}class yg extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mg extends cr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){const g=(n-t)/(s-t),M=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*g;return r}const f=o*2,p=e-1;for(let g=0;g!==o;++g){const M=a[l+g],m=a[c+g],_=p*f+g*2,b=h[_],L=h[_+1],S=e*f+g*2,C=d[S],E=d[S+1],v=bg(n,t,b,C,s);r[g]=Rf(v,M,L,E,m)}return r}}function Rf(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sg(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Rf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=Sg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class mi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:ss(e.settings.inTangents,Array),outTangents:ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Mg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Wr:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case Wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Im(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){const M=t[h+g];if(M!==t[f+g]||M!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Wr;class ur extends mi{constructor(e,t,n){super(e,t,n)}}ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Vr;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Cf extends mi{constructor(e,t,n,s){super(e,t,n,s)}}Cf.prototype.ValueTypeName="color";class jr extends mi{constructor(e,t,n,s){super(e,t,n,s)}}jr.prototype.ValueTypeName="number";class Eg extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Vi.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Qr extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Eg(this.times,this.values,this.getValueSize(),e)}}Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends mi{constructor(e,t,n){super(e,t,n)}}dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Vr;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class vo extends mi{constructor(e,t,n,s){super(e,t,n,s)}}vo.prototype.ValueTypeName="vector";class Tg{constructor(e="",t=-1,n=[],s=Mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ag(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const d=gg(c);c=Ud(c,1,d),l=Ud(l,1,d),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new jr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(r);if(d&&d.length>1){const h=d[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function wg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jr;case"vector":case"vector2":case"vector3":case"vector4":return vo;case"color":return Cf;case"quaternion":return Qr;case"bool":case"boolean":return ur;case"string":return dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ag(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=wg(i.type);if(i.times===void 0){const n=[],s=[];_g(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ir(i.settings)&&(t.settings={inTangents:ss(i.settings.inTangents,Float32Array),outTangents:ss(i.settings.outTangents,Float32Array)}),t}const zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Rg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=l.length;h<f;h+=2){const p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Cg=new Rg;class hr{constructor(e){this.manager=e!==void 0?e:Cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}hr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class Lg extends Error{constructor(e,t){super(e),this.response=t}}class Lf extends hr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Fi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let M=0;const m=new ReadableStream({start(_){b();function b(){h.read().then(({done:L,value:S})=>{if(L)_.close();else{M+=S.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:p});for(let E=0,v=d.length;E<v;E++){const w=d[E];w.onProgress&&w.onProgress(C)}_.enqueue(S),b()}},L=>{_.error(L)})}}});return new Response(m)}else throw new Lg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{zi.add(`file:${e}`,l);const d=Fi[e];delete Fi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const d=Fi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Us=new WeakMap;class Pg extends hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Us.get(a);h===void 0&&(h=[],Us.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Xr("img");function c(){d(),t&&t(this);const h=Us.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function l(h){d(),s&&s(h),zi.remove(`image:${e}`);const f=Us.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(h)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ig extends hr{constructor(e){super(e)}load(e,t,n,s){const r=new gn,a=new Pg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ia extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Pb extends ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vl=new gt,zd=new $,$d=new $;class eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qa=new $,Xa=new Vi,_i=new $;class Pf extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Xa,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Xa,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qa,Xa,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Xa,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ji=new $,Hd=new Ge,Gd=new Ge;class Wn extends Pf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Gd),t.subVectors(Gd,Hd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ng extends eu{constructor(){super(new Wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Dg extends ia{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ng}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Fg extends eu{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ug extends ia{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class tu extends Pf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Og extends eu{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kg extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Og}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ib extends ia{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class zr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const yl=new WeakMap;class Bg extends hr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{yl.has(a)===!0?(s&&s(yl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),yl.set(c,l),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Os=-90,ks=1;class Mc extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(Os,ks,e,t);s.layers=this.layers,this.add(s);const r=new Wn(Os,ks,e,t);r.layers=this.layers,this.add(r);const a=new Wn(Os,ks,e,t);a.layers=this.layers,this.add(a);const o=new Wn(Os,ks,e,t);o.layers=this.layers,this.add(o);const c=new Wn(Os,ks,e,t);c.layers=this.layers,this.add(c);const l=new Wn(Os,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zg extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const nu="\\[\\]\\.:\\/",$g=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Hg="[^"+nu.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",iu),Vg=/(WCOD+)?/.source.replace("WCOD",Hg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Xg=new RegExp("^"+Gg+Vg+Wg+qg+"$"),Kg=["material","materials","bones","map"];class Yg{constructor(e,t,n){const s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ut{constructor(e,t,n){this.path=t,this.parsedPath=n||Ut.parseTrackName(t),this.node=Ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ut.Composite(e,t,n):new Ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){const t=Xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ut.Composite=Yg;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Vd=new gt;class Nb{constructor(e,t,n=0,s=1/0){this.ray=new ta(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(e,t=!0,n=[]){return Sc(e,this,n,t),n.sort(Wd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sc(e[s],this,n,t);return n.sort(Wd),n}}function Wd(i,e){return i.distance-e.distance}function Sc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Sc(r[a],e,t,!0)}}class Db{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Fb{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const qd=new $,Ka=new $,Bs=new $,zs=new $,Ml=new $,Jg=new $,Zg=new $;class Ub{constructor(e=new $,t=new $){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){qd.subVectors(e,this.start),Ka.subVectors(this.end,this.start);const n=Ka.dot(Ka);if(n===0)return 0;let r=Ka.dot(qd)/n;return t&&(r=at(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Jg,n=Zg){const s=10000000000000001e-32;let r,a;const o=this.start,c=e.start,l=this.end,d=e.end;Bs.subVectors(l,o),zs.subVectors(d,c),Ml.subVectors(o,c);const h=Bs.dot(Bs),f=zs.dot(zs),p=zs.dot(Ml);if(h<=s&&f<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(h<=s)r=0,a=p/f,a=at(a,0,1);else{const g=Bs.dot(Ml);if(f<=s)a=0,r=at(-g/h,0,1);else{const M=Bs.dot(zs),m=h*f-M*M;m!==0?r=at((M*p-g*f)/m,0,1):r=0,a=(M*r+p)/f,a<0?(a=0,r=at(-g/h,0,1)):a>1&&(a=1,r=at((M-g)/h,0,1))}}return t.copy(o).addScaledVector(Bs,r),n.copy(c).addScaledVector(zs,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Ob extends lf{constructor(e=10,t=10,n=4473924,s=8947848){n=new st(n),s=new st(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let f=0,p=0,g=-o;f<=t;f++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const M=f===r?n:s;M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3}const d=new vn;d.setAttribute("position",new It(c,3)),d.setAttribute("color",new It(l,3));const h=new Kc({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class kb extends us{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Xd(i,e,t,n){const s=jg(n);switch(t){case Kh:return i*e;case Dc:return i*e/s.components*s.byteLength;case Fc:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case Yh:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Vl:return Math.max(i,16)*Math.max(e,8)/4;case $l:case Gl:return Math.max(i,8)*Math.max(e,8)/2;case Wl:case ql:case Kl:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:case uo:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case hc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ho:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case qn:case Vh:return{byteLength:1,components:1};case Gr:case Wh:case Ai:return{byteLength:2,components:1};case Ic:case Nc:return{byteLength:2,components:4};case wi:case Pc:case ei:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function If(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qg(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],M=h[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const M=h[p];i.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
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
#endif`,o_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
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
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f_=`#ifdef USE_IRIDESCENCE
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
#endif`,p_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b_=`#define PI 3.141592653589793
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
} // validated`,E_=`vec3 transformedNormal = objectNormal;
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
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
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
}`,$_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W_=`#ifdef USE_ENVMAP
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
#endif`,q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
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
#endif`,Z_=`uniform sampler2D dfgLUT;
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
}`,j_=`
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,$x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ev=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,lv=`#define DISTANCE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define LAMBERT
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
}`,_v=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Tv=`#define TOON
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
}`,wv=`#define TOON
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
}`,Av=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:s_,alphatest_pars_fragment:r_,aomap_fragment:a_,aomap_pars_fragment:o_,batching_pars_vertex:l_,batching_vertex:c_,begin_vertex:u_,beginnormal_vertex:d_,bsdfs:h_,iridescence_fragment:f_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:__,clipping_planes_vertex:x_,color_fragment:v_,color_pars_fragment:y_,color_pars_vertex:M_,color_vertex:S_,common:b_,defaultnormal_vertex:E_,displacementmap_pars_vertex:T_,displacementmap_vertex:w_,emissivemap_fragment:A_,emissivemap_pars_fragment:R_,colorspace_fragment:C_,colorspace_pars_fragment:L_,envmap_fragment:P_,envmap_common_pars_fragment:I_,envmap_pars_fragment:N_,envmap_pars_vertex:D_,envmap_physical_pars_fragment:W_,envmap_vertex:F_,fog_vertex:U_,fog_pars_vertex:O_,fog_fragment:k_,fog_pars_fragment:B_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:$_,lights_lambert_fragment:H_,lights_lambert_pars_fragment:G_,lights_pars_begin:V_,lights_toon_fragment:q_,lights_toon_pars_fragment:X_,lights_phong_fragment:K_,lights_phong_pars_fragment:Y_,lights_physical_fragment:J_,lights_physical_pars_fragment:Z_,lights_fragment_begin:j_,lights_fragment_maps:Q_,lights_fragment_end:ex,lightprobes_pars_fragment:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:dx,morphinstance_vertex:hx,morphcolor_vertex:fx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:_x,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:Mx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:wx,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Lx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Ox,shadowmask_pars_fragment:kx,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:$x,skinnormal_vertex:Hx,specularmap_fragment:Gx,specularmap_pars_fragment:Vx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Kx,uv_pars_fragment:Yx,uv_pars_vertex:Jx,uv_vertex:Zx,worldpos_vertex:jx,background_vert:Qx,background_frag:ev,backgroundCube_vert:tv,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:av,distance_vert:ov,distance_frag:lv,equirect_vert:cv,equirect_frag:uv,linedashed_vert:dv,linedashed_frag:hv,meshbasic_vert:fv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:_v,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:Sv,meshphysical_vert:bv,meshphysical_frag:Ev,meshtoon_vert:Tv,meshtoon_frag:wv,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Lv,sprite_vert:Pv,sprite_frag:Iv},Be={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Si={basic:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Fn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Fn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new st(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Fn([Be.points,Be.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Fn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Fn([Be.common,Be.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Fn([Be.sprite,Be.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Fn([Be.common,Be.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Fn([Be.lights,Be.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Si.physical={uniforms:Fn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Ya={r:0,b:0,g:0},Nv=new gt,Nf=new ht;Nf.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e,t,n,s,r){const a=new st(0);let o=s===!0?0:1,c,l,d=null,h=0,f=null;function p(b){let L=b.isScene===!0?b.background:null;if(L&&L.isTexture){const S=b.backgroundBlurriness>0;L=e.get(L,S)}return L}function g(b){let L=!1;const S=p(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),L=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,L){const S=p(L);S&&S.isCubeTexture?(l===void 0&&(l=new di(new na(1,1,1),new Ms({name:"BackgroundCubeMaterial",uniforms:lr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(L.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nf),l.material.toneMapped=St.getTransfer(S.colorSpace)!==Ft,(d!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new di(new Eo(2,2),new Ms({name:"BackgroundMaterial",uniforms:lr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=St.getTransfer(S.colorSpace)!==Ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,L){b.getRGB(Ya,Af(i)),t.buffers.color.setClear(Ya.r,Ya.g,Ya.b,L,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,L=1){a.set(b),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:M,dispose:_}}function Fv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(H,V,te,O,ae){let G=!1;const j=h(H,O,te,V);r!==j&&(r=j,l(r.object)),G=p(H,O,te,ae),G&&g(H,O,te,ae),ae!==null&&e.update(ae,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(H,V,te,O),ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function c(){return i.createVertexArray()}function l(H){return i.bindVertexArray(H)}function d(H){return i.deleteVertexArray(H)}function h(H,V,te,O){const ae=O.wireframe===!0;let G=n[V.id];G===void 0&&(G={},n[V.id]=G);const j=H.isInstancedMesh===!0?H.id:0;let me=G[j];me===void 0&&(me={},G[j]=me);let K=me[te.id];K===void 0&&(K={},me[te.id]=K);let re=K[ae];return re===void 0&&(re=f(c()),K[ae]=re),re}function f(H){const V=[],te=[],O=[];for(let ae=0;ae<t;ae++)V[ae]=0,te[ae]=0,O[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:te,attributeDivisors:O,object:H,attributes:{},index:null}}function p(H,V,te,O){const ae=r.attributes,G=V.attributes;let j=0;const me=te.getAttributes();for(const K in me)if(me[K].location>=0){const le=ae[K];let we=G[K];if(we===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(we=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(we=H.instanceColor)),le===void 0||le.attribute!==we||we&&le.data!==we.data)return!0;j++}return r.attributesNum!==j||r.index!==O}function g(H,V,te,O){const ae={},G=V.attributes;let j=0;const me=te.getAttributes();for(const K in me)if(me[K].location>=0){let le=G[K];le===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(le=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(le=H.instanceColor));const we={};we.attribute=le,le&&le.data&&(we.data=le.data),ae[K]=we,j++}r.attributes=ae,r.attributesNum=j,r.index=O}function M(){const H=r.newAttributes;for(let V=0,te=H.length;V<te;V++)H[V]=0}function m(H){_(H,0)}function _(H,V){const te=r.newAttributes,O=r.enabledAttributes,ae=r.attributeDivisors;te[H]=1,O[H]===0&&(i.enableVertexAttribArray(H),O[H]=1),ae[H]!==V&&(i.vertexAttribDivisor(H,V),ae[H]=V)}function b(){const H=r.newAttributes,V=r.enabledAttributes;for(let te=0,O=V.length;te<O;te++)V[te]!==H[te]&&(i.disableVertexAttribArray(te),V[te]=0)}function L(H,V,te,O,ae,G,j){j===!0?i.vertexAttribIPointer(H,V,te,ae,G):i.vertexAttribPointer(H,V,te,O,ae,G)}function S(H,V,te,O){M();const ae=O.attributes,G=te.getAttributes(),j=V.defaultAttributeValues;for(const me in G){const K=G[me];if(K.location>=0){let re=ae[me];if(re===void 0&&(me==="instanceMatrix"&&H.instanceMatrix&&(re=H.instanceMatrix),me==="instanceColor"&&H.instanceColor&&(re=H.instanceColor)),re!==void 0){const le=re.normalized,we=re.itemSize,$e=e.get(re);if($e===void 0)continue;const ne=$e.buffer,Le=$e.type,Ie=$e.bytesPerElement,Ve=Le===i.INT||Le===i.UNSIGNED_INT||re.gpuType===Pc;if(re.isInterleavedBufferAttribute){const Ae=re.data,tt=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Dt=re.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Ye=0;Ye<K.locationSize;Ye++)_(K.location+Ye,Ae.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ye=0;Ye<K.locationSize;Ye++)m(K.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ye=0;Ye<K.locationSize;Ye++)L(K.location+Ye,we/K.locationSize,Le,le,tt*Ie,(Dt+we/K.locationSize*Ye)*Ie,Ve)}else{if(re.isInstancedBufferAttribute){for(let Ae=0;Ae<K.locationSize;Ae++)_(K.location+Ae,re.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<K.locationSize;Ae++)m(K.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ae=0;Ae<K.locationSize;Ae++)L(K.location+Ae,we/K.locationSize,Le,le,we*Ie,we/K.locationSize*Ae*Ie,Ve)}}else if(j!==void 0){const le=j[me];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(K.location,le);break;case 3:i.vertexAttrib3fv(K.location,le);break;case 4:i.vertexAttrib4fv(K.location,le);break;default:i.vertexAttrib1fv(K.location,le)}}}}b()}function C(){k();for(const H in n){const V=n[H];for(const te in V){const O=V[te];for(const ae in O){const G=O[ae];for(const j in G)d(G[j].object),delete G[j];delete O[ae]}}delete n[H]}}function E(H){if(n[H.id]===void 0)return;const V=n[H.id];for(const te in V){const O=V[te];for(const ae in O){const G=O[ae];for(const j in G)d(G[j].object),delete G[j];delete O[ae]}}delete n[H.id]}function v(H){for(const V in n){const te=n[V];for(const O in te){const ae=te[O];if(ae[H.id]===void 0)continue;const G=ae[H.id];for(const j in G)d(G[j].object),delete G[j];delete ae[H.id]}}}function w(H){for(const V in n){const te=n[V],O=H.isInstancedMesh===!0?H.id:0,ae=te[O];if(ae!==void 0){for(const G in ae){const j=ae[G];for(const me in j)d(j[me].object),delete j[me];delete ae[G]}delete te[O],Object.keys(te).length===0&&delete n[V]}}}function k(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function Uv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let f=0;for(let p=0;p<d;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ov(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==oi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==qn&&v!==ei&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ke("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:b,maxVaryings:L,maxFragmentUniforms:S,maxSamples:C,samples:E}}function kv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new is,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,_=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{const b=r?0:n,L=b*4;let S=_.clippingState||null;c.value=S,S=d(g,f,L,p);for(let C=0;C!==L;++C)S[C]=t[C];_.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,p,g){const M=h!==null?h.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const _=p+M*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<_)&&(m=new Float32Array(_));for(let L=0,S=p;L!==M;++L,S+=4)a.copy(h[L]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class su extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new uf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new na(5,5,5),r=new Ms({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Js});r.uniforms.tEquirect.value=t;const a=new di(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=wn),new Mc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Kd=256,Bv=3,zv=20,Df=256,Ff=16,$v=3,Hv=new $,Gv=new st;class yo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mc(1,10,null),this._boxMesh=new di(new na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Hv}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Gv));const m=new Mc(n,s,d);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kd,nf(e))}_fromTexture(e,t){e.mapping===nr||e.mapping===Hr?this._setSize(e.image.length===0?Kd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Yd(e,!1,!1),n=Math.log2(e)-Bv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===nr||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vv(),this._integrationMaterial=Wv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ff);for(let a=0;a<=n;a++){const o=yo.lodToRoughness(a,n);if(a>n-$v)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Yd(i,e,t){return new su(i,{minFilter:Ti,generateMipmaps:e,type:Ai,colorSpace:Xn,depthBuffer:t})}function sa(i,e,t){return new Ms({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:zn,blending:Js,depthTest:!1,depthWrite:!1})}function Vv(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function Wv(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function qv(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zv}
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
	`)}function Jd(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Ho||p===Go)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new su(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",l),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===Ho||p===Go,M=p===nr||p===Hr;if(g||M){let m=t.get(f);const _=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new yo(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const b=f.image;return g&&b&&b.height>0||M&&b&&c(b)?(n===null&&(n=new yo(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",d),m.texture):null}}}return f}function o(f,p){return p===Ho?f.mapping=nr:p===Go&&(f.mapping=Hr),f}function c(f){let p=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&p++;return p===g}function l(f){const p=f.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(f){const p=f.target;p.removeEventListener("dispose",d);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Kv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Zs("WebGLRenderer: "+n+" extension not supported."),s}}}function Yv(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(g){const M=g.attributes;for(const m in M)e.update(M[m],i.ARRAY_BUFFER)}function h(g){const M=g.index,m=g.attributes.position;let _=0;if(m===void 0)return;const b=M!==null?M.array.length:m.array.length/3-1,L=m.count>=65535?af:rf,S=new L(Math.ceil(b/3)*6,1),C=S.array;if(M!==null){const v=M.array;_=M.version;for(let w=0,k=0;w<b;w+=3){const U=v[w+0],H=v[w+1],V=v[w+2];C[k++]=U,C[k++]=H,C[k++]=H,C[k++]=V,C[k++]=V,C[k++]=U}}else{_=m.version;for(let v=0,w=0;v<b;v+=3){const k=v+0,U=v+1,H=v+2;C[w++]=k,C[w++]=U,C[w++]=U,C[w++]=H,C[w++]=H,C[w++]=k}}S.version=_;const E=r.get(g);E&&e.remove(E),r.set(g,S)}function f(g){const M=r.get(g);if(M){const m=g.index;m!==null&&M.version<m.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:d,getWireframeAttribute:f,dispose:p}}function Jv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function d(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let M=0;for(let m=0;m<p;m++)M+=f[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Zv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jv(i,e,t){const n=new WeakMap,s=new Bt;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let k=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let L=0;p===!0&&(L=1),g===!0&&(L=2),M===!0&&(L=3);let S=o.attributes.position.count*L,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*C*4*h),v=new Hc(E,S,C,h);v.type=ei,v.needsUpdate=!0;const w=L*4;for(let U=0;U<h;U++){const H=m[U],V=_[U],te=b[U],O=S*C*4*U;for(let ae=0;ae<H.count;ae++){const G=ae*w;p===!0&&(s.fromBufferAttribute(H,ae),E[O+G+0]=s.x,E[O+G+1]=s.y,E[O+G+2]=s.z,E[O+G+3]=0),g===!0&&(s.fromBufferAttribute(V,ae),E[O+G+4]=s.x,E[O+G+5]=s.y,E[O+G+6]=s.z,E[O+G+7]=0),M===!0&&(s.fromBufferAttribute(te,ae),E[O+G+8]=s.x,E[O+G+9]=s.y,E[O+G+10]=s.z,E[O+G+11]=te.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new Ge(S,C)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qv(i,e,t,n,s){let r=new WeakMap;function a(l){const d=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function o(){r=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const ey={[Fh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function ty(i,e,t,n,s,r){const a=new ci(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new vn;d.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new It([0,2,0,0,2,0],2));const h=new fg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new di(d,h),p=new tu(-1,1,1,-1,0,1);let g=null,M=null,m=!1,_,b=null,L=[],S=!1;this.setSize=function(C,E){a.setSize(C,E),o!==null&&o.setSize(C,E),c!==null&&c.setSize(C,E);for(let v=0;v<L.length;v++){const w=L[v];w.setSize&&w.setSize(C,E)}},this.setEffects=function(C){L=C,S=L.length>0&&L[0].isRenderPass===!0;const E=a.width,v=a.height;L.length>0&&o===null&&(o=new ci(E,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),c=new ci(E,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&L.some(k=>k.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new ar(E,v),r===!0&&(l.format=os,l.type=sr)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let k=0;k<L.length;k++){const U=L[k];U.setSize&&U.setSize(E,v),w&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(C,E){if(m||C.toneMapping===$i&&L.length===0)return!1;if(b=E,E!==null){const v=E.width,w=E.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return S===!1&&C.setRenderTarget(a),_=C.toneMapping,C.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(C,E){C.toneMapping=_,m=!0;let v=a,w=o;for(let k=0;k<L.length;k++){const U=L[k];U.enabled!==!1&&(U.render(C,w,v,E),U.needsSwap!==!1&&(v=w,w=w===o?c:o))}if(g!==C.outputColorSpace||M!==C.toneMapping){g=C.outputColorSpace,M=C.toneMapping,h.defines={},St.getTransfer(g)===Ft&&(h.defines.SRGB_TRANSFER="");const k=ey[M];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(b),C.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const Uf=new gn,Of=new ar(1,1),kf=new df(1),Bf=new Hc,zf=new i0,$f=new uf,jd=[],Qd=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function fr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function To(i,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ny(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function sy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function ry(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function ay(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),xn(t,n)}}function oy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),xn(t,n)}}function ly(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),xn(t,n)}}function cy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function dy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function hy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function fy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function py(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function my(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function gy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function wo(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function _y(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wo(Of):r=Uf,t.setTexture2D(e||r,s)}function xy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zf,s)}function vy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wo(kf):r=$f,t.setTextureCube(e||r,s)}function yy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function My(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return hy;case 5125:return fy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}}function Sy(i,e){i.uniform1fv(this.addr,e)}function by(i,e){const t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ey(i,e){const t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ty(i,e){const t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function wy(i,e){const t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ay(i,e){const t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ry(i,e){const t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cy(i,e){i.uniform1iv(this.addr,e)}function Ly(i,e){i.uniform2iv(this.addr,e)}function Py(i,e){i.uniform3iv(this.addr,e)}function Iy(i,e){i.uniform4iv(this.addr,e)}function Ny(i,e){i.uniform1uiv(this.addr,e)}function Dy(i,e){i.uniform2uiv(this.addr,e)}function Fy(i,e){i.uniform3uiv(this.addr,e)}function Uy(i,e){i.uniform4uiv(this.addr,e)}function Oy(i,e,t){const n=this.cache,s=e.length,r=To(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wo(Of):a=Uf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ky(i,e,t){const n=this.cache,s=e.length,r=To(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function By(i,e,t){const n=this.cache,s=e.length,r=To(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wo(kf):a=$f;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zy(i,e,t){const n=this.cache,s=e.length,r=To(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function $y(i){switch(i){case 5126:return Sy;case 35664:return by;case 35665:return Ey;case 35666:return Ty;case 35674:return wy;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Ly;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ny;case 36294:return Dy;case 36295:return Fy;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}class Hy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=My(t.type)}}class Gy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}}class Vy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Sl=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function Wy(i,e,t){const n=i.name,s=n.length;for(Sl.lastIndex=0;;){const r=Sl.exec(n),a=Sl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ih(t,l===void 0?new Hy(o,i,e):new Gy(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Vy(o),ih(t,h)),t=h}}}class ro{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Wy(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function sh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const qy=37297;let Xy=0;function Ky(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const rh=new ht;function Yy(i){St._getMatrix(rh,St.workingColorSpace,i);const e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ky(i.getShaderSource(e),o)}else return r}function Jy(i,e){const t=Yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zy={[Fh]:"Linear",[Uh]:"Reinhard",[Oh]:"Cineon",[kh]:"ACESFilmic",[zh]:"AgX",[$h]:"Neutral",[Bh]:"Custom"};function jy(i,e){const t=Zy[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ja=new $;function Qy(){St.getLuminanceCoefficients(Ja);const i=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function tM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Nr(i){return i!==""}function oh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(iM,sM)}function sM(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bc(t)}const rM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(rM,aM)}function aM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const oM={[Qa]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function lM(i){return oM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cM={[Hr]:"ENVMAP_MODE_REFRACTION"};function uM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dM={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function hM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dM[i.combine]||"ENVMAP_BLENDING_NONE"}function fM(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=lM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=uM(t),h=hM(t),f=eM(t),p=tM(r),g=s.createProgram();let M,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Nr).join(`
`),m.length>0&&(m+=`
`)):(M=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?xt.tonemapping_pars_fragment:"",t.toneMapping!==$i?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Jy("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),a=bc(a),a=oh(a,t),a=lh(a,t),o=bc(o),o=oh(o,t),o=lh(o,t),a=ch(a),o=ch(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=_+M+a,L=_+m+o,S=sh(s,s.VERTEX_SHADER,b),C=sh(s,s.FRAGMENT_SHADER,L);s.attachShader(g,S),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(U){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(S)||"",te=s.getShaderInfoLog(C)||"",O=H.trim(),ae=V.trim(),G=te.trim();let j=!0,me=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,C);else{const K=ah(s,S,"vertex"),re=ah(s,C,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+K+`
`+re)}else O!==""?Ke("WebGLProgram: Program Info Log:",O):(ae===""||G==="")&&(me=!1);me&&(U.diagnostics={runnable:j,programLog:O,vertexShader:{log:ae,prefix:M},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(C),v=new ro(s,g),w=nM(s,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,qy)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}let pM=0;class mM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new gM(e),t.set(e,n)),n}}class gM{constructor(e){this.id=pM++,this.code=e,this.usedTimes=0}}function _M(i){return i===vs||i===uo||i===ho}function xM(i,e,t,n,s,r){const a=new Gc,o=new mM,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,w,k,U,H,V){const te=U.fog,O=H.geometry,ae=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=e.get(v.envMap||ae,G),me=f[v.type];let K=n.precision;v.precision!==null&&(K=n.getMaxPrecision(v.precision),K!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=re!==void 0?re.length:0;let we=0;O.morphAttributes.position!==void 0&&(we=1),O.morphAttributes.normal!==void 0&&(we=2),O.morphAttributes.color!==void 0&&(we=3);let $e,ne,Le,Ie;if(me){const Ue=Si[me];$e=Ue.vertexShader,ne=Ue.fragmentShader}else{$e=v.vertexShader,ne=v.fragmentShader;const Ue=o.getVertexShaderStage(v),Tt=o.getFragmentShaderStage(v);o.update(v,Ue,Tt),Le=Ue.id,Ie=Tt.id}const Ve=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),tt=H.isInstancedMesh===!0,Dt=H.isBatchedMesh===!0,Ye=!!v.map,ft=!!v.matcap,nt=!!j,Je=nt&&j.isPMREMTexture===!0,At=!!v.aoMap,Gt=!!v.lightMap,jt=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,Qt=!!v.displacementMap,Vt=!!v.emissiveMap,On=!!v.metalnessMap,Nn=!!v.roughnessMap,rn=v.anisotropy>0,W=v.clearcoat>0,yn=v.diffuseRoughness>0,zt=v.dispersion>0,vt=v.retroreflectivity>0,Oe=v.iridescence>0,Kt=v.sheen>0,et=v.transmission>0,rt=rn&&!!v.anisotropyMap,F=W&&!!v.clearcoatMap,T=W&&!!v.clearcoatNormalMap,Z=W&&!!v.clearcoatRoughnessMap,ye=yn&&!!v.diffuseRoughnessMap,_e=Oe&&!!v.iridescenceMap,Ee=Oe&&!!v.iridescenceThicknessMap,Ne=Kt&&!!v.sheenColorMap,de=Kt&&!!v.sheenRoughnessMap,pe=!!v.specularMap,Te=!!v.specularColorMap,B=!!v.specularIntensityMap,he=et&&!!v.transmissionMap,oe=et&&!!v.thicknessMap,Re=!!v.gradientMap,Se=!!v.alphaMap,Ce=v.alphaTest>0,Ze=!!v.alphaHash,ut=!!v.extensions;let Me=$i;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Qe=Je?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,pt={shaderID:me,shaderType:v.type,shaderName:v.name,vertexShader:$e,fragmentShader:ne,defines:v.defines,customVertexShaderID:Le,customFragmentShaderID:Ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Dt,batchingColor:Dt&&H._colorsTexture!==null,instancing:tt,instancingColor:tt&&H.instanceColor!==null,instancingMorph:tt&&H.morphTexture!==null,outputColorSpace:Ve===null?i.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ye,matcap:ft,envMap:nt,envMapMode:nt&&j.mapping,envMapPMREM:Je,envMapMaxLod:Je?Qe.length-1:null,envMapSize:Je?Qe[0].width:null,aoMap:At,lightMap:Gt,bumpMap:jt,normalMap:bt,displacementMap:Qt,emissiveMap:Vt,normalMapObjectSpace:bt&&v.normalMapType===Em,normalMapTangentSpace:bt&&v.normalMapType===fo,packedNormalMap:bt&&v.normalMapType===fo&&_M(v.normalMap.format),metalnessMap:On,roughnessMap:Nn,anisotropy:rn,anisotropyMap:rt,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:yn,diffuseRoughnessMap:ye,dispersion:zt,retroreflection:vt,iridescence:Oe,iridescenceMap:_e,iridescenceThicknessMap:Ee,sheen:Kt,sheenColorMap:Ne,sheenRoughnessMap:de,specularMap:pe,specularColorMap:Te,specularIntensityMap:B,transmission:et,transmissionMap:he,thicknessMap:oe,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:Ze,combine:v.combine,mapUv:Ye&&p(v.map.channel),aoMapUv:At&&p(v.aoMap.channel),lightMapUv:Gt&&p(v.lightMap.channel),bumpMapUv:jt&&p(v.bumpMap.channel),normalMapUv:bt&&p(v.normalMap.channel),displacementMapUv:Qt&&p(v.displacementMap.channel),emissiveMapUv:Vt&&p(v.emissiveMap.channel),metalnessMapUv:On&&p(v.metalnessMap.channel),roughnessMapUv:Nn&&p(v.roughnessMap.channel),anisotropyMapUv:rt&&p(v.anisotropyMap.channel),clearcoatMapUv:F&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(v.sheenRoughnessMap.channel),specularMapUv:pe&&p(v.specularMap.channel),specularColorMapUv:Te&&p(v.specularColorMap.channel),specularIntensityMapUv:B&&p(v.specularIntensityMap.channel),transmissionMapUv:he&&p(v.transmissionMap.channel),thicknessMapUv:oe&&p(v.thicknessMap.channel),alphaMapUv:Se&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(bt||rn),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(Ye||Se),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:we,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ye&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Ft,decodeVideoTextureEmissive:Vt&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bi,flipSided:v.side===zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ut&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&v.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function M(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)w.push(k),w.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(m(w,v),_(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){const w=f[v.type];let k;if(w){const U=Si[w];k=ug.clone(U.uniforms)}else k=v.uniforms;return k}function L(v,w){let k=d.get(w);return k!==void 0?++k.usedTimes:(k=new fM(i,w,v,s),l.push(k),d.set(w,k)),k}function S(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),d.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:b,acquireProgram:L,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:E}}function vM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,M,m,_){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:_},i[e]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=g,b.materialVariant=a(f),b.groupOrder=M,b.renderOrder=f.renderOrder,b.z=m,b.group=_),e++,b}function c(f,p,g,M,m,_,b){b.reversedDepth===!0&&(m=-m);const L=o(f,p,g,M,m,_);g.transmission>0?n.push(L):g.transparent===!0?s.push(L):t.push(L)}function l(f,p,g,M,m,_){const b=o(f,p,g,M,m,_);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function d(f,p){t.length>1&&t.sort(f||yM),n.length>1&&n.sort(p||dh),s.length>1&&s.sort(p||dh)}function h(){for(let f=e,p=i.length;f<p;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function MM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new hh,i.set(n,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function SM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new st};break;case"SpotLight":t={position:new $,direction:new $,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function bM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let EM=0;function TM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wM(i){const e=new SM,t=bM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);const s=new $,r=new gt,a=new gt;function o(l){let d=0,h=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let p=0,g=0,M=0,m=0,_=0,b=0,L=0,S=0,C=0,E=0,v=0,w=0,k=0,U=0;l.sort(TM);for(let V=0,te=l.length;V<te;V++){const O=l[V],ae=O.color,G=O.intensity,j=O.distance;let me=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===vs?me=O.shadow.map.texture:me=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=ae.r*G,h+=ae.g*G,f+=ae.b*G;else if(O.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(O.sh.coefficients[K],G);U++}else if(O.isSunLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=me;const we=re.getViewportCount();for(let $e=0;$e<we;$e++)n.sunShadowMatrix[M+$e]=re.getMatrix($e),n.sunShadowCascade[M+$e]=re._cascadeData[$e];M+=we,g++}n.sun[p]=K,p++}else if(O.isDirectionalLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=me,n.directionalShadowMatrix[m]=O.shadow.matrix,C++}n.directional[m]=K,m++}else if(O.isSpotLight){const K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(ae).multiplyScalar(G),K.distance=j,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,n.spot[b]=K;const re=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,re.updateMatrices(O),O.castShadow&&k++),n.spotLightMatrix[b]=re.matrix,O.castShadow){const le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[b]=le,n.spotShadowMap[b]=me,v++}b++}else if(O.isRectAreaLight){const K=e.get(O);K.color.copy(ae).multiplyScalar(G),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),n.rectArea[L]=K,L++}else if(O.isPointLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[_]=le,n.pointShadowMap[_]=me,n.pointShadowMatrix[_]=O.shadow.matrix,E++}n.point[_]=K,_++}else if(O.isHemisphereLight){const K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(G),K.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[S]=K,S++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const H=n.hash;(H.sunLength!==p||H.directionalLength!==m||H.pointLength!==_||H.spotLength!==b||H.rectAreaLength!==L||H.hemiLength!==S||H.numSunShadows!==g||H.numDirectionalShadows!==C||H.numPointShadows!==E||H.numSpotShadows!==v||H.numSpotMaps!==w||H.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=L,n.point.length=_,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=U,H.sunLength=p,H.directionalLength=m,H.pointLength=_,H.spotLength=b,H.rectAreaLength=L,H.hemiLength=S,H.numSunShadows=g,H.numDirectionalShadows=C,H.numPointShadows=E,H.numSpotShadows=v,H.numSpotMaps=w,H.numLightProbes=U,n.version=EM++)}function c(l,d){let h=0,f=0,p=0,g=0,M=0,m=0;const _=d.matrixWorldInverse;for(let b=0,L=l.length;b<L;b++){const S=l[b];if(S.isSunLight){const C=n.sun[h];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(_),h++}else if(S.isDirectionalLight){const C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),f++}else if(S.isSpotLight){const C=n.spot[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),g++}else if(S.isRectAreaLight){const C=n.rectArea[M];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),p++}else if(S.isHemisphereLight){const C=n.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(_),m++}}}return{setup:o,setupView:c,state:n}}function fh(i){const e=new wM(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function AM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new fh(i),e.set(s,[o])):r>=a.length?(o=new fh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,LM=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],PM=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],ph=new gt,Er=new $,bl=new $;function IM(i,e,t){let n=new Kr;const s=new Ge,r=new Ge,a=new Bt,o=new pg,c=new mg,l={},d=t.maxTextureSize,h={[ls]:zn,[zn]:ls,[bi]:bi},f=new Ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new di(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let _=this.type;this.render=function(E,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Qp&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);const k=i.getRenderTarget(),U=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Js),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const te=_!==this.type;te&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(ae=>ae.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,ae=E.length;O<ae;O++){const G=E[O],j=G.shadow;if(j===void 0){Ke("WebGLShadowMap:",G,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const me=j.getFrameExtents();s.multiply(me),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/me.x),s.x=r.x*me.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/me.y),s.y=r.y*me.y,j.mapSize.y=r.y));const K=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||te===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Cr){if(G.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new ci(s.x,s.y,{format:vs,type:Ai,minFilter:wn,magFilter:wn,generateMipmaps:!1}),j.map.texture.name=G.name+".shadowMap",j.map.depthTexture=new ar(s.x,s.y,ei),j.map.depthTexture.name=G.name+".shadowMapDepth",j.map.depthTexture.format=cs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=mn,j.map.depthTexture.magFilter=mn}else G.isPointLight?(j.map=new su(s.x),j.map.depthTexture=new df(s.x,wi)):(j.map=new ci(s.x,s.y),j.map.depthTexture=new ar(s.x,s.y,wi)),j.map.depthTexture.name=G.name+".shadowMap",j.map.depthTexture.format=cs,this.type===Qa?(j.map.depthTexture.compareFunction=K?jh:Zh,j.map.depthTexture.minFilter=wn,j.map.depthTexture.magFilter=wn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=mn,j.map.depthTexture.magFilter=mn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);const re=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();G.isPointLight!==!0&&j.updateMatrices(G,w);const le=j.camera.layers.mask&4294967294?j.camera.layers:w.layers;for(let we=0;we<re;we++){const $e=j.getCamera(we);if(G.isPointLight){const ne=j.camera,Le=j.matrix,Ie=G.distance||ne.far;Ie!==ne.far&&(ne.far=Ie,ne.updateProjectionMatrix()),Er.setFromMatrixPosition(G.matrixWorld),ne.position.copy(Er),bl.copy(ne.position),bl.add(LM[we]),ne.up.copy(PM[we]),ne.lookAt(bl),ne.updateMatrixWorld(),Le.makeTranslation(-Er.x,-Er.y,-Er.z),ph.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),j._frustum.setFromProjectionMatrix(ph,ne.coordinateSystem,ne.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,we),i.clear();else{we===0&&(i.setRenderTarget(j.map),i.clear());const ne=j.getViewport(we);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),V.viewport(a)}n=j.getFrustum(we),S(v,w,$e,G,le,this.type)}j.isPointLightShadow!==!0&&this.type===Cr&&b(j,w),j.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(k,U,H)};function b(E,v){const w=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ci(s.x,s.y,{format:vs,type:Ai}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,w,f,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,w,p,M,null)}function L(E,v,w,k){let U=null;const H=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)U=H;else if(U=w.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const V=U.uuid,te=v.uuid;let O=l[V];O===void 0&&(O={},l[V]=O);let ae=O[te];ae===void 0&&(ae=U.clone(),O[te]=ae,v.addEventListener("dispose",C)),U=ae}if(U.visible=v.visible,U.wireframe=v.wireframe,k===Cr?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:h[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const V=i.properties.get(U);V.light=w}return U}function S(E,v,w,k,U,H){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&H===Cr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const O=e.update(E),ae=E.material;if(Array.isArray(ae)){const G=O.groups;for(let j=0,me=G.length;j<me;j++){const K=G[j],re=ae[K.materialIndex];if(re&&re.visible){const le=L(E,re,k,H);E.onBeforeShadow(i,E,v,w,O,le,K),i.renderBufferDirect(w,null,O,le,E,K),E.onAfterShadow(i,E,v,w,O,le,K)}}}else if(ae.visible){const G=L(E,ae,k,H);E.onBeforeShadow(i,E,v,w,O,G,null),i.renderBufferDirect(w,null,O,G,E,null),E.onAfterShadow(i,E,v,w,O,G,null)}}const te=E.children;for(let O=0,ae=te.length;O<ae;O++)S(te[O],v,w,k,U,H)}function C(E){E.target.removeEventListener("dispose",C);for(const w in l){const k=l[w],U=E.target.uuid;U in k&&(k[U].dispose(),delete k[U])}}}function NM(i,e){function t(){let B=!1;const he=new Bt;let oe=null;const Re=new Bt(0,0,0,0);return{setMask:function(Se){oe!==Se&&!B&&(i.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){B=Se},setClear:function(Se,Ce,Ze,ut,Me){Me===!0&&(Se*=ut,Ce*=ut,Ze*=ut),he.set(Se,Ce,Ze,ut),Re.equals(he)===!1&&(i.clearColor(Se,Ce,Ze,ut),Re.copy(he))},reset:function(){B=!1,oe=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,oe=null,Re=null,Se=null;return{setReversed:function(Ce){if(he!==Ce){const Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),he=Ce;const ut=Se;Se=null,this.setClear(ut)}},getReversed:function(){return he},setTest:function(Ce){Ce?Ae(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!B&&(i.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(he&&(Ce=Fm[Ce]),Re!==Ce){switch(Ce){case Dl:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Ul:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ce}},setLocked:function(Ce){B=Ce},setClear:function(Ce){Se!==Ce&&(Se=Ce,he&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){B=!1,oe=null,Re=null,Se=null,he=!1}}}function s(){let B=!1,he=null,oe=null,Re=null,Se=null,Ce=null,Ze=null,ut=null,Me=null;return{setTest:function(Qe){B||(Qe?Ae(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!B&&(i.stencilMask(Qe),he=Qe)},setFunc:function(Qe,pt,Ue){(oe!==Qe||Re!==pt||Se!==Ue)&&(i.stencilFunc(Qe,pt,Ue),oe=Qe,Re=pt,Se=Ue)},setOp:function(Qe,pt,Ue){(Ce!==Qe||Ze!==pt||ut!==Ue)&&(i.stencilOp(Qe,pt,Ue),Ce=Qe,Ze=pt,ut=Ue)},setLocked:function(Qe){B=Qe},setClear:function(Qe){Me!==Qe&&(i.clearStencil(Qe),Me=Qe)},reset:function(){B=!1,he=null,oe=null,Re=null,Se=null,Ce=null,Ze=null,ut=null,Me=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let d={},h={},f={},p=new WeakMap,g=[],M=null,m=!1,_=null,b=null,L=null,S=null,C=null,E=null,v=null,w=new st(0,0,0),k=0,U=!1,H=null,V=null,te=null,O=null,ae=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,me=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=me>=1):K.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=me>=2);let re=null,le={};const we=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),ne=new Bt().fromArray(we),Le=new Bt().fromArray($e);function Ie(B,he,oe,Re){const Se=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(B,Ce),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<oe;Ze++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(he+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ce}const Ve={};Ve[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc($r),jt(!1),bt(zu),Ae(i.CULL_FACE),At(Js);function Ae(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function tt(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Dt(B,he){return f[B]!==he?(i.bindFramebuffer(B,he),f[B]=he,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ye(B,he){let oe=g,Re=!1;if(B){oe=p.get(he),oe===void 0&&(oe=[],p.set(he,oe));const Se=B.textures;if(oe.length!==Se.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ze=Se.length;Ce<Ze;Ce++)oe[Ce]=i.COLOR_ATTACHMENT0+Ce;oe.length=Se.length,Re=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(oe)}function ft(B){return M!==B?(i.useProgram(B),M=B,!0):!1}const nt={[qs]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[nm]:i.FUNC_REVERSE_SUBTRACT};nt[im]=i.MIN,nt[sm]=i.MAX;const Je={[rm]:i.ZERO,[am]:i.ONE,[om]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[fm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[cm]:i.DST_ALPHA,[lm]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[um]:i.ONE_MINUS_DST_ALPHA,[pm]:i.CONSTANT_COLOR,[mm]:i.ONE_MINUS_CONSTANT_COLOR,[gm]:i.CONSTANT_ALPHA,[_m]:i.ONE_MINUS_CONSTANT_ALPHA};function At(B,he,oe,Re,Se,Ce,Ze,ut,Me,Qe){if(B===Js){m===!0&&(tt(i.BLEND),m=!1);return}if(m===!1&&(Ae(i.BLEND),m=!0),B!==em){if(B!==_||Qe!==U){if((b!==qs||C!==qs)&&(i.blendEquation(i.FUNC_ADD),b=qs,C=qs),Qe)switch(B){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.ONE,i.ONE);break;case Hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",B);break}else switch(B){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",B);break}L=null,S=null,E=null,v=null,w.set(0,0,0),k=0,_=B,U=Qe}return}Se=Se||he,Ce=Ce||oe,Ze=Ze||Re,(he!==b||Se!==C)&&(i.blendEquationSeparate(nt[he],nt[Se]),b=he,C=Se),(oe!==L||Re!==S||Ce!==E||Ze!==v)&&(i.blendFuncSeparate(Je[oe],Je[Re],Je[Ce],Je[Ze]),L=oe,S=Re,E=Ce,v=Ze),(ut.equals(w)===!1||Me!==k)&&(i.blendColor(ut.r,ut.g,ut.b,Me),w.copy(ut),k=Me),_=B,U=!1}function Gt(B,he){B.side===bi?tt(i.CULL_FACE):Ae(i.CULL_FACE);let oe=B.side===zn;he&&(oe=!oe),jt(oe),B.blending===Fr&&B.transparent===!1?At(Js):At(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Vt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(B){H!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),H=B)}function bt(B){B!==Zp?(Ae(i.CULL_FACE),B!==V&&(B===zu?i.cullFace(i.BACK):B===jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),V=B}function Qt(B){B!==te&&(j&&i.lineWidth(B),te=B)}function Vt(B,he,oe){B?(Ae(i.POLYGON_OFFSET_FILL),(O!==he||ae!==oe)&&(O=he,ae=oe,a.getReversed()&&(he=-he,oe=-oe),i.polygonOffset(he,oe))):tt(i.POLYGON_OFFSET_FILL)}function On(B){B?Ae(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Nn(B){B===void 0&&(B=i.TEXTURE0+G-1),re!==B&&(i.activeTexture(B),re=B)}function rn(B,he,oe){oe===void 0&&(re===null?oe=i.TEXTURE0+G-1:oe=re);let Re=le[oe];Re===void 0&&(Re={type:void 0,texture:void 0},le[oe]=Re),(Re.type!==B||Re.texture!==he)&&(re!==oe&&(i.activeTexture(oe),re=oe),i.bindTexture(B,he||Ve[B]),Re.type=B,Re.texture=he)}function W(){const B=le[re];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function yn(){try{i.compressedTexImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function vt(){try{i.texSubImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function rt(){try{i.texStorage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function F(){try{i.texStorage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function Z(){try{i.texImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function ye(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function _e(B,he){h[B]!==he&&(i.pixelStorei(B,he),h[B]=he)}function Ee(B){ne.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ne.copy(B))}function Ne(B){Le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Le.copy(B))}function de(B,he){let oe=l.get(he);oe===void 0&&(oe=new WeakMap,l.set(he,oe));let Re=oe.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(he,B.name),i.uniformBlockBinding(he,Re,Re),oe.set(B,Re))}function pe(B,he,oe){const Se=l.get(he).get(B);c[Se]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,oe),c[Se]=oe)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},re=null,le={},f={},c={},p=new WeakMap,g=[],M=null,m=!1,_=null,b=null,L=null,S=null,C=null,E=null,v=null,w=new st(0,0,0),k=0,U=!1,H=null,V=null,te=null,O=null,ae=null,ne.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:tt,bindFramebuffer:Dt,drawBuffers:Ye,useProgram:ft,setBlending:At,setMaterial:Gt,setFlipSided:jt,setCullFace:bt,setLineWidth:Qt,setPolygonOffset:Vt,setScissorTest:On,activeTexture:Nn,bindTexture:rn,unbindTexture:W,compressedTexImage2D:yn,compressedTexImage3D:zt,texImage2D:T,texImage3D:Z,pixelStorei:_e,getParameter:ye,updateUBOMapping:de,uniformBlockBinding:pe,texStorage2D:rt,texStorage3D:F,texSubImage2D:vt,texSubImage3D:Oe,compressedTexSubImage2D:Kt,compressedTexSubImage3D:et,scissor:Ee,viewport:Ne,reset:Te}}function DM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,d=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(F=>g.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,T){return m?new OffscreenCanvas(F,T):Xr("canvas")}function b(F,T,Z){let ye=1;const _e=rt(F);if((_e.width>Z||_e.height>Z)&&(ye=Z/Math.max(_e.width,_e.height)),ye<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ee=Math.floor(ye*_e.width),Ne=Math.floor(ye*_e.height);f===void 0&&(f=_(Ee,Ne));const de=T?_(Ee,Ne):f;return de.width=Ee,de.height=Ne,de.getContext("2d").drawImage(F,0,0,Ee,Ne),Ke("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ee+"x"+Ne+")."),de}else return"data"in F&&Ke("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),F;return F}function L(F){return F.generateMipmaps}function S(F){i.generateMipmap(F)}function C(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,T,Z,ye,_e,Ee=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ne;ye&&(Ne=e.get("EXT_texture_norm16"),Ne||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===i.RED&&(Z===i.FLOAT&&(de=i.R32F),Z===i.HALF_FLOAT&&(de=i.R16F),Z===i.UNSIGNED_BYTE&&(de=i.R8),Z===i.UNSIGNED_SHORT&&Ne&&(de=Ne.R16_EXT),Z===i.SHORT&&Ne&&(de=Ne.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(de=i.R8UI),Z===i.UNSIGNED_SHORT&&(de=i.R16UI),Z===i.UNSIGNED_INT&&(de=i.R32UI),Z===i.BYTE&&(de=i.R8I),Z===i.SHORT&&(de=i.R16I),Z===i.INT&&(de=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(de=i.RG32F),Z===i.HALF_FLOAT&&(de=i.RG16F),Z===i.UNSIGNED_BYTE&&(de=i.RG8),Z===i.UNSIGNED_SHORT&&Ne&&(de=Ne.RG16_EXT),Z===i.SHORT&&Ne&&(de=Ne.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(de=i.RG8UI),Z===i.UNSIGNED_SHORT&&(de=i.RG16UI),Z===i.UNSIGNED_INT&&(de=i.RG32UI),Z===i.BYTE&&(de=i.RG8I),Z===i.SHORT&&(de=i.RG16I),Z===i.INT&&(de=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(de=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(de=i.RGB16UI),Z===i.UNSIGNED_INT&&(de=i.RGB32UI),Z===i.BYTE&&(de=i.RGB8I),Z===i.SHORT&&(de=i.RGB16I),Z===i.INT&&(de=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),Z===i.UNSIGNED_INT&&(de=i.RGBA32UI),Z===i.BYTE&&(de=i.RGBA8I),Z===i.SHORT&&(de=i.RGBA16I),Z===i.INT&&(de=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ne&&(de=Ne.RGB16_EXT),Z===i.SHORT&&Ne&&(de=Ne.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),T===i.RGBA){const pe=Ee?po:St.getTransfer(_e);Z===i.FLOAT&&(de=i.RGBA32F),Z===i.HALF_FLOAT&&(de=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(de=pe===Ft?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ne&&(de=Ne.RGBA16_EXT),Z===i.SHORT&&Ne&&(de=Ne.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(F,T){let Z;return F?T===null||T===wi||T===sr?Z=i.DEPTH24_STENCIL8:T===ei?Z=i.DEPTH32F_STENCIL8:T===Gr&&(Z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===sr?Z=i.DEPTH_COMPONENT24:T===ei?Z=i.DEPTH_COMPONENT32F:T===Gr&&(Z=i.DEPTH_COMPONENT16),Z}function w(F,T){return L(F)===!0||F.isFramebufferTexture&&F.minFilter!==mn&&F.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function k(F){const T=new WeakRef(F);n.get(F).__ref=T,g.add(T),M.register(F,T,T)}function U(F){const T=n.get(F).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function H(F){te(F.target)}function V(F){O(F.target)}function te(F){F.removeEventListener("dispose",H),U(F),G(F),F.isVideoTexture&&d.delete(F),F.isHTMLTexture&&h.delete(F)}function O(F){F.removeEventListener("dispose",V),U(F),me(F)}function ae(){for(const F of g){const T=F.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):te(T))}g.clear(),h.clear()}function G(F){const T=n.get(F);if(T.__webglInit===void 0)return;const Z=F.source,ye=p.get(Z);if(ye){const _e=ye[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&j(F),Object.keys(ye).length===0&&p.delete(Z)}n.remove(F)}function j(F){const T=n.get(F);i.deleteTexture(T.__webglTexture);const Z=F.source,ye=p.get(Z);delete ye[T.__cacheKey],a.memory.textures--}function me(F){const T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=F.depthTexture;if(Z&&Z.renderTarget===F&&te(Z),F.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let Ee=0;Ee<T.__webglFramebuffer[_e].length;Ee++)i.deleteFramebuffer(T.__webglFramebuffer[_e][Ee]);else i.deleteFramebuffer(T.__webglFramebuffer[_e]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)i.deleteFramebuffer(T.__webglFramebuffer[_e]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)T.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[_e]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ye=F.textures;for(let _e=0,Ee=ye.length;_e<Ee;_e++){const Ne=n.get(ye[_e]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(ye[_e])}n.remove(F)}let K=0;function re(){K=0}function le(){return K}function we(F){K=F}function $e(){const F=K;return F>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,F}function ne(F){const T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function Le(F,T){const Z=n.get(F);if(F.isVideoTexture&&Kt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){const ye=F.image;if(ye===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(Z,F,T);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function Ie(F,T){const Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Gt(Z,F,T);return}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function Ve(F,T){const Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Gt(Z,F,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function Ae(F,T){const Z=n.get(F);if(F.version>0&&Z.__version!==F.version){jt(Z,F,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const tt={[ir]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Dt={[mn]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Ye={[wm]:i.NEVER,[Qh]:i.ALWAYS,[Am]:i.LESS,[Zh]:i.LEQUAL,[Rm]:i.EQUAL,[jh]:i.GEQUAL,[Cm]:i.GREATER,[Lm]:i.NOTEQUAL};function ft(F,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wn||T.magFilter===eo||T.magFilter===Lr||T.magFilter===Ti||T.minFilter===wn||T.minFilter===eo||T.minFilter===Lr||T.minFilter===Ti)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,tt[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,tt[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,tt[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Dt[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Dt[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==Lr&&T.minFilter!==Ti||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function nt(F,T){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",H),k(T));const ye=T.source;let _e=p.get(ye);_e===void 0&&(_e={},p.set(ye,_e));const Ee=ne(T);if(Ee!==F.__cacheKey){_e[Ee]===void 0&&(_e[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),_e[Ee].usedTimes++;const Ne=_e[F.__cacheKey];Ne!==void 0&&(_e[F.__cacheKey].usedTimes--,Ne.usedTimes===0&&j(T)),F.__cacheKey=Ee,F.__webglTexture=_e[Ee].texture}return Z}function Je(F,T,Z){return Math.floor(Math.floor(F/Z)/T)}function At(F,T,Z,ye){const Ee=F.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,ye,T.data);else{Ee.sort((B,he)=>B.start-he.start);let Ne=0;for(let B=1;B<Ee.length;B++){const he=Ee[Ne],oe=Ee[B],Re=he.start+he.count,Se=Je(oe.start,T.width,4),Ce=Je(he.start,T.width,4);oe.start<=Re+1&&Se===Ce&&Je(oe.start+oe.count-1,T.width,4)===Se?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++Ne,Ee[Ne]=oe)}Ee.length=Ne+1;const de=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,he=Ee.length;B<he;B++){const oe=Ee[B],Re=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),Ce=Re%T.width,Ze=Math.floor(Re/T.width),ut=Se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ze,ut,Me,Z,ye,T.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Gt(F,T,Z){let ye=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=i.TEXTURE_3D);const _e=nt(F,T),Ee=T.source;t.bindTexture(ye,F.__webglTexture,i.TEXTURE0+Z);const Ne=n.get(Ee);if(Ee.version!==Ne.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Me=St.getPrimaries(St.workingColorSpace),Qe=T.colorSpace===as?null:St.getPrimaries(T.colorSpace),pt=T.colorSpace===as||Me===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=b(T.image,!1,s.maxTextureSize);pe=et(T,pe);const Te=r.convert(T.format,T.colorSpace),B=r.convert(T.type);let he=E(T.internalFormat,Te,B,T.normalized,T.colorSpace,T.isVideoTexture);ft(ye,T);let oe;const Re=T.mipmaps,Se=T.isVideoTexture!==!0,Ce=Ne.__version===void 0||_e===!0,Ze=Ee.dataReady,ut=w(T,pe);if(T.isDepthTexture)he=v(T.format===os,T.type),Ce&&(Se?t.texStorage2D(i.TEXTURE_2D,1,he,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,he,pe.width,pe.height,0,Te,B,null));else if(T.isDataTexture)if(Re.length>0){Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,ut,he,Re[0].width,Re[0].height);for(let Me=0,Qe=Re.length;Me<Qe;Me++)oe=Re[Me],Se?Ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Te,B,oe.data):t.texImage2D(i.TEXTURE_2D,Me,he,oe.width,oe.height,0,Te,B,oe.data);T.generateMipmaps=!1}else Se?(Ce&&t.texStorage2D(i.TEXTURE_2D,ut,he,pe.width,pe.height),Ze&&At(T,pe,Te,B)):t.texImage2D(i.TEXTURE_2D,0,he,pe.width,pe.height,0,Te,B,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,he,Re[0].width,Re[0].height,pe.depth);for(let Me=0,Qe=Re.length;Me<Qe;Me++)if(oe=Re[Me],T.format!==oi)if(Te!==null)if(Se){if(Ze)if(T.layerUpdates.size>0){const pt=Xd(oe.width,oe.height,T.format,T.type);for(const Ue of T.layerUpdates){const Tt=oe.data.subarray(Ue*pt/oe.data.BYTES_PER_ELEMENT,(Ue+1)*pt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ue,oe.width,oe.height,1,Te,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,pe.depth,Te,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,he,oe.width,oe.height,pe.depth,0,oe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,pe.depth,Te,B,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,he,oe.width,oe.height,pe.depth,0,Te,B,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,ut,he,Re[0].width,Re[0].height);for(let Me=0,Qe=Re.length;Me<Qe;Me++)oe=Re[Me],T.format!==oi?Te!==null?Se?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Te,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,he,oe.width,oe.height,0,oe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Te,B,oe.data):t.texImage2D(i.TEXTURE_2D,Me,he,oe.width,oe.height,0,Te,B,oe.data)}else if(T.isDataArrayTexture)if(Se){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,he,pe.width,pe.height,pe.depth),Ze)if(T.layerUpdates.size>0){const Me=Xd(pe.width,pe.height,T.format,T.type);for(const Qe of T.layerUpdates){const pt=pe.data.subarray(Qe*Me/pe.data.BYTES_PER_ELEMENT,(Qe+1)*Me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,pe.width,pe.height,1,Te,B,pt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,B,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,pe.width,pe.height,pe.depth,0,Te,B,pe.data);else if(T.isData3DTexture)Se?(Ce&&t.texStorage3D(i.TEXTURE_3D,ut,he,pe.width,pe.height,pe.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,B,pe.data)):t.texImage3D(i.TEXTURE_3D,0,he,pe.width,pe.height,pe.depth,0,Te,B,pe.data);else if(T.isFramebufferTexture){if(Ce)if(Se)t.texStorage2D(i.TEXTURE_2D,ut,he,pe.width,pe.height);else{let Me=pe.width,Qe=pe.height;for(let pt=0;pt<ut;pt++)t.texImage2D(i.TEXTURE_2D,pt,he,Me,Qe,0,Te,B,null),Me>>=1,Qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),pe.parentNode!==Me){Me.appendChild(pe),h.add(T),Me.onpaint=Qe=>{const pt=Qe.changedElements;for(const Ue of h)pt.includes(Ue.image)&&(Ue.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pe);else{const pt=i.RGBA,Ue=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,Ue,Tt,pe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Ce){const Me=rt(Re[0]);t.texStorage2D(i.TEXTURE_2D,ut,he,Me.width,Me.height)}for(let Me=0,Qe=Re.length;Me<Qe;Me++)oe=Re[Me],Se?Ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Te,B,oe):t.texImage2D(i.TEXTURE_2D,Me,he,Te,B,oe);T.generateMipmaps=!1}else if(Se){if(Ce){const Me=rt(pe);t.texStorage2D(i.TEXTURE_2D,ut,he,Me.width,Me.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,B,pe)}else t.texImage2D(i.TEXTURE_2D,0,he,Te,B,pe);L(T)&&T.mipmapsAutoUpdate===!0&&S(ye),Ne.__version=Ee.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function jt(F,T,Z){if(T.image.length!==6)return;const ye=nt(F,T),_e=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);const Ee=n.get(_e);if(_e.version!==Ee.__version||ye===!0){t.activeTexture(i.TEXTURE0+Z);const Ne=St.getPrimaries(St.workingColorSpace),de=T.colorSpace===as?null:St.getPrimaries(T.colorSpace),pe=T.colorSpace===as||Ne===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Te=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,he=[];for(let Ue=0;Ue<6;Ue++)!Te&&!B?he[Ue]=b(T.image[Ue],!0,s.maxCubemapSize):he[Ue]=B?T.image[Ue].image:T.image[Ue],he[Ue]=et(T,he[Ue]);const oe=he[0],Re=r.convert(T.format,T.colorSpace),Se=r.convert(T.type);let Ce=E(T.internalFormat,Re,Se,T.normalized,T.colorSpace);const Ze=T.isVideoTexture!==!0,ut=Ee.__version===void 0||ye===!0,Me=_e.dataReady;let Qe=w(T,oe);ft(i.TEXTURE_CUBE_MAP,T);let pt;if(T.isDepthTexture){if(Ce=v(T.format===os,T.type),ut)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,oe.width,oe.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ce,oe.width,oe.height,0,Re,Se,null)}else if(Te){Ze&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ce,oe.width,oe.height);for(let Ue=0;Ue<6;Ue++){pt=he[Ue].mipmaps;for(let Tt=0;Tt<pt.length;Tt++){const Lt=pt[Tt];T.format!==oi?Re!==null?Ze?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt,0,0,Lt.width,Lt.height,Re,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt,Ce,Lt.width,Lt.height,0,Lt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt,0,0,Lt.width,Lt.height,Re,Se,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt,Ce,Lt.width,Lt.height,0,Re,Se,Lt.data)}}}else{if(pt=T.mipmaps,Ze&&ut){pt.length>0&&Qe++;const Ue=rt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ce,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(B){Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,he[Ue].width,he[Ue].height,Re,Se,he[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ce,he[Ue].width,he[Ue].height,0,Re,Se,he[Ue].data);for(let Tt=0;Tt<pt.length;Tt++){const gi=pt[Tt].image[Ue].image;Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt+1,0,0,gi.width,gi.height,Re,Se,gi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt+1,Ce,gi.width,gi.height,0,Re,Se,gi.data)}}else{Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Re,Se,he[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ce,Re,Se,he[Ue]);for(let Tt=0;Tt<pt.length;Tt++){const Lt=pt[Tt];Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt+1,0,0,Re,Se,Lt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Tt+1,Ce,Re,Se,Lt.image[Ue])}}}L(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ee.__version=_e.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function bt(F,T,Z,ye,_e,Ee){const Ne=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),pe=E(Z.internalFormat,Ne,de,Z.normalized,Z.colorSpace),Te=n.get(T),B=n.get(Z);if(B.__renderTarget=T,!Te.__hasExternalTextures){const he=Math.max(1,T.width>>Ee),oe=Math.max(1,T.height>>Ee);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Ee,pe,he,oe,T.depth,0,Ne,de,null):t.texImage2D(_e,Ee,pe,he,oe,0,Ne,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,_e,B.__webglTexture,0,vt(T)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,_e,B.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(F,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){const ye=T.depthTexture,_e=ye&&ye.isDepthTexture?ye.type:null,Ee=v(T.stencilBuffer,_e),Ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(T),Ee,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(T),Ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,F)}else{const ye=T.textures;for(let _e=0;_e<ye.length;_e++){const Ee=ye[_e],Ne=r.convert(Ee.format,Ee.colorSpace),de=r.convert(Ee.type),pe=E(Ee.internalFormat,Ne,de,Ee.normalized,Ee.colorSpace);Oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(T),pe,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(F,T,Z){const ye=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=n.get(T.depthTexture);_e.__renderTarget=T;const Ee=ye?T.depthTexture.image[0]:T.depthTexture.image;(!_e.__webglTexture||Ee.width!==T.width||Ee.height!==T.height)&&(Ee.width=T.width,Ee.height=T.height,T.depthTexture.needsUpdate=!0),ye?Ae(T.depthTexture,0):Le(T.depthTexture,0);const Ne=_e.__webglTexture,de=vt(T),pe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Te=T.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)Oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,pe,Ne,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Te,pe,Ne,0);else if(T.depthTexture.format===os)Oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,pe,Ne,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Te,pe,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(F){const T=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){const ye=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){const _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",_e)};ye.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=ye}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let ye=0;ye<6;ye++)Vt(T.__webglFramebuffer[ye],F,ye);else F.texture.mipmaps.length>0?Vt(T.__webglFramebuffer[0],F,0):Vt(T.__webglFramebuffer,F,0);else if(Z){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=i.createRenderbuffer(),Qt(T.__webglDepthbuffer[ye],F,!1);else{const _e=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ee)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qt(T.__webglDepthbuffer,F,!1);else{const _e=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(F,T,Z){const ye=n.get(F);T!==void 0&&bt(ye.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&On(F)}function rn(F){const T=F.texture,Z=n.get(F),ye=n.get(T);F.addEventListener("dispose",V),k(F);const _e=F.textures,Ee=F.isWebGLCubeRenderTarget===!0,Ne=_e.length>1;if(Ne||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=T.version,a.memory.textures++),Ee){Z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){Z.__webglFramebuffer[de]=[];for(let pe=0;pe<T.mipmaps.length;pe++)Z.__webglFramebuffer[de][pe]=i.createFramebuffer()}else Z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)Z.__webglFramebuffer[de]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let de=0,pe=_e.length;de<pe;de++){const Te=n.get(_e[de]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Oe(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let de=0;de<_e.length;de++){const pe=_e[de];Z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[de]);const Te=r.convert(pe.format,pe.colorSpace),B=r.convert(pe.type),he=E(pe.internalFormat,Te,B,pe.normalized,pe.colorSpace,F.isXRRenderTarget===!0),oe=vt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,he,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),ft(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)bt(Z.__webglFramebuffer[de][pe],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else bt(Z.__webglFramebuffer[de],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);L(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let de=0,pe=_e.length;de<pe;de++){const Te=_e[de],B=n.get(Te);let he=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,B.__webglTexture),ft(he,Te),bt(Z.__webglFramebuffer,F,Te,i.COLOR_ATTACHMENT0+de,he,0),L(Te)&&S(he)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ye.__webglTexture),ft(de,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)bt(Z.__webglFramebuffer[pe],F,T,i.COLOR_ATTACHMENT0,de,pe);else bt(Z.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,de,0);L(T)?S(de):T.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&On(F)}function W(F){const T=F.textures;for(let Z=0,ye=T.length;Z<ye;Z++){const _e=T[Z];if(L(_e)&&_e.mipmapsAutoUpdate===!0){const Ee=C(F),Ne=n.get(_e).__webglTexture;t.bindTexture(Ee,Ne),S(Ee),t.unbindTexture()}}}const yn=[];function zt(F){if(F.samples>0){if(Oe(F)===!1){const T=F.textures,Z=F.width,ye=F.height;let _e=i.COLOR_BUFFER_BIT;const Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(F),de=T.length>1;if(de)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Te]);const B=n.get(T[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Z,ye,0,0,Z,ye,_e,i.NEAREST),c===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+Te),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&yn.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Te]);const B=n.get(T[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function vt(F){return Math.min(s.maxSamples,F.samples)}function Oe(F){const T=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Kt(F){const T=a.render.frame;d.get(F)!==T&&(d.set(F,T),F.update())}function et(F,T){const Z=F.colorSpace,ye=F.format,_e=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Xn&&Z!==as&&(St.getTransfer(Z)===Ft?(ye!==oi||_e!==qn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",Z)),T}function rt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=$e,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=we,this.setTexture2D=Le,this.setTexture2DArray=Ie,this.setTexture3D=Ve,this.setTextureCube=Ae,this.rebindTextures=Nn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Oe,this.dispose=ae}function FM(i,e){function t(n,s=as){let r;const a=St.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===oi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===so)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Hl||n===Gl||n===Vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===ql||n===Xl||n===Kl||n===Yl||n===uo||n===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===ql)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===hc||n===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===ho||n===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`;class kM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ms({vertexShader:UM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new di(new Eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BM extends us{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,f=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",m=new kM,_={},b=t.getContextAttributes();let L=null,S=null;const C=[],E=[],v=new Ge;let w=null,k=null;const U=new Wn;U.viewport=new Bt;const H=new Wn;H.viewport=new Bt;const V=[U,H],te=new zg;let O=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Le=C[ne];return Le===void 0&&(Le=new Zo,C[ne]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ne){let Le=C[ne];return Le===void 0&&(Le=new Zo,C[ne]=Le),Le.getGripSpace()},this.getHand=function(ne){let Le=C[ne];return Le===void 0&&(Le=new Zo,C[ne]=Le),Le.getHandSpace()};function G(ne){const Le=E.indexOf(ne.inputSource);if(Le===-1)return;const Ie=C[Le];Ie!==void 0&&(Ie.update(ne.inputSource,ne.frame,l||a),Ie.dispatchEvent({type:ne.type,data:ne.inputSource}))}function j(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",me);for(let ne=0;ne<C.length;ne++){const Le=E[ne];Le!==null&&(E[ne]=null,C[ne].disconnect(Le))}O=null,ae=null,m.reset();for(const ne in _)delete _[ne];if(e.setRenderTarget(L),p=null,f=null,h=null,s=null,S=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),k!==null){const ne=k.camera;ne.fov=k.fov,ne.zoom=k.zoom,ne.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",j),s.addEventListener("inputsourceschange",me),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ve=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=b.stencil?os:cs,Ve=b.stencil?sr:wi);const tt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ci(f.textureWidth,f.textureHeight,{format:oi,type:qn,depthTexture:new ar(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ci(p.framebufferWidth,p.framebufferHeight,{format:oi,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function me(ne){for(let Le=0;Le<ne.removed.length;Le++){const Ie=ne.removed[Le],Ve=E.indexOf(Ie);Ve>=0&&(E[Ve]=null,C[Ve].disconnect(Ie))}for(let Le=0;Le<ne.added.length;Le++){const Ie=ne.added[Le];let Ve=E.indexOf(Ie);if(Ve===-1){for(let tt=0;tt<C.length;tt++)if(tt>=E.length){E.push(Ie),Ve=tt;break}else if(E[tt]===null){E[tt]=Ie,Ve=tt;break}if(Ve===-1)break}const Ae=C[Ve];Ae&&Ae.connect(Ie)}}function K(ne,Le){Le===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Le.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Le=ne.near,Ie=ne.far;m.texture!==null&&(m.depthNear>0&&(Le=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),te.near=H.near=U.near=Le,te.far=H.far=U.far=Ie,(O!==te.near||ae!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),O=te.near,ae=te.far),te.layers.mask=ne.layers.mask|6,U.layers.mask=te.layers.mask&-5,H.layers.mask=te.layers.mask&-3;const Ve=ne.parent,Ae=te.cameras;K(te,Ve);for(let tt=0;tt<Ae.length;tt++)K(Ae[tt],Ve);te.projectionMatrix.copy(U.projectionMatrix),te.projectionMatrixInverse.copy(U.projectionMatrixInverse),k===null&&ne.isPerspectiveCamera&&(k={camera:ne,fov:ne.fov,zoom:ne.zoom}),re(ne,te,Ve)};function re(ne,Le,Ie){Ie===null?ne.matrix.copy(Le.matrixWorld):(ne.matrix.copy(Ie.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Le.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Le.projectionMatrix),ne.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=rr*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(te)},this.getCameraTexture=function(ne){return _[ne]};let le=null;function we(ne,Le){if(d=Le.getViewerPose(l||a),g=Le,d!==null){const Ie=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ve=!1;Ie.length!==te.cameras.length&&(te.cameras.length=0,Ve=!0);for(let Ye=0;Ye<Ie.length;Ye++){const ft=Ie[Ye];let nt=null;if(p!==null)nt=p.getViewport(ft);else{const At=h.getViewSubImage(f,ft);nt=At.viewport,Ye===0&&(e.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(S))}let Je=V[Ye];Je===void 0&&(Je=new Wn,Je.layers.enable(Ye),Je.viewport=new Bt,V[Ye]=Je),Je.matrix.fromArray(ft.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ft.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(nt.x,nt.y,nt.width,nt.height),Ye===0&&(te.matrix.copy(Je.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),Ve===!0&&te.cameras.push(Je)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const Ye=h.getDepthInformation(Ie[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(Ae&&Ae.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let Ye=0;Ye<Ie.length;Ye++){const ft=Ie[Ye].camera;if(ft){let nt=_[ft];nt||(nt=new hf,_[ft]=nt);const Je=h.getCameraImage(ft);nt.sourceTexture=Je}}}}for(let Ie=0;Ie<C.length;Ie++){const Ve=E[Ie],Ae=C[Ie];Ve!==null&&Ae!==void 0&&Ae.update(Ve,Le,l||a)}le&&le(ne,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),g=null}const $e=new If;$e.setAnimationLoop(we),this.setAnimationLoop=function(ne){le=ne},this.dispose=function(){}}}const zM=new gt,Hf=new ht;Hf.set(-1,0,0,0,1,0,0,0,1);function $M(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Af(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,b,L,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),h(m,_)):_.isMeshPhongMaterial?(r(m,_),d(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&p(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),M(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?c(m,_,b,L):_.isSpriteMaterial?l(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===zn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===zn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const b=e.get(_),L=b.envMap,S=b.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(S)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hf),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function c(m,_,b,L){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*b,m.scale.value=L*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function l(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function d(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,b){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function M(m,_){const b=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,e,t,n){let s={},r={};function a(b,L){const S=L.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,L){let S=s[b.id];S===void 0&&(g(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",m));const C=L.program;n.updateUBOMapping(b,C);const E=e.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){const L=i.createBuffer(),S=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function l(b){const L=s[b.id],S=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let E=0,v=S.length;E<v;E++){const w=S[E];if(Array.isArray(w))for(let k=0,U=w.length;k<U;k++)d(w[k],E,k,C);else d(w,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,L,S,C){if(f(b,L,S,C)===!0){const E=b.__offset,v=b.value;if(Array.isArray(v)){let w=0;for(let k=0;k<v.length;k++){const U=v[k],H=M(U,!0);h(U,b.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function h(b,L,S){typeof b=="number"||typeof b=="boolean"?L[S]=b:b.isMatrix3?(L[S]=b.elements[0],L[S+1]=b.elements[1],L[S+2]=b.elements[2],L[S+3]=0,L[S+4]=b.elements[3],L[S+5]=b.elements[4],L[S+6]=b.elements[5],L[S+7]=0,L[S+8]=b.elements[6],L[S+9]=b.elements[7],L[S+10]=b.elements[8],L[S+11]=0):ArrayBuffer.isView(b)?L.set(b.subarray(0,L.length-S),S):b.toArray(L,S)}function f(b,L,S,C){const E=b.value,v=L+"_"+S;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);const w=C[v];let k=!1;for(let U=0;U<E.length;U++)p(E[U],w,U)===!0&&(k=!0);return k}return p(E,C,v)}function p(b,L,S){if(L[S]===void 0)return typeof b=="number"||typeof b=="boolean"?L[S]=b:ArrayBuffer.isView(b)?L[S]=b.slice():L[S]=b.clone(),!0;{const C=L[S];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return L[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function g(b){const L=b.uniforms;let S=0;const C=16;for(let v=0,w=L.length;v<w;v++){const k=Array.isArray(L[v])?L[v]:[L[v]];for(let U=0,H=k.length;U<H;U++){const V=k[U],te=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(L[v])||Array.isArray(V.value);let ae=S;for(let j=0,me=te.length;j<me;j++){const K=te[j],re=M(K,O),le=S%C,we=le%re.boundary,$e=le+we;S+=we,$e!==0&&C-$e<re.storage&&(S+=C-$e),j===0&&(ae=S),S+=re.storage}const G=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new G((S-ae)/Float32Array.BYTES_PER_ELEMENT),V.__offset=ae}}const E=S%C;return E>0&&(S+=C-E),b.__size=S,b.__cache={},this}function M(b,L){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),L===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){const L=b.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function _(){for(const b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:_}}const GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function VM(){return xi===null&&(xi=new Wc(GM,16,16,vs,Ai),xi.name="DFG_LUT",xi.minFilter=wn,xi.magFilter=wn,xi.wrapS=Ei,xi.wrapT=Ei,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class Bb{constructor(e={}){const{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const M=p,m=new Set([Oc,Uc,Fc]),_=new Set([qn,wi,Gr,sr,Ic,Nc]),b=new Uint32Array(4),L=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let C=null,E=null;const v=[],w=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let H=!1,V=null,te=null,O=null,ae=null;this._outputColorSpace=Tn;let G=0,j=0,me=null,K=-1,re=null;const le=new Bt,we=new Bt;let $e=null;const ne=new st(0);let Le=0,Ie=t.width,Ve=t.height,Ae=1,tt=null,Dt=null;const Ye=new Bt(0,0,Ie,Ve),ft=new Bt(0,0,Ie,Ve);let nt=!1;const Je=new Kr,At=new Xc;let Gt=!1,jt=!1;const bt=new gt,Qt=new $,Vt=new Bt,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nn=!1;function rn(){return me===null?Ae:1}let W=n;function yn(A,z){return t.getContext(A,z)}let zt,vt,Oe,Kt,et,rt,F,T,Z,ye,_e,Ee,Ne,de,pe,Te,B,he,oe,Re,Se,Ce,Ze;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cc}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){const z="webgl2";if(W=yn(z,A),W===null)throw yn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(A){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ct("WebGLRenderer: "+A.message),A}function ut(){zt=new Kv(W),zt.init(),Se=new FM(W,zt),vt=new Ov(W,zt,e,Se),Oe=new NM(W,zt),vt.reversedDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),te=W.createFramebuffer(),O=W.createFramebuffer(),ae=W.createFramebuffer(),Kt=new Zv(W),et=new vM,rt=new DM(W,zt,Oe,et,vt,Se,Kt),F=new Xv(U),T=new Qg(W),Ce=new Fv(W,T),Z=new Yv(W,T,Kt,Ce),ye=new Qv(W,Z,T,Ce,Kt),he=new jv(W,vt,rt),pe=new kv(et),_e=new xM(U,F,zt,vt,Ce,pe),Ee=new $M(U,et),Ne=new MM,de=new AM(zt),B=new Dv(U,F,Oe,ye,g,c),Te=new IM(U,ye,vt),Ze=new HM(W,Kt,vt,Oe),oe=new Uv(W,zt,Kt),Re=new Jv(W,zt,Kt),Kt.programs=_e.programs,U.capabilities=vt,U.extensions=zt,U.properties=et,U.renderLists=Ne,U.shadowMap=Te,U.state=Oe,U.info=Kt}M!==qn&&(k=new ty(M,t.width,t.height,o,s,r));const Me=new BM(U,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(Ie,Ve,!1))},this.getSize=function(A){return A.set(Ie,Ve)},this.setSize=function(A,z,se=!0){if(Me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=A,Ve=z,t.width=Math.floor(A*Ae),t.height=Math.floor(z*Ae),se===!0&&(t.style.width=A+"px",t.style.height=z+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Ie*Ae,Ve*Ae).floor()},this.setDrawingBufferSize=function(A,z,se){Ie=A,Ve=z,Ae=se,t.width=Math.floor(A*se),t.height=Math.floor(z*se),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(M===qn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(Ye)},this.setViewport=function(A,z,se,X){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,z,se,X),Oe.viewport(le.copy(Ye).multiplyScalar(rn()).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,z,se,X){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,se,X),Oe.scissor(we.copy(ft).multiplyScalar(rn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(A){Oe.setScissorTest(nt=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){Dt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,se=!0){let X=0;if(A){let Y=!1;if(me!==null){const Pe=me.texture.format;Y=m.has(Pe)}if(Y){const Pe=me.texture.type,He=_.has(Pe),De=B.getClearColor(),ke=B.getClearAlpha(),qe=De.r,ot=De.g,lt=De.b;He?(b[0]=qe,b[1]=ot,b[2]=lt,b[3]=ke,W.clearBufferuiv(W.COLOR,0,b)):(L[0]=qe,L[1]=ot,L[2]=lt,L[3]=ke,W.clearBufferiv(W.COLOR,0,L))}else X|=W.COLOR_BUFFER_BIT}z&&(X|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(X|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&W.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),B.dispose(),Ne.dispose(),de.dispose(),rt.dispose(),et.dispose(),F.dispose(),ye.dispose(),Z.dispose(),Ce.dispose(),Ze.dispose(),_e.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",pr),Me.removeEventListener("sessionend",Wi),ni.stop()};function Qe(A){A.preventDefault(),mo("WebGLRenderer: Context Lost."),H=!0}function pt(){mo("WebGLRenderer: Context Restored."),H=!1;const A=Kt.autoReset,z=Te.enabled,se=Te.autoUpdate,X=Te.needsUpdate,Y=Te.type;ut(),Kt.autoReset=A,Te.enabled=z,Te.autoUpdate=se,Te.needsUpdate=X,Te.type=Y}function Ue(A){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Tt(A){const z=A.target;z.removeEventListener("dispose",Tt),Lt(z)}function Lt(A){gi(A),et.remove(A)}function gi(A){const z=et.get(A).programs;z!==void 0&&(z.forEach(function(se){_e.releaseProgram(se)}),A.isShaderMaterial&&_e.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,se,X,Y,Pe){z===null&&(z=On);const He=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,De=bs(A,z,se,X,Y);Oe.setMaterial(X,He);let ke=se.index,qe=1;if(X.wireframe===!0){if(ke=Z.getWireframeAttribute(se),ke===void 0)return;qe=2}const ot=se.drawRange,lt=se.attributes.position;let ze=ot.start*qe,_t=(ot.start+ot.count)*qe;Pe!==null&&(ze=Math.max(ze,Pe.start*qe),_t=Math.min(_t,(Pe.start+Pe.count)*qe)),ke!==null?(ze=Math.max(ze,0),_t=Math.min(_t,ke.count)):lt!=null&&(ze=Math.max(ze,0),_t=Math.min(_t,lt.count));const $t=_t-ze;if($t<0||$t===1/0)return;Ce.setup(Y,X,De,se,ke);let Ot,Rt=oe;if(ke!==null&&(Ot=T.get(ke),Rt=Re,Rt.setIndex(Ot)),Y.isMesh)X.wireframe===!0?(Oe.setLineWidth(X.wireframeLinewidth*rn()),Rt.setMode(W.LINES)):Rt.setMode(W.TRIANGLES);else if(Y.isLine){let dn=X.linewidth;dn===void 0&&(dn=1),Oe.setLineWidth(dn*rn()),Y.isLineSegments?Rt.setMode(W.LINES):Y.isLineLoop?Rt.setMode(W.LINE_LOOP):Rt.setMode(W.LINE_STRIP)}else Y.isPoints?Rt.setMode(W.POINTS):Y.isSprite&&Rt.setMode(W.TRIANGLES);if(Y.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const dn=Y._multiDrawStarts,We=Y._multiDrawCounts,hn=Y._multiDrawCount,wt=ke?T.get(ke).bytesPerElement:1,Yn=et.get(X).currentProgram.getUniforms();for(let fn=0;fn<hn;fn++)Yn.setValue(W,"_gl_DrawID",fn),Rt.render(dn[fn]/wt,We[fn])}else if(Y.isInstancedMesh)Rt.renderInstances(ze,$t,Y.count);else if(se.isInstancedBufferGeometry){const dn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,We=Math.min(se.instanceCount,dn);Rt.renderInstances(ze,$t,We)}else Rt.render(ze,$t)};function mt(A,z,se,X){V!==null&&A.isNodeMaterial&&V.setObject(X,A),Gt===!0&&pe.setState(A,se,!1),A.transparent===!0&&A.side===bi&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,Xi(A,z,X),A.side=ls,A.needsUpdate=!0,Xi(A,z,X),A.side=bi):Xi(A,z,X)}this.compile=function(A,z,se=null){se===null&&(se=A),V!==null&&V.renderStart(A,z,se),E=de.get(se),E.init(z),w.push(E),se.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),A!==se&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),jt=this.localClippingEnabled,Gt=pe.init(this.clippingPlanes,jt),Gt===!0&&pe.setGlobalState(this.clippingPlanes,z),V!==null&&Te.render(E.state.shadowsArray,se,z);const X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){const De=Pe[He];mt(De,se,z,Y),X.add(De)}else mt(Pe,se,z,Y),X.add(Pe)}),E=w.pop(),V!==null&&V.renderEnd(),X},this.compileAsync=function(A,z,se=null){const X=this.compile(A,z,se);return new Promise(Y=>{function Pe(){if(X.forEach(function(He){const ke=et.get(He).currentProgram;(ke===void 0||ke.isReady())&&X.delete(He)}),X.size===0){Y(A);return}setTimeout(Pe,10)}zt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ds=null;function ra(A){ds&&ds(A)}function pr(){ni.stop()}function Wi(){ni.start()}const ni=new If;ni.setAnimationLoop(ra),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(A){ds=A,Me.setAnimationLoop(A),A===null?ni.stop():ni.start()},Me.addEventListener("sessionstart",pr),Me.addEventListener("sessionend",Wi),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(A,z);const se=Me.enabled===!0&&Me.isPresenting===!0,X=k!==null&&(me===null||se)&&k.begin(U,me);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(z),z=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,z,me),E=de.get(A,w.length),E.init(z),E.state.textureUnits=rt.getTextureUnits(),w.push(E),bt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?At.setFromArrayCamera(z):Je.setFromProjectionMatrix(bt,li,z.reversedDepth),jt=this.localClippingEnabled,Gt=pe.init(this.clippingPlanes,jt),C=Ne.get(A,v.length),C.init(),v.push(C),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){const He=U.xr.getDepthSensingMesh();He!==null&&Ss(He,z,-1/0,U.sortObjects)}Ss(A,z,0,U.sortObjects),C.finish(),V!==null&&V.updateLights(E.state.lightsArray),U.sortObjects===!0&&C.sort(tt,Dt),Nn=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Nn&&B.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&pe.beginShadows();const Y=E.state.shadowsArray;if(Te.render(Y,A,z),Gt===!0&&pe.endShadows(),(X&&k.hasRenderPass())===!1){const He=C.opaque,De=C.transmissive;if(E.setupLights(),z.isArrayCamera){const ke=z.cameras;if(De.length>0)for(let qe=0,ot=ke.length;qe<ot;qe++){const lt=ke[qe];aa(He,De,A,lt)}Nn&&B.render(A);for(let qe=0,ot=ke.length;qe<ot;qe++){const lt=ke[qe];an(C,A,lt,lt.viewport)}}else De.length>0&&aa(He,De,A,z),Nn&&B.render(A),an(C,A,z)}me!==null&&j===0&&(rt.updateMultisampleRenderTarget(me),rt.updateRenderTargetMipmap(me)),X&&k.end(U),A.isScene===!0&&A.onAfterRender(U,A,z),Ce.resetDefaultState(),K=-1,re=null,w.pop(),w.length>0?(E=w[w.length-1],rt.setTextureUnits(E.state.textureUnits),Gt===!0&&pe.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,V!==null&&V.renderEnd()};function Ss(A,z,se,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const He=z.isArrayCamera?At:Je;if(!A.frustumCulled||A.intersectsFrustum(He)){X&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);const De=ye.update(A),ke=A.material;ke.visible&&C.push(A,De,ke,se,Vt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){const He=z.isArrayCamera?At:Je;if(!A.frustumCulled||A.intersectsFrustum(He)){const De=ye.update(A),ke=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Vt.copy(De.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(ke)){const qe=De.groups;for(let ot=0,lt=qe.length;ot<lt;ot++){const ze=qe[ot],_t=ke[ze.materialIndex];_t&&_t.visible&&C.push(A,De,_t,se,Vt.z,ze,z)}}else ke.visible&&C.push(A,De,ke,se,Vt.z,null,z)}}}const Pe=A.children;for(let He=0,De=Pe.length;He<De;He++)Ss(Pe[He],z,se,X)}function an(A,z,se,X){const{opaque:Y,transmissive:Pe,transparent:He}=A;E.setupLightsView(se),Gt===!0&&pe.setGlobalState(U.clippingPlanes,se),X&&Oe.viewport(le.copy(X)),Y.length>0&&kn(Y,z,se),Pe.length>0&&kn(Pe,z,se),He.length>0&&kn(He,z,se),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function aa(A,z,se,X){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const ze=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ci(1,1,{generateMipmaps:!0,type:ze?Ai:qn,minFilter:Ti,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Pe=E.state.transmissionRenderTarget[X.id],He=X.viewport||le;Pe.setSize(He.z*U.transmissionResolutionScale,He.w*U.transmissionResolutionScale);const De=U.getRenderTarget(),ke=U.getActiveCubeFace(),qe=U.getActiveMipmapLevel();U.setRenderTarget(Pe),U.getClearColor(ne),Le=U.getClearAlpha(),Le<1&&U.setClearColor(16777215,.5),U.clear(),Nn&&B.render(se);const ot=U.toneMapping;U.toneMapping=$i;const lt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Gt===!0&&pe.setGlobalState(U.clippingPlanes,X),kn(A,se,X),rt.updateMultisampleRenderTarget(Pe),rt.updateRenderTargetMipmap(Pe),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let _t=0,$t=z.length;_t<$t;_t++){const Ot=z[_t],{object:Rt,geometry:dn,material:We,group:hn}=Ot;if(We.side===bi&&Rt.layers.test(X.layers)){const wt=We.side;We.side=zn,We.needsUpdate=!0,Pt(Rt,se,X,dn,We,hn),We.side=wt,We.needsUpdate=!0,ze=!0}}ze===!0&&(rt.updateMultisampleRenderTarget(Pe),rt.updateRenderTargetMipmap(Pe))}U.setRenderTarget(De,ke,qe),U.setClearColor(ne,Le),lt!==void 0&&(X.viewport=lt),U.toneMapping=ot}function kn(A,z,se){const X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Pe=A.length;Y<Pe;Y++){const He=A[Y],{object:De,geometry:ke,group:qe}=He;let ot=He.material;ot.allowOverride===!0&&X!==null&&(ot=X),De.layers.test(se.layers)&&Pt(De,z,se,ke,ot,qe)}}function Pt(A,z,se,X,Y,Pe){V!==null&&Y.isNodeMaterial&&V.setObject(A,Y),A.onBeforeRender(U,z,se,X,Y,Pe),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(U,z,se,X,A,Pe),Y.transparent===!0&&Y.side===bi&&Y.forceSinglePass===!1?(Y.side=zn,Y.needsUpdate=!0,U.renderBufferDirect(se,z,X,Y,A,Pe),Y.side=ls,Y.needsUpdate=!0,U.renderBufferDirect(se,z,X,Y,A,Pe),Y.side=bi):U.renderBufferDirect(se,z,X,Y,A,Pe),A.onAfterRender(U,z,se,X,Y,Pe)}function qi(A){let z=0;for(const se of A)se.texture!==null&&z++;return z}function Xi(A,z,se){z.isScene!==!0&&(z=On);const X=et.get(A),Y=E.state.lights,Pe=E.state.shadowsArray,He=Y.state.version,De=_e.getParameters(A,Y.state,Pe,z,se,E.state.lightProbeGridArray),ke=_e.getProgramCacheKey(De);let qe=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;const ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=F.get(A.envMap||X.environment,ot),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",Tt),qe=new Map,X.programs=qe,X.programVariants=new Map);let lt=qe.get(ke);if(lt!==void 0){if(X.currentProgram===lt&&X.lightsStateVersion===He)return hs(A,De),lt}else De.uniforms=_e.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,se,De),A.onBeforeCompile(De,U),lt=_e.acquireProgram(De,ke),qe.set(ke,lt),X.uniforms=De.uniforms;const ze=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=pe.uniform),hs(A,De),X.needsLights=Ao(A),X.lightsStateVersion=He,X.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=qi(E.state.lightProbeGridArray),X.currentProgram=lt,X.uniformsList=null,lt}function oa(A,z,se,X,Y){const Pe=et.get(A),He=Pe.currentProgram.id+","+X+","+Y;let De=Pe.programVariants.get(He);return De===void 0?(De=Xi(A,z,se),Pe.programVariants.set(He,De)):(Pe.currentProgram=De,Pe.uniformsList=null,Pe.outputColorSpace=X,Pe.toneMapping=Y),De}function An(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=ro.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function hs(A,z){const se=et.get(A);se.outputColorSpace=z.outputColorSpace,se.batching=z.batching,se.batchingColor=z.batchingColor,se.instancing=z.instancing,se.instancingColor=z.instancingColor,se.instancingMorph=z.instancingMorph,se.skinning=z.skinning,se.morphTargets=z.morphTargets,se.morphNormals=z.morphNormals,se.morphColors=z.morphColors,se.morphTargetsCount=z.morphTargetsCount,se.numClippingPlanes=z.numClippingPlanes,se.numIntersection=z.numClipIntersection,se.vertexAlphas=z.vertexAlphas,se.vertexTangents=z.vertexTangents,se.toneMapping=z.toneMapping}function bs(A,z,se,X,Y){z.isScene!==!0&&(z=On),rt.resetTextureUnits();const Pe=z.fog,He=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,De=me===null?U.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:St.workingColorSpace,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qe=F.get(X.envMap||He,ke),ot=X.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,lt=!!se.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!se.morphAttributes.position,_t=!!se.morphAttributes.normal,$t=!!se.morphAttributes.color;let Ot=$i;X.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Ot=U.toneMapping);const Rt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,dn=Rt!==void 0?Rt.length:0,We=et.get(X),hn=E.state.lights;if(Gt===!0&&(jt===!0||A!==re)){const Yt=A===re&&X.id===K;pe.setState(X,A,Yt)}let wt=!1,Yn=!1;X.version===We.__version?We.needsLights&&We.lightsStateVersion!==hn.state.version||Y.isBatchedMesh&&We.batching===!1||!Y.isBatchedMesh&&We.batching===!0||Y.isBatchedMesh&&We.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&We.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&We.instancing===!1||!Y.isInstancedMesh&&We.instancing===!0||Y.isSkinnedMesh&&We.skinning===!1||!Y.isSkinnedMesh&&We.skinning===!0||Y.isInstancedMesh&&We.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&We.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&We.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&We.instancingMorph===!1&&Y.morphTexture!==null||We.envMap!==qe||X.fog===!0&&We.fog!==Pe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==ot||We.vertexTangents!==lt||We.morphTargets!==ze||We.morphNormals!==_t||We.morphColors!==$t||We.morphTargetsCount!==dn||We.numLightProbeGrids!==qi(E.state.lightProbeGridArray)?wt=!0:(We.outputColorSpace!==De||We.toneMapping!==Ot)&&(Yn=!0):(wt=!0,We.__version=X.version);let fn=We.currentProgram;(wt===!0||Yn===!0)&&(fn=Yn===!0?oa(X,z,Y,De,Ot):Xi(X,z,Y),V&&X.isNodeMaterial&&V.onUpdateProgram(X,fn,We));let Wt=!1,Jn=!1,$n=!1;const Et=fn.getUniforms(),pn=We.uniforms;if(Oe.useProgram(fn.program)&&(Wt=!0,Jn=!0,$n=!0),X.id!==K&&(K=X.id,Jn=!0),Wt||re!==A){Oe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",A.projectionMatrix),Et.setValue(W,"viewMatrix",A.matrixWorldInverse);const ln=Et.map.cameraPosition;ln!==void 0&&ln.setValue(W,Qt.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),re!==A&&(re=A,Jn=!0,$n=!0)}if(We.needsLights&&(hn.state.sunShadowMap.length>0&&Et.setValue(W,"sunShadowMap",hn.state.sunShadowMap,rt),hn.state.directionalShadowMap.length>0&&Et.setValue(W,"directionalShadowMap",hn.state.directionalShadowMap,rt),hn.state.spotShadowMap.length>0&&Et.setValue(W,"spotShadowMap",hn.state.spotShadowMap,rt),hn.state.pointShadowMap.length>0&&Et.setValue(W,"pointShadowMap",hn.state.pointShadowMap,rt)),Y.isSkinnedMesh){Et.setOptional(W,Y,"bindMatrix"),Et.setOptional(W,Y,"bindMatrixInverse");const Yt=Y.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Et.setValue(W,"boneTexture",Yt.boneTexture,rt))}Y.isBatchedMesh&&(Et.setOptional(W,Y,"batchingTexture"),Et.setValue(W,"batchingTexture",Y._matricesTexture,rt),Et.setOptional(W,Y,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",Y._indirectTexture,rt),Et.setOptional(W,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",Y._colorsTexture,rt));const Bn=se.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&he.update(Y,se,fn),(Jn||We.receiveShadow!==Y.receiveShadow)&&(We.receiveShadow=Y.receiveShadow,Et.setValue(W,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=VM()),Jn){if(Et.setValue(W,"toneMappingExposure",U.toneMappingExposure),We.needsLights&&Es(pn,$n),Pe&&X.fog===!0&&Ee.refreshFogUniforms(pn,Pe),Ee.refreshMaterialUniforms(pn,X,Ae,Ve,E.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){const Yt=S;let ln=0;for(const ii of E.state.lightProbeGridArray)ii.texture!==null&&(Yt.textures[ln]=ii.texture,Yt.min[ln]=ii.boundingBox.min,Yt.max[ln]=ii.boundingBox.max,Yt.resolution[ln]=ii.resolution,ln++);for(const ii in Yt)Yt[ii].length=ln;pn.probesSH.value=Yt.textures,pn.probesMin.value=Yt.min,pn.probesMax.value=Yt.max,pn.probesResolution.value=Yt.resolution}ro.upload(W,An(We),pn,rt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ro.upload(W,An(We),pn,rt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(W,"center",Y.center),Et.setValue(W,"modelViewMatrix",Y.modelViewMatrix),Et.setValue(W,"normalMatrix",Y.normalMatrix),Et.setValue(W,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Yt=X.uniformsGroups;for(let ln=0,ii=Yt.length;ln<ii;ln++){const Rn=Yt[ln];Ze.update(Rn,fn),Ze.bind(Rn,fn)}}return fn}function Es(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Ao(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(A,z,se){const X=et.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),et.get(A.texture).__webglTexture=z,et.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:se,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const se=et.get(A);se.__webglFramebuffer=z,se.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,se=0){me=A,G=z,j=se;let X=null,Y=!1,Pe=!1;if(A){const De=et.get(A);if(De.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(W.FRAMEBUFFER,De.__webglFramebuffer),le.copy(A.viewport),we.copy(A.scissor),$e=A.scissorTest,Oe.viewport(le),Oe.scissor(we),Oe.setScissorTest($e),K=-1;return}else if(De.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(De.__hasExternalTextures)rt.rebindTextures(A,et.get(A.texture).__webglTexture,et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ot=A.depthTexture;if(De.__boundDepthTexture!==ot){if(ot!==null&&et.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}const ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Pe=!0);const qe=et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?X=qe[z][se]:X=qe[z],Y=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?X=et.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[se]:X=qe,le.copy(A.viewport),we.copy(A.scissor),$e=A.scissorTest}else le.copy(Ye).multiplyScalar(Ae).floor(),we.copy(ft).multiplyScalar(Ae).floor(),$e=nt;if(se!==0&&(X=te),Oe.bindFramebuffer(W.FRAMEBUFFER,X)&&Oe.drawBuffers(A,X),Oe.viewport(le),Oe.scissor(we),Oe.setScissorTest($e),Y){const De=et.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,se)}else if(Pe){const De=z;for(let ke=0;ke<A.textures.length;ke++){const qe=et.get(A.textures[ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ke,qe.__webglTexture,se,De)}}else if(A!==null&&se!==0){const De=et.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,se)}K=-1};function Kn(A){const z=et.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=vt.textureFormatReadable(A.format),z.__typeReadable=vt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,se,X,Y,Pe,He,De=0){if(!(A&&A.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(ke=ke[He],Array.isArray(ke)&&(ke=ke[0])),ke){Oe.bindFramebuffer(W.FRAMEBUFFER,ke);try{const qe=A.textures[De],ot=qe.format,lt=qe.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);const ze=Kn(qe);if(ze.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&se>=0&&se<=A.height-Y&&W.readPixels(z,se,X,Y,Se.convert(ot),Se.convert(lt),Pe)}finally{const qe=me!==null?et.get(me).__webglFramebuffer:null;Oe.bindFramebuffer(W.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,z,se,X,Y,Pe,He,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(ke=ke[He],Array.isArray(ke)&&(ke=ke[0])),ke)if(z>=0&&z<=A.width-X&&se>=0&&se<=A.height-Y){Oe.bindFramebuffer(W.FRAMEBUFFER,ke);const qe=A.textures[De],ot=qe.format,lt=qe.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);const ze=Kn(qe);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_t),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(z,se,X,Y,Se.convert(ot),Se.convert(lt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const $t=me!==null?et.get(me).__webglFramebuffer:null;Oe.bindFramebuffer(W.FRAMEBUFFER,$t);const Ot=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Dm(W,Ot,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_t),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_t),W.deleteSync(Ot),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,se=0){const X=Math.pow(2,-se),Y=Math.floor(A.image.width*X),Pe=Math.floor(A.image.height*X),He=z!==null?z.x:0,De=z!==null?z.y:0;rt.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,se,0,0,He,De,Y,Pe),Oe.unbindTexture()},this.copyTextureToTexture=function(A,z,se=null,X=null,Y=0,Pe=0){let He,De,ke,qe,ot,lt,ze,_t,$t;const Ot=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(se!==null)He=se.max.x-se.min.x,De=se.max.y-se.min.y,ke=se.isBox3?se.max.z-se.min.z:1,qe=se.min.x,ot=se.min.y,lt=se.isBox3?se.min.z:0;else{const Et=Math.pow(2,-Y);He=Math.floor(Ot.width*Et),De=Math.floor(Ot.height*Et),A.isDataArrayTexture?ke=Ot.depth:A.isData3DTexture?ke=Math.floor(Ot.depth*Et):ke=1,qe=0,ot=0,lt=0}X!==null?(ze=X.x,_t=X.y,$t=X.z):(ze=0,_t=0,$t=0);const Rt=Se.convert(z.format),dn=Se.convert(z.type);let We;z.isData3DTexture?(rt.setTexture3D(z,0),We=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(rt.setTexture2DArray(z,0),We=W.TEXTURE_2D_ARRAY):(rt.setTexture2D(z,0),We=W.TEXTURE_2D),Oe.activeTexture(W.TEXTURE0),Oe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),Oe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Oe.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);const hn=Oe.getParameter(W.UNPACK_ROW_LENGTH),wt=Oe.getParameter(W.UNPACK_IMAGE_HEIGHT),Yn=Oe.getParameter(W.UNPACK_SKIP_PIXELS),fn=Oe.getParameter(W.UNPACK_SKIP_ROWS),Wt=Oe.getParameter(W.UNPACK_SKIP_IMAGES);Oe.pixelStorei(W.UNPACK_ROW_LENGTH,Ot.width),Oe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ot.height),Oe.pixelStorei(W.UNPACK_SKIP_PIXELS,qe),Oe.pixelStorei(W.UNPACK_SKIP_ROWS,ot),Oe.pixelStorei(W.UNPACK_SKIP_IMAGES,lt);const Jn=A.isDataArrayTexture||A.isData3DTexture,$n=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const Et=et.get(A),pn=et.get(z),Bn=et.get(Et.__renderTarget),Yt=et.get(pn.__renderTarget);Oe.bindFramebuffer(W.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Oe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let ln=0;ln<ke;ln++)Jn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,et.get(A).__webglTexture,Y,lt+ln),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,et.get(z).__webglTexture,Pe,$t+ln)),W.blitFramebuffer(qe,ot,qe+He,ot+De,ze,_t,ze+He,_t+De,W.DEPTH_BUFFER_BIT,W.NEAREST);Oe.bindFramebuffer(W.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||et.has(A)){const Et=et.get(A),pn=et.get(z);Oe.bindFramebuffer(W.READ_FRAMEBUFFER,O),Oe.bindFramebuffer(W.DRAW_FRAMEBUFFER,ae);for(let Bn=0;Bn<ke;Bn++)Jn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.__webglTexture,Y,lt+Bn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,Y),$n?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pn.__webglTexture,Pe,$t+Bn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pn.__webglTexture,Pe),Y!==0?W.blitFramebuffer(qe,ot,qe+He,ot+De,ze,_t,ze+He,_t+De,W.COLOR_BUFFER_BIT,W.NEAREST):$n?W.copyTexSubImage3D(We,Pe,ze,_t,$t+Bn,qe,ot,He,De):W.copyTexSubImage2D(We,Pe,ze,_t,qe,ot,He,De);Oe.bindFramebuffer(W.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else $n?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(We,Pe,ze,_t,$t,He,De,ke,Rt,dn,Ot.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(We,Pe,ze,_t,$t,He,De,ke,Rt,Ot.data):W.texSubImage3D(We,Pe,ze,_t,$t,He,De,ke,Rt,dn,Ot):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pe,ze,_t,He,De,Rt,dn,Ot.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pe,ze,_t,Ot.width,Ot.height,Rt,Ot.data):W.texSubImage2D(W.TEXTURE_2D,Pe,ze,_t,He,De,Rt,dn,Ot);Oe.pixelStorei(W.UNPACK_ROW_LENGTH,hn),Oe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wt),Oe.pixelStorei(W.UNPACK_SKIP_PIXELS,Yn),Oe.pixelStorei(W.UNPACK_SKIP_ROWS,fn),Oe.pixelStorei(W.UNPACK_SKIP_IMAGES,Wt),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(We),Oe.unbindTexture()},this.initRenderTarget=function(A){et.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),Oe.unbindTexture()},this.resetState=function(){G=0,j=0,me=null,Oe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}function mh(i,e){if(e===Sm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_c||e===Jh){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===_c)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Gf(i){const e=new Map,t=new Map,n=i.clone();return Vf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vf(i.children[n],e.children[n],t)}class WM extends hr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new JM(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new lS(t)}),this.register(function(t){return new cS(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new gh(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new gh(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new uS(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=zr.extractUrlBase(e);a=zr.resolveURL(l,this.path)}else a=zr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Lf(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Wf){try{a[Mt.KHR_BINARY_GLTF]=new dS(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ES(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(h){case Mt.KHR_MATERIALS_UNLIT:a[h]=new KM;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[h]=new hS(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[h]=new fS;break;case Mt.KHR_MESH_QUANTIZATION:a[h]=new pS;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function qM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function sn(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class XM{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const d=new st(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Xn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kg(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ug(d),l.distance=h;break;case"spot":l=new Dg(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class KM{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ys}extendParams(e,t,n){const s=[];e.color=new st(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tn))}return Promise.all(s)}}class YM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class JM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(r,r)}return Promise.all(s)}}class ZM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class jM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class QM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class eS{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Tn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class tS{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class nS{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}}class iS{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class sS{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Tn)),Promise.all(s)}}class rS{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class aS{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sn(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=sn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class oS{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class lS{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class cS{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class gh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(p),d,h,f,s.mode,s.filter),p})})}else return null}}class uS{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],f=l[0].count,p=[];for(const g of h){const M=new gt,m=new $,_=new Vi,b=new $(1,1,1),L=new w0(g.geometry,g.material,f);for(let C=0;C<f;C++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&_.fromBufferAttribute(c.ROTATION,C),c.SCALE&&b.fromBufferAttribute(c.SCALE,C),L.setMatrixAt(C,M.compose(m,_,b));let S=null;for(const C in c)if(C==="_COLOR_0"){const E=c[C];L.instanceColor=new go(E.array,E.itemSize,E.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(S===null){const v=L.geometry;S=new vn,S.name=v.name;for(const w in v.attributes)S.setAttribute(w,v.attributes[w]);for(const w in v.morphAttributes)S.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&S.setIndex(v.index),S.morphTargetsRelative=v.morphTargetsRelative;for(const w of v.groups)S.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(S.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(S.boundingSphere=v.boundingSphere.clone()),S.drawRange.start=v.drawRange.start,S.drawRange.count=v.drawRange.count,S.userData=Object.assign({},v.userData),L.geometry=S}const E=c[C];S.setAttribute(C,new go(E.array,E.itemSize,E.normalized))}Zt.prototype.copy.call(L,g),this.parser.assignFinalMaterial(L),p.push(L)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const Wf="glTF",Tr=12,_h={JSON:1313821514,BIN:5130562};class dS{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Tr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Tr,r=new DataView(e,Tr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===_h.JSON){const l=new Uint8Array(e,Tr+a,o);this.content=n.decode(l)}else if(c===_h.BIN){const l=Tr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class hS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const d in a){const h=Ec[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=Ec[d]||d.toLowerCase();if(a[d]!==void 0){const f=n.accessors[e.attributes[d]],p=er[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,f){s.decodeDracoFile(d,function(p){for(const g in p.attributes){const M=p.attributes[g],m=c[g];m!==void 0&&(M.normalized=m)}h(p)},o,l,Xn,f)})})}}class fS{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class pS{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}}class qf extends cr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,f=h*h,p=f*h,g=e*l,M=g-l,m=-2*p+3*f,_=p-f,b=1-m,L=_-f+h;for(let S=0;S!==o;S++){const C=a[M+S+o],E=a[M+S+c]*d,v=a[g+S+o],w=a[g+S]*d;r[S]=b*C+L*E+m*v+_*w}return r}}const mS=new Vi;class gS extends qf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return mS.fromArray(r).normalize().toArray(r),r}}const jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xh={9728:mn,9729:wn,9984:Gh,9985:eo,9986:Lr,9987:Ti},vh={33071:Ei,33648:co,10497:ir},El={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ec={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_S={CUBICSPLINE:void 0,LINEAR:Wr,STEP:Vr},Tl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),i.DefaultMaterial}function _s(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function yS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function MS(i){let e;const t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wl(t.attributes):e=i.indices+":"+wl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wl(i.targets[n]);return e}function wl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Tc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const bS=new gt;class ES{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ig(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return _s(r,o,s),Mi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,d]of a.children.entries())r(d,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(zr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=El[s.type],o=er[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ti(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=El[s.type],l=er[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let M,m;if(p&&p!==h){const _=Math.floor(f/p),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+_+":"+s.count;let L=t.cache.get(b);L||(M=new l(o,_*p,s.count*p/d),L=new _0(M,p/d),t.cache.add(b,L)),m=new Vc(L,c,f%p/d,g)}else o===null?M=new l(s.count*c):M=new l(o,f,s.count*c),m=new ti(M,c,g);if(s.sparse!==void 0){const _=El.SCALAR,b=er[s.sparse.indices.componentType],L=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,C=new b(a[1],L,s.sparse.count*_),E=new l(a[2],S,s.sparse.count*c);o!==null&&(m=new ti(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,w=C.length;v<w;v++){const k=C[v];if(m.setX(k,E[v*c]),c>=2&&m.setY(k,E[v*c+1]),c>=3&&m.setZ(k,E[v*c+2]),c>=4&&m.setW(k,E[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return d.magFilter=xh[f.magFilter]||wn,d.minFilter=xh[f.minFilter]||Ti,d.wrapS=vh[f.wrapS]||ir,d.wrapT=vh[f.wrapT]||ir,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==mn&&d.minFilter!==wn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,g){t.parse(f,p,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(c).then(function(f){return new Promise(function(p,g){let M=p;t.isImageBitmapLoader===!0&&(M=function(m){const _=new gn(m);_.needsUpdate=!0,p(_)}),t.load(zr.resolveURL(f,r.path),M,void 0,g)})})}const h=d.then(function(f){return l===!0&&o.revokeObjectURL(c),Mi(f,a),f.userData.mimeType=a.mimeType||SS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new cf,ui.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Kc,ui.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qc}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){const h=s[Mt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Xn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Tn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bi);const d=r.alphaMode||Tl.OPAQUE;if(d===Tl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Tl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ys&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Ys&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ys){const h=r.emissiveFactor;o.emissive=new st().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&a!==Ys&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tn)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&_s(s,h,r),h})}createUniqueName(e){const t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return yh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=MS(l),h=s[d];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=yh(new vn,l,t),l.mode===jn.TRIANGLE_STRIP?f=f.then(p=>mh(p,Jh)):l.mode===jn.TRIANGLE_FAN&&(f=f.then(p=>mh(p,_c))),s[d]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?xS(this.cache):this.getDependency("material",a[c].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let p=0,g=d.length;p<g;p++){const M=d[p],m=a[p];let _;const b=l[p];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0){const L=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");L&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=L&&S?new b0(M,b):new di(M,b),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(m.mode===jn.LINES)_=new lf(M,b);else if(m.mode===jn.LINE_STRIP)_=new Yc(M,b);else if(m.mode===jn.LINE_LOOP)_=new R0(M,b);else if(m.mode===jn.POINTS)_=new C0(M,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&yS(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),Mi(_,r),m.extensions&&_s(s,_,m),t.assignFinalMaterial(_),h.push(_)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&_s(s,h[0],r),h[0];const f=new xs;r.extensions&&_s(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wn(Zm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new tu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h){o.push(h);const f=new gt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qc(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],d=[];for(let h=0,f=s.channels.length;h<f;h++){const p=s.channels[h],g=s.samplers[p.sampler],M=p.target,m=M.node,_=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",_)),c.push(this.getDependency("accessor",b)),l.push(g),d.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const f=h[0],p=h[1],g=h[2],M=h[3],m=h[4],_=[];for(let L=0,S=f.length;L<S;L++){const C=f[L],E=p[L],v=g[L],w=M[L],k=m[L];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();const U=n._createAnimationTracks(C,E,v,w,k);if(U)for(let H=0;H<U.length;H++)_.push(U[H])}const b=new Tg(r,void 0,_);return Mi(b,s),b})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],h=l[1],f=l[2];f!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(f,bS)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);if(d.userData.pivot!==void 0&&h.length>0){const p=d.userData.pivot,g=h[0];d.pivot=new $().fromArray(p),d.position.x-=p[0],d.position.y-=p[1],d.position.z-=p[2],g.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new of:l.length>1?d=new xs:l.length===1?d=l[0]:d=new Zt,d!==l[0])for(let h=0,f=l.length;h<f;h++)d.add(l[h]);if(r.name&&(d.userData.name=r.name,d.name=a),Mi(d,r),r.extensions&&_s(n,d,r),r.matrix!==void 0){const h=new gt;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(d);s.associations.set(d,{...h})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new xs;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&_s(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++){const f=c[d];f.parent!==null?r.add(Gf(f)):r.add(f)}const l=d=>{const h=new Map;for(const[f,p]of s.associations)(f instanceof ui||f instanceof gn)&&h.set(f,p);return d.traverse(f=>{const p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Qi[r.path]===Qi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let d;switch(Qi[r.path]){case Qi.weights:d=jr;break;case Qi.rotation:d=Qr;break;case Qi.translation:case Qi.scale:d=vo;break;default:switch(n.itemSize){case 1:d=jr;break;case 2:case 3:default:d=vo;break}break}const h=s.interpolation!==void 0?_S[s.interpolation]:Wr,f=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){const M=new d(c[p]+"."+Qi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Tc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Qr?gS:qf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function TS(i,e,t){const n=e.attributes,s=new fi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new $(c[0],c[1],c[2]),new $(l[0],l[1],l[2])),o.normalized){const d=Tc(er[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new $,c=new $;for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const M=Tc(er[f.componentType]);c.multiplyScalar(M)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ri;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function yh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Ec[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return St.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Mi(i,e),TS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?vS(i,e.targets,t):i})}function wS(i,e,t){const n=m=>[i[m][0]*e,i[m][1]*t],s=(m,_)=>[(m[0]+_[0])/2,(m[1]+_[1])/2],r=s(n(33),n(133)),a=s(n(362),n(263)),o=Math.atan2(a[1]-r[1],a[0]-r[0]),c=Math.cos(-o),l=Math.sin(-o),d=s(r,a),h=Math.hypot(a[0]-r[0],a[1]-r[1])||1,f=m=>{const[_,b]=n(m),L=_-d[0],S=b-d[1];return[(L*c-S*l)/h,(L*l+S*c)/h]},p=(m,_)=>Math.abs(f(m)[0]-f(_)[0]),g=(m,_)=>Math.abs(f(m)[1]-f(_)[1]),M=(f(454)[0]-f(1)[0])/Math.max(1e-6,f(1)[0]-f(234)[0]);return{F:{faceW:p(234,454),faceH:g(10,152),jawW:p(172,397),jawW2:p(58,288),lowJaw:p(150,379),chinW:p(176,400),eyeW:(p(33,133)+p(362,263))/2,eyeOpen:(g(159,145)+g(386,374))/2,eyeIn:p(133,362),noseW:p(129,358),alarW:p(64,294),nostril:p(98,327),noseL:g(168,2),noseTip:g(168,1),mouthW:p(61,291),upLip:g(0,13),lowLip:g(14,17),lipsH:g(0,17),chinH:g(17,152),philtrum:g(2,0),forehead:g(10,168),browEye:(g(105,159)+g(334,386))/2,browSpan:p(70,300),cheekLow:p(123,352),midFace:g(168,0)},yaw:M,roll:o*180/Math.PI,D:h}}const In={feats:["faceW","faceH","jawW","jawW2","lowJaw","chinW","eyeW","eyeOpen","eyeIn","noseW","alarW","nostril","noseL","noseTip","mouthW","upLip","lowLip","lipsH","chinH","philtrum","forehead","browEye","browSpan","cheekLow","midFace"],sig:[.02,.03,.03,.03,.03,.04,.03,.1,.03,.03,.03,.03,.03,.03,.03,.12,.12,.08,.05,.08,.08,.1,.04,.03,.03],sliders:["head/head-scale-horiz","head/head-scale-vert","head/head-fat","head/head-oval","head/head-round","head/head-square","head/head-triangular","head/head-invertedtriangular","chin/chin-height","chin/chin-jaw-drop","chin/chin-bones","nose/nose-scale-horiz","nose/nose-scale-vert","nose/nose-nostrils-width","mouth/mouth-scale-horiz","mouth/mouth-scale-vert","mouth/mouth-upperlip-volume","mouth/mouth-lowerlip-volume","mouth/mouth-trans:down|up","eyes/eye-scale","eyes/eye-trans","eyes/eye-height2","forehead/forehead-scale-vert","eyebrows/eyebrows-trans:down|up"],uni:[0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],k:{f:{F0:[2.1761,2.5423,1.764,1.9464,1.2592,.7303,.4551,.148,.5449,.6449,.5953,.5226,.7626,.6702,.7684,.083,.1326,.2179,.5445,.2621,.7552,.2616,1.8512,1.9447,1.0247],J:[[-.0382,-.4067,-.036,-.0411,-.0398,-.0327,-.022,-.0298,.022,-.0186,-.021,-.022,-.1297,-.1238,.0153,-.0143,-.0309,-.047,-.0787,-.0494,-.1019,-.033,-.0227,-.0215,-.1791],[.0244,.4332,.0262,.0262,.0309,.0268,.0033,.0187,-.0033,.018,.0221,.0227,.1348,.1253,.0109,.0157,.0284,.0451,.0995,.0484,.1053,.0389,.003,.0055,.1832],[.0908,.0042,.1498,.1615,.0841,.0316,-.0014,-.0096,.0014,.0179,.0151,.0137,-.0091,-.0199,-4e-4,-2e-4,-.0053,-.0047,.0161,.0126,-.0107,.0048,.0066,.0861,.0035],[.2,-.0204,.0727,.1087,.0091,-.0086,-.0134,-.0066,.0134,-.0104,-.0183,-.0137,.0031,.0115,-.037,-.0041,-.0021,-.0076,-.0262,-.0154,.0256,-.0023,.0418,.1264,-.0122],[.1933,-.0498,.0862,.127,.0118,-.0098,-.0244,-.0109,.0244,-.0216,-.0314,-.0269,-.0275,-.0321,-.0311,-.0028,-.0077,-.0119,-.0147,3e-4,.0041,-3e-4,.0257,.1268,-.0273],[.0626,.0648,.1347,.1301,.0891,.0344,.0017,-.0052,-.0017,.0311,.0312,.0255,.0032,-.0097,-.0025,3e-4,-.0195,-.0221,.0391,.0209,.0236,.0101,.0373,.078,.0242],[.1271,.0274,.2001,.2225,.1082,.0414,.0026,-.006,-.0026,.031,.0251,.0205,-.0061,-.021,-.0148,-.0054,5e-4,-.0034,.0177,.0196,-4e-4,.0098,.0328,.1401,.0134],[.0115,.0072,-.0795,-.0683,-.0501,-.013,6e-4,.0038,-6e-4,-.0203,-.0248,-.022,-.0028,-.0015,-.0981,-.0012,.0191,.015,-.0104,.0062,-7e-4,-.0045,.0095,-.0157,.0034],[3e-4,.2129,.0175,.0044,.0669,.0604,5e-4,-.0037,-5e-4,.0241,.0291,.0287,.0066,-.0028,.0159,7e-4,.0142,.0157,.1887,.0028,-8e-4,.0013,.0097,-.0084,.0093],[.0056,.0171,.0116,.0093,.0171,.0121,.0035,-.0011,-.0035,.0083,.0103,.0086,.0032,.0022,.0028,2e-4,-.0018,-.0016,.0116,.0029,.001,.0015,.0079,.0042,.0061],[.0245,.0105,.0593,.0556,.0435,.0185,2e-4,.0021,-2e-4,.0063,.0063,.0056,.0019,-3e-4,-.0032,-0,-.0022,-.0029,.0113,.0021,-.0019,.001,.0091,.0253,.004],[-7e-4,-.024,.0063,.0071,.008,.0078,0,6e-4,-0,.0102,.0087,.0072,-.011,-.0112,.0014,-3e-4,.0033,.0037,-.0043,.0011,-.0135,-.0031,7e-4,.0034,-.0099],[.0162,.0494,.0145,.0162,-.0083,-.0173,.0067,-7e-4,-.0067,.0118,.0139,.0156,.044,.0544,.0166,.0027,.0062,.0082,.0025,-.058,.0526,.0027,.0154,.023,-.014],[-.0041,-.0185,.0027,.002,.0034,.0031,-.005,1e-4,.005,.0035,.0032,.0035,-.0089,-.0075,-.0023,.0031,.002,.0057,-.0011,-.0047,-.0094,-.0023,-.0051,-.0024,-.0137],[-.021,-.0033,-.0147,-.0176,-.0117,-.0058,8e-4,6e-4,-8e-4,.0185,.0212,.0209,.006,.0078,.1247,-.0047,-.0038,-.0085,.0066,-.0114,.0041,-6e-4,-.0017,-.0039,-.0054],[-.0111,-.0105,-.0115,-.0087,-.0077,-.0039,-.0043,-.0018,.0043,-.0044,-.0043,-.0034,-0,9e-4,.0197,.0365,.0263,.0598,-.0387,-.0294,-.0022,.0013,-.0078,-.0091,-.0294],[-6e-4,.0013,6e-4,.0012,-.0039,-.0034,-.001,.0021,.001,.0028,.0026,.0024,.0039,.005,.0046,.0111,-.0104,7e-4,-.0099,.0038,.0028,-.001,-.0012,.003,.0077],[.003,.0029,.0045,.007,.0038,.0021,-.0028,1e-4,.0028,7e-4,7e-4,.0014,-.0023,-.0015,.0079,-.0058,.0297,.0217,-.0117,-.0044,-5e-4,-0,-3e-4,.0045,-.0066],[.012,-.032,.0483,.0401,.0398,.0202,.0033,.0027,-.0033,.0282,.0308,.0329,-.0283,-.0203,.0123,-.01,-.0117,-.0203,.1236,-.0864,-.0207,-.0085,.0085,.027,-.1146],[.0336,.0301,.0148,.0194,.0075,7e-4,.0272,.0161,-.0272,-.0054,-.0067,-.004,.0124,.0114,-4e-4,-4e-4,-.002,-.0024,.0106,-5e-4,.01,.0142,.0244,.0205,.0119],[-.1902,-.224,-.1558,-.1782,-.096,-.048,-.0294,-.0061,.0294,-.0243,-.0218,-.0201,-.0687,-.0624,-.0587,-.0078,-.0122,-.0194,-.0528,-.0229,-.0601,-.0202,-.0977,-.1371,-.0916],[-.0078,-.0126,-.0147,-.0135,-.0179,-.0128,.0012,.0293,-.0012,-.0132,-.0148,-.0125,-1e-4,-5e-4,-.0016,-.001,-9e-4,-.0011,-.0035,-.0044,-.0034,-.002,-.0164,-.0134,-.0045],[.0016,-.0058,5e-4,-.0022,-.0019,-.0025,.006,.003,-.006,-.0012,-.0012,-.0014,.0024,.0056,.0031,-3e-4,-4e-4,-.0014,-.0087,-.0038,.0057,-.0019,.0083,.0022,-.0015],[-.0161,-.0016,-.026,-.0252,-.0247,-.0166,-3e-4,.0035,3e-4,-.0097,-.0109,-.0084,.0119,.0102,-.0031,-.0019,-.0036,-.0055,-.0055,-.0028,3e-4,.0368,-.0086,-.0164,.0091]]},m:{F0:[2.157,2.7296,1.7251,1.9038,1.2393,.7267,.4408,.1332,.5592,.6705,.6254,.5514,.8308,.7455,.807,.0814,.1416,.2242,.5763,.2684,.8298,.2395,1.8141,1.9327,1.0993],J:[[-.0521,-.3805,-.0229,-.0311,-.0314,-.0294,-.0126,-.0244,.0126,-.0202,-.018,-.0183,-.1178,-.103,.002,-.0127,-.0317,-.0441,-.0678,-.0631,-.0876,-.0271,-.0255,-.03,-.181],[.045,.3996,.0297,.0315,.0418,.0386,.0144,.0275,-.0144,.0225,.0237,.0218,.1246,.1078,.0036,.0202,.0391,.0586,.0782,.0527,.0856,.0379,.0259,.0283,.1773],[.0647,.031,.1407,.1452,.0779,.027,-8e-4,7e-4,8e-4,.016,.0124,.0141,-.0057,-.0121,.0041,-.0039,-.001,-.0041,.0355,.0027,.0026,-.0011,.0046,.0782,-.003],[.1978,-.0399,.0802,.1165,.0307,.0055,.0109,.0126,-.0109,-.03,-.0352,-.0311,-.0159,-.0103,-.0145,-8e-4,-2e-4,-.001,-.0166,-.0149,.0085,-.0041,.0986,.1168,-.0308],[.1895,-.0789,.1068,.1446,.0364,.0028,-.0037,.0115,.0037,-.0304,-.0368,-.0305,-.0207,-.016,-.0097,.0049,-.0076,-.0043,-.0115,-.0297,-.0127,-.0038,.0607,.1241,-.0504],[.0613,.0276,.1647,.1643,.0986,.0312,.0061,.0012,-.0061,.0036,.0072,.0065,-.0028,-.0081,.0068,8e-4,-.0046,-.0054,.0311,.0014,.0033,4e-4,.0193,.0622,-.0014],[.0974,-.0309,.2009,.2137,.1035,.0289,-.0044,-.0021,.0044,.0124,.0083,.0107,-.0144,-.0197,.0217,.0036,-.0032,-.0011,.0112,-.0119,-.0148,-.0034,.0119,.1118,-.0262],[.0221,.0077,-.0492,-.0392,-.019,-.0027,4e-4,.0018,-4e-4,-.0224,-.0214,-.0206,-.0079,-.0073,-.0651,.0089,.0111,.0169,-.0029,.0029,-.0013,.0064,.031,-.0129,-.0051],[.0254,.204,.0475,.043,.0637,.0502,.0066,-1e-4,-.0066,.0429,.0443,.0454,.0173,.0092,.0365,9e-4,.0095,.0103,.1682,1e-4,.0081,.0016,.0144,.0302,.0174],[.0019,.0226,.0044,.0041,.0091,.0072,.001,7e-4,-.001,.0078,.0077,.0076,.002,.0026,.0019,.001,.0019,.0029,.0172,-.001,.0015,1e-4,.0063,.0049,.001],[.0284,.0255,.0707,.071,.0446,.0168,.0081,3e-4,-.0081,.0072,.007,.0067,.0022,.0011,-9e-4,-4e-4,-.001,-6e-4,.0195,-.0016,.006,-.002,.0138,.0319,7e-4],[-.0102,-.018,-.0033,-.0044,-.0027,-5e-4,-.0054,-.0063,.0054,.0149,.0136,.014,-.0105,-.0109,-.0097,3e-4,.0015,.0019,-.0066,.0023,-.005,.0029,-.0082,.0046,-.0083],[.0102,.0091,.0121,.0092,.0018,-.0085,.0015,.0063,-.0015,.0059,.0088,.0111,.0303,.0409,.0042,-.009,.0039,-.0051,-.0027,-.0472,.0337,-.0015,.0056,.0124,-.0168],[-.0027,-.0013,-4e-4,8e-4,-.003,-.0016,.0017,-.003,-.0017,.005,.0044,.0055,-.0052,-.0064,-.0034,.0028,.0033,.0061,.0023,2e-4,-.0048,-.0013,-.009,.0015,-.005],[.0036,.0068,-7e-4,-.0043,.0022,.0029,-.0024,.003,.0024,.0253,.0275,.0246,.0051,.0046,.1481,-.0066,-.0062,-.0128,.0113,-.0045,.0077,9e-4,.0136,.0175,6e-4],[.0159,.0194,-0,.006,-4e-4,.0019,.0094,8e-4,-.0094,-.0053,-.0085,-.0072,3e-4,-.0026,-.0069,.0298,.0317,.0624,-.0278,-.0171,.0016,-9e-4,.0067,.0056,-.0168],[-5e-4,5e-4,-.0047,-.006,-.0025,-.0018,-.0026,-3e-4,.0026,.0026,.0023,.0018,.002,.0031,.0034,.0045,-.0039,6e-4,-.0044,-7e-4,.0029,.0031,.0036,.0032,.0013],[.012,.017,.0072,.0107,.004,.0013,.0017,-7e-4,-.0017,8e-4,5e-4,6e-4,.003,.0038,.0131,-1e-4,.0265,.0256,-.0078,-.0082,.0043,.0015,.0057,.0058,-.0052],[-.0092,-.0265,.0253,.0197,.0203,.0098,-.0021,-.0059,.0021,.0147,.0193,.0209,-.0279,-.0227,.0234,-.0074,9e-4,-.0064,.1163,-.0867,-.0217,-.0015,-.0113,.0038,-.1147],[.0187,.024,.011,.015,.0028,-.0014,.0257,.01,-.0257,4e-4,-9e-4,-1e-4,.0123,.0105,.0074,-.0023,-8e-4,-.003,.0077,-.0014,.0083,.008,.0234,.013,.0109],[-.2004,-.2636,-.1684,-.1925,-.1045,-.0512,-.03,-.0094,.03,-.0359,-.034,-.0325,-.0844,-.0779,-.0882,-.0062,-.0103,-.0173,-.0648,-.0234,-.0737,-.0221,-.1087,-.1496,-.1078],[-.0027,.0017,-.0026,4e-4,-.0104,-.0095,.0095,.021,-.0095,-.0085,-.0083,-.0058,.0113,.0116,-.0099,.0013,-5e-4,.0016,-.0035,-.0056,-.0021,.0042,-.0068,-.0059,.0058],[-.0215,-.0165,-.0079,-.0119,-.0017,-7e-4,-.0032,-.003,.0032,.0034,.0054,.0039,-.0037,-.0029,-.013,.0015,4e-4,.0011,-.0117,.0014,-.0037,7e-4,-.0133,-.0135,-.0023],[-.0011,.0146,-.0139,-.0104,-.0149,-.0117,.0037,.0027,-.0037,-.0043,-.0071,-.0051,.0158,.0141,-.0107,-.0013,7e-4,-6e-4,-.0068,.0045,.0017,.0295,-.0046,.0027,.0203]]}}},AS=.6,Xf=.8;function RS(i,e="f",{strength:t=1,tau:n=AS,sig:s=Xf}={}){const r=In.k[e]||In.k.f,a=In.sliders.length,o=In.feats.length,c=In.feats.map((S,C)=>1/(In.sig[C]*s*r.F0[C])),l=In.feats.map((S,C)=>(i[S]==null?0:i[S]-r.F0[C])*c[C]),d=r.J.map(S=>S.map((C,E)=>C*c[E])),h=Array.from({length:a},(S,C)=>Array.from({length:a},(E,v)=>{let w=0;for(let k=0;k<o;k++)w+=d[C][k]*d[v][k];return w+(C===v?1/(n*n):0)})),f=d.map(S=>S.reduce((C,E,v)=>C+E*l[v],0));let p=Array(a).fill(1),g=1;for(let S=0;S<40;S++){const C=h.map(E=>E.reduce((v,w,k)=>v+w*p[k],0));g=Math.hypot(...C),p=C.map(E=>E/g)}const M=In.uni.map(S=>S?0:-1);let m=Array(a).fill(0),_=m.slice(),b=1;for(let S=0;S<600;S++){const C=h.map((w,k)=>w.reduce((U,H,V)=>U+H*_[V],0)-f[k]),E=_.map((w,k)=>Math.max(M[k],Math.min(1,w-C[k]/g))),v=(1+Math.sqrt(1+4*b*b))/2;_=E.map((w,k)=>w+(b-1)/v*(w-m[k])),m=E,b=v}const L={};return In.sliders.forEach((S,C)=>{const E=Math.round(m[C]*t*100)/100;Math.abs(E)>=.03&&(L[S]=Math.max(M[C],Math.min(1,E)))}),L}const Kf=i=>Object.fromEntries(In.feats.map((e,t)=>[e,i==null?void 0:i[t]])),Mh=i=>Array.isArray(i==null?void 0:i.fp)&&i.fp.length===In.feats.length?RS(Kf(i.fp),i.k==="m"?"m":"f",{strength:i.fs??1}):null,Sh={faceW:["cara mais larga","cara mais estreita"],faceH:["cara mais comprida","cara mais curta"],jawW:["maxilar mais largo","maxilar mais estreito"],chinW:["queixo mais largo","queixo mais fino"],chinH:["queixo mais alto","queixo mais curto"],eyeW:["olhos maiores","olhos mais pequenos"],eyeOpen:["olhos mais abertos","olhos mais fechados"],eyeIn:["olhos mais afastados","olhos mais juntos"],noseW:["nariz mais largo","nariz mais estreito"],noseL:["nariz mais comprido","nariz mais curto"],mouthW:["boca mais larga","boca mais pequena"],lipsH:["lábios mais grossos","lábios mais finos"],forehead:["testa mais alta","testa mais baixa"]};function Yf(i,e="f"){const t=In.k[e]||In.k.f,n=Kf(i);return In.feats.map((s,r)=>({f:s,z:(n[s]-t.F0[r])/(In.sig[r]*Xf*t.F0[r])})).filter(s=>Sh[s.f]&&Math.abs(s.z)>=1.2).sort((s,r)=>Math.abs(r.z)-Math.abs(s.z)).slice(0,5).map(s=>Sh[s.f][s.z>0?0:1])}const bh="0.4.1633559619",CS=()=>{try{return localStorage.getItem("facemesh-base")||`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${bh}/`}catch{return`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${bh}/`}};let $s=null;function LS(){if($s)return $s;const i=CS();return $s=new Promise((e,t)=>{const n=()=>{try{const r=new window.FaceMesh({locateFile:a=>i+a});r.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.4,minTrackingConfidence:.4}),r.initialize().then(()=>e(r),t)}catch(r){t(r)}};if(window.FaceMesh)return n();const s=document.createElement("script");s.src=i+"face_mesh.js",s.crossOrigin="anonymous",s.onload=n,s.onerror=()=>t(new Error("Não foi possível carregar o MediaPipe (sem rede?).")),document.head.appendChild(s)}),$s.catch(()=>{$s=null}),$s}const PS=i=>new Promise((e,t)=>{const n=URL.createObjectURL(i),s=new Image;s.onload=()=>e(s),s.onerror=()=>{URL.revokeObjectURL(n),t(new Error("Esta imagem não abre. Usa um JPG ou PNG."))},s.src=n});async function IS(i,e="f"){const t=await PS(i),n=Math.min(1,1280/Math.max(t.naturalWidth,t.naturalHeight)),s=document.createElement("canvas");s.width=Math.round(t.naturalWidth*n),s.height=Math.round(t.naturalHeight*n),s.getContext("2d").drawImage(t,0,0,s.width,s.height),URL.revokeObjectURL(t.src);const r=await LS(),a=await new Promise(d=>{r.reset(),r.onResults(h=>{var f,p;return d(((p=(f=h.multiFaceLandmarks)==null?void 0:f[0])==null?void 0:p.map(g=>[g.x,g.y,g.z]))||null)}),r.send({image:s})});if(!a)return{canvas:s,error:"Não encontrei uma cara nesta foto. Usa uma foto de frente, com a cara inteira à vista e boa luz."};const o=wS(a,s.width,s.height),c=[];(o.yaw<.78||o.yaw>1.28)&&c.push("A cara está um pouco de lado: com uma foto de frente fica mais fiel."),Math.abs(o.roll)>20&&c.push("A cabeça está inclinada; foi endireitada para medir."),o.D<40&&c.push("A cara é pequena na foto: uma foto mais perto dá mais detalhe.");const l=In.feats.map(d=>Math.round(o.F[d]*1e4)/1e4);return{canvas:s,lm:a,fp:l,words:Yf(l,e),warn:c}}const NS=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,33,133,159,145,362,263,386,374,168,1,2,98,327,129,358,61,291,0,13,14,17],DS=[["","Manequim (rápido)"],["f","Mulher"],["m","Homem"]],FS=[["long01","Comprido"],["culturalibre_hair_01","Comprido liso"],["ponytail01","Rabo-de-cavalo"],["rehmanpolanski_hair_bun_brown","Carrapito"],["braid01","Trança"],["elvs_double_mh_braid","Duas tranças"],["bob01","Bob"],["toigo_blunt_bob_with_bangs","Bob com franja"],["short03","Curto (pixie)"],["short02","Curto"],["culturalibre_hair_05","Curto despenteado"],["culturalibre_hair_02","Curto puxado para trás"],["afro01","Afro"],["none","Sem cabelo"]],US=[["#2a1d15","Castanho escuro"],["#5b3a22","Castanho"],["#0f0c0b","Preto"],["#9c7446","Loiro escuro"],["#d6b47a","Loiro"],["#8a3a1c","Ruivo"],["#8f8b86","Grisalho"],["#e6e1d8","Branco"]],OS=[["clara","Clara"],["media","Média"],["morena","Morena"],["escura","Escura"],["asiatica","Asiática"]],kS=[["casual","Casual"],["elegante","Elegante"],["desporto","Desporto"],["vestido","Vestido (mulher)"]],Eh={f:{casual:"female_casualsuit01",elegante:"female_elegantsuit01",desporto:"female_sportsuit01",vestido:"toigo_halter_dress_midi"},m:{casual:"male_casualsuit02",elegante:"male_elegantsuit01",desporto:"male_casualsuit04",vestido:"male_casualsuit02"}},Th={clara:["caucasian",""],media:["caucasian","#e3b993"],morena:["caucasian","#b98660"],escura:["african",""],asiatica:["asian",""]},BS={caucasian:{caucasian:1,african:0,asian:0},african:{caucasian:0,african:1,asian:0},asian:{caucasian:0,african:0,asian:1}},zS=i=>i!=null&&i.k?[i.k,i.age||30,i.skin||"clara",i.hair||"",i.hc||"",i.out||"casual",Array.isArray(i.fp)?`${i.fp.join(",")}@${i.fs??1}`:""].join("|"):"",Al=i=>({k:i,age:30,skin:"clara",hair:i==="f"?"long01":"short02",hc:"#2a1d15",out:"casual"});function $S(i){const e=Math.max(1,Math.min(90,+i.age||30)),t=e<30?"young":e<55?"middleage":"old",[n,s]=Th[i.skin]||Th.clara,r=i.k==="f"?"female":"male";return{name:"pessoa",gender:i.k==="f"?0:1,...BS[n],skin:`${t}_${n}_${r}`,...s?{skinTint:s}:{},hair:i.hair||(i.k==="f"?"long01":"short02"),hairTint:i.hc||"#2a1d15",hairColor:i.hc||"#2a1d15",outfit:(Eh[i.k]||Eh.f)[i.out||"casual"],shoes:"shoes01",eyes:"brown",detail:"medium",facialHair:"none",makeup:0,faceShapes:!1,speechShapes:!1,animations:!1,restPose:"A",...Mh(i)?{modifiers:Mh(i)}:{}}}const HS="portal-pessoas3d",Jf=()=>new Promise(i=>{try{const e=indexedDB.open(HS,1);e.onupgradeneeded=()=>e.result.createObjectStore("glb"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function GS(i){const e=await Jf();return e?new Promise(t=>{try{const n=e.transaction("glb").objectStore("glb").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)}catch{t(null)}}):null}async function VS(i,e){const t=await Jf();if(t)try{t.transaction("glb","readwrite").objectStore("glb").put(e,i)}catch{}}const WS="ara3d-0.30",wr=new Map,qS=()=>{try{return localStorage.getItem("ara3d-assets")||void 0}catch{return}};async function XS(i){const e=await new WM().parseAsync(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength),""),t=new fi().setFromObject(e.scene);return{scene:e.scene,height:t.max.y-t.min.y}}function zb(i,e){const t=`${WS}|${zS(i)}`;return wr.has(t)||(wr.set(t,(async()=>{var o;const n=await GS(t);if(n)try{return await XS(n)}catch{}const{createCharacter:s}=await Vs(async()=>{const{createCharacter:c}=await import("./index-qEQb-rWQ.js");return{createCharacter:c}},__vite__mapDeps([0,1,2,3,4,5,6,7])),r=await s($S(i),{animations:"none",detail:"medium",assetsUrl:qS(),onProgress:e});(o=r.glb)!=null&&o.length&&VS(t,r.glb);const a=new fi().setFromObject(r.scene);return{scene:r.scene,height:r.height||a.max.y-a.min.y}})()),wr.get(t).catch(()=>wr.delete(t))),wr.get(t).then(({scene:n,height:s})=>{const r=Gf(n);return r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)}),{scene:r,height:s}})}const ao=i=>i*Math.PI/180,ea=(i,e,t)=>Math.max(e,Math.min(t,i)),tr=1.6,Zf=269,jf=.3,KS=new Set(["parede","porta","janela","vao","armario","estante"]),YS=[["aputure storm 700x",168e3,35],["aputure storm 400x",45800,35],["aputure storm 80c",17500,35],["aputure ls 600d pro",76500,55],["aputure ls 600d",76500,55],["aputure ls 600x pro",50500,55],["aputure ls 300x",15300,55],["nanlite forza 150b",21e3,55],["nanlite forza 150",25400,55],["arri skypanel s60-c",11100,105],["arri 650 plus fresnel",10750,54],["arri 300 plus fresnel",4500,55],["arri 150 fresnel",1500,44]],JS=i=>String(i||"").toLowerCase().replace(/\s+/g," ").trim();function ZS(i){if(!i)return null;const e=` ${JS(`${i.brand||""} ${i.name||""}`)} `;return YS.find(([t])=>e.includes(` ${t} `))||null}const jS={"COB / LED pontual":{day:110,bicolor:75,rgb:65,tungsten:75},Fresnel:{tungsten:17,day:50,bicolor:45,rgb:45},HMI:50,"Painel LED":25,Softlight:10,"Tubo LED":10,Prático:6,Tungsténio:20},QS={"COB / LED pontual":55,Fresnel:45,HMI:50,Tungsténio:60},eb=i=>{const e=jS[i.type];return e==null?30:typeof e=="number"?e:e[i.color]||e.day};function wc(i,e=(i==null?void 0:i.specs)||{}){if(+e.lux1m>0)return{cd:+e.lux1m,beam:+e.beam||50,from:"ficha"};const t=ZS(i);if(t)return{cd:t[1],beam:t[2],from:"ficha"};const n=+e.beam||50,s=QS[e.type],r=s?ea(Math.pow(s/n,1.1),.3,8):1;return{cd:(+e.watts||150)*eb(e)*r,beam:n,from:"estimado"}}const tb=i=>i>=300?0:i>=170?.4:Math.log(.5)/Math.log(Math.cos(ao(Math.min(i,169)/2))),nb={"Full CTO":.63,"3/4 CTO":.7,"1/2 CTO":.8,"1/4 CTO":.89,"1/8 CTO":.94,"Full CTB":.36,"1/2 CTB":.6,"1/4 CTB":.8,"1/8 CTB":.9,"Plus Green":.9,"Minus Green":.85},ib={"COB / LED pontual":.03,Fresnel:.03,HMI:.05,Tungsténio:.03,"Painel LED":.2,Softlight:.5,Prático:.01};function sb(i,{info:e,G:t}){var c;const n=[],s=[],r=[];for(const l of i){const d=ao(l.rot||0),h=Math.cos(d),f=Math.sin(d);if(!l.off){if(l.kind==="light"){const p=e(l),g=p.s||{},M=wc(p.g,g),m=rs(p.mod),_=rs(p.acc),b=M.cd*Math.min(1,Math.pow(M.beam/55,1.1)),L=Lh(p.g);let S=L&&!m?Rp(L,M,Il(l,L,M.beam)):M.cd,C=g.type==="Tubo LED"?(+g.length_m||1.2)*.04:ib[g.type]||.05,E=g.type==="Tubo LED"?{w:+g.length_m||1.2,h:.04}:g.type==="Painel LED"?{w:.65,h:.3}:g.type==="Softlight"?{w:1.2,h:.4}:{w:.18,h:.18,circ:!0};m&&(m.kind==="fresnel"?S=M.cd*2**Cp(m,Il(l,m,25)):S=(m.diffusing?b:M.cd)*2**m.stops,m.diffusing?(C=m.round?Math.PI*(m.w/2)**2:m.w*m.h,E={w:m.w,h:m.h,circ:m.round,sphere:m.kind==="lantern"}):(C=Math.max(.02,Math.PI*(m.w/2)**2),E={w:m.w,h:m.w,circ:!0})),_&&(S*=2**_.stops);const v=l.diff&&Ks(l.diff);v&&(S*=v.T,v.d>=.5&&C<.25&&(C=.25,E={w:.5,h:.5})),S*=(nb[l.gel]??1)*p.level;const w=ao(+l.tilt||0),k=Math.cos(w);n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:l.height==null||l.height===""?2.2:+l.height,d:[h*k,f*k,Math.sin(w)],I:S,n:tb(p.beam),tube:g.type==="Tubo LED"&&!m,axis:[-f,h,0],area:C,cap:C>=.15,from:L!=null&&L.cdS&&!m?"ficha":M.from,shape:E,cct:p.k||5600,rgb:g.color==="rgb"&&l.rgb?l.rgb:null,mod:(m==null?void 0:m.kind)||null,acc:(_==null?void 0:_.kind)||null,beam:p.beam})}if(l.kind==="natural"){const p=ea(l.intensity==null||l.intensity===""?100:+l.intensity,0,100)/100;if(l.type==="sol"){const g=ao(l.elev==null||l.elev===""?35:+l.elev);n.push({id:l.id,kind:"sun",indoor:!!l.indoor,E:(+l.lux>0?+l.lux:1e5)*p,r:[h*Math.cos(g),f*Math.cos(g),-Math.sin(g)],cct:+l.cct||5600})}else l.type==="janela"?n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:1.5,d:[h,f,0],I:4e3*p*1.96,n:1,area:1.96,cap:!0,from:"estimado",shape:{w:1.4,h:1.4},cct:+l.cct||6e3,window:!0}):n.push({id:l.id,kind:"sky",x:l.x,y:l.y,E:1e4*p,cct:+l.cct||7e3})}if(l.kind==="mod"){const p=t(l.gear_id),g=rs(p)||{kind:"frame",w:1.2,h:1.2},M=g.w,m=g.h,_=l.fabric??((c=p==null?void 0:p.specs)==null?void 0:c.fabric)??"",b=S=>s.push({id:l.id,type:"seg",x:l.x,y:l.y,ux:-f,uy:h,half:M/2,z0:Math.max(.2,tr-m/2),z1:tr+m/2,t:S}),L=(S,C)=>r.push({id:l.id,kind:S,x:l.x,y:l.y,z:tr,nrm:[h,f,0],A:M*m,w:M,h:m,...C});if(g.kind==="bounce"||/ultrabounce/i.test(_)){const S=Au[_]||Au.Branco;b(.05),L("bounce",{rho:S[0],tint:S[1]||null})}else if(g.kind==="flag"||/negativo|duvetyne/i.test(_))b(.02);else{const S=Ks(_||(g.kind==="net"?"Single Net":""));if(!S)continue;b(S.T*(1-S.d)+1e-4),S.d>0&&L("frame",{T:S.T*S.d})}}l.kind==="set"&&KS.has(l.piece)&&s.push({id:l.id,type:"rect",piece:l.piece,x:l.x,y:l.y,c:h,s:f,hw:(+l.w||1)/2,hh:(+l.h||.2)/2,zTop:l.piece==="janela"&&l.ht==null?2.6:ki(l)[1],z:ki(l),t:l.piece==="janela"?.85:l.piece==="vao"?1:0})}}const a=[];for(const l of s.filter(d=>d.piece==="janela"||d.piece==="vao")){const d=s.find(f=>f.piece==="parede"&&Math.abs(f.c*l.s-f.s*l.c)<.17&&Math.abs(-(l.x-f.x)*f.s+(l.y-f.y)*f.c)<Math.max(.3,f.hh+l.hh)&&Math.abs((l.x-f.x)*f.c+(l.y-f.y)*f.s)<f.hw+.05),h={x:l.x,y:l.y,c:l.c,s:l.s,half:l.hw,z0:l.z[0],z1:l.z[1],t:l.t};a.push(h),d&&((d.holes||(d.holes=[])).push({u:(l.x-d.x)*d.c+(l.y-d.y)*d.s,half:l.hw,z0:l.z[0],z1:l.z[1],t:l.t}),l.merged=!0)}const o={src:n,occ:s.filter(l=>!l.merged),bounces:r,openings:a};for(const l of r){const d=[1,-1].map(h=>Qf(o,l,null,{skip:l.id,surface:[l.nrm[0]*h,l.nrm[1]*h,0]}).E);l.E=d,l.L=l.kind==="bounce"?[l.rho*d[0]/Math.PI,l.rho*d[1]/Math.PI]:[l.T*d[1]/Math.PI,l.T*d[0]/Math.PI]}return o}function rb(i,e,t,n,s,r,a){const o=(_,b)=>{const L=_-i.x,S=b-i.y;return[L*i.c+S*i.s,-L*i.s+S*i.c]},[c,l]=o(e,t),[d,h]=o(s,r),f=d-c,p=h-l;let g=0,M=1;for(const[_,b]of[[-f,c+i.hw],[f,i.hw-c],[-p,l+i.hh],[p,i.hh-l]]){if(_===0){if(b<0)return-1;continue}const L=b/_;if(_<0){if(L>M)return-1;L>g&&(g=L)}else{if(L<g)return-1;L<M&&(M=L)}}const m=(g+M)/2;return n+(a-n)*m>=i.zTop?-1:(i._u=c+f*m,i._z=n+(a-n)*m,m)}function ab(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=i.c,d=i.s,h=o*d-c*l;if(Math.abs(h)<1e-9)return!1;const f=i.x-e,p=i.y-t,g=(f*d-p*l)/h,M=(f*c-p*o)/h;if(g<=0||g>=1||Math.abs(M)>i.half)return!1;const m=n+(a-n)*g;return m>=i.z0&&m<=i.z1}function ob(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=o*i.uy-c*i.ux;if(Math.abs(l)<1e-9)return-1;const d=i.x-e,h=i.y-t,f=(d*i.uy-h*i.ux)/l,p=(d*c-h*o)/l;if(f<=0||f>=1||Math.abs(p)>i.half)return-1;const g=n+(a-n)*f;return g>=i.z0&&g<=i.z1?f:-1}function oo(i,e,t,n,s,r,a,o){var d;const c=Math.hypot(s-e,r-t,a-n)||1;let l=1;for(const h of i.occ){if(h.id===o)continue;const f=h.type==="rect"?rb(h,e,t,n,s,r,a):ob(h,e,t,n,s,r,a);if(f>0&&f*c>.2){const p=(d=h.holes)==null?void 0:d.find(g=>Math.abs(h._u-g.u)<=g.half&&h._z>=g.z0&&h._z<=g.z1);if(l*=p?p.t:h.t,l<.005)return 0}}return l}function Qf(i,e,t,{skip:n,surface:s}={}){const r=[];let a=0;const o=(c,l,d)=>{if(!(l>0))return;let h=1;if(s){if(h=d[0]*s[0]+d[1]*s[1]+d[2]*s[2],h<=0)return}else t&&(h=(1+d[0]*t[0]+d[1]*t[1]+d[2]*t[2])/2);const f=l*h;f<1e-6||(a+=f,r.push({id:c,E:f}))};for(const c of i.src){if(c.id===n)continue;if(c.kind==="sun"){const _=[-c.r[0],-c.r[1],-c.r[2]];let b=oo(i,e.x,e.y,e.z,e.x+_[0]*60,e.y+_[1]*60,e.z+_[2]*60,n);b&&c.indoor&&!(i.openings||[]).some(L=>ab(L,e.x,e.y,e.z,e.x+_[0]*60,e.y+_[1]*60,e.z+_[2]*60))&&(b=0),o(c.id,c.E*b,_);continue}if(c.kind==="sky"){const _=c.x-e.x,b=c.y-e.y,L=1.2,S=Math.hypot(_,b,L)||1,C=oo(i,e.x,e.y,e.z,c.x,c.y,e.z,n);o(c.id,c.E*Math.max(.15,C),[_/S,b/S,L/S]);continue}const l=e.x-c.x,d=e.y-c.y,h=e.z-c.z,f=Math.hypot(l,d,h)||1e-6,p=[l/f,d/f,h/f];let g;if(c.tube){const _=p[0]*c.axis[0]+p[1]*c.axis[1];g=c.I*Math.sqrt(Math.max(0,1-_*_))}else if(c.n===0)g=c.I;else{const _=p[0]*c.d[0]+p[1]*c.d[1]+p[2]*c.d[2];g=_>0?c.I*Math.pow(_,c.n):0}if(!(g>0))continue;let M=g/Math.max(f,jf)**2;if(c.cap&&(M=Math.min(M,.9*Math.PI*(c.I/c.area))),M<1e-4)continue;const m=oo(i,c.x,c.y,c.z,e.x,e.y,e.z,n);m&&o(c.id,M*m,[-p[0],-p[1],-p[2]])}return{E:a,parts:r}}function ep(i,e,t=null){const n=Qf(i,e,t);for(const s of i.bounces){const r=e.x-s.x,a=e.y-s.y,o=e.z-s.z,c=Math.hypot(r,a,o)||1e-6,l=(r*s.nrm[0]+a*s.nrm[1])/c,d=l>=0?0:1,h=s.L[d],f=Math.abs(l);if(!(h>0)||f<.001)continue;let p=Math.min(h*s.A*f/Math.max(c,jf)**2,.9*Math.PI*h);const g=oo(i,s.x,s.y,s.z,e.x,e.y,e.z,s.id);if(p*=g,!(p>1e-4))continue;const M=[-r/c,-a/c,-o/c],m=t?p*(1+M[0]*t[0]+M[1]*t[1]+M[2]*t[2])/2:p;m>1e-6&&(n.E+=m,n.parts.push({id:s.id,E:m}))}return n.parts.sort((s,r)=>r.E-s.E),n}function tp(i,e,t=1.5){if(!e)return null;const n=e.x-i.x,s=e.y-i.y,r=t-i.z,a=Math.hypot(n,s,r);return a>.001?[n/a,s/a,r/a]:null}const lb={iso:800,fps:25,shutter:180,nd:0,t:2.8},Rl=[1,1.1,1.3,1.4,1.6,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22],np=i=>ea(+i.shutter||180,1,360)/360/(+i.fps||25),ns=(i,e)=>Zf*i*i/((+e.iso||800)*np(e))*2**(+e.nd||0),cb=(i,e)=>Math.sqrt(Math.max(0,i)/2**(+e.nd||0)*(+e.iso||800)*np(e)/Zf),wh=[.5,.7,1,1.4,2,2.8,4,5.6,8,11,16,22,32,45,64],ip=i=>i===1?"⅓":i===2?"⅔":"";function Hs(i){if(!(i>0))return"—";const e=Math.round(2*Math.log2(i)*3),t=Math.floor(e/3),n=t+2;return n<0?"abaixo de T0.5":n>=wh.length?"acima de T64":`T${wh[n]}${e-t*3?" "+ip(e-t*3):""}`}function Ui(i){const e=Math.round(i*3);if(!e)return"0";const t=Math.abs(e),n=Math.floor(t/3);return`${e>0?"+":"−"}${n||""}${ip(t%3)}`}const bn=i=>(i>=1e5?`${Math.round(i/1e3)} mil`:i>=1e4?`${(Math.round(i/100)/10).toLocaleString("pt-PT")} mil`:i>=100?Math.round(i/10)*10:i>=10?Math.round(i):(Math.round(i*10)/10).toLocaleString("pt-PT"))+" lx";function ub(i,e,t,n){const s=i.src.find(p=>p.id===e);if(!s||s.kind!=="light")return null;const r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,c=Math.hypot(r,a,o)||1,l=[r/c,a/c,o/c];let d;if(s.tube){const p=l[0]*s.axis[0]+l[1]*s.axis[1];d=s.I*Math.sqrt(Math.max(0,1-p*p))}else if(s.n===0)d=s.I;else{const p=l[0]*s.d[0]+l[1]*s.d[1]+l[2]*s.d[2];d=p>0?s.I*Math.pow(p,s.n):0}const h=d/s.area,f=.18*ns(+n.t||2.8,n)/Math.PI;return{L:h,stops:h>0?Math.log2(h/f):-1/0}}const Ac=[[-4,"#5B3FD0"],[-3,"#3A55E0"],[-2,"#2D8EE8"],[-1,"#2BB9C4"],[0,"#3FC46F"],[1,"#E3D33F"],[2,"#F2993A"],[3,"#E5484D"],[4,"#F4F1E8"]],db=Object.fromEntries(Ac.map(([i,e])=>[i,[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))]));function hb(i,{x0:e,y0:t,x1:n,y1:s,cells:r=9e3,cam:a=null,camZ:o=1.5,Ereq:c}){const l=Math.max(1,(n-e)*(s-t)),d=Math.max(.08,Math.sqrt(l/r)),h=Math.max(2,Math.ceil((n-e)/d)+1),f=Math.max(2,Math.ceil((s-t)/d)+1),p=new Float32Array(h*f);for(let E=0;E<f;E++)for(let v=0;v<h;v++){const w={x:e+v*d,y:t+E*d,z:tr};p[E*h+v]=Math.log2(Math.max(.001,ep(i,w,tp(w,a,o)).E)/c)}const g=ea(Math.floor(900/h),2,8),M=(h-1)*g,m=(f-1)*g,_=document.createElement("canvas");_.width=M,_.height=m;const b=_.getContext("2d"),L=b.createImageData(M,m),S=L.data,C=new Int8Array(M*m);for(let E=0;E<m;E++){const v=E/g,w=Math.min(f-2,Math.floor(v)),k=v-w;for(let U=0;U<M;U++){const H=U/g,V=Math.min(h-2,Math.floor(H)),te=H-V,O=p[w*h+V],ae=p[w*h+V+1],G=p[(w+1)*h+V],j=p[(w+1)*h+V+1],me=(O*(1-te)+ae*te)*(1-k)+(G*(1-te)+j*te)*k;C[E*M+U]=me<-4.5?-9:ea(Math.round(me),-4,4)}}for(let E=0;E<m;E++)for(let v=0;v<M;v++){const w=C[E*M+v],k=(E*M+v)*4;if(w===-9)continue;const U=v&&C[E*M+v-1]!==w||E&&C[(E-1)*M+v]!==w,[H,V,te]=db[w],O=U?.55:1;S[k]=H*O,S[k+1]=V*O,S[k+2]=te*O,S[k+3]=U?200:w===4?175:105}return b.putImageData(L,0,0),{url:_.toDataURL("image/png"),x:e,y:t,w:(h-1)*d,h:(f-1)*d}}const Za=()=>Math.random().toString(36).slice(2,10),vi=i=>i*Math.PI/180,Oi=(i,e,t)=>Math.max(e,Math.min(t,i)),Cl=i=>i.intensity==null||i.intensity===""?100:+i.intensity,es={parede:["Parede",4,.15],porta:["Porta",.9,.1],janela:["Janela",1.2,.15],mesa:["Mesa",1.4,.8],sofa:["Sofá",2,.9],cama:["Cama",2,1.6],cadeira:["Cadeira",.5,.5],balcao:["Balcão",3,.7],armario:["Armário",1.2,.6],estante:["Estante",1,.35],tapete:["Tapete",2,1.4],movel:["Outro móvel",.8,.5],vao:["Vão aberto",1,.15],carro:["Carro",4.5,1.8],barco:["Barco",4,1.5]},Ar={"Super 35":24.89,"Full frame":36,"APS-C":23.5,"Micro 4/3":17.3,"65 mm":54.12},Mo=[["","Sem gelatina",0,0],["Full CTO","Full CTO",159,0],["3/4 CTO","3/4 CTO",124,0],["1/2 CTO","1/2 CTO",81,0],["1/4 CTO","1/4 CTO",42,0],["1/8 CTO","1/8 CTO",20,0],["Full CTB","Full CTB",-131,0],["1/2 CTB","1/2 CTB",-68,0],["1/4 CTB","1/4 CTB",-30,0],["1/8 CTB","1/8 CTB",-12,0],["Plus Green","Plus Green",0,0],["Minus Green","Minus Green",0,0],["ND .3","ND 0.3 (−1 stop)",0,1],["ND .6","ND 0.6 (−2 stops)",0,2],["ND .9","ND 0.9 (−3 stops)",0,3]],Gs={sol:"Sol",janela:"Luz de janela",ceu:"Céu / ambiente"},Ah=Ph,Rh=Pp,Ll=[["auto","Da luz chave"],["2700","2700K"],["3200","3200K"],["4300","4300K"],["5600","5600K"],["6500","6500K"]];function ja(i){const e=Oi(i||5600,1e3,2e4)/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),s=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307;return`rgb(${[t,n,s].map(r=>Math.round(Oi(r,0,255))).join(",")})`}const Xs=i=>Mo.find(e=>e[0]===(i||""))||Mo[0],sp=(i,e)=>{const t=Xs(e)[2];return t?Math.round(1e6/(1e6/i+t)/50)*50:i};function fb(i,e,t,n={}){var bu,Eu;const{characters:s=[],base:r=""}=n,a={items:[],...t.data||{}},o={sel:null,view:null,drag:null,anim:null,playing:!1,markFor:null,viewCam:null,lux:!1};try{o.layers=!!localStorage.getItem("portal-lm-layers")}catch{}let c=[],l=[],d=[],h=[];const f=u=>l.find(x=>x.id===u),p=u=>{const x=String(u??"").replace(",",".").match(/\d+(?:\.\d+)?/);if(!x)return null;let y=+x[0];return y>3&&(y/=100),y>=.5&&y<=2.5?y:null},g=u=>String(u||"").trim().toLowerCase(),M=u=>{var y,R,P;const x=u&&h.find(N=>g(N.name)===g(u));return x?p((P=(R=(y=x.info)==null?void 0:y.wardrobe)==null?void 0:R.measures)==null?void 0:P.altura):null},m=u=>+u.h>0?+u.h:M(u.name),_=u=>u.map(x=>x.kind==="person"?{...x,ph:m(x)||void 0}:x),b=u=>`${u.toLocaleString("pt-PT",{minimumFractionDigits:2,maximumFractionDigits:2})} m`;Lp().then(()=>{ze&&Rt()});let L;const S=Sp({id:t.id,at:t.updated_at||null,get:()=>a,redraw:()=>mt(),root:i}),C=()=>{clearTimeout(L),L=setTimeout(()=>S.write(),500),xp()},E=u=>c.find(x=>x.id===u),v=wp({get:()=>a.items,set:u=>{a.items=u,a.items.some(x=>x.id===o.sel)||(o.sel=null)},after:()=>{mt(),C()},notify:u=>Mn(u)});a.limit==null&&(a.limit=!0);const w=()=>{var u,x;return((x=(u=a.versions)==null?void 0:u.find(y=>y.id===a.vid))==null?void 0:x.name)||"Versão 1"},k=[["light","Luzes",Xt.bulb],["camera","Câmaras",Xt.camera],["mod","Modificadores",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" stroke-dasharray="2 2"/></svg>'],["stand","Tripés",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M12 11l-7 10M12 11l7 10M12 11v10"/><circle cx="12" cy="4" r="1.5"/></svg>']],U=[["person","Pessoa",Xt.team],["natural","Luz natural",'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>'],["set","Décor",Xt.home]];i.innerHTML=`
    <div class="lm lm-full">
      <div class="lm-canvas" tabindex="0" aria-label="Mapa de luz"><svg data-svg xmlns="http://www.w3.org/2000/svg"></svg><div class="lm-3dmap" data-m3 hidden></div><div class="lm-scale"><i></i><span>1 m</span></div><div class="lm-hint" data-hint></div></div>
      <div class="lm-actions">
        ${a.shot_id||a.location_id?'<span class="lm-links" data-links></span>':""}
        <label class="lm-limit" title="Ligado: só o que está na lista de equipamento. Desligado: também o catálogo geral, e o que juntares entra sozinho na lista."><input type="checkbox" data-limit ${a.limit?"checked":""}><span class="lm-sw"></span><span data-limitlabel>${a.limit?"Só a lista de equipamento":"Lista + catálogo geral"}</span></label>
        <button type="button" class="lm-ab" data-undo title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button type="button" class="lm-ab${o.lux?" on":""}" data-lux aria-pressed="${o.lux}" title="Lux na cara de cada pessoa, diafragma e mapa de calor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="M12 9v3M4 20h16"/></svg><span class="lm-abl">Lux</span></button>
        <button type="button" class="lm-ab" data-map3d aria-pressed="false" title="Ver e mexer no mapa em 3D (subir, descer, rodar e apontar as luzes)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span class="lm-abl">3D</span></button>
        <button type="button" class="lm-ab${(bu=a.sun)!=null&&bu.lat?" has":""}" data-sunb aria-pressed="false" title="Onde e quando: o sol no décor à hora de filmar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span class="lm-abl">Sol</span></button>
        <button type="button" class="lm-ab" data-fit title="Ver tudo">${Xt.fit}</button>
        <button type="button" class="lm-ab" data-png title="Exportar imagem">PNG</button>
        <button type="button" class="lm-ab primary" data-pdf>${Xt.open} PDF</button>
        ${n.onOptions?`<button type="button" class="lm-ab" data-opt title="Opções" aria-label="Opções">${Xt.dots}</button>`:""}
      </div>
      <div class="pv-tools lm-tools" role="toolbar" aria-label="Juntar ao mapa">
        ${k.map(([u,x,y])=>`<button type="button" data-tool="${u}" title="${x}" aria-haspopup="dialog">${y}<span>${x}</span></button>`).join("")}
        <hr>
        ${U.map(([u,x,y])=>`<button type="button" data-tool="${u}" title="${x}" aria-haspopup="dialog">${y}<span>${x}</span></button>`).join("")}
        <hr>
        <button type="button" data-layers-t title="Camadas: ligar e desligar luzes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Camadas</span></button>
        <button type="button" data-drawer-t title="Legenda, consumo e material">${Xt.list}<span>Legenda</span></button>
        <hr>
        <button type="button" class="lm-versb" data-versb title="Versões deste mapa (sol, nublado…)"><b data-vname>${ge(w())}</b> ▾</button>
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
    </div>`;const H=i.querySelector("[data-svg]"),V=i.querySelector(".lm-canvas"),te=()=>{const u=new Map,x=new Set,y=R=>R&&u.set(R,(u.get(R)||0)+1);return a.items.forEach(R=>{if(R.kind==="camera"&&R.shot_id){[R.gear_id,R.lens_id,R.stand_id].forEach(P=>{P&&!x.has(P)&&(x.add(P),y(P))});return}[R.gear_id,R.lens_id,R.mod_id,R.acc_id,R.stand_id].forEach(y)}),u},O=u=>{const x=E(u.gear_id),y=(x==null?void 0:x.specs)||{},R=y.cct?Oi(+u.cct||y.cct[1],y.cct[0],y.cct[1]):+u.cct||+u.temp||5600,P=sp(R,u.gel),N=E(u.mod_id),I=E(u.acc_id),D=rs(N),q=rs(I),J=Lh(x);let ce=Ip(x?wc(x,y).beam:+u.beam||50,D,q,u,J);y.type==="Prático"&&!D&&(ce=360);const Q=Xs(u.gel)[3],ie=Oi(Cl(u),0,100)/100/Math.pow(2,Q),ee=+y.watts||0,xe=u.off?0:ee*(["HMI"].includes(y.type)?1:Math.max(.08,Oi(Cl(u),0,100)/100)),ue=y.color==="rgb"&&u.rgb?u.rgb:ja(P);return{g:x,s:y,cct:R,k:P,beam:ce,level:ie,watts:ee,draw:xe,color:ue,mod:N,acc:I,m:D,ma:q,F:J}},ae=(u,x,y)=>x==="acc_id"?Dp(E(u.gear_id),E(u.mod_id),y,c):Fp(E(u.gear_id),y,c),G=()=>{let u=0,x=0,y=0;const R={};return a.items.forEach(P=>{var N;P.kind==="light"&&(R[P.id]="L"+ ++u),P.kind==="camera"&&(R[P.id]=P.shot_id&&((N=f(P.shot_id))==null?void 0:N.code)||P.code||"C"+ ++x),P.kind==="natural"&&(R[P.id]="N"+ ++y)}),R},j=()=>a.items.find(u=>u.kind==="camera"&&u.id===o.viewCam)||a.items.find(u=>u.kind==="camera"&&u.id===o.sel)||a.items.find(u=>u.kind==="camera")||null,me=(u=j())=>({...lb,wb:5600,...a.expo||{},...(u==null?void 0:u.expo)||{}}),K=(u,x,y)=>{if(u){const R=a.items.find(P=>P.id===u.id)||u;R.expo={...R.expo||{},[x]:y}}else a.expo={...a.expo||{},[x]:y}};let re=null,le=null,we="",$e=null;const ne=u=>u.height==null||u.height===""?1.5:+u.height,Le=u=>u.ph?Math.round(u.ph*.93*100)/100:tr,Ie=u=>u.find(x=>x.kind==="camera"&&x.id===o.viewCam)||u.find(x=>x.kind==="camera"&&x.id===o.sel)||u.find(x=>x.kind==="camera")||null,Ve=u=>sb(u,{info:O,G:E});function Ae(u,x,y){const R={x:u.x,y:u.y,z:Le(u)},P=me(y?a.items.find(q=>q.id===y.id)||y:null),N=ep(x,R,y?tp(R,y,ne(y)):null),I=N.parts[0],D=N.E-((I==null?void 0:I.E)||0);return{E:N.E,parts:N.parts,N:cb(N.E,P),rel:N.E>0?Math.log2(N.E/ns(+P.t,P)):-1/0,key:I,ratio:I&&D>I.E*.02?N.E/D:null}}const tt=u=>u>=-4.5?Ac.find(([x])=>x===Math.max(-4,Math.min(4,Math.round(u))))[1]:"#8A8A99",Dt=(u,x=G())=>{var R;const y=a.items.find(P=>P.id===u);return y?y.kind==="mod"?((R=E(y.gear_id))==null?void 0:R.name)||"Rebatedor":`${x[u]||""}${y.kind==="natural"?` ${Gs[y.type]||""}`:""}`.trim():"?"},Ye=u=>(u>=10?Math.round(u):Math.round(u*10)/10).toLocaleString("pt-PT");function ft(){let u=1/0,x=1/0,y=-1/0,R=-1/0;if(a.items.forEach(q=>[q,...q.path||[]].forEach(J=>{u=Math.min(u,J.x),x=Math.min(x,J.y),y=Math.max(y,J.x),R=Math.max(R,J.y)})),!Number.isFinite(u))return null;const P=(u+y)/2,N=(x+R)/2,I=Math.min(30,(y-u)/2+3),D=Math.min(30,(R-x)/2+3);return{x0:P-I,y0:N-D,x1:P+I,y1:N+D}}const nt=[[0,"Sem"],[1,"0.3"],[2,"0.6"],[3,"0.9"],[4,"1.2"],[5,"1.5"],[6,"1.8"],[7,"2.1"]];let Je=(()=>{try{return matchMedia("(max-width: 700px)").matches}catch{return!1}})();function At(u){const x=i.querySelector("[data-luxp]");if(x.hidden=!o.lux,!o.lux){x.innerHTML="";return}const y=me();if(u||!x.querySelector("[data-luxdyn]")){x.innerHTML=`<div class="lm-lux-h" data-luxmin role="button" tabindex="0" title="Encolher / abrir"><b>Lux na cara</b><span data-luxwho></span><button type="button" class="lm-cv-x" data-luxx aria-label="Fechar o Lux" title="Fechar">${Xt.close}</button></div>
        <div class="lm-lux-f">
          <label>ISO<input data-ex="iso" type="number" min="25" max="25600" step="1" value="${y.iso}"></label>
          <label>fps<input data-ex="fps" type="number" min="1" max="240" step="any" value="${y.fps}"></label>
          <label>Obturador<input data-ex="shutter" type="number" min="1" max="360" step="0.5" value="${y.shutter}"></label>
          <label title="ND na câmara (filtro na matte box ou interno)">ND<select data-ex="nd">${nt.map(([J,ce])=>`<option value="${J}" ${J===+y.nd?"selected":""}>${ce}</option>`).join("")}</select></label>
          <label title="O diafragma a que queres filmar: o mapa de calor mostra os stops acima e abaixo dele">Diafragma<select data-ex="t">${Rl.map(J=>`<option value="${J}" ${J===+y.t?"selected":""}>T${J}</option>`).join("")}</select></label>
          <label title="Balanço de brancos da câmara">Balanço<select data-ex="wb">${Ll.map(([J,ce])=>`<option value="${J}" ${String(J)===String(y.wb)?"selected":""}>${ce}</option>`).join("")}</select></label>
        </div><p class="lm-lux-cam" data-luxcam></p><div data-luxdyn></div>
        <p class="lm-lux-n">Aproximado: fichas técnicas ou estimativa pelo consumo. Confirma com o fotómetro.</p>`,x.querySelectorAll("[data-ex]").forEach(J=>{J.addEventListener("focus",()=>v.push("exposição"),{once:!0}),J.addEventListener(J.tagName==="SELECT"?"change":"input",()=>{const ce=J.dataset.ex,Q=ce==="wb"&&J.value==="auto"?"auto":Number(J.value);ce!=="wb"&&!(Q>0)&&ce!=="nd"||(K(j(),ce,Q),an(),Rn(),C())})}),x.querySelector("[data-luxx]").onclick=J=>{J.stopPropagation(),pt(!1)};const q=()=>{Je=!Je,At()};x.querySelector("[data-luxmin]").onclick=q,x.querySelector("[data-luxmin]").onkeydown=J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),q())}}x.classList.toggle("min",Je),x.querySelectorAll("[data-ex]").forEach(q=>{document.activeElement!==q&&(q.value=String(y[q.dataset.ex]??""))});const R=Kn(),P=Ie(R),N=G(),I=ns(+y.t,y);x.querySelector("[data-luxcam]").textContent=P?`Exposição da câmara ${N[P.id]||""} (cada câmara tem a sua)`:"Exposição de referência do mapa",x.querySelector("[data-luxwho]").textContent=Je?`T${y.t} · ${bn(I)}`:`a ${tr.toLocaleString("pt-PT")} m${P?`, virada para ${N[P.id]||"a câmara"}`:""}`;const D=+y.shutter/360/(+y.fps||25);x.querySelector("[data-luxdyn]").innerHTML=`<p class="lm-lux-req">Para <b>T${y.t}</b> a cara precisa de <b>${bn(I)}</b><small>1/${Math.round(1/D)} s${+y.nd?` · ND −${y.nd} stops`:""}</small></p>
      <div class="lm-lux-b">${Ac.map(([q,J])=>`<span title="${q?Ui(q)+" stop"+(Math.abs(q)>1?"s":""):"No diafragma"}"><i style="background:${J}"></i><b>${q?Ui(q):"0"}</b><small>${bn(I*2**q).replace(" lx","")}</small></span>`).join("")}</div>`}const Gt=`portal-lm-view-${t.id}`,jt=(()=>{try{const u=JSON.parse(localStorage.getItem(Gt)||"null");return u&&[u.cx,u.cy,u.k].every(Number.isFinite)?u:null}catch{return null}})();let bt=0,Qt=(jt==null?void 0:jt.pose)||null;function Vt(){clearTimeout(bt),bt=setTimeout(()=>{const u=o.view;if(!u)return;const{w:x,h:y}=Ue();if(x){o.map3d&&(Pt!=null&&Pt.pose)&&(Qt=Pt.pose()||Qt);try{localStorage.setItem(Gt,JSON.stringify({cx:(x/2-u.x)/u.k,cy:(y/2-u.y)/u.k,k:u.k,m3:!!o.map3d,pose:Qt,vc:o.viewCam||null,hu:!!o.hideUnder}))}catch{}}},300)}function On(){const u=jt,{w:x,h:y}=Ue();if(!u||!x){Tt();return}o.view={k:u.k,x:x/2-u.cx*u.k,y:y/2-u.cy*u.k},o.hideUnder=!!u.hu,u.vc&&!o.viewCam&&a.items.some(R=>R.id===u.vc&&R.kind==="camera")&&(o.viewCam=u.vc),mt(),u.m3&&oa(!0)}const Nn=Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Lisbon";let rn=null,W=null,yn="",zt="";const vt=()=>!!(a.sun&&Number.isFinite(+a.sun.lat)),Oe=()=>{const u=a.sun,x=[u.date,u.lat,u.lng,u.tz].join("|");return(rn==null?void 0:rn.key)!==x&&(rn={key:x,d:ko(u.date,+u.lat,+u.lng,u.tz||Nn)}),rn.d},Kt=()=>{const u=a.sun,x=Bp(zp(u.date,u.time,u.tz||Nn),+u.lat,+u.lng);return{...x,lux:Hp(x.el,u.sky),cct:$p(x.el)}},et=()=>{const u=a.items.filter(y=>y.kind==="person"||y.kind==="camera"),x=u.length?u:a.items.filter(y=>y.kind!=="set");return x.length?{x:x.reduce((y,R)=>y+R.x,0)/x.length,y:x.reduce((y,R)=>y+R.y,0)/x.length}:{x:0,y:0}},rt=(u,x)=>{const y=vi(u.rot||0),R=[-Math.sin(y),Math.cos(y)],P=(x.x-u.x)*R[0]+(x.y-u.y)*R[1]>=0?1:-1;return[R[0]*P,R[1]*P]};function F(){if(!vt()||a.sun.auto===!1)return;const u=Kt();let x=a.items.find(P=>P.kind==="natural"&&P.type==="sol"&&P.auto);x||(x={id:Za(),kind:"natural",type:"sol",auto:!0,notes:""},a.items.push(x));const y=Gp(u.az,+a.sun.north||0),R=et();Object.assign(x,{indoor:a.sun.ie==="int",rot:Math.round(y),elev:Math.max(1,Math.round(u.el)),cct:u.cct,lux:u.lux,intensity:u.el>0?100:0,x:Math.round((R.x-Math.cos(vi(y))*6)*10)/10,y:Math.round((R.y-Math.sin(vi(y))*6)*10)/10})}function T(){const u=a.sun;if(!vt()||!ga[u.under]||o.hideUnder)return"";const x=[u.lat,u.lng,u.under,u.north,u.ox,u.oy,u.op].join("|");return x!==yn&&(yn=x,zt=`<g opacity="${u.op??.55}" transform="translate(${+u.ox||0} ${+u.oy||0}) rotate(${-(+u.north||0)})" pointer-events="none">${Vp(+u.lat,+u.lng,u.under).map(y=>`<image href="${ge(y.url)}" x="${y.x.toFixed(2)}" y="${y.y.toFixed(2)}" width="${(y.s+.02).toFixed(2)}" height="${(y.s+.02).toFixed(2)}" preserveAspectRatio="none"/>`).join("")}<circle r="0.25" fill="none" stroke="#ffd76a" stroke-width="0.06"/></g>`),zt}function Z(u){if(!vt()||a.sun.ie!=="int")return"";const x=Kt();if(x.el<=1)return"";const y=et(),R=+a.sun.north||0;return u.filter(P=>P.kind==="set"&&P.piece==="janela").map(P=>{const N=Nu(P,rt(P,y),x.az,x.el,R,...ki(P));return N?`<polygon points="${N.map(I=>I.map(D=>D.toFixed(2)).join(",")).join(" ")}" fill="#ffd76a" fill-opacity="0.22" stroke="#ffd76a" stroke-opacity="0.5" stroke-width="0.02" pointer-events="none"/>`:""}).join("")}function ye(u=132){const x=a.sun,y=Oe(),R=Kt(),P=+x.north||0,N=u/2-14,I=u/2,D=(fe,be)=>{const Xe=vi(zo(fe,P)),Ct=N*(1-Math.max(0,be)/90);return[I+Math.cos(Xe)*Ct,I+Math.sin(Xe)*Ct]},q=y.path.filter(fe=>fe.el>-.5),J=q.map(fe=>D(fe.az,fe.el).map(be=>be.toFixed(1)).join(",")).join(" "),ce=q.filter(fe=>fe.m%120===0).map(fe=>{const[be,Xe]=D(fe.az,fe.el);return`<circle cx="${be}" cy="${Xe}" r="1.6" fill="#ffd76a"/><text x="${be}" y="${Xe-4}" font-size="8" text-anchor="middle" fill="#cfcab8">${fe.m/60}h</text>`}).join(""),Q=vi(zo(0,P)),ie=[[0,"N"],[90,"E"],[180,"S"],[270,"O"]].map(([fe,be])=>{const Xe=vi(zo(fe,P));return`<text x="${I+Math.cos(Xe)*(N+8)}" y="${I+Math.sin(Xe)*(N+8)+3}" font-size="9" font-weight="${be==="N"?800:600}" text-anchor="middle" fill="${be==="N"?"#ff8a7a":"#9a978c"}">${be}</text>`}).join(""),ee=Ie(a.items),xe=ee?(()=>{const fe=vi(ee.rot||0);return`<line x1="${I}" y1="${I}" x2="${I+Math.cos(fe)*N*.95}" y2="${I+Math.sin(fe)*N*.95}" stroke="#8a95ff" stroke-width="2" stroke-linecap="round"/>`})():"",ue=R.el>-.5?(()=>{const[fe,be]=D(R.az,R.el);return`<line x1="${I}" y1="${I}" x2="${fe}" y2="${be}" stroke="#ffd76a" stroke-opacity="0.5"/><circle cx="${fe}" cy="${be}" r="6" fill="#ffd76a" stroke="#101017" stroke-width="1.5"/>`})():"";return`<svg viewBox="0 0 ${u} ${u}" width="${u}" height="${u}" aria-hidden="true"><circle cx="${I}" cy="${I}" r="${N}" fill="rgba(16,16,23,.55)" stroke="rgba(244,241,232,.25)"/><circle cx="${I}" cy="${I}" r="${N*(1-30/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><circle cx="${I}" cy="${I}" r="${N*(1-60/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><line x1="${I}" y1="${I}" x2="${I+Math.cos(Q)*N}" y2="${I+Math.sin(Q)*N}" stroke="#ff8a7a" stroke-opacity="0.45"/>${ie}${J?`<polyline points="${J}" fill="none" stroke="#ffd76a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 2"/>`:""}${ce}${xe}${ue}</svg>`}function _e(){const u=i.querySelector("[data-sundial]");if(!u)return;const x=vt()&&!o.sunOpen&&!o.map3d;if(u.hidden=!x,!x)return;const y=Kt();u.innerHTML=`${ye()}<span>${ge(a.sun.time)} · ${y.el>0?`${Oo(y.az)} ${Math.round(y.el)}°`:"sol posto"}${a.sun.ie==="int"?" · interior":""}</span>`;const R=i.querySelector("[data-undertog]");R&&(R.hidden=!(vt()&&ga[a.sun.under]&&!o.map3d),R.classList.toggle("on",!o.hideUnder),R.textContent=o.hideUnder?"Mostrar o mapa por baixo":"Tirar o mapa por baixo")}const Ee=()=>{const u=a.sun,x=Oe(),y=Kt(),R=+u.north||0,P=G(),N=[];N.push(y.el>0?`<b>☀ ${ge(u.time)}</b> — vem de ${Oo(y.az)} (${Math.round(y.az)}°), ${Math.round(y.el)}° de altura · ${bn(y.lux)} · ${y.cct}K`:`<b>${ge(u.time)}</b> — o sol está abaixo do horizonte (${Math.round(y.el)}°)`),x.polar?N.push(x.polar==="dia"?"Sol o dia todo.":"O sol não nasce neste dia."):N.push(`Nasce ${ma(x.rise)} · põe-se ${ma(x.set)} · mais alto às ${ma(x.noon)} (${Math.round(x.maxEl)}°)`),(x.goldenPm||x.goldenAm)&&N.push(`Golden hour ${[x.goldenAm,x.goldenPm].filter(Boolean).join(" e ")} · blue hour ${[x.blueAm,x.bluePm].filter(Boolean).join(" e ")}`),a.items.filter(D=>D.kind==="camera").forEach(D=>{const q=Iu(D.rot||0,R);N.push(`<span class="lm-sun-cam">${ge(P[D.id]||"Câmara")}</span> aponta para ${Oo(q)}: ${ge(Op(y.az,y.el,q).txt)}`)}),u.ie==="int"&&!a.items.some(D=>D.kind==="set"&&D.piece==="janela")&&N.push("Interior sem janelas na planta: o sol não entra. Desenha as janelas (Décor → Janela).");const I=et();return u.ie==="int"&&a.items.filter(D=>D.kind==="set"&&D.piece==="janela").forEach((D,q)=>{const J=kp(x,D,rt(D,I),R),ce=!!Nu(D,rt(D,I),y.az,y.el,R,...ki(D));N.push(`Janela ${q+1}: ${J?`sol direto ${J}${ce?" · <b>agora entra</b>":""}`:"sem sol direto neste dia"}`)}),u.wx&&N.push(`Tempo previsto: ${ge(u.wx)}`),N.map(D=>`<p>${D}</p>`).join("")};async function Ne(){if(W)return W;const{data:u}=await En.from("locations").select("id, name, info").eq("project_id",e.id).order("name"),{placeAddr:x}=await Vs(async()=>{const{placeAddr:y}=await import("./studio-0UpvSaYf.js").then(R=>R.aq);return{placeAddr:y}},__vite__mapDeps([4,2,3,1,5]));return W=(u||[]).map(y=>{var R;return{id:y.id,name:y.name,geo:((R=y.info)==null?void 0:R.geo)||null,addr:x(e,y,u)}}),W}async function de(){var D;const u=await Ne();let x=a.location_id||null,y="",R="";const P=a.shot_id||((D=a.items.find(q=>q.kind==="camera"&&q.shot_id))==null?void 0:D.shot_id);if(P){const{data:q}=await En.from("shots").select("scene_id").eq("id",P).maybeSingle();if(q!=null&&q.scene_id){const{data:J}=await En.from("scenes").select("location_id, time_of_day, int_ext").eq("id",q.scene_id).maybeSingle();J&&(x||(x=J.location_id),y=J.time_of_day||"",R=/^INT/i.test(J.int_ext||"")?"int":/EXT/i.test(J.int_ext||"")?"ext":"")}}const N=u.find(q=>q.id===x)||null;let I=new Date().toISOString().slice(0,10);try{const{shootDays:q}=await Vs(async()=>{const{shootDays:ie}=await import("./shootdays-DTYdri-m.js");return{shootDays:ie}},__vite__mapDeps([5,2,3])),J=ie=>String(ie||"").trim().toLowerCase(),ce=(await q(e)).filter(ie=>ie.date&&ie.date>=I),Q=N&&ce.find(ie=>J(ie.place)===J(N.name))||ce[0];Q&&(I=Q.date)}catch{}return{loc:N,date:I,tod:y,ie:R||(a.items.some(q=>q.kind==="set"&&q.piece==="janela")?"int":"ext")}}async function pe(u,x,y){const R=i.querySelector("[data-sun-st]");R&&(R.textContent="A procurar o sítio…");let P=x!=null&&x.geo?{lat:x.geo.lat,lng:x.geo.lng,label:x.geo.label}:null;if(!P){const{geocode:I}=await Vs(async()=>{const{geocode:q}=await import("./studio-0UpvSaYf.js").then(J=>J.ap);return{geocode:q}},__vite__mapDeps([4,2,3,1,5])),D=y||(x==null?void 0:x.addr);P=D?await I(D):null}if(!P)return R&&(R.textContent=x?`${x.name} não tem morada (ou não a encontrei). Escreve a morada ou cola um link do Google Maps.`:"Não encontrei esse sítio."),!1;Object.assign(u,{loc_id:(x==null?void 0:x.id)||null,label:(x==null?void 0:x.name)||String(P.label||y).split(",").slice(0,2).join(","),lat:Math.round(P.lat*1e6)/1e6,lng:Math.round(P.lng*1e6)/1e6});const N=await Uu(u.lat,u.lng,u.date);return u.tz=N.tz,N.sky?(u.sky=N.sky,u.wx=(Bo.find(I=>I[0]===N.sky)||[])[1]+(N.cloud!=null?` (nuvens ${Math.round(N.cloud)}%)`:"")):delete u.wx,!0}function Te(){var u;rn=null,F(),(u=i.querySelector("[data-sunb]"))==null||u.classList.toggle("has",vt()),an(),B(),C()}function B(){const u=i.querySelector("[data-sun-info]");u&&vt()&&(u.innerHTML=Ee());const x=i.querySelector("[data-sun-dial]");x&&vt()&&(x.innerHTML=ye(150));const y=i.querySelector("[data-sun-tl]");y&&vt()&&(y.textContent=a.sun.time)}async function he(){const u=i.querySelector("[data-sunp]");if(u.hidden=!o.sunOpen,!o.sunOpen){u.innerHTML="";return}u.innerHTML='<p class="lm-sun-wait">A preparar…</p>';const x=await Ne();if(!vt()){const ie=await de(),ee={date:ie.date,time:"12:00",north:0,under:"mapa",op:.55,ox:0,oy:0,sky:"limpo",auto:!0,ie:ie.ie};u.innerHTML='<p class="lm-sun-wait">A procurar o sítio…</p>',ie.loc&&await pe(ee,ie.loc)?(ee.time=Du(ie.tod,ko(ee.date,ee.lat,ee.lng,ee.tz)),a.sun=ee,rn=null,F(),C()):o.sunDraft=ee}const y=a.sun||o.sunDraft,R=vt(),P=R?Oe():null,N=R&&P.rise!=null?Math.max(0,Math.floor((P.rise-60)/15)*15):0,I=R&&P.set!=null?Math.min(1435,Math.ceil((P.set+90)/15)*15):1435;u.innerHTML=`<div class="lm-lux-h"><b>Sol · onde e quando</b><span class="small">${R?ge(y.label||""):""}</span><button type="button" class="lm-cv-x" data-sunx aria-label="Fechar" title="Fechar">${Xt.close}</button></div>
      <div class="lm-sun-g">
        <label class="lm-sun-w">Sítio<select data-sun-loc><option value="">${x.length?"— escolher décor —":"—"}</option>${x.map(ie=>`<option value="${ie.id}" ${ie.id===y.loc_id?"selected":""}>${ge(ie.name)}${ie.geo||ie.addr?"":" (sem morada)"}</option>`).join("")}<option value="_q" ${R&&!y.loc_id?"selected":""}>Outro sítio (morada ou link)…</option></select></label>
        <div class="lm-sun-q" data-sun-qrow ${R&&!y.loc_id?"":"hidden"}><input data-sun-q placeholder="Morada, sítio ou link do Google Maps" value="${R&&!y.loc_id?ge(y.label||""):""}"><button type="button" class="btn sm" data-sun-find>Procurar</button></div>
        <p class="small muted" data-sun-st>${R?"":"Escolhe o décor (com morada) ou escreve onde é."}</p>
      </div>
      ${R?`<div class="lm-sun-top"><div class="lm-sun-dial" data-sun-dial>${ye(150)}</div><div class="lm-sun-info" data-sun-info>${Ee()}</div></div>
      <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${ge(y.date)}"></label><label>Hora<input type="time" step="300" data-sun-k="time" value="${ge(y.time)}"></label>
        <label>Céu<select data-sun-k="sky">${Bo.map(([ie,ee])=>`<option value="${ie}" ${ie===(y.sky||"limpo")?"selected":""}>${ee}</option>`).join("")}</select></label></div>
      <label class="lm-sun-r">Ao longo do dia <b data-sun-tl>${ge(y.time)}</b><input type="range" data-sun-k="tmin" min="${N}" max="${I}" step="5" value="${Fu(y.time)}"></label>
      <div class="lm-sun-f3"><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${y.ie==="int"?"selected":""}>Interior</option></select></label>
        ${(()=>{const ie=Ie(a.items);if(!ie)return"";const ee=Iu(ie.rot||0,+y.north||0),xe=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];return`<label class="lm-sun-w2">${ge(G()[ie.id]||"Câmara")} aponta para<select data-sun-k="camdir">${xe.map((ue,fe)=>`<option value="${fe*22.5}" ${Math.round(ee/22.5)%16===fe?"selected":""}>${ue}</option>`).join("")}</select></label>`})()}</div>
      <label class="lm-sun-r">Norte da planta <b data-sun-nl>${Math.round(+y.north||0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+y.north||0)}"></label>
      <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${y.under==="mapa"?"selected":""}>Mapa</option><option value="sat" ${y.under==="sat"?"selected":""}>Satélite</option></select></label>
        <label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+y.ox||0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+y.oy||0}"></label></div>
      <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${y.op??.55}"></label>
      <label class="check"><input type="checkbox" data-sun-k="auto" ${y.auto!==!1?"checked":""}> Pôr este sol no mapa (luz, Lux e 3D seguem a hora)</label>
      <p class="small muted lm-sun-hint">Roda o norte até a planta bater com o mapa por baixo (o círculo amarelo é a morada; "Mover" acerta o sítio). ${ga[y.under]?ge(ga[y.under].credit):""}</p>`:""}`,u.querySelector("[data-sunx]").onclick=()=>oe(!1);const D=u.querySelector("[data-sun-dial]");D&&(D.onpointerdown=ie=>{const ee=D.getBoundingClientRect(),xe=ee.left+ee.width/2,ue=ee.top+ee.height/2,fe=Math.atan2(ie.clientY-ue,ie.clientX-xe),be=+a.sun.north||0;D.setPointerCapture(ie.pointerId),D.classList.add("drag"),D.onpointermove=Xe=>{const Ct=Math.atan2(Xe.clientY-ue,Xe.clientX-xe);a.sun.north=Math.round(((be-(Ct-fe)*180/Math.PI)%360+540)%360-180);const dt=u.querySelector('[data-sun-k="north"]');dt&&(dt.value=a.sun.north),u.querySelector("[data-sun-nl]").textContent=`${a.sun.north}°`,yn="",Te()},D.onpointerup=()=>{D.onpointermove=null,D.classList.remove("drag"),he()}});const q=u.querySelector("[data-sun-loc]"),J=u.querySelector("[data-sun-qrow]"),ce=async(ie,ee)=>{const xe=a.sun?{...a.sun}:{...o.sunDraft};await pe(xe,ie,ee)&&(a.sun||(xe.time=Du("",ko(xe.date,xe.lat,xe.lng,xe.tz))),a.sun=xe,delete o.sunDraft,Te(),he())};q.onchange=()=>{const ie=q.value;J.hidden=ie!=="_q",ie&&ie!=="_q"?ce(x.find(ee=>ee.id===ie)):ie==="_q"&&u.querySelector("[data-sun-q]").focus()};const Q=()=>{const ie=u.querySelector("[data-sun-q]").value.trim();ie&&ce(null,ie)};u.querySelector("[data-sun-find]").onclick=Q,u.querySelector("[data-sun-q]").onkeydown=ie=>{ie.key==="Enter"&&(ie.preventDefault(),Q())},u.querySelectorAll("[data-sun-k]").forEach(ie=>{ie.addEventListener(ie.type==="range"?"input":"change",async()=>{const ee=ie.dataset.sunK,xe=a.sun;if(xe){if(ee==="tmin"){xe.time=ma(+ie.value);const ue=u.querySelector('[data-sun-k="time"]');ue&&(ue.value=xe.time)}else if(ee==="auto"){if(xe.auto=ie.checked,!ie.checked){const ue=a.items.find(fe=>fe.kind==="natural"&&fe.type==="sol"&&fe.auto);ue&&a.items.splice(a.items.indexOf(ue),1)}}else if(ee==="north"||ee==="op"||ee==="ox"||ee==="oy")xe[ee]=+ie.value,ee==="north"&&(u.querySelector("[data-sun-nl]").textContent=`${Math.round(xe.north)}°`);else if(ee==="camdir"){const ue=Ie(a.items);if(ue){xe.north=Math.round(((+ie.value-(ue.rot||0)-90)%360+540)%360-180);const fe=u.querySelector('[data-sun-k="north"]');fe&&(fe.value=xe.north),u.querySelector("[data-sun-nl]").textContent=`${xe.north}°`}}else if(xe[ee]=ie.value,ee==="time"){const ue=u.querySelector('[data-sun-k="tmin"]');ue&&(ue.value=Fu(xe.time))}if(ee==="date"){const ue=await Uu(xe.lat,xe.lng,xe.date);xe.tz=ue.tz,ue.sky?(xe.sky=ue.sky,xe.wx=(Bo.find(fe=>fe[0]===ue.sky)||[])[1]+(ue.cloud!=null?` (nuvens ${Math.round(ue.cloud)}%)`:"")):delete xe.wx,rn=null,Te(),he();return}Te()}})})}function oe(u){o.sunOpen=u;const x=i.querySelector("[data-sunb]");x.classList.toggle("on",u),x.setAttribute("aria-pressed",String(u)),he(),_e()}const Re=()=>Math.random().toString(36).slice(2,9);function Se(){var u;(u=a.versions)!=null&&u.length||(a.vid=a.vid||Re(),a.versions=[{id:a.vid,name:"Versão 1"}],a.vdata={}),a.vdata||(a.vdata={})}function Ce(u){if(Se(),u===a.vid||!a.vdata[u])return;a.vdata[a.vid]={items:a.items,sun:a.sun||null};const x=a.vdata[u];a.items=x.items||[],a.sun=x.sun||void 0,a.sun||delete a.sun,delete a.vdata[u],a.vid=u,o.sel=null,v.clear(),rn=null,yn="",mt(),C(),ut(),o.sunOpen&&he(),Mn(`Versão: ${w()}`)}function Ze(u){Se();const x=Re(),y=JSON.parse(JSON.stringify({items:a.items,sun:a.sun||null}));a.vdata[a.vid]={items:a.items,sun:a.sun||null},a.versions.push({id:x,name:`Versão ${a.versions.length+1}`}),a.items=y.items,a.sun=y.sun||void 0,a.sun||delete a.sun,a.vid=x,v.clear(),mt(),C(),ut()}function ut(){var R;const u=i.querySelector("[data-vname]");u&&(u.textContent=w());const x=i.querySelector("[data-versp]");if(!x||x.hidden)return;const y=(R=a.versions)!=null&&R.length?a.versions:[{id:a.vid||"",name:"Versão 1"}];x.innerHTML=`<div class="lm-lux-h"><b>Versões deste mapa</b><button type="button" class="lm-cv-x" data-versx aria-label="Fechar" title="Fechar">${Xt.close}</button></div>
      <p class="small muted">Cada versão tem as suas luzes, posições e sol (ex.: "Sol" e "Nublado"). Muda-se aqui; o resto do Studio vê a que estiver escolhida.</p>
      <div class="lm-vers-l">${y.map(P=>`<div class="lm-vers-r${P.id===(a.vid||y[0].id)?" on":""}"><button type="button" class="lm-vers-go" data-vgo="${P.id}">${P.id===(a.vid||y[0].id)?"●":"○"}</button><input value="${ge(P.name)}" data-vren="${P.id}" aria-label="Nome da versão">${y.length>1&&P.id!==a.vid?`<button type="button" class="icon-btn sm" data-vdel="${P.id}" aria-label="Apagar a versão" title="Apagar a versão">${Xt.trash}</button>`:""}</div>`).join("")}</div>
      <button type="button" class="btn primary sm" data-vnew>${Xt.plus} Nova versão (cópia desta)</button>`,x.querySelector("[data-versx]").onclick=()=>{x.hidden=!0},x.querySelector("[data-vnew]").onclick=()=>{var P;Ze(),(P=x.querySelector(`[data-vren="${a.vid}"]`))==null||P.select()},x.querySelectorAll("[data-vgo]").forEach(P=>{P.onclick=()=>Ce(P.dataset.vgo)}),x.querySelectorAll("[data-vren]").forEach(P=>{P.onchange=()=>{Se();const N=a.versions.find(D=>D.id===P.dataset.vren)||a.versions[0];N.name=P.value.trim()||N.name,C();const I=i.querySelector("[data-vname]");I&&(I.textContent=w())},P.onkeydown=N=>{N.key==="Enter"&&P.blur(),N.stopPropagation()}}),x.querySelectorAll("[data-vdel]").forEach(P=>{P.onclick=async()=>{const N=a.versions.find(I=>I.id===P.dataset.vdel);!N||!await Do(`Apagar a versão "${N.name}"? As luzes e o sol dessa versão perdem-se.`)||(a.versions=a.versions.filter(I=>I.id!==N.id),delete a.vdata[N.id],C(),ut())}})}function Me(){var N;const u=i.querySelector("[data-layers]");if(!u||(u.hidden=!o.layers,(N=i.querySelector("[data-layers-t]"))==null||N.classList.toggle("on",!!o.layers),!o.layers))return;const x=G(),y=a.items.filter(I=>I.kind==="light"||I.kind==="natural"),R=JSON.stringify(y.map(I=>[I.id,I.off,I.intensity,I.gear_id,I.cct,I.type,o.sel===I.id]));if(u.dataset.sig===R)return;u.dataset.sig=R;const P=I=>I?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>';u.innerHTML=`<div class="lm-lay-h"><b>Luzes</b><span>${y.filter(I=>!I.off).length} de ${y.length} ligadas</span><button type="button" class="link-btn small" data-layall>${y.some(I=>I.off)?"Ligar todas":"Desligar todas"}</button></div>
      ${y.length?y.map(I=>{const D=I.kind==="light"?O(I):null,q=I.kind==="light"?D.g?D.g.name:"Luz":Gs[I.type]||"Luz natural",J=I.kind==="light"?D.color:ja(+I.cct||5600);return`<div class="lm-lay${I.off?" off":""}${o.sel===I.id?" sel":""}" data-lay="${I.id}"><button type="button" class="lm-lay-eye" data-layeye="${I.id}" aria-label="${I.off?"Ligar":"Desligar"} ${ge(x[I.id]||"")}" title="${I.off?"Ligar":"Desligar"}">${P(!I.off)}</button><i style="background:${J}"></i><b>${ge(x[I.id]||"")}</b><span>${ge(q)}</span><small>${I.kind==="light"?`${Math.round(+I.intensity||0)}%`:I.auto?"auto":""}</small></div>`}).join(""):'<p class="small muted">Ainda não há luzes no mapa.</p>'}`,u.querySelectorAll("[data-layeye]").forEach(I=>{I.onclick=D=>{D.stopPropagation();const q=a.items.find(J=>J.id===I.dataset.layeye);q&&(v.push(q.off?"ligar luz":"desligar luz"),q.off?delete q.off:q.off=!0,mt(),C())}}),u.querySelectorAll("[data-lay]").forEach(I=>{I.onclick=()=>{o.sel=I.dataset.lay,mt()}}),u.querySelector("[data-layall]").onclick=()=>{const I=y.some(D=>D.off);v.push(I?"ligar luzes":"desligar luzes"),y.forEach(D=>{I?delete D.off:D.off=!0}),mt(),C()}}const Qe=u=>{var R;if(u.key!=="Tab"||u.ctrlKey||u.metaKey||u.altKey)return;const x=u.target;if((R=x==null?void 0:x.closest)!=null&&R.call(x,"input, select, textarea, [contenteditable], .modal"))return;u.preventDefault();const y=!document.body.classList.contains("lm-clean");if(document.body.classList.toggle("lm-clean",y),y&&!o.cleanHinted&&(o.cleanHinted=!0,Mn("Só o mapa. Tab volta a mostrar tudo.")),!y){const P=document.getElementById("toast");P&&/^Só o mapa/.test(P.textContent||"")&&(P.hidden=!0)}requestAnimationFrame(()=>{o.map3d&&(Pt==null||Pt.update(Xi(Kn(),Ve(Kn()),Ie(Kn()))))})};document.addEventListener("keydown",Qe);function pt(u){o.lux=u;const x=i.querySelector("[data-lux]");x.classList.toggle("on",u),x.setAttribute("aria-pressed",String(u)),At(!0),an()}function Ue(){const u=V.getBoundingClientRect();return{w:u.width,h:u.height,r:u}}function Tt(){const{w:u,h:x}=Ue();if(!a.items.length)return o.view={x:u/2,y:x/2,k:60},mt();let y=1/0,R=1/0,P=-1/0,N=-1/0;a.items.forEach(D=>{y=Math.min(y,D.x),R=Math.min(R,D.y),P=Math.max(P,D.x),N=Math.max(N,D.y)});const I=Math.max(20,Math.min(120,Math.min(u/(P-y+7),x/(N-R+7))));o.view={k:I,x:u/2-(y+P)/2*I,y:x/2-(R+N)/2*I},mt()}const Lt=(u,x,y,R,P={})=>`<text x="${u}" y="${x}" text-anchor="${P.a||"middle"}" font-size="${y}" fill="${P.fill||"#F4F1E8"}" ${P.op?`fill-opacity="${P.op}"`:""} ${P.halo?`stroke="#101017" stroke-width="${y*.28}" paint-order="stroke" stroke-linejoin="round"`:""} font-family="Instrument Sans, sans-serif" font-weight="${P.w||600}" pointer-events="none">${ge(R)}</text>`;function gi(u,x,y,R){var ce,Q,ie;const P=y?" sel":"",N=ee=>`<g class="lm-item${P}${u.off?" off":""}" data-id="${u.id}" transform="translate(${u.x} ${u.y}) rotate(${u.rot||0})"${u.off?' opacity="0.35"':""}>${ee}</g>`;if(u.kind==="light"){const ee=O(u),xe=!ee.g,ue=re==null?void 0:re.src.find(Fe=>Fe.id===u.id),fe=me(),be=ue?Oi(Math.sqrt(ue.I/ns(+fe.t,fe))*(ee.beam>=300?.75:1),.6,12):Oi(1+5*Math.sqrt((ee.watts||300)/600)*Math.sqrt(ee.level),.8,10),Xe=`lg-${t.id}-${u.id}`;R.push(`<radialGradient id="${Xe}" cx="0" cy="0" r="${be}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${ee.color}" stop-opacity="${.15+.4*ee.level}"/><stop offset="0.6" stop-color="${ee.color}" stop-opacity="${.06+.15*ee.level}"/><stop offset="1" stop-color="${ee.color}" stop-opacity="0"/></radialGradient>`);const Ct=vi(Math.min(ee.beam,359)/2),dt=o.lux?"none":`url(#${Xe})`,qt=ee.beam>=300?`<circle r="${be*.75}" fill="${dt}" ${o.lux?`stroke="${ee.color}" stroke-opacity="0.35" stroke-width="0.015"`:""} pointer-events="none"/>`:`<path d="M0 0 L${be*Math.cos(-Ct)} ${be*Math.sin(-Ct)} A${be} ${be} 0 ${ee.beam>180?1:0} 1 ${be*Math.cos(Ct)} ${be*Math.sin(Ct)} Z" fill="${dt}" stroke="${ee.color}" stroke-opacity="0.35" stroke-width="0.015" pointer-events="none"/>`,en=ee.s.type||u.type||"";let yt;const Nt=xe?"#FF6B5E":"#0B0B14";if(en==="Tubo LED"){const Fe=ee.s.length_m||1.2;yt=`<rect x="-0.05" y="${-Fe/2}" width="0.1" height="${Fe}" rx="0.05" fill="${ee.color}" stroke="${Nt}" stroke-width="0.02"/>`}else en==="Painel LED"||en==="Softlight"?yt=`<rect x="-0.14" y="-0.4" width="0.22" height="0.8" rx="0.04" fill="${ee.color}" stroke="${Nt}" stroke-width="0.03"/>`:en==="Prático"?yt=`<circle r="0.15" fill="${ee.color}" stroke="${Nt}" stroke-width="0.02"/>`:en==="HMI"?yt=`<rect x="-0.3" y="-0.22" width="0.42" height="0.44" rx="0.06" fill="#2a2a33" stroke="${xe?Nt:"#F4F1E8"}" stroke-width="0.025"/><circle cx="0.12" r="0.16" fill="${ee.color}"/>`:yt=`<circle r="0.2" fill="${ee.color}" stroke="${Nt}" stroke-width="0.03"/><rect x="0.13" y="-0.13" width="0.15" height="0.26" fill="#0B0B14" stroke="${ee.color}" stroke-width="0.015"/>`;const on=ee.m,Hn=ee.ma;let Ht="";if(on){const Fe=on.w,je="#F4F1E8",it=on.kind;if(["softbox","octa","strip","dome"].includes(it)){const kt=it==="dome"?.55:.42;Ht=`<path d="M0.22 -0.12 L${.22+kt} ${-Fe/2} L${.22+kt} ${Fe/2} L0.22 0.12 Z" fill="${je}" fill-opacity="0.85" stroke="#0B0B14" stroke-width="0.02"/>${it==="octa"?`<path d="M${.22+kt} ${-Fe/2} V${Fe/2}" stroke="#0B0B14" stroke-width="0.02" stroke-dasharray="0.05 0.04"/>`:""}`}(it==="umbrella"||it==="umbrella_st")&&(Ht=`<path d="M0.3 ${-Fe/2} Q-0.25 0 0.3 ${Fe/2}" fill="none" stroke="${je}" stroke-width="0.05" stroke-opacity="${it==="umbrella"?1:.6}"/><line x1="0" y1="0" x2="0.3" y2="0" stroke="${je}" stroke-width="0.015"/>`),it==="lantern"&&(Ht=`<circle r="${Fe/2}" fill="${je}" fill-opacity="0.35" stroke="${je}" stroke-width="0.02"/>`),it==="fresnel"&&(Ht='<rect x="0.24" y="-0.17" width="0.08" height="0.34" rx="0.02" fill="#86B6FF" stroke="#0B0B14" stroke-width="0.015"/>'),it==="projector"&&(Ht='<rect x="0.24" y="-0.13" width="0.42" height="0.26" rx="0.03" fill="#2a2a33" stroke="#F4F1E8" stroke-width="0.02"/><rect x="0.62" y="-0.11" width="0.05" height="0.22" fill="#86B6FF"/>'),it==="reflector"&&(Ht='<path d="M0.22 -0.12 L0.42 -0.22 L0.42 0.22 L0.22 0.12 Z" fill="#9aa0ad" stroke="#0B0B14" stroke-width="0.015"/>')}if(Hn){const Fe=on&&["softbox","octa","strip"].includes(on.kind)?.66:(on==null?void 0:on.kind)==="dome"?.79:.3,je=on&&on.diffusing?on.w/2:.15;Hn.kind==="grid"&&(Ht+=`<path d="M${Fe} ${-je} V${je}" stroke="#0B0B14" stroke-width="0.05"/><path d="M${Fe} ${-je} V${je}" stroke="#F4F1E8" stroke-width="0.012" stroke-dasharray="0.03 0.03"/>`),Hn.kind==="snoot"&&(Ht+='<rect x="0.24" y="-0.07" width="0.36" height="0.14" fill="#0B0B14" stroke="#F4F1E8" stroke-width="0.015"/>'),Hn.kind==="barndoors"&&(Ht+=`<path d="M${Fe} ${-je} L${Fe+.2} ${-je-.14} M${Fe} ${je} L${Fe+.2} ${je+.14}" stroke="#0B0B14" stroke-width="0.06" stroke-linecap="round"/><path d="M${Fe} ${-je} L${Fe+.2} ${-je-.14} M${Fe} ${je} L${Fe+.2} ${je+.14}" stroke="#F4F1E8" stroke-width="0.015" stroke-linecap="round"/>`)}const ve=`${x}${u.intensity!=null?` · ${Math.round(+u.intensity)}%`:""}`;return`${N(`${u.off?"":qt}<circle r="0.42" fill="#000" fill-opacity="0"/>${Ht}${yt}`)}${Lt(u.x,u.y-.5,.26,ve)}${o.view.k>55&&ee.g?Lt(u.x,u.y+.62,.17,`${ee.g.name}${ee.k?` · ${ee.k}K`:""}`,{op:.75,w:500}):""}${xe?Lt(u.x,u.y+.62,.17,"fora da lista",{fill:"#FF6B5E"}):""}`}if(u.kind==="camera"){const ee=E(u.gear_id),xe=E(u.lens_id),ue=((ce=ee==null?void 0:ee.specs)==null?void 0:ce.sensor_w)||Ar[u.sensor]||24.89,fe=((Q=xe==null?void 0:xe.specs)==null?void 0:Q.squeeze)||1,be=Math.atan(ue*fe/(2*(+u.focal||35))),Xe=5;return`${N(`<path d="M0 0 L${Xe*Math.cos(-be)} ${Xe*Math.sin(-be)} M0 0 L${Xe*Math.cos(be)} ${Xe*Math.sin(be)}" stroke="#F4F1E8" stroke-width="0.025" stroke-dasharray="0.12 0.08" fill="none" pointer-events="none"/>
        <path d="M0 0 L${Xe*Math.cos(-be)} ${Xe*Math.sin(-be)} L${Xe*Math.cos(be)} ${Xe*Math.sin(be)} Z" fill="#F4F1E8" fill-opacity="0.05" pointer-events="none"/>
        <circle cx="-0.1" r="0.42" fill="#000" fill-opacity="0"/><rect x="-0.44" y="-0.19" width="0.44" height="0.38" rx="0.05" fill="#1E2AD4" stroke="${ee?"#F4F1E8":"#FF6B5E"}" stroke-width="0.03"/><path d="M0 -0.1 L0.2 -0.19 L0.2 0.19 L0 0.1 Z" fill="#1E2AD4" stroke="#F4F1E8" stroke-width="0.03"/>`)}
        ${Lt(u.x,u.y-.45,.27,`${x} · ${u.focal||"?"}mm${fe>1?" ana":""}`,{w:700})}${o.view.k>55&&ee?Lt(u.x,u.y+.55,.17,ee.name,{op:.75,w:500}):""}`}if(u.kind==="mod"){const ee=E(u.gear_id),xe=(ee==null?void 0:ee.specs)||{},ue=rs(ee),fe=(ue==null?void 0:ue.w)||+xe.size_m||1.2,be=u.fabric??xe.fabric??"",Xe=xe.mod==="flag"||/negativo|duvetyne/i.test(be),Ct=xe.mod==="bounce"||/ultrabounce/i.test(be),dt=xe.mod==="net"||/net$/i.test(be),qt=Xe?"#0B0B14":Ct?/dourado/i.test(be)?"#E8C36A":/prata/i.test(be)?"#C9CED8":"#F4F1E8":dt?"#3a3a48":"#cfd3e0",en=Xe||Ct?1:dt?.8:.55,yt=ee?`${ee.name}${be&&be!==xe.fabric?" · "+be:""}`:"fora da lista";return`${N(`<rect x="-0.05" y="${-fe/2}" width="0.1" height="${fe}" fill="${qt}" fill-opacity="${en}" stroke="${ee?"#F4F1E8":"#FF6B5E"}" stroke-width="0.02" ${!Xe&&!Ct?`stroke-dasharray="${dt?"0.03 0.03":"0.08 0.05"}"`:""}/>`)}${Lt(u.x,u.y-fe/2-.12,.18,yt,{op:.85,w:500,fill:ee?"#F4F1E8":"#FF6B5E"})}`}if(u.kind==="stand"){const ee=E(u.gear_id);return`${N(`<circle r="0.07" fill="#F4F1E8"/>${[0,120,240].map(xe=>`<line x1="0" y1="0" x2="${.32*Math.cos(vi(xe-90))}" y2="${.32*Math.sin(vi(xe-90))}" stroke="${ee?"#F4F1E8":"#FF6B5E"}" stroke-width="0.035" stroke-linecap="round"/>`).join("")}`)}${Lt(u.x,u.y+.5,.17,ee?ee.name:"fora da lista",{op:.8,w:500,fill:ee?"#F4F1E8":"#FF6B5E"})}`}if(u.kind==="natural"){const ee=ja(+u.cct||5600),xe=Oi(Cl(u),0,100)/100;if(u.type==="sol")return`${N(`<circle r="0.32" fill="${ee}"/><g stroke="${ee}" stroke-width="0.04">${[0,1,2,3,4,5,6,7].map(fe=>`<line x1="${.42*Math.cos(fe*Math.PI/4)}" y1="${.42*Math.sin(fe*Math.PI/4)}" x2="${.58*Math.cos(fe*Math.PI/4)}" y2="${.58*Math.sin(fe*Math.PI/4)}"/>`).join("")}</g>${[-.6,0,.6].map(fe=>`<path d="M0.8 ${fe} H3.4 M3.15 ${fe-.16} L3.4 ${fe} L3.15 ${fe+.16}" stroke="${ee}" stroke-opacity="${.35+.5*xe}" stroke-width="0.05" fill="none" pointer-events="none"/>`).join("")}`)}${Lt(u.x,u.y-.75,.24,`${x} · Sol`)}`;const ue=u.type==="janela"?1.4:2.5;return`${N(`<rect x="0" y="${-ue/2}" width="${3.5}" height="${ue}" fill="${ee}" fill-opacity="${.06+.16*xe}" pointer-events="none"/><rect x="-0.25" y="${-ue/2}" width="0.5" height="${ue}" fill="#000" fill-opacity="0"/><rect x="-0.08" y="${-ue/2}" width="0.16" height="${ue}" fill="${ee}" fill-opacity="0.9"/>`)}${Lt(u.x,u.y-ue/2-.15,.22,`${x} · ${Gs[u.type]||""}`)}`}if(u.kind==="person"){const ee=$e==null?void 0:$e[u.id],xe=ee?Lt(u.x,u.y+.84,.21,ee.E>0?`${bn(ee.E)} · ${Hs(ee.N)}`:"sem luz",{fill:tt(ee.rel),w:700,halo:!0}):"";return`${N('<circle r="0.26" fill="#E5579B" stroke="#0B0B14" stroke-width="0.03"/><path d="M0.18 -0.1 L0.34 0 L0.18 0.1" fill="#E5579B"/>')}${Lt(u.x,u.y+.55,.24,`${u.name||"Pessoa"}${u.ph?` · ${b(u.ph)}`:""}`,{w:500,halo:!!ee})}${xe}`}const I=+u.w||1,D=+u.h||.2;let q="";u.piece==="porta"&&(q=`<path d="M${-I/2} ${D/2} A${I} ${I} 0 0 0 ${I/2} ${D/2-I}" stroke="#F4F1E8" stroke-width="0.02" fill="none" stroke-dasharray="0.06 0.05"/>`),u.piece==="janela"&&(q=`<path d="M${-I/2} 0 H${I/2}" stroke="#86B6FF" stroke-width="0.04"/>`);const J=u.piece==="parede"?"#8A8A99":["janela","vao"].includes(u.piece)?"#1C1C26":Pl(u)||"#3A3A48";return`${N(`<rect x="${-I/2}" y="${-D/2}" width="${I}" height="${D}" fill="${J}" stroke="#F4F1E8" stroke-opacity="0.5" stroke-width="0.02"/>${q}`)}
      ${["parede","janela","porta","vao"].includes(u.piece)||u.id!==o.sel&&(u.piece==="movel"&&!u.name||u.mq&&(Math.min(I,D)<.25||ki(u)[0]>1.1))?"":Lt(u.x,u.y+.09,.22,u.name||((ie=es[u.piece])==null?void 0:ie[0])||"",{op:.8,w:500})}`}function mt(){an(),Rn(),We(),Me()}let ds=0,ra=0,pr=0;const Wi=()=>{ds||(ds=requestAnimationFrame(()=>{ds=0,an()}))};let ni=0;function Ss(){ni||(ni=requestAnimationFrame(()=>{var R;ni=0;const u=o.view;Vt();const x=H.querySelector("[data-world]");if(!x)return an();x.setAttribute("transform",`translate(${u.x} ${u.y}) scale(${u.k})`);const y=H.querySelector("pattern");y&&(y.setAttribute("width",u.k),y.setAttribute("height",u.k),y.setAttribute("x",u.x),y.setAttribute("y",u.y),(R=y.firstElementChild)==null||R.setAttribute("d",`M ${u.k} 0 L 0 0 0 ${u.k}`)),i.querySelector(".lm-scale i").style.width=u.k+"px",ra>55!=u.k>55&&(clearTimeout(pr),pr=setTimeout(an,160))}))}function an(){const{w:u,h:x}=Ue(),y=o.view;if(!y)return;const R=G(),P=Kn(),N=o.anim?null:P.find(ue=>ue.id===o.sel),I=N?`<g transform="translate(${N.x} ${N.y}) rotate(${N.rot||0})"><line x1="0" y1="0" x2="1.1" y2="0" stroke="#6F7BFF" stroke-width="0.02"/><circle class="lm-rot" cx="1.1" cy="0" r="0.13" fill="#6F7BFF" stroke="#fff" stroke-width="0.02"/></g><circle cx="${N.x}" cy="${N.y}" r="0.5" fill="none" stroke="#6F7BFF" stroke-width="0.03" stroke-dasharray="0.08 0.06" pointer-events="none"/>`:"",D=["set","natural","stand","light","mod","person","camera"],q=[...P].sort((ue,fe)=>D.indexOf(ue.kind)-D.indexOf(fe.kind)),J=[],ce=Ve(P);re=ce;const Q=Ie(P);if($e=o.lux?Object.fromEntries(P.filter(ue=>ue.kind==="person").map(ue=>[ue.id,Ae(ue,ce,Q)])):null,o.map3d){Pt==null||Pt.update(Xi(P,ce,Q));const ue=i.querySelector("[data-m3cam]"),fe=`<option value="">📷 Ver pela câmara…</option>${P.filter(be=>be.kind==="camera").map(be=>`<option value="${be.id}">${ge(R[be.id]||"Câmara")}</option>`).join("")}`;ue&&ue.dataset.sig!==fe&&(ue.innerHTML=fe,ue.dataset.sig=fe),Lo(R),He(),kn(),At(),_e();return}let ie="";const ee=o.lux&&ft();if(ee){const ue=me(),fe=!!(o.drag&&o.drag.mode!=="pan")||o.playing,be=JSON.stringify([P.filter(Xe=>Xe.kind!=="person"),ue,ee,fe,c.length,Q==null?void 0:Q.id]);be!==we&&(le=hb(ce,{...ee,cells:fe?2500:9e3,cam:Q,camZ:Q?ne(Q):1.5,Ereq:ns(+ue.t,ue)}),we=be),ie=`<image href="${le.url}" x="${le.x}" y="${le.y}" width="${le.w}" height="${le.h}" preserveAspectRatio="none" pointer-events="none"/>`}const xe=T()+Z(P)+ie+aa()+q.map(ue=>gi(ue,R[ue.id],ue.id===o.sel,J)).join("");H.setAttribute("viewBox",`0 0 ${u} ${x}`),H.innerHTML=`<defs><pattern id="lmgrid-${t.id}" width="${y.k}" height="${y.k}" patternUnits="userSpaceOnUse" x="${y.x}" y="${y.y}"><path d="M ${y.k} 0 L 0 0 0 ${y.k}" fill="none" stroke="rgba(244,241,232,0.08)" stroke-width="1"/></pattern>${J.join("")}</defs>
      <rect width="${u}" height="${x}" fill="#101017"/><rect width="${u}" height="${x}" fill="url(#lmgrid-${t.id})"/>
      <g data-world transform="translate(${y.x} ${y.y}) scale(${y.k})">${xe}${I}</g>`,ra=y.k,i.querySelector(".lm-scale i").style.width=y.k+"px",Lo(R),He(),kn(),At(),_e(),Vt()}function aa(){return a.items.filter(u=>{var x;return((x=u.path)==null?void 0:x.length)&&(u.kind==="person"||u.kind==="camera")}).map(u=>{const x=u.kind==="person"?"#E5579B":"#8A95FF",y=[{x:u.x,y:u.y},...u.path],R=y.map((I,D)=>`${D?"L":"M"}${I.x} ${I.y}`).join(" "),P=y.slice(1).map((I,D)=>{const q=y[D],J=Math.atan2(I.y-q.y,I.x-q.x),ce=(q.x+I.x)/2,Q=(q.y+I.y)/2;return`M${ce-.2*Math.cos(J-.5)} ${Q-.2*Math.sin(J-.5)} L${ce} ${Q} L${ce-.2*Math.cos(J+.5)} ${Q-.2*Math.sin(J+.5)}`}).join(" "),N=u.path.map((I,D)=>`<g class="lm-mark" data-mark="${u.id}:${D}"><circle cx="${I.x}" cy="${I.y}" r="0.2" fill="#101017" stroke="${x}" stroke-width="0.045"/></g>${Lt(I.x,I.y+.065,.19,String(D+2),{fill:x,w:700})}`).join("");return`<path d="${R}" stroke="${x}" stroke-opacity="0.8" stroke-width="0.04" stroke-dasharray="0.14 0.1" fill="none" pointer-events="none"/><path d="${P}" stroke="${x}" stroke-width="0.05" fill="none" stroke-linecap="round" pointer-events="none"/>${N}`}).join("")}function kn(){var ie;Vt();const u=i.querySelector("[data-cv]"),x=a.items.find(ee=>ee.id===o.viewCam&&ee.kind==="camera");if(!x){bs(),u.hidden=!0,u.innerHTML="",u.classList.remove("v3","big");return}const y=Kn(),R=G(),P=Bu(y.find(ee=>ee.id===x.id),y,{G:E,sensors:Ar,labels:R,W:Math.min(380,window.innerWidth-48),srcs:re?Object.fromEntries(re.src.map(ee=>[ee.id,ee])):null});if(u.hidden=!1,o.v3)return Ao(u,x,P,y,R);const N=me(x),I=re||Ve(y),D=y.find(ee=>ee.id===x.id),q={x:D.x,y:D.y,z:ne(D)},J=P.subjectId&&y.find(ee=>ee.id===P.subjectId),ce=J&&Ae(J,I,D),Q=P.lightIds.map((ee,xe)=>{const ue=ub(I,ee,q,N);return ue&&Number.isFinite(ue.stops)?`${P.lights[xe]} ${ue.stops>6?"queima":Ui(ue.stops)}`:P.lights[xe]});u.innerHTML=`<div class="lm-cv-h"><b>${ge(R[x.id]||"Câmara")}</b><span>${ge(P.li.f)}mm · ${P.li.hfov.toFixed(0)}°</span>${P.framing?`<span class="lm-cv-f" title="Estimado a partir do mapa">${ge(P.framing)}</span>`:""}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Xt.close}</button></div>${P.svg}
      <p class="lm-cv-n">${x.aim?`<span class="lm-cv-aim">Segue ${ge(((ie=a.items.find(ee=>ee.id===x.aim))==null?void 0:ie.name)||"uma pessoa")}</span> · `:""}${P.inFrame.length?`Em campo: ${ge(P.inFrame.join(", "))}`:"Ninguém em campo"}${P.lights.length?` · <b class="lm-cv-w">${ge(Q.join(", "))} — ${P.lights.length>1?"aparecem":"aparece"} no plano</b>`:""}${P.cams.length?` · <b class="lm-cv-w">${ge(P.cams.join(", "))} em campo</b>`:""}</p>
      ${ce?`<p class="lm-cv-x2"><span>${ge(J.name||"Pessoa")}: <b>${ce.E>0?`${Hs(ce.N)}</b> (${bn(ce.E)})`:"sem luz</b>"}</span><span><i style="background:${tt(ce.rel)}"></i>${Number.isFinite(ce.rel)?`${Ui(ce.rel)} face a T${N.t}`:""}</span>${ce.ratio?`<span>contraste ${Ye(ce.ratio)}:1</span>`:""}</p>`:""}`,u.querySelector("[data-cvx]").onclick=()=>{o.viewCam=null,kn(),Rn()},u.querySelector("[data-cv3d]").onclick=()=>{o.v3=!0,kn()}}let Pt=null,qi=null;function Xi(u,x,y){const R=me(y?a.items.find(D=>D.id===y.id):null),P=y?Es(y,u,x,null):{cam:null,people:u.filter(D=>D.kind==="person").map(D=>({id:D.id,x:D.x,y:D.y,rot:D.rot||0,h:D.ph||1.75,look:D.look||null,name:D.name})),sets:u.filter(D=>D.kind==="set").map(wu),mods:[],src:x.src,bounces:x.bounces,Ereq:ns(+R.t,R),skin:hs.skin,wbK:+R.wb||5600,indoor:vt()&&a.sun.ie==="int"};y?P.mods=Es(y,u,x,null).mods:P.mods=u.filter(D=>D.kind==="mod"&&E(D.gear_id)).map(D=>{var ie;const q=E(D.gear_id),J=rs(q),ce=D.fabric??((ie=q.specs)==null?void 0:ie.fabric)??"",Q=Ks(ce);return{id:D.id,x:D.x,y:D.y,rot:D.rot||0,w:J.w,h:J.h,kind:J.kind==="bounce"||/ultrabounce/i.test(ce)?"bounce":J.kind==="flag"?"flag":J.kind==="net"?"net":"frame",cloth:ce,T:Q?Q.T:1,d:Q?Q.d:0}}),P.people.forEach(D=>{var q;D.name=((q=u.find(J=>J.id===D.id))==null?void 0:q.name)||""});const N=u.filter(D=>D.kind==="camera").map(D=>{const q=Nl(D,E,Ar);return{id:D.id,x:D.x,y:D.y,z:ne(D),rot:D.rot||0,tilt:+D.tilt||0,fov:2*Math.atan(q.tv)*180/Math.PI,aspect:q.aspect}}),I=u.filter(D=>["light","camera","person","set","mod"].includes(D.kind)).map(D=>({id:D.id,kind:D.kind,x:D.x,y:D.y,z:D.kind==="light"?D.height==null||D.height===""?2.2:+D.height:D.kind==="camera"?ne(D):0,rot:D.rot||0,tilt:+D.tilt||0,size:D.kind==="set"?Math.max(+D.w||1,+D.h||.2)/2:.6}));return{...P,cams:N,camId:(y==null?void 0:y.id)||null,items:I,sel:I.find(D=>D.id===o.sel)||null,labels:G(),work:o.work3d!==!1}}function oa(u){var I,D;o.map3d=u,(I=i.querySelector(".lm-full"))==null||I.classList.toggle("m3",u);const x=i.querySelector("[data-map3d]");x.classList.toggle("on",u),x.setAttribute("aria-pressed",String(u));const y=i.querySelector("[data-m3]");if(H.style.display=u?"none":"",y.hidden=!u,i.querySelector(".lm-scale").style.display=u?"none":"",!u){Qt=((D=Pt==null?void 0:Pt.pose)==null?void 0:D.call(Pt))||Qt,Pt==null||Pt.destroy(),Pt=null,y.innerHTML="",an();return}y.innerHTML=`<p class="lm-v3-msg">A preparar o 3D…</p><div class="lm-3dhelp"><div class="row wrap-gap"><select class="lm-3dcam" data-m3cam aria-label="Ver pela câmara"></select><button type="button" class="btn primary sm" data-m3r disabled>Render</button><span class="lm-v3-s" data-m3s>Tempo real (leve)</span><label class="check"><input type="checkbox" data-work ${o.work3d!==!1?"checked":""}> Luz de trabalho</label></div><details><summary>Comandos</summary><span>Botão do meio ou esquerdo: rodar · Shift+meio ou direito: deslocar · Roda: aproximar · <kbd>7</kbd> cima <kbd>1</kbd> frente <kbd>3</kbd> lado <kbd>0</kbd> pela câmara (depois Render = a imagem da câmara)</span><span>Arrasta a peça ou o rótulo para mover · seta azul sobe/desce · anel roda · bola aponta · <kbd>G</kbd> mover <kbd>R</kbd> rodar <kbd>Z</kbd> subir/descer · clique confirma, <kbd>Esc</kbd> cancela</span></details></div>`,y.querySelector("[data-work]").onchange=q=>{o.work3d=q.target.checked,Wi()};const R=y.querySelector("[data-m3cam]");R.onchange=()=>{R.value&&(Pt==null||Pt.viewCam(R.value)),R.value=""},y.querySelector(".lm-3dhelp").addEventListener("pointerdown",q=>q.stopPropagation(),!0);const P=y.querySelector("[data-m3r]"),N=y.querySelector("[data-m3s]");P.onclick=()=>Pt==null?void 0:Pt.render(),Vs(()=>import("./view3d-AVVjxI1f.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(q=>q.create3d(y,{edit:!0,onStatus:J=>{J.mode==="prep"&&(P.disabled=!0,N.textContent="A preparar o render…"),J.mode==="render"&&(P.disabled=!1,P.textContent="Parar",N.textContent=`Render · ${J.samples} de ${J.target} passagens`),J.mode==="done"&&(P.textContent="Tempo real",N.textContent=`Render pronto · ${J.samples} passagens em ${Math.round(J.secs)} s`),J.mode==="live"&&(P.disabled=!1,P.textContent="Render",N.textContent=J.changed?"Tempo real (mexeste na vista ou no mapa)":"Tempo real (leve)"),J.mode==="error"&&(P.disabled=!1,P.textContent="Render",N.textContent=J.msg)},onPick:J=>{o.sel=J||null;const ce=J&&a.items.find(Q=>Q.id===J);(ce==null?void 0:ce.kind)==="camera"&&(o.viewCam=ce.id),Rn(),Wi()},onMove:(J,ce)=>{const Q=a.items.find(ie=>ie.id===J);Q&&(qi||(qi=JSON.stringify(a.items),v.push("mover",qi)),ce.x!=null&&(Q.x=ce.x,Q.y=ce.y),ce.height!=null&&(Q.height=Math.round(ce.height*100)/100),ce.rot!=null&&(Q.rot=ce.rot,Q.aim&&delete Q.aim),ce.tilt!=null&&(Q.kind==="light"||Q.kind==="camera")&&(Q.tilt=ce.tilt),Wi())},onEnd:(J,ce)=>{(qi||ce)&&(C(),Rn()),qi=null},onView:()=>Vt()})).then(q=>{var J;if(!o.map3d){q==null||q.destroy();return}(J=y.querySelector(".lm-v3-msg"))==null||J.remove(),Pt=q,q&&(q.setTarget(matchMedia("(max-width: 700px)").matches?120:300),P.disabled=!1),an(),q&&Qt&&q.setPose(Qt)}).catch(q=>{y.querySelector(".lm-v3-msg").textContent=`Não deu para abrir o 3D (${q.message||q}).`})}let An=null;const hs={skin:"clara"};function bs(){o.v3=!1,An==null||An.destroy(),An=null}function Es(u,x,y,R){const P=Nl(u,E,Ar),N=me(a.items.find(D=>D.id===u.id)||u);let I=N.wb==="auto"?0:+N.wb||5600;if(!I){const D=R&&x.find(ce=>ce.id===R)||x.find(ce=>ce.kind==="person"),q=D&&Ae(D,y,u).key,J=q&&y.src.find(ce=>ce.id===q.id);I=J!=null&&J.cct&&!J.rgb?J.cct:5600}return{cam:{x:u.x,y:u.y,z:ne(u),rot:u.rot||0,tilt:+u.tilt||0,fov:2*Math.atan(P.tv)*180/Math.PI,aspect:P.aspect},people:x.filter(D=>D.kind==="person").map(D=>({id:D.id,x:D.x,y:D.y,rot:D.rot||0,h:D.ph||1.75,look:D.look||null})),sets:x.filter(D=>D.kind==="set").map(wu),src:y.src,bounces:y.bounces,Ereq:ns(+N.t,N),skin:hs.skin,wbK:I,indoor:vt()&&a.sun.ie==="int",mods:x.filter(D=>D.kind==="mod"&&E(D.gear_id)).map(D=>{var ee;const q=E(D.gear_id),J=rs(q),ce=D.fabric??((ee=q.specs)==null?void 0:ee.fabric)??"",Q=Ks(ce),ie=J.kind==="bounce"||/ultrabounce/i.test(ce)?"bounce":J.kind==="flag"||/negativo|duvetyne/i.test(ce)?"flag":J.kind==="net"?"net":"frame";return{id:D.id,x:D.x,y:D.y,rot:D.rot||0,w:J.w,h:J.h,kind:ie,cloth:ce,T:Q?Q.T:1,d:Q?Q.d:0}})}}function Ao(u,x,y,R,P){const N=me(x),I=re||Ve(R),D=R.find(Q=>Q.id===x.id);if(u.classList.add("v3"),!u.querySelector("[data-v3]")){u.innerHTML=`<div class="lm-cv-h"><b data-v3t></b><span data-v3f></span><button type="button" class="lm-cv-b on" data-cv2d title="Voltar à vista simples">3D</button><button type="button" class="lm-cv-b" data-v3big title="Ampliar / reduzir">${Xt.fit}</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Xt.close}</button></div>
        <div class="lm-v3" data-v3><p class="lm-v3-msg">A preparar o 3D…</p></div>
        <div class="lm-v3-bar"><button type="button" class="btn primary sm" data-v3r disabled>Render</button><span class="lm-v3-s" data-v3s>Tempo real</span>
          <label>Pele<select data-v3skin>${Object.entries({clara:"Clara",media:"Média",escura:"Escura"}).map(([ue,fe])=>`<option value="${ue}" ${ue===hs.skin?"selected":""}>${fe}</option>`).join("")}</select></label>
          <label>Diafragma<select data-v3c="t">${Rl.map(ue=>`<option value="${ue}">T${ue}</option>`).join("")}</select></label>
          <label>Balanço<select data-v3c="wb">${Ll.map(([ue,fe])=>`<option value="${ue}">${fe}</option>`).join("")}</select></label>
          <button type="button" class="lm-cv-b" data-v3png title="Guardar a imagem">PNG</button></div>
        <p class="lm-v3-n" data-v3n></p>
        <p class="lm-v3-c">Cabeça do manequim: “Infinite” de Lee Perry-Smith (Infinite-Realities), CC BY 3.0. Pessoas realistas: dados do MakeHuman (CC0) montados pela ara3d (MIT). Aproximado.</p>`,u.querySelector("[data-cvx]").onclick=()=>{bs(),o.viewCam=null,kn(),Rn()},u.querySelector("[data-cv2d]").onclick=()=>{bs(),u.innerHTML="",u.classList.remove("v3","big"),kn()},u.querySelector("[data-v3big]").onclick=()=>{u.classList.toggle("big")},u.querySelector("[data-v3skin]").onchange=ue=>{hs.skin=ue.target.value,kn()},u.querySelectorAll("[data-v3c]").forEach(ue=>{ue.onchange=()=>{const fe=a.items.find(Xe=>Xe.id===o.viewCam);if(!fe)return;const be=ue.dataset.v3c;v.push("exposição"),K(fe,be,be==="wb"&&ue.value==="auto"?"auto":Number(ue.value)),mt(),C()}}),u.querySelector("[data-v3png]").onclick=()=>An==null?void 0:An.save(`${t.title} ${P[x.id]||""}`);const Q=u.querySelector("[data-v3r]"),ie=u.querySelector("[data-v3s]");Q.onclick=()=>An==null?void 0:An.render();const ee=ue=>{ue.mode==="prep"&&(Q.textContent="Render",Q.disabled=!0,ie.textContent="A preparar o render…"),ue.mode==="render"&&(Q.textContent="Parar",Q.disabled=!1,ie.textContent=`Render · ${ue.samples} de ${ue.target} passagens`),ue.mode==="done"&&(Q.textContent="Tempo real",ie.textContent=`Render pronto · ${ue.samples} passagens em ${Math.round(ue.secs)} s`),ue.mode==="live"&&(Q.textContent="Render",Q.disabled=!1,ie.textContent=ue.changed?"Tempo real (o mapa mudou)":"Tempo real"),ue.mode==="error"&&(Q.textContent="Render",Q.disabled=!1,ie.textContent=ue.msg)},xe=u.querySelector("[data-v3]");Vs(()=>import("./view3d-AVVjxI1f.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(ue=>ue.create3d(xe,{onStatus:ee})).then(ue=>{var fe;(fe=xe.querySelector(".lm-v3-msg"))==null||fe.remove(),An=ue,ue&&(ue.setTarget(matchMedia("(max-width: 700px)").matches?120:400),Q.disabled=!1,kn())}).catch(ue=>{xe.innerHTML=`<p class="lm-v3-msg">Não deu para abrir o 3D (${ge(ue.message||ue)}).</p>`})}u.querySelector("[data-v3t]").textContent=P[x.id]||"Câmara",u.querySelectorAll("[data-v3c]").forEach(Q=>{document.activeElement!==Q&&(Q.value=String(N[Q.dataset.v3c]))});const q=u.querySelector('[data-v3c="wb"] option[value="auto"]');if(q){const Q=Es(D,R,I,y.subjectId);q.textContent=`Da luz chave (${Q.wbK}K)`}u.querySelector("[data-v3f]").textContent=`${y.li.f}mm · ${y.li.hfov.toFixed(0)}°${y.framing?` · ${y.framing}`:""}`;const J=y.subjectId&&R.find(Q=>Q.id===y.subjectId),ce=J&&Ae(J,I,D);u.querySelector("[data-v3n]").innerHTML=`T${N.t} · ISO ${N.iso} · ${N.fps} fps ${N.shutter}°${+N.nd?` · ND ${(N.nd*.3).toFixed(1)}`:""}${ce?` — ${ge(J.name||"Pessoa")}: <b>${ce.E>0?Hs(ce.N):"sem luz"}</b>${ce.E>0?` (${bn(ce.E)}, ${Ui(ce.rel)})`:""}`:""}`,An&&An.update(Es(D,R,I,y.subjectId))}function Kn(){const u=Rr(a.items);return _(_a(a.items,(o.anim||0)*u.total,u))}const A='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',z='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';let se=0;const X=u=>u.kind==="person"?u.name||"Pessoa":G()[u.id]||"Câmara",Y=u=>`${(Math.round(u*10)/10).toLocaleString("pt-PT",{minimumFractionDigits:1,maximumFractionDigits:1})} s`;let Pe="";function He(){const u=i.querySelector("[data-animbar]");if(!u)return;const x=Rr(a.items),y=a.items.filter(I=>x.map.has(I.id));if(!y.length){u.innerHTML&&(u.innerHTML="",Pe=""),o.anim!=null&&ke(!0);return}const R=x.total||1,P=y.map(I=>{const D=x.map.get(I.id);return`${I.id}:${D.start.toFixed(2)}:${D.dur.toFixed(2)}:${X(I)}:${I.id===o.sel}`}).join("|");P!==Pe&&(Pe=P,u.innerHTML=`<button type="button" class="lm-ab lm-play primary" data-play title="Ver o movimento">${A}<span>Movimento</span></button>
        <div class="lm-tl-w"><div class="lm-tl-rows">${y.map(I=>{const D=x.map.get(I.id);return`<button type="button" class="lm-tl-r ${I.id===o.sel?"on":""}" data-tlsel="${I.id}" title="${ge(X(I))}: ${Y(D.start)} a ${Y(D.end)}"><span class="lm-tl-l">${ge(X(I))}</span><span class="lm-tl-tr"><i class="${I.kind}" style="left:${D.start/R*100}%;width:${Math.max(1.5,D.dur/R*100)}%"></i></span></button>`}).join("")}<span class="lm-tl-ph" data-ph></span></div>
        <input type="range" class="lm-t" data-t min="0" max="1000" value="0" aria-label="Momento do movimento"></div><span class="lm-tl-n" data-tn></span>`,u.querySelector("[data-play]").addEventListener("click",()=>o.playing?ke():De()),u.querySelector("[data-t]").addEventListener("input",I=>{ke(),o.anim=+I.target.value/1e3,an()}),u.querySelectorAll("[data-tlsel]").forEach(I=>I.addEventListener("click",()=>{o.playing&&ke(),o.sel=I.dataset.tlsel,mt()})));const N=o.anim||0;u.querySelector("[data-t]").value=Math.round(N*1e3),u.querySelector("[data-ph]").style.left=`calc(var(--tl-l) + (100% - var(--tl-l)) * ${N})`,u.querySelector("[data-tn]").textContent=`${Y(N*x.total)} / ${Y(x.total)}`,u.querySelector("[data-play]").innerHTML=`${o.playing?z:A}<span>${o.playing?"Pausa":"Movimento"}</span>`}function De(){(o.anim==null||o.anim>=1)&&(o.anim=0);const u=Math.max(1.5,Rr(a.items).total)*1e3;let x=performance.now();o.playing=!0,o.markFor=null,V.classList.remove("marking");const y=R=>{o.anim=Math.min(1,o.anim+(R-x)/u),x=R,an(),o.anim<1&&o.playing?se=requestAnimationFrame(y):(o.playing=!1,He())};se=requestAnimationFrame(y),He()}function ke(u=!1){cancelAnimationFrame(se),o.playing=!1,u&&(o.anim=null),He()}const qe={light:"light",camera:"camera",mod:"modifier",stand:"stand"},ot=u=>{var x;return u.category!=="modifier"||Rh.includes((x=u.specs)==null?void 0:x.mod)},lt=u=>String(u||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let ze=null,_t="";function $t(){const u=i.querySelector("[data-pop]");u.hidden=!0,ze=null,i.querySelectorAll("[data-tool]").forEach(x=>x.classList.remove("on"))}function Ot(u,x){const y=i.querySelector("[data-pop]");if(ze===u)return $t();ze=u,_t="",i.querySelectorAll("[data-tool]").forEach(N=>N.classList.toggle("on",N===x));const R=x.getBoundingClientRect(),P=i.querySelector(".lm-full").getBoundingClientRect();y.style.top=`${Math.max(8,Math.min(R.top-P.top,P.height-460))}px`,y.hidden=!1,Rt()}function Rt(){const u=i.querySelector("[data-pop]"),x=ze;if(!x)return;if(x==="person"||x==="natural"||x==="set"){const Q=x==="person"?[...s.map(ie=>[ie,ie]),["","Outra pessoa"]]:x==="natural"?Object.entries(Gs):Object.entries(es).map(([ie,ee])=>[ie,ee[0]]);u.innerHTML=`<h4>${{person:"Pessoa",natural:"Luz natural",set:"Peça de décor"}[x]}</h4><div class="lm-pl">${Q.map(([ie,ee])=>`<button type="button" class="lm-pi" data-basic="${ge(ie)}"><span>${ge(ee)}</span></button>`).join("")}</div>`,u.querySelectorAll("[data-basic]").forEach(ie=>ie.addEventListener("click",()=>{$t(),x==="person"?fn("person",null,ie.dataset.basic):fn(x,ie.dataset.basic)}));return}const y=qe[x],R=te(),P=lt(_t).split(/\s+/).filter(Boolean),N=Q=>P.every(ie=>lt(`${Q.brand} ${Q.name} ${yi(Q)}`).includes(ie)),I=c.filter(Q=>Q.category===y&&ot(Q)&&N(Q)),D=Q=>c.some(ie=>ie.category===Q.category&&lt(ie.name)===lt(Q.name)&&lt(ie.brand)===lt(Q.brand)),q=a.limit?[]:pa.map((Q,ie)=>({c:Q,i:ie})).filter(({c:Q})=>Q.category===y&&ot(Q)&&!D(Q)&&N(Q)),J={light:"Luzes",camera:"Câmaras",mod:"Frames, bandeiras, rebatedores",stand:"Tripés e suportes"}[x];u.innerHTML=`<h4>${J}</h4><input type="search" class="lm-pq" data-pq placeholder="Procurar…" value="${ge(_t)}" aria-label="Procurar">
      <div class="lm-pl">${I.length?`<span class="lm-plh">Equipamento do projeto</span>${I.map(Q=>{const ie=R.get(Q.id)||0;return`<button type="button" class="lm-pi ${ie>=Q.qty?"full":""} ${ie>Q.qty?"over":""}" draggable="true" data-kit-g="${Q.id}" title="${ge(yi(Q))}"><span class="lm-kit-n">${ge(Q.name)}<small>${ge([Q.brand,yi(Q)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${ie}/${Q.qty}</span></button>`}).join("")}`:`<p class="muted small">${P.length?"Nada na lista com isto.":"Ainda não há nada desta categoria no equipamento."}</p>`}
      ${q.length?`<span class="lm-plh">Catálogo geral <small>(entra sozinho na lista)</small></span>${q.slice(0,40).map(({c:Q,i:ie})=>`<button type="button" class="lm-pi cat" data-cat-i="${ie}" title="${ge(yi(Q))}"><span class="lm-kit-n">${ge(Q.name)}<small>${ge([Q.brand,yi(Q)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${Xt.plus}</span></button>`).join("")}`:""}
      ${a.limit?'<p class="muted small lm-limhint">Limitado à lista. Desliga “Só a lista de equipamento” em cima para ir buscar ao catálogo geral.</p>':""}</div>
      <button type="button" class="btn ghost sm" data-own>${Xt.plus} ${a.limit?"Juntar ao equipamento…":"Outro (escrever à mão)…"}</button>`;const ce=u.querySelector("[data-pq]");ce.addEventListener("input",()=>{_t=ce.value;const Q=ce.selectionStart;Rt();const ie=u.querySelector("[data-pq]");ie.focus(),ie.setSelectionRange(Q,Q)}),u.querySelectorAll("[data-kit-g]").forEach(Q=>{Q.addEventListener("click",()=>{$t(),Yn(E(Q.dataset.kitG))}),Q.addEventListener("dragstart",ie=>{ie.dataTransfer.setData("text/x-gear",Q.dataset.kitG),ie.dataTransfer.effectAllowed="copy"})}),u.querySelectorAll("[data-cat-i]").forEach(Q=>Q.addEventListener("click",async()=>{const ie=await dn(pa[+Q.dataset.catI]);ie&&($t(),Yn(ie,null,!0))})),u.querySelector("[data-own]").addEventListener("click",()=>{$t(),Cu(e,{cat:y,onDone:async Q=>{c=await Uo(e.id),mt(),Q&&!a.limit&&Yn(E(Q.id),null,!0)}})})}async function dn(u){const{data:x,error:y}=await En.from("gear").insert({project_id:e.id,category:u.category,name:u.name,brand:u.brand||"",qty:1,specs:JSON.parse(JSON.stringify(u.specs||{})),position:Date.now()/1e3}).select().single();return y?(Mn(y.message),null):(c.push(x),Mn(`${tn(x)} juntado ao equipamento do projeto.`),x)}function We(){ze&&Rt()}async function hn(u,x=0,y=!1){const R=(te().get(u.id)||0)+x;if(R<u.qty||y)return!0;if(!a.limit){const{error:P}=await En.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",u.id);return P?(Mn(P.message),!1):(u.qty=R+1,Mn(`Equipamento atualizado: ${tn(u)} passa a ${u.qty}.`),!0)}return new Promise(P=>{const N=Fo(`<h2>Só há ${u.qty} na lista</h2><p>${ge(tn(u))} já está ${R===1?"uma vez":R+" vezes"} neste mapa e o equipamento do projeto tem ${u.qty}. Para usar mais um, junta-o à lista (a quantidade passa para ${R+1}).</p>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-yes>Juntar mais um ao equipamento</button></div>`,{onClose:()=>P(!1)});N.el.querySelector("[data-yes]").addEventListener("click",async()=>{const{error:I}=await En.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",u.id);if(I){Mn(I.message);return}u.qty=R+1,Mn(`${tn(u)}: agora são ${u.qty} no equipamento.`),N.el.querySelector("[data-yes]").disabled=!0,P(!0),setTimeout(()=>N.close(),0)})})}const wt=()=>{const{w:u,h:x}=Ue(),y=o.view;return{x:Math.round((u/2-y.x)/y.k*10)/10,y:Math.round((x/2-y.y)/y.k*10)/10}};async function Yn(u,x,y=!1){var I,D,q,J,ce,Q;if(!u||!await hn(u,0,y))return;const R=x||wt(),P={id:Za(),x:R.x,y:R.y,rot:0,gear_id:u.id};let N;if(u.category==="light"){const ie=u.specs||{};N={...P,kind:"light",intensity:70,cct:ie.cct?ie.color==="tungsten"?ie.cct[0]:ie.cct[1]>=5600&&ie.cct[0]<=5600?5600:ie.cct[1]:5600,gel:"",diff:"",mod_id:null,height:2.2,tilt:-15,dmx:"",notes:""}}else if(u.category==="camera"){const ie=c.find(xe=>xe.category==="lens"),ee=ie&&(((I=ha(ie))==null?void 0:I[2])||((D=ha(ie))==null?void 0:D[0])||((J=(q=ie.specs)==null?void 0:q.zoom)==null?void 0:J[0]))||35;N={...P,kind:"camera",rot:-90,code:"",lens_id:(ie==null?void 0:ie.id)||null,focal:ee,height:1.5,tilt:0}}else if(u.category==="modifier")N={...P,kind:"mod",fabric:((ce=u.specs)==null?void 0:ce.fabric)??""};else if(u.category==="stand")N={...P,kind:"stand",height:(Q=u.specs)!=null&&Q.max_h?Math.min(2.2,u.specs.max_h):null};else return Mn("Só luzes, câmaras, modificadores e tripés vão para o mapa.");v.push("juntar"),a.items.push(N),o.sel=N.id,mt(),C()}function fn(u,x,y){const R=wt(),P={id:Za(),kind:u,x:R.x,y:R.y,rot:0},N=u==="person"?{...P,name:y??s[0]??""}:u==="natural"?{...P,type:x,cct:x==="ceu"?7e3:x==="sol"?5600:6e3,intensity:100,notes:""}:{...P,piece:x,w:es[x][1],h:es[x][2]};v.push("juntar"),a.items.push(N),o.sel=N.id,mt(),C()}const Wt=(u,x,y,R="text",P="")=>`<label class="mini">${x}<input data-k="${u}" type="${R}" value="${ge(y??"")}" ${P}></label>`,Jn=(u,x)=>{const y=c.filter(N=>N.category==="stand"),R=y.filter(N=>{var I;return(((I=N.specs)==null?void 0:I.stand)||"light")===x}),P=y.filter(N=>!R.includes(N));return y.length?`<label class="mini">Tripé / suporte<select data-k="stand_id"><option value="">—</option>${[...R,...P].map(N=>`<option value="${N.id}" ${N.id===u.stand_id?"selected":""}>${ge(tn(N))}</option>`).join("")}</select></label>`:""},$n=(u,x,y)=>`${y!=null?`<option value="">${y}</option>`:""}${u.map(R=>`<option value="${R.id}" ${R.id===x?"selected":""}>${ge(tn(R))}</option>`).join("")}`,Et=u=>a.limit?[]:pa.map((x,y)=>({c:x,i:y})).filter(({c:x})=>{var y;return x.category==="modifier"&&u.includes((y=x.specs)==null?void 0:y.mod)&&!c.some(R=>R.category==="modifier"&&lt(R.name)===lt(x.name)&&lt(R.brand)===lt(x.brand))});function pn(u,x){var N,I;const y=((N=x==null?void 0:x.specs)==null?void 0:N.mod)||"frame";if(y==="flag")return"";const R=y==="bounce"?Np:y==="net"?Lu:Ru.filter(D=>!Lu.includes(D)),P=u.fabric??((I=x==null?void 0:x.specs)==null?void 0:I.fabric)??"";return`<label class="mini">${y==="bounce"?"Superfície":"Tela"}<select data-k="fabric">${R.map(D=>{const q=Ks(D);return`<option value="${ge(D)}" ${D===P?"selected":""}>${D?`${D}${q&&y!=="bounce"?` (−${String(q.stops).replace(".",",")})`:""}`:"—"}</option>`}).join("")}</select></label>`}function Bn(u,x,y,R,P){const N=Et(P),I=E(u[x]),D=E(u.gear_id),q=(fe,be,Xe)=>`<option value="${be}" ${be===u[x]?"selected":""} ${Xe.ok||be===u[x]?"":"disabled"}>${ge(tn(fe))} — ${ge(Xe.ok?Pu(fe):Xe.why)}${Xe.ok&&Xe.adapter?" (com adaptador)":""}</option>`,J=[...R.map(fe=>({g:fe,v:fe.id})),...N.map(({c:fe,i:be})=>({g:fe,v:`cat:${be}`,cat:!0}))].map(fe=>({...fe,f:ae(u,x,fe.g)})),ce=J.filter(fe=>fe.f.ok||fe.v===u[x]),Q=J.filter(fe=>!fe.f.ok&&fe.v!==u[x]),ie=ce.filter(fe=>!fe.cat),ee=ce.filter(fe=>fe.cat),xe=I&&ae(u,x,I),ue=D?tn(D):"esta luz";return`<label class="mini">${y}<select data-k="${x}"><option value="">${J.length?"Nenhum":"Nenhum no equipamento"}</option>${ie.map(fe=>q(fe.g,fe.v,fe.f)).join("")}${ee.length?`<optgroup label="Catálogo geral (entra na lista)">${ee.map(fe=>q(fe.g,fe.v,fe.f)).join("")}</optgroup>`:""}${Q.length?`<optgroup label="Não encaixa em ${ge(ue)}">${Q.map(fe=>q(fe.g,fe.v,fe.f)).join("")}</optgroup>`:""}</select></label>
      ${I&&xe&&!xe.ok?`<p class="lm-warn small" data-nofit="${x}">${ge(tn(I))} não encaixa em ${ge(ue)}: ${ge(xe.why)}.</p>`:""}
      ${I?xe!=null&&xe.ok&&xe.why?`<p class="small muted lm-modfx">${ge(xe.why)}</p>`:"":!ie.length&&a.limit?`<p class="small muted lm-modfx">${R.length?"Nada da lista encaixa nesta luz":"Só a lista de equipamento"}: <button type="button" class="link-btn small" data-addmod="${x}">juntar do catálogo…</button></p>`:""}`}function Yt(u,x){var P;const y=((P=x.m)==null?void 0:P.kind)==="fresnel"?{sp:x.m.sp,fl:x.m.fl,def:25}:!x.m&&x.F?{sp:x.F.sp,fl:x.F.fl,def:wc(x.g,x.s).beam}:null;if(!y)return"";const R=Math.round(Il(u,y,y.def));return`<label class="mini lm-range">Spot / flood <b data-out="spot">${R}°</b><input data-k="spot" type="range" min="${y.sp}" max="${y.fl}" step="1" value="${R}"></label><p class="small muted lm-spotx"><span>spot ${y.sp}°</span><span>flood ${y.fl}°</span></p>`}function ln(u){var q,J;const x=((q=u.look)==null?void 0:q.k)==="m"?"m":"f",y=Fo(`<h2>Cara a partir de uma foto</h2>
      <p class="muted small">Uma foto de frente, com a cara inteira, expressão neutra e boa luz. A foto não sai do teu computador: o MediaPipe (Google, gratuito) encontra os pontos da cara aqui no browser e no mapa só ficam as proporções. Fica parecido, não é um scan.</p>
      <label class="btn ghost lm-fp-pick">${Xt.image} Escolher foto<input type="file" accept="image/*" data-fpfile class="vh"></label>
      <div class="lm-fp-out" data-fpout></div>
      <div class="row end lm-fp-acts"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-fpok disabled>Usar esta cara</button></div>`,{wide:!0});let R=null,P=((J=u.look)==null?void 0:J.fs)??1;const N=y.el.querySelector("[data-fpout]"),I=y.el.querySelector("[data-fpok]"),D=()=>{const{canvas:ce,lm:Q}=R,ie=Q.map(Ht=>Ht[0]*ce.width),ee=Q.map(Ht=>Ht[1]*ce.height),xe=Math.min(...ie),ue=Math.max(...ie),fe=Math.min(...ee),be=Math.max(...ee),Xe=.25*Math.max(ue-xe,be-fe),Ct=Math.max(0,xe-Xe),dt=Math.max(0,fe-Xe),qt=Math.min(ce.width-Ct,ue-xe+2*Xe),en=Math.min(ce.height-dt,be-fe+2*Xe),yt=320/Math.max(qt,en),Nt=document.createElement("canvas");Nt.width=Math.round(qt*yt),Nt.height=Math.round(en*yt),Nt.className="lm-fp-img";const on=Nt.getContext("2d");on.drawImage(ce,Ct,dt,qt,en,0,0,Nt.width,Nt.height),on.fillStyle="#7CF2C8",NS.forEach(Ht=>{on.beginPath(),on.arc((ie[Ht]-Ct)*yt,(ee[Ht]-dt)*yt,2.2,0,Math.PI*2),on.fill()});const Hn=Yf(R.fp,x);N.innerHTML=`<div class="lm-fp-res"><div data-fpimg></div><div class="lm-fp-txt">
          <p><b>Cara encontrada.</b> ${Hn.length?`Nota-se: ${ge(Hn.join(", "))}.`:"Proporções perto da pessoa base."}</p>
          ${R.warn.map(Ht=>`<p class="lm-warn">${ge(Ht)}</p>`).join("")}
          <label class="mini lm-range">Força <b data-fpsv>${Math.round(P*100)}%</b><input type="range" min="0.3" max="1.6" step="0.1" value="${P}" data-fps></label>
          <p class="small muted">Menos de 100% fica mais perto da pessoa base; mais de 100% carrega nas diferenças.</p></div></div>`,N.querySelector("[data-fpimg]").appendChild(Nt),N.querySelector("[data-fps]").addEventListener("input",Ht=>{P=+Ht.target.value,N.querySelector("[data-fpsv]").textContent=`${Math.round(P*100)}%`}),I.disabled=!1};y.el.querySelector("[data-fpfile]").addEventListener("change",async ce=>{var ie;const Q=(ie=ce.target.files)==null?void 0:ie[0];if(Q){I.disabled=!0,N.innerHTML='<p class="muted">A procurar a cara… (a primeira vez demora uns segundos)</p>';try{if(R=await IS(Q,x),R.error){N.innerHTML=`<p class="lm-warn">${ge(R.error)}</p>`,R=null;return}D()}catch(ee){R=null,N.innerHTML=`<p class="lm-warn">${ge(ee.message||"Não foi possível ler a foto.")}</p>`}}}),I.addEventListener("click",()=>{var ce;R&&(v.push("cara da foto"),u.look={...(ce=u.look)!=null&&ce.k?u.look:Al(x),fp:R.fp,fs:Math.round(P*10)/10},y.close(),mt(),C(),Mn("A montar a pessoa com a cara da foto…"))})}function ii(u){const x=u.look||{},y=(R,P)=>R.map(([N,I])=>`<option value="${ge(N)}" ${N===P?"selected":""}>${ge(I)}</option>`).join("");return`<details class="lm-more lm-look" ${x.k?"open":""}><summary>Aspeto no 3D${x.k?`: ${x.k==="f"?"mulher":"homem"}`:""}</summary>
      <label class="mini">Pessoa<select data-look="k">${y(DS,x.k||"")}</select></label>
      ${x.k?`<div class="lm-pair"><label class="mini">Idade<input data-look="age" type="number" min="5" max="90" step="1" value="${+x.age||30}"></label><label class="mini">Pele<select data-look="skin">${y(OS,x.skin||"clara")}</select></label></div>
      <div class="lm-pair"><label class="mini">Cabelo<select data-look="hair">${y(FS,x.hair||"")}</select></label><label class="mini">Cor<select data-look="hc">${y(US,x.hc||"")}</select></label></div>
      <label class="mini">Roupa<select data-look="out">${y(kS,x.out||"casual")}</select></label>
      <div class="lm-fpb">${Array.isArray(x.fp)?`<span>Cara de uma foto · ${Math.round((x.fs??1)*100)}%</span><button type="button" class="link-btn small" data-facephoto>Outra foto</button><button type="button" class="link-btn small" data-faceoff>Tirar</button>`:'<button type="button" class="btn ghost sm" data-facephoto>📷 Cara a partir de uma foto</button>'}</div>
      <p class="small muted">Montada no teu computador (a primeira vez demora uns segundos). Dados abertos do MakeHuman (CC0).</p>`:'<p class="small muted">O manequim é o mais leve. Mulher e homem são pessoas realistas, com cabelo e roupa.</p>'}
    </details>`}function Rn(){var I,D,q,J,ce,Q,ie,ee,xe,ue,fe,be,Xe,Ct,dt,qt,en,yt,Nt,on,Hn,Ht;const u=a.items.find(ve=>ve.id===o.sel),x=i.querySelector("[data-props]");if(x.hidden=!u,!u){x.innerHTML='<h3 class="h3">Como funciona</h3><ul class="lm-help"><li>Junta luzes, câmaras e frames a partir do <b>Equipamento</b> à esquerda.</li><li>Arrasta para mover; a bolinha azul roda (Shift = livre).</li><li>Setas movem 10 cm (Shift: 50 cm).</li><li><kbd>Delete</kbd> apaga · <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.</li><li>Roda do rato aproxima; arrastar o fundo move o mapa.</li></ul>';return}let y="",R="";if(u.kind==="light"){const ve=O(u),Fe=ve.s,je=Fe.cct&&Fe.cct[0]===Fe.cct[1],it=c.filter(Jt=>{var Cn;return Jt.category==="modifier"&&Ah.includes((Cn=Jt.specs)==null?void 0:Cn.mod)}),kt=c.filter(Jt=>{var Cn;return Jt.category==="modifier"&&fa.includes((Cn=Jt.specs)==null?void 0:Cn.mod)});R=ve.g?"":'<p class="lm-warn">Esta luz não está no equipamento do projeto. Escolhe uma da lista:</p>',y=`<label class="mini lm-gearsel" title="Aparelho"><select data-k="gear_id" aria-label="Aparelho">${$n(c.filter(Jt=>Jt.category==="light"),u.gear_id,ve.g?null:"— escolher —")}</select></label>${ve.g?`<p class="lm-gearspec">${ge(yi(ve.g))}</p>`:""}
        <label class="mini lm-range">Intensidade <b data-out="intensity">${Math.round(+u.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" step="1" value="${+u.intensity||0}"></label>
        ${Fe.color==="rgb"?`<div class="lm-pair"><label class="mini">Cor RGB<input data-k="rgb" type="color" value="${ge(u.rgb||"#ffffff")}"></label><button type="button" class="btn ghost sm" data-norgb ${u.rgb?"":"hidden"}>Usar temperatura</button></div>`:""}
        ${je?`<p class="small muted">Temperatura fixa: ${Fe.cct[0]}K</p>`:`<label class="mini lm-range">Temperatura <b data-out="cct">${ve.cct}K</b><input data-k="cct" type="range" min="${((I=Fe.cct)==null?void 0:I[0])||2e3}" max="${((D=Fe.cct)==null?void 0:D[1])||1e4}" step="50" value="${ve.cct}"></label>`}
        <div class="lm-pair"><label class="mini">Gelatina<select data-k="gel">${Mo.map(([Jt,Cn])=>`<option value="${ge(Jt)}" ${Jt===(u.gel||"")?"selected":""}>${Cn}</option>`).join("")}</select></label>
        <label class="mini">Difusão<select data-k="diff">${Ru.filter(Jt=>!/negativo|ultrabounce/i.test(Jt)).map(Jt=>{const Cn=Ks(Jt);return`<option value="${ge(Jt)}" ${Jt===(u.diff||"")?"selected":""}>${Jt?`${Jt} (−${String(Cn.stops).replace(".",",")})`:"Sem difusão"}</option>`}).join("")}</select></label></div>
        ${Bn(u,"mod_id","Modificador",it,Ah)}
        ${Yt(u,ve)}
        ${Bn(u,"acc_id","Acessório",kt,fa)}
        <div class="lm-pair">${Wt("height","Altura (m)",u.height,"number",'step="0.1" min="0"')}${Wt("tilt","Inclinação (°)",u.tilt,"number",'step="5" min="-90" max="90"')}</div>
        <p class="lm-read" data-read></p>
        <details class="lm-more" ${u.dmx||u.notes||u.battery||u.stand_id?"open":""}><summary>Tripé, DMX e notas</summary>
          ${Jn(u,"light")}
          <div class="lm-pair">${Wt("dmx","Canal DMX",u.dmx,"text",'placeholder="ex: U1 / 101"')}${Fe.battery?`<label class="check mini-check"><input type="checkbox" data-k="battery" ${u.battery?"checked":""}> A bateria</label>`:""}</div>
          ${Wt("notes","Notas",u.notes)}
        </details>`}if(u.kind==="camera"){const ve=E(u.gear_id),Fe=E(u.lens_id),je=Fe?ha(Fe):null;R=ve?`<p class="lm-gear"><b>${ge(tn(ve))}</b><small>${ge(yi(ve))}</small></p>`:'<p class="lm-warn">Esta câmara não está no equipamento. Escolhe uma da lista:</p>';const it=c.filter(kt=>kt.category==="lens");y=`${fp(u)}<label class="mini">Câmara<select data-k="gear_id">${$n(c.filter(kt=>kt.category==="camera"),u.gear_id,ve?null:"— escolher —")}</select></label>
        ${u.shot_id&&f(u.shot_id)?"":Wt("code","Plano / câmara",u.code,"text",'placeholder="ex: 5.1 ou A-cam"')}
        <label class="mini">Objetiva<select data-k="lens_id">${$n(it,u.lens_id,it.length?"— escolher —":"Nenhuma no equipamento")}</select></label>
        ${je&&je.length?`<label class="mini">Focal<select data-k="focal">${je.map(kt=>`<option value="${kt}" ${+kt==+u.focal?"selected":""}>${kt} mm</option>`).join("")}</select></label>`:Wt("focal",`Focal (mm)${(q=Fe==null?void 0:Fe.specs)!=null&&q.zoom?` · ${Fe.specs.zoom[0]}–${Fe.specs.zoom[1]}`:""}`,u.focal,"number",`min="${((ce=(J=Fe==null?void 0:Fe.specs)==null?void 0:J.zoom)==null?void 0:ce[0])||4}" max="${((ie=(Q=Fe==null?void 0:Fe.specs)==null?void 0:Q.zoom)==null?void 0:ie[1])||1200}"`)}
        ${Jn(u,"camera")}
        <div class="lm-pair">${Wt("height","Altura (m)",u.height,"number",'step="0.1" min="0"')}${Wt("tilt","Inclinação (°)",u.tilt,"number",'step="5" min="-90" max="90"')}</div>
        ${ap(u)}
        ${a.items.some(kt=>kt.kind==="person")?`<label class="mini">Segue<select data-k="aim"><option value="">Ninguém (direção fixa)</option>${a.items.filter(kt=>kt.kind==="person").map(kt=>`<option value="${kt.id}" ${kt.id===u.aim?"selected":""}>${ge(kt.name||"Pessoa")}</option>`).join("")}</select></label>`:""}
        <p class="lm-read" data-read></p>${fu(u)}
        <button type="button" class="btn ghost sm" data-view>${o.viewCam===u.id?"Esconder a vista da câmara":"Ver a vista da câmara"}</button>`}if(u.kind==="stand"){const ve=E(u.gear_id);R=ve?`<p class="lm-gear"><b>${ge(tn(ve))}</b><small>${ge(yi(ve))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',y=`<label class="mini">Tripé / suporte<select data-k="gear_id">${$n(c.filter(Fe=>Fe.category==="stand"),u.gear_id,ve?null:"— escolher —")}</select></label>${Wt("height","Altura (m)",u.height,"number",'step="0.1" min="0"')}${Wt("notes","Notas (ex: com bandeira 24x36)",u.notes)}`}if(u.kind==="mod"){const ve=E(u.gear_id);R=ve?`<p class="lm-gear"><b>${ge(tn(ve))}</b><small>${ge(yi(ve))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',y=`<label class="mini">Peça<select data-k="gear_id">${$n(c.filter(Fe=>{var je;return Fe.category==="modifier"&&Rh.includes((je=Fe.specs)==null?void 0:je.mod)}),u.gear_id,ve?null:"— escolher —")}</select></label>
        ${Jn(u,"light")}
        ${pn(u,ve)}<p class="lm-read" data-read></p>${Wt("notes","Notas",u.notes)}`}u.kind==="natural"&&(y=`<label class="mini">Tipo<select data-k="type">${Object.entries(Gs).map(([ve,Fe])=>`<option value="${ve}" ${ve===u.type?"selected":""}>${Fe}</option>`).join("")}</select></label>${u.type==="sol"&&u.auto?`<p class="small muted">Segue o <button type="button" class="link-btn small" data-opensun>Sol (onde e quando)</button>: ${ge(((ee=a.sun)==null?void 0:ee.time)||"")}, ${u.elev}° de altura, ${bn(+u.lux||0)}. Muda a hora lá.</p>`:u.type==="sol"?`<label class="mini lm-range">Altura do sol <b data-out="elev">${u.elev??35}°</b><input data-k="elev" type="range" min="2" max="90" step="1" value="${u.elev??35}"></label>`:""}
      <label class="mini lm-range">Temperatura <b data-out="cct">${+u.cct||5600}K</b><input data-k="cct" type="range" min="2000" max="12000" step="100" value="${+u.cct||5600}"></label>
      <label class="mini lm-range">Força <b data-out="intensity">${Math.round(+u.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" value="${+u.intensity||0}"></label>${Wt("notes","Notas (hora, direção…)",u.notes)}`),u.kind==="person"&&(y=`<label class="mini">Nome<input data-k="name" list="lm-chars" value="${ge(u.name||"")}"><datalist id="lm-chars">${s.map(ve=>`<option value="${ge(ve)}">`).join("")}</datalist></label>${cp(u)}${ii(u)}<div class="lm-read lm-luz" data-read></div>${fu(u)}`),u.kind==="set"&&(y=`<label class="mini">Peça<select data-k="piece">${Object.entries(es).map(([ve,Fe])=>`<option value="${ve}" ${ve===u.piece?"selected":""}>${Fe[0]}</option>`).join("")}</select></label><div class="lm-pair">${Wt("w","Largura (m)",u.w,"number",'step="0.1" min="0.1"')}${Wt("h","Profundidade (m)",u.h,"number",'step="0.05" min="0.05"')}</div><div class="lm-pair">${Wt("ht","Altura (m)",Math.round((ki(u)[1]-ki(u)[0])*100)/100,"number",'step="0.05" min="0.01"')}${Wt("base","Do chão (m)",ki(u)[0],"number",'step="0.05" min="0"')}</div><div class="lm-pair">${Wt("name","Nome",u.name,"text",`placeholder="${ge(((xe=es[u.piece])==null?void 0:xe[0])||"")}"`)}${u.piece==="janela"||u.piece==="vao"?"":Wt("col","Cor",Pl(u)||((ue=da[u.mat])==null?void 0:ue.col)||"#808080","color")}</div>${u.piece==="janela"||u.piece==="vao"?"":`<label class="mini">Material<select data-k="mat"><option value="">Simples</option>${Object.entries(da).map(([ve,Fe])=>`<option value="${ve}" ${ve===u.mat?"selected":""}>${Fe.l}</option>`).join("")}</select></label>`}${u.piece==="parede"?`<label class="mini">Chão da sala (3D)<select data-floor><option value="">Simples</option>${Ap.map(ve=>`<option value="${ve}" ${a.items.some(Fe=>Fe.chao===ve)?"selected":""}>${da[ve].l}</option>`).join("")}</select></label>`:""}`);const P={light:"Luz",camera:"Câmara",person:"Pessoa",set:"Décor",mod:"Modificador",natural:"Luz natural",stand:"Tripé / suporte"}[u.kind];x.innerHTML=`<h3 class="h3">${P} <span class="muted">${ge(G()[u.id]||"")}</span></h3>${R}${y}${Wt("rot","Rotação (°)",Math.round(u.rot||0),"number",'step="5"')}
      <div class="row"><button type="button" class="btn ghost" data-dup>Duplicar</button><button type="button" class="btn ghost danger-text" data-del>${Xt.trash} Apagar</button></div>`;const N=()=>{var Fe,je;const ve=x.querySelector("[data-read]");if(ve){if(u.kind==="light"){const it=O(u);ve.innerHTML=`<span><b>${it.s.color==="rgb"&&u.rgb?"RGB":`${it.k}K`}</b> efetivos${u.gel&&Xs(u.gel)[2]?` (com ${ge(u.gel)})`:""}</span><span>Feixe <b>${it.beam>=300?"360°":Math.round(it.beam)+"°"}</b></span><span>Consumo <b>${Math.round(it.draw)} W</b>${it.watts?` de ${it.watts}`:""}${u.battery?" · bateria":""}</span>${Xs(u.gel)[3]?`<span>−${Xs(u.gel)[3]} stop${Xs(u.gel)[3]>1?"s":""} (ND)</span>`:""}`}if(u.kind==="camera"){const it=E(u.gear_id),kt=E(u.lens_id),Jt=((Fe=it==null?void 0:it.specs)==null?void 0:Fe.sensor_w)||24.89,Cn=((je=kt==null?void 0:kt.specs)==null?void 0:je.squeeze)||1,cn=2*Math.atan(Jt*Cn/(2*(+u.focal||35)))*180/Math.PI,mr=Ro(u);ve.innerHTML=`<span>Campo horizontal <b>${cn.toFixed(1)}°</b></span><span>Sensor <b>${Jt} mm</b>${Cn>1?` · anamórfica ${Cn}x`:""}</span>${mr.framing?`<span>Daqui: <b>${ge(mr.framing)}</b>${mr.subject?` de ${ge(mr.subject)}`:""}</span>`:""}${hp(u,mr)}`}u.kind==="light"&&ve.insertAdjacentHTML("beforeend",dp(u)),u.kind==="person"&&(ve.innerHTML=up(u)),u.kind==="mod"&&(ve.innerHTML=lp(u))}};N(),x.querySelectorAll("[data-k]").forEach(ve=>{ve.addEventListener("focus",()=>v.push("alterar"),{once:!0}),(ve.type==="range"||ve.type==="color")&&ve.addEventListener("pointerdown",()=>v.push("alterar"),{once:!0});const Fe=ve.tagName==="SELECT"||ve.type==="checkbox"?"change":"input";ve.addEventListener(Fe,async()=>{var Jt,Cn;const je=ve.dataset.k;let it=ve.type==="checkbox"?ve.checked:ve.type==="number"||ve.type==="range"?Number(ve.value):ve.value;if(["gear_id","mod_id","acc_id","lens_id","stand_id"].includes(je)){if(it=it||null,typeof it=="string"&&it.startsWith("cat:")){const cn=await dn(pa[+it.slice(4)]);if(!cn){ve.value=u[je]||"";return}v.push("alterar"),u[je]=cn.id,mt(),C();return}if(it&&it!==u[je]){const cn=E(it);if(!await hn(cn)){ve.value=u[je]||"";return}}}if(je==="focal"&&(it=Number(ve.value)),u[je]=it,je==="mat"&&(it?u.col=da[it].col:delete u.mat),je==="piece"&&(u.w=es[u.piece][1],u.h=es[u.piece][2],delete u.ht,delete u.base),je==="gear_id"&&u.kind==="light"){const cn=(Jt=E(it))==null?void 0:Jt.specs;cn!=null&&cn.cct&&(u.cct=Oi(+u.cct||cn.cct[1],cn.cct[0],cn.cct[1])),delete u.type,delete u.temp,delete u.model,delete u.beam}if(je==="lens_id"){const cn=ha(E(it));cn!=null&&cn.length&&!cn.includes(+u.focal)&&(u.focal=cn[Math.min(2,cn.length-1)])}const kt=x.querySelector(`[data-out="${je}"]`);kt&&(kt.textContent=je==="cct"?`${it}K`:je==="spot"||je==="elev"?`${it}°`:`${Math.round(it)}%`),je==="rgb"&&((Cn=x.querySelector("[data-norgb]"))==null||Cn.removeAttribute("hidden")),["gear_id","mod_id","acc_id","lens_id","stand_id","piece","type"].includes(je)||ve.tagName==="SELECT"?mt():(an(),N()),C()})}),(fe=x.querySelector("[data-norgb]"))==null||fe.addEventListener("click",()=>{v.push("alterar"),delete u.rgb,mt(),C()}),(be=x.querySelector("[data-floor]"))==null||be.addEventListener("change",ve=>{v.push("chão"),a.items.forEach(Fe=>{delete Fe.chao,delete Fe.chaoCol}),ve.target.value&&(u.chao=ve.target.value),mt(),C()}),(Xe=x.querySelector("[data-opensun]"))==null||Xe.addEventListener("click",()=>oe(!0)),(Ct=x.querySelector("[data-facephoto]"))==null||Ct.addEventListener("click",()=>ln(u)),(dt=x.querySelector("[data-faceoff]"))==null||dt.addEventListener("click",()=>{v.push("cara"),u.look&&(delete u.look.fp,delete u.look.fs),mt(),C()}),x.querySelectorAll("[data-look]").forEach(ve=>ve.addEventListener("change",()=>{var je,it;const Fe=ve.dataset.look;v.push("aspeto"),Fe==="k"?ve.value?u.look={...Al(ve.value),...((je=u.look)==null?void 0:je.k)===ve.value?u.look:{},...u.look&&u.look.k!==ve.value?{age:u.look.age,skin:u.look.skin,hc:u.look.hc}:{},...Array.isArray((it=u.look)==null?void 0:it.fp)?{fp:u.look.fp,fs:u.look.fs}:{},k:ve.value}:delete u.look:u.look={...u.look||Al("f"),[Fe]:Fe==="age"?Math.max(5,Math.min(90,Math.round(+ve.value||30))):ve.value},mt(),C()})),x.querySelectorAll("[data-addmod]").forEach(ve=>ve.addEventListener("click",()=>Cu(e,{cat:"modifier",onDone:async Fe=>{var je,it;c=await Uo(e.id),Fe&&Ph.concat(fa).includes((je=Fe.specs)==null?void 0:je.mod)&&(v.push("alterar"),u[ve.dataset.addmod==="acc_id"&&fa.includes((it=Fe.specs)==null?void 0:it.mod)?"acc_id":"mod_id"]=Fe.id,C()),mt()}}))),x.querySelectorAll("[data-ce]").forEach(ve=>ve.addEventListener("change",()=>{const Fe=ve.dataset.ce,je=Fe==="wb"&&ve.value==="auto"?"auto":Number(ve.value);v.push("exposição"),K(u,Fe,je),mt(),C()})),(qt=x.querySelector("[data-mkshot]"))==null||qt.addEventListener("click",ve=>{ve.currentTarget.disabled=!0,gp(u)}),(en=x.querySelector("[data-linkshot]"))==null||en.addEventListener("change",ve=>{ve.target.value&&_p(u,ve.target.value,ve.target)}),(yt=x.querySelector("[data-unlink]"))==null||yt.addEventListener("click",()=>{v.push("desligar plano"),delete u.shot_id,delete u.auto,mt(),C()}),(Nt=x.querySelector("[data-marks]"))==null||Nt.addEventListener("click",()=>{o.markFor=o.markFor===u.id?null:u.id,o.markFor&&o.anim&&ke(!0),V.classList.toggle("marking",!!o.markFor),V.focus({preventScroll:!0}),Rn(),an()}),x.querySelectorAll("[data-rmmark]").forEach(ve=>ve.addEventListener("click",()=>{v.push("tirar marca"),u.path.splice(+ve.dataset.rmmark,1),u.path.length||delete u.path,mt(),C()})),(on=x.querySelector("[data-clearpath]"))==null||on.addEventListener("click",()=>{v.push("tirar movimento"),delete u.path,delete u.after,delete u.wait,delete u.speed,a.items.forEach(ve=>{var Fe;((Fe=ve.after)==null?void 0:Fe.id)===u.id&&delete ve.after}),o.markFor=null,V.classList.remove("marking"),mt(),C()}),(Hn=x.querySelector("[data-view]"))==null||Hn.addEventListener("click",()=>{o.viewCam=o.viewCam===u.id?null:u.id,Rn(),kn()}),(Ht=x.querySelector("[data-after]"))==null||Ht.addEventListener("change",ve=>{v.push("alterar");const[Fe,je]=ve.target.value.split(":");je?u.after={id:je,how:Fe}:delete u.after,mt(),C()}),x.querySelector("[data-dup]").addEventListener("click",cu),x.querySelector("[data-del]").addEventListener("click",uu)}async function cu(){const u=a.items.find(y=>y.id===o.sel);if(!u)return;if(u.kind!=="camera")for(const y of["gear_id","mod_id","lens_id","stand_id"]){const R=u[y]&&E(u[y]);if(R&&!await hn(R))return}v.push("duplicar");const x={...JSON.parse(JSON.stringify(u)),id:Za(),x:u.x+.6,y:u.y+.6};x.kind==="camera"&&(x.code="",delete x.shot_id,delete x.auto),a.items.push(x),o.sel=x.id,x.kind==="camera"&&(o.viewCam=x.id),mt(),C()}function uu(){const u=a.items.find(y=>y.id===o.sel),x=(u==null?void 0:u.shot_id)&&f(u.shot_id);v.push("apagar"),a.items=a.items.filter(y=>y.id!==o.sel),a.items.forEach(y=>{var R;y.aim===o.sel&&delete y.aim,((R=y.after)==null?void 0:R.id)===o.sel&&delete y.after}),o.viewCam===o.sel&&(o.viewCam=null),o.markFor===o.sel&&(o.markFor=null),o.sel=null,mt(),C(),x&&Mn(`O plano ${x.code||""} continua na shotlist.`)}const du=u=>{var x,y;return`${u.focal||"?"}mm${(+((y=(x=E(u.lens_id))==null?void 0:x.specs)==null?void 0:y.squeeze)||1)>1?" anamórfica":""}`},Ro=u=>{const x=_(_a(a.items,0));return Bu(x.find(y=>y.id===u.id)||u,x,{G:E,sensors:Ar,labels:G(),W:320})},hu=()=>{var u;return a.scene_id||a.shot_id&&((u=f(a.shot_id))==null?void 0:u.scene_id)||null};function ap(u){const x=me(u),y=u.expo||{},R=(P,N,I)=>`<label class="mini">${I}<select data-ce="${P}">${N.map(([D,q])=>`<option value="${D}" ${String(D)===String(x[P])?"selected":""}>${q}</option>`).join("")}</select></label>`;return`<div class="lm-camexpo"><span class="lm-camexpo-h">Exposição${Object.keys(y).length?"":" <small>(a do mapa)</small>"}</span>
      <div class="lm-pair">${R("t",Rl.map(P=>[P,`T${P}`]),"Diafragma")}${R("iso",[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].map(P=>[P,`ISO ${P}`]).concat(op(x.iso)),"ISO")}</div>
      <div class="lm-pair">${R("nd",nt.map(([P,N])=>[P,P?`ND ${N}`:"Sem ND"]),"ND")}${R("wb",Ll,"Balanço de brancos")}</div></div>`}const op=u=>[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].includes(+u)?[]:[[u,`ISO ${u}`]];function lp(u){var q;const x=E(u.gear_id);if(!x)return"";const y=Kn(),R=re||Ve(y),P=Ie(y),N=R.bounces.find(J=>J.id===u.id),I=y.filter(J=>J.kind==="person").map(J=>({q:J,part:Ae(J,R,P).parts.find(ce=>ce.id===u.id)})).filter(J=>J.part&&J.part.E>=1).sort((J,ce)=>ce.part.E-J.part.E),D=Pu({...x,specs:{...x.specs,fabric:u.fabric??((q=x.specs)==null?void 0:q.fabric)}});return`<span>${ge(D)}</span>${N?`<span>Recebe <b>${bn(Math.max(...N.E))}</b></span>`:""}${I.length?`<span>Na cara: ${I.map(J=>`${ge(J.q.name||"Pessoa")} <b>${bn(J.part.E)}</b>`).join(" · ")}</span>`:""}`}function cp(u){const x=M(u.name);return`${Wt("h","Altura (m)",+u.h>0?u.h:"","number",`step="0.01" min="0.5" max="2.5" placeholder="${x?String(x).replace(".",","):"1,75"}"`)}
      <p class="small muted lm-hgt">${+u.h>0?`Só neste mapa.${x?` Na ficha: ${b(x)}.`:""}`:x?`Da ficha de figurino de ${ge(u.name)}: <b>${b(x)}</b>.`:"Sem altura na ficha da personagem (Figurino › Medidas): conta 1,75 m."}</p>`}function up(u){const x=Kn(),y=x.find(J=>J.id===u.id),R=Ie(x),P=re||Ve(x),N=Ae(y,P,R),I=me(),D=G();if(!(N.E>0))return`<span class="lm-luz-h">Luz na cara</span><span>Não chega luz nenhuma a ${ge(u.name||"esta pessoa")}.</span>`;const q=N.parts[0].E;return`<span class="lm-luz-h">Luz na cara <small>a ${Le(y).toLocaleString("pt-PT")} m${R?`, virada para ${ge(D[R.id]||"a câmara")}`:""}</small></span>
      <span class="lm-luz-v"><b>${bn(N.E)}</b><b>${Hs(N.N)}</b><em style="--c:${tt(N.rel)}">${Ui(N.rel)} face a T${I.t}</em></span>
      <span>${N.ratio?`Contraste <b>${Ye(N.ratio)}:1</b> (${Ui(Math.log2(N.ratio)).replace("+","")} stop${Math.log2(N.ratio)>1.17?"s":""}) · chave <b>${ge(Dt(N.key.id,D))}</b>`:`Só ${ge(Dt(N.key.id,D))} — sem enchimento`}</span>
      <ul class="lm-luz-p">${N.parts.slice(0,6).map(J=>`<li><span>${ge(Dt(J.id,D))}</span><i><i style="width:${Math.max(3,J.E/q*100)}%"></i></i><b>${bn(J.E)}</b></li>`).join("")}</ul>`}function dp(u){const x=Kn(),y=re||Ve(x),R=y.src.find(I=>I.id===u.id);if(!R)return"";const P=Ie(x),N=x.filter(I=>I.kind==="person").map(I=>({q:I,part:Ae(I,y,P).parts.find(D=>D.id===u.id)})).filter(I=>I.part&&I.part.E>=1).sort((I,D)=>D.part.E-I.part.E);return`<span>No eixo <b>${bn(R.I)}</b> a 1 m · ${bn(R.I/9)} a 3 m <small>(${R.from==="ficha"?"ficha técnica":"estimado pelo consumo"})</small></span><span>${N.length?`Na cara: ${N.map(I=>`${ge(I.q.name||"Pessoa")} <b>${bn(I.part.E)}</b>`).join(" · ")}`:"Não chega à cara de ninguém"}</span>`}function hp(u,x){var ce;const y=_(_a(a.items,0)),R=y.find(Q=>Q.id===u.id),P=x.subjectId&&y.find(Q=>Q.id===x.subjectId);if(!R||!P)return"";const N=Ae(P,Ve(y),R),I=me(u),D=E(u.lens_id),q=parseFloat(String(((ce=D==null?void 0:D.specs)==null?void 0:ce.tstop)||"").replace(",",".").replace(/^[^\d]*/,"")),J=N.E>0&&q>0&&N.N<q*.95;return`<span>Exposição de ${ge(P.name||"Pessoa")}: <b>${N.E>0?Hs(N.N):"sem luz"}</b>${N.E>0?` (${bn(N.E)} · ISO ${I.iso})`:""}</span>${J?`<span class="danger-text">A objetiva só abre a T${q}: falta ${Ui(2*Math.log2(q/N.N)).replace("+","")} stop de luz</span>`:""}`}function fp(u){var N;const x=u.shot_id&&f(u.shot_id);if(x)return`<div class="lm-plan"><div class="row between"><a class="chip" href="${r}/plano/${x.id}">${Xt.camera} Plano ${ge(x.code||"")}</a><button type="button" class="link-btn small" data-unlink title="A câmara deixa de estar ligada a este plano (o plano continua na shotlist)">Desligar</button></div>
      <p class="small muted">A lente${(N=u.path)!=null&&N.length?", o travelling":""} e o enquadramento estimado passam para o plano. O que escreveres à mão no plano não muda.</p></div>`;const y=new Set(a.items.filter(I=>I.kind==="camera"&&I.shot_id).map(I=>I.shot_id)),R=hu(),P=l.filter(I=>!y.has(I.id)&&(!R||I.scene_id===R));return`<div class="lm-plan"><button type="button" class="btn primary sm" data-mkshot>${Xt.plus} Criar plano na shotlist</button>
      ${P.length?`<label class="mini">Ou ligar a um plano que já existe<select data-linkshot><option value="">— escolher —</option>${P.map(I=>`<option value="${I.id}">${ge(I.code||"Plano")}${I.description?" · "+ge(String(I.description).slice(0,40)):""}</option>`).join("")}</select></label>`:""}</div>`}function fu(u){var R;const x=((R=u.path)==null?void 0:R.length)||0,y=o.markFor===u.id;return`<div class="lm-mov"><span class="lm-mov-h">Movimento${x?` <span class="muted">· ${Rc(u).toLocaleString("pt-PT",{maximumFractionDigits:1})} m${u.kind==="camera"?" de travelling":""}</span>`:""}</span>
      ${x?pp(u):""}
      ${x?`<ol class="lm-marks">${u.path.map((P,N)=>`<li>Marca ${N+2}<button type="button" class="icon-btn sm" data-rmmark="${N}" aria-label="Tirar a marca ${N+2}">${Xt.close}</button></li>`).join("")}</ol>`:""}
      <div class="row wrap-gap"><button type="button" class="btn ${y?"primary":"ghost"} sm" data-marks aria-pressed="${y}">${y?"Acabar de marcar":x?"Juntar marcas":"Marcar movimento"}</button>${x?'<button type="button" class="btn ghost sm" data-clearpath>Tirar o movimento</button>':""}</div>
      ${y?`<p class="small lm-markhint">Clica no mapa onde ${u.kind==="camera"?"a câmara":ge(u.name||"a pessoa")} vai a seguir. Esc acaba.</p>`:x?'<p class="small muted">Arrasta as marcas para as mudar. "Movimento", em baixo, mostra tudo a andar ao mesmo tempo.</p>':""}</div>`}function pp(u){var N;const x=Rr(a.items),y=x.map.get(u.id)||{start:0,dur:0},R=a.items.filter(I=>{var D;return I.id!==u.id&&((D=I.path)==null?void 0:D.length)}),P=(N=u.after)!=null&&N.id&&R.some(I=>I.id===u.after.id)?`${u.after.how}:${u.after.id}`:"";return`<div class="lm-pair"><label class="mini">Começa<select data-after><option value="">No início</option>${R.map(I=>`<option value="end:${I.id}" ${P===`end:${I.id}`?"selected":""}>Depois de ${ge(X(I))}</option><option value="start:${I.id}" ${P===`start:${I.id}`?"selected":""}>Com ${ge(X(I))}</option>`).join("")}</select></label>${Wt("wait","Espera (s)",u.wait||0,"number",'step="0.5" min="0"')}</div>
      <label class="mini">Velocidade<select data-k="speed">${Object.entries(qp).map(([I,D])=>`<option value="${I}" ${(u.speed||"normal")===I?"selected":""}>${D}</option>`).join("")}</select></label>
      <p class="small muted">Anda de ${Y(y.start)} a ${Y(y.start+y.dur)}.</p>`}function mp(){return new Promise(u=>{let x=!1;const y=P=>{x||(x=!0,u(P))},R=Fo(`<h2>De que cena é este plano?</h2><form class="stack"><div class="field"><label for="lmsc">Cena</label><select id="lmsc">${d.map(P=>`<option value="${P.id}">${ge([P.number,P.heading].filter(Boolean).join(" · ")||"Cena")}</option>`).join("")}<option value="">Sem cena</option></select></div>
        <p class="muted small">O mapa fica ligado a esta cena: as outras câmaras também criam planos nela.</p><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar plano</button></div></form>`,{onClose:()=>y(void 0)});R.el.querySelector("form").addEventListener("submit",P=>{P.preventDefault(),y(R.el.querySelector("#lmsc").value||null),R.close()})})}async function gp(u){var xe,ue,fe;let x=hu();if(!x&&d.length){const be=await mp();if(be===void 0)return Rn();x=be,be&&(a.scene_id=be)}const y=d.find(be=>be.id===x),R=new Set(l.map(be=>String(be.code||"").trim())),P=l.filter(be=>(be.scene_id||null)===(x||null));let N=P.length+1,I;do I=y!=null&&y.number?`${y.number}.${N}`:String(N),N++;while(R.has(I));const D=Ro(u),q=du(u),J=(xe=u.path)!=null&&xe.length?"Travelling":u.aim&&((fe=(ue=a.items.find(be=>be.id===u.aim))==null?void 0:ue.path)!=null&&fe.length)?"Panorâmica":"",ce=[...new Set(D.inFrame.map(be=>{var Xe;return(Xe=h.find(Ct=>Ct.name===be))==null?void 0:Xe.id}).filter(Boolean))],Q=Math.max(0,...P.map(be=>+be.position||0))+1,{data:ie,error:ee}=await En.from("shots").insert({project_id:e.id,scene_id:x,code:I,position:Q,lens:q,framing:D.framing||"",movement:J,lightmap_id:t.id,cast_ids:ce}).select().single();if(ee)return Mn(ee.message),Rn();l.push(ie),v.push("ligar plano"),u.shot_id=ie.id,u.code=I,u.auto={lens:q,framing:D.framing||"",movement:J},mt(),clearTimeout(L),L=setTimeout(()=>S.write(),300),Mn(`Plano ${I} criado na shotlist${D.framing?` (${D.framing.toLowerCase()}, ${q})`:""}.`)}async function _p(u,x,y){const R=f(x);if(R){if(R.lightmap_id&&R.lightmap_id!==t.id&&!await Do(`O plano ${R.code||""} já tem outro mapa de luz. Passa a abrir este?`,"Ligar")){y&&(y.value="");return}if(v.push("ligar plano"),u.shot_id=x,u.code=R.code||u.code,u.auto={},R.lightmap_id!==t.id){const{error:P}=await En.from("shots").update({lightmap_id:t.id}).eq("id",x);P?Mn(P.message):R.lightmap_id=t.id}mt(),C()}}let Co;function xp(){clearTimeout(Co),a.items.some(u=>u.kind==="camera"&&u.shot_id)&&(Co=setTimeout(vp,1500))}async function vp(){var x,y,R;let u=!1;for(const P of a.items.filter(N=>N.kind==="camera"&&N.shot_id)){const N=f(P.shot_id);if(!N)continue;const I=P.aim&&((y=(x=a.items.find(ce=>ce.id===P.aim))==null?void 0:x.path)==null?void 0:y.length),D={lens:du(P),framing:Ro(P).framing||"",movement:(R=P.path)!=null&&R.length?"Travelling":I?"Panorâmica":""},q={...P.auto||{}},J={};for(const ce of["lens","framing","movement"]){const Q=D[ce],ie=N[ce]||"";if(Q===ie){(q[ce]||"")!==Q&&(q[ce]=Q,u=!0);continue}(!ie||ie===q[ce])&&(J[ce]=Q,q[ce]=Q,u=!0)}if(P.auto=q,Object.keys(J).length){const{error:ce}=await En.from("shots").update({...J,updated_at:new Date().toISOString()}).eq("id",N.id);if(ce){Mn(ce.message);continue}Object.assign(N,J)}}u&&S.write()}function pu(u){const x=a.items.filter(N=>N.kind==="light"),y=a.items.filter(N=>N.kind==="camera"),R=a.items.filter(N=>N.kind==="natural"),P=a.items.filter(N=>N.kind==="mod");return[...y.map(N=>{const I=E(N.gear_id),D=E(N.lens_id);return{lab:u[N.id],color:"#1E2AD4",what:I?tn(I):"Câmara (fora da lista)",how:[D?tn(D):"",N.focal?`${N.focal}mm`:"",N.height?`altura ${N.height} m`:"",N.tilt?`tilt ${N.tilt}°`:"",E(N.stand_id)?tn(E(N.stand_id)):""].filter(Boolean).join(" · "),notes:""}}),...x.map(N=>{const I=O(N);return{lab:u[N.id],color:I.color,what:I.g?tn(I.g):`${N.type||"Luz"} (fora da lista)`,how:[`${Math.round(+N.intensity||0)}%`,I.s.color==="rgb"&&N.rgb?"RGB "+N.rgb:`${I.k}K`,N.gel,N.diff,I.mod?tn(I.mod):"",I.beam>=300?"360°":Math.round(I.beam)+"°",N.height?`h ${N.height} m`:"",N.tilt?`tilt ${N.tilt}°`:"",N.dmx?`DMX ${N.dmx}`:"",N.battery?"bateria":"",E(N.stand_id)?tn(E(N.stand_id)):""].filter(Boolean).join(" · "),notes:N.notes||""}}),...R.map(N=>({lab:u[N.id],color:ja(+N.cct||5600),what:Gs[N.type]||"Luz natural",how:`${N.cct||5600}K · ${Math.round(+N.intensity||0)}%`,notes:N.notes||""})),...P.map(N=>{var D;const I=E(N.gear_id);return{lab:"",color:"#cfd3e0",what:I?tn(I):"Frame (fora da lista)",how:N.fabric||((D=I==null?void 0:I.specs)==null?void 0:D.fabric)||"",notes:N.notes||""}})]}function mu(){const u=a.items.filter(D=>D.kind==="light").map(O),x=a.items.filter(D=>D.kind==="light"),y=u.filter((D,q)=>!x[q].battery),R=y.reduce((D,q)=>D+q.draw,0),P=y.reduce((D,q)=>D+q.watts,0),N=u.length-y.length,I=c.filter(D=>{var q;return D.category==="power"&&((q=D.specs)==null?void 0:q.capacity_w)}).reduce((D,q)=>D+q.specs.capacity_w*(q.qty||1),0);return{now:R,max:P,amps:P/230,circuits:Math.max(1,Math.ceil(P/3680)),bat:N,cap:I}}function yp(){const u=_(_a(a.items,0)),x=u.filter(D=>D.kind==="person"),y=Ve(u);if(!x.length||!y.src.length)return null;const R=Ie(u),P=me(),N=G(),I=+P.shutter/360/(+P.fps||25);return{line:`ISO ${P.iso} · ${P.fps} fps · ${P.shutter}° (1/${Math.round(1/I)} s)${+P.nd?` · ND ${(P.nd*.3).toFixed(1)}`:""} · a trabalhar a T${P.t}, a cara precisa de ${bn(ns(+P.t,P))}${R?` · fotómetro virado para ${N[R.id]||"a câmara"}`:""}. Valores aproximados.`,rows:x.map(D=>{const q=Ae(D,y,R);return{name:D.name||"Pessoa",lux:q.E>0?bn(q.E):"sem luz",t:q.E>0?Hs(q.N):"—",rel:Number.isFinite(q.rel)?`${Ui(q.rel)} face a T${P.t}`:"",more:[q.ratio?`contraste ${Ye(q.ratio)}:1`:"",q.key?`chave ${Dt(q.key.id,N)}`:""].filter(Boolean).join(" · ")}})}}function gu(){return[...te().entries()].map(([x,y])=>({g:E(x),n:y})).filter(x=>x.g).sort((x,y)=>x.g.category.localeCompare(y.g.category)||tn(x.g).localeCompare(tn(y.g)))}function Lo(u){const x=a.items.filter(I=>(I.kind==="light"||I.kind==="camera"||I.kind==="mod"||I.kind==="stand")&&!E(I.gear_id)).length;if(i.querySelector("[data-hint]").innerHTML=x?`<span>${x} peça${x>1?"s":""} fora do equipamento — seleciona e escolhe da lista</span>`:"",i.querySelector("[data-drawer]").hidden)return;const y=pu(u);i.querySelector("[data-legend]").innerHTML=`<h3 class="h3">Legenda</h3>${y.length?`<ul>${y.map(I=>`<li><i style="background:${I.color}"></i>${I.lab?`<strong>${ge(I.lab)}</strong>`:""}<span><b>${ge(I.what)}</b> ${ge(I.how)}${I.notes?` <span class="muted">— ${ge(I.notes)}</span>`:""}</span></li>`).join("")}</ul>`:'<p class="muted small">Junta luzes e câmaras do equipamento.</p>'}`;const R=mu(),P=R.cap?Math.min(100,R.max/R.cap*100):0;i.querySelector("[data-power]").innerHTML=`<h3 class="h3">Consumo</h3>
      <div class="lm-kw"><b>${(R.max/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>tudo a 100%</span></div>
      <div class="lm-kw"><b>${(R.now/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>com as intensidades do mapa</span></div>
      <p class="small">${R.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A a 230 V · ${R.circuits} circuito${R.circuits>1?"s":""} de 16 A${R.bat?` · ${R.bat} luz${R.bat>1?"es":""} a bateria (fora da conta)`:""}</p>
      ${R.cap?`<div class="lm-cap ${R.max>R.cap?"over":R.max>R.cap*.8?"near":""}"><i style="width:${P}%"></i></div><p class="small ${R.max>R.cap?"danger-text":"muted"}">${R.max>R.cap?`Passa ${((R.max-R.cap)/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW do que os geradores/baterias da lista dão (${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW).`:`Geradores/baterias da lista: ${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW.`}</p>`:'<p class="small muted">Sem gerador nem bateria no equipamento.</p>'}`;const N=gu();i.querySelector("[data-mat]").innerHTML=`<h3 class="h3">Material deste mapa</h3>${N.length?`<ul>${N.map(({g:I,n:D})=>`<li class="${D>I.qty?"over":""}"><span>${D}×</span> ${ge(tn(I))}${D>I.qty?` <small class="danger-text">só há ${I.qty}</small>`:""}</li>`).join("")}</ul>`:'<p class="muted small">Nada ainda.</p>'}`}const la=u=>{const{r:x}=Ue();return{x:(u.clientX-x.left-o.view.x)/o.view.k,y:(u.clientY-x.top-o.view.y)/o.view.k}};H.addEventListener("pointerdown",u=>{if(V.focus({preventScroll:!0}),u.target.classList.contains("lm-rot")){v.push("rodar"),o.drag={mode:"rot"},u.preventDefault();return}const x=u.target.closest("[data-mark]");if(x&&!o.markFor){const[R,P]=x.dataset.mark.split(":");o.anim&&ke(!0),o.sel=R,o.drag={mode:"mark",id:R,i:+P,snap:JSON.stringify(a.items)},mt(),u.preventDefault();return}if(o.markFor){const R=a.items.find(P=>P.id===o.markFor);if(R){const P=la(u);v.push("marcar"),(R.path||(R.path=[])).push({x:Math.round(P.x*20)/20,y:Math.round(P.y*20)/20}),mt(),C()}u.preventDefault();return}o.anim&&ke(!0);const y=u.target.closest("[data-id]");if(y){const R=a.items.find(I=>I.id===y.dataset.id),P=o.sel!==R.id;o.sel=R.id,R.kind==="camera"&&(o.viewCam=R.id);const N=la(u);o.drag={mode:"move",dx:R.x-N.x,dy:R.y-N.y,snap:JSON.stringify(a.items)},P?mt():an()}else{const R=o.sel;o.sel=null,o.drag={mode:"pan",sx:u.clientX,sy:u.clientY,vx:o.view.x,vy:o.view.y},R&&mt()}u.preventDefault()});const _u=u=>{var P,N;const x=o.drag;if(!x)return;if(x.mode==="pan"){o.view.x=x.vx+u.clientX-x.sx,o.view.y=x.vy+u.clientY-x.sy,Ss();return}const y=a.items.find(I=>I.id===o.sel);if(!y)return;const R=la(u);if(x.mode==="mark"){const I=a.items.find(D=>D.id===x.id);if(!((P=I==null?void 0:I.path)!=null&&P[x.i]))return;!x.moved&&x.snap&&v.push("mover marca",x.snap),I.path[x.i]={x:Math.round(R.x*20)/20,y:Math.round(R.y*20)/20},x.moved=!0,Wi();return}if(x.mode==="move")!x.moved&&x.snap&&v.push("mover",x.snap),y.x=Math.round((R.x+x.dx)*20)/20,y.y=Math.round((R.y+x.dy)*20)/20;else{let I=Math.atan2(R.y-y.y,R.x-y.x)*180/Math.PI;if(u.shiftKey||(I=Math.round(I/5)*5),y.rot=I,y.aim){const D=(N=a.items.find(q=>q.id===y.aim))==null?void 0:N.name;delete y.aim,Mn(`A câmara deixou de seguir ${D||"a pessoa"} (rodaste-a à mão).`),Rn()}}x.moved=!0,Wi()},xu=()=>{const u=o.drag;o.drag=null,u!=null&&u.moved&&(C(),Rn(),o.lux&&u.mode!=="pan"&&an())};window.addEventListener("pointermove",_u),window.addEventListener("pointerup",xu),H.addEventListener("wheel",u=>{u.preventDefault();const{r:x}=Ue(),y=u.clientX-x.left,R=u.clientY-x.top,P=Math.max(12,Math.min(300,o.view.k*Math.exp(-u.deltaY*.002)));o.view.x=y-(y-o.view.x)*(P/o.view.k),o.view.y=R-(R-o.view.y)*(P/o.view.k),o.view.k=P,Ss()},{passive:!1}),V.addEventListener("dragover",u=>{[...u.dataTransfer.types].includes("text/x-gear")&&(u.preventDefault(),V.classList.add("drop"))}),V.addEventListener("dragleave",()=>V.classList.remove("drop")),V.addEventListener("drop",u=>{const x=u.dataTransfer.getData("text/x-gear");if(V.classList.remove("drop"),!x)return;u.preventDefault();const y=la(u);Yn(E(x),{x:Math.round(y.x*10)/10,y:Math.round(y.y*10)/10})});let ca;V.addEventListener("keydown",u=>{if(u.key==="Escape"&&o.markFor){o.markFor=null,V.classList.remove("marking"),Rn(),an();return}if(!o.sel)return;const x=a.items.find(y=>y.id===o.sel);if((u.key==="Delete"||u.key==="Backspace")&&(u.preventDefault(),uu()),(u.ctrlKey||u.metaKey)&&u.key.toLowerCase()==="d"&&(u.preventDefault(),cu()),u.key==="Escape"&&(o.sel=null,mt()),x&&u.key.startsWith("Arrow")&&!u.ctrlKey&&!u.metaKey&&!u.altKey){u.preventDefault(),ca||v.push("mover");const y=u.shiftKey?.5:.1;u.key==="ArrowLeft"&&(x.x-=y),u.key==="ArrowRight"&&(x.x+=y),u.key==="ArrowUp"&&(x.y-=y),u.key==="ArrowDown"&&(x.y+=y),x.x=Math.round(x.x*100)/100,x.y=Math.round(x.y*100)/100,an(),C(),clearTimeout(ca),ca=setTimeout(()=>{ca=null},700)}}),bp(i,v),i.querySelectorAll("[data-tool]").forEach(u=>u.addEventListener("click",()=>Ot(u.dataset.tool,u))),i.querySelector("[data-limit]").addEventListener("change",u=>{a.limit=u.target.checked,i.querySelector("[data-limitlabel]").textContent=a.limit?"Só a lista de equipamento":"Lista + catálogo geral",C(),ze&&Rt()}),i.querySelector("[data-drawer-t]").addEventListener("click",u=>{const x=i.querySelector("[data-drawer]");x.hidden=!x.hidden,u.currentTarget.classList.toggle("on",!x.hidden),x.hidden||Lo(G())}),(Eu=i.querySelector("[data-opt]"))==null||Eu.addEventListener("click",()=>n.onOptions());const vu=u=>{ze&&!u.target.closest("[data-pop], [data-tool], #modal")&&$t()};document.addEventListener("pointerdown",vu,!0),i.querySelector("[data-undo]").addEventListener("click",()=>v.undo()),i.querySelector("[data-fit]").addEventListener("click",Tt),i.querySelector("[data-lux]").addEventListener("click",()=>pt(!o.lux)),i.querySelector("[data-map3d]").addEventListener("click",()=>oa(!o.map3d)),i.querySelector("[data-sunb]").addEventListener("click",()=>oe(!o.sunOpen)),i.querySelector("[data-layers-t]").addEventListener("click",()=>{o.layers=!o.layers;try{localStorage.setItem("portal-lm-layers",o.layers?"1":"")}catch{}Me()}),i.querySelector("[data-versb]").addEventListener("click",()=>{const u=i.querySelector("[data-versp]");u.hidden=!u.hidden,ut()}),i.querySelector("[data-sundial]").addEventListener("click",()=>oe(!0)),i.querySelector("[data-undertog]").addEventListener("click",()=>{o.hideUnder=!o.hideUnder,yn="",an()}),i.querySelector("[data-reset]").addEventListener("click",async()=>{var y;if(a.items.length&&!await Do("Recomeçar este mapa de luz? Fica só a câmara e os atores do plano (e a sala do décor, se houver). Dá para voltar atrás com Ctrl+Z.","Recomeçar"))return;let u="",x=[];if(a.shot_id){const{data:R}=await En.from("shots").select("code, scene_id, cast_ids, set_ids").eq("id",a.shot_id).maybeSingle();u=(R==null?void 0:R.code)||"A";let P=(y=R==null?void 0:R.cast_ids)!=null&&y.length?R.cast_ids:[];if(!P.length&&(R!=null&&R.scene_id)){const{data:N}=await En.from("scenes").select("character_ids").eq("id",R.scene_id).maybeSingle();P=(N==null?void 0:N.character_ids)||[]}if(P.length){const{data:N}=await En.from("characters").select("id, name").in("id",P);x=P.map(I=>{var D;return(D=N==null?void 0:N.find(q=>q.id===I))==null?void 0:D.name}).filter(Boolean)}}else{const R=a.items.find(P=>P.kind==="camera");u=(R==null?void 0:R.code)||"A",x=a.items.filter(P=>P.kind==="person").map(P=>P.name).filter(Boolean)}v.push("recomeçar"),a.items=Tu(Ch({cameraCode:u,people:x}),a.items.filter(R=>R.mq)).items,o.sel=null,mt(),C(),Tt(),Mn("Mapa recomeçado.")}),i.querySelector("[data-png]").addEventListener("click",()=>pb(H,t.title)),i.querySelector("[data-pdf]").addEventListener("click",async()=>{var y;const u=await rp(H,2),x=G();mb({title:((y=a.versions)==null?void 0:y.length)>1?`${t.title} — ${w()}`:t.title,project:e,img:u,legend:pu(x),material:gu(),power:mu(),expo:yp(),notes:[vt()?`Sol — ${a.sun.label||""}, ${a.sun.date}
${Ee().split("</p>").map(R=>R.replace(/<[^>]+>/g,"").trim()).filter(Boolean).join(`
`)}`:"",a.notes||""].filter(Boolean).join(`
`)})}),(async()=>{const u=i.querySelector("[data-links]");if(!u)return;const[{data:x},{data:y}]=await Promise.all([a.shot_id?En.from("shots").select("id, code, description, scene_id").eq("id",a.shot_id).maybeSingle():{data:null},a.location_id?En.from("locations").select("id, name").eq("id",a.location_id).maybeSingle():{data:null}]);if(u.innerHTML=[x?`<a class="chip" href="${r}/plano/${x.id}" title="${ge([`Plano ${x.code||""}`.trim(),x.description||""].filter(Boolean).join(" — "))}">${Xt.camera} Plano ${ge(x.code||"")}</a>`:"",y?`<a class="chip" href="${r}/decors/${y.id}" title="${ge(y.name)}">${Xt.home} <span>${ge(y.name)}</span></a>`:""].join(""),x&&!a.items.some(R=>R.mq||R.piece==="parede")){const R=await Ep(e.id,await Tp(x.scene_id));if(!R.length||!u.isConnected)return;const P=document.createElement("button");P.type="button",P.className="chip",P.dataset.bringroom="",P.innerHTML=`${Xt.home} Trazer a sala do décor`,u.append(P),P.onclick=()=>{v.push("trazer a sala"),a.items=Tu({items:a.items},R).items,P.remove(),mt(),C(),Tt()}}})();const Mp=async()=>{const[u,x,y]=await Promise.all([En.from("shots").select("id, code, scene_id, description, lens, framing, movement, position, lightmap_id").eq("project_id",e.id).order("position"),En.from("scenes").select("id, number, heading, position").eq("project_id",e.id).order("position"),En.from("characters").select("id, name, info").eq("project_id",e.id)]);if(l=u.data||[],d=x.data||[],h=y.data||[],a.shot_id&&!a.items.some(N=>N.kind==="camera"&&N.shot_id===a.shot_id)&&f(a.shot_id)){const N=a.items.filter(q=>q.kind==="camera"&&!q.shot_id),I=f(a.shot_id),D=N.find(q=>q.code&&q.code===I.code)||(N.length===1?N[0]:null);D&&(D.shot_id=a.shot_id)}let R=null;try{R=sessionStorage.getItem("lm-focus"),sessionStorage.removeItem("lm-focus")}catch{}const P=R&&a.items.find(N=>N.kind==="camera"&&N.shot_id===R);P&&(o.sel=P.id,o.viewCam=P.id)},yu=async()=>{[c]=await Promise.all([Uo(e.id),Mp()]),o.view&&mt()},Mu=()=>{document.visibilityState==="visible"&&yu()};document.addEventListener("visibilitychange",Mu),yu().then(()=>requestAnimationFrame(On));const Su=new ResizeObserver(()=>o.view&&an());Su.observe(V);let Po=0;const Io=()=>{cancelAnimationFrame(Po),Po=requestAnimationFrame(()=>{const u=i.querySelector(".lm-full");if(!u||!u.isConnected)return;const x=i.querySelector("[data-left]"),y=i.querySelector("[data-cv]"),R=i.querySelector("[data-props]"),P=(xe,ue,fe)=>{xe&&xe.style[ue]!==fe&&(xe.style[ue]=fe)};if(window.innerWidth<=700){[x,y].forEach(xe=>{P(xe,"top",""),P(xe,"bottom","")}),P(R,"maxHeight",""),x==null||x.classList.remove("lm-under","lm-flow"),[...(x==null?void 0:x.children)||[]].forEach(xe=>{P(xe,"left",""),P(xe,"top",""),P(xe,"maxHeight","")});return}const N=u.getBoundingClientRect(),I=8,D=o.map3d?i.querySelector(".lm-3dhelp"):null;D&&!D.__fit&&(D.__fit=1,No.observe(D));let q=72;D&&D.offsetParent&&(q=Math.max(q,Math.round(D.getBoundingClientRect().bottom-N.top+I)));const J=q,ce=y&&!y.hidden,Q=ce&&y.classList.contains("big");x==null||x.classList.toggle("lm-under",!!Q);const ie=[i.querySelector(".lm-tools"),i.querySelector("[data-animbar]")].filter(xe=>xe&&xe.offsetParent&&xe.offsetHeight),ee=(xe,ue,fe)=>ie.reduce((be,Xe)=>{const Ct=Xe.getBoundingClientRect();return Ct.left<ue+I&&Ct.right>xe-I?Math.max(be,Math.round(N.bottom-Ct.top+I)):be},fe);if(ce&&!Q)P(y,"top",`${q}px`),P(y,"width",""),P(y,"right",""),q+=y.offsetHeight+I;else if(Q){P(y,"top",`${q}px`),P(y,"right","auto");const xe=R&&!R.hidden?R.getBoundingClientRect():null,ue=Math.round((xe?xe.left-N.left-I:N.width-12)-12),fe=y.querySelector(".lm-v3 canvas")||y.querySelector(".lm-v3"),be=y.offsetWidth,Xe=fe?fe.offsetHeight:0,Ct=fe?fe.offsetWidth:1,dt=y.offsetHeight-Xe,qt=N.height-q-ee(N.left+12,N.left+12+ue,20),en=Xe>20?Math.min(ue,Math.round((qt-dt)*(Ct/Xe)+(be-Ct))):ue;P(y,"width",`${Math.max(320,en)}px`)}else P(y,"top",""),P(y,"width",""),P(y,"right","");if(x){x.classList.add("lm-flow"),P(x,"top",""),P(x,"bottom",""),P(x,"left","");const xe=[...x.children].filter(dt=>!dt.hidden&&getComputedStyle(dt).display!=="none");xe.forEach(dt=>P(dt,"maxHeight",""));const ue=R&&!R.hidden?R.getBoundingClientRect():null,fe=(ue?ue.left-N.left:N.width)-I,be=(dt,qt)=>N.height-ee(N.left+dt,N.left+dt+qt,40),Xe=[{x:12,y0:q,h:0,w:0,items:[]}],Ct=(dt,qt)=>be(dt.x,Math.max(dt.w,qt))-dt.y0-dt.h-(dt.items.length?I:0);xe.forEach(dt=>{const qt=dt.offsetWidth,en=dt.offsetHeight;let yt=Xe.find(Nt=>Ct(Nt,qt)>=en);if(!yt){const Nt=Xe[Xe.length-1],on=Nt.items.length?Nt.x+Nt.w+I:Nt.x,Hn=Math.max(on,ce&&!Q?12+y.offsetWidth+I:0);Hn+qt<=fe&&(Nt.items.length||Nt.y0>J)?(yt={x:Hn,y0:J,h:0,w:0,items:[]},Xe.push(yt)):yt=Xe.reduce((Ht,ve)=>Ct(ve,qt)>Ct(Ht,qt)?ve:Ht,Xe[0])}yt.h+=(yt.items.length?I:0)+en,yt.w=Math.max(yt.w,qt),yt.items.push({c:dt,h:en})}),Xe.forEach(dt=>{let qt=dt.h-(be(dt.x,dt.w)-dt.y0);qt>0&&[...dt.items].sort((yt,Nt)=>Nt.h-yt.h).forEach(yt=>{const Nt=Math.min(Math.max(0,yt.h-140),qt);Nt>0&&(yt.h-=Nt,qt-=Nt)});let en=dt.y0;dt.items.forEach(yt=>{P(yt.c,"left",`${dt.x}px`),P(yt.c,"top",`${en}px`),yt.h<yt.c.offsetHeight-1&&P(yt.c,"maxHeight",`${yt.h}px`),en+=yt.h+I})})}if(R&&!R.hidden){const xe=R.getBoundingClientRect();P(R,"maxHeight",`${Math.max(160,Math.round(N.height-(xe.top-N.top)-ee(xe.left,xe.right,20)))}px`)}})},No=new ResizeObserver(Io);[i.querySelector("[data-cv]"),i.querySelector(".lm-tools"),i.querySelector("[data-animbar]"),i.querySelector("[data-props]"),i.querySelector(".lm-full")].forEach(u=>u&&No.observe(u));const ua=new MutationObserver(Io);{const u={attributes:!0,attributeFilter:["hidden","class"]};[i.querySelector(".lm-full"),i.querySelector("[data-cv]"),i.querySelector("[data-props]"),i.querySelector("[data-m3]")].forEach(y=>y&&ua.observe(y,u));const x=i.querySelector("[data-left]");x&&ua.observe(x,{...u,subtree:!0}),[i.querySelector("[data-sunp]"),i.querySelector("[data-layers]"),i.querySelector("[data-luxp]")].forEach(y=>y&&ua.observe(y,{childList:!0}))}return Io(),{destroy(){No.disconnect(),ua.disconnect(),cancelAnimationFrame(Po),document.removeEventListener("keydown",Qe),document.body.classList.remove("lm-clean"),bs(),Pt==null||Pt.destroy(),cancelAnimationFrame(se),clearTimeout(Co),Su.disconnect(),window.removeEventListener("pointermove",_u),window.removeEventListener("pointerup",xu),document.removeEventListener("visibilitychange",Mu),document.removeEventListener("pointerdown",vu,!0)}}}async function rp(i,e=2){const t=i.getBoundingClientRect(),n=i.cloneNode(!0);n.setAttribute("width",t.width),n.setAttribute("height",t.height);const s=new XMLSerializer().serializeToString(n),r=new Image;r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),await r.decode();const a=document.createElement("canvas");a.width=t.width*e,a.height=t.height*e;const o=a.getContext("2d");return o.scale(e,e),o.drawImage(r,0,0),a.toDataURL("image/png")}async function pb(i,e){const t=await rp(i,2),n=document.createElement("a");n.href=t,n.download=`${(e||"mapa-de-luz").replace(/[^\w\-]+/g,"-")}.png`,n.click()}function mb({title:i,project:e,img:t,legend:n,material:s,power:r,expo:a}){const o=h=>(h/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})+" kW",c=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${ge(i)}</title><style>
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
  <header><div><h1>${ge(i)}</h1><div class="sub">${ge(e.name)}${e.client?" · "+ge(e.client):""}</div></div><div class="brand">PØRTAL</div></header>
  <div class="wrap"><img class="map" src="${t}" alt="">
    <div>
      <h2>Legenda</h2><table>${n.map(h=>`<tr><td class="l"><i style="background:${h.color}"></i>${ge(h.lab||"")}</td><td><b>${ge(h.what)}</b><br>${ge(h.how)}${h.notes?`<br><span class="muted">${ge(h.notes)}</span>`:""}</td></tr>`).join("")}</table>
      ${a?`<h2>Exposição</h2><p class="muted">${ge(a.line)}</p><table>${a.rows.map(h=>`<tr><td><b>${ge(h.name)}</b></td><td>${ge(h.lux)}</td><td><b>${ge(h.t)}</b></td><td>${ge(h.rel)}${h.more?`<br><span class="muted">${ge(h.more)}</span>`:""}</td></tr>`).join("")}</table>`:""}
      <h2>Material</h2><table>${s.map(({g:h,n:f})=>`<tr><td class="l">${f}×</td><td>${ge(tn(h))}${f>h.qty?` <span class="over">(só há ${h.qty})</span>`:""}<br><span class="muted">${ge(yi(h))}</span></td></tr>`).join("")}</table>
      <h2>Consumo</h2><div class="pw"><span><b>${o(r.max)}</b>tudo a 100%</span><span><b>${o(r.now)}</b>com as intensidades</span><span><b>${r.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A</b>a 230 V</span><span><b>${r.circuits}</b>circuitos de 16 A</span>${r.cap?`<span class="${r.max>r.cap?"over":""}"><b>${o(r.cap)}</b>geradores/baterias</span>`:""}</div>
    </div></div></body></html>`,l=document.createElement("iframe");l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.append(l);const d=l.contentWindow.document;d.open(),d.write(c),d.close(),setTimeout(()=>{l.contentWindow.focus(),l.contentWindow.print(),setTimeout(()=>l.remove(),6e4)},400)}const $b=Object.freeze(Object.defineProperty({__proto__:null,GELS:Mo,MOD_KINDS:Up,effK:sp,lightmapTool:fb,newLightmapData:Ch},Symbol.toStringTag,{value:"Module"}));export{Ys as $,zh as A,na as B,st as C,Wc as D,bi as E,ei as F,xs as G,Ai as H,w0 as I,lf as J,Cb as K,wn as L,Qc as M,mn as N,Zt as O,Ug as P,Vi as Q,ir as R,Tn as S,Sb as T,Hh as U,$ as V,Bb as W,Kc as X,Ib as Y,kg as Z,Tf as _,Rb as a,Dg as a0,Jc as a1,Ho as a2,Pb as a3,Ob as a4,pf as a5,$u as a6,vn as a7,wf as a8,Yc as a9,Bt as aA,tu as aB,It as aC,Ms as aD,Js as aE,ci as aF,$c as aG,Hc as aH,Tb as aI,$i as aJ,Fr as aK,bb as aL,Db as aM,Pf as aN,fo as aO,$b as aP,bf as aa,ff as ab,zb as ac,Ef as ad,G0 as ae,jr as af,ti as ag,Eb as ah,fi as ai,gt as aj,Ub as ak,Qn as al,Cc as am,ls as an,wi as ao,Pc as ap,qn as aq,Gr as ar,Vh as as,Wh as at,Oc as au,Uc as av,Fc as aw,vs as ax,Dc as ay,ht as az,wb as b,zn as c,di as d,Lb as e,oi as f,Ei as g,Ab as h,Be as i,kb as j,Mb as k,Fb as l,Ge as m,ta as n,is as o,Zm as p,Qa as q,Wn as r,Eo as s,Ig as t,WM as u,pi as v,Xn as w,Nb as x,zS as y,yo as z};
